import { motion } from "motion/react";
import { LayoutDashboard, Sparkles } from "lucide-react";
import { toolIcons } from "./consts";
import type { ToolKey } from "./types";
import { cn } from "@/lib/utils";
import { useAppTranslation } from "@/i18n/useAppTranslation";

type ToolSidebarProps = {
  selectedTool: ToolKey;
  onSelectTool: (tool: ToolKey) => void;
  onGoDashboard: () => void;
};

const QUICK_TOOLS: ToolKey[] = [
  "app45",
  "reservas",
  "config",
  "relatorios",
  "integracoes",
];

function ToolSidebar({ selectedTool, onSelectTool, onGoDashboard }: ToolSidebarProps) {
  const { t } = useAppTranslation(["tools"]);

  return (
    <>
      <aside className="hidden md:flex md:w-70 md:shrink-0 md:flex-col md:gap-4">
        <motion.section
          initial={{ opacity: 0, x: -16 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.35 }}
          className="relative overflow-hidden rounded-3xl border p-4 shadow-[0_20px_45px_rgba(27,27,36,0.12)]"
          style={{
            background:
              "linear-gradient(148deg, color-mix(in srgb, var(--color-primary) 24%, transparent), color-mix(in srgb, var(--color-bg-secondary) 92%, transparent))",
            borderColor: "color-mix(in srgb, var(--color-primary) 25%, var(--color-border-secondary))",
          }}
        >
          <div className="pointer-events-none absolute -top-12 -right-10 h-32 w-32 rounded-full opacity-40 blur-2xl" style={{ backgroundColor: "var(--color-primary)" }} />
          <div className="pointer-events-none absolute bottom-0 left-0 h-24 w-24 rounded-full opacity-35 blur-2xl" style={{ backgroundColor: "var(--color-bg-tertiary)" }} />

          <div className="relative z-10 flex items-center gap-2">
            <Sparkles className="h-4 w-4" style={{ color: "var(--color-primary)" }} />
            <span className="text-xs font-semibold uppercase tracking-[0.18em]" style={{ color: "var(--color-text-secondary)" }}>
              {t("sidebar.quickNav", { ns: "tools" })}
            </span>
          </div>

          <button
            type="button"
            onClick={onGoDashboard}
            className="relative z-10 mt-4 flex w-full items-center gap-3 rounded-2xl border px-4 py-3 text-left transition-all duration-200 hover:-translate-y-0.5"
            style={{
              backgroundColor: "color-mix(in srgb, var(--color-bg-primary) 90%, transparent)",
              borderColor: "color-mix(in srgb, var(--color-primary) 42%, var(--color-border-secondary))",
            }}
          >
            <div className="flex h-9 w-9 items-center justify-center rounded-xl" style={{ backgroundColor: "color-mix(in srgb, var(--color-primary) 20%, transparent)" }}>
              <LayoutDashboard className="h-4 w-4" style={{ color: "var(--color-primary)" }} />
            </div>
            <div>
              <p className="text-sm font-bold" style={{ color: "var(--color-text-primary)" }}>
                {t("sidebar.backToDashboard", { ns: "tools" })}
              </p>
              <p className="text-xs" style={{ color: "var(--color-text-secondary)" }}>
                {t("sidebar.backToDashboardHint", { ns: "tools" })}
              </p>
            </div>
          </button>
        </motion.section>

        <motion.section
          initial={{ opacity: 0, x: -10 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.35, delay: 0.05 }}
          className="rounded-3xl border p-3"
          style={{
            backgroundColor: "var(--color-bg-secondary)",
            borderColor: "var(--color-border-secondary)",
          }}
        >
          <p className="px-2 pb-2 text-xs font-semibold uppercase tracking-[0.16em]" style={{ color: "var(--color-text-secondary)" }}>
            {t("sidebar.tools", { ns: "tools" })}
          </p>
          <div className="space-y-1">
            {QUICK_TOOLS.map((tool) => {
              const Icon = toolIcons[tool];
              const active = selectedTool === tool;

              return (
                <button
                  key={tool}
                  type="button"
                  onClick={() => onSelectTool(tool)}
                  className={cn(
                    "group flex w-full items-center gap-3 rounded-xl px-3 py-2 text-left transition-all duration-200",
                    active && "shadow-[0_6px_18px_rgba(27,27,36,0.12)]",
                  )}
                  style={{
                    backgroundColor: active
                      ? "color-mix(in srgb, var(--color-primary) 16%, var(--color-bg-primary))"
                      : "transparent",
                  }}
                >
                  <span
                    className="flex h-8 w-8 items-center justify-center rounded-lg"
                    style={{
                      backgroundColor: active
                        ? "color-mix(in srgb, var(--color-primary) 24%, transparent)"
                        : "var(--color-bg-primary)",
                    }}
                  >
                    <Icon className="h-4 w-4"/>
                  </span>
                  <span className="text-sm font-medium" style={{ color: active ? "var(--color-text-primary)" : "var(--color-text-secondary)" }}>
                    {t(`page.toolTitle.${tool}`, { ns: "tools" })}
                  </span>
                </button>
              );
            })}
          </div>
        </motion.section>
      </aside>

      <div className="md:hidden fixed bottom-4 left-1/2 z-50 w-[calc(100%-1.25rem)] max-w-lg -translate-x-1/2 rounded-2xl border px-2 py-2 shadow-[0_20px_45px_rgba(27,27,36,0.2)] backdrop-blur-xl"
        style={{
          backgroundColor: "color-mix(in srgb, var(--color-bg-primary) 88%, transparent)",
          borderColor: "var(--color-border-secondary)",
        }}
      >
        <div className="flex items-center gap-1 overflow-x-auto">
          <button
            type="button"
            onClick={onGoDashboard}
            className="flex items-center gap-2 whitespace-nowrap rounded-xl px-3 py-2 text-xs font-semibold"
            style={{ backgroundColor: "color-mix(in srgb, var(--color-primary) 18%, transparent)", color: "var(--color-text-primary)" }}
          >
            <LayoutDashboard className="h-4 w-4" style={{ color: "var(--color-primary)" }} />
            {t("sidebar.backToDashboard", { ns: "tools" })}
          </button>
          {QUICK_TOOLS.map((tool) => {
            const Icon = toolIcons[tool];
            const active = selectedTool === tool;

            return (
              <button
                key={tool}
                type="button"
                onClick={() => onSelectTool(tool)}
                className="flex items-center gap-2 whitespace-nowrap rounded-xl px-3 py-2 text-xs"
                style={{
                  backgroundColor: active
                    ? "color-mix(in srgb, var(--color-primary) 18%, transparent)"
                    : "transparent",
                  color: active ? "var(--color-text-primary)" : "var(--color-text-secondary)",
                }}
              >
                <Icon className="h-3.5 w-3.5" />
                {t(`page.toolTitle.${tool}`, { ns: "tools" })}
              </button>
            );
          })}
        </div>
      </div>
    </>
  );
}

export default ToolSidebar;