import { LoginForm } from "@/components/LoginForm";

export const metadata = {
  title: "Log in · CriticAway",
};

export default function LoginPage() {
  return (
    <section className="section catalog-page auth-page">
      <div className="section__head">
        <h1>Log in</h1>
        <p>Welcome back — rate movies with Claps and share your take.</p>
      </div>
      <LoginForm />
    </section>
  );
}
