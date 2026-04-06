import {
  BarChart3,
  Bot,
  BookOpen,
  BriefcaseBusiness,
  FolderKanban,
  Gauge,
  LayoutDashboard,
  Settings,
  Share2,
  Sparkles,
  Workflow,
} from "lucide-react";

export const navigation = [
  {
    title: "Dashboard",
    href: "/",
    icon: LayoutDashboard,
    description: "Your daily control center.",
  },
  {
    title: "CRM",
    href: "/crm",
    icon: BriefcaseBusiness,
    description: "Leads, pipeline, and next steps.",
  },
  {
    title: "Clients",
    href: "/clients",
    icon: Gauge,
    description: "Client health and account context.",
  },
  {
    title: "Projects",
    href: "/projects",
    icon: FolderKanban,
    description: "Delivery, tasks, and workload.",
  },
  {
    title: "Content",
    href: "/content",
    icon: Share2,
    description: "Plan and generate social content.",
  },
  {
    title: "Automations",
    href: "/automations",
    icon: Workflow,
    description: "n8n workflow archive and search.",
  },
  {
    title: "SaaS Ideas",
    href: "/ideas",
    icon: Sparkles,
    description: "Opportunities from client pain points.",
  },
  {
    title: "Analytics",
    href: "/analytics",
    icon: BarChart3,
    description: "Company performance snapshots.",
  },
  {
    title: "Knowledge",
    href: "/knowledge",
    icon: BookOpen,
    description: "Internal playbooks and reusable insights.",
  },
  {
    title: "Copilot",
    href: "/copilot",
    icon: Bot,
    description: "DeepSeek-powered operations assistant.",
  },
  {
    title: "Settings",
    href: "/settings",
    icon: Settings,
    description: "Auth, data, and integration readiness.",
  },
] as const;
