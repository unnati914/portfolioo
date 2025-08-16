export const Footer = () => {
  return (
    <footer id="footer">
      <hr className="w-11/12 mx-auto" />

      <section className="container py-20 grid grid-cols-2 md:grid-cols-4 xl:grid-cols-6 gap-x-12 gap-y-8">
        <div className="col-span-full xl:col-span-2">
          <a href="/" className="font-bold text-xl flex">
            Yash Mane
          </a>
          <p>
            Software Developer passionate about creating innovative web solutions 
            and delivering exceptional user experiences
          </p>
        </div>

        <div className="flex flex-col gap-2">
          <h3 className="font-bold text-lg">Portfolio</h3>
          <div>
            <a href="#about" className="opacity-60 hover:opacity-100">
              About
            </a>
          </div>

          <div>
            <a href="#skills" className="opacity-60 hover:opacity-100">
              Skills
            </a>
          </div>

          <div>
            <a href="#projects" className="opacity-60 hover:opacity-100">
              Projects
            </a>
          </div>
        </div>

        <div className="flex flex-col gap-2">
          <h3 className="font-bold text-lg">Services</h3>
          <div>
            <a href="#services" className="opacity-60 hover:opacity-100">
              Web Development
            </a>
          </div>

          <div>
            <a href="#services" className="opacity-60 hover:opacity-100">
              E-commerce
            </a>
          </div>

          <div>
            <a href="#services" className="opacity-60 hover:opacity-100">
              Consulting
            </a>
          </div>
        </div>

        <div className="flex flex-col gap-2">
          <h3 className="font-bold text-lg">Socials</h3>
          <div>
            <a
              href="https://github.com/yashsmane"
              target="_blank"
              rel="noopener noreferrer"
              className="opacity-60 hover:opacity-100"
            >
              GitHub
            </a>
          </div>

          <div>
            <a
              href="https://linkedin.com/in/yash-mane-2736bblaa"
              target="_blank"
              rel="noopener noreferrer"
              className="opacity-60 hover:opacity-100"
            >
              LinkedIn
            </a>
          </div>

          <div>
            <a
              href="https://twitter.com/yashmane"
              target="_blank"
              rel="noopener noreferrer"
              className="opacity-60 hover:opacity-100"
            >
              Twitter
            </a>
          </div>
        </div>

        <div className="flex flex-col gap-2">
          <h3 className="font-bold text-lg">Contact</h3>
          <div>
            <a
              href="mailto:yashmanslp979@gmail.com"
              className="opacity-60 hover:opacity-100"
            >
              Email
            </a>
          </div>

          <div>
            <a
              href="tel:+919799040272"
              className="opacity-60 hover:opacity-100"
            >
              Phone
            </a>
          </div>

          <div>
            <a
              href="#contact"
              className="opacity-60 hover:opacity-100"
            >
              Contact Form
            </a>
          </div>
        </div>
      </section>

      <section className="container pb-14 text-center">
        <h3>&copy; 2025 Yash Mane | All rights reserved.</h3>
      </section>
    </footer>
  );
};
