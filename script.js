document.getElementById('contactForm').addEventListener('submit', function(e) {
  e.preventDefault();

  const name = document.getElementById("name").value.trim();
  const email = document.getElementById("email").value.trim();
  const message = document.getElementById("message").value.trim();

  if (name && email && message) {
    alert("Thank you for reaching out, " + name + "! I will get back to you soon.");
    this.reset();
  } else {
    alert("Please fill in all fields before submitting.");
  }
});
