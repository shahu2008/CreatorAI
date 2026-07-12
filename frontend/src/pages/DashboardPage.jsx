import DashboardLayout from "../components/dashboard/DashboardLayout";
import DashboardCard from "../components/dashboard/DashboardCard";

function DashboardPage() {
  return (
    <DashboardLayout>

      <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">

        <DashboardCard
          title="AI Chat"
          description="Chat with Gemini AI."
        />

        <DashboardCard
          title="Blog Writer"
          description="Generate SEO blogs."
        />

        <DashboardCard
          title="Email Writer"
          description="Professional emails."
        />

        <DashboardCard
          title="Instagram"
          description="Captions & hashtags."
        />

        <DashboardCard
          title="YouTube"
          description="Video scripts."
        />

        <DashboardCard
          title="SEO"
          description="Optimize content."
        />

      </div>

    </DashboardLayout>
  );
}

export default DashboardPage;