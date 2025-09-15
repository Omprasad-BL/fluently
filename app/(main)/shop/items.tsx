"use client";

import { refillHearts } from "@/actions/user-progress";
import { createStripeUrl } from "@/actions/user-subscription";
import { Button } from "@/components/ui/button";
import { POINTS_TO_PURCHASE } from "@/constants";
import { getUserSubscription } from "@/db/queries";
import Image from "next/image";
import { useTransition } from "react";
import { toast } from "sonner";

type Props = {
  hearts: number;
  points: number;
  hasActiveSubscription: boolean;
};

export const Items = ({ hearts, points, hasActiveSubscription }: Props) => {
  const [pending, startTransition] = useTransition();

  // const userSubscriptionData=getUserSubscription();
  // const [userSubscription]=await Promise.all([userSubscriptionData])
  // const isPro=!!userSubscription?.isActive;

  const onRefillHearts = () => {
    if (pending || hearts === 5 || points < POINTS_TO_PURCHASE) {
      return;
    }
    startTransition(() => {
      refillHearts().catch(() => toast.error("Something went wrong"));
    });
  };

  const onUpgrade = () => {
    startTransition(() => {
      createStripeUrl()
        .then((response) => {
          if (response.data) {
            window.location.href = response.data;
          }
        })
        .catch(() => {
          // toast.error("Something went Wrong");
          toast.error("Not able to Make Purchase");
        });
    });
  };
  return (
    <ul className="w-full ">
      <div className="flex items-center w-full p-4 gap-x-4 border-t-2 ">
        <Image src="/heart.svg" alt="Heart" height={60} width={60} />
        <div
          className="
            flex-1 "
        >
          <p className="text-neutral-700 text-base lg:text-xl font-bold ">
            Refill hearts
          </p>
        </div>
        <Button
          onClick={onRefillHearts}
          disabled={
            pending ||
            hearts === 5 ||
            points < POINTS_TO_PURCHASE ||
            hasActiveSubscription
          }
        >
          {hasActiveSubscription ? (
            "Unlimited"
          ) : hearts === 5 ? (
            "Full"
          ) : (
            <div className="flex items-center">
              <Image src="/points.svg" alt="Points" height={20} width={20} />
              <p>{POINTS_TO_PURCHASE}</p>
            </div>
          )}
        </Button>
      </div>
      <div className="flex items-center w-full p-4 pt-8 gap-x-4 border-t-2">
        <Image src="/unlimited.svg" alt="unlimited" height={60} width={60} />

        <div className="flex-1">
          <p className="text-neutral-700 text-base lg:text-xl font-bold ">
            Unlimited hearts
          </p>
        </div>
        <Button onClick={onUpgrade} disabled={pending}>
          {hasActiveSubscription ? "settings" : "upgrade"}
        </Button>
      </div>
    </ul>
  );
};
export default Items;
