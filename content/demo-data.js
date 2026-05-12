export const categories = [
  "DevOps",
  "Cloud Native",
  "Monitoring",
  "Self Hosted",
  "Linux Utilities",
  "AI Developer Tools",
  "Networking",
  "Security"
];

export const tools = [
  {
    id: "docker",
    name: "Docker",
    category: "DevOps",
    summary: "Containerize, ship, and isolate infrastructure workloads with a de facto standard runtime.",
    logo: "🐳",
    stars: "78.2k",
    forks: "12.1k",
    tags: ["containers", "devops", "runtime"],
    officialUrl: "https://www.docker.com",
    githubUrl: "https://github.com/docker",
    install: "curl -fsSL https://get.docker.com | sh",
    architecture:
      "Client-server architecture with a container runtime, daemon, and image layers for reproducible deployments.",
    screenshots: ["Container orchestration", "Image registry", "Build pipeline"],
    alternatives: ["Podman", "containerd", "LXC"],
    featured: true,
    trending: true
  },
  {
    id: "kubernetes",
    name: "Kubernetes",
    category: "Cloud Native",
    summary: "The orchestration control plane for scaling resilient cloud-native platforms.",
    logo: "☸️",
    stars: "111k",
    forks: "39.6k",
    tags: ["orchestration", "clusters", "cloud-native"],
    officialUrl: "https://kubernetes.io",
    githubUrl: "https://github.com/kubernetes/kubernetes",
    install: "kind create cluster --name rootverse",
    architecture:
      "Control plane, scheduler, controller managers, and kubelets coordinate desired state across nodes.",
    screenshots: ["Cluster overview", "Workload rollout", "Service mesh"],
    alternatives: ["Nomad", "Docker Swarm", "ECS"],
    featured: true,
    trending: true
  },
  {
    id: "terraform",
    name: "Terraform",
    category: "DevOps",
    summary: "Infrastructure as code for multi-cloud provisioning and repeatable platform automation.",
    logo: "🧱",
    stars: "44.4k",
    forks: "10.5k",
    tags: ["iac", "provisioning", "automation"],
    officialUrl: "https://www.terraform.io",
    githubUrl: "https://github.com/hashicorp/terraform",
    install: "brew install terraform",
    architecture:
      "Declarative plans, providers, state management, and execution graphs keep infrastructure deterministic.",
    screenshots: ["Plan graph", "State workspace", "Module library"],
    alternatives: ["Pulumi", "CloudFormation", "Crossplane"],
    featured: true,
    trending: true
  },
  {
    id: "grafana",
    name: "Grafana",
    category: "Monitoring",
    summary: "Unified observability dashboards with pluggable datasources and rich visualization.",
    logo: "📈",
    stars: "69.8k",
    forks: "13.4k",
    tags: ["dashboards", "observability", "metrics"],
    officialUrl: "https://grafana.com",
    githubUrl: "https://github.com/grafana/grafana",
    install: "docker run -d -p 3000:3000 grafana/grafana",
    architecture:
      "A datasource-driven observability layer that renders metrics, logs, and traces in configurable panels.",
    screenshots: ["Alerting UI", "Metrics panels", "SLO overview"],
    alternatives: ["Kibana", "Metabase", "Chronograf"],
    featured: true,
    trending: false
  },
  {
    id: "prometheus",
    name: "Prometheus",
    category: "Monitoring",
    summary: "Metrics scraping, storage, and alerting built for cloud-native systems.",
    logo: "🔥",
    stars: "57.9k",
    forks: "9.9k",
    tags: ["metrics", "scraping", "alerting"],
    officialUrl: "https://prometheus.io",
    githubUrl: "https://github.com/prometheus/prometheus",
    install: "docker run -p 9090:9090 prom/prometheus",
    architecture:
      "Pull-based time-series ingestion with label-based querying and alert rules through Alertmanager.",
    screenshots: ["Query browser", "Target health", "Alert rules"],
    alternatives: ["VictoriaMetrics", "InfluxDB", "Datadog"],
    featured: true,
    trending: true
  },
  {
    id: "jenkins",
    name: "Jenkins",
    category: "DevOps",
    summary: "Extensible automation server for CI/CD pipelines, jobs, and release orchestration.",
    logo: "⚙️",
    stars: "24.5k",
    forks: "8.8k",
    tags: ["ci-cd", "automation", "pipelines"],
    officialUrl: "https://www.jenkins.io",
    githubUrl: "https://github.com/jenkinsci/jenkins",
    install: "docker run -p 8080:8080 jenkins/jenkins:lts",
    architecture:
      "Controller-agent pattern with plugins, build executors, and declarative pipeline definitions.",
    screenshots: ["Pipeline editor", "Build queue", "Plugin manager"],
    alternatives: ["GitHub Actions", "GitLab CI", "Argo CD"],
    featured: false,
    trending: false
  },
  {
    id: "ansible",
    name: "Ansible",
    category: "DevOps",
    summary: "Agentless configuration management and automation for servers, clouds, and apps.",
    logo: "🛠️",
    stars: "66.1k",
    forks: "22.4k",
    tags: ["automation", "config-management", "ansible"],
    officialUrl: "https://www.ansible.com",
    githubUrl: "https://github.com/ansible/ansible",
    install: "pip install ansible",
    architecture:
      "Inventory-driven playbooks execute idempotent tasks across hosts over SSH or WinRM.",
    screenshots: ["Inventory groups", "Playbook runner", "Vault secrets"],
    alternatives: ["Puppet", "Chef", "SaltStack"],
    featured: false,
    trending: false
  }
];

export const blogs = [
  {
    id: "k8s-observability",
    title: "Designing a Production-Ready Kubernetes Observability Stack",
    category: "Monitoring",
    excerpt:
      "A practical walkthrough of metrics, alerts, logs, and dashboards for modern cluster operations.",
    body: "## Observability Blueprint\n\nUse Prometheus for metrics, Grafana for visualization, and alert routing for escalation paths.",
    author: "RootVerse Editorial"
  },
  {
    id: "terraform-modules",
    title: "Scaling Terraform with Reusable Modules",
    category: "DevOps",
    excerpt:
      "Build maintainable infrastructure workflows with strong module boundaries and remote state.",
    body: "## Module Strategy\n\nSplit environments by responsibility and enforce outputs that keep state easy to reason about.",
    author: "Platform Team"
  }
];

export const stats = [
  { label: "Tools indexed", value: "250+" },
  { label: "Open-source stars tracked", value: "500k+" },
  { label: "Categories", value: "8" },
  { label: "Tutorials published", value: "42" }
];
