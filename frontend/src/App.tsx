import { QueryClientProvider } from "@tanstack/react-query";
import { useState } from "react";
import { BrowserRouter, Route, Routes } from "react-router";
import { qc } from "./lib/query-client";
import { PostsPage } from "./pages/posts";
import { UsersPage } from "./pages/users";

function App() {
  const [queryClient] = useState(() => qc);
  return (
    <div className="p-4 lg:w-[856px] mx-auto lg:p-10 mt-32 font-Inter">
      <QueryClientProvider client={queryClient}>
        <BrowserRouter>
          <Routes>
            <Route path="/" element={<UsersPage />} />
            <Route path="/users/:userId/posts" element={<PostsPage />} />
          </Routes>
        </BrowserRouter>
      </QueryClientProvider>
    </div>
  );
}

export default App;
