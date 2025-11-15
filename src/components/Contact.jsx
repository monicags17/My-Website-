// import { useState } from "react";

// const Contact = ({ profile }) => {
//   const [formData, setFormData] = useState({
//     nama: "",
//     email: "",
//     pesan: "",
//   });

//   const handleChange = (e) => {
//     setFormData({
//       ...formData,
//       [e.target.name]: e.target.value,
//     });
//   };

//   const handleSubmit = () => {
//     // Form akan submit ke formsubmit.co
//     console.log("Form submitted:", formData);
//   };

//   return (
//     <div className="kontak mt-32 sm:p-10 p-0" id="kontak">
//       <h1
//         className="text-4xl mb-2 font-bold text-center"
//         data-aos="fade-up"
//         data-aos-duration="1000"
//         data-aos-once="true"
//       >
//         Contact Me
//       </h1>

//       <p
//         className="text-base/loose text-center mb-10 opacity-50"
//         data-aos="fade-up"
//         data-aos-duration="1000"
//         data-aos-delay="300"
//         data-aos-once="true"
//       >
//         Let's connect with me.
//       </p>

//       <form
//         action={`https://formsubmit.co/${
//           profile?.email || "s22310176@student.unklab.ac.id"
//         }`}
//         method="POST"
//         onSubmit={handleSubmit}
//         className="bg-zinc-800 p-10 w-fit mx-auto rounded-md"
//         autoComplete="off"
//         data-aos="fade-up"
//         data-aos-duration="1000"
//         data-aos-delay="500"
//         data-aos-once="true"
//       >
//         <div className="flex flex-col gap-6">
//           <div className="flex flex-col gap-2">
//             <label className="font-semibold">Full Name</label>
//             <input
//               type="text"
//               name="nama"
//               value={formData.nama}
//               onChange={handleChange}
//               placeholder="Enter Full Name..."
//               className="border border-zinc-500 p-2 rounded-md bg-zinc-900 focus:outline-none focus:border-violet-500 transition-colors"
//               required
//             />
//           </div>

//           <div className="flex flex-col gap-2">
//             <label className="font-semibold">Email</label>
//             <input
//               type="email"
//               name="email"
//               value={formData.email}
//               onChange={handleChange}
//               placeholder="Enter Email..."
//               className="border border-zinc-500 p-2 rounded-md bg-zinc-900 focus:outline-none focus:border-violet-500 transition-colors"
//               required
//             />
//           </div>

//           <div className="flex flex-col gap-2">
//             <label htmlFor="pesan">Message</label>
//             <textarea
//               name="pesan"
//               id="pesan"
//               value={formData.pesan}
//               onChange={handleChange}
//               cols="45"
//               rows="7"
//               placeholder="Message..."
//               className="border border-zinc-500 p-2 rounded-md bg-zinc-900 focus:outline-none focus:border-violet-500 transition-colors resize-none"
//               required
//             ></textarea>
//           </div>

//           <div className="text-center">
//             <button
//               type="submit"
//               className="bg-pink-400 p-3 rounded-lg w-full cursor-pointer border border-zinc-600 hover:bg-pink-300 transition-colors"
//             >
//               Send Message
//             </button>
//           </div>
//         </div>
//       </form>
//     </div>
//   );
// };

// export default Contact;

import { useEffect, useState } from "react";

const Contact = () => {
  const [profile, setProfile] = useState(null);

  useEffect(() => {
    fetch("/db.json")
      .then((res) => res.json())
      .then((data) => setProfile(data.profile));
  }, []);

  if (!profile) return null;

  return (
    <div
      className="py-20"
      data-aos="fade-up"
      data-aos-duration="1000"
      data-aos-once="true"
    >
      <h2 className="text-3xl font-bold mb-6">Contact Me</h2>

      <div className="space-y-4 text-gray-300">
        <p>
          <span className="font-semibold text-pink-400">Email:</span>{" "}
          {profile.email}
        </p>
        <p>
          <span className="font-semibold text-pink-400">Phone:</span>{" "}
          {profile.phone}
        </p>
        <p>
          <span className="font-semibold text-pink-400">Location:</span>{" "}
          {profile.location}
        </p>
      </div>

      <a
        href={`mailto:${profile.email}`}
        className="inline-block mt-6 bg-pink-600 px-6 py-3 rounded-lg hover:bg-pink-400 transition"
      >
        Send Email
      </a>
    </div>
  );
};

export default Contact;
