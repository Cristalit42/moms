document.addEventListener('DOMContentLoaded', function () {
  const burger = document.querySelector('.burger');
  const toggle = document.querySelector('.burger-toggle');

  let startY = 0;
  let currentY = 0;
  let isDragging = false;

  // открыть по кнопке
  document.querySelector('.js-burger__btn-open')?.addEventListener('click', () => {
    burger.classList.add('burger--active');
  });

  // закрыть по кнопке
  document.querySelector('.js-burger__btn-close')?.addEventListener('click', () => {
    burger.classList.remove('burger--active');
  });

  // начало тача
  toggle.addEventListener('touchstart', (e) => {
    startY = e.touches[0].clientY;
    isDragging = true;
    burger.style.transition = "none";
  }, { passive: false });

  // движение
  toggle.addEventListener('touchmove', (e) => {
    if (!isDragging) return;

    e.preventDefault();
    currentY = e.touches[0].clientY;

    let diff = currentY - startY;

    // если тянем вверх
    if (diff < 0) {
      burger.style.transform = `translateY(${diff}px)`;
    }
  }, { passive: false });

  // конец тача
  toggle.addEventListener('touchend', () => {
    isDragging = false;
    burger.style.transition = "transform 0.3s ease";

    let diff = currentY - startY;

    if (diff < -80) {
      // свайпнули вверх → убираем класс, меню закрывается
      burger.classList.remove('burger--active');
      burger.style.transform = ""; // сбрасываем inline-стиль
    } else {
      // возвращаем на место
      burger.style.transform = "";
    }
  });
});
