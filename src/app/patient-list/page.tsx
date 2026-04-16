import { PatientTable } from "@/features/patient/components/table";

export default function Home() {
  return (
    <>
      <main className="h-screen flex  bg-accent/10">
        <PatientTable/>
      </main>
    </>
  );
}
