'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

export default function Navbar() {
  const pathname = usePathname();

  const navItems = [
    { name: '📜首页', path: '/' },
    { name: '✨博客', path: '/blog' },
    { name: '🧸秘密基地', path: '/secret' },
    { name: '💬关于', path: '/about' },
    { name: '🐻‍❄️登录', path: '/login' },
  ];

  return (
    <nav className="sticky top-0 z-50 bg-sky-200 backdrop-blur-md shadow-sm">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          <Link href="/" className="text-xl font-bold text-white hover:text-gray-200">
            Miaの小窝ฅ( ̳• ◡ • ̳)ฅ
          </Link>

          <div className="flex space-x-8">
            {navItems.map((item) => (
              <Link
                key={item.path}
                href={item.path}
                className={`${
                  pathname === item.path ? 'text-gray-200' : 'text-white hover:text-gray-200'
                } transition-colors duration-200`}
              >
                {item.name}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </nav>
  );
}
