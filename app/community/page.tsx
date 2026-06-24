const featuredExperiences = [
  {
    title: "Fast-track ration card update",
    name: "Anita Verma",
    time: "2 hours ago",
    category: "Municipality",
    preview:
      "Shared the checklist that helped me finish the update in one visit.",
    likes: 32,
    comments: 8,
    initials: "AV",
  },
  {
    title: "Passport renewal without delays",
    name: "Rohit Sharma",
    time: "Yesterday",
    category: "Passport",
    preview:
      "Here is a simple timeline and the documents the officer requested.",
    likes: 21,
    comments: 5,
    initials: "RS",
  },
];

const activeDiscussions = [
  {
    category: "National ID",
    updated: "Updated 40 mins ago",
    title: "How to fix a mismatched address?",
    description:
      "My National ID lists an old address. Which office should I visit first?",
    replies: 14,
  },
  {
    category: "Transport",
    updated: "Updated 3 hours ago",
    title: "Driving license renewal timeline",
    description:
      "Looking for realistic timelines in metro cities and any online steps.",
    replies: 9,
  },
  {
    category: "Tax",
    updated: "Updated yesterday",
    title: "First-time PAN correction help",
    description:
      "I found a name spelling issue. Is the online correction reliable?",
    replies: 6,
  },
];

const filterCategories = [
  "Transport",
  "Passport",
  "Municipality",
  "Tax",
  "National ID",
];

const topContributors = [
  { name: "Priya Nair", contributions: "42 helpful replies" },
  { name: "Karan Mehta", contributions: "31 shared guides" },
  { name: "Saba Khan", contributions: "28 verified tips" },
];

export default function CommunityPage() {
  return (
    <main className="min-h-screen bg-[#F4F8FF] text-slate-800">
      <section className="bg-[#E6F0FF]">
        <div className="mx-auto max-w-6xl px-6 py-12">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold uppercase tracking-wide text-[#0B2D5C]">
              Citizen Community
            </p>
            <h1 className="mt-3 text-3xl font-semibold text-slate-900 md:text-4xl">
              Citizen Community
            </h1>
            <p className="mt-4 text-base text-slate-600">
              Share stories, ask questions, and help fellow citizens navigate
              government processes with confidence.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <button className="rounded-full bg-[#0B2D5C] px-5 py-2.5 text-sm font-semibold text-white">
                Start a Discussion
              </button>
              <button className="rounded-full border border-[#0B2D5C] bg-white px-5 py-2.5 text-sm font-semibold text-[#0B2D5C]">
                Share an Experience
              </button>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 py-10">
        <div className="grid gap-8 lg:grid-cols-[1fr_320px]">
          <div className="space-y-8">
            <section className="space-y-4">
              <div className="flex items-center justify-between">
                <h2 className="text-xl font-semibold text-slate-900">
                  Featured Experiences
                </h2>
                <button className="text-sm font-semibold text-[#0B2D5C]">
                  View all
                </button>
              </div>
              <div className="grid gap-4 md:grid-cols-2">
                {featuredExperiences.map((item) => (
                  <article
                    key={item.title}
                    className="rounded-2xl bg-white p-6 shadow-sm ring-1 ring-slate-100"
                  >
                    <div className="flex items-center gap-3">
                      <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#E6F0FF] text-sm font-semibold text-[#0B2D5C]">
                        {item.initials}
                      </div>
                      <div>
                        <p className="text-sm font-semibold text-slate-900">
                          {item.name}
                        </p>
                        <p className="text-xs text-slate-500">{item.time}</p>
                      </div>
                    </div>
                    <h3 className="mt-4 text-base font-semibold text-slate-900">
                      {item.title}
                    </h3>
                    <span className="mt-2 inline-flex rounded-full bg-[#E6F0FF] px-3 py-1 text-xs font-semibold text-[#0B2D5C]">
                      {item.category}
                    </span>
                    <p className="mt-3 text-sm text-slate-600">
                      {item.preview}
                    </p>
                    <div className="mt-4 flex items-center gap-4 text-xs text-slate-500">
                      <span>{item.likes} likes</span>
                      <span>{item.comments} comments</span>
                    </div>
                  </article>
                ))}
              </div>
            </section>

            <section className="space-y-4">
              <div className="flex items-center justify-between">
                <h2 className="text-xl font-semibold text-slate-900">
                  Active Discussions
                </h2>
                <button className="text-sm font-semibold text-[#0B2D5C]">
                  Browse topics
                </button>
              </div>
              <div className="space-y-4">
                {activeDiscussions.map((item) => (
                  <article
                    key={item.title}
                    className="rounded-2xl bg-white p-6 shadow-sm ring-1 ring-slate-100"
                  >
                    <div className="flex flex-wrap items-center gap-3 text-xs">
                      <span className="rounded-full bg-[#E6F0FF] px-3 py-1 font-semibold text-[#0B2D5C]">
                        {item.category}
                      </span>
                      <span className="text-slate-500">{item.updated}</span>
                    </div>
                    <h3 className="mt-3 text-base font-semibold text-slate-900">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-sm text-slate-600">
                      {item.description}
                    </p>
                    <p className="mt-4 text-xs font-semibold text-[#0B2D5C]">
                      {item.replies} replies
                    </p>
                  </article>
                ))}
              </div>
            </section>
          </div>

          <aside className="space-y-6">
            <section className="rounded-2xl bg-white p-6 shadow-sm ring-1 ring-slate-100">
              <h3 className="text-base font-semibold text-slate-900">
                Filter by Category
              </h3>
              <div className="mt-4 space-y-2">
                {filterCategories.map((category) => (
                  <button
                    key={category}
                    className="flex w-full items-center justify-between rounded-full border border-[#D9E5FF] px-4 py-2 text-sm text-slate-600 hover:border-[#0B2D5C] hover:text-[#0B2D5C]"
                  >
                    {category}
                    <span className="text-xs text-slate-400">View</span>
                  </button>
                ))}
              </div>
            </section>

            <section className="rounded-2xl bg-[#E6F0FF] p-6 shadow-sm">
              <h3 className="text-base font-semibold text-[#0B2D5C]">
                Quick Tip
              </h3>
              <p className="mt-3 text-sm text-slate-600">
                Keep scanned copies of ID proof and address proof ready before
                visiting any service center. It saves at least one extra trip.
              </p>
              <button className="mt-4 rounded-full bg-white px-4 py-2 text-sm font-semibold text-[#0B2D5C]">
                Share a tip
              </button>
            </section>

            <section className="rounded-2xl bg-white p-6 shadow-sm ring-1 ring-slate-100">
              <h3 className="text-base font-semibold text-slate-900">
                Top Contributors
              </h3>
              <div className="mt-4 space-y-3">
                {topContributors.map((contributor) => (
                  <div
                    key={contributor.name}
                    className="flex items-center justify-between"
                  >
                    <div>
                      <p className="text-sm font-semibold text-slate-900">
                        {contributor.name}
                      </p>
                      <p className="text-xs text-slate-500">
                        {contributor.contributions}
                      </p>
                    </div>
                    <button className="rounded-full bg-[#E6F0FF] px-3 py-1 text-xs font-semibold text-[#0B2D5C]">
                      Follow
                    </button>
                  </div>
                ))}
              </div>
            </section>
          </aside>
        </div>
      </section>
    </main>
  );
}
