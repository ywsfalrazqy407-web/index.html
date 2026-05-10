let cart = [];
let total = 0;

// 1. إدارة السلة
document.querySelectorAll('.add-to-cart').forEach(button => {
    button.addEventListener('click', () => {
        const card = button.closest('.show-card');
        const name = card.getAttribute('data-name');
        const price = parseInt(card.getAttribute('data-price'));

        cart.push({ name, price });
        total += price;

        updateUI();
        
        // تأثير بصري بسيط عند الإضافة
        button.innerText = "تمت الإضافة ✓";
        setTimeout(() => button.innerText = price + " جنيه - إضافة", 1000);
    });
});

function updateUI() {
    const list = document.getElementById('cart-items');
    list.innerHTML = "";
    cart.forEach(item => {
        const li = document.createElement('li');
        li.textContent = item.name + " - " + item.price + " ج.م";
        list.appendChild(li);
    });
    document.getElementById('total-price').innerText = total;
}

// 2. عملية الدفع والتذكرة
document.getElementById('payment-form').addEventListener('submit', (e) => {
    e.preventDefault();
    
    if (cart.length === 0) {
        alert("سلتك فارغة! اختر بعض العروض أولاً.");
        return;
    }

    const ticketContent = document.getElementById('ticket-content');
    ticketContent.innerHTML = `
        <p><strong>العميل:</strong> زائر متميز</p>
        <p><strong>العروض:</strong> ${cart.map(c => c.name).join(' + ')}</p>
        <p><strong>القيمة الإجمالية:</strong> ${total} جنيه</p>
        <p><strong>رقم الدفع:</strong> #${Math.floor(Math.random()*1000000)}</p>
    `;

    document.getElementById('ticket-modal').style.display = 'flex';
});

function closeModal() {
    document.getElementById('ticket-modal').style.display = 'none';
    // تصفير البيانات بعد الدفع
    cart = [];
    total = 0;
    updateUI();
    document.getElementById('payment-form').reset();
    window.location.hash = "#home"; // العودة للرئيسية
}