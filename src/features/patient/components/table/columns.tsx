"use client";

import { ColumnDef } from "@tanstack/react-table";
import { Patient } from "../../type";
import { SortableHeader } from "../../../../components/ui/table/sortable-header";
import { formatDate } from "@/lib/utils";
import { StatusBadge } from "../../../../components/ui/table/status-badge";

export const columns: ColumnDef<Patient>[] = [
  {
    id: "no",
    header: "No",
    cell: ({ row }) => <div className="text-center">{row.index + 1}</div>,
  },
  {
    accessorKey: "name",
    header: ({ column }) => <SortableHeader label="Nama" column={column} />,
  },
  {
    accessorKey: "nik",
    header: "NIK",
  },
  {
    accessorKey: "diagnosis",
    header: "Diagnosa",
  },
  {
    accessorKey: "date",
    header: ({ column }) => (
      <SortableHeader label="Tanggal Masuk" column={column} />
    ),
    cell: ({ row }) => {
      const formatted = formatDate(row.getValue("date"));

      return <div className="font-medium">{formatted}</div>;
    },
  },

  {
    accessorKey: "doctor",
    header: "Dokter Penanggung Jawab",
  },
  {
    accessorKey: "room",
    header: "Ruangan",
  },
  {
    accessorKey: "status",
    header: "Status",
    cell: ({ row }) => {
      const status = row.getValue("status") as string;

      return <StatusBadge status={status} />;
    },
  },
];
