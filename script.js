// script.js
// Adds new recommendation card to the recommendations list

document.addEventListener('DOMContentLoaded', function () {
  const recForm = document.getElementById('recForm');
  const recName = document.getElementById('recName');
  const recMessage = document.getElementById('recMessage');
  const recList = document.getElementById('rec-list');

  // handle submit
  document.getElementById('recSubmit').addEventListener('click', function (ev) {
    ev.preventDefault();

    const name = recName.value.trim();
    const message = recMessage.value.trim();

    if (!message) {
      // simple validation: message required
      alert('Please enter a message for the recommendation.');
      return;
    }

    // create blockquote-like card
    const block = document.createElement('blockquote');
    block.className = 'rec-card';

    // include message text
    const p = document.createElement('p');
    p.textContent = message;
    block.appendChild(p);

    // optionally include name as small footer (if provided)
    if (name) {
      const footer = document.createElement('div');
      footer.style.marginTop = '8px';
      footer.style.fontWeight = '700';
      footer.style.fontSize = '13px';
      footer.textContent = '— ' + name;
      block.appendChild(footer);
    }

    // add new recommendation to the beginning of the list (so latest appears first)
    recList.insertBefore(block, recList.firstChild);

    // clear form
    recName.value = '';
    recMessage.value = '';

    // show simple confirmation
    alert('Thank you — your recommendation has been added.');
  });
});
