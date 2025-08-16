// import { Statistics } from "./Statistics";
import pilot from "../assets/pilot.png";

export const About = () => {
  return (
    <section id="about" className="container py-24 sm:py-32">
      <div className="bg-muted/50 border rounded-lg py-12">
        <div className="px-6 flex flex-col-reverse md:flex-row gap-8 md:gap-12">
          <img
            src={pilot}
            alt="Yash Mane - Software Developer"
            className="w-[300px] object-contain rounded-lg"
          />
          <div className="flex flex-col justify-between">
            <div className="pb-6">
              <h2 className="text-3xl md:text-4xl font-bold">
                <span className="bg-gradient-to-b from-primary/60 to-primary text-transparent bg-clip-text">
                  About Me 🚀
                </span>
              </h2>
              <p className="text-xl text-muted-foreground mt-4">
                <strong>
                  Hi! I'm Yash Mane, a Software Developer based in Pune, India.
                </strong>
                <br />I graduated with a Bachelor of Technology in Computer
                Engineering from Savitribai Phule Pune University and have been
                passionate about building innovative web solutions ever since.
              </p>

              <p className="text-xl text-muted-foreground mt-4">
                <strong>✨ Current Role</strong>
                <br />
                I'm currently working as a Software Developer at AssetMantle,
                where I lead the development of the OneMantra dashboard using
                Next.js and React, achieving significant performance
                improvements.
              </p>

              <p className="text-xl text-muted-foreground mt-4">
                <strong>🤝 Experience</strong>
                <br />
                Previously, I worked at Accelya Services India Pvt. Ltd, where I
                engineered internal dashboards for airline financial systems and
                migrated monolithic frontends to modular React components.
              </p>

              <p className="text-xl text-muted-foreground mt-4">
                I specialize in React, Next.js, Node.js, and blockchain
                technologies. My passion lies in creating efficient, scalable
                solutions and optimizing performance to deliver exceptional user
                experiences.
              </p>
            </div>
            {/* <Statistics /> */}
          </div>
        </div>
      </div>
    </section>
  );
};
