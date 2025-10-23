// select2.js - carga jQuery y Select2 desde CDN si no existen
(function(){
  function load(src, cb){
    var s = document.createElement('script');
    s.src = src; s.onload = cb; s.onerror = function(){ console.error('Error loading', src); cb(); }; document.head.appendChild(s);
  }

  function done(){
    console.log('Select2 assets loaded');
  }

  if (!window.jQuery) {
    load('https://code.jquery.com/jquery-3.6.0.min.js', function(){
      load('https://cdn.jsdelivr.net/npm/select2@4.1.0-rc.0/dist/js/select2.min.js', done);
    });
  } else if (!jQuery.fn.select2) {
    load('https://cdn.jsdelivr.net/npm/select2@4.1.0-rc.0/dist/js/select2.min.js', done);
  } else {
    done();
  }
})();
// select2.js - carga jQuery y Select2 desde CDN si no existen
(function(){
  function load(src, cb){
    var s = document.createElement('script');
    s.src = src; s.onload = cb; s.onerror = cb; document.head.appendChild(s);
  }

  function done(){
    // nothing extra needed; select2 will attach to jQuery
    console.log('Select2 assets loaded');
  }

  if (!window.jQuery) {
    load('https://code.jquery.com/jquery-3.6.0.min.js', function(){
      load('https://cdn.jsdelivr.net/npm/select2@4.1.0-rc.0/dist/js/select2.min.js', done);
    });
  } else if (!jQuery.fn.select2) {
    load('https://cdn.jsdelivr.net/npm/select2@4.1.0-rc.0/dist/js/select2.min.js', done);
  } else {
    done();
  }
})();
