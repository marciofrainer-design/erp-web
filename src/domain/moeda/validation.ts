import { ISOMoedaValues } from "@/enums/iso-moeda.enum";
import { z } from "zod";

export const moedaRegisterSchema = z.object({
    nmmoeda: z
      .string()
      .trim()
      .min(1, "validation.nmmoeda.required")
      .max(50, "validation.nmmoeda.max"),
    dssimbolo: z
      .string()
      .trim()
      .min(1, "validation.dssimbolo.required")
      .max(3, "validation.dssimbolo.max")
      .regex(/^[A-Za-z0-9\$_\-\s]+$/, "validation.dssimbolo.pattern"),
		qtdecimais: z
			.preprocess(
				(val: any) => {
					if (val === null || val === undefined || val === '') return null;
					const parsed = Number(val);
					return Number.isNaN(parsed) ? null : parsed;
				},
				z.number({
					error: "validation.qtdecimais.required",
				})
				.min(0, "validation.qtdecimais.min")
				.max(2, "validation.qtdecimais.max")
				.nullable()
				.refine((val) => val !== null, "validation.qtdecimais.required")
			),

    nmsingular: z
      .string()
      .trim()
      .min(1, "validation.nmsingular.required")
      .max(50, "validation.nmsingular.max"),
    nmplural: z
			.string()
			.trim()
			.min(1, "validation.nmplural.required")
			.max(50, "validation.nmplural.max"),
		nmfracaosingular: z
			.string()
			.trim()
			.min(1, "validation.nmfracaosingular.required")
			.max(50, "validation.nmfracaosingular.max"),
		nmfracaoplural: z
			.string()
			.trim()
			.min(1, "validation.nmfracaoplural.required")
			.max(50, "validation.nmfracaoplural.max"),
		fliso: z
			.number({
				error: "validation.fliso.required",
			})
			.min(Math.min(...ISOMoedaValues), "validation.fliso.required")
			.max(Math.max(...ISOMoedaValues), "validation.fliso.max")
			.nullable()
			.refine((val: any) => val !== null, "validation.fliso.required"),
  
});

export type MoedaRegisterFormData = z.infer<typeof moedaRegisterSchema>;