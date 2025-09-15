import db from "@/db/drizzle";
import { reports, userProgress } from "@/db/schema";  // 👈 import users too
import { NextResponse } from "next/server";
import { eq, sql } from "drizzle-orm";
import { auth } from "@clerk/nextjs/server"; // or your auth

// Get all reports with userName
export async function GET() {
  try {
    const allReports = await db
      .select({
        id: reports.id,
        title: reports.title,
        description: reports.description,
        status:sql<string>`${reports.status}`.as("status"),
        createdAt: reports.createdAt,
        userId: reports.userId,
        userName: userProgress.userName,   // 👈 pull userName from users
      })
      .from(reports)
      .leftJoin(userProgress, eq(userProgress.userId, reports.userId)) // 👈 join reports → users
      .orderBy(reports.id);

    return NextResponse.json(allReports);
  } catch (error) {
    console.error("[REPORTS_GET]", error);
    return new NextResponse("Internal Error", { status: 500 });
  }
}


export async function POST(req: Request) {
  try {
    const { userId } = auth();   
    const body = await req.json();
    const { title, description, status } = body;

    if (!userId || !title || !description) {
      return new NextResponse("Missing required fields", { status: 400 });
    }

    const [newReport] = await db
      .insert(reports)
      .values({
        userId,
        title,
        description,
        status: status || "pending", // default "pending"
      })
      .returning(); // 👈 returns the inserted row

    return NextResponse.json(newReport, { status: 201 });
  } catch (error) {
    console.error("[REPORTS_POST]", error);
    return new NextResponse("Internal Error", { status: 500 });
  }
}
