import "./globals.css";

export const metadata = {
  metadataBase: new URL("https://trilokneupane.com.np"),
  title: "Trilok Neupane | Website Developer",
  description:
    "Portfolio for Trilok Neupane: modern website development and growing DevOps and Cloud skills.",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "Trilok Neupane | Website Developer",
    description:
      "Portfolio for Trilok Neupane: modern website development and growing DevOps and Cloud skills.",
    url: "https://trilokneupane.com.np",
    siteName: "Trilok Neupane",
    type: "website",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <div className="bg-noise" aria-hidden="true" />
        {children}
      </body>
    </html>
  );
}
