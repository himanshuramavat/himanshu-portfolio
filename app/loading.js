// Shown while a route segment is loading.
export default function Loading() {
  return (
    <div className="pt-24 min-h-[60vh] flex items-center justify-center">
      <span
        className="w-8 h-8 rounded-full border-2 border-hairline border-t-slateAccent animate-spin dark:border-[#262624] dark:border-t-[#6C8EBA]"
        role="status"
        aria-label="Loading"
      />
    </div>
  );
}
