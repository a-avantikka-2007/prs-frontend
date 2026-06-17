import "./globals.css";
import Providers from "@/components/Providers";

export const metadata = {
  title: "Privacy Risk Scanner",
  description: "Privacy risk scanner for social media profiles, screenshots, and images"
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
