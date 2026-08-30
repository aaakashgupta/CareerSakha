import { useEffect, useRef, useState } from "react";
import { useReactToPrint } from "react-to-print";

import {
  Save,
  Trash2,
  Download,
  CheckCircle2,
  FileText,
} from "lucide-react";

import ResumeForm from "./ResumeForm";
import ResumePreview from "./ResumePreview";

import resumeData from "@/data/resumeData";

import "./resume.css";

const ResumeBuilder = () => {
  // =====================================================
  // LOAD RESUME DATA
  // =====================================================

  const [data, setData] = useState(() => {
    try {
      const savedResume =
        localStorage.getItem("careerSakhaResume");

      if (savedResume) {
        return JSON.parse(savedResume);
      }

      return resumeData;
    } catch (error) {
      console.error(
        "Error loading saved resume:",
        error
      );

      return resumeData;
    }
  });


  // =====================================================
  // TEMPLATE
  // =====================================================

  const [template, setTemplate] =
    useState("modern");


  // =====================================================
  // SAVE STATUS
  // =====================================================

  const [saved, setSaved] = useState(false);


  // =====================================================
  // RESUME REF
  // =====================================================

  const resumeRef = useRef(null);


  // =====================================================
  // PDF DOWNLOAD
  // =====================================================

  const handlePrint = useReactToPrint({
    contentRef: resumeRef,
    documentTitle: "CareerSakha-Resume",
  });


  // =====================================================
  // SAVE RESUME
  // =====================================================

  const handleSaveResume = () => {
    try {
      localStorage.setItem(
        "careerSakhaResume",
        JSON.stringify(data)
      );

      setSaved(true);

      setTimeout(() => {
        setSaved(false);
      }, 2500);
    } catch (error) {
      console.error(
        "Error saving resume:",
        error
      );
    }
  };


  // =====================================================
  // CLEAR RESUME
  // =====================================================

  const handleClearResume = () => {
    const confirmClear = window.confirm(
      "Are you sure you want to clear your resume?"
    );

    if (!confirmClear) {
      return;
    }

    localStorage.removeItem(
      "careerSakhaResume"
    );

    setData(resumeData);
    setTemplate("modern");
    setSaved(false);
  };


  // =====================================================
  // AUTO SAVE
  // =====================================================

  useEffect(() => {
    try {
      localStorage.setItem(
        "careerSakhaResume",
        JSON.stringify(data)
      );
    } catch (error) {
      console.error(
        "Auto-save failed:",
        error
      );
    }
  }, [data]);


  // =====================================================
  // UI
  // =====================================================

  return (
    <div className="min-h-screen bg-gray-100 p-4 md:p-6">

      {/* =================================================
          PAGE HEADER
      ================================================= */}

      <div className="mx-auto mb-8 max-w-7xl">

        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">

          {/* TITLE */}

          <div>

            <div className="flex items-center gap-3">

              <div className="rounded-xl bg-blue-600 p-3 text-white shadow-md">
                <FileText className="h-6 w-6" />
              </div>

              <div>

                <h1 className="text-3xl font-bold tracking-tight text-gray-900">
                  Resume Builder
                </h1>

                <p className="mt-1 text-sm text-gray-500">
                  Create a professional resume
                  for your career.
                </p>

              </div>

            </div>

          </div>


          {/* HEADER ACTIONS */}

          <div className="flex flex-wrap gap-2">

            {/* SAVE */}

            <button
              type="button"
              onClick={handleSaveResume}
              className="inline-flex items-center gap-2 rounded-xl bg-blue-600 px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-blue-700"
            >

              {saved ? (
                <>
                  <CheckCircle2 className="h-4 w-4" />
                  Saved
                </>
              ) : (
                <>
                  <Save className="h-4 w-4" />
                  Save Resume
                </>
              )}

            </button>


            {/* CLEAR */}

            <button
              type="button"
              onClick={handleClearResume}
              className="inline-flex items-center gap-2 rounded-xl border border-red-200 bg-white px-4 py-2.5 text-sm font-semibold text-red-600 transition hover:bg-red-50"
            >

              <Trash2 className="h-4 w-4" />

              Clear

            </button>

          </div>

        </div>

      </div>


      {/* =================================================
          MAIN BUILDER
      ================================================= */}

      <div className="mx-auto grid max-w-7xl grid-cols-1 items-start gap-8 xl:grid-cols-2">


        {/* =================================================
            LEFT SIDE - FORM
        ================================================= */}

        <div className="rounded-2xl bg-white p-4 shadow-lg md:p-6 xl:h-[calc(100vh-150px)] xl:overflow-y-auto">

          <div className="mb-5">

            <h2 className="text-xl font-bold text-gray-900">
              Build Your Resume
            </h2>

            <p className="mt-1 text-sm text-gray-500">
              Fill in your details. Your resume
              updates automatically.
            </p>

          </div>


          <ResumeForm
            data={data}
            setData={setData}
          />

        </div>


        {/* =================================================
            RIGHT SIDE - PREVIEW
        ================================================= */}

        <div className="rounded-2xl bg-white p-4 shadow-lg md:p-6 xl:sticky xl:top-4 xl:h-[calc(100vh-150px)] xl:overflow-y-auto">


          {/* =================================================
              PREVIEW HEADER
          ================================================= */}

          <div className="mb-5 flex flex-col gap-4 border-b pb-5 sm:flex-row sm:items-center sm:justify-between">

            <div>

              <h2 className="text-xl font-bold text-gray-900">
                Resume Preview
              </h2>

              <p className="mt-1 text-sm text-gray-500">
                Choose a template and download
                your resume.
              </p>

            </div>


            {/* DOWNLOAD */}

            <button
              type="button"
              onClick={handlePrint}
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-green-600 px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-green-700"
            >

              <Download className="h-4 w-4" />

              Download PDF

            </button>

          </div>


          {/* =================================================
              TEMPLATE SELECTOR
          ================================================= */}

          <div className="mb-6">

            <p className="mb-3 text-sm font-semibold text-gray-700">
              Choose Resume Template
            </p>


            <div className="grid grid-cols-1 gap-2 sm:grid-cols-3">

              {/* MODERN */}

              <button
                type="button"
                onClick={() =>
                  setTemplate("modern")
                }
                className={`rounded-xl border px-4 py-3 text-sm font-semibold transition ${
                  template === "modern"
                    ? "border-blue-600 bg-blue-50 text-blue-700 ring-2 ring-blue-100"
                    : "border-gray-200 bg-white text-gray-700 hover:border-blue-300"
                }`}
              >

                <div>
                  Modern
                </div>

                <span className="mt-1 block text-xs font-normal text-gray-500">
                  Professional
                </span>

              </button>


              {/* ATS */}

              <button
                type="button"
                onClick={() =>
                  setTemplate("ats")
                }
                className={`rounded-xl border px-4 py-3 text-sm font-semibold transition ${
                  template === "ats"
                    ? "border-blue-600 bg-blue-50 text-blue-700 ring-2 ring-blue-100"
                    : "border-gray-200 bg-white text-gray-700 hover:border-blue-300"
                }`}
              >

                <div>
                  ATS
                </div>

                <span className="mt-1 block text-xs font-normal text-gray-500">
                  ATS Friendly
                </span>

              </button>


              {/* MINIMAL */}

              <button
                type="button"
                onClick={() =>
                  setTemplate("minimal")
                }
                className={`rounded-xl border px-4 py-3 text-sm font-semibold transition ${
                  template === "minimal"
                    ? "border-blue-600 bg-blue-50 text-blue-700 ring-2 ring-blue-100"
                    : "border-gray-200 bg-white text-gray-700 hover:border-blue-300"
                }`}
              >

                <div>
                  Minimal
                </div>

                <span className="mt-1 block text-xs font-normal text-gray-500">
                  Clean Design
                </span>

              </button>

            </div>

          </div>


          {/* =================================================
              RESUME PREVIEW
              ONLY THIS PART IS PRINTED
          ================================================= */}

          <div className="overflow-x-auto rounded-xl bg-gray-100 p-3 md:p-5">

            <div ref={resumeRef}>

              <ResumePreview
                data={data}
                template={template}
              />

            </div>

          </div>

        </div>

      </div>

    </div>
  );
};

export default ResumeBuilder;