/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from "react";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import Onboarding from "./pages/Onboarding";
import Dashboard from "./pages/Dashboard";
import CodeChallenge from "./pages/CodeChallenge";
import BackendGuide from "./pages/BackendGuide";

export default function App() {
  return (
    <BrowserRouter>
      {/* 
        The app is constrained to RTL strictly.
        Dark mode is handled inside individual pages for absolute control as requested.
      */}
      <div className="min-h-screen bg-slate-950 text-white" dir="rtl">
        <Routes>
          <Route path="/" element={<Navigate to="/onboarding" replace />} />
          <Route path="/onboarding" element={<Onboarding />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/challenge/:id" element={<CodeChallenge />} />
          <Route path="/guide/:id" element={<BackendGuide />} />
        </Routes>
      </div>
    </BrowserRouter>
  );
}


