import AIToolPage from "../../components/tools/AIToolPage";

function BlogPage() {
  return (
    <AIToolPage
      pageTitle="Blog Writer"
      endpoint="/ai/blog"
      inputLabel="Blog Topic"
      placeholder="Enter a blog topic..."
      buttonText="Generate Blog"
      outputTitle="Generated Blog"
    />
  );
}

export default BlogPage;