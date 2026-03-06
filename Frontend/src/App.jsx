import React from "react";
import FaceExpression from "./Features/Expression/components/FaceExpression";
import { RouterProvider } from "react-router-dom";
import router from "./app.routes";
import "./Features/shared/style/global.scss";
import { AuthProvider } from "./Features/Auth/auth.context";

const App = () => {
  return (
    <AuthProvider>
      <RouterProvider router={router} />
    </AuthProvider>
  );
};

export default App;
