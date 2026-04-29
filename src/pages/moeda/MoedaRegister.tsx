import { CrudRegister } from "@/components/crud";
import { InputStringBase } from "@/components/inputs/string/InputStringBase";
import { moedaRegisterSchema } from "@/domain/moeda/validation";
import type { MoedaRegisterProps } from "./types";
import { useEffect, useRef } from "react";
import { useAppTranslation } from "@/i18n/useAppTranslation";
import { SelectEnum } from "@/components/select/SelectEnum";
import { ISOMoedaOptions } from "@/enums/iso-moeda.enum";

export function MoedaRegister({ data, onChange }: MoedaRegisterProps) {
  const { t } = useAppTranslation("moeda");
  const validation = moedaRegisterSchema.safeParse(data);
  const errors = validation.success
    ? {}
    : validation.error.issues.reduce<Record<string, string[]>>((acc, issue) => {
        const field = issue.path[0];
        if (typeof field === "string") {
          const translatedMessage = t(issue.message, issue.message) as string;
          (acc[field] ??= []).push(translatedMessage);
        }
        return acc;
      }, {});
  const firstCmpFocus = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (firstCmpFocus.current) {
      firstCmpFocus.current.focus();
    }
  }, []);

  return (
    <CrudRegister
      title={data.idmoeda ? t("crud.editLabel") : t("crud.createLabel")}
      // description={t("crud.subtitle")}
    >
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <InputStringBase
            ref={firstCmpFocus}
            label={t("inputs.nameLabel")}
            value={data.nmmoeda}
            error={errors.nmmoeda?.[0]}
            onChange={(e) => onChange("nmmoeda", e.target.value)}
          />
          <InputStringBase
            label={t("inputs.symbol")}
            value={data.dssimbolo}
            error={errors.dssimbolo?.[0]}
            onChange={(e) => onChange("dssimbolo", e.target.value)}
          />
          <SelectEnum
            options={ISOMoedaOptions}
            label={t("inputs.iso")}
            onChange={(v) => {
              onChange("fliso", Number(v));
            }}
            value={data.fliso}
            error={errors.fliso?.[0]}
          />
          <InputStringBase
            label={t("inputs.decimalQuantity")}
            value={data.qtdecimais || ""}
            error={errors.qtdecimais?.[0]}
            onChange={(e) => onChange("qtdecimais", Number(e.target.value))}
          />
          <InputStringBase
            label={t("inputs.singular")}
            value={data.nmsingular || ""}
            error={errors.nmsingular?.[0]}
            onChange={(e) => onChange("nmsingular", e.target.value)}
          />
          <InputStringBase
            label={t("inputs.plural")}
            value={data.nmplural || ""}
            error={errors.nmplural?.[0]}
            onChange={(e) => onChange("nmplural", e.target.value)}
          />
          <InputStringBase
            label={t("inputs.fractionSingular")}
            value={data.nmfracaosingular || ""}
            error={errors.nmfracaosingular?.[0]}
            onChange={(e) => onChange("nmfracaosingular", e.target.value)}
          />
          <InputStringBase
            label={t("inputs.fractionPlural")}
            value={data.nmfracaoplural || ""}
            error={errors.nmfracaoplural?.[0]}
            onChange={(e) => onChange("nmfracaoplural", e.target.value)}
          />
        </div>
    </CrudRegister>
  );
}
