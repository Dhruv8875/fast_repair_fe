import { configureStore } from "@reduxjs/toolkit";
import user from "../redux/Slice/User/user";

export const store = configureStore({
  reducer: {
    auth: user,
  },
});
