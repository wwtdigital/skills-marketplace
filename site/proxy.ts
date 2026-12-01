import { createNextjsGate } from "@wwtdigital/clerk-gate/nextjs";
import { accessPolicy } from "./lib/access-policy";

// Every request passes through the gate, including the static files under public/ (the plugin zips,
// /data/index.json and /marketplace.json). /sign-in and /no-access are public by default. The brand marks
// are public too, so the sign-in page can draw its own header.
export default createNextjsGate({
  policy: accessPolicy,
  signInPath: "/sign-in",
  deniedPath: "/no-access",
  publicRoutes: [{ path: "/brand", subtree: true }, "/icon.svg"],
});

// Next reads this at build time, so it has to stay a literal. Don't exclude /downloads, /data or /marketplace.json.
export const config = {
  matcher: ["/((?!_next/static/|_next/image$|favicon.ico$).*)"],
};
