function goToSchoolSite() {
    window.open('https://nscc.ca', '_blank');
}
let hamb = document.getElementById('hamburger');
let menu = document.getElementById('mobileMenu');
let isOpen = false;
function showHide() {
    isOpen = !isOpen;
    menu.style.maxHeight = isOpen ? '400px' : '0px';
    menu.style.opacity = isOpen ? '1' : '0';
}
hamb.addEventListener('click', showHide);
hamb.addEventListener('keydown', function(event) {
    if (event.key === 'Enter' || event.key === ' ') { event.preventDefault(); showHide(); }
});
let links = document.querySelectorAll('.menuItem');
links.forEach(function(link) {
    link.addEventListener('click', function() {
        if (isOpen) showHide();
    });
});
