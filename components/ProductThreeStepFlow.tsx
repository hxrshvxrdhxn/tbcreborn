import React from "react";

export type ProductStep = {
  title: string;
  body: string;
};

// Every step of a product, shown once as a plain numbered list. (It used to show three cards with
// "01" and "Stage 1" badges, and fold the rest behind a "View all steps" toggle.)
export default function ProductThreeStepFlow({
  steps,
  productName,
}: {
  steps: ProductStep[];
  productName: string;
}) {
  return (
    <div className="w-full max-w-3xl mx-auto">
      <h2 className="font-display font-semibold text-[clamp(22px,2.6vw,30px)] text-ink mb-6">
        How {productName} works
      </h2>
      <ol className="list-decimal pl-6 space-y-5 marker:font-display marker:font-semibold marker:text-forest">
        {steps.map((s) => (
          <li key={s.title} className="pl-2">
            <h3 className="font-display font-semibold text-[17px] text-ink mb-1">{s.title}</h3>
            <p className="text-[15px] text-mid-grey leading-relaxed">{s.body}</p>
          </li>
        ))}
      </ol>
    </div>
  );
}
