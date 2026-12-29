export interface Link {
  label: string;
  href: string;
  handle: string;
}

export interface Content {
  title: string;
  description: string;
  name: string;
  handle: string;
  role: string;
  about: string;
  focus: string[];
  stack: { title: string; items: string[] }[];
  game: {
    name: string;
    description: string;
    playUrl: string;
    sourceUrl: string;
  };
  playground: {
    name: string;
    description: string;
    sourceUrl: string;
  };
  links: Link[];
}

export const content: Content = {
  title: "Mykyta Orlov — DevOps / Infrastructure & Security Engineer",
  description:
    "Personal site of Mykyta Orlov: infrastructure as code, Kubernetes, CI/CD, security and browser games.",
  name: "Mykyta Orlov",
  handle: "orlovmyk",
  role: "DevOps / Infrastructure & Security Engineer",
  about:
    "I build and secure infrastructure: infrastructure as code, Kubernetes and CI/CD pipelines.",
  focus: [
    "Infrastructure as Code (Terraform)",
    "Kubernetes",
    "CI/CD",
    "Security / hardening",
  ],
  stack: [
    { title: "Cloud", items: ["AWS", "GCP", "Hetzner", "Cloudflare"] },
    { title: "Infrastructure", items: ["Terraform", "Kubernetes", "Helm", "Kustomize", "Docker", "Ansible", "k3s", "Cilium", "Istio"] },
    { title: "Web servers", items: ["NGINX", "Traefik"] },
    { title: "CI/CD", items: ["Argo CD", "Jenkins", "GitHub Actions", "Trivy", "SonarQube"] },
    { title: "Security", items: ["Vault", "Harbor", "cert-manager", "Falco", "Kyverno", "External Secrets"] },
    { title: "Observability", items: ["Prometheus", "Grafana", "Alertmanager", "Loki", "OpenTelemetry", "Tempo", "incident.io"] },
    { title: "Databases", items: ["PostgreSQL (CloudNativePG)", "Redis", "MongoDB"] },
    { title: "Languages", items: ["TypeScript", "Python", "Bash", "Java"] },
    { title: "Using AI", items: ["Grok Build", "Grok Bot", "Copilot"] },
  ],
  game: {
    name: "Override Day",
    description:
      "A standalone browser roguelike set in a dry corporate office. Solve office puzzles against the shift clock, earn credits, buy perks and office decor, and try to override the day. Russian and English UI.",
    playUrl: "https://orlovmyk.github.io/override-day-game/",
    sourceUrl: "https://github.com/orlovmyk/override-day-game",
  },
  playground: {
    name: "kube-hetzner-argocd-playground",
    description:
      "An on-demand Kubernetes (k3s) cluster created with Terraform, preconfigured with basic GitOps services such as Argo CD and Gitea. Use it as a template for your own cluster and add other services through GitOps.",
    sourceUrl: "https://github.com/orlovmyk/kube-hetzner-argocd-playground",
  },
  links: [
    { label: "GitHub", href: "https://github.com/orlovmyk", handle: "github.com/orlovmyk" },
    { label: "Telegram", href: "https://t.me/orlow", handle: "t.me/orlow" },
    { label: "Instagram", href: "https://www.instagram.com/orlovmyk/", handle: "instagram.com/orlovmyk" },
    { label: "LinkedIn", href: "https://www.linkedin.com/in/orlovmyk/", handle: "linkedin.com/in/orlovmyk" },
  ],
};
