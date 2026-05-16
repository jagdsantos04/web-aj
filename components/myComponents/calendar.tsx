"use client";

import { Button } from "@/components/ui/button";
import { Check } from "lucide-react";
import { useState } from "react";

const months = [
  "Jan", "Fev", "Mar", "Abr", "Mai", "Jun",
  "Jul", "Ago", "Set", "Out", "Nov", "Dez"
];

export default function MonthPicker({ staticCalendar }: { staticCalendar: boolean }) {

  const currentYear = new Date().getFullYear();
  const [year, setYear] = useState<number>(currentYear);

  return (
    <div className="max-w-6xl mx-auto rounded-3xl bg-gradient-to-br from-slate-950 via-slate-900 to-slate-800 p-6 shadow-2xl border border-white/10">
      <div className="flex items-center justify-between gap-4 mb-6">
        <div>
          {staticCalendar && (
            <p className="text-sm uppercase tracking-[0.25em] text-slate-400">Cotas pagas</p>
          )}
          <h2 className="text-3xl font-semibold text-white">Ano {year}</h2>
        </div>

        <div className="flex items-center gap-2 rounded-full bg-white/5 p-1">
          <Button
            variant="ghost"
            className="h-11 w-11 rounded-full text-slate-200 hover:bg-white/10 cursor-pointer"
            onClick={() => setYear((y) => y == 2026 ? y : y - 1)}
          >
            ←
          </Button>
          <Button
            variant="ghost"
            className="h-11 w-11 rounded-full text-slate-200 hover:bg-white/10 cursor-pointer"
            onClick={() => setYear((y) => y + 1)}
          >
            →
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-3 gap-3 sm:grid-cols-4">
        {months.map((month, i) => (
          staticCalendar ? (
            <div key={i} className={`group relative rounded-3xl border border-white/10 px-4 py-3 text-center text-sm font-medium transition-all duration-300 shadow-sm focus:outline-none focus:ring-2 focus:ring-sky-400/60 bg-white/5 text-slate-100 hover:bg-white/10"`}>
              <span className="block text-base font-semibold">{month}</span>
            </div>
          ) : (
            <Month key={i} month={month} />
          )
        ))}
      </div>
    </div>
  );
}

function Month({ month }: { month: string }) {
  const [selected, setSelected] = useState(false);

  return (
    <button
      type="button"
      onClick={() => setSelected((current) => !current)}
      className={`group relative rounded-3xl border border-white/10 px-4 py-3 text-center text-sm font-medium transition-all duration-300 shadow-sm focus:outline-none focus:ring-2 focus:ring-sky-400/60 cursor-pointer bg-white/5 text-slate-100 hover:bg-white/10"`}
    >
      <span className="block text-base font-semibold">{month}</span>
      {selected && <span className="mt-1 block text-xs text-slate-400 group-hover:text-slate-200 flex items-center justify-center"><Check className="size-4" /></span>}
    </button>
  );
}