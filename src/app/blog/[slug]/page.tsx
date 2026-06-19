import React from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, User, Calendar } from "lucide-react";
import { getResourceList } from "@/lib/db-adapter";

type Props = {
  params: Promise<{ slug: string }>;
};

export const revalidate = 0;

export default async function BlogDetailPage(props: Props) {
  const { slug } = await props.params;
  const blogs = await getResourceList("blogs");
  const post = blogs.find((b) => b.slug === slug);

  if (!post) {
    notFound();
  }

  return (
    <div className="bg-background pt-28 pb-20">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Back Link */}
        <Link
          href="/blog"
          className="inline-flex items-center text-xs font-semibold text-gray-500 hover:text-primary dark:hover:text-accent mb-8 transition-colors"
        >
          <ArrowLeft size={14} className="mr-1.5" />
          Back to Blogs
        </Link>

        {/* Article Layout */}
        <article className="space-y-6">
          
          {/* Header Metadata */}
          <div className="space-y-3">
            <h1 className="text-3xl sm:text-4xl font-extrabold text-gray-900 dark:text-white leading-tight">
              {post.title}
            </h1>
            <div className="flex flex-wrap items-center gap-4 text-xs text-gray-500 dark:text-gray-400">
              <div className="flex items-center space-x-1">
                <User size={14} className="text-accent" />
                <span>{post.author}</span>
              </div>
              <div className="flex items-center space-x-1">
                <Calendar size={14} className="text-accent" />
                <span>
                  {new Date(post.createdAt).toLocaleDateString("en-US", {
                    month: "long",
                    day: "numeric",
                    year: "numeric",
                  })}
                </span>
              </div>
            </div>
          </div>

          {/* Cover Image */}
          <div
            className="h-80 sm:h-[450px] w-full rounded-2xl bg-cover bg-center border border-border-color shadow-sm"
            style={{ backgroundImage: `url('${post.imageUrl}')` }}
          />

          {/* Article Text Content */}
          <div className="prose max-w-none text-gray-700 dark:text-gray-300 leading-relaxed text-sm sm:text-base whitespace-pre-line space-y-4 pt-4">
            {post.content}
          </div>

          {/* Call to action card */}
          <div className="mt-12 bg-gray-50 dark:bg-gray-900/30 border border-border-color rounded-2xl p-6 sm:p-8 flex flex-col sm:flex-row items-center justify-between gap-6">
            <div className="space-y-1 text-center sm:text-left">
              <h4 className="font-bold text-base text-gray-900 dark:text-white">Planning a similar trip?</h4>
              <p className="text-xs text-gray-500 dark:text-gray-400">Our expert visa and holiday planners are ready to draft your custom itinerary.</p>
            </div>
            <Link
              href="/contact?service=Holiday Packages"
              className="bg-primary hover:bg-primary-hover text-white text-xs font-bold px-6 py-3 rounded-lg shadow transition-colors"
            >
              Get Custom Consultation
            </Link>
          </div>

        </article>

      </div>
    </div>
  );
}
