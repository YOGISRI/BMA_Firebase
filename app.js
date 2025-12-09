// Firebase is already initialized in firebase.js
// So we only need to get Firestore like this:

const db = firebase.firestore();

// Reference to books collection
const booksRef = db.collection("books");

const bookForm = document.getElementById("bookForm");
const bookContainer = document.getElementById("bookContainer");

// ADD BOOK
bookForm.addEventListener("submit", async (e) => {
    e.preventDefault();

    let newBook = {
        title: title.value,
        author: author.value,
        price: Number(price.value),
        coverImageURL: image.value
    };

    await booksRef.add(newBook);
    bookForm.reset();
});

// REALTIME FETCH
booksRef.onSnapshot((snapshot) => {
    bookContainer.innerHTML = "";

    snapshot.forEach((doc) => {
        const book = doc.data();
        const id = doc.id;

        let card = document.createElement("div");
        card.className = "card";

        card.innerHTML = `
            <img src="${book.coverImageURL}" />
            <h3>${book.title}</h3>
            <p><b>Author:</b> ${book.author}</p>
            <p><b>Price:</b> ₹${book.price}</p>

            <button class="update">Update Author</button>
            <button class="delete">Delete</button>
            <button class="details">View Details</button>
        `;

        // DELETE BOOK
        card.querySelector(".delete").onclick = () => {
            booksRef.doc(id).delete();
        };

        // UPDATE BOOK AUTHOR
        card.querySelector(".update").onclick = () => {
            let newAuthor = prompt("Enter new author name:");
            if (newAuthor) {
                booksRef.doc(id).update({ author: newAuthor });
            }
        };

        // VIEW DETAILS
        card.querySelector(".details").onclick = () => {
            alert(`
Title: ${book.title}
Author: ${book.author}
Price: ₹${book.price}
Image URL: ${book.coverImageURL}
            `);
        };

        bookContainer.appendChild(card);
    });
});
