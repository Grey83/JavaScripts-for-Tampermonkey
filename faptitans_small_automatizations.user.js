// ==UserScript==
// @name 		Fap Titans cheat
// @description 1HP monsters & Free additional boss chests
// @version		1.5.0_2025-07-27
// @author		Grey83
// @match		*://faptitans.com*
// @icon		https://cdn.faptitans.com/s1/rc/favicon.ico
// @run-at		context-menu
// @grant		none
// @downloadURL	https://github.com/Grey83/JavaScripts-for-Tampermonkey/raw/refs/heads/master/faptitans_small_automatizations.user.js
// @updateURL	https://github.com/Grey83/JavaScripts-for-Tampermonkey/raw/refs/heads/master/faptitans_small_automatizations.user.js
// ==/UserScript==

const order = [6, 2, 3, 0, 1, 4, 5]/*, skillNames = ["Swift hand", "Ancestor forces", "Philosopher stone", "Goldminer", "Guild master power", "Master attack", "Blessing"]*/;
let usedSkill = 0, pos = order[usedSkill], skillTimeOut, skills;

// удаляем мусор со страницы
removeElement(0, "preloader");
removeElement(1, "script", 14);
removeElement(1, "script", 7);
removeElement(1, "iframe");
//removeElement(2, "main-bg");	// вызывает проблемы с загрузкой страницы при переходе между фапаполией и обычным режимом
removeElement(2, "page-footer");

function removeElement(by, name, id = 0) {
	let element;
	if(by === 0) {
		element = document.getElementById(name);
	}
	else if(by === 1) {
		element = document.getElementsByTagName(name)[id];
	}
	else if(by === 2) {
		element = document.getElementsByClassName(name)[id];
	}
	else return false;

	if(element !== undefined) {
		element.remove();
		return true;
	}

	console.log("Element \""+name+"\" (type:"+by+", id:"+id+") undefined!");
	return false;
}

// Create buttons for cheats
var cheatToolbar = document.createElement('div');

var oneHPLabel = document.createElement('label'), oneHPCheck = document.createElement('input'), oneHPText = document.createTextNode('1HP Monsters  '), oneHPTimer;
oneHPCheck.type = 'checkbox';
oneHPCheck.checked = true;
if(oneHPCheck.checked) {
	oneHPTimer = window.setInterval(oneHPCallback, 100);
}
oneHPCheck.onchange = function() {
	if(this.checked) {
		oneHPTimer = window.setInterval(oneHPCallback, 100);
	}
	else {
		clearInterval(oneHPTimer);
	}
};
oneHPLabel.appendChild(oneHPCheck);
oneHPLabel.appendChild(oneHPText);
cheatToolbar.appendChild(oneHPLabel);

var chestsLabel = document.createElement('label'), chestsCheck = document.createElement('input'), chestsText = document.createTextNode('Auto open boss chests '), chestsTimer;
chestsCheck.type = 'checkbox';
chestsCheck.checked = true;
if(chestsCheck.checked) {
	chestsTimer = window.setInterval(chestsCallback, 250);
}
chestsCheck.onchange = function() {
	if(this.checked) {
		chestsCallback();
		chestsTimer = window.setInterval(chestsCallback, 250);
	}
	else {
		clearInterval(chestsTimer);
	}
};
chestsLabel.appendChild(chestsCheck);
chestsLabel.appendChild(chestsText);
cheatToolbar.appendChild(chestsLabel);

var visibleLabel = document.createElement('label'), visibleCheck = document.createElement('input'), visibleText = document.createTextNode('Hide Monsters  ');
visibleCheck.type = 'checkbox';
visibleCheck.checked = true;
window.setInterval(visibleCallback, 250);
visibleLabel.appendChild(visibleCheck);
visibleLabel.appendChild(visibleText);
cheatToolbar.appendChild(visibleLabel);

var lvlUpLabel = document.createElement('label'), lvlUpCheck = document.createElement('input'), lvlUpText = document.createTextNode('Auto LvlUp  ');
lvlUpCheck.type = 'checkbox';
lvlUpCheck.checked = true;
window.setInterval(lvlUpCallback, 505);
lvlUpLabel.appendChild(lvlUpCheck);
lvlUpLabel.appendChild(lvlUpText);
cheatToolbar.appendChild(lvlUpLabel);
/*
var skillLabel = document.createElement('label'), skillCheck = document.createElement('input'), skillText = document.createTextNode('Auto use skills  ');
skillCheck.type = 'checkbox';
skillCheck.checked = false;
skillCallback();
window.setInterval(skillCallback, 15000);
skillLabel.appendChild(skillCheck);
skillLabel.appendChild(skillText);
cheatToolbar.appendChild(skillLabel);
*/
/*
При автоматическом использовании в цикле даже с таймаутом в 15 секунд вылазила ошибка через какое-то количество итераций:
Network error Error: Batch error at 1,Could not activate skill,
    at app.js:4285:20
    at i (vendor.js:29:11623)
    at o._settlePromiseFromHandler (vendor.js:29:5910)
    at o._settlePromise (vendor.js:29:6713)
    at o._settlePromise0 (vendor.js:29:7414)
    at o._settlePromises (vendor.js:29:8769)
    at u (vendor.js:29:17715)
    at s (vendor.js:29:17654)
    at r._drainQueues (vendor.js:29:19223)
    at drainQueues (vendor.js:29:17396)
Поэтому только кнопка.
*/
var skillButton = document.createElement('button');
skillButton.innerHTML = 'Activate skills';
skillButton.onclick = function() {
	activateSkills();
};
cheatToolbar.appendChild(skillButton);

