import { useState } from "react";
import { ReceiptText } from "lucide-react";

import BillInput from "./components/BillInput";
import TipSelector from "./components/TipSelector";
import PeopleSelector from "./components/PeopleSelector";
import ResultPanel from "./components/ResultPanel";

export default function App() {
  const [bill, setBill] = useState("");
  const [tip, setTip] = useState(10);
  const [people, setPeople] = useState(1);
  const [custom, setCustom] = useState(false);

  function resetCalculator() {
    setBill("");
    setTip(10);
    setPeople(1);
    setCustom(false);
  }

  return (
    <main className="min-h-screen px-4 py-10 sm:px-6 lg:py-20">
      <div className="mx-auto max-w-5xl">

        <header className="mb-10 flex items-center gap-4">
          <div className="flex h-12 w-12 items-center justify-center
            rounded-xl bg-emerald-900 text-white">
            <ReceiptText size={25} />
          </div>

          <div>
            <h1 className="text-3xl font-bold tracking-tight
              text-emerald-950">
              Split
            </h1>

            <p className="text-sm text-stone-500">
              Tip & bill calculator
            </p>
          </div>
        </header>

        <div className="rounded-3xl border border-stone-200
          bg-white p-4 shadow-sm sm:p-7">

          <div className="grid items-stretch gap-7 md:grid-cols-2">

            <section className="space-y-6 p-2 sm:p-4">
              <div>
                <h2 className="text-xl font-bold tracking-tight">
                  Split a bill
                </h2>

                <p className="mt-1 text-sm text-stone-500">
                  Enter the bill details to calculate
                  everyone's share.
                </p>
              </div>

              <BillInput
                value={bill}
                onChange={setBill}
              />

              <TipSelector
                tip={tip}
                setTip={setTip}
                custom={custom}
                setCustom={setCustom}
              />

              <PeopleSelector
                people={people}
                setPeople={setPeople}
              />
            </section>

            <ResultPanel
              bill={Math.max(0, Number(bill) || 0)}
              tip={tip}
              people={people}
              onReset={resetCalculator}
            />

          </div>
        </div>

        <footer className="mt-6 text-center text-xs text-stone-500">
          Split · Bill & tip calculator
        </footer>

      </div>
    </main>
  );
}