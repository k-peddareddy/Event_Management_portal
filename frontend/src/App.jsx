import React from 'react'
import Register from './pages/Register'
import Login from './pages/Login'
import Home from './pages/Home'
import Dashboard from './pages/Dashboard'
import Profile from './pages/Profile'
import EditProfile from './pages/EditProfile'
import ChangePassword from './pages/ChangePassword';
import CreateEvent from "./pages/CreateEvent";
import Events from "./pages/Events";
import EventDetails from "./pages/EventDetails";
import MyEvents from "./pages/MyEvents";
import EditEvent from "./pages/EditEvent";
import RegisterEvent from "./pages/RegisterEvent";
import EventRegistrations from "./pages/EventRegistrations";
import RegisteredEvents from "./pages/RegisteredEvents";

import { BrowserRouter, Routes, Route } from 'react-router-dom'

import Layout from './components/Layout'
import ProtectedRoute from './components/ProtectedRoute'

const App = () => {
  return (
    <div>
      <BrowserRouter>
        <Routes>

          <Route path='/' element={<Layout />}>

            <Route index element={<Home />} />

            <Route
              path='/dashboard'
              element={
                <ProtectedRoute>
                  <Dashboard />
                </ProtectedRoute>
              }
            />

            <Route
              path='/profile'
              element={
                <ProtectedRoute>
                  <Profile />
                </ProtectedRoute>
              }
            />

            <Route
              path='/edit-profile'
              element={
                <ProtectedRoute>
                  <EditProfile />
                </ProtectedRoute>
              }
            />
            <Route
              path='/change-password'
              element={
                <ProtectedRoute>
                  <ChangePassword />
                </ProtectedRoute>
              }
            />
            <Route
              path="/create-event"
              element={
                  <ProtectedRoute>
                      <CreateEvent />
                  </ProtectedRoute>
              }
          />
          <Route
            path="/events"
            element={
                <ProtectedRoute>
                    <Events />
                </ProtectedRoute>
            }
        />
        <Route
            path="/events/:id"
            element={
                <ProtectedRoute>
                    <EventDetails />
                </ProtectedRoute>
            }
        />
            <Route
                path="/my-events"
                element={
                    <ProtectedRoute>
                        <MyEvents />
                    </ProtectedRoute>
                }
            />

            <Route
                path="/edit-event/:id"
                element={
                    <ProtectedRoute>
                        <EditEvent />
                    </ProtectedRoute>
                }
            />
            <Route
                path="/register-event/:id"
                element={
                    <ProtectedRoute>
                        <RegisterEvent />
                    </ProtectedRoute>
                }
            />
            <Route
                path="/event-registrations/:id"
                element={
                    <ProtectedRoute>
                        <EventRegistrations />
                    </ProtectedRoute>
                }
            />
            <Route
                path="/registered-events"
                element={
                    <ProtectedRoute>
                        <RegisteredEvents />
                    </ProtectedRoute>
                }
            />
            <Route path='/login' element={<Login />} />

            <Route path='/register' element={<Register />} />

          </Route>

        </Routes>
      </BrowserRouter>
    </div>
  )
}

export default App