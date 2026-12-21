"use client";
import { useState } from "react";
import { Check, RotateCcw } from "lucide-react";

export default function InteractivePujaChecklist({
  items,
  steps,
}: {
  items: string[];
  steps: string[];
}) {
  const [checkedItems, setCheckedItems] = useState<number[]>([]);
  const [completedSteps, setCompletedSteps] = useState<number[]>([]);

  const toggleItem = (idx: number) =>
    setCheckedItems((prev) =>
      prev.includes(idx) ? prev.filter((i) => i !== idx) : [...prev, idx]
    );

  const toggleStep = (idx: number) =>
    setCompletedSteps((prev) =>
      prev.includes(idx) ? prev.filter((i) => i !== idx) : [...prev, idx]
    );

  const stepProgress = steps.length > 0 ? Math.round((completedSteps.length / steps.length) * 100) : 0;
  const itemProgress = items.length > 0 ? Math.round((checkedItems.length / items.length) * 100) : 0;

  return (
    <div className="space-y-10">
      {/* Samagri Checklist */}
      <section>
        <div className="flex items-center justify-between gap-4 mb-4 flex-wrap">
          <div className="flex items-center gap-3">
            <span className="text-xl">🌸</span>
            <h2 className="text-xl font-bold text-gray-900">
              Required Items (Samagri Checklist)
            </h2>
          </div>
          <div className="flex items-center gap-3">
            <span className="text-xs font-semibold text-amber-700 bg-amber-100 px-3 py-1 rounded-full">
              {checkedItems.length}/{items.length} ready ({itemProgress}%)
            </span>
            {checkedItems.length > 0 && (
              <button
                onClick={() => setCheckedItems([])}
                className="text-xs text-gray-500 hover:text-orange-600 inline-flex items-center gap-1"
              >
                <RotateCcw className="w-3 h-3" /> Reset
              </button>
            )}
          </div>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
          {items.map((item, i) => {
            const done = checkedItems.includes(i);
            return (
              <button
                key={i}
                type="button"
                onClick={() => toggleItem(i)}
                className={`flex items-start gap-3 text-left p-3 rounded-xl border transition-all ${
                  done
                    ? "bg-green-50 border-green-200 text-gray-500"
                    : "bg-white border-amber-100 text-gray-700 hover:border-orange-300"
                }`}
              >
                <span
                  className={`w-5 h-5 rounded-md border flex items-center justify-center flex-shrink-0 mt-0.5 transition-colors ${
                    done
                      ? "bg-green-600 border-green-600 text-white"
                      : "border-amber-300 bg-white"
                  }`}
                >
                  {done && <Check className="w-3.5 h-3.5" />}
                </span>
                <span className={`text-sm ${done ? "line-through opacity-75" : ""}`}>{item}</span>
              </button>
            );
          })}
        </div>
      </section>

      {/* Guided Step-by-Step Puja Mode */}
      <section>
        <div className="flex items-center justify-between gap-4 mb-3 flex-wrap">
          <div className="flex items-center gap-3">
            <span className="text-xl">📋</span>
            <h2 className="text-xl font-bold text-gray-900">Guided Step-by-Step Procedure</h2>
          </div>
          <div className="flex items-center gap-3">
            <span className="text-xs font-semibold text-orange-700 bg-orange-100 px-3 py-1 rounded-full">
              {completedSteps.length}/{steps.length} done ({stepProgress}%)
            </span>
            {completedSteps.length > 0 && (
              <button
                onClick={() => setCompletedSteps([])}
                className="text-xs text-gray-500 hover:text-orange-600 inline-flex items-center gap-1"
              >
                <RotateCcw className="w-3 h-3" /> Reset
              </button>
            )}
          </div>
        </div>

        {/* Progress Bar */}
        <div className="w-full h-2.5 bg-amber-100 rounded-full overflow-hidden mb-5">
          <div
            className="h-full bg-gradient-to-r from-orange-500 to-amber-500 transition-all duration-300"
            style={{ width: `${stepProgress}%` }}
          />
        </div>

        {stepProgress === 100 && (
          <div className="mb-4 bg-green-50 border border-green-200 rounded-xl p-4 text-center text-green-800 text-sm font-medium">
            🙏 Puja complete! May peace, auspiciousness, and grace bless your home.
          </div>
        )}

        <div className="space-y-3">
          {steps.map((step, i) => {
            const done = completedSteps.includes(i);
            return (
              <button
                key={i}
                type="button"
                onClick={() => toggleStep(i)}
                className={`w-full flex items-start gap-4 text-left border rounded-xl p-4 transition-all ${
                  done
                    ? "bg-green-50 border-green-200"
                    : "bg-white border-amber-100 hover:border-orange-300"
                }`}
              >
                <div
                  className={`w-7 h-7 rounded-full text-xs font-bold flex items-center justify-center flex-shrink-0 transition-colors ${
                    done
                      ? "bg-green-600 text-white"
                      : "bg-gradient-to-br from-orange-500 to-amber-600 text-white"
                  }`}
                >
                  {done ? <Check className="w-4 h-4" /> : i + 1}
                </div>
                <p className={`text-sm leading-relaxed ${done ? "text-gray-500 line-through" : "text-gray-700"}`}>
                  {step}
                </p>
              </button>
            );
          })}
        </div>
      </section>
    </div>
  );
}
