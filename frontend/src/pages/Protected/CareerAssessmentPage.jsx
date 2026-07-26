import React, { useState } from "react";

function CareerAssessmentPage() {
  const [formData, setFormData] = useState({
    name: "",
    degree: "",
    graduationYear: "",
    skills: "",
    interest: "",
    dreamCompany: "",
    experience: "",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log(formData);
    alert("Career Assessment Submitted Successfully!");
  };

  return (
    <div className="max-w-4xl mx-auto p-8">
      <h1 className="text-4xl font-bold mb-2">
        Career Assessment
      </h1>

      <p className="text-gray-500 mb-8">
        Fill in your details to generate your personalized AI Career Roadmap.
      </p>

      <form
        onSubmit={handleSubmit}
        className="bg-white shadow-lg rounded-2xl p-8 space-y-6"
      >
        <div>
          <label className="font-medium">Full Name</label>
          <input
            type="text"
            name="name"
            onChange={handleChange}
            className="w-full border rounded-lg p-3 mt-2"
            placeholder="Enter your name"
          />
        </div>

        <div>
          <label className="font-medium">Degree</label>
          <input
            type="text"
            name="degree"
            onChange={handleChange}
            className="w-full border rounded-lg p-3 mt-2"
            placeholder="B.Tech / BCA / MCA"
          />
        </div>

        <div>
          <label className="font-medium">Graduation Year</label>
          <input
            type="number"
            name="graduationYear"
            onChange={handleChange}
            className="w-full border rounded-lg p-3 mt-2"
            placeholder="2027"
          />
        </div>

        <div>
          <label className="font-medium">Skills</label>
          <input
            type="text"
            name="skills"
            onChange={handleChange}
            className="w-full border rounded-lg p-3 mt-2"
            placeholder="React, Node.js, MongoDB"
          />
        </div>

        <div>
          <label className="font-medium">Interest</label>
          <select
            name="interest"
            onChange={handleChange}
            className="w-full border rounded-lg p-3 mt-2"
          >
            <option value="">Select</option>
            <option>Frontend</option>
            <option>Backend</option>
            <option>Full Stack</option>
            <option>AI / ML</option>
            <option>Cyber Security</option>
          </select>
        </div>

        <div>
          <label className="font-medium">Dream Company</label>
          <input
            type="text"
            name="dreamCompany"
            onChange={handleChange}
            className="w-full border rounded-lg p-3 mt-2"
            placeholder="Google"
          />
        </div>

        <div>
          <label className="font-medium">Experience Level</label>
          <select
            name="experience"
            onChange={handleChange}
            className="w-full border rounded-lg p-3 mt-2"
          >
            <option value="">Select</option>
            <option>Beginner</option>
            <option>Intermediate</option>
            <option>Advanced</option>
          </select>
        </div>

        <button
          type="submit"
          className="w-full bg-indigo-600 text-white py-3 rounded-xl hover:bg-indigo-700 transition"
        >
          Generate My Career Roadmap
        </button>
      </form>
    </div>
  );
}

export default CareerAssessmentPage;