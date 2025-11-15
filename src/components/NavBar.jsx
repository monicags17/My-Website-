// import { useState, useEffect } from "react";

// const NavBar = () => {
//   const [active, setActive] = useState(false);

//   useEffect(() => {
//     const handleScroll = () => {
//       if (window.scrollY > 150) {
//         setActive(true);
//       } else {
//         setActive(false);
//       }
//     };

//     window.addEventListener("scroll", handleScroll);
//     return () => {
//       window.removeEventListener("scroll", handleScroll);
//     };
//   }, []);

//   return (
//     <div className="navbar py-7 flex items-center justify-between">
//       <div className="logo">
//         <h1 className="text-3xl ml-10 font-bold bg-white text-black p-1 md:bg-transparent md:text-white">
//           MY PORTOFOLIO
//         </h1>
//       </div>
//       <ul
//         className={`menu flex items-center mr-10 sm:gap-10 gap-4 md:static fixed left-1/2 -translate-x-1/2 md:-translate-x-0 md:opacity-100 bg-white/30 backdrop-blur-md p-4 rounded-br-2xl rounded-bl-2xl md:bg-transparent transition-all md:transition-none z-40 ${
//           active ? "top-0 opacity-100" : "-top-10 opacity-0"
//         }`}
//       >
//         <li>
//           <a
//             href="#beranda"
//             className="sm:text-lg text-base font-medium hover:text-pink-300 transition-colors"
//           >
//             Homepage
//           </a>
//         </li>
//         <li>
//           <a
//             href="#tentang"
//             className="sm:text-lg text-base font-medium hover:text-pink-300 transition-colors"
//           >
//             About
//           </a>
//         </li>
//         <li>
//           <a
//             href="#education"
//             className="sm:text-lg text-base font-medium hover:text-pink-300 transition-colors"
//           >
//             Education
//           </a>
//         </li>
//         <li>
//           <a
//             href="#proyek"
//             className="sm:text-lg text-base font-medium hover:text-pink-300 transition-colors"
//           >
//             Experience
//           </a>
//         </li>
//         <li>
//           <a
//             href="#kontak"
//             className="sm:text-lg text-base font-medium hover:text-pink-300 transition-colors"
//           >
//             Contact
//           </a>
//         </li>
//       </ul>
//     </div>
//   );
// };

// export default NavBar;

import { useEffect, useState } from "react";

const NavBar = () => {
  const [sticky, setSticky] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setSticky(window.scrollY > 100);
    };

    window.addEventListener("scroll", handleScroll);

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const menu = [
    { name: "Homepage", link: "#beranda" },
    { name: "About", link: "#tentang" },
    { name: "Education", link: "#education" },
    { name: "Experience", link: "#proyek" },
    { name: "Tools", link: "#tools" },
    { name: "Contact", link: "#kontak" },
  ];

  return (
    <nav
      className={`w-full px-6 md:px-20 py-10 transition fixed top-0 z-50 ${
        sticky ? "backdrop-blur-lg bg-black/40 shadow-lg" : ""
      }`}
    >
      <div className="flex justify-between items-center">
        <h1 className="text-2xl font-bold text-pink-300">MY PORTOFOLIO</h1>

        <div className="hidden md:flex gap-6">
          {menu.map((item, index) => (
            <a
              key={index}
              href={item.link}
              className="text-gray-300 hover:text-pink-300 transition"
            >
              {item.name}
            </a>
          ))}
        </div>
      </div>
    </nav>
  );
};

export default NavBar;
