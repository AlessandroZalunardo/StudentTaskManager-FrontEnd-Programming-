import "./globals.css";

// This sets the website title and description
export const metadata = {
  title: "Student Task Manager",
  description: "A task manager for students",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        
        {/* Main title and navigation */}
        <header>
          <h1>Student Task Manager</h1>

          <nav>
            <a href="/">Home</a>
            <a href="/tasks">Tasks</a>
            <a href="/tips">Study Tips</a>
          </nav>
        </header>

        {/* This shows the page content */}
        <main>{children}</main>

        {/* Bottom of the website */}
       
        <footer>
          <p>Created by Alessandro Zalunardo</p>
        </footer>
      </body>
    </html>
  );
}