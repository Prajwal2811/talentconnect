import React from "react";
import PostJob from "./PostJob";

const Dashboard = () => {
  return (
    <div className="max-w-6xl mx-auto p-6">
      <h2 className="text-2xl font-bold mb-4">Recruiter Dashboard</h2>
      <p className="text-gray-600 mb-4">Create jobs and manage applicants.</p>

      <PostJob />
    </div>
  );
};

export default Dashboard;