var fadeLabel = document.createElement('label'), fadeCheck = document.createElement('input'), fadeText = document.createTextNode('Remove fades  ');
fadeCheck.type = 'checkbox';
fadeCheck.checked = true;
window.setInterval(fadeCallback, 1000);
fadeLabel.appendChild(fadeCheck);
fadeLabel.appendChild(fadeText);
cheatToolbar.appendChild(fadeLabel);

var towerLabel = document.createElement('label'), towerCheck = document.createElement('input'), towerText = document.createTextNode('Autopass Black tower '), towerTimer;
towerCheck.type = 'checkbox';
towerCheck.checked = false;
if(towerCheck.checked) {
	towerTimer = window.setInterval(towerCallback, 100);
}
towerCheck.onchange = function() {
	if(this.checked) {
		towerTimer = window.setInterval(towerCallback, 1000);
	}
	else {
		clearInterval(towerTimer);
	}
};
towerLabel.appendChild(towerCheck);
towerLabel.appendChild(towerText);
cheatToolbar.appendChild(towerLabel);

// Style the toolbar
cheatToolbar.style.position			= 'absolute';
cheatToolbar.style.bottom			= '0';
cheatToolbar.style.padding			= '4px';
cheatToolbar.style.fontWeight		= 'bold';
cheatToolbar.style.color			= 'LawnGreen';
cheatToolbar.style.textAlign		= 'center';
cheatToolbar.style.backgroundColor	= 'Navy';
cheatToolbar.style.border			= '2px ridge GoldenRod';
cheatToolbar.style.borderRadius		= '8px';
document.body.appendChild(cheatToolbar);

(function (window) {
	function findModuleKeyByExports(modules, predicateFunc) {
		return Object.keys(modules).find(k => predicateFunc(modules[k].exports));
	}
	const id = window['_t'] = (new Date()).getTime();
	window.webpackJsonp(
		[id],
		{
			0: function(module, exports, require) {
				var modulesKey = Object.keys(require).find(k => require[k]['0'] && require[k]['0'].exports);
				var modules = window['_' + id] = require[modulesKey];
				var moduleKey = findModuleKeyByExports(modules, exports => typeof exports.getUser == 'function');
				window._G = require(moduleKey);
				window._U = window._G.getUser();
				moduleKey = findModuleKeyByExports(modules, exports => exports.prototype && exports.prototype.add && exports.prototype.gte);
				window._N = require(moduleKey);
			}
		}
	);
})(window);

const user = window._U;
//user.get("album").get("bossChests").get("tries");

//user.get("multipliers").add("DPS", {value: new window._N('3.0e+3500')});
// работает в Underworld, но игра выбивает ошибку после 1000-го уровня:
// "Network error Error: Batch error at 0,Kill monster fail,Not enough damage. Damage - 4.25E+07, MobHP - 7.62E+07"
//user.get("multipliers").add('DPS', {value: new window._N('3.0e+3500'), validTill: 0}, true, "world");

const counters = window._U.get('counters');
let pev_hp = -1, chest, battle, hp, open = 0;

// AlwaysGemsFromBosses
counters.increment("MBGMS", 1);
// GoldX10
counters.set('TR_G_10', 401);

//window.setInterval(myCallback, 100);

function oneHPCallback() {
	if(window._U === undefined || window._U.get("world").getWorldIndex() === undefined || window._U.get("world").getWorldIndex() === 2) {
		return;
	}

	battle = window._U.get('battle');
	if(battle !== undefined && pev_hp != (hp = battle.get('monsterHP')) && hp > 1) {
		battle.set('monsterHP', 1);
		pev_hp = hp;
	}

	battle = window._U.get('sexpedition').get('battle');
	if(battle !== undefined && pev_hp != (hp = battle.get('monsterHP')) && hp > 1) {
		battle.set('monsterHP', 1);
		pev_hp = hp;
	}
	// window._U.get('raid_bosses').get('battle').get('monsterHP'); // монстры в башне
}

