/* ==========================================================================
   Contact form (contact.html only)
   Sends consultation requests to your inbox through Web3Forms
   (https://web3forms.com) and shows the result under the form,
   without leaving the page.
   ========================================================================== */

const formSettings = window.SITE_CONFIG || {};
const form = document.getElementById('consultation-form');
const formStatus = document.getElementById('form-status');
const formFallback = document.getElementById('form-fallback');
const accessKey = form ? form.elements.access_key.value.trim() : '';

// Show a message under the form. type is 'success' or 'error'.
function showStatus(type, message) {
  formStatus.textContent = message;
  formStatus.className = `form__status form__status--${type}`;
  formStatus.hidden = false;
}

if (form && !accessKey) {
  // No access key in contact.html yet: hide the form and show the email address instead.
  form.hidden = true;
  formFallback.hidden = false;
} else if (form) {
  // The browser checks the required fields first, so this only runs when the form is filled in.
  form.addEventListener('submit', async (event) => {
    // Stop the browser leaving the page; we send the form ourselves below.
    event.preventDefault();

    const button = form.querySelector('button[type="submit"]');
    button.disabled = true;
    button.textContent = 'Sending…';

    // Collect every field. "redirect" is only for browsers without JavaScript,
    // so remove it here to get a reply we can show on this page.
    const formData = new FormData(form);
    formData.delete('redirect');

    try {
      const response = await fetch(form.action, {
        method: 'POST',
        headers: { Accept: 'application/json' },
        body: formData,
      });
      const result = await response.json().catch(() => ({}));

      if (!response.ok || result.success === false) {
        throw new Error(result.message || 'The form service did not accept the request.');
      }

      form.reset();
      showStatus('success', "Thanks! Your request is in. We'll be in touch within one working day.");
    } catch (error) {
      console.error(error);
      showStatus('error', `Sorry, something went wrong sending your request. Please try again, or email us at ${formSettings.contactEmail}.`);
    } finally {
      button.disabled = false;
      button.textContent = 'Request a consultation';
    }
  });
}
