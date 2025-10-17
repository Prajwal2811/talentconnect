import React, { useEffect, useState } from "react";
import JobCard from "../components/JobCard";

const sampleJobs = [
  {
    id: 1,
    title: "React Developer",
    company: "Acme Ltd",
    location: "Bengaluru, India",
    description: "Build modern UIs with React, Tailwind CSS, and REST APIs.",
    postedAt: "2025-10-10",
    type: "Full-time",
    salary: "₹8 - ₹12 LPA"
  },
  {
    id: 2,
    title: "Backend Engineer (Node.js)",
    company: "NeoTech",
    location: "Remote",
    description: "Develop scalable REST APIs using Node.js, Express, and MongoDB.",
    postedAt: "2025-10-09",
    type: "Full-time",
    salary: "₹10 - ₹15 LPA"
  },
  {
    id: 3,
    title: "UI/UX Designer",
    company: "CreativeCo",
    location: "Mumbai, India",
    description: "Design intuitive, user-friendly interfaces for web and mobile apps.",
    postedAt: "2025-10-08",
    type: "Contract",
    salary: "₹6 - ₹9 LPA"
  },
  {
    id: 4,
    title: "Full Stack Developer",
    company: "Techverse Solutions",
    location: "Pune, India",
    description: "Work on both frontend (React) and backend (Node) of web applications.",
    postedAt: "2025-10-07",
    type: "Hybrid",
    salary: "₹12 - ₹18 LPA"
  },
  {
    id: 5,
    title: "DevOps Engineer",
    company: "Cloudify",
    location: "Gurugram, India",
    description: "Automate deployments and manage CI/CD pipelines on AWS.",
    postedAt: "2025-10-06",
    type: "Full-time",
    salary: "₹14 - ₹20 LPA"
  },
  {
    id: 6,
    title: "Data Analyst",
    company: "Insightify",
    location: "Hyderabad, India",
    description: "Analyze business data using Python, SQL, and Power BI dashboards.",
    postedAt: "2025-10-06",
    type: "Full-time",
    salary: "₹7 - ₹11 LPA"
  },
  {
    id: 7,
    title: "Android Developer",
    company: "AppWorks",
    location: "Remote",
    description: "Build and maintain Android apps using Kotlin and Jetpack Compose.",
    postedAt: "2025-10-05",
    type: "Full-time",
    salary: "₹8 - ₹13 LPA"
  },
  {
    id: 8,
    title: "Machine Learning Engineer",
    company: "AIverse",
    location: "Bengaluru, India",
    description: "Develop ML models for recommendation systems and NLP tasks.",
    postedAt: "2025-10-04",
    type: "Full-time",
    salary: "₹15 - ₹22 LPA"
  },
  {
    id: 9,
    title: "Project Manager",
    company: "InnoSoft",
    location: "Pune, India",
    description: "Manage agile teams and ensure timely project delivery.",
    postedAt: "2025-10-03",
    type: "Hybrid",
    salary: "₹18 - ₹25 LPA"
  },
  {
    id: 10,
    title: "Business Analyst",
    company: "FinScope",
    location: "Mumbai, India",
    description: "Work closely with clients to analyze requirements and design solutions.",
    postedAt: "2025-10-02",
    type: "Full-time",
    salary: "₹9 - ₹14 LPA"
  },
  {
    id: 11,
    title: "Python Developer",
    company: "CodeMatrix",
    location: "Chennai, India",
    description: "Develop backend logic using Django/Flask and REST APIs.",
    postedAt: "2025-10-02",
    type: "Full-time",
    salary: "₹8 - ₹12 LPA"
  },
  {
    id: 12,
    title: "Technical Writer",
    company: "DocuTech",
    location: "Remote",
    description: "Write API documentation, guides, and tutorials for developers.",
    postedAt: "2025-10-01",
    type: "Part-time",
    salary: "₹5 - ₹8 LPA"
  }
];

const Home = () => {
  const [jobs, setJobs] = useState([]);

  useEffect(() => {
    // Simulate fetching from backend
    setTimeout(() => setJobs(sampleJobs), 500);
  }, []);

  const handleApply = (job) => {
    alert(`✅ Applied for ${job.title} at ${job.company}`);
  };

  return (
    <div className="max-w-7xl mx-auto p-6">
      {/* Header */}
      <div className="flex justify-between items-center mb-10">
        <div>
          <h1 className="text-4xl font-bold text-gray-800">
            Find Your Dream Job
          </h1>
          <p className="text-gray-600 mt-2">
            Explore curated opportunities and start your next career move.
          </p>
        </div>
      </div>

      {/* Job List */}
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {jobs.map((j) => (
          <JobCard key={j.id} job={j} onApply={handleApply} />
        ))}
      </div>
    </div>
  );
};

export default Home;
