import { useState } from "react";
import api from "../../services/api";

import DashboardLayout from "../dashboard/DashboardLayout";
import ToolInput from "./ToolInput";
import ToolOutput from "./ToolOutput";

function AIToolPage({
  pageTitle,
  endpoint,
  inputLabel,
  placeholder,
  buttonText,
  outputTitle,
  requestField = "topic",
  responseField = "result",
}) {
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState("");

  async function handleGenerate(value) {
    try {
      setLoading(true);

      const response = await api.post(endpoint, {
        [requestField]: value,
      });

      setResult(response.data[responseField]);
    } catch (error) {
      setResult("Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <DashboardLayout>
      <h1 className="mb-8 text-4xl font-bold text-white">
        {pageTitle}
      </h1>

      <div className="grid gap-8 lg:grid-cols-2">
        <ToolInput
          label={inputLabel}
          placeholder={placeholder}
          buttonText={buttonText}
          loading={loading}
          onSubmit={handleGenerate}
        />

        <ToolOutput
          title={outputTitle}
          result={result}
        />
      </div>
    </DashboardLayout>
  );
}

export default AIToolPage;