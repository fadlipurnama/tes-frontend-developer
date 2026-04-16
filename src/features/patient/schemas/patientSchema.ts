import { z } from "zod";

export const patientSchema = z.object({
  name: z.string().min(1, { message: "Nama wajib diisi." }),
  nik: z.string().length(16, { message: "NIK harus 16 angka." }),
  diagnosis: z.string().min(1, { message: "Diagnosa wajib diisi." }),
  date: z.string().min(1, { message: "Tanggal wajib diisi." }),
  doctor: z
    .string()
    .min(1, { message: "Dokter Penanggung Jawab wajib diisi." }),
  room: z.string().min(1, { message: "Nama ruangan wajib diisi." }),
  status: z.string().min(1, { message: "Nama ruangan wajib diisi." }),
});

export type PatientFormValues = z.infer<typeof patientSchema>;
