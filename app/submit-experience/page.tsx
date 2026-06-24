"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import {
  AlertTriangle,
  ArrowRight,
  Building2,
  CheckCircle2,
  ClipboardCheck,
  Clock3,
  FileText,
  Info,
  Lightbulb,
  ShieldCheck,
  Tag,
} from "lucide-react";
import MapPicker, { type MapLocation } from "@/components/MapPicker";
import SubmissionSidebar, {
  type FormSection,
} from "@/components/SubmissionSidebar";
import SectionCard from "./section.card";

type CategoryOption = {
  label: string;
  value: string;
};

const categoryOptions: CategoryOption[] = [
  { label: "Citizenship", value: "citizenship" },
  { label: "Passport", value: "passport" },
  { label: "National ID", value: "national-id" },
  { label: "Driving License", value: "driving-license" },
  { label: "Vehicle Tax", value: "vehicle-tax" },
  { label: "Land Revenue", value: "land-revenue" },
  { label: "Property Tax", value: "property-tax" },
  { label: "Business Registration", value: "business-registration" },
  { label: "PAN / Tax", value: "pan-tax" },
  { label: "Ward Office Services", value: "ward-office" },
  { label: "Municipality Services", value: "municipality" },
  { label: "Birth Certificate", value: "birth-certificate" },
  { label: "Marriage Certificate", value: "marriage-certificate" },
  { label: "Migration Certificate", value: "migration-certificate" },
  { label: "Police Report", value: "police-report" },
  { label: "Court / Legal Services", value: "court-legal" },
  { label: "Education Certificates", value: "education-certificates" },
  { label: "Scholarship Services", value: "scholarship" },
  { label: "Health and Medical Services", value: "health-medical" },
  { label: "Government Hospitals", value: "government-hospitals" },
  { label: "Airport Services", value: "airport-services" },
  { label: "Immigration Services", value: "immigration" },
  { label: "Labor Permit", value: "labor-permit" },
  { label: "Foreign Employment", value: "foreign-employment" },
  { label: "Social Security", value: "social-security" },
  { label: "Pension Services", value: "pension" },
  { label: "Electricity Office", value: "electricity" },
  { label: "Water Supply Office", value: "water-supply" },
  { label: "Telecom Services", value: "telecom" },
  { label: "Banking / Government Payment", value: "banking-payment" },
  { label: "Agriculture Office", value: "agriculture" },
  { label: "Other Government Service", value: "other" },
];

const sections: FormSection[] = [
  { id: "basic-info", label: "Basic Info", icon: <Info className="h-4 w-4" /> },
  {
    id: "office-info",
    label: "Office Info",
    icon: <Building2 className="h-4 w-4" />,
  },
  { id: "category", label: "Category", icon: <Tag className="h-4 w-4" /> },
  { id: "requirements", label: "Requirements", icon: <CheckCircle2 /> },
  {
    id: "process-steps",
    label: "Process Steps",
    icon: <ArrowRight className="h-4 w-4" />,
  },
  {
    id: "time-cost",
    label: "Time & Cost",
    icon: <Clock3 className="h-4 w-4" />,
  },
  {
    id: "challenges",
    label: "Challenges",
    icon: <AlertTriangle className="h-4 w-4" />,
  },
  {
    id: "pro-tips",
    label: "Pro Tips",
    icon: <Lightbulb className="h-4 w-4" />,
  },
  {
    id: "documents",
    label: "Documents",
    icon: <FileText className="h-4 w-4" />,
  },
  {
    id: "verification",
    label: "Verification",
    icon: <ShieldCheck className="h-4 w-4" />,
  },
  {
    id: "review",
    label: "Review",
    icon: <ClipboardCheck className="h-4 w-4" />,
  },
];

