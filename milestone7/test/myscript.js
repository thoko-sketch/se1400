
const menuToggle = document.querySelector('.menu-toggle');
const nav = document.querySelector('#main-nav');

menuToggle.addEventListener('click', () => {
    const expanded = menuToggle.getAttribute('aria-expanded') === 'true';
    menuToggle.setAttribute('aria-expanded', String(!expanded));
    nav.classList.toggle('nav-open', !expanded);
});

document.querySelector('#year').textContent = new Date().getFullYear();

const revealBtns = document.querySelectorAll('.solution-reveal')

revealBtns.forEach(function(btn)
{
    btn.addEventListener('click', function()
    {
        btn.classList.toggle('open')
        const targetId = btn.dataset.level;
        document.querySelector('#' + targetId).classList.toggle('open')
    })
})

/*revealToggle.addEventListener('click', () => {
    document.querySelector('#solution-tutorial').classList.toggle('open');
    document.querySelector('#solution-tutorial-btn').classList.toggle('open');

})*/

