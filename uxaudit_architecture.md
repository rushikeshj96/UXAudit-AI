# UXAudit AI - Enterprise Architecture Documentation

## 1. Complete Folder Tree

```text
uxaudit-ai/
├── apps/
│   ├── admin/
│   ├── api/
│   ├── dashboard/
│   └── web/
├── packages/
│   ├── analytics/
│   ├── api-client/
│   ├── auth/
│   ├── constants/
│   ├── design-system/
│   ├── eslint-config/
│   ├── shared-utils/
│   ├── ts-config/
│   ├── types/
│   └── ui/
├── infrastructure/
│   ├── aws/
│   ├── backups/
│   ├── docker/
│   ├── github-actions/
│   ├── logging/
│   ├── monitoring/
│   ├── nginx/
│   ├── security/
│   └── terraform/
├── docs/
│   ├── api-docs/
│   ├── architecture/
│   ├── contributing/
│   ├── database/
│   ├── deployment/
│   ├── figma/
│   ├── prd/
│   └── user-flows/
├── prisma/
│   ├── factories/
│   ├── migrations/
│   ├── seed/
│   └── schema.prisma
├── .env.development
├── .env.local
├── .env.production
├── .env.staging
├── .gitignore
├── package.json
├── pnpm-workspace.yaml
├── README.md
└── turbo.json
```

## 2. Folder Purpose Explanation

### Apps Structure (`apps/`)

*   **`apps/web`**: Marketing website for UXAudit AI. Contains public-facing pages (Landing Page, Features, Pricing, Blog, Contact). Handles initial user acquisition and routes users to the dashboard for authentication.
*   **`apps/dashboard`**: The main SaaS application where users interact with the core product. Contains authenticated views for managing projects, initiating new audits, viewing audit history, reading reports, and managing billing/settings.
*   **`apps/admin`**: Internal administrative portal for staff to manage users, monitor audits, track revenue, manage blog content, and handle support tickets.
*   **`apps/api`**: The core Node.js backend. Hosts the REST API endpoints, handles business logic, interacts with the database (Prisma), integrates AI services (OpenAI GPT Vision), manages payments (Stripe), and handles asynchronous jobs.

### Frontend Folder Structure (Inside `apps/web`, `apps/dashboard`, `apps/admin`)
Follows a scalable feature-driven Next.js App Router architecture:

*   **`app/`**: Next.js App Router pages, layouts, and route groups.
*   **`components/`**: Highly reusable components organized by type:
    *   `ui/`: Base Shadcn UI components.
    *   `layout/`: Shells, headers, sidebars.
    *   `navigation/`: Menus, breadcrumbs, links.
    *   `forms/`: Inputs, selects, form wrappers (React Hook Form + Zod).
    *   `charts/`: Recharts/Chart.js wrappers.
    *   `tables/`: Data tables with pagination/sorting.
    *   `modals/`, `cards/`, `loaders/`, `empty-states/`, `error-states/`.
*   **`features/`**: Domain-specific modules encapsulating logic, components, and state (e.g., `authentication/`, `audits/`, `reports/`). Ensures high cohesion.
*   **`hooks/`**: Custom React hooks.
*   **`lib/`**: Third-party library initializations (e.g., Clerk, Stripe, Prisma clients, Axios).
*   **`services/`**: API fetching logic and TanStack Query mutations/queries.
*   **`store/`**: Global state management (Zustand).
*   **`types/`**: TypeScript interfaces and types specific to the app.
*   **`utils/`**: Helper functions (date formatting, text manipulation).
*   **`constants/`**: Hardcoded values, enums, configuration objects.
*   **`providers/`**: React Context providers (Theme, Auth, QueryClient).
*   **`styles/`**: Global CSS, Tailwind configurations.
*   **`assets/`**: Static images, icons, fonts.
*   **`config/`**: App-specific environment configurations.
*   **`middleware/`**: Next.js edge middleware for routing, auth checks, and redirects.

### Backend Folder Structure (Inside `apps/api`)
Follows a modular, domain-driven design pattern to ensure clean separation of concerns:

*   **`src/`**: Main source code.
*   **`config/`**: Environment variable validation and backend settings.
*   **`controllers/`**: Request handlers mapping HTTP requests to service calls.
*   **`routes/`**: Express Router definitions.
*   **`services/`**: Core business logic and use case execution.
*   **`repositories/`**: Database abstraction layer (wraps Prisma calls).
*   **`middlewares/`**: Express middlewares (auth, error handling, rate limiting).
*   **`validators/`**: Request body/query validation schemas (Zod).
*   **`dtos/`**: Data Transfer Objects defining expected data shapes.
*   **`entities/`**: Domain models (if adopting strict DDD).
*   **`modules/`**: Domain boundaries containing related controllers, services, and routes (e.g., `users/`, `audits/`, `billing/`).
*   **`utils/`, `constants/`, `types/`**: Shared helpers, constants, and types.
*   **`events/`**: Event emitters and listeners for decoupled logic.
*   **`jobs/` & `queues/`**: Background task definitions (e.g., BullMQ) for heavy AI processing.
*   **`webhooks/`**: Endpoints for third-party webhooks (Stripe, Clerk).
*   **`providers/` & `integrations/`**: Third-party service adapters (Resend, OpenAI, S3).
*   **`logs/`**: Application logging configuration (Winston/Pino).

