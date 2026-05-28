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
import Project2 from './routes/project2.jsx';
import Project3 from './routes/project3.jsx';
import Education from './routes/education.jsx';
import Experience from './routes/experience.jsx';
import About from './routes/about.jsx';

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
        path: "project2",
        element: <Project2 />
      },
      {
        path: "project3",
        element: <Project3 />
      },
      {
        path: "education",
        element: <Education />
      },
      {
        path: "experience",
        element: <Experience />
      },
      {
        path: "about",
        element: <About />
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
