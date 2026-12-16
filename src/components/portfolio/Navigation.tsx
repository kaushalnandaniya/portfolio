import { useState } from "react";
import { Link } from "react-router-dom";
import { Menu, X } from "lucide-react";

const Navigation = () => {
  const [mobileOpen, setMobileOpen] = useState(false);

  const navItems = [
    { label: "About", href: "#about" },
    { label: "Experience", href: "#experience" },
    { label: "Publications", href: "#publications" },
    { label: "Projects", href: "#projects" },
    { label: "Skills", href: "#skills" },
    { label: "Achievements", href: "#achievements" },
    { label: "Contact", href: "#contact" },
  ];

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 frosted border-b border-border">
      <div className="max-w-[1200px] mx-auto px-6 h-11 flex items-center justify-between md:justify-center relative">
        <a
          href="#"
          className="md:hidden text-[13px] font-semibold tracking-tight text-foreground"
        >
          Kaushal Nandaniya
        </a>

        <div className="hidden md:flex items-center gap-7">
          {navItems.map((item) => (
            <a
              key={item.label}
              href={item.href}
              className="text-[12px] text-foreground/80 hover:text-foreground transition-colors"
            >
              {item.label}
            </a>
          ))}
          <Link
            to="/resume"
            className="text-[12px] font-medium text-[hsl(211,100%,40%)] hover:underline"
          >
            Resume
          </Link>
        </div>

        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
          className="md:hidden p-1.5 rounded-lg text-foreground/80 hover:text-foreground hover:bg-black/5 transition-colors"
        >
          {mobileOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
        </button>
      </div>

      {mobileOpen && (
        <div className="md:hidden border-t border-border bg-card/95 backdrop-blur-xl px-6 py-4 flex flex-col gap-3">
          {navItems.map((item) => (
            <a
              key={item.label}
              href={item.href}
              onClick={() => setMobileOpen(false)}
              className="text-[14px] text-foreground/85 hover:text-foreground py-1"
            >
              {item.label}
            </a>
          ))}
          <Link
            to="/resume"
            onClick={() => setMobileOpen(false)}
            className="text-[14px] font-medium text-[hsl(211,100%,40%)] py-1"
          >
            Resume
          </Link>
        </div>
      )}
    </nav>
  );
};

export default Navigation;
