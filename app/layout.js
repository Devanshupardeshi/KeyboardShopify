import "./globals.css";

export const metadata = {
  title: "KeyFor | The Architecture of Feedback",
  description: "Premium mechanical keyboards designed for precision and engineered for sound.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        {children}
      </body>
    </html>
  );
}
