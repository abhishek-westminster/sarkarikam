import Image from "next/image";

export default function HeroSection() {
  return (
    <section className="bg-blue-100 py-16 lg:py-20">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-12 px-6 lg:flex-row lg:items-start">
        <div className="max-w-xl pt-2">
          <h1 className="text-5xl font-bold leading-tight text-slate-900">
            Sarkari-Kam: Your Guide to Government Work in Nepal
          </h1>

          <p className="mt-6 text-lg leading-8 text-slate-600">
            Learn how to complete government-related work step by step, based on
            real experiences shared by Nepali citizens.
          </p>

          <div className="mt-7 flex gap-4">
            <button className="rounded-lg bg-blue-900 px-6 py-3 font-semibold text-white hover:bg-blue-800">
              Find a Guide
            </button>

            <button className="rounded-lg border border-blue-900 px-6 py-3 font-semibold text-blue-900 hover:bg-blue-50">
              Share Your Experience
            </button>
          </div>
        </div>

        <div className="w-full max-w-md">
          <Image
            src="/government%20copy.png"
            alt="Government Office"
            width={600}
            height={450}
            className="h-auto w-full rounded-2xl shadow-lg"
            priority
          />
        </div>
      </div>
    </section>
  );
}
