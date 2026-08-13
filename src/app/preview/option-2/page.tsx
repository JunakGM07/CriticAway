import Link from "next/link";

export default function Option2PreviewPage() {
  return (
    <section className="section preview-banner">
      <p>
        <strong>Option 2 preview moved.</strong> The homepage now mixes Option 1
        (editorial stories) with Option 2 (big trailer stage).{" "}
        <Link href="/">Open the homepage</Link>
      </p>
    </section>
  );
}
