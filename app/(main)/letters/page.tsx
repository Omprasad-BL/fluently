// import { FeedWrapper } from "@/components/feed-wrapper";
// import { Promo } from "@/components/promo";
// import { StickyWrapper } from "@/components/sticky-wrapper";
// import db from "@/db/drizzle";
// import { getLettersByCourse, getUserProgress, getUserSubscription } from "@/db/queries";
// import { Separator } from "@radix-ui/react-separator";
// import Image from "next/image";
// import { redirect } from "next/navigation";
// import LetterCard from "./letterCard";

// const LettersPage = async () => {
//   const [userProgress, userSubscription] = await Promise.all([
//     getUserProgress(),
//     getUserSubscription(),
//   ]);

//   const isPro = !!userSubscription?.isActive;

//   //  If no active course, redirect to /courses
//   if (!userProgress || !userProgress.activeCourse) {
//     redirect("/courses");
//   }


//   let courseId = userProgress?.activeCourseId;

// if (!courseId) {
//   // fallback → pick first course
//   const firstCourse = await db.query.courses.findFirst();
//   if (!firstCourse) throw new Error("No courses available");
//   courseId = firstCourse.id;
// }


//   // Fetch letters only for active course
//   const letters = await getLettersByCourse(userProgress.activeCourse.id);

//   return (
//     <div className="flex flex-row-reverse gap-12 px-6 font-bold">
//       <StickyWrapper>
//         {!isPro && <Promo />}
//       </StickyWrapper>

//       <FeedWrapper>
//         <div className="w-full flex flex-col items-center">
//           <Image src="/letters.png" height={90} width={90} alt="Letters" />
//           <h1 className="text-center text-neutral-800 text-2xl font-extrabold my-6">
//             Letters ({userProgress.activeCourse.title})
//           </h1>
//           <p className="text-muted-foreground text-center text-lg mb-6">
//             Learn letters of {userProgress.activeCourse.title} with their pronunciations
//           </p>

//           <Separator className="mb-6 h-0.5 rounded-full bg-neutral-200" />

//           {/* Equal-Sized Letters Grid */}
//           <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 gap-4 w-full">
//             {letters.map((letter) => (
//               <button
//                 key={letter.id}
//                 type="button"
//                 className="group w-full h-36 sm:h-40 md:h-44 
//                            rounded-2xl bg-white border border-gray-200 shadow-sm
//                            hover:border-[#58CC02] hover:shadow-md
//                            transition-transform duration-150 ease-out
//                            hover:scale-[1.03] active:scale-[0.97]
//                            focus:outline-none focus:ring-2 focus:ring-[#58CC02]/40
//                            flex flex-col items-center justify-center p-2"
//               >
               
               
//                 {/* Main letter */}
//                 <span className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-neutral-800 leading-none">
//                   {letter.letter}
//                 </span>

//                 {/* Name */}
//                 <span className="mt-1 text-sm sm:text-base font-semibold text-neutral-700 text-center">
//                   {letter.name}
//                 </span>

//                 {/* Pronunciation */}
//                 <span className="mt-1 text-xs sm:text-sm text-neutral-500 text-center">
//                   {letter.pronunciation}
//                 </span>
//               </button>
              
//             ))}
//           </div>
//         </div>
//       </FeedWrapper>
//     </div>
//   );
// };

// export default LettersPage;




import { FeedWrapper } from "@/components/feed-wrapper";
import { Promo } from "@/components/promo";
import { StickyWrapper } from "@/components/sticky-wrapper";
import db from "@/db/drizzle";
import { getLettersByCourse, getUserProgress, getUserSubscription } from "@/db/queries";
import { Separator } from "@radix-ui/react-separator";
import Image from "next/image";
import { redirect } from "next/navigation";
import { PlayableLetter } from "@/components/playable-letter";
import LetterCard from "./letterCard";
import { lessons } from "@/db/schema";

// This is an Async Server Component, which is the correct way to handle server-side data fetching in Next.js App Router.
const LettersPage = async () => {
  // Fetch user data and subscription status in parallel for efficiency
  const [userProgress, userSubscription] = await Promise.all([
    getUserProgress(),
    getUserSubscription(),
  ]);

  const isPro = !!userSubscription?.isActive;

  // If no active course is found, redirect the user to the courses page
  if (!userProgress || !userProgress.activeCourse) {
    redirect("/courses");
  }


  let courseId = userProgress?.activeCourseId;

  // As a fallback, if no course ID is found, select the first available course
  if (!courseId) {
    const firstCourse = await db.query.courses.findFirst();
    if (!firstCourse) throw new Error("No courses available");
    courseId = firstCourse.id;
  }


  // Fetch the letters for the user's currently active course
  const letters = await getLettersByCourse(userProgress.activeCourse.id);

  return (
    <div className="flex flex-row-reverse gap-12 px-6 font-bold">
      <StickyWrapper>
        {/* Only show the promo section if the user is not a Pro subscriber */}
        {!isPro && <Promo />}
      </StickyWrapper>

      <FeedWrapper>
        <div className="w-full flex flex-col items-center">
          <Image src="/letters.png" height={90} width={90} alt="Letters" />
          <h1 className="text-center text-neutral-800 text-2xl font-extrabold my-6">
            Letters ({userProgress.activeCourse.title})
          </h1>
          <p className="text-muted-foreground text-center text-lg mb-6">
            Learn letters of {userProgress.activeCourse.title} with their pronunciations
          </p>

          <Separator className="mb-6 h-0.5 rounded-full bg-neutral-200" />

          {/* Grid container to display the letter cards */}
          <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 gap-4 w-full">
            {/* Map over the fetched letters and render a PlayableLetter component for each one */}
            {letters.map((letter) => (
              // <LetterCard
              // key={letter.id}
              // letter={letter.name}
              // pronunciation={letter.pronunciation}
              // />
              <PlayableLetter
                key={letter.id}
                letter={letter.letter}
                name={letter.name}
                pronunciation={letter.pronunciation}
              />
            ))}
          </div>
        </div>
      </FeedWrapper>
    </div>
  );
};

export default LettersPage;
