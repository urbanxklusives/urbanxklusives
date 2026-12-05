/* UXK box grid — Load More (staged 2026-12-04)
   Fetches the next listing page and appends ONLY its .uxk-box cards.
   The fetched page's AdSense slot is deliberately NOT imported: one
   existing in-page slot per pageview, Auto Ads script untouched.
   No-JS / fetch failure: the button is a plain link to the next page.
   Back/Next + numbered pagination stay in the static HTML for SEO. */
(function () {
  var grid = document.getElementById('uxk-box-grid');
  var btn = document.getElementById('uxk-loadmore-btn');
  var status = document.getElementById('uxk-loadmore-status');
  if (!grid || !btn) return;
  var totalPages = parseInt(grid.getAttribute('data-total-pages') || '16', 10);
  var loading = false;

  function shownCount() {
    return grid.querySelectorAll('.uxk-box').length;
  }
  function pageUrl(n) {
    return n === 1 ? '/' : '/page-' + n + '.html';
  }

  btn.addEventListener('click', function (ev) {
    var next = parseInt(btn.getAttribute('data-next-page') || '', 10);
    if (!next || next > totalPages || loading) return; // let the link work
    ev.preventDefault();
    loading = true;
    btn.setAttribute('aria-disabled', 'true');
    btn.textContent = 'LOADING…';
    fetch(pageUrl(next), { credentials: 'same-origin' })
      .then(function (r) {
        if (!r.ok) throw new Error('HTTP ' + r.status);
        return r.text();
      })
      .then(function (htmlText) {
        var doc = new DOMParser().parseFromString(htmlText, 'text/html');
        var boxes = doc.querySelectorAll('#uxk-box-grid .uxk-box');
        if (!boxes.length) throw new Error('no boxes on page ' + next);
        var frag = document.createDocumentFragment();
        Array.prototype.forEach.call(boxes, function (b) {
          frag.appendChild(document.importNode(b, true));
        });
        grid.appendChild(frag);
        if (window.gtag) {
          window.gtag('event', 'load_more', { page_number: next, boxes_shown: shownCount() });
        }
        if (next >= totalPages) {
          btn.remove();
          if (status) status.textContent = 'Showing all ' + shownCount() + ' posts · oldest posts reached';
        } else {
          btn.setAttribute('data-next-page', String(next + 1));
          btn.setAttribute('href', pageUrl(next + 1));
          btn.removeAttribute('aria-disabled');
          btn.textContent = 'LOAD MORE POSTS ↓';
          if (status) {
            status.textContent = 'Showing ' + shownCount() + ' posts · next group is page ' +
              (next + 1) + ' of ' + totalPages;
          }
        }
        loading = false;
      })
      .catch(function () {
        // Fall back to normal navigation to the next page.
        window.location.href = pageUrl(next);
      });
  });
})();
