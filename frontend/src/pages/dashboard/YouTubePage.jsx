import AIToolPage from "../../components/tools/AIToolPage";

function YouTubePage() {
  return (
    <AIToolPage
      pageTitle="YouTube Script"
      endpoint="/ai/youtube"
      inputLabel="Video Topic"
      placeholder="Example: How AI is changing software development"
      buttonText="Generate Script"
      outputTitle="YouTube Script"
    />
  );
}

export default YouTubePage;