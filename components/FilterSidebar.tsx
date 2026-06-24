type CategoryOption = {
  label: string;
  value: string;
};

type FilterOption = {
  label: string;
  value: string;
};

type FilterSidebarProps = {
  categoryOptions: CategoryOption[];
  timeOptions: FilterOption[];
  selectedCategories: string[];
  selectedTime: string;
  onToggleCategory: (category: string) => void;
  onSelectTime: (value: string) => void;
};

export default function FilterSidebar({
  categoryOptions,
  timeOptions,
  selectedCategories,
  selectedTime,
  onToggleCategory,
  onSelectTime,
}: FilterSidebarProps) {
  return (
    <aside className="border-r border-slate-200 bg-[#F7F9FF] px-6 py-12">
      <h2 className="text-2xl font-bold text-slate-900">Filters</h2>

      <div className="mt-8">
        <h3 className="text-sm font-bold uppercase tracking-wide text-slate-500">
          Category
        </h3>

        <div className="mt-4 space-y-4">
          {categoryOptions.map((filter) => (
            <label
              key={filter.value}
              className="flex cursor-pointer items-center gap-3 text-sm font-medium text-slate-800"
            >
              <input
                type="checkbox"
                checked={selectedCategories.includes(filter.value)}
                onChange={() => onToggleCategory(filter.value)}
                className="h-4 w-4 rounded border-slate-300 accent-blue-950"
              />
              {filter.label}
            </label>
          ))}
        </div>
      </div>

      <div className="mt-8 border-t border-slate-200 pt-8">
        <h3 className="text-sm font-bold uppercase tracking-wide text-slate-500">
          Time Estimate
        </h3>

        <div className="mt-4 space-y-4">
          {timeOptions.map((filter) => (
            <label
              key={filter.value}
              className="flex cursor-pointer items-center gap-3 text-sm font-medium text-slate-800"
            >
              <input
                type="radio"
                name="time"
                checked={selectedTime === filter.value}
                onChange={() => onSelectTime(filter.value)}
                className="h-4 w-4 border-slate-300 accent-blue-950"
              />
              {filter.label}
            </label>
          ))}
        </div>
      </div>
    </aside>
  );
}

export type { CategoryOption, FilterOption };
