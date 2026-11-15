/*
  The only script on the site. It makes the quote form nicer:
  it checks the name and phone number, sends the request in the background,
  and shows a thank-you message without leaving the page.

  The page works without it too. With scripts off, the form still posts
  straight to Web3Forms, and every word of the site is plain HTML.
*/
(function () {
  var form = document.querySelector('form[data-form]');
  if (!form) return;
  var note = form.querySelector('.form-note');
  var button = form.querySelector('button[type="submit"]');
  var buttonLabel = button ? button.innerHTML : '';

  function say(message, isError) {
    if (!note) return;
    note.textContent = message;
    note.className = 'form-note' + (isError ? ' is-error' : '');
  }

  form.addEventListener('submit', function (event) {
    event.preventDefault();

    // Preview or mockup: the form is not connected to anyone yet.
    if (form.hasAttribute('data-demo')) {
      say('Preview only: this form is not connected yet, so nothing was sent.', true);
      return;
    }

    var name = form.elements['Name'].value.trim();
    var digits = form.elements['Phone'].value.replace(/\D/g, '');
    if (!name || digits.length < 10) {
      say('Please add your name and a full phone number so we can reach you.', true);
      (name ? form.elements['Phone'] : form.elements['Name']).focus();
      return;
    }
    // A hidden box that only spam robots tick.
    if (form.elements['botcheck'] && form.elements['botcheck'].checked) return;

    var data = {};
    new FormData(form).forEach(function (value, key) { if (key !== 'botcheck') data[key] = value; });

    button.disabled = true;
    button.textContent = 'Sending…';

    fetch(form.action, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
      body: JSON.stringify(data)
    })
      .then(function (response) { return response.json().then(function (out) { return { ok: response.ok, out: out }; }); })
      .then(function (result) {
        if (!result.ok || result.out.success !== true) throw new Error('not sent');
        var done = document.createElement('p');
        done.className = 'form-done';
        done.setAttribute('role', 'status');
        done.textContent = form.getAttribute('data-thanks') || 'Thanks! Your request is in.';
        form.innerHTML = '';
        form.appendChild(done);
      })
      .catch(function () {
        var phone = form.getAttribute('data-phone');
        say('That did not send. Please call' + (phone ? ' ' + phone : '') + ' instead.', true);
        button.disabled = false;
        button.innerHTML = buttonLabel;
      });
  });
})();
