// import Hero from "./components/Hero";
// import About from "./components/About";
// import Education from "./components/Education";
// import Tools from "./components/Tools";
// import Projects from "./components/Projects";
// import Contact from "./components/Contact";

// import useData from "./hooks/useData";
// import projectsData from "./components/projectsData";

// function App() {
//   const { data: profile, loading: profileLoading } = useData("profile");

//   const { data: experiences, loading: experiencesLoading } =
//     useData("experiences");

//   // Loading
//   if (profileLoading || experiencesLoading) {
//     return (
//       <div className="flex items-center justify-center min-h-screen">
//         <div className="text-center">
//           <div className="animate-spin rounded-full h-16 w-16 border-t-2 border-b-2 border-pink-500 mx-auto mb-4"></div>
//           <p className="text-lg opacity-50">Memuat data...</p>
//         </div>
//       </div>
//     );
//   }

//   return (
//     <>
//       <Hero profile={profile} />
//       <About profile={profile} experiences={experiences} />
//       <Education />
//       <Tools />
//       <Projects projects={projectsData} />
//       <Contact profile={profile} />
//     </>
//   );
// }

// export default App;

import { useState, useEffect } from "react";
import PreLoader from "./components/PreLoader";
import NavBar from "./components/NavBar";
import Hero from "./components/Hero";
import About from "./components/About";
import Education from "./components/Education";
import Projects from "./components/Projects";
import Tools from "./components/Tools";
import Contact from "./components/Contact";
import Footer from "./components/Footer";

const App = () => {
  const [loading, setLoading] = useState(true);

  // Preloader selama 2 detik
  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 2000);
    return () => clearTimeout(timer);
  }, []);

  if (loading) return <PreLoader />;

  return (
    <div className="bg-black text-white scroll-smooth font-sans">
      {/* Navbar */}
      <header className="fixed w-full z-50">
        <NavBar />
      </header>

      <main className="pt-24">
        {/* Hero Section */}
        <section id="beranda" className="px-6 md:px-20 lg:px-32">
          <Hero />
        </section>

        {/* About Section */}
        <section id="tentang" className="px-6 md:px-20 lg:px-32">
          <About />
        </section>

        {/* Education Section */}
        <section id="education" className="px-6 md:px-20 lg:px-32">
          <Education />
        </section>

        {/* Projects Section */}
        <section id="proyek" className="px-6 md:px-20 lg:px-32">
          <Projects />
        </section>

        {/* Tools Section */}
        <section id="tools" className="px-6 md:px-20 lg:px-32">
          <Tools />
        </section>

        {/* Contact Section */}
        <section id="kontak" className="px-6 md:px-20 lg:px-32">
          <Contact />
        </section>
      </main>

      {/* Footer */}
      <Footer />
    </div>
  );
};

export default App;
