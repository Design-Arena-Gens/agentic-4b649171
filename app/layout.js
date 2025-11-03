import "./globals.css";

export const metadata = {
  title: "Elegant Email Preview",
  description: "Beautifully designed email communication"
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
