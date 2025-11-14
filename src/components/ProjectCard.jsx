const ProjectCard = ({ project }) => {
  return (
    <div
      className="p-4 bg-zinc-800 rounded-md hover:scale-[1.02] transition-transform"
      data-aos="fade-up"
      data-aos-duration="1000"
      data-aos-delay={project.delay || "0"}
      data-aos-once="true"
    >
      <img
        src={project.gambar}
        alt={project.nama}
        loading="lazy"
        className="rounded-md mb-4 w-full h-48 object-cover"
      />

      <h3 className="text-2xl font-bold my-4">{project.nama}</h3>
      <p className="text-base/loose mb-4 opacity-75">{project.desk}</p>

      <div className="flex flex-wrap gap-2 mb-4">
        {project.tools.map((tool, i) => (
          <span
            key={i}
            className="py-1 px-3 border border-zinc-600 rounded-md font-semibold text-sm"
          >
            {tool}
          </span>
        ))}
      </div>

      <a
        href={project.link}
        className="text-pink-400 underline text-sm"
        target="_blank"
      >
        See Project
      </a>
    </div>
  );
};

export default ProjectCard;
