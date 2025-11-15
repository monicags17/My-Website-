// import DataImage from "../data";

// const Hero = ({ profile }) => {
//   return (
//     <div className="hero grid md:grid-cols-2 ml-15 items-center pt-10 xl:gap-0 gap-6 grid-cols-1">
//       <div className="animate__animated animate__fadeInUp animate__delay-1s">
//         <div className="flex items-center gap-3 mb-6 bg-zinc-800 w-fit p-4 rounded-2xl">
//           <img
//             src={profile?.image || DataImage.HeroImage}
//             alt="Hero Image"
//             className="w-15 rounded-md"
//             loading="lazy"
//           />
//           <q>{profile?.quote || "Guided by grace, fueled by faith."}</q>
//         </div>

//         <h1 className="text-5xl/tight font-bold mb-6">Hi, I'm {"Monica"}</h1>

//         <p className="text-base/loose mb-6 opacity-50">
//           {profile?.bio || "I'm very interested in Frontend and UI/UX Design."}
//         </p>

//         <div className="flex items-center sm:gap-4 gap-2">
//           <a
//             href={profile?.cv || "#"}
//             className="bg-pink-400 p-4 rounded-2xl hover:bg-pink-600"
//           >
//             Download CV <i className="ri-download-line ri-lg"></i>
//           </a>
//           <a
//             href="#proyek"
//             className="bg-zinc-700 p-4 rounded-2xl hover:bg-zinc-600"
//           >
//             See Projects <i className="ri-arrow-down-line ri-lg"></i>
//           </a>
//         </div>
//       </div>

//       <img
//         src={profile?.image || DataImage.HeroImage}
//         alt="HeroImage"
//         className="w-[500px] md:ml-auto mr-20 animate__animated animate__fadeInUp animate__delay-1s rounded-md"
//         loading="lazy"
//       />
//     </div>
//   );
// };

// export default Hero;

// import { useEffect, useState } from "react";

// const Hero = () => {
//   const [profile, setProfile] = useState(null);

//   useEffect(() => {
//     fetch("/db.json")
//       .then((res) => res.json())
//       .then((data) => setProfile(data.profile));
//   }, []);

//   if (!profile) return null;

//   return (
//     <div className="min-h-screen flex items-center">
//       <div className="space-y-4">
//         <h1 className="text-4xl md:text-6xl font-bold">
//           Hi, I'm <span className="text-pink-400">{profile.name}</span>
//         </h1>

//         <p className="text-xl text-gray-300">{profile.role}</p>

//         <p className="max-w-xl text-gray-400">{profile.summary}</p>

//         <a
//           href="#proyek"
//           className="inline-block bg-pink-600 px-6 py-3 rounded-lg font-semibold hover:bg-pink-400 transition"
//         >
//           See My Projects
//         </a>
//       </div>
//     </div>
//   );
// };

// export default Hero;

import { useEffect, useState } from "react";

const Hero = () => {
  const [profile, setProfile] = useState(null);

  useEffect(() => {
    fetch("/db.json")
      .then((res) => res.json())
      .then((data) => setProfile(data.profile));
  }, []);

  if (!profile) return null;

  return (
    <div
      className="min-h-screen flex flex-col md:flex-row items-center justify-center gap-10 px-6"
      data-aos="fade-up"
      data-aos-duration="1000"
      data-aos-once="true"
    >
      {/* FOTO */}
      <div className="w-48 h-48 md:w-64 md:h-64 r overflow-hidden shadow-lg border-pink-500">
        <img
          src={profile.image}
          alt="Profile"
          className="w-full h-full object-cover"
        />
      </div>

      {/* TEXT */}
      <div className="space-y-4 text-center md:text-left max-w-xl">
        <h1 className="text-4xl md:text-6xl font-bold">
          Hi, I'm <span className="text-pink-400">{profile.name}</span>
        </h1>

        <p className="text-xl text-gray-300">{profile.role}</p>

        <p className="text-gray-400">{profile.summary}</p>

        <a
          href="#proyek"
          className="inline-block bg-pink-600 px-6 py-3 rounded-lg font-semibold hover:bg-pink-400 transition"
        >
          See My Projects
        </a>
      </div>
    </div>
  );
};

export default Hero;
