import React from "react";

const Experience = () => {
  const experienceData = [
    {
      title: "Web Developer Intern",
      company: "NJ Group",
      duration: "Jan 2023 – april 2025",
      color: "border-indigo-500",
      responsibilities: [
        "Developed and maintained internal web applications.",
        "Worked with Java, Spring Boot, and React.js.",
        "Assisted in bug fixing, deployment, and documentation.",
      ],
    },
    {
      title: "Freelance Web Developer",
      company: "Self-employed",
      duration: "Aug 2023 – Present",
      color: "border-yellow-500",
      responsibilities: [
        "Created full-stack web applications using MERN stack.",
        "Built real-time chat app with file sharing, voice/video calls using Socket.io.",
        "Working on admin dashboards, APIs, and UI/UX design.",
      ],
    },
  ];

  return (
    <section className="max-w-3xl mx-auto py-16 px-4 h-full">
      <h2 className="text-3xl font-bold text-gray-800 mb-10 dark:text-white">💼 Experience</h2>
      <div className="space-y-8">
        {experienceData.map((exp, index) => (
          <div key={index} className={`border-l-4 ${exp.color} pl-6`}>
            <h3 className="text-xl font-semibold text-gray-700  dark:text-white">{exp.title}</h3>
            <p className="text-gray-600 dark:text-white">{exp.company}</p>
            <p className="text-sm text-gray-500 dark:text-white">{exp.duration}</p>
            <ul className="list-disc pl-5 mt-2 text-gray-600 text-sm space-y-1 dark:text-white">
              {exp.responsibilities.map((task, i) => (
                <li key={i}>{task}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Experience;
