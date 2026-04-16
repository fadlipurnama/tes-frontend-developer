import { Input } from "../input";

type TableSearchProps = {
  value: string;
  onChange: (value: string) => void;
  className?: string;
};

export function TableSearch({
  value,
  onChange,
  className = "",
}: TableSearchProps) {
  return (
    <Input
      placeholder="Search..."
      value={value}
      onChange={(e) => onChange(e.target.value)}
      className={`max-w-sm ${className}`}
    />
  );
}
