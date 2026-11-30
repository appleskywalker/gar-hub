/**
 * Chrome-free root layout. Each page's HTML carries its own fonts,
 * styles, header, and footer — we just render its body inside a bare
 * <html><body>. The Next.js skeleton adds charset + viewport.
 */
export const metadata = { title: 'GAR' };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body style={{ margin: 0 }}>{children}</body>
    </html>
  );
}
