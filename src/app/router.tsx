import { createBrowserRouter } from "react-router-dom";
import { HomePage } from "../pages/HomePage/HomePage";
import { TripPage } from "../pages/TripPage/TripPage";
import { NotFoundPage } from "../pages/NotFoundPage/NotFoundPage";

export const router = createBrowserRouter([
  { path: "/", element: <HomePage /> },
  { path: "/trip/:slug", element: <TripPage /> },
  { path: "*", element: <NotFoundPage /> },
]);
