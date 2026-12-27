import './globals.css';
export const metadata = { title: 'ELMORSHD', description: 'ELMORSHD, developer from Egypt' };
export default function Layout({ children }) {
  return (
    <html lang="en" dir="ltr">
      <head>
        <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Aref+Ruqaa:wght@400;700&family=Tajawal:wght@400;700&display=swap" />
      </head>
      <body>{children}</body>
    </html>
  );
}