### AI Architecture (Inside `apps/api/src/modules/ai/`)
Separated AI concerns for maintainability and iteration:

*   **`vision-analysis/`**: Logic for sending UI screenshots to GPT-4 Vision and extracting structural metadata.
*   **`prompt-engineering/`**: Centralized prompt templates, variables, and versioning.
*   **`recommendation-engine/`**: Algorithms for matching identified issues with actionable solutions.
*   **`scoring-engine/`**: Heuristics and AI-assisted calculation of UX scores based on findings.
*   **`report-generator/`**: Assembly of AI outputs into a cohesive, structured JSON for the frontend to render.
*   **`redesign-engine/`**: Advanced capabilities (future) to generate suggested UI redesigns.
*   **`accessibility-engine/`**: Specific focus on WCAG compliance analysis.
*   **`conversion-engine/`**: Analysis focused on CRO (Conversion Rate Optimization).

### Shared Packages (`packages/`)
Promotes code reuse across the monorepo:

*   **`ui/`**: Shared React components (Shadcn UI) used across web, dashboard, and admin.
*   **`types/`**: Global TypeScript types (API responses, DB schemas) shared between frontend and backend.
*   **`constants/`**: Shared constants (status codes, role enums).
*   **`eslint-config/` & `ts-config/`**: Centralized linting and TS configurations.
*   **`shared-utils/`**: Agnostic helper functions (validation rules, date formatters).
*   **`api-client/`**: Auto-generated or hand-written Axios/fetch wrappers for the backend API.
*   **`auth/`**: Shared Clerk logic or wrappers.
*   **`analytics/`**: Shared PostHog initialization and tracking wrappers.
*   **`design-system/`**: Tailwind presets, design tokens, and CSS variables.

### Database Architecture (`prisma/`)
*   **`schema.prisma`**: The single source of truth for the database schema.
*   **`migrations/`**: Automatically generated SQL migration files.
*   **`seed/`**: Scripts to populate the database with initial data (roles, admin users).
*   **`factories/`**: Data generation scripts for testing and local development.

### Infrastructure (`infrastructure/`)
Infrastructure as Code (IaC) and deployment configurations:

*   **`docker/`**: `Dockerfile`s and `docker-compose.yml` for local dev and production.
*   **`nginx/`**: Reverse proxy configurations, SSL setup.
*   **`aws/`**: AWS-specific deployment scripts (ECS, S3 buckets, RDS).
*   **`terraform/`**: Terraform states and definitions for provisioning infrastructure.
*   **`github-actions/`**: CI/CD pipeline definitions for building, testing, and deploying.
*   **`monitoring/`**: Grafana/Prometheus configurations.
*   **`logging/`**: ELK stack or Datadog configurations.
*   **`security/`**: WAF rules, network policies.
*   **`backups/`**: Automated database and storage backup scripts.

### Documentation (`docs/`)
*   **`prd/`**: Product Requirements Documents detailing features and user stories.
*   **`api-docs/`**: OpenAPI/Swagger documentation.
*   **`database/`**: ER diagrams and schema descriptions.
*   **`architecture/`**: System architecture diagrams and technical decisions (ADRs).
*   **`deployment/`**: Runbooks and deployment guides.
*   **`contributing/`**: Guidelines for developers joining the project.
*   **`user-flows/`**: Diagrams illustrating user journeys.
*   **`figma/`**: Links and exports from Figma design files.

## 3. Scalable Architecture Reasoning

This architecture is designed for an enterprise environment scaling to 100,000+ users. It achieves this through:
*   **Separation of Concerns:** By isolating marketing, core product, and admin interfaces, we reduce bundle sizes, prevent deployment bottlenecks, and allow specialized teams to own specific domains.
*   **API-First Backend:** The backend acts as an independent service. This allows it to serve multiple clients (web, mobile app, public API for integrations) without tight coupling.
*   **Background Processing:** AI operations are inherently slow and prone to timeouts. By utilizing background queues (e.g., BullMQ) in the backend, the user experience remains fast, and intensive processing is offloaded to scalable worker nodes.
*   **Stateless Services:** Applications are stateless, relying on Redis for caching/sessions and PostgreSQL for persistent data, enabling horizontal scaling via container orchestration (Kubernetes/ECS).

## 4. Monorepo Strategy

