import "./styles.css";

export const metadata = { title: "Canteen" };

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
