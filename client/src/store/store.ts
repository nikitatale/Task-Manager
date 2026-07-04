
import { configureStore } from "@reduxjs/toolkit";

import authReducer from "./authSlice";

import taskReducer from "./taskSlice";

import employeeReducer from "./employeeSlice";

export const store = configureStore({

  reducer: {
    auth: authReducer,
    tasks: taskReducer,
    employees: employeeReducer
  }
});

export type RootState = ReturnType<typeof store.getState>;

export type AppDispatch = typeof store.dispatch;
