/* A staged A2 for tests/preview.test.js only: never loaded by index.html, and not course content. The test serves it as
   content/next/a2.js with today's content/a2.js after it (so its material is the published a2-01's), and this wrapper
   turns that file's module into a staged one while it registers: `next: true`, `epoch: 2`, only its first unit, with a
   title of its own, so the preview is told apart from the published A2. It stands in for the real staged file, which the
   tests never depend on. */
(function () {
  "use strict";
  const I = window.ITALIANO, real = I.register;
  I.register = function (m) {
    I.register = real;
    const u = Object.assign({}, m.units[0], { title: "Prova in anteprima", subtitle: "The staged unit of the tests" });
    return real.call(I, Object.assign({}, m, { next: true, epoch: 2, title: "Anteprima di prova", blurb: "The staged A2 of the tests.", units: [u] }));
  };
})();
