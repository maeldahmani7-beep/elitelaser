export const metadata = {
  title: "Elite Laser — Votre vie libre commence ici",
  description: "Vos réflexologues experts en auriculothérapie laser. 4,9★ Google · +750 avis · 4 cabinets Hauts-de-France.",
  manifest: "/manifest.json",
};

export const viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
  themeColor: "#131c4d",
};

export default function RootLayout({ children }) {
  return (
    <html lang="fr">
      <head>
        <link rel="apple-touch-icon" href="/icon-512.png" />
        <meta name="mobile-web-app-capable" content="yes" />
        <meta name="apple-mobile-web-app-capable" content="yes" />
        <meta name="apple-mobile-web-app-status-bar-style" content="black-translucent" />
        <meta name="apple-mobile-web-app-title" content="Elite Laser" />
      </head>
      <body style={{ margin: 0, padding: 0, background: "#131c4d" }}>
        {children}
      </body>
    </html>
  );
}
