# More interview questions

## How do you stream an LLM response with FastAPI?

Return a `StreamingResponse` (or use Server-Sent Events) from an **async generator** that yields tokens as the model produces them, so the user sees text immediately.

```python
from fastapi import FastAPI
from fastapi.responses import StreamingResponse

app = FastAPI()

async def token_stream(prompt: str):
    async for chunk in llm.astream(prompt):      # your async LLM client
        yield f"data: {chunk}\n\n"                # SSE format

@app.get("/chat")
async def chat(q: str):
    return StreamingResponse(token_stream(q), media_type="text/event-stream")
```

Handle client disconnects (stop generating) and send a final `[DONE]` event.

## How do you load an ML model once instead of on every request?

Use the **lifespan** handler (startup/shutdown) and store the model on `app.state`, or a module-level singleton.

```python
from contextlib import asynccontextmanager

@asynccontextmanager
async def lifespan(app: FastAPI):
    app.state.model = load_model()      # runs once at startup
    yield
    app.state.model = None              # cleanup on shutdown

app = FastAPI(lifespan=lifespan)
```

Loading per request makes every call slow and can exhaust memory.

## How do you serve a CPU-heavy or blocking model without freezing the server?

`async def` endpoints run on the event loop, so a long blocking call freezes **all** requests. Options: define the endpoint with plain `def` (FastAPI runs it in a **thread pool**), use `run_in_threadpool` / `asyncio.to_thread`, move heavy work to a **process pool** or a **worker queue** (Celery, RQ, Arq), or a dedicated inference server (vLLM, Triton, BentoML). Run several Uvicorn/Gunicorn workers to use all CPU cores.

## How do you structure a large FastAPI project?

Split by responsibility: **routers** (`APIRouter`, HTTP only), **schemas** (Pydantic models), **services** (business logic), **repositories** (database access), **dependencies** (`Depends`), **core** (config, security), and **tests**. Keep route functions thin, inject services with `Depends`, load settings with `pydantic-settings`, and version the API (`/api/v1`). This keeps logic testable without HTTP.

## How do you test FastAPI endpoints and override dependencies?

Use `TestClient` (or `httpx.AsyncClient`) with pytest. Replace real dependencies, such as the database or an external API, using `app.dependency_overrides`.

```python
def fake_db():
    yield FakeSession()

app.dependency_overrides[get_db] = fake_db
client = TestClient(app)
assert client.get("/items/1").status_code == 200
```

Test validation errors (422), auth failures (401/403) and edge cases too.

## What is the difference between Pydantic validation and parsing, and what changed in v2?

Pydantic **parses and validates**: it converts input to the declared types (`"5"` → `5` in lax mode) and raises `ValidationError` when it cannot. v2 (Rust core) is much faster and renamed APIs: `model_validate`, `model_dump`, `field_validator`, `model_config`. Use **strict** types when you must not coerce, `Field(...)` for constraints, and separate **input** and **output** models so you never expose internal fields.

## How do you use async database access with SQLAlchemy in FastAPI?

Use SQLAlchemy 2.0's **async engine and `AsyncSession`** with an async driver (`asyncpg`, `aiosqlite`). Create a session dependency that yields a session per request and closes it, `await` all queries, and avoid lazy loading outside the session (use `selectinload`/`joinedload`). Use Alembic for migrations. Never mix a sync driver into `async def` code.

## How do you add rate limiting and caching to an API?

**Rate limiting**: a library such as `slowapi` or `fastapi-limiter` (Redis-backed counters per IP/API key) or do it at the gateway/proxy (Nginx, API gateway). Return `429` with a `Retry-After` header. **Caching**: `Cache-Control`/ETag headers for HTTP caching, an in-process or **Redis** cache for expensive results (key by normalised input, set a TTL), and cache **LLM responses** for repeated prompts when it is safe to do so.

## How do WebSockets work in FastAPI, and when would you use them?

Declare `@app.websocket("/ws")`, `await websocket.accept()`, then loop with `receive_text()` / `send_text()`. Use them for **bidirectional, real-time** features: chat, live dashboards, collaborative editing. For one-way streaming (LLM tokens) **Server-Sent Events** are simpler and work through most proxies. Manage connections with a connection manager, handle disconnects, and scale out with Redis pub/sub so every instance can reach every client.

