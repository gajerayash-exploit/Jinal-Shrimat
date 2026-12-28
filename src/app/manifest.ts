import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Jinal's Shrimant Sanskar | 10 January 2027",
    short_name: "Jinal Shrimant",
    description:
      "સહર્ષ આમંત્રણ! અમારી લાડકી જીનલના સિમંત સંસ્કાર પ્રસંગે આપ સહપરિવાર પધારી આશીર્વાદ આપશો.",
    start_url: "/",
    display: "standalone",
    background_color: "#F5EDDF",
    theme_color: "#702D3A",
    icons: [
      {
        src: "/icon.svg",
        sizes: "any",
        type: "image/svg+xml",
      },
    ],
  };
}
