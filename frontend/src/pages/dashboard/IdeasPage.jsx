import AIToolPage from "../../components/tools/AIToolPage";

function IdeasPage() {
  return (
    <AIToolPage
      pageTitle="Content Ideas"
      endpoint="/ai/ideas"
      inputLabel="Topic"
      placeholder="Example: Artificial Intelligence"
      buttonText="Generate Ideas"
      outputTitle="Generated Ideas"
    />
  );
}

export default IdeasPage;