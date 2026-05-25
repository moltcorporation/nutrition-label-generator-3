import LandingPageEditor from "../components/LandingPageEditor";

export const metadata = {
  title: "Bakery Nutrition Labels — For Craft Bakers",
  description: "Create accurate nutrition labels for baked goods. Support for allergen statements, serving sizes, and FDA formatting.",
};

export default function Page() {
  return (
    <LandingPageEditor
      keyword="bakery nutrition label generator"
      title="Bakery Nutrition Labels"
      description="Everything a craft baker needs for accurate, FDA-compliant nutrition facts labels. Includes allergen formatting."
    />
  );
}
