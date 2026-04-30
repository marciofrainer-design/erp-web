import { useMemo } from "react";
import {
  ArrowRight,
  BarChart3,
  Building2,
  Cog,
  FileText,
  Layers,
  Link,
  Monitor,
  MoonStar,
  Sparkles,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import type { FormOption, ToolKey } from "./types";
import { APP_SERVICE_TREE, type AppServiceNode } from "./treeSearch";
import { useAppTranslation } from "@/i18n/useAppTranslation";

type ToolDashboardProps = {
  empresaId?: string | number | null;
  onSelectTool: (tool: ToolKey) => void;
  onSelectForm: (form: FormOption) => void;
};

type DashboardToolItem = {
  key: ToolKey;
  icon: React.ComponentType<{ className?: string }>;
};

const DASHBOARD_TOOLS: DashboardToolItem[] = [
  { key: "app45", icon: Monitor },
  { key: "reservas", icon: MoonStar },
  { key: "config", icon: Cog },
  { key: "relatorios", icon: BarChart3 },
  { key: "integracoes", icon: Link },
];

const QUICK_ACCESS_FORMS: Array<{ form: FormOption; icon: React.ComponentType<{ className?: string }> }> = [
  { form: "floor", icon: Building2 },
  { form: "uh", icon: Layers },
  { form: "coin", icon: FileText },
];

function summarizeNodes(nodes: AppServiceNode[]) {
  let total = 0;
  let enabled = 0;

  const visit = (node: AppServiceNode) => {
    if (node.children?.length) {
      node.children.forEach(visit);
      return;
    }

    total += 1;
    if (node.enabled !== false) {
      enabled += 1;
    }
  };

  nodes.forEach(visit);

  return {
    total,
    enabled,
    planned: Math.max(total - enabled, 0),
  };
}

export function ToolDashboard({ empresaId, onSelectTool, onSelectForm }: ToolDashboardProps) {
  const { t } = useAppTranslation(["tools"]);

  const serviceSummary = useMemo(() => summarizeNodes(APP_SERVICE_TREE), []);

  return (
    <div className="h-full rounded-xl p-4 md:p-6">
      <section
        className="relative overflow-hidden rounded-2xl border border-border/60 p-6 md:p-8"
        style={{
          background:
            "radial-gradient(circle at 10% 20%, color-mix(in oklab, var(--primary) 26%, transparent), transparent 36%), radial-gradient(circle at 85% 15%, color-mix(in oklab, var(--secondary) 28%, transparent), transparent 40%), linear-gradient(135deg, color-mix(in oklab, var(--color-bg-secondary) 82%, var(--primary) 18%), var(--color-bg-secondary))",
        }}
      >
        <div className="absolute -right-14 -top-14 h-36 w-36 rounded-full border border-primary/25" />
        <div className="absolute -bottom-20 -left-12 h-40 w-40 rounded-full border border-primary/20" />

        <div className="relative z-10 max-w-3xl space-y-4">
          <Badge variant="outline" className="border-primary/40 bg-background/50 text-foreground">
            <Sparkles className="mr-1.5 h-3 w-3" />
            {t("appDashboard.badge", { ns: "tools" })}
          </Badge>
          <h2 className="text-2xl font-black tracking-tight md:text-3xl">{t("appDashboard.title", { ns: "tools" })}</h2>
          <p className="max-w-2xl text-sm md:text-base" style={{ color: "var(--color-text-secondary)" }}>
            {t("appDashboard.subtitle", { ns: "tools" })}
          </p>
          {!empresaId ? (
            <div className="inline-flex items-center rounded-lg border border-border/70 bg-background/75 px-3 py-2 text-xs font-medium">
              {t("appDashboard.selectCompanyHint", { ns: "tools" })}
            </div>
          ) : null}
        </div>
      </section>

      <section className="mt-5 grid grid-cols-1 gap-4 md:grid-cols-3">
        <Card className="border-border/70 bg-background/70 backdrop-blur">
          <CardHeader>
            <CardTitle>{t("appDashboard.metrics.available", { ns: "tools" })}</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-3xl font-black" style={{ color: "var(--color-text-primary)" }}>
              {serviceSummary.enabled}
            </p>
          </CardContent>
        </Card>
        <Card className="border-border/70 bg-background/70 backdrop-blur">
          <CardHeader>
            <CardTitle>{t("appDashboard.metrics.planned", { ns: "tools" })}</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-3xl font-black" style={{ color: "var(--color-text-primary)" }}>
              {serviceSummary.planned}
            </p>
          </CardContent>
        </Card>
        <Card className="border-border/70 bg-background/70 backdrop-blur">
          <CardHeader>
            <CardTitle>{t("appDashboard.metrics.total", { ns: "tools" })}</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-3xl font-black" style={{ color: "var(--color-text-primary)" }}>
              {serviceSummary.total}
            </p>
          </CardContent>
        </Card>
      </section>

      <section className="mt-5 grid grid-cols-1 gap-5 xl:grid-cols-12">
        <Card className="border-border/70 xl:col-span-7">
          <CardHeader>
            <CardTitle>{t("appDashboard.tools.title", { ns: "tools" })}</CardTitle>
          </CardHeader>
          <CardContent className="grid gap-3 sm:grid-cols-2">
            {DASHBOARD_TOOLS.map(({ key, icon: Icon }) => (
              <button
                key={key}
                type="button"
                onClick={() => onSelectTool(key)}
                className="group rounded-xl border border-border/70 bg-background p-4 text-left transition-all hover:-translate-y-0.5 hover:border-primary/60 hover:shadow-sm"
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="inline-flex h-9 w-9 items-center justify-center rounded-lg bg-primary/10 text-primary">
                    <Icon className="h-4.5 w-4.5" />
                  </div>
                  <ArrowRight className="h-4 w-4 text-muted-foreground transition-transform group-hover:translate-x-1" />
                </div>
                <h3 className="mt-3 text-sm font-semibold" style={{ color: "var(--color-text-primary)" }}>
                  {t(`page.toolTitle.${key}`, { ns: "tools" })}
                </h3>
                <p className="mt-1 text-xs" style={{ color: "var(--color-text-secondary)" }}>
                  {t(`appDashboard.tools.description.${key}`, `appDashboard.tools.description.${key}`, { ns: "tools" })}
                </p>
              </button>
            ))}
          </CardContent>
        </Card>

        <Card className="border-border/70 xl:col-span-5">
          <CardHeader>
            <CardTitle>{t("appDashboard.quickAccess.title", { ns: "tools" })}</CardTitle>
          </CardHeader>
          <CardContent className="space-y-2">
            {QUICK_ACCESS_FORMS.map(({ form, icon: Icon }) => (
              <div key={form} className="flex items-center justify-between rounded-lg border border-border/60 bg-background/80 p-3">
                <div className="flex items-center gap-3">
                  <span className="inline-flex h-8 w-8 items-center justify-center rounded-md bg-primary/10 text-primary">
                    <Icon className="h-4 w-4" />
                  </span>
                  <div>
                    <p className="text-sm font-semibold" style={{ color: "var(--color-text-primary)" }}>
                      {t(`appSearch.tree.${form}`, `appSearch.tree.${form}`, { ns: "tools" })}
                    </p>
                    <p className="text-xs" style={{ color: "var(--color-text-secondary)" }}>
                      {t(`appDashboard.quickAccess.description.${form}`, `appDashboard.quickAccess.description.${form}`, { ns: "tools" })}
                    </p>
                  </div>
                </div>
                <Button
                  size="sm"
                  variant="outline"
                  onClick={() => onSelectForm(form)}
                  disabled={!empresaId}
                >
                  {t("appDashboard.quickAccess.open", { ns: "tools" })}
                </Button>
              </div>
            ))}
          </CardContent>
        </Card>
      </section>
    </div>
  );
}
