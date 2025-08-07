function validateBook(req, res, next) {
  const { title, author, genre, price } = req.body;

  // Validate title
  if (typeof title !== "string" || title.trim() === "") {
    return res
      .status(400)
      .json({ message: "Title is required and must be a non-empty string." });
  }

  // Validate author
  if (typeof author !== "string" || author.trim() === "") {
    return res
      .status(400)
      .json({ message: "Author is required and must be a non-empty string." });
  }

  // Validate genre
  if (typeof genre !== "string" || genre.trim() === "") {
    return res
      .status(400)
      .json({ message: "Genre is required and must be a non-empty string." });
  }

  // Validate price
  if (typeof price !== "number" || isNaN(price)) {
    return res
      .status(400)
      .json({ message: "Price is required and must be a valid number." });
  }

  next(); // All validations passed
}

export default validateBook;
