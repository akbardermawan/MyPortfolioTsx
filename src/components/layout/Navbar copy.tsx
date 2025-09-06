import { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { Button } from "../ui/button";
import { cn } from "../../lib/utils";
import { FaLinkedin } from "react-icons/fa";
import { FaTwitter } from "react-icons/fa";
import { FaGithub } from "react-icons/fa";

const Navbar = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { href: "/", label: "Home" },
    { href: "/projects", label: "Projects" },
    { href: "/contact", label: "Contact" },
  ];

  return (
    <header
      className={
        "fixed top-0 left-0 right-0  transition-all duration-300 md:pl-2 xl:pl-4 2xl:pl-6"
      }
    >
      <nav className="mx-auto px-4 py-0">
        <div className="flex fle justify-between items-center">
          {/* Desktop Menu */}
          {/* ______________________________________________________ */}
          <div className="hidden md:flex md:flex-col h-screen md:-mx-4 md:pb-6">
            <div className="hidden md:flex pt-2">
              <Link to={"/"}>
                <img src="/logo.png" alt="logo" className="w-[80px]" />
              </Link>
            </div>
            <div className="flex flex-col justify-between h-full">
              <div className="hidden md:flex md:flex-col  items-center ">
                {navLinks.map((link) => (
                  <Link
                    key={link.href}
                    to={link.href}
                    className={cn(
                      "text-xl rotate-270 font-medium transition-colors hover:text-sky-500 relative my-6 py-2",
                      location.pathname === link.href
                        ? "text-sky-500 after:scale-x-100 font-bold"
                        : "text-gray-600 dark:text-gray-300 after:scale-x-0",
                      "after:absolute after:bottom-[-4px] after:-left-0 after:top-6 after:w-full after:h-[4px] after:bg-sky-500",
                      "after:origin-left after:transition-transform after:duration-300",
                      "hover:after:scale-x-100" // Add hover effect for the underline
                    )}
                  >
                    {link.label}
                  </Link>
                ))}
              </div>
              <div className="pl-4 flex flex-col gap-4">
                <a
                  href="https://www.linkedin.com"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <FaLinkedin className="w-7 h-7 hover:text-sky-600 hover:scale-110 transition-transform" />
                </a>
                <a
                  href="https://twitter.com"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <FaTwitter className="w-7 h-7 hover:text-sky-500 hover:scale-110 transition-transform" />
                </a>
                <a
                  href="https://github.com"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <FaGithub className="w-7 h-7 hover:text-sky-500 dark:text-gray-200 hover:scale-110 transition-transform" />
                </a>
              </div>
            </div>
          </div>

          <div className="md:hidden flex items-center gap-2">
            {/* Mobile Menu Button */}
            <Button
              variant="ghost"
              size="icon"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              aria-label="Toggle menu"
            >
              <i
                className={`ri-${
                  mobileMenuOpen ? "close" : "menu"
                }-line text-xl`}
              ></i>
            </Button>
          </div>
        </div>

        {/* Mobile Menu */}
        {/* _________________________________________________________________ */}
        <div
          className={cn(
            "md:hidden transition-all duration-300 ease-in-out overflow-hidden",
            mobileMenuOpen ? "max-h-80 opacity-100 mt-4" : "max-h-0 opacity-0" // Increased max-h
          )}
        >
          <div className="flex flex-col items-center space-y-3 pb-4">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                to={link.href}
                className={cn(
                  "px-4 py-2 rounded-lg text-sm font-medium transition-colors w-full text-center",
                  location.pathname === link.href
                    ? "bg-primary/10 text-primary"
                    : "text-gray-600 dark:text-gray-300 hover:bg-gray-50/80 dark:hover:bg-gray-800/80 hover:text-primary"
                )}
                onClick={() => setMobileMenuOpen(false)}
              >
                {link.label}
              </Link>
            ))}
          </div>
        </div>
      </nav>
    </header>
  );
};

export default Navbar;
