let count = 0;
const btn = document.getElementById('actionBtn');
const status = document.getElementById('status');

btn.addEventListener('click', performAction);

function performAction() {
  count++;

  btn.style.transform = 'scale(0.95)';
  setTimeout(() => (btn.style.transform = ''), 100);

  // im adding a red color to the text after 2 clicks and
  // as a warning to the user.
   if (count === 2) btn.classList.add('warning-text');

   //the disable button by Ms Dr.Humera
  if (count > 3) {
    btn.disabled = true;
    btn.classList.add('disabled');
    status.innerHTML = '<span style="color: red;">⚠️ Limit reached!</span>';
  } else {
    status.innerHTML = `✅ Processed ${count} time${count > 1 ? 's' : ''}`;
  }
}
