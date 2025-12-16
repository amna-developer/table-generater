// Function to generate and display the multiplication table
function generateTable() {
    // 1. Get the values from the input fields
    const tableNumberInput = document.getElementById('tableNumber');
    const limitInput = document.getElementById('limit');
    const resultDiv = document.getElementById('result');

    // Convert the input values to integers
    const num = parseInt(tableNumberInput.value);
    const limit = parseInt(limitInput.value);

    // 2. Validate the input
    if (isNaN(num) || isNaN(limit) || num <= 0 || limit <= 0) {
        // Display an error message if the input is not valid
        resultDiv.innerHTML = '<p style="color: red;">Please enter valid positive numbers for both fields.</p>';
        return; // Stop the function
    }

    // 3. Generate the table HTML
    let tableContent = `<h2>Table of ${num} up to ${limit}:</h2>`;

    for (let i = 1; i <= limit; i++) {
        const product = num * i;
        
        // Create a string for each line of the table: "7 x 5 = 35"
        const line = `${num} &times; ${i} = **${product}**`;

        // Wrap the line in a paragraph tag and add it to the content
        tableContent += `<p>${line}</p>`;
    }

    // 4. Display the table in the result area
    resultDiv.innerHTML = tableContent;
}

// OPTIONAL: Call the function on page load to show a default table
window.onload = function() {
    generateTable();
};