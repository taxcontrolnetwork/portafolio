
document.addEventListener('DOMContentLoaded', function () {
    console.log('JavaScript funcionando');

    const navLinks = document.querySelectorAll('.navbar-nav .nav-link');

    navLinks.forEach(function (link) {
        link.classList.remove('active');

        if (link.getAttribute('href') === 'index.html') {
            link.classList.add('active');
        }
    });
});
