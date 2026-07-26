import { useState, useRef } from "react";
import { useReactToPrint } from "react-to-print";
import ResumeForm from "./ResumeForm";
import ResumePreview from "./ResumePreview";
import resumeData from "../../data/resumeData";

const ResumeBuilder = () => {
  const [data, setData] = useState(resumeData);
  const [template, setTemplate] = useState("modern");

  const resumeRef = useRef(null);

  const handlePrint = useReactToPrint({
    contentRef: resumeRef,
    documentTitle: "Resume",
  });

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <h1 className="text-4xl font-bold text-center mb-8">Resume Builder</h1>
      <div className="grid grid-cols-1 xl:grid-cols-2 gap-8 items-start">
        {/* Left Side */}
        <div className="bg-white rounded-xl shadow-lg p-6 xl:h-[90vh] overflow-y-auto">
          <ResumeForm data={data} setData={setData} />
        </div>

        {/* Right Side */}
        <div className="bg-white rounded-xl shadow-lg p-6 xl:h-[90vh] overflow-y-auto sticky top-4">
          {/* Top Buttons */}
          <div className="flex flex-wrap justify-between items-center gap-3 mb-5">
            {/* Template Buttons */}
            <div className="flex gap-2 flex-wrap">
              <button
                onClick={() => setTemplate("modern")}
                className={`px-4 py-2 rounded-lg ${
                  template === "modern"
                    ? "bg-blue-600 text-white"
                    : "bg-gray-200"
                }`}
              >
                Modern
              </button>

              <button
                onClick={() => setTemplate("ats")}
                className={`px-4 py-2 rounded-lg ${
                  template === "ats" ? "bg-blue-600 text-white" : "bg-gray-200"
                }`}
              >
                ATS
              </button>

              <button
                onClick={() => setTemplate("minimal")}
                className={`px-4 py-2 rounded-lg ${
                  template === "minimal"
                    ? "bg-blue-600 text-white"
                    : "bg-gray-200"
                }`}
              >
                Minimal
              </button>
            </div>

            {/* PDF Button */}
            <button
              onClick={handlePrint}
              className="bg-green-600 hover:bg-green-700 text-white px-5 py-2 rounded-lg"
            >
              Download PDF
            </button>
          </div>

          {/* Resume Preview */}
          <div ref={resumeRef}>
            <ResumePreview data={data} template={template} />
          </div>
        </div>
      </div>
    </div>
  );
};

export default ResumeBuilder;
