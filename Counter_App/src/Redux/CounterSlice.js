import { createSlice } from "@reduxjs/toolkit";

const CounterSlice = createSlice({
   name : 'Counter',
   initialState : {
     value : 0
   },
   reducers : {
      Increment : (state) => { state.value += 1},
      Decrement : (state) => { state.value -= 1},
      IncrementByValue : (state, action) => {state.value += action.payload},
      Reset : (state) => {state.value = 0},
   }
});

export const {Increment, Decrement, IncrementByValue, Reset} = CounterSlice.actions;
export default CounterSlice.reducer ;