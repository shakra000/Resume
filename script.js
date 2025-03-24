// JavaScript to handle page navigation
const navLinks = document.querySelectorAll('.nav-link');
const pages = document.querySelectorAll('.page');

navLinks.forEach(link => {
  link.addEventListener('click', (e) => {
    e.preventDefault();

    // Remove active class from all links and pages
    navLinks.forEach(navLink => navLink.classList.remove('active'));
    pages.forEach(page => page.classList.remove('active'));

    // Add active class to the clicked link and corresponding page
    link.classList.add('active');
    const targetPage = document.querySelector(link.getAttribute('href'));
    targetPage.classList.add('active');
  });
});