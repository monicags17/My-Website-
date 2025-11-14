import DataImage from "../data";

const About = ({ experiences }) => {
  return (
    <div className="tentang mt-32 py-10" id="tentang">
      <div
        className="xl:w-2/3 lg:w-3/4 w-full mx-auto p-7 bg-zinc-800 rounded-lg"
        data-aos="fade-up"
        data-aos-duration="1000"
        data-aos-once="true"
      >
        <img
          src={DataImage.HeroImage}
          alt="Profile Image"
          className="w-12 rounded-md mb-10 sm:hidden"
          loading="lazy"
        />

        <p className="text-base/loose mb-10">{`My name is Monica Giselle Sumual, I am 20 years old. I am currently studying at Klabat University, Faculty of Computer Science, Department of Informatics. I am currently in my 5th semester. The courses I am currently taking are Front End, Computer Network II, Robotics, Artificial Intelligence, Computer Ethics, Operating System Concepts, and System Programming.`}</p>

        <div className="flex items-center justify-between">
          <img
            src={DataImage.HeroImage}
            alt="Profile Image"
            className="w-12 rounded-md sm:block hidden"
            loading="lazy"
          />

          <div className="flex items-center gap-6">
            <div>
              <h1 className="text-4xl mb-1">
                3<span className="text-pink-500">+</span>
              </h1>
              <p>Projects Completed</p>
            </div>
            <div>
              <h1 className="text-4xl mb-1">
                {experiences?.length || 2}
                <span className="text-pink-500">+</span>
              </h1>
              <p>Years of Experience</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;
