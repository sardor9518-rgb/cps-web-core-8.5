if (window.innerWidth < 768) {
  new Swiper('.swiper', {
    slidesPerView: 'auto',
    spaceBetween: 16,
    pagination: { el: '.swiper-pagination', clickable: true }
  });
}

const catalog = document.querySelector('.catalog');
const toggle = document.querySelector('.toggle');

toggle.addEventListener('click', () => {
  const collapsed = catalog.classList.toggle('collapsed');
  toggle.textContent = collapsed ? 'Показать все' : 'Скрыть';
  toggle.setAttribute('aria-expanded', String(!collapsed));
});
