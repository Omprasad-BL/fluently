"use server"
import db from "@/db/drizzle";
import { units, courses } from "@/db/schema";
import { eq } from "drizzle-orm";

export async function getUnitsWithCourse() {
  return await db
    .select({
      id: units.id,
      title: units.title,
      courseId: units.courseId,
      courseTitle: courses.title, //  include course name
      description:units.description,
      order:units.order
    })
    .from(units)
    .leftJoin(courses, eq(units.courseId, courses.id));
}
