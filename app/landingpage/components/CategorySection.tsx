"use client";
import Image from "next/image";

type Category = {
  name: string;
  label: string;
  iconSrc: string;
};

const categories: Category[] = [
  {
    name: "Municipality",
    label: "Municipality",
    iconSrc: "/icons/muncipality.svg",
  },
  {
    name: "Ward",
    label: "Ward",
    iconSrc: "/icons/ward.svg",
  },
  {
    name: "Citizenship",
    label: "Citizenship",
    iconSrc: "/icons/citizenship.svg",
  },
  {
    name: "Passport",
    label: "Passport",
    iconSrc: "/icons/airport.svg",
  },
  {
    name: "Land",
    label: "Land",
    iconSrc: "/icons/land.svg",
  },
  {
    name: "Tax",
    label: "Tax",
    iconSrc: "/icons/tax.svg",
  },
];

export default function CategorySection() {
  return (
    <section className="bg-slate-50 px-4 py-20">
      <div className="mx-auto max-w-7xl">
        <div className="text-center">
          <h2 className="text-3xl font-bold text-slate-900 md:text-4xl">
            Find Guides by Category
          </h2>
        </div>

        <div className="mt-14 grid grid-cols-2 gap-5 sm:grid-cols-3 lg:grid-cols-6">
          {categories.map((category) => (
            <button
              key={category.name}
              type="button"
              className="flex min-h-28 flex-col items-center justify-center rounded-lg border border-slate-200 bg-white p-5 text-center transition hover:-translate-y-1 hover:border-blue-800 hover:shadow-md"
            >
              <Image
                src={category.iconSrc}
                alt={category.name}
                width={36}
                height={36}
                className="mb-3 h-9 w-9 object-contain"
              />
              <p className="text-base font-bold text-slate-800">
                {category.label}
              </p>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
