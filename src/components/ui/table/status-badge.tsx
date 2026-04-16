import { Check } from "lucide-react";

type Props = {
  status: string;
};

export function StatusBadge({ status }: Props) {
  return (
    <div className="flex items-center gap-2">
      {(status === "rawat inap" || status === "rawat jalan") && (
        <Check className="w-4 h-4 text-green-600" />
      )}
      <span className="capitalize">{status}</span>
    </div>
  );
}