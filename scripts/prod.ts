import { config } from "dotenv";
import { drizzle } from "drizzle-orm/neon-http";
import { neon } from "@neondatabase/serverless";
import * as schema from "../db/schema";
import { eq } from "drizzle-orm";
config({ path: ".env.local" });

import "dotenv/config";
const sql = neon(process.env.DATABASE_URL!);
// @ts-ignore
const db = drizzle(sql, { schema });

async function main() {

    // Insert course (example: Russian)
    const [course] = await db
      .insert(schema.courses)
      .values([{ title: "Russian", imageSrc: "/ru.jpg" }])
      .returning();
  try {
    console.log("Seeding database...");

    // Delete in correct order due to foreign keys
    await Promise.all([
      db.delete(schema.challengeProgress),
      db.delete(schema.challengeOptions),
      db.delete(schema.challenges),
      db.delete(schema.lessons),
      db.delete(schema.units),
      db.delete(schema.courses),
      db.delete(schema.userProgress),
      db.delete(schema.userSubscription),
    ]);

    

    // Insert units for the course
    const units = await db
      .insert(schema.units)
      .values([
        {
          courseId: course.id,
          title: "Unit 1: Basics",
          description: "Greetings and simple vocabulary.",
          order: 1,
        },
        {
          courseId: course.id,
          title: "Unit 2: Core Phrases",
          description: "Everyday essential phrases.",
          order: 2,
        },
      ])
      .returning();

    // Insert lessons per unit
    for (const unit of units) {
      // Define lessons per unit with realistic titles
      const lessonsData =
        unit.order === 1
          ? [
              { unitId: unit.id, title: "Greetings", order: 1 },
              { unitId: unit.id, title: "Common Nouns", order: 2 },
              { unitId: unit.id, title: "Polite Phrases", order: 3 },
            ]
          : [
              { unitId: unit.id, title: "Yes and No", order: 1 },
              { unitId: unit.id, title: "Questions", order: 2 },
              { unitId: unit.id, title: "Basic Verbs", order: 3 },
            ];

      const lessons = await db
        .insert(schema.lessons)
        .values(lessonsData)
        .returning();

      // Insert challenges and options for each lesson
      for (const lesson of lessons) {
        type ChallengeInsert = {
          lessonId: number;
          type: "SELECT" | "ASSIST";
          question: string;
          order: number;
        };

        let challengesData: ChallengeInsert[] = [];

        // Sample realistic challenges for each lesson:
        if (lesson.title === "Greetings") {
          challengesData = [
            {
              lessonId: lesson.id,
              type: "SELECT",
              question: "Which one means ‘Hello’ in Russian?",
              order: 1,
            },
            {
              lessonId: lesson.id,
              type: "ASSIST",
              question: "How do you say ‘Goodbye’ in Russian?",
              order: 2,
            },
            {
              lessonId: lesson.id,
              type: "SELECT",
              question: "Select the Russian word for ‘Thank you’.",
              order: 3,
            },
            {
              lessonId: lesson.id,
              type: "ASSIST",
              question: "Translate to English: ‘Пожалуйста’",
              order: 4,
            },
          ];
        } else if (lesson.title === "Common Nouns") {
          challengesData = [
            {
              lessonId: lesson.id,
              type: "SELECT",
              question: "Which one means ‘Man’?",
              order: 1,
            },
            {
              lessonId: lesson.id,
              type: "SELECT",
              question: "Which one means ‘Woman’?",
              order: 2,
            },
            {
              lessonId: lesson.id,
              type: "ASSIST",
              question: "Translate to English: ‘Ребёнок’",
              order: 3,
            },
            {
              lessonId: lesson.id,
              type: "SELECT",
              question: "Select the Russian word for ‘Child’.",
              order: 4,
            },
          ];
        } else if (lesson.title === "Polite Phrases") {
          challengesData = [
            {
              lessonId: lesson.id,
              type: "SELECT",
              question: "Select the Russian phrase for ‘Please’.",
              order: 1,
            },
            {
              lessonId: lesson.id,
              type: "ASSIST",
              question: "How do you say ‘Sorry’ in Russian?",
              order: 2,
            },
          ];
        } else if (lesson.title === "Yes and No") {
          challengesData = [
            {
              lessonId: lesson.id,
              type: "SELECT",
              question: "Which means ‘Yes’?",
              order: 1,
            },
            {
              lessonId: lesson.id,
              type: "ASSIST",
              question: "Translate to Russian: ‘No’",
              order: 2,
            },
          ];
        } else if (lesson.title === "Questions") {
          challengesData = [
            {
              lessonId: lesson.id,
              type: "ASSIST",
              question: "What is the Russian word for ‘Who’?",
              order: 1,
            },
            {
              lessonId: lesson.id,
              type: "SELECT",
              question: "Select the Russian word for ‘Where’",
              order: 2,
            },
          ];
        } else if (lesson.title === "Basic Verbs") {
          challengesData = [
            {
              lessonId: lesson.id,
              type: "SELECT",
              question: "Which one means ‘To eat’?",
              order: 1,
            },
            {
              lessonId: lesson.id,
              type: "ASSIST",
              question: "Translate to English: ‘Пить’",
              order: 2,
            },
          ];
        }

        // Insert challenges and keep returned challenges
        const challenges = await db
          .insert(schema.challenges)
          .values(challengesData)
          .returning();

        for (const challenge of challenges) {
          let optionsData = [];

          // Provide options depending on challenge order and question
          // Feel free to expand with real audio paths and images for SELECT challenges
          switch (challenge.question) {
            case "Which one means ‘Hello’ in Russian?":
              optionsData = [
                {
                  challengeId: challenge.id,
                  text: "Здравствуйте",
                  audioSrc: "/ru_hello.mp3",
                  correct: true,
                  imageSrc: "/hello.svg",
                },
                {
                  challengeId: challenge.id,
                  text: "Пока",
                  audioSrc: "/ru_bye.mp3",
                  correct: false,
                  imageSrc: "/bye.svg",
                },
                {
                  challengeId: challenge.id,
                  text: "Спасибо",
                  audioSrc: "/ru_thanks.mp3",
                  correct: false,
                  imageSrc: "/thanks.svg",
                },
              ];
              break;

            case "How do you say ‘Goodbye’ in Russian?":
              optionsData = [
                {
                  challengeId: challenge.id,
                  text: "Пока",
                  audioSrc: "/ru_bye.mp3",
                  correct: true,
                },
                {
                  challengeId: challenge.id,
                  text: "Здравствуйте",
                  audioSrc: "/ru_hello.mp3",
                  correct: false,
                },
                {
                  challengeId: challenge.id,
                  text: "Спасибо",
                  audioSrc: "/ru_thanks.mp3",
                  correct: false,
                },
              ];
              break;

            case "Select the Russian word for ‘Thank you’.":
              optionsData = [
                {
                  challengeId: challenge.id,
                  text: "Спасибо",
                  audioSrc: "/ru_thanks.mp3",
                  correct: true,
                  imageSrc: "/thanks.svg",
                },
                {
                  challengeId: challenge.id,
                  text: "Пожалуйста",
                  audioSrc: "/ru_please.mp3",
                  correct: false,
                  imageSrc: "/please.svg",
                },
                {
                  challengeId: challenge.id,
                  text: "Привет",
                  audioSrc: "/ru_hi.mp3",
                  correct: false,
                  imageSrc: "/hi.svg",
                },
              ];
              break;

            case "Translate to English: ‘Пожалуйста’":
              optionsData = [
                {
                  challengeId: challenge.id,
                  text: "Please",
                  audioSrc: "/en_please.mp3",
                  correct: true,
                },
                {
                  challengeId: challenge.id,
                  text: "Hello",
                  audioSrc: "/en_hello.mp3",
                  correct: false,
                },
                {
                  challengeId: challenge.id,
                  text: "Goodbye",
                  audioSrc: "/en_bye.mp3",
                  correct: false,
                },
              ];
              break;

            case "Which one means ‘Man’?":
              optionsData = [
                {
                  challengeId: challenge.id,
                  text: "мужчина",
                  audioSrc: "/ru_man.mp3",
                  correct: true,
                  imageSrc: "/man.svg",
                },
                {
                  challengeId: challenge.id,
                  text: "женщина",
                  audioSrc: "/ru_woman.mp3",
                  correct: false,
                  imageSrc: "/woman.svg",
                },
                {
                  challengeId: challenge.id,
                  text: "ребёнок",
                  audioSrc: "/ru_child.mp3",
                  correct: false,
                  imageSrc: "/child.svg",
                },
              ];
              break;

            case "Which one means ‘Woman’?":
              optionsData = [
                {
                  challengeId: challenge.id,
                  text: "женщина",
                  audioSrc: "/ru_woman.mp3",
                  correct: true,
                  imageSrc: "/woman.svg",
                },
                {
                  challengeId: challenge.id,
                  text: "мужчина",
                  audioSrc: "/ru_man.mp3",
                  correct: false,
                  imageSrc: "/man.svg",
                },
                {
                  challengeId: challenge.id,
                  text: "ребёнок",
                  audioSrc: "/ru_child.mp3",
                  correct: false,
                  imageSrc: "/child.svg",
                },
              ];
              break;

            case "Translate to English: ‘Ребёнок’":
              optionsData = [
                {
                  challengeId: challenge.id,
                  text: "Child",
                  audioSrc: "/en_child.mp3",
                  correct: true,
                },
                {
                  challengeId: challenge.id,
                  text: "Woman",
                  audioSrc: "/en_woman.mp3",
                  correct: false,
                },
                {
                  challengeId: challenge.id,
                  text: "Man",
                  audioSrc: "/en_man.mp3",
                  correct: false,
                },
              ];
              break;

            case "Select the Russian word for ‘Child’.":
              optionsData = [
                {
                  challengeId: challenge.id,
                  text: "ребёнок",
                  audioSrc: "/ru_child.mp3",
                  correct: true,
                  imageSrc: "/child.svg",
                },
                {
                  challengeId: challenge.id,
                  text: "мужчина",
                  audioSrc: "/ru_man.mp3",
                  correct: false,
                  imageSrc: "/man.svg",
                },
                {
                  challengeId: challenge.id,
                  text: "женщина",
                  audioSrc: "/ru_woman.mp3",
                  correct: false,
                  imageSrc: "/woman.svg",
                },
              ];
              break;

            case "Select the Russian phrase for ‘Please’.":
              optionsData = [
                {
                  challengeId: challenge.id,
                  text: "Пожалуйста",
                  audioSrc: "/ru_please.mp3",
                  correct: true,
                  imageSrc: "/please.svg",
                },
                {
                  challengeId: challenge.id,
                  text: "Спасибо",
                  audioSrc: "/ru_thanks.mp3",
                  correct: false,
                  imageSrc: "/thanks.svg",
                },
                {
                  challengeId: challenge.id,
                  text: "Извините",
                  audioSrc: "/ru_sorry.mp3",
                  correct: false,
                  imageSrc: "/sorry.svg",
                },
              ];
              break;

            case "How do you say ‘Sorry’ in Russian?":
              optionsData = [
                {
                  challengeId: challenge.id,
                  text: "Извините",
                  audioSrc: "/ru_sorry.mp3",
                  correct: true,
                },
                {
                  challengeId: challenge.id,
                  text: "Спасибо",
                  audioSrc: "/ru_thanks.mp3",
                  correct: false,
                },
                {
                  challengeId: challenge.id,
                  text: "Пожалуйста",
                  audioSrc: "/ru_please.mp3",
                  correct: false,
                },
              ];
              break;

            case "Which means ‘Yes’?":
              optionsData = [
                {
                  challengeId: challenge.id,
                  text: "Да",
                  audioSrc: "/ru_yes.mp3",
                  correct: true,
                  imageSrc: "/yes.svg",
                },
                {
                  challengeId: challenge.id,
                  text: "Нет",
                  audioSrc: "/ru_no.mp3",
                  correct: false,
                  imageSrc: "/no.svg",
                },
                {
                  challengeId: challenge.id,
                  text: "Может быть",
                  audioSrc: "/ru_maybe.mp3",
                  correct: false,
                  imageSrc: "/maybe.svg",
                },
              ];
              break;

            case "Translate to Russian: ‘No’":
              optionsData = [
                {
                  challengeId: challenge.id,
                  text: "Нет",
                  audioSrc: "/ru_no.mp3",
                  correct: true,
                },
                {
                  challengeId: challenge.id,
                  text: "Да",
                  audioSrc: "/ru_yes.mp3",
                  correct: false,
                },
                {
                  challengeId: challenge.id,
                  text: "Пожалуйста",
                  audioSrc: "/ru_please.mp3",
                  correct: false,
                },
              ];
              break;

            case "What is the Russian word for ‘Who’?":
              optionsData = [
                {
                  challengeId: challenge.id,
                  text: "Кто",
                  audioSrc: "/ru_who.mp3",
                  correct: true,
                },
                {
                  challengeId: challenge.id,
                  text: "Что",
                  audioSrc: "/ru_what.mp3",
                  correct: false,
                },
                {
                  challengeId: challenge.id,
                  text: "Где",
                  audioSrc: "/ru_where.mp3",
                  correct: false,
                },
              ];
              break;

            case "Select the Russian word for ‘Where’":
              optionsData = [
                {
                  challengeId: challenge.id,
                  text: "Где",
                  audioSrc: "/ru_where.mp3",
                  correct: true,
                  imageSrc: "/where.svg",
                },
                {
                  challengeId: challenge.id,
                  text: "Кто",
                  audioSrc: "/ru_who.mp3",
                  correct: false,
                  imageSrc: "/who.svg",
                },
                {
                  challengeId: challenge.id,
                  text: "Когда",
                  audioSrc: "/ru_when.mp3",
                  correct: false,
                  imageSrc: "/when.svg",
                },
              ];
              break;

            case "Which one means ‘To eat’?":
              optionsData = [
                {
                  challengeId: challenge.id,
                  text: "Есть",
                  audioSrc: "/ru_eat.mp3",
                  correct: true,
                  imageSrc: "/eat.svg",
                },
                {
                  challengeId: challenge.id,
                  text: "Пить",
                  audioSrc: "/ru_drink.mp3",
                  correct: false,
                  imageSrc: "/drink.svg",
                },
                {
                  challengeId: challenge.id,
                  text: "Спать",
                  audioSrc: "/ru_sleep.mp3",
                  correct: false,
                  imageSrc: "/sleep.svg",
                },
              ];
              break;

            case "Translate to English: ‘Пить’":
              optionsData = [
                {
                  challengeId: challenge.id,
                  text: "To drink",
                  audioSrc: "/en_drink.mp3",
                  correct: true,
                },
                {
                  challengeId: challenge.id,
                  text: "To eat",
                  audioSrc: "/en_eat.mp3",
                  correct: false,
                },
                {
                  challengeId: challenge.id,
                  text: "To sleep",
                  audioSrc: "/en_sleep.mp3",
                  correct: false,
                },
              ];
              break;

            default:
              // fallback dummy options
              optionsData = [
                { challengeId: challenge.id, text: "Option 1", correct: true },
                { challengeId: challenge.id, text: "Option 2", correct: false },
                { challengeId: challenge.id, text: "Option 3", correct: false },
              ];
          }

          await db.insert(schema.challengeOptions).values(optionsData);
        }
      }
    }

    console.log("Database seeded successfully");
  } catch (error) {
    console.error("Seeding failed:", error);
  }


// }

// async function seedLetters() {
try {
  console.log("Seeding letters...");

  // Insert Russian course and capture inserted course id directly
  // const [course] = await db.insert(schema.courses)
  //   .values({
  //     title: "Russian",
  //     imageSrc: "/ru.jpg",
  //   })
  //   .returning();

  // Prepare Russian alphabet letters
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

  // Clear existing letters for this course (if any)
  // await db.delete(schema.letters).where(eq(schema.letters.courseId, course.id));

  // Insert the letters with correct courseId
  await db.insert(schema.letters).values(
    russianLetters.map((letter) => ({
      courseId: course.id,
      letter: letter.letter,
      name: letter.name,
      pronunciation: letter.pronunciation,
      order: letter.order,
    }))
  );

  console.log("Russian letters seeded successfully");
} catch (error) {
  console.error("Error seeding letters:", error);
}
// }

// seedLetters();
}
main();
