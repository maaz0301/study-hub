# More interview questions

## What is artifact promotion, and why not rebuild for each environment?

**Artifact promotion** means you **build once** (one image or package, immutable, tagged by commit) and **promote the same artifact** through dev → staging → production. Rebuilding for each environment can produce a **different binary** (changed dependencies, different timestamps) from what you tested. Environment differences belong in **configuration** (env vars, secrets, config maps), not in the build.

## How do you speed up Docker builds in CI?

Order the Dockerfile so rarely changing layers come first (copy `package*.json`, install, then copy source); use **multi-stage builds** and small base images; add a `.dockerignore`; use **BuildKit cache** (`cache-from`/`cache-to` with `type=gha` or a registry cache); build in parallel for multiple platforms only when needed; and avoid running tests inside the image build when a faster separate job can do it.

## How do you rotate secrets without downtime?

Store secrets in a **secret manager** and have the app read them at runtime. Rotate with an **overlap window**: create the new secret, make the system accept **both** old and new (or issue a second key), deploy consumers with the new one, verify, then **revoke** the old. Automate rotation (scheduled, with alerts), avoid secrets baked into images, and prefer short-lived credentials (OIDC, workload identity) so there is less to rotate.

## What are the GITHUB_TOKEN permissions and why set them explicitly?

`GITHUB_TOKEN` is a **short-lived token** created for each run. Its default permissions depend on repository settings and may be broad. Set `permissions:` at the workflow or job level to the **minimum** (`contents: read`; add `packages: write`, `pull-requests: write`, `id-token: write` only where needed). This limits the damage if a step or third-party action is compromised.

## How do you roll back when a database migration was already applied?

Design migrations to be **backward compatible** (expand/contract): add columns or tables first, deploy code that works with both shapes, backfill, and only later remove old structures. Then an application rollback needs **no database rollback**. Avoid destructive changes in the same release, test migrations on production-like data, keep backups, and have **down** scripts only as a last resort (data written after the migration may not fit the old schema).

## What is automated canary analysis?

Instead of watching dashboards manually, a tool (Argo Rollouts, Flagger, Spinnaker Kayenta) compares **metrics of the canary vs the baseline** (error rate, latency, saturation, business metrics) during each step, and automatically **promotes** the rollout if they are within thresholds or **aborts and rolls back** if not. Good metrics, enough traffic and well-chosen thresholds are essential.

## What is the difference between smoke tests, integration tests and end-to-end tests?

- **Smoke tests**: a few quick checks that the deployed system is basically alive (health endpoint, login page loads); run after every deploy.
- **Integration tests**: check that components work together (service + database, API + queue); slower than unit tests.
- **End-to-end (E2E) tests**: drive the whole system like a user (browser tests); the slowest and most brittle, so keep them few and focused on critical journeys.
Follow the **test pyramid**: many unit tests, fewer integration tests, very few E2E tests.

## How do preview environments per pull request work?

On every pull request the pipeline deploys an **ephemeral environment** (a namespace in Kubernetes, a preview deployment on Vercel/Netlify, a temporary cloud stack) with a unique URL, posts the link to the PR, and **destroys it** when the PR closes. Reviewers and testers can try the change before merging. Keep them cheap (small data, auto-delete), isolate secrets, and seed with safe test data.

## How do you handle approvals and change management in regulated industries?

Use **required reviewers** on protected environments, **branch protection** (peer review, signed commits), **separation of duties** (the author cannot approve their own production deploy), an **audit trail** (who approved, what changed, which artifact), links from deployments to tickets, **policy as code** (OPA) checks, and signed, traceable artifacts (provenance, SBOM). Automation actually helps compliance because every release follows the same recorded path.

## What are the risks of self-hosted runners and how do you reduce them?

A self-hosted runner executes workflow code on **your** machine, often inside your network with access to secrets and internal systems. Risks: untrusted code (fork pull requests) running on it, leftover files and credentials between jobs, and an unpatched machine. Reduce by using **ephemeral runners** (one job, then destroyed; Actions Runner Controller or autoscaling), never running untrusted forks on them, network isolation, least-privilege credentials and keeping the image patched.

## How do you set up CI for a monorepo efficiently?

Detect **affected projects** (path filters, `git diff`, or tools like Nx, Turborepo, Bazel), run only their lint/test/build, share a **remote build cache**, parallelise by project and shard large test suites, use reusable workflows per service type, and version/release packages independently. Keep the pull-request pipeline fast so developers do not avoid it.