export default function SubmitExperiencePage() {
  const router = useRouter();
  const [location, setLocation] = useState<MapLocation>({ lat: "", lng: "" });
  const [activeSection, setActiveSection] = useState("office-info");

  const handleSubmit = () => {
    router.push("/submission-success");
  };

  const renderActiveSection = () => {
    switch (activeSection) {
      case "basic-info":
        return <BasicInfoSection />;
      case "office-info":
        return (
          <OfficeInfoSection location={location} setLocation={setLocation} />
        );
      case "category":
        return <CategorySection />;
      case "requirements":
        return <RequirementsSection />;
      case "process-steps":
        return <ProcessStepsSection />;
      case "time-cost":
        return <TimeCostSection />;
      case "challenges":
        return <ChallengesSection />;
      case "pro-tips":
        return <ProTipsSection />;
      case "documents":
        return <DocumentsSection />;
      case "verification":
        return <VerificationSection />;
      case "review":
        return <ReviewSection />;
      default:
        return (
          <OfficeInfoSection location={location} setLocation={setLocation} />
        );
    }
  };

  return (
    <main className="min-h-screen bg-[#F0F4FE] text-slate-900">
      <div className="mx-auto grid max-w-7xl grid-cols-1 md:grid-cols-[260px_1fr]">
        <SubmissionSidebar
          sections={sections}
          activeSection={activeSection}
          onSelect={setActiveSection}
        />

        <section className="px-6 py-12 lg:px-12">
          <div>
            <h1 className="text-3xl font-bold text-slate-950">
              Submit Your Experience
            </h1>
            <p className="mt-2 text-sm text-slate-600">
              Share your real government office experience to help others.
            </p>
          </div>
          <div className="mt-8">{renderActiveSection()}</div>
          <div className="mt-10 flex flex-col items-center justify-between gap-4 sm:flex-row">
            <button
              type="button"
              className="rounded-md border border-slate-300 px-4 py-2 text-sm font-semibold text-slate-700"
            >
              Back
            </button>
            <button
              type="button"
              className="rounded-md bg-blue-950 px-6 py-2 text-sm font-semibold text-white"
              onClick={handleSubmit}
            >
              Submit Experience
            </button>
          </div>
        </section>
      </div>
    </main>
  );
}

function BasicInfoSection() {
  return (
    <SectionCard title="1. Basic Information">
      <div className="grid gap-4 lg:grid-cols-2">
        <label className="text-xs font-semibold uppercase text-slate-500">
          Task / Process Name
          <input
            type="text"
            placeholder="e.g., Renewing Driving License"
            className="mt-2 w-full rounded-md border border-slate-200 px-3 py-2 text-sm"
          />
        </label>

        <label className="text-xs font-semibold uppercase text-slate-500">
          Who is this for?
          <select className="mt-2 w-full rounded-md border border-slate-200 px-3 py-2 text-sm">
            <option>General Public</option>
            <option>Businesses</option>
            <option>Students</option>
            <option>Foreign Employment</option>
          </select>
        </label>

        <label className="text-xs font-semibold uppercase text-slate-500 lg:col-span-2">
          Brief Description of the Task
          <textarea
            rows={3}
            placeholder="Summarize what this process achieves."
            className="mt-2 w-full rounded-md border border-slate-200 px-3 py-2 text-sm"
          />
        </label>
      </div>
    </SectionCard>
  );
}

function OfficeInfoSection({
  location,
  setLocation,
}: {
  location: MapLocation;
  setLocation: (nextValue: MapLocation) => void;
}) {
  return (
    <SectionCard title="2. Office Info">
      <div className="grid gap-4 lg:grid-cols-2">
        <label className="text-xs font-semibold uppercase text-slate-500">
          Province
          <input
            type="text"
            placeholder="e.g., Bagmati Province"
            className="mt-2 w-full rounded-md border border-slate-200 px-3 py-2 text-sm"
          />
        </label>
        <label className="text-xs font-semibold uppercase text-slate-500">
          District
          <input
            type="text"
            placeholder="e.g., Kathmandu"
            className="mt-2 w-full rounded-md border border-slate-200 px-3 py-2 text-sm"
          />
        </label>
        <label className="text-xs font-semibold uppercase text-slate-500">
          Municipality
          <input
            type="text"
            placeholder="e.g., Kathmandu Metropolitan City"
            className="mt-2 w-full rounded-md border border-slate-200 px-3 py-2 text-sm"
          />
        </label>
        <label className="text-xs font-semibold uppercase text-slate-500">
          Ward Number
          <input
            type="text"
            placeholder="e.g., 10"
            className="mt-2 w-full rounded-md border border-slate-200 px-3 py-2 text-sm"
          />
        </label>
        <label className="text-xs font-semibold uppercase text-slate-500 lg:col-span-2">
          Primary Office Name
          <input
            type="text"
            placeholder="e.g., Transport Management Office"
            className="mt-2 w-full rounded-md border border-slate-200 px-3 py-2 text-sm"
          />
        </label>
        <label className="text-xs font-semibold uppercase text-slate-500 lg:col-span-2">
          Specific Department / Room
          <input
            type="text"
            placeholder="e.g., License Renewal Desk, Room 102"
            className="mt-2 w-full rounded-md border border-slate-200 px-3 py-2 text-sm"
          />
        </label>
      </div>

      <label className="mt-4 flex items-center gap-3 text-sm text-slate-700">
        <input
          type="checkbox"
          className="h-4 w-4 rounded border-slate-300 accent-blue-950"
        />
        This process requires visiting multiple government offices.
      </label>

      <MapPicker value={location} onChange={setLocation} />
    </SectionCard>
  );
}

