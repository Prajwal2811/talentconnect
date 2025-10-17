import React from "react";

const AppliedJobs = () => {
  // demo sample applied jobs list (persisting would need a backend)
  const applied = [
    { id: 101, title: "React Developer", company: "Acme Ltd", status: "Pending" },
    { id: 102, title: "Frontend Engineer", company: "ByteCraft", status: "Shortlisted" },
  ];

  return (
    <div className="bg-white p-4 rounded shadow">
      <h3 className="text-lg font-semibold mb-3">Applied Jobs</h3>
      <div className="space-y-3">
        {applied.map((a) => (
          <div key={a.id} className="flex justify-between items-center border p-3 rounded">
            <div>
              <div className="font-medium">{a.title}</div>
              <div className="text-sm text-gray-500">{a.company}</div>
            </div>
            <div className="text-sm">
              <span className={`px-2 py-1 rounded text-white ${a.status === "Shortlisted" ? "bg-green-500" : "bg-yellow-500"}`}>
                {a.status}
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default AppliedJobs;
