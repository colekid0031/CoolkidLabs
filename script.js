
const darkModeSwitch = document.getElementById('darkAndLight');

darkModeSwitch.addEventListener('click', () => {

    document.body.classList.toggle('lightMode');

    if (document.body.classList.contains('lightMode')) {
        darkModeSwitch.textContent = 'Light';
    } else {
        darkModeSwitch.textContent = 'Dark';
    }

});
