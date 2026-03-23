import chatapp from  "../images/chatapp.png";
import studentmanage from "../images/studentmanage.png";
import event from "../images/event.png";

const Projects = () => {
  const projects = [
    {
      title: "MERN Chat App",
      description: "A real-time one-to-one chat app with Socket.io, file sharing, and upcoming group call features.",
      tech: ["MongoDB", "Express", "React", "Node.js", "Socket.io"],
      link: "https://github.com/kamlesh-prajapat/Chatting-WebApp",
      src: chatapp,   
     },
    {
      title: "Inventory Management System",
      description: "CRUD-based inventory management using Java EE (Servlets + JSP) and MySQL.",
      tech: ["Java", "JSP", "Servlets", "MySQL"],
      link: "#",
      src: {},  
    },
    {
      title: "Event Management System",
      description: "Spring Boot-based REST API backend for managing events.",
      tech: ["Java", "Spring Boot", "MySQL"],
      link: "#",
      src: event,  
    },
    {
      title: "Student Management System",
      description: "Spring Boot-based REST API backend for student management.",
      tech: ["Java", "Spring Boot", "MySQL"],
      link: "https://github.com/kamlesh-prajapat/student-management",
      src: studentmanage,  
    },
  ];

  return (
    <section className="max-w-5xl mx-auto py-16 px-4">
      <h2 className="text-3xl font-bold text-center mb-10">Projects</h2>
      <div className="grid md:grid-cols-2 gap-6">
        {projects.map((project, idx) => (
          
          <div key={idx} className="p-6 border rounded-xl shadow bg-white/10 backdrop-blur">
           <img src={project.src} alt="project image" className="max-w-full h-auto w-3/4 md:w-1/2 lg:w-full" />
            <h3 className="text-xl font-semibold mb-2">{project.title}</h3>
            <p className=" text-gray-800 dark:text-white mb-2">{project.description}</p>
            <p className="text-sm  text-gray-800 dark:text-white">Tech: {project.tech.join(", ")}</p>
            <a href={project.link} className="text-blue-500 hover:underline mt-2 inline-block">View Project</a>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Projects;