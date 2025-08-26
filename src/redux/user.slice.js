import { createSlice } from "@reduxjs/toolkit";


const countSlice = createSlice({

    name: 'counter',
    initialState: {
        count: 0,
        hello: [1, 2, 3, 4, 5, 6]
    },
    reducers: {
        increaseCount(state, action) {
            state.count = action.payload;
        },
        resetCount(state, action) {
            state.count = action.payload;
        },
        decreaseCount(state, action) {
            state.count = action.payload;
        }
    }
});

export const { increaseCount, resetCount, decreaseCount } = countSlice.actions

export default countSlice.reducer