function chestsCallback() {
	const chestPopup = document.body.getElementsByClassName("m-popup openchest")[0];
	if(chestPopup !== undefined) {
		const chestLeftBox = chestPopup.getElementsByClassName("openchest-left-box")[0];
		if(chestLeftBox !== undefined) {
			const chestClose = chestLeftBox.getElementsByClassName("openchest-close-box")[0];
			if(!open && chestClose !== undefined) {
				const btn = chestClose.getElementsByClassName("btnContentWrap")[0]
				if(btn !== undefined) btn.click();
			}

			const chestBoxAll = chestLeftBox.getElementsByClassName("openchest-bonus-box-all")[0];
			if(chestBoxAll !== undefined) {
				const chestBonus = chestBoxAll.getElementsByClassName("openchest-bonus-box free chest")[0];
				if(chestBonus !== undefined) {
					const btn = chestBonus.getElementsByClassName("openchest-bonus-btn free")[0];
					if(btn !== undefined) btn.click();
				}
			}
		}
	}

	if(window._U !== undefined) {
		chest = window._U.get("album").get("bossChests");
		const tries = chest.get("tries");
		if(0 < tries && tries < 3) {
			open++;
			open %= 3;
			// window._U.get("album").get("bossChests").get("chests").models[индекс_от_0_до_2].get("reward") равно undefined при закрытом сундуке
			chest.set("tries", !open ? 3 : 0);
		}
	}
}

function visibleCallback() {
	if(document.body.getElementsByClassName("monster")[0] !== undefined
	&& (document.body.getElementsByClassName("monster")[0].style.display === 'none') !== visibleCheck.checked) {
		document.body.getElementsByClassName("monster")[0].style.display = visibleCheck.checked ? 'none' : '';
	}
}

function lvlUpCallback() {
	if(lvlUpCheck.checked && window._U.get("world").getWorldIndex() !== 2) {
		const box = document.getElementsByClassName("x2-btn-all-box")[0];
		if(box === undefined) {
			return;
		}

		const mult = box.getElementsByClassName("butn")[6];
		if(mult !== undefined && mult.className != "butn check green") mult.click();	// активируем множитель x1000

		const btns = document.getElementsByClassName("all-heroes-box")[0].getElementsByClassName("butn max green");
/*		const btns = document.querySelectorAll(".butn.max.green");
		btns.forEach(function (userItem) {
			userItem.click();
		});
*/		// Начинаем с нижней карты
		let i = btns.length
		while(i-- > 0) {
			btns[i].click();
		}
	}

}
/*
function skillCallback() {
	if(skillCheck.checked) {
		if((skills = document.getElementsByClassName("skills-all")[0].getElementsByClassName("skills-pic")) !== undefined) {
			skillTimeOut = window.setTimeout(useSkill, 100);
		}
	}
}
*/
function activateSkills() {
	if((skills = document.getElementsByClassName("skills-all")[0].getElementsByClassName("skills-pic")) !== undefined) {
		skillTimeOut = window.setTimeout(useSkill, 100);
	}
}

function useSkill() {
	pos = order[usedSkill];
	if(skills[pos] !== undefined && skills[pos].className != "skills-pic idle" && skills[pos].className != "skills-pic in-progress") {
//		console.log("Skill \""+skillNames[pos]+"\" (#"+pos+") used !!!");
		skills[pos].getElementsByClassName("icon")[0].click();
	}

	if(++usedSkill < order.length) {
		skillTimeOut = window.setTimeout(useSkill, 125);
	}
	else {
		usedSkill = 0;
		window.clearTimeout(skillTimeOut);
	}
}

function fadeCallback() {
	if(fadeCheck.checked) {
		removeFade("screen-blend-55");
		removeFade("ms-edge");
		removeFade("ms-edge");
	}
}

function removeFade(classname) {
	let element = document.getElementsByClassName(classname)[0]
	if(element !== undefined) element.remove();
}

function towerCallback() {
	const towerPopup = document.getElementsByClassName("m-popup tower-relics-pop ")[0];
	if(towerPopup !== undefined) {
		const towerPopupBtn = towerPopup.getElementsByClassName("color-btn purple")[0];
		if(towerPopupBtn !== undefined) {
			if(towerPopupBtn.getElementsByClassName("f-diamond")[0] === undefined && towerPopupBtn.getElementsByClassName("f-diamond")[1] === undefined && towerPopupBtn.getElementsByClassName("f-diamond")[2] === undefined) {
				document.getElementsByClassName("m-popup tower-relics-pop ")[0].getElementsByClassName("color-btn purple")[1].click();
				window.setTimeout(closeTowerPopup, 100, towerPopup);
			}
		}
		return;
	}

	const towerBox = document.getElementsByClassName("tower-box-all")[0];
	if(towerBox !== undefined) {
		const towerScroll = towerBox.getElementsByClassName("all-tower-scroll ")[0];
		if(towerScroll !== undefined) {
			const towerWall = towerScroll.getElementsByClassName("tower-wall a1")[0];
			if(towerWall !== undefined) {
				towerWall.getElementsByClassName("color-btn-text")[0].click();
//				console.log("Room #"+towerWall.getElementsByClassName("tower-counter")[0].innerHTML+" joined."); // в комнатах супербоссов неправильный номер
			}
		}
	}
}

function closeTowerPopup(towerPopup) {
	towerPopup.getElementsByClassName("btn-close-x")[0].click();
}
