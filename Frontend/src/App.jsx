import React from "react";
import FaceExpression from "./Features/Expression/components/FaceExpression";
import { RouterProvider } from "react-router-dom";
import router from "./app.routes";
import "./Features/shared/style/global.scss";
import { AuthProvider } from "./Features/Auth/auth.context";
import { SongContextProvider } from "./Features/Home/song.context.jsx";

const App = () => {
  return (
    <AuthProvider>
      <SongContextProvider>
        <RouterProvider router={router} />
      </SongContextProvider>
    </AuthProvider>
  );
};

export default App;
