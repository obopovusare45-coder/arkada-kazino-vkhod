// Бургер меню функциональность
document.addEventListener('DOMContentLoaded', function() {
    const burgerMenu = document.querySelector('.burger-menu');
    const mobileNav = document.querySelector('.mobile-nav');
    
    if (burgerMenu && mobileNav) {
        burgerMenu.addEventListener('click', function() {
            mobileNav.classList.toggle('active');
            burgerMenu.classList.toggle('active');
        });
        
        // Закрытие меню при клике на ссылку
        const mobileLinks = document.querySelectorAll('.mobile-nav-list a');
        mobileLinks.forEach(link => {
            link.addEventListener('click', function() {
                mobileNav.classList.remove('active');
                burgerMenu.classList.remove('active');
            });
        });
        
        // Закрытие меню при клике вне его
        document.addEventListener('click', function(event) {
            if (!burgerMenu.contains(event.target) && !mobileNav.contains(event.target)) {
                mobileNav.classList.remove('active');
                burgerMenu.classList.remove('active');
            }
        });
    }
    
    console.log('Аркада Казино сайт загружен успешно!');
});