import AIToolPage from "../../components/tools/AIToolPage";

function EmailPage() {
  return (
    <AIToolPage
      pageTitle="Email Writer"
      endpoint="/ai/email"
      inputLabel="Email Purpose"
      placeholder="Example: Internship request to Google"
      buttonText="Generate Email"
      outputTitle="Generated Email"
      requestField="purpose"
    />
  );
}

export default EmailPage;