import type { BlogPost } from "../../types/blog.type";

const ArticlePreview = ({ post }: { post: BlogPost }) => {
  return (
    <article className="flex flex-col overflow-hidden rounded-3xl border border-gray-100 bg-white shadow-sm transition-shadow hover:shadow-lg">
      <div className="aspect-[16/10] overflow-hidden">
        <img
          src={post.cover}
          alt={post.title}
          className="h-full w-full object-cover transition-transform duration-300 hover:scale-105"
        />
      </div>

      <div className="flex flex-1 flex-col gap-3 p-5">
        <span className="w-fit rounded-full bg-blue-50 px-3 py-1 text-xs font-semibold text-blue-600">
          {post.category}
        </span>

        <h3 className="text-base font-semibold leading-snug text-gray-900">
          {post.title}
        </h3>
        <p className="line-clamp-2 flex-1 text-sm text-gray-500">
          {post.excerpt}
        </p>

        <div className="flex items-center gap-3 border-t border-gray-100 pt-4">
          <img
            src={post.authorPhoto}
            alt={post.author}
            className="h-8 w-8 rounded-full object-cover"
          />
          <div className="flex-1">
            <p className="text-xs font-medium text-gray-800">{post.author}</p>
            <p className="text-xs text-gray-400">
              {post.date} • {post.readTime}
            </p>
          </div>
        </div>
      </div>
    </article>
  );
};

export default ArticlePreview;
