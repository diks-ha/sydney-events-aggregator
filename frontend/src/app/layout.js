import { Inter } from 'next/font/google';
import './globals.css';
import Providers from './providers';
import Navbar from '../components/Navbar';

const inter = Inter({ subsets: ['latin'] });

export const metadata = {
    title: 'Sydney Events Aggregator',
    description: 'Discover the best events in Sydney',
};

export default function RootLayout({ children }) {
    return (
        <html lang="en">
            <body className={inter.className}>
                <Providers>
                    <Navbar />
                    <main className="min-h-screen bg-gray-50">
                        {children}
                    </main>
                </Providers>
            </body>
        </html>
    );
}
