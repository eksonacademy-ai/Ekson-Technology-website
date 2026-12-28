import { useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import * as Tabs from '@radix-ui/react-tabs';
import { motion } from 'framer-motion';
import { ArrowRight, Clock } from 'lucide-react';
import PageTransition from '../components/PageTransition';
import StoryArc from '../components/StoryArc';
import Modal from '../components/Modal';
import Newsletter from '../components/Newsletter';
import { BLOG_POSTS } from '../data/eksonData';
import { useGsapScroll } from '../hooks/useGsapScroll';

const FILTERS = [
  { id: 'all', label: 'All Articles (8)' },
  { id: 'visit', label: 'Official Visits (4)' },
  { id: 'seo', label: 'Industry Guides (4)' }
];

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
        <section className="ekson-corner-accent bg-ekson-surface border-b border-ekson-border py-16 md:py-22">
          <div className="mx-auto max-w-7xl px-6 relative z-10">
            <div className="flex items-center gap-2 text-xs font-medium text-ekson-muted mb-5">
              <Link to="/" className="hover:text-ekson-blue transition-colors">
                Home
              </Link>
              <span>/</span>
              <span className="text-ekson-navy">Blog &amp; Insights</span>
            </div>
            <h1 className="text-3xl sm:text-5xl font-bold tracking-[-0.028em] text-ekson-navy mb-4">
              Insights, Official Visits &amp; Guides
            </h1>
            <p className="text-base md:text-lg text-ekson-muted max-w-2xl leading-relaxed">
              Field notes from international delegation visits alongside engineering guides on VR
              safety, motion platforms, and enterprise readiness.
            </p>
          </div>
        </section>

        <StoryArc
          challenge="Decision-makers evaluating XR training face noisy vendor claims, unclear hardware specs, and sparse real-world proof from actual regional deployments."
          solution="EKSON publishes transparent visit documentation and engineering guides grounded in hands-on collaborations with universities, clinicians, and industrial partners."
        />

        <section className="py-24 bg-white">
          <div className="mx-auto max-w-7xl px-6">
            <Tabs.Root value={filter} onValueChange={setFilter}>
              <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-12 border-b border-ekson-border">
                <Tabs.List aria-label="Filter articles" className="flex flex-wrap gap-x-8 gap-y-2">
                  {FILTERS.map((f) => {
                    const active = filter === f.id;
                    return (
                      <Tabs.Trigger
                        key={f.id}
                        value={f.id}
                        className={`relative pb-4 text-sm font-bold tracking-tight cursor-pointer transition-colors focus:outline-none ${
                          active ? 'text-ekson-navy' : 'text-ekson-muted hover:text-ekson-navy'
                        }`}
                      >
                        {f.label}
                        {active && (
                          <motion.span
                            layoutId="blog-filter-line"
                            transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                            className="absolute left-0 right-0 bottom-0 h-[2px] bg-ekson-blue"
                          />
                        )}
                      </Tabs.Trigger>
                    );
                  })}
                </Tabs.List>
              </div>
            </Tabs.Root>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-12">
              {visible.map((post) => (
                <motion.article
                  layout
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3 }}
                  key={post.id}
                  className="group flex flex-col pb-6 border-b border-ekson-border hover:border-ekson-blue transition-colors"
                >
                  <div className="aspect-[16/10] bg-ekson-navy overflow-hidden mb-5">
                    <img
                      src={post.image}
                      alt={post.title}
                      loading="lazy"
                      className="w-full h-full object-cover object-top group-hover:scale-[1.04] transition-transform duration-700"
                    />
                  </div>
                  <div className="flex items-center gap-2 text-xs text-ekson-muted mb-2.5">
                    <time>{post.date}</time>
                    <span>&middot;</span>
                    <span className="inline-flex items-center gap-1">
                      <Clock className="w-3.5 h-3.5" />
                      {post.readTime}
                    </span>
                  </div>
                  <h2 className="text-lg font-bold text-ekson-navy leading-snug mb-2.5">
                    {post.title}
                  </h2>
                  <p className="text-sm text-ekson-muted leading-relaxed flex-1 mb-5">
                    {post.excerpt}
                  </p>
                  <button
                    type="button"
                    onClick={() => setSelectedPost(post)}
                    className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-ekson-navy hover:text-ekson-blue cursor-pointer transition-colors"
                  >
                    <span>Read Article</span>
                    <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                  </button>
                </motion.article>
              ))}
            </div>
          </div>
        </section>

        <Newsletter />

        <Modal
          isOpen={!!selectedPost}
          onClose={() => setSelectedPost(null)}
          maxWidth="max-w-3xl"
          title={selectedPost?.title || 'Article'}
        >
          {selectedPost && (
            <article>
              <p className="text-xs font-medium text-ekson-muted mb-2 pr-10">
                {selectedPost.date} &middot; {selectedPost.readTime} &middot; By {selectedPost.author}
              </p>
              <h2 className="text-2xl md:text-3xl font-bold text-ekson-navy tracking-tight leading-tight mb-5 pr-10">
                {selectedPost.title}
              </h2>
              <img
                src={selectedPost.image}
                alt={selectedPost.title}
                className="w-full max-h-[360px] object-cover object-top mb-7"
              />
              <div className="space-y-6">
                {selectedPost.sections.map((sec) => (
                  <div key={sec.heading}>
                    <h3 className="text-lg font-bold text-ekson-blue mb-2">{sec.heading}</h3>
                    <div className="space-y-3">
                      {sec.paragraphs.map((p, idx) => (
                        <p key={idx} className="text-sm md:text-base text-ekson-navy leading-relaxed">
                          {p}
                        </p>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </article>
          )}
        </Modal>
      </div>
    </PageTransition>
  );
}
