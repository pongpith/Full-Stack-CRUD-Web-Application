import './globals.css';
import Link from 'next/link';

export const metadata = {
  title: 'Modern CRUD App',
  description: 'Built with Next.js, NestJS, and Prisma',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        <nav className="nav">
          <div className="logo">
            <Link href="/" style={{ fontSize: '1.2rem', fontWeight: 'bold', color: 'white' }}>
              MyCRUD
            </Link>
          </div>
          <div className="nav-links">
            <Link href="/">Home</Link>
            <Link href="/items/create">New Item</Link>
            <AuthNav />
          </div>
        </nav>
        <main className="container animate-in">
          {children}
        </main>
      </body>
    </html>
  );
}

// Client component for auth navigation
function AuthNav() {
  // In a real app, this would use a hook or context for user state
  // For this demo, we'll keep it simple
  return (
    <>
      <Link href="/auth/login">Login</Link>
      <Link href="/auth/register" className="btn">Register</Link>
    </>
  );
}
