import AIToolPage from "../../components/tools/AIToolPage";

function SEOPage() {
  return (
    <AIToolPage
      pageTitle="SEO Optimizer"
      endpoint="/ai/seo"
      inputLabel="Content"
      placeholder="Paste your article or webpage content..."
      buttonText="Optimize SEO"
      outputTitle="SEO Suggestions"
      requestField="content"
    />
  );
}

export default SEOPage;