import Navbar from "../components/shared/Navbar";

export const metadata = {
  title: "My App",
  description: "Amazing app built with Next.js",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        <header className="p-4 shadow">
          <Navbar></Navbar>
          
        </header>

        <main className="min-h-screen p-6">{children}</main>

        <footer className="p-4 text-center text-sm">
          © 2025 My App
        </footer>
      </body>
    </html>
  );
}
