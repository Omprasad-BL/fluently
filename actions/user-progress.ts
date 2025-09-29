"use server";
import db from "@/db/drizzle";
import { challengeProgress, challenges, userProgress } from "@/db/schema";
import {
  getCourseById,
  getUserProgress,
  getUserSubscription,
} from "@/db/queries";
import { auth, currentUser } from "@clerk/nextjs";
import { and, eq } from "drizzle-orm";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { POINTS_TO_PURCHASE } from "@/constants";

// export const upsertUserProgress = async (courseId: number) => {
//   const { userId } = await auth();
//   const user = await currentUser();

//   if (!userId || !user) {
//     throw new Error("Unauthorized");
//   }

//   const course = await getCourseById(courseId);
//   if (!course) {
//     throw new Error("Course not found");
//   }

//   //   throw new Error("Test")

//   //   GetCourse by Id from queries
//   if (!course.units.length || !course.units[0].lessons.length) {
//     throw new Error("Course is Empty ");
//   }

// // TRYING
//   const existingUserProgress = await getUserProgress();

//   if (existingUserProgress) {
//     await db.update(userProgress).set({
//       activeCourseId: courseId,
//       userName: user.firstName || "User",
//       userImageSrc: user.imageUrl || "/mascot.svg",
//     });
//     revalidatePath("/courses");
//     revalidatePath("/learn");
//     redirect("/learn");
//   }

//   // await db.insert(userProgress).values({
//   //   userId,
//   //   activeCourseId: courseId,
//   //   userName: user.firstName || "User",
//   //   userImageSrc: user.imageUrl || "/mascot.svg",
//   // });

//   await db.update(userProgress)
//   .set({
//     activeCourseId: courseId,
//     userName: user.firstName || "User",
//     userImageSrc: user.imageUrl || "/mascot.svg",
//   })
//   .where(eq(userProgress.userId, userId));


//   revalidatePath("/courses");
//   revalidatePath("/learn");
//   redirect("/learn");
// };

export const upsertUserProgress = async (courseId: number) => {
  const { userId } = await auth();
  const user = await currentUser();

  if (!userId || !user) throw new Error("Unauthorized");

  const course = await getCourseById(courseId);
  if (!course) throw new Error("Course not found");
  if (!course.units.length || !course.units[0].lessons.length) throw new Error("Course is empty");

  const existingUserProgress = await getUserProgress();

  if (existingUserProgress) {
    // Only update the current user's row
    await db.update(userProgress)
      .set({
        activeCourseId: courseId,
        // NOTE here fetching only first name
        // userName: [user.firstName, user.lastName].filter(Boolean).join(" ") || "User",
        userName: user.firstName || "User",
        userImageSrc: user.imageUrl || "/mascot.svg",
      })
      .where(eq(userProgress.userId, userId)); // <-- important

    revalidatePath("/courses");
    revalidatePath("/learn");
    redirect("/learn");
  }

  await db.insert(userProgress).values({
    userId,
    activeCourseId: courseId,
    userName: user.firstName || "User",
    userImageSrc: user.imageUrl || "/mascot.svg",
    hearts: 5,
    lastHeartUpdate: new Date(),
  });

  revalidatePath("/courses");
  revalidatePath("/learn");
  redirect("/learn");
};


export const reduceHearts = async (challangeId: number) => {
  const { userId } = await auth();
  if (!userId) {
    throw new Error("Unauthorized");
  }

  const currentUserProgress = await getUserProgress();
  const userSubscription = await getUserSubscription();
  // todo get user subscription

  const challenge = await db.query.challenges.findFirst({
    where: eq(challenges.id, challangeId),
  });

  if (!challenge) {
    throw new Error("Challenge not found");
  }

  const lessonId = challenge.lessonId;
  const existingChallengeProgress = await db.query.challengeProgress.findFirst({
    where: and(
      eq(challengeProgress.userId, userId),
      eq(challengeProgress.challengeId, challangeId)
    ),
  });

  const isPractice = !!existingChallengeProgress;
  if (isPractice) {
    return { error: "practice" };
  }

  if (!currentUserProgress) {
    throw new Error("User progress not found ");
  }

  if (userSubscription?.isActive) {
    return {
      error: "Subscription",
    };
  }
  if (currentUserProgress.hearts === 0) {
    return { error: "hearts" };
  }


  // TYRING NEW
  await db
    .update(userProgress)
    .set({
      hearts: Math.max(currentUserProgress.hearts - 1, 0),
    })
    .where(eq(userProgress.userId, userId));

  // await db
  //   .update(userProgress)
  //   .set({
  //     hearts: Math.max(currentUserProgress.hearts - 1, 0),
  //     lastHeartUpdate: new Date(), // <-- use the field from your schema
  //   })
  //   .where(eq(userProgress.userId, userId));

  revalidatePath("/shop");
  revalidatePath("/learn");
  revalidatePath("/quests");
  revalidatePath("/leaderboard");
  revalidatePath(`/lesson/${lessonId}`);
};
// todo
export const refillHearts = async () => {
  const currentUserProgress = await getUserProgress();
  if (!currentUserProgress) {
    throw new Error("User Progress Not found ");
  }

  if (currentUserProgress.hearts === 5) {
    throw new Error("Hearts are already full ");
  }

  if (currentUserProgress.points < POINTS_TO_PURCHASE) {
    throw new Error("Not enough points");
  }

  await db
    .update(userProgress)
    .set({
      hearts: 5,
      points: currentUserProgress.points - POINTS_TO_PURCHASE,
    })
    .where(eq(userProgress.userId, currentUserProgress.userId));

  revalidatePath("/shop");
  revalidatePath("/learn");
  revalidatePath("/quests");
  revalidatePath("/leaderboard");
};



export async function updateUserLastActive(userId: string) {
  try {
    await db
      .update(userProgress)
      .set({ updatedAt: new Date() })
      .where(eq(userProgress.userId, userId));

    return { success: true };
  } catch (err) {
    console.error("Failed to update user last active:", err);
    return { success: false, error: "Database update failed" };
  }
}