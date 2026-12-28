// Covers that cannot load fall back to a plain title card.
document.querySelectorAll('.resource-cover img').forEach(image => {
  const showFallback = () => {
    image.hidden = true;
    image.parentElement.classList.remove('has-artwork');
  };
  image.addEventListener('error', showFallback);
  if (image.complete && !image.naturalWidth) showFallback();
});
