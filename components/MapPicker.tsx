"use client";

import { useMemo, useState } from "react";

type MapLocation = {
  lat: string;
  lng: string;
};

type MapPickerProps = {
  value: MapLocation;
  onChange: (nextValue: MapLocation) => void;
};

export default function MapPicker({ value, onChange }: MapPickerProps) {
  const [searchText, setSearchText] = useState("");
  const [statusMessage, setStatusMessage] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const hasApiKey = Boolean(process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY);
  const apiKey = process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY ?? "";

  const mapQuery = useMemo(() => {
    if (value.lat && value.lng) {
      return `${value.lat},${value.lng}`;
    }

    if (searchText.trim()) {
      return searchText.trim();
    }

    return "Kathmandu, Nepal";
  }, [searchText, value.lat, value.lng]);

  const mapUrl = useMemo(() => {
    if (!hasApiKey) {
      return "";
    }

    const encodedQuery = encodeURIComponent(mapQuery);
    return `https://www.google.com/maps/embed/v1/place?key=${apiKey}&q=${encodedQuery}`;
  }, [apiKey, hasApiKey, mapQuery]);

  const handleSearch = async () => {
    if (!hasApiKey) {
      setStatusMessage("Add a Google Maps API key to enable search.");
      return;
    }

    if (!searchText.trim()) {
      setStatusMessage("Enter a location to search.");
      return;
    }

    setIsLoading(true);
    setStatusMessage("");

    try {
      const response = await fetch(
        `https://maps.googleapis.com/maps/api/geocode/json?address=${encodeURIComponent(
          searchText.trim(),
        )}&key=${apiKey}`,
      );
      const data = await response.json();

      if (data.status === "OK" && data.results && data.results.length > 0) {
        const result = data.results[0];
        const { lat, lng } = result.geometry.location;
        onChange({ lat: String(lat), lng: String(lng) });
        setStatusMessage(`Location found: ${result.formatted_address}`);
      } else if (data.error) {
        setStatusMessage(`Search failed: ${data.error}`);
      } else {
        setStatusMessage("No results found. Try another location.");
      }
    } catch (error) {
      setStatusMessage(
        "Search failed. Check your connection or server API key.",
      );
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="mt-6 rounded-xl border border-slate-200 bg-white p-5">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h4 className="text-sm font-semibold text-slate-900">
            Office Location
          </h4>
          <p className="text-xs text-slate-500">
            Search or select the office location.
          </p>
        </div>
        <div className="flex items-center gap-2 rounded-full border border-slate-300 bg-white px-4 py-2 text-sm">
          <input
            type="text"
            placeholder="Search location"
            value={searchText}
            onChange={(event) => setSearchText(event.target.value)}
            className="w-44 bg-transparent outline-none placeholder:text-slate-400"
            aria-label="Search location"
          />
          <button
            type="button"
            onClick={handleSearch}
            className="rounded-full bg-blue-950 px-3 py-1 text-xs font-semibold text-white"
            disabled={isLoading}
          >
            {isLoading ? "Searching" : "Find"}
          </button>
        </div>
      </div>

      {statusMessage && (
        <p className="mt-3 text-xs font-medium text-slate-500">
          {statusMessage}
        </p>
      )}

      <div className="mt-4 grid gap-4 sm:grid-cols-2">
        <label className="text-xs font-semibold uppercase text-slate-500">
          Latitude
          <input
            type="text"
            value={value.lat}
            onChange={(event) =>
              onChange({ ...value, lat: event.target.value })
            }
            className="mt-2 w-full rounded-md border border-slate-200 px-3 py-2 text-sm text-slate-900"
            placeholder="e.g., 27.7172"
          />
        </label>
        <label className="text-xs font-semibold uppercase text-slate-500">
          Longitude
          <input
            type="text"
            value={value.lng}
            onChange={(event) =>
              onChange({ ...value, lng: event.target.value })
            }
            className="mt-2 w-full rounded-md border border-slate-200 px-3 py-2 text-sm text-slate-900"
            placeholder="e.g., 85.3240"
          />
        </label>
      </div>

      <div className="mt-5">
        {hasApiKey ? (
          <iframe
            title="Office location preview"
            src={mapUrl}
            className="h-52 w-full rounded-lg border border-slate-200"
            loading="lazy"
          />
        ) : (
          <div className="flex h-52 items-center justify-center rounded-lg border border-dashed border-slate-200 bg-slate-50 text-sm text-slate-500">
            Map preview will appear here after API key setup.
          </div>
        )}
      </div>
    </div>
  );
}

export type { MapLocation };
