
function toggleMenu() {
      const nav = document.getElementById("navMenu");
      nav.classList.toggle("active");
    }
    window.addEventListener('scroll', function() {
  const navbar = document.querySelector('.navbar');
  navbar.classList.toggle('scrolled', window.scrollY > 0);
});
