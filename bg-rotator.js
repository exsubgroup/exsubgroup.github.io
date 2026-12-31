/* ==========================================================================
   RANDOM BODY BACKGROUND — picks 1 of 12 on every page load
   ========================================================================== */
(function () {
  'use strict';


  var BACKGROUNDS = [
  'ill-pine-forest'
  ];


  // var BACKGROUNDS = [
  //   'bg-peach-mint', 'bg-sunset', 'bg-lavender', 'bg-sage',
  //   'bg-dunes', 'bg-aurora', 'bg-dots', 'bg-paper',
  //   'bg-stripes', 'bg-sunrise', 'bg-night', 'bg-cocoa'
  // ];

  function apply() {
    var body = document.body;
    if (!body) return;

    for (var i = 0; i < BACKGROUNDS.length; i++) {
      body.classList.remove(BACKGROUNDS[i]);
    }

    var pick = BACKGROUNDS[Math.floor(Math.random() * BACKGROUNDS.length)];
    body.classList.add(pick);
    console.log('[bg-rotator] applied:', pick);
  }

  if (document.body) {
    apply();
  } else {
    document.addEventListener('DOMContentLoaded', apply);
  }
})();