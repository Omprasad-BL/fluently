// import { cn } from "@/lib/utils"
// import { Check } from "lucide-react";
// import Image from "next/image";
// type Props={
//     title:string;
//     id:number;
//     imageSrc:string;
//     onClick:(id:number)=>void;
//     disabled?:boolean;
//     active?:boolean;
// }

// export const Card=({title,id,imageSrc,disabled,onClick,active}:Props)=>{
//     return(
//         <div onClick={()=>onClick(id)}
//         className={cn("h-full border-2 rounded-xl border-b-4 hover:bg-black/5 cursor-pointer active:border-b-2 flex flex-col items-center justify-between p-3 pb-3 min-h-[217px]  min-w-[200px]",disabled && "pointer-events-none opacity-50")}>

//           <div className="min-h-[24px] w-full flex items-center justify-end ">
//             {active && (
//                 <div className="rounded-md bg-green-600 flex items-center justify-center p-1.5">
//                     <Check className="text-white stroke-[4] h-4 w-4 "/>
//                 </div>
//             )}
//           </div>
//           <Image
//           src={imageSrc}
//           alt={title}
//           height={70}
//           width={93.33}
//           className="rounded-lg drop-shadow-md border object-cover "
//           />
//           <p className="text-neutral-700 text-center font-bold mt-3">
//                 {title}
//           </p>
//         </div>
//     )
// }

// "use client";

// import { cn } from "@/lib/utils";
// import Image from "next/image";
// import { Button } from "@/components/ui/button";

// type Props = {
//   id: number;
//   title: string;
//   description: string;
//   imageSrc: string;
//   onClick: (id: number) => void;
//   disabled?: boolean;
//   active?: boolean;
// };

// export const Card = ({
//   id,
//   title,
//   description,
//   imageSrc,
//   onClick,
//   disabled,
// }: Props) => {
//   return (
//     <div
//       onClick={() => onClick(id)}
//       className={cn(
//         "flex flex-col md:flex-row border-2 rounded-xl border-b-4 hover:shadow-md transition-all duration-300 cursor-pointer active:border-b-2 min-h-[200px] max-w-[520px] w-full overflow-hidden bg-white",
//         disabled && "pointer-events-none opacity-50"
//       )}
//     >
//       {/* Left Side: Flag and Title */}
//       <div className="md:w-1/2 w-full flex flex-col items-center justify-center bg-gray-50 p-4">
//         <div className="relative w-[80px] h-[80px] mb-2">
//           <Image
//             src={imageSrc}
//             alt={title}
//             fill
//             className="object-contain rounded shadow"
//           />
//         </div>
//         <p className="text-lg font-bold text-center">{title}</p>
//       </div>

//       {/* Right Side: Description and Button */}
//       <div className="md:w-1/2 w-full flex flex-col justify-between p-4">
//         <div className="flex-grow overflow-hidden">
//           <p className="text-sm text-muted-foreground line-clamp-3 break-words">
//             {description}
//           </p>
//         </div>
//         <Button
//           size="sm"
//           className="w-full mt-4"
//           disabled={disabled}
//           onClick={(e) => {
//             e.stopPropagation();
//             onClick(id);
//           }}
//         >
//           Start
//         </Button>
//       </div>
//     </div>
//   );
// };

// "use client";

// import { cn } from "@/lib/utils";
// import Image from "next/image";
// import { Button } from "@/components/ui/button";

// type Props = {
//   id: number;
//   title: string;
//   description: string;
//   imageSrc: string;
//   onClick: (id: number) => void;
//   disabled?: boolean;
//   active?: boolean;
// };

// export const Card = ({
//   id,
//   title,
//   description,
//   imageSrc,
//   onClick,
//   disabled,
// }: Props) => {
//   return (
//     <div
//       onClick={() => onClick(id)}
//       className={cn(
//         "relative overflow-hidden flex flex-col md:flex-row border-2 rounded-xl border-b-4 hover:shadow-md transition-all duration-300 cursor-pointer active:border-b-2 min-h-[200px] max-w-[520px] w-full bg-white",
//         disabled && "pointer-events-none opacity-50"
//       )}
//     >
//       {/* 🌟 Background Transparent Rotated Image */}
//       <div className="absolute inset-0 z-0 opacity-10 rotate-[60deg]">
//         <Image
//           src={imageSrc}
//           alt="Decorative"
//           fill
//           className="object-contain"
//         />
//       </div>

//       {/* Foreground Content */}
//       {/* Left Side: Flag and Title */}
//       <div className="relative z-10 md:w-1/2 w-full flex flex-col items-center justify-center bg-gray-50 p-4">
//         <div className="relative w-[80px] h-[80px] mb-2">
//           <Image
//             src={imageSrc}
//             alt={title}
//             fill
//             className="object-contain rounded shadow"
//           />
//         </div>
//         <p className="text-lg font-bold text-center">{title}</p>
//       </div>

//       {/* Right Side: Description and Button */}
//       <div className="relative z-10 md:w-1/2 w-full flex flex-col justify-between p-4">
//         <div className="flex-grow overflow-hidden">
//           <p className="text-sm text-muted-foreground line-clamp-3 break-words">
//             {description}
//           </p>
//         </div>
//         <Button
//           size="sm"
//           className="w-full mt-4"
//           variant="secondary"
//           disabled={disabled}
//           onClick={(e) => {
//             e.stopPropagation();
//             onClick(id);
//           }}
//         >
//           Start
//         </Button>
//       </div>
//     </div>
//   );
// };