## Immutable infrastructure vs configuration management?

With **immutable infrastructure** you never change a running server: you build a new image/instance (AMI, container) with the change and **replace** the old one, so environments do not drift and rollbacks are easy. **Configuration management** (Ansible, Chef, Puppet) modifies existing servers in place, which is flexible but allows **drift**. Containers and Terraform make the immutable approach the default for most modern deployments.

## Docker image vs container, and container vs virtual machine?

An **image** is a read-only, layered template (your app, its runtime and libraries). A **container** is a **running instance** of an image: the image layers plus a thin writable layer and an isolated process. You can start many containers from one image. A **virtual machine** includes a full guest operating system on top of a hypervisor. A container **shares the host kernel** and isolates processes with Linux **namespaces** (what a process sees) and **cgroups** (how much CPU and memory it may use). That makes containers start in seconds and use far less memory, but isolation is weaker than a VM, and a Linux container needs a Linux kernel.

## How do Docker layers and the build cache work, and how do you write a Dockerfile that builds fast?

Each instruction (`RUN`, `COPY`, `ADD`) creates a **layer**. Docker reuses a cached layer if the instruction and everything before it are unchanged; once one layer changes, **all later layers rebuild**. So put things that change **rarely first** and things that change **often last**:

```dockerfile
FROM node:22-slim
WORKDIR /app
COPY package*.json ./        # changes rarely
RUN npm ci                   # cached until the lockfile changes
COPY . .                     # changes on every commit
CMD ["node", "server.js"]
```

Also add a `.dockerignore` (so `node_modules`, `.git` and secrets are not sent as build context), combine related `RUN` steps, and clean package caches in the same layer that creates them.

## What is a multi-stage build and why use it?

You use several `FROM` stages in one Dockerfile and **copy only the result** into the final stage. The build tools (compilers, dev dependencies, source) stay in the earlier stage, so the final image is **smaller and has less to attack**.

```dockerfile
FROM node:22 AS build
WORKDIR /app
COPY . .
RUN npm ci && npm run build

FROM node:22-slim
WORKDIR /app
COPY --from=build /app/dist ./dist
COPY --from=build /app/package*.json ./
RUN npm ci --omit=dev
USER node
CMD ["node", "dist/server.js"]
```

## CMD vs ENTRYPOINT, and COPY vs ADD?

**ENTRYPOINT** is the program the container always runs. **CMD** gives its **default arguments**, or the default command if there is no ENTRYPOINT, and is **replaced** by anything you pass to `docker run`. A common pattern is `ENTRYPOINT ["python", "app.py"]` with `CMD ["--port", "8000"]`. Use the **exec form** (a JSON array) so the process is PID 1 and receives signals such as `SIGTERM`; the shell form wraps it in `sh -c`.

**COPY** copies local files. **ADD** also unpacks local tar archives and can fetch URLs, which makes it less predictable. Prefer `COPY` unless you need those extras.

## How do you persist data in Docker: volumes, bind mounts and tmpfs?

A container's writable layer disappears when the container is removed.
- **Volumes** are managed by Docker, live outside the container's lifecycle, and are the right choice for databases and uploads (`docker run -v pgdata:/var/lib/postgresql/data`).
- **Bind mounts** map a host folder into the container; they are handy in development (live code reload) but depend on the host's paths and permissions.
- **tmpfs** mounts live in memory only, for temporary or sensitive data.

In production on an orchestrator, use the platform's managed storage, and keep containers **stateless** where you can.

## How does Docker networking work, and how do containers talk to each other?

The default **bridge** network gives each container its own IP; publish a port with `-p host:container` to reach it from outside. On a **user-defined bridge** (or in Docker Compose) containers find each other by **service name** through built-in DNS (`http://db:5432`), which the default bridge does not do. **host** mode shares the host's network (no port mapping, no isolation), and **none** disables networking. Across multiple hosts you need an overlay network or an orchestrator such as Kubernetes or ECS.

## How do you make a Docker image more secure?

