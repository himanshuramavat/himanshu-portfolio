import Work from "@/components/Work";

const description =
  "Selected Laravel projects, TYPO3 AI products, MCP tooling, and open-source contributions built by Himanshu Ramavat.";

export const metadata = {
  title: "Work",
  description,
  alternates: { canonical: "/projects" },
  openGraph: { title: "Work | Himanshu Ramavat", description, url: "/projects" },
};

export default function ProjectsPage() {
  return (
    <div className="pt-20 min-h-screen">
      <Work />
    </div>
  );
}
