// app/api/admin/users/route.ts
import { NextResponse } from "next/server";
import db from "@/db/drizzle";
import { userProgress, userSubscription } from "@/db/schema";
import { eq } from "drizzle-orm";

// Get all users with subscription info

export async function GET() {
  const users = await db
    .select({
      userId: userProgress.userId,
      userName: userProgress.userName,
      userImageSrc: userProgress.userImageSrc,
      hearts: userProgress.hearts,
      points: userProgress.points,
      activeCourseId: userProgress.activeCourseId,
      stripeSubscriptionId: userSubscription.stripeSubscriptionId,
    })
    .from(userProgress)
    .leftJoin(userSubscription, eq(userProgress.userId, userSubscription.userId))
    .execute(); // ✅ use execute instead of all()

  return NextResponse.json(users);
}



// Update user
export async function POST(req: Request) {
  const data = await req.json();
  const existing = await db
    .select()
    .from(userProgress)
    .where(eq(userProgress.userId, data.userId))
    .limit(1)
    .then(rows => rows[0]);

  if (existing) {
    const updated = await db.update(userProgress)
      .set({
        userName: data.userName,
        userImageSrc: data.userImageSrc,
        hearts: data.hearts,
        points: data.points,
      })
      .where(eq(userProgress.userId, data.userId))
      .returning();
    return NextResponse.json(updated);
  } else {
    const created = await db.insert(userProgress)
      .values({
        userId: data.userId,
        userName: data.userName,
        userImageSrc: data.userImageSrc,
        hearts: data.hearts || 5,
        points: data.points || 0,
        activeCourseId: data.activeCourseId || null,
      })
      .returning();
    return NextResponse.json(created);
  }
}


// Delete user
export async function DELETE(req: Request) {
  const { userId } = await req.json();
  await db.delete(userSubscription).where(eq(userSubscription.userId, userId));
  await db.delete(userProgress).where(eq(userProgress.userId, userId));
  return NextResponse.json({ success: true });
}
