import { useState } from "react";
import Header from "../components/home/Header";
import Footer from "../components/home/Footer";
import PageHero from "../components/ui/PageHero";
import CourseFilterBar from "../components/courses/CourseFilterBar";
import CourseResultsPanel from "../components/courses/CourseResultsPanel";
import { courses } from "../data/home.data";

const Courses = () => {
  const [filtered, setFiltered] = useState(courses);

  const handleFilterChange = (query: string, category: string) => {
    const normalizedQuery = query.trim().toLowerCase();
    const next = courses.filter((course) => {
      const matchesCategory =
        category === "Barchasi" || course.category === category;
      const matchesQuery =
        normalizedQuery.length === 0 ||
        course.title.toLowerCase().includes(normalizedQuery);
      return matchesCategory && matchesQuery;
    });
    setFiltered(next);
  };

  return (
    <div className="min-h-screen bg-white text-gray-900">
      <Header />
      <PageHero
        breadcrumb="Kurslar"
        title="Barcha kurslarimiz"
        subtitle="35+ yo'nalishda amaliyotga asoslangan kurslar — o'zingizga moslab tanlang."
      />
      <section className="py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <CourseFilterBar onFilterChange={handleFilterChange} />
          <CourseResultsPanel items={filtered} />
        </div>
      </section>
      <Footer />
    </div>
  );
};

export default Courses;
