import { BUSINESS } from "../data";

type Post = {
  id: string;
  title: string;
  href: string;
  views?: string;
  likes?: string;
  comments?: string;
};

/** Counts taken from the attached Instagram grid. Not estimated. */
const POSTS: Post[] = [
  {
    id: "ig-1",
    title: "Studio reel",
    views: "252K",
    href: BUSINESS.instagram,
  },
  {
    id: "ig-2",
    title: "Team at the studio",
    likes: "642",
    comments: "67",
    href: BUSINESS.instagram,
  },
  {
    id: "ig-3",
    title: "Signature styling",
    views: "101K",
    href: BUSINESS.instagram,
  },
  {
    id: "ig-4",
    title: "M7 Salon",
    views: "12.1K",
    href: BUSINESS.instagram,
  },
  {
    id: "ig-5",
    title: "Award evening",
    views: "4,418",
    href: BUSINESS.instagram,
  },
  {
    id: "ig-6",
    title: "In the chair",
    views: "4,535",
    href: BUSINESS.instagram,
  },
];

function PlayIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-3.5 w-3.5" fill="currentColor" aria-hidden="true">
      <path d="M8 5.5v13l11-6.5-11-6.5z" />
    </svg>
  );
}

function HeartIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-3.5 w-3.5" fill="currentColor" aria-hidden="true">
      <path d="M12 20s-7-4.4-7-9.1C5 8 6.8 6.2 9.1 6.2c1.3 0 2.4.6 2.9 1.6.5-1 1.6-1.6 2.9-1.6C17.2 6.2 19 8 19 10.9 19 15.6 12 20 12 20z" />
    </svg>
  );
}

function CommentIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-3.5 w-3.5" fill="currentColor" aria-hidden="true">
      <path d="M5 5.5h14a1.5 1.5 0 0 1 1.5 1.5v8A1.5 1.5 0 0 1 19 16.5H9l-4.2 3.2c-.5.4-1.3 0-1.3-.7V7A1.5 1.5 0 0 1 5 5.5z" />
    </svg>
  );
}

export function Instagram() {
  return (
    <section id="instagram" className="bg-ivory py-20 sm:py-28">
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
        <div className="flex flex-wrap items-end justify-between gap-8">
          <div className="max-w-2xl">
            <p className="eyebrow">Instagram</p>
            <h2 className="display-tight mt-4 font-display text-[clamp(2.4rem,5.4vw,4.2rem)] font-light text-ink">
              Follow Our Journey
            </h2>
            <p className="mt-4 max-w-[42ch] text-[15px] font-light leading-relaxed text-stone">
              Discover the latest styles, transformations and moments at M7.
            </p>
          </div>
          <a
            href={BUSINESS.instagram}
            target="_blank"
            rel="noreferrer"
            className="border border-ink/15 px-6 py-3.5 text-[11px] font-medium uppercase tracking-[0.22em] text-ink transition-colors hover:border-gold-deep hover:text-gold-deep"
          >
            @{BUSINESS.instagramHandle}
          </a>
        </div>

        <div className="mt-12 grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-3 xl:grid-cols-5">
          {POSTS.map((post) => (
            <a
              key={post.id}
              href={post.href}
              target="_blank"
              rel="noreferrer"
              className="group relative block overflow-hidden bg-ink ring-1 ring-transparent transition-shadow duration-500 hover:ring-gold/70"
              aria-label={`${post.title} on Instagram`}
            >
              <div className="aspect-square w-full bg-[radial-gradient(90%_80%_at_30%_20%,rgba(194,160,106,0.28),transparent_60%),linear-gradient(160deg,#1b1610,#0c0b0a)] transition-transform duration-700 group-hover:scale-[1.04]" />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink via-ink/20 to-transparent opacity-80 transition-opacity duration-500 group-hover:opacity-95" />
              <div className="absolute inset-x-0 bottom-0 p-3 sm:p-4">
                <p className="font-display text-[1.15rem] font-light leading-tight text-ivory">
                  {post.title}
                </p>
                <div className="mt-2 flex flex-wrap items-center gap-x-3 gap-y-1 text-[12px] text-ivory">
                  {post.views && (
                    <span className="inline-flex items-center gap-1.5">
                      <PlayIcon />
                      <span className="num">{post.views}</span>
                    </span>
                  )}
                  {post.likes && (
                    <span className="inline-flex items-center gap-1.5">
                      <HeartIcon />
                      <span className="num">{post.likes}</span>
                    </span>
                  )}
                  {post.comments && (
                    <span className="inline-flex items-center gap-1.5">
                      <CommentIcon />
                      <span className="num">{post.comments}</span>
                    </span>
                  )}
                </div>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
