"use client";

import { usePathname, useRouter, useSearchParams } from "next/navigation";
import type { ChangeEvent, FormEvent, KeyboardEvent } from "react";
import { useEffect, useState } from "react";

type SearchInputProps = {
  className?: string;
};

export default function SearchInput({ className }: SearchInputProps) {
  const pathname = usePathname();
  const router = useRouter();
  const searchParams = useSearchParams();

  const searchParam = searchParams.get("search") ?? "";
  const [value, setValue] = useState(searchParam);

  useEffect(() => {
    if (pathname === "/guides") {
      setValue(searchParam);
    }
  }, [pathname, searchParam]);

  const buildGuidesUrl = (nextValue: string) => {
    const params = new URLSearchParams(searchParams.toString());
    const trimmed = nextValue.trim();

    if (trimmed) {
      params.set("search", trimmed);
    } else {
      params.delete("search");
    }

    const queryString = params.toString();
    return `/guides${queryString ? `?${queryString}` : ""}`;
  };

  const applySearch = (nextValue: string) => {
    const url = buildGuidesUrl(nextValue);
    if (pathname === "/guides") {
      router.replace(url);
    } else {
      router.push(url);
    }
  };

  const handleChange = (event: ChangeEvent<HTMLInputElement>) => {
    const nextValue = event.target.value;
    setValue(nextValue);

    if (pathname === "/guides") {
      applySearch(nextValue);
    }
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    applySearch(value);
  };

  const handleKeyDown = (event: KeyboardEvent<HTMLInputElement>) => {
    if (event.key === "Enter") {
      event.preventDefault();
      applySearch(value);
    }
  };

  return (
    <form
      className={`flex items-center gap-2 rounded-full border border-slate-300 bg-white px-4 py-2 ${
        className ?? ""
      }`}
      onSubmit={handleSubmit}
    >
      <span className="text-xs font-semibold text-slate-400">Search</span>
      <input
        type="text"
        placeholder="Search guides..."
        value={value}
        onChange={handleChange}
        onKeyDown={handleKeyDown}
        className="w-full bg-transparent text-sm outline-none placeholder:text-slate-400"
        aria-label="Search guides"
      />
      <button
        type="submit"
        className="rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-600 transition hover:bg-slate-200"
        aria-label="Submit search"
      >
        Go
      </button>
    </form>
  );
}
