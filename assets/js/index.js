document.addEventListener('DOMContentLoaded', ()=>{
    let slides = document.querySelector('.hero__slides');
    let slidesCount = document.querySelectorAll('.hero__slide').length;
    let index = 0;
    function changeSlide() {
        index++;
        if (index >= slidesCount) {
            index = 0;
        }
        slides.style.transform = `translateX(-${index * 100}%)`;
    
    }
    setInterval(changeSlide, 4000);
})


let burgerButton = document.querySelector('.burger');
let headerNav = document.querySelector('.header__nav');
let closeNavButton = document.querySelector('.close-burger');
burgerButton.addEventListener('click', () => {
    headerNav.classList.add('active');
})
closeNavButton.addEventListener('click', () => {
    headerNav.classList.remove('active');
})
document.addEventListener('click', (e) => {
    if (!burgerButton.contains(e.target) && !headerNav.contains(e.target) && !closeNavButton.contains(e.target)) {
        headerNav.classList.remove('active');
    }
}
)

let dropdownItems = document.querySelectorAll('.header__menu-item--dropdown');

// Функция закрытия всех меню
function closeAllDropdowns() {
    dropdownItems.forEach(item => {
        let menu = item.querySelector('.dropdown-menu');
        if (menu) menu.classList.remove('active');
    });
}

dropdownItems.forEach(item => {
    let dropdownMenu = item.querySelector('.dropdown-menu');
    let mainLink = item.querySelector('.header__menu-link--dropdown');
    
    item.addEventListener('click', (e) => {
        // Если кликнули по главной ссылке — переход
        if (mainLink && mainLink.contains(e.target)) {
            return;
        }
        
        // Если кликнули по ссылке внутри выпадающего меню — переход
        if (e.target.tagName === 'A' && e.target.closest('.dropdown-menu')) {
            return;  // пусть переходит
        }
        
        // Всё остальное (стрелка, пустое место) — открываем меню
        e.preventDefault();
        e.stopPropagation();  // Останавливаем всплытие
        
        // Закрываем все другие меню
        dropdownItems.forEach(other => {
            if (other !== item) {
                let otherMenu = other.querySelector('.dropdown-menu');
                if (otherMenu) otherMenu.classList.remove('active');
            }
        });
        
        // Открываем/закрываем текущее
        dropdownMenu.classList.toggle('active');
    });
});

// Закрытие при клике вне меню
document.addEventListener('click', (e) => {
    // Проверяем, был ли клик внутри какого-либо дропдауна
    const isClickInside = e.target.closest('.header__menu-item--dropdown');
    
    if (!isClickInside) {
        closeAllDropdowns();
    }
});