## Flask vs FastAPI vs Django: how do you choose?

- **Flask**: small, flexible, synchronous (WSGI); good for simple services and when you want to pick every library yourself.
- **FastAPI**: async (ASGI), automatic validation and OpenAPI docs, type hints; best for modern APIs and ML serving.
- **Django**: batteries included (ORM, admin, auth, migrations); best for full web apps with a database and admin.
Choose by need: API-first and performance → FastAPI; content site/admin → Django; tiny or legacy → Flask.

## How do you secure a FastAPI service?

Terminate **HTTPS**, authenticate with **OAuth2/JWT** (`OAuth2PasswordBearer`, short-lived access tokens, refresh tokens), hash passwords with bcrypt/argon2, authorise per route with dependencies (roles/scopes), validate every input with Pydantic, configure **CORS** with explicit origins, set security headers, rate limit, keep secrets in environment variables, pin and audit dependencies, and never run with debug/reload in production.

## How do you deploy a FastAPI app in production?

Run it with **Uvicorn** behind **Gunicorn** (`gunicorn -k uvicorn.workers.UvicornWorker`) or Uvicorn workers, in a **Docker** container, behind a reverse proxy (Nginx/Traefik/cloud load balancer) that handles TLS. Add health endpoints, structured logging, metrics (Prometheus), graceful shutdown, a CI pipeline (lint, tests, build image), and a rollout strategy (rolling or blue-green). Size workers to CPU cores and keep the app stateless.

## GET, POST, PUT, PATCH and DELETE: where do you use each?

- **GET** reads data. It is **safe** (no side effects) and **idempotent**, so it can be cached and retried. Never use it to change state, and keep secrets out of the URL.
- **POST** creates a resource or triggers an action (`POST /chat`, `POST /documents`). It is **not idempotent**: sending it twice can create two things, so use an **idempotency key** for payments or long jobs.
- **PUT** **replaces** a whole resource at a known URL. It is idempotent: sending the same body twice leaves the same result.
- **PATCH** changes **part** of a resource (only the fields you send).
- **DELETE** removes a resource. It is idempotent: deleting something already gone should still end in "not there".

For a GenAI API: `POST /v1/chat` (a prompt is an action with a body, and it can be long), `GET /v1/conversations/{id}`, `PATCH /v1/conversations/{id}` to rename, `DELETE /v1/documents/{id}` to remove a document and its embeddings.

## FastAPI vs Flask: key differences and when do you pick which?

| | **FastAPI** | **Flask** |
|---|---|---|
| Interface | ASGI, `async def` first | WSGI, synchronous (async support is limited) |
| Validation | Built in, from type hints and Pydantic | Add-ons (Marshmallow, Pydantic by hand) |
| API docs | OpenAPI and Swagger UI generated automatically | Add-ons (Flask-RESTX, flasgger) |
| Dependency injection | `Depends`, built in | Not built in; use extensions or plain code |
| Server | Uvicorn (often under Gunicorn) | Gunicorn or Waitress |
| Maturity | Newer, fast-growing | Very mature, huge extension list |

Pick **FastAPI** for new JSON APIs, ML/LLM serving, streaming (SSE, WebSockets) and many concurrent I/O-bound calls (LLM providers, vector DBs). Pick **Flask** for small services, server-rendered pages, or when the team already has a Flask codebase. In an interview, add the caveat: `async` only helps if the code inside **awaits** non-blocking I/O. A blocking call inside `async def` freezes the event loop for every request.

## How do Python decorators work internally, and how do you write a custom one?

A decorator is a function that takes a function and returns a (usually wrapped) function. This:

```python
@timed
def f(): ...
```

is exactly `f = timed(f)`. Because functions are **first-class objects** and the wrapper keeps the original in a **closure**, the wrapper can run code before and after the call.

