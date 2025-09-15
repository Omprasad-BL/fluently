import "dotenv/config";
import { drizzle } from "drizzle-orm/neon-http";
import { neon } from "@neondatabase/serverless";
import * as schema from "../db/schema";

const sql = neon(process.env.DATABASE_URL!);
// @ts-ignore
const db = drizzle(sql, { schema });

// Unified vocab type for both Russian and Kannada words
type VocabWord = {
  english: string;
  foreign: string;      // unified property for Russian or Kannada word
  audio: string;
  assistSentence: string;
};

// Russian vocab with unified 'foreign' key
const RU_WORDS: VocabWord[] = [
  {
    english: "hello",
    foreign: "Здравствуйте",
    audio: "/ru_hello.mp3",
    assistSentence: 'Как вы скажете "hello" по-русски?', // How do you say "hello" in Russian?
  },
  {
    english: "thanks",
    foreign: "Спасибо",
    audio: "/ru_thanks.mp3",
    assistSentence: 'Скажите "thanks" на русском языке.', // Say "thanks" in Russian.
  },
  {
    english: "man",
    foreign: "мужчина",
    audio: "/ru_man.mp3",
    assistSentence: 'Это фотография мужчины.', // This is a picture of a man.
  },
  {
    english: "woman",
    foreign: "женщина",
    audio: "/ru_woman.mp3",
    assistSentence: 'У меня есть женщина друг.', // I have a woman friend.
  },
  {
    english: "eat",
    foreign: "есть",
    audio: "/ru_eat.mp3",
    assistSentence: 'Я хочу есть сейчас.', // I want to eat now.
  },
  {
    english: "drink",
    foreign: "пить",
    audio: "/ru_drink.mp3",
    assistSentence: 'Он любит пить воду.', // He likes to drink water.
  },
  {
    english: "read",
    foreign: "читать",
    audio: "/ru_read.mp3",
    assistSentence: 'Я читаю книгу.', // I am reading a book.
  },
  {
    english: "write",
    foreign: "писать",
    audio: "/ru_write.mp3",
    assistSentence: 'Она умеет писать письма.', // She can write letters.
  },
  {
    english: "dog",
    foreign: "собака",
    audio: "/ru_dog.mp3",
    assistSentence: 'У меня есть собака.', // I have a dog.
  },
  {
    english: "cat",
    foreign: "кошка",
    audio: "/ru_cat.mp3",
    assistSentence: 'Кошка спит на диване.', // The cat sleeps on the couch.
  },
];

// Kannada vocab with unified 'foreign' key
const KN_WORDS: VocabWord[] = [
  {
    english: "hello",
    foreign: "ನಮಸ್ಕಾರ",
    audio: "/kn_hello.mp3",
    assistSentence: 'ನೀವು "hello" ಅನ್ನು ಕನ್ನಡದಲ್ಲಿ ಹೇಗೆ ಹೇಳುತ್ತೀರಿ?', // How do you say "hello" in Kannada?
  },
  {
    english: "thanks",
    foreign: "ಧನ್ಯವಾದ",
    audio: "/kn_thanks.mp3",
    assistSentence: '"Thanks" ಅನ್ನು ಕನ್ನಡದಲ್ಲಿ ಹೇಳಿ.', // Say "thanks" in Kannada.
  },
  {
    english: "man",
    foreign: "ಪುರುಷ",
    audio: "/kn_man.mp3",
    assistSentence: 'ಇದು ಒಂದು ಪುರುಷನ ಚಿತ್ರ.', // This is a picture of a man.
  },
  {
    english: "woman",
    foreign: "ಮಹಿಳೆ",
    audio: "/kn_woman.mp3",
    assistSentence: 'ನನಗೆ ಮಹಿಳೆ ಸ್ನೇಹಿತಳಿದ್ದಾರೆ.', // I have a woman friend.
  },
  {
    english: "eat",
    foreign: "ತಿನ್ನು",
    audio: "/kn_eat.mp3",
    assistSentence: 'ನಾನು ಈಗ ತಿನ್ನಲು ಬಯಸುತ್ತೇನೆ.', // I want to eat now.
  },
  {
    english: "drink",
    foreign: "ಕುಡಿ",
    audio: "/kn_drink.mp3",
    assistSentence: 'ಅವನಿಗೆ ನೀರು ಕುಡಿಯಲು ಇಷ್ಟವಾಗಿದೆ.', // He likes to drink water.
  },
  {
    english: "read",
    foreign: "ಓದು",
    audio: "/kn_read.mp3",
    assistSentence: 'ನಾನು ಪುಸ್ತಕ ಓದುತ್ತಿದ್ದೇನೆ.', // I am reading a book.
  },
  {
    english: "write",
    foreign: "ಬರೆ",
    audio: "/kn_write.mp3",
    assistSentence: 'ಅವಳು ಪತ್ರ ಬರೆಯಲು ಮುಖ್ಯಸ್ಥಳವಾಗಿದೆ.', // She can write letters.
  },
  {
    english: "dog",
    foreign: "ನಾಯಿ",
    audio: "/kn_dog.mp3",
    assistSentence: 'ನನಗೆ ಒಂದು ನಾಯಿ ಇದೆ.', // I have a dog.
  },
  {
    english: "cat",
    foreign: "ಬೆಕ್ಕು",
    audio: "/kn_cat.mp3",
    assistSentence: 'ಬೆಕ್ಕು ಸೋಫಾದ ಮೇಲೆ ನಿದ್ರೆಮಾಡುತ್ತದೆ.', // The cat sleeps on the sofa.
  },
];

