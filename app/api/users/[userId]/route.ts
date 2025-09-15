import { NextResponse } from "next/server";
import db from "@/db/drizzle";
import { userProgress, userSubscription } from "@/db/schema";
import { eq } from "drizzle-orm";

// GET: fetch single user
export async function GET(
  req: Request,
  { params }: { params: { userId: string } }
) {
  const { userId } = params;

  const [user] = await db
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
    .leftJoin(
      userSubscription,
      eq(userProgress.userId, userSubscription.userId)
    )
    .where(eq(userProgress.userId, userId))
    .execute();

  if (!user)
    return NextResponse.json({ error: "User not found" }, { status: 404 });
  return NextResponse.json(user);
}

// PATCH: update user
export async function PATCH(
  req: Request,
  { params }: { params: { userId: string } }
) {
  const { userId } = params;
  const body = await req.json();
  const { userName, hearts, points } = body;

  await db
    .update(userProgress)
    .set({
      userName,
      hearts,
      points,
    })
    .where(eq(userProgress.userId, userId))
    .execute();

  return NextResponse.json({ success: true });
}

export async function DELETE(
  req: Request,
  { params }: { params: { userId: string } }
) {
  const { userId } = params;

  if (!userId) {
    return NextResponse.json({ error: "User ID is required" }, { status: 400 });
  }

  try {
    await db.delete(userProgress).where(eq(userProgress.userId, userId));

    return NextResponse.json(
      { message: "User deleted successfully" },
      { status: 200 }
    );
  } catch (error) {
    return NextResponse.json(
      { error: "Failed to delete user" },
      { status: 500 }
    );
  }
}
