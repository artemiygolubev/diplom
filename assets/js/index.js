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