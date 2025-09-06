// Smooth scroll for nav links

document.querySelectorAll('.nav-links a').forEach(link => {

  link.addEventListener('click', e => {

    e.preventDefault();

    document.querySelector(link.getAttribute('href')).scrollIntoView({

      behavior: 'smooth'

    });

  });

});

// Fake form submission

document.getElementById("contactForm").addEventListener("submit", function(e) {

  e.preventDefault();

  alert("Thank you! Your message has been sent.");

  this.reset();

});