// import Link from "next/link";
// import React from "react";
// import { Button } from "./ui/button";

// const Navbar = () => {
//   const navLinks = [
//     { name: "Home", href: "/" },
//     { name: "About", href: "/about" },
//     { name: "Services", href: "/services" },
//     { name: "Projects", href: "/projects" },
//   ];
//   return (
//     <nav className=" font-sans">
//       <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
//         <div className="flex items-center justify-between h-16">
//           <div className="flex gap-5 items-center">
//             <Link href="/" className="text-xl font-bold text-gray-900">
//               Buildnest
//             </Link>
//             {/* ..... */}

//             <div className="flex items-center space-x-4">
//               {navLinks.map((link) => (
//                 <Link
//                   key={link.name}
//                   href={link.href}
//                   className="text-gray-700 tracking-tighter hover:text-gray-900"
//                 >
//                   {link.name}
//                 </Link>
//               ))}
//             </div>
//           </div>

//           <Button className=" px-6 py-5 font-sans tracking-tight rounded-full">
//             Contact Us
//           </Button>
//         </div>
//       </div>
//     </nav>
//   );
// };

// export default Navbar;

// "use client";

// import Link from "next/link";
// import React, { useState } from "react";
// import { Button } from "./ui/button";
// import { Menu, X } from "lucide-react";

// const Navbar = () => {
//   const [open, setOpen] = useState(false);

//   const navLinks = [
//     { name: "Home", href: "/" },
//     { name: "About", href: "/about" },
//     { name: "Services", href: "/services" },
//     { name: "Projects", href: "/projects" },
//   ];

//   return (
//     <nav className="font-sans border-b">
//       <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
//         <div className="flex items-center justify-between h-16">
//           {/* LOGO */}
//           <Link href="/" className="text-xl font-bold text-gray-900">
//             Buildnest
//           </Link>

//           {/* DESKTOP LINKS */}
//           <div className="hidden md:flex items-center space-x-6">
//             {navLinks.map((link) => (
//               <Link
//                 key={link.name}
//                 href={link.href}
//                 className="text-gray-700 tracking-tighter hover:text-gray-900"
//               >
//                 {link.name}
//               </Link>
//             ))}
//           </div>

//           {/* BUTTON (desktop only) */}
//           <div className="hidden md:block">
//             <Button className="px-6 py-2 rounded-full">Contact Us</Button>
//           </div>

//           {/* MOBILE BUTTON */}
//           <button onClick={() => setOpen(!open)} className="md:hidden">
//             {open ? <X /> : <Menu />}
//           </button>
//         </div>

//         {/* MOBILE MENU */}
//         {open && (
//           <div className="md:hidden flex flex-col gap-4 py-4">
//             {navLinks.map((link) => (
//               <Link
//                 key={link.name}
//                 href={link.href}
//                 onClick={() => setOpen(false)}
//                 className="text-gray-700 hover:text-black"
//               >
//                 {link.name}
//               </Link>
//             ))}

//             <Button className="w-full rounded-full">Contact Us</Button>
//           </div>
//         )}
//       </div>
//     </nav>
//   );
// };

// export default Navbar;

"use client";

import Link from "next/link";
import React, { useState } from "react";
import { Button } from "./ui/button";
import { X, Menu } from "lucide-react";

const Navbar = () => {
  const [open, setOpen] = useState(false);

  const navLinks = [
    { name: "Home", href: "/" },
    { name: "About", href: "/about" },
    { name: "Services", href: "/services" },
    { name: "Projects", href: "/projects" },
  ];

  return (
    <>
      <nav className="font-sans">
        <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-10">
              {/* Logo */}
              <Link href="/" className="text-lg font-semibold text-gray-900">
                Buildnest
              </Link>

              {/* Desktop links */}
              <div className="hidden md:flex items-center space-x-6">
                {navLinks.map((link) => (
                  <Link
                    key={link.name}
                    href={link.href}
                    className="text-sm text-gray-600 hover:text-gray-900 transition-colors"
                  >
                    {link.name}
                  </Link>
                ))}
              </div>
            </div>

            {/* Desktop CTA */}
            <Button className="hidden md:flex px-6 py-5 font-sans rounded-full">
              Contact Us
            </Button>

            {/* Mobile — hamburger */}
            <button
              onClick={() => setOpen((p) => !p)}
              className="md:hidden flex items-center justify-center w-9 h-9 rounded-full border border-gray-200 text-gray-700 hover:bg-gray-50 transition-colors"
              aria-label="Toggle menu"
            >
              {open ? <X size={18} /> : <Menu size={18} />}
            </button>
          </div>
        </div>

        {/* Mobile drawer */}
        <div
          className={`md:hidden overflow-hidden transition-all duration-300 ease-in-out ${
            open ? "max-h-96 opacity-100" : "max-h-0 opacity-0"
          }`}
        >
          <div className="px-5 pb-6 pt-2 flex flex-col gap-1 border-t border-gray-100">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                onClick={() => setOpen(false)}
                className="text-sm text-gray-600 hover:text-gray-900 py-3 border-b border-gray-100 last:border-none transition-colors"
              >
                {link.name}
              </Link>
            ))}
            <Button className="mt-4 w-full py-5 font-sans rounded-full">
              Contact Us
            </Button>
          </div>
        </div>
      </nav>
    </>
  );
};

export default Navbar;
