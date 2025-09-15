// app/(main)/reportProblem/page.tsx
"use server"
import { FeedWrapper } from "@/components/feed-wrapper";
import { StickyWrapper } from "@/components/sticky-wrapper";
import { UserProgress } from "@/components/user-progress";
import { getUserProgress, getUserSubscription } from "@/db/queries";
import { redirect } from "next/navigation";
import { Promo } from "@/components/promo";
import ReportForm from "./report-form";

export default async function ReportPage() {
  const [userProgress, userSubscription] = await Promise.all([
    getUserProgress(),
    getUserSubscription(),
  ]);

  if (!userProgress || !userProgress.activeCourse) {
    redirect("/courses");
  }

  const isPro = !!userSubscription?.isActive;

  return (
    <div className="flex flex-row-reverse gap-[48px] px-6 font-bold ">
      <StickyWrapper>
        <UserProgress
          activeCourse={userProgress.activeCourse}
          hearts={userProgress.hearts}
          points={userProgress.points}
          hasActiveSubscription={isPro}
        />
        {!isPro && <Promo />}
      </StickyWrapper>

      <FeedWrapper>
        <div className="w-full flex flex-col items-center">
          <h1 className="text-center text-neutral-800 text-2xl my-6">
            Report a Problem
          </h1>
          <p className="text-muted-foreground text-center text-lg mb-6">
            Found an issue? Let us know.
          </p>

          {/* Client-side form */}
          <ReportForm />
        </div>
      </FeedWrapper>
    </div>
  );
}
