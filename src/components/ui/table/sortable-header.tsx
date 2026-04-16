"use client";

import { Button } from "@/components/ui/button";
import { ArrowUpDown } from "lucide-react";
import { Column } from "@tanstack/react-table";

export function SortableHeader<TData>({
  label,
  column,
}: {
  label: string;
  column: Column<TData>;
}) {
  const handleSort = () => {
    const isSorted = column.getIsSorted();

    if (isSorted === "asc") {
      column.toggleSorting(true);
    } else if (isSorted === "desc") {
      column.clearSorting();
    } else {
      column.toggleSorting(false);
    }
  };

  return (
    <Button
      className="cursor-pointer px-0 w-full justify-start border"
      onClick={handleSort}
    >
      <ArrowUpDown className="h-3 w-3 mr-1" />
      {label}
    </Button>
  );
}
