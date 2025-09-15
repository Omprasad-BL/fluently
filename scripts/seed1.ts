// import "dotenv/config";

// import { drizzle } from "drizzle-orm/neon-http";
// import { neon } from "@neondatabase/serverless";

// import * as schema from "../db/schema";
// const sql = neon(process.env.DATABASE_URL!);
// // @ts-ignore
// const db = drizzle(sql, { schema });
// const main = async () => {
//   try {
//     console.log("Seeding database ");
//     await db.delete(schema.courses);
//     await db.delete(schema.userProgress);
//     await db.delete(schema.units);
//     await db.delete(schema.lessons);
//     await db.delete(schema.challenges);
//     await db.delete(schema.challengeOptions);
//     await db.delete(schema.challengeProgress);
//     await db.delete(schema.letters);

//     // === Courses ===
//     await db.insert(schema.courses).values([
//       {
//         id: 1,
//         title: "Spanish",
//         imageSrc: "/es.svg",
//       },
//       {
//         id: 2,
//         title: "Russian",
//         imageSrc: "/ru.jpg",
//       },
//     ]);

//     // Adding Units for Language Courses
//     //  TRYING NEW
//     await db.insert(schema.units).values([
//       {
//         id: 1,
//         courseId: 1, // Spanish
//         title: "Unit 1",
//         description: "Learn the basics of Spanish",
//         order: 1,
//       },
//     ]);

//     await db.insert(schema.lessons).values([
//       {
//         id: 1,
//         unitId: 1, // Unit 1 (Learn the basics...)
//         order: 1,
//         title: "Nouns",
//       },
//       {
//         id: 2,
//         unitId: 1, // Unit 1 (Learn the basics...)
//         order: 2,
//         title: "Verbs",
//       },
//       {
//         id: 3,
//         unitId: 1, // Unit 1 (Learn the basics...)
//         order: 3,
//         title: "Verbs",
//       },
//       {
//         id: 4,
//         unitId: 1, // Unit 1 (Learn the basics...)
//         order: 4,
//         title: "Verbs",
//       },
//       {
//         id: 5,
//         unitId: 1, // Unit 1 (Learn the basics...)
//         order: 5,
//         title: "Verbs",
//       },
//     ]);

//     await db.insert(schema.challenges).values([
//       {
//         id: 1,
//         lessonId: 1, // Nouns
//         type: "SELECT",
//         order: 1,
//         question: 'Which one of these is the "the man"?',
//       },
//       {
//         id: 2,
//         lessonId: 1, // Nouns
//         type: "ASSIST",
//         order: 2,
//         question: '"the man"',
//       },
//       {
//         id: 3,
//         lessonId: 1, // Nouns
//         type: "SELECT",
//         order: 3,
//         question: 'Which one of these is the "the robot"?',
//       },
//     ]);

//     await db.insert(schema.challengeOptions).values([
//       {
//         challengeId: 1, // Which one of these is "the man"?
//         imageSrc: "/man.svg",
//         correct: true,
//         text: "el hombre",
//       },
//       {
//         challengeId: 1,
//         imageSrc: "/woman.svg",
//         correct: false,
//         text: "la mujer",
//       },
//       {
//         challengeId: 1,
//         imageSrc: "/robot.svg",
//         correct: false,
//         text: "el robot",
//       },
//     ]);

//     await db.insert(schema.challengeOptions).values([
//       {
//         challengeId: 2, // "the man"?
//         correct: true,
//         text: "el hombre",
//       },
//       {
//         challengeId: 2,
//         correct: false,
//         text: "la mujer",
//       },
//       {
//         challengeId: 2,
//         correct: false,
//         text: "el robot",
//       },
//     ]);

