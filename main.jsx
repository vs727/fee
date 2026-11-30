import { lazy, StrictMode, Suspense } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import "./index.css";
import { Session } from "./Session.jsx";

import { SignIn } from "./SignIn";
import { SignUp } from "./SignUp";

// import { AddForm } from "./AddForm";
// import { UpdateForm } from "./UpdateForm";

const Home = lazy(() => import("./Home"));

const Students = lazy(() => import("./App.jsx"));

import { Protected } from "./Protected";

import { App } from "./App.jsx";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <Router>
      {/* initialize session */}
      <Session />
      <ToastContainer
        position="top-left"
        theme="colored"
        hideProgressBar={true}
        autoClose={2500}
      />
      <Suspense fallback={<p>Loading…</p>}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/signin" element={<SignIn />} />
          <Route path="/signup" element={<SignUp />} />
          <Route element={<Protected />}>
            <Route path="/dashboard" element={<App />} />
            {/* <Route path="/add" element={<AddForm />} /> */}
            {/* <Route path="/update/:id" element={<UpdateForm />} /> */}
          </Route>
          <Route path="/logout" element={<Home />} />
        </Routes>
      </Suspense>
    </Router>
  </StrictMode>,
);
