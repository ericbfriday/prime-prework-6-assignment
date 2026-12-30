// jsdom does not lay out pages, so getClientRects() is always empty and jQuery
// would treat every element as hidden. Report one box for an element unless it
// or a parent has display: none, or it is not in the page.
Element.prototype.getClientRects = function() {
  for (var el = this; el && el !== document; el = el.parentNode) {
    if (el.nodeType === 1 && window.getComputedStyle(el).display === 'none') {
      return [];
    }
  }
  return el === document ? [this.getBoundingClientRect()] : [];
};
