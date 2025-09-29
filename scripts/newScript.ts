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
    await db.delete(schema.challengeOptions);
    await db.delete(schema.challenges);
    await db.delete(schema.lessons);
    await db.delete(schema.units);
    await db.delete(schema.courses);
    await db.delete(schema.letters);
    await db.delete(schema.userProgress);

    // === Courses ===
    const [spanishCourse, russianCourse] = await db
      .insert(schema.courses)
      .values([
        { title: "Spanish", imageSrc: "/es.svg" },
        { title: "Russian", imageSrc: "/ru.jpg" },
      ])
      .returning();

    // === Helper function to insert units, lessons, challenges ===
    const insertUnit = async (courseId: number, unitOrder: number, unitTitle: string, lessonsData: any[]) => {
      const [unit] = await db.insert(schema.units).values({
        courseId,
        title: unitTitle,
        description: `${unitTitle} of ${courseId === spanishCourse.id ? "Spanish" : "Russian"}`,
        order: unitOrder,
      }).returning();

      let lessonCounter = 1;
      let challengeCounter = 1;

      for (const lessonData of lessonsData) {
        const [lesson] = await db.insert(schema.lessons).values({
          unitId: unit.id,
          title: lessonData.title,
          order: lessonData.order,
        }).returning();

        for (const challengeData of lessonData.challenges) {
          const [challenge] = await db.insert(schema.challenges).values({
            lessonId: lesson.id,
            type: challengeData.type,
            question: challengeData.question,
            order: challengeCounter++,
          }).returning();

          for (const option of challengeData.options) {
            await db.insert(schema.challengeOptions).values({
              challengeId: challenge.id,
              text: option.text,
              correct: option.correct,
              imageSrc: option.imageSrc || null,
            });
          }
        }

        lessonCounter++;
      }
    };

    // === Spanish Units ===
    const spanishUnits = [
      {
        title: "Basics",
        order: 1,
        lessons: [
          {
            title: "Nouns",
            order: 1,
            challenges: [
              {
                type: "SELECT",
                question: 'Which one is "the man"?',
                options: [
                  { text: "el hombre", correct: true, imageSrc: "/man.svg" },
                  { text: "la mujer", correct: false, imageSrc: "/woman.svg" },
                  { text: "el robot", correct: false, imageSrc: "/robot.svg" },
                ],
              },
              {
                type: "ASSIST",
                question: '"the man"',
                options: [
                  { text: "el hombre", correct: true },
                  { text: "la mujer", correct: false },
                  { text: "el robot", correct: false },
                ],
              },
              {
                type: "SELECT",
                question: 'Which one is "the robot"?',
                options: [
                  { text: "el hombre", correct: false },
                  { text: "la mujer", correct: false },
                  { text: "el robot", correct: true },
                ],
              },
            ],
          },
          {
            title: "Verbs",
            order: 2,
            challenges: [
              {
                type: "SELECT",
                question: 'Which one is "he"?',
                options: [
                  { text: "él", correct: true },
                  { text: "ella", correct: false },
                  { text: "ellos", correct: false },
                ],
              },
              {
                type: "SELECT",
                question: 'Which one is "she"?',
                options: [
                  { text: "ella", correct: true },
                  { text: "él", correct: false },
                  { text: "ellos", correct: false },
                ],
              },
              {
                type: "SELECT",
                question: 'Which one is "they"?',
                options: [
                  { text: "ellos", correct: true },
                  { text: "ella", correct: false },
                  { text: "él", correct: false },
                ],
              },
            ],
          },
          {
            title: "Vehicles",
            order: 3,
            challenges: [
              {
                type: "SELECT",
                question: 'Which one is "car"?',
                options: [
                  { text: "coche", correct: true },
                  { text: "avión", correct: false },
                  { text: "bicicleta", correct: false },
                ],
              },
              {
                type: "SELECT",
                question: 'Which one is "bicycle"?',
                options: [
                  { text: "bicicleta", correct: true },
                  { text: "coche", correct: false },
                  { text: "barco", correct: false },
                ],
              },
              {
                type: "SELECT",
                question: 'Which one is "plane"?',
                options: [
                  { text: "avión", correct: true },
                  { text: "coche", correct: false },
                  { text: "bicicleta", correct: false },
                ],
              },
            ],
          },
        ],
      },
      {
        title: "Intermediate",
        order: 2,
        lessons: [
          {
            title: "Simple Verbs",
            order: 1,
            challenges: [
              {
                type: "SELECT",
                question: 'Which one is "eat"?',
                options: [
                  { text: "comer", correct: true },
                  { text: "beber", correct: false },
                  { text: "correr", correct: false },
                ],
              },
              {
                type: "SELECT",
                question: 'Which one is "drink"?',
                options: [
                  { text: "beber", correct: true },
                  { text: "comer", correct: false },
                  { text: "leer", correct: false },
                ],
              },
              {
                type: "SELECT",
                question: 'Which one is "read"?',
                options: [
                  { text: "leer", correct: true },
                  { text: "beber", correct: false },
                  { text: "correr", correct: false },
                ],
              },
            ],
          },
          {
            title: "Fruits",
            order: 2,
            challenges: [
              {
                type: "SELECT",
                question: 'Which one is "apple"?',
                options: [
                  { text: "manzana", correct: true },
                  { text: "pera", correct: false },
                  { text: "naranja", correct: false },
                ],
              },
              {
                type: "SELECT",
                question: 'Which one is "pear"?',
                options: [
                  { text: "pera", correct: true },
                  { text: "manzana", correct: false },
                  { text: "uva", correct: false },
                ],
              },
              {
                type: "SELECT",
                question: 'Which one is "grape"?',
                options: [
                  { text: "uva", correct: true },
                  { text: "naranja", correct: false },
                  { text: "manzana", correct: false },
                ],
              },
            ],
          },
          {
            title: "Places",
            order: 3,
            challenges: [
              {
                type: "SELECT",
                question: 'Which one is "school"?',
                options: [
                  { text: "escuela", correct: true },
                  { text: "hospital", correct: false },
                  { text: "parque", correct: false },
                ],
              },
              {
                type: "SELECT",
                question: 'Which one is "hospital"?',
                options: [
                  { text: "hospital", correct: true },
                  { text: "escuela", correct: false },
                  { text: "parque", correct: false },
                ],
              },
              {
                type: "SELECT",
                question: 'Which one is "park"?',
                options: [
                  { text: "parque", correct: true },
                  { text: "hospital", correct: false },
                  { text: "escuela", correct: false },
                ],
              },
            ],
          },
        ],
      },
      {
        title: "Advanced",
        order: 3,
        lessons: [
          {
            title: "Colors",
            order: 1,
            challenges: [
              {
                type: "SELECT",
                question: 'Which one is "red"?',
                options: [
                  { text: "rojo", correct: true },
                  { text: "azul", correct: false },
                  { text: "verde", correct: false },
                ],
              },
              {
                type: "SELECT",
                question: 'Which one is "green"?',
                options: [
                  { text: "verde", correct: true },
                  { text: "rojo", correct: false },
                  { text: "azul", correct: false },
                ],
              },
              {
                type: "SELECT",
                question: 'Which one is "blue"?',
                options: [
                  { text: "azul", correct: true },
                  { text: "verde", correct: false },
                  { text: "rojo", correct: false },
                ],
              },
            ],
          },
          {
            title: "Animals",
            order: 2,
            challenges: [
              {
                type: "SELECT",
                question: 'Which one is "dog"?',
                options: [
                  { text: "perro", correct: true },
                  { text: "gato", correct: false },
                  { text: "caballo", correct: false },
                ],
              },
              {
                type: "SELECT",
                question: 'Which one is "cat"?',
                options: [
                  { text: "gato", correct: true },
                  { text: "perro", correct: false },
                  { text: "caballo", correct: false },
                ],
              },
              {
                type: "SELECT",
                question: 'Which one is "horse"?',
                options: [
                  { text: "caballo", correct: true },
                  { text: "perro", correct: false },
                  { text: "gato", correct: false },
                ],
              },
            ],
          },
          {
            title: "Food",
            order: 3,
            challenges: [
              {
                type: "SELECT",
                question: 'Which one is "bread"?',
                options: [
                  { text: "pan", correct: true },
                  { text: "queso", correct: false },
                  { text: "leche", correct: false },
                ],
              },
              {
                type: "SELECT",
                question: 'Which one is "cheese"?',
                options: [
                  { text: "queso", correct: true },
                  { text: "pan", correct: false },
                  { text: "leche", correct: false },
                ],
              },
              {
                type: "SELECT",
                question: 'Which one is "milk"?',
                options: [
                  { text: "leche", correct: true },
                  { text: "pan", correct: false },
                  { text: "queso", correct: false },
                ],
              },
            ],
          },
        ],
      },
    ];

    for (const unit of spanishUnits) {
      await insertUnit(spanishCourse.id, unit.order, unit.title, unit.lessons);
    }

    // === Russian Units ===
    const russianUnits = [
      {
        title: "Basics",
        order: 1,
        lessons: [
          {
            title: "Nouns",
            order: 1,
            challenges: [
              {
                type: "SELECT",
                question: 'Which one is "the man"?',
                options: [
                  { text: "мужчина", correct: true, imageSrc: "/man.svg" },
                  { text: "женщина", correct: false, imageSrc: "/woman.svg" },
                  { text: "робот", correct: false, imageSrc: "/robot.svg" },
                ],
              },
              {
                type: "ASSIST",
                question: '"the man"',
                options: [
                  { text: "мужчина", correct: true },
                  { text: "женщина", correct: false },
                  { text: "робот", correct: false },
                ],
              },
              {
                type: "SELECT",
                question: 'Which one is "the robot"?',
                options: [
                  { text: "мужчина", correct: false },
                  { text: "женщина", correct: false },
                  { text: "робот", correct: true },
                ],
              },
            ],
          },
          {
            title: "Verbs",
            order: 2,
            challenges: [
              {
                type: "SELECT",
                question: 'Which one is "he"?',
                options: [
                  { text: "он", correct: true },
                  { text: "она", correct: false },
                  { text: "они", correct: false },
                ],
              },
              {
                type: "SELECT",
                question: 'Which one is "she"?',
                options: [
                  { text: "она", correct: true },
                  { text: "он", correct: false },
                  { text: "они", correct: false },
                ],
              },
              {
                type: "SELECT",
                question: 'Which one is "they"?',
                options: [
                  { text: "они", correct: true },
                  { text: "она", correct: false },
                  { text: "он", correct: false },
                ],
              },
            ],
          },
          {
            title: "Vehicles",
            order: 3,
            challenges: [
              {
                type: "SELECT",
                question: 'Which one is "car"?',
                options: [
                  { text: "машина", correct: true },
                  { text: "самолет", correct: false },
                  { text: "велосипед", correct: false },
                ],
              },
              {
                type: "SELECT",
                question: 'Which one is "bicycle"?',
                options: [
                  { text: "велосипед", correct: true },
                  { text: "машина", correct: false },
                  { text: "лодка", correct: false },
                ],
              },
              {
                type: "SELECT",
                question: 'Which one is "plane"?',
                options: [
                  { text: "самолет", correct: true },
                  { text: "машина", correct: false },
                  { text: "велосипед", correct: false },
                ],
              },
            ],
          },
        ],
      },
      {
        title: "Intermediate",
        order: 2,
        lessons: [
          {
            title: "Simple Verbs",
            order: 1,
            challenges: [
              {
                type: "SELECT",
                question: 'Which one is "eat"?',
                options: [
                  { text: "есть", correct: true },
                  { text: "пить", correct: false },
                  { text: "бегать", correct: false },
                ],
              },
              {
                type: "SELECT",
                question: 'Which one is "drink"?',
                options: [
                  { text: "пить", correct: true },
                  { text: "есть", correct: false },
                  { text: "читать", correct: false },
                ],
              },
              {
                type: "SELECT",
                question: 'Which one is "read"?',
                options: [
                  { text: "читать", correct: true },
                  { text: "пить", correct: false },
                  { text: "бегать", correct: false },
                ],
              },
            ],
          },
          {
            title: "Fruits",
            order: 2,
            challenges: [
              {
                type: "SELECT",
                question: 'Which one is "apple"?',
                options: [
                  { text: "яблоко", correct: true },
                  { text: "груша", correct: false },
                  { text: "апельсин", correct: false },
                ],
              },
              {
                type: "SELECT",
                question: 'Which one is "pear"?',
                options: [
                  { text: "груша", correct: true },
                  { text: "яблоко", correct: false },
                  { text: "виноград", correct: false },
                ],
              },
              {
                type: "SELECT",
                question: 'Which one is "grape"?',
                options: [
                  { text: "виноград", correct: true },
                  { text: "апельсин", correct: false },
                  { text: "яблоко", correct: false },
                ],
              },
            ],
          },
          {
            title: "Places",
            order: 3,
            challenges: [
              {
                type: "SELECT",
                question: 'Which one is "school"?',
                options: [
                  { text: "школа", correct: true },
                  { text: "больница", correct: false },
                  { text: "парк", correct: false },
                ],
              },
              {
                type: "SELECT",
                question: 'Which one is "hospital"?',
                options: [
                  { text: "больница", correct: true },
                  { text: "школа", correct: false },
                  { text: "парк", correct: false },
                ],
              },
              {
                type: "SELECT",
                question: 'Which one is "park"?',
                options: [
                  { text: "парк", correct: true },
                  { text: "больница", correct: false },
                  { text: "школа", correct: false },
                ],
              },
            ],
          },
        ],
      },
      {
        title: "Advanced",
        order: 3,
        lessons: [
          {
            title: "Colors",
            order: 1,
            challenges: [
              {
                type: "SELECT",
                question: 'Which one is "red"?',
                options: [
                  { text: "красный", correct: true },
                  { text: "синий", correct: false },
                  { text: "зеленый", correct: false },
                ],
              },
              {
                type: "SELECT",
                question: 'Which one is "green"?',
                options: [
                  { text: "зеленый", correct: true },
                  { text: "красный", correct: false },
                  { text: "синий", correct: false },
                ],
              },
              {
                type: "SELECT",
                question: 'Which one is "blue"?',
                options: [
                  { text: "синий", correct: true },
                  { text: "зеленый", correct: false },
                  { text: "красный", correct: false },
                ],
              },
            ],
          },
          {
            title: "Animals",
            order: 2,
            challenges: [
              {
                type: "SELECT",
                question: 'Which one is "dog"?',
                options: [
                  { text: "собака", correct: true },
                  { text: "кот", correct: false },
                  { text: "лошадь", correct: false },
                ],
              },
              {
                type: "SELECT",
                question: 'Which one is "cat"?',
                options: [
                  { text: "кот", correct: true },
                  { text: "собака", correct: false },
                  { text: "лошадь", correct: false },
                ],
              },
              {
                type: "SELECT",
                question: 'Which one is "horse"?',
                options: [
                  { text: "лошадь", correct: true },
                  { text: "собака", correct: false },
                  { text: "кот", correct: false },
                ],
              },
            ],
          },
          {
            title: "Food",
            order: 3,
            challenges: [
              {
                type: "SELECT",
                question: 'Which one is "bread"?',
                options: [
                  { text: "хлеб", correct: true },
                  { text: "сыр", correct: false },
                  { text: "молоко", correct: false },
                ],
              },
              {
                type: "SELECT",
                question: 'Which one is "cheese"?',
                options: [
                  { text: "сыр", correct: true },
                  { text: "хлеб", correct: false },
                  { text: "молоко", correct: false },
                ],
              },
              {
                type: "SELECT",
                question: 'Which one is "milk"?',
                options: [
                  { text: "молоко", correct: true },
                  { text: "сыр", correct: false },
                  { text: "хлеб", correct: false },
                ],
              },
            ],
          },
        ],
      },
    ];

    for (const unit of russianUnits) {
      await insertUnit(russianCourse.id, unit.order, unit.title, unit.lessons);
    }

    console.log("[200] Database seeded successfully");
  } catch (err) {
    console.error(err);
  }
};

main();
