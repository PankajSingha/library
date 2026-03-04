// Library array to store all books
const myLibrary = [];

// Book Constructor
function Book(title, author, pages, read) {
  this.id = crypto.randomUUID(); // Unique identifier for each book
  this.title = title;
  this.author = author;
  this.pages = pages;
  this.read = read;
}

// Add toggleRead method to Book prototype
Book.prototype.toggleRead = function() {
  this.read = !this.read;
};

// Function to add a book to the library
function addBookToLibrary(title, author, pages, read) {
  const newBook = new Book(title, author, pages, read);
  myLibrary.push(newBook);
  displayBooks();
}

// Function to remove a book from the library
function removeBook(bookId) {
  const index = myLibrary.findIndex(book => book.id === bookId);
  if (index !== -1) {
    myLibrary.splice(index, 1);
    displayBooks();
  }
}

// Function to toggle read status
function toggleBookRead(bookId) {
  const book = myLibrary.find(book => book.id === bookId);
  if (book) {
    book.toggleRead();
    displayBooks();
  }
}

// Function to display all books
function displayBooks() {
  const libraryContainer = document.getElementById('libraryContainer');
  libraryContainer.innerHTML = ''; // Clear existing content

  // Show empty state if no books
  if (myLibrary.length === 0) {
    libraryContainer.innerHTML = `
      <div class="empty-state">
        <h2>No books yet!</h2>
        <p>Click the "New Book" button to add your first book to the library.</p>
      </div>
    `;
    return;
  }

  // Loop through library and create book cards
  myLibrary.forEach(book => {
    const bookCard = document.createElement('div');
    bookCard.classList.add('book-card');
    bookCard.setAttribute('data-book-id', book.id); // Link DOM element to book object

    bookCard.innerHTML = `
      <h3>${book.title}</h3>
      <p class="author">by ${book.author}</p>
      <p class="pages">${book.pages} pages</p>
      <span class="read-status ${book.read ? 'read' : 'not-read'}">
        ${book.read ? '✓ Read' : '○ Not Read'}
      </span>
      <div class="actions">
        <button class="btn ${book.read ? 'btn-warning' : 'btn-success'} toggle-read-btn" data-book-id="${book.id}">
          ${book.read ? 'Mark Unread' : 'Mark Read'}
        </button>
        <button class="btn btn-danger remove-btn" data-book-id="${book.id}">Remove</button>
      </div>
    `;

    libraryContainer.appendChild(bookCard);
  });

  // Add event listeners to dynamically created buttons
  addBookCardEventListeners();
}

// Function to add event listeners to book card buttons
function addBookCardEventListeners() {
  // Remove buttons
  const removeButtons = document.querySelectorAll('.remove-btn');
  removeButtons.forEach(button => {
    button.addEventListener('click', (e) => {
      const bookId = e.target.getAttribute('data-book-id');
      removeBook(bookId);
    });
  });

  // Toggle read buttons
  const toggleButtons = document.querySelectorAll('.toggle-read-btn');
  toggleButtons.forEach(button => {
    button.addEventListener('click', (e) => {
      const bookId = e.target.getAttribute('data-book-id');
      toggleBookRead(bookId);
    });
  });
}

// DOM elements
const newBookBtn = document.getElementById('newBookBtn');
const bookDialog = document.getElementById('bookDialog');
const bookForm = document.getElementById('bookForm');
const cancelBtn = document.getElementById('cancelBtn');

// Open dialog when "New Book" button is clicked
newBookBtn.addEventListener('click', () => {
  bookDialog.showModal();
});

// Close dialog when "Cancel" button is clicked
cancelBtn.addEventListener('click', () => {
  bookDialog.close();
  bookForm.reset();
});

// Handle form submission
bookForm.addEventListener('submit', (e) => {
  e.preventDefault(); // Prevent default form submission behavior

  // Get form values
  const title = document.getElementById('title').value;
  const author = document.getElementById('author').value;
  const pages = parseInt(document.getElementById('pages').value);
  const read = document.getElementById('read').checked;

  // Add book to library
  addBookToLibrary(title, author, pages, read);

  // Close dialog and reset form
  bookDialog.close();
  bookForm.reset();
});

// Close dialog when clicking outside of it
bookDialog.addEventListener('click', (e) => {
  const dialogDimensions = bookDialog.getBoundingClientRect();
  if (
    e.clientX < dialogDimensions.left ||
    e.clientX > dialogDimensions.right ||
    e.clientY < dialogDimensions.top ||
    e.clientY > dialogDimensions.bottom
  ) {
    bookDialog.close();
    bookForm.reset();
  }
});

// Add some sample books for demonstration
addBookToLibrary('The Hobbit', 'J.R.R. Tolkien', 295, true);
addBookToLibrary('1984', 'George Orwell', 328, false);
addBookToLibrary('To Kill a Mockingbird', 'Harper Lee', 324, true);
