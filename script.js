const openBtn = document.getElementById('openBtn');
const door = document.getElementById('door');
const doorPage = document.getElementById('doorPage');
const messagePage = document.getElementById('messagePage');
const nextPageBtn = document.getElementById('nextPageBtn');
const memoriesPage = document.getElementById('memoriesPage');

// Function to handle door opening
openBtn.addEventListener('click', () => {
  door.classList.add('open');

  // Wait for door animation to finish before switching sections
  setTimeout(() => {
    doorPage.style.display = 'none';
    messagePage.classList.add('show');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, 2500);
});

// Function to handle switching to the memories page
nextPageBtn.addEventListener('click', () => {
  messagePage.style.display = 'none';
  memoriesPage.classList.add('show');
  window.scrollTo({ top: 0, behavior: 'smooth' });
});