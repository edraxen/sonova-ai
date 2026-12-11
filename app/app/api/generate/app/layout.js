
export const metadata = {
  title: "SONOVA AI",
  description: "Ton studio musical intelligent avec IA"
};

export default function RootLayout({ children }) {
  return (
    <html lang="fr">
      <body style={{
        margin: 0,
        background: "#10111b"
      }}>
        {children}
      </body>
    </html>
  );
}
