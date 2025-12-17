  const menuToggle = document.getElementById('menuToggle');
  const navList = document.querySelector('.nav-list');
  const search = document.getElementById('search');
  const category = document.getElementById('category');
  const price = document.getElementById('price');
  const cards = Array.from(document.querySelectorAll('.card'));


  // Mobile menu toggle
  if (menuToggle) {
    menuToggle.addEventListener('click', () => {
      const expanded = menuToggle.getAttribute('aria-expanded') === 'true';
      menuToggle.setAttribute('aria-expanded', String(!expanded));
      navList.classList.toggle('show');
    });
  }

  function normalize(s) { return (s || '').toLowerCase(); }

  function filterCards() {
    const q = normalize(search ? search.value : '');
    const cat = category ? category.value : 'all';
    const pr = price ? price.value : 'all';

    cards.forEach(card => {
      const title = normalize(card.dataset.title);
      const catVal = card.dataset.category || '';
      const prVal = card.dataset.price || '';

      let visible = true;
      if (q) { visible = title.includes(q) || normalize(card.querySelector('.card-meta').textContent).includes(q); }
      if (visible && cat !== 'all') visible = catVal === cat;
      if (visible && pr !== 'all') visible = prVal === pr;

      card.style.display = visible ? '' : 'none';
    });
  }

  let timer;
  if (search) search.addEventListener('input', () => { clearTimeout(timer); timer = setTimeout(filterCards, 180); });
  if (category) category.addEventListener('change', filterCards);
  if (price) price.addEventListener('change', filterCards);


  // Create event handling (listing fee per event)
  const createForm = document.getElementById('createEventForm');
  const FEE_PER_EVENT = 10; // dollars

  if (createForm) {
    // show fee in UI if present
    const feeEl = document.getElementById('listingFee');
    if (feeEl) feeEl.textContent = `$${FEE_PER_EVENT}`;

    createForm.addEventListener('submit', function (e) {
      e.preventDefault();
      const title = createForm.querySelector('[name="title"]');
      const datetime = createForm.querySelector('[name="datetime"]');
      const venue = createForm.querySelector('[name="venue"]');
      // basic validation
      let ok = true;
      if (!title.value.trim()) { showError(title, 'Event title is required'); ok = false; } else clearError(title);
      if (!datetime.value.trim()) { showError(datetime, 'Date & time required'); ok = false; } else clearError(datetime);
      if (!venue.value.trim()) { showError(venue, 'Venue / City required'); ok = false; } else clearError(venue);

      if (!ok) return;

      // Simulate payment flow: in production you'd call a payment gateway
      const confirmed = confirm(`A listing fee of $${FEE_PER_EVENT} will be charged to publish this event. Continue?`);
      if (!confirmed) return;

      // simulate successful payment and redirect
      alert('Payment successful — your event has been created.');
      window.location.href = 'index.html';
    });
  }

document.addEventListener('DOMContentLoaded', ()=> {
    const menuToggle = document.getElementById('menuToggle');
    const navList = document.querySelector('.nav-list');
    const search = document.getElementById('search');
    const category = document.getElementById('category');
    const price = document.getElementById('price');
    const cards = Array.from(document.querySelectorAll('.card'));

  // Mobile menu toggle
    if (menuToggle) {
    menuToggle.addEventListener('click', ()=>{
        const expanded = menuToggle.getAttribute('aria-expanded') === 'true';
        menuToggle.setAttribute('aria-expanded', String(!expanded));
        navList.classList.toggle('show');
    });
}

function normalize(s){ return (s||'').toLowerCase(); }

function filterCards(){
    const q = normalize(search ? search.value : '');
    const cat = category ? category.value : 'all';
    const pr = price ? price.value : 'all';

    cards.forEach(card=>{
        const title = normalize(card.dataset.title);
        const catVal = card.dataset.category || '';
        const prVal = card.dataset.price || '';

        let visible = true;
        if(q){ visible = title.includes(q) || normalize(card.querySelector('.card-meta').textContent).includes(q); }
        if(visible && cat !== 'all') visible = catVal === cat;
        if(visible && pr !== 'all') visible = prVal === pr;

        card.style.display = visible ? '' : 'none';
    });
}

  // debounce for search
  let timer;
  if (search) search.addEventListener('input', ()=>{ clearTimeout(timer); timer = setTimeout(filterCards, 180); });
  if (category) category.addEventListener('change', filterCards);
  if (price) price.addEventListener('change', filterCards);

  // Auth form handling
  const loginForm = document.getElementById('loginForm');
  const signupForm = document.getElementById('signupForm');

  function showError(input, msg) {
    if (!input) return;
    let el = input.nextElementSibling;
    if (!el || !el.classList.contains('form-error')) {
      el = document.createElement('div');
      el.className = 'form-error';
      input.insertAdjacentElement('afterend', el);
    }
    el.textContent = msg;
  }

  function clearError(input) {
    if (!input) return;
    let el = input.nextElementSibling;
    if (el && el.classList.contains('form-error')) el.textContent = '';
  }


  

});