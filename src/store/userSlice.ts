import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import { type User, type UsersType } from "@/types/user.types";

const loadUsersFromLocalStorage = (): User[] => {
  try {
    const storedUsers = localStorage.getItem("users");
    return storedUsers ? JSON.parse(storedUsers) : [];
  } catch (error) {
    console.error("Error loading users from localStorage:", error);
    return [];
  }
};

const saveUsersToLocalStorage = (users: User[]): void => {
  try {
    localStorage.setItem("users", JSON.stringify(users));
  } catch (error) {
    console.error("Error saving users to localStorage:", error);
  }
};

const initialState: UsersType = {
  users: [],
  updatingUser: null,
  isResetForm: false,
};

export const userSlice = createSlice({
  name: "users",
  initialState,
  reducers: {
    initializeUsers: (state): void => {
      state.users = loadUsersFromLocalStorage();
    },
    addUser: (state, action: PayloadAction<User>): void => {
      state.users = [...state.users, action.payload];
      saveUsersToLocalStorage(state.users);
    },
    isUpdateUser: (state, action: PayloadAction<string>): void => {
      const updateUser = state.users.find((user) => user.id === action.payload);
      state.updatingUser = updateUser ? updateUser : null;
    },
    updateUser: (state, action: PayloadAction<User>): void => {
      const indexUpdate = state.users.findIndex(
        (user) => user.id === action.payload.id,
      );
      if (indexUpdate !== -1) {
        state.users[indexUpdate] = action.payload;
        saveUsersToLocalStorage(state.users);
      } else {
        console.error("User id not found");
      }
    },
    deleteUser: (state, action: PayloadAction<string>): void => {
      state.users = state.users.filter((user) => user.id !== action.payload);
      saveUsersToLocalStorage(state.users);
    },
    deleteAllUser: (state): void => {
      state.users = [];
      localStorage.removeItem("users");
    },
    resetForm: (state): void => {
      state.updatingUser = null;
      //   state.isResetForm = true;
    },
    resetFormHandler: (state): void => {
      state.isResetForm = false;
    },
  },
});

export const {
  initializeUsers,
  addUser,
  isUpdateUser,
  updateUser,
  deleteUser,
  deleteAllUser,
  resetForm,
  resetFormHandler,
} = userSlice.actions;
export default userSlice.reducer;
