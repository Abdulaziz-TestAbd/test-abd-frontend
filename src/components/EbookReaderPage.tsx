import React, { useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

interface Ebook {
  id: number;
  title: string;
  author: string;
  content: string;
  currentPage: number;
  totalPages: number;
}

const EbookReaderPage: React.FC = () => {
  const readingSheetContent = `1264-inchi hijriy, dalv oyining o'n yettinchisi, qishki kunlarida bir, quyosh botgan, tevarakdan shom azoni eshitiladi... Darbozasi sharqii-janubiyga qaratib quril'an bu dong'dor saroyni Toshkand, Samarqand va Buxoro saydoqarlarni eqallaganlar, saroyda​gi bir-ikki hujrani istisno qilish bilan boshalanglari musoflirlar ila to'la. Saroy ahli kunduzi ish kuchlaridan bo'shab qo'rqqalarni ko'p hujralar kechlik osh pishirish ila mash'ul, shuning uchun kunduggiga qara'g'anda saroy jonliq: kishilarning shaqillashib so'zlashishlari, xoxolab kulishlari saroyni ko'kkada ko'targuddek. Saroyning to'rida boshqalarg'a qara'g'anda ko'rkamak bir hujra, anovi hujralarga kiygiz to'shalgani holda bu hujrada qip-qizil gilam, utttalarda bo'r-korfpllar ko'rriplgan narigilarda qora charoq' sasi'g'iada, bu hujrada sham' yona-dir, o'zga hujralarda yengil tabi'atlik, serchaqlagh'uki bo'rlg'anda bu hujranіng egasi boshqacha yaratilishda. Og'ir tabi'atlik, uluq' qyadalik, ko'rkam va o yuzlik, kelishgan, qora ko'zlik, muradoshsiz qora goshlig'iq endigina murti sabz urgan bir yigit. Mening Ismim Abdulaziz va nem nima qilayapman hozir.`;

  // Book reading view
  return (
    <div className="min-h-screen bg-theme-secondary transition-theme-normal pb-20 flex flex-col justify-center items-center">
      <div className="max-w-sm mx-auto flex flex-col justify-center items-center">
        {/* Title - Empty for spacing */}
        <div className="text-center mb-8"></div>

        {/* Book Content */}
        <div className="bg-amber-50 shadow-lg overflow-hidden" style={{ margin: '-4px auto 0', padding: '40px 15px 10px' }}>
          {/* Content Area */}
          <div className="leading-relaxed whitespace-pre-wrap text-base text-black">
            {readingSheetContent}
          </div>
        </div>
      </div>
    </div>
  );
};

export default EbookReaderPage;
