import DataImage from "../data";

const Hero = ({ profile }) => {
  return (
    <div className="hero grid md:grid-cols-2 ml-15 items-center pt-10 xl:gap-0 gap-6 grid-cols-1">
      <div className="animate__animated animate__fadeInUp animate__delay-1s">
        <div className="flex items-center gap-3 mb-6 bg-zinc-800 w-fit p-4 rounded-2xl">
          <img
            src={profile?.image || DataImage.HeroImage}
            alt="Hero Image"
            className="w-15 rounded-md"
            loading="lazy"
          />
          <q>{profile?.quote || "Guided by grace, fueled by faith."}</q>
        </div>

        <h1 className="text-5xl/tight font-bold mb-6">Hi, I'm {"Monica"}</h1>

        <p className="text-base/loose mb-6 opacity-50">
          {profile?.bio || "I'm very interested in Frontend and UI/UX Design."}
        </p>

        <div className="flex items-center sm:gap-4 gap-2">
          <a
            href={profile?.cv || "#"}
            className="bg-pink-400 p-4 rounded-2xl hover:bg-pink-600"
          >
            Download CV <i className="ri-download-line ri-lg"></i>
          </a>
          <a
            href="#proyek"
            className="bg-zinc-700 p-4 rounded-2xl hover:bg-zinc-600"
          >
            See Projects <i className="ri-arrow-down-line ri-lg"></i>
          </a>
        </div>
      </div>

      <img
        src={profile?.image || DataImage.HeroImage}
        alt="HeroImage"
        className="w-[500px] md:ml-auto mr-20 animate__animated animate__fadeInUp animate__delay-1s rounded-md"
        loading="lazy"
      />
    </div>
  );
};

export default Hero;
