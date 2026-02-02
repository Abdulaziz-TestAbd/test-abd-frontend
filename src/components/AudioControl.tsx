import React from 'react';

const AudioControl = () => {
  return (
    <div className="flex items-center gap-4 bg-[#f0ede4] p-4 rounded-lg w-full max-w-2xl font-sans">
      {/* Chap tomondagi mikrofon ikonasi */}
      <div className="flex items-center justify-center w-10 h-10 bg-gradient-to-b from-[#00d2ff] to-[#3a7bd5] rounded-full shadow-sm cursor-pointer hover:opacity-90 transition-opacity">
        <svg 
          viewBox="0 0 24 24" 
          fill="none" 
          stroke="white" 
          strokeWidth="2" 
          strokeLinecap="round" 
          strokeLinejoin="round" 
          className="w-5 h-5"
        >
          <path d="M12 1a3 3 0 0 0-3 3v8a3 3 0 0 0 6 0V4a3 3 0 0 0-3-3z" />
          <path d="M19 10v2a7 7 0 0 1-14 0v-2" />
          <line x1="12" y1="19" x2="12" y2="23" />
          <line x1="8" y1="23" x2="16" y2="23" />
        </svg>
      </div>

      {/* Progress barlar qismi */}
      <div className="flex flex-col gap-4 flex-grow">
        {/* Yashil bar */}
        <div className="relative w-full h-1.5 bg-white rounded-full">
          <div className="absolute top-0 left-0 h-full w-[20%] bg-[#00ff00] rounded-full">
            <div className="absolute right-[-6px] top-[-4px] w-3.5 h-3.5 bg-[#00ff00] rounded-full border-2 border-[#00ff00] shadow-md cursor-pointer" />
          </div>
        </div>

        {/* Sariq bar */}
        <div className="relative w-full h-1.5 bg-white rounded-full">
          <div className="absolute top-0 left-0 h-full w-[30%] bg-[#ffff00] rounded-full">
            <div className="absolute right-[-6px] top-[-4px] w-3.5 h-3.5 bg-[#ffff00] rounded-full border-2 border-[#ffff00] shadow-md cursor-pointer" />
          </div>
        </div>
      </div>

      {/* O'ng tomondagi chat ikonasi */}
      <div className="cursor-pointer hover:opacity-70 transition-opacity ml-2">
        <svg 
          viewBox="0 0 24 24" 
          fill="none" 
          stroke="black" 
          strokeWidth="1.5" 
          strokeLinecap="round" 
          strokeLinejoin="round" 
          className="w-7 h-7"
        >
          <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
          <circle cx="12" cy="10" r="0.5" fill="black" />
          <circle cx="15" cy="10" r="0.5" fill="black" />
          <circle cx="9" cy="10" r="0.5" fill="black" />
        </svg>
      </div>
    </div>
  );
};

export default AudioControl;
