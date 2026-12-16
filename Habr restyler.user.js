// ==UserScript==
// @name         Habr restyler
// @namespace    http://tampermonkey.net/
// @version      2026-12-14
// @description  try to take over the world!
// @author       Grey83
// @match        https://habr.com/*
// @icon         https://habr.com/favicon.ico
// @run-at		 document-idle
// @grant        none
// ==/UserScript==

(function() {
    'use strict';

	(document.head || document.documentElement).append(Object.assign(document.createElement("style"), {
    type: "text/css",
    textContent: `
	    /* плавающая панель заголовка */
		.tm-header {
			background-color: #151b23 !important;
			border: 2px solid !important;
			border-radius: 0px 0px 32px 32px !important;
			border-color: #3d444d !important;
	    }

		.tm-article-author__company, .user-card, .tm-company-profile-card, .tm-article-presenter__content {
			background-color: #151b23 !important;
			border: 4px solid !important;
			border-radius: 8px !important;
			border-color: #151b23 !important;
	    }

		/* навигация по новым сообщениям */
		.tm-comment-navigation__block {
		    background-color: #036 !important;
			border: 1px solid !important;
			border-color: #37f !important;
	    }
		.tm-comment-navigation__counter {
		    color: #8b0 !important;
			background-color: #048 !important;
	    }
		.tm-comment-navigation__button_refresh > svg {
		    color: #bb0 !important;
	    }

	    /* Стрелки вверх и вниз */
	    .tm-votes-lever__icon {
		    color: #262 !important;
	    }
	    /* Стрелки вниз */
	    .tm-votes-lever__icon_arrow-down {
		    color: #622 !important;
	    }

	    .article-snippet, .tm-article-list-block__item, .tm-comment {
		    background-color: #333 !important;
			border: 4px solid !important;
			border-radius: 8px !important;
			border-color: #333 !important;
	    }
	    .tm-comment-form {
		    background-color: #333 !important;
			border: 0px solid !important;
			border-radius: 8px !important;
			border-color: #333 !important;
	    }
	    .tabs, .active {
		    background-color: #333 !important;
			border: 2px solid !important;
		    border-color: #333 !important;
			border-radius: 8px 8px 2px 2px !important;
	    }
		.active {
		    background-color: #555 !important;
			border-color: #555 !important;
	    }

		.tm-comment__header, .tm-comment__header_is-by-op, .tm-comment__header_is-mine, .meta-container {
			border: 4px solid !important;
			border-radius: 8px 8px 0px 0px !important;
	    }
		.tm-comment__header, .meta-container {
		    background-color: #151b23 !important;
			border-color: #151b23 !important;
	    }
		.tm-comment__header_is-by-op {
		    background-color: #141 !important;
			border-color: #141 !important;
	    }
		.tm-comment__header_is-mine {
		    background-color: #136 !important;
			border-color: #135 !important;
	    }
		.tm-comment__header_is-new {
			border: 4px solid !important;
			border-radius: 8px 8px 0px 0px !important;
		    background-color: #248 !important;
			border-color: #48f !important;
	    }

		.tm-layout__wrapper, .tm-layout, .tm-article-comments__article-snippet, .tm-block_spacing-around, .tm-comments-wrapper__wrapper,
		.tm-block_spacing-top, .tm-comments-wrapper__wrapper, .tm-bordered-card, .article-card-list,
		.daily-articles-block__button-container, .tm-block_spacing-bottom, .tm-block__header, .tm-block__body {
		    background-color: #212830 !important;
	    }
/*
		.floating-image {
		    visibility: hidden !important;
			height: 0px !important;
			width: 0px !important;
		}*/
    `
}))
})();