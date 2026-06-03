var burgerBtn = document.getElementById('burgerBtn');
var mainNav = document.getElementById('mainNav');

// клік на бургер - відкриваємо або закриваємо меню
burgerBtn.addEventListener('click', function(e) {
    e.stopPropagation();
    mainNav.classList.toggle('open');
});

// якщо клікнули десь на сторінці - закрити меню
document.addEventListener('click', function(e) {
    // перевіряємо чи клік не по навігації і не по кнопці
    if (!mainNav.contains(e.target) && e.target !== burgerBtn) {
        mainNav.classList.remove('open');
    }
});