//     await db.insert(schema.challengeOptions).values([
//       {
//         challengeId: 3, // Which one of these is the "the robot"?
//         imageSrc: "/man.svg",
//         correct: false,
//         text: "el hombre",
//       },
//       {
//         challengeId: 3,
//         imageSrc: "/woman.svg",
//         correct: false,
//         text: "la mujer",
//       },
//       {
//         challengeId: 3,
//         imageSrc: "/robot.svg",
//         correct: true,
//         text: "el robot",
//       },
//     ]);

//     await db.insert(schema.challenges).values([
//       {
//         id: 4,
//         lessonId: 2, // Verbs
//         type: "SELECT",
//         order: 1,
//         question: 'Which one of these is the "the man"?',
//       },
//       {
//         id: 5,
//         lessonId: 2, // Verbs
//         type: "ASSIST",
//         order: 2,
//         question: '"the man"',
//       },
//       {
//         id: 6,
//         lessonId: 2, // Verbs
//         type: "SELECT",
//         order: 3,
//         question: 'Which one of these is the "the robot"?',
//       },
//     ]);

//     // Russian course challenges
//     // Russian - Unit 1
//     await db.insert(schema.units).values([
//       {
//         id: 2,
//         courseId: 2, // Russian
//         title: "Unit 1",
//         description: "Learn the basics of Russian",
//         order: 1,
//       },
//     ]);

//     await db.insert(schema.lessons).values([
//       {
//         id: 6,
//         unitId: 2, // Russian Unit 1
//         order: 1,
//         title: "Nouns",
//       },
//       {
//         id: 7,
//         unitId: 2,
//         order: 2,
//         title: "Verbs",
//       },
//       {
//         id: 8,
//         unitId: 2,
//         order: 3,
//         title: "Verbs",
//       },
//       {
//         id: 9,
//         unitId: 2,
//         order: 4,
//         title: "Verbs",
//       },
//       {
//         id: 10,
//         unitId: 2,
//         order: 5,
//         title: "Verbs",
//       },
//     ]);

//     await db.insert(schema.challenges).values([
//       {
//         id: 7,
//         lessonId: 6, // Nouns
//         type: "SELECT",
//         order: 1,
//         question: 'Which one of these is the "the man"?',
//       },
//       {
//         id: 8,
//         lessonId: 6, // Nouns
//         type: "ASSIST",
//         order: 2,
//         question: '"the man"',
//       },
//       {
//         id: 9,
//         lessonId: 6, // Nouns
//         type: "SELECT",
//         order: 3,
//         question: 'Which one of these is the "the robot"?',
//       },
//     ]);

//     await db.insert(schema.challengeOptions).values([
//       {
//         challengeId: 7, // "the man"?
//         imageSrc: "/man.svg",
//         correct: true,
//         text: "мужчина", // muzhchina
//       },
//       {
//         challengeId: 7,
//         imageSrc: "/woman.svg",
//         correct: false,
//         text: "женщина", // zhenshchina
//       },
//       {
//         challengeId: 7,
//         imageSrc: "/robot.svg",
//         correct: false,
//         text: "робот", // robot
//       },
//     ]);

//     await db.insert(schema.challengeOptions).values([
//       {
//         challengeId: 8, // assist "the man"
//         correct: true,
//         text: "мужчина",
//       },
//       {
//         challengeId: 8,
//         correct: false,
//         text: "женщина",
//       },
//       {
//         challengeId: 8,
//         correct: false,
//         text: "робот",
//       },
//     ]);

//     await db.insert(schema.challengeOptions).values([
//       {
//         challengeId: 9, // "the robot"?
//         imageSrc: "/man.svg",
//         correct: false,
//         text: "мужчина",
//       },
//       {
//         challengeId: 9,
//         imageSrc: "/woman.svg",
//         correct: false,
//         text: "женщина",
//       },
//       {
//         challengeId: 9,
//         imageSrc: "/robot.svg",
//         correct: true,
//         text: "робот",
//       },
//     ]);

