type GuideStatus = "verified" | "pending";

type Guide = {
  id: number;
  title: string;
  description: string;
  category: string;
  office: string;
  timeEstimate: string;
  status: GuideStatus;
  icon: string;
};

type GuideCardProps = {
  guide: Guide;
};

export default function GuideCard({ guide }: GuideCardProps) {
  const badgeStyle =
    guide.status === "verified"
      ? "bg-blue-50 text-blue-900"
      : "bg-slate-100 text-slate-600";

  return (
    <article className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-md">
      <div className="flex items-start justify-between">
        <span
          className={`rounded px-3 py-1 text-xs font-semibold uppercase tracking-wide ${badgeStyle}`}
        >
          {guide.status === "verified" ? "Verified" : "Pending Review"}
        </span>

        <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-600">
          {guide.icon}
        </span>
      </div>

      <h2 className="mt-4 text-xl font-bold leading-tight text-slate-950">
        {guide.title}
      </h2>

      <p className="mt-3 line-clamp-2 text-sm leading-6 text-slate-600">
        {guide.description}
      </p>

      <div className="mt-6 border-t border-slate-100 pt-4 text-xs text-slate-600">
        <p className="font-semibold text-slate-700">{guide.category}</p>
        <p className="mt-2">{guide.office}</p>
        <p className="mt-2">Est. {guide.timeEstimate}</p>
      </div>
    </article>
  );
}

export type { Guide, GuideStatus };
