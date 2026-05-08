import { Award, HardHat, ShieldCheck, TrendingUp } from "lucide-react";
import React from "react";

const Ourvalues = () => {
  return (
    <section className="container font-sans mt-16 mx-auto">
      <div className="text-center mt-16 font-sans tracking-tight px-4">
        <h2 className="text-xl font-semibold">Our Values</h2>

        <p className="text-2xl sm:text-3xl mt-2 leading-snug">
          Core Values That guide Everyday <br /> Project, Decision, and
          Partnership
        </p>
      </div>

      <ValuesCard />
    </section>
  );
};

export default Ourvalues;

function ValuesCard() {
  const cards = [
    {
      title: "Excellence in Execution",
      description:
        "We uphold the highest standards in craftsmanship, planning, and delivery — ensuring every project is completed with precision, durability, and pride",
      icon: Award,
    },
    {
      title: "Safety First, Always",
      description:
        "Safety is non-negotiable. From daily site checks to OSHA-compliant protocols, we protect every worker, client, and community we serve",
      icon: HardHat,
    },
    {
      title: "Integrity & Transparency",
      description:
        "No hidden costs, no broken promises. We believe in honest communication, clear contracts, and doing the right thing — even when no one is watching",
      icon: ShieldCheck,
    },
    {
      title: "Sustainable Progress",
      description:
        "We build for the future — using eco-conscious materials, efficient methods, and long-term thinking to reduce impact and increase value",
      icon: TrendingUp,
    },
  ];

  return (
    <section className="w-full py-12 font-sans tracking-tight bg-white">
      <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {cards.map((card, index) => {
          const Icon = card.icon;

          return (
            <div
              key={index}
              className="bg-[#f8fafb] rounded-3xl p-6 min-h-75 flex flex-col shadow-md transition"
            >
              <div className="w-12 h-12 rounded-full bg-black flex items-center justify-center mb-6">
                <Icon className="w-5 h-5 text-white" />
              </div>

              <h3 className="text-lg font-medium mb-3 leading-snug">
                {card.title}
              </h3>

              <p className="text-gray-600 text-sm leading-6 line-clamp-4">
                {card.description}
              </p>
            </div>
          );
        })}
      </div>
    </section>
  );
}