//     // Add Russian Verbs lesson challenges (like Spanish ones) if needed
//     await db.insert(schema.challenges).values([
//       {
//         id: 10,
//         lessonId: 7, // Verbs
//         type: "SELECT",
//         order: 1,
//         question: 'Which one of these is the "the man"?',
//       },
//       {
//         id: 11,
//         lessonId: 7, // Verbs
//         type: "ASSIST",
//         order: 2,
//         question: '"the man"',
//       },
//       {
//         id: 12,
//         lessonId: 7, // Verbs
//         type: "SELECT",
//         order: 3,
//         question: 'Which one of these is the "the robot"?',
//       },
//     ]);

//     console.log("Seeding finished");
//   } catch (error) {
//     console.log(error);
//     throw new Error("Failed to seed database ");
//   }

//   console.log("seeding russian");
//   try {
//     var course = await db.query.courses.findFirst({
//       where: (c, { eq }) => eq(c.title, "Russian"),
//     });

//     if (!course) {
//       [course] = await db
//         .insert(schema.courses)
//         .values([{ title: "Russian", imageSrc: "/ru.jpg" }])
//         .returning();
//     }

//     // 3️⃣ Insert units, lessons, challenges, options
//     // ... (your existing seeding logic)

//     // 4️⃣ Insert letters
//     const russianLetters = [
//       { letter: "А", name: "A", pronunciation: "[a]", order: 1 },
//       { letter: "Б", name: "Be", pronunciation: "[b]", order: 2 },
//       { letter: "В", name: "Ve", pronunciation: "[v]", order: 3 },
//       { letter: "Г", name: "Ge", pronunciation: "[g]", order: 4 },
//       { letter: "Д", name: "De", pronunciation: "[d]", order: 5 },
//       { letter: "Е", name: "Ye", pronunciation: "[je]", order: 6 },
//       { letter: "Ё", name: "Yo", pronunciation: "[jo]", order: 7 },
//       { letter: "Ж", name: "Zhe", pronunciation: "[ʐ]", order: 8 },
//       { letter: "З", name: "Ze", pronunciation: "[z]", order: 9 },
//       { letter: "И", name: "I", pronunciation: "[i]", order: 10 },
//       { letter: "Й", name: "Short I or Y", pronunciation: "[j]", order: 11 },
//       { letter: "К", name: "Ka", pronunciation: "[k]", order: 12 },
//       { letter: "Л", name: "El", pronunciation: "[l]", order: 13 },
//       { letter: "М", name: "Em", pronunciation: "[m]", order: 14 },
//       { letter: "Н", name: "En", pronunciation: "[n]", order: 15 },
//       { letter: "О", name: "O", pronunciation: "[o]", order: 16 },
//       { letter: "П", name: "Pe", pronunciation: "[p]", order: 17 },
//       { letter: "Р", name: "Er", pronunciation: "[r]", order: 18 },
//       { letter: "С", name: "Es", pronunciation: "[s]", order: 19 },
//       { letter: "Т", name: "Te", pronunciation: "[t]", order: 20 },
//       { letter: "У", name: "U", pronunciation: "[u]", order: 21 },
//       { letter: "Ф", name: "Ef", pronunciation: "[f]", order: 22 },
//       { letter: "Х", name: "Kha", pronunciation: "[x]", order: 23 },
//       { letter: "Ц", name: "Tse", pronunciation: "[ts]", order: 24 },
//       { letter: "Ч", name: "Che", pronunciation: "[tʃ]", order: 25 },
//       { letter: "Ш", name: "Sha", pronunciation: "[ʃ]", order: 26 },
//       { letter: "Щ", name: "Shcha", pronunciation: "[ɕː]", order: 27 },
//       { letter: "Ъ", name: "Hard Sign", pronunciation: "", order: 28 },
//       { letter: "Ы", name: "Yery", pronunciation: "[ɨ]", order: 29 },
//       { letter: "Ь", name: "Soft Sign", pronunciation: "", order: 30 },
//       { letter: "Э", name: "E", pronunciation: "[ɛ]", order: 31 },
//       { letter: "Ю", name: "Yu", pronunciation: "[ju]", order: 32 },
//       { letter: "Я", name: "Ya", pronunciation: "[ja]", order: 33 },
//     ];

