

import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";

import api from "../api/axios";

import { Task } from "../types";

interface TaskState {
  tasks: Task[];
  loading: boolean;
  error: string | null;
}

const initialState: TaskState = {
  tasks: [],
  loading: false,
  error: null
};

export const fetchTasks = createAsyncThunk("tasks/fetch", async (params: any, { rejectWithValue }) => {
  
  try {
    const res = await api.get("/tasks", { params });
    return res.data as Task[];
  } 
  
  catch (err: any) {
    return rejectWithValue(err.response?.data?.message || "Failed to load tasks");
  }
});

export const createTask = createAsyncThunk("tasks/create", async (formData: FormData, { rejectWithValue }) => {
  
  try {
    const res = await api.post("/tasks", formData, { headers: { "Content-Type": "multipart/form-data" } });
    return res.data as Task;
  } 
  
  catch (err: any) {
    return rejectWithValue(err.response?.data?.message || "Failed to create task");
  }
});

export const updateTask = createAsyncThunk(
  "tasks/update",
  
  async ({ id, formData }: { id: string; formData: FormData }, { rejectWithValue }) => {
    
    try {
      const res = await api.put(`/tasks/${id}`, formData, { headers: { "Content-Type": "multipart/form-data" } });
      return res.data as Task;
    } 
    
    catch (err: any) {
      return rejectWithValue(err.response?.data?.message || "Failed to update task");
    }
  }
);

export const deleteTask = createAsyncThunk("tasks/delete", async (id: string, { rejectWithValue }) => {
  
  try {
    await api.delete(`/tasks/${id}`);
    return id;
  } 
  
  catch (err: any) {
    return rejectWithValue(err.response?.data?.message || "Failed to delete task");
  }
});

const taskSlice = createSlice({
  name: "tasks",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchTasks.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchTasks.fulfilled, (state, action) => {
        state.loading = false;
        state.tasks = action.payload;
      })
      .addCase(fetchTasks.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      })
      .addCase(createTask.fulfilled, (state, action) => {
        state.tasks.unshift(action.payload);
      })
      .addCase(updateTask.fulfilled, (state, action) => {
        const index = state.tasks.findIndex((t) => t.id === action.payload.id);
        if (index !== -1) state.tasks[index] = action.payload;
      })
      .addCase(deleteTask.fulfilled, (state, action) => {
        state.tasks = state.tasks.filter((t) => t.id !== action.payload);
      });
  }

  
});

export default taskSlice.reducer;
