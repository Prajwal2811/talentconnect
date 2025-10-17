import React from "react";
import AppliedJobs from "./AppliedJobs";

const Dashboard = () => {
  return (
    <div className="max-w-7xl mx-auto p-6">
      {/* Header / Hero Section */}
      <div className="bg-gradient-to-r from-indigo-600 to-purple-600 text-white rounded-2xl p-8 shadow-lg mb-8">
        <h2 className="text-3xl font-bold mb-2">Welcome back, Prajwal 👋</h2>
        <p className="text-indigo-100">
          Here’s an overview of your job applications and recommendations.
        </p>
      </div>

      {/* Quick Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mb-10">
        <div className="bg-white p-5 rounded-xl shadow text-center border border-gray-100">
          <h3 className="text-2xl font-bold text-indigo-600">12</h3>
          <p className="text-gray-500 text-sm">Applied Jobs</p>
        </div>
        <div className="bg-white p-5 rounded-xl shadow text-center border border-gray-100">
          <h3 className="text-2xl font-bold text-green-600">4</h3>
          <p className="text-gray-500 text-sm">Shortlisted</p>
        </div>
        <div className="bg-white p-5 rounded-xl shadow text-center border border-gray-100">
          <h3 className="text-2xl font-bold text-yellow-600">2</h3>
          <p className="text-gray-500 text-sm">Interviews Scheduled</p>
        </div>
      </div>

      {/* Applied Jobs Section */}
      <section className="mb-10">
        <div className="flex justify-between items-center mb-4">
          <h3 className="text-xl font-semibold text-gray-800">
            Your Applied Jobs
          </h3>
          <button className="text-sm text-indigo-600 hover:text-indigo-800">
            View All →
          </button>
        </div>
        <AppliedJobs />
      </section>

      {/* Recommended Jobs Section */}
      <section>
        <div className="flex justify-between items-center mb-4">
          <h3 className="text-xl font-semibold text-gray-800">
            Recommended for You
          </h3>
          <button className="text-sm text-indigo-600 hover:text-indigo-800">
            See More →
          </button>
        </div>

        <div className="grid md:grid-cols-3 sm:grid-cols-2 gap-6">
          {[
            {
              id: 1,
              title: "Frontend Engineer",
              company: "TechNova",
              location: "Remote",
              salary: "₹10 - ₹14 LPA"
            },
            {
              id: 2,
              title: "UI/UX Designer",
              company: "PixelCraft",
              location: "Pune, India",
              salary: "₹8 - ₹11 LPA"
            },
            {
              id: 3,
              title: "React Native Developer",
              company: "Appify",
              location: "Bengaluru, India",
              salary: "₹9 - ₹13 LPA"
            }
          ].map((job) => (
            <div
              key={job.id}
              className="border border-gray-200 bg-white rounded-xl p-5 shadow-sm hover:shadow-md transition-all"
            >
              <h4 className="text-lg font-semibold text-gray-800">
                {job.title}
              </h4>
              <p className="text-sm text-gray-500 mb-1">{job.company}</p>
              <p className="text-sm text-gray-500">{job.location}</p>
              <div className="mt-3 flex justify-between items-center">
                <span className="text-sm text-green-600 font-medium">
                  {job.salary}
                </span>
                <button className="px-4 py-1.5 bg-indigo-600 hover:bg-indigo-700 text-white text-sm rounded-lg">
                  Apply
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};

export default Dashboard;
