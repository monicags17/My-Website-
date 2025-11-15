// import { listTools } from "../data";
// import ToolCard from "./ToolCard";

// const Tools = () => {
//   return (
//     <div className="tools mt-32">
//       <h1
//         className="text-4xl/snug font-bold mb-4"
//         data-aos="fade-up"
//         data-aos-duration="1000"
//         data-aos-once="true"
//       >
//         Tools used
//       </h1>

//       <p
//         className="xl:w-2/5 lg:w-2/4 md:w-2/3 sm:w-3/4 w-full text-base/loose opacity-50"
//         data-aos="fade-up"
//         data-aos-duration="1000"
//         data-aos-delay="300"
//         data-aos-once="true"
//       >
//         Here are some tools that I usually use to create websites.
//       </p>

//       <div className="tools-box mt-14 grid lg:grid-cols-4 md:grid-cols-3 sm:grid-cols-2 grid-cols-1 gap-4">
//         {listTools.map((tool) => (
//           <ToolCard key={tool.id} tool={tool} />
//         ))}
//       </div>
//     </div>
//   );
// };

// export default Tools;

import { useEffect, useState } from "react";
import ToolCard from "./ToolCard";

const Tools = () => {
  const [tools, setTools] = useState([]);

  useEffect(() => {
    fetch("/db.json")
      .then((res) => res.json())
      .then((data) => setTools(data.tools));
  }, []);

  return (
    <div
      className="py-20"
      data-aos="fade-up"
      data-aos-duration="1000"
      data-aos-once="true"
    >
      <h2 className="text-3xl font-bold mb-10">Tools That I Use</h2>

      <div
        className="grid grid-cols-2 md:grid-cols-4 gap-6"
        data-aos="fade-up"
        data-aos-duration="1000"
        data-aos-once="true"
      >
        {tools.map((tool, index) => (
          <ToolCard key={index} name={tool.name} icon={tool.icon} />
        ))}
      </div>
    </div>
  );
};

export default Tools;
