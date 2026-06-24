import type { ReactNode } from "react";

type FormSection = {
  id: string;
  label: string;
  icon?: ReactNode;
  iconText?: string;
};

type SubmissionSidebarProps = {
  sections: FormSection[];
  activeSection: string;
  onSelect: (sectionId: string) => void;
};

export default function SubmissionSidebar({
  sections,
  activeSection,
  onSelect,
}: SubmissionSidebarProps) {
  return (
    <aside className="border-r border-slate-200 bg-white px-6 py-8">
      <div>
        <p className="text-xs font-bold uppercase text-blue-900">
          Submission Progress
        </p>
        <p className="mt-1 text-xs text-slate-500">10 Steps to help citizens</p>
      </div>

      <ul className="mt-8 space-y-2 text-sm">
        {sections.map((step) => {
          const isActive = step.id === activeSection;
          return (
            <li key={step.id}>
              <button
                type="button"
                onClick={() => onSelect(step.id)}
                className={`flex items-center gap-3 rounded-lg px-3 py-2 ${
                  isActive ? "bg-blue-50 text-blue-900" : "text-slate-600"
                }`}
              >
                <span className="flex h-7 w-7 items-center justify-center rounded-md border border-slate-200 bg-white text-xs font-semibold">
                  {step.icon ?? step.iconText}
                </span>
                <span className="font-semibold uppercase tracking-wide">
                  {step.label}
                </span>
              </button>
            </li>
          );
        })}
      </ul>
    </aside>
  );
}

export type { FormSection };
