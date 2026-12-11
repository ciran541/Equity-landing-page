"use client";

import { createContext, useContext, useEffect, useState } from "react";
import { captureCampaign } from "@/lib/attribution";

export type Values = {
  propertyType: string;
  propertyValue: string;
  outstandingLoan: string;
  cpfUsed: string;
  name: string;
  phone: string;
  email: string;
};

export type Step = "type" | "hdb" | "figures" | "result" | "done";

type Enquiry = {
  values: Values;
  update: (patch: Partial<Values>) => void;
  step: Step;
  setStep: (step: Step) => void;
};

const Context = createContext<Enquiry | null>(null);

/**
 * The page has two copies of the form and a calculator. They share one set of
 * answers, so nobody types the same number twice.
 */
export function EnquiryProvider({ children }: { children: React.ReactNode }) {
  const [step, setStep] = useState<Step>("type");
  const [values, setValues] = useState<Values>({
    propertyType: "",
    propertyValue: "",
    outstandingLoan: "",
    cpfUsed: "",
    name: "",
    phone: "",
    email: "",
  });

  useEffect(captureCampaign, []);

  const update = (patch: Partial<Values>) => setValues((v) => ({ ...v, ...patch }));

  return <Context.Provider value={{ values, update, step, setStep }}>{children}</Context.Provider>;
}

export function useEnquiry() {
  const value = useContext(Context);
  if (!value) throw new Error("useEnquiry must be used inside EnquiryProvider");
  return value;
}
