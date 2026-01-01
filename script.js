function sendMessage(e) {
  e.preventDefault();
  alert("Thank you! We will contact you soon 😊");
}

function callNow() {
  alert("Call us at: 9XXXXXXXXX");
}

// Mobile nav toggle
document.addEventListener('DOMContentLoaded', function(){
  var btn = document.querySelector('.nav-toggle');
  var nav = document.querySelector('.main-nav');
  if(btn && nav){
    btn.addEventListener('click', function(){
      var expanded = btn.getAttribute('aria-expanded') === 'true';
      btn.setAttribute('aria-expanded', (!expanded).toString());
      nav.classList.toggle('active');
    });
  }
});
