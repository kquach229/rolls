export interface Exercise {
  id: string;
  type: "multiple-choice";
  prompt: string;
  options: string[];
  correctOption: number; // 0-based index
  explanation?: string;
  hints?: string[];
}

export interface LessonVideo {
  title: string;
  youtubeId: string;
}

export interface Lesson {
  id: string;
  title: string;
  description: string;
  content: string;
  exercises: Exercise[];
  order: number;
  estimatedTime?: number;
  videos?: LessonVideo[];
}

export interface Chapter {
  id: string;
  title: string;
  description: string;
  lessons: Lesson[];
  order: number;
}

export const awsCourse: Chapter[] = [
  {
    id: "cloud-concepts",
    title: "Cloud Concepts (Domain 1 – 24% of exam)",
    description: "Benefits of the cloud, Well-Architected, deployment models, and economics",
    order: 1,
    lessons: [
      {
        id: "intro",
        title: "What is the cloud?",
        description: "A beginner-friendly introduction to cloud computing",
        order: 1,
        estimatedTime: 20,
        videos: [{ title: "What is AWS? – AWS Cloud Practitioner Essentials", youtubeId: "kQqqs6nB2_s" }],
        content: `# What is the cloud?

When people say **"the cloud,"** they mean **computing resources—servers, storage, databases, networking, and software—that you use over the internet** instead of running them on your own premises. You don't own or maintain the physical hardware; a cloud provider does, and you access it on demand.

Think of it like electricity: you don’t run your own power plant. You plug in and pay for what you use. The cloud is similar—you use someone else’s computers and pay for what you use.

## Why does this matter?

- **No big upfront cost** — You don’t have to buy and maintain your own servers.
- **Scale when you need to** — Need more power during busy times? Turn it up. Quiet period? Scale down and pay less.
- **Focus on your product** — Let the cloud provider handle hardware, security updates, and data centers.

## What is AWS?

**Amazon Web Services (AWS)** is Amazon’s cloud platform. It’s the most widely used public cloud in the world. When you learn AWS, you’re learning skills that apply to real jobs—from startups to big companies and government.

In this course we’ll focus on the ideas and services you need for the **AWS Certified Cloud Practitioner** exam, so you can speak the language of the cloud and understand how AWS works. For the exam you must be able to explain the value of the AWS Cloud: agility, elasticity, global infrastructure, pay-as-you-go pricing, and stopping spend on data centers.`,
        exercises: [
          {
            id: "ex-intro-1",
            type: "multiple-choice",
            prompt: "What does 'the cloud' refer to in the context of AWS?",
            options: [
              "Software that runs only on your laptop",
              "Computing resources you access over the internet, owned and operated by a provider",
              "A type of backup tape",
              "The AWS Management Console only",
            ],
            correctOption: 1,
            explanation:
              "The cloud means computing resources (servers, storage, etc.) that you use over the internet. A provider owns and operates the hardware; you consume and pay for what you use.",
          },
          {
            id: "ex-intro-2",
            type: "multiple-choice",
            prompt: "Which of these is a benefit of using the cloud instead of on-premises servers?",
            options: [
              "You must buy all hardware upfront",
              "You can scale capacity up or down based on demand",
              "You are responsible for physical security of the data center",
              "You cannot deploy in multiple geographic regions",
            ],
            correctOption: 1,
            explanation:
              "Elasticity and scalability are core benefits: you can add or remove capacity as demand changes.",
          },
        ],
      },
      {
        id: "benefits-of-cloud",
        title: "Benefits of cloud computing",
        description: "Why companies choose the cloud over traditional IT",
        order: 2,
        estimatedTime: 15,
        content: `# Benefits of cloud computing

AWS describes six main benefits. Understanding these will help you on the Cloud Practitioner exam and in real conversations.

## 1. Trade capital expense for variable expense

**Capital expense (CapEx)** = paying upfront for hardware (servers, networking). **Variable expense** = paying only for what you use, as you use it.

In the cloud you typically pay as you go. No need to guess how much capacity you’ll need years in advance.

## 2. Benefit from massive economies of scale

Cloud providers serve millions of customers. They buy and run hardware at huge scale, which lowers cost per unit. You get those lower costs without having to build your own data centers.

## 3. Stop guessing capacity

With your own servers, you have to guess how much you’ll need. Too little and your site crashes; too much and you waste money. In the cloud you can add or remove capacity when demand changes.

## 4. Increase speed and agility

New resources can be ready in minutes. That means faster experiments, faster launches, and less waiting on IT or hardware orders.

## 5. Stop spending money running data centers

Running a data center means power, cooling, physical security, and IT staff. In the cloud, the provider handles the underlying infrastructure so you can focus on building and running applications.

## 6. Go global in minutes

AWS has data centers in many regions around the world. You can deploy your application in multiple regions to be closer to users and to improve reliability—all without building your own global infrastructure.`,
        exercises: [
          {
            id: "ex-benefits",
            type: "multiple-choice",
            prompt: "Which benefit describes paying only for the resources you use instead of buying servers upfront?",
            options: [
              "Trade capital expense for variable expense",
              "Benefit from massive economies of scale",
              "Increase speed and agility",
              "Go global in minutes",
            ],
            correctOption: 0,
            explanation:
              "Capital expense (CapEx) is upfront spending on hardware. Variable expense means you pay as you consume—no big upfront cost. The cloud shifts you from CapEx to variable expense.",
          },
          {
            id: "ex-benefits-2",
            type: "multiple-choice",
            prompt: "Which benefit allows you to deploy in multiple geographic locations without building your own data centers?",
            options: [
              "Trade capital expense for variable expense",
              "Stop guessing capacity",
              "Go global in minutes",
              "Benefit from massive economies of scale",
            ],
            correctOption: 2,
            explanation:
              "Go global in minutes means using AWS regions and edge locations worldwide for low latency and high availability.",
          },
        ],
      },
      {
        id: "cloud-deployment-models",
        title: "Cloud deployment models",
        description: "Public, private, and hybrid cloud explained",
        order: 3,
        estimatedTime: 10,
        content: `# Cloud deployment models

Different ways to use the cloud have different names. The Cloud Practitioner exam expects you to know these.

## Public cloud

All resources (servers, storage, etc.) are owned and run by the cloud provider and shared by many customers over the internet. **AWS is a public cloud.** You don’t own the hardware; you use it and pay for what you use.

## Private cloud

Resources are used by a single organization. They might be in your own data center or in a dedicated space at a provider. You get more control and isolation; you also take on more cost and management.

## Hybrid cloud

A mix of public and private. For example, some workloads run in your data center (private) and others in AWS (public), often connected by networking. This is common when companies are moving to the cloud gradually.`,
        exercises: [
          {
            id: "ex-deployment",
            type: "multiple-choice",
            prompt: "AWS is an example of which deployment model?",
            options: ["Private cloud", "Public cloud", "Hybrid cloud", "Community cloud"],
            correctOption: 1,
            explanation:
              "AWS is a public cloud. Resources are owned by Amazon and shared by many customers; you access them over the internet and pay for what you use.",
          },
        ],
      },
      {
        id: "well-architected",
        title: "AWS Well-Architected Framework (exam Task 1.2)",
        description: "The six pillars of the Well-Architected Framework",
        order: 4,
        estimatedTime: 28,
        content: `# Identify design principles of the AWS Cloud – Well-Architected Framework

The **AWS Well-Architected Framework** is a set of best practices and design principles for building and running workloads in the cloud. The Cloud Practitioner exam expects you to know the **six pillars** and to identify differences between them.

## The six pillars

1. **Operational Excellence** — Run and monitor systems to deliver business value and continually improve. Focus: operations as code, annotations, small frequent changes, learning from failures.

2. **Security** — Protect information, systems, and assets. Focus: strong identity foundation, traceability, security at all layers, automating security best practices.

3. **Reliability** — A workload performs its intended function correctly and consistently. Focus: recovery planning, automated recovery, horizontal scaling, managing change.

4. **Performance Efficiency** — Use IT and computing resources efficiently. Focus: democratizing advanced technologies, going global in minutes, serverless, experimenting.

5. **Cost Optimization** — Deliver business value at the lowest price point. Focus: understanding spend, right resource types and quantities, scaling without overspending.

6. **Sustainability** — Minimize environmental impact. Focus: understanding impact, maximizing utilization, adopting more efficient hardware and software.

## Exam tip

Questions may describe a scenario (e.g., "ensuring only authorized users can access resources") and ask which pillar it relates to (Security). Or you may need to distinguish between pillars—e.g., Cost Optimization vs Performance Efficiency.`,
        exercises: [
          {
            id: "ex-wa-1",
            type: "multiple-choice",
            prompt: "Which Well-Architected pillar focuses on protecting information and systems?",
            options: ["Operational Excellence", "Security", "Reliability", "Cost Optimization"],
            correctOption: 1,
            explanation:
              "The Security pillar is about protecting information, systems, and assets through risk assessment and mitigation.",
          },
          {
            id: "ex-wa-2",
            type: "multiple-choice",
            prompt: "Which pillar is concerned with delivering business value at the lowest price point?",
            options: ["Performance Efficiency", "Reliability", "Cost Optimization", "Sustainability"],
            correctOption: 2,
            explanation:
              "Cost Optimization focuses on understanding spend, choosing the right resources, and scaling without overspending.",
          },
        ],
      },
      {
        id: "cloud-economics",
        title: "Cloud economics (exam Task 1.4)",
        description: "Fixed vs variable costs, rightsizing, automation, licensing",
        order: 5,
        estimatedTime: 22,
        content: `# Understand concepts of cloud economics

The exam tests **cloud economics**: how costs work when you move to the cloud.

## Fixed costs vs variable costs

- **Fixed costs** — Do not change with usage (e.g., building a data center, buying servers). Traditional IT has a large fixed component.
- **Variable costs** — Change with usage (e.g., pay per hour of compute, per GB of storage). In the cloud, most cost is variable.
- Moving to the cloud shifts you from fixed to variable costs, reducing risk and aligning cost with business activity.

## Costs in on-premises environments

On-premises you bear: hardware purchase and refresh, power, cooling, physical security, real estate, and staff. The cloud provider assumes these; you pay for consumption.

## Licensing: BYOL vs included licenses

- **Included licenses** — Some AWS services include the software license (e.g., certain Windows offerings on EC2).
- **Bring Your Own License (BYOL)** — You use an existing license you own in the cloud. Can reduce cost if you have enterprise agreements.
- The exam may ask you to compare these; know both exist.

## Rightsizing

**Rightsizing** = matching resource size and type to the actual workload. Many workloads are over-provisioned. Rightsizing reduces cost without sacrificing performance. Tools: AWS Cost Explorer, AWS Compute Optimizer.

## Benefits of automation

Automation (scripts, infrastructure as code, auto scaling) reduces manual effort and error. It can reduce cost: e.g., turning off non-production at night, or scaling down in off-peak times. The exam may link automation to cost savings.`,
        exercises: [
          {
            id: "ex-econ-1",
            type: "multiple-choice",
            prompt: "What does 'rightsizing' mean in cloud economics?",
            options: [
              "Moving all workloads to the largest instance type",
              "Matching resource size and type to the actual workload to avoid over-provisioning",
              "Using only the free tier",
              "Reserving instances for 3 years",
            ],
            correctOption: 1,
            explanation:
              "Rightsizing means choosing the right size and type of resources for your workload, often reducing cost by avoiding over-provisioning.",
          },
          {
            id: "ex-econ-2",
            type: "multiple-choice",
            prompt: "Which licensing model allows you to use an existing software license you own in the cloud?",
            options: ["Included license only", "Bring Your Own License (BYOL)", "Spot instances", "Reserved Instances"],
            correctOption: 1,
            explanation:
              "BYOL (Bring Your Own License) lets you use licenses you already own when running workloads in the cloud.",
          },
        ],
      },
    ],
  },
  {
    id: "aws-basics",
    title: "AWS basics and global infrastructure",
    description: "Regions, Availability Zones, and how to access AWS",
    order: 2,
    lessons: [
      {
        id: "regions-azs",
        title: "Regions and Availability Zones",
        description: "Where your resources live and how AWS keeps them available",
        order: 1,
        estimatedTime: 22,
        videos: [{ title: "AWS Global Infrastructure", youtubeId: "Fkm2JzL0pow" }],
        content: `# Regions and Availability Zones (exam Task 3.2)

AWS runs data centers in many places. How they’re organized matters for cost, performance, and compliance.

## What is a Region?

A **Region** is a physical geographic area (e.g. US East (N. Virginia), Europe (Ireland)). Each region has multiple, separate data centers.

When you create resources (like a virtual server or a database), you choose a region. Your data stays in that region unless you copy it elsewhere. This is important for:
- **Latency** — Put resources close to your users.
- **Compliance** — Some countries require data to stay in that country.
- **Pricing** — Prices can differ by region.

## What is an Availability Zone (AZ)?

Each region is made of multiple **Availability Zones**. An AZ is one or more discrete data centers with redundant power and networking. They’re physically separated so that a problem in one (e.g. power outage) is less likely to affect another.

For high availability, you spread your workload across at least two AZs in the same region. That way, if one AZ has an issue, the other can keep serving traffic.

## Edge locations and CloudFront

- **Edge locations** are sites that cache content (e.g., videos, images, web pages) close to users for lower latency. They are used by **Amazon CloudFront** (AWS's content delivery network, CDN). They are not used to run your primary workloads; they bring content closer to end users globally.
- **Exam tip:** Know that edge locations reduce latency for end users and are related to CDN/caching. High availability for your main application is achieved with multiple Availability Zones (and optionally multiple regions).

## When to use multiple regions

Use multiple regions for: **disaster recovery**, **business continuity**, **low latency for global users**, and **data sovereignty** (keeping data in a specific country or region). Each region is physically separate, so a failure in one region does not automatically affect another.

## Simple rule of thumb

- **Region** = where (geography and compliance).
- **Availability Zone** = redundancy within that region (reliability).
- **Edge location** = cache content close to users (low latency).`,
        exercises: [
          {
            id: "ex-az",
            type: "multiple-choice",
            prompt: "Why would you run your application in more than one Availability Zone?",
            options: [
              "To reduce cost",
              "To increase speed of deployment",
              "To improve availability and fault tolerance",
              "To comply with data residency only",
            ],
            correctOption: 2,
            explanation:
              "Using multiple AZs improves availability and fault tolerance. If one AZ has an issue, the others can keep serving. Cost and deployment speed are not the main reason; data residency is handled at the region level.",
          },
          {
            id: "ex-az-2",
            type: "multiple-choice",
            prompt: "What are edge locations primarily used for?",
            options: [
              "Running primary production databases",
              "Caching content close to users for lower latency",
              "Storing backups for compliance",
              "Hosting EC2 instances",
            ],
            correctOption: 1,
            explanation:
              "Edge locations are used by CloudFront (CDN) to cache content close to end users, reducing latency. They are not for running databases or EC2.",
          },
        ],
      },
      {
        id: "console-and-cli",
        title: "How to access AWS: Console and CLI",
        description: "Two main ways to use AWS—browser and command line",
        order: 2,
        estimatedTime: 12,
        content: `# How to access AWS

You don’t need to be in a data center to use AWS. You access it over the internet in two main ways.

## AWS Management Console

The **Console** is a web-based interface at https://console.aws.amazon.com. You sign in and use menus and forms to create and manage resources—launch a server, create a bucket, set up users, and so on.

Best for: learning, one-off tasks, and exploring. Most people start here.

## AWS Command Line Interface (CLI)

The **CLI** is a tool you install on your computer. You run commands in a terminal (e.g. \`aws s3 ls\` to list S3 buckets). Scripts can call the CLI to automate tasks.

Best for: automation, scripting, and repeatable operations. Many teams use the CLI or other programmatic tools (like SDKs) for day-to-day work.

## Which one for the exam?

For the Cloud Practitioner exam, you need to know that both exist and that the Console is the main way to manage resources through a browser, while the CLI is used for automation. You don’t need to memorize specific CLI commands.`,
        exercises: [],
      },
    ],
  },
  {
    id: "security",
    title: "Security and compliance",
    description: "Shared responsibility, IAM, and staying secure on AWS",
    order: 3,
    lessons: [
      {
        id: "shared-responsibility",
        title: "Shared Responsibility Model (exam Task 2.1)",
        description: "What AWS secures vs what you secure—and how it shifts by service",
        order: 1,
        estimatedTime: 22,
        videos: [{ title: "AWS Shared Responsibility Model", youtubeId: "UO0Q0W8FJ_c" }],
        content: `# Understand the AWS shared responsibility model

Security in the cloud is a partnership: **AWS secures the cloud itself; you secure what you put in the cloud.**

## AWS is responsible for ("Security OF the cloud")

- The physical security of data centers
- The hardware (servers, disks, networking)
- The software that runs the cloud (hypervisors, storage layer, etc.)
- The physical network that connects regions and AZs

So: the underlying infrastructure that you can’t see or manage is AWS’s job to secure.

## You are responsible for ("Security IN the cloud")

- Your data (what you store and how you protect it)
- Who can access your account and resources (users, passwords, permissions)
- How you configure your resources (firewalls, encryption settings, patching your own operating systems and applications)
- Your own applications and how you build them securely

A simple way to remember: **AWS secures the building and the foundation. You secure your stuff inside it.**

## How responsibility shifts by service (exam tip)

The split of responsibilities **changes depending on the service**:
- **Amazon EC2 (IaaS)** — You manage the OS, patches, application, and security groups. AWS manages the physical host, network, and hypervisor.
- **Amazon RDS** — AWS manages the OS and database engine patching; you manage the data, access, and configuration (e.g., encryption settings).
- **AWS Lambda (serverless)** — AWS manages the underlying infrastructure, OS, and runtime; you manage your code, IAM roles, and resource configuration (e.g., environment variables, VPC settings).

The exam may ask who is responsible for a specific task (e.g., patching the OS on an EC2 instance → customer; patching the database engine on RDS → AWS).`,
        exercises: [
          {
            id: "ex-shared",
            type: "multiple-choice",
            prompt: "Under the Shared Responsibility Model, who is responsible for securing the data that you store in AWS (e.g. in S3)?",
            options: [
              "AWS only",
              "The customer only",
              "Both AWS and the customer",
              "Neither; data is always public",
            ],
            correctOption: 2,
            explanation:
              "Both are involved. AWS is responsible for the security of the cloud (infrastructure). The customer is responsible for security in the cloud—including how they configure access to their data, encryption, and who can use their account. Your data is your responsibility to protect.",
          },
        ],
      },
      {
        id: "iam-basics",
        title: "IAM: Users, groups, roles, and policies",
        description: "How AWS controls who can do what",
        order: 2,
        estimatedTime: 20,
        content: `# IAM: Identity and Access Management

IAM is the service that controls **who can do what** in your AWS account. No IAM, no secure access—so this is core for the Cloud Practitioner exam.

## Root user

When you first create an AWS account, you get one **root user**. This identity can do everything in the account, including close it and change billing. **Best practice: don’t use the root user for daily work.** Use it only for tasks that require root (e.g. certain account-level settings). Create an IAM user for yourself and use that instead.

## IAM users

An **IAM user** is an identity for a person or an application. You can give each user a name, password (for console), and/or access keys (for CLI or code). Permissions are attached via policies (see below). Each user should have only the permissions they need—**least privilege**.

## IAM groups

A **group** is a collection of users. You attach policies to the group, and everyone in the group gets those permissions. Easier than attaching the same policies to many users one by one.

## IAM roles

A **role** is an identity that can be *assumed* (temporarily “put on”) by a user, an application, or an AWS service. When assumed, it gives temporary credentials (lasting minutes or hours) instead of long-term passwords or keys. Roles are preferred for applications and for giving one AWS service permission to use another.

## IAM policies

A **policy** is a document (usually JSON) that says “allow (or deny) these actions on these resources.” Policies are attached to users, groups, or roles. Without a policy allowing an action, the action is denied by default.`,
        exercises: [
          {
            id: "ex-iam",
            type: "multiple-choice",
            prompt: "Which IAM identity is best for giving an application temporary access to AWS resources without long-term keys?",
            options: ["Root user", "IAM user with access keys", "IAM role", "IAM group"],
            correctOption: 2,
            explanation:
              "IAM roles provide temporary credentials when assumed. Applications and services should use roles instead of long-term access keys when possible. The root user should not be used for applications; IAM users with keys are long-term; groups are for organizing users, not for applications.",
          },
        ],
      },
      {
        id: "security-best-practices",
        title: "Security best practices",
        description: "MFA, least privilege, and staying safe",
        order: 3,
        estimatedTime: 12,
        content: `# Security best practices on AWS

A few habits that show up on the exam and in real life.

## Multi-factor authentication (MFA)

MFA means “something you know” (password) plus “something you have” (e.g. a code on your phone). Enable MFA on the root user and on any IAM users that can sign in to the console. It greatly reduces the risk of someone stealing a password and taking over your account.

## Principle of least privilege

Give each user (and each application) only the permissions they need to do their job. Start with no permissions and add as needed. Don’t hand out full admin access “to make things easier.”

## Strong passwords and access keys

Use strong passwords and rotate access keys if they might be exposed. Don’t embed keys in code or commit them to public repos. Prefer roles over long-term keys for applications.

## Review permissions regularly

Over time, people change roles and projects. Periodically review who has access to what and remove what’s no longer needed.`,
        exercises: [],
      },
    ],
  },
  {
    id: "billing",
    title: "Billing and pricing",
    description: "How AWS charges you and how to understand costs",
    order: 4,
    lessons: [
      {
        id: "pricing-models",
        title: "AWS pricing models",
        description: "Pay-as-you-go, reserved capacity, and free tier",
        order: 1,
        estimatedTime: 15,
        content: `# How AWS charges you

AWS offers several ways to pay. The Cloud Practitioner exam expects you to know the basics.

## Pay-as-you-go (on-demand)

You pay for what you use, with no long-term commitment. Example: run a server for 5 hours, pay for 5 hours. This is the default and the most flexible; it’s also usually the highest price per unit of use.

## Reserved capacity (Reserved Instances / Savings Plans)

If you commit to using a certain amount of compute (or spend) for 1 or 3 years, you get a lower price. Good when you have steady, predictable workloads. You trade flexibility for lower cost.

## Free tier

AWS offers a free tier for many services—limited usage per month for 12 months after sign-up (or always free for some services). Useful for learning and small projects. Always check the free tier limits so you don’t get surprised by charges.`,
        exercises: [
          {
            id: "ex-pricing",
            type: "multiple-choice",
            prompt: "Which pricing model gives you a discount in exchange for a commitment to use a certain amount of compute over 1 or 3 years?",
            options: [
              "Pay-as-you-go only",
              "Reserved Instances or Savings Plans",
              "Free tier only",
              "Spot Instances only",
            ],
            correctOption: 1,
            explanation:
              "Reserved Instances and Savings Plans offer lower prices when you commit to usage over 1 or 3 years. Pay-as-you-go has no commitment; free tier is limited usage; Spot is a different model (interruptible, low-cost capacity).",
          },
        ],
      },
      {
        id: "billing-tools",
        title: "Billing and cost tools",
        description: "How to see what you're spending and set limits",
        order: 2,
        estimatedTime: 12,
        content: `# Billing and cost management tools

AWS gives you tools to see and control spending.

## Billing dashboard

In the AWS Console you can open the **Billing and Cost Management** area to see current charges, past bills, and forecasts. You can also set up **budgets** to get alerts when costs (or usage) go over a threshold you choose.

## Cost Explorer

**Cost Explorer** lets you visualize your costs over time and break them down by service, region, or other dimensions. Helpful for understanding where your money goes.

## AWS Budgets

You can create **budgets** (e.g. “Alert me if I spend more than $50 this month”) and get email (or other) notifications. Good for avoiding surprises, especially when you’re learning.

**AWS Pricing Calculator** helps you estimate costs before you deploy. You configure the services you plan to use and get an estimate.

**AWS Organizations** allows you to manage multiple AWS accounts from a single place. **Consolidated billing** combines usage from all accounts into one bill; you can also use **cost allocation tags** to track costs by project, team, or environment. The **AWS Cost and Usage Report** provides detailed billing data for analysis.

For the exam: know Budgets, Cost Explorer, Pricing Calculator, Organizations (consolidated billing), and cost allocation tags.`,
        exercises: [
          {
            id: "ex-billing-tools",
            type: "multiple-choice",
            prompt: "Which AWS service allows you to set alerts when your costs or usage exceed a threshold you define?",
            options: ["Cost Explorer", "AWS Budgets", "Pricing Calculator", "Reserved Instances"],
            correctOption: 1,
            explanation:
              "AWS Budgets lets you create budgets and receive alerts (e.g., by email) when costs or usage exceed your threshold. Cost Explorer is for visualization; Pricing Calculator is for estimates.",
          },
        ],
      },
      {
        id: "support-and-resources",
        title: "AWS Support plans and technical resources (exam Task 4.3)",
        description: "Support tiers, Trusted Advisor, Health Dashboard, and where to find help",
        order: 3,
        estimatedTime: 25,
        content: `# Identify AWS technical resources and AWS Support options

The exam tests your ability to identify **AWS Support plans** and **technical resources** for billing, cost, and operational help.

## AWS Support plans

- **Basic** — Free. Account and billing questions, service limit increases, and documentation/whitepapers. No technical support for how to build or run workloads.
- **Developer** — Paid. Best for experimentation and development. Includes basic support plus guidance on how to use AWS services (response time goal: 12–24 hours for general guidance).
- **Business** — Paid. For production workloads. 24/7 support, faster response times, and a designated Technical Account Manager (TAM) at higher tiers. Includes **AWS Trusted Advisor** full set of checks and **AWS Health Dashboard** for events affecting your account.
- **Enterprise On-Ramp** — Paid. For production at scale. Adds a pool of TAMs and additional best-practice guidance.
- **Enterprise** — Paid. Highest tier. Includes a designated TAM, concierge support team, and access to AWS Support API.

**Exam tip:** Know that Basic is free and does not include technical support; Business and above include full Trusted Advisor and use of the AWS Health Dashboard for account-specific events.

## AWS Trusted Advisor

Trusted Advisor checks your account for cost optimization, performance, security, fault tolerance, and service limits. **All customers** get a subset of checks (e.g., some security and service limits). **Business and above** get the full set, including cost optimization recommendations (e.g., idle EC2 instances, underutilized EBS volumes).

## AWS Health Dashboard and AWS Health API

The **AWS Health Dashboard** (and **AWS Health API**) provides information about **events that affect your account**—e.g., planned maintenance, service issues. Used to manage and monitor your environment and plan for changes.

## Where to find help

- **AWS re:Post** — Community Q&A; good for general questions.
- **AWS Knowledge Center** — Articles and how-tos.
- **AWS Support Center** — Portal for opening and managing support cases (for paid support plans).
- **AWS whitepapers and documentation** — Official docs and architecture/cost/security whitepapers on the AWS website.
- **AWS Trust and Safety** — For reporting abuse of AWS resources (e.g., spam, malware).

## AWS Marketplace and partners

**AWS Marketplace** offers third-party software (AMIs, SaaS) that you can subscribe to or buy. **AWS Partner Network (APN)** includes independent software vendors (ISVs) and system integrators who can help you build and run on AWS. The exam may ask you to identify these as options for technical assistance or software.`,
        exercises: [
          {
            id: "ex-support-1",
            type: "multiple-choice",
            prompt: "Which AWS Support plan includes the full set of Trusted Advisor checks?",
            options: ["Basic only", "Developer", "Business and above", "All plans include full Trusted Advisor"],
            correctOption: 2,
            explanation:
              "Business, Enterprise On-Ramp, and Enterprise support plans include the full set of Trusted Advisor checks. Basic and Developer get a subset.",
          },
          {
            id: "ex-support-2",
            type: "multiple-choice",
            prompt: "Where can you find information about AWS events that affect your account, such as planned maintenance?",
            options: ["Cost Explorer", "AWS Health Dashboard", "S3 console", "IAM"],
            correctOption: 1,
            explanation:
              "The AWS Health Dashboard (and Health API) provides information about events that affect your account, including planned maintenance and service issues.",
          },
        ],
      },
    ],
  },
  {
    id: "compute",
    title: "Compute services",
    description: "EC2, Lambda, and when to use each",
    order: 5,
    lessons: [
      {
        id: "ec2-basics",
        title: "Amazon EC2: Virtual servers",
        description: "What EC2 is and when to use it",
        order: 1,
        estimatedTime: 18,
        content: `# Amazon EC2: Elastic Compute Cloud

**EC2** lets you run **virtual servers** (called **instances**) in the cloud. You choose the operating system, size (CPU and memory), and how long it runs. You pay for the time the instance is running (and for attached storage if you add it).

## Key ideas

- **Instance** — One virtual server. You can have many.
- **Instance type** — Defines CPU, memory, and sometimes storage (e.g. t3.micro, m5.large). Names often hint at the family: “t” for burstable, “m” for general purpose.
- **AMI (Amazon Machine Image)** — A template for an instance. It includes the OS and can include preinstalled software. You choose an AMI when you launch an instance.
- **Security group** — Acts like a firewall for your instance. You define rules for what traffic can come in and go out (e.g. allow HTTPS from the internet).
- **Key pair** — Used to securely log in to Linux instances (SSH). You need the private key; AWS stores the public key.

## When to use EC2

Use EC2 when you need full control over the OS and software, or when you have workloads that don’t fit serverless (e.g. long-running processes, custom software). Web servers, batch jobs, and many traditional applications run on EC2.`,
        exercises: [
          {
            id: "ex-ec2",
            type: "multiple-choice",
            prompt: "What does a Security Group control for an EC2 instance?",
            options: [
              "Which AMI you can use",
              "Inbound and outbound network traffic (like a firewall)",
              "The instance type (CPU and memory)",
              "The region where the instance runs",
            ],
            correctOption: 1,
            explanation:
              "A Security Group is a virtual firewall. It has rules that allow or deny inbound and outbound traffic. AMI, instance type, and region are chosen separately when you launch the instance.",
          },
        ],
      },
      {
        id: "lambda-basics",
        title: "AWS Lambda: Serverless functions",
        description: "Run code without managing servers",
        order: 2,
        estimatedTime: 15,
        content: `# AWS Lambda: Serverless functions

**Lambda** lets you run code (functions) without managing servers. You upload your code (or point to a container); AWS runs it when something triggers it (e.g. a file uploaded to S3, an API request, a schedule). You pay per invocation and for the compute time used.

## Key ideas

- **No servers to manage** — AWS handles the underlying infrastructure, scaling, and availability.
- **Triggers** — Events that start your function: API Gateway (HTTP), S3 (object created/deleted), DynamoDB (table changes), EventBridge (scheduled or custom events), and more.
- **Limits** — Each invocation has a timeout (max 15 minutes) and a memory limit. For longer or more complex workloads, you might use EC2 or other services instead.
- **Pricing** — You pay for the number of requests and for the duration (GB-seconds). There is a free tier (e.g. 1 million requests per month for a year).

## When to use Lambda

Good for: APIs, processing files when they’re uploaded, reacting to database changes, scheduled tasks. Good when you want to avoid managing servers and only pay when code runs.`,
        exercises: [
          {
            id: "ex-lambda",
            type: "multiple-choice",
            prompt: "What is the maximum timeout for a single Lambda function invocation?",
            options: ["1 minute", "5 minutes", "15 minutes", "60 minutes"],
            correctOption: 2,
            explanation:
              "Lambda has a maximum timeout of 15 minutes per invocation. If your workload needs to run longer, you’d use something like EC2 or Step Functions.",
          },
        ],
      },
    ],
  },
  {
    id: "storage",
    title: "Storage services",
    description: "S3, EBS, and when to use object vs block storage",
    order: 6,
    lessons: [
      {
        id: "s3-basics",
        title: "Amazon S3: Object storage",
        description: "Store and retrieve files at scale",
        order: 1,
        estimatedTime: 20,
        content: `# Amazon S3: Simple Storage Service

**S3** is **object storage**: you store **objects** (think: files) inside **buckets**. Each object has a key (like a path/name), the data, and optional metadata. Bucket names are globally unique across all of AWS.

## Key ideas

- **Durability** — S3 is designed for 99.999999999% (11 nines) durability. Losing an object is extremely rare.
- **Storage classes** — Different classes trade cost and access patterns:
  - **S3 Standard** — Frequent access, general purpose.
  - **S3 Infrequent Access (IA)** — Less frequent access, lower cost.
  - **S3 Glacier** — Archive; retrieval can take minutes to hours, lowest cost.
  - **S3 Intelligent-Tiering** — Automatically moves objects between tiers based on how often they’re accessed.
- **Use cases** — Backups, static websites, data lakes, media storage, and as storage for many other AWS services.

## Important for the exam

S3 is object storage (accessed over the internet, good for huge scale). It’s different from block storage (like a disk attached to one server).`,
        exercises: [
          {
            id: "ex-s3",
            type: "multiple-choice",
            prompt: "Which S3 storage class is best for long-term archive when you rarely need to retrieve data and can wait minutes to hours?",
            options: ["S3 Standard", "S3 Intelligent-Tiering", "S3 Glacier", "S3 Infrequent Access"],
            correctOption: 2,
            explanation:
              "S3 Glacier is designed for archive storage with retrieval delays (minutes to hours) and the lowest cost. Standard and IA are for more frequent access; Intelligent-Tiering automatically moves data between tiers.",
          },
        ],
      },
      {
        id: "ebs-basics",
        title: "Amazon EBS: Block storage",
        description: "Disks attached to EC2 instances",
        order: 2,
        estimatedTime: 12,
        content: `# Amazon EBS: Elastic Block Store

**EBS** provides **block storage**—like a hard drive—that you **attach to an EC2 instance**. One EBS volume is attached to one instance at a time (in the same Availability Zone). The instance sees it as a disk and can format it and use it like a normal filesystem.

## When to use EBS

Use EBS when you need:
- A persistent disk for an EC2 instance (databases, file servers, etc.)
- Low latency and consistent performance tied to one instance
- Data that must stay with the instance (in the same AZ)

## S3 vs EBS (exam favorite)

- **S3** — Object storage, accessed over the internet (or AWS APIs). Unlimited scale, great for backups, static assets, data lakes. Not a filesystem attached to one server.
- **EBS** — Block storage, attached to one EC2 instance. Filesystem use, databases, anything that needs “a disk” on a server.`,
        exercises: [
          {
            id: "ex-ebs",
            type: "multiple-choice",
            prompt: "What is the main difference between S3 and EBS?",
            options: [
              "S3 is block storage, EBS is object storage",
              "EBS is attached to an EC2 instance as a disk; S3 is object storage accessed over the network",
              "S3 is only for backups, EBS is only for databases",
              "EBS is always cheaper than S3",
            ],
            correctOption: 1,
            explanation:
              "EBS is block storage attached to one EC2 instance (like a disk). S3 is object storage; you access it over the network via APIs. Both can be used for backups and various workloads; the key difference is attachment (EBS) vs network access (S3).",
          },
        ],
      },
    ],
  },
  {
    id: "networking",
    title: "Networking: VPC",
    description: "Your own network in the cloud",
    order: 7,
    lessons: [
      {
        id: "vpc-basics",
        title: "Amazon VPC: Your network in AWS",
        description: "Subnets, internet access, and basic networking",
        order: 1,
        estimatedTime: 18,
        content: `# Amazon VPC: Virtual Private Cloud

A **VPC** is your own isolated network inside AWS—like having a private slice of the cloud. Your EC2 instances, Lambda (in a sense), and many other resources run inside a VPC. You control the IP ranges, routing, and who can reach what.

## Key ideas

- **VPC** — One VPC per region (you can have more than one). You define an IP range (CIDR), e.g. 10.0.0.0/16.
- **Subnet** — A segment of the VPC’s IP range, in one Availability Zone. You might have “public” subnets (with a route to the internet) and “private” subnets (no direct internet from the outside).
- **Internet Gateway (IGW)** — Attached to the VPC. Gives your resources in the VPC a way to reach the internet and to be reached from the internet (if you allow it in your route tables and security groups).
- **Route table** — Tells traffic where to go (e.g. “send internet-bound traffic to the IGW”). Each subnet is associated with a route table.
- **NAT Gateway** — Sits in a public subnet and lets resources in *private* subnets initiate outbound traffic to the internet (e.g. download updates) without being directly reachable from the internet.

For the exam: know that a VPC is your isolated network; subnets live in one AZ; IGW enables internet access; NAT Gateway enables outbound-only internet for private subnets.`,
        exercises: [
          {
            id: "ex-vpc",
            type: "multiple-choice",
            prompt: "What does an Internet Gateway (IGW) allow?",
            options: [
              "Only outbound traffic from the VPC to the internet",
              "Only inbound traffic from the internet to the VPC",
              "Both inbound and outbound traffic between the VPC and the internet",
              "Traffic between two VPCs only",
            ],
            correctOption: 2,
            explanation:
              "An Internet Gateway allows two-way communication between the VPC and the internet (subject to route tables and security groups). Outbound-only from private subnets is typically done with a NAT Gateway.",
          },
        ],
      },
    ],
  },
  {
    id: "databases",
    title: "Databases on AWS",
    description: "RDS, DynamoDB, and when to use each",
    order: 8,
    lessons: [
      {
        id: "rds-dynamodb",
        title: "RDS and DynamoDB overview",
        description: "Relational vs non-relational databases on AWS",
        order: 1,
        estimatedTime: 15,
        content: `# Databases on AWS

AWS offers managed databases so you don’t have to install and run the database software yourself. Two you’ll see on the Cloud Practitioner exam are **RDS** and **DynamoDB**.

## Amazon RDS (Relational Database Service)

**RDS** is a managed **relational** database. You get a database engine (e.g. MySQL, PostgreSQL, Amazon Aurora) that speaks SQL. RDS handles backups, patching, and high availability options. You choose the size and multi-AZ if you want failover.

Use when: you need a traditional relational database (tables, SQL, transactions) and want AWS to manage the underlying server and backups.

## Amazon DynamoDB

**DynamoDB** is a managed **NoSQL** (key-value and document) database. It’s serverless: you create tables and use them; AWS handles scaling and availability. You pay for storage and for read/write requests. Very low latency and built to scale to huge workloads.

Use when: you need flexible schema, very high scale, or a fully managed serverless database without managing servers.

## Quick comparison

- **RDS** — Relational, SQL, good for structured data and complex queries. You manage instance size; RDS manages the engine and backups.
- **DynamoDB** — NoSQL, serverless, key-value/document. AWS manages everything; you pay per request and storage.`,
        exercises: [
          {
            id: "ex-db",
            type: "multiple-choice",
            prompt: "Which AWS service is a managed relational database that supports engines like MySQL and PostgreSQL?",
            options: ["DynamoDB", "Amazon RDS", "S3", "Lambda"],
            correctOption: 1,
            explanation:
              "Amazon RDS is the managed relational database service; it supports MySQL, PostgreSQL, and other engines. DynamoDB is NoSQL; S3 is object storage; Lambda is compute.",
          },
        ],
      },
    ],
  },
];

export function getAllLessons(): Lesson[] {
  return awsCourse.flatMap((ch) => ch.lessons);
}

export function getLessonById(lessonId: string): Lesson | undefined {
  for (const chapter of awsCourse) {
    const lesson = chapter.lessons.find((l) => l.id === lessonId);
    if (lesson) return lesson;
  }
  return undefined;
}

export function getChapterByLessonId(lessonId: string): Chapter | undefined {
  return awsCourse.find((ch) => ch.lessons.some((l) => l.id === lessonId));
}
