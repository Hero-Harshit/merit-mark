export const cloudStudyGuide = {
  subjectId: 'cloud',
  subjectName: 'Cloud Computing',
  title: 'Cloud Computing & Distributed Systems',
  subtitle:
    'IaaS/PaaS/SaaS, containers, scaling, IAM, networking, IaC, and reliability patterns.',
  estimatedReadMinutes: 19,
  overview:
    'Cloud platforms turn servers, storage, and networks into APIs you can scale on demand. Learn the core service models, security responsibilities, containers, VPC networking, and reliability patterns like backoff, circuit breakers, and CAP.',
  modules: [
    {
      id: 'mod-1',
      tier: 'Foundation',
      title: 'Service Models, Regions, Storage & Core Building Blocks',
      summary:
        'Understand how IaaS, PaaS, and SaaS divide work, how regions stay resilient, and what storage/traffic primitives do.',
      keyConcepts: [
        {
          term: 'IaaS vs PaaS vs SaaS',
          description:
            '**IaaS** rents VMs, disks, and networks (you manage the OS). **PaaS** manages runtimes and OS so you push code. **SaaS** delivers finished apps directly in the browser.',
        },
        {
          term: 'Regions & Availability Zones',
          description:
            'A **region** is a geographic location. Inside it sit isolated **Availability Zones (AZs)** with separate power and networking so apps survive single-facility outages.',
        },
        {
          term: 'Elasticity & Auto-Scaling',
          description:
            'Elasticity automatically adds instances when traffic spikes and scales back down when quiet, matching capacity closely to real demand.',
        },
        {
          term: 'Object vs Block Storage',
          description:
            '**Object storage** holds files, photos, and backups via HTTP APIs. **Block storage** attaches low-latency virtual disks suited for relational databases.',
        },
        {
          term: 'Load Balancer & CDN',
          description:
            'A **load balancer** spreads requests across healthy backend servers. A **CDN** caches static files at edge locations physically closer to users.',
        },
        {
          term: 'IAM & Hybrid Cloud',
          description:
            '**IAM** (Identity and Access Management) governs who can touch which resources. **Hybrid cloud** links on-premises servers with public cloud platforms.',
        },
      ],
      codeExamples: [
        {
          title: 'Multi-AZ Architecture Sketch',
          code: `Users -> CDN (Edge Cache) -> Load Balancer
                                /          \\
                       [AZ-1 App VM]    [AZ-2 App VM]
                                \\          /
                           Primary DB -> Standby Replica`,
          note: 'Spreading app nodes and DB replicas across two AZs removes single-data-center points of failure.',
        },
        {
          title: 'Quick Storage Picker',
          code: `Use Case                       Best Fit
-----------------------------  ----------------
Images, videos, static sites   Object Storage
PostgreSQL / MySQL VM disk     Block Storage
Shared Linux app uploads       File Storage
Hot session / cache lookups    In-memory Store`,
          note: 'Picking the wrong storage layer (like running SQL directly on object storage) destroys latency.',
        },
      ],
      bestPractices: [
        'Run production apps across at least two Availability Zones for high availability.',
        'Serve static assets (images, JS/CSS bundles) through a CDN to cut latency and origin load.',
        'Apply health checks on load balancers so broken instances stop receiving traffic immediately.',
        'Separate public web tiers from internal databases using private subnets and firewalls.',
      ],
    },
    {
      id: 'mod-2',
      tier: 'Intermediate',
      title: 'Containers, VPCs, Security, IaC & Deployment Strategies',
      summary:
        'Package apps reproducibly, lock down permissions with least privilege, automate infrastructure, and ship updates without downtime.',
      keyConcepts: [
        {
          term: 'Shared Responsibility Model',
          description:
            'The cloud provider secures **of** the cloud (data centers, hardware, hypervisors). You secure **in** the cloud (OS patching on IaaS, firewall rules, IAM, and app code).',
        },
        {
          term: 'Principle of Least Privilege',
          description:
            'Give every user and service role only the smallest set of permissions required for its job. Tight scoping limits damage if a key or service is ever breached.',
        },
        {
          term: 'Containers vs Virtual Machines',
          description:
            'VMs boot a full guest OS kernel per instance. **Containers** share the host kernel using namespaces and cgroups, starting in milliseconds with far less overhead.',
        },
        {
          term: 'Public vs Private VPC Subnets',
          description:
            'Public subnets route to an Internet Gateway. **Private subnets** block direct inbound internet traffic; databases stay private and use NAT Gateways only for outbound updates.',
        },
        {
          term: 'Blue-Green & IaC',
          description:
            '**Blue-green** runs old and new versions side-by-side and switches traffic cleanly for instant rollback. **IaC** (Terraform/OpenTofu) tracks infrastructure in version-controlled code.',
        },
        {
          term: 'RTO vs RPO & Cold Starts',
          description:
            '**RTO** is maximum acceptable downtime. **RPO** is maximum acceptable data loss (in time). Serverless **cold starts** happen when initializing a fresh runtime after idle periods.',
        },
      ],
      codeExamples: [
        {
          title: 'Minimal Multi-Stage Containerfile',
          code: `FROM node:22-alpine AS build
WORKDIR /app
COPY package*.json ./
RUN npm ci
COPY . .
RUN npm run build

FROM nginx:1.27-alpine
COPY --from=build /app/dist /usr/share/nginx/html
EXPOSE 80`,
          note: 'Multi-stage builds keep dev tools out of the final image, cutting size, attack surface, and cold-start time.',
        },
        {
          title: 'Scoped Least-Privilege IAM Policy',
          code: `{
  "Version": "2012-10-17",
  "Statement": [
    {
      "Effect": "Allow",
      "Action": ["s3:GetObject"],
      "Resource": "arn:aws:s3:::app-assets/public/*"
    }
  ]
}`,
          note: 'Restricting both the action (`s3:GetObject`) and resource prefix prevents accidental writes or reads across other buckets.',
        },
      ],
      bestPractices: [
        'Use **horizontal scaling** (more instances) instead of relying solely on larger single servers.',
        'Keep secrets out of Git and Docker images; inject them via environment or secret managers.',
        'Automate environments with declarative IaC so staging matches production cleanly.',
        'Define clear RTO and RPO targets before choosing backup frequency and replication strategy.',
      ],
    },
    {
      id: 'mod-3',
      tier: 'Advanced',
      title: 'Distributed Reliability, CAP, Consensus & Zero-Trust',
      summary:
        'Design resilient cloud systems that handle partial failures, redelivered messages, retry storms, and node outages gracefully.',
      keyConcepts: [
        {
          term: 'CAP Theorem Trade-Off',
          description:
            'When a network partition (**P**) splits regions, a distributed data store must choose **Consistency** (block stale reads/writes) or **Availability** (serve potentially divergent replies).',
        },
        {
          term: 'Composite Availability Math',
          description:
            'Serial dependencies multiply uptime (`0.999 * 0.999 = 99.8%`). Parallel redundant paths improve uptime (`1 - (1 - a)^2`), reducing outage impact.',
        },
        {
          term: 'Idempotency & At-Least-Once Queues',
          description:
            'Queues may redeliver the same message after timeouts or crashes. Make consumers **idempotent** using unique event keys so retries never duplicate work.',
        },
        {
          term: 'Exponential Backoff with Jitter',
          description:
            'Blind simultaneous retries cause thundering-herd storms. Adding random **jitter** spreads retry waves out so a recovering service can catch up smoothly.',
        },
        {
          term: 'Circuit Breaker & Quorum',
          description:
            'A **circuit breaker** opens to fail fast when a dependency degrades, probing recovery after a cooldown. Raft/etcd quorums require `floor(N/2) + 1` nodes (5 nodes tolerate 2 failures).',
        },
        {
          term: 'Stateless Compute & OIDC Identity',
          description:
            'Decouple stateless app servers from stateful DBs so nodes are freely replaceable. Prefer short-lived **OIDC workload tokens** over long-lived static API keys.',
        },
      ],
      codeExamples: [
        {
          title: 'Exponential Backoff with Full Jitter',
          code: `function backoffDelayMs(attempt, baseMs = 200, capMs = 8000) {
  const maxDelay = Math.min(capMs, baseMs * 2 ** attempt);
  // Randomize between 0 and maxDelay to stop retry waves
  return Math.floor(Math.random() * maxDelay);
}

// attempt 0 -> 0..200ms
// attempt 1 -> 0..400ms
// attempt 2 -> 0..800ms`,
          note: 'Jitter prevents thousands of clients from slamming a recovering backend at the exact same second.',
        },
        {
          title: 'Circuit Breaker State Machine',
          code: `CLOSED (normal traffic)
   |
   | failure rate > threshold
   v
OPEN (fail fast locally; protect dependency)
   |
   | cooldown timer expires
   v
HALF-OPEN (send limited probe requests)
   |-> success: back to CLOSED
   |-> failure: back to OPEN`,
          note: 'Failing fast prevents thread pools from piling up behind a slow or unreachable downstream service.',
        },
      ],
      bestPractices: [
        'Configure multipart upload cleanup rules on object buckets so aborted uploads do not accumulate.',
        'Treat application servers as immutable and stateless; keep persistent data in managed DBs/buckets.',
        'Test leader-election and failover behavior regularly so quorum sizing matches real AZ counts.',
        'Replace static CI/CD credentials with short-lived OIDC federation tokens wherever possible.',
      ],
    },
  ],
  quickReference: [
    {
      item: 'IaaS / PaaS / SaaS',
      syntax: 'VMs -> Managed Runtime -> Full App',
      description: 'Levels of cloud control vs provider-managed operations.',
    },
    {
      item: 'Availability Zone',
      syntax: 'Isolated DC within a Region',
      description: 'Multi-AZ deployment survives single-facility outages.',
    },
    {
      item: 'Least Privilege',
      syntax: 'Minimal actions on scoped resources',
      description: 'Reduces blast radius if an identity is compromised.',
    },
    {
      item: 'Private subnet',
      syntax: 'No direct Internet Gateway route',
      description: 'Keeps databases unreachable from unsolicited public traffic.',
    },
    {
      item: 'Blue-Green',
      syntax: 'Switch router from v1 -> v2',
      description: 'Enables near-zero downtime releases and instant rollback.',
    },
    {
      item: 'RTO / RPO',
      syntax: 'Downtime limit / Data loss limit',
      description: 'Core disaster recovery objectives measured in time.',
    },
    {
      item: 'CAP Theorem',
      syntax: 'Partition -> Choose C or A',
      description: 'Distributed trade-off between consistency and availability.',
    },
    {
      item: 'Quorum size',
      syntax: 'floor(N / 2) + 1 nodes',
      description: 'Majority required to prevent split-brain (5 nodes -> 3).',
    },
    {
      item: 'Backoff + jitter',
      syntax: 'rand(0, min(cap, base * 2^n))',
      description: 'Smooths retries to prevent thundering-herd outages.',
    },
    {
      item: 'OIDC identity',
      syntax: 'Short-lived federated tokens',
      description: 'Safer replacement for long-lived static access keys.',
    },
  ],
};
