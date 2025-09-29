// import { challenges } from "@/db/schema";
// import { cn } from "@/lib/utils";
// import Image from "next/image";
// import { useCallback } from "react";
// import {useAudio,useKey} from 'react-use'
// type Props = {
//   id: number;
//   imageSrc: string | null;
//   audioSrc: string | null;
//   text: string;
//   shortcut: string;
//   selected?: boolean;
//   onClick: () => void;
//   disabled?: boolean;
//   status?: "correct" | "wrong" | "none";
//   type: (typeof challenges.$inferSelect)["type"];
// };

// export const Card = ({
//   id,
//   imageSrc,
//   audioSrc,
//   text,
//   shortcut,
//   selected,
//   onClick,
//   disabled,
//   status,
//   type,
// }: Props) => {
//   const [audio,_,controls]=useAudio({src:audioSrc || ""})
//   const handleClick=useCallback(()=>{
//     if(disabled) return;
//     controls.play()
//     onClick();
//   },[disabled,onClick,controls]);

//   useKey(shortcut,handleClick,{},[handleClick])
//   return (
//     <div
//       onClick={handleClick}
//       className={cn(
//         "h-full border-2 rounded-xl border-b-4 hover:bg-black/5 p-4 lg:p-6 cursor-pointer active:border-b-2",
//         selected && "border-sky-300 bg-sky-100 hover:bg-sky-100",
//         selected &&
//           status === "correct" &&
//           "border-green-300 bg-green-100 hover:bg-green-100",
//         selected &&
//           status === "wrong" &&
//           "border-rose-300 bg-rose-100 hover:bg-rose-100",
//         disabled && "pointer-events-none hover:bg-white",
//         type === "ASSIST" && "lg:p-3 w-full"
//       )}
//     >
//       {audio}
//       {imageSrc && (
//         <div className="relative aspect-square mb-4 max-h-[80px] lg:max-h-[150px] w-full ">
//           <Image fill src={imageSrc} alt={text} />
//         </div>
//       )}
//       <div
//         className={cn(
//           "flex items-center justify-between",
//           type === "ASSIST" && "flex-row-reverse"
//         )}
//       >
//         {type === "ASSIST" && <div />}
//         <p
//           className={cn(
//             "text-neutral-600 text-sm lg:text-base",
//             selected && "text-sky-500",
//             selected && status === "correct" && "text-green-500",
//             selected && status === "wrong" && "text-rose-500"
//           )}
//         >

//           {text}
//         </p>
//         <div
//           className={cn(
//             "lg:w-[30px] lg:h-[30px] w-[20px] border-2 flex items-center justify-center rounded-lg text-neutral-400 lg:text-[15px] text-xs font-semibold",
//             selected && "border-sky-300 text-sky-500",
//             selected && status === "correct" && "border-green-500  text-green-500",
//             selected && status === "wrong" && "border-rose-500 text-rose-500 "
//           )}
//         >
//           {shortcut}
//         </div>
//       </div>
//     </div>
//   );
// };



"use client";

import { challenges } from "@/db/schema";
import { cn } from "@/lib/utils";
import Image from "next/image";
import { useCallback, useState } from "react";
import { useKey } from "react-use";

type Props = {
  id: number;
  imageSrc: string | null;
  text: string;
  shortcut: string;
  selected?: boolean;
  onClick: () => void;
  disabled?: boolean;
  status?: "correct" | "wrong" | "none";
  type: (typeof challenges.$inferSelect)["type"];
};

// Use a simple in-memory cache to store audio URLs.
// This prevents re-fetching the same audio repeatedly.
const audioCache: Record<string, string> = {};

export const Card = ({
  id,
  imageSrc,
  text,
  shortcut,
  selected,
  onClick,
  disabled,
  status,
  type,
}: Props) => {
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // The handleClick function is updated to fetch the audio on demand.
  const handleClick = useCallback(async () => {
    if (disabled || isLoading) return;

    // Call the original onClick function
    onClick();

    try {
      setIsLoading(true);
      setError(null);

      let audioUrl = audioCache[text];

      // If the audio is not in the cache, generate it.
      if (!audioUrl) {
        const response = await fetch('/api/generate-audio', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({ text }),
        });

        if (!response.ok) {
          const errorData = await response.text();
          throw new Error(errorData || 'Failed to generate audio.');
        }

        const audioBlob = await response.blob();
        audioUrl = URL.createObjectURL(audioBlob);
        audioCache[text] = audioUrl;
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
  }, [disabled, isLoading, onClick, text]);

  // The useKey hook now calls the updated handleClick function.
  useKey(shortcut, handleClick, {}, [handleClick]);

  return (
    <div
      onClick={handleClick}
      className={cn(
        "h-full border-2 rounded-xl border-b-4 hover:bg-black/5 p-4 lg:p-6 cursor-pointer active:border-b-2",
        selected && "border-sky-300 bg-sky-100 hover:bg-sky-100",
        selected &&
          status === "correct" &&
          "border-green-300 bg-green-100 hover:bg-green-100",
        selected &&
          status === "wrong" &&
          "border-rose-300 bg-rose-100 hover:bg-rose-100",
        disabled && "pointer-events-none hover:bg-white",
        type === "ASSIST" && "lg:p-3 w-full"
      )}
    >
      {/* You can remove the audio prop from the parent component */}
      {/* {audio} */}
      {imageSrc && (
        <div className="relative aspect-square mb-4 max-h-[80px] lg:max-h-[150px] w-full ">
          <Image src={imageSrc} alt={text} fill className="object-cover w-full h-full" />
        </div>
      )}
      <div
        className={cn(
          "flex items-center justify-between",
          type === "ASSIST" && "flex-row-reverse"
        )}
      >
        {type === "ASSIST" && <div />}
        <p
          className={cn(
            "text-neutral-600 text-sm lg:text-base",
            selected && "text-sky-500",
            selected && status === "correct" && "text-green-500",
            selected && status === "wrong" && "text-rose-500"
          )}
        >
          {isLoading ? "Loading audio..." : text}
        </p>
        <div
          className={cn(
            "lg:w-[30px] lg:h-[30px] w-[20px] border-2 flex items-center justify-center rounded-lg text-neutral-400 lg:text-[15px] text-xs font-semibold",
            selected && "border-sky-300 text-sky-500",
            selected && status === "correct" && "border-green-500  text-green-500",
            selected && status === "wrong" && "border-rose-500 text-rose-500 "
          )}
        >
          {shortcut}
        </div>
      </div>
      {error && (
        <p className="text-sm text-red-500 mt-2">{error}</p>
      )}
    </div>
  );
};
