

'use client'

import Ai from '@/public/icons/Ai';
import React, { useState, useEffect, useRef } from 'react';

// ✅ Updated props interface
interface SearchBarProps {
  onFocusChange: (isFocused: boolean) => void;
  isFocused: boolean;
}

// ... (Icon components remain the same)
const SearchIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-foreground/50" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" /></svg>
);
const ClearIcon = ({ onClick }: { onClick: () => void }) => (
  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-foreground/50 hover:text-foreground cursor-pointer" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} onClick={onClick}><path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" /></svg>
);
// const MagicIcon = () => (
//   <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 128 128" className="h-6 w-6 text-foreground/50 hover:text-foreground cursor-pointer" fill="currentColor"><circle cx="80" cy="48" r="8" /><path d="M67.12,98h-29A8.16,8.16,0,0,1,30,89.84V79.58L49.88,64.29l27.83,21a2.08,2.08,0,0,0,2,.27l5.18-2A2.57,2.57,0,0,0,86.34,82l.27-.68a2.07,2.07,0,0,0-.68-2.42L51.53,53a2.81,2.81,0,0,0-3.4,0L30,67V38.16A8.16,8.16,0,0,1,38.16,30H89.84A8.16,8.16,0,0,1,98,38.16V63.91A2.13,2.13,0,0,0,100.12,66h0a11,11,0,0,1,4.91,1.14,2.06,2.06,0,0,0,3-1.87V38.16A18.16,18.16,0,0,0,89.84,20H38.16A18.16,18.16,0,0,0,20,38.16V89.84A18.16,18.16,0,0,0,38.16,108h32.2a2.07,2.07,0,0,0,1.53-3.47,10.51,10.51,0,0,1-2.77-5A2,2,0,0,0,67.12,98Z" /><path d="M111.73,101.8l9.06-3.57a1,1,0,0,0,0-1.86l-9.06-3.57a12.61,12.61,0,0,1-7.09-7.09l-3.57-9a1,1,0,0,0-.93-.63,1,1,0,0,0-.93.63l-3.57,9a12.58,12.58,0,0,1-7.09,7.09l-9,3.57a1,1,0,0,0,0,1.86l9,3.57a12.58,12.58,0,0,1,7.09,7.09l3.57,9a1,1,0,0,0,.93.64,1,1,0,0,0,.93-.64l3.57-9A12.61,12.61,0,0,1,111.73,101.8Z" /></svg>
// );
// const Ai = () => (
//   <svg
//     viewBox="3.013 0 27.593 24.844"
//     xmlns="http://www.w3.org/2000/svg"
//     fill="currentColor"

//   >
//     <g transform="translate(0.483 -2.281)">
//       <path d="M13.294 7.436l.803 2.23c.892 2.475 2.841 4.424 5.316 5.316l2.23.803c.201.073.201.358 0 .43l-2.23.803c-2.475.892-4.424 2.841-5.316 5.316l-.803 2.23c-.073.201-.358.201-.43 0l-.803-2.23c-.892-2.475-2.841-4.424-5.316-5.316l-2.23-.803c-.201-.073-.201-.358 0-.43l2.23-.803c2.475-.892 4.424-2.841 5.316-5.316l.803-2.23c.072-.202.357-.202.43 0z" />
//       <path d="M23.678 3.781l.407 1.129c.452 1.253 1.439 2.24 2.692 2.692l1.129.407c.102.037.102.181 0 .218l-1.129.407c-1.253.452-2.24 1.439-2.692 2.692l-.407 1.129c-.037.102-.181.102-.218 0l-.407-1.129c-.452-1.253-1.439-2.24-2.692-2.692l-1.129-.407c-.102-.037-.102-.181 0-.218l1.129-.407c1.253-.452 2.24-1.439 2.692-2.692l.407-1.129c.037-.103.182-.103.218 0z" />
//       <path d="M23.622 18.88l.271.746c.301.828.958 1.481 1.792 1.779l.751.269c.068.025.068.12 0 .144l-.751.269c-.834.3-1.491.951-1.792 1.779l-.271.746c-.025.067-.121.067-.145 0l-.271-.746c-.301-.828-.958-1.481-1.792-1.779l-.751-.269c-.068-.025-.068-.12 0-.144l.751-.269c.834-.298 1.491-.951 1.792-1.779l.271-.746c.024-.068.121-.068.145 0z" />
//     </g>
//   </svg>
// );


const allSuggestions = [
  'translate to english', 'translate to hindi', ' translate english', 'translate app',
];

// ✅ Component now receives `isFocused` as a prop and has no internal focus state
const SearchBar: React.FC<SearchBarProps> = ({ onFocusChange, isFocused }) => {
  const [query, setQuery] = useState('');
  const [suggestions, setSuggestions] = useState<string[]>([]);
  const searchContainerRef = useRef<HTMLDivElement>(null);

  const handleSuggestionClick = (suggestion: string) => {
    setQuery(suggestion);
    onFocusChange(false); // Tell the parent to unfocus
  };

  useEffect(() => {
    if (query) {
      const filtered = allSuggestions.filter((item) =>
        item.toLowerCase().includes(query.toLowerCase())
      );
      setSuggestions(filtered);
    } else {
      setSuggestions(allSuggestions);
    }
  }, [query]);

  // ❌ Removed all unnecessary useEffects that managed focus state internally

  return (
    <div
      className="relative w-full mx-auto z-50" // Added z-50 to ensure it's above the header's bg
      ref={searchContainerRef}
    >
      <div
        className={`flex items-center w-full  border border-transparent transition-all duration-300 ${isFocused
          ? 'rounded-t-3xl rounded-b-none border-foreground/50 bg-background'
          : 'rounded-full bg-base-200 hover:bg-background/80'
          }`}
      >
        <div className="pl-5 pr-3">
          <SearchIcon />
        </div>
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          onFocus={() => onFocusChange(true)} // Tell the parent it's focused
          placeholder="Search here ..."
          className="w-full bg-transparent text-foreground placeholder-foreground/50 focus:outline-none py-2"
        />
        <div className="flex items-center space-x-4 pr-4 ">
          {query && <ClearIcon onClick={() => setQuery('')} />}
          {/* <MagicIcon /> */}
          <div className="text-base-400/80 hover:text-base-content w-6 h-6">
            <Ai className="w-full h-full" />
          </div>
        </div>
      </div>

      {isFocused && (
        <div className="absolute w-full bg-background rounded-b-3xl shadow-lg border-t border-border/80">
          <ul>
            {suggestions.map((suggestion, index) => (
              <li
                key={index}
                className="flex items-center px-5 py-2 hover:bg-foreground/20 cursor-pointer"
                onClick={() => handleSuggestionClick(suggestion)}
              >
                <div className="pr-3">
                  <SearchIcon />
                </div>
                <span>{suggestion}</span>
              </li>
            ))}
          </ul>
          <div className="py-2 text-center text-xs text-foreground/50">
            Report inappropriate predictions
          </div>
        </div>
      )}
    </div>
  );
};

export default SearchBar;