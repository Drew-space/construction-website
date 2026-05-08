// import {
//   Building2,
//   Road,
//   Hammer,
//   Truck,
//   Factory,
//   Wrench,
//   Leaf,
//   Globe,
//   HouseHeart,
// } from "lucide-react";
// import Image from "next/image";
// import React from "react";
// import { Button } from "./ui/button";

// const About = () => {
//   const stats = {
//     "Projects Completed": "48+",
//     "Team Members": "400+",
//     "Client Retention Rate": "92%",
//     "Success Launches": "150+",
//   };
//   return (
//     <section className="container font-sansmt-16 mx-auto">
//       <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-8">
//         {Object.entries(stats).map(([label, value]) => (
//           <div key={label} className=" p-4 rounded-lg text-center">
//             <p className="text-2xl ">{value}</p>
//             <p className="text-muted-foreground">{label}</p>
//           </div>
//         ))}
//       </div>

//       <InfiniteCarousel />

//       <div className="mt-16 bg-[#f8fafb] p-10 rounded-2xl">
//         <div className="">
//           <div className="text-sm">OUR IMPACT</div>
//           <div className="text-4xl  tracking-loose mt-2 mb-8">
//             We Build to Last - <br />
//             For People, Communities, and the Planet.
//           </div>
//         </div>
//         <div className=" flex justify-between  items-center gap-10">
//           <div className="relative w-[45%] h-96 rounded-md overflow-hidden">
//             <Image
//               src="/image/solar.png"
//               alt="Solar"
//               fill
//               className="object-cover"
//             />
//           </div>

//           <div className=" w-[50%] ">
//             <OurImpact />
//           </div>
//         </div>
//       </div>
//     </section>
//   );
// };

// export default About;

import {
  Building2,
  Road,
  Hammer,
  Truck,
  Factory,
  Wrench,
  Leaf,
  Globe,
  HouseHeart,
} from "lucide-react";
import Image from "next/image";
import React from "react";
import { Button } from "./ui/button";

const About = () => {
  const stats = {
    "Projects Completed": "48+",
    "Team Members": "400+",
    "Client Retention Rate": "92%",
    "Success Launches": "150+",
  };

  return (
    <section className="container font-sans mt-16 mx-auto px-4">
      {/* STATS */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-8">
        {Object.entries(stats).map(([label, value]) => (
          <div key={label} className="p-4 rounded-lg text-center">
            <p className="text-xl md:text-2xl font-medium">{value}</p>
            <p className="text-muted-foreground text-sm">{label}</p>
          </div>
        ))}
      </div>

      <InfiniteCarousel />

      {/* IMPACT SECTION */}
      <div className="mt-16 bg-[#f8fafb] p-6 md:p-10 rounded-2xl">
        <div>
          <div className="text-sm">OUR IMPACT</div>

          <div className="text-2xl md:text-4xl tracking-tight mt-2 mb-8">
            We Build to Last - <br />
            For People, Communities, and the Planet.
          </div>
        </div>

        {/* IMAGE + CONTENT */}
        <div className="flex flex-col lg:flex-row gap-10 items-start">
          {/* IMAGE */}
          <div className="relative w-full lg:w-[45%] h-64 md:h-96 rounded-md overflow-hidden">
            <Image
              src="/image/solar.png"
              alt="Solar"
              fill
              className="object-cover"
            />
          </div>

          {/* TEXT */}
          <div className="w-full lg:w-[50%]">
            <OurImpact />
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;

function OurImpact() {
  const items = [
    {
      heading: "Sustainable by Design",
      text: "from recycled materials to energy-efficient  builds, we reduce environmental impact at every phase",
      icon: Leaf,
    },
    {
      heading: "Community-First Approach",
      text: "we prioritize the needs and well-being of the communities we serve",
      icon: Globe,
    },
    {
      heading: "Future-Ready Infrastructure",
      text: "we design and build infrastructure that can adapt to future challenges",
      icon: HouseHeart,
    },
  ];
  return (
    <div className="font-sans tracking-tight">
      {items.map((item, i) => {
        const Icon = item.icon;
        return (
          <div key={i} className="flex  gap-4 mb-8">
            <Icon className="w-8 h-8 text-black/65" />
            <div>
              <h3 className="text-lg">{item.heading}</h3>
              <p className="text-muted-foreground">{item.text}</p>
            </div>
          </div>
        );
      })}
      <Button className=" px-12 py-4 rounded-full"> Contact Us </Button>
    </div>
  );
}

function InfiniteCarousel() {
  const items = [
    { text: "Utility", icon: Wrench },
    { text: "Retaining", icon: Building2 },
    { text: "Engineering", icon: Factory },
    { text: "Highway", icon: Road },
    { text: "Civil Construction", icon: Hammer },
    { text: "Infrastructure", icon: Truck },
  ];

  return (
    <div className="bg-black py-3 mt-16 rounded-lg">
      <div className="overflow-hidden w-full">
        {/* track */}
        <div className="flex w-max animate-scroll">
          {/* FIRST SET */}
          <div className="flex gap-4 pr-4">
            {items.map((item, i) => {
              const Icon = item.icon;

              return (
                <div
                  key={i}
                  className="flex items-center gap-3 px-6 py-3 rounded-xl"
                >
                  <Icon className="w-5 h-5 text-white" />
                  <span className="text-white text-sm font-medium">
                    {item.text}
                  </span>
                </div>
              );
            })}
          </div>

          {/* DUPLICATE SET (hidden from screen readers) */}
          <div className="flex gap-4 pr-4" aria-hidden="true">
            {items.map((item, i) => {
              const Icon = item.icon;

              return (
                <div
                  key={i}
                  className="flex items-center gap-3 px-6 py-3 rounded-xl "
                >
                  <Icon className="w-5 h-5 text-white" />
                  <span className="text-white text-sm font-medium">
                    {item.text}
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
