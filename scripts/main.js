// main.js - small helpers: mobile nav toggle and accessible smooth focus
document.addEventListener('DOMContentLoaded', function(){
  var navToggle = document.getElementById('navToggle');
  var primaryNav = document.getElementById('primaryNav');
  if(navToggle){
    navToggle.addEventListener('click', function(){
      var expanded = this.getAttribute('aria-expanded') === 'true';
      this.setAttribute('aria-expanded', String(!expanded));
      if(primaryNav){
        primaryNav.style.display = expanded ? 'none' : 'block';
      }
    });
  }

  // Improve focus for hash navigation
  if(location.hash){
    var el = document.getElementById(location.hash.slice(1));
    if(el){ el.tabIndex = -1; el.focus(); }
  }

  // Simple client-side enhancement: close nav on link click (mobile)
  var navLinks = document.querySelectorAll('#primaryNav a');
  navLinks.forEach(function(a){
    a.addEventListener('click', function(){
      if(window.innerWidth < 700 && primaryNav){
        primaryNav.style.display='none';
        if(navToggle) navToggle.setAttribute('aria-expanded','false');
      }
    });
  });
});
