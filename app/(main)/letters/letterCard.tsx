"use client"
import { speakText } from "@/components/speak";

const LetterCard = ({ letter, pronunciation }: { letter: string; pronunciation: string }) => {
  const handleClick = () => {
    speakText(letter, "ru-RU"); // For Russian letters
  };

  return (
    <button
      onClick={handleClick}
      className="p-4 border rounded-lg text-xl hover:bg-amber-100 transition"
    >
      {letter} <span className="block text-sm text-gray-500">{pronunciation}</span>
    </button>
  );
};

export default LetterCard;
