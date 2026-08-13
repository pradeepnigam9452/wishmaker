import './globals.css';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';

export const metadata = {
  title: 'WishMakerz ❤️ | Make Every Wish A Memory',
  description: 'Create beautiful, personalized digital celebration surprises for birthdays, anniversaries, romantic love, proposals, and special moments.',
  openGraph: {
    title: 'WishMakerz ❤️ | Digital Surprise & Celebration Creator',
    description: 'Create interactive digital gift experiences with photos, music, stories, timelines, and secret reveals.',
    url: 'https://wishmakerz.com',
    siteName: 'WishMakerz',
    locale: 'en_US',
    type: 'website',
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className="dark">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Outfit:wght@300;400;500;600;700;800;900&family=Playfair+Display:ital,wght@0,400;0,600;0,700;1,400&display=swap" rel="stylesheet" />
      </head>
      <body className="bg-slate-950 text-slate-100 min-h-screen flex flex-col font-sans antialiased selection:bg-rose-500 selection:text-white">
        <Navbar />
        <div className="flex-1">
          {children}
        </div>
        <Footer />
      </body>
    </html>
  );
}
