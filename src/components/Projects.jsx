// import ProjectCard from "./ProjectCard";
// import projectsData from "./projectsData";

// const Projects = () => {
//   return (
//     <div className="proyek mt-32 py-10" id="proyek">
//       <h1 className="text-center text-4xl font-bold mb-2">My Experience</h1>
//       <p className="text-center opacity-50">
//         These are the experiences and projects I have done.
//       </p>

//       <div className="proyek-box mt-14 grid lg:grid-cols-3 sm:grid-cols-2 grid-cols-1 gap-4">
//         {projectsData.map((proyek) => (
//           <ProjectCard key={proyek.id} project={proyek} />
//         ))}
//       </div>
//     </div>
//   );
// };

// export default Projects;

import { useEffect, useState } from "react";
import ProjectCard from "./ProjectCard";

const Projects = () => {
  const [projects, setProjects] = useState([]);

  useEffect(() => {
    fetch("/db.json")
      .then((res) => res.json())
      .then((data) => setProjects(data.projects));
  }, []);

  return (
    <div
      className="py-20"
      data-aos="fade-up"
      data-aos-duration="1000"
      data-aos-once="true"
    >
      <h2 className="text-3xl font-bold mb-10">My Experience</h2>

      <div
        className="grid md:grid-cols-2 lg:grid-cols-3 gap-8"
        data-aos="fade-up"
        data-aos-duration="1000"
        data-aos-once="true"
      >
        {projects.map((p, index) => (
          <ProjectCard
            key={index}
            image={p.image}
            name={p.name}
            description={p.description}
            link={p.link}
          />
        ))}
      </div>
    </div>
  );
};

export default Projects;
