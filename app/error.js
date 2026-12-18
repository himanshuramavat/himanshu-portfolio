'use client'
import Link from "next/link";
import { useEffect } from "react";

// Route-level error boundary. Catches runtime errors within the page tree and
// lets the user retry (reset) or head back home.
export default function Error({ error, reset }) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <div className="pt-24 min-h-[80vh] flex flex-col items-center justify-center text-center px-6">
      <p className="font-serif text-6xl sm:text-8xl leading-[1.1] sm:leading-[1.08] tracking-[-0.01em] text-ink dark:text-[#F3F2EE]">
        Oops
      </p>
      <h1 className="mt-4 text-2xl sm:text-3xl font-medium text-ink dark:text-[#F3F2EE]">
        Something went wrong
      </h1>
      <p className="mt-3 max-w-md text-sm sm:text-base text-stoneMuted dark:text-[#A8A29E]">
        An unexpected error occurred. Please try again, or reach out if it keeps happening.
      </p>
      <div className="mt-8 flex flex-wrap gap-3 justify-center">
        <button
          onClick={reset}
          className="px-6 py-2.5 rounded-lg text-sm font-medium bg-ink text-paper hover:bg-ink/90 transition-colors dark:bg-[#F3F2EE] dark:text-darkTheme dark:hover:bg-white"
        >
          Try again
        </button>
        <Link
          href="/"
          className="px-6 py-2.5 rounded-lg text-sm font-medium border border-hairline dark:border-[#262624] hover:border-stoneMuted dark:hover:border-[#57534E] transition-colors"
        >
          Back to Home
        </Link>
      </div>
    </div>
  );
}
