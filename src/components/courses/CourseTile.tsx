import type { Course } from "../../types/home.type";
import { Icon } from "../ui/Icon";

const CourseTile = ({ course }: { course: Course }) => {
  return (
    <article className="group flex flex-col overflow-hidden rounded-3xl border border-gray-100 bg-white shadow-sm transition-shadow hover:shadow-lg">
      <div className="relative aspect-video overflow-hidden">
        <img
          src={course.image}
          alt={course.title}
          className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
        />
        <span className="absolute left-3 top-3 rounded-full bg-white/95 px-3 py-1 text-xs font-semibold text-gray-700 shadow">
          {course.category}
        </span>
      </div>

      <div className="flex flex-1 flex-col gap-3 p-5">
        <div className="flex items-center justify-between text-xs text-gray-500">
          <span className="flex items-center gap-1">
            <Icon.star />
            {course.rating}
            <span className="text-gray-400">({course.reviews})</span>
          </span>
          <span>{course.teacher}</span>
        </div>

        <h3 className="text-base font-semibold text-gray-900">
          {course.title}
        </h3>
        <p className="line-clamp-2 flex-1 text-sm text-gray-500">
          {course.desc}
        </p>

        <div className="flex items-center justify-between border-t border-gray-100 pt-4">
          <span className="text-sm font-bold text-gray-900">
            {course.price}
          </span>
          <button className="rounded-lg bg-blue-600 px-4 py-2 text-xs font-medium text-white transition-colors hover:bg-blue-700">
            Batafsil
          </button>
        </div>
      </div>
    </article>
  );
};

export default CourseTile;
