// ==UserScript==
// @name        Habr restyler
// @namespace   http://tampermonkey.net/
// @version     2026-12-20
// @description Changes the style of Habr pages from black to graphite
// @author      Grey83
// @match       https://habr.com/*
// @icon        https://habr.com/favicon.ico
// @run-at      document-start
// @grant       none
// @license     GNU GPLv3
// ==/UserScript==

(function() {
	'use strict';

	(document.head || document.documentElement).append(Object.assign(document.createElement("style"), {
	type: "text/css",
	textContent: `
		/* frequently used colors */
		:root {
			--bg-dark:          #151b23;	/* bgColor-active*/
			--bg-medium:        #212830;	/* bgColor-selected */
			--bg-light:         #2a313c;	/* bgColor-disabled */

			--color-cyan:       #4cb6eb;
			--color-chartreuse: #83b300;
			--color-slate:      #6b8694;
			--color-sea:        #19324d;/*
			--color-: #3d444d;*/
		}

		/* border radius 0px 0px 32px 32px */
		.tm-header {
			border-radius: 0px 0px 32px 32px !important;
			box-shadow: 0 0 8px white !important;
		}

		/* border radius 23px */
		.article-sticky-panel,
		.icons,
		.md-editor-panel {
			border-radius: 23px !important;
		}

		/* border radius 8px */
		.align-right,
		.article-snippet,
		.btn,
		.companies-rating,
		.conversations-page__body,
		.conversations-page__header,
		.editor-body,
		.editor-title,
		.form,
		.md-panel-scroller,
		.meta-container,
		.options,
		.preview-card,
		.scroll-content,
		.tm-article-author__company,
		.tm-article-list-block__item,
		.tm-article-presenter__content,
		.tm-comment,
		.tm-comment-form,
		.tm-comment-form__textarea,
		.tm-companies,
		.tm-companies-rating,
		.tm-companies__sorting-panel,
		.tm-company-basic-info,
		.tm-company-profile-card,
		.tm-editor__bottom,
		.tm-editor__bottom-inner,
		.tm-editor__wrapper,
		.tm-feed-settings-block,
		.tm-feedback,
		.tm-hub-card,
		.tm-hubs-list,
		.tm-hubs-list__sorting-panel,
		.tm-navigation-dropdown__option-button,
		.tm-navigation-dropdown__option-button:hover,
		.tm-page__info,
		.tm-page__top,
		.tm-pagination,
		.tm-profile__body,
		.tm-rss-button,
		.tm-section-name,
		.tm-user-apps__list,
		.tm-user-comment-card,
		.tm-users-list,
		.tm-users-list__sorting-panel,
		.user-card {
			border-radius: 8px !important;
		}

		/* border radius 8px 8px 2px 2px */
		.tabs {
			border-radius: 8px 8px 2px 2px !important;
		}

		/* border radius 8px 8px 0px 0px */
		.active,
		.tm-comment__header,
		.tm-sticky-header {
			border-radius: 8px 8px 0px 0px !important;
		}

		/* border 0px */
		.conversations-page__body,
		.md-editor-panel,
		.md-panel-scroller,
		.scroll-content,
		.tm-comment-form,
		.tm-companies,
		.tm-editor__bottom-inner,
		.tm-hubs-list,
		.tm-navigation-dropdown__option-button,
		.tm-navigation-dropdown__option-button:hover,
		.tm-users-list {
			border: 0px solid !important;
		}

		/* border 1px */
		.tm-comment-navigation__block {
			border: 1px solid !important;
		}

		/* border 2px */
		.tabs,
		.tm-editor__bottom,
		.tm-header {
			border: 2px solid !important;
		}

		/* border 4px */
		.active,
		.article-snippet,
		.companies-rating,
		.editor-body,
		.editor-title,
		.meta-container,
		.tm-article-author__company,
		.tm-article-list-block__item,
		.tm-article-presenter__content,
		.tm-comment,
		.tm-comment-form__textarea,
		.tm-comment__header,
		.tm-companies-rating,
		.tm-company-basic-info,
		.tm-company-profile-card,
		.tm-editor__bottom,
		.tm-editor__wrapper,
		.tm-page__top,
		.tm-pagination,
		.tm-profile__body,
		.tm-user-comment-card,
		.tm-users-list__sorting-panel,
		.user-card {
			border: 4px solid !important;
		}

		/* light bg */
		.article-snippet,
		.content-wrapper,
		.conversations-page__body,
		.form,
		.md-editor,
		.modal-window,
		.navigation-menu,
		.tabs,
		.tm-article-list-block__item,
		.tm-article-presenter__content,
		.tm-comment,
		.tm-comment-form,
		.tm-comment-navigation__block,
		.tm-companies,
		.tm-editor__wrapper,
		.tm-feed-settings-block,
		.tm-feedback,
		.tm-navigation-dropdown__wrapper,
		.tm-page__info,
		.tm-page__top,
		.tm-profile__body,
		.tm-sticky-header,
		.tm-tracker-publication-table,
		.tm-user-apps__list,
		.tm-user-comment-card,
		.tm-user-notification-base,
		.tm-users-list,
		.tm-hubs-list {
			background-color: var(--bg-light) !important;
			box-shadow: 0 4px 8px 0 rgba(0, 0, 0, 0.2), 0 6px 20px 0 rgba(0, 0, 0, 0.19);
		}
		.publication-type-label,
		.tm-navigation-filters-spoiler,
		.tm-navigation-filters-spoiler__content {
			background-color: var(--bg-light) !important;
		}
		.tm-publication-hubs__container:after {
			background: var(--bg-light) !important;
		}

		/* shadow */
		.article-sticky-panel,
		.btn,
		.companies-rating,
		.icons,
		.footer,
		.md-editor-panel,
		.preview-card,
		.tm-article-author__company,
		.tm-companies-rating,
		.tm-company-basic-info,
		.tm-company-profile-card,
		.tm-rss-button,
		.tm-section-name,
		.user-card {
			box-shadow: 0 4px 8px 0 rgba(0, 0, 0, 0.2), 0 6px 20px 0 rgba(0, 0, 0, 0.19);
		}

		/* medium bg */
		details,
		.article-card-list,
		.daily-articles-block__button-container,
		.md-editor-panel,
		.similar-and-daily__tab-view,
		.tm-article-comments__article-snippet,
		.tm-article-presenter__body,
		.tm-articles-list__item,
		.tm-block__body,
		.tm-block__header,
		.tm-block_spacing-around,
		.tm-block_spacing-bottom,
		.tm-block_spacing-top,
		.tm-bordered-card,
		.tm-comments-wrapper__wrapper,
		.tm-layout,
		.tm-layout__wrapper,
		.tm-page__header,
		.tm-sandbox-articles-list__item {
			background-color: var(--bg-medium) !important;
		}

		/* dark bg */
		code,
		input,
		pre,
		thead,
		.active,
		.align-right,
		.article-sticky-panel,
		.base-popover,
		.companies-rating,
		.conversations-page__header,
		.editor-body,
		.editor-title,
		.footer,
		.icons,
		.meta-container,
		.meta-container,
		.options,
		.preview-card,
		.primary-navigation,
		.sidebar-window,
		.tm-article-author__company,
		.tm-chips__suggest-item,
		.tm-comment-form__textarea,
		.tm-comment-navigation__counter,
		.tm-comment__header,
		.tm-companies-rating,
		.tm-companies__sorting-panel,
		.tm-company-basic-info,
		.tm-company-profile-card,
		.tm-editor__bottom,
		.tm-footer,
		.tm-footer-menu,
		.tm-header,
		.tm-hub-card,
		.tm-hubs-list__sorting-panel,
		.tm-navigation-dropdown__option-button,
		.tm-navigation-sorting,
		.tm-pagination,
		.tm-rss-button,
		.tm-section-name,
		.tm-specs__categories,
		.tm-specs__subcategories_wrapper,
		.tm-textarea__textarea,
		.tm-users-list__sorting-panel,
		.user-card {
			background-color: var(--bg-dark) !important;
		}

		/* cyan bg */
		.readmore:hover,
		.tm-feed-settings-block__button:hover,
		.tm-feed-settings-block__button:focus,
		.tm-feed-settings-block__link:hover,
		.tm-feed-settings-block__link:focus {
			background-color: var(--color-cyan) !important;
			color: var(--bg-light) !important;
			border: 1px solid #0000 !important;
		}
		.tm-navigation-dropdown__option-button:hover {
			color: var(--bg-dark) !important;
			background-color: var(--color-cyan) !important;
		}

		/* sea bg */
		.tm-tracker-publication-table__row_new {
			background-color: var(--color-sea) !important;
			border-bottom: 1px solid var(--color-cyan) !important;
		}
		.option:hover,
		.tm-chips__suggest,
		.tm-specs__cat-wrapper:hover,
		.tm-specs__cat-wrapper_active,
		.tm-specs__subcat:hover,
		.tm-user-charge {
			background-color: var(--color-sea) !important; /* 4cb6eb */
			border-color: var(--color-sea) !important;
		}

		/* outline cyan */
		.active,
		.inline-block:hover,
		.source-craft-summary-button:hover,
		.tm-chips__suggest-item:hover,
		.tm-comment__header_is-mine:focus,
		.tm-comment__header_is-new:focus,
		.tm-navigation-dropdown__options {
			outline: 1px solid var(--color-cyan) !important;
		}

		/* outline chartreuse */
		.tm-comment__header_is-by-op:focus {
			outline: 1px solid var(--color-chartreuse) !important;
		}

		/* outline slate */
		.align-right,
		.source-craft-summary-button {
			outline: 1px solid var(--color-slate) !important;
		}

		/* light border */
		.article-snippet,
		.tabs,
		.tm-article-list-block__item,
		.tm-article-presenter__content,
		.tm-comment,
		.tm-editor__wrapper,
		.tm-page__top,
		.tm-profile__body,
		.tm-sticky-header,
		.tm-user-comment-card {
			border-color: var(--bg-light) !important;
		}

		/* dark border */
		.active,
		.companies-rating,
		.editor-body,
		.editor-title,
		.meta-container,
		.meta-container,
		.tm-article-author__company,
		.tm-comment-form__textarea,
		.tm-comment__header,
		.tm-companies-rating,
		.tm-company-basic-info,
		.tm-company-profile-card,
		.tm-editor__bottom,
		.tm-header,
		.tm-navigation-sorting,
		.tm-pagination,
		.tm-rss-button,
		.tm-users-list__sorting-panel,
		.user-card {
			border-color: var(--bg-dark) !important;
		}

		.tm-comment__header_is-new {
			background-color: var(--color-sea) !important; /* 4cb6eb */
			border-color: var(--color-sea) !important;
		}

		/* floating header */
		.tm-header {
			border-radius: 0px 0px 32px 32px !important;
		}

		.section-title,
		.title {
			color: var(--color-cyan) !important;
			font-weight: bold !important;
			text-decoration: underline #666 2px !important;
		}

		/* summary button */
		.source-craft-summary-button:hover,
		.tm-rss-button:hover,
		.tm-user-charge > div > div > ul > li > strong {
			color: var(--color-cyan) !important;
		}

		/* navigation between new messages */
		.tm-comment-navigation__block {
			border-color: var(--color-cyan) !important;
		}
		.tm-comment-navigation__counter {
			color: var(--color-chartreuse) !important;
		}
		.tm-comment-navigation__button_refresh > svg {
			color: #bb0 !important;
		}

		/* vote nuttons */
		/* all arrows */
		.tm-votes-lever__icon {
			color: #262 !important;
		}
		/* arrow vote down */
		.tm-votes-lever__icon_arrow-down {
			color: #622 !important;
		}

		.list-item,
		.tm-tracker-publication-table__row {
			border-bottom: 1px solid var(--color-slate) !important;
		}

		.active,
		.close:hover,
		.option:hover {
			font-weight: bold !important;
			color: var(--color-cyan) !important; /* 43b300 */
		}
		.tm-editor__bottom {
			border-color: var(--color-slate) !important;
		}
		.tm-comment__header_is-by-op {
			background-color: #141 !important;
			border-color: #141 !important;
		}
		.tm-comment__header_is-mine {
			background-color: #136 !important;
			border-color: #136 !important;
		}
		time {
			text-shadow: 0 0 3px #333 !important;
		}

		blockquote {
			background-color: #3d444d !important;
			box-shadow: 0 0 16px #151b23 !important;
		}

		/* -= Scrollbar =- */
		/* width */
		::-webkit-scrollbar {
			width: 12px;
			height: 12px;
		}
		/* the bottom corner of the scrollbar, where both horizontal and vertical scrollbars meet */
		::-webkit-scrollbar-corner,
		/* the track (progress bar) of the scrollbar */
		::-webkit-scrollbar-track,
		/* the track (progress bar) NOT covered by the handle */
		::-webkit-scrollbar-track-piece {
			background: #212830 !important;
			box-shadow: inset 0 0 4px 4px #111 !important;
		}
		::-webkit-scrollbar-corner {
			border-radius: 10px !important;
		}
		/* the draggable scrolling handle */
		::-webkit-scrollbar-thumb {
			background: #136 !important;
			border-radius: 6px !important;
			box-shadow: inset 0 0 4px 4px #25a !important;
		}
		/* hover */
		::-webkit-scrollbar-thumb:hover {
			box-shadow: inset 0 0 4px 2px #4cb6eb !important;
		}
		::-webkit-scrollbar-track-piece:hover,
		::-webkit-scrollbar-corner:hover {
			background: #3d444d !important;
		}

		/* hiding and revealing */
		.article-title {
			display: inline-block !important;
		}
		.floating-image,
		a > img {
			display: none !important;
		}
	`
}))
})();
