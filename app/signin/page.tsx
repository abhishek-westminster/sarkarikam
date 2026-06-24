export default function SignInPage() {
  return (
    <main className="min-h-screen bg-[#F0F4FE] px-6 py-16 text-slate-900">
      <div className="mx-auto max-w-md rounded-2xl border border-slate-200 bg-white p-8 shadow-sm">
        <h1 className="text-2xl font-bold text-slate-950">Sign In</h1>
        <p className="mt-2 text-sm text-slate-600">
          Sign in to submit your experience and manage your contributions.
        </p>

        <form className="mt-6 space-y-4">
          <label className="text-xs font-semibold uppercase text-slate-500">
            Email
            <input
              type="email"
              placeholder="name@example.com"
              className="mt-2 w-full rounded-md border border-slate-200 px-3 py-2 text-sm"
            />
          </label>
          <label className="text-xs font-semibold uppercase text-slate-500">
            Password
            <input
              type="password"
              placeholder="••••••••"
              className="mt-2 w-full rounded-md border border-slate-200 px-3 py-2 text-sm"
            />
          </label>
          <button
            type="button"
            className="w-full rounded-md bg-blue-950 px-4 py-2 text-sm font-semibold text-white"
          >
            Sign In
          </button>
        </form>
      </div>
    </main>
  );
}
