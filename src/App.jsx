import { useState } from "react";

export default function App() {
  const [pdfId, setPdfId] = useState(null);
  const [pdfFile, setPdfFile] = useState(null);
  const [signedURL, setSignedURL] = useState("");

  const [fields] = useState([
    {
      type: "signature",
      page: 0,
      leftPct: 0.2,
      topPct: 0.3,
      wPct: 0.4,
      hPct: 0.15,
    },
  ]);

  const uploadPdf = async () => {
    if (!pdfFile) {
      alert("Upload a PDF first");
      return;
    }

    const formData = new FormData();
    formData.append("pdf", pdfFile);

    const res = await fetch("http://localhost:4000/upload-pdf", {
      method: "POST",
      body: formData,
    });

    const data = await res.json();
    setPdfId(data.pdfId);
  };

  const signDocument = async () => {
    const payload = {
      pdfId,
      signatureBase64:
        "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mP8/5+hHgAHggJ/lLkKDQAAAABJRU5ErkJggg==",
      fields,
    };

    const res = await fetch("http://localhost:4000/sign-pdf", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });

    const data = await res.json();
    setSignedURL(data.signedUrl);
  };

  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center p-6">
      <div className="bg-white shadow-xl rounded-xl p-8 w-full max-w-lg">

        <h1 className="text-2xl font-bold text-gray-800 mb-6 text-center">
          PDF Upload
        </h1>

        {/* UPLOAD SECTION */}
        <label className="block mb-3 font-medium text-gray-700">
          Upload PDF Document
        </label>

        <input
          type="file"
          accept="application/pdf"
          onChange={(e) => setPdfFile(e.target.files[0])}
          className="w-full mb-4 border border-gray-300 p-3 rounded-lg"
        />

        <button
          onClick={uploadPdf}
          className="w-full bg-green-600 text-white py-3 rounded-lg font-semibold hover:bg-green-700 transition"
        >
          Upload PDF
        </button>

        {pdfId && (
          <p className="mt-3 text-sm text-green-700 font-medium">
            ✔ PDF Uploaded Successfully  
            <br />
            <span className="text-gray-800">PDF ID:</span> {pdfId}
          </p>
        )}

        {/* SIGN PDF BUTTON */}
        <button
          disabled={!pdfId}
          onClick={signDocument}
          className={`w-full mt-5 py-3 rounded-lg font-semibold transition
            ${pdfId ? "bg-blue-600 hover:bg-blue-700 text-white" : "bg-gray-400 text-gray-200 cursor-not-allowed"}
          `}
        >
          Sign PDF
        </button>

        {/* SIGNED PDF URL */}
        {signedURL && (
          <div className="mt-5 p-4 bg-blue-50 border border-blue-200 rounded-lg">
            <p className="font-medium mb-2 text-blue-700">Signed PDF Ready:</p>
            <a
              href={signedURL}
              target="_blank"
              className="text-blue-600 underline break-all"
            >
              {signedURL}
            </a>
          </div>
        )}
      </div>
    </div>
  );
}
