import express from "express";

import {
  getUsers,
  addUser,
  deleteUser,
  searchUser,
} from "../controllers/userController.js";

import addCreatedDate from "../middleware/addCreatedDate.js";

const router = express.Router();

router.get("/", getUsers);

router.post("/", addCreatedDate, addUser);

router.delete("/:id", deleteUser);

router.get("/search", searchUser);

export default router;
