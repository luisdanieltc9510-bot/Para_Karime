const nextButton = document.getElementById('nextButton');
const pageOne = document.getElementById('pageOne');
const pageTwo = document.getElementById('pageTwo');

nextButton.addEventListener('click', () => {
  pageOne.classList.remove('active');
  pageTwo.classList.add('active');
});
