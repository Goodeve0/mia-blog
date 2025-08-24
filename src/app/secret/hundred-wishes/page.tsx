'use client';
import Image from 'next/image';
import { useState, useRef } from 'react';
import { useWishesStore } from '@/src/store/wishesStore';

export default function HundredWishesPage() {
  const { wishes, updateWish, toggleComplete } = useWishesStore();
  const [editingId, setEditingId] = useState<number | null>(null);
  const [editContent, setEditContent] = useState('');
  const [showImageUpload, setShowImageUpload] = useState<number | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleCardClick = (wish: { id: number; content?: string }) => {
    setEditingId(wish.id);
    setEditContent(wish.content || '');
  };

  const handleSave = () => {
    if (editingId) {
      updateWish(editingId, { content: editContent });
      setEditingId(null);
      setEditContent('');
    }
  };

  const handleToggleComplete = (id: number) => {
    toggleComplete(id);
    setShowImageUpload(id);
  };

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file && showImageUpload) {
      const reader = new FileReader();
      reader.onloadend = () => {
        updateWish(showImageUpload, { image: reader.result as string });
        setShowImageUpload(null);
      };
      reader.readAsDataURL(file);
    }
  };

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold text-sky-300 text-center mb-8">100 Wishes With U ⭐</h1>

      {/* 图片上传弹窗 */}
      {showImageUpload && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
          <div className="bg-white rounded-2xl p-6 w-full max-w-md">
            <h2 className="text-xl font-bold mb-4">上传纪念图片</h2>
            <p className="text-gray-600 mb-4">选择一张图片作为这个愿望的纪念照片</p>
            <input
              type="file"
              ref={fileInputRef}
              accept="image/jpeg,image/png"
              className="hidden"
              onChange={handleImageUpload}
            />
            <div className="flex justify-end space-x-3">
              <button
                onClick={() => setShowImageUpload(null)}
                className="px-4 py-2 rounded-lg bg-gray-200 hover:bg-gray-300 transition-colors"
              >
                暂不上传
              </button>
              <button
                onClick={() => fileInputRef.current?.click()}
                className="px-4 py-2 rounded-lg bg-sky-500 text-white hover:bg-sky-600 transition-colors"
              >
                选择图片
              </button>
            </div>
          </div>
        </div>
      )}

      {/* 编辑弹窗 */}
      {editingId && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
          <div className="bg-white rounded-2xl p-6 w-full max-w-md">
            <h2 className="text-xl font-bold mb-4">编辑愿望 #{editingId}</h2>
            <textarea
              value={editContent}
              onChange={(e) => setEditContent(e.target.value)}
              className="w-full h-32 p-3 border rounded-lg mb-4 focus:outline-none focus:ring-2 focus:ring-sky-500"
              placeholder="写下你的愿望..."
            />
            <div className="flex justify-end space-x-3">
              <button
                onClick={() => setEditingId(null)}
                className="px-4 py-2 rounded-lg bg-gray-200 hover:bg-gray-300 transition-colors"
              >
                取消
              </button>
              <button
                onClick={handleSave}
                className="px-4 py-2 rounded-lg bg-sky-500 text-white hover:bg-sky-600 transition-colors"
              >
                保存
              </button>
            </div>
          </div>
        </div>
      )}

      {/* 卡片网格 */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
        {wishes.map((wish) => (
          <div
            key={wish.id}
            className="group relative aspect-square rounded-2xl overflow-hidden cursor-pointer hover:scale-105 transition-transform duration-300"
            onClick={() => handleCardClick(wish)}
          >
            {wish.image ? (
              <Image
                src={wish.image}
                alt={wish.content || `Wish ${wish.id}`}
                fill
                className="object-cover"
              />
            ) : (
              <div
                className="absolute inset-0 flex items-center justify-center transition-colors duration-300"
                style={{
                  backgroundColor: wish.completed ? wish.color : '#E5E7EB', // gray-200 的默认值
                }}
              >
                <span className={`text-4xl ${wish.completed ? 'text-white' : 'text-gray-400'}`}>
                  {wish.id}
                </span>
              </div>
            )}

            {/* 悬浮内容 */}
            <div className="absolute inset-0 bg-black/50 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
              <div className="text-center p-4">
                {wish.content ? (
                  <p className="text-white text-lg">{wish.content}</p>
                ) : (
                  <p className="text-gray-300 text-lg">点击添加愿望...</p>
                )}
              </div>
            </div>

            {/* 完成标记 */}
            {wish.completed && (
              <div
                className="absolute top-2 right-2 w-6 h-6 bg-white/80 rounded-full flex items-center justify-center"
                onClick={(e) => {
                  e.stopPropagation();
                  handleToggleComplete(wish.id);
                }}
              >
                <span className="text-rose-300 text-sm">✓</span>
              </div>
            )}

            {wish.content && !wish.completed && (
              <div
                className="absolute top-2 right-2 w-6 h-6 bg-white/80 hover:bg-white rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity"
                onClick={(e) => {
                  e.stopPropagation();
                  handleToggleComplete(wish.id);
                }}
              >
                <span className="text-gray-500 hover:text-pink-300 text-sm transition-colors">
                  ✓
                </span>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
