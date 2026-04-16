"use client";

import {
  getCoreRowModel,
  getFilteredRowModel,
  getPaginationRowModel,
  getSortedRowModel,
  SortingState,
  useReactTable,
} from "@tanstack/react-table";

import { TableSearch } from "@/components/ui/table/search-input";
import { TablePagination } from "@/components/ui/table/pagination";
import DataTabel from "../../../../components/ui/table/data-table";
import { useState } from "react";
import { columns } from "./columns";
import { usePatients } from "../../hooks/usePatientForm";


export function PatientTable() {
  const { patients, loading } = usePatients();
  const [sorting, setSorting] = useState<SortingState>([]);
  const [globalFilter, setGlobalFilter] = useState("");

  const table = useReactTable({
    data: patients,
    columns: columns,

    getCoreRowModel: getCoreRowModel(),
    getPaginationRowModel: getPaginationRowModel(),
    getSortedRowModel: getSortedRowModel(),
    getFilteredRowModel: getFilteredRowModel(),

    initialState: {
      pagination: {
        pageSize: 10,
      },
    },

    state: {
      sorting,
      globalFilter,
    },

    onSortingChange: setSorting,
    onGlobalFilterChange: setGlobalFilter,

    globalFilterFn: (row, value) => {
      const search = String(value).toLowerCase();

      const name = String(row.getValue("name") ?? "").toLowerCase();
      const nik = String(row.getValue("nik") ?? "").toLowerCase();

      return name.includes(search) || nik.includes(search);
    },
  });

  return (
    <section className="m-auto">
      <div className="w-full bg-white shadow-md  p-4">
        <div className="flex gap-6 items-center justify-between my-2">
          <h1 className="font-semibold text-xl">Daftar Pasien</h1>
          <TableSearch
            className="flex-1"
            value={globalFilter}
            onChange={setGlobalFilter}
          />
        </div>
        <DataTabel table={table} columns={columns} loading={loading} />
        <TablePagination table={table} />
      </div>
    </section>
  );
}
