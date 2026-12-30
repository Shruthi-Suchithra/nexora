import "./globals.css";

export const metadata = {
  title: "Nexora",
  description: "Nexora Business",
};

export default function RootLayout({
  children,
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}