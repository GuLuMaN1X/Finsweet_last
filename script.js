//burger button in header//

const burgerBtn = document.getElementById('burgerBtn');
const mobileMenu = document.getElementById('mobileMenu');

burgerBtn.addEventListener('click', function(){
    this.classList.toggle('active');
    mobileMenu.classList.toggle('mobile-menu');
})


//special post picture changing//

 const images = [
            './img/picture/first_change.png',
            './img/picture/second_change.png',
        ];
        
        const imgElement = document.getElementById('changing-image');
        let currentIndex = 0;
        
        function changeImage() {
            // Плавное исчезновение
            imgElement.style.opacity = 0;
            
            setTimeout(() => {
                // Изменение изображения после исчезновения
                currentIndex = (currentIndex + 1) % images.length;
                imgElement.src = images[currentIndex];
                
                // Плавное появление
                imgElement.style.opacity = 1;
            }, 500);
        }
        
        // Меняем изображение каждые 5 секунд
        setInterval(changeImage, 5000);
        
        // Первое изменение через 5 секунд после загрузки
        setTimeout(changeImage, 5000);