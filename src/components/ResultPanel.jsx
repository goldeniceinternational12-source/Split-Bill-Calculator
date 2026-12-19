import { RotateCcw } from "lucide-react";

const currency = new Intl.NumberFormat("en-NG", {
  style: "currency",
  currency: "NGN",
  minimumFractionDigits: 2,
});

export default function ResultPanel({
  bill,
  tip,
  people,
  onReset,
}) {
  const tipAmount = bill * (Number(tip) / 100);
  const total = bill + tipAmount;
  const perPerson = total / people;
  const tipPerPerson = tipAmount / people;

  return (
    <section
      aria-live="polite"
      className="flex flex-col rounded-2xl bg-emerald-950
        p-6 text-white sm:p-8"
    >
      <p className="text-sm font-medium text-emerald-200">
        Amount per person
      </p>

      <h2 className="mt-3 break-words text-4xl font-bold
        tracking-tight sm:text-5xl">
        {currency.format(perPerson)}
      </h2>

      <div className="my-6 border-t border-emerald-800" />

      <div className="space-y-4 text-sm">
        <div className="flex justify-between gap-3">
          <span className="text-emerald-200">Tip per person</span>
          <span className="font-semibold">
            {currency.format(tipPerPerson)}
          </span>
        </div>

        <div className="flex justify-between gap-3">
          <span className="text-emerald-200">Total tip</span>
          <span className="font-semibold">
            {currency.format(tipAmount)}
          </span>
        </div>

        <div className="flex justify-between gap-3">
          <span className="text-emerald-200">Total bill</span>
          <span className="font-semibold">
            {currency.format(total)}
          </span>
        </div>
      </div>

      <button
        type="button"
        onClick={onReset}
        className="mt-8 flex w-full items-center justify-center
          gap-2 rounded-xl bg-emerald-200 py-3 font-semibold
          text-emerald-950 transition-colors hover:bg-emerald-100"
      >
        <RotateCcw size={17} />
        Reset calculator
      </button>
    </section>
  );
}