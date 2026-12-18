import Link from "next/link";

/**
 * Shared 404 UI rendered by both `/404` and the root `not-found` fallback.
 */
export default function NotFoundView() {
  return (
    <div className="pt-24 min-h-[80vh] flex flex-col items-center justify-center text-center px-6">
      <p className="font-serif text-7xl sm:text-9xl leading-[1.08] sm:leading-[1.05] tracking-[-0.01em] text-ink dark:text-[#F3F2EE]">
        404
      </p>
      <h1 className="mt-4 text-2xl sm:text-3xl font-medium text-ink dark:text-[#F3F2EE]">
        Page not found
      </h1>
      <p className="mt-3 max-w-md text-sm sm:text-base text-stoneMuted dark:text-[#A8A29E]">
        The page you are looking for does not exist or may have been moved.
      </p>
      <div className="mt-8 flex flex-wrap gap-3 justify-center">
        <Link
          href="/"
          className="px-6 py-2.5 rounded-lg text-sm font-medium bg-ink text-paper hover:bg-ink/90 transition-colors dark:bg-[#F3F2EE] dark:text-darkTheme dark:hover:bg-white"
        >
          Back to Home
        </Link>
        <Link
          href="/contact"
          className="px-6 py-2.5 rounded-lg text-sm font-medium border border-hairline dark:border-[#262624] hover:border-stoneMuted dark:hover:border-[#57534E] transition-colors"
        >
          Contact me
        </Link>
      </div>
    </div>
  );
}
