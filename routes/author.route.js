const express = require("express");
const router = express.Router();
const authorController = require("../controller/author.controller");

router.get("/", authorController.getAllAuthor);

router.get("/:id", authorController.getAuthorById);

router.post("/", authorController.addAuthor);

router.get("/:id/books", authorController.AuthorsBooks);

module.exports = router;
