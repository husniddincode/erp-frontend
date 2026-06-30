interface CategoryStripProps {
  active: string;
  onSelect: (category: string) => void;
}

import { blogCategories } from "../../data/blog.data";

const CategoryStrip = ({ active, onSelect }: CategoryStripProps) => {
  return (
    <div className="flex flex-wrap items-center justify-center gap-2">
      {blogCategories.map((category) => (
        <button
          key={category}
          onClick={() => onSelect(category)}
          className={`rounded-full px-4 py-2 text-sm font-medium transition-colors ${
            active === category
              ? "bg-blue-600 text-white"
              : "border border-gray-200 bg-white text-gray-600 hover:bg-gray-50"
          }`}
        >
          {category}
        </button>
      ))}
    </div>
  );
};

export default CategoryStrip;
