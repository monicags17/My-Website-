// import { StrictMode } from "react";
// import { createRoot } from "react-dom/client";
// import App from "./App";
// import "./index.css";
// import NavBar from "./components/NavBar";
// import Footer from "./components/Footer";
// import PreLoader from "./components/PreLoader";

// // Import libraries
// import "remixicon/fonts/remixicon.css";
// import "animate.css";
// import AOS from "aos";
// import "aos/dist/aos.css";

// // Initialize AOS
// AOS.init();

// createRoot(document.getElementById("root")).render(
//   <StrictMode>
//     <PreLoader />
//     <div className="container mx-auto px-4">
//       <NavBar />
//       <App />
//       <Footer />
//     </div>
//   </StrictMode>
// );

import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import App from "./App";
import "./index.css";

import "remixicon/fonts/remixicon.css";
import "animate.css";
import AOS from "aos";
import "aos/dist/aos.css";

AOS.init();

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <App />
  </StrictMode>
);
