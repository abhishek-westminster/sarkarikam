import type { ReactNode } from "react";

export type FormSection = {
  id: string;
  label: string;
  icon?: ReactNode;
};

export type ServiceCategory = {
  label: string;
  value: string;
};
