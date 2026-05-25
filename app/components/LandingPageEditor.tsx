"use client";

import { useState } from "react";
import { downloadNutritionPDF, type NutritionData } from "../../lib/nutrition-label";
import { isPro } from "../../lib/pro-tier";
import UpgradeModal from "./UpgradeModal";

export default function LandingPageEditor({
  keyword,
  title,
  description,
}: {
  keyword: string;
  title: string;
  description: string;
}) {
  const [data, setData] = useState<NutritionData>({
    servingSize: "",
    servingsPerContainer: "",
    calories: 0,
    caloriesFromFat: 0,
    totalFat: 0,
    saturatedFat: 0,
    transFat: 0,
    polyunsaturatedFat: 0,
    monounsaturatedFat: 0,
    cholesterol: 0,
    sodium: 0,
    totalCarbohydrate: 0,
    dietaryFiber: 0,
    totalSugars: 0,
    addedSugars: 0,
    protein: 0,
    vitaminD: 0,
    calcium: 0,
    iron: 0,
    potassium: 0,
    milk: false,
    eggs: false,
    fish: false,
    shellfish: false,
    treeNuts: false,
    peanuts: false,
    wheat: false,
    soybeans: false,
    ingredients: "",
    notes: "",
  });
  const [productName, setProductName] = useState(title);
  const [showUpgrade, setShowUpgrade] = useState(false);
  const [labelCount, setLabelCount] = useState(0);
  const pro = isPro();

  const update = (field: keyof NutritionData, value: string | number | boolean) =>
    setData((prev) => ({ ...prev, [field]: value }));

  const handleExport = () => {
    if (!pro && labelCount >= 1) {
      setShowUpgrade(true);
      return;
    }
    if (!pro) setLabelCount((c) => c + 1);
    downloadNutritionPDF(data, productName || title, !pro);
  };

  return (
    <div className="min-h-screen bg-zinc-50 px-4 py-8 dark:bg-black">
      {showUpgrade && <UpgradeModal onClose={() => setShowUpgrade(false)} />}

      <div className="mx-auto max-w-4xl space-y-6">
        {/* Hero */}
        <div className="rounded-xl border border-zinc-200 bg-white p-6 dark:border-zinc-800 dark:bg-zinc-900">
          <h1 className="text-2xl font-black text-black dark:text-white">{title}</h1>
          <p className="mt-2 text-zinc-600 dark:text-zinc-400">{description}</p>
          <div className="mt-4 flex gap-3">
            <a
              href="/editor"
              className="rounded-lg bg-indigo-600 px-4 py-2 text-sm font-semibold text-white hover:bg-indigo-700"
            >
              Create Your Label — Free
            </a>
            {!pro && (
              <button
                onClick={() => setShowUpgrade(true)}
                className="rounded-lg border border-zinc-300 px-4 py-2 text-sm font-medium hover:bg-zinc-50 dark:border-zinc-700"
              >
                Upgrade Pro
              </button>
            )}
          </div>
        </div>

        {/* Mini form */}
        <div className="rounded-xl border border-zinc-200 bg-white p-6 dark:border-zinc-800 dark:bg-zinc-900">
          <h2 className="mb-4 text-lg font-bold text-black dark:text-white">Quick Label Preview</h2>
          <div className="grid grid-cols-2 gap-4">
            {(["servingSize", "calories", "totalFat", "sodium", "totalCarbohydrate", "protein"] as (keyof NutritionData)[]).map((field) => (
              <div key={field}>
                <label className="mb-1 block text-xs font-medium text-zinc-600 dark:text-zinc-400">
                  {field.replace(/([A-Z])/g, " $1").trim()}
                </label>
                <input
                  type="number"
                  min="0"
                  value={data[field] as number}
                  onChange={(e) => update(field, Number(e.target.value))}
                  className="w-full rounded-lg border border-zinc-300 px-3 py-2 text-sm dark:border-zinc-700 dark:bg-zinc-800 dark:text-white"
                />
              </div>
            ))}
          </div>

          <div className="mt-4 flex items-center justify-between">
            {!pro && (
              <p className="text-sm text-zinc-500">{1 - labelCount} free export left</p>
            )}
            <button
              onClick={handleExport}
              className="ml-auto rounded-lg bg-indigo-600 px-4 py-2 text-sm font-semibold text-white hover:bg-indigo-700"
            >
              {pro ? "Download PDF" : labelCount < 1 ? "Export Free" : "Upgrade for More"}
            </button>
          </div>
        </div>

        {/* Related pages */}
        <div className="rounded-xl border border-zinc-200 bg-white p-6 dark:border-zinc-800 dark:bg-zinc-900">
          <h2 className="mb-4 text-lg font-bold text-black dark:text-white">Related Tools</h2>
          <div className="grid grid-cols-2 gap-3">
            {[
              ["/nutrition-label-generator", "Nutrition Label Generator"],
              ["/free-nutrition-label-maker", "Free Nutrition Label Maker"],
              ["/cottage-food-nutrition-label", "Cottage Food Nutrition Label"],
              ["/bakery-nutrition-labels", "Bakery Nutrition Labels"],
              ["/fda-nutrition-label-requirements", "FDA Nutrition Label Requirements"],
              ["/printable-nutrition-label-template", "Printable Nutrition Label Template"],
           ].map(([url, label]) => (
              <a
                key={url}
                href={url}
                className="rounded-lg border border-zinc-200 px-4 py-2 text-sm text-indigo-600 hover:bg-zinc-50 dark:border-zinc-800 dark:text-indigo-400"
              >
                {label}
              </a>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}