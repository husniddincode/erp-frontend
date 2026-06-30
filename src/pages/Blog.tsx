import { useState } from "react";
import Header from "../components/home/Header";
import Footer from "../components/home/Footer";
import PageHero from "../components/ui/PageHero";
import CategoryStrip from "../components/blog/CategoryStrip";
import ArticlePreview from "../components/blog/ArticlePreview";
import { blogPosts } from "../data/blog.data";

const Blog = () => {
  const [activeCategory, setActiveCategory] = useState("Barchasi");

  const visiblePosts =
    activeCategory === "Barchasi"
      ? blogPosts
      : blogPosts.filter((post) => post.category === activeCategory);

  return (
    <div className="min-h-screen bg-white text-gray-900">
      <Header />
      <PageHero
        breadcrumb="Blog"
        title="Maqolalar va yangiliklar"
        subtitle="Karyera, texnologiya va o'qish jarayoni haqida foydali maqolalarni o'qing."
      />

      <section className="py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <CategoryStrip
            active={activeCategory}
            onSelect={setActiveCategory}
          />

          {visiblePosts.length === 0 ? (
            <div className="mt-16 flex flex-col items-center justify-center gap-2 rounded-2xl border border-dashed border-gray-200 py-20 text-center">
              <p className="text-base font-semibold text-gray-700">
                Bu bo&rsquo;limda hozircha maqola yo&rsquo;q
              </p>
              <p className="text-sm text-gray-500">
                Boshqa kategoriyani tanlab ko&rsquo;ring.
              </p>
            </div>
          ) : (
            <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {visiblePosts.map((post) => (
                <ArticlePreview key={post.id} post={post} />
              ))}
            </div>
          )}
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Blog;
