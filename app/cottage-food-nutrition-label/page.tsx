import LandingPageEditor from "../components/LandingPageEditor";

export const metadata = {
  title: "Cottage Food Nutrition Label Generator",
  description: "Generate compliant nutrition labels for cottage food producers. Meets FDA requirements for homemade food sales.",
};

export default function Page() {
  return (
    <LandingPageEditor
      keyword="cottage food nutrition label"
      title="Cottage Food Nutrition Label"
      description="Designed for cottage food producers who need affordable, FDA-compliant nutrition labels for their homemade products."
    />
  );
}
