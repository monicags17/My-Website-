// const ToolCard = ({ tool }) => {
//   return (
//     <div
//       className="flex items-center gap-2 p-3 border border-zinc-600 rounded-md hover:bg-zinc-800 group transition-colors cursor-pointer"
//       data-aos="fade-up"
//       data-aos-duration="1000"
//       data-aos-delay={tool.dad || "0"}
//       data-aos-once="true"
//     >
//       <img
//         src={tool.gambar}
//         alt={`${tool.nama} Icon`}
//         className="w-14 bg-zinc-800 p-1 group-hover:bg-zinc-900 transition-colors"
//         loading="lazy"
//       />
//       <div>
//         <h4 className="font-bold">{tool.nama}</h4>
//         <p className="opacity-50 text-sm">{tool.ket}</p>
//       </div>
//     </div>
//   );
// };

// export default ToolCard;

const ToolCard = ({ name, icon }) => {
  return (
    <div
      className="flex flex-col items-center bg-gray-900 p-5 rounded-xl border border-gray-800 hover:border-pink-500 transition"
      data-aos="fade-up"
      data-aos-duration="1000"
      data-aos-once="true"
    >
      <img src={icon} alt={name} className="w-12 h-12 mb-3" />
      <p className="text-sm text-gray-300">{name}</p>
    </div>
  );
};

export default ToolCard;
