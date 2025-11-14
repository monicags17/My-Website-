const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <div className="mt-32 py-4 border-t border-zinc-800">
      <div className="flex md:flex-row flex-col gap-6 md:gap-0 justify-between items-center">
        <h1 className="text-2xl font-bold">Portofolio</h1>

        <div className="flex gap-7">
          <a href="#beranda" className="hover:text-pink-400 transition-colors">
            Homepage
          </a>
          <a href="#tentang" className="hover:text-pink-400 transition-colors">
            About
          </a>
          <a
            href="#education"
            className="hover:text-pink-400 transition-colors"
          >
            Education
          </a>
          <a href="#proyek" className="hover:text-pink-400 transition-colors">
            Experience
          </a>
        </div>

        <div className="flex items-center gap-3">
          <a href="#" className="hover:text-pink-400 transition-colors">
            <i className="ri-github-fill ri-2x"></i>
          </a>
          <a href="#" className="hover:text-pink-400 transition-colors">
            <i className="ri-instagram-fill ri-2x"></i>
          </a>
          <a href="#" className="hover:text-pink-400 transition-colors">
            <i className="ri-reddit-fill ri-2x"></i>
          </a>
          <a href="#" className="hover:text-pink-400 transition-colors">
            <i className="ri-youtube-fill ri-2x"></i>
          </a>
        </div>
      </div>

      <div className="text-center mt-6 opacity-50 text-sm">
        © {currentYear} Monica Sumual. All rights reserved.
      </div>
    </div>
  );
};

export default Footer;
