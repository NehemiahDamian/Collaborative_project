import { createFileRoute } from "@tanstack/react-router";
import { AllFragrance } from "@/features/allFragrance/all-fragrance";

export const Route = createFileRoute("/fragrance/")({
  component: RouteComponent,
});

function RouteComponent() {
  return <AllFragrance />;
}
