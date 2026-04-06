import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Writing",
  description:
    "Notes, essays, and studio reflections by Hanna-Mae Greenfield.",
};

// Add your posts here as the blog grows
const posts: {
  slug: string;
  title: string;
  date: string;
  excerpt: string;
}[] = [
  // Example:
  // {
  //   slug: "on-patience-and-process",
  //   title: "On Patience and Process",
  //   date: "2024-10-15",
  //   excerpt: "Some thoughts on slowing down in the studio.",
  // },
];

export default function WritingPage() {
  return (
    <div className="max-w-3xl mx-auto px-6 py-16">
      <h1 className="font-display text-5xl text-bark mb-12">Writing</h1>

      {posts.length > 0 ? (
        <ul className="divide-y divide-sand">
          {posts.map((post) => (
            <li key={post.slug} className="py-8">
              <time className="text-xs text-warm-gray tracking-wide">
                {new Date(post.date).toLocaleDateString("en-US", {
                  month: "long",
                  day: "numeric",
                  year: "numeric",
                })}
              </time>
              <h2 className="font-display text-2xl text-bark mt-1">
                {post.title}
              </h2>
              <p className="text-sm text-warm-gray leading-relaxed mt-2">
                {post.excerpt}
              </p>
            </li>
          ))}
        </ul>
      ) : (
        <p className="text-sm text-warm-gray italic">
          Essays and notes coming soon.
        </p>
      )}
    </div>
  );
}
