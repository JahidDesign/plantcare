import { createBrowserRouter } from 'react-router-dom';
import App from '../App';

// Public Pages
import Home from '../pages/Home';
import Login from '../pages/Login';
import Signup from '../pages/Signup';
import AllPlants from '../pages/AllPlants';
import SearchResults from '../pages/SearchResults';
import NotFound from '../pages/NotFound';

// Private Pages
import AddPlant from '../pages/AddPlant';
import MyPlants from '../pages/MyPlants';
import PlantDetails from '../pages/PlantDetails';
import AddBlogPost from '../pages/AddBlogPost';
import ViewBlog from'../pages/ViewBlog';
import Profile from '../pages/Profile';

// Route Guard
import PrivateRoute from './PrivateRoute';

export const router = createBrowserRouter([
  {
    path: '/',
    element: <App />,
    children: [
      // Public Routes
      { path: '/', element: <Home /> },
      { path: '/login', element: <Login /> },
      { path: '/signup', element: <Signup /> },
      { path: '/all-plants', element: <AllPlants /> },
      { path: '/search', element: <SearchResults /> },

      // Private Routes (Requires Authentication)
      { path: '/add-plant', element: <PrivateRoute><AddPlant /></PrivateRoute> },
      { path: '/my-plants', element: <PrivateRoute><MyPlants /></PrivateRoute> },
      { path: '/plants/:id', element: <PrivateRoute><PlantDetails /></PrivateRoute> },
      { path: '/add-blog', element: <PrivateRoute><AddBlogPost /></PrivateRoute> },
      { path: '/blogpost/:id', element: <PrivateRoute><ViewBlog /></PrivateRoute> },
      { path: '/profile', element: <PrivateRoute><Profile /></PrivateRoute> },

      // 404 Not Found
      { path: '*', element: <NotFound /> },
    ],
  },
]);
