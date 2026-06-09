"use client";

import { useState } from "react";

type Book = {
  id: number;
  title: string;
  author: string;
  category: string;
};

export default function Home() {
  const [books, setBooks] = useState<Book[]>([
    {
      id: 1,
      title: "Atomic Habits",
      author: "James Clear",
      category: "Self Help",
    },
    {
      id: 2,
      title: "The Alchemist",
      author: "Paulo Coelho",
      category: "Fiction",
    },
    {
      id: 3,
      title: "Deep Work",
      author: "Cal Newport",
      category: "Productivity",
    },
  ]);

  const [title, setTitle] = useState("");
  const [author, setAuthor] = useState("");
  const [category, setCategory] = useState("");

  const categories = [...new Set(books.map((book) => book.category))];

  const addBook = () => {
    if (!title.trim() || !author.trim() || !category.trim()) return;

    const newBook: Book = {
      id: Date.now(),
      title,
      author,
      category,
    };

    setBooks((prev) => [...prev, newBook]);

    setTitle("");
    setAuthor("");
    setCategory("");
  };

  const deleteBook = (id: number) => {
    setBooks((prev) => prev.filter((book) => book.id !== id));
  };

  return (
    <main className="min-h-screen bg-gray-100 p-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-gray-800">
            📚 Book Tracker
          </h1>
          <p className="text-gray-600 mt-2">
            Manage and organize your books by category
          </p>
        </div>

        {/* Stats Card */}
        <div className="bg-blue-600 text-white rounded-2xl p-6 mb-8 shadow-lg">
          <h2 className="text-xl font-semibold">Total Books</h2>
          <p className="text-4xl font-bold mt-2">{books.length}</p>
        </div>

        {/* Add Book Form */}
        <div className="bg-white rounded-2xl shadow-md p-6 mb-10">
          <h2 className="text-2xl font-semibold mb-4">Add New Book</h2>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <input
              type="text"
              placeholder="Book Title"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="border border-gray-300 rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />

            <input
              type="text"
              placeholder="Author"
              value={author}
              onChange={(e) => setAuthor(e.target.value)}
              className="border border-gray-300 rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />

            <input
              type="text"
              placeholder="Category"
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className="border border-gray-300 rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />

            <button
              onClick={addBook}
              className="bg-green-600 text-white rounded-lg px-6 py-3 font-semibold hover:bg-green-700 transition"
            >
              Add Book
            </button>
          </div>
        </div>

        {/* Books by Category */}
        <div className="space-y-10">
          {categories.map((cat) => (
            <div key={cat}>
              <h2 className="text-2xl font-bold text-gray-800 mb-4">
                {cat}
              </h2>

              <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
                {books
                  .filter((book) => book.category === cat)
                  .map((book) => (
                    <div
                      key={book.id}
                      className="bg-white border rounded-2xl p-6 shadow-sm hover:shadow-lg transition"
                    >
                      <div className="flex justify-between items-start">
                        <div>
                          <h3 className="text-lg font-bold text-gray-800">
                            {book.title}
                          </h3>

                          <p className="text-gray-500 mt-1">
                            {book.author}
                          </p>

                          <span className="inline-block mt-3 bg-blue-100 text-blue-700 px-3 py-1 rounded-full text-sm">
                            {book.category}
                          </span>
                        </div>

                        <button
                          onClick={() => deleteBook(book.id)}
                          className="bg-red-500 text-white px-3 py-2 rounded-lg hover:bg-red-600 transition"
                        >
                          Delete
                        </button>
                      </div>
                    </div>
                  ))}
              </div>
            </div>
          ))}
        </div>

        {books.length === 0 && (
          <div className="bg-white rounded-2xl p-10 text-center shadow-md">
            <h2 className="text-2xl font-semibold text-gray-700">
              No Books Available
            </h2>
            <p className="text-gray-500 mt-2">
              Add your first book using the form above.
            </p>
          </div>
        )}
      </div>
    </main>
  );
}