```python
import functools, time

def timed(fn):
    @functools.wraps(fn)                  # keep fn.__name__, __doc__, signature
    def wrapper(*args, **kwargs):
        start = time.perf_counter()
        try:
            return fn(*args, **kwargs)
        finally:
            print(f"{fn.__name__} took {time.perf_counter() - start:.3f}s")
    return wrapper

# a decorator with arguments needs one more layer
def retry(times=3):
    def decorate(fn):
        @functools.wraps(fn)
        def wrapper(*args, **kwargs):
            for attempt in range(times):
                try:
                    return fn(*args, **kwargs)
                except Exception:
                    if attempt == times - 1:
                        raise
        return wrapper
    return decorate

@retry(times=3)
def call_llm(prompt): ...
```

Say why `functools.wraps` matters: without it the function's name and docstring are lost, which breaks debugging, logging and FastAPI's route introspection. For `async def` functions, make the wrapper `async` and `await` the call. FastAPI's `@app.get(...)` is itself a decorator that **registers** the function and returns it unchanged.

## How do you manage API keys and credentials securely in production?

- **Never** commit secrets or bake them into images. Keep `.env` files out of git (`.gitignore`) and scan history with a tool like gitleaks.
- Store them in a **secrets manager** (AWS Secrets Manager, GCP Secret Manager, Azure Key Vault, HashiCorp Vault) or the platform's encrypted environment variables, and load them at startup with `pydantic-settings`.
- Give each service its **own key** with the **least privilege**, a spending cap and a usage alert, so a leak is small and you can see who used what.
- Prefer **workload identity** (IAM roles, managed identity) over long-lived keys wherever the provider supports it.
- **Rotate** keys on a schedule and immediately after a leak or when someone leaves. Support two active keys during rotation.
- Keep the LLM provider key **server-side only**. Never ship it to a browser or mobile app; call your own backend, which checks who the user is first.
- Never log keys, full prompts with personal data, or request headers. Mask secrets in logs and error messages.

## How do you handle authentication and authorization for a GenAI-powered API?

**Authentication** (who are you?): OAuth2/OIDC with short-lived **JWT access tokens** for users, and **API keys** (stored hashed, scoped, revocable) for machine clients. Terminate TLS and validate the token signature, expiry and audience on every request, with a FastAPI dependency.

**Authorization** (what may you do?): check **roles or scopes** per route, and check **ownership** per object: a user may only read their own conversations and documents.

What is different for GenAI:

- **Retrieval must be filtered by permission.** Store the tenant or ACL as metadata on every chunk and filter in the **vector query itself**. Filtering after the answer is generated is too late, because the model has already seen the text.
- **Rate limit and cap tokens per user and per plan.** One user can otherwise burn your LLM budget. Also cap prompt size and `max_tokens`.
- **Prompt injection:** treat retrieved text and tool output as untrusted data. Give agents **least-privilege tools**, and ask a human to approve risky actions (send, delete, pay).
- **Audit logging:** record who asked what, which documents were used and which tools ran, without storing secrets or needless personal data.

```python
async def current_user(token: str = Depends(oauth2_scheme)) -> User:
    return verify_jwt(token)  # checks signature, expiry, audience

@app.post("/v1/chat")
async def chat(req: ChatRequest, user: User = Depends(current_user)):
    docs = await vector_db.search(req.query, filter={"tenant_id": user.tenant_id})
    return await answer(req.query, docs)
```

## Design a resume-matching system: parse resumes and job descriptions, find skills, score and rank candidates

**1. Ingest.** Upload resumes (PDF/DOCX) and job descriptions. Extract text (`pdfplumber`, `python-docx`, or an OCR step for scans). Store the raw file in object storage and the structured record in Postgres.

**2. Parse into structure.** Use an LLM with **structured output** (a Pydantic schema) to pull out skills, years of experience per skill, titles, education, location and certifications. Normalise skills with a taxonomy and synonyms ("JS" = "JavaScript"). Do the same for each JD, splitting **must-have** from **nice-to-have**.

**3. Embed.** Embed the resume sections and the JD, and store the vectors (pgvector, Qdrant, Pinecone) with metadata: candidate id, location, years of experience, and consent.

