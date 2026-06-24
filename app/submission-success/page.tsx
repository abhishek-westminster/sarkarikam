"use client";

import Link from "next/link";
import { useState } from "react";

export default function SubmissionSuccessPage() {
  const [copied, setCopied] = useState(false);

  const handleInviteFriend = async () => {
    const shareUrl = `${window.location.origin}/submit-experience`;

    if (navigator.share) {
      await navigator.share({
        title: "Share your Sarkari-Kam experience",
        text: "Help others by sharing your government office experience on Sarkari-Kam.",
        url: shareUrl,
      });
      return;
    }

    await navigator.clipboard.writeText(shareUrl);
    setCopied(true);
    window.setTimeout(() => setCopied(false), 2000);
  };

  return (
    <main className="min-h-screen bg-[#F0F4FE] px-6 py-16 text-slate-900">
      <div className="mx-auto flex min-h-[70vh] max-w-4xl items-center justify-center">
        <div className="w-full max-w-2xl rounded-2xl border border-slate-200 bg-white p-8 text-center shadow-sm sm:p-12">
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-blue-50 text-blue-900">
            <span className="text-2xl">&#128101;</span>
          </div>

          <h1 className="mt-6 text-2xl font-bold text-slate-950 sm:text-3xl">
            Thank you for helping Nepal.
          </h1>
          <p className="mt-3 text-sm text-slate-600 sm:text-base">
            Your experience can save time and confusion for many other citizens.
          </p>

          <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <Link
              href="/"
              className="w-full rounded-md bg-blue-950 px-6 py-3 text-sm font-semibold text-white transition hover:bg-blue-800 sm:w-auto"
            >
              Return to Home
            </Link>
            <Link
              href="/guides"
              className="w-full rounded-md border border-slate-200 bg-white px-6 py-3 text-sm font-semibold text-blue-900 transition hover:border-blue-200 hover:bg-blue-50 sm:w-auto"
            >
              Browse Other Guides
            </Link>
            <button
              type="button"
              onClick={handleInviteFriend}
              className="w-full rounded-md border border-slate-200 bg-white px-6 py-3 text-sm font-semibold text-blue-900 transition hover:border-blue-200 hover:bg-blue-50 sm:w-auto"
            >
              Invite a Friend to Share
            </button>
          </div>

          {copied && (
            <p className="mt-4 text-xs font-semibold text-blue-900">
              Invite link copied!
            </p>
          )}
        </div>
      </div>
    </main>
  );
}
