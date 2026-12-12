'use client'
import "./globals.css";

// Fallback for errors thrown in the root layout itself. It must render its own
// <html> and <body> because it replaces the root layout.
export default function GlobalError({ error, reset }) {
  return (
    <html lang="en">
      <body className="antialiased">
        <div className="min-h-screen flex flex-col items-center justify-center text-center px-6">
          <h1 className="text-3xl sm:text-4xl font-semibold">Something went wrong</h1>
          <p className="mt-4 max-w-md text-gray-600">
            An unexpected error occurred. Please refresh the page or try again.
          </p>
          <button
            onClick={reset}
            className="mt-8 px-8 py-3 rounded-full bg-black text-white hover:opacity-90 transition-opacity"
          >
            Try again
          </button>
        </div>
      </body>
    </html>
  );
}
