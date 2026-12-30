# More interview questions

## useMemo vs useCallback vs React.memo: what does each do and when is it worth it?

`useMemo(fn, deps)` caches a **computed value**; `useCallback(fn, deps)` caches a **function reference**; `React.memo(Component)` skips re-rendering a component when its **props are shallow-equal**. They matter when a child is wrapped in `React.memo` and you pass it a new object or function every render, or when a calculation is truly expensive. Using them everywhere adds overhead and complexity: **measure first** (React DevTools Profiler).

## Why do list items need a stable `key`, and why is the array index a bad key?

React uses `key` to match elements between renders. With **stable unique ids**, React moves and reuses the right component instances. With **index keys**, inserting, deleting or reordering items makes React reuse the wrong instance, so **state and DOM (like input text) stick to the wrong row** and updates are wasted. Index keys are only safe for static lists that never reorder.

## Controlled vs uncontrolled components?

A **controlled** input's value lives in React state (`value` + `onChange`), so React is the single source of truth: easy validation and conditional logic. An **uncontrolled** input keeps its value in the DOM and you read it with a `ref` (or `FormData`) when needed: less code and fewer re-renders. Use controlled for live validation or dependent fields; uncontrolled for simple forms and file inputs.

## What are useTransition and Suspense in React 18?

React 18's **concurrent rendering** lets React prepare updates without blocking input. `useTransition` marks a state update as **non-urgent** (`startTransition(() => setFilter(x))`) so typing stays responsive while a heavy list re-renders, with an `isPending` flag. **Suspense** shows a **fallback** while a part of the tree is waiting (lazy-loaded code, data fetching with supporting libraries or Server Components). Together they improve perceived performance.

## What are React Server Components and how do they differ from SSR?

**SSR** renders your normal components to HTML on the server, then the **whole component code is sent to the browser and hydrated**. **Server Components** run **only on the server**: they can read databases or files directly, ship **no JavaScript** to the browser, and stream their result; interactive parts are marked `"use client"`. The benefit is smaller bundles and simpler data access; the constraint is no hooks or browser APIs in server components.

## How do you avoid unnecessary re-renders with Context?

Every component that reads a context **re-renders when its value changes**. Reduce it by: **splitting contexts** (one for rarely changing data, one for frequently changing), **memoising the value** (`useMemo`) so you do not create a new object each render, keeping state close to where it is used, and using a state library with selectors (Zustand, Redux Toolkit, Jotai) for frequently changing data.

## What are error boundaries and what do they not catch?

An **error boundary** is a class component (or a library wrapper like `react-error-boundary`) that catches errors thrown **while rendering**, in lifecycle methods and in constructors of its children, and shows a fallback UI. It does **not** catch errors in **event handlers**, **async code** (promises, `setTimeout`), server-side rendering, or errors in the boundary itself. Wrap sections of the app so one broken widget does not blank the whole page.

## worker_threads vs cluster vs child_process in Node.js?

- **cluster**: starts several **processes** that share the same server port, to use all CPU cores for request handling.
- **worker_threads**: runs JavaScript in separate **threads** inside one process, sharing memory (SharedArrayBuffer): best for **CPU-heavy tasks** (hashing, image processing) without blocking the event loop.
- **child_process**: starts a separate **program** (another script or a command like `ffmpeg`) and communicates through pipes or messages.
In production, containers per core or a process manager (PM2, Kubernetes replicas) often replace `cluster`.

## What are streams and backpressure in Node.js?

A **stream** processes data in **chunks** instead of loading everything into memory (files, HTTP bodies, compression). **Backpressure** is the signal that the destination cannot keep up: `writable.write()` returns `false` and you should pause until the `drain` event. Using `pipeline()` (or `.pipe()`) handles this automatically and propagates errors, so you can copy a 5 GB file with a few MB of memory.

## How do you shut down a Node.js server gracefully?

On `SIGTERM`/`SIGINT`: stop accepting new connections (`server.close()`), let in-flight requests finish, close database/Redis/queue connections, flush logs, then `process.exit(0)`, with a **timeout** that forces exit if something hangs. This matters in Kubernetes and Docker, which send `SIGTERM` before killing the container, and prevents dropped requests during deploys.

