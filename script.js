
const greetBtn = document.getElementById('greetBtn');
const nameInput = document.getElementById('nameInput');
const greeting = document.getElementById('greeting');


greetBtn.addEventListener('click', function() {
    const name = nameInput.value.trim();
    if(name) {
        greeting.textContent = `Hello, ${name}! Welcome to DSEC demo contributions.`;
    } else {
        greeting.textContent = "Hello! Please enter your name above.";
    }
});
