const percentages = [5, 10, 15, 20, 25];

export default function TipSelector({
  tip,
  setTip,
  custom,
  setCustom,
}) {
  return (
    <div>
      <label className="mb-3 block text-sm font-semibold text-slate-700">
        Tip percentage
      </label>

      <div className="grid grid-cols-3 gap-3">
        {percentages.map((percent) => (
          <button
            key={percent}
            type="button"
            aria-pressed={!custom && tip === percent}
            onClick={() => {
              setCustom(false);
              setTip(percent);
            }}
            className={`rounded-xl px-3 py-3 font-semibold
              transition-colors ${
              !custom && tip === percent
                ? "bg-emerald-900 text-white"
                : "bg-stone-100 text-slate-700 hover:bg-stone-200"
            }`}
          >
            {percent}%
          </button>
        ))}

        <button
          type="button"
          aria-pressed={custom}
          onClick={() => {
            setCustom(true);
            setTip("");
          }}
          className={`rounded-xl px-3 py-3 font-semibold ${
            custom
              ? "bg-emerald-900 text-white"
              : "bg-stone-100 text-slate-700 hover:bg-stone-200"
          }`}
        >
          Custom
        </button>
      </div>

      {custom && (
        <div className="mt-3 flex items-center gap-2 rounded-xl
          border border-stone-300 px-4 py-3">

          <input
            type="number"
            aria-label="Custom tip percentage"
            min="0"
            max="100"
            placeholder="Enter tip"
            value={tip}
            onChange={(e) => {
              const value = e.target.value;
              if (value === "" ||
                (Number(value) >= 0 && Number(value) <= 100)) {
                setTip(value);
              }
            }}
            className="w-full bg-transparent outline-none"
          />

          <span>%</span>
        </div>
      )}
    </div>
  );
}