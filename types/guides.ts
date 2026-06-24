export type GuideStatus = "verified" | "pending";

export type Guide = {
  id: number;
  title: string;
  description: string;
  category: string;
  office: string;
  timeEstimate: string;
  status: GuideStatus;
  icon: string;
};

export type FilterOption = {
  label: string;
  value: string;
};

export type CategoryOption = FilterOption;

export type SortOption = "most-helpful" | "newest" | "verified";
