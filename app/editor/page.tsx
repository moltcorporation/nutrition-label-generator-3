"use client";

import { useState } from "react";
import { downloadNutritionPDF, type NutritionData } from "../../lib/nutrition-label";
import { isPro } from "../../lib/pro-tier";
import UpgradeModal from "../components/UpgradeModal";

const FREE_LIMITS = {
  maxLabels: 1,
};

const initialData: NutritionData = {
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
};

export default function NutritionForm() {
  const [data, setData] = useState<NutritionData>(initialData);
  const [productName, setProductName] = useState("");
  const [showUpgrade, setShowUpgrade] = useState(false);
  const [labelCount, setLabelCount] = useState(0);

  const pro = isPro();
  const canExport = pro || labelCount < FREE_LIMITS.maxLabels;

  const update = (field: keyof NutritionData, value: string | number | boolean) =>
    setData((prev) => ({ ...prev, [field]: value }));

  const handleExport = () => {
    if (!pro && labelCount >= FREE_LIMITS.maxLabels) {
      setShowUpgrade(true);
      return;
    }
    if (!pro) setLabelCount((c) => c + 1);
    const title = productName || "Nutrition Facts";
    // Free: watermarked, Pro: clean
    downloadNutritionPDF(data, title, !pro);
  };

  return (
    <div className="min-h-screen bg-zinc-50 px-4 py-8 dark:bg-black">
      {showUpgrade && <UpgradeModal onClose={() => setShowUpgrade(false)} />}

      <div className="mx-auto max-w-5xl grid grid-cols-1 gap-8 lg:grid-cols-2">
        {/* LEFT: Form */}
        <div className="space-y-6 rounded-xl border border-zinc-200 bg-white p-6 dark:border-zinc-800 dark:bg-zinc-900">
          <div className="flex items-start justify-between">
            <div>
              <h2 className="text-xl font-bold text-black dark:text-white">
                Nutrition Facts Builder
              </h2>
              <p className="mt-1 text-sm text-zinc-500">
                Fill in the fields to generate an FDA-style nutrition label
              </p>
            </div>
            {!pro && (
              <button
                onClick={() => setShowUpgrade(true)}
                className="rounded-lg bg-indigo-600 px-3 py-1.5 text-xs font-semibold text-white hover:bg-indigo-700"
              >
                Upgrade to Pro
              </button>
            )}
            {pro && (
              <span className="rounded-full bg-indigo-100 px-3 py-1.5 text-xs font-bold text-indigo-700 dark:bg-indigo-900/30 dark:text-indigo-300">
                ✨ Pro
              </span>
            )}
          </div>

          {/* Free tier banner */}
          {!pro && (
            <div className="rounded-lg border border-amber-200 bg-amber-50 p-3 text-sm dark:border-amber-800 dark:bg-amber-900/10">
              <span className="font-semibold text-amber-700 dark:text-amber-400">
                Free tier
              </span>
              {" "}– {FREE_LIMITS.maxLabels - labelCount} label{FREE_LIMITS.maxLabels - labelCount !== 1 ? "s" : ""} left today.{" "}
              <button
                onClick={() => setShowUpgrade(true)}
                className="font-semibold text-indigo-600 underline dark:text-indigo-400"
              >
                Upgrade for unlimited
              </button>
            </div>
          )}

          {/* Product name */}
          <div>
            <label className="mb-1 block text-xs font-semibold text-zinc-700 dark:text-zinc-300">
              Product / Label Name
            </label>
            <input
              type="text"
              value={productName}
              onChange={(e) => setProductName(e.target.value)}
              placeholder="e.g. Chocolate Chip Cookies"
              className="w-full rounded-lg border border-zinc-300 px-3 py-2 text-sm dark:border-zinc-700 dark:bg-zinc-800 dark:text-white"
            />
          </div>

          {/* Serving Info */}
          <fieldset className="rounded-lg border border-zinc-200 p-4 dark:border-zinc-800">
            <legend className="px-2 text-sm font-bold text-black dark:text-white">
              Serving Information
            </legend>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="mb-1 block text-xs font-medium text-zinc-600 dark:text-zinc-400">
                  Serving Size
                </label>
                <input
                  type="text"
                  value={data.servingSize}
                  onChange={(e) => update("servingSize", e.target.value)}
                  placeholder='1 cup (240ml)'
                  className="w-full rounded-lg border border-zinc-300 px-3 py-2 text-sm dark:border-zinc-700 dark:bg-zinc-800 dark:text-white"
                />
              </div>
              <div>
                <label className="mb-1 block text-xs font-medium text-zinc-600 dark:text-zinc-400">
                  Servings Per Container
                </label>
                <input
                  type="text"
                  value={data.servingsPerContainer}
                  onChange={(e) => update("servingsPerContainer", e.target.value)}
                  placeholder="About 12"
                  className="w-full rounded-lg border border-zinc-300 px-3 py-2 text-sm dark:border-zinc-700 dark:bg-zinc-800 dark:text-white"
                />
              </div>
            </div>
          </fieldset>

          {/* Calories */}
          <fieldset className="rounded-lg border border-zinc-200 p-4 dark:border-zinc-800">
            <legend className="px-2 text-sm font-bold text-black dark:text-white">
              Calories
            </legend>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="mb-1 block text-xs font-medium text-zinc-600 dark:text-zinc-400">
                  Calories
                </label>
                <input
                  type="number"
                  min="0"
                  value={data.calories}
                  onChange={(e) => update("calories", Number(e.target.value))}
                  className="w-full rounded-lg border border-zinc-300 px-3 py-2 text-sm dark:border-zinc-700 dark:bg-zinc-800 dark:text-white"
                />
              </div>
              <div>
                <label className="mb-1 block text-xs font-medium text-zinc-600 dark:text-zinc-400">
                  Calories from Fat
                </label>
                <input
                  type="number"
                  min="0"
                  value={data.caloriesFromFat}
                  onChange={(e) => update("caloriesFromFat", Number(e.target.value))}
                  className="w-full rounded-lg border border-zinc-300 px-3 py-2 text-sm dark:border-zinc-700 dark:bg-zinc-800 dark:text-white"
                />
              </div>
            </div>
          </fieldset>

          {/* Fat & Cholesterol */}
          <fieldset className="rounded-lg border border-zinc-200 p-4 dark:border-zinc-800">
            <legend className="px-2 text-sm font-bold text-black dark:text-white">
              Fat & Cholesterol
            </legend>
            <div className="grid grid-cols-2 gap-4">
              {(
                [
                  ["Total Fat (g)", "totalFat"],
                  ["Saturated Fat (g)", "saturatedFat"],
                  ["Trans Fat (g)", "transFat"],
                  ["Polyunsaturated Fat (g)", "polyunsaturatedFat"],
                  ["Monounsaturated Fat (g)", "monounsaturatedFat"],
                  ["Cholesterol (mg)", "cholesterol"],
                ] as [string, keyof NutritionData][]
              ).map(([label, field]) => (
                <div key={field as string}>
                  <label className="mb-1 block text-xs font-medium text-zinc-600 dark:text-zinc-400">
                    {label}
                  </label>
                  <input
                    type="number"
                    min="0"
                    step="0.1"
                    value={data[field] as number}
                    onChange={(e) =>
                      update(field as keyof NutritionData, Number(e.target.value))
                    }
                    className="w-full rounded-lg border border-zinc-300 px-3 py-2 text-sm dark:border-zinc-700 dark:bg-zinc-800 dark:text-white"
                  />
                </div>
              ))}
            </div>
          </fieldset>

          {/* Sodium & Carbs */}
          <fieldset className="rounded-lg border border-zinc-200 p-4 dark:border-zinc-800">
            <legend className="px-2 text-sm font-bold text-black dark:text-white">
              Sodium & Carbohydrates
            </legend>
            <div className="grid grid-cols-2 gap-4">
              {(
                [
                  ["Sodium (mg)", "sodium"],
                  ["Total Carbohydrate (g)", "totalCarbohydrate"],
                  ["Dietary Fiber (g)", "dietaryFiber"],
                  ["Total Sugars (g)", "totalSugars"],
                  ["Added Sugars (g)", "addedSugars"],
                  ["Protein (g)", "protein"],
                ] as [string, keyof NutritionData][]
              ).map(([label, field]) => (
                <div key={field as string}>
                  <label className="mb-1 block text-xs font-medium text-zinc-600 dark:text-zinc-400">
                    {label}
                  </label>
                  <input
                    type="number"
                    min="0"
                    step="0.1"
                    value={data[field] as number}
                    onChange={(e) =>
                      update(field as keyof NutritionData, Number(e.target.value))
                    }
                    className="w-full rounded-lg border border-zinc-300 px-3 py-2 text-sm dark:border-zinc-700 dark:bg-zinc-800 dark:text-white"
                  />
                </div>
              ))}
            </div>
          </fieldset>

          {/* Vitamins */}
          <fieldset className="rounded-lg border border-zinc-200 p-4 dark:border-zinc-800">
            <legend className="px-2 text-sm font-bold text-black dark:text-white">
              Vitamins & Minerals
            </legend>
            <div className="grid grid-cols-2 gap-4">
              {(
                [
                  ["Vitamin D (mcg)", "vitaminD"],
                  ["Calcium (mg)", "calcium"],
                  ["Iron (mg)", "iron"],
                  ["Potassium (mg)", "potassium"],
                ] as [string, keyof NutritionData][]
              ).map(([label, field]) => (
                <div key={field as string}>
                  <label className="mb-1 block text-xs font-medium text-zinc-600 dark:text-zinc-400">
                    {label}
                  </label>
                  <input
                    type="number"
                    min="0"
                    step="0.1"
                    value={data[field] as number}
                    onChange={(e) =>
                      update(field as keyof NutritionData, Number(e.target.value))
                    }
                    className="w-full rounded-lg border border-zinc-300 px-3 py-2 text-sm dark:border-zinc-700 dark:bg-zinc-800 dark:text-white"
                  />
                </div>
              ))}
            </div>
          </fieldset>

          {/* Allergens */}
          <fieldset className="rounded-lg border border-zinc-200 p-4 dark:border-zinc-800">
            <legend className="px-2 text-sm font-bold text-black dark:text-white">
              Allergens
            </legend>
            <div className="grid grid-cols-3 gap-2">
              {(
                [
                  ["milk", "Milk"],
                  ["eggs", "Eggs"],
                  ["fish", "Fish"],
                  ["shellfish", "Shellfish"],
                  ["treeNuts", "Tree Nuts"],
                  ["peanuts", "Peanuts"],
                  ["wheat", "Wheat"],
                  ["soybeans", "Soybeans"],
                ] as [keyof NutritionData, string][]
              ).map(([field, label]) => (
                <label
                  key={field as string}
                  className="flex items-center gap-2 text-sm text-zinc-700 dark:text-zinc-300"
                >
                  <input
                    type="checkbox"
                    checked={!!data[field]}
                    onChange={(e) => update(field, e.target.checked)}
                    className="rounded border-zinc-300"
                  />
                  {label}
                </label>
              ))}
            </div>
          </fieldset>

          {/* Ingredients */}
          <div>
            <label className="mb-1 block text-xs font-semibold text-zinc-700 dark:text-zinc-300">
              Ingredients
            </label>
            <textarea
              value={data.ingredients}
              onChange={(e) => update("ingredients", e.target.value)}
              rows={3}
              placeholder="List all ingredients..."
              className="w-full rounded-lg border border-zinc-300 px-3 py-2 text-sm dark:border-zinc-700 dark:bg-zinc-800 dark:text-white"
            />
          </div>

          {/* Notes */}
          <div>
            <label className="mb-1 block text-xs font-semibold text-zinc-700 dark:text-zinc-300">
              Notes
            </label>
            <textarea
              value={data.notes}
              onChange={(e) => update("notes", e.target.value)}
              rows={2}
              placeholder="Additional notes..."
              className="w-full rounded-lg border border-zinc-300 px-3 py-2 text-sm dark:border-zinc-700 dark:bg-zinc-800 dark:text-white"
            />
          </div>

          {/* Export buttons */}
          <div className="flex gap-3">
            <button
              onClick={handleExport}
              className="flex-1 rounded-lg bg-indigo-600 px-4 py-2 text-sm font-semibold text-white hover:bg-indigo-700"
            >
              {pro ? "Download PDF (Pro)" : labelCount < FREE_LIMITS.maxLabels ? `Download PDF (Free – ${FREE_LIMITS.maxLabels - labelCount} left)` : "Upgrade to Pro"}
            </button>
          </div>

          {/* Pricing nudge when no labels left */}
          {!pro && labelCount >= FREE_LIMITS.maxLabels && (
            <p className="text-center text-sm text-zinc-500">
              Free limit reached.{" "}
              <button onClick={() => setShowUpgrade(true)} className="font-semibold text-indigo-600 underline">
                Upgrade for unlimited
              </button>
            </p>
          )}
        </div>

        {/* RIGHT: Live Preview */}
        <div className="space-y-4">
          <h3 className="text-lg font-bold text-black dark:text-white">
            Live Preview
          </h3>
          <div className="rounded-xl border-2 border-black bg-white p-4 shadow-lg">
            <NutritionPreview data={data} productName={productName} />
          </div>
        </div>
      </div>
    </div>
  );
}

