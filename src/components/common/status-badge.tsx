import { Badge } from "@/components/ui/badge";

export function StatusBadge({ value }: { value: string }) {
  const normalized = value.toLowerCase();

  if (["won", "done", "strong", "published", "scheduled", "validated"].includes(normalized)) {
    return <Badge variant="success">{value.replaceAll("_", " ")}</Badge>;
  }

  if (["blocked", "lost", "at_risk"].includes(normalized)) {
    return <Badge variant="danger">{value.replaceAll("_", " ")}</Badge>;
  }

  if (["review", "proposal", "negotiation", "drafting", "planning"].includes(normalized)) {
    return <Badge variant="warning">{value.replaceAll("_", " ")}</Badge>;
  }

  return <Badge variant="info">{value.replaceAll("_", " ")}</Badge>;
}