const UNIT_TITLES = [
  "Basics", "Verbs", "Family", "Food", "Colors",
  "Numbers", "Animals", "Places", "Adjectives", "Past Tense"
];

// Initialize arrays for seeding
const units: any[] = [];
const lessons: any[] = [];
const challenges: any[] = [];
const challengeOptions: any[] = [];

let unitId = 1;
let lessonId = 1;
let challengeId = 1;

type LangConfig = {
  id: number;
  name: string;
  imageSrc: string;
  words: VocabWord[];
};

const LANGUAGES: LangConfig[] = [
  { id: 1, name: "Russian", imageSrc: "/ru.jpg", words: RU_WORDS },
  { id: 2, name: "Kannada", imageSrc: "/kn.png", words: KN_WORDS }
];

// Generate 10 units, each with 10 lessons, each lesson with 10 challenges (5 SELECT + 5 ASSIST)
for (const lang of LANGUAGES) {
  for (let u = 0; u < 10; u++) {
    units.push({
      id: unitId,
      courseId: lang.id,
      title: `Unit ${u + 1}: ${UNIT_TITLES[u] || "Topic"}`,
      description: `Covers ${UNIT_TITLES[u] || "Topic"} in ${lang.name}`,
      order: u + 1,
    });

    for (let l = 0; l < 10; l++) {
      lessons.push({
        id: lessonId,
        unitId,
        order: l + 1,
        title: `${UNIT_TITLES[u] || "Topic"} - Lesson ${l + 1}`,
      });

      for (let c = 0; c < 10; c++) {
        const vocabIdx = (u * 10 + l * 10 + c) % lang.words.length;
        const word = lang.words[vocabIdx];

        if (c < 5) {
          // SELECT challenge with multiple choices
          challenges.push({
            id: challengeId,
            lessonId,
            type: "SELECT",
            order: c + 1,
            question: `Which one of these is "${word.english}"?`,
          });

          challengeOptions.push(
            {
              challengeId,
              imageSrc: "/dummy.svg",
              correct: true,
              text: word.foreign,
              audioSrc: word.audio,
            },
            {
              challengeId,
              imageSrc: "/dummy.svg",
              correct: false,
              text: lang.words[(vocabIdx + 1) % lang.words.length].foreign,
              audioSrc: lang.words[(vocabIdx + 1) % lang.words.length].audio,
            },
            {
              challengeId,
              imageSrc: "/dummy.svg",
              correct: false,
              text: lang.words[(vocabIdx + 2) % lang.words.length].foreign,
              audioSrc: lang.words[(vocabIdx + 2) % lang.words.length].audio,
            }
          );
        } 
        //else {
        //   // ASSIST challenge with sentence question
        //   challenges.push({
        //     id: challengeId,
        //     lessonId,
        //     type: "ASSIST",
        //     order: c + 1,
        //     question: word.assistSentence,
        //   });

        //   // Only 1 correct answer option for ASSIST to validate user input
        //   challengeOptions.push({
        //     challengeId,
        //     imageSrc: "/dummy.svg",
        //     correct: true,
        //     text: word.english,
        //     audioSrc: word.audio,
        //   });
        // }

        else{
            // ASSIST challenges with multiple options (1 correct + 2 distractors)
challenges.push({
  id: challengeId,
  lessonId,
  type: "ASSIST",
  order: c + 1,
  question: word.assistSentence,
});

challengeOptions.push(
  {
    challengeId,
    imageSrc: "/dummy.svg",
    correct: true,
    text: word.english,  // Correct English answer
    audioSrc: word.audio,
  },
  {
    challengeId,
    imageSrc: "/dummy.svg",
    correct: false,
    text: lang.words[(vocabIdx + 1) % lang.words.length].english, // Distractor English
    audioSrc: lang.words[(vocabIdx + 1) % lang.words.length].audio,
  },
  {
    challengeId,
    imageSrc: "/dummy.svg",
    correct: false,
    text: lang.words[(vocabIdx + 2) % lang.words.length].english, // Another distractor English
    audioSrc: lang.words[(vocabIdx + 2) % lang.words.length].audio,
  }
);

        }

        challengeId++;
      }
      lessonId++;
    }
    unitId++;
  }
}

async function main() {
  try {
    console.log("Seeding database...");

    await db.delete(schema.challengeProgress);
    await db.delete(schema.challengeOptions);
    await db.delete(schema.challenges);
    await db.delete(schema.lessons);
    await db.delete(schema.units);
    await db.delete(schema.courses);

    await db.insert(schema.courses).values(
      LANGUAGES.map(({ id, name, imageSrc }) => ({
        id,
        title: name,
        imageSrc,
      }))
    );
    await db.insert(schema.units).values(units);
    await db.insert(schema.lessons).values(lessons);
    await db.insert(schema.challenges).values(challenges);
    await db.insert(schema.challengeOptions).values(challengeOptions);

    console.log("Seeding finished successfully!");
  } catch (error) {
    console.error("Failed to seed database:", error);
    throw error;
  }
}

main();
