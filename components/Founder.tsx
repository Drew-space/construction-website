import React from "react";

const Founder = () => {
  return (
    <section className="container font-sans  mt-16 mx-auto">
      <div className="text-center mt-16 font-sans tracking-tight">
        <h2>MEET THE EXPERTS</h2>
        <p className="text-4xl">
          {" "}
          Skilled Professionals Behind <br />
          Every Build
        </p>
      </div>
      <TeamGrid />
    </section>
  );
};

export default Founder;

const team = [
  {
    name: "Daniel Reyes",
    role: "Lead Structural Engineer",
    image: "https://images.unsplash.com/photo-1607746882042-944635dfe10e",
  },
  {
    name: "Maya Chen",
    role: "Senior Project Manager",
    image: "https://images.unsplash.com/photo-1580489944761-15a19d654956",
  },
  {
    name: "Jamal Wright",
    role: "Master Carpenter & Foreman",
    image: "https://images.unsplash.com/photo-1603415526960-f7e0328c63b1",
  },
  {
    name: "Daniel Reyes",
    role: "Lead Structural Engineer",
    image: "https://images.unsplash.com/photo-1595152772835-219674b2a8a6",
  },
];

function TeamGrid() {
  return (
    <section className="container mx-auto px-4 py-20">
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-10">
        {team.map((member, i) => (
          <div key={i} className="group">
            {/* Image Card */}
            <div className="relative rounded-3xl overflow-hidden bg-gray-100">
              <img
                src={`${member.image}?auto=format&fit=crop&w=800&q=80`}
                alt={member.name}
                className="w-full h-[260px] object-cover transition group-hover:scale-105"
              />
            </div>

            {/* Text */}
            <div className="mt-4">
              <h3 className="font-semibold text-lg tracking-tight">
                {member.name}
              </h3>
              <p className="text-gray-500 text-sm">{member.role}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
