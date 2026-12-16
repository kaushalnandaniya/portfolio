import { Link } from "react-router-dom";

const Contact = () => {
  return (
    <section id="contact" className="bg-card">
      <div className="max-w-[1200px] mx-auto px-6 py-24 md:py-32 text-center">
        <p className="text-eyebrow font-display text-foreground mb-4">Contact</p>
        <h2 className="text-headline font-display text-foreground mb-6 max-w-3xl mx-auto">
          Let's build something worth shipping.
        </h2>
        <p className="text-sub text-muted-foreground max-w-xl mx-auto mb-10">
          Open to 2027 internships and full-time roles in ML systems, AI engineering, or backend/systems. Drop a note - I usually reply fast.
        </p>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <a href="mailto:kaushalnandania086@gmail.com" className="btn-azure">
            Say hello
          </a>
          <Link to="/resume" className="btn-dark">
            View Resume
          </Link>
          <a href="/resume.pdf" download="Kaushal_Nandaniya_Resume.pdf" className="btn-ghost">
            Download PDF
          </a>
        </div>
      </div>
    </section>
  );
};

export default Contact;
