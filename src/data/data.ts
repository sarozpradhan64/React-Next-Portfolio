import { Layers, Server, Sparkles, Cloud } from "lucide-react";
import { Capability } from "@/types/capability";

export const capabilitiesData: Capability[] = [
  {
    title: "Enterprise Web & SaaS Architecture",
    slug: "enterprise-web-saas-architecture",
    icon: Layers,
    tagline: "Scalable multi-tenant SaaS platforms, applicant tracking systems, and LMS platforms.",
    description:
      "Building multi-tenant HRMS, ATS, and LMS platforms using Laravel, Next.js, and React.",
    overview:
      "I specialize in taking complex enterprise web and SaaS applications from database modeling and architecture design through production rollout. My approach centers on domain-driven modular boundaries, strictly isolated multi-tenant database designs, and reactive frontends that provide sub-second responses even when managing hundreds of thousands of corporate records.",
    pillars: [
      {
        title: "Multi-Tenant Data Modeling & Isolation",
        description:
          "Designing secure row-level and schema-based tenancy architectures that strictly partition sensitive corporate records while maximizing resource efficiency across thousands of client companies.",
      },
      {
        title: "Domain-Driven Service Layer Pattern",
        description:
          "Decoupling business logic from framework controllers into reusable service classes, repositories, and transactional pipelines to guarantee testability and zero code regression.",
      },
      {
        title: "Hierarchical Role-Based Access Control (RBAC)",
        description:
          "Building fine-grained permission matrices and guard middleware catering to multi-tiered organizational hierarchies, division managers, department heads, and compliance auditors.",
      },
      {
        title: "Modern Reactive Admin Dashboards",
        description:
          "Engineering responsive, accessible interfaces in Next.js, React, and Tailwind CSS with real-time state updates, rich data tables, and dynamic charting.",
      },
    ],    deliverables: [
      "End-to-End Enterprise SaaS Product Architecture",
      "Multi-Tenant Database Schema with Query Optimization",
      "Granular RBAC Authorization Engine",
      "Custom Analytical Dashboards & Reporting Engines",
      "Dynamic PDF Generation & Cryptographic Verification Pipelines",
    ],
    caseStudies: [
      {
        title: "Recruitment Management System (Kumari Job)",
        slug: "recruitment-management-system",
        description:
          "Enterprise ATS serving 5,000+ registered companies with automated hiring pipelines and multi-criteria candidate filtering.",
      },
      {
        title: "Training Management System (Kumari Job)",
        slug: "training-management-system",
        description:
          "Full LMS platform powering student cohorts, high-concurrency online examinations, and verifiable QR-coded certificates.",
      },
      {
        title: "HRMS (Kumari Job)",
        slug: "hrms",
        description:
          "Multi-tenant HRMS unifying biometric attendance, leave workflows, and automated payroll calculations.",
      },
    ],  },
  {
    title: "Backend APIs & High-Concurrency Systems",
    slug: "backend-apis-high-concurrency-systems",
    icon: Server,
    tagline: "High-throughput, low-latency REST and GraphQL APIs powering web & mobile clients.",
    description:
      "Designing RESTful and GraphQL APIs with Django REST Framework, FastAPI, and Laravel for web and mobile clients.",
    overview:
      "Backend systems must remain rock-solid under volatile traffic spikes. I design and optimize distributed API backends with Django REST Framework, FastAPI, and Laravel, focusing on lean JSON serialization, strategic caching layers, database execution plan optimization, and non-blocking background queue workflows.",
    pillars: [
      {
        title: "Sub-100ms API Response Optimization",
        description:
          "Structuring lean resource representations, selective relationship loading, and distributed Redis key-value caching to deliver lightning-fast responses on high-traffic endpoints.",
      },
      {
        title: "Database Query Tuning & Indexing",
        description:
          "Analyzing MySQL and PostgreSQL execution plans (EXPLAIN), eliminating N+1 query bottlenecks, and constructing composite indices for multi-criteria filtering.",
      },
      {
        title: "Asynchronous Queue & Job Scheduling",
        description:
          "Offloading computationally heavy tasks, transactional notifications, and media processing to background worker queues to ensure HTTP request-response cycles remain instantaneous.",
      },
      {
        title: "API Security & Contract Design",
        description:
          "Implementing stateless JWT authentication, OAuth2 flows, rate limiting, and defensive request validation schemas.",
      },
    ],    deliverables: [
      "High-Performance RESTful and GraphQL API Backends",
      "Mobile Backend-as-a-Service (BaaS) Architecture",
      "Redis In-Memory Caching & Session Layer",
      "Background Queue Architecture for Batch Operations",
      "Comprehensive OpenAPI / Swagger Documentation",
    ],
    caseStudies: [
      {
        title: "Jobseeker Mobile App Backend (Kumari Job)",
        slug: "jobseeker-app",
        description:
          "High-performance mobile API engine serving thousands of active job seekers across Nepal with instant search feeds.",
      },
      {
        title: "Kumari Job Portal Core API (Kumari Job)",
        slug: "kumari-job-web",
        description:
          "High-throughput job portal backend with Firebase real-time data sync and indexed applicant matching.",
      },
      {
        title: "BlazeCodes Content Engine",
        slug: "blazecodes",
        description:
          "Fast RESTful content API delivering Markdown articles with category hierarchies and search.",
      },
    ],  },
  {
    title: "AI & LLM Workflow Integration",
    slug: "ai-llm-workflow-integration",
    icon: Sparkles,
    tagline: "Embedding Large Language Models, automated resume parsing, and semantic search into production software.",
    description:
      "Embedding LLM pipelines, automated document/resume parsing, and intelligent search into business applications.",
    overview:
      "Artificial Intelligence yields the greatest value when seamlessly integrated into everyday business software. I architect end-to-end LLM integration pipelines that ingest unstructured PDFs, extract structured entity relationships, index vector embeddings for semantic search, and provide contextual recommendations with deterministic error guardrails.",
    pillars: [
      {
        title: "Automated Document & Resume Parsing",
        description:
          "Constructing robust extraction pipelines that ingest messy PDF/DOCX resumes and convert candidate experience, educational credentials, and skills into validated JSON schemas.",
      },
      {
        title: "Vector Embeddings & Semantic Search",
        description:
          "Generating contextual text embeddings and storing them in vector databases (pgvector) to deliver conceptual search that goes far beyond simple keyword matching.",
      },
      {
        title: "Deterministic Prompt Engineering & Guardrails",
        description:
          "Authoring structured prompt architectures with schema enforcement, token budget constraints, and automated retry mechanisms for reliable outputs in critical workflows.",
      },
      {
        title: "Cost & Latency Optimization",
        description:
          "Implementing multi-tiered semantic caching, token optimization, and intelligent model routing (e.g. lightweight models for classification, larger models for reasoning).",
      },
    ],    deliverables: [
      "Automated Resume & Document Parsing Pipelines",
      "Vector-Powered Semantic Match Engines",
      "Intelligent Chatbots & Workflow Copilots",
      "Token Caching & Cost-Optimization Proxies",
      "Deterministic Data Extraction Microservices",
    ],
    caseStudies: [
      {
        title: "Applicant Tracking AI Filtering (Concept & Integration)",
        slug: "recruitment-management-system",
        description:
          "Candidate skill matching and experience scoring against enterprise job requirements.",
      },
      {
        title: "BlazeCodes Technical Publishing Summarizer",
        slug: "blazecodes",
        description:
          "Automated article metadata generation, technical keyword extraction, and readability scoring.",
      },
    ],  },
  {
    title: "DevOps, Cloud & Cross-Platform Mobile",
    slug: "devops-cloud-cross-platform-mobile",
    icon: Cloud,
    tagline: "Containerized deployments, Linux VPS administration, and cross-platform mobile apps.",
    description:
      "Deploying containerized apps via Docker, Nginx, Gunicorn on Linux VPS, and shipping React Native mobile apps.",
    overview:
      "True full-stack engineering extends all the way to production infrastructure and mobile clients. I configure resilient Linux VPS environments containerized with Docker, implement secure Nginx reverse proxies with automated SSL, configure database backup pipelines, and ship cross-platform mobile apps using React Native.",
    pillars: [
      {
        title: "Docker Containerization & Environment Parity",
        description:
          "Containerizing web servers, PHP/Python runtimes, caching layers, and databases with Docker Compose to guarantee seamless parity from local development to production VPS.",
      },
      {
        title: "Hardened Linux VPS Administration",
        description:
          "Configuring Ubuntu Linux servers, UFW firewalls, SSH key access policies, automated security patches, and systemd service daemons for 24/7 reliability.",
      },
      {
        title: "Nginx Reverse Proxy & SSL Automation",
        description:
          "Engineering high-performance Nginx configs with Gunicorn/PHP-FPM socket connections, Brotli/Gzip compression, HTTP/2, and Certbot Let's Encrypt automated SSL renewals.",
      },
      {
        title: "Cross-Platform Mobile Application Delivery",
        description:
          "Developing native-performing iOS and Android apps with React Native, integrated with Firebase Cloud Messaging (FCM) for push notifications and offline data resilience.",
      },
    ],    deliverables: [
      "Production-Grade Docker Compose Orchestration",
      "Hardened Linux VPS Setup & Server Provisioning",
      "Nginx Reverse Proxy & Load Balancing Configuration",
      "Automated Offsite Database Backup Pipelines",
      "Cross-Platform React Native Mobile Applications",
    ],
    caseStudies: [
      {
        title: "Pasa HRMS Infrastructure (Pasa International)",
        slug: "pasa-hrms",
        description:
          "Fully containerized Laravel application with Docker on Linux VPS, Nginx reverse proxy, and automated daily database snapshot storage.",
      },
      {
        title: "Kumari Jobseeker Mobile App (Kumari Job)",
        slug: "jobseeker-app",
        description:
          "React Native / mobile client integration with Firebase Cloud Messaging delivering real-time interview notifications.",
      },
      {
        title: "Ubuntu Server Production Deployments",
        description:
          "Hardened Nginx + Gunicorn deployments for Django and Laravel platforms with SSL automation.",
      },
    ],  },
];

const data = {
  services: capabilitiesData,
};

export default data;
