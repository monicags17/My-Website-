import Hero from "./components/Hero";
import About from "./components/About";
import Education from "./components/Education";
import Tools from "./components/Tools";
import Projects from "./components/Projects";
import Contact from "./components/Contact";

import useData from "./hooks/useData";
import projectsData from "./components/projectsData";

function App() {
  const { data: profile, loading: profileLoading } = useData("profile");

  const { data: experiences, loading: experiencesLoading } =
    useData("experiences");

  // Loading
  if (profileLoading || experiencesLoading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-center">
          <div className="animate-spin rounded-full h-16 w-16 border-t-2 border-b-2 border-pink-500 mx-auto mb-4"></div>
          <p className="text-lg opacity-50">Memuat data...</p>
        </div>
      </div>
    );
  }

  return (
    <>
      <Hero profile={profile} />
      <About profile={profile} experiences={experiences} />
      <Education />
      <Tools />
      <Projects projects={projectsData} />
      <Contact profile={profile} />
    </>
  );
}

export default App;
