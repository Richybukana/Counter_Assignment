
let count = 0;
const counterDisplay = document.getElementById('counter-value');

document.getElementById('increment').addEventListener('click', () => {
    count++;
    updateDisplay();
});

document.getElementById('decrement').addEventListener('click', () => {
    if (count > 0) count--;
    updateDisplay();
});

document.getElementById('reset').addEventListener('click', () => {
    count = 0;
    updateDisplay();
});

function updateDisplay() {
    counterDisplay.innerText = count;
}


const userGrid = document.getElementById('user-grid');
const loadBtn = document.getElementById('load-users');

loadBtn.addEventListener('click', async () => {
    loadBtn.innerText = "Loading...";
    try {
        const response = await fetch('https://jsonplaceholder.typicode.com/users');
        const users = await response.json();
        displayUsers(users);
    } catch (error) {
        console.error("Error fetching users:", error);
    } finally {
        loadBtn.innerText = "Load Users";
    }
});

function displayUsers(users) {
    userGrid.innerHTML = users.map(user => `
        <div class="user-card">
            <h3>${user.name}</h3>
            <p><strong>Email:</strong> ${user.email}</p>
            <p><strong>Phone:</strong> ${user.phone}</p>
            <p><strong>Company:</strong> ${user.company.name}</p>
        </div>
    `).join('');
}

// --- Dark Mode Toggle ---
const themeToggle = document.getElementById('theme-toggle');
themeToggle.addEventListener('click', () => {
    const currentTheme = document.documentElement.getAttribute('data-theme');
    const newTheme = currentTheme === 'light' ? 'dark' : 'light';
    document.documentElement.setAttribute('data-theme', newTheme);
});