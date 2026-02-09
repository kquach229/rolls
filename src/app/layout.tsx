import type { Metadata } from "next";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { ThemeProvider } from "@/components/theme/ThemeProvider";
import "./globals.css";

const themeScript = `
(function(){
  var t=localStorage.getItem('theme');
  var m=window.matchMedia('(prefers-color-scheme: light)');
  var v=(t==='light'||t==='dark')?t:(m.matches?'light':'dark');
  document.documentElement.classList.add(v);
})();
`;

export const metadata: Metadata = {
  title: "rolls.dev — Learn AWS cloud engineering the smart way",
  description:
    "Beginner-friendly path to the AWS Cloud Practitioner exam. IAM, EC2, S3, Lambda, VPC, and more with Rollie by your side.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className="min-h-screen antialiased font-sans">
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
        <ThemeProvider>
          <Header />
          {children}
          <Footer />
        </ThemeProvider>
      </body>
    </html>
  );
}
