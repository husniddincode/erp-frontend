import type { Course } from "../../types/home.type";
import CourseTile from "./CourseTile";

interface CourseResultsPanelProps {
  items: Course[];
}

const CourseResultsPanel = ({ items }: CourseResultsPanelProps) => {
  if (items.length === 0) {
    return (
      <div className="mt-16 flex flex-col items-center justify-center gap-2 rounded-2xl border border-dashed border-gray-200 py-20 text-center">
        <p className="text-base font-semibold text-gray-700">
          Hech qanday kurs topilmadi
        </p>
        <p className="text-sm text-gray-500">
          Qidiruv so&rsquo;zi yoki kategoriyani o&rsquo;zgartirib ko&rsquo;ring.
        </p>
      </div>
    );
  }

  return (
    <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {items.map((course) => (
        <CourseTile key={course.title} course={course} />
      ))}
    </div>
  );
};

export default CourseResultsPanel;
