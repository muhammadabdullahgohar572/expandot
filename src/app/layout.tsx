import "./globals.css";
import type { Metadata } from "next";
import { Header } from "./component";
import ThemeProvider from "@/theme/theme-provider";
import Footer from "./component/Header/Footer";


export const metadata: Metadata = {
  title:
    "Expandot Technologies | Expand Your Business with Our Cutting Edge Solutions",
  keywords:
    "Expandot Technologies, Business Solutions, Cutting Edge Technology, Web Development, Mobile App Development, Digital Marketing",
  authors: [{ name: "Abdul Haseeb Sheikh" }],
  creator: "Expandot Technologies",
  publisher: "Abdul Haseeb Sheikh",
  openGraph: {
    title:
      "Expandot Technologies | Expand Your Business with Our Cutting Edge Solutions",
    description:
      "Expandot Technologies is a leading provider of cutting-edge technology solutions for businesses of all sizes. Our team of experts specializes in web development, mobile app development, and digital marketing.",
    url: "https://expandot.com",
    siteName: "Expandot Technologies",
    images: [
      {
        url: "https://expandot.com/logo.png",
        width: 800,
        height: 600,
        alt: "Expandot Technologies Logo",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  icons: {
    icon: "/icon.png",
    shortcut: "/icon.png",
    apple: "/icon.png",
  },
  description:
    "Expandot Technologies is a leading provider of cutting-edge technology solutions for businesses of all sizes. Our team of experts specializes in web development, mobile app development, and digital marketing.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`antialiased`} cz-shortcut-listen="true">
        <ThemeProvider
          attribute="class"
          defaultTheme="light"
          enableSystem
          disableTransitionOnChange
        >
          <Header />
          {children}
          <Footer />
        </ThemeProvider>
      </body>
    </html>
  );
}
