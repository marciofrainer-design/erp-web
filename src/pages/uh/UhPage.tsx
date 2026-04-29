import { UhColumns } from "@/domain/uh/types";
import type { Uh, UhAll } from "@/domain/uh/types";
import { CrudPageBase } from "@/components/crud";
import UhTabs from "@/pages/uh/UhTabs";
import UhFactory from "@/domain/uh/UhFactory";
import { uhRegisterSchema } from "@/domain/uh/validation";
import type { DomainCrudPageProps } from '@/types';

export function UhPage({ onModeChange }: DomainCrudPageProps) {
  const dependencies = UhFactory.dependencies();

  return (
    <CrudPageBase<Uh, UhAll>
      namespace='uh'
      columns={UhColumns}
      createNewItem={() => UhFactory.createBlankUh()}
      onModeChange={() => onModeChange}
      dependencies={dependencies}
      validate={(data) => uhRegisterSchema.safeParse(data).success}
      tabs={({ mode, data, onChange }) => (
        <UhTabs
          mode={mode}
          data={data}
          onChange={onChange}
          repositories={dependencies}
        />
      )}
    />
  );
}
