"use client";

import { Label } from "@/components/ui/label";
import {
  Select,
  SelectTrigger,
  SelectValue,
  SelectContent,
  SelectItem,
} from "@/components/ui/select";

type Option = {
  label: string;
  value: string;
};

type FormSelectProps = {
  label: string;
  value?: string;
  onChange: (value: string) => void;
  options: Option[];
  error?: string;
  placeholder?: string;
};

export function FormSelect({
  label,
  value,
  onChange,
  options,
  error,
  placeholder,
}: FormSelectProps) {
  return (
    <div className="space-y-1 border">
      <Label className="text-sm font-medium">{label}</Label>

      <Select value={value} onValueChange={onChange}>
        <SelectTrigger>
          <SelectValue placeholder={placeholder} />
        </SelectTrigger>
 
        <SelectContent>
          {options.map((opt) => (
            <SelectItem key={opt.value} value={opt.value}>
              {opt.label}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>

      {error && <p className="text-red-500 text-sm">{error}</p>}
    </div>
  );
}
