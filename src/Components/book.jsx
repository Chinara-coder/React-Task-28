import React from "react";
import BookAuthor from "./Bookauthor.jsx";
import BookName from "./Bookname.jsx";
import BookPrice from "./Bookprice.jsx";

function Book() {
  return (
    <>
      <BookAuthor />
      <BookName/>
      <BookPrice />
    </>
  );
}

export default Book;
