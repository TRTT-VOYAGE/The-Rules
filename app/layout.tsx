import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "THE RULES — DR-DK SOVEREIGN AI OS",
  description: "WE ARE NOT A USER. WE ARE THE OS!"
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}<footer className="site-copyright">© 2027 TRTT Voyage · Original TRTT Voyage materials only.</footer></body>
    </html>
  );
}
