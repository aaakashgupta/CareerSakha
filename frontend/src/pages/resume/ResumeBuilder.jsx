
import { useEffect, useRef, useState } from "react";
import { useReactToPrint } from "react-to-print";
import {
  Save,
  Trash2,
  Download,
  CheckCircle2,
  FileText,
  Sparkles,
  Eye,
  ShieldCheck,
  RotateCcw,
  LayoutTemplate,
} from "lucide-react";

import ResumeForm from "./ResumeForm";
import ResumePreview from "./ResumePreview";
import resumeData from "@/data/resumeData";
import "./resume.css";

const STORAGE_KEY = "careerSakhaResume";
const TEMPLATE_KEY = "careerSakhaResumeTemplate";

const templates = [
  {
    id: "modern",
    name: "Modern",
    description: "Professional design",
    color: "from-indigo-500 to-violet-600",
  },
  {
    id: "ats",
    name: "ATS Friendly",
    description: "Simple and readable",
    color: "from-emerald-500 to-teal-600",
  },
  {
    id: "minimal",
    name: "Minimal",
    description: "Clean and elegant",
    color: "from-slate-500 to-slate-700",
  },
];

const ResumeBuilder = () => {
  const [data, setData] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      return saved ? JSON.parse(saved) : resumeData;
    } catch {
      return resumeData;
    }
  });

  const [template, setTemplate] = useState(() => {
    return localStorage.getItem(TEMPLATE_KEY) || "modern";
  });

  const [saved, setSaved] = useState(false);
  const [showClear, setShowClear] = useState(false);
  const [lastSaved, setLastSaved] = useState(null);

  const resumeRef = useRef(null);

  const handlePrint = useReactToPrint({
    contentRef: resumeRef,
    documentTitle: "CareerSakha-Professional-Resume",
  });

  // Auto save resume
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
    } catch (error) {
      console.error("Resume auto-save failed:", error);
    }
  }, [data]);

  // Save selected template
  useEffect(() => {
    localStorage.setItem(TEMPLATE_KEY, template);
  }, [template]);

  const handleSave = () => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
      localStorage.setItem(TEMPLATE_KEY, template);
      setSaved(true);
      setLastSaved(new Date());

      setTimeout(() => setSaved(false), 2500);
    } catch (error) {
      console.error("Resume save failed:", error);
      alert("Unable to save resume. Your browser storage may be full.");
    }
  };

  const handleClear = () => {
    localStorage.removeItem(STORAGE_KEY);
    localStorage.removeItem(TEMPLATE_KEY);

    setData(resumeData);
    setTemplate("modern");
    setSaved(false);
    setLastSaved(null);
    setShowClear(false);
  };

  return (
    <div className="min-h-screen bg-slate-50 px-4 py-6 text-slate-900 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-[1600px] space-y-7">

        {/* Header */}
        <section className="flex flex-col justify-between gap-5 lg:flex-row lg:items-center">
          <div>
            <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-indigo-100 bg-indigo-50 px-3 py-1.5 text-xs font-bold tracking-wide text-indigo-700">
              <Sparkles size={14} />
              CAREERSAKHA RESUME STUDIO
            </div>

            <h1 className="text-3xl font-extrabold tracking-tight sm:text-4xl">
              Build Your Professional Resume
            </h1>

            <p className="mt-2 max-w-2xl text-sm leading-6 text-slate-500 sm:text-base">
              Create, customize and download a professional resume
              that presents your skills and experience clearly.
            </p>
          </div>

          <div className="flex flex-wrap gap-3">
            <button
              type="button"
              onClick={() => setShowClear(true)}
              className="inline-flex items-center gap-2 rounded-xl border border-red-200 bg-white px-4 py-3 text-sm font-semibold text-red-600 transition hover:bg-red-50"
            >
              <Trash2 size={17} />
              Clear
            </button>

            <button
              type="button"
              onClick={handleSave}
              className="inline-flex items-center gap-2 rounded-xl bg-indigo-600 px-5 py-3 text-sm font-bold text-white shadow-lg shadow-indigo-600/20 transition hover:bg-indigo-700"
            >
              {saved ? (
                <>
                  <CheckCircle2 size={17} />
                  Saved
                </>
              ) : (
                <>
                  <Save size={17} />
                  Save Resume
                </>
              )}
            </button>
          </div>
        </section>

        {/* Status Cards */}
        <section className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          <div className="flex items-center gap-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
            <div className="rounded-xl bg-indigo-50 p-3 text-indigo-600">
              <FileText size={23} />
            </div>
            <div>
              <p className="text-sm font-bold">Resume Builder</p>
              <p className="mt-1 text-xs text-slate-500">
                Edit your professional details
              </p>
            </div>
          </div>

          <div className="flex items-center gap-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
            <div className="rounded-xl bg-emerald-50 p-3 text-emerald-600">
              <ShieldCheck size={23} />
            </div>
            <div>
              <p className="text-sm font-bold">ATS Template</p>
              <p className="mt-1 text-xs text-slate-500">
                Choose a simple readable layout
              </p>
            </div>
          </div>

          <div className="flex items-center gap-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:col-span-2 lg:col-span-1">
            <div className="rounded-xl bg-violet-50 p-3 text-violet-600">
              <CheckCircle2 size={23} />
            </div>
            <div>
              <p className="text-sm font-bold">
                {saved ? "Saved successfully" : "Auto-save enabled"}
              </p>
              <p className="mt-1 text-xs text-slate-500">
                {lastSaved
                  ? `Last saved at ${lastSaved.toLocaleTimeString()}`
                  : "Your changes are stored on this device"}
              </p>
            </div>
          </div>
        </section>

        {/* Main Workspace */}
        <section className="grid items-start gap-6 xl:grid-cols-2">

          {/* Form */}
          <div className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm">
            <div className="border-b border-slate-100 p-5 sm:p-6">
              <div className="flex items-center gap-3">
                <div className="rounded-xl bg-indigo-50 p-3 text-indigo-600">
                  <FileText size={22} />
                </div>

                <div>
                  <h2 className="text-xl font-bold">Resume Information</h2>
                  <p className="mt-1 text-sm text-slate-500">
                    Add and update your details below.
                  </p>
                </div>
              </div>
            </div>

            <div className="max-h-none p-5 sm:p-6 xl:max-h-[1050px] xl:overflow-y-auto">
              <ResumeForm data={data} setData={setData} />
            </div>
          </div>

          {/* Preview */}
          <div className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm xl:sticky xl:top-5">
            <div className="border-b border-slate-100 p-5 sm:p-6">
              <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
                <div className="flex items-center gap-3">
                  <div className="rounded-xl bg-violet-50 p-3 text-violet-600">
                    <Eye size={22} />
                  </div>

                  <div>
                    <h2 className="text-xl font-bold">Live Preview</h2>
                    <p className="mt-1 text-sm text-slate-500">
                      Preview your resume before downloading.
                    </p>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={handlePrint}
                  className="inline-flex items-center justify-center gap-2 rounded-xl bg-emerald-600 px-5 py-3 text-sm font-bold text-white shadow-md transition hover:bg-emerald-700"
                >
                  <Download size={17} />
                  Download PDF
                </button>
              </div>
            </div>

            {/* Template Selector */}
            <div className="border-b border-slate-100 p-5 sm:p-6">
              <div className="mb-4 flex items-center gap-2">
                <LayoutTemplate size={18} className="text-indigo-600" />
                <h3 className="text-sm font-bold">Choose Your Template</h3>
              </div>

              <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                {templates.map((item) => (
                  <button
                    type="button"
                    key={item.id}
                    onClick={() => setTemplate(item.id)}
                    className={`rounded-2xl border p-3 text-left transition ${
                      template === item.id
                        ? "border-indigo-500 bg-indigo-50 ring-2 ring-indigo-100"
                        : "border-slate-200 bg-white hover:border-indigo-200"
                    }`}
                  >
                    <div
                      className={`mb-3 h-2 rounded-full bg-gradient-to-r ${item.color}`}
                    />
                    <p className="text-sm font-bold">{item.name}</p>
                    <p className="mt-1 text-xs text-slate-500">
                      {item.description}
                    </p>

                    {template === item.id && (
                      <div className="mt-2 flex items-center gap-1 text-xs font-bold text-indigo-600">
                        <CheckCircle2 size={14} />
                        Selected
                      </div>
                    )}
                  </button>
                ))}
              </div>
            </div>

            {/* Printable Resume */}
            <div className="bg-slate-100 p-3 sm:p-5">
              <div className="mb-3 flex items-center justify-between">
                <span className="text-xs font-bold uppercase tracking-wider text-slate-500">
                  Document Preview
                </span>
                <span className="rounded-full bg-white px-3 py-1 text-xs font-semibold text-slate-500">
                  {template.toUpperCase()}
                </span>
              </div>

              <div className="overflow-x-auto rounded-lg shadow-lg">
                <div
                  ref={resumeRef}
                  className="mx-auto min-h-[500px] w-full min-w-[320px] max-w-[794px] bg-white"
                >
                  <ResumePreview data={data} template={template} />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Guidance */}
        <section className="rounded-2xl border border-indigo-100 bg-gradient-to-r from-indigo-50 to-violet-50 p-5 sm:p-6">
          <div className="flex items-start gap-3">
            <div className="rounded-xl bg-white p-3 text-indigo-600 shadow-sm">
              <Sparkles size={21} />
            </div>

            <div>
              <h3 className="font-bold text-slate-900">
                Make your resume stand out
              </h3>
              <p className="mt-1 max-w-3xl text-sm leading-6 text-slate-600">
                Use clear project descriptions, relevant technical skills
                and accurate achievements. Keep your information truthful
                and customize your resume for the role you are applying to.
              </p>
            </div>
          </div>
        </section>

        {/* Clear Confirmation */}
        {showClear && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center bg-slate-950/50 p-4">
            <div className="w-full max-w-md rounded-3xl bg-white p-6 shadow-2xl">
              <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-2xl bg-red-50 text-red-600">
                <RotateCcw size={22} />
              </div>

              <h3 className="text-xl font-bold">Clear your resume?</h3>
              <p className="mt-2 text-sm leading-6 text-slate-500">
                This will remove your saved resume from this browser
                and restore the default sample data.
              </p>

              <div className="mt-6 flex gap-3">
                <button
                  type="button"
                  onClick={() => setShowClear(false)}
                  className="flex-1 rounded-xl border border-slate-200 px-4 py-3 text-sm font-bold text-slate-700 hover:bg-slate-50"
                >
                  Cancel
                </button>

                <button
                  type="button"
                  onClick={handleClear}
                  className="flex-1 rounded-xl bg-red-600 px-4 py-3 text-sm font-bold text-white hover:bg-red-700"
                >
                  Clear Resume
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default ResumeBuilder;
