export default function AboutPage() {
  const interests = [
    { emoji: '🎨', name: '绘画' },
    { emoji: '📚', name: '阅读' },
    { emoji: '🎮', name: '游戏' },
    { emoji: '🎵', name: '音乐' },
    { emoji: '✈️', name: '旅行' },
    { emoji: '🍰', name: '美食' },
  ];

  const contacts = [
    { platform: 'Email', value: 'xxx@xxx.com', emoji: '📧' },
    { platform: 'GitHub', value: 'github.com/xxx', emoji: '🐱' },
    { platform: 'Blog', value: 'blog.xxx.com', emoji: '📝' },
  ];

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="max-w-2xl mx-auto bg-white/60 backdrop-blur-sm rounded-2xl p-8 shadow-lg">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-gray-800 mb-4">ABOUT ME</h1>
          <p className="text-lg text-gray-800 leading-relaxed">
            你好呀！我是 Mia (◍•ᴗ•◍)❤ <br />
            一个热爱生活、充满好奇心的小可爱~ <br />
            喜欢尝试新事物，记录生活中的美好时刻！
          </p>
        </div>

        <div className="mb-8">
          <h2 className="text-2xl font-semibold text-gray-800 mb-4">我的兴趣 💫</h2>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
            {interests.map((interest, index) => (
              <div
                key={index}
                className="bg-white/40 rounded-xl p-4 text-center transform hover:scale-105 transition-transform duration-200"
              >
                <span className="text-2xl mb-2 block">{interest.emoji}</span>
                <span className="text-gray-700">{interest.name}</span>
              </div>
            ))}
          </div>
        </div>

        <div>
          <h2 className="text-2xl font-semibold text-gray-800 mb-4">联系我 💌</h2>
          <div className="space-y-3">
            {contacts.map((contact, index) => (
              <div
                key={index}
                className="flex items-center space-x-3 bg-white/40 rounded-lg p-3 hover:bg-white/60 transition-colors duration-200"
              >
                <span className="text-xl">{contact.emoji}</span>
                <span className="text-gray-700 font-medium">{contact.platform}:</span>
                <span className="text-gray-600">{contact.value}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
