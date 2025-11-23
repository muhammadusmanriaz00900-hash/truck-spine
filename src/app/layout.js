import './globals.css';
import { Montserrat } from 'next/font/google';
import FloatingServicesButton from '@/components/ui/FloatingServicesButton';
export const metadata = {
  title: "Truck Spine | Professional Truck Dispatching Services",
  description: "Save time, earn more. Professional truck dispatching with 24/7 support, best load rates, and transparent pricing.",
  metadataBase: new URL("https://example.com"),
  icons: {
    icon: '/favicon.png',
  },
};

const montserrat = Montserrat({ subsets: ['latin'], variable: '--font-montserrat', display: 'swap' });

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${montserrat.variable} font-sans`}>
      <body className="antialiased bg-background">
        {children}
        <FloatingServicesButton />
      </body>
    </html>
  );
}


