const Education = () => {
  const educationData = [
    {
      id: 1,
      school: "Universitas Klabat",
      major: "Informatika (S1)",
      period: "2023 - Now",
      details:
        "Currently pursuing a degree at the Faculty of Computer Science with a focus on Frontend Development, UI/UX, and Artificial Intelligence.",
    },
    {
      id: 2,
      school: "SMA Negeri 9 Manado",
      major: "IPA",
      period: "2020 - 2023",
      details:
        "Graduated with good grades and actively participated in organizational and committee activities.",
    },
    {
      id: 3,
      school: "SMP Kristen Eben Haezer 1 Manado",
      period: "2017 - 2020",
      details:
        "Graduated with good grades and actively participated in organizational and committee activities.",
    },
    {
      id: 4,
      school: "SD Providensia Manado",
      period: "2011 - 2017",
      details: "Graduated with good grades and was active.",
    },
  ];

  return (
    <section className="mt-32 py-10" id="education">
      <h1
        className="text-center text-4xl font-bold mb-2"
        data-aos="fade-up"
        data-aos-duration="1000"
        data-aos-once="true"
      >
        My Education
      </h1>

      <p
        className="text-base/loose text-center opacity-50 mb-12"
        data-aos="fade-up"
        data-aos-duration="1000"
        data-aos-delay="300"
        data-aos-once="true"
      >
        My educational background.
      </p>

      <div className="grid md:grid-cols-2 gap-6">
        {educationData.map((edu, index) => (
          <div
            key={index}
            className="p-6 bg-zinc-800 rounded-xl border border-zinc-700 shadow-md hover:scale-[1.02] transition-transform"
            data-aos="fade-up"
            data-aos-duration="1000"
            data-aos-delay={200 * index}
            data-aos-once="true"
          >
            <h3 className="text-2xl font-bold mb-1">{edu.school}</h3>
            <p className="text-pink-300 mb-2">{edu.major}</p>
            <p className="opacity-50 mb-3">{edu.period}</p>
            <p className="text-base/loose opacity-80">{edu.details}</p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Education;
