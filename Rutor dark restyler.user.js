// ==UserScript==
// @name         Rutor dark restyler
// @namespace    http://tampermonkey.net/
// @version      2026-12-14
// @description  try to take over the world!
// @author       Grey83
// @match        http://rutor.info/*
// @icon         https://rutor.info/favicon.ico
// @run-at		 document-idle
// @grant        none
// ==/UserScript==

(function() {
    'use strict';

	(document.head || document.documentElement).append(Object.assign(document.createElement("style"), {
    type: "text/css",
    textContent: `
		#up, #logo, #news_table, .sideblock2, #sidebar > div:nth-child(1), #down {
		    visibility: hidden !important;
			height: 0px !important;
			width: 0px !important;
		}

		body, .hidehead, .hidebody { background-color: #222 !important; }
		h1, h2 > a { color: #7bf !important; }
		#download { background-color: #420 !important; }
		/* спойлеры */
		.hidewrap, .hidehead, hidearea {
		    border: 1px solid !important;
			border-radius: 4px !important;
			border-color: #888 !important;
		}
		.hidewrap, .hidehead, hidearea {
		    background-color: #333 !important;
		}
		font, span { color: #7bf !important; }

		tr, a { color: #bbb !important; }
		tr.backgr {
		    background-blend-mode: multiply !important;
			background-color: #555 !important;
			color: #7bf !important;
		}
		tr.backgr:hover { background-color: #555 !important; }
		tr.tum { background-color: #333 !important; }
		tr.tum:hover, tr.gai:hover, a:hover {
		    background-color: #04b !important;
			color: #7f0 !important;
		}

		/* комментарии */
		.c_h { background-color: #222 !important; }
		.c_t { background-color: #444 !important; }
		fieldset {
			background-color: #333 !important;
			border-radius: 8px !important;}
    `
}))
})();