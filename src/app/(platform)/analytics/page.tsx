import { AnalyticsOverview } from "@/components/charts/analytics-overview";
import { MetricCard } from "@/components/common/metric-card";
import { PageShell } from "@/components/layout/page-shell";
import { analyticsSeries } from "@/lib/data/mock";
import { formatCurrency } from "@/lib/utils";

const lastMonth = analyticsSeries[analyticsSeries.length - 1];

export default function AnalyticsPage() {
  return (
    <PageShell
      eyebrow="Analytics"
      title="Performance across sales and delivery"
      description="The founder dashboard should answer whether growth is healthy, profitable, and operationally sustainable."
    >
      <div className="grid gap-4 md:grid-cols-3">
        <MetricCard
          label="Monthly leads"
          value={String(lastMonth.leads)}
          detail="Top-of-funnel momentum"
          tone="info"
        />
        <MetricCard
          label="Deals won"
          value={String(lastMonth.won)}
          detail="Closed this month"
          tone="success"
        />
        <MetricCard
          label="Revenue"
          value={formatCurrency(lastMonth.revenue)}
          detail="Tracked from won work"
          tone="warning"
        />
      </div>
      <AnalyticsOverview data={analyticsSeries} />
    </PageShell>
  );
}
