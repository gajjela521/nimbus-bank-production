# Nimbus Bank Production Architecture

Nimbus Bank is a state-of-the-art enterprise architecture integrating a robust Java Ingestion pipeline and a Semantic Kernel .NET orchestration backend. It is bundled with a sleek Next.js UI for the frontend.

## 🏛 Architecture Overview

1. **Frontend (Next.js)**: 
   - Uses React and Vanilla CSS (`globals.css`) for a stunning dark-mode banking interface.
   - Designed to run fully statically and communicate precisely with backend APIs natively using `fetch`.
   - Hosted via **GitHub Pages**.

2. **Backend 1: Data Ingestion Pipeline (Java Spring Boot)**:
   - Uses `JSoup` for targeted extraction of website content (ignoring headers/footers).
   - Manipulates DOM data into high-fidelity markdown using `Flexmark`.
   - Fully Validated endpoints and testable JUnit suites.

3. **Backend 2: Multi-Agent Orchestration (.NET C#)**:
   - Built with ASP.NET Core WebAPI.
   - Evaluates intents natively to execute Master-Servant hierarchy logic (`MasterAgent` routes queries to specific Servant agents like `LoanDetailsAgent`).
   - Resolves LLM logic, deterministic outputs, and dynamic RAG logic natively.

---

## 🚀 Live Deployments

### Render.com (Backend)
This repository is configured as a Render Blueprint natively! 
1. Log in to [Render](https://render.com).
2. Go to `Blueprints` -> `New Blueprint Instance` and link this GitHub repository.
3. Render will instantly parse the `render.yaml` configuration at the root of the repo and deploy:
   - `nimbus-bank-java-ingestion`
   - `nimbus-bank-net-orchestrator`
4. Both services will be built from scratch automatically using their attached `Dockerfile` definitions.

### GitHub Pages (Frontend)
The Next.js user interface is deployed strictly via GitHub Actions.
1. Any push to `main` automatically triggers the `.github/workflows/deploy-frontend.yml` action.
2. The Action will build Next.js statically (`output: export`) and deploy it straight to your GitHub Pages URL automatically.
3. Ensure you have enabled **GitHub Actions -> Pages** in your GitHub Repo settings!

---

## 📑 Official Documentation
- **Swagger / OpenAPI**: A rigorous schema bridging the gaps between external components and the internal orchestration layer is defined within `openapi.yaml`. 
- Using Swagger CLI or rendering it visibly ensures robust testability across your API lifecycle.

## 🛠 Local Development
- To run the **Java Pipeline**: `cd nimbus-bank-java-ingestion && mvn spring-boot:run`
- To test the **Java Pipeline**: `mvn test`
- To run the **.NET Backend**: `cd nimbus-bank-net-orchestrator && dotnet run`
- To run the **Next.js app**: `cd nimbus-bank-rag && npm install && npm run dev`
