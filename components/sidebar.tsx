import { cn } from "@/lib/utils";
import Link from "next/link";
import Image from "next/image";
import { SidebarItem } from "./sidebar-item";
import { ClerkLoading, ClerkLoaded, UserButton } from "@clerk/nextjs";
import { Loader } from "lucide-react";
import { getIsAdmin } from "@/lib/admin";
type Props = {
  className?: string;
};
export const Sidebar = async({ className }: Props) => {
   const isAdmin=await getIsAdmin();
  return (
    <div
      className={cn(
        "flex bg-white-500 h-full lg:w-[256px] lg:fixed left-0 top-0 px-4 border-r-2 flex-col  ",
        className
      )}
    >
      <Link href="/learn">
        <div className="pt-8 pl-4 pb-7 flex items-center gap-x-3">
          <Image src="/mascot.svg" height={40} width={40} alt="Mascot" />
          <h1 className="text-2xl font-extrabold text-green-600 tracking-wide">
            Fluently
          </h1>
        </div>
      </Link>
      <div className="flex flex-col gap-y-2 flex-1 ">
        <SidebarItem label="Learn" href="/learn" iconSrc="/learn.svg" />
        <SidebarItem label="Letters" href="/letters" iconSrc="/letters.png" />
        <SidebarItem
          label="Leaderboard"
          href="/leaderboard"
          iconSrc="/leaderboard.svg"
        />
        <SidebarItem label="Quests" href="/quests" iconSrc="/quests.svg" />
        <SidebarItem label="Shop" href="/shop" iconSrc="/shop.svg" />
        <SidebarItem label="Report" href="/reportProblem" iconSrc="/report.svg" />
        {
          isAdmin?<SidebarItem label="Admin" href="/admin" iconSrc="/admin.svg" />:""
        }
        

      </div>
      <div className="p-4">
        <ClerkLoading>
          <Loader className="h-5 w-5 text-muted-foreground animate-spin" />
        </ClerkLoading>
        <ClerkLoaded>
          <UserButton afterSignOutUrl="/" />
        </ClerkLoaded>
      </div>
    </div>
  );
};
