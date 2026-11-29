import type { Course } from '../types';

export const introCloud: Course = {
  slug: 'introduction-to-cloud-computing',
  title: 'Introduction to Cloud Computing',
  tagline: 'Understand how the cloud works, what it costs and how to use it safely.',
  summary: 'A self-paced beginner course on cloud service models, compute, storage, databases, networking, identity, security and cost, ending with a website you deploy yourself.',
  level: 'Beginner',
  audience: 'Students, IT support staff, developers and business owners new to the cloud.',
  prerequisites: ['Comfort using a computer and a web browser', 'An email address and a payment card for a free-tier account (optional; you can follow without one)', 'No programming experience needed'],
  outcomes: [
    'Explain IaaS, PaaS and SaaS and the shared responsibility model',
    'Choose between virtual machines, containers and serverless for a simple workload',
    'Describe object, block and file storage and managed databases',
    'Set up identity and access with least privilege and MFA',
    'Read a cloud bill and set a budget alert',
    'Deploy a static website on a cloud service',
  ],
  modules: [
    {
      slug: 'cloud-basics',
      title: 'Cloud basics',
      summary: 'What the cloud is, the service models and where it runs.',
      lessons: [
        {
          slug: 'what-the-cloud-is',
          title: 'What the cloud is',
          minutes: 11,
          body: `Cloud computing means renting computing resources, such as servers, storage and databases, over the internet and paying for what you use, instead of buying and running your own hardware.

## Five characteristics
The US National Institute of Standards and Technology describes cloud computing with five features:
- On-demand self-service: you create resources yourself in minutes, without calling anyone
- Broad network access: you reach them over the internet
- Resource pooling: the provider shares large data centres between many customers
- Rapid elasticity: you can grow or shrink quickly
- Measured service: usage is metered and billed

## The big providers
Amazon Web Services (AWS), Microsoft Azure and Google Cloud are the largest. Others include Oracle Cloud, DigitalOcean and Hetzner, and platforms built on top of them such as Vercel and Netlify.

## Why organisations use it
- Start quickly without buying servers
- Scale up for busy periods and down afterwards
- Use managed services so a provider handles patching and backups
- Reach users in many regions

## Trade-offs
Costs can grow without notice, you depend on the provider and your internet connection, and moving away later takes effort. In Nigeria, bills in US dollars also expose you to exchange-rate changes.`,
          activity: 'List three services you use daily that run in the cloud. For each, guess which provider might host it and what would happen if it went offline.',
          takeaways: ['Cloud means renting computing over the internet and paying for use.', 'Self-service, elasticity and metering define it.', 'Costs, dependence and exchange rates are real trade-offs.'],
        },
        {
          slug: 'service-models',
          title: 'Service models and shared responsibility',
          minutes: 12,
          body: `Cloud services differ in how much the provider manages for you.

## Three models
- Infrastructure as a Service (IaaS): you rent virtual machines, networks and disks. You manage the operating system and everything above it. Example: an AWS EC2 virtual machine.
- Platform as a Service (PaaS): you bring your application code; the provider runs the servers and runtime. Examples: Google App Engine, Azure App Service, Vercel.
- Software as a Service (SaaS): you use finished software in the browser. Examples: Gmail, Microsoft 365, Zoho Mail.

A simple comparison is transport: IaaS is renting a car, PaaS is a taxi, SaaS is a bus.

## Shared responsibility
Security is split between you and the provider.
- The provider always secures the physical data centres, hardware and core network.
- With IaaS, you secure the operating system, patches, firewall settings, applications and data.
- With SaaS, you still control who has accounts, their passwords and MFA, and what data you put in.

> Whatever the model, you are always responsible for your data and who can access it. Most cloud breaches come from customer settings, not provider failures.`,
          activity: 'For a small online shop, decide whether you would use IaaS, PaaS or SaaS for the website, the email and the accounts package. Explain each choice in one sentence.',
          takeaways: ['IaaS, PaaS and SaaS hand more management to the provider in turn.', 'Security responsibility is shared.', 'You always own your data and access settings.'],
        },
        {
          slug: 'regions-and-availability',
          title: 'Regions and availability',
          minutes: 10,
          body: `Cloud providers run data centres in many places, and where you put things affects speed, cost, law and resilience.

## Regions and zones
- A region is a geographic area, such as Europe (Ireland) or Africa (Cape Town).
- An availability zone is one or more separate data centres inside a region, with independent power and networking.

Running copies of a system in two zones keeps it online if one data centre fails. Running in two regions protects against a whole region failing, at higher cost and complexity.

## Choosing a region
1. Latency: closer to your users usually means faster. For Nigerian users, regions in Africa or southern Europe are often closer than the United States.
2. Law: data protection rules may affect where personal data can be stored or transferred.
3. Price: the same service can cost different amounts in different regions.
4. Service availability: not every service exists in every region.

## Content delivery networks
A CDN such as Cloudflare or Amazon CloudFront caches images and pages in many cities worldwide, including Lagos, so users download them from nearby even when your main server is far away.`,
          activity: 'Look up which regions one provider offers in Africa and Europe. Choose a region for a Lagos-based learning app and justify it on latency, law and price.',
          takeaways: ['Regions are areas; zones are separate data centres within them.', 'Use multiple zones for resilience.', 'Choose regions on latency, law, price and service availability.'],
        },
      ],
      quiz: [
        { q: 'Which is an example of SaaS?', options: ['A virtual machine you patch yourself', 'Web-based email such as Gmail', 'A rented physical server', 'A data centre you build'], answer: 1, why: 'SaaS is finished software used in the browser.' },
        { q: 'With IaaS, who patches the operating system?', options: ['The provider', 'You, the customer', 'Nobody', 'The internet service provider'], answer: 1, why: 'With IaaS the customer manages the OS and above.' },
        { q: 'Why run a system in two availability zones?', options: ['To keep it online if one data centre fails', 'To make it cheaper', 'To avoid needing backups', 'To change its programming language'], answer: 0, why: 'Zones fail independently.' },
        { q: 'Which is a real trade-off of the cloud for a Nigerian business?', options: ['It never costs money', 'Bills in dollars expose it to exchange-rate changes', 'It cannot be reached from Nigeria', 'It removes all security duties'], answer: 1, why: 'Foreign-currency billing affects costs in naira.' },
      ],
    },
    {
      slug: 'core-services',
      title: 'Core services',
      summary: 'Compute, storage and databases.',
      lessons: [
        {
          slug: 'compute',
          title: 'Compute: VMs, containers and serverless',
          minutes: 13,
          body: `Compute is where your code runs. Clouds offer three main ways to run it.

## Virtual machines
A virtual machine (VM) is a complete computer in software, with its own operating system. You choose the size (processors and memory) and pay while it runs. VMs give the most control and suit software that expects a normal server. You must patch and manage them.

## Containers
A container packages an application with everything it needs, but shares the host's operating system kernel, so it starts faster and uses less memory than a VM. Docker builds containers; services such as AWS ECS, Google Cloud Run and Azure Container Apps run them for you.

## Serverless functions
With serverless, such as AWS Lambda or Azure Functions, you upload a function and the provider runs it only when a request or event arrives. You pay per run, and it scales automatically, even to zero. It suits short tasks: resizing an image, handling a form, sending an email.

## Choosing
- Old software that needs a full server: VM
- A web application you want to move between environments: container
- Small event-driven tasks with uneven traffic: serverless

Many systems mix all three.`,
          activity: 'For each of these, choose VM, container or serverless and explain why: a nightly report, an accounting package that needs Windows Server, a web API with steady traffic.',
          takeaways: ['VMs give full control and full responsibility.', 'Containers package an app to run the same way anywhere.', 'Serverless runs short functions on demand and bills per run.'],
        },
        {
          slug: 'storage',
          title: 'Storage',
          minutes: 11,
          body: `Clouds offer different types of storage for different jobs.

## Object storage
Object storage, such as Amazon S3, Azure Blob Storage and Google Cloud Storage, keeps files as objects in buckets, reached over the web. It is cheap, practically unlimited and very durable. Use it for images, videos, backups, logs and static websites.

## Block storage
Block storage is a virtual disk attached to one virtual machine, like a hard drive. Use it for a VM's operating system and databases you run yourself.

## File storage
File storage is a shared network drive that several machines can use at once, such as Amazon EFS or Azure Files.

## Storage classes and lifecycle
Object storage offers cheaper classes for data you rarely read, such as archives, with slower or paid retrieval. Lifecycle rules move or delete objects automatically after a set time.

## The most common cloud mistake
Buckets accidentally left public have leaked millions of records. Keep buckets private by default, turn on the provider's "block public access" setting, and share files with time-limited signed links instead.`,
          activity: 'Decide which storage type fits each: user profile photos, a database on a VM, a shared folder for three servers, seven years of old invoices.',
          takeaways: ['Object storage suits files, media, backups and static sites.', 'Block storage is a disk for one VM; file storage is shared.', 'Keep buckets private and share with signed links.'],
        },
        {
          slug: 'databases',
          title: 'Databases',
          minutes: 11,
          body: `Most applications need a database. In the cloud you can run one yourself on a VM or use a managed service.

## Managed relational databases
Services such as Amazon RDS, Azure SQL Database, Google Cloud SQL and Supabase run PostgreSQL, MySQL or SQL Server for you. The provider handles installation, patches, backups and failover. Relational databases store data in tables with relationships and are queried with SQL. They suit most business data: customers, orders, payments.

## NoSQL databases
NoSQL databases store data in other shapes: documents (MongoDB, Firestore), key-value pairs (Redis, DynamoDB) or graphs. They suit very large scale, flexible structures or fast caching.

## Choosing
Start with a managed relational database unless you have a specific reason not to. It is well understood, flexible and supported by most tools.

## Protect the database
1. Do not expose it to the public internet. Let only your application connect.
2. Turn on automatic backups and test a restore.
3. Encrypt data at rest and in transit, usually a setting you switch on.
4. Give the application an account with only the permissions it needs.`,
          activity: 'Sketch the tables for a simple course platform: learners, courses and enrolments. Note which fields link them.',
          takeaways: ['Managed databases hand patching and backups to the provider.', 'Relational databases suit most business data.', 'Keep databases private, backed up and encrypted.'],
        },
      ],
      quiz: [
        { q: 'Which compute option bills per run and can scale to zero?', options: ['A virtual machine', 'Serverless functions', 'A physical server', 'Block storage'], answer: 1, why: 'Serverless runs only when triggered.' },
        { q: 'Where would you store product images for a website?', options: ['Object storage', 'Block storage attached to one VM', 'A spreadsheet', 'A DNS record'], answer: 0, why: 'Object storage is cheap and served over the web.' },
        { q: 'What is the safest way to share a private file from a bucket?', options: ['Make the bucket public', 'Send a time-limited signed link', 'Email the access key', 'Post the bucket name online'], answer: 1, why: 'Signed links expire and keep the bucket private.' },
        { q: 'What does a managed database service usually handle for you?', options: ['Choosing your data', 'Patches, backups and failover', 'Writing your SQL queries', 'Designing your tables'], answer: 1, why: 'The provider runs the database engine operations.' },
      ],
    },
    {
      slug: 'networking-and-security',
      title: 'Networking and security',
      summary: 'Cloud networks, identity and the most common mistakes.',
      lessons: [
        {
          slug: 'cloud-networking',
          title: 'Cloud networking',
          minutes: 12,
          body: `Your cloud resources sit inside virtual networks you design.

## Virtual networks and subnets
A virtual private cloud (VPC on AWS and Google, VNet on Azure) is your private network inside the provider. You divide it into subnets:
- Public subnets for things that must be reached from the internet, such as a load balancer
- Private subnets for application servers and databases, which should not be reached directly

## Controlling traffic
Security groups and network security groups act as firewalls around resources. For example: the load balancer accepts port 443 from anywhere; the app servers accept traffic only from the load balancer; the database accepts traffic only from the app servers.

## Load balancers
A load balancer spreads requests across several servers and stops sending traffic to unhealthy ones. It is also where HTTPS certificates are often installed.

## DNS
DNS services such as Amazon Route 53 or Cloudflare map your domain name to your load balancer or website.

## Reaching private resources
Administrators reach private servers through a bastion host, a VPN or the provider's session manager, never by opening SSH or RDP to the whole internet.`,
          activity: 'Draw a three-tier design: load balancer, app servers, database. Mark public and private subnets and write the allowed traffic between each tier.',
          takeaways: ['Use public subnets only for what must face the internet.', 'Security groups should allow only the traffic each tier needs.', 'Reach private servers through a VPN or session manager.'],
        },
        {
          slug: 'identity-and-access',
          title: 'Identity and access',
          minutes: 12,
          body: `Identity and access management (IAM) controls who can do what in your cloud account. It is the most important security setting you have.

## The root account
The account you sign up with has unlimited power. Protect it with a strong password and MFA, store the details safely, and do not use it for daily work.

## Users, groups and roles
- Create named accounts for each person. Never share logins.
- Put people in groups by job and give permissions to the group.
- Give applications roles, which provide temporary credentials, instead of long-lived access keys.

## Least privilege
Start with no permissions and add only what each job needs. Many providers show which permissions were actually used so you can remove the rest.

## Access keys
Long-lived access keys are a common cause of breaches when they leak through code on GitHub. If you must use them, store them in a secrets manager, rotate them, and never commit them to a repository. Turn on secret scanning for your repositories.

## Review
Every quarter, remove people who have left, unused roles and keys, and check who has administrator access.`,
          activity: 'In a free-tier account, or on paper, create an admin group and a read-only group, add MFA for your own user, and write which group each team member belongs in.',
          takeaways: ['Lock away the root account with MFA.', 'Use named users, groups and roles with least privilege.', 'Avoid long-lived access keys and never commit them to code.'],
        },
        {
          slug: 'cloud-security-basics',
          title: 'Cloud security basics',
          minutes: 11,
          body: `Most cloud incidents come from a short list of mistakes. Avoiding them protects you from most risk.

## The common mistakes
1. Public storage buckets containing private data
2. Leaked access keys in code, screenshots or chat
3. Databases and admin ports open to the internet
4. No MFA on administrator accounts
5. No logging, so nobody notices an attack
6. Unpatched virtual machines

## Turn on the built-in protections
- Audit logging: AWS CloudTrail, Azure Activity Log or Google Cloud Audit Logs record every change to your account. Keep them on.
- Threat detection services such as Amazon GuardDuty or Microsoft Defender for Cloud alert on suspicious activity.
- Security posture tools list misconfigurations such as public buckets.
- Encryption at rest is usually one setting.

## Cost alerts are security alerts
A sudden rise in spending can mean stolen keys being used to mine cryptocurrency. A budget alert is a cheap early warning.

> Check your account against this list monthly. Five minutes of checking prevents most incidents.`,
          activity: 'Write a monthly cloud security checklist with at least eight items based on this lesson. Run it against a free-tier account if you have one.',
          takeaways: ['Public buckets, leaked keys and open ports cause most incidents.', 'Keep audit logs and threat detection on.', 'Budget alerts can reveal stolen credentials.'],
        },
      ],
      quiz: [
        { q: 'Where should a database server normally sit?', options: ['In a public subnet', 'In a private subnet reachable only from the app servers', 'On a developer laptop', 'Behind a public IP open to all'], answer: 1, why: 'Databases should not be reachable from the internet.' },
        { q: 'What should you do with the cloud root account?', options: ['Use it every day', 'Protect it with MFA and keep it for rare tasks', 'Share it with the team', 'Delete it'], answer: 1, why: 'The root account has unlimited power.' },
        { q: 'How should applications get cloud permissions?', options: ['Through roles with temporary credentials', 'Through the root password', 'Through keys stored in code', 'They need none'], answer: 0, why: 'Roles avoid long-lived keys.' },
        { q: 'Your monthly bill suddenly triples. What could it mean?', options: ['Nothing important', 'Stolen keys may be in use, so investigate', 'The provider is closing', 'You need more users'], answer: 1, why: 'Unexpected spend is a common sign of stolen credentials.' },
      ],
    },
    {
      slug: 'running-in-the-cloud',
      title: 'Running in the cloud',
      summary: 'Costs, a first deployment and cloud careers.',
      lessons: [
        {
          slug: 'cloud-costs',
          title: 'Understanding cloud costs',
          minutes: 11,
          body: `Pay-as-you-go is flexible, but it means costs follow usage, including usage you forgot about.

## What you pay for
- Compute time: per second or hour while a VM or container runs
- Storage: per gigabyte per month
- Data transfer: usually free into the cloud, charged out to the internet
- Requests and operations for some services
- Extras such as static IP addresses, load balancers and support plans

## Free tiers
Each big provider offers free tiers and trial credits. They have limits and end dates. Read them carefully and set alerts before you start.

## Control costs
1. Set a budget with alerts at 50%, 80% and 100%.
2. Tag every resource with a project and owner.
3. Turn off development machines at night.
4. Delete what you do not need: old disks, snapshots and test environments.
5. Choose the right size: many servers are larger than they need to be.

## Currency
Most providers bill in US dollars. Account for exchange-rate changes and card limits on foreign payments in your budget.`,
          activity: 'Use a provider’s pricing calculator to estimate a month for one small VM, 50 GB of storage and 100 GB of data out. Then list three ways to reduce the cost.',
          takeaways: ['You pay for compute time, storage, data out and extras.', 'Budgets, tags and cleanup control costs.', 'Plan for dollar billing and exchange rates.'],
        },
        {
          slug: 'deploying-a-website',
          title: 'Deploying a static website',
          minutes: 13,
          body: `A static website is plain HTML, CSS, JavaScript and images, with no server code. It is the easiest first deployment.

## Options
- Object storage with website hosting, such as Amazon S3, often with a CDN in front
- Hosting platforms such as Cloudflare Pages, Netlify, Vercel or GitHub Pages, which deploy straight from a Git repository and add HTTPS automatically

## Steps with a Git-based host
1. Create a folder with an index.html file.
2. Put it in a GitHub repository.
3. Connect the repository to the hosting platform.
4. The platform builds and publishes it, and gives you a web address with HTTPS.
5. Each new commit deploys a new version, and you can roll back to an earlier one.

## A minimal page

~~~
<!doctype html>
<html lang="en">
  <head><meta charset="utf-8"><title>My first cloud site</title></head>
  <body><h1>Hello from the cloud</h1></body>
</html>
~~~

## Custom domain
Buy a domain from a registrar, then add the DNS records the host gives you. HTTPS certificates are usually issued automatically.`,
          activity: 'Deploy a one-page site with your name and three things you learned in this course using a free Git-based host. Save the live address.',
          takeaways: ['Static sites are the easiest first deployment.', 'Git-based hosts deploy each commit and add HTTPS.', 'Point a custom domain with the DNS records the host provides.'],
        },
        {
          slug: 'cloud-careers',
          title: 'Cloud careers and next steps',
          minutes: 10,
          body: `Cloud skills are in demand across banks, telecoms, start-ups and government.

## Roles
- Cloud support or operations: keeps systems running, handles alerts and changes
- Cloud engineer: builds infrastructure, networks and automation
- DevOps or platform engineer: builds pipelines and tools so developers ship safely
- Cloud security engineer: secures identities, networks and data in the cloud
- Solutions architect: designs systems that meet business needs

## Entry certificates
- AWS Certified Cloud Practitioner
- Microsoft Azure Fundamentals (AZ-900)
- Google Cloud Digital Leader

They cover the same ground as this course in more depth. Follow them with associate-level certificates and, more importantly, projects.

## Build evidence
Deploy small projects, write down your design and costs, and publish your notes on GitHub. A working project with a clear README impresses more than a list of certificates.

## Next steps
The Advanced Cloud Engineering course, unlocked when you finish this one, covers infrastructure as code, containers, pipelines, monitoring and architecture.`,
          activity: 'Choose one cloud role. Write a 60-day plan with one certificate, two projects and the hours you will study each week.',
          takeaways: ['Cloud roles range from operations to architecture.', 'Fundamentals certificates are a good first step.', 'Projects with clear documentation are the strongest evidence.'],
        },
      ],
      quiz: [
        { q: 'Which is usually charged by cloud providers?', options: ['Data coming into the cloud', 'Data going out to the internet', 'Reading the pricing page', 'Creating an account'], answer: 1, why: 'Outbound data transfer is usually billed.' },
        { q: 'What is the first cost control to set up?', options: ['A budget with alerts', 'A bigger server', 'More regions', 'A public bucket'], answer: 0, why: 'Alerts warn you before spending gets out of hand.' },
        { q: 'What do Git-based hosts like Netlify or Cloudflare Pages do on each commit?', options: ['Delete the site', 'Build and deploy a new version', 'Send an invoice', 'Disable HTTPS'], answer: 1, why: 'Each commit becomes a new deployment you can roll back.' },
        { q: 'What is the strongest evidence of cloud skills for a beginner?', options: ['A long list of tools', 'Working projects with clear documentation', 'Social media followers', 'An expensive laptop'], answer: 1, why: 'Employers want to see real work and reasoning.' },
      ],
    },
  ],
  project: {
    title: 'Deploy and document a small cloud website',
    brief: 'Deploy a static website on a cloud service with HTTPS, set up safe access and a budget alert, and write a short design document.',
    deliverables: ['The live HTTPS address of your site', 'A link to the repository with a README', 'Screenshots of MFA on your account and a budget alert (with personal details hidden)', 'A one-page design note: service model, region, costs and how to remove everything'],
    checks: ['The site loads over HTTPS', 'No secrets or keys appear in the repository', 'MFA protects the account used', 'Costs are estimated and a budget alert exists', 'The note explains how to delete all resources'],
  },
};
