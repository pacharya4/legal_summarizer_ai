// pages/index.tsx
import React, { useState } from "react";
import axios from "axios";

export default function Home() {
  const [file, setFile] = useState<File | null>(null);
  const [summary, setSummary] = useState("");
  const [loading, setLoading] = useState(false);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const selectedFile = e.target.files?.[0] || null;
    setFile(selectedFile);
    setSummary("");
  };

  const handleSubmit = async () => {
    if (!file) return;

    const formData = new FormData();
    formData.append("file", file);

    try {
      setLoading(true);
      const response = await axios.post(
        "http://127.0.0.1:4000/api/upload",
        formData,
        {
          headers: {
            "Content-Type": "multipart/form-data",
          },
        }
      );

      console.log("📦 Axios response:", response);
      setSummary(
        response.data?.summary || response.data || "No summary returned"
      );
    } catch (error) {
      setSummary("Error uploading file or summarizing content.");
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col items-center justify-center px-4 py-8">
      <h1 className="text-3xl font-bold text-gray-800 mb-6">
        📄 Legal Contract Summarizer
      </h1>

      {/* Upload box */}
      <div className="relative border-2 border-dashed border-gray-300 w-full max-w-md p-6 text-center rounded-lg hover:bg-gray-100 transition duration-200 mb-4">
        <p className="text-gray-600">
          {file
            ? `📄 ${file.name}`
            : "Drag & drop or click to upload a PDF or DOCX"}
        </p>
        <input
          type="file"
          accept=".pdf,.docx"
          onChange={handleFileChange}
          className="opacity-0 w-full h-full absolute inset-0 cursor-pointer"
        />
      </div>

      {/* Submit button */}
      <button
        type="button"
        onClick={handleSubmit}
        disabled={!file || loading}
        className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 disabled:bg-gray-400 transition duration-200"
      >
        {loading ? (
          <div className="w-5 h-5 border-2 border-white border-t-blue-500 rounded-full animate-spin mx-auto" />
        ) : (
          "Upload & Summarize"
        )}
      </button>

      {/* Summary box */}
      {summary && (
        <div className="mt-8 w-full max-w-2xl bg-white p-6 rounded-lg shadow-md border border-gray-200">
          <h2 className="text-lg font-semibold text-gray-800 mb-4">
            📋 Contract Summary
          </h2>
          <div className="text-sm text-gray-700 whitespace-pre-wrap overflow-auto max-h-96">
            {summary}
          </div>
        </div>
      )}
    </div>
  );
}
