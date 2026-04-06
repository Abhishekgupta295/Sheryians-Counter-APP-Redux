import { configureStore } from "@reduxjs/toolkit";
import CounterSlice from "./CounterSlice";

const OurStore = configureStore({
    reducer : {
        Counter : CounterSlice,
    }
})

export default OurStore;