- Start from a **small, trusted base** (slim, distroless or Alpine) and **pin versions** (or digests), not `latest`.
- Run as a **non-root user** (`USER`), with a read-only filesystem and dropped capabilities where possible.
- Use **multi-stage builds** so compilers and secrets never reach the final image.
- **Never bake secrets** into layers, environment variables in the Dockerfile or the image: layers can be read by anyone who has the image. Use BuildKit **secret mounts** for build-time secrets and a secrets manager at runtime.
- **Scan** images for known vulnerabilities (Trivy, Docker Scout, ECR scanning) in CI, rebuild regularly, and sign images.
- Never expose the Docker socket (`/var/run/docker.sock`) to a container, and avoid `--privileged`.

## A container exits immediately or keeps restarting. How do you troubleshoot it?

1. `docker ps -a` shows the state and **exit code**. `0` means the main process finished; `1` is an application error; `137` usually means it was **killed** (often **out of memory**); `143` means `SIGTERM`.
2. `docker logs <container>` (add `--tail` or `-f`) shows what the process printed.
3. `docker inspect <container>` shows the command, environment, mounts and the OOM-killed flag.
4. Run it interactively: `docker run -it --entrypoint sh <image>` and start the command by hand.
5. Remember a container lives **as long as its main process (PID 1)**. A process that goes to the background or a shell script that ends makes the container stop. Check health checks, missing environment variables, wrong file permissions, and port conflicts.

## What is Docker Compose and when would you use it?

Compose describes a **multi-container app** in one `compose.yaml`: services, images or builds, ports, environment, volumes, networks and `depends_on` with **health checks**. `docker compose up` starts the whole stack. It is ideal for **local development, tests in CI and small single-host deployments**. For multi-host production with scaling, rolling updates and self-healing, use an orchestrator (ECS, Kubernetes).

## What is the difference between ARG and ENV, and how do you handle configuration?

**ARG** exists only **at build time** (`--build-arg`). **ENV** is set in the image and available **at run time**. Neither is a safe place for secrets, because both can be found in the image metadata or history. Follow the twelve-factor approach: build **one image** and give each environment its configuration at runtime (environment variables, mounted files, a secrets manager), so the same image is promoted from test to production.

## What is the difference between an IAM user, group, role and policy?

A **user** is a long-lived identity for a person or program, with a password or access keys. A **group** is a set of users that share permissions. A **role** is an identity you **assume temporarily** and receives short-lived credentials; it has no password or permanent keys. A **policy** is a JSON document that **allows or denies** actions on resources.

Prefer **roles** for anything running in AWS: an EC2 instance, ECS task or Lambda function gets a role, so no access keys are stored in code or on disk. Use roles with **federation / IAM Identity Center** for people. Apply **least privilege**, require MFA for humans, and never use the root account for daily work.

## How does IAM decide whether a request is allowed?

By default everything is **denied**. AWS evaluates all applicable policies (identity policies, resource policies, permission boundaries, service control policies, session policies). An **explicit Deny always wins**. Otherwise the request is allowed only if some policy **explicitly allows** it, and no boundary or SCP blocks it. For cross-account access, both the other account's identity policy **and** the resource's policy (or an assumed role) must allow it. Use the **IAM policy simulator** and **Access Analyzer** to check.

## Security group vs network ACL?

| | **Security group** | **Network ACL** |
|---|---|---|
| Level | Instance / network interface | Subnet |
| State | **Stateful**: return traffic is allowed automatically | **Stateless**: allow rules are needed both ways |
| Rules | **Allow** rules only | Allow **and deny**, evaluated in number order |
| Default | Denies inbound, allows outbound | Default NACL allows all |

Use security groups as the main control, referencing **other security groups** (for example "the app tier may reach the database on 5432") instead of IP ranges. Use NACLs as a coarse extra layer, for example to block an IP range.

## Explain a VPC with public and private subnets. How does a private instance reach the internet?

A **VPC** is your isolated network, split into **subnets** across **Availability Zones**. A **public subnet** has a route to an **internet gateway**, so resources with public IPs are reachable. A **private subnet** has no direct route in, so databases and app servers live there. For outbound-only internet access (updates, calling APIs), private instances route through a **NAT gateway** that sits in a public subnet. To reach AWS services without the internet, use **VPC endpoints** (gateway endpoints for S3 and DynamoDB, interface endpoints for most others), which also saves NAT data charges. A typical layout: load balancer in public subnets, application and database in private subnets, one set per AZ.

## How would you design a highly available, scalable web application on AWS?

