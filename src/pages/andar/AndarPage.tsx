import { AndarColumns } from "@/domain/andar/types";
import type { Andar, AndarAll } from "@/domain/andar/types";
import { CrudPageBase } from "@/components/crud";
import { AndarRegister } from "@/pages/andar/AndarRegister";
import { AndarFactory } from "@/domain/andar";
import { andarRegisterSchema } from "@/domain/andar/validation";
import type { DomainCrudPageProps } from '@/types';

export function AndarPage({ onModeChange }: DomainCrudPageProps) {
  const dependencies = AndarFactory.dependencies();

  return (
    <CrudPageBase<Andar, AndarAll>
      namespace='andar'
      columns={AndarColumns}
      createNewItem={() => AndarFactory.createBlankAndar()}
      onModeChange={onModeChange}
      dependencies={dependencies}
      validate={(data) => andarRegisterSchema.safeParse(data).success}
      register={({ mode, data, onChange }) => (
        <AndarRegister mode={mode} data={data} onChange={onChange} />
      )}
    />
  );
}
