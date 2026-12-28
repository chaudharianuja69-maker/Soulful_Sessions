import type { Metadata } from "next";
import AboutPageClient from "./AboutPageClient";

export const metadata: Metadata = {
  title: "About",
  description:
    "Learn about Soulful Sessions, our approach and therapeutic philosophy.",
};

export default function Page() {
  return <AboutPageClient />;
}