- **Multi-AZ everywhere:** subnets in at least two AZs.
- **Application Load Balancer** in public subnets, distributing traffic to instances or containers in private subnets, with **health checks**.
- **Auto Scaling group** (or ECS/EKS service) that scales on CPU, request count or a custom metric, and replaces unhealthy targets.
- **Stateless app tier:** sessions in ElastiCache/DynamoDB, files in S3, never on one instance's disk.
- **Database:** RDS or Aurora **Multi-AZ** for failover, **read replicas** for read scaling, automated backups and point-in-time recovery.
- **CloudFront** and S3 for static content and caching; **Route 53** for DNS with health checks.
- **Infrastructure as code** (CloudFormation, CDK or Terraform), **CloudWatch** metrics, logs and alarms, and **CloudTrail** for auditing.
- For disaster recovery across Regions, pick a strategy by RTO/RPO: backup and restore, pilot light, warm standby or active-active.

## S3: storage classes, versioning, lifecycle rules and keeping a bucket private?

- **Storage classes:** Standard, Intelligent-Tiering (automatic), Standard-IA and One Zone-IA (infrequent access), and the Glacier tiers for archives. Pick by access pattern and retrieval time.
- **Versioning** keeps old versions so you can recover from overwrites and deletes. Add **MFA delete** or Object Lock for stronger protection.
- **Lifecycle rules** move objects to cheaper classes, expire old versions and clean up incomplete multipart uploads.
- **Keep it private:** turn on **Block Public Access** (account-wide too), use bucket policies and IAM roles, enable default **encryption** (SSE-S3 or SSE-KMS), and use HTTPS only. Share a single object temporarily with a **presigned URL**, and serve public content through **CloudFront** with origin access control instead of making the bucket public.
- S3 gives strong read-after-write consistency, and a prefix can handle thousands of requests per second.

## EBS vs EFS vs S3, and instance store?

- **EBS**: block storage attached to **one EC2 instance** in one AZ (like a disk); snapshots go to S3. Use for boot volumes and databases.
- **EFS**: a managed **shared file system (NFS)**, accessible by many instances across AZs. Use for shared content.
- **S3**: **object storage** accessed through an API, effectively unlimited and highly durable; not a mounted disk. Use for files, backups, logs and static sites.
- **Instance store**: fast disks physically on the host that are **lost when the instance stops or fails**; use for caches and scratch data.

## ALB vs NLB, and how does Auto Scaling work?

The **Application Load Balancer** works at layer 7 (HTTP/HTTPS): path and host routing, headers, redirects, WebSockets, and targets such as instances, IPs and Lambda. The **Network Load Balancer** works at layer 4 (TCP/UDP/TLS): very high throughput, low latency, static IPs. An **Auto Scaling group** keeps a minimum, desired and maximum number of instances built from a **launch template**, and scales using **target tracking** (for example keep CPU at 50%), step or scheduled policies. It replaces instances that fail health checks, and an ALB registers new ones automatically. Use a **warm-up/cooldown** so scaling does not oscillate.

## EC2 vs ECS vs EKS vs Fargate vs Lambda: how do you choose?

- **EC2**: full control of servers; you patch and scale them. Use for special requirements or lift-and-shift.
- **ECS**: AWS's simpler container orchestrator. **EKS**: managed Kubernetes, for teams that want the Kubernetes ecosystem and portability.
- **Fargate**: runs ECS or EKS containers **without managing servers**; you pay per task CPU and memory.
- **Lambda**: functions that run on events, scale automatically and bill per millisecond; limited run time (15 minutes), best for event-driven and spiky workloads.

Rule of thumb: start with the most managed option that fits (Lambda or Fargate), and move down only for control, cost at steady high load, or special hardware.

## RDS Multi-AZ vs read replicas, and how do you back up a database?

**Multi-AZ** keeps a **standby** copy in another AZ with synchronous replication for **high availability**: if the primary fails, RDS fails over automatically (the standby does not serve normal reads in the classic setup). **Read replicas** use asynchronous replication to **scale reads** (and can be cross-Region or promoted for disaster recovery); expect a little replication lag. Backups: **automated backups** with **point-in-time recovery** (retention up to 35 days) plus manual snapshots, copied to another Region for disaster recovery. Always test restores.

## CloudWatch vs CloudTrail vs Config?

