"use client";

import { useEffect } from "react";
import { Provider } from "react-redux";
import { store } from "./store";
import { initializeUsers } from "./userSlice";

export default function StoreProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  useEffect(() => {
    // Load users from localStorage on client-side mount
    store.dispatch(initializeUsers());
  }, []);

  return <Provider store={store}>{children}</Provider>;
}
