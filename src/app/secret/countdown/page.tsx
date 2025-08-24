'use client';
import { useState, useEffect } from 'react';
import { useCountdownStore } from '@/src/store/countdownStore';

// 计算最近的生日
function calculateNextBirthday(birthdayString: string) {
  const today = new Date();
  const birthday = new Date(birthdayString);

  // 设置生日为今年
  const thisYearBirthday = new Date(today.getFullYear(), birthday.getMonth(), birthday.getDate());

  // 如果今年的生日已经过了，就计算明年的
  if (thisYearBirthday < today) {
    thisYearBirthday.setFullYear(today.getFullYear() + 1);
  }

  return thisYearBirthday;
}

// 计算剩余时间的函数
function calculateTimeLeft(targetDate: string, isRecurring = false) {
  const now = new Date().getTime();
  const target = isRecurring
    ? calculateNextBirthday(targetDate).getTime()
    : new Date(targetDate).getTime();
  const difference = target - now;

  if (difference > 0) {
    return {
      days: Math.floor(difference / (1000 * 60 * 60 * 24)),
      hours: Math.floor((difference % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)),
      minutes: Math.floor((difference % (1000 * 60 * 60)) / (1000 * 60)),
      seconds: Math.floor((difference % (1000 * 60)) / 1000),
    };
  }

  return { days: 0, hours: 0, minutes: 0, seconds: 0 };
}

// 倒计时卡片组件
function CountdownCard({
  title,
  targetDate,
  onDateChange,
  isEditable = false,
  isRecurring = false,
}: {
  title: string;
  targetDate: string;
  onDateChange?: (date: string) => void;
  isEditable?: boolean;
  isRecurring?: boolean;
}) {
  const [timeLeft, setTimeLeft] = useState(calculateTimeLeft(targetDate, isRecurring));

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(calculateTimeLeft(targetDate, isRecurring));
    }, 1000);

    return () => clearInterval(timer);
  }, [targetDate, isRecurring]);

  return (
    <div className="bg-white/60 backdrop-blur-sm rounded-2xl p-6 shadow-lg">
      <h2 className="text-xl font-bold text-sky-400 text-center mb-4">{title}</h2>
      {isEditable && (
        <div className="mb-4 text-center">
          <input
            type="date"
            value={targetDate}
            onChange={(e) => onDateChange?.(e.target.value)}
            className="px-3 py-1 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-sky-500 text-sm"
          />
        </div>
      )}
      <div className="grid grid-cols-4 gap-2">
        <div className="bg-white/80 rounded-xl p-2 text-center">
          <div className="text-2xl font-bold text-sky-400 mb-1">{timeLeft.days}</div>
          <div className="text-gray-600 text-sm">天</div>
        </div>
        <div className="bg-white/80 rounded-xl p-2 text-center">
          <div className="text-2xl font-bold text-sky-400 mb-1">{timeLeft.hours}</div>
          <div className="text-gray-600 text-sm">时</div>
        </div>
        <div className="bg-white/80 rounded-xl p-2 text-center">
          <div className="text-2xl font-bold text-sky-400 mb-1">{timeLeft.minutes}</div>
          <div className="text-gray-600 text-sm">分</div>
        </div>
        <div className="bg-white/80 rounded-xl p-2 text-center">
          <div className="text-2xl font-bold text-sky-400 mb-1">{timeLeft.seconds}</div>
          <div className="text-gray-600 text-sm">秒</div>
        </div>
      </div>
    </div>
  );
}

export default function CountdownPage() {
  const { customDate1, customDate2, setCustomDate1, setCustomDate2 } = useCountdownStore();

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold text-sky-300 text-center mb-8">倒计时 ⏰</h1>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto">
        {/* 生日倒计时 */}
        <CountdownCard title="距离c's birthday 还有" targetDate="2003-9-21" isRecurring={true} />
        <CountdownCard title="距离x's birthday 还有" targetDate="2002-5-26" isRecurring={true} />

        {/* 可编辑倒计时 */}
        <CountdownCard
          title="自定义倒计时 1"
          targetDate={customDate1}
          onDateChange={setCustomDate1}
          isEditable
        />
        <CountdownCard
          title="自定义倒计时 2"
          targetDate={customDate2}
          onDateChange={setCustomDate2}
          isEditable
        />
      </div>
    </div>
  );
}
