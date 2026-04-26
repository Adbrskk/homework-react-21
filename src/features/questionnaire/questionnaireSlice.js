import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  questions: [
    { id: 1, text: 'Question 1?', options: ['Option 1', 'Option 2'], correct: 'Option 1' },
    { id: 2, text: 'Question 2?', options: ['Option 1', 'Option 2'], correct: 'Option 2' },
    { id: 3, text: 'Question 3?', options: ['Option 1', 'Option 2'], correct: 'Option 1' },
    { id: 4, text: 'Question 4?', options: ['Option 1', 'Option 2'], correct: 'Option 1' },
    { id: 5, text: 'Question 5?', options: ['Option 1', 'Option 2'], correct: 'Option 2' },
  ],
  answers: {},
  score: null,
};

const questionnaireSlice = createSlice({
  name: 'questionnaire',
  initialState,
  reducers: {
    answerQuestion: (state, action) => {
      const { questionId, answer } = action.payload;
      state.answers[questionId] = answer;
    },
    submitAnswers: (state) => {
      state.score = state.questions.reduce((total, question) => {
        return total + (state.answers[question.id] === question.correct ? 1 : 0);
      }, 0);
    },
  },
});

export const { answerQuestion, submitAnswers } = questionnaireSlice.actions;
export default questionnaireSlice.reducer;