function CategorySection() {
  return (
    <SectionCard title="3. Category">
      <p className="text-sm text-slate-600">
        Select the most relevant government service category for this process.
      </p>
      <select className="mt-4 w-full rounded-md border border-slate-200 px-3 py-2 text-sm">
        {categoryOptions.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
    </SectionCard>
  );
}

function RequirementsSection() {
  return (
    <SectionCard title="4. Required Documents">
      <div className="grid gap-3 sm:grid-cols-2">
        {[
          "Original citizenship certificate",
          "Photocopy of citizenship",
          "Passport size photos",
          "Filled application form",
        ].map((item) => (
          <label
            key={item}
            className="flex items-center gap-3 text-sm text-slate-700"
          >
            <input
              type="checkbox"
              className="h-4 w-4 rounded border-slate-300 accent-blue-950"
            />
            {item}
          </label>
        ))}
      </div>
      <textarea
        rows={3}
        placeholder="Additional document details or specific instructions."
        className="mt-4 w-full rounded-md border border-slate-200 px-3 py-2 text-sm"
      />
    </SectionCard>
  );
}

function ProcessStepsSection() {
  return (
    <SectionCard title="5. Step-by-Step Process">
      <div className="space-y-3">
        <input
          type="text"
          placeholder="Step 1: Describe the first action"
          className="w-full rounded-md border border-slate-200 px-3 py-2 text-sm"
        />
        <input
          type="text"
          placeholder="Step 2: Describe the next action"
          className="w-full rounded-md border border-slate-200 px-3 py-2 text-sm"
        />
        <button
          type="button"
          className="rounded-md border border-blue-900 px-3 py-2 text-sm font-semibold text-blue-900"
        >
          Add Next Step
        </button>
      </div>
    </SectionCard>
  );
}

function TimeCostSection() {
  return (
    <SectionCard title="6. Time & Cost">
      <div className="grid gap-4 sm:grid-cols-2">
        <label className="text-xs font-semibold uppercase text-slate-500">
          Total Duration
          <input
            type="text"
            placeholder="e.g., 2 days"
            className="mt-2 w-full rounded-md border border-slate-200 px-3 py-2 text-sm"
          />
        </label>
        <label className="text-xs font-semibold uppercase text-slate-500">
          Official Fee (NPR)
          <input
            type="text"
            placeholder="e.g., 500"
            className="mt-2 w-full rounded-md border border-slate-200 px-3 py-2 text-sm"
          />
        </label>
        <label className="text-xs font-semibold uppercase text-slate-500">
          Number of Visits
          <input
            type="text"
            placeholder="e.g., 2"
            className="mt-2 w-full rounded-md border border-slate-200 px-3 py-2 text-sm"
          />
        </label>
        <label className="text-xs font-semibold uppercase text-slate-500">
          Extra Costs (NPR)
          <input
            type="text"
            placeholder="e.g., 200"
            className="mt-2 w-full rounded-md border border-slate-200 px-3 py-2 text-sm"
          />
        </label>
      </div>
    </SectionCard>
  );
}

function ChallengesSection() {
  return (
    <SectionCard title="7. Challenges Faced">
      <div className="space-y-3 text-sm text-slate-700">
        {["Yes, minor issues", "Yes, major issues", "No, it was smooth"].map(
          (option) => (
            <label key={option} className="flex items-center gap-2">
              <input
                type="radio"
                name="challenges"
                className="h-4 w-4 border-slate-300 accent-blue-950"
              />
              {option}
            </label>
          ),
        )}
      </div>
      <textarea
        rows={3}
        placeholder="Describe any challenges or delays."
        className="mt-4 w-full rounded-md border border-slate-200 px-3 py-2 text-sm"
      />
    </SectionCard>
  );
}

function ProTipsSection() {
  return (
    <SectionCard title="8. Pro Tips">
      <textarea
        rows={3}
        placeholder="Share tips to make the process easier."
        className="w-full rounded-md border border-slate-200 px-3 py-2 text-sm"
      />
    </SectionCard>
  );
}

function DocumentsSection() {
  return (
    <SectionCard title="9. Documents">
      <input
        type="file"
        className="w-full rounded-md border border-slate-200 px-3 py-2 text-sm"
      />
    </SectionCard>
  );
}

function VerificationSection() {
  return (
    <SectionCard title="10. Verification">
      <label className="flex items-center gap-3 text-sm text-slate-700">
        <input
          type="checkbox"
          className="h-4 w-4 rounded border-slate-300 accent-blue-950"
        />
        I confirm the information above is accurate.
      </label>
    </SectionCard>
  );
}

function ReviewSection() {
  return (
    <SectionCard title="11. Review">
      <p className="text-sm text-slate-600">
        Review your details before submitting your experience.
      </p>
    </SectionCard>
  );
}
