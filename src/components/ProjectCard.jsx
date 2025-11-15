// const ProjectCard = ({ project }) => {
//   return (
//     <div
//       className="p-4 bg-zinc-800 rounded-md hover:scale-[1.02] transition-transform"
//       data-aos="fade-up"
//       data-aos-duration="1000"
//       data-aos-delay={project.delay || "0"}
//       data-aos-once="true"
//     >
//       <img
//         src={project.gambar}
//         alt={project.nama}
//         loading="lazy"
//         className="rounded-md mb-4 w-full h-48 object-cover"
//       />

//       <h3 className="text-2xl font-bold my-4">{project.nama}</h3>
//       <p className="text-base/loose mb-4 opacity-75">{project.desk}</p>

//       <div className="flex flex-wrap gap-2 mb-4">
//         {project.tools.map((tool, i) => (
//           <span
//             key={i}
//             className="py-1 px-3 border border-zinc-600 rounded-md font-semibold text-sm"
//           >
//             {tool}
//           </span>
//         ))}
//       </div>

//       <a
//         href={project.link}
//         className="text-pink-400 underline text-sm"
//         target="_blank"
//       >
//         See Project
//       </a>
//     </div>
//   );
// };

// export default ProjectCard;

const ProjectCard = ({ image, name, description, link }) => {
  return (
    <div
      className="bg-gray-900 p-5 rounded-xl border border-gray-800 hover:border-pink-500 transition"
      data-aos="fade-up"
      data-aos-duration="1000"
      data-aos-once="true"
    >
      <img src={image} alt={name} className="rounded-lg mb-4" />

      <h3 className="text-xl font-semibold">{name}</h3>

      <p className="text-gray-400 text-sm my-2">{description}</p>

      <a
        href={link}
        target="_blank"
        className="inline-block mt-3 bg-pink-600 px-4 py-2 rounded-lg hover:bg-pink-400 transition"
      >
        Visit Project
      </a>
    </div>
  );
};

export default ProjectCard;
