"use client";

import Image from "next/image";
import { Button } from "./ui/button";
import Link from "next/link";

export const LanguageQuoteCard = () => {
  const quotes = [
    "Learning a new language is like gaining a new soul.",
    "Every word you learn is a step closer to a new world.",
    "Practice today, speak tomorrow, connect forever.",
  ];

  const randomQuote = quotes[Math.floor(Math.random() * quotes.length)];

  return (
    <div className="border-2 rounded-xl p-6 bg-gradient-to-r from-indigo-50 to-indigo-100 space-y-4 shadow-md">
      <div className="flex items-center gap-x-3">
        <Image src="/letters.png" alt="Language" width={40} height={40} />
        <h3 className="font-bold text-lg text-indigo-700">Language Learning</h3>
      </div>
      <p className="text-indigo-900 text-sm italic">{randomQuote}</p>
      <Button
        variant="super"
        className="w-full"
        size="lg"
      >
         <Link href="/courses">Start New</Link>
      </Button>
    </div>
  );
};
