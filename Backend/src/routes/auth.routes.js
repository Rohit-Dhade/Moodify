const express = require("express");
const {
  registerUserController,
  loginUserController,
  GetmeController,
  logoutUserController
} = require("../Controller/auth.controller");
const identifyUser = require("../middlewares/auth.middleware");

const AuthRouter = express.Router();

AuthRouter.post("/register", registerUserController);
AuthRouter.post("/login", loginUserController);
AuthRouter.get("/get-me", identifyUser, GetmeController);

AuthRouter.get("/logout", logoutUserController);

module.exports = AuthRouter;
