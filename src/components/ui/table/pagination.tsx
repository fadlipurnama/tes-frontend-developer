import { Table } from "@tanstack/react-table";
import { Button } from "../button";

type TablePaginationProps<TData> = {
  table: Table<TData>;
};

export function TablePagination<TData>({ table }: TablePaginationProps<TData>) {
  return (
    <div className="flex items-center justify-end space-x-2 pt-4">
      <Button
        onClick={() => table?.previousPage()}
        disabled={!table.getCanPreviousPage()}
        variant="outline"
        size="sm"
        type="button"
      >
        Previous
      </Button>

      <Button
        onClick={() => table?.nextPage()}
        disabled={!table.getCanNextPage()}
        variant="outline"
        size="sm"
        type="button"
      >
        Next
      </Button>
    </div>
  );
}
