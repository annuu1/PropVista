import { Suspense } from "react";
import LoginForm from "@/components/forms/login-form";

export default function LoginPage() {
  return (
    <section className="section-wrap mt-14 max-w-md">
      <Suspense fallback={<div>Loading...</div>}>
        <LoginForm />
      </Suspense>
    </section>
  );
}
