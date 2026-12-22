import type { Metadata } from "next";
import { InviteStudio } from "@/components/InviteStudio";

export const metadata: Metadata = {
  title: "Family Invite Studio | Jinal's Shrimant Sanskar",
  description:
    "Private family studio to send personalized Shrimant Sanskar invitations on WhatsApp.",
  robots: {
    index: false,
    follow: false,
  },
};

export default function InviteStudioPage() {
  return <InviteStudio />;
}
