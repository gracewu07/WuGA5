// Reused from the A4 ZIP: accessible mobile navigation.
const menuButton = document.querySelector('.menu-toggle');
const navigation = document.querySelector('.navigation');

menuButton.addEventListener('click', function () {
  const isOpen = menuButton.getAttribute('aria-expanded') === 'true';
  menuButton.setAttribute('aria-expanded', String(!isOpen));
  menuButton.setAttribute('aria-label', isOpen ? 'Open navigation' : 'Close navigation');
  navigation.classList.toggle('is-open', !isOpen);
});

navigation.querySelectorAll('a').forEach(function (link) {
  link.addEventListener('click', function () {
    navigation.classList.remove('is-open');
    menuButton.setAttribute('aria-expanded', 'false');
    menuButton.setAttribute('aria-label', 'Open navigation');
  });
});

// A4's submit handler. Native validation runs before this event.
// The A4 reset was removed so visitors do not lose their message.
const mailingForm = document.querySelector('.mailing-form');

mailingForm.addEventListener('submit', function (event) {
  event.preventDefault();
});
