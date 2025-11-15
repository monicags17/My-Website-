// import useData from "../hooks/useData";

// const Footer = () => {
//   const currentYear = new Date().getFullYear();
//   const { data } = useData("footer");

//   return (
//     <div className="mt-32 py-4 border-t border-zinc-800">
//       <div className="flex md:flex-row flex-col gap-6 md:gap-0 justify-between items-center">
//         <h1 className="text-2xl font-bold">Portofolio</h1>

//         <div className="flex gap-7">
//           <a href="#beranda" className="hover:text-pink-400 transition-colors">
//             Homepage
//           </a>
//           <a href="#tentang" className="hover:text-pink-400 transition-colors">
//             About
//           </a>
//           <a
//             href="#education"
//             className="hover:text-pink-400 transition-colors"
//           >
//             Education
//           </a>
//           <a href="#proyek" className="hover:text-pink-400 transition-colors">
//             Experience
//           </a>
//         </div>

//         <div className="flex items-center gap-3">
//           <a href="#" className="hover:text-pink-400 transition-colors">
//             <i className="ri-github-fill ri-2x"></i>
//           </a>
//           <a href="#" className="hover:text-pink-400 transition-colors">
//             <i className="ri-instagram-fill ri-2x"></i>
//           </a>
//           <a href="#" className="hover:text-pink-400 transition-colors">
//             <i className="ri-reddit-fill ri-2x"></i>
//           </a>
//           <a href="#" className="hover:text-pink-400 transition-colors">
//             <i className="ri-youtube-fill ri-2x"></i>
//           </a>
//         </div>
//       </div>

//       <div className="text-center mt-6 opacity-50 text-sm">
//         © {currentYear} Monica Sumual. All rights reserved.
//       </div>
//     </div>
//   );
// };

// export default Footer;

// import useData from "../hooks/useData";

// const Footer = () => {
//   const { data } = useData("footer");
//   return <footer className="py-4 text-center">{data?.text}</footer>;
// };

// export default Footer;

import useData from "../hooks/useData";

const Footer = () => {
  const currentYear = new Date().getFullYear();
  const { data } = useData("footer");

  if (!data) return null;

  return (
    <div className="mt-32 py-4 border-t border-zinc-800">
      <div className="flex md:flex-row flex-col gap-6 md:gap-0 justify-between items-center">
        {/* Title */}
        <h1 className="text-2xl ml-20 font-bold text-pink-300">{data.title}</h1>

        {/* Menus */}
        <div className="flex gap-7">
          {data.menus?.map((item, index) => (
            <a
              key={index}
              href={item.link}
              className="hover:text-pink-400 transition-colors"
            >
              {item.name}
            </a>
          ))}
        </div>

        {/* Socials */}
        <div className="flex items-center mr-10 gap-3">
          {data.socials?.map((sosial, index) => (
            <a
              key={index}
              href={sosial.link}
              target="_blank"
              className="hover:text-pink-400 transition-colors"
            >
              <i className={`${sosial.icon} ri-2x`}></i>
            </a>
          ))}
        </div>
      </div>

      <div className="text-center mt-6 opacity-50 text-sm">
        © {currentYear} {data.copyright}. All rights reserved.
      </div>
    </div>
  );
};

export default Footer;
