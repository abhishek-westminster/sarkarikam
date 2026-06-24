"use client";

import { Suspense, useEffect, useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import FilterSidebar from "@/components/FilterSidebar";
import GuideCard, { type Guide } from "@/components/GuideCard";
import type { CategoryOption, FilterOption } from "@/components/FilterSidebar";

const categoryFilters: CategoryOption[] = [
  { label: "Municipality", value: "Municipality" },
  { label: "Ward Office", value: "Ward Office" },
  { label: "Citizenship", value: "Citizenship" },
  { label: "Transport Mgmt", value: "Transport Mgmt" },
  { label: "Tax Office", value: "Tax Office" },
];

const timeFilters: FilterOption[] = [
  { label: "Under 1 Hour", value: "Under 1 Hour" },
  { label: "1 - 4 Hours", value: "1 - 4 Hours" },
  { label: "1 - 3 Days", value: "1 - 3 Days" },
  { label: "Over 3 Days", value: "Over 3 Days" },
];

const guides: Guide[] = [
  {
    id: 1,
    title: "Renewing Driving License",
    description:
      "Complete guide to renewing your driving license with required documents.",
    category: "Transport Mgmt",
    office: "Transport Management Office, Ekantakuna",
    timeEstimate: "3 - 4 Hours",
    status: "verified",
    icon: "DL",
  },
  {
    id: 2,
    title: "Applying for National ID",
    description:
      "Step-by-step process for biometric registration and national ID application.",
    category: "Citizenship",
    office: "District Administration Office",
    timeEstimate: "1 - 2 Hours",
    status: "verified",
    icon: "ID",
  },
  {
    id: 3,
    title: "Birth Registration Certificate",
    description: "How to register a birth and obtain the official certificate.",
    category: "Ward Office",
    office: "Local Ward Office",
    timeEstimate: "Under 1 Hour",
    status: "pending",
    icon: "DOC",
  },
  {
    id: 4,
    title: "Paying Property Tax",
    description:
      "Guide to evaluating your property tax and making the payment.",
    category: "Tax Office",
    office: "Metropolitan City Office",
    timeEstimate: "2 - 3 Hours",
    status: "verified",
    icon: "TAX",
  },
  {
    id: 5,
    title: "E-Passport Application",
    description: "Detailed guide on filling the online pre-enrollment form.",
    category: "Citizenship",
    office: "Department of Passports",
    timeEstimate: "1 - 2 Days",
    status: "verified",
    icon: "PASS",
  },
  {
    id: 6,
    title: "Business Registration PAN",
    description:
      "How to register a small business and acquire a PAN certificate.",
    category: "Tax Office",
    office: "Inland Revenue Department",
    timeEstimate: "1 Day",
    status: "pending",
    icon: "PAN",
  },
];

export default function GuidesPage() {
  return (
    <Suspense fallback={null}>
      <GuidesContent />
    </Suspense>
  );
}

function GuidesContent() {
  const searchParams = useSearchParams();
  const queryParam = searchParams.get("search") ?? "";

  const [searchQuery, setSearchQuery] = useState(queryParam);
  const [selectedCategories, setSelectedCategories] = useState<string[]>([]);
  const [selectedTime, setSelectedTime] = useState("");
  const [sortBy, setSortBy] = useState("most-helpful");

  useEffect(() => {
    setSearchQuery(queryParam);
  }, [queryParam]);

  const toggleCategory = (category: string) => {
    setSelectedCategories((prev) =>
      prev.includes(category)
        ? prev.filter((item) => item !== category)
        : [...prev, category],
    );
  };

  const filteredGuides = useMemo(() => {
    const filtered = guides.filter((guide) => {
      const query = searchQuery.trim().toLowerCase();
      const matchesSearch =
        query === "" ||
        guide.title.toLowerCase().includes(query) ||
        guide.description.toLowerCase().includes(query) ||
        guide.category.toLowerCase().includes(query) ||
        guide.office.toLowerCase().includes(query);

      const matchesCategory =
        selectedCategories.length === 0 ||
        selectedCategories.includes(guide.category);

      const matchesTime =
        selectedTime === "" || guide.timeEstimate.includes(selectedTime);

      return matchesSearch && matchesCategory && matchesTime;
    });

    if (sortBy === "verified") {
      return [...filtered].sort((a, b) =>
        a.status === b.status ? 0 : a.status === "verified" ? -1 : 1,
      );
    }

    if (sortBy === "newest") {
      return [...filtered].sort((a, b) => b.id - a.id);
    }

    return filtered;
  }, [searchQuery, selectedCategories, selectedTime, sortBy]);

  return (
    <main className="min-h-screen bg-[#F0F4FE] text-slate-900">
      <div className="mx-auto grid max-w-7xl grid-cols-1 md:grid-cols-[280px_1fr]">
        <FilterSidebar
          categoryOptions={categoryFilters}
          timeOptions={timeFilters}
          selectedCategories={selectedCategories}
          selectedTime={selectedTime}
          onToggleCategory={toggleCategory}
          onSelectTime={setSelectedTime}
        />

        <section className="px-6 py-12 lg:px-12">
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div>
              <h1 className="text-4xl font-extrabold tracking-tight text-slate-950">
                Browse Guides
              </h1>
              <p className="mt-3 text-lg text-slate-600">
                Find step-by-step instructions for civic processes, verified by
                citizens.
              </p>
            </div>
          </div>

          <div className="mt-10 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
            <p className="text-sm font-medium text-slate-600">
              Showing{" "}
              <span className="font-bold text-slate-950">
                1-{Math.min(filteredGuides.length, 12)}
              </span>{" "}
              of 48 guides
            </p>

            <div className="flex items-center gap-3">
              <label className="text-sm font-bold text-slate-600">
                Sort by:
              </label>
              <select
                value={sortBy}
                onChange={(event) => setSortBy(event.target.value)}
                className="rounded-md border border-slate-300 bg-white px-4 py-2 text-sm text-slate-900 outline-none focus:border-blue-900"
              >
                <option value="most-helpful">Most Helpful</option>
                <option value="newest">Newest</option>
                <option value="verified">Verified First</option>
              </select>
            </div>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 xl:grid-cols-3">
            {filteredGuides.map((guide) => (
              <GuideCard key={guide.id} guide={guide} />
            ))}
          </div>

          <div className="mt-16 flex items-center justify-center gap-2">
            <button className="rounded-md border border-slate-300 bg-white px-3 py-2 text-slate-400">
              &lsaquo;
            </button>
            <button className="rounded-md bg-blue-950 px-4 py-2 text-white">
              1
            </button>
            <button className="rounded-md border border-slate-300 bg-white px-4 py-2 text-slate-700">
              2
            </button>
            <button className="rounded-md border border-slate-300 bg-white px-4 py-2 text-slate-700">
              3
            </button>
            <span className="px-2 text-slate-600">...</span>
            <button className="rounded-md border border-slate-300 bg-white px-4 py-2 text-slate-700">
              8
            </button>
            <button className="rounded-md border border-slate-300 bg-white px-3 py-2 text-slate-700">
              &rsaquo;
            </button>
          </div>
        </section>
      </div>
    </main>
  );
}
