import { useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, Clock } from 'lucide-react';
import PageTransition from '../components/PageTransition';
import Modal from '../components/Modal';
import Newsletter from '../components/Newsletter';
import { BLOG_POSTS } from '../data/eksonData';
import { useGsapScroll } from '../hooks/useGsapScroll';

const countOf = (type) => BLOG_POSTS.filter((p) => p.type === type).length;

const FILTERS = [
  { id: 'all', label: 'All Articles', count: BLOG_POSTS.length },
  { id: 'visit', label: 'Official Visits', count: countOf('visit') },
  { id: 'seo', label: 'Industry Guides', count: countOf('seo') }
].filter((f) => f.count > 0);

export default function BlogPage() {
  const pageRef = useRef(null);
  const [filter, setFilter] = useState('all');
  const [selectedPost, setSelectedPost] = useState(null);

  useGsapScroll(pageRef, []);

  const visible =
    filter === 'all' ? BLOG_POSTS : BLOG_POSTS.filter((p) => p.type === filter);

  return (
    <PageTransition>
      <div ref={pageRef}>
        <section className="bg-ekson-surface border-b border-ekson-border py-14 md:py-18">
          <div className="mx-auto max-w-7xl px-6">
            <div className="flex items-center gap-2 text-xs font-semibold text-ekson-muted mb-4">
              <Link to="/" className="hover:text-ekson-blue">
                Home
              </Link>
              <span>/</span>
              <span className="text-ekson-ink">Blog &amp; Insights</span>
            </div>
            <h1 className="text-3xl sm:text-5xl font-extrabold tracking-[-0.03em] text-ekson-ink mb-4">
              EKSON Insights &amp; Official Visits
            </h1>
            <p className="text-base text-ekson-muted max-w-2xl leading-relaxed">
              Highlights from official visits and collaborations at EKSON Technology.
            </p>
          </div>
        </section>

        <section className="py-20 bg-white">
          <div className="mx-auto max-w-7xl px-6">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-10 pb-6 border-b border-ekson-border">
              <div>
                <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-ekson-blue block mb-1.5">
                  Browse Articles
                </span>
                <h2 className="text-2xl font-extrabold text-ekson-ink tracking-tight">
                  Latest Posts
                </h2>
              </div>

              <div className="flex flex-wrap gap-2" role="group" aria-label="Filter articles">
                {FILTERS.map((f) => {
                  const active = filter === f.id;
                  return (
                    <button
                      key={f.id}
                      type="button"
                      onClick={() => setFilter(f.id)}
                      className={`relative px-4 py-2 text-xs font-bold uppercase tracking-wider cursor-pointer border transition-colors ${
                        active
                          ? 'text-white border-ekson-ink'
                          : 'text-ekson-ink border-ekson-border hover:border-ekson-ink'
                      }`}
                    >
                      {active && (
                        <motion.span
                          layoutId="blog-filter-bg"
                          transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                          className="absolute inset-0 bg-ekson-ink"
                        />
                      )}
                      <span className="relative z-10">{f.label} ({f.count})</span>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {visible.map((post) => (
                <motion.article
                  layout
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.28 }}
                  key={post.id}
                  className="group border border-ekson-border bg-white flex flex-col hover:border-ekson-ink transition-colors"
                >
                  <div className="relative aspect-[16/10] bg-ekson-ink overflow-hidden">
                    <img
                      src={post.image}
                      alt={post.title}
                      loading="lazy"
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <span
                      className={`absolute top-3 left-3 text-[10px] font-bold uppercase tracking-widest px-2.5 py-1 ${
                        post.type === 'seo'
                          ? 'bg-ekson-blue text-white'
                          : 'bg-ekson-ink text-ekson-cyan'
                      }`}
                    >
                      {post.typeLabel}
                    </span>
                  </div>
                  <div className="p-6 flex flex-col flex-1">
                    <div className="flex items-center gap-2 text-[11px] font-semibold text-ekson-muted mb-2.5">
                      <time>{post.date}</time>
                      <span>&middot;</span>
                      <span>{post.author}</span>
                    </div>
                    <h3 className="text-base font-bold text-ekson-ink leading-snug mb-2.5">
                      {post.title}
                    </h3>
                    <p className="text-sm text-ekson-muted leading-relaxed flex-1 mb-5">
                      {post.excerpt}
                    </p>
                    <div className="flex items-center justify-between pt-4 border-t border-ekson-border">
                      <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-ekson-muted">
                        <Clock className="w-3.5 h-3.5" />
                        {post.readTime}
                      </span>
                      <button
                        type="button"
                        onClick={() => setSelectedPost(post)}
                        className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-ekson-ink hover:text-ekson-blue cursor-pointer transition-colors"
                      >
                        Read Article
                        <ArrowRight className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                </motion.article>
              ))}
            </div>
          </div>
        </section>

        <Newsletter />

        <Modal isOpen={!!selectedPost} onClose={() => setSelectedPost(null)} maxWidth="max-w-3xl">
          {selectedPost && (
            <article>
              <div className="text-[11px] font-bold uppercase tracking-[0.18em] text-ekson-blue mb-2">
                {selectedPost.typeLabel} &middot; {selectedPost.date} &middot; {selectedPost.readTime}
              </div>
              <h2 className="text-2xl md:text-3xl font-extrabold text-ekson-ink tracking-tight leading-tight mb-2">
                {selectedPost.title}
              </h2>
              <p className="text-xs font-semibold text-ekson-muted mb-5">
                By {selectedPost.author} &middot; Topics: {selectedPost.tags.join(', ')}
              </p>
              <img
                src={selectedPost.image}
                alt={selectedPost.title}
                className="w-full max-h-[340px] object-cover border border-ekson-border mb-7"
              />
              <div className="space-y-6">
                {selectedPost.sections.map((sec) => (
                  <div key={sec.heading}>
                    <h3 className="text-lg font-bold text-ekson-blue mb-2">{sec.heading}</h3>
                    <div className="space-y-3">
                      {sec.paragraphs.map((p, idx) => (
                        <p key={idx} className="text-sm md:text-base text-ekson-ink leading-relaxed">
                          {p}
                        </p>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
              {selectedPost.url && (
                <a
                  href={selectedPost.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-block mt-6 text-sm font-bold text-ekson-blue underline"
                >
                  Read the full article on eksontech.com
                </a>
              )}
            </article>
          )}
        </Modal>
      </div>
    </PageTransition>
  );
}
