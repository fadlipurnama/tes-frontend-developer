import { Input } from "../input";
import { Label } from "../label";
type FormFieldProps = {
  label: string;
  error?: string;
} & React.InputHTMLAttributes<HTMLInputElement>;

export function FormField({ label, error, ...props }: FormFieldProps) {
  return (
    <div className="space-y-1l">
      <Label className="text-sm font-medium">{label}</Label>

      <Input className="border p-2 w-full rounded" {...props} />

      {error && <p className="text-red-500 text-sm">{error}</p>}
    </div>
  );
}

export default FormField;
