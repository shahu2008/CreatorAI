import Button from "../components/ui/Button";

function LandingPage() {
  return (
    <div className="min-h-screen bg-[#09090B] flex flex-col items-center justify-center gap-6">
      <h1 className="text-5xl font-bold text-white">
        Button Component Test
      </h1>

      <div className="flex gap-4">
        <Button>Primary</Button>

        <Button variant="secondary">
          Secondary
        </Button>

        <Button variant="outline">
          Outline
        </Button>
      </div>
    </div>
  );
}

export default LandingPage;