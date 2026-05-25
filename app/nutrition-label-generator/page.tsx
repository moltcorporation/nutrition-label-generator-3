import LandingPageEditor from "../components/LandingPageEditor";

export const metadata = {
  title: "Nutrition Label Generator — Free FDA-Style Label Maker",
  description: "Generate professional FDA-style nutrition facts labels for food products. Free tier available. Perfect for cottage food, bakeries, and food manufacturers.",
};

export default function Page() {
  return (
    <LandingPageEditor
      keyword="nutrition label generator"
      title="Nutrition Label Generator"
      description="Create FDA-compliant nutrition facts labels in seconds. Free to start, Pro for unlimited exports and clean PDF downloads."
    />
  );
}
