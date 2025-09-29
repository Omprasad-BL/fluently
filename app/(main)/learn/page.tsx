import { FeedWrapper } from "@/components/feed-wrapper";
import { StickyWrapper } from "@/components/sticky-wrapper";
import { Header } from "./header";
import { UserProgress } from "@/components/user-progress";
import { redirect } from "next/navigation";
import {
  getCourseProgress,
  getLessonPercentage,
  getUnits,
  getUserProgress,
  getUserSubscription,
} from "@/db/queries";
import { Unit } from "./unit";
import { lessons, units as unitsSchema, userSubscription } from "@/db/schema";
import { Promo } from "@/components/promo";
import { Quests } from "@/components/quests";
import { auth } from "@clerk/nextjs";
import { updateUserLastActive } from "@/actions/user-progress";

const LearnPage = async () => {
  const userSubscriptionData = getUserSubscription();
  const unitsData = getUnits();
  const userProgressData = getUserProgress();
  const courseProgressData = getCourseProgress();
  const lessonPercentageData = getLessonPercentage();
  const [
    userProgress,
    units,
    courseProgress,
    lessonPercentage,
    userSubscription,
  ] = await Promise.all([
    userProgressData,
    unitsData,
    courseProgressData,
    lessonPercentageData,
    userSubscriptionData,
  ]);

  const isPro = !!userSubscription?.isActive;


  // TRYING NEW
  // const { sessionClaims } = auth();
  // const role = (sessionClaims?.metadata as { role?: string })?.role;

  // if (role === "admin") {
  //   redirect("/admin");
  // }

  if (!userProgress || !userProgress.activeCourse) {
    redirect("/courses");
  }
  if (!courseProgress) {
    redirect("/courses");
  }
    updateUserLastActive(userProgress?.userId)

  return (
    <div className="flex flex-row-reverse gap-[48px] px-6">
      <StickyWrapper>
        <UserProgress
          activeCourse={userProgress.activeCourse}
          hearts={userProgress.hearts}
          points={userProgress.points}
          hasActiveSubscription={isPro}
        />
        {!isPro && <Promo />}
        <Quests points={userProgress.points} />
      </StickyWrapper>
      <FeedWrapper>
        <Header title={userProgress.activeCourse.title} />

        {/* <div className="h-[500px] w-full bg-blue-500" /> */}

        {units.map((unit) => (
          <div key={unit.id} className="mb-10">
            {/* {JSON.stringify(unit)} */}
            <Unit
              id={unit.id}
              order={unit.order}
              description={unit.description}
              title={unit.title}
              lessons={unit.lessons}
              activeLesson={
                courseProgress.activeLesson as
                  | (typeof lessons.$inferSelect & {
                      unit: typeof unitsSchema.$inferSelect;
                    })
                  | undefined
              }
              // if not course progress redirect
              activeLessonPercentage={lessonPercentage}
            />
          </div>
        ))}
      </FeedWrapper>
    </div>
  );
};

export default LearnPage;
