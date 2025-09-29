import AdBanner from "@/components/AdBanner";
import { FeedWrapper } from "@/components/feed-wrapper";
import { Promo } from "@/components/promo";
import { LanguageQuoteCard } from "@/components/quotes";
import { StickyWrapper } from "@/components/sticky-wrapper";
import { Avatar, AvatarImage } from "@/components/ui/avatar";
import { UserProgress } from "@/components/user-progress";
import {
  getTopTenUsers,
  getUserProgress,
  getUserSubscription,
} from "@/db/queries";
import { cn } from "@/lib/utils";
import { Separator } from "@radix-ui/react-separator";
import Image from "next/image";
import { redirect } from "next/navigation";

const LeaderboardPage = async () => {
  const [userProgress, userSubscription, leaderboard] = await Promise.all([
    getUserProgress(),
    getUserSubscription(),
    getTopTenUsers(),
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
        {!isPro && <LanguageQuoteCard />}
        
        {/* TRYING NEW */}
        {!isPro && (
          <AdBanner
            client={process.env.NEXT_PUBLIC_ADSENSE_CLIENT!}
            slot={process.env.NEXT_PUBLIC_ADSENSE_SLOT!}
          />
        )}
      </StickyWrapper>

      <FeedWrapper>
        <div className="w-full flex flex-col items-center">
          <Image
            src="./leaderboard.svg"
            height={90}
            width={90}
            alt="Leaderboard"
          />
          <h1 className="text-center text-neutral-800 text-2xl my-6">
            Leaderboard
          </h1>
          <p className="text-muted-foreground text-center text-lg mb-6">
            See where you stand among other learners
          </p>
          <Separator className="mb-4 h-0.5 rounded-full " />
          {/* --- Top 10 --- */}
          {leaderboard.topTen.map((user, index) => (
            <div
              key={user.userId}
              className={cn(
                "flex border-2 items-center w-full p-2 px-4 rounded-xl hover:bg-gray-200/50"
              )}
            >
              <p className="font-bold text-gray-700 mr-4 ">{index + 1}</p>
              <Avatar className="border  h-12 w-12 ml-3 mr-6">
                <AvatarImage className="object-cover" src={user.userImageSrc} />
              </Avatar>
              <p className="font-bold text-neutral-800 flex-1">
                {user.userName}
              </p>
              <p className="text-muted-foreground">{user.points} XP</p>
            </div>
          ))}

          {/* --- Current user if outside top 10 --- */}
          {leaderboard.currentUser && (
            <>
              <Separator className="my-4 h-0.5 rounded-full " />
              <div
                key={leaderboard.currentUser.userId}
                className="flex items-center w-full p-2 px-4 rounded-xl bg-yellow-100"
              >
                <p className="font-bold text-yellow-700 mr-4">You</p>
                <Avatar className="border bg-yellow-500 h-12 w-12 ml-3 mr-6">
                  <AvatarImage
                    className="object-cover"
                    src={leaderboard.currentUser.userImageSrc}
                  />
                </Avatar>
                <p className="font-bold text-neutral-800 flex-1">
                  {leaderboard.currentUser.userName}
                </p>
                <p className="text-muted-foreground">
                  {leaderboard.currentUser.points} XP
                </p>
              </div>
            </>
          )}
        </div>
      </FeedWrapper>
    </div>
  );
};

export default LeaderboardPage;