// import { cn } from "@/lib/utils";
// import { Check } from "lucide-react";
// import Image from "next/image";

// type Props = {
//   title: string;
//   description: string;
//   id: number;
//   imageSrc: string; // Flag image
//   onClick: (id: number) => void;
//   disabled?: boolean;
//   active?: boolean;
// };

// export const Card = ({
//   title,
//   description,
//   id,
//   imageSrc,
//   disabled,
//   onClick,
//   active,
// }: Props) => {
//   return (
//     <div
//       onClick={() => onClick(id)}
//       className={cn(
//         "relative flex flex-col sm:flex-row w-full max-w-[400px] h-auto rounded-xl overflow-hidden shadow-md border group cursor-pointer transition-all hover:shadow-xl",
//         disabled && "pointer-events-none opacity-50"
//       )}
//     >
//       {/* Background transparent flag with hover rotate */}
//       <div className="absolute inset-0 opacity-5 z-0 transition-transform duration-700 group-hover:rotate-6">
//         <Image
//           src={imageSrc}
//           alt="Background Flag"
//           fill
//           className="object-cover"
//         />
//       </div>

//       {/* Left: Flag image (clean without margin/padding) */}
//       <div className="relative z-10 sm:w-1/2 w-full flex items-center justify-center p-4 bg-white/70">
//         <div className="w-20 h-20 relative">
//           <Image
//             src={imageSrc}
//             alt={title}
//             fill
//             className="object-contain"
//             style={{ margin: 0 }}
//           />
//         </div>
//       </div>

//       {/* Right: Text content */}
//       <div className="relative z-10 sm:w-1/2 w-full p-4 flex flex-col justify-between bg-white/90">
//         <div>
//           <h3 className="text-lg font-bold text-neutral-800">{title}</h3>
//           <p className="text-sm text-neutral-600 mt-1 line-clamp-3">
//             {description}
//           </p>
//         </div>
//         <button className="mt-3 px-4 py-1.5 text-sm font-medium bg-green-600 text-white rounded hover:bg-green-700 transition w-fit self-start">
//           Start
//         </button>
//       </div>

//       {/* Active checkmark */}
//       {active && (
//         <div className="absolute top-2 right-2 bg-green-600 p-1.5 rounded-md z-20">
//           <Check className="text-white stroke-[4] h-4 w-4" />
//         </div>
//       )}
//     </div>
//   );
// };

"use client";

import { cn } from "@/lib/utils";
import Image from "next/image";
import { Button } from "@/components/ui/button";

type Props = {
  id: number;
  title: string;
  // description: string;
  imageSrc: string;
  onClick: (id: number) => void;
  disabled?: boolean;
  active?: boolean;
};

export const Card = ({
  id,
  title,
  // description,
  imageSrc,
  onClick,
  disabled,
  active,
}: Props) => {
  return (
    <div
      onClick={() => onClick(id)}
      className={cn(
        "relative overflow-hidden flex flex-col md:flex-row border-2 rounded-xl border-b-4 hover:shadow-md transition-all duration-300 cursor-pointer active:border-b-2 min-h-[200px] max-w-[520px] w-full bg-white group",
        disabled && "pointer-events-none opacity-50",
        active
          ? "border-green-500 shadow-[0_0_15px_rgba(34,197,94,0.5)]"
          : "border-slate-200"
      )}
    >
      {active && (
        <div className="absolute top-2 right-2 bg-green-500 text-white text-xs px-2 py-1 rounded">
          Active
        </div>
      )}

      {/* 🌟 Background Transparent Rotated Image with hover animation */}
      <div className="absolute inset-0 z-0 pointer-events-none transition-all duration-700 ease-in-out opacity-10 scale-100 rotate-[15deg] group-hover:scale-110 group-hover:rotate-[25deg] group-hover:opacity-50">
        <div className="w-full h-full border  rounded-xl">
          <Image
            src={imageSrc}
            alt="Background Decorative"
            fill
            className="object-contain rounded-xl"
          />
        </div>
      </div>

      {/* Left Side: Flag and Title */}
      <div className="relative z-10 md:w-1/2 w-full flex flex-col items-center justify-center bg-gray-50 p-4 ">
        <div className="relative w-[80px] h-[80px] mb-2">
          <Image
            src={imageSrc}
            alt={title}
            fill
            className="object-contain rounded"
          />
        </div>
        <p className="text-lg font-bold text-center">{title}</p>
      </div>

      {/* Right Side: Description and Button */}
      <div className="relative z-10 md:w-1/2 w-full flex flex-col justify-between p-4">
        <div className="flex-grow overflow-hidden">
          <p className="text-sm text-muted-foreground line-clamp-3 break-words">
            {/* {description} */}
          </p>
        </div>
        <Button
          size="sm"
          className="w-full mt-4"
          variant="secondary"
          disabled={disabled}
          onClick={(e) => {
            e.stopPropagation();
            onClick(id);
          }}
        >
          Start
        </Button>
      </div>
    </div>
  );
};
