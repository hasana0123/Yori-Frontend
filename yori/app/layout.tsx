import "./globals.css";
import Navbar from "@/components/Navbar";

export const metadata = {
  title: "Nepal Artisan Hub",
  description: "Connect women artisans with suppliers and customers",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="bg-orange-50 min-h-screen">
        <Navbar />
        {children}
      </body>
    </html>
  );
}