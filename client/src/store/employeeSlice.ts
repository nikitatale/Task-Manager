

import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";

import api from "../api/axios";

import { Employee } from "../types";

interface EmployeeState {
  employees: Employee[];
  total: number;
  pages: number;
  page: number;
  loading: boolean;
  error: string | null;
}


const initialState: EmployeeState = {
  employees: [],
  total: 0,
  pages: 1,
  page: 1,
  loading: false,
  error: null
};


export const fetchEmployees = createAsyncThunk("employees/fetch", async (params: any, { rejectWithValue }) => {


  try {
    const res = await api.get("/employees", { params });
    return res.data;
  } catch (err: any) {
    return rejectWithValue(err.response?.data?.message || "Failed to load employees");
  }
});


export const createEmployee = createAsyncThunk("employees/create", async (data: any, { rejectWithValue }) => {


  try {
    const res = await api.post("/employees", data);
    return res.data;
  } 
  
  
  catch (err: any) {
    return rejectWithValue(err.response?.data?.message || "Failed to create employee");
  }
});

export const updateEmployee = createAsyncThunk(
  "employees/update",
  async ({ id, data }: { id: string; data: any }, { rejectWithValue }) => {
  
  
    try {
      const res = await api.put(`/employees/${id}`, data);
      return res.data;
    }
    
    catch (err: any) {
      return rejectWithValue(err.response?.data?.message || "Failed to update employee");
    }
  }
);

export const deleteEmployee = createAsyncThunk("employees/delete", async (id: string, { rejectWithValue }) => {
  
  try {
    await api.delete(`/employees/${id}`);
    return id;
  } 
  
  
  catch (err: any) {
    return rejectWithValue(err.response?.data?.message || "Failed to delete employee");
  }
});

const employeeSlice = createSlice({
  name: "employees",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchEmployees.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchEmployees.fulfilled, (state, action) => {
        state.loading = false;
        state.employees = action.payload.employees;
        state.total = action.payload.total;
        state.pages = action.payload.pages;
        state.page = action.payload.page;
      })
      .addCase(fetchEmployees.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      })
      .addCase(deleteEmployee.fulfilled, (state, action) => {
        state.employees = state.employees.filter((e) => e.id !== action.payload);
      });
  }
});

export default employeeSlice.reducer;
