"use client";

import Image from "next/image";
import { Button } from "./ui/button";
import Link from "next/link";
import { Progress } from "@/components/ui/progress";
import { quests } from "@/constants";
type Props = {
  points: number;
};
export const Quests = ({ points }: Props) => {
  return (
    <div className="border-2 rounded-xl p-4 space-y-6 mb-6">
        <div className="space-y-2">
        <div className="flex items-center gap-x-2">
          <Image src="/quests.svg" alt="Pro" width={26} height={26} />
          <h3 className="font-bold text-lg">Quests</h3>
          <Link href="/quests">
            <Button asChild variant="super" className="w-full" size="lg">
              Upgrade today
            </Button>
          </Link>
        </div>
        <ul className="w-full space-y-4 ">
          {quests.map((quest) => {
            const progress = (points / quest.value) * 100;
            return (
              <div
                key={quest.title}
                className="flex items-center w-full p-4 gap-x-4 border-t-2"
              >
                <Image alt="Points" src="/points.svg" width={60} height={60} />
                <div className="flex flex-col gap-y-2 w-full">
                  <p className="text-neutral-700 text-sm font-bold">
                    {quest.title}
                  </p>
                  <Progress value={progress} className="h-2" />
                </div>
              </div>
            );
          })}
        </ul>
      </div>
    </div>
  );
};
