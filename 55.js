function validateLogin() {
    const username = document.getElementById('username').value;
    const password = document.getElementById('password').value;

    // Check if the username and password are correct (you can replace this with actual validation logic)
    if (username === 'admin' && password === 'admin') {
        alert('Login successful');
        return true;
    } else {
        alert('Invalid username or password');
        return false;
    }
}
