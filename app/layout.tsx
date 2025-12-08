import type { Metadata } from "next";
import { Roboto, Poppins } from "next/font/google";
import "./globals.css";

const roboto = Roboto({
  weight: "400",
  subsets: ["latin"],
});
const poppins = Poppins({
  weight: "400",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Teqnogen - Technology Innovation Solutions",
  description:
    "Teqnogen delivers cutting-edge technology solutions that transform businesses and drive growth through innovation and digital transformation.",
  icons: {
    icon: [
      {
        url: "/images/Logo_icon.png",
        media: "(prefers-color-scheme: light)",
      },
      {
        url: "/images/Logo_icon.png",
        media: "(prefers-color-scheme: dark)",
      },
      {
        url: "/images/Logo_icon.png",
        type: "image/svg+xml",
      },
    ],
    apple: "/images/Logo_icon.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={poppins.className} cz-shortcut-listen="true">
        {children}
      </body>
    </html>
  );
}