**4. Retrieve.** Apply **hard filters** first (location, work authorisation, minimum experience), then fetch the top 50 to 200 candidates by **semantic similarity**. Combine with keyword/BM25 search for exact terms ("Kubernetes") using hybrid search.

**5. Score.** Compute an explainable score, for example:

```python
score = (
    0.5 * must_have_coverage     # fraction of required skills present
  + 0.2 * semantic_similarity    # embedding match of experience to the JD
  + 0.2 * experience_fit         # years vs the requirement
  + 0.1 * nice_to_have_coverage
)
```

**6. Re-rank and explain.** Send only the top 10 to 20 to a cross-encoder or an LLM that returns a short, evidence-based reason for each ("5 years of FastAPI, led an LLM project"). Keep the reasons tied to text in the resume.

**7. Serve and operate.** A FastAPI API with background workers for parsing (it is slow), caching, and a recruiter UI. Evaluate with a labelled set of resume–JD pairs (precision@k, nDCG) and recruiter feedback.

**Risks to name:** **bias** (never score on name, gender, age or photo; remove them before scoring, and audit outcomes by group), **privacy** (consent, retention limits, access control, encryption), and **human in the loop** (the system ranks and explains, a person decides). Many regions regulate automated hiring decisions.

## How do you remove duplicates from a list while preserving order in Python?

```python
items = [3, 1, 3, 2, 1]
unique = list(dict.fromkeys(items))   # [3, 1, 2]
```

`dict` keys are unique and keep **insertion order** (guaranteed since Python 3.7), so this is O(n) and keeps the first occurrence. It needs hashable items. The explicit version:

```python
def dedupe(seq):
    seen = set()
    out = []
    for x in seq:
        if x not in seen:
            seen.add(x)
            out.append(x)
    return out
```

For **unhashable** items such as dicts, dedupe by a key: keep a `seen` set of `item["id"]`. Don't use `list(set(items))`: it loses the order. A nested `if x not in out` loop keeps order but is O(n²). Mention that `set` membership checks are O(1) on average.

## How do recommendation systems and search ranking work, and how do you evaluate them?

Most large systems use **two stages**, because scoring every item for every user is too slow:

1. **Candidate generation (retrieval):** quickly narrow millions of items to a few hundred. Methods: collaborative filtering ("people like you liked this"), content-based matching, embeddings with nearest-neighbour search (for example a **two-tower model**, one network for users and one for items), plus popular and new items.
2. **Ranking:** a model scores those candidates with richer features (user history, item details, context such as time and location) and predicts something like click or order probability. Gradient-boosted trees and neural **learning-to-rank** models are common.
3. **Re-ranking:** apply business rules (availability, diversity, no duplicates, promotions) before showing the list.

**Hard parts:** **cold start** (new users and items have no history, so fall back to popularity, content and location), **position bias** (top items get clicked just for being on top), **feedback loops** (you only learn from what you showed), and **data leakage** (split train and test **by time**, not randomly).

**Evaluating:**
- **Offline:** Precision@K, Recall@K, MRR and **nDCG@K**, which rewards putting the most relevant items first. For one list with relevance `[3, 2, 0, 1, 0]`, nDCG@5 is about 0.99; the same items in the order `[0, 1, 0, 2, 3]` score about 0.49.
- **Online:** an A/B test on click-through, conversion, order value and retention. Offline metrics only tell you whether a model is worth testing.

## How do you build a fraud detection model, and why is accuracy a bad metric for it?

Fraud is **rare** (often well under 1% of events), so accuracy misleads: with 50 frauds in 10,000 transactions, a model that always says "not fraud" is **99.5% accurate** and catches nothing. Use **precision** (of the cases flagged, how many are fraud), **recall** (of all fraud, how many we caught) and **PR-AUC**. For example, 30 caught, 20 missed and 60 false alarms gives precision 0.33 and recall 0.60.

