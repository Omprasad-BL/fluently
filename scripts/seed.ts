import "dotenv/config";
import { drizzle } from "drizzle-orm/neon-http";
import { neon } from "@neondatabase/serverless";

import * as schema from "../db/schema";

const sql = neon(process.env.DATABASE_URL!);
// @ts-ignore
const db = drizzle(sql, { schema });

const main = async () => {
  try {
    console.log("Seeding database...");
    // Clear tables
    await db.delete(schema.courses);
    await db.delete(schema.userProgress);
    await db.delete(schema.units);
    await db.delete(schema.lessons);
    await db.delete(schema.challenges);
    await db.delete(schema.challengeOptions);
    await db.delete(schema.challengeProgress);
    await db.delete(schema.letters);

    // === Courses ===
    await db.insert(schema.courses).values([
      { id: 1, title: "Spanish", imageSrc: "/es.svg" },
      { id: 2, title: "Russian", imageSrc: "/ru.jpg" },
    ]);

    // === Spanish Units & Lessons ===
    await db.insert(schema.units).values([
      {
        id: 1,
        courseId: 1,
        title: "Spanish Unit 1",
        description: "Learn the basics of Spanish",
        order: 1,
      },
    ]);

    await db.insert(schema.lessons).values([
      { id: 1, unitId: 1, order: 1, title: "Spanish Nouns" },
      { id: 2, unitId: 1, order: 2, title: "Spanish Verbs" },
    ]);

    // === Spanish Challenges & Options ===
    await db.insert(schema.challenges).values([
      {
        id: 1,
        lessonId: 1,
        type: "SELECT",
        order: 1,
        question: 'Which one of these is "the man"?',
      },
      {
        id: 2,
        lessonId: 1,
        type: "ASSIST",
        order: 2,
        question: '"the man"',
      },
      {
        id: 3,
        lessonId: 1,
        type: "SELECT",
        order: 3,
        question: 'Which one of these is "the robot"?',
      },
    ]);

    await db.insert(schema.challengeOptions).values([
      { challengeId: 1, imageSrc: "/man.svg", correct: true, text: "el hombre" },
      { challengeId: 1, imageSrc: "/woman.svg", correct: false, text: "la mujer" },
      { challengeId: 1, imageSrc: "/robot.svg", correct: false, text: "el robot" },

      { challengeId: 2, correct: true, text: "el hombre" },
      { challengeId: 2, correct: false, text: "la mujer" },
      { challengeId: 2, correct: false, text: "el robot" },

      { challengeId: 3, imageSrc: "/man.svg", correct: false, text: "el hombre" },
      { challengeId: 3, imageSrc: "/woman.svg", correct: false, text: "la mujer" },
      { challengeId: 3, imageSrc: "/robot.svg", correct: true, text: "el robot" },
    ]);

    // === Russian Units & Lessons ===
    await db.insert(schema.units).values([
      {
        id: 2,
        courseId: 2,
        title: "Russian Unit 1",
        description: "Learn the basics of Russian",
        order: 1,
      },
    ]);

    await db.insert(schema.lessons).values([
      { id: 6, unitId: 2, order: 1, title: "Russian Nouns" },
      { id: 7, unitId: 2, order: 2, title: "Russian Verbs" },
    ]);

    await db.insert(schema.challenges).values([
      {
        id: 7,
        lessonId: 6,
        type: "SELECT",
        order: 1,
        question: 'Which one of these is "the man"?',
      },
      {
        id: 8,
        lessonId: 6,
        type: "ASSIST",
        order: 2,
        question: '"the man"',
      },
      {
        id: 9,
        lessonId: 6,
        type: "SELECT",
        order: 3,
        question: 'Which one of these is "the robot"?',
      },
    ]);

    await db.insert(schema.challengeOptions).values([
      { challengeId: 7, imageSrc: "/man.svg", correct: true, text: "мужчина" },
      { challengeId: 7, imageSrc: "/woman.svg", correct: false, text: "женщина" },
      { challengeId: 7, imageSrc: "/robot.svg", correct: false, text: "робот" },

      { challengeId: 8, correct: true, text: "мужчина" },
      { challengeId: 8, correct: false, text: "женщина" },
      { challengeId: 8, correct: false, text: "робот" },

      { challengeId: 9, imageSrc: "/man.svg", correct: false, text: "мужчина" },
      { challengeId: 9, imageSrc: "/woman.svg", correct: false, text: "женщина" },
      { challengeId: 9, imageSrc: "/robot.svg", correct: true, text: "робот" },
    ]);

    // === Letters ===
    let russianCourse = await db.query.courses.findFirst({
      where: (c, { eq }) => eq(c.title, "Russian"),
    });
    if (!russianCourse) {
      [russianCourse] = await db
        .insert(schema.courses)
        .values([{ title: "Russian", imageSrc: "/ru.jpg" }])
        .returning();
    }

    // const russianLetters = [
    //   { letter: "А", name: "A", pronunciation: "[a]", order: 1 },
    //   { letter: "Б", name: "Be", pronunciation: "[b]", order: 2 },
    //   { letter: "В", name: "Ve", pronunciation: "[v]", order: 3 },
    //   { letter: "Г", name: "Ge", pronunciation: "[g]", order: 4 },
    //   { letter: "Д", name: "De", pronunciation: "[d]", order: 5 },
    //   { letter: "Е", name: "Ye", pronunciation: "[je]", order: 6 },
    //   { letter: "Ё", name: "Yo", pronunciation: "[jo]", order: 7 },
    //   { letter: "Ж", name: "Zhe", pronunciation: "[ʐ]", order: 8 },
    //   { letter: "З", name: "Ze", pronunciation: "[z]", order: 9 },
    //   { letter: "И", name: "I", pronunciation: "[i]", order: 10 },
    //   { letter: "Й", name: "Short I / Y", pronunciation: "[j]", order: 11 },
    //   { letter: "К", name: "Ka", pronunciation: "[k]", order: 12 },
    //   { letter: "Л", name: "El", pronunciation: "[l]", order: 13 },
    //   { letter: "М", name: "Em", pronunciation: "[m]", order: 14 },
    //   { letter: "Н", name: "En", pronunciation: "[n]", order: 15 },
    //   { letter: "О", name: "O", pronunciation: "[o]", order: 16 },
    //   { letter: "П", name: "Pe", pronunciation: "[p]", order: 17 },
    //   { letter: "Р", name: "Er", pronunciation: "[r]", order: 18 },
    //   { letter: "С", name: "Es", pronunciation: "[s]", order: 19 },
    //   { letter: "Т", name: "Te", pronunciation: "[t]", order: 20 },
    //   { letter: "У", name: "U", pronunciation: "[u]", order: 21 },
    //   { letter: "Ф", name: "Ef", pronunciation: "[f]", order: 22 },
    //   { letter: "Х", name: "Kha", pronunciation: "[x]", order: 23 },
    //   { letter: "Ц", name: "Tse", pronunciation: "[ts]", order: 24 },
    //   { letter: "Ч", name: "Che", pronunciation: "[tʃ]", order: 25 },
    //   { letter: "Ш", name: "Sha", pronunciation: "[ʃ]", order: 26 },
    //   { letter: "Щ", name: "Shcha", pronunciation: "[ɕː]", order: 27 },
    //   { letter: "Ъ", name: "Hard Sign", pronunciation: "", order: 28 },
    //   { letter: "Ы", name: "Yery", pronunciation: "[ɨ]", order: 29 },
    //   { letter: "Ь", name: "Soft Sign", pronunciation: "", order: 30 },
    //   { letter: "Э", name: "E", pronunciation: "[ɛ]", order: 31 },
    //   { letter: "Ю", name: "Yu", pronunciation: "[ju]", order: 32 },
    //   { letter: "Я", name: "Ya", pronunciation: "[ja]", order: 33 },
    // ];
    const russianLetters = [
  { letter: "А", name: "A", pronunciation: "ah", order: 1 },
  { letter: "Б", name: "Be", pronunciation: "beh", order: 2 },
  { letter: "В", name: "Ve", pronunciation: "veh", order: 3 },
  { letter: "Г", name: "Ge", pronunciation: "geh", order: 4 },
  { letter: "Д", name: "De", pronunciation: "deh", order: 5 },
  { letter: "Е", name: "Ye", pronunciation: "yeh", order: 6 },
  { letter: "Ё", name: "Yo", pronunciation: "yo", order: 7 },
  { letter: "Ж", name: "Zhe", pronunciation: "zheh", order: 8 },
  { letter: "З", name: "Ze", pronunciation: "zeh", order: 9 },
  { letter: "И", name: "I", pronunciation: "ee", order: 10 },
  { letter: "Й", name: "Short I / Y", pronunciation: "y", order: 11 },
  { letter: "К", name: "Ka", pronunciation: "kah", order: 12 },
  { letter: "Л", name: "El", pronunciation: "el", order: 13 },
  { letter: "М", name: "Em", pronunciation: "em", order: 14 },
  { letter: "Н", name: "En", pronunciation: "en", order: 15 },
  { letter: "О", name: "O", pronunciation: "oh", order: 16 },
  { letter: "П", name: "Pe", pronunciation: "peh", order: 17 },
  { letter: "Р", name: "Er", pronunciation: "ehr", order: 18 },
  { letter: "С", name: "Es", pronunciation: "es", order: 19 },
  { letter: "Т", name: "Te", pronunciation: "teh", order: 20 },
  { letter: "У", name: "U", pronunciation: "oo", order: 21 },
  { letter: "Ф", name: "Ef", pronunciation: "ef", order: 22 },
  { letter: "Х", name: "Kha", pronunciation: "khah", order: 23 },
  { letter: "Ц", name: "Tse", pronunciation: "tseh", order: 24 },
  { letter: "Ч", name: "Che", pronunciation: "cheh", order: 25 },
  { letter: "Ш", name: "Sha", pronunciation: "shah", order: 26 },
  { letter: "Щ", name: "Shcha", pronunciation: "shchah", order: 27 },
  { letter: "Ъ", name: "Hard Sign", pronunciation: "", order: 28 },
  { letter: "Ы", name: "Yery", pronunciation: "i", order: 29 },
  { letter: "Ь", name: "Soft Sign", pronunciation: "", order: 30 },
  { letter: "Э", name: "E", pronunciation: "eh", order: 31 },
  { letter: "Ю", name: "Yu", pronunciation: "yoo", order: 32 },
  { letter: "Я", name: "Ya", pronunciation: "yah", order: 33 },
];

    await db.insert(schema.letters).values(
      russianLetters.map((l) => ({
        courseId: russianCourse!.id,
        letter: l.letter,
        name: l.name,
        pronunciation: l.pronunciation,
        order: l.order,
      }))
    );

    let spanishCourse = await db.query.courses.findFirst({
      where: (c, { eq }) => eq(c.title, "Spanish"),
    });
    if (!spanishCourse) {
      [spanishCourse] = await db
        .insert(schema.courses)
        .values([{ title: "Spanish", imageSrc: "/es.svg" }])
        .returning();
    }

    const spanishLetters = [
      { letter: "A", name: "A", pronunciation: "[a]", order: 1 },
      { letter: "B", name: "Be", pronunciation: "[be]", order: 2 },
      { letter: "C", name: "Ce", pronunciation: "[θe] / [se]", order: 3 },
      { letter: "D", name: "De", pronunciation: "[de]", order: 4 },
      { letter: "E", name: "E", pronunciation: "[e]", order: 5 },
      { letter: "F", name: "Efe", pronunciation: "[efe]", order: 6 },
      { letter: "G", name: "Ge", pronunciation: "[xe] / [ge]", order: 7 },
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
      { letter: "V", name: "Uve", pronunciation: "[b] / [β]", order: 23 },
      { letter: "W", name: "Uve doble", pronunciation: "[w]", order: 24 },
      { letter: "X", name: "Equis", pronunciation: "[ks] / [x]", order: 25 },
      { letter: "Y", name: "I griega / Ye", pronunciation: "[ʝ] / [i]", order: 26 },
      { letter: "Z", name: "Zeta", pronunciation: "[θ] / [s]", order: 27 },
    ];

    await db.insert(schema.letters).values(
      spanishLetters.map((l) => ({
        courseId: spanishCourse!.id,
        letter: l.letter,
        name: l.name,
        pronunciation: l.pronunciation,
        order: l.order,
      }))
    );

    console.log("[200] Seeding completed successfully");
  } catch (error) {
    console.error("[501] Seeding failed:", error);
  }
};

main();
