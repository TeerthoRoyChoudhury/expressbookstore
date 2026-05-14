const authorTable = require("../models/author.model");
const bookTable = require("../models/book.model");
const db = require("../src/index");
const { eq } = require("drizzle-orm");

exports.getAllAuthor = async (req, res) => {
  try {
    const author = await db.select().from(authorTable);
    return res.json(author);
  } catch (error) {
    return res.json({
      message: "Unbale to fetch the authors",
      error: error.message,
    });
  }
};

exports.getAuthorById = async (req, res) => {
  try {
    const id = req.params.id;
    if (!id) {
      return res.status(404).json({ message: "Invalid Id/Id not given" });
    }
    const author = await db
      .select()
      .from(authorTable)
      .where(eq(authorTable.id, id));
    if (!author) {
      return res.status(404).json({ message: `No such author found` });
    }
    return res.json(author[0]);
  } catch (error) {
    res.status(500).json({ message: "Internal problen", error: error.message });
  }
};

exports.addAuthor = async (req, res) => {
  try {
    const { firstName, lastName, email } = req.body;
    if (!firstName || !lastName || !email) {
      return res.status(404).json({ message: "Incomplete details" });
    }
    await db.insert(authorTable).values({
      firstName,
      lastName,
      email,
    });
    return res.json({ message: "Successsfully added the details" });
  } catch (error) {
    return res.status(404).json({
      message: "Unbale to add the details",
      error: error.message,
    });
  }
};

exports.AuthorsBooks = async (req, res) => {
  try {
    const id = req.params.id;
    const books = await db
      .select()
      .from(bookTable)
      .where(eq(bookTable.authorId, id));
    if (!books) {
      return res.status(404).json(`Invalid Author Id`);
    }
    res.json(books);
  } catch (error) {
    return res
      .status(404)
      .json({ message: `Invalid request`, error: error.message });
  }
};
