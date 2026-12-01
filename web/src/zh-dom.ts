// SPDX-License-Identifier: MIT
// 在 DOM 上统一做英文 → 中文替换：组件、菜单、对话框、tooltip 全都覆盖，
// 不需要逐个改 182 个源文件，上游更新时也不冲突。
// 只替换命中词典的文本；未命中保持英文，因此不会破坏功能。

import { zh } from "./zh.ts";

const SKIP = new Set(["SCRIPT", "STYLE", "TEXTAREA", "INPUT", "CODE", "PRE"]);
// 终端/控制台的内容由 boot.ts 自己处理（zh()），DOM 层必须跳过，
// 否则会把启动标记「OK」误译成按钮文案，也会破坏等宽对齐。
const SKIP_CLASS = ["wterm", "term-stack", "term-row", "term-grid", "term-tab"];
const ATTRS = ["title", "aria-label", "placeholder", "alt"];

function skipped(el: Element): boolean {
	if (SKIP.has(el.tagName)) return true;
	const c = el.classList;
	if (!c || !c.length) return false;
	for (const k of SKIP_CLASS) if (c.contains(k)) return true;
	return false;
}

function inSkipped(node: Node | null): boolean {
	for (let n = node?.parentElement ?? null; n; n = n.parentElement) {
		if (skipped(n)) return true;
	}
	return false;
}

function fixText(node: Text) {
	if (inSkipped(node)) return;
	const v = node.nodeValue;
	if (!v) return;
	const t = v.trim();
	if (t.length < 2 || t.length > 200) return;
	const out = zh(t);
	if (out !== t) node.nodeValue = v.replace(t, out);
}

function fixElement(el: Element) {
	if (skipped(el)) return;
	for (const a of ATTRS) {
		const v = el.getAttribute(a);
		if (!v) continue;
		const t = v.trim();
		const out = zh(t);
		if (out !== t) el.setAttribute(a, out);
	}
}

function walk(node: Node) {
	if (node.nodeType === 3) return fixText(node as Text);
	if (node.nodeType !== 1) return;
	const el = node as Element;
	if (skipped(el)) return;
	fixElement(el);
	for (let c = el.firstChild; c; c = c.nextSibling) walk(c);
}

export function installZhDom() {
	const run = () => {
		if (document.body) walk(document.body);
	};
	if (document.readyState === "loading") {
		document.addEventListener("DOMContentLoaded", run, { once: true });
	} else {
		run();
	}

	const mo = new MutationObserver((records) => {
		for (const r of records) {
			if (r.type === "characterData") {
				if (r.target && !inSkipped(r.target)) fixText(r.target as Text);
				continue;
			}
			if (r.type === "attributes") {
				if (r.target) fixElement(r.target as Element);
				continue;
			}
			for (const n of r.addedNodes) walk(n);
			if (r.target && r.target.nodeType === 1) fixElement(r.target as Element);
		}
	});
	mo.observe(document.body ?? document.documentElement, {
		childList: true,
		subtree: true,
		characterData: true,
		attributes: true,
		attributeFilter: ATTRS,
	});
}
