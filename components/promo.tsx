"use client";

import Image from "next/image";
import { Button } from "./ui/button";
import Link from "next/link";

export const Promo = () => {
  return (
    <div className="border-2 rounded-xl p-4 space-y-6 mb-6 ">
      {/* Upgrade to Pro Block */}
      <div className="space-y-2">
        <Image src="/super.svg" alt="Pro" width={50} height={50} />

        <div className="flex items-center gap-x-2">
          <Image src="/unlimited.svg" alt="Pro" width={26} height={26} />
          <h3 className="font-bold text-lg">Upgrade to Pro</h3>
        </div>
        <p className="text-muted-foreground">
          Get unlimited hearts, streak repair, leaderboard priority, and more.
        </p>
        <Button asChild variant="super" className="w-full" size="lg">
          <Link href="/shop">Upgrade today</Link>
        </Button>
      </div>
      <hr />

      {/* Leaderboard Block */}
      {/* <div className="space-y-2">
        <div className="flex items-center gap-x-2">
          <Image src="/leaderboard.svg" alt="Leaderboard" width={26} height={26} />
          <h3 className="font-bold text-lg">Leaderboard</h3>
        </div>
        <p className="text-muted-foreground">
          Compete with top learners and track your global ranking.
        </p>
        <Button variant="secondaryOutline" className="w-full" size="lg" asChild>
          <Link href="/leaderboard">View Leaderboard</Link>
        </Button>
      </div> */}
      {/* <hr /> */}

      {/* Daily Quests Block */}
      {/* <div className="space-y-2">
        <div className="flex items-center gap-x-2">
          <Image src="/quest.svg" alt="Quests" width={26} height={26} />
          <h3 className="font-bold text-lg">Daily Quests</h3>
        </div>
        <p className="text-muted-foreground">
          Complete daily learning goals to earn XP and badges.
        </p>
        <Button variant="secondaryOutline" className="w-full" size="lg" asChild>
          <Link href="/quests">Start Quest</Link>
        </Button>
      </div> */}
      {/* <hr  */}

      {/* Learning Insights Block */}
      <div className="space-y-2 ">
        <div className="flex items-center gap-x-2 ">
          <Image src="/insight.svg" alt="Insights" width={26} height={26} />
          <h3 className="font-bold text-lg">Learning Insights</h3>
        </div>
        <p className="text-muted-foreground">
          Understand your strengths and focus areas with progress analytics.
        </p>
        <Button variant="secondaryOutline" className="w-full" size="lg" asChild>
          <Link href="/progress">View Report</Link>
        </Button>
      </div>
    </div>
  );
};
