// import React from "react";

// const Project = () => {
//   return (
//     <section className="container font-sans  mt-16 mx-auto">
//       <div className="text-center mt-16 font-sans tracking-tight">
//         <h2>Gallery</h2>
//         <p className="text-4xl">
//           {" "}
//           From Concept to Completion <br />
//           These are what we made
//         </p>
//       </div>

//       <ImageGrid />
//     </section>
//   );
// };

// export default Project;

// function ImageGrid() {
//   return (
//     <div className="space-y-4 mt-8">
//       {/* Row 1 */}
//       <div className="grid grid-cols-[4fr_3fr_2fr] gap-4">
//         <img
//           src="/image/grid1.png"
//           className="w-full h-60 object-cover rounded-xl"
//         />
//         <img
//           src="/image/grid2.png"
//           className="w-full h-60 object-cover rounded-xl"
//         />
//         <img
//           src="/image/grid3.png"
//           className="w-full h-60 object-cover rounded-xl"
//         />
//       </div>

//       {/* Row 2 */}
//       <div className="grid grid-cols-[3fr_3fr_4fr] gap-4">
//         <img
//           src="/image/grid4.png"
//           className="w-full h-60 object-cover rounded-xl"
//         />
//         <img
//           src="/image/grid5.png"
//           className="w-full h-60 object-cover rounded-xl"
//         />
//         <img
//           src="/image/grid6.png"
//           className="w-full h-60 object-cover rounded-xl"
//         />
//       </div>
//     </div>
//   );
// }

// import React from "react";

const Project = () => {
  return (
    <section className="container font-sans mt-16 mx-auto px-4">
      <div className="text-center mt-16 font-sans tracking-tight">
        <h2 className="text-xl md:text-2xl">Gallery</h2>

        <p className="text-2xl md:text-4xl mt-2 leading-snug">
          From Concept to Completion <br />
          These are what we made
        </p>
      </div>

      <ImageGrid />
    </section>
  );
};

export default Project;

function ImageGrid() {
  return (
    <div className="space-y-4 mt-8">
      {/* ROW 1 */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <img
          src="/image/grid1.png"
          className="w-full h-60 object-cover rounded-xl"
        />

        <img
          src="/image/grid2.png"
          className="w-full h-60 object-cover rounded-xl"
        />

        <img
          src="/image/grid3.png"
          className="w-full h-60 object-cover rounded-xl"
        />
      </div>

      {/* ROW 2 */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <img
          src="/image/grid4.png"
          className="w-full h-60 object-cover rounded-xl"
        />

        <img
          src="/image/grid5.png"
          className="w-full h-60 object-cover rounded-xl"
        />

        <img
          src="/image/grid6.png"
          className="w-full h-60 object-cover rounded-xl"
        />
      </div>
    </div>
  );
}
