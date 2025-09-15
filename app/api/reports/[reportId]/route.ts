import db from "@/db/drizzle";
import { reports } from "@/db/schema";
import { eq } from "drizzle-orm";
import { revalidatePath } from "next/cache";
import { NextResponse } from "next/server";

// GET single report
export async function GET(
  req: Request,
  { params }: { params: { reportId: string } }
) {
  try {
    const reportId = Number(params.reportId);
    const report = await db.query.reports.findFirst({
      where: eq(reports.id, reportId),
    });

    if (!report) {
      return new NextResponse("Report not found", { status: 404 });
    }

    return NextResponse.json(report);
  } catch (error) {
    console.error("[REPORT_GET]", error);
    return new NextResponse("Internal Error", { status: 500 });
  }
}

// UPDATE report
export async function PUT(
  req: Request,
  { params }: { params: { reportId: string } }
) {
  try {
    const reportId = Number(params.reportId);
    const body = await req.json();
    const { title, description, status } = body;

    if (!title || !description || !status) {
      return new NextResponse("Missing fields", { status: 400 });
    }

    await db.update(reports).set({
      title,
      description,
      status,
    }).where(eq(reports.id, reportId));
    

    revalidatePath("/admin/reports");
    revalidatePath("/api/reports");
    return NextResponse.json({ success: true },{
        headers:{
            "Cache-Control":"no-store",
        }
    });
  } catch (error) {
    console.error("[REPORT_PUT]", error);
    return new NextResponse("Internal Error", { status: 500 });
  }
}

// ✅ DELETE report
export async function DELETE(
  req: Request,
  { params }: { params: { reportId: string } }
) {
  try {
    const reportId = Number(params.reportId);

    await db.delete(reports).where(eq(reports.id, reportId));

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("[REPORT_DELETE]", error);
    return new NextResponse("Internal Error", { status: 500 });
  }
}
