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
  const [selectedBook, setSelectedBook] = useState<Ebook | null>(null);
  const [currentPage, setCurrentPage] = useState(1);

  // Sample e-books data
  const sampleBooks: Ebook[] = [
    {
      id: 1,
      title: 'Introduction to Programming',
      author: 'John Smith',
      content: `Chapter 1: Getting Started with Programming

Programming is the process of writing instructions for a computer to follow. These instructions, called code, are written in programming languages that computers can understand.

Why Learn Programming?
- Solve real-world problems
- Create software applications
- Automate repetitive tasks
- Build your career in tech

The Basics
Before diving into actual coding, it's important to understand some fundamental concepts:

1. Variables: Containers for storing data values
2. Data Types: Different types of data (numbers, text, etc.)
3. Operators: Symbols that perform operations on values
4. Control Flow: Making decisions in your code

Getting Started
To begin your programming journey, you'll need:
- A text editor or IDE (Integrated Development Environment)
- A programming language of your choice
- Patience and practice

Remember, everyone starts as a beginner. The key is consistent practice and never giving up when things get challenging.`,
      currentPage: 1,
      totalPages: 10,
    },
    {
      id: 2,
      title: 'Web Development Fundamentals',
      author: 'Sarah Johnson',
      content: `Chapter 2: Understanding Web Development

Web development is the process of creating websites and web applications. It involves multiple technologies working together to create the user experience you see in your browser.

The Three Pillars of Web Development:
1. HTML (HyperText Markup Language) - Structure
2. CSS (Cascading Style Sheets) - Styling
3. JavaScript - Interactivity

Frontend vs Backend
Frontend development focuses on what users see and interact with. Backend development handles the logic and data on the server side.

Key Technologies
- HTML5 for modern markup
- CSS3 for advanced styling
- JavaScript ES6+ for modern programming
- Frameworks like React, Vue, or Angular

Getting Started
1. Learn HTML basics
2. Master CSS styling
3. Understand JavaScript fundamentals
4. Practice building projects

The web development landscape is constantly evolving, so staying updated with the latest trends and technologies is crucial.`,
      currentPage: 1,
      totalPages: 8,
    },
  ];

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
          {/* Header */}
          <div className="flex items-center justify-between mb-8">
            <div className="flex items-center gap-3">
              <Book className="text-accent-primary" size={32} />
              <h1 className="text-3xl font-bold text-theme-text-primary">E-Book Library</h1>
            </div>
            <Link
              to="/"
              className="p-2 hover:bg-theme-primary rounded-lg transition-colors"
            >
              <Home size={24} className="text-theme-text-primary" />
            </Link>
          </div>

          {/* Books Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {sampleBooks.map((book) => (
              <div
                key={book.id}
                onClick={() => handleSelectBook(book)}
                className="bg-theme-primary rounded-lg overflow-hidden shadow-md hover:shadow-lg transition-shadow cursor-pointer"
              >
                {/* Book Cover */}
                <div className="bg-gradient-to-br from-accent-primary to-accent-secondary h-48 flex items-center justify-center">
                  <Book size={64} className="text-white" />
                </div>

                {/* Book Info */}
                <div className="p-4">
                  <h3 className="text-lg font-bold text-theme-text-primary mb-2">
                    {book.title}
                  </h3>
                  <p className="text-sm text-theme-text-secondary mb-4">
                    by {book.author}
                  </p>
                  <div className="flex items-center justify-between text-xs text-theme-text-secondary">
                    <span>{book.totalPages} pages</span>
                    <button className="bg-accent-primary text-white px-3 py-1 rounded hover:bg-opacity-90 transition-all">
                      Read
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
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
