import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  value: 0,
};

export const resultSlice = createSlice({
  name: "result",
  initialState,
  reducers: {
    add: (state, action) => {
      const { firstNumber, secondNumber } = action.payload;
      state.value = Number(firstNumber) + Number(secondNumber);
    },
    sub: (state, action) => {
      const { firstNumber, secondNumber } = action.payload;
      state.value = Number(firstNumber) - Number(secondNumber);
    },
    mult: (state, action) => {
      const { firstNumber, secondNumber } = action.payload;
      state.value = Number(firstNumber) * Number(secondNumber);
    },
    div: (state, action) => {
      const { firstNumber, secondNumber } = action.payload;
      state.value =
        Number(secondNumber) !== 0
          ? Number(firstNumber) / Number(secondNumber)
          : "Error (÷0)";
    },
    clear: (state) => {
      state.value = 0;
    },
  },
});

// Action creators are generated for each case reducer function
export const { add, sub, mult, div, clear } = resultSlice.actions;
export default resultSlice.reducer;
