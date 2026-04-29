import { Field, FieldLabel } from "@/components/ui/field"
import { Textarea } from "@/components/ui/textarea"
import type { InputTextAreaBaseProps} from './types';

const TextAreaBase = ({ label, value, onChange }: InputTextAreaBaseProps) => {
    return <Field className="w-full">
        <FieldLabel>{label}</FieldLabel>
        <Textarea value={value} onChange={(event) => onChange?.(event.target.value)} />
    </Field> 
}

export default TextAreaBase;