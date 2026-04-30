import { useMemo, useState, useCallback, useEffect } from "react";
import { useLocation, useNavigate, useParams } from "react-router-dom";
import { motion } from "motion/react";
import { getToolComponent } from "./toolConfig";
import type { FormOption, ToolKey } from "./types";
import { formOptions } from "./consts";
import ToolHeader from "./ToolHeader";
import ToolLogin from "./ToolLogin";
import ToolFooter from "./ToolFooter";
import ToolSearch from "./ToolSearch";
import { ToolPlaceholder } from "./ToolPlaceholder";
import { ToolDashboard } from "./ToolDashboard";
import ToolSidebar from "./ToolSidebar";
import SelectEmpresa from "@/components/domain/selectEmpresa/SelectEmpresa";
import { useEmpresa } from "@/context/empresa/useEmpresa";
import { useAuth } from "@/context/auth/useAuth";
import { useFooterMessages } from "../../hooks/useFooterMessages";
import { useAppTranslation } from "@/i18n/useAppTranslation";
import { useNotify } from "@/hooks";
import type { CrudMode } from '@/types';

const TOOL_KEYS: ToolKey[] = [
  "login",
  "app45",
  "reservas",
  "config",
  "relatorios",
  "integracoes",
];

function isValidToolKey(value?: string): value is ToolKey {
  return Boolean(value && TOOL_KEYS.includes(value as ToolKey));
}

function isValidFormOption(value?: string): value is FormOption {
  return Boolean(value && formOptions.includes(value as FormOption));
}

