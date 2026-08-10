/**
 * Grace E. Lappin — Portfolio
 * Production JavaScript
 *
 * No dependencies. Progressive enhancement only — every feature here is
 * cosmetic; the page is fully readable and navigable with JS disabled.
 *
 * Modules:
 *   1. headerScrollState   — swaps the fixed nav between light/dark as the hero scrolls by
 *   2. scrollReveal        — fades/rises sections into view once, on first intersection
 *   3. projectsDisclosure  — expands/collapses the two additional Selected Projects
 */

(function () {
  'use strict';

  var prefersReducedMotion = window.matchMedia(
    '(prefers-reduced-motion: reduce)'
  ).matches;

  /**
   * 1. Header scroll state
   * Swaps the fixed header from light-on-white to light-on-dark while the
   * black hero section is behind it, so nav text stays legible either way.
   */
  function initHeaderScrollState() {
    var header = document.getElementById('siteHeader');
    var hero = document.querySelector('.hero');
    if (!header || !hero || !('IntersectionObserver' in window)) return;

    var observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          header.classList.toggle('on-dark', entry.isIntersecting);
        });
      },
      { threshold: 0.15 }
    );

    observer.observe(hero);
  }

  /**
   * 2. Scroll reveal
   * Adds a one-time fade/rise-in class to each `.reveal` element as it
   * enters the viewport. Skipped entirely under reduced-motion, since the
   * CSS already neutralizes the transition in that case — but avoiding the
   * observer/class churn is a small, free performance win too.
   */
  function initScrollReveal() {
    var revealEls = document.querySelectorAll('.reveal');
    if (!revealEls.length) return;

    if (prefersReducedMotion || !('IntersectionObserver' in window)) {
      revealEls.forEach(function (el) {
        el.classList.add('in');
      });
      return;
    }

    var observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add('in');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );

    revealEls.forEach(function (el) {
      observer.observe(el);
    });
  }

  /**
   * 3. Selected Projects progressive disclosure
   * "View More Work" smoothly expands two additional project entries in
   * place, rather than navigating to a new page. Height is measured on
   * open so the CSS max-height transition has a real target to animate to.
   */
  function initProjectsDisclosure() {
    var toggleButton = document.getElementById('workMoreBtn');
    var panel = document.getElementById('workMore');
    if (!toggleButton || !panel) return;

    var isOpen = false;
    var label = toggleButton.querySelector('.label');

    toggleButton.addEventListener('click', function () {
      isOpen = !isOpen;

      panel.style.maxHeight = isOpen ? panel.scrollHeight + 'px' : '0px';
      panel.classList.toggle('is-open', isOpen);
      toggleButton.classList.toggle('is-open', isOpen);
      toggleButton.setAttribute('aria-expanded', String(isOpen));

      if (label) {
        label.textContent = isOpen ? 'Show Fewer Projects' : 'View More Work';
      }
    });

    // If the viewport is resized while the panel is open (e.g. rotating a
    // tablet), re-measure so the expanded height stays accurate.
    window.addEventListener('resize', function () {
      if (isOpen) {
        panel.style.maxHeight = panel.scrollHeight + 'px';
      }
    });
  }

  function init() {
    initHeaderScrollState();
    initScrollReveal();
    initProjectsDisclosure();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
