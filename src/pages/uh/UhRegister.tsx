import { CrudRegister } from "@/components/crud";
import { InputStringBase, InputNumberBase, InputCheckBase } from "@/components/inputs";
import { SelectRepository } from "@/components/select/SelectRepository";
import { uhRegisterSchema } from "@/domain/uh/validation";
import type { UHTipo } from "@/domain/uhTipo/types";
import type { UhRegisterProps } from "./types";
import { useEffect, useRef } from "react";
import { useAppTranslation } from "@/i18n/useAppTranslation";
import { UH_TIPO_MAPPER } from "./consts";
import type { Edificacao } from "@/domain/edificacao/types";
import type { Andar } from "@/domain/andar/types";
import type { UHClassificacao } from "@/domain/uhclassificacao/types";

export function UhRegister({ data, onChange, repositories }: UhRegisterProps) {
  const { t } = useAppTranslation(["uh", "edificacao"]);
  const validation = uhRegisterSchema.safeParse(data);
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
      title={data.iduh ? t("crud.editLabel") : t("crud.createLabel")}
      // description={t("crud.subtitle")}
      showTitle={false}
    >
      <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
        <InputStringBase
          ref={firstCmpFocus}
          label={t("inputs.identificator")}
          value={data.cduh}
          error={errors.cduh?.[0]}
          onChange={(e) => onChange("cduh", e.target.value)}
        />
        <InputStringBase
          label={t("inputs.nameLabel")}
          value={data.dsuh}
          error={errors.dsuh?.[0]}
          onChange={(e) => onChange("dsuh", e.target.value)}
        />
        <SelectRepository<UHTipo>
          repository={repositories.uhTipoRepository}
          mapper={UH_TIPO_MAPPER}
          label={t("inputs.uhType")}
          value={String(data.iduhtipo || "")}
          onChange={(v) => {
            onChange("iduhtipo", Number(v));
          }}
          error={errors.iduhtipo?.[0]}
          lazy={true}
          initialLabel={`${data.iduhtipo_emp} - ${data.nmuhtipo}`}
        />
        <SelectRepository<Edificacao>
          repository={repositories.edificacaoRepository}
          mapper={{
            valueKey: "idedificacao",
            labelKeys: ["cdedificacao", "nmedificacao"],
          }}
          label={t("inputs.buiding", { ns: "edificacao" })}
          value={String(data.idedificacao || "")}
          onChange={(v) => {
            onChange("idedificacao", Number(v));
          }}
          error={errors.idedificacao?.[0]}
          lazy={true}
          initialLabel={`${data.idedificacao} - ${data.nmedificacao}`}
        />
        <SelectRepository<Andar>
          repository={repositories.andarRepository}
          mapper={{
            valueKey: "idandar",
            labelKeys: ["cdandar", "nmandar"],
          }}
          label={t("inputs.floor", { ns: "uh" })}
          value={String(data.idandar || "")}
          onChange={(v) => {
            onChange("idandar", Number(v));
          }}
          error={errors.idandar?.[0]}
          lazy={true}
          initialLabel={`${data.idandar} - ${data.nmandar}`}
        />
        <InputNumberBase
          label={t("inputs.roomQuantity")}
          value={data.qtquarto}
          error={errors.qtquarto?.[0]}
          onChange={(e) => onChange("qtquarto", parseInt(e.target.value, 10))}
        />
        <SelectRepository<UHClassificacao>
          repository={repositories.uhClassificacaoRepository}
          mapper={{
            valueKey: "iduhclassificacao",
            labelKeys: ["iduhclassificacao", "nmclassificacao", "dsidentificador"],
          }}
          label={t("inputs.classification", { ns: "uh" })}
          value={String(data.iduhclassificacao || "")}
          onChange={(v) => {
            onChange("iduhclassificacao", Number(v));
          }}
          error={errors.iduhclassificacao?.[0]}
          lazy={true}
          initialLabel={`${data.iduhclassificacao} - ${data.nmclassificacao} - ${data.dsidentificador}`}
        />
        <div className="md:col-span-2">
          <div className="flex gap-4">
            <InputCheckBase
              label={t("inputs.stock")}
              value={data.flestoque}
              error={errors.flestoque?.[0]}
              onChange={(value) => onChange("flestoque", value)}
            />
            <InputCheckBase
              label={t("inputs.isaditionalpax")}
              value={data.ispaxadicional}
              error={errors.ispaxadicional?.[0]}
              onChange={(value) => onChange("ispaxadicional", value)}
            />
            <InputCheckBase
              label={t("inputs.isacessibility")}
              value={data.isacessibilidade}
              error={errors.isacessibilidade?.[0]}
              onChange={(value) => onChange("isacessibilidade", value)}
            />
          </div>
        </div>
      </div>
    </CrudRegister>
  );
}
