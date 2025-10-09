import React from 'react';
import './App.css';
import { BrowserRouter } from 'react-router-dom';
import { Routes, Route } from "react-router-dom";
import PrivateRoute from "./components/core/Auth/PrivateRoute";
import Dashboard from "./pages/Dashboard";
import BuildingPage from "./pages/Admin/BuildingPage";

function App() {
  return (
    <div className="App">
      
      <header className="App-header">
        <h1>Welcome to the TimeTable Maker</h1>
      </header>
      <p>This is the main application component.</p>
      <main className="p-4">
      <Routes>
        <Route 
        element={<PrivateRoute> <Dashboard /> </PrivateRoute>} >
        <Route path="/buildings" element={<BuildingPage />} />
        </Route>
        <Route path="*" element={<div>Page Not Found</div>} >
        </Route>
      </Routes>
      </main>


    </div>
  );
}

export default App;
