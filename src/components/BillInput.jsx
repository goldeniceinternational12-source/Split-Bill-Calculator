import { ReceiptText } from "lucide-react";

export default function BillInput({ value, onChange }) {
  return (
    <div>
      <label
        htmlFor="bill"
        className="mb-2 block text-sm font-semibold text-slate-700"
      >
        Bill amount
      </label>

      <div className="flex items-center gap-3 rounded-xl border
        border-stone-200 bg-white px-4 py-3
        focus-within:border-emerald-700">

        <ReceiptText size={20} className="text-stone-400" />

        <span className="text-lg font-semibold text-stone-500">
          ₦
        </span>

        <input
          id="bill"
          type="number"
          min="0"
          step="0.01"
          placeholder="0.00"
          value={value}
          onChange={(e) => {
            const next = e.target.value;
            if (next === "" || Number(next) >= 0) {
              onChange(next);
            }
          }}
          className="w-full bg-transparent text-xl font-semibold
            text-slate-900 outline-none"
        />
      </div>
    </div>
  );
}