**CloudWatch** is for **performance and operations**: metrics, logs, alarms, dashboards. **CloudTrail** records **API calls** (who did what, when, from where), which is the audit trail. **AWS Config** records **resource configuration history** and checks it against rules (for example "no public S3 buckets", "volumes must be encrypted"). Use CloudWatch to see that something is wrong, CloudTrail to find who changed it, and Config to prove and enforce what the configuration is.

## How do you deploy a containerised app to AWS from a CI/CD pipeline?

1. The pipeline (GitHub Actions, CodePipeline) builds the image, tests it, and **scans** it.
2. It authenticates to AWS with **OIDC and an assumed role** (short-lived credentials, no stored access keys) and pushes the image to **ECR**, tagged with the **commit SHA**.
3. It updates the **ECS task definition** (or the Kubernetes manifest or Helm release) with the new image tag and deploys with a **rolling** or **blue/green** strategy (CodeDeploy), behind health checks.
4. It watches alarms and **rolls back automatically** if errors rise, and the same image is promoted through environments with config injected at run time.
5. Infrastructure changes go through code (Terraform/CDK) and review, separate from application deploys.

## How do you reduce an AWS bill?

Find the spend first (**Cost Explorer**, cost allocation **tags**, **Budgets** alerts). Then: **right-size** instances using real utilisation, delete idle resources (unattached EBS volumes, old snapshots, unused load balancers and Elastic IPs), use **Savings Plans / Reserved Instances** for steady load and **Spot** for fault-tolerant work, add **S3 lifecycle rules** and Intelligent-Tiering, scale in off hours, use **VPC endpoints** and CloudFront to cut NAT and data-transfer costs, and prefer managed or serverless services where idle time is high.

## What is Terraform state, and how do plan and apply work?

**Terraform** describes infrastructure in code (infrastructure as code). Its **state** is a file that records **which real resources it created and their current settings**, so it can work out what to change.

- `terraform plan`: compares your code, the state and the real world, and shows a **preview** of what would be created, changed or destroyed. Nothing changes yet.
- `terraform apply`: carries out the plan (after approval).
- `terraform destroy`: removes what it manages.

Good practice:
- Keep state in a **remote backend** (for example cloud object storage) with **locking**, so two people cannot apply at once, and the whole team shares one truth. Do not commit state to git: it can contain **secrets**.
- Never edit state by hand; use commands like `terraform import` (adopt an existing resource) and `terraform state mv`.
- Run `plan` in CI on every pull request and require review before `apply`.
- **Drift** (someone changed a resource in the console) shows up in `plan`; fix it by re-applying or by updating the code.
- Split big setups into **modules** and separate environments (dev, prod) into separate states.

## Git merge vs rebase: what is the difference and when do you use each?

Both bring changes from one branch into another.

- **Merge** creates a **merge commit** that joins the two histories. History stays exactly as it happened (safe, but can look busy).
- **Rebase** **replays your commits on top of** the target branch, producing a straight, linear history. It **rewrites commits** (new IDs).

**Golden rule: never rebase commits that others have already pulled** (shared branches such as `main`), because rewriting history forces everyone else to untangle it.

Common practice:
- Rebase your **own local feature branch** onto `main` to keep it up to date and tidy (`git rebase main`, and `git rebase -i` to squash fixups).
- **Merge** (or squash-merge) the pull request into `main`.
- If a rebase goes wrong, `git rebase --abort`, or recover with `git reflog`.

## How do you undo mistakes in Git: restore, reset, revert and reflog?

- **Discard changes in a file:** `git restore <file>` (working tree) or `git restore --staged <file>` (unstage).
- **Undo the last commit but keep the work:** `git reset --soft HEAD~1` (changes stay staged) or `--mixed` (default; changes stay unstaged). `--hard` also **deletes the changes**, so use it carefully.
- **Undo a commit that is already pushed:** `git revert <commit>` makes a **new commit that cancels it**, so history is not rewritten. This is the safe choice on shared branches.
- **Fix the last commit message or add a forgotten file:** `git commit --amend` (only before pushing).
- **"I lost a commit!":** `git reflog` lists where `HEAD` has been, including "deleted" commits; `git reset --hard <sha>` or `git branch rescue <sha>` brings it back.
- **Move work to the right branch:** `git stash`, or `git cherry-pick <sha>`.

Rule: **reset/rewrite for private history, revert for shared history.**
