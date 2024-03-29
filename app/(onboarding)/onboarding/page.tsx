import Link from 'next/link';

export default function OnboardingPage() {
  return (
    <div className="page">
      <p>WIP : OnboardingPage</p>

      <p>Je suis :</p>

      <Link href="/onboarding/owner/">
        <p>Proprietaire</p>
      </Link>

      <Link href="/onboarding/tenant/">
        <p>Locataire</p>
      </Link>
    </div>
  );
}