**How to build it:**
- **Features:** velocity (counts and amounts in the last minutes or hours), device and location changes, account age, mismatches (billing vs delivery), and graph features (shared devices or cards across accounts).
- **Imbalance:** class weights, careful resampling (on training data only), or anomaly detection when labels are scarce.
- **Labels arrive late** (chargebacks can take weeks), so validate **by time** and expect the newest data to be under-labelled.
- **The threshold is a business decision:** weigh the cost of missed fraud against the cost of blocking a good customer. Use tiers: allow, step-up check (OTP), manual review, block.
- **Combine rules and a model:** rules for known patterns and hard limits, the model for subtle ones, with a human review queue and explanations.
- **Fraudsters adapt**, so monitor for drift and retrain often. Keep latency low because the check runs inside checkout.

## How would you predict delivery time (ETA), and which metrics would you use?

ETA is a **regression** problem: predict minutes from order to delivery.

- **Features:** distance and route, the restaurant's recent **preparation time**, order size, rider availability and distance to the restaurant, time of day, weather and traffic, and the live load on the kitchen and the area.
- **Models:** start with a simple baseline (average by area and hour), then gradient-boosted trees. Predict a **range** with quantile models ("30 to 40 minutes") because a single number hides the uncertainty.
- **Metrics:** **MAE** (average error in minutes, easy to explain), **RMSE** (punishes big misses more), **MAPE** (percentage), the **90th-percentile error**, **bias** (are we predicting too early or too late on average?) and **how often the order arrives more than 5 minutes late**. Lateness hurts more than earliness, so you may want asymmetric loss or a small safety buffer.
- **Example:** for ten orders with actual times `[30, 25, 40, 35, 50, 28, 45, 33, 38, 60]` and predictions `[32, 24, 35, 36, 40, 30, 44, 31, 39, 45]`: MAE 4.0, RMSE 6.0, MAPE 8.9%, bias -2.8 (we predict too early on average), 90th-percentile error 10 and 20% of orders more than 5 minutes late. The average looks fine, but the long, late orders are the problem.
- **Check by segment** (city, hour, weather), because a good overall number can hide a bad area.

## How do you deploy, monitor and A/B test a machine learning model in production?

**Deploy:** choose the mode (batch scoring for offline jobs, an online API for real-time). Package the model and its code in a container, version it in a **model registry**, and keep **the same feature code** in training and serving, because differences between them (**training-serving skew**) silently hurt accuracy.

**Release safely:** run the new model in **shadow mode** (it predicts but nothing uses the result), then a **canary** to a small share, then an **A/B test**, with a one-step rollback.

**A/B test the model properly:**
- Randomise by **user** (not by request) so people do not see both versions.
- Pick one **primary metric** and some **guardrails** (latency, cancellations, complaints) before you start.
- Work out the **sample size** you need in advance, run for whole weeks (to cover weekday and weekend patterns) and do not stop the test the moment it looks good ("peeking").
- Check for **sample-ratio mismatch** (the traffic split should match what you intended).

**Monitor four layers:** system health (latency, errors), **data** (missing values, schema changes, **drift** in feature distributions), **model** (prediction distribution, and real accuracy once true labels arrive) and **business** KPIs. Alert on all four and set a retraining trigger.

## How would you design a real-time delivery-time (ETA) prediction system end to end?

State the requirements first: prediction on every order and every status change, a response in tens of milliseconds, high availability, and accuracy that you can prove.

```text
events (orders, rider GPS, kitchen status)
   -> message queue (Kafka)
   -> stream processing: live features (rider distance, kitchen load, area demand)
   -> feature store: online store for serving, offline store for training (same definitions)
   -> model service (low-latency API, cached model, timeouts)
   -> ETA shown to user, and prediction + features logged
   -> later: actual delivery time joined to the log -> training data and metrics
```

**Key design points:**
- **One feature definition** for training and serving, through a feature store, to avoid skew.
- **A fallback** (a simple rule or area average) if the model or a feature is slow or missing, so the app always shows something.
- **Log every prediction with its features** and join it with the real delivery time. That log is your future training data and your accuracy report.
- **Retrain on a schedule** or when drift alerts fire, and release through shadow, canary and A/B as above.
- **Monitor** data quality, prediction error by city and hour, latency and the business impact (late deliveries, cancellations, support tickets).
- **Scale:** stateless model servers behind a load balancer, batch or cache what does not change per request, and partition streams by area.
