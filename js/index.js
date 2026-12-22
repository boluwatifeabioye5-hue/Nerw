const phone = window.matchMedia('(max-width: 600px)');

/* ---------- Hamburger menu ---------- */
const bar = document.querySelector('.sectionA-1a');
const menu = document.querySelector('.sectionA-1b');

const menuBtn = document.createElement('button');
menuBtn.type = 'button';
menuBtn.className = 'menu-btn';
menuBtn.innerHTML = '<span class="material-symbols-outlined">menu</span>';
bar.prepend(menuBtn);
document.body.classList.add('js-menu');

function setMenu(open) {
    menu.classList.toggle('open', open);
    menuBtn.setAttribute('aria-expanded', open);
    menuBtn.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    menuBtn.firstElementChild.textContent = open ? 'close' : 'menu';
}
setMenu(false);

menuBtn.addEventListener('click', () => setMenu(!menu.classList.contains('open')));
menu.addEventListener('click', (e) => { if (e.target.closest('a')) setMenu(false); });
document.addEventListener('keydown', (e) => { if (e.key === 'Escape') setMenu(false); });

/* ---------- Footer accordion ---------- */
const groups = [...document.querySelectorAll('.same')].map((group) => {
    const heading = group.querySelector('h3');
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'foot-btn';
    btn.textContent = heading.textContent;
    heading.replaceChildren(btn);

    btn.addEventListener('click', () => {
        const closed = group.classList.toggle('closed');
        btn.setAttribute('aria-expanded', !closed);
    });
    return { group, btn };
});

/* Collapsed on phones, always open on larger screens */
function applyLayout() {
    setMenu(false);
    groups.forEach(({ group, btn }) => {
        group.classList.toggle('closed', phone.matches);
        btn.disabled = !phone.matches;
        if (phone.matches) btn.setAttribute('aria-expanded', 'false');
        else btn.removeAttribute('aria-expanded');
    });
}
phone.addEventListener('change', applyLayout);
applyLayout();