import { createBrowserRouter, RouterProvider } from "react-router";
import App from "./App";

const routes = [
  {
    path: "/",
    element: <App />,
    // errorElement: <ErrorPage />,
  },
];

export default function Router() {
  const router = createBrowserRouter(routes);

  return <RouterProvider router={router} />;
}