export function ToolsPage() {
  const { t } = useAppTranslation(["tools", "common"]);
  const navigate = useNavigate();
  const location = useLocation();
  const { tool: routeTool, form: routeForm } = useParams<{
    tool?: string;
    form?: string;
  }>();

  const isDashboardRoute =
    location.pathname === "/dashboard" ||
    location.pathname.startsWith("/dashboard/");

  const selectedTool: ToolKey = isDashboardRoute
    ? "app45"
    : isValidToolKey(routeTool)
      ? routeTool
      : "login";

  const selectedForm: FormOption | null = isValidFormOption(routeForm)
    ? routeForm
    : null;

  const { setEmpresaId, empresaId } = useEmpresa();
  const { isLoading, login } = useAuth();
  const notify = useNotify();
  const { messages, isConnected, addMessage, dismiss } = useFooterMessages();
  const [crudMode, setCrudMode] = useState<CrudMode>("table");

  useEffect(() => {
    if (isDashboardRoute) {
      if (routeForm && !isValidFormOption(routeForm)) {
        navigate("/dashboard", { replace: true });
      }
      return;
    }

    if (!routeTool) {
      return;
    }

    if (!isValidToolKey(routeTool)) {
      navigate("/login", { replace: true });
      return;
    }

    if (routeTool === "app45" && !routeForm) {
      navigate("/dashboard", { replace: true });
      return;
    }

    if (routeTool === "app45" && routeForm && !isValidFormOption(routeForm)) {
      navigate("/dashboard", { replace: true });
    }
  }, [isDashboardRoute, routeTool, routeForm, navigate]);

  useEffect(() => {
    setCrudMode("table");
  }, [selectedTool, selectedForm]);

  useEffect(() => {
    if (selectedTool !== 'app45' || crudMode === 'table') {
      return;
    }

    const handleBeforeUnload = (event: BeforeUnloadEvent) => {
      event.preventDefault();
      event.returnValue = '';
    };

    window.addEventListener('beforeunload', handleBeforeUnload);

    return () => {
      window.removeEventListener('beforeunload', handleBeforeUnload);
    };
  }, [selectedTool, crudMode]);

  const handleSelectForm = useCallback(
    (value: FormOption) => {
      navigate(`/tools/app45/${value}`);
    },
    [navigate],
  );

  const handleToolSelect = useCallback(
    (tool: ToolKey) => {
      if (tool === "login") {
        navigate("/login");
      } else if (tool === "app45") {
        navigate("/dashboard");
      } else {
        navigate(`/tools/${tool}`);
      }
    },
    [navigate],
  );

  const renderedComponent = useMemo(() => {
    if (selectedTool === "app45") {
      if (!selectedForm) {
        return (
          <ToolDashboard
            empresaId={empresaId}
            onSelectTool={handleToolSelect}
            onSelectForm={handleSelectForm}
          />
        );
      }

      if (!empresaId) {
        return (
          <ToolPlaceholder
            label={t(`appSearch.tree.${selectedForm}`, `appSearch.tree.${selectedForm}`, { ns: "tools" })}
            description={t("page.selectCompanyPrompt", { ns: "tools" })}
          />
        );
      }
    }

    return getToolComponent({ tool: selectedTool, selectedForm: selectedForm ?? undefined, onCrudModeChange: setCrudMode });
  }, [selectedTool, selectedForm, empresaId, t, handleToolSelect, handleSelectForm]);

  const handleOnLoginClick = useCallback(
    async (loginValue: string, password: string) => {
      try {
        const user = await login(loginValue, password);
        navigate("/dashboard");
        addMessage(
          "success",
          t("page.welcomeMessage", {
            ns: "tools",
            email: user?.login ?? loginValue,
          }),
        );
      } catch {
        notify.error(t("page.invalidCredentials", { ns: "tools" }));
      }
    },
    [navigate, addMessage, notify, t, login],
  );

  const getToolTitle = () => {
    switch (selectedTool) {
      case "login":
        return t("page.toolTitle.login", { ns: "tools" });
      case "app45":
        return t("page.toolTitle.app45", { ns: "tools" });
      case "config":
        return t("page.toolTitle.config", { ns: "tools" });
      case "relatorios":
        return t("page.toolTitle.relatorios", { ns: "tools" });
      case "integracoes":
        return t("page.toolTitle.integracoes", { ns: "tools" });
      case "reservas":
        return t("page.toolTitle.reservas", { ns: "tools" });
      default:
        return t("page.defaultTitle", { ns: "tools" });
    }
  };

  const isEmpresaDisabled = selectedTool === 'app45' && crudMode !== 'table';

  return (
    <motion.div
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      className={`flex w-full flex-col overflow-x-hidden ${
        selectedTool === "login" ? "min-h-screen" : "h-screen overflow-hidden"
      }`}
      style={{
        backgroundColor: "var(--color-bg-primary)",
        color: "var(--color-text-primary)",
      }}
    >
      <div
        className={`flex flex-1 flex-col p-1 ${
          selectedTool === "login" ? "" : "min-h-0 overflow-hidden"
        }`}
      >
        <ToolHeader
          title={t("app.name", { ns: "common" })}
          showTitle={selectedTool !== "login"}
        />
        {selectedTool !== "login" && (
          <div className="flex justify-between items-center mt-2">
            <div className="flex flex-row justify-center gap-6 items-end">
              <SelectEmpresa onSelect={setEmpresaId} value={empresaId} disabled={isEmpresaDisabled} />
              {selectedTool === "app45" && empresaId ? (
                <ToolSearch
                  selectedForm={selectedForm}
                  onSelectForm={handleSelectForm}
                />
              ) : null}
            </div>
            <div className="md:flex items-center gap-6 font-headline font-bold  text-xl">
              <a
                className="text-primary mr-10 mt-2"
                href="#"
                style={{
                  backgroundColor: "var(--color-bg-primary)",
                  color: "var(--color-text-primary)",
                }}
              >
                {getToolTitle()}
              </a>
            </div>
          </div>
        )}

        <div
          className={`mt-4 flex gap-4 ${
            selectedTool === "login"
              ? "min-h-[78vh]"
              : "flex-1 min-h-0 overflow-hidden"
          }`}
        >
          {selectedTool !== "login" ? (
            <ToolSidebar
              selectedTool={selectedTool}
              onSelectTool={handleToolSelect}
              onGoDashboard={() => navigate("/dashboard")}
            />
          ) : null}

          <main
            className={`w-full rounded-lg p-1 overflow-hidden ${
              selectedTool === "login" ? "min-h-[58vh]" : "h-full min-h-0"
            }`}
            style={{
              backgroundColor: "var(--color-bg-secondary)",
            }}
          >
            {selectedTool === "login" ? (
              <ToolLogin isLoading={isLoading} onLoginClick={handleOnLoginClick} />
            ) : (
              <div className="overflow-auto no-scrollbar p-2 h-full rounded-md pb-20 md:pb-2">
                {renderedComponent}
              </div>
            )}
          </main>
        </div>
        {selectedTool === "app45" ? (
          <ToolFooter
            messages={messages}
            isConnected={isConnected}
            onDismiss={dismiss}
          />
        ) : null}
      </div>
    </motion.div>
  );
}
