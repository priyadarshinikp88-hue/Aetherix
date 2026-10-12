import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";

import ExploreServices from "./pages/ExploreServices";
import Login from "./login";
import Register from "./register";
import Home from "./home";
import ForgotPassword from "./forgotpassword";
import PhoneLogin from "./PhoneLogin";
import Forecast from "./components/forecast";
import Dashboard from "./components/dashboard";
import Alerts from "./components/alerts";
import WeatherMap from "./components/weathermap";
import About from "./pages/About";
import Profile from "./pages/Profile";
import WeatherSearch from "./pages/WeatherSearch";

function App() {
  return (
    <BrowserRouter>
      <Routes>

        <Route
          path="/weather-search"
          element={<WeatherSearch />}
        />

        <Route
          path="/"
          element={<Home />}
        />

        <Route
          path="/home"
          element={<Navigate to="/" replace />}
        />

        <Route
          path="/login"
          element={<Login />}
        />

        <Route
          path="/register"
          element={<Register />}
        />

        {/* Forgot + Reset Password use the same component */}
        <Route
          path="/forgotpassword"
          element={<ForgotPassword />}
        />

        {/* Link received through password-reset email */}
        <Route
          path="/reset-password/:token"
          element={<ForgotPassword />}
        />

        <Route
          path="/phone-login"
          element={<PhoneLogin />}
        />

        <Route
          path="/profile"
          element={<Profile />}
        />

        <Route
          path="/about"
          element={<About />}
        />

        <Route
          path="/explore-services"
          element={<ExploreServices />}
        />

        <Route
          path="/dashboard"
          element={<Dashboard />}
        />

        <Route
          path="/forecast"
          element={<Forecast />}
        />

        <Route
          path="/alerts"
          element={<Alerts />}
        />

        <Route
          path="/map"
          element={<WeatherMap />}
        />

      </Routes>
    </BrowserRouter>
  );
}

export default App;