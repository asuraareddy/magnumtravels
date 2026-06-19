import React from "react";
import Link from "next/link";
import { getResourceList } from "@/lib/db-adapter";

export const revalidate = 0;

export default async function BlogPage() {
  const blogs = await getResourceList("blogs");

  // Sort blogs by newest first
  const sortedBlogs = [...blogs].sort((a, b) => {
    return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
  });

  return (
    <div className="bg-background pt-28 pb-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Page Title */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <span className="text-primary dark:text-accent font-bold text-xs uppercase tracking-widest border-b-2 border-accent pb-1">
            TRAVEL BLOGS
          </span>
          <h1 className="text-4xl font-extrabold text-gray-900 dark:text-white leading-tight">
            Magnum Tourism Travel Guides
          </h1>
          <p className="text-sm text-gray-550 dark:text-gray-400">
            Stay informed with the latest ICP visa policies in UAE, packing checklists for Umrah, budget island hops in Maldives, and travel guide books.
          </p>
        </div>

        {/* Blog Post Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {sortedBlogs.map((post) => (
            <div
              key={post.id}
              className="bg-card border border-border-color rounded-2xl overflow-hidden shadow-sm hover-lift flex flex-col group"
            >
              <div className="h-56 w-full relative overflow-hidden bg-gray-200">
                <div
                  className="absolute inset-0 bg-cover bg-center transition-transform duration-500 group-hover:scale-105"
                  style={{ backgroundImage: `url('${post.imageUrl}')` }}
                />
              </div>

              <div className="p-6 flex-grow flex flex-col justify-between space-y-4">
                <div className="space-y-2">
                  <span className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">
                    {new Date(post.createdAt).toLocaleDateString("en-US", {
                      month: "long",
                      day: "numeric",
                      year: "numeric",
                    })}
                  </span>
                  <h2 className="font-extrabold text-base text-gray-900 dark:text-white group-hover:text-primary dark:group-hover:text-accent transition-colors leading-tight">
                    {post.title}
                  </h2>
                  <p className="text-xs text-gray-550 dark:text-gray-450 leading-relaxed line-clamp-3">
                    {post.content}
                  </p>
                </div>

                <div className="pt-4 border-t border-border-color flex items-center justify-between">
                  <span className="text-[10px] text-gray-400">By {post.author}</span>
                  <Link
                    href={`/blog/${post.slug}`}
                    className="text-primary dark:text-accent hover:underline text-xs font-semibold"
                  >
                    Read Full Article
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>
    </div>
  );
}
