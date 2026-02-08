function scrollToShop() {
    document.getElementById('shop').scrollIntoView({ behavior: 'smooth' });
}

// إضافة Aura بسيطة فاش كتكليكي على "شري"
const buttons = document.querySelectorAll('.buy-btn');
buttons.forEach(btn => {
    btn.addEventListener('click', () => {
        alert('هاد القطعة غتخلي الـ Setup ديالك أسطوري! تواصل مع LHRGAWI فـ WhatsApp.');
    });
});