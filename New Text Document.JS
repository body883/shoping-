let cart = [];
let total = 0;
let favorites = [];

// إضافة عنصر للسلة
function addToCart(productName, productPrice) {
    cart.push({ name: productName, price: productPrice });
    total += productPrice;
    updateCart();
}

// تحديث عرض السلة
function updateCart() {
    const cartItems = document.getElementById('cart-items');
    const totalElement = document.getElementById('total');

    cartItems.innerHTML = '';
    cart.forEach((item, index) => {
        const li = document.createElement('li');
        li.textContent = `${item.name} - $${item.price.toFixed(2)}`;
        
        const removeButton = document.createElement('button');
        removeButton.textContent = 'Remove';
        removeButton.onclick = () => removeFromCart(index);
        
        li.appendChild(removeButton);
        cartItems.appendChild(li);
    });

    totalElement.textContent = total.toFixed(2);
}

// إزالة عنصر من السلة
function removeFromCart(index) {
    total -= cart[index].price;
    cart.splice(index, 1);
    updateCart();
}

// إضافة عنصر للمفضلة
function addToFavorites(productName, productPrice) {
    favorites.push({ name: productName, price: productPrice });
    updateFavorites();
}

// تحديث عرض المفضلة
function updateFavorites() {
    const favoriteItems = document.getElementById('favorite-items');

    favoriteItems.innerHTML = '';
    favorites.forEach((item, index) => {
        const li = document.createElement('li');
        li.textContent = `${item.name} - $${item.price.toFixed(2)}`;
        
        const removeButton = document.createElement('button');
        removeButton.textContent = 'Remove';
        removeButton.onclick = () => removeFromFavorites(index);
        
        li.appendChild(removeButton);
        favoriteItems.appendChild(li);
    });
}

// إزالة عنصر من المفضلة
function removeFromFavorites(index) {
    favorites.splice(index, 1);
    updateFavorites();
}

// وظيفة البحث
document.getElementById('search-input').addEventListener('input', function() {
    const query = this.value.toLowerCase();
    const products = document.querySelectorAll('.product');

    products.forEach(product => {
        const productName = product.querySelector('h3').textContent.toLowerCase();
        product.style.display = productName.includes(query) ? 'block' : 'none';
    });
});

// وظيفة تسجيل الدخول
document.getElementById('login-form').addEventListener('submit', function(event) {
    event.preventDefault();
    
    const username = document.getElementById('username').value;
    const password = document.getElementById('password').value;

    if (username === 'admin' && password === 'password') {
        alert('Login successful!');
        // توجيه المستخدم إلى صفحة أخرى بعد تسجيل الدخول بنجاح
    } else {
        alert('Invalid username or password. Please try again.');
    }
});
