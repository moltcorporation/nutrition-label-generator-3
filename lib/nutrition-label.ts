import jsPDF from "jspdf";

export type NutritionData = {
  // Serving info
  servingSize: string;
  servingsPerContainer: string;
  // Calories
  calories: number;
  caloriesFromFat: number;
  // Macros
  totalFat: number;
  saturatedFat: number;
  transFat: number;
  polyunsaturatedFat: number;
  monounsaturatedFat: number;
  cholesterol: number;
  sodium: number;
  totalCarbohydrate: number;
  dietaryFiber: number;
  totalSugars: number;
  addedSugars: number;
  protein: number;
  // Micros
  vitaminD: number;
  calcium: number;
  iron: number;
  potassium: number;
  // Allergens
  milk: boolean;
  eggs: boolean;
  fish: boolean;
  shellfish: boolean;
  treeNuts: boolean;
  peanuts: boolean;
  wheat: boolean;
  soybeans: boolean;
  // Additional
  ingredients: string;
  notes: string;
};

export function generateNutritionLabelPDF(
  data: NutritionData,
  title: string,
  watermark: boolean
): jsPDF {
  const doc = new jsPDF({ orientation: "portrait", unit: "mm", format: "letter" });
  const pageWidth = doc.internal.pageSize.getWidth();
  const margin = 15;
  const labelWidth = pageWidth - margin * 2;

  // Title
  doc.setFontSize(16);
  doc.setFont("helvetica", "bold");
  doc.text(title || "Nutrition Facts", margin, margin + 5);

  doc.setLineWidth(0.5);
  doc.line(margin, margin + 7, margin + labelWidth, margin + 7);

  // Serving size
  doc.setFontSize(8);
  doc.setFont("helvetica", "normal");
  doc.text("Serving Size", margin, margin + 12);
  doc.setFont("helvetica", "bold");
  doc.text(data.servingSize || "1 cup (240ml)", margin + 40, margin + 12);

  doc.text("Servings Per Container", margin, margin + 17);
  doc.setFont("helvetica", "bold");
  doc.text(data.servingsPerContainer || "About 12", margin + 50, margin + 17);

  doc.setLineWidth(1);
  doc.line(margin, margin + 20, margin + labelWidth, margin + 20);

  // Calories
  doc.setFontSize(10);
  doc.setFont("helvetica", "bold");
  doc.text("Calories", margin, margin + 27);
  doc.setFontSize(14);
  doc.text(data.calories?.toString() || "0", margin + 22, margin + 28);
  doc.setFontSize(8);
  doc.text("Total Fat", margin, margin + 35, { align: "left" });

  doc.setLineWidth(0.5);
  doc.line(margin, margin + 38, margin + labelWidth, margin + 38);

  // Draw a mini nutrition facts table
  const row = (label: string, value: string, indent = false) => {
    const x = indent ? margin + 5 : margin;
    doc.setFontSize(8);
    doc.setFont("helvetica", "normal");
    doc.text(label, x, margin + 44);
    doc.setFont("helvetica", "bold");
    doc.text(value || "0g", margin + 55, margin + 44);
  };

  let y = margin + 44;
  const nextRow = (offset = 6) => { y += offset; return y; };

  doc.setFontSize(8);
  doc.setFont("helvetica", "normal");
  const items = [
    ["Total Fat", `${data.totalFat || 0}g`],
    ["  Saturated Fat", `${data.saturatedFat || 0}g`],
    ["  Trans Fat", `${data.transFat || 0}g`],
    ["Cholesterol", `${data.cholesterol || 0}mg`],
    ["Sodium", `${data.sodium || 0}mg`],
    ["Total Carbohydrate", `${data.totalCarbohydrate || 0}g`],
    ["  Dietary Fiber", `${data.dietaryFiber || 0}g`],
    ["  Total Sugars", `${data.totalSugars || 0}g`],
    ["    Added Sugars", `${data.addedSugars || 0}g`],
    ["Protein", `${data.protein || 0}g`],
  ];

  y = margin + 42;
  items.forEach(([label, value], i) => {
    doc.setFont("helvetica", label.startsWith("  ") ? "normal" : "bold");
    doc.text(label, label.startsWith("  ") ? margin + 5 : margin, y);
    doc.text(value, margin + 60, y);
    y += 6;
  });

  y += 2;
  doc.setLineWidth(0.5);
  doc.line(margin, y, margin + labelWidth, y);
  y += 6;

  // Vitamins
  const vitamins = [
    ["Vitamin D", `${data.vitaminD || 0}mcg`],
    ["Calcium", `${data.calcium || 0}mg`],
    ["Iron", `${data.iron || 0}mg`],
    ["Potassium", `${data.potassium || 0}mg`],
  ];
  doc.setFont("helvetica", "bold");
  doc.text("% Daily Value*", margin, y);
  y += 6;
  vitamins.forEach(([label, value]) => {
    doc.setFont("helvetica", "normal");
    doc.text(label, margin, y);
    doc.setFont("helvetica", "bold");
    doc.text(value, margin + 45, y);
    y += 6;
  });

  y += 4;
  doc.setLineWidth(1);
  doc.line(margin, y, margin + labelWidth, y);
  y += 6;

  // Ingredients
  if (data.ingredients) {
    doc.setFontSize(7);
    doc.setFont("helvetica", "bold");
    doc.text("Ingredients:", margin, y);
    y += 4;
    doc.setFont("helvetica", "normal");
    const lines = doc.splitTextToSize(data.ingredients, labelWidth - 5);
    doc.text(lines, margin, y);
    y += lines.length * 4;
  }

  // Allergens
  const allergenList: string[] = [];
  if (data.milk) allergenList.push("Milk");
  if (data.eggs) allergenList.push("Eggs");
  if (data.fish) allergenList.push("Fish");
  if (data.shellfish) allergenList.push("Shellfish");
  if (data.treeNuts) allergenList.push("Tree Nuts");
  if (data.peanuts) allergenList.push("Peanuts");
  if (data.wheat) allergenList.push("Wheat");
  if (data.soybeans) allergenList.push("Soybeans");

  if (allergenList.length > 0) {
    y += 4;
    doc.setFontSize(7);
    doc.setFont("helvetica", "bold");
    doc.text("Allergens:", margin, y);
    y += 4;
    doc.setFont("helvetica", "normal");
    doc.text(allergenList.join(", "), margin, y);
    y += 6;
  }

  // Notes
  if (data.notes) {
    y += 2;
    doc.setFontSize(7);
    doc.setFont("helvetica", "italic");
    const noteLines = doc.splitTextToSize(`* ${data.notes}`, labelWidth - 5);
    doc.text(noteLines, margin, y);
  }

  // Watermark
  if (watermark) {
    doc.setFontSize(35);
    doc.setTextColor(220, 220, 220);
    doc.setFont("helvetica", "bold");
    doc.text(
      "FREE - NutritionLabelGenerator.com",
      pageWidth / 2,
      140,
      { align: "center", angle: 45 }
    );
  }

  return doc;
}

export function downloadNutritionPDF(data: NutritionData, title: string, watermark: boolean) {
  const doc = generateNutritionLabelPDF(data, title, watermark);
  doc.save(`${(title || "nutrition-label").replace(/[^a-zA-Z0-9]/g, "-")}.pdf`);
}