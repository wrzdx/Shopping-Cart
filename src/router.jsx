import { createBrowserRouter, RouterProvider } from "react-router"
import App from "./App"
import Home from "./components/home/Home"
import Equipment from "./components/equipment/Equipment"
import AboutUs from "./components/aboutUs/AboutUs"
import Item from "./components/item/Item"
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
        path: "about-us",
        element: <AboutUs />,
      },
      {
        path: "*",
        element: <ErrorPage />,
      },
    ],
  },
]

export default function Router() {
  const router = createBrowserRouter(routes, {
    basename: "/Shopping-Cart",
  })

  return <RouterProvider router={router} />
}
