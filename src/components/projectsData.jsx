// const projectsData = [
//   {
//     nama: "Product Sentiment Analysis (VADER)",
//     desk: "The Expert System application uses VADER to analyze product review sentiment.",
//     gambar: "/assets/proyek/ExpertSystemProject.png",
//     tools: ["Python", "Gradio", "NLTK", "VADER"],
//     link: "https://your-sentiment-app.com",
//     delay: 200,
//   },
//   {
//     nama: "Breast Cancer Prediction",
//     desk: "AI system for predicting Breast Cancer Classification with CBAM.",
//     gambar: "/assets/proyek/AIProject.jpg",
//     tools: ["Python", "JSON", "Flask", "CSS", "LLM"],
//     link: "https://your-cancer-app.com",
//     delay: 400,
//   },
//   {
//     nama: "Computer Science Student Association",
//     desk: "Part of the Filkom Senate/Student executive board organization as a member of parliament.",
//     gambar: "/assets/proyek/CSSA.jpg",
//     tools: ["2025", "Parliament Member", "Organization", "Leadership"],
//     link: "https://your-cancer-app.com",
//     delay: 400,
//   },
//   {
//     nama: "Faculty Day Committee, Faculty of Computer Science, 2025",
//     desk: "Entrusted as chair of the committee for the 2025 Faculty of Computer Science Day activities .",
//     gambar: "/assets/proyek/FilkomDay.jpg",
//     tools: [
//       "Filkom Day 2025",
//       "Horizon Level",
//       "Event",
//       "Seminar",
//       "Exhibition/Games",
//     ],
//     link: "https://your-cancer-app.com",
//     delay: 400,
//   },
// ];

// export default projectsData;

export const getProjects = async () => {
  const response = await fetch("/db.json");
  const data = await response.json();
  return data.projects;
};
