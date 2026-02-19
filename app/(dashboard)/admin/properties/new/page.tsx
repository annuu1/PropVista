import { PropertyForm } from "@/components/dashboard/property-form";

export default function NewPropertyPage() {
  return (
    <div className="space-y-4">
      <h1 className="text-3xl font-bold">Add Property</h1>
      <PropertyForm />
    </div>
  );
}
