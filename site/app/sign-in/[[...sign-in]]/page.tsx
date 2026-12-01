import type { Metadata } from "next";
import { ClerkProvider, SignIn } from "@clerk/nextjs";

export const metadata: Metadata = { title: "Sign in" };

export default function SignInPage() {
  return (
    <ClerkProvider signInUrl="/sign-in" signInFallbackRedirectUrl="/">
      <main className="wrap doc">
        <header className="doc-head">
          <h1>Sign in</h1>
          <p className="desc">Pattern Shop is for WWT people. Sign in with Slack, using your WWT address.</p>
        </header>
        <SignIn />
      </main>
    </ClerkProvider>
  );
}
