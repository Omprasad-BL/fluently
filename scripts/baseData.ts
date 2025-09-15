import { config } from "dotenv";
import { drizzle } from "drizzle-orm/neon-http";
import { neon } from "@neondatabase/serverless";

import * as schema from "../db/schema";
import "dotenv/config";

config({ path: ".env.local" });

const sql = neon(process.env.DATABASE_URL!);
// @ts-ignore
const db = drizzle(sql, { schema });

const main = async () => {
  try {
    console.log("Seeding database...");

    // Delete in correct order to avoid FK issues
    await db.delete(schema.challengeOptions);
    await db.delete(schema.challenges);
    await db.delete(schema.lessons);
    await db.delete(schema.units);
    await db.delete(schema.courses);
    await db.delete(schema.userProgress);
    await db.delete(schema.userSubscription);

    // Insert base courses
    const courses = await db
      .insert(schema.courses)
      .values([
        { title: "Spanish", imageSrc: "/es.svg" },
        { title: "Russian", imageSrc: "/ru.svg" },
        { title: "Kannada", imageSrc: "/kn.svg" },
      ])
      .returning();


      console.log("seeding russian");
        try {
          var course = await db.query.courses.findFirst({
            where: (c, { eq }) => eq(c.title, "Russian"),
          });
      
          if (!course) {
            [course] = await db
              .insert(schema.courses)
              .values([{ title: "Russian", imageSrc: "/ru.jpg" }])
              .returning();
          }
      
          // 3️⃣ Insert units, lessons, challenges, options
          // ... (your existing seeding logic)
      
          // 4️⃣ Insert letters
          const russianLetters = [
            { letter: "А", name: "A", pronunciation: "[a]", order: 1 },
            { letter: "Б", name: "Be", pronunciation: "[b]", order: 2 },
            { letter: "В", name: "Ve", pronunciation: "[v]", order: 3 },
            { letter: "Г", name: "Ge", pronunciation: "[g]", order: 4 },
            { letter: "Д", name: "De", pronunciation: "[d]", order: 5 },
            { letter: "Е", name: "Ye", pronunciation: "[je]", order: 6 },
            { letter: "Ё", name: "Yo", pronunciation: "[jo]", order: 7 },
            { letter: "Ж", name: "Zhe", pronunciation: "[ʐ]", order: 8 },
            { letter: "З", name: "Ze", pronunciation: "[z]", order: 9 },
            { letter: "И", name: "I", pronunciation: "[i]", order: 10 },
            { letter: "Й", name: "Short I or Y", pronunciation: "[j]", order: 11 },
            { letter: "К", name: "Ka", pronunciation: "[k]", order: 12 },
            { letter: "Л", name: "El", pronunciation: "[l]", order: 13 },
            { letter: "М", name: "Em", pronunciation: "[m]", order: 14 },
            { letter: "Н", name: "En", pronunciation: "[n]", order: 15 },
            { letter: "О", name: "O", pronunciation: "[o]", order: 16 },
            { letter: "П", name: "Pe", pronunciation: "[p]", order: 17 },
            { letter: "Р", name: "Er", pronunciation: "[r]", order: 18 },
            { letter: "С", name: "Es", pronunciation: "[s]", order: 19 },
            { letter: "Т", name: "Te", pronunciation: "[t]", order: 20 },
            { letter: "У", name: "U", pronunciation: "[u]", order: 21 },
            { letter: "Ф", name: "Ef", pronunciation: "[f]", order: 22 },
            { letter: "Х", name: "Kha", pronunciation: "[x]", order: 23 },
            { letter: "Ц", name: "Tse", pronunciation: "[ts]", order: 24 },
            { letter: "Ч", name: "Che", pronunciation: "[tʃ]", order: 25 },
            { letter: "Ш", name: "Sha", pronunciation: "[ʃ]", order: 26 },
            { letter: "Щ", name: "Shcha", pronunciation: "[ɕː]", order: 27 },
            { letter: "Ъ", name: "Hard Sign", pronunciation: "", order: 28 },
            { letter: "Ы", name: "Yery", pronunciation: "[ɨ]", order: 29 },
            { letter: "Ь", name: "Soft Sign", pronunciation: "", order: 30 },
            { letter: "Э", name: "E", pronunciation: "[ɛ]", order: 31 },
            { letter: "Ю", name: "Yu", pronunciation: "[ju]", order: 32 },
            { letter: "Я", name: "Ya", pronunciation: "[ja]", order: 33 },
          ];
      
          await db.insert(schema.letters).values(
            russianLetters.map((letter) => ({
              courseId: course.id,
              letter: letter.letter,
              name: letter.name,
              pronunciation: letter.pronunciation,
              order: letter.order,
            }))
          );
      
          course = await db.query.courses.findFirst({
            where: (c, { eq }) => eq(c.title, "Spanish"),
          });
      
          if (!course) {
            [course] = await db
              .insert(schema.courses)
              .values([{ title: "Spanish", imageSrc: "/sp.png" }])
              .returning();
          }
      
          const spanishLetters = [
            { letter: "A", name: "A", pronunciation: "[a]", order: 1 },
            { letter: "B", name: "Be", pronunciation: "[be]", order: 2 },
            { letter: "C", name: "Ce", pronunciation: "[θe] / [se]", order: 3 }, // Spain vs Latin America
            { letter: "D", name: "De", pronunciation: "[de]", order: 4 },
            { letter: "E", name: "E", pronunciation: "[e]", order: 5 },
            { letter: "F", name: "Efe", pronunciation: "[efe]", order: 6 },
            { letter: "G", name: "Ge", pronunciation: "[xe] / [ge]", order: 7 }, // depends on vowel
            { letter: "H", name: "Hache", pronunciation: "silent", order: 8 },
            { letter: "I", name: "I", pronunciation: "[i]", order: 9 },
            { letter: "J", name: "Jota", pronunciation: "[x]", order: 10 },
            { letter: "K", name: "Ka", pronunciation: "[ka]", order: 11 },
            { letter: "L", name: "Ele", pronunciation: "[ele]", order: 12 },
            { letter: "M", name: "Eme", pronunciation: "[eme]", order: 13 },
            { letter: "N", name: "Ene", pronunciation: "[ene]", order: 14 },
            { letter: "Ñ", name: "Eñe", pronunciation: "[ɲe]", order: 15 },
            { letter: "O", name: "O", pronunciation: "[o]", order: 16 },
            { letter: "P", name: "Pe", pronunciation: "[pe]", order: 17 },
            { letter: "Q", name: "Cu", pronunciation: "[ku]", order: 18 },
            { letter: "R", name: "Erre", pronunciation: "[r] / [rr]", order: 19 },
            { letter: "S", name: "Ese", pronunciation: "[ese]", order: 20 },
            { letter: "T", name: "Te", pronunciation: "[te]", order: 21 },
            { letter: "U", name: "U", pronunciation: "[u]", order: 22 },
            { letter: "V", name: "Uve", pronunciation: "[b] / [β]", order: 23 }, // sounds like B
            { letter: "W", name: "Uve doble", pronunciation: "[w]", order: 24 },
            { letter: "X", name: "Equis", pronunciation: "[ks] / [x]", order: 25 },
            {
              letter: "Y",
              name: "I griega / Ye",
              pronunciation: "[ʝ] / [i]",
              order: 26,
            },
            { letter: "Z", name: "Zeta", pronunciation: "[θ] / [s]", order: 27 },
          ];
      
          await db.insert(schema.letters).values(
            spanishLetters.map((letter) => ({
              courseId: course.id,
              letter: letter.letter,
              name: letter.name,
              pronunciation: letter.pronunciation,
              order: letter.order,
            }))
          );
      
          console.log("Seeding completed successfully");
        } catch (error) {
          console.error("Seeding failed:", error);
        }



    for (const course of courses) {
      // Insert units
      const units = await db
        .insert(schema.units)
        .values([
          {
            courseId: course.id,
            title: "Unit 1",
            description: `Learn the basic words of ${course.title} (greetings, people, common objects)`,
            order: 1,
          },
          {
            courseId: course.id,
            title: "Unit 2",
            description: `Learn verbs in ${course.title} (to be, to have, daily actions)`,
            order: 2,
          },
          {
            courseId: course.id,
            title: "Unit 3",
            description: `Learn grammar essentials of ${course.title} (gender, plurals, simple sentences)`,
            order: 3,
          },
          {
            courseId: course.id,
            title: "Unit 4",
            description: `Practice conversations in ${course.title} (introductions, asking questions, travel basics)`,
            order: 4,
          },
        ])
        .returning();

      for (const unit of units) {
        // Insert lessons
        const lessons = await db
          .insert(schema.lessons)
          .values([
            { unitId: unit.id, title: "Lesson 1", order: 1 },
            { unitId: unit.id, title: "Lesson 2", order: 2 },
            { unitId: unit.id, title: "Lesson 3", order: 3 },
          ])
          .returning();

        for (const lesson of lessons) {
          // Insert 3 challenges per lesson
          const challenges = await db
            .insert(schema.challenges)
            .values([
              {
                lessonId: lesson.id,
                type: "SELECT",
                question: `Which one of these is "the man" in ${course.title}?`,
                order: 1,
              },
              {
                lessonId: lesson.id,
                type: "SELECT",
                question: `Which one of these is "the woman" in ${course.title}?`,
                order: 2,
              },
              {
                lessonId: lesson.id,
                type: "SELECT",
                question: `Which one of these is "the boy" in ${course.title}?`,
                order: 3,
              },
            ])
            .returning();

          // Add options for each challenge
          for (const challenge of challenges) {
            if (challenge.order === 1) {
              await db.insert(schema.challengeOptions).values([
                {
                  challengeId: challenge.id,
                  correct: true,
                  text:
                    course.title === "Spanish"
                      ? "el hombre"
                      : course.title === "Russian"
                      ? "мужчина"
                      : "ಗಂಡು",
                  imageSrc: "/man.svg",
                },
                {
                  challengeId: challenge.id,
                  correct: false,
                  text:
                    course.title === "Spanish"
                      ? "la mujer"
                      : course.title === "Russian"
                      ? "женщина"
                      : "ಹೆಣ್ಣು",
                  imageSrc: "/woman.svg",
                },
              ]);
            }

            if (challenge.order === 2) {
              await db.insert(schema.challengeOptions).values([
                {
                  challengeId: challenge.id,
                  correct: true,
                  text:
                    course.title === "Spanish"
                      ? "la mujer"
                      : course.title === "Russian"
                      ? "женщина"
                      : "ಹೆಣ್ಣು",
                  imageSrc: "/woman.svg",
                },
                {
                  challengeId: challenge.id,
                  correct: false,
                  text:
                    course.title === "Spanish"
                      ? "el chico"
                      : course.title === "Russian"
                      ? "мальчик"
                      : "ಹುಡುಗ",
                  imageSrc: "/boy.svg",
                },
              ]);
            }

            if (challenge.order === 3) {
              await db.insert(schema.challengeOptions).values([
                {
                  challengeId: challenge.id,
                  correct: true,
                  text:
                    course.title === "Spanish"
                      ? "el chico"
                      : course.title === "Russian"
                      ? "мальчик"
                      : "ಹುಡುಗ",
                  imageSrc: "/boy.svg",
                },
                {
                  challengeId: challenge.id,
                  correct: false,
                  text:
                    course.title === "Spanish"
                      ? "la nina"
                      : course.title === "Russian"
                      ? "девочка"
                      : "ಹುಡುಗಿ",
                  imageSrc: "/girl.svg",
                },
              ]);
            }
          }
        }
      }
    }

    console.log("✅ Database seeded successfully!");
  } catch (error) {
    console.error("❌ Error seeding database:", error);
    throw error;
  }
};

main();
