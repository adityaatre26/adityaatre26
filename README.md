<p>
<picture>
  <source media="(max-width: 600px) and (prefers-color-scheme: dark)" srcset="assets/hero-narrow-dark.svg">
  <source media="(max-width: 600px)" srcset="assets/hero-narrow-light.svg">
  <source media="(prefers-color-scheme: dark)" srcset="assets/hero-dark.svg">
  <img alt="Aditya Atre. Backend / systems engineer, in the making. Engineering intern at Assent, CS undergrad at PCCOE Pune, building a token-bucket rate limiter in Go (in progress)." src="assets/hero-light.svg" width="100%">
</picture>
</p>

I started in web development and have been moving down the stack since: from building pages to migrating the services behind them. Final-year CS at PCCOE Pune, now working on production backend services at Assent.

<h2><picture><source media="(max-width: 600px) and (prefers-color-scheme: dark)" srcset="assets/head-now-narrow-dark.svg"><source media="(max-width: 600px)" srcset="assets/head-now-narrow-light.svg"><source media="(prefers-color-scheme: dark)" srcset="assets/head-now-dark.svg"><img alt="~/aditya/now.log" src="assets/head-now-light.svg"></picture></h2>

- **Engineering intern, [Assent](https://www.assent.com)** `Dec 2025 – now`
  - Migrated and delivered 2 major production services with zero downtime.
  - Found and fixed a rare database timing bug (about 1 in 65,000 requests) with locking, which stopped failed submissions for 70,000+ supplier organizations.
  - Built a Go CLI that gives AI coding agents structured context from codebases and database schemas, designed for low token use.
- **Token-bucket rate limiter** `in progress`<br>
  Go, Redis, Prometheus metrics and k6 load tests, so traffic behaviour under load is measured instead of guessed. The repo is not public yet.
- **DevOps Lead, GDGC PCCOE** `Sep – Dec 2025`<br>
  Designed and led a 3-day cloud and DevOps workshop.

<h2><picture><source media="(max-width: 600px) and (prefers-color-scheme: dark)" srcset="assets/head-work-narrow-dark.svg"><source media="(max-width: 600px)" srcset="assets/head-work-narrow-light.svg"><source media="(prefers-color-scheme: dark)" srcset="assets/head-work-dark.svg"><img alt="~/aditya/work/" src="assets/head-work-light.svg"></picture></h2>

<a href="https://github.com/adityaatre26/Conduit"><picture><source media="(max-width: 600px) and (prefers-color-scheme: dark)" srcset="assets/work-conduit-narrow-dark.svg"><source media="(max-width: 600px)" srcset="assets/work-conduit-narrow-light.svg"><source media="(prefers-color-scheme: dark)" srcset="assets/work-conduit-dark.svg"><img alt="Conduit (built)" src="assets/work-conduit-light.svg"></picture></a>

Messy supplier CSVs drift away from the warehouse schema. An LLM proposes the transform, but deterministic rules (an AST safety guard, drift classification) decide whether it runs, and a human approves anything risky.<br>
`Python` `FastAPI` `PostgreSQL` `SQLAlchemy` `Next.js` `Docker Compose`

<a href="https://github.com/adityaatre26/Cron-jobs"><picture><source media="(max-width: 600px) and (prefers-color-scheme: dark)" srcset="assets/work-api-optimization-narrow-dark.svg"><source media="(max-width: 600px)" srcset="assets/work-api-optimization-narrow-light.svg"><source media="(prefers-color-scheme: dark)" srcset="assets/work-api-optimization-dark.svg"><img alt="Cloud-Based API Optimization Service (shipped)" src="assets/work-api-optimization-light.svg"></picture></a>

A slow upstream made every API call slow. Pre-fetching the data on a cron schedule and serving it from a container cut latency from 400ms to under 50ms (about 8x).<br>
`Node.js` `Express` `Docker` `AWS EC2` `GitHub Actions` `Jest`

<a href="https://github.com/adityaatre26/Object-Detection-WebRTC"><picture><source media="(max-width: 600px) and (prefers-color-scheme: dark)" srcset="assets/work-object-detection-narrow-dark.svg"><source media="(max-width: 600px)" srcset="assets/work-object-detection-narrow-light.svg"><source media="(prefers-color-scheme: dark)" srcset="assets/work-object-detection-dark.svg"><img alt="Real-Time Object Detection (shipped)" src="assets/work-object-detection-light.svg"></picture></a>

Streams a phone camera to a browser with live detection boxes: 57.8ms end-to-end latency, and 40% less compute from frame sampling and throttling. [Live demo](https://object-detection-webrtc.onrender.com/viewer).<br>
`WebRTC` `TensorFlow.js` `MediaPipe` `Node.js` `Docker`

<a href="https://github.com/adityaatre26/Nginx-stuff"><picture><source media="(max-width: 600px) and (prefers-color-scheme: dark)" srcset="assets/work-nginx-lab-narrow-dark.svg"><source media="(max-width: 600px)" srcset="assets/work-nginx-lab-narrow-light.svg"><source media="(prefers-color-scheme: dark)" srcset="assets/work-nginx-lab-dark.svg"><img alt="Nginx load-balancing lab (built)" src="assets/work-nginx-lab-light.svg"></picture></a>

See load balancing actually happen: Nginx upstreams round-robin across containerized Node servers, plus a variant backed by three PostgreSQL shards.<br>
`Nginx` `Docker Compose` `Node.js` `PostgreSQL`

More, including what is still in design, on the [portfolio](https://aditrere.vercel.app).

<h2><picture><source media="(max-width: 600px) and (prefers-color-scheme: dark)" srcset="assets/head-stack-narrow-dark.svg"><source media="(max-width: 600px)" srcset="assets/head-stack-narrow-light.svg"><source media="(prefers-color-scheme: dark)" srcset="assets/head-stack-dark.svg"><img alt="~/aditya/stack.toml" src="assets/head-stack-light.svg"></picture></h2>

- **languages** &nbsp;Go, Python, TypeScript, JavaScript, SQL, C++
- **backend** &nbsp;Microservices, REST APIs, PostgreSQL, Redis, Concurrency, Service migration
- **infra** &nbsp;AWS (EC2), Docker, GitHub Actions (CI/CD), Linux, Prometheus, k6, Git
- **ai** &nbsp;AI coding agents, MCP, token optimization

<h2><picture><source media="(max-width: 600px) and (prefers-color-scheme: dark)" srcset="assets/head-links-narrow-dark.svg"><source media="(max-width: 600px)" srcset="assets/head-links-narrow-light.svg"><source media="(prefers-color-scheme: dark)" srcset="assets/head-links-dark.svg"><img alt="~/aditya/links.json" src="assets/head-links-light.svg"></picture></h2>

[portfolio](https://aditrere.vercel.app) &nbsp;·&nbsp; [linkedin](https://www.linkedin.com/in/aditya-atre-170978291/) &nbsp;·&nbsp; [email](mailto:aditya.atre26@gmail.com) &nbsp;·&nbsp; [resume](https://aditrere.vercel.app/Aditya_Atre_Resume.pdf)

<br>

<picture>
  <source media="(max-width: 600px) and (prefers-color-scheme: dark)" srcset="assets/footer-narrow-dark.svg">
  <source media="(max-width: 600px)" srcset="assets/footer-narrow-light.svg">
  <source media="(prefers-color-scheme: dark)" srcset="assets/footer-dark.svg">
  <img alt=":q  E37: No write since last change (add ! to override)" src="assets/footer-light.svg">
</picture>