We use a Monorepo tool like **Turborepo** or **Nx** to manage this structure.
*   **Code Sharing:** Packages like `@uxaudit/ui` or `@uxaudit/types` are seamlessly imported across all apps, eliminating out-of-sync type definitions or duplicated UI code.
*   **Atomic Commits:** A single PR can contain a database migration, a backend API change, and the corresponding frontend implementation, ensuring version consistency.
*   **Optimized CI/CD:** Tools like Turborepo intelligently cache build artifacts. If a PR only modifies the `web` app, CI skips testing and building `api` or `dashboard`, drastically reducing pipeline durations.

## 5. Feature-Based Architecture Strategy (Frontend)

Instead of grouping files by technical role (e.g., all components in one massive folder, all hooks in another), we group by **Feature**.
*   In `apps/dashboard/src/features/audits`, you will find:
    *   `components/`: AuditCard, AuditList
    *   `hooks/`: useAudits, useCreateAudit
    *   `services/`: auditApi.ts
    *   `types/`: Audit interface
*   **Why?** When a developer is tasked with modifying the "Audits" feature, they don't have to jump across the entire file tree. Everything related is colocated. It prevents the `components` folder from becoming a graveyard of 500 unrelated files.

## 6. Backend Module Strategy

The backend follows **Domain-Driven Design (DDD)** principles.
*   The `modules/` directory acts similarly to frontend features. The `modules/audits` folder contains its own `controller`, `service`, `repository`, and `dto`.
*   **Why?** It ensures high cohesion. If the audit logic needs to be extracted into a separate microservice in the future, the code is already encapsulated, making the extraction straightforward. It prevents the classic "fat controller" or "god service" anti-pattern.

## 7. Shared Package Strategy

The `packages/` directory ensures DRY (Don't Repeat Yourself) principles:
*   **Consistency:** The `ui` package ensures the dashboard and admin panel look identical, utilizing the same Design System (Tailwind/Shadcn).
*   **Type Safety:** The `types` package shares Prisma models and API schemas with the frontend. If a backend engineer renames a field in a DTO, the frontend build immediately fails, catching integration bugs at compile time.
*   **Standardization:** The `eslint-config` enforces identical code styles across all apps and packages.

## 8. Deployment Strategy

*   **Frontend Apps (Web, Dashboard, Admin):** Deployed to modern edge networks like **Vercel** or **AWS Amplify** for global CDN distribution, automatic SSL, and preview environments per Pull Request.
*   **Backend API:** Containerized via Docker and deployed to **AWS ECS (Fargate)** or a **Kubernetes cluster**. This allows auto-scaling based on CPU/memory usage or queue length.
*   **Database:** **AWS RDS for PostgreSQL** (multi-AZ for high availability) with automated daily backups and point-in-time recovery.
*   **Storage:** **AWS S3** for storing user-uploaded screenshots and generated PDF reports, served via CloudFront CDN.

## 9. CI/CD Structure

Utilizing **GitHub Actions**:
1.  **PR Checks (Continuous Integration):**
    *   Trigger on open PR.
    *   Run Linting (`eslint`), Formatting (`prettier`), and Typechecking (`tsc`).
    *   Run Unit and Integration Tests.
    *   Turborepo ensures only affected apps are tested.
2.  **Preview Deployments:** Vercel automatically deploys a preview URL for the frontend apps. Backend PRs might spin up ephemeral environments if configured.
3.  **Production Deployment (Continuous Deployment):**
    *   Merge to `main`.
    *   Build Docker images and push to AWS ECR.
    *   Update ECS task definitions to deploy new backend containers.
    *   Vercel promotes the `main` branch to production domains.
    *   Run Prisma migrations before traffic shifts.

## 10. Future Scalability Considerations

*   **Microservices Transition:** The modular backend structure prepares the application for splitting into microservices (e.g., moving AI processing to a dedicated Python/FastAPI service) if Node.js becomes a bottleneck.
*   **Multi-Tenancy:** Prisma schema must inherently support `workspaceId` or `organizationId` on all core entities to ensure data isolation. RLS (Row Level Security) in PostgreSQL can be enabled for stricter tenant isolation.
*   **Global Caching:** As read loads increase, implementing Redis (ElastiCache) for caching AI results and API responses will be necessary.
*   **Event-Driven Architecture:** Utilizing tools like Apache Kafka or AWS EventBridge for complex asynchronous workflows (e.g., Audit Completed -> Generate Report -> Send Email -> Update Analytics).

## 11. Environment Files

*   **`.env.local`**: Developer-specific configurations (e.g., local database URL, local Redis, personal Stripe/OpenAI test keys). This file is Git-ignored and never committed.
*   **`.env.development`**: Shared development settings used by the team (e.g., a shared staging database URL, development flags).
*   **`.env.staging`**: Variables for the staging environment (pre-production testing), pointing to staging databases and staging APIs (Stripe Test Mode).
*   **`.env.production`**: The holy grail. Contains live production secrets, live database URLs, production Stripe keys, and high-limit OpenAI keys. These are typically injected via CI/CD pipelines or secret managers (AWS Secrets Manager) rather than existing as physical files on servers.
