const bookTable = require("../models/book.model");
const authorTable = require("../models/author.model");
const db = require("../src/index");
const { eq, sql } = require("drizzle-orm");

exports.getAllBooks = async (req, res) => {
  const search = req.query.search;
  if (search) {
    const book = await db
      .select()
      .from(bookTable)
      .where(
        sql`to_tsvector('english', ${bookTable.title}) @@ to_tsquery('english', ${search})`,
      );
    return res.json(book);
  }
  const books = await db.select().from(bookTable);
  return res.json(books);
};

exports.getBookById = async (req, res) => {
  try {
    const id = req.params.id;
    const book = await db
      .select()
      .from(bookTable)
      .where(eq(bookTable.id, id))
      .leftJoin(authorTable, eq(authorTable.id, bookTable.authorId));
    return res.json(book);
  } catch (error) {
    res.status(404).json({
      message: `No such book with ${id} in the directory`,
      errorMessage: error.message,
    });
  }
};

exports.addBook = async (req, res) => {
  const { title, description, authorId } = req.body;
  if (!title || title === "")
    return res.status(400).json({ message: "No title given" });
  if (!description || description === "")
    return res.status(400).json({ message: "No description given" });
  if (!authorId || authorId === "")
    return res.status(400).json({ message: "No authorId given" });

  const [result] = await db
    .insert(bookTable)
    .values({
      title,
      description,
      authorId,
    })
    .returning({
      id: bookTable.id,
    });

  return res
    .status(201)
    .json({ message: "Book created successfully", id: result.id });
};

exports.deleteBook = async (req, res) => {
  try {
    const id = req.params.id;
    await db.delete(bookTable).where(eq(bookTable.id, id));
    res.status(201).json({ message: "successfully deleted " });
  } catch (error) {
    res.status(404).json({
      message: `Unable to delete the record`,
      error: error.message,
    });
  }
};
