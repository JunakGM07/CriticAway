import { SignUpForm } from "@/components/SignUpForm";

export const metadata = {
  title: "Sign up · CriticAway",
};

export default function SignUpPage() {
  return (
    <section className="section catalog-page auth-page">
      <div className="section__head">
        <h1>Create your account</h1>
        <p>
          Leave Claps and reviews on movies. New reviews wait for approval
          before they go public.
        </p>
      </div>
      <SignUpForm />
    </section>
  );
}
