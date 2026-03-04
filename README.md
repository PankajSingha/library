# Library App

A simple library management application built with vanilla JavaScript that allows users to track their book collection. This project demonstrates object-oriented programming principles using constructor functions and prototypes.

## 🎮 Live Demo

Simply open `index.html` in your browser to start using the library!

## ✨ Features

- **Add books** with title, author, page count, and read status
- **Remove books** from your library
- **Toggle read status** to track which books you've finished
- **Unique book IDs** using `crypto.randomUUID()` for stable identification
- **Modal dialog** for adding new books using the `<dialog>` HTML element
- **Responsive design** that works on all screen sizes
- **Visual feedback** with color-coded read/unread status
- **Sample books** included for demonstration

## 🏗️ Code Structure

### Book Constructor
```javascript
function Book(title, author, pages, read) {
  this.id = crypto.randomUUID(); // Unique identifier
  this.title = title;
  this.author = author;
  this.pages = pages;
  this.read = read;
}

// Prototype method to toggle read status
Book.prototype.toggleRead = function() {
  this.read = !this.read;
};
```

### Library Storage
```javascript
const myLibrary = []; // Array to store all book objects
```

### Key Functions

#### `addBookToLibrary(title, author, pages, read)`
- Creates a new `Book` object with the provided parameters
- Adds the book to the `myLibrary` array
- Refreshes the display

#### `displayBooks()`
- Loops through the `myLibrary` array
- Creates DOM elements (cards) for each book
- Links DOM elements to book objects using `data-book-id` attributes
- Handles empty state when no books exist

#### `removeBook(bookId)`
- Finds the book with matching unique ID
- Removes it from the array
- Refreshes the display

#### `toggleBookRead(bookId)`
- Finds the book with matching unique ID
- Calls the book's `toggleRead()` prototype method
- Refreshes the display

## 🎯 Key Concepts Demonstrated

### 1. **Constructor Functions**
Uses traditional JavaScript constructor pattern with the `new` keyword to create book instances.

### 2. **Prototype Methods**
The `toggleRead()` method is added to the Book prototype, making it available to all book instances without duplicating the function.

### 3. **Unique IDs with crypto.randomUUID()**
Each book gets a unique, stable identifier that:
- Prevents conflicts when books have similar titles
- Maintains correct associations when books are removed or rearranged
- Enables reliable data-attribute linking between DOM and objects

### 4. **Data Attributes**
Uses `data-book-id` attributes to link DOM elements with their corresponding book objects:
```javascript
bookCard.setAttribute('data-book-id', book.id);
```

### 5. **HTML5 Dialog Element**
Utilizes the modern `<dialog>` tag for the "New Book" form, providing:
- Native modal functionality
- Backdrop with blur effect
- Accessible keyboard navigation (ESC to close)

### 6. **Event Prevention**
Uses `event.preventDefault()` to stop the form from submitting to a server:
```javascript
bookForm.addEventListener('submit', (e) => {
  e.preventDefault(); // Prevents default form submission
  // Handle form data in JavaScript instead
});
```

### 7. **Separation of Concerns**
- **Data Layer**: Book objects stored in array
- **Display Layer**: `displayBooks()` function renders data
- **Logic Layer**: Functions handle adding, removing, and updating books

This separation allows the same data to be displayed in multiple ways without changing the underlying structure.

## 🚀 How to Use

1. **Open the app** by loading `index.html` in your browser
2. **View existing books** (3 sample books included)
3. **Add a new book**:
   - Click the "+ New Book" button
   - Fill in the book details (title, author, pages)
   - Check "I've read this book" if applicable
   - Click "Add Book"
4. **Mark as read/unread**: Click the status button on any book card
5. **Remove a book**: Click the "Remove" button on any book card

## 📁 Project Structure

```
library/
│
├── index.html          # HTML structure with dialog form
├── styles.css          # Styling for cards, dialog, and responsive design
├── script.js           # Book constructor, library logic, and DOM manipulation
└── README.md           # Project documentation
```

## 🛠️ Technologies Used

- **HTML5** - Semantic structure with `<dialog>` element
- **CSS3** - Gradients, flexbox, grid layout, and responsive design
- **JavaScript (ES6+)** - Constructor functions, prototypes, and modern APIs

## 🎨 Design Features

- **Gradient background** for modern aesthetic
- **Card-based layout** for book display
- **Color-coded status badges** (green for read, orange for unread)
- **Smooth hover effects** and transitions
- **Modal dialog** with backdrop blur
- **Responsive grid** that adapts to screen size

## 🔑 Important Implementation Details

### Why crypto.randomUUID()?
```javascript
this.id = crypto.randomUUID();
```
- Generates unique IDs like: `"f47ac10b-58cc-4372-a567-0e02b2c3d479"`
- Prevents bugs when removing books (no reliance on array index)
- Ensures correct book is updated when toggling read status
- Works even if books have identical titles

### Why event.preventDefault()?
```javascript
bookForm.addEventListener('submit', (e) => {
  e.preventDefault();
  // ...
});
```
- Forms normally submit data to a server and reload the page
- `preventDefault()` stops this default behavior
- Allows JavaScript to handle the data instead
- Keeps the single-page app experience

### Why Separate Display from Data?
```javascript
// Data storage
const myLibrary = [];

// Display rendering
function displayBooks() {
  // Recreate display from data
}
```
- **Flexibility**: Same data can be displayed in tables, cards, lists, etc.
- **Maintainability**: Changes to display don't affect data structure
- **Scalability**: Easy to add features like sorting, filtering, or search
- **Best Practice**: Follows MVC-like separation of concerns

## 🔮 Future Enhancements

- [ ] Local storage persistence
- [ ] Search and filter functionality
- [ ] Sort by title, author, or read status
- [ ] Book rating system
- [ ] Categories/genres for books
- [ ] Export/import library data
- [ ] Dark mode toggle
- [ ] Book cover images

## 📝 Learning Objectives

This project teaches:
- ✅ Constructor functions and the `new` keyword
- ✅ Prototype-based inheritance
- ✅ Array manipulation (push, splice, find, findIndex)
- ✅ DOM manipulation (createElement, setAttribute, innerHTML)
- ✅ Event handling and delegation
- ✅ Form handling with preventDefault
- ✅ HTML5 dialog element
- ✅ Data attributes for linking DOM to objects
- ✅ Separation of data and presentation logic

---

**Happy Reading!** 📚
