"use client";

import { useEffect, useState } from "react";

export default function Chart({ categoryTotals }) {
  const total = Object.values(categoryTotals).reduce(
    (a, b) => a + b,
    0
  );

  const [animated, setAnimated] = useState(false);

  useEffect(() => {
    setAnimated(true);
  }, []);

  let current = 0;

  const colors = {
    Food: "#000000",
    Travel: "#444444",
    Shopping: "#777777",
    Other: "#bbbbbb",
  };

  const slices = Object.entries(categoryTotals).map(
    ([category, value]) => {
      const percent = total ? (value / total) * 100 : 0;

      const slice = {
        category,
        value,
        percent,
        start: current,
        end: current + percent,
        color: colors[category] || "#999999",
      };

      current += percent;

      return slice;
    }
  );

  const gradient = slices
    .map(
      (s) =>
        `${s.color} ${s.start}% ${s.end}%`
    )
    .join(", ");

  return (
    <div className="bg-white rounded-2xl p-6 shadow mt-10">

      <h2 className="text-2xl font-bold mb-8 text-center">
        Spending Breakdown
      </h2>

      <div className="flex flex-col items-center justify-center gap-8">

        {/* DONUT */}
       <div className={`relative w-64 h-64 rounded-full transition-all duration-1000 ease-out ${
    animated ? "scale-100 opacity-100" : "scale-95 opacity-0"
  }`}
  style={{
    background: `conic-gradient(${gradient})`,
    filter: "blur(0px)",
  }}
>
  {/* smoothing overlay */}
  <div className="absolute inset-0 rounded-full bg-white/5" />
</div>


<div className="absolute inset-0 rounded-full ring-1 ring-black/5" />
          {/* INNER CIRCLE */}
<div className="absolute w-36 h-36 bg-white rounded-full shadow-md flex items-center justify-center">         
       <div className="text-center">
              <p className="text-gray-500 text-xs">Total</p>
              <p className="font-bold text-lg">
                {total} KM
              </p>
            </div>
          </div>

        </div>

        {/* LEGEND */}
        <div className="flex flex-wrap justify-center gap-6">

          {slices.map((s) => (
            <div
              key={s.category}
              className="flex items-center gap-2 text-sm hover:scale-105 transition"
            >
              <div
                className="w-3 h-3 rounded-full"
                style={{ background: s.color }}
              />

              <span>
                {s.category} ({Math.round(s.percent)}%)
              </span>
            </div>
          ))}

        </div>

      </div>
          
  );
}