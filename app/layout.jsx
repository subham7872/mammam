import './globals.css';

export const metadata = {
  title: 'For You, Mammam',
  description: 'A dedication — memories, love letter, and forever.',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
