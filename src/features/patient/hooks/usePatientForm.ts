"use client";

import { useEffect, useState } from "react";
import { Patient } from "../type";
import { mockPatients } from "../data";

const STORAGE_KEY = "patients";

export function usePatients() {
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [patients, setPatients] = useState<Patient[]>(() => {
    if (typeof window === "undefined") return mockPatients;

    const stored = localStorage.getItem(STORAGE_KEY);
    return stored ? JSON.parse(stored) : mockPatients;
  });

useEffect(() => {
  const timer = setTimeout(() => {
    const stored = localStorage.getItem(STORAGE_KEY);

    const data = stored
      ? JSON.parse(stored)
      : mockPatients;

    setPatients(data);
    setLoading(false);
  }, 500);

  return () => clearTimeout(timer);
}, []);

  // function add data
  const addPatient = (data: Omit<Patient, "id">) => {
    setSubmitting(true);

    setTimeout(() => {
      const stored = localStorage.getItem(STORAGE_KEY);
      const current: Patient[] = stored ? JSON.parse(stored) : [];

      const newPatient: Patient = {
        id: crypto.randomUUID(),
        ...data,
      };

      const updated = [...current, newPatient];

      setPatients(updated);
      localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));

      setSubmitting(false);
    }, 500);
  };

  return {
    patients,
    addPatient,
    loading,
    submitting, 
  };
}
