import { cache } from "react";
// import db from './drizzle'
import db from "@/db/drizzle";
import { auth } from "@clerk/nextjs";
import { asc, eq } from "drizzle-orm";
import {
  userProgress,
  courses,
  units,
  lessons,
  challengeProgress,
  challenges,
  userSubscription,
  letters,
} from "./schema";
import { ChartPie } from "lucide-react";

// export const getCourses = cache(async () => {
//   const data = await db.query.courses.findMany();
//   return data.reverse();
// });

export const getUserProgress = cache(async () => {
  const { userId } = await auth();
  if (!userId) {
    return null;
  }

  const data = await db.query.userProgress.findFirst({
    where: eq(userProgress.userId, userId),
    with: {
      activeCourse: true,
    },
  });
  return data;
});

export const getUnits = cache(async () => {
  const { userId } = await auth();
  const userProgress = await getUserProgress();
  if (!userId || !userProgress?.activeCourseId) {
    return [];
  }

  // todo Confirm whether order is needed
  const data = await db.query.units.findMany({
      orderBy:(units,{asc})=>[asc(units.order)],

    where: eq(units.courseId, userProgress.activeCourseId),
    with: {
      lessons: {
        orderBy:(lessons,{asc})=>[asc(lessons.order)],
        with: {
          challenges: {
              orderBy:(challenges,{asc})=>[asc(challenges.order)],
            with: {
              challengeProgress: {
                where: eq(challengeProgress.userId, userId),
              },
            },
          },
        },
      },
    },
  });

  const normalizedData = data.map((unit) => {
    const lessonsWithCompletedStatus = unit.lessons.map((lesson) => {
      if (lesson.challenges.length === 0) {
        return { ...lesson, completed: false };
      }
      const allCompletedChallenges = lesson.challenges.every((challenge) => {
        return (
          challenge.challengeProgress &&
          challenge.challengeProgress.length > 0 &&
          challenge.challengeProgress.every((progress) => progress.completed)
        );
      });
      return { ...lesson, completed: allCompletedChallenges };
    });
    return { ...unit, lessons: lessonsWithCompletedStatus };
  });
  return normalizedData;
});

export const getCourses = cache(async () => {
  const data = await db.query.courses.findMany({
    orderBy: (courses, { asc }) => [asc(courses.id)],
  });
  return data;
});

export const getCourseById = cache(async (courseId: number) => {
  const data = await db.query.courses.findFirst({
    where: eq(courses.id, courseId),
    with:{
      units:{
        orderBy:(units,{asc})=>[asc(units.order)],
        with:{
          lessons:{
            orderBy:(lessons,{asc})=>[asc(lessons.order)],
          }
        }
      }
    }
  });
  return data;
});

export const getCourseProgress = cache(async () => {
  const { userId } = await auth();
  const userProgress = await getUserProgress();
  if (!userId) {
    return null;
  }
  if (!userProgress?.activeCourseId) {
    return null;
  }

  const unitsInActiveCourse = await db.query.units.findMany({
    orderBy: (units, { asc }) => [asc(units.order)],
    // not error but red because of null as option for courseId||null
    where: eq(units.courseId, userProgress.activeCourseId),
    with: {
      lessons: {
        orderBy: (lessons, { asc }) => [asc(lessons.order)],
        with: {
          unit: true,
          challenges: {
            with: {
              challengeProgress: {
                where: eq(challengeProgress.userId, userId),
              },
            },
          },
        },
      },
    },
  });

  const firstUncompletedLesson = unitsInActiveCourse
    .flatMap((unit) => unit.lessons)
    .find((lesson) => {
      // check last condition
      return lesson.challenges.some((challenge) => {
        return (
          !challenge.challengeProgress ||
          challenge.challengeProgress.length === 0 ||
          challenge.challengeProgress.some(
            (progress) => progress.completed === false
          )
        );
      });
    });

  return {
    activeLesson: firstUncompletedLesson,
    activeLessonId: firstUncompletedLesson?.id,
  };
});

