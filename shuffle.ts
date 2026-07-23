import fs from 'fs';
import { ASSESSMENT_QUESTIONS } from './src/data/assessment.ts';

function shuffle(array) {
  let currentIndex = array.length,  randomIndex;
  let newArray = [...array];

  // While there remain elements to shuffle.
  while (currentIndex != 0) {
    // Pick a remaining element.
    randomIndex = Math.floor(Math.random() * currentIndex);
    currentIndex--;

    // And swap it with the current element.
    [newArray[currentIndex], newArray[randomIndex]] = [
      newArray[randomIndex], newArray[currentIndex]];
  }

  return newArray;
}

const newQuestions = ASSESSMENT_QUESTIONS.map(q => {
  const correctOptionText = q.options[q.correctIndex];
  const shuffledOptions = shuffle(q.options);
  const newCorrectIndex = shuffledOptions.indexOf(correctOptionText);
  return {
    ...q,
    options: shuffledOptions,
    correctIndex: newCorrectIndex
  };
});

let output = `import { QuizQuestion } from '../types';

export const ASSESSMENT_QUESTIONS: QuizQuestion[] = ${JSON.stringify(newQuestions, null, 2)};
`;

fs.writeFileSync('src/data/assessment.ts', output);
console.log("Shuffled options!");
