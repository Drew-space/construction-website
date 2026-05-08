// import React from "react";
// import { Avatar, AvatarFallback, AvatarGroup, AvatarImage } from "./ui/avatar";
// import Image from "next/image";

// const Hero = () => {
//   return (
//     <section className="container  mt-16 mx-auto">
//       <div className=" flex flex-col gap-6 ">
//         <div className="">
//           <div className=" flex itme justify-between">
//             <div className="font-sans t">
//               <p className="tracking-tighter text-black">HOME / ABOUT US</p>
//               <h1 className="text-4xl leading-tight ">
//                 Journey towards the <br /> excellence
//               </h1>
//             </div>
//             <div className="flex flex-col gap-4 max-w-lg">
//               <AvatarGroup className="">
//                 <Avatar>
//                   <AvatarImage
//                     src="https://github.com/shadcn.png"
//                     alt="@shadcn"
//                   />
//                   <AvatarFallback>CN</AvatarFallback>
//                 </Avatar>
//                 <Avatar>
//                   <AvatarImage
//                     src="https://github.com/maxleiter.png"
//                     alt="@maxleiter"
//                   />
//                   <AvatarFallback>LR</AvatarFallback>
//                 </Avatar>
//                 <Avatar>
//                   <AvatarImage
//                     src="https://github.com/evilrabbit.png"
//                     alt="@evilrabbit"
//                   />
//                   <AvatarFallback>ER</AvatarFallback>
//                 </Avatar>
//               </AvatarGroup>
//               <p className="text-muted-foreground font-sans tracking-tight">
//                 BuildNest is a leading construction and civil engineering firm
//                 committed to excellence, innovation, and sustainable building
//                 solutions, trusted for quality and reliability.
//               </p>
//             </div>
//           </div>
//           <div className=""></div>
//         </div>

//         {/* images  */}

//         <div className="w-full max-w-5xl mt-10 ">
//           <div className="flex gap-4 w-full">
//             <div className="relative w-[40%] h-45 md:h-80 rounded-4xl overflow-hidden">
//               <Image
//                 src="/image/hero0.jpg"
//                 alt="Law"
//                 fill
//                 className="object-cover"
//               />
//             </div>

//             <div className="relative w-[60%]   h-45 md:h-80 rounded-4xl overflow-hidden">
//               <Image
//                 src="/image/hero1.png"
//                 alt="Platform"
//                 fill
//                 className="object-cover"
//               />
//             </div>
//           </div>
//         </div>
//         <div className="flex font-sans tracking-tight justify-between items-center">
//           <p className="">OUR STORY</p>
//           <p className="max-w-lg ">
//             BuildNest is dedicated to superior construction and civil
//             engineering. With decades of experience, we become a leader in
//             innovative, sustainable building project practices.
//           </p>
//         </div>
//       </div>
//     </section>
//   );
// };

// export default Hero;

import React from "react";
import { Avatar, AvatarFallback, AvatarImage } from "./ui/avatar";
import Image from "next/image";

const Hero = () => {
  return (
    <section className="container mt-16 mx-auto px-4">
      <div className="flex flex-col gap-10">
        {/* TOP TEXT SECTION */}
        <div className="flex flex-col lg:flex-row lg:justify-between gap-10">
          {/* LEFT */}
          <div className="font-sans">
            <p className="tracking-tighter text-black text-sm">ABOUT US</p>

            <h1 className="text-2xl md:text-3xl lg:text-4xl leading-tight mt-2">
              Journey towards the <br /> excellence
            </h1>
          </div>

          {/* RIGHT */}
          <div className="flex flex-col gap-4 max-w-lg">
            <div className="flex">
              <Avatar className="relative z-30">
                <AvatarImage src="https://github.com/shadcn.png" />
                <AvatarFallback>CN</AvatarFallback>
              </Avatar>

              <Avatar className="-ml-3 z-20">
                <AvatarImage src="https://github.com/maxleiter.png" />
                <AvatarFallback>LR</AvatarFallback>
              </Avatar>

              <Avatar className="-ml-3 z-10">
                <AvatarImage src="https://github.com/evilrabbit.png" />
                <AvatarFallback>ER</AvatarFallback>
              </Avatar>
            </div>

            <p className="text-muted-foreground font-sans tracking-tight text-sm md:text-base">
              BuildNest is a leading construction and civil engineering firm
              committed to excellence, innovation, and sustainable building
              solutions, trusted for quality and reliability.
            </p>
          </div>
        </div>

        {/* IMAGES */}
        <div className="w-full mt-6">
          <div className="flex flex-col md:flex-row gap-4 w-full">
            <div className="relative w-full md:w-[40%] h-60 md:h-80 rounded-3xl overflow-hidden">
              <Image
                src="/image/hero0.jpg"
                alt="Law"
                fill
                className="object-cover"
              />
            </div>

            <div className="relative w-full md:w-[60%] h-60 md:h-80 rounded-3xl overflow-hidden">
              <Image
                src="/image/hero1.png"
                alt="Platform"
                fill
                className="object-cover"
              />
            </div>
          </div>
        </div>

        {/* BOTTOM TEXT */}
        <div className="flex flex-col md:flex-row gap-4 md:justify-between md:items-center font-sans tracking-tight">
          <p className="text-sm md:text-base">OUR STORY</p>

          <p className="max-w-lg text-sm md:text-base text-gray-600">
            BuildNest is dedicated to superior construction and civil
            engineering. With decades of experience, we become a leader in
            innovative, sustainable building project practices.
          </p>
        </div>
      </div>
    </section>
  );
};

export default Hero;