export const getLesson = cache(async (id?: number) => {
  const { userId } = await auth();
  if (!userId) {
    return null;
  }
  const courseProgress = await getCourseProgress();
  const lessonId = id || courseProgress?.activeLessonId;
  if (!lessonId) {
    return null;
  }

  const data = await db.query.lessons.findFirst({
    where: eq(lessons.id, lessonId),
    with: {
      challenges: {
        orderBy: (challenges, { asc }) => [asc(challenges.order)],
        with: {
          challengeOptions: true,
          challengeProgress: {
            where: eq(challengeProgress.userId, userId),
          },
        },
      },
    },
  });
  if (!data || !data.challenges) {
    return null;
  }

  const normalizedChallenges = data.challenges.map((challenge) => {
    // check last if clause to find errors
    const completed =
      challenge.challengeProgress && challenge.challengeProgress.length > 0;

    return {
      ...challenge,
      completed,
    };
  });
  return { ...data, challenges: normalizedChallenges };
});

export const getLessonPercentage = cache(async () => {
  const courseProgress = await getCourseProgress();
  if (!courseProgress?.activeLessonId) {
    return 0;
  }

  const lesson = await getLesson(courseProgress.activeLessonId);

  if (!lesson) {
    return 0;
  }

  const completedChallenges = lesson.challenges.filter(
    (challenge) => challenge.completed
  );
  const percentage = Math.round(
    (completedChallenges.length / lesson.challenges.length) * 100
  );

  return percentage;
});

const DAY_IN_MS=86_400_000;

export const getUserSubscription=cache(async()=>{
  const {userId}= await auth();
  if(!userId) return null;
  
  const data=await db.query.userSubscription.findFirst({
    where:eq(userSubscription.userId,userId),

  })
  if(!data){
    return null;
  }

  const isActive= data.stripePriceId && data.stripeCurrentPeriodEnd?.getTime()!+ DAY_IN_MS>Date.now();

  return {
    ...data,
    isActive:!!isActive
  }

})

// export const getTopTenUsers=cache(async()=>{
//   const {userId}=await auth();
//   if(!userId){
//     return [];
//   }
//   const data=await db.query.userProgress.findMany({
//     orderBy:(userProgress,{desc})=>[desc(userProgress.points)],
//     limit:10,
//     columns:{
//       userId:true,
//       userName:true,
//       userImageSrc:true,
//       points:true,
//     }
//   })
//   return data;
// })


export const getTopTenUsers = cache(async () => {
  const { userId } = await auth();
  if (!userId) {
    return { topTen: [], currentUser: null };
  }

  // 1. Get top 10 leaderboard
  const topTen = await db.query.userProgress.findMany({
    orderBy: (fields, { desc }) => [desc(fields.points)], //Based on XP points users will be sorted
    limit: 10,
    columns: {
      userId: true,
      userName: true,
      userImageSrc: true,
      points: true,
    },
  });

  // 2. See if current user is already in top 10
  const isInTopTen = topTen.some((u) => u.userId === userId);

  if (isInTopTen) {
    return { topTen, currentUser: null };
  }

  // 3. Otherwise fetch current user separately
  const currentUser = await db.query.userProgress.findFirst({
    where: (fields, { eq }) => eq(fields.userId, userId),
    columns: {
      userId: true,
      userName: true,
      userImageSrc: true,
      points: true,
    },
  });

  return { topTen, currentUser };
});


// LETTERS
export async function getAllLetters() {
  const data = await db.query.letters.findMany({
    orderBy: asc(letters.order), // order ascending
  });
  return data;
}


// Fetch letters for a given course
export async function getLettersByCourse(courseId: number) {
  const data = await db.query.letters.findMany({
    where: eq(letters.courseId, courseId), // filter by course
    orderBy: asc(letters.order),           // keep ordering
  });
  return data;
}