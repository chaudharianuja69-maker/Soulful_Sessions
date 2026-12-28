import type { Metadata } from "next";
import ConnectPageClient from "./ConnectPageClient";

export const metadata: Metadata = {
  title: "Connect",
  description:
    "Book an online appointment with Soulful Sessions, based in Thane, Mumbai.",
};

export default function ConnectPage() {
  return <ConnectPageClient />;
}
