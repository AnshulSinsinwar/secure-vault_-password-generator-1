import React, { useState, useEffect, useCallback } from 'react';
import { IconCopy, IconRefresh, IconSave, IconSparkles } from './Icon';
import { GoogleGenAI } from "@google/genai";

const PasswordGenerator = ({ onPasswordGenerated, onCopy, showToast }) => {
  const [options, setOptions] = useState({
    length: 16,
    includeNumbers: true,
    includeSymbols: true,
    excludeSimilar: true,
  });
  const [password, setPassword] = useState('');
  const [isAiGenerating, setIsAiGenerating] = useState(false);

  const generatePassword = useCallback(() => {
    const lowerCaseChars = 'abcdefghijkmnopqrstuvwxyz'; // 'l' and 'o' removed if excluded
    const upperCaseChars = 'ABCDEFGHJKLMNPQRSTUVWXYZ'; // 'I' and 'O' removed if excluded
    const numbers = '23456789'; // '0' and '1' removed if excluded
    const symbols = '!@#$%^&*()_+~`|}{[]:;?><,./-=';

    const similarChars = {
        lower: 'lo',
        upper: 'IO',
        num: '01'
    };

    let charSet = '';
    if (options.excludeSimilar) {
        charSet += lowerCaseChars + upperCaseChars;
    } else {
        charSet += lowerCaseChars + similarChars.lower + upperCaseChars + similarChars.upper;
    }

    if (options.includeNumbers) {
        charSet += options.excludeSimilar ? numbers : numbers + similarChars.num;
    }
    if (options.includeSymbols) {
      charSet += symbols;
    }

    let newPassword = '';
    for (let i = 0; i < options.length; i++) {
      const randomIndex = Math.floor(Math.random() * charSet.length);
      newPassword += charSet[randomIndex];
    }
    setPassword(newPassword);
  }, [options]);

  useEffect(() => {
    generatePassword();
  }, [generatePassword]);

  const handleOptionChange = (e) => {
    const { name, value, type, checked } = e.target;
    setOptions(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : parseInt(value, 10),
    }));
  };

  const handleAiGenerate = async () => {
    setIsAiGenerating(true);
    try {
      const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
      
      const parts = [
        `Generate a strong and memorable password.`,
        `It should be exactly ${options.length} characters long.`,
      ];
      if (options.includeNumbers) {
        parts.push('It must include numbers.');
      }
      if (options.includeSymbols) {
        parts.push('It must include symbols (e.g., !@#$%).');
      }
      if (options.excludeSimilar) {
        parts.push('Exclude ambiguous characters like I, l, 1, O, 0.');
      }
      parts.push('The output must be only the password itself, with no additional text, explanation, or markdown formatting.');

      const prompt = parts.join(' ');
      
      const response = await ai.models.generateContent({
        model: 'gemini-2.5-flash',
        contents: prompt,
      });
      
      const newPassword = response.text.trim();
      setPassword(newPassword);
    } catch (error) {
      console.error('AI password generation failed:', error);
      showToast('AI generation failed. Please try again.');
    } finally {
      setIsAiGenerating(false);
    }
  };

  return (
    <div className="p-6 bg-white dark:bg-gray-800 rounded-2xl shadow-lg h-full">
      <h2 className="text-2xl font-bold mb-4 text-gray-900 dark:text-white">Generate Password</h2>
      
      <div className="relative mb-6 p-4 bg-gray-100 dark:bg-gray-700 rounded-lg flex items-center">
        <span className="flex-grow font-mono text-lg text-gray-800 dark:text-gray-200 truncate pr-28">{password}</span>
        <div className="absolute right-2 top-1/2 -translate-y-1/2 flex gap-1">
            <button onClick={handleAiGenerate} disabled={isAiGenerating} className="p-2 text-gray-500 dark:text-gray-400 hover:text-primary-500 dark:hover:text-primary-400 rounded-full hover:bg-gray-200 dark:hover:bg-gray-600 transition disabled:opacity-50 disabled:cursor-not-allowed" aria-label="Generate with AI">
                {isAiGenerating ? <div className="w-5 h-5 border-2 border-current border-t-transparent rounded-full animate-spin"></div> : <IconSparkles className="w-5 h-5" />}
            </button>
            <button onClick={generatePassword} className="p-2 text-gray-500 dark:text-gray-400 hover:text-primary-500 dark:hover:text-primary-400 rounded-full hover:bg-gray-200 dark:hover:bg-gray-600 transition" aria-label="Regenerate password">
                <IconRefresh className="w-5 h-5" />
            </button>
            <button onClick={() => onCopy(password)} className="p-2 text-gray-500 dark:text-gray-400 hover:text-primary-500 dark:hover:text-primary-400 rounded-full hover:bg-gray-200 dark:hover:bg-gray-600 transition" aria-label="Copy password">
                <IconCopy className="w-5 h-5" />
            </button>
        </div>
      </div>
      
      <div className="space-y-5">
        <div className="space-y-2">
          <label htmlFor="length" className="flex justify-between text-sm font-medium text-gray-700 dark:text-gray-300">
            <span>Password Length</span>
            <span className="font-bold text-primary-600 dark:text-primary-400">{options.length}</span>
          </label>
          <input
            id="length"
            name="length"
            type="range"
            min="8"
            max="64"
            value={options.length}
            onChange={handleOptionChange}
            className="w-full h-2 bg-gray-200 dark:bg-gray-600 rounded-lg appearance-none cursor-pointer accent-primary-600"
          />
        </div>

        <div className="flex items-center">
          <input id="includeNumbers" name="includeNumbers" type="checkbox" checked={options.includeNumbers} onChange={handleOptionChange} className="h-4 w-4 text-primary-600 border-gray-300 rounded focus:ring-primary-500 dark:bg-gray-700 dark:border-gray-600"/>
          <label htmlFor="includeNumbers" className="ml-3 text-sm text-gray-700 dark:text-gray-300">Include Numbers (e.g. 123456)</label>
        </div>
        <div className="flex items-center">
          <input id="includeSymbols" name="includeSymbols" type="checkbox" checked={options.includeSymbols} onChange={handleOptionChange} className="h-4 w-4 text-primary-600 border-gray-300 rounded focus:ring-primary-500 dark:bg-gray-700 dark:border-gray-600"/>
          <label htmlFor="includeSymbols" className="ml-3 text-sm text-gray-700 dark:text-gray-300">Include Symbols (e.g. !@#$%)</label>
        </div>
        <div className="flex items-center">
          <input id="excludeSimilar" name="excludeSimilar" type="checkbox" checked={options.excludeSimilar} onChange={handleOptionChange} className="h-4 w-4 text-primary-600 border-gray-300 rounded focus:ring-primary-500 dark:bg-gray-700 dark:border-gray-600"/>
          <label htmlFor="excludeSimilar" className="ml-3 text-sm text-gray-700 dark:text-gray-300">Exclude Similar Characters (e.g. I, l, 1, O, 0)</label>
        </div>
      </div>

       <button
        onClick={() => onPasswordGenerated(password)}
        className="mt-8 w-full flex items-center justify-center gap-2 px-4 py-3 text-sm font-semibold text-white bg-primary-600 rounded-md hover:bg-primary-700 focus:outline-none focus:ring-2 focus:ring-offset-2 dark:ring-offset-gray-800 focus:ring-primary-500 transition-transform transform hover:scale-105"
      >
        <IconSave className="w-5 h-5" />
        Save to Vault
      </button>

    </div>
  );
};

export default PasswordGenerator;