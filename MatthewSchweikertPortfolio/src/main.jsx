import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import Root from './routes/root.jsx'
import { Provider } from "./components/ui/provider"
import {
  createBrowserRouter,
  RouterProvider,
  Navigate,
} from "react-router-dom";
import Home from './routes/home.jsx';
import Works from './routes/works.jsx';
import Project1 from './routes/project1.jsx';

const router = createBrowserRouter([
  {
    path: "/",
    element: <Root/>,
    children: [
      {
        index: true,
        element: <Navigate to="/home" replace />,
      },
      {
        path: "home",
        element: <Home />,
      },
      {
        path: "works",
        element: <Works />
      },
      {
        path: "project1",
        element: <Project1 />
      },
      {
        path: "*",
        element: <Navigate to="/home" replace />,
      }, 
    ],
  },
]);

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <Provider>
      <RouterProvider router={router}/>
    </Provider>
  </StrictMode>,
)
