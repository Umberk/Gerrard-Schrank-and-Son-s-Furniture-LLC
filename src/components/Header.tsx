import { NavLink } from "react-router-dom";
import { motion } from "framer-motion";
import { media } from "@/lib/media";

const navItems = [
  { name: "Home", path: "/" },
  { name: "Sofas", path: "/sofas" },
  { name: "Bed Frames", path: "/bed-frames" },
];

const Header = () => (
  <header className="fixed top-0 w-full bg-[hsl(40_30%_99%)]/92 backdrop-blur-md z-50 border-b border-[hsl(30_12%_88%)]">
    <nav className="max-w-7xl mx-auto px-4 sm:px-6 h-20 flex items-center justify-between gap-4">
      <NavLink
        to="/"
        className="flex items-center gap-3 min-w-0 shrink"
        end
        aria-label="Gerrard Schrank and Son's Furniture LLC — Home"
      >
        <img
          src={media.logo}
          alt=""
          className="h-11 w-auto object-contain hidden sm:block"
          aria-hidden
        />
        <span className="font-serif text-[15px] sm:text-lg font-medium text-[hsl(25_32%_18%)] tracking-tight leading-tight truncate">
          Gerrard Schrank &amp; Son&apos;s
        </span>
      </NavLink>
      <ul className="flex gap-6 sm:gap-10 shrink-0">
        {navItems.map((item) => (
          <li key={item.name}>
            <NavLink
              to={item.path}
              end={item.path === "/"}
              className={({ isActive }) =>
                `relative py-2 text-[14px] sm:text-[15px] font-medium transition-colors duration-200 hover:text-[hsl(25_32%_22%)] ${
                  isActive ? "text-[hsl(25_32%_22%)]" : "text-muted-foreground"
                }`
              }
            >
              {({ isActive }) => (
                <>
                  {item.name}
                  {isActive && (
                    <motion.div
                      layoutId="nav-underline"
                      className="absolute bottom-0 left-0 w-full h-0.5 bg-[hsl(35_28%_38%)]"
                      transition={{ type: "spring", stiffness: 380, damping: 30 }}
                    />
                  )}
                </>
              )}
            </NavLink>
          </li>
        ))}
      </ul>
    </nav>
  </header>
);

export default Header;
