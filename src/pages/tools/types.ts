import type { CrudMode } from '@/types';
import { formOptions } from "./consts";

export type ToolKey = "login" | "app45" | "reservas" | "config" | "relatorios" | "integracoes";

export type FormOption = (typeof formOptions)[number];

export type ToolComponentParams = {
  tool: ToolKey;
  selectedForm?: FormOption;
  onCrudModeChange?: (mode: CrudMode) => void;
};

export type ToolHeaderProps = {
  title: string;
  showTitle?: boolean;
  isMenuOpen: boolean;
  selectedTool: ToolKey;
  onSelectTool: (tool: ToolKey) => void;
  onCloseMenu: () => void;
  setIsMenuOpen: (open: boolean) => void;
};

export type FooterMessageType = "info" | "success" | "warning" | "error";

export type FooterMessage = {
  id: string;
  type: FooterMessageType;
  text: string;
  timestamp: Date;
  autoDismiss?: boolean;
};

export type ToolFooterProps = {
  messages: FooterMessage[];
  isConnected: boolean;
  onDismiss: (id: string) => void;
};
