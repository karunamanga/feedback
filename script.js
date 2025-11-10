const emojis = document.querySelectorAll('.emoji');
const submitBtn = document.getElementById('submitBtn');
const feedbackText = document.getElementById('feedbackText');
const thankYou = document.getElementById('thankYou');

let selectedRating = null;

emojis.forEach(emoji => {
  emoji.addEventListener('click', () => {
    emojis.forEach(e => e.classList.remove('active'));
    emoji.classList.add('active');
    selectedRating = emoji.dataset.value;
  });
});

submitBtn.addEventListener('click', () => {
  const text = feedbackText.value.trim();
  if (!selectedRating) {
    alert("Please select a rating!");
    return;
  }

  thankYou.textContent = `💬 Thank you for your feedback! (Rating: ${selectedRating}⭐)`;
  thankYou.classList.remove('hidden');
  feedbackText.value = '';
  emojis.forEach(e => e.classList.remove('active'));
  selectedRating = null;
});
