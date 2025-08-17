(function () {
  function openForm() {
    document.getElementById('quickFormModal').style.display = 'flex';
    document.body.style.overflow = 'hidden';
  }

  function closeForm() {
    document.getElementById('quickFormModal').style.display = 'none';
    document.body.style.overflow = 'auto';
  }

  function redirectToWhatsApp(formData) {
    const waURL = `https://wa.me/918005677079?text=${encodeURIComponent(
      `*New Enquiry**` +
      `*Name:* ${formData.name}*` +
      `*Mobile:* ${formData.mobile}*` +
      `*Email:* ${formData.email || 'Not provided'}*` +
      `*Service:* ${formData.service || 'Not specified'}*` +
      `*Message:* ${formData.message || 'No message'}`
    )}`;

    const link = document.createElement('a');
    link.href = waURL;
    link.target = '_blank';
    link.rel = 'noopener noreferrer';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  }

  function initQuickFormModal() {
    const form = document.getElementById('contactFormQuick');

    if (form) {
      const newForm = form.cloneNode(true);
      form.parentNode.replaceChild(newForm, form);

      newForm.addEventListener('submit', function (e) {
        e.preventDefault();

        const formData = {
          name: newForm.querySelector('#fullname')?.value.trim(),
          mobile: newForm.querySelector('#mobile')?.value.trim(),
          email: newForm.querySelector('#email')?.value.trim(),
          message: newForm.querySelector('#message')?.value.trim(),
          service: newForm.querySelector('#services')?.value.trim()
        };

        if (!formData.name || !formData.mobile) {
          alert('Please fill at least name and mobile number');
          return;
        }

        if (!/^[0-9]{10}$/.test(formData.mobile)) {
          alert('Please enter a valid 10-digit mobile number');
          return;
        }

        redirectToWhatsApp(formData);
        closeForm();
        newForm.reset();
      });
    }
  }

  function initializeWhenReady() {
    const checkElements = setInterval(() => {
      const form = document.getElementById('contactFormQuick');
      const modal = document.getElementById('quickFormModal');

      if (form && modal) {
        initQuickFormModal();
        window.openForm = openForm;
        window.closeForm = closeForm;
        clearInterval(checkElements);
      }
    }, 100);
  }

  if (document.readyState === 'complete') {
    initializeWhenReady();
  } else {
    document.addEventListener('DOMContentLoaded', initializeWhenReady);
  }
})();
