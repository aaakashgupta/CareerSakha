import { useState } from "react";
import { Link } from "react-router-dom";

const companies = [
  {
    name: "Google",
    slug: "google",
    logo: "https://logo.clearbit.com/google.com",
    package: "₹60+ LPA",
    difficulty: "Hard",
  },
  {
    name: "Microsoft",
    slug: "microsoft",
    logo: "https://logo.clearbit.com/microsoft.com",
    package: "₹45+ LPA",
    difficulty: "Medium-Hard",
  },
  {
    name: "Amazon",
    slug: "amazon",
    logo: "https://logo.clearbit.com/amazon.com",
    package: "₹40+ LPA",
    difficulty: "Medium",
  },
  {
    name: "Apple",
    slug: "apple",
    logo: "https://logo.clearbit.com/apple.com",
    package: "₹50+ LPA",
    difficulty: "Hard",
  },
  {
    name: "Meta",
    slug: "meta",
    logo: "https://logo.clearbit.com/meta.com",
    package: "₹55+ LPA",
    difficulty: "Hard",
  },
  {
    name: "Adobe",
    slug: "adobe",
    logo: "https://logo.clearbit.com/adobe.com",
    package: "₹45+ LPA",
    difficulty: "Medium-Hard",
  },
  {
    name: "Oracle",
    slug: "oracle",
    logo: "https://logo.clearbit.com/oracle.com",
    package: "₹30+ LPA",
    difficulty: "Medium",
  },
  {
    name: "Deloitte",
    slug: "deloitte",
    logo: "https://logo.clearbit.com/deloitte.com",
    package: "₹8–18 LPA",
    difficulty: "Medium",
  },
  {
    name: "TCS",
    slug: "tcs",
    logo: "https://logo.clearbit.com/tcs.com",
    package: "₹3.5–9 LPA",
    difficulty: "Easy",
  },
  {
    name: "Infosys",
    slug: "infosys",
    logo: "https://logo.clearbit.com/infosys.com",
    package: "₹4–10 LPA",
    difficulty: "Easy",
  },
];

const CompanyHub = () => {
  const [search, setSearch] = useState("");
  const [difficulty, setDifficulty] = useState("All");

  const filteredCompanies = companies.filter((company) => {
    const searchMatch = company.name
      .toLowerCase()
      .includes(search.toLowerCase());

    const difficultyMatch =
      difficulty === "All" ||
      company.difficulty.includes(difficulty);

    return searchMatch && difficultyMatch;
  });

  return (
    <div className="min-h-screen bg-gray-100 p-8">

      <h1 className="text-4xl font-bold text-center mb-8">
        Company Hub
      </h1>

      <div className="bg-white rounded-2xl shadow-lg p-6 mb-8">

        <div className="grid md:grid-cols-3 gap-4">

          <input
            type="text"
            placeholder="🔍 Search Company..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="border rounded-xl p-3 outline-none"
          />

          <select
            value={difficulty}
            onChange={(e) => setDifficulty(e.target.value)}
            className="border rounded-xl p-3"
          >
            <option>All</option>
            <option>Easy</option>
            <option>Medium</option>
            <option>Hard</option>
          </select>

          <div className="bg-blue-600 text-white rounded-xl flex items-center justify-center text-xl font-bold">
            Total Companies : {filteredCompanies.length}
          </div>

        </div>

      </div>
<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">

  {filteredCompanies.map((company) => (
    <div
      key={company.slug}
      className="bg-white rounded-2xl shadow-lg p-6 text-center hover:shadow-2xl hover:scale-105 transition-all duration-300"
    >
      <img
        src={company.logo}
        alt={company.name}
        className="w-20 h-20 mx-auto mb-5"
      />

      <h2 className="text-2xl font-bold mb-3">
        {company.name}
      </h2>

      <div className="flex justify-center gap-2 mb-3">
        <span className="bg-green-100 text-green-700 px-3 py-1 rounded-full text-sm font-semibold">
          💰 {company.package}
        </span>

        <span
          className={`px-3 py-1 rounded-full text-sm font-semibold ${
            company.difficulty.includes("Hard")
              ? "bg-red-100 text-red-600"
              : company.difficulty.includes("Medium")
              ? "bg-yellow-100 text-yellow-700"
              : "bg-green-100 text-green-600"
          }`}
        >
          ⭐ {company.difficulty}
        </span>
      </div>

      <Link to={`/dashboard/company/${company.slug}`}>
        <button className="mt-4 w-full bg-blue-600 text-white py-3 rounded-xl hover:bg-blue-700 transition">
          View Details →
        </button>
      </Link>
    </div>
  ))}
  </div>
</div>
  );
};

export default CompanyHub;