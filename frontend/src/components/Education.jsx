import React from "react";

const Education = () => {
  const educationData = [
    {
      degree: "Bachelor of Computer Applications (BCA)",
      institute: "Udhana Citizen Commerce College, Udhna,Surat",
      year: "2022 - 2025",
      percentage: "67.53%",
      color: "border-blue-500",
    },
    {
      degree: "Higher Secondary (12th - Commerce Stream)",
      institute: "Rose Bud's School, Dindoli, Surat",
      year: "2020 - 2021",
      percentage: "71.85%",
      color: "border-green-500",
    },
    {
      degree: "Secondary School (10th)",
      institute: "Govt. Senier Secondary School, Nandsha K, Bhilwara, Rajasthan ",
      year: "2018 - 2019",
      percentage: "77.83%",
      color: "border-purple-500",
    },
  ];

  return (
    <section className="max-w-3xl mx-auto py-16 px-4 h-full">
      <h2 className="text-3xl font-bold text-gray-800 mb-10 dark:text-white">🎓 Education</h2>
      <div className="space-y-8">
        {educationData.map((edu, index) => (
          <div key={index} className = {`border-l-4 ${edu.color} pl-6 `}>
            <h3 className="text-xl font-semibold text-gray-700 dark:text-white">{edu.degree}</h3>
            <p className="text-gray-600 dark:text-white">{edu.institute}</p>
            <p className="text-sm text-gray-500 dark:text-white">{edu.percentage}</p>
            <p className="text-sm text-gray-500 dark:text-white">{edu.year}</p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Education;
