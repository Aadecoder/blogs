import React, { Suspense, lazy } from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import App from "./App.jsx";

const HomePage = lazy(() => import("./pages/HomePage.jsx"));
const BlogPostPage = lazy(() => import("./pages/BlogPostPage.jsx"));
const SearchPage = lazy(() => import("./pages/SearchPage.jsx"));
const TagsPage = lazy(() => import("./pages/TagsPage.jsx"));
const AboutPage = lazy(() => import("./pages/AboutPage.jsx"));
const NotFoundPage = lazy(() => import("./pages/NotFoundPage.jsx"));

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <BrowserRouter basename="/blogs">
      <App>
        <Suspense
          fallback={
            <div className="mx-auto max-w-5xl px-4 py-16 text-sm text-zinc-500 dark:text-zinc-400">
              booting route...
            </div>
          }
        >
          <Routes>
            <Route index element={<HomePage />} />
            <Route path="post/:slug" element={<BlogPostPage />} />
            <Route path="search" element={<SearchPage />} />
            <Route path="tags" element={<TagsPage />} />
            <Route path="tags/:tag" element={<TagsPage />} />
            <Route path="about" element={<AboutPage />} />
            <Route path="*" element={<NotFoundPage />} />
          </Routes>
        </Suspense>
      </App>
    </BrowserRouter>
  </React.StrictMode>
);
