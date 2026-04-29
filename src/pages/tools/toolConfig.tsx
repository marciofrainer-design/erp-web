import { AndarPage } from "@/pages/andar/AndarPage";
import { UhPage } from "@/pages/uh/UhPage";
import { ToolPlaceholder } from "./ToolPlaceholder";
import type { FormOption, ToolComponentParams } from "./types";
import { toolLabels } from "./consts";
import { MoedaPage } from "@/pages/moeda/MoedaPage";

export function formLabels(value: FormOption) {
  if (value === "floor") return "Andar";
  if (value === "uh") return "UH";
  if (value === "edificacao") return "Edificação";
  if (value === "uhclassificacao") return "Classificação UH";
  if (value === "coin") return "Moeda";
  return "Empresa";
}

export function getToolComponent(
  { tool, selectedForm, onCrudModeChange }: ToolComponentParams,
) {
  if (tool === "app45") {
    switch (selectedForm) {
      case "floor":
        return <AndarPage onModeChange={onCrudModeChange} />;
      case "uh":
        return <UhPage onModeChange={onCrudModeChange} />;
      case "coin":
          return <MoedaPage onModeChange={onCrudModeChange}/>;
      default:
        return <ToolPlaceholder label={toolLabels[tool]} />;
    }
  }

  return <ToolPlaceholder label={toolLabels[tool]} />;
}
