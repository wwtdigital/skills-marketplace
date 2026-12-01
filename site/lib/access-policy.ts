import { defineAccessPolicy, emailDomain } from "@wwtdigital/clerk-gate/core";

// Who may use Pattern Shop: anyone Clerk has signed in with a verified wwt.com address. Matching is exact,
// so subdomains and look-alikes (dept.wwt.com, wwt.com.example) are refused. Slack is only a way to sign in;
// it doesn't grant access by itself. The claims Clerk puts in the session token decide, so the Clerk
// instance needs the email claims in its session token template (set on both dev and production).
export const accessPolicy = defineAccessPolicy({
  authorize: emailDomain({ domains: ["wwt.com"] }),
});
