import { useState } from "react";
import { Heart, Menu, ShoppingBag, X, Sparkles, Star } from "lucide-react";
import { Link, NavLink } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { navItems } from "../data/site";

export default function Navbar() {
  const [open, setOpen] = useState(false);

  const linkClass = ({ isActive }: { isActive: boolean }) =>
    `relative rounded-full px-4 py-2 font-black transition ${
      isActive
        ? "bg-white text-pink-500 shadow-md"
        : "text-[#332b3a]/80 hover:bg-white/80 hover:text-pink-500"
    }`;

  return (
    <nav className="fixed left-0 right-0 top-0 z-50 px-3 py-3 md:px-5">
      <motion.div
        initial={{ y: -90, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        className="mx-auto max-w-7xl"
      >
        <div className="relative overflow-hidden rounded-[2rem] border-4 border-white bg-gradient-to-r from-pink-100 via-yellow-50 to-violet-100 px-4 py-3 shadow-2xl shadow-pink-200/40 backdrop-blur-xl md:rounded-full md:px-7">
          <div className="absolute inset-0 opacity-40 [background-image:radial-gradient(#f472b6_1px,transparent_1px)] [background-size:18px_18px]" />

          <div className="relative flex items-center justify-between gap-4">
            <Link to="/" className="flex items-center gap-3" onClick={() => setOpen(false)}>
              <motion.div
                whileHover={{ rotate: 10, scale: 1.08 }}
                className="grid h-12 w-12 place-items-center rounded-2xl bg-gradient-to-br from-pink-400 via-violet-400 to-[#ffd56f] font-black text-white shadow-lg"
              >
                L&L
              </motion.div>

              <div>
                <h1 className="serif text-xl font-black leading-5 text-[#332b3a]">
                  Loop & Loom
                </h1>
                <p className="text-xs font-black tracking-[0.2em] text-pink-400">
                  CROCHET STUDIO
                </p>
              </div>
            </Link>

            <div className="hidden items-center rounded-full bg-white/40 p-1 lg:flex">
              {navItems.map((item) => (
                <NavLink key={item.path} to={item.path} className={linkClass}>
                  {item.label}
                </NavLink>
              ))}
            </div>

            <div className="flex items-center gap-2 md:gap-3">
              <Link
                to="/collections"
                className="hidden rounded-2xl bg-white/70 p-3 text-[#332b3a] shadow-md transition hover:-rotate-6 hover:bg-pink-200 sm:block"
                aria-label="Wishlist"
              >
                <Heart size={20} />
              </Link>

              <Link
                to="/collections"
                className="hidden rounded-2xl bg-white/70 p-3 text-[#332b3a] shadow-md transition hover:rotate-6 hover:bg-[#ffd56f] sm:block"
                aria-label="Shop"
              >
                <ShoppingBag size={20} />
              </Link>

              <Link
                to="/contact"
                className="hidden rounded-full bg-gradient-to-r from-pink-400 to-violet-400 px-5 py-3 font-black text-white shadow-lg shadow-pink-300/40 transition hover:-translate-y-1 md:block"
              >
                Custom Order
              </Link>

              <button
                onClick={() => setOpen(!open)}
                className="rounded-2xl bg-[#ffd56f] p-3 text-[#332b3a] shadow-md lg:hidden"
                aria-label="Open menu"
              >
                {open ? <X /> : <Menu />}
              </button>
            </div>
          </div>

          <motion.div
            animate={{ x: ["-20%", "120%"] }}
            transition={{ duration: 7, repeat: Infinity, ease: "linear" }}
            className="pointer-events-none absolute bottom-1 left-0 hidden items-center gap-2 text-xs font-black uppercase tracking-widest text-pink-400 md:flex"
          >
            
          </motion.div>
        </div>
      </motion.div>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -12, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -12, scale: 0.96 }}
            className="mx-4 mt-3 rounded-[2rem] border-4 border-white bg-gradient-to-br from-pink-50 to-violet-50 p-5 shadow-2xl lg:hidden"
          >
            {navItems.map((item) => (
              <NavLink
                key={item.path}
                onClick={() => setOpen(false)}
                to={item.path}
                className="block rounded-2xl px-4 py-3 text-lg font-black text-[#332b3a] hover:bg-white hover:text-pink-500"
              >
                {item.label}
              </NavLink>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}