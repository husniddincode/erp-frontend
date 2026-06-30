import { useState } from "react";
import { Icon } from "../ui/Icon";
import { courses } from "../../data/home.data";

const categories = ["Barchasi", ...new Set(courses.map((c) => c.category))];

interface CourseFilterBarProps {
  onFilterChange: (query: string, category: string) => void;
}

const CourseFilterBar = ({ onFilterChange }: CourseFilterBarProps) => {
  const [query, setQuery] = useState("");
  const [activeCategory, setActiveCategory] = useState("Barchasi");

  const handleQueryChange = (value: string) => {
    setQuery(value);
    onFilterChange(value, activeCategory);
  };

  const handleCategoryChange = (category: string) => {
    setActiveCategory(category);
    onFilterChange(query, category);
  };

  return (
    <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
      <label className="relative block w-full max-w-sm">
        <span className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400">
          <Icon.search />
        </span>
        <input
          type="text"
          value={query}
          onChange={(e) => handleQueryChange(e.target.value)}
          placeholder="Kurs nomini qidiring..."
          className="w-full rounded-lg border border-gray-200 py-2.5 pl-11 pr-4 text-sm placeholder:text-gray-400 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-100"
        />
      </label>

      <div className="flex flex-wrap items-center gap-2">
        {categories.map((category) => (
          <button
            key={category}
            onClick={() => handleCategoryChange(category)}
            className={`rounded-full px-4 py-2 text-sm font-medium transition-colors ${
              activeCategory === category
                ? "bg-blue-600 text-white"
                : "border border-gray-200 bg-white text-gray-600 hover:bg-gray-50"
            }`}
          >
            {category}
          </button>
        ))}
      </div>
    </div>
  );
};

export default CourseFilterBar;
