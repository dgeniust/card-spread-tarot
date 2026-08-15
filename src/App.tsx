import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { RefreshCcw } from "lucide-react";

interface TarotCard {
  id: number;
  name: string;
  nameEn: string;
  meaning: string;
  image: string;
}

interface DrawnCard extends TarotCard {
  slotIndex: number;
}

// Dữ liệu mẫu
const SAMPLE_DECK: TarotCard[] = Array.from({ length: 30 }, (_, i) => ({
  id: i + 1,
  name: i === 0 ? "Ace of Cups" : i === 1 ? "Page of Cups" : "Queen of Cups",
  nameEn: `Card #${i + 1}`,
  meaning: "Ý nghĩa của lá bài về khía cạnh cảm xúc, hành động và bài học...",
  image:
    "https://images.unsplash.com/photo-1633511090164-b43840ea1607?w=500&auto=format&fit=crop&q=60",
}));

const SLOTS = [
  { id: 0, label: "Quá khứ", desc: "Nguồn gốc vấn đề bắt đầu từ đây" },
  { id: 1, label: "Hiện tại", desc: "Trạng thái và cảm xúc hiện tại" },
  { id: 2, label: "Tương lai", desc: "Xu hướng và kết quả trong tương lai" },
];

export default function App() {
  const [selectedCards, setSelectedCards] = useState<(DrawnCard | null)[]>([
    null,
    null,
    null,
  ]);
  const [deck, setDeck] = useState<TarotCard[]>(SAMPLE_DECK);
  const [resetKey, setResetKey] = useState<number>(0);

  // State để khóa delay sau khi chia bài xong (giúp hover mượt mà)
  const [isDealt, setIsDealt] = useState(false);

  // Tự động tắt delay sau 1.5 giây (khi hiệu ứng chia bài hoàn tất)
  useEffect(() => {
    const timer = setTimeout(() => {
      setIsDealt(true);
    }, 1500);
    return () => clearTimeout(timer);
  }, [resetKey]);

  // Xử lý chọn bài
  const handleSelectCard = (card: TarotCard, indexInDeck: number) => {
    const nextSlot = selectedCards.findIndex((slot) => slot === null);
    if (nextSlot === -1) return;

    const newDrawnCard: DrawnCard = {
      ...card,
      slotIndex: nextSlot,
    };

    const newSelected = [...selectedCards];
    newSelected[nextSlot] = newDrawnCard;
    setSelectedCards(newSelected);
    setDeck((prev) => prev.filter((_, idx) => idx !== indexInDeck));
  };

  // Gom bài lại
  const handleReset = (e: React.MouseEvent) => {
    e.stopPropagation();
    setIsDealt(false); // Bật lại delay cho lần chia bài tiếp theo
    setSelectedCards([null, null, null]);
    setDeck(SAMPLE_DECK);
    setResetKey((prev) => prev + 1);
  };

  return (
    <div
      key={resetKey}
      className="relative min-h-screen w-full bg-[#f6f5f0] text-slate-800 flex flex-col justify-between overflow-hidden p-6 select-none"
    >
      {/* Header */}
      <header className="flex justify-between items-center z-50 relative pointer-events-auto">
        <h1 className="text-xl sm:text-2xl font-serif font-semibold tracking-wide text-stone-700">
          Trải Bài 3 Lá
        </h1>
        <button
          type="button"
          onClick={handleReset}
          className="flex items-center gap-2 px-5 py-2.5 bg-white hover:bg-stone-100 active:scale-95 border border-stone-300 rounded-full text-xs uppercase font-medium tracking-wider text-stone-600 transition-all shadow-md cursor-pointer pointer-events-auto select-none"
        >
          <RefreshCcw className="w-4 h-4" />
          Gom Bài
        </button>
      </header>

      {/* Khu vực 3 lá bài đã rút */}
      <main className="flex-1 flex items-center justify-center -mt-8 relative z-10">
        <div className="grid grid-cols-3 gap-6 sm:gap-12 max-w-6xl w-full px-4">
          {SLOTS.map((slot, index) => {
            const card = selectedCards[index];

            return (
              <div key={slot.id} className="flex flex-col items-center">
                <div className="relative w-44 h-72 sm:w-60 sm:h-[25rem] rounded-xl border-2 border-dashed border-stone-300 bg-stone-100/50 flex items-center justify-center">
                  {card ? (
                    <motion.div
                      layoutId={`card-${card.id}`}
                      initial={{ scale: 0.7, opacity: 0 }}
                      animate={{
                        scale: 1,
                        opacity: 1,
                        rotate: 0,
                      }}
                      transition={{
                        type: "spring",
                        stiffness: 350,
                        damping: 25,
                        mass: 0.8,
                      }}
                      className="w-full h-full rounded-xl bg-white shadow-xl border border-stone-200 overflow-hidden flex flex-col p-2.5 sm:p-3"
                    >
                      <div className="w-full h-full border border-stone-300 rounded-lg overflow-hidden flex flex-col bg-stone-50">
                        <img
                          src={card.image}
                          alt={card.name}
                          className="w-full h-[76%] object-cover"
                        />
                        <div className="flex-1 flex flex-col items-center justify-center p-2 text-center bg-white">
                          <span className="text-[10px] sm:text-xs text-stone-500 font-medium tracking-wide mb-0.5">
                            {card.nameEn}
                          </span>
                          <span className="text-sm sm:text-base font-serif font-bold text-stone-800 leading-tight">
                            {card.name}
                          </span>
                        </div>
                      </div>
                    </motion.div>
                  ) : (
                    <span className="text-sm text-stone-400 font-serif">
                      Chưa chọn
                    </span>
                  )}
                </div>

                <div className="mt-5 text-center">
                  <h3 className="font-serif font-semibold text-lg text-stone-800">
                    {slot.label}
                  </h3>
                  <p className="text-xs sm:text-sm text-stone-500 max-w-[180px] mt-1.5 leading-relaxed">
                    {card ? card.meaning : slot.desc}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </main>

      {/* Bộ bài xòe hình cánh quạt */}
      <footer className="relative w-full h-64 sm:h-72 flex justify-center items-end pb-6 overflow-visible z-20">
        <div className="relative w-full max-w-5xl flex justify-center items-end">
          <AnimatePresence mode="popLayout">
            {deck.map((card, i) => {
              const total = deck.length;
              const angle = (i - (total - 1) / 2) * 2.5;
              const xOffset = (i - (total - 1) / 2) * 22;
              const yOffset = Math.abs(i - (total - 1) / 2) * 2.5;

              return (
                <motion.div
                  key={card.id}
                  layout
                  layoutId={`card-${card.id}`}
                  onClick={() => handleSelectCard(card, i)}
                  style={{
                    transformOrigin: "bottom center",
                    zIndex: i,
                  }}
                  initial={{ opacity: 0, y: 140, scale: 0.7 }}
                  animate={{
                    rotate: angle,
                    x: xOffset,
                    y: yOffset,
                    opacity: 1,
                    scale: 1,
                  }}
                  exit={{ opacity: 0, scale: 0.5 }}
                  whileHover={{
                    y: yOffset - 65, // Kéo lên cao hẳn để dễ nhìn
                    scale: 1.15, // Phóng to hơn một chút
                    zIndex: 100, // Đảm bảo luôn nằm trên cùng khi lướt
                    rotate: 0,
                  }}
                  transition={{
                    type: "spring",
                    stiffness: 450, // Cứng hơn -> phản hồi hover/unhover lập tức
                    damping: 30, // Hãm tốt -> Không bị rung rinh thừa
                    mass: 0.8,
                    // Điểm mấu chốt: Chỉ delay khi isDealt là false (lúc mới chia bài)
                    delay: isDealt ? 0 : i * 0.03,
                  }}
                  className="absolute bottom-0 w-[110px] h-[170px] sm:w-[130px] sm:h-[210px] rounded-xl bg-zinc-900 border-[1.5px] border-stone-600 shadow-md cursor-pointer hover:border-amber-400 hover:shadow-[0_-12px_24px_rgba(0,0,0,0.12)] flex items-center justify-center p-2.5 will-change-transform"
                >
                  <div className="w-full h-full border border-stone-600/80 rounded-lg flex flex-col items-center justify-center relative overflow-hidden bg-gradient-to-b from-zinc-900 via-zinc-800 to-zinc-900">
                    <div className="absolute inset-0 opacity-20 bg-[radial-gradient(#fff_1px,transparent_1px)] [background-size:8px_8px]" />
                    <div className="w-10 h-10 rounded-full border border-amber-300/40 flex items-center justify-center">
                      <div className="w-3.5 h-3.5 rotate-45 border border-amber-300/60" />
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </div>
      </footer>
    </div>
  );
}
