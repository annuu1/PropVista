import { PropertyForm } from "@/components/dashboard/property-form";

import type { Route } from "next";

export default function NewDashboardPropertyPage() {
  return (
    <div className="space-y-4">
      <h1 className="text-3xl font-bold">Add Property</h1>
      <PropertyForm returnUrl={"/dashboard/properties" as Route} />
    </div>
  );
}
