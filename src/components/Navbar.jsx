// 'use client';

// import Link from 'next/link';
// import { usePathname } from 'next/navigation';
// import { Heart, Sparkles, Gift, LayoutDashboard } from 'lucide-react';

// export default function Navbar() {
//   const pathname = usePathname();

//   const navLinks = [
//     { href: '/', label: 'Home', icon: Heart },
//     { href: '/create', label: 'Create Wish', icon: Sparkles },
//     { href: '/examples', label: 'Examples', icon: Gift },
//     // { href: '/admin', label: 'Admin', icon: LayoutDashboard },
//   ];

//   // Don't show navbar on standalone recipient wish pages for full immersion
//   if (pathname?.startsWith('/wish/')) {
//     return null;
//   }

//   return (
//     <header className="sticky top-0 z-50  border-b border-slate-200 text-slate-900 shadow-sm">
//       <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
//         <Link href="/" className="flex items-center gap-2 group">
//           <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-rose-500 to-amber-400 flex items-center justify-center shadow-md shadow-rose-500/20 group-hover:scale-105 transition-transform">
//             <Heart className="w-6 h-6 text-white fill-white animate-pulse" />
//           </div>
//           <div className="flex flex-col">
//             <span className="font-extrabold text-xl tracking-tight bg-gradient-to-r from-rose-600 via-pink-600 to-amber-500 bg-clip-text text-transparent">
//               WishMakerz
//             </span>
//             <span className="text-[10px] text-slate-500 font-medium -mt-1 tracking-wider uppercase">
//               Make Every Wish A Memory
//             </span>
//           </div>
//         </Link>

//         {/* Navigation Links */}
//         <nav className="hidden md:flex items-center gap-1 bg-slate-100 p-1.5 rounded-full border border-slate-200">
//           {navLinks.map((link) => {
//             const Icon = link.icon;
//             const isActive = pathname === link.href;
//             return (
//               <Link
//                 key={link.href}
//                 href={link.href}
//                 className={`px-4 py-1.5 rounded-full text-sm font-medium transition-all flex items-center gap-1.5 ${
//                   isActive
//                     ? 'shadow-md shadow-rose-500/25'
//                     : 'text-slate-600 '
//                 }`}
//               >
//                 <Icon className="w-4 h-4" />
//                 {link.label}
//               </Link>
//             );
//           })}
//         </nav>

//         {/* Action Button */}
//         <div className="flex items-center gap-3">
//           <Link
//             href="/create"
//             className="relative group inline-flex items-center justify-center p-0.5 overflow-hidden text-sm font-semibold rounded-full bg-gradient-to-r from-rose-500 via-pink-500 to-amber-400 group-hover:from-rose-600 group-hover:to-amber-500 text-white shadow-lg shadow-rose-500/30 hover:shadow-rose-500/50 transition-all hover:scale-105"
//           >
//             <span className="px-4 py-2 rounded-full bg-slate-900/10 transition-all duration-75 flex items-center gap-2">
//               <Sparkles className="w-4 h-4 text-amber-300 animate-spin" style={{ animationDuration: '4s' }} />
//               <span>Create Wish ✨</span>
//             </span>
//           </Link>
//         </div>
//       </div>
//     </header>
//   );
// }


'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Heart, Sparkles, Gift } from 'lucide-react';

export default function Navbar() {
  const pathname = usePathname();

  const navLinks = [
    { href: '/', label: 'Home', icon: Heart },
    { href: '/create', label: 'Create Wish', icon: Sparkles },
    { href: '/examples', label: 'Examples', icon: Gift },
  ];

  // Don't show navbar on standalone recipient wish pages for full immersion
  if (pathname?.startsWith('/wish/')) {
    return null;
  }

  return (
    <header className="sticky top-0 z-50 border-b border-slate-200 text-slate-900 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">

        {/* Logo */}
        <Link href="/" className="flex items-center gap-2 group">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-rose-500 to-amber-400 flex items-center justify-center shadow-md shadow-rose-500/20 group-hover:scale-105 transition-transform">
            <Heart className="w-6 h-6 text-white fill-white animate-pulse" />
          </div>

          <div className="flex flex-col">
            <span className="font-extrabold text-xl tracking-tight bg-gradient-to-r from-rose-600 to-amber-500 bg-clip-text text-transparent">
              WishMakerz
            </span>

            <span className="text-[10px] text-slate-500 font-medium -mt-1 tracking-wider uppercase">
              Make Every Wish A Memory
            </span>
          </div>
        </Link>

        {/* Navigation Links */}
        <nav className="hidden md:flex items-center gap-1 bg-slate-100 p-1.5 rounded-full border border-slate-200">
          {navLinks.map((link) => {
            const Icon = link.icon;
            const isActive = pathname === link.href;

            return (
              <Link
                key={link.href}
                href={link.href}
                className={`px-4 py-1.5 rounded-full text-sm font-medium transition-all flex items-center gap-1.5 ${
                  isActive
                    ? 'bg-white text-rose-600 shadow-md shadow-rose-500/25'
                    : 'text-slate-600 hover:text-rose-600'
                }`}
              >
                <Icon className="w-4 h-4" />
                {link.label}
              </Link>
            );
          })}
        </nav>

        {/* Action Button */}
        <div className="flex items-center gap-3">
          <Link
            href="/create"
            className="relative group inline-flex items-center justify-center p-0.5 overflow-hidden text-sm font-semibold rounded-full bg-gradient-to-r from-rose-500 to-amber-400 group-hover:from-rose-600 group-hover:to-amber-500 text-white shadow-lg shadow-rose-500/30 hover:shadow-rose-500/50 transition-all hover:scale-105"
          >
            <span className="px-4 py-2 rounded-full bg-slate-900/10 transition-all duration-75 flex items-center gap-2">
              <Sparkles
                className="w-4 h-4 text-amber-300 animate-spin"
                style={{ animationDuration: '4s' }}
              />
              <span>Create Wish ✨</span>
            </span>
          </Link>
        </div>

      </div>
    </header>
  );
}