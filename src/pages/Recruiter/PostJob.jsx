import React, { useState } from "react";

const PostJob = () => {
  const [form, setForm] = useState({
    title: "Frontend Developer",
    company: "TechNova Solutions",
    location: "Bangalore, India",
    description:
      "We are looking for a passionate Frontend Developer experienced in React.js and Tailwind CSS. You will be responsible for implementing UI designs and improving user experience.",
    type: "Full-time",
  });

  const handleChange = (e) => setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));

  const handleSubmit = (e) => {
    e.preventDefault();
    // In a real app, this would call an API endpoint
    alert(`✅ Job posted successfully!\n\nTitle: ${form.title}\nCompany: ${form.company}`);
  };

  return (
    <div className="bg-white p-6 rounded-2xl shadow-md border border-gray-100">
      <h3 className="text-2xl font-semibold mb-5 text-gray-800">Post a New Job</h3>
      <form className="space-y-4" onSubmit={handleSubmit}>
        {/* Job Title */}
        <div>
          <label className="block text-sm font-medium text-gray-600 mb-1">Job Title</label>
          <input
            name="title"
            value={form.title}
            onChange={handleChange}
            placeholder="Enter job title"
            className="w-full p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
            required
          />
        </div>

        {/* Company */}
        <div>
          <label className="block text-sm font-medium text-gray-600 mb-1">Company Name</label>
          <input
            name="company"
            value={form.company}
            onChange={handleChange}
            placeholder="Enter company name"
            className="w-full p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
            required
          />
        </div>

        {/* Location */}
        <div>
          <label className="block text-sm font-medium text-gray-600 mb-1">Location</label>
          <input
            name="location"
            value={form.location}
            onChange={handleChange}
            placeholder="Enter location"
            className="w-full p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
          />
        </div>

        {/* Job Type */}
        <div>
          <label className="block text-sm font-medium text-gray-600 mb-1">Job Type</label>
          <select
            name="type"
            value={form.type}
            onChange={handleChange}
            className="w-full p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
          >
            <option>Full-time</option>
            <option>Part-time</option>
            <option>Contract</option>
            <option>Internship</option>
            <option>Remote</option>
          </select>
        </div>

        {/* Description */}
        <div>
          <label className="block text-sm font-medium text-gray-600 mb-1">Job Description</label>
          <textarea
            name="description"
            value={form.description}
            onChange={handleChange}
            rows="5"
            placeholder="Enter job details..."
            className="w-full p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
          />
        </div>

        {/* Submit Button */}
        <div className="flex justify-end">
          <button
            type="submit"
            className="px-6 py-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg transition duration-200"
          >
            Post Job
          </button>
        </div>
      </form>
    </div>
  );
};

export default PostJob;
