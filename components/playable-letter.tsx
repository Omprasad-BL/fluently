"use client";

import { useCallback, useState } from "react";
import { cn } from "@/lib/utils";

type Props = {
  letter: string;
  name: string;
  pronunciation: string;
  className?: string;
};

// Use a simple in-memory cache to store audio URLs for each letter.
const audioCache: Record<string, string> = {};

export const PlayableLetter = ({ letter, name, pronunciation, className }: Props) => {
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleClick = useCallback(async () => {
    try {
      setIsLoading(true);
      setError(null);

      // We'll generate audio for the pronunciation string
      const textToSpeak = pronunciation;

      let audioUrl = audioCache[textToSpeak];

      // If the audio is not in the cache, generate it.
      if (!audioUrl) {
        const response = await fetch('/api/generate-audio', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({ text: textToSpeak ,
            // language_code:"ru", // e.g. "ru" for Russian, "es" for Spanish
          }),
        });

        if (!response.ok) {
          const errorData = await response.text();
          throw new Error(errorData || 'Failed to generate audio.');
        }

        const audioBlob = await response.blob();
        audioUrl = URL.createObjectURL(audioBlob);
        audioCache[textToSpeak] = audioUrl;
      }

      // Create and play the audio
      const audio = new Audio(audioUrl);
      audio.play();

    } catch (err: any) {
      setError(err.message);
      console.error('Failed to play audio:', err);
    } finally {
      setIsLoading(false);
    }
  }, [pronunciation]);


  return (
    <button
      type="button"
      onClick={handleClick}
      disabled={isLoading}
      className={cn(
        "group w-full h-36 sm:h-40 md:h-44 rounded-2xl bg-white border border-gray-200 shadow-sm hover:border-[#58CC02] hover:shadow-md transition-transform duration-150 ease-out hover:scale-[1.03] active:scale-[0.97] focus:outline-none focus:ring-2 focus:ring-[#58CC02]/40 flex flex-col items-center justify-center p-2",
        className
      )}
    >
      {/* Main letter */}
      <span className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-neutral-800 leading-none">
        {letter}
      </span>

      {/* Name */}
      <span className="mt-1 text-sm sm:text-base font-semibold text-neutral-700 text-center">
        {name}
      </span>

      {/* Pronunciation */}
      <span className="mt-1 text-xs sm:text-sm text-neutral-500 text-center">
        {isLoading ? "Loading..." : pronunciation}
      </span>
      {error && <span className="text-red-500 text-xs mt-1">Error</span>}
    </button>
  );
};
