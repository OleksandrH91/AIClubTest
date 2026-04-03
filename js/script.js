// ─── Scroll reveal
const reveals = document.querySelectorAll('.reveal');
const observer = new IntersectionObserver((entries) => {
  entries.forEach((e, i) => {
    if (e.isIntersecting) {
      setTimeout(() => e.target.classList.add('visible'), i * 80);
      observer.unobserve(e.target);
    }
  });
}, { threshold: 0.12 });
reveals.forEach(r => observer.observe(r));

// ─── Phone formatting
document.getElementById('phone').addEventListener('input', function () {
  let v = this.value.replace(/\D/g, '').slice(0, 10);
  if (v.length >= 6) v = `(${v.slice(0,3)}) ${v.slice(3,6)}-${v.slice(6)}`;
  else if (v.length >= 3) v = `(${v.slice(0,3)}) ${v.slice(3)}`;
  this.value = v;
});

// ─── Validation helpers
function setError(fieldId, errorId, show) {
  const f = document.getElementById(fieldId);
  const e = document.getElementById(errorId);
  f.classList.toggle('error', show);
  e.classList.toggle('show', show);
  return !show;
}

function validateForm() {
  const firstName = document.getElementById('firstName').value.trim();
  const lastName  = document.getElementById('lastName').value.trim();
  const phone     = document.getElementById('phone').value.replace(/\D/g, '');
  const email     = document.getElementById('email').value.trim();
  const appliance = document.getElementById('appliance').value;
  const problem   = document.getElementById('problem').value.trim();

  let valid = true;
  valid = setError('firstName', 'firstNameError', firstName.length < 2) && valid;
  valid = setError('lastName',  'lastNameError',  lastName.length < 2)  && valid;
  valid = setError('phone',     'phoneError',     phone.length !== 10)   && valid;
  valid = setError('appliance', 'applianceError', appliance === '')       && valid;
  valid = setError('problem',   'problemError',   problem.length < 10)   && valid;

  if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    document.getElementById('email').classList.add('error');
    document.getElementById('emailError').classList.add('show');
    valid = false;
  } else {
    document.getElementById('email').classList.remove('error');
    document.getElementById('emailError').classList.remove('show');
  }

  return valid;
}

document.getElementById('repairForm').addEventListener('submit', function (e) {
  e.preventDefault();
  if (validateForm()) {
    document.getElementById('formBody').style.display = 'none';
    document.getElementById('formSuccess').classList.add('show');
  }
});

// Clear error on input
['firstName','lastName','phone','email','appliance','problem'].forEach(id => {
  const el = document.getElementById(id);
  el.addEventListener('input', () => {
    el.classList.remove('error');
    const errEl = document.getElementById(id + 'Error');
    if (errEl) errEl.classList.remove('show');
  });
});