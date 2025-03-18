"use client";

import React from "react";
import { TodoList } from "../components/TodoList";

export default function Page() {
  return (
    <div className="container mx-auto py-8">
      <TodoList />
    </div>
  );
}
