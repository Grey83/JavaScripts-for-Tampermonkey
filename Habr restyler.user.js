// ==UserScript==
// @name         Habr restyler
// @namespace    http://tampermonkey.net/
// @version      2026-12-16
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
			border-color: #151b23 !important; /* 3d444d */
			outline: 1px solid #6b8694 !important;
	    }
		.section-title {
			font-weight: bold;
			color: #4cb6eb !important;
	    }

		.tm-pagination,
		.tm-article-author__company,
		.user-card,
		.tm-company-profile-card,
		.tm-article-presenter__content,
		.tm-rss-button,
		.tm-users-list__sorting-panel,
		.editor-title,
		.editor-body,
		.tm-editor__bottom,
		.tm-comment-form__textarea {
			background-color: #151b23 !important;
			border: 4px solid !important;
			border-radius: 8px !important;
			border-color: #151b23 !important;
	    }
		.md-editor {
		    background-color: #2a313c !important;
	    }

		/* навигация по новым сообщениям */
		.tm-comment-navigation__block {
		    background-color: #2a313c !important;
			border: 1px solid !important;
			border-color: #4cb6eb !important;
	    }
		.tm-comment-navigation__counter {
		    color: #83b300 !important;
			background-color: #151b23 !important;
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

		.tm-profile__body,
		.article-snippet,
		.tm-article-list-block__item,
		.tm-comment,
		.tm-navigation-dropdown__options,
		.tm-articles-list__item,
		.tm-user-comment-card,
		.tm-page__top,
		.tm-editor__wrapper {
		    background-color: #2a313c !important;
			border: 4px solid !important;
			border-radius: 8px !important;
			border-color: #2a313c !important;
	    }
		.tm-user-notification-base,
		.tm-block_spacing-bottom,
		.tm-sticky-header,
		.tm-tracker-publication-table,
		.navigation-menu,
		.content-wrapper,
		.tm-navigation-dropdown__wrapper {
		    background-color: #2a313c !important;
	    }
		.tm-sticky-header {
			border-radius: 8px 8px 0px 0px !important;
			border-color: #2a313c !important;
	    }
		.tm-tracker-publication-table__row {
			border-bottom: 1px solid #6b8694;
	    }
		.tm-tracker-publication-table__row_new {
		    background-color: #19324d !important;
			border-bottom: 1px solid #4cb6eb;
	    }

	    .tm-comment-form,
		.tm-users-list,
		.tm-navigation-dropdown__option-button:hover {
		    background-color: #2a313c !important;
			border: 0px solid !important;
			border-radius: 8px !important;
			border-color: #2a313c !important;
	    }
	    .tabs, .active {
		    background-color: #2a313c !important;
			border: 2px solid !important;
		    border-color: #2a313c !important;
			border-radius: 8px 8px 2px 2px !important;
	    }
		.active,
		.tm-navigation-sorting,
		.md-editor-panel {
		    background-color: #151b23 !important;
			border-color: #151b23 !important;
	    }
		.tm-editor__bottom {
			border: 2px solid !important;
			border-color: #6b8694 !important;
	    }
		.md-panel-scroller,
		.tm-editor__bottom-inner,
		.scroll-content,
		.md-editor-panel {
			border: 0px solid !important;
			border-radius: 8px !important;
		}

		.tm-comment__header,
		.tm-comment__header_is-by-op,
		.tm-comment__header_is-mine,
		.meta-container {
			border: 4px solid !important;
			border-radius: 8px 8px 0px 0px !important;
	    }
		.tm-comment__header,
		.meta-container {
		    background-color: #151b23 !important;
			border-color: #151b23 !important;
	    }
		.tm-comment__header_is-by-op {
		    background-color: #141 !important;
			border-color: #141 !important;
	    }
		.tm-comment__header_is-by-op:focus {
			outline: 1px solid #83b300 !important;
	    }
		.tm-comment__header_is-mine {
		    background-color: #136 !important;
			border-color: #136 !important;
	    }
		.tm-comment__header_is-mine:focus {
			outline: 1px solid #4cb6eb !important;
	    }
		time {
			text-shadow: 0 0 3px #333 !important;
	    }
		.tm-comment__header_is-new {
			border: 4px solid !important;
			border-radius: 8px 8px 0px 0px !important;
		    background-color: #19324d !important; /* 4cb6eb */
			border-color: #19324d !important;
	    }
		.tm-comment__header_is-new:focus {
			outline: 1px solid #4cb6eb !important;
	    }
		blockquote {
		    background-color: #444 !important;
		}

		.tm-layout,
		.tm-layout__wrapper,
		.tm-article-comments__article-snippet,
		.tm-block_spacing-around,
		.tm-comments-wrapper__wrapper,
		.tm-block_spacing-top,
		.tm-comments-wrapper__wrapper,
		.tm-bordered-card, .article-card-list,
		.daily-articles-block__button-container,
		.tm-block_spacing-bottom,
		.tm-block__header,
		.tm-block__body {
		    background-color: #212830 !important;
	    }

		thead,
		.tm-footer-menu,
		.tm-footer,
		.primary-navigation {
		    background-color: #151b23 !important;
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
