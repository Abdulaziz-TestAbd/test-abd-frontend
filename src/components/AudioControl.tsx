import React from 'react';
import { useNavigate } from 'react-router-dom';

const AudioControl = () => {
  const navigate = useNavigate();

  const handleChatClick = () => {
    navigate('/reading-chat');
  };

  return (
    <div className="flex items-center gap-4 bg-[#f0ede4] p-4" style={{ width: '400px', alignSelf: 'center', justifyContent: 'center', minHeight: '40px', height: '40px' }}>
      {/* Progress barlar qismi */}
      <div className="flex flex-col gap-2.5 flex-grow">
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
      <div onClick={handleChatClick} className="cursor-pointer hover:opacity-70 transition-opacity ml-2">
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
