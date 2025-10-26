const contactForm = document.getElementById('contactForm');
const nameInput = document.getElementById('name');
const phoneInput = document.getElementById('phone');
const contactList = document.getElementById('contactList');
const searchInput = document.getElementById('searchInput');
const resetBtn = document.getElementById('resetBtn');

let contacts = [];

async function fetchContacts() {
  try {
  
    renderContacts();
  } catch (error) {
    console.error("Error fetching contacts:", error);
  }
}

function renderContacts(filter = '') {
  contactList.innerHTML = '';

  const filtered = contacts.filter(contact =>
    contact.name.toLowerCase().includes(filter.toLowerCase()) ||
    contact.phone.includes(filter)
  );

  filtered.forEach((contact, index) => {
    const li = document.createElement('li');
    li.className = 'list-group-item';

    const span = document.createElement('span');
    span.textContent = `${contact.name} - ${contact.phone}`;
    li.appendChild(span);

    const editBtn = document.createElement('button');
    editBtn.textContent = 'Edit';
    editBtn.className = 'btn btn-warning btn-sm me-2';
    li.appendChild(editBtn);

    const delBtn = document.createElement('button');
    delBtn.textContent = 'Delete';
    delBtn.className = 'btn btn-danger btn-sm';
    li.appendChild(delBtn);

    editBtn.addEventListener('click', () => {
      nameInput.value = contact.name;
      phoneInput.value = contact.phone;
      contacts.splice(index, 1);
      renderContacts();
    });

    delBtn.addEventListener('click', () => {
      contacts.splice(index, 1);
      renderContacts(searchInput.value);
    });

    contactList.appendChild(li);
  });
}

contactForm.addEventListener('submit', (e) => {
  e.preventDefault();
  const name = nameInput.value.trim();
  const phone = phoneInput.value.trim();

  if (!name || !phone) {
    alert("Please fill in both fields!");
    return;
  }

  contacts.push({ name, phone });
  renderContacts(searchInput.value);

  contactForm.reset();
});

resetBtn.addEventListener('click', () => {
  contactForm.reset();
});

searchInput.addEventListener('input', () => {
  renderContacts(searchInput.value);
});

fetchContacts();
