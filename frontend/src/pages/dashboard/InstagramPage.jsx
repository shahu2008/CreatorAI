import AIToolPage from "../../components/tools/AIToolPage";

function InstagramPage() {
  return (
    <AIToolPage
      pageTitle="Instagram Generator"
      endpoint="/ai/instagram"
      inputLabel="Post Topic"
      placeholder="Example: Luxury perfume launch"
      buttonText="Generate Caption"
      outputTitle="Instagram Caption"
    />
  );
}

export default InstagramPage;