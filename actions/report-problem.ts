"use server";

import db  from "@/db/drizzle";
import  {reports} from "@/db/schema";
import { auth } from "@clerk/nextjs"; // or however you're handling user auth

export async function createReportProblem({
  title,
  description,
}: {
  title: string;
  description: string;
}) {
  const { userId } = auth();

  if (!userId) {
    throw new Error("Unauthorized");
  }

  await db.insert(reports).values({
    userId,
    title,
    description,
    createdAt: new Date(),
  });
}
