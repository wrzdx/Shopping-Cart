import { createBrowserRouter, RouterProvider } from "react-router"
import App from "./App"
import Home from "./components/home/Home"
import Equipment from "./components/equipment/Equipment"
import Item  from "./components/item/Item"
import ErrorPage from "./components/error/Error"

const routes = [
  {
    path: "/",
    element: <App />,
    children: [
      {
        element: <Home />,
        index: true,
      },
      {
        path: "equipment",
        children: [
          { index: true, element: <Equipment /> },
          { path: ":item", element: <Item /> },
        ],
      },
      {
        path: "*",
        element: <ErrorPage />,
      },
    ],
  },
]

export default function Router() {
  const router = createBrowserRouter(routes)

  return <RouterProvider router={router} />
}
