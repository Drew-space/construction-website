// import { ArrowUpRight } from "lucide-react";
// import React from "react";

// const CTA = () => {
//   return (
//     <section className="container font-sans mt-16 mx-auto">
//       <div className="relative bg-[url('/image/CTA.jpg')] bg-cover bg-center h-88 rounded-xl overflow-hidden">
//         {/* Overlay */}
//         <div className="absolute inset-0 bg-gradient-to-r from-black from-30% via-black/60 via-70% to-transparent"></div>

//         {/* Content wrapper (FIXED) */}
//         <div className="relative z-10 h-full flex flex-col justify-center items-start p-10 max-w-xl">
//           <h1 className="text-white text-3xl  tracking-tight leading-tight">
//             Ready to Build <br /> Something Great
//           </h1>

//           <p className="text-white/80 mt-3">
//             From concept to completion, we&apos;re here to turn your vision into
//             reality. Let&apos;s build something great together.
//           </p>

//           <button className="mt-6 bg-white flex items-center gap-3 text-black px-6 py-3 rounded-full font-medium hover:bg-gray-200 transition">
//             <span>Start Your Project Today</span>
//             <ArrowUpRight className="w-4 h-4" />
//           </button>
//         </div>
//       </div>
//     </section>
//   );
// };

// export default CTA;

import { ArrowUpRight } from "lucide-react";
import React from "react";

const CTA = () => {
  return (
    <section className="container px-3 font-sans mt-16 mx-auto">
      <div className="relative bg-[url('/image/CTA.jpg')] bg-cover bg-center h-[420px] md:h-88 rounded-xl overflow-hidden">
        {/* MOBILE overlay (full dark) */}
        <div className="absolute inset-0 bg-black/70 md:hidden"></div>

        {/* DESKTOP overlay (left fade) */}
        <div className="hidden md:block absolute inset-0 bg-gradient-to-r from-black from-30% via-black/60 via-70% to-transparent"></div>

        {/* CONTENT */}
        <div
          className="
          relative z-10 h-full flex flex-col justify-center
          text-center items-center px-6
          md:text-left md:items-start md:p-10 md:max-w-xl
        "
        >
          <h1 className="text-white text-3xl md:text-3xl tracking-tight leading-tight">
            Ready to Build <br /> Something Great
          </h1>

          <p className="text-white/80 mt-3 max-w-md">
            From concept to completion, we&apos;re here to turn your vision into
            reality. Let&apos;s build something great together.
          </p>

          <button className="mt-6 bg-white flex items-center gap-3 text-black px-6 py-3 rounded-full font-medium hover:bg-gray-200 transition">
            <span>Start Your Project Today</span>
            <ArrowUpRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </section>
  );
};

export default CTA;
