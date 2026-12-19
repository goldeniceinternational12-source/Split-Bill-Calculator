import { Minus, Plus, Users } from "lucide-react";

export default function PeopleSelector({ people, setPeople }) {
  return (
    <div>
      <label className="mb-2 block text-sm font-semibold text-slate-700">
        Number of people
      </label>

      <div className="flex items-center justify-between rounded-xl
        border border-stone-200 bg-white p-3">

        <div className="flex items-center gap-3 pl-1">
          <Users size={20} className="text-stone-400" />
          <span className="font-semibold">{people}</span>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            aria-label="Remove one person"
            disabled={people <= 1}
            onClick={() => setPeople((p) => Math.max(1, p - 1))}
            className="rounded-lg bg-stone-100 p-2
              hover:bg-stone-200 disabled:opacity-40"
          >
            <Minus size={18} />
          </button>

          <button
            type="button"
            aria-label="Add one person"
            onClick={() => setPeople((p) => p + 1)}
            className="rounded-lg bg-stone-100 p-2
              hover:bg-stone-200"
          >
            <Plus size={18} />
          </button>
        </div>
      </div>
    </div>
  );
}