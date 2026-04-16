export type Patient = {
  id: string;
  name: string;
  nik: string;
  diagnosis: string;
  date: string;
  doctor: string;
  room: string;
  status: string;
};

export type PatientFormValues = Omit<Patient, "id">;