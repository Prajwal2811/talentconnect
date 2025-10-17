import React from "react";

const JobCard = ({ job, onApply }) => {
  return (
    <div className="bg-white p-4 rounded-lg shadow-sm">
      <div className="flex justify-between items-start">
        <div>
          <h4 className="text-lg font-semibold">{job.title}</h4>
          <p className="text-sm text-gray-500">{job.company} • {job.location}</p>
        </div>
        <div className="text-sm text-gray-400">{job.postedAt || "2d ago"}</div>
      </div>

      <p className="mt-3 text-sm text-gray-700">{(job.description || "").slice(0, 120)}...</p>

      <div className="mt-4 flex items-center justify-between">
        <div className="text-xs text-gray-500">{job.type || "Full-time"}</div>
        <button onClick={() => onApply && onApply(job)} className="px-3 py-1 rounded bg-indigo-600 text-white text-sm">
          Apply
        </button>
      </div>
    </div>
  );
};

export default JobCard;
