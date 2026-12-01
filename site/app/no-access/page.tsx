import type { Metadata } from "next";
import { ClerkProvider, SignOutButton } from "@clerk/nextjs";

export const metadata: Metadata = { title: "No access" };

export default function NoAccessPage() {
  return (
    <ClerkProvider signInUrl="/sign-in">
      <main className="wrap doc">
        <header className="doc-head">
          <h1>No access</h1>
          <p className="desc">
            You are signed in, but this account can&apos;t use Pattern Shop. It is open to people with a verified
            wwt.com address. If you signed in with Slack, check that the account uses your wwt.com address, then
            sign out and try again.
          </p>
        </header>
        <SignOutButton redirectUrl="/sign-in">
          <button className="btn" type="button">Sign out</button>
        </SignOutButton>
      </main>
    </ClerkProvider>
  );
}