function NutritionPreview({
  data,
  productName,
}: {
  data: NutritionData;
  productName: string;
}) {
  const macroItems: Array<[string, string, number | null]> = [
    ["Total Fat", `${data.totalFat ?? 0}g`, (data.totalFat ?? 0) > 0 ? Math.round((data.totalFat ?? 0) / 78 * 100) : 0],
    ["  Saturated Fat", `${data.saturatedFat ?? 0}g`, (data.saturatedFat ?? 0) > 0 ? Math.round((data.saturatedFat ?? 0) / 20 * 100) : 0],
    ["  Trans Fat", `${data.transFat ?? 0}g`, null],
    ["Cholesterol", `${data.cholesterol ?? 0}mg`, (data.cholesterol ?? 0) > 0 ? Math.round((data.cholesterol ?? 0) / 300 * 100) : 0],
    ["Sodium", `${data.sodium ?? 0}mg`, (data.sodium ?? 0) > 0 ? Math.round((data.sodium ?? 0) / 2300 * 100) : 0],
    ["Total Carbohydrate", `${data.totalCarbohydrate ?? 0}g`, (data.totalCarbohydrate ?? 0) > 0 ? Math.round((data.totalCarbohydrate ?? 0) / 275 * 100) : 0],
    ["  Dietary Fiber", `${data.dietaryFiber ?? 0}g`, (data.dietaryFiber ?? 0) > 0 ? Math.round((data.dietaryFiber ?? 0) / 28 * 100) : 0],
    ["  Total Sugars", `${data.totalSugars ?? 0}g`, null],
    ["  Added Sugars", `${data.addedSugars ?? 0}g`, (data.addedSugars ?? 0) > 0 ? Math.round((data.addedSugars ?? 0) / 50 * 100) : 0],
    ["Protein", `${data.protein ?? 0}g`, (data.protein ?? 0) > 0 ? Math.round((data.protein ?? 0) / 50 * 100) : 0],
  ];

  const vitaminItems: Array<[string, string, number | null]> = [
    ["Vitamin D", `${data.vitaminD ?? 0}mcg`, (data.vitaminD ?? 0) > 0 ? Math.round((data.vitaminD ?? 0) / 20 * 100) : 0],
    ["Calcium", `${data.calcium ?? 0}mg`, (data.calcium ?? 0) > 0 ? Math.round((data.calcium ?? 0) / 1300 * 100) : 0],
    ["Iron", `${data.iron ?? 0}mg`, (data.iron ?? 0) > 0 ? Math.round((data.iron ?? 0) / 18 * 100) : 0],
    ["Potassium", `${data.potassium ?? 0}mg`, (data.potassium ?? 0) > 0 ? Math.round((data.potassium ?? 0) / 4700 * 100) : 0],
  ];

  const allergenList: string[] = [];
  if (data.milk) allergenList.push("Milk");
  if (data.eggs) allergenList.push("Eggs");
  if (data.fish) allergenList.push("Fish");
  if (data.shellfish) allergenList.push("Shellfish");
  if (data.treeNuts) allergenList.push("Tree Nuts");
  if (data.peanuts) allergenList.push("Peanuts");
  if (data.wheat) allergenList.push("Wheat");
  if (data.soybeans) allergenList.push("Soybeans");

  return (
    <div className="max-w-sm font-sans">
      <div className="border-b-4 border-black pb-1">
        <div className="text-3xl font-black uppercase">
          {productName || "Nutrition Facts"}
        </div>
        <div className="mt-1 text-sm font-medium">
          Serving Size: <span className="font-bold">{data.servingSize || "—"}</span>
        </div>
        <div className="text-sm font-medium">
          Servings Per Container: <span className="font-bold">{data.servingsPerContainer || "—"}</span>
        </div>
      </div>

      <div className="mt-1 flex items-end border-b border-t border-black py-1">
        <span className="text-sm font-bold">Calories</span>
        <span className="ml-auto text-2xl font-black">{data.calories || 0}</span>
      </div>

      <div className="mt-1 border-b border-black pb-2 text-sm">
        <div className="flex justify-end border-b border-black pb-0.5 font-bold">
          % Daily Value*
        </div>
        {macroItems.map(([label, value, dv]) => (
          <div key={label} className="flex border-b border-zinc-200 py-0.5">
            <span className={label.startsWith("  ") ? "pl-4" : "font-bold"}>{label}</span>
            <span className="ml-auto font-bold">{value}</span>
            {dv !== null && <span className="ml-2 w-10 text-right font-bold">{dv}%</span>}
          </div>
        ))}
      </div>

      <div className="mt-1 border-b border-black pb-2 text-sm">
        <div className="flex justify-end border-b border-black pb-0.5 font-bold">
          % Daily Value*
        </div>
        {vitaminItems.map(([label, value, dv]) => (
          <div key={label} className="flex border-b border-zinc-200 py-0.5">
            <span className="font-bold">{label}</span>
            <span className="ml-auto font-bold">{value}</span>
            {dv !== null && <span className="ml-2 w-10 text-right font-bold">{dv}%</span>}
          </div>
        ))}
      </div>

      <p className="mt-1 text-xs text-zinc-600">
        * The % Daily Value tells you how much a nutrient in a serving of food contributes to a daily diet.
      </p>

      {data.ingredients && (
        <div className="mt-2 text-xs">
          <span className="font-bold">Ingredients: </span>
          <span className="text-zinc-700">{data.ingredients}</span>
        </div>
      )}

      {allergenList.length > 0 && (
        <div className="mt-1 text-xs">
          <span className="font-bold text-red-600">Contains: </span>
          <span className="text-zinc-700">{allergenList.join(", ")}</span>
        </div>
      )}
    </div>
  );
}