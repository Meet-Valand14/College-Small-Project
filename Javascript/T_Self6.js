// Task 1: Display welcome message when the page loads.
window.addEventListener("load", function () {
    alert("Welcome to Online Book Store");
});

// Task 2: Change the heading when the heading text is clicked.
document.getElementById("portalHeading").addEventListener("click", function () {
    this.textContent = "MCA Digital Library";
});

// Task 3: Display all available books using the class selector.
document.getElementById("availableBtn").addEventListener("click", function (){
    const paragraphs = document.querySelectorAll(".bookInfo");
    const books = ["Java Programming", "Python Programming", "Database Management System"];

    paragraphs.forEach(function (paragraph, index) {
        paragraph.textContent = books[index];
        paragraph.style.color = "#174ea6";
    });

    document.getElementById("bookCount").textContent = "";
});

// Task 4: Display favourite books, change paragraph content and color,
// and show the number of books listed.
document.getElementById("favouriteBtn").addEventListener("click", function () {
    const paragraphs = document.querySelectorAll(".bookInfo");
    const favouriteBooks = ["Java: The Complete Reference", "Python Crash Course", "Computer Networks"];

    paragraphs.forEach(function (paragraph, index) {
        paragraph.textContent = "★ " + favouriteBooks[index];
        paragraph.style.color = "#b45309";
        paragraph.style.fontWeight = "bold";
    });

    document.getElementById("bookCount").textContent =
        "Total favourite books listed: " + favouriteBooks.length;
});

// Task 5: Show the typed book name and character count while typing.
document.getElementById("searchBook").addEventListener("input", function () {
    const typedText = this.value;
    document.getElementById("searchResult").textContent =
        "Book name: " + (typedText || "Nothing entered") +
        " | Characters entered: " + typedText.length;
});

// Task 6: Display the selected category when the dropdown changes.
document.getElementById("category").addEventListener("change", function(){
    const selectedCategory = this.value;
    document.getElementById("categoryResult").textContent = selectedCategory ? "Selected category: " + selectedCategory : "Please select a category.";
});

// Task 7: Change the book card background on mouseover and restore on mouseout.
const bookCard = document.getElementById("bookCard");

bookCard.addEventListener("mouseover", function () {
    this.style.backgroundColor = "#c7f0e8";
});

bookCard.addEventListener("mouseout", function () {
    this.style.backgroundColor = "#eef4ff";
});

// Task 8: Change the Name field border on focus and restore it on blur.
const nameField = document.getElementById("name");

nameField.addEventListener("focus", function () {
    this.style.borderColor = "#2563eb";
    this.style.outline = "2px solid #bfdbfe";
});

nameField.addEventListener("blur", function () {
    this.style.borderColor = "#cbd5e1";
    this.style.outline = "none";
});

// Validate the enquiry form when the Submit button is clicked.
document.getElementById("enquiryForm").addEventListener("submit", function (event) {
    event.preventDefault();

    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const formMessage = document.getElementById("formMessage");

    if (name !== "" && email !== "") {
        formMessage.textContent = "Enquiry Submitted Successfully";
        formMessage.className = "message success";
    } else {
        formMessage.textContent = "Please fill all fields";
        formMessage.className = "message error";
    }
});