## What is a CORS preflight request?

For "non-simple" cross-origin requests (methods like PUT/DELETE, custom headers, `application/json`), the browser first sends an **OPTIONS** request asking the server whether the real request is allowed. The server replies with `Access-Control-Allow-Origin`, `-Methods` and `-Headers` (and `-Max-Age` to cache the answer). If the answer is missing, the browser blocks the real request. CORS is enforced by **browsers**, not by the server or tools like curl.

## How do you design authentication with JWT and refresh tokens?

Issue a short-lived **access token** (5–15 minutes) sent as `Authorization: Bearer` and a long-lived **refresh token** stored in an **httpOnly, Secure, SameSite cookie** (or rotated server-side). When the access token expires, the client calls a refresh endpoint to get a new one; **rotate** refresh tokens and revoke them on logout or reuse. Keep secrets out of the JWT payload, verify signature, expiry, issuer and audience, and keep a revocation list for emergencies.

## How do you prevent the N+1 query problem in a Node.js API?

N+1 happens when you load a list (1 query) and then run one extra query for each item (N queries). Fix it by **eager loading/joins** (`include` in Sequelize/Prisma, `populate` in Mongoose, `JOIN` in SQL), **batching** with **DataLoader** (collects ids in one tick and runs a single query), or denormalising read models. Detect it with query logging and tracing.

## How do you make a POST endpoint idempotent?

Clients send an **Idempotency-Key** header (a unique id). The server stores the key with the result (in Redis or a table with a unique constraint); if the same key arrives again it returns the **saved response** instead of repeating the action. This makes retries safe for payments, orders and emails. Combine with database unique constraints and a TTL for old keys.

## How do you handle multiple promises at the same time?

Use the **Promise combinators**. Each takes an array (or any iterable) of promises:

- `Promise.all([a, b, c])`: runs them together, resolves with **all results in order**, and **rejects as soon as one rejects**. Use it when you need every result.
- `Promise.allSettled([...])`: waits for **all** to finish and returns `{status, value | reason}` for each, so one failure does not hide the others.
- `Promise.race([...])`: settles as soon as the **first** one settles (fulfilled or rejected). Good for timeouts.
- `Promise.any([...])`: resolves with the **first fulfilled** promise and rejects only if all reject.

```js
const [user, orders] = await Promise.all([getUser(id), getOrders(id)]);   // run in parallel

const results = await Promise.allSettled([a(), b(), c()]);
const failed = results.filter((r) => r.status === 'rejected');

const data = await Promise.race([fetchData(), timeout(3000)]);          // fail after 3 seconds
```

Starting them together matters: `await a(); await b();` runs them **one after another**. For very large lists, limit concurrency (batches or a pool) so you do not overload an API.

## How do you clone an object or an array in JavaScript?

A normal assignment (`const b = a`) copies the **reference**, not the data. To copy:

- **Shallow copy** (copies the top level; nested objects are still shared): `{ ...obj }`, `Object.assign({}, obj)`, `[...arr]`, `arr.slice()`.
- **Deep copy** (copies everything nested): `structuredClone(obj)`, which handles dates, maps, sets and circular references. `JSON.parse(JSON.stringify(obj))` is a quick option but **drops** functions, `undefined`, symbols and turns dates into strings, and fails on circular references.

```js
const a = { name: 'Sara', tags: ['js'] };
const shallow = { ...a };
shallow.tags.push('node');       // also changes a.tags (shared array)

const deep = structuredClone(a);
deep.tags.push('react');         // a.tags is unchanged
```

`structuredClone` cannot copy functions or class methods; for those, write a copy function or use a library.

## How do you manage errors in JavaScript?

