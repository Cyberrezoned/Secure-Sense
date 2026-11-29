import type { Course } from '../types';

export const advancedCloud: Course = {
  slug: 'advanced-cloud-engineering',
  title: 'Advanced Cloud Engineering',
  tagline: 'Build cloud systems with code, containers, pipelines and monitoring.',
  summary: 'The next stage after Introduction to Cloud Computing: infrastructure as code with Terraform, containers and Kubernetes, CI/CD, monitoring, reliability, architecture and cost optimisation.',
  level: 'Advanced',
  audience: 'Learners who finished Introduction to Cloud Computing and want to build and run real systems.',
  prerequisites: ['Introduction to Cloud Computing completed', 'Basic command-line use', 'A free-tier cloud account and a GitHub account'],
  requires: 'introduction-to-cloud-computing',
  outcomes: [
    'Define cloud resources in Terraform and manage state safely',
    'Build a container image and explain how Kubernetes runs it',
    'Create a CI/CD pipeline that tests and deploys automatically',
    'Set up metrics, logs, alerts and service level objectives',
    'Design for failure with backups, multiple zones and clear recovery targets',
    'Review an architecture for cost, security and reliability',
  ],
  modules: [
    {
      slug: 'infrastructure-as-code',
      title: 'Infrastructure as code',
      summary: 'Describe infrastructure in files that can be reviewed, repeated and rolled back.',
      lessons: [
        {
          slug: 'why-infrastructure-as-code',
          title: 'Why infrastructure as code',
          minutes: 11,
          body: `Clicking through a cloud console works for learning, but it does not scale. Nobody remembers exactly what was clicked, and two environments slowly drift apart.

## What infrastructure as code gives you
Infrastructure as code (IaC) means describing servers, networks, databases and permissions in text files that a tool turns into real resources.
- Repeatable: build identical development, test and production environments
- Reviewable: changes go through pull requests like application code
- Recoverable: rebuild an environment from the files after a disaster
- Documented: the code shows what exists and why

## Tools
- Terraform and its open-source fork OpenTofu work across many providers.
- AWS CloudFormation, Azure Bicep and Google Cloud Deployment Manager are provider-specific.
- Pulumi lets you write infrastructure in general programming languages.

## Declarative style
Most IaC tools are declarative: you describe the end state ("one private bucket with versioning on") and the tool works out what to create, change or delete.

> Treat the cloud console as read-only once you adopt IaC. Manual changes create drift that the next deployment may undo.`,
          activity: 'List every resource behind a small website you know: DNS, hosting, storage, certificates, permissions. Mark which ones could be lost if nobody wrote down how they were created.',
          takeaways: ['IaC makes infrastructure repeatable, reviewable and recoverable.', 'Declarative tools describe the end state.', 'Avoid manual console changes that cause drift.'],
        },
        {
          slug: 'terraform-basics',
          title: 'Terraform basics',
          minutes: 15,
          body: `Terraform reads files written in HCL and talks to provider APIs to create resources.

## A first configuration

~~~
terraform {
  required_providers {
    aws = { source = "hashicorp/aws", version = "~> 5.0" }
  }
}

provider "aws" {
  region = "eu-west-1"
}

resource "aws_s3_bucket" "site" {
  bucket = "my-course-site-12345"
}

resource "aws_s3_bucket_public_access_block" "site" {
  bucket                  = aws_s3_bucket.site.id
  block_public_acls       = true
  block_public_policy     = true
  ignore_public_acls      = true
  restrict_public_buckets = true
}
~~~

## The workflow
1. terraform init downloads the provider.
2. terraform plan shows what will change. Read it carefully every time.
3. terraform apply makes the changes after you confirm.
4. terraform destroy removes everything the configuration manages.

## Variables and outputs
Variables make configurations reusable across environments; outputs print useful values such as a website address. Keep secrets out of files: pass them through environment variables or a secrets manager.`,
          activity: 'Write a Terraform configuration for one private storage bucket with versioning on. Run plan and apply in a free-tier account, then destroy it.',
          takeaways: ['Terraform turns HCL files into real resources.', 'Always read the plan before applying.', 'Keep secrets out of configuration files.'],
        },
        {
          slug: 'state-and-modules',
          title: 'State and modules',
          minutes: 12,
          body: `Terraform keeps a state file that maps your configuration to real resources. Handling state well is what separates hobby use from team use.

## Remote state
By default state is a local file. Teams store it remotely, for example in a private bucket with locking, so two people cannot apply at once and the file is not lost with a laptop. State can contain secrets, so encrypt it and restrict access.

## Modules
A module is a reusable package of resources, such as "a private network with public and private subnets". You write it once and call it for each environment with different variables. Public registries offer well-tested modules, but read them before you trust them.

## Environments
Use separate state for development, staging and production, often in separate cloud accounts, so a mistake in development cannot touch production.

## Safe changes
- Run plan in a pull request so reviewers see the exact effect
- Watch for "destroy" and "replace" in the plan, especially on databases
- Protect critical resources with lifecycle settings that prevent deletion
- Import resources created by hand so Terraform manages them too`,
          activity: 'Turn your bucket configuration into a module and call it twice, for "dev" and "prod", with different names. Describe where you would store each environment’s state.',
          takeaways: ['Store state remotely with locking and encryption.', 'Modules package reusable infrastructure.', 'Separate environments and review plans before applying.'],
        },
      ],
      quiz: [
        { q: 'What is the main risk of making changes by hand in the console after adopting IaC?', options: ['Drift that the next deployment may undo', 'Lower bills', 'Faster builds', 'Better documentation'], answer: 0, why: 'Manual changes make the real state differ from the code.' },
        { q: 'Which Terraform command shows what will change without changing it?', options: ['terraform apply', 'terraform plan', 'terraform destroy', 'terraform init'], answer: 1, why: 'plan previews the changes.' },
        { q: 'Why store Terraform state remotely with locking?', options: ['To make it public', 'So teams share it safely and two applies cannot clash', 'Because local files are illegal', 'To remove the need for plans'], answer: 1, why: 'Locking and shared storage protect state in teams.' },
        { q: 'A plan says it will replace the production database. What should you do?', options: ['Apply quickly', 'Stop and investigate before applying', 'Delete the state file', 'Ignore it'], answer: 1, why: 'Replacing a database can destroy data.' },
      ],
    },
    {
      slug: 'containers',
      title: 'Containers',
      summary: 'Images, orchestration and container security.',
      lessons: [
        {
          slug: 'docker-images',
          title: 'Building container images',
          minutes: 14,
          body: `A container image packages your application, its runtime and its libraries so it runs the same on a laptop, a test server and production.

## A Dockerfile for a Node.js app

~~~
FROM node:22-alpine AS build
WORKDIR /app
COPY package*.json ./
RUN npm ci
COPY . .
RUN npm run build

FROM node:22-alpine
WORKDIR /app
ENV NODE_ENV=production
COPY --from=build /app/dist ./dist
COPY --from=build /app/node_modules ./node_modules
USER node
EXPOSE 3000
CMD ["node", "dist/server.js"]
~~~

## Good habits
- Multi-stage builds keep build tools out of the final image, making it smaller and safer.
- Use small, official base images and pin their versions.
- Copy dependency files before source code so builds reuse cached layers.
- Run as a non-root user, as USER node does above.
- Never bake secrets into images; pass them at runtime.

## Registries
Images are pushed to a registry such as Docker Hub, GitHub Container Registry, Amazon ECR or Google Artifact Registry, then pulled by the platform that runs them.`,
          activity: 'Write a Dockerfile for a small app, build it, check the image size, then rebuild using a multi-stage build and compare.',
          takeaways: ['Images package an app so it runs the same everywhere.', 'Multi-stage builds and small base images shrink and harden images.', 'Run as non-root and never bake in secrets.'],
        },
        {
          slug: 'kubernetes-basics',
          title: 'Kubernetes basics',
          minutes: 14,
          body: `When you run many containers across many machines, you need an orchestrator. Kubernetes is the most widely used.

## Core objects
- Pod: one or more containers that run together, the smallest unit Kubernetes schedules
- Deployment: keeps a set number of identical pods running and rolls out new versions gradually
- Service: a stable address that sends traffic to the healthy pods behind it
- Ingress: routes outside HTTP traffic to services, often with HTTPS
- ConfigMap and Secret: configuration and sensitive values supplied to pods

## Desired state
You declare what you want, for example three replicas of version 1.4, and Kubernetes works continuously to make it true, restarting failed pods and replacing lost machines.

## Health checks
Readiness probes tell Kubernetes when a pod can receive traffic; liveness probes tell it when to restart a stuck pod. Without them, broken pods keep receiving users.

## Do you need it?
Kubernetes is powerful but complex. Managed versions (Amazon EKS, Azure AKS, Google GKE) reduce the work. For small teams, simpler services such as Google Cloud Run or AWS App Runner often meet the need with far less to operate.`,
          activity: 'Run a local Kubernetes cluster with kind or minikube. Deploy your image with three replicas, delete one pod and watch Kubernetes replace it.',
          takeaways: ['Kubernetes keeps declared numbers of pods running.', 'Services and ingress route traffic to healthy pods.', 'Simpler container services may suit small teams better.'],
        },
        {
          slug: 'container-security',
          title: 'Container security',
          minutes: 12,
          body: `Containers add new places for mistakes. Secure each stage from build to run.

## Build
- Scan images for known vulnerabilities with tools such as Trivy or the scanner in your registry, and fail builds on critical issues.
- Rebuild regularly so base images pick up security fixes.
- Keep images minimal: fewer packages mean fewer vulnerabilities.

## Supply chain
- Use trusted base images and pin them by version or digest.
- Generate a software bill of materials (SBOM) so you know what is inside.
- Sign images and verify signatures before deployment where your platform supports it.

## Run
- Run as non-root with a read-only file system where possible.
- Drop Linux capabilities the app does not need and never run privileged containers without a strong reason.
- Set memory and processor limits so one container cannot starve others.
- Use network policies to limit which pods can talk to each other.
- Store secrets in a secrets manager or Kubernetes Secrets with encryption, not in environment files committed to Git.`,
          activity: 'Scan your image with Trivy. Fix at least one finding by changing the base image or removing a package, and record the before and after counts.',
          takeaways: ['Scan and rebuild images regularly.', 'Know and verify what is inside your images.', 'Run containers as non-root with limits and network policies.'],
        },
      ],
      quiz: [
        { q: 'What is a benefit of a multi-stage Docker build?', options: ['Build tools stay out of the final image', 'It needs no base image', 'It stores secrets safely in the image', 'It makes images bigger'], answer: 0, why: 'Only the runtime output is copied into the final stage.' },
        { q: 'Which Kubernetes object keeps a set number of identical pods running?', options: ['Service', 'Deployment', 'Ingress', 'ConfigMap'], answer: 1, why: 'Deployments manage replicas and rollouts.' },
        { q: 'What does a readiness probe decide?', options: ['When a pod may receive traffic', 'The image size', 'The cloud bill', 'The pod’s name'], answer: 0, why: 'Readiness gates traffic to the pod.' },
        { q: 'Which is a container security good practice?', options: ['Run as root', 'Bake API keys into the image', 'Scan images and run as a non-root user', 'Never rebuild images'], answer: 2, why: 'Scanning and least privilege reduce risk.' },
      ],
    },
    {
      slug: 'delivery-and-operations',
      title: 'Delivery and operations',
      summary: 'Pipelines, monitoring and reliability.',
      lessons: [
        {
          slug: 'ci-cd-pipelines',
          title: 'CI/CD pipelines',
          minutes: 14,
          body: `Continuous integration (CI) builds and tests every change automatically. Continuous delivery or deployment (CD) releases tested changes safely and often.

## A GitHub Actions workflow

~~~
name: ci
on:
  pull_request:
  push:
    branches: [main]
jobs:
  test:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with:
          node-version: 22
      - run: npm ci
      - run: npm test
      - run: npm run build
~~~

## A typical pipeline
1. Lint and test on every pull request.
2. Build the image or bundle once.
3. Scan it for vulnerabilities and secrets.
4. Deploy to a staging environment and run smoke tests.
5. Deploy the same build to production, with approval if needed.
6. Roll back automatically or quickly if health checks fail.

## Safer releases
- Blue-green deployments switch traffic between two identical environments.
- Canary releases send a small share of traffic to the new version first.
- Feature flags turn features on without deploying.

## Pipeline security
Pipelines hold powerful credentials. Use short-lived credentials such as OpenID Connect federation to your cloud, protect the main branch and require reviews.`,
          activity: 'Add a GitHub Actions workflow to one of your repositories that installs, tests and builds on every pull request. Break a test on purpose and see the check fail.',
          takeaways: ['CI tests every change; CD releases tested builds.', 'Build once and promote the same artefact.', 'Canary and blue-green releases reduce risk.'],
        },
        {
          slug: 'monitoring-and-alerts',
          title: 'Monitoring and alerts',
          minutes: 13,
          body: `Monitoring tells you whether users are being served well, and helps you find out why when they are not.

## Three kinds of signal
- Metrics: numbers over time, such as requests per second, error rate and response time
- Logs: detailed records of events, best written as structured JSON
- Traces: the path of one request through several services, showing where time is spent

OpenTelemetry is an open standard for collecting all three. Prometheus and Grafana are common open-source tools; every cloud has its own monitoring service too.

## Watch what users feel
For each service track the four golden signals: latency, traffic, errors and saturation (how full resources are).

## Service level objectives
A service level indicator (SLI) measures something users care about, such as the share of requests that succeed in under 500 ms. A service level objective (SLO) sets a target, such as 99.5% over 30 days. The remaining 0.5% is the error budget: while it lasts you can ship freely; when it is used up, you slow down and fix reliability.

## Alerts that help
Alert on symptoms users feel, not on every high CPU reading. Each alert needs an owner and a runbook that says what to check first.`,
          activity: 'Choose one service you use or run. Write two SLIs, an SLO for each, and one alert with its runbook steps.',
          takeaways: ['Metrics, logs and traces answer different questions.', 'SLOs and error budgets balance speed and reliability.', 'Alert on user-facing symptoms with a runbook.'],
        },
        {
          slug: 'reliability-and-recovery',
          title: 'Reliability and recovery',
          minutes: 12,
          body: `Everything fails eventually. Reliable systems are designed to keep working or recover quickly when parts fail.

## Recovery targets
- Recovery time objective (RTO): how long the business can wait for the service to return
- Recovery point objective (RPO): how much recent data the business can afford to lose

A payments system might need an RTO of minutes and an RPO near zero; an internal report might accept a day for both. The targets decide the design and the cost.

## Design for failure
- Run across multiple availability zones
- Keep application servers stateless so any one can be replaced
- Use managed databases with automatic failover and point-in-time recovery
- Put queues between services so a slow part does not stop the rest
- Add timeouts and retries with backoff when calling other services

## Backups and drills
Back up data and configuration, keep copies in another account or region, and protect them from deletion. Run restore drills: a backup is only proven when a restore succeeds within your RTO.

## Learn from incidents
After each outage, write a blameless review with a timeline, causes and actions, and track the actions.`,
          activity: 'For a learning platform, set an RTO and RPO for the course pages and for learner progress. Describe the design and backup plan that meets each.',
          takeaways: ['RTO and RPO set how fast and how completely you must recover.', 'Multiple zones, stateless servers and failover reduce outages.', 'Only a successful restore drill proves a backup.'],
        },
      ],
      quiz: [
        { q: 'What does continuous integration do?', options: ['Builds and tests every change automatically', 'Deletes old servers', 'Writes the code for you', 'Monitors user sign-ins'], answer: 0, why: 'CI runs builds and tests on each change.' },
        { q: 'Which release method sends a small share of users to the new version first?', options: ['Big bang', 'Canary release', 'Manual copy', 'Rollback'], answer: 1, why: 'Canaries limit the impact of a bad release.' },
        { q: 'An SLO is 99.5% successful requests. What is the error budget?', options: ['99.5%', '0.5%', '50%', 'Zero'], answer: 1, why: 'The budget is the allowed failure.' },
        { q: 'The business can lose at most 5 minutes of data. Which target is that?', options: ['RTO', 'RPO', 'SLA', 'CDN'], answer: 1, why: 'RPO is how much recent data you can lose.' },
      ],
    },
    {
      slug: 'architecture',
      title: 'Architecture',
      summary: 'Scaling, cost optimisation and architecture reviews.',
      lessons: [
        {
          slug: 'designing-for-scale',
          title: 'Designing for scale',
          minutes: 13,
          body: `Scaling means handling more users or data without slowing down or failing.

## Vertical and horizontal
Vertical scaling gives one machine more power; it is simple but has limits. Horizontal scaling adds more machines behind a load balancer and grows further, but needs stateless application servers.

## Patterns that help
- Caching: keep frequent results in memory (Redis) or at the edge (a CDN) to cut database load.
- Queues: accept work quickly and process it in the background, for example sending emails or generating certificates.
- Read replicas: copies of the database that serve reads, leaving the primary for writes.
- Autoscaling: add or remove instances based on load.
- Asynchronous design: do not make users wait for work they do not need to see finish.

## Find the real bottleneck
Measure before changing anything. Often the slow part is one missing database index or an unbounded query, not the number of servers.

## Keep it simple
A single well-tuned server and managed database handle more traffic than most new products ever see. Add complexity when measurements show you need it.`,
          activity: 'For a course platform expecting a sudden rush of 10,000 learners after an announcement, list which pages to cache, which work to queue and what to measure first.',
          takeaways: ['Horizontal scaling needs stateless servers.', 'Caching, queues and replicas reduce load.', 'Measure to find the real bottleneck before adding complexity.'],
        },
        {
          slug: 'cost-optimisation',
          title: 'Cost optimisation',
          minutes: 11,
          body: `Cloud cost is an engineering responsibility. The practice of managing it across teams is called FinOps.

## See the spending
Tag every resource with team, project and environment, and use the provider's cost explorer to see cost by tag. Unexplained costs usually point to forgotten resources.

## Common savings
1. Rightsize: move to smaller instances when usage stays low.
2. Schedule: stop development environments outside working hours.
3. Commit: savings plans or reserved instances cut prices for steady workloads in exchange for a one or three-year commitment.
4. Spot or preemptible instances cost much less for work that can be interrupted, such as batch jobs.
5. Storage lifecycle: move old objects to archive classes and delete old snapshots.
6. Data transfer: serve through a CDN and keep chatty services in the same zone.

## Unit cost
Track cost per useful unit, such as cost per active learner or per delivery tracked. If the unit cost rises, investigate even when the total bill looks fine.

## Balance
The cheapest design is not always right. Weigh savings against reliability, security and engineers' time.`,
          activity: 'Using a real or sample cloud bill, find the three largest costs and propose one saving for each with an estimated amount.',
          takeaways: ['Tags make spending visible by team and project.', 'Rightsizing, scheduling and commitments cut costs.', 'Track cost per unit, not just the total.'],
        },
        {
          slug: 'architecture-reviews',
          title: 'Architecture reviews',
          minutes: 12,
          body: `An architecture review checks a design against what matters before problems become expensive. The major providers publish frameworks for this, such as the AWS Well-Architected Framework.

## The pillars
- Operational excellence: can we deploy, monitor and change it safely?
- Security: identities, data protection, network controls, detection
- Reliability: recovery targets, failure handling, backups
- Performance efficiency: the right resources, measured and tuned
- Cost optimisation: no waste, costs understood
- Sustainability: using no more resources than needed

## Running a review
1. Draw the current architecture with data flows.
2. Walk through questions for each pillar with the people who build and run the system.
3. Record risks, ranked high, medium or low.
4. Agree improvements with owners and dates.
5. Repeat after major changes, or every six to twelve months.

## Architecture decision records
Write a short record for each significant decision: the context, the options, the choice and its consequences. Future engineers then understand why things are the way they are.`,
          activity: 'Review the design from your final project against the six pillars. List at least two risks per pillar and one improvement for each high risk.',
          takeaways: ['Reviews check designs against six pillars.', 'Record risks with owners and dates.', 'Decision records explain why choices were made.'],
        },
      ],
      quiz: [
        { q: 'What does horizontal scaling require of application servers?', options: ['They are stateless', 'They are very large', 'They have no logs', 'They share one disk'], answer: 0, why: 'Any server must be able to handle any request.' },
        { q: 'Where should sending thousands of emails usually happen?', options: ['In the user’s request while they wait', 'In a background queue', 'In the browser', 'In DNS'], answer: 1, why: 'Queues keep requests fast.' },
        { q: 'Which saving suits steady, predictable workloads?', options: ['Spot instances', 'Savings plans or reserved instances', 'Deleting backups', 'Turning off monitoring'], answer: 1, why: 'Commitments reduce prices for steady use.' },
        { q: 'What is an architecture decision record?', options: ['A billing report', 'A short note of a decision, its options and consequences', 'A log file', 'A firewall rule'], answer: 1, why: 'It preserves why choices were made.' },
      ],
    },
  ],
  project: {
    title: 'Ship an application with code, a pipeline and monitoring',
    brief: 'Deploy a small containerised application to the cloud using infrastructure as code and a CI/CD pipeline, add monitoring with an SLO, and document how to recover and how to remove everything.',
    deliverables: ['Repository with Terraform, Dockerfile, pipeline and README', 'The live address of the running application', 'A dashboard or screenshot of metrics and one alert', 'A design note with RTO, RPO, monthly cost estimate and teardown steps'],
    checks: ['All infrastructure is created from code, not by hand', 'The pipeline tests before it deploys', 'No secrets are committed to the repository', 'An SLO and an alert are defined with a runbook', 'Running terraform destroy removes everything, and the note says so'],
  },
};
