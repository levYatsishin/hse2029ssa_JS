const links = document.querySelectorAll('.menu__link');

for (const link of links) {
  link.onclick = function () {
    const item = link.closest('.menu__item');
    const submenu = item.querySelector('.menu_sub');

    if (submenu) {
      const isOpen = submenu.classList.toggle('menu_active');
      link.setAttribute('aria-expanded', isOpen);
      return false;
    }
  };
}
