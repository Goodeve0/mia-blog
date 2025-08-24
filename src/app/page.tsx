import Link from 'next/link';

export default function HomePage() {
  // 最新博客文章
  const latestPosts = [
    {
      title: '实现一个动画的SVG Logo',
      date: '2024年10月14日',
      tag: 'SVG',
      link: '/blog/1',
    },
    {
      title: '理解rust中的trait',
      date: '2024年10月10日',
      tag: 'RUST',
      link: '/blog/2',
    },
    {
      title: 'Solid Start',
      date: '2024年6月12日',
      tag: 'FRONTEND',
      link: '/blog/3',
    },
  ];

  return (
    <div className="min-h-screen">
      <section className="relative h-[70vh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-pink-100/30 to-sky-100/30 backdrop-blur-sm" />
        <div className="container mx-auto px-4 relative z-10">
          <div className="text-center">
            <h1 className="text-5xl md:text-6xl font-bold text-gray-800 mb-6">
              Welcome to Mia の Blog
            </h1>
            <p className="text-xl text-yellow-200 mb-8 leading-relaxed"></p>
            <div className="flex justify-center space-x-4">
              <Link
                href="/blog"
                className="bg-pink-500 text-white px-8 py-3 rounded-full hover:bg-pink-600 transition-colors"
              >
                博客文章
              </Link>
              <Link
                href="/secret"
                className="bg-sky-500 text-white px-8 py-3 rounded-full hover:bg-sky-600 transition-colors"
              >
                Secret Base
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 最新文章部分 */}
      <section className="py-16 bg-gradient-to-b from-white/50 to-pink-50/50">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-gray-800 mb-8 text-center">最新文章</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {latestPosts.map((post, index) => (
              <Link
                key={index}
                href={post.link}
                className="group bg-white/60 backdrop-blur-sm rounded-xl p-6 shadow-lg hover:shadow-xl transition-all hover:-translate-y-1"
              >
                <div className="text-gray-500 text-sm mb-2">{post.date}</div>
                <h3 className="text-xl font-semibold text-gray-800 mb-2 group-hover:text-pink-500 transition-colors">
                  {post.title}
                </h3>
                <span className="inline-block bg-sky-100 text-sky-800 rounded-full px-3 py-1 text-sm">
                  {post.tag}
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 时间轴部分 */}
      <section className="py-16 bg-gradient-to-b from-pink-50/50 to-white/80">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-gray-800 mb-8 text-center">时间轴</h2>
          <div className="relative border-l-4 border-sky-200 pl-8">
            {latestPosts.map((post, index) => (
              <div key={index} className="mb-10 last:mb-0 relative">
                {/* 圆点 */}
                <span className="absolute -left-5 top-2 w-4 h-4 bg-sky-300 rounded-full border-4 border-white shadow"></span>
                <div className="bg-white/70 rounded-lg p-6 shadow hover:shadow-lg transition-all">
                  <div className="text-gray-500 text-sm mb-1">{post.date}</div>
                  <div className="flex items-center mb-2">
                    <span className="text-lg font-semibold text-gray-800 mr-2">{post.title}</span>
                    <span className="inline-block bg-sky-100 text-sky-800 rounded-full px-3 py-1 text-xs">
                      {post.tag}
                    </span>
                  </div>
                  <a href={post.link} className="text-sky-500 hover:underline text-sm">
                    阅读原文 →
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
