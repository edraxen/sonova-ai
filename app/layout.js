
export const metadata = {
  title: "SONOVA AI",
  description: "Ton univers musical intelligent",
};

export default function RootLayout({ children }) {
  return (
    <html lang="fr">
      <body>{children}</body>
    </html>
  );
}
