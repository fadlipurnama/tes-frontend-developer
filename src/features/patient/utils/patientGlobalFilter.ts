import type { FilterFn } from "@tanstack/react-table";
import { Patient } from "../type"; 

export const patientGlobalFilter: FilterFn<Patient> = (
row,
  columnId,
  value,
) => {
  const search = String(value).toLowerCase();

  const name = String(row.getValue("name") ?? "").toLowerCase();
  const nik = String(row.getValue("nik") ?? "").toLowerCase();

  return name.includes(search) || nik.includes(search);
};
