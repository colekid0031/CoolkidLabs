
const darkModeSwitch = document.getElementById('darkAndLight');

console.log(darkModeSwitch)
darkModeSwitch.addEventListener('click', () => {
    console.log('btn was pressed')
    document.body.classList.toggle('lightMode');

    if (document.body.classList.contains('lightMode')) {
        darkModeSwitch.textContent = 'Light';
    } else {
        darkModeSwitch.textContent = 'Dark';
    }

});