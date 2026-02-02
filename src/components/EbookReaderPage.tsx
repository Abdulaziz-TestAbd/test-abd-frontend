import React, { useState } from 'react';
import { ChevronLeft, ChevronRight, Book, Home } from 'lucide-react';
import { Link } from 'react-router-dom';

interface Ebook {
  id: number;
  title: string;
  author: string;
  content: string;
  currentPage: number;
  totalPages: number;
}

const EbookReaderPage: React.FC = () => {
  const readingSheetContent = `1264-inchi hijriy, dalv oyining o'n yettinchisi, qishki kunlarida bir, quyosh botgan, tevarakdan shom azoni eshitiladi...
Darbozasi sharqii-janubiyga qaratib quril'an bu dong'dor saroyni Toshkand,
Samarqand va Buxoro saydoqarlarni eqallaganlar, saroyda​gi bir-ikki hujrani istisno qilish bilan boshalanglari musoflirlar ila to'la. Saroy ahli kunduzi ish kuchlaridan bo'shab qo'rqqalarni ko'p hujralar kechlik osh pishirish ila mash'ul, shuning uchun kunduggiga qara'g'anda saroy jonliq: kishilarning shaqillashib so'zlashishlari, xoxolab kulishlari saroyni ko'kkada ko'targuddek.
Saroyning to'rida boshqalarg'a qara'g'anda ko'rkamak bir hujra, anovi hujralarga kiygiz to'shalgani holda bu hujrada qip-qizil gilam, utttalarda bo'r-korfpllar ko'rriplgan narigilarda qora charoq' sasi'g'iada, bu hujrada sham' yona-dir, o'zga hujralarda yengil tabi'atlik, serchaqlagh'uki bo'rlg'anda bu hujranіng egasi boshqacha yaratilishda. Og'ir tabi'atlik, uluq' qyadalik, ko'rkam va o yuzlik, kelishgan, qora ko'zlik, muradoshsiz qora goshlig'iq endigina murti sabz urgan bir yigit. Bas, bu hujra bino va jihoz yog'idan, ham ega jihatdan diqgatni o'ziga jalb etarlik edi. Qandoq'dir bir xayol ichida o'lturg'uchi bu viqi Toshshandi mashhhur a'yonlaridan bo'lg'an Yusufbek

hojining o'g'li – Otabek.
Saroy darbozasidan ikki kishi kelib kargach,`;

  const defaultBook: Ebook = {
    id: 1,
    title: 'Reading Sheet',
    author: 'Uzbek Literature',
    content: readingSheetContent,
    currentPage: 1,
    totalPages: 1,
  };

  const [selectedBook, setSelectedBook] = useState<Ebook | null>(defaultBook);
  const [currentPage, setCurrentPage] = useState(1);

  const handleSelectBook = (book: Ebook) => {
    setSelectedBook(book);
    setCurrentPage(1);
  };

  const handleNextPage = () => {
    if (selectedBook && currentPage < selectedBook.totalPages) {
      setCurrentPage(currentPage + 1);
    }
  };

  const handlePreviousPage = () => {
    if (currentPage > 1) {
      setCurrentPage(currentPage - 1);
    }
  };

  // If no book is selected, show the library
  if (!selectedBook) {
    return (
      <div className="min-h-screen bg-theme-secondary transition-theme-normal pb-20">
        <div className="max-w-6xl mx-auto px-4 py-8">
          {/* Empty state or placeholder */}
        </div>
      </div>
    );
  }

  // Book reading view
  return (
    <div className="min-h-screen bg-theme-secondary transition-theme-normal pb-20">
      <div className="max-w-4xl mx-auto px-4 py-8">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <button
            onClick={() => setSelectedBook(null)}
            className="flex items-center gap-2 text-accent-primary hover:text-accent-secondary transition-colors"
          >
            <ChevronLeft size={20} />
            Back to Library
          </button>
          <h1 className="text-2xl font-bold text-theme-text-primary">
            {selectedBook.title}
          </h1>
          <div className="w-32" />
        </div>

        {/* Book Content */}
        <div className="bg-theme-primary rounded-lg shadow-lg p-8 mb-8">
          <p className="text-sm text-theme-text-secondary mb-4">
            by {selectedBook.author}
          </p>

          {/* Content Area */}
          <div className="min-h-96 text-theme-text-primary leading-relaxed whitespace-pre-wrap text-base">
            {selectedBook.content}
          </div>
        </div>

        {/* Navigation Controls */}
        <div className="flex items-center justify-between mb-8">
          <button
            onClick={handlePreviousPage}
            disabled={currentPage === 1}
            className="flex items-center gap-2 px-4 py-2 bg-accent-primary text-white rounded-lg hover:bg-opacity-90 disabled:opacity-50 disabled:cursor-not-allowed transition-all"
          >
            <ChevronLeft size={20} />
            Previous
          </button>

          {/* Page Indicator */}
          <div className="text-center">
            <p className="text-theme-text-secondary">
              Page <span className="font-bold text-theme-text-primary">{currentPage}</span> of{' '}
              <span className="font-bold text-theme-text-primary">{selectedBook.totalPages}</span>
            </p>
            <div className="w-48 h-1 bg-theme-secondary rounded-full mt-2">
              <div
                className="h-1 bg-accent-primary rounded-full transition-all"
                style={{
                  width: `${(currentPage / selectedBook.totalPages) * 100}%`,
                }}
              />
            </div>
          </div>

          <button
            onClick={handleNextPage}
            disabled={currentPage === selectedBook.totalPages}
            className="flex items-center gap-2 px-4 py-2 bg-accent-primary text-white rounded-lg hover:bg-opacity-90 disabled:opacity-50 disabled:cursor-not-allowed transition-all"
          >
            Next
            <ChevronRight size={20} />
          </button>
        </div>

        {/* Quick Stats */}
        <div className="grid grid-cols-3 gap-4 text-center">
          <div className="bg-theme-primary rounded-lg p-4">
            <p className="text-sm text-theme-text-secondary mb-1">Progress</p>
            <p className="text-2xl font-bold text-accent-primary">
              {Math.round((currentPage / selectedBook.totalPages) * 100)}%
            </p>
          </div>
          <div className="bg-theme-primary rounded-lg p-4">
            <p className="text-sm text-theme-text-secondary mb-1">Current Page</p>
            <p className="text-2xl font-bold text-theme-text-primary">
              {currentPage}
            </p>
          </div>
          <div className="bg-theme-primary rounded-lg p-4">
            <p className="text-sm text-theme-text-secondary mb-1">Pages Left</p>
            <p className="text-2xl font-bold text-theme-text-primary">
              {selectedBook.totalPages - currentPage}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default EbookReaderPage;
