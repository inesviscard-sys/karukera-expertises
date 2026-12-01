document.addEventListener('DOMContentLoaded', () => {
  
  const boutonBurger = document.getElementById('menu-burger');
  const menuNavigation = document.getElementById('navigation');

  if (boutonBurger && menuNavigation) {
    boutonBurger.addEventListener('click', () => {
      menuNavigation.classList.toggle('ouvert');
      
      const estOuvert = boutonBurger.getAttribute('aria-expanded') === 'true';
      boutonBurger.setAttribute('aria-expanded', !estOuvert);
    });
  }
  
});