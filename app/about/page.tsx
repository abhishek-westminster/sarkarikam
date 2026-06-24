import Image from "next/image";
import Link from "next/link";

type MissionCard = {
  title: string;
  description: string;
  icon: React.ReactNode;
};

type HelpStep = {
  number: number;
  title: string;
  description: string;
};

type Contribution = {
  title: string;
  description: string;
  icon: React.ReactNode;
};

const missionCards: MissionCard[] = [
  {
    title: "Transparency",
    description:
      "Shedding light on the actual time, cost, and steps required for government services, moving beyond official documents to real-world realities.",
    icon: <EyeIcon />,
  },
  {
    title: "Community Driven",
    description:
      "Our knowledge base is built by citizens, for citizens. Every shared experience helps the next person navigate the system more efficiently.",
    icon: <UsersIcon />,
  },
  {
    title: "Reliability",
    description:
      "Through peer review and verification systems, we ensure the information provided is accurate, up-to-date, and genuinely helpful.",
    icon: <ShieldCheckIcon />,
  },
];

const helpSteps: HelpStep[] = [
  {
    number: 1,
    title: "Step-by-Step Guides",
    description:
      "Detailed, community-vetted instructions for common procedures like getting a passport, registering a business, or paying taxes.",
  },
  {
    number: 2,
    title: "Real-Time Updates",
    description:
      "Alerts on changing office hours, new document requirements, and temporary delays at specific government branches.",
  },
  {
    number: 3,
    title: "Cost Estimation",
    description:
      "Clear breakdowns of official fees versus hidden costs, helping citizens prepare financially before visiting an office.",
  },
];

const contributions: Contribution[] = [
  {
    title: "Updated: Ward Office Marriage Registration",
    description: "Added new requirement for localized witness signatures.",
    icon: <FileTextIcon />,
  },
  {
    title: "Verified: Transport Management Driving License Fee",
    description: "Confirmed official fee structure for Category B vehicles.",
    icon: <BadgeCheckIcon />,
  },
  {
    title: "Alert: Passport Department Delays",
    description: "Users reporting 4-hour queues at the main branch this week.",
    icon: <AlertCircleIcon />,
  },
];

