<picture>
  <source media="(prefers-color-scheme: dark)" srcset="assets/header-dark.svg">
  <source media="(prefers-color-scheme: light)" srcset="assets/header-light.svg">
  <img alt="A request enters a rate-limiting gateway, fans out to three services and reaches two databases." src="assets/header-light.svg" width="100%">
</picture>

# Aditya Atre

Backend and systems engineer in the making. Final-year CS undergrad at PCCOE Pune, moving from web development toward services, databases and infrastructure.

## now

- **Engineering intern, [Assent](https://www.assent.com)** (Dec 2025 to present)
  - Migrated and delivered 2 major production services with zero downtime.
  - Found and fixed a rare database timing bug (about 1 in 65,000 requests) with locking, which stopped failed submissions for 70,000+ supplier organizations.
  - Built a Go CLI that gives AI coding agents structured context from codebases and database schemas, designed for low token use.
- **Building a token-bucket rate limiter** in Go with Redis, Prometheus metrics and k6 load tests. In progress, the repo is not public yet.
- **DevOps Lead, GDGC PCCOE** (Sep to Dec 2025): designed and led a 3-day cloud and DevOps workshop.

## selected work

- **[Conduit](https://github.com/adityaatre26/Conduit)** · built<br>
  Messy supplier CSVs drift away from the warehouse schema. An LLM proposes the transform, but deterministic rules decide whether it runs and a human approves anything risky.<br>
  Python / FastAPI / PostgreSQL / Next.js
- **[Cloud-Based API Optimization Service](https://github.com/adityaatre26/Cron-jobs)** · shipped<br>
  A slow upstream made every API call slow. Pre-fetching the data on a cron schedule and serving it from a container cut latency from 400ms to under 50ms (about 8x).<br>
  Node.js / Express / Docker / AWS EC2 / GitHub Actions
- **[Real-Time Object Detection](https://github.com/adityaatre26/Object-Detection-WebRTC)** · shipped · [live demo](https://object-detection-webrtc.onrender.com/viewer)<br>
  Streams a phone camera to a browser with live detection boxes. 57.8ms end-to-end latency, with 40% less compute from frame sampling and throttling.<br>
  WebRTC / TensorFlow.js / MediaPipe / Node.js
- **[Nginx load-balancing lab](https://github.com/adityaatre26/Nginx-stuff)** · built<br>
  See load balancing actually happen: Nginx upstreams round-robin across containerized Node servers.<br>
  Nginx / Docker Compose / Node.js

More, including the ones still in design, on the [portfolio](https://aditrere.vercel.app).

## stack

- **Languages:** Go, Python, TypeScript, JavaScript, SQL, C++
- **Backend:** Microservices, REST APIs, PostgreSQL, Redis, Concurrency, Service migration
- **Infra and tools:** AWS (EC2), Docker, GitHub Actions (CI/CD), Linux, Prometheus, k6, Git
- **AI:** AI coding agents, MCP, token optimization

## links

- Portfolio: [aditrere.vercel.app](https://aditrere.vercel.app)
- LinkedIn: [aditya-atre](https://www.linkedin.com/in/aditya-atre-170978291/)
- Email: [aditya.atre26@gmail.com](mailto:aditya.atre26@gmail.com)
- Resume: [PDF](https://aditrere.vercel.app/Aditya_Atre_Resume.pdf)
