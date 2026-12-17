import NotFoundView from "@/components/NotFoundView";

export const metadata = {
  title: "Page not found",
  robots: { index: false, follow: false },
  alternates: { canonical: "/404" },
};

export default function NotFoundPage() {
  return <NotFoundView />;
}