- **`try / catch / finally`** handles synchronous errors and errors in `await`ed code. `finally` always runs (good for cleanup).
- **Promises:** end chains with `.catch()`; with `async/await`, wrap `await` in `try/catch`. An unhandled rejection can crash a Node process, so listen for `unhandledRejection` only to log and exit.
- **Throw real errors:** `throw new Error('message')` (not strings), because `Error` objects carry a **stack trace**. Create **custom errors** with `class NotFoundError extends Error` and check them with `instanceof`.
- **Fail clearly:** validate input early, add context to messages, and never swallow errors with an empty `catch`.
- **Browser and Node safety nets:** `window.onerror` / `unhandledrejection` events in the browser, `process.on('uncaughtException')` in Node. Use them for logging, not for continuing as if nothing happened.

```js
class NotFoundError extends Error {
  constructor(what) { super(`${what} not found`); this.name = 'NotFoundError'; }
}

async function load(id) {
  try {
    const res = await fetch(`/api/items/${id}`);
    if (!res.ok) throw new NotFoundError(`item ${id}`);
    return await res.json();
  } catch (err) {
    if (err instanceof NotFoundError) return null;   // expected case
    throw err;                                       // unexpected: let it bubble up
  } finally {
    hideSpinner();                                   // always runs
  }
}
```

## What is the difference between OAuth 2.0, OpenID Connect and JWT?

They solve different problems and are often confused:

- **OAuth 2.0** is about **authorisation**: letting an app act on a user's behalf **without getting their password**. The result is an **access token** with limited scopes ("read your calendar").
- **OpenID Connect (OIDC)** is a layer on top of OAuth 2.0 for **authentication** (who is the user?). It adds an **ID token** and a standard user-info endpoint. "Sign in with Google" is OIDC.
- **JWT (JSON Web Token)** is just a **token format**: signed JSON (header, payload, signature). OIDC ID tokens are JWTs, and access tokens are often JWTs too, but they do not have to be.

For browser and mobile apps, use the **authorisation code flow with PKCE**: the app redirects to the login page, receives a short-lived **code**, and exchanges it (with a secret "code verifier") for tokens, so a stolen code is useless. Do not use the old implicit flow. Always validate a JWT's **signature, issuer, audience and expiry**, keep access tokens short-lived, and store refresh tokens carefully (for example in an HTTP-only cookie).

## What is the difference between XSS and CSRF, and how do you prevent each?

- **XSS (cross-site scripting):** an attacker gets **their JavaScript to run on your page** (through unescaped user input, a vulnerable dependency or a bad `innerHTML`). It can steal data, tokens or act as the user. **Prevent:** escape or sanitise output (React escapes by default; avoid `dangerouslySetInnerHTML`), use a **Content-Security-Policy**, keep tokens in **HTTP-only** cookies, and validate input.
- **CSRF (cross-site request forgery):** a malicious site makes the **user's browser send a request to your site**, and the browser attaches the user's cookies automatically, so the action runs as the user (a hidden form that posts "transfer money"). **Prevent:** **SameSite** cookies (`Lax` or `Strict`), **CSRF tokens** on state-changing requests, check the `Origin` header, and require re-authentication for sensitive actions. APIs that use a bearer token in the `Authorization` header (not cookies) are not exposed in the same way.

Key difference: XSS exploits the **user's trust in the site**; CSRF exploits the **site's trust in the user's browser**. An XSS bug can also defeat CSRF defences, so fix XSS first.

## What happens during an HTTPS (TLS) handshake?

HTTPS is HTTP carried over **TLS**, which gives **encryption**, **integrity** and **server authentication**. A simplified TLS 1.3 handshake:

1. **Client hello:** the client sends the TLS versions and cipher suites it supports and its key-exchange share.
2. **Server hello:** the server picks the options, sends its own key share and its **certificate** (its public key, signed by a certificate authority).
3. **The client verifies the certificate:** it is signed by a trusted CA, the **domain name matches**, it has not expired or been revoked.
4. **Both sides compute the same shared secret** using the key exchange (ephemeral Diffie-Hellman), so a session key is never sent over the wire. This also gives **forward secrecy**: stealing the server's key later cannot decrypt past traffic.
5. The handshake is confirmed, and from then on all data is encrypted with fast **symmetric** keys.

TLS 1.3 needs about **one round trip** (and resumption can be faster). Asymmetric cryptography is used only to set up trust and the key; symmetric encryption does the heavy lifting.
