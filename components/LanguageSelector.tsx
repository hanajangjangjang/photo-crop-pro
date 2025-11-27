import React from 'react';
import { SUPPORTED_LANGUAGES } from '../constants';
import { Language } from '../types';
import { Globe, ChevronDown } from 'lucide-react';

interface LanguageSelectorProps {
  currentLang: Language;
  onLanguageChange: (lang: Language) => void;
}

const LanguageSelector: React.FC<LanguageSelectorProps> = ({ currentLang, onLanguageChange }) => {
  return (
    <div className="relative inline-block text-left">
      <div className="group flex items-center bg-transparent border border-gray-200 hover:border-gray-400 rounded-lg px-3 py-1.5 transition-all cursor-pointer">
        <Globe className="w-4 h-4 text-gray-500 mr-2" />
        <select
          value={currentLang}
          onChange={(e) => onLanguageChange(e.target.value as Language)}
          className="appearance-none bg-transparent border-none text-gray-700 text-sm font-medium focus:ring-0 cursor-pointer pr-4 py-0 outline-none"
        >
          {SUPPORTED_LANGUAGES.map((lang) => (
            <option key={lang.code} value={lang.code}>
              {lang.label}
            </option>
          ))}
        </select>
        <ChevronDown className="w-3 h-3 text-gray-400 pointer-events-none" />
      </div>
    </div>
  );
};

export default LanguageSelector;