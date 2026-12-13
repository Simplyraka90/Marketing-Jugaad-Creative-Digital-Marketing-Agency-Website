import "./globals.css";

export const metadata = {
  title: "Marketing Jugaad — Creative growth agency",
  description: "Marketing Jugaad — digital growth, ads and content.",

  icons: {
    icon: "/icon.png",
    shortcut: "/icon.png",
    apple: "/icon.png",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}