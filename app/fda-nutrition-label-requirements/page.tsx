import LandingPageEditor from "../components/LandingPageEditor";

export const metadata = {
  title: "FDA Nutrition Label Requirements — Compliant Label Generator",
  description: "Generate nutrition labels that meet exact FDA formatting requirements. Serving size, % Daily Value, and macro breakdowns.",
};

export default function Page() {
  return (
    <LandingPageEditor
      keyword="FDA nutrition label template"
      title="FDA Nutrition Label Requirements"
      description="Follows the exact FDA Nutrition Facts label format. Get the right serving sizes, Daily Value percentages, and formatting."
    />
  );
}
