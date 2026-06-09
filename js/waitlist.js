// ============================
// CERNOVA — WAITLIST → GOOGLE SHEET
// ============================
// Each signup is sent to the Cernova backend and persisted in data/cernova.json.

const Waitlist = {
  _type: 'student',

  async submit({ name, email, org, interests, type }) {
    const res = await fetch('/api/waitlist', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ name, email, org, interests, type })
    });
    return res.json();
  }
};

// ----- Modal form handling -----
function openWaitlist(type) {
  if (type) setWaitlistType(type);
  showModal('waitlist-modal');
}

function setWaitlistType(type) {
  document.querySelectorAll('.wl-type-btn').forEach(b => {
    b.classList.toggle('selected', b.dataset.type === type);
  });
  Waitlist._type = type;
  const orgLabel = document.getElementById('wl-org-label');
  if (orgLabel) orgLabel.textContent = type === 'professional' ? 'Company' : 'School';
  const interestLabel = document.getElementById('wl-interest-label');
  if (interestLabel) {
    interestLabel.textContent = type === 'professional' ? 'Career Areas You Can Help With' : 'Career Interests';
  }
}

async function submitWaitlist() {
  const name = document.getElementById('wl-name').value.trim();
  const email = document.getElementById('wl-email').value.trim();
  const org = document.getElementById('wl-org').value.trim();
  const interestSelect = document.getElementById('wl-interest');
  const interests = Array.from(interestSelect.selectedOptions).map(option => option.value);
  const type = Waitlist._type || 'student';

  if (!name || !email) {
    showToast('Please enter your name and email', 'error');
    return;
  }
  if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) {
    showToast('Please enter a valid email', 'error');
    return;
  }

  const btn = document.getElementById('wl-submit');
  if (btn) { btn.disabled = true; btn.textContent = 'Joining...'; }

  try {
    const data = await Waitlist.submit({ name, email, org, interests, type });

    if (!data.ok && data.error === 'duplicate') {
      showToast('That email is already on the waitlist', 'error');
      return;
    }
    if (!data.ok) {
      showToast(data.error || 'Something went wrong, please try again', 'error');
      return;
    }

    closeModal('waitlist-modal');
    showToast(`You're #${data.count} on the waitlist!`, 'success');

    document.getElementById('wl-name').value = '';
    document.getElementById('wl-email').value = '';
    document.getElementById('wl-org').value = '';
    Array.from(interestSelect.options).forEach(option => { option.selected = false; });
  } catch (e) {
    showToast('Couldn\'t reach the waitlist. Check your connection.', 'error');
  } finally {
    if (btn) { btn.disabled = false; btn.textContent = 'Join Waitlist'; }
  }
}
