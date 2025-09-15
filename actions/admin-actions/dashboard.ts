"use server";

import db from "@/db/drizzle";
import {
  userProgress,
  courses,
  challenges,
  units,
  reports,
  userSubscription,
} from "@/db/schema";
import { sql } from "drizzle-orm";

export async function getDashboardStats() {
  // total users
  const totalUsers = await db.execute(sql`
    SELECT COUNT(DISTINCT user_id) as count
    FROM ${userProgress}
  `);

  // active users (updated within last 3 days)
  const activeUsers = await db.execute(sql`
    SELECT COUNT(DISTINCT user_id) as count
    FROM ${userProgress}
    WHERE updated_at >= NOW() - interval '3 days'
  `);

  // courses, units, challenges
  const totalUnits = await db
    .select({ count: sql<number>`count(*)` })
    .from(units);
  const totalCourses = await db
    .select({ count: sql<number>`count(*)` })
    .from(courses);
  const totalChallenges = await db
    .select({ count: sql<number>`count(*)` })
    .from(challenges);

  const avgChallengesPerCourse =
    (totalChallenges[0].count || 0) / (totalCourses[0].count || 1);

  // prime vs normal
  const primeUsers = await db.execute(sql`
    SELECT COUNT(DISTINCT s.user_id) as count
    FROM ${userSubscription} s
  `);

  const normalUsers = await db.execute(sql`
    SELECT COUNT(DISTINCT up.user_id) as count
    FROM ${userProgress} up
    WHERE up.user_id NOT IN (SELECT user_id FROM ${userSubscription})
  `);

  // reports
  let reportsCount = 0;
  try {
    const reportsData = await db
      .select({ count: sql<number>`count(*)` })
      .from(reports);
    reportsCount = reportsData[0].count;
  } catch {
    reportsCount = 0;
  }

  // most popular courses (by enrollment across all users)
  const popularCourses = await db.execute(sql`
    SELECT c.title, COUNT(up.user_id) as users
    FROM ${courses} c
    JOIN ${userProgress} up ON up.active_course_id = c.id
    GROUP BY c.id, c.title
    ORDER BY users DESC
    LIMIT 5
  `);

  // monthly subscribers (prime users per month)
  // monthly subscribers (prime users per month)
  //   const monthlySubs = await db.execute(sql`
  //   WITH months AS (
  //     SELECT generate_series(1, 12) as month
  //   )
  //   SELECT
  //     TO_CHAR(TO_DATE(m.month::text, 'MM'), 'Mon') || ' ' || EXTRACT(YEAR FROM NOW()) as month,
  //     COALESCE(COUNT(us.user_id), 0) as count
  //   FROM months m
  //   LEFT JOIN ${userSubscription} us
  //     ON EXTRACT(MONTH FROM us.created_at) = m.month
  //    AND EXTRACT(YEAR FROM us.created_at) = EXTRACT(YEAR FROM NOW())
  //   GROUP BY m.month
  //   ORDER BY m.month
  // `);

  // monthly subscribers (prime users per month - always 12 months)
  // monthly subscribers (always 12 months of current year)
  const monthlySubs = await db.execute(sql`
  WITH months AS (
    SELECT generate_series(
      DATE_TRUNC('year', CURRENT_DATE), 
      DATE_TRUNC('year', CURRENT_DATE) + interval '11 months',
      interval '1 month'
    )::date AS month
  )
  SELECT 
    TO_CHAR(m.month, 'Mon') as month,
    COALESCE(COUNT(us.user_id), 0) as count
  FROM months m
  LEFT JOIN ${userSubscription} us
    ON DATE_TRUNC('month', us.created_at) = m.month
  GROUP BY m.month
  ORDER BY m.month
`);

  return {
    users: Number(totalUsers.rows?.[0]?.count ?? 0),
    activeUsers: Number(activeUsers.rows?.[0]?.count ?? 0),
    units: totalUnits[0].count,
    courses: totalCourses[0].count,
    challenges: totalChallenges[0].count,
    avgChallengesPerCourse: Number(avgChallengesPerCourse.toFixed(2)),
    primeVsNormal: [
      { type: "prime", count: Number(primeUsers.rows?.[0]?.count ?? 0) },
      { type: "normal", count: Number(normalUsers.rows?.[0]?.count ?? 0) },
    ],
    reports: reportsCount,
    popularCourses: popularCourses.rows,
    monthlySubs: monthlySubs.rows,
  };
}
