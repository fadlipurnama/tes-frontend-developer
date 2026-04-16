"use client";

import { patientSchema } from "../../schemas/patientSchema";
import { NotebookPen } from "lucide-react";
import { Button } from "@/components/ui/button";
import FormField from "@/components/ui/form/form-field";
import { FormSelect } from "@/components/ui/form/form-select";
import { usePatients } from "../../hooks/usePatientForm";
import { useRouter } from "next/navigation";
import { PatientFormValues } from "../../type";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";

export function PatientForm() {
  const { addPatient, submitting } = usePatients();
  const router = useRouter();
  const {
    register,
    handleSubmit,
    setValue,
    formState: { errors },
  } = useForm<PatientFormValues>({
    resolver: zodResolver(patientSchema),
    defaultValues: {
      name: "",
      nik: "",
      diagnosis: "",
      status: "",
      date: "",
      doctor: "",
      room: "",
    },
  });

  const onSubmit = (data: PatientFormValues) => {
    addPatient(data);

    router.push("/patient-list");
  };

  return (
    <section className="w-2xl m-auto  flex flex-col rounded-md bg-white shadow-md">
      <div className="bg-primary flex gap-2 rounded-t-md text-white py-3 px-4">
        <NotebookPen className="size-6" />
        <h1 className="font-semibold text-lg">Formulir Pasien Masuk</h1>
      </div>
      <form
        onSubmit={handleSubmit(onSubmit)}
        className="grid grid-cols-2 gap-4 border p-4"
      >
        <FormField
          label="Nama (Sesuai KTP)"
          {...register("name")}
          error={errors.name?.message}
          placeholder="Masukkan Nama"
        />

        <FormField
          label="NIK (16 Digit)"
          {...register("nik")}
          error={errors.nik?.message}
          placeholder="Masukkan NIK"
        />

        <FormField
          label="Diagnosa Masuk"
          {...register("diagnosis")}
          error={errors.diagnosis?.message}
          placeholder="Masukkan DIagnosa"
        />

        <FormField
          label="Ruangan"
          {...register("room")}
          error={errors.status?.message}
          placeholder="Masukkan Ruangan"
        />

        <FormField
          label="Status"
          {...register("status")}
          error={errors.status?.message}
          placeholder="Masukkan Status"
        />

        <FormField
          label="Tanggal Masuk"
          type="date"
          {...register("date")}
          error={errors.date?.message}
          placeholder="Masukkan Tanggal"
        />

        <FormSelect
          label="Dokter Penanggung Jawab"
          onChange={(value) =>
            setValue("doctor", value, {
              shouldValidate: true,
              shouldDirty: true,
            })
          }
          options={[
            { label: "Dr. Andi Wijaya", value: "Dr. Andi Wijaya" },
            { label: "Dr. Budi Hartono", value: "Dr. Budi Hartono" },
            { label: "Dr. Rina Putri", value: "Dr. Rina Putri" },
          ]}
          error={errors.doctor?.message}
          placeholder="Pilih Dokter Penanggung Jawab"
        />

        {/* Button */}
        <Button type="submit" className="col-span-2 w-full mt-4">
          {submitting ? "Menyimpan..." : "Simpan Data"}
        </Button>
      </form>
    </section>
  );
}
