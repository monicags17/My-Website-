import ProjectCard from "./ProjectCard";
import projectsData from "./projectsData";

const Projects = () => {
  return (
    <div className="proyek mt-32 py-10" id="proyek">
      <h1 className="text-center text-4xl font-bold mb-2">My Experience</h1>
      <p className="text-center opacity-50">
        These are the experiences and projects I have done.
      </p>

      <div className="proyek-box mt-14 grid lg:grid-cols-3 sm:grid-cols-2 grid-cols-1 gap-4">
        {projectsData.map((proyek) => (
          <ProjectCard key={proyek.id} project={proyek} />
        ))}
      </div>
    </div>
  );
};

export default Projects;
