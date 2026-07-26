import React from "react";
import {
  Building2,
  ChevronRight,
} from "lucide-react";

const companies = [
  "Google",
  "Microsoft",
  "Amazon",
  "TCS",
  "Infosys",
  "Accenture",
  "Deloitte",
  "Wipro",
];

function CompanyHubPage() {
  return (
    <div className="p-6">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-4xl font-bold">Company Hub</h1>
        <p className="text-muted-foreground mt-2">
          Prepare for your dream company with AI-powered guidance,
          interview resources, aptitude practice, and mock interviews.
        </p>
      </div>

      {/* Company Cards */}
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {companies.map((company) => (
          <div
            key={company}
            className="rounded-xl border p-6 hover:shadow-lg transition-all duration-300 cursor-pointer hover:-translate-y-1"
          >
            <div className="flex items-center justify-between">
              <Building2 className="h-8 w-8 text-indigo-600" />
              <ChevronRight className="h-5 w-5 text-gray-400" />
            </div>

            <h2 className="text-xl font-bold mt-6">
              {company}
            </h2>

            <p className="text-sm text-muted-foreground mt-2">
              Hiring Process, DSA, Aptitude, HR Questions,
              Interview Experience & AI Mock Interview.
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default CompanyHubPage;