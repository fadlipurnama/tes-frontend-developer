import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { flexRender } from "@tanstack/react-table";
import { Patient } from "../../../features/patient/type";
import type { ColumnDef, Table as TanStackTable } from "@tanstack/react-table";
import {} from "lucide-react";

interface DataTabelProps {
  table: TanStackTable<Patient>;
  columns: ColumnDef<Patient>[];
  loading: boolean;
}

const DataTabel = ({ table, columns, loading }: DataTabelProps) => {
  return (
    <div className="overflow-hidden border-2 w-100 sm:w-xl md:w-3xl lg:w-5xl  flex-1 rounded-md">
      <Table className="w-full">
        <TableHeader>
          {table.getHeaderGroups().map((headerGroup) => (
            <TableRow key={headerGroup.id}>
              {headerGroup.headers.map((header) => {
                return (
                  <TableHead className="bg-primary text-white" key={header.id}>
                    {header.isPlaceholder
                      ? null
                      : flexRender(
                          header.column.columnDef.header,
                          header.getContext(),
                        )}
                  </TableHead>
                );
              })}
            </TableRow>
          ))}
        </TableHeader>
        <TableBody className="">
          {loading ? (
            <TableRow className="">
              <TableCell colSpan={columns.length} className="h-28 text-center">
                Loading ...
              </TableCell>
            </TableRow>
          ) : table.getRowModel().rows?.length ? (
            table.getRowModel().rows.map((row) => (
              <TableRow
                className="max-h-min"
                key={row.id}
                data-state={row.getIsSelected() && "selected"}
              >
                {row.getVisibleCells().map((cell) => (
                  <TableCell className="max-h-min" key={cell.id}>
                    {flexRender(cell.column.columnDef.cell, cell.getContext())}
                  </TableCell>
                ))}
              </TableRow>
            ))
          ) : (
            <TableRow className="">
              <TableCell colSpan={columns.length} className="h-28 text-center">
                Data tidak ditemukan.
              </TableCell>
            </TableRow>
          )}
        </TableBody>
      </Table>
    </div>
  );
};

export default DataTabel;
