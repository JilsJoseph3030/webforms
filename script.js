const form = document.getElementById('userForm');
const message = document.getElementById('message');

form.addEventListener('submit', function(event) {
  event.preventDefault();

  const name = form.name.value.trim();
  const email = form.email.value.trim();
  const age = form.age.value;

  if (name.length < 3) {
    message.textContent = "Name must be at least 3 characters long.";
    message.style.color = "red";
    return;
  }

  if (!email.includes("@")) {
    message.textContent = "Please enter a valid email.";
    message.style.color = "red";
    return;
  }

  if (age < 1 || age > 120) {
    message.textContent = "Please enter a valid age.";
    message.style.color = "red";
    return;
  }

  message.textContent = "Form submitted successfully! 🎉";
  message.style.color = "green";
});
