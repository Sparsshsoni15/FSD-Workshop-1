const express = require("express");
const fs = require("fs");
const path = require("path");

const app = express();
const booksFilePath = path.join(__dirname, "data", "books.json");
const bookData = JSON.parse(fs.readFileSync(booksFilePath, "utf-8"));

app.use(express.json());

app.get("/api/v1/books", (req, res) => {
    try {
        res.status(200).json({
            status: "success",
            data: {
                books: bookData,
            },
        });
    } catch (error) {
        res.status(500).json({
            status: "fail",
            message: "Internal Server Error",
            reason: error.message,
        });
    }
});

app.get("/api/v1/books/:id", (req, res) => {
    try {
        const book = bookData.find((book) => book.id === Number(req.params.id));

        if (!book) {
            return res.status(404).json({
                status: "fail",
                message: `No book found for id ${req.params.id}.`,
            });
        }

        res.status(200).json({
            status: "success",
            data: {
                book,
            },
        });
    } catch (error) {
        res.status(500).json({
            status: "fail",
            message: "Internal Server Error",
            reason: error.message,
        });
    }
});

app.post("/api/v1/books", async (req, res) => {
    try {
        const newBook = req.body;
        bookData.push(newBook);

        await fs.promises.writeFile(
            booksFilePath,
            JSON.stringify(bookData, null, 2)
        );

        res.status(201).json({
            status: "success",
            data: {
                book: newBook,
            },
        });
    } catch (error) {
        res.status(500).json({
            status: "fail",
            message: "Internal Server Error",
            reason: error.message,
        });
    }
});

app.patch("/api/v1/books/:id", async (req, res) => {
    try {
        const id = Number(req.params.id);
        const bookIndex = bookData.findIndex((book) => book.id === id);

        if (bookIndex === -1) {
            return res.status(404).json({
                status: "fail",
                message: `No book found for id ${req.params.id}.`,
            });
        }

        bookData[bookIndex] = Object.assign(bookData[bookIndex], req.body);

        await fs.promises.writeFile(
            booksFilePath,
            JSON.stringify(bookData, null, 2)
        );

        res.status(200).json({
            status: "success",
            data: {
                book: bookData[bookIndex],
            },
        });
    } catch (error) {
        res.status(500).json({
            status: "fail",
            message: "Internal Server Error",
            reason: error.message,
        });
    }
});

app.listen(8000, () => {
    console.log("server is running...");
});
