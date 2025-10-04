import { useState } from "react";
import "./App.css";
import RegisterPage from "./Pages/RegisterPage";
import LoginPage from "./Pages/LoginPage";
import { Route, Routes } from "react-router-dom";
import StudentPage from "./Pages/StudentPage";
import Dashboard from "./Pages/Dashboard";
import EventPage from "./Pages/EventPage";
import AddEvent from "./Pages/AddEvent";
import UpdateEvent from "./Pages/UpdateEvent";
import Events from "./Component/Events";
import EventRegisterPage from "./Pages/EventRegisterPage";
import SeeRegister from "./Pages/SeeRegister";
import LandingPage from "./Pages/LandingPage";
import Profile from "./Pages/Profile";
import RegisteredEvent from "./Pages/RegisteredEvent";
import ShowStudent from "./Pages/ShowStudents";
import ConfirmedStudent from "./Pages/ConfirmedStudent";
import ConfirmedEvent from "./Pages/ConfirmedEvent";

// Import Route wrappers
import PrivateRoute from "./Routes/PrivateRoutes";
import PublicRoute from "./Routes/PublicRoutes";

function App() {
  return (
    <Routes>
      {/* Public pages */}
      <Route
        path="/"
        element={
          <PublicRoute>
            <LandingPage />
          </PublicRoute>
        }
      />
      <Route
        path="/regiter"
        element={
          <PublicRoute>
            <RegisterPage />
          </PublicRoute>
        }
      />
      <Route
        path="/Login"
        element={
          <PublicRoute>
            <LoginPage />
          </PublicRoute>
        }
      />

      {/* Protected pages */}
      <Route
        path="/dashboard"
        element={
          <PrivateRoute>
            <Dashboard />
          </PrivateRoute>
        }
      />
      <Route
        path="/student"
        element={
          <PrivateRoute>
            <StudentPage />
          </PrivateRoute>
        }
      />
      <Route
        path="/events"
        element={
          <PrivateRoute>
            <EventPage />
          </PrivateRoute>
        }
      />
      <Route
        path="/addEvent"
        element={
          <PrivateRoute>
            <AddEvent />
          </PrivateRoute>
        }
      />
      <Route
        path="//updateEvent/:eventId"
        element={
          <PrivateRoute>
            <UpdateEvent />
          </PrivateRoute>
        }
      />
      <Route
        path="/event"
        element={
          <PrivateRoute>
            <Events />
          </PrivateRoute>
        }
      />
      <Route
        path="/eventRegitration/:eventId"
        element={
          <PrivateRoute>
            <EventRegisterPage />
          </PrivateRoute>
        }
      />
      <Route
        path="/seeRegister/:eventId"
        element={
          <PrivateRoute>
            <SeeRegister />
          </PrivateRoute>
        }
      />
      <Route
        path="/profile"
        element={
          <PrivateRoute>
            <Profile />
          </PrivateRoute>
        }
      />
      <Route
        path="/registeredEvents"
        element={
          <PrivateRoute>
            <RegisteredEvent />
          </PrivateRoute>
        }
      />
      <Route
        path="/showStudent"
        element={
          <PrivateRoute>
            <ShowStudent />
          </PrivateRoute>
        }
      />
      <Route
        path="/confirmedStudent"
        element={
          <PrivateRoute>
            <ConfirmedStudent />
          </PrivateRoute>
        }
      />
      <Route
        path="/confirmedEvent"
        element={
          <PrivateRoute>
            <ConfirmedEvent />
          </PrivateRoute>
        }
      />
    </Routes>
  );
}

export default App;
