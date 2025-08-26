import { configureStore } from '@reduxjs/toolkit';
import counterSlice from './user.slice';

const store = configureStore({

    reducer: {
        counter: counterSlice

    }
});

export default store;