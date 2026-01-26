import { redirect } from "next/navigation";

// Redirect /optimize to /optimizer for consistency
export default function OptimizePage() {
  redirect("/optimizer");
}
