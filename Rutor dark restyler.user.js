// ==UserScript==
// @name         Rutor restyler
// @namespace    http://tampermonkey.net/
// @version      2026-12-18
// @description  try to take over the world!
// @author       Grey83
// @match        http://rutor.info/*
// @icon         https://rutor.info/favicon.ico
// @run-at       document-idle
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

		body, .hidehead, .hidebody { background-color: #212830 !important; }
		h1, h2 > a { color: #7bf !important; }
		#download { background-color: #136 !important; }
		/* спойлеры */
		.hidewrap, .hidehead, hidearea {
			border: 1px solid !important;
			border-radius: 4px !important;
			border-color: #888 !important;
		}
		.hidewrap, .hidehead, hidearea {
		    background-color: #151b23 !important;
		}
		font, span, legend, #index > table > tbody > tr > td[align|=right] { color: #7bf !important; }
		span.green { color: #4d4 !important; }
		span.red { color: #d44 !important; }

		tr > a, a { color: #d1d7e0 !important; } /* bbb */
		#menu, .menu_b div, tr.backgr {
			background-blend-mode: multiply !important;
			background-color: #555 !important;
			color: #7bf !important;
		}
		tr.backgr:hover { background-color: #555 !important; }
		tr {
			color: #bca !important;
		}
		tr.tum {
			background-color: #151b23 !important;
		}
		tr.gai {
			background-color: #2a313c !important;
		}
		tr.gai:hover, tr.tum:hover, a:hover {
			color: #7f0 !important;
			background-color: #04a !important;
		}
		input, select {
			background-color: #6b8694 !important;
		}

		/* комментарии */
		.c_h { background-color: #151b23 !important; }
		.c_t { background-color: #2a313c !important; }
		.c_h_a { color: #151b23 !important; }
		.c_t_a { color: #151b23 !important; }
		fieldset, fieldset > form > table > tbody > tr {
			background-color: #19324d !important;
			border-radius: 8px !important;}
	`
}))
})();