export default function AboutPage() {
  return (
    <main className="min-h-screen bg-[#F0F4FE] px-4 py-12 text-slate-900 sm:px-6 lg:px-8">
      <div className="mx-auto flex max-w-7xl flex-col gap-16">
        <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm md:p-10">
          <div className="grid gap-8 lg:grid-cols-[1.05fr_0.95fr] lg:items-center">
            <div>
              <h1 className="text-3xl font-bold text-slate-950 sm:text-4xl">
                Democratizing Civic Processes in Nepal
              </h1>
              <p className="mt-4 text-base text-slate-600 sm:text-lg">
                Sarkari-Kam is a community-driven platform designed to bring
                transparency and reliability to government services. We believe
                every Nepali citizen deserves clear, actionable, and trustworthy
                information to navigate public administration with confidence.
              </p>

              <div className="mt-6 flex flex-wrap gap-3">
                <Link
                  href="/guides"
                  className="rounded-md bg-blue-950 px-5 py-2 text-sm font-semibold text-white transition hover:bg-blue-800"
                >
                  Explore Guides
                </Link>
                <Link
                  href="/submit-experience"
                  className="rounded-md border border-blue-900 px-5 py-2 text-sm font-semibold text-blue-900 transition hover:bg-blue-50"
                >
                  Join the Movement
                </Link>
              </div>
            </div>
          </div>
        </section>

        <section className="text-center">
          <h2 className="text-2xl font-bold text-slate-950 sm:text-3xl">
            Our Mission
          </h2>
          <p className="mt-3 text-sm text-slate-600 sm:text-base">
            We bridge the gap between complex bureaucratic procedures and the
            everyday citizen through shared, verified experiences.
          </p>

          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {missionCards.map((card) => (
              <article
                key={card.title}
                className="rounded-xl border border-slate-200 bg-white p-6 text-left shadow-sm transition hover:shadow-md"
              >
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-blue-50 text-blue-900">
                  {card.icon}
                </div>
                <h3 className="mt-4 text-lg font-semibold text-slate-950">
                  {card.title}
                </h3>
                <p className="mt-2 text-sm text-slate-600">
                  {card.description}
                </p>
              </article>
            ))}
          </div>
        </section>

        <section className="rounded-2xl border border-blue-100 bg-[#EAF2FF] p-6 sm:p-10">
          <h2 className="text-2xl font-bold text-slate-950">How We Help</h2>

          <div className="mt-8 grid gap-8 lg:grid-cols-[1.1fr_0.9fr]">
            <div className="space-y-6">
              {helpSteps.map((step) => (
                <div key={step.number} className="flex gap-4">
                  <div className="flex h-9 w-9 items-center justify-center rounded-full bg-blue-900 text-sm font-semibold text-white">
                    {step.number}
                  </div>
                  <div>
                    <h3 className="text-base font-semibold text-slate-950">
                      {step.title}
                    </h3>
                    <p className="mt-1 text-sm text-slate-600">
                      {step.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
              <h3 className="text-base font-semibold text-slate-950">
                Recent Contributions
              </h3>
              <div className="mt-4 space-y-4">
                {contributions.map((item) => (
                  <div key={item.title} className="flex gap-3">
                    <div className="flex h-8 w-8 items-center justify-center rounded-full bg-blue-50 text-blue-900">
                      {item.icon}
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-slate-900">
                        {item.title}
                      </p>
                      <p className="text-xs text-slate-600">
                        {item.description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}

function EyeIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      className="h-5 w-5"
      stroke="currentColor"
      strokeWidth="1.8"
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M2.458 12s3.273-6.5 9.542-6.5 9.542 6.5 9.542 6.5-3.273 6.5-9.542 6.5S2.458 12 2.458 12Z"
      />
      <circle cx="12" cy="12" r="3.5" />
    </svg>
  );
}

function UsersIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      className="h-5 w-5"
      stroke="currentColor"
      strokeWidth="1.8"
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M16 17c0-2.209-1.791-4-4-4s-4 1.791-4 4"
      />
      <circle cx="12" cy="8" r="3" />
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M20 19c0-2.21-1.79-4-4-4"
      />
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M8 15c-2.209 0-4 1.79-4 4"
      />
    </svg>
  );
}

function ShieldCheckIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      className="h-5 w-5"
      stroke="currentColor"
      strokeWidth="1.8"
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M12 3 4.5 6v6.75c0 4.183 2.667 7.917 7.5 9.75 4.833-1.833 7.5-5.567 7.5-9.75V6L12 3Z"
      />
      <path strokeLinecap="round" strokeLinejoin="round" d="m9 12.5 2 2 4-4" />
    </svg>
  );
}

function FileTextIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      className="h-5 w-5"
      stroke="currentColor"
      strokeWidth="1.8"
    >
      <path strokeLinecap="round" strokeLinejoin="round" d="M8 3h6l4 4v14H8z" />
      <path strokeLinecap="round" strokeLinejoin="round" d="M8 9h8" />
      <path strokeLinecap="round" strokeLinejoin="round" d="M8 13h8" />
    </svg>
  );
}

function BadgeCheckIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      className="h-5 w-5"
      stroke="currentColor"
      strokeWidth="1.8"
    >
      <circle cx="12" cy="12" r="9" />
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="m8.5 12.5 2.3 2.3 4.7-4.7"
      />
    </svg>
  );
}

function AlertCircleIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      className="h-5 w-5"
      stroke="currentColor"
      strokeWidth="1.8"
    >
      <circle cx="12" cy="12" r="9" />
      <path strokeLinecap="round" strokeLinejoin="round" d="M12 8v5" />
      <path strokeLinecap="round" strokeLinejoin="round" d="M12 16h.01" />
    </svg>
  );
}
