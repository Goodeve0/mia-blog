import Image from 'next/image';
import Link from 'next/link';

export default function secretPage() {
  const page = [
    {
      name: '100件想一起做的事~',
      path: '/secret/hundred-wishes',
    },
    {
      name: '倒计时',
      path: '/secret/countdown',
    },
    {
      name: 'xx小本本',
      path: '/secret/diary',
    },
    {
      name: 'xx小本本',
      path: '/secret/diary2',
    },
    {
      name: '小游戏',
      path: '/secret/game',
    },
  ];
  return (
    <div className="container mx-auto px-4 py-8">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 justify-items-center">
        {page.map((item, index) => (
          <Link
            key={index}
            href={item.path}
            className="group w-[340px] hover:scale-105 transition-transform duration-300 cursor-pointer"
          >
            <div className="bg-white rounded-xl overflow-hidden shadow-lg hover:shadow-xl transition-shadow duration-300">
              <div className="relative w-full h-[200px]">
                <Image
                  src={`/static/images/secret-page-img/${index + 1}.jpg`}
                  alt={item.name}
                  fill
                  className="object-cover"
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                />
              </div>
              <div className="py-4 text-center text-black-100 font-medium">{item.name}</div>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
