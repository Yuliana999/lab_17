// отримуємо всі div блоки
var blocks = document.querySelectorAll('.block');

// проходимо по кожному блоку в циклі
for (var i = 0; i < blocks.length; i++) {
    // створюємо кнопку
    var btn = document.createElement('button');
    btn.textContent = 'x';
    btn.className = 'delete-btn';

    // додаємо кнопку в блок
    blocks[i].appendChild(btn);

    // призначаємо обробник події на кнопку
    btn.addEventListener('click', function() {
        // this.parentNode - це батьківський div
        this.parentNode.remove();
    });
}
