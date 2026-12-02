import { GeistSans } from "geist/font/sans";
import { GeistMono } from "geist/font/mono";
import { ThemeProvider } from "@/components/ThemeProvider";
import "./globals.css";

export const metadata = {
  title: "Adhavan T S B | Software Engineer & .NET Full Stack Developer",
  description:
    "Software Engineer with 2+ years of experience building enterprise applications with Angular, .NET, SQL Server and Microsoft Azure.",
  openGraph: {
    title: "Adhavan T S B | Software Engineer & .NET Full Stack Developer",
    description:
      "Software Engineer with 2+ years of experience building enterprise applications with Angular, .NET, SQL Server and Microsoft Azure.",
    url: "https://adhavantsb.github.io/adhavan-codebase/",
    siteName: "Adhavan T S B · Software Engineer",
    locale: "en_IN",
    type: "website",
  },

  icons: {
    icon: "/adhavan-codebase/favicon_dev.ico",
    shortcut: "/adhavan-codebase/favicon_dev.ico",
    apple: "/adhavan-codebase/apple-touch-favicon_dev.png",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${GeistSans.variable} ${GeistMono.variable}`}>
      <body className="font-geist antialiased">
        <ThemeProvider>{children}</ThemeProvider>
      </body>
    </html>
  );
}
