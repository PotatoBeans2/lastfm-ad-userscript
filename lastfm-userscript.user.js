// ==UserScript==
// @name         Remove Last.fm Sticky Footer Ad
// @namespace    http://tampermonkey.net/
// @version      1.0
// @description  Removes the sticky footer ad on Last.fm
// @match        https://www.last.fm/*
// @grant        none
// @license MIT
// ==/UserScript==

(function () {
    'use strict';

    function removeStickyFooter() {
        const footer = document.querySelector('#fs-sticky-footer');
        if (footer) {
            footer.remove();
        }
    }


    removeStickyFooter();

    // Watch for it being added again
    const observer = new MutationObserver(removeStickyFooter);
    observer.observe(document.body, {
        childList: true,
        subtree: true
    });
})();