//     await db.insert(schema.letters).values(
//       russianLetters.map((letter) => ({
//         courseId: course.id,
//         letter: letter.letter,
//         name: letter.name,
//         pronunciation: letter.pronunciation,
//         order: letter.order,
//       }))
//     );

//     course = await db.query.courses.findFirst({
//       where: (c, { eq }) => eq(c.title, "Spanish"),
//     });

//     if (!course) {
//       [course] = await db
//         .insert(schema.courses)
//         .values([{ title: "Spanish", imageSrc: "/sp.png" }])
//         .returning();
//     }

//     const spanishLetters = [
//       { letter: "A", name: "A", pronunciation: "[a]", order: 1 },
//       { letter: "B", name: "Be", pronunciation: "[be]", order: 2 },
//       { letter: "C", name: "Ce", pronunciation: "[θe] / [se]", order: 3 }, // Spain vs Latin America
//       { letter: "D", name: "De", pronunciation: "[de]", order: 4 },
//       { letter: "E", name: "E", pronunciation: "[e]", order: 5 },
//       { letter: "F", name: "Efe", pronunciation: "[efe]", order: 6 },
//       { letter: "G", name: "Ge", pronunciation: "[xe] / [ge]", order: 7 }, // depends on vowel
//       { letter: "H", name: "Hache", pronunciation: "silent", order: 8 },
//       { letter: "I", name: "I", pronunciation: "[i]", order: 9 },
//       { letter: "J", name: "Jota", pronunciation: "[x]", order: 10 },
//       { letter: "K", name: "Ka", pronunciation: "[ka]", order: 11 },
//       { letter: "L", name: "Ele", pronunciation: "[ele]", order: 12 },
//       { letter: "M", name: "Eme", pronunciation: "[eme]", order: 13 },
//       { letter: "N", name: "Ene", pronunciation: "[ene]", order: 14 },
//       { letter: "Ñ", name: "Eñe", pronunciation: "[ɲe]", order: 15 },
//       { letter: "O", name: "O", pronunciation: "[o]", order: 16 },
//       { letter: "P", name: "Pe", pronunciation: "[pe]", order: 17 },
//       { letter: "Q", name: "Cu", pronunciation: "[ku]", order: 18 },
//       { letter: "R", name: "Erre", pronunciation: "[r] / [rr]", order: 19 },
//       { letter: "S", name: "Ese", pronunciation: "[ese]", order: 20 },
//       { letter: "T", name: "Te", pronunciation: "[te]", order: 21 },
//       { letter: "U", name: "U", pronunciation: "[u]", order: 22 },
//       { letter: "V", name: "Uve", pronunciation: "[b] / [β]", order: 23 }, // sounds like B
//       { letter: "W", name: "Uve doble", pronunciation: "[w]", order: 24 },
//       { letter: "X", name: "Equis", pronunciation: "[ks] / [x]", order: 25 },
//       {
//         letter: "Y",
//         name: "I griega / Ye",
//         pronunciation: "[ʝ] / [i]",
//         order: 26,
//       },
//       { letter: "Z", name: "Zeta", pronunciation: "[θ] / [s]", order: 27 },
//     ];

//     await db.insert(schema.letters).values(
//       spanishLetters.map((letter) => ({
//         courseId: course.id,
//         letter: letter.letter,
//         name: letter.name,
//         pronunciation: letter.pronunciation,
//         order: letter.order,
//       }))
//     );

//     console.log("Seeding completed successfully");
//   } catch (error) {
//     console.error("Seeding failed:", error);
//   }
// };

// main();
