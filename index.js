require("dotenv/config");
const express = require("express");

const bookRouter = require("./routes/book.routes");
const authorRouter = require("./routes/author.route");
const { loggerMiddleware } = require("./middleware/logger");
const app = express();

// Middleware (Plugins):
app.use(express.json());
app.use(loggerMiddleware);
app.use("/books", bookRouter);
app.use("/author", authorRouter);
app.listen(8000, () => {
  console.log("Port running in port no. 8000");
});
