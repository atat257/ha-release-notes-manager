/**
 * @license
 * Copyright 2019 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const M = globalThis, j = M.ShadowRoot && (M.ShadyCSS === void 0 || M.ShadyCSS.nativeShadow) && "adoptedStyleSheets" in Document.prototype && "replace" in CSSStyleSheet.prototype, V = Symbol(), G = /* @__PURE__ */ new WeakMap();
let de = class {
  constructor(e, t, s) {
    if (this._$cssResult$ = !0, s !== V) throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");
    this.cssText = e, this.t = t;
  }
  get styleSheet() {
    let e = this.o;
    const t = this.t;
    if (j && e === void 0) {
      const s = t !== void 0 && t.length === 1;
      s && (e = G.get(t)), e === void 0 && ((this.o = e = new CSSStyleSheet()).replaceSync(this.cssText), s && G.set(t, e));
    }
    return e;
  }
  toString() {
    return this.cssText;
  }
};
const $e = (i) => new de(typeof i == "string" ? i : i + "", void 0, V), ye = (i, ...e) => {
  const t = i.length === 1 ? i[0] : e.reduce((s, r, n) => s + ((a) => {
    if (a._$cssResult$ === !0) return a.cssText;
    if (typeof a == "number") return a;
    throw Error("Value passed to 'css' function must be a 'css' function result: " + a + ". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.");
  })(r) + i[n + 1], i[0]);
  return new de(t, i, V);
}, we = (i, e) => {
  if (j) i.adoptedStyleSheets = e.map((t) => t instanceof CSSStyleSheet ? t : t.styleSheet);
  else for (const t of e) {
    const s = document.createElement("style"), r = M.litNonce;
    r !== void 0 && s.setAttribute("nonce", r), s.textContent = t.cssText, i.appendChild(s);
  }
}, X = j ? (i) => i : (i) => i instanceof CSSStyleSheet ? ((e) => {
  let t = "";
  for (const s of e.cssRules) t += s.cssText;
  return $e(t);
})(i) : i;
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const { is: xe, defineProperty: Ae, getOwnPropertyDescriptor: ke, getOwnPropertyNames: Se, getOwnPropertySymbols: Ee, getPrototypeOf: Ce } = Object, L = globalThis, Y = L.trustedTypes, Te = Y ? Y.emptyScript : "", Ue = L.reactiveElementPolyfillSupport, E = (i, e) => i, I = { toAttribute(i, e) {
  switch (e) {
    case Boolean:
      i = i ? Te : null;
      break;
    case Object:
    case Array:
      i = i == null ? i : JSON.stringify(i);
  }
  return i;
}, fromAttribute(i, e) {
  let t = i;
  switch (e) {
    case Boolean:
      t = i !== null;
      break;
    case Number:
      t = i === null ? null : Number(i);
      break;
    case Object:
    case Array:
      try {
        t = JSON.parse(i);
      } catch {
        t = null;
      }
  }
  return t;
} }, W = (i, e) => !xe(i, e), J = { attribute: !0, type: String, converter: I, reflect: !1, useDefault: !1, hasChanged: W };
Symbol.metadata ??= Symbol("metadata"), L.litPropertyMetadata ??= /* @__PURE__ */ new WeakMap();
let x = class extends HTMLElement {
  static addInitializer(e) {
    this._$Ei(), (this.l ??= []).push(e);
  }
  static get observedAttributes() {
    return this.finalize(), this._$Eh && [...this._$Eh.keys()];
  }
  static createProperty(e, t = J) {
    if (t.state && (t.attribute = !1), this._$Ei(), this.prototype.hasOwnProperty(e) && ((t = Object.create(t)).wrapped = !0), this.elementProperties.set(e, t), !t.noAccessor) {
      const s = Symbol(), r = this.getPropertyDescriptor(e, s, t);
      r !== void 0 && Ae(this.prototype, e, r);
    }
  }
  static getPropertyDescriptor(e, t, s) {
    const { get: r, set: n } = ke(this.prototype, e) ?? { get() {
      return this[t];
    }, set(a) {
      this[t] = a;
    } };
    return { get: r, set(a) {
      const o = r?.call(this);
      n?.call(this, a), this.requestUpdate(e, o, s);
    }, configurable: !0, enumerable: !0 };
  }
  static getPropertyOptions(e) {
    return this.elementProperties.get(e) ?? J;
  }
  static _$Ei() {
    if (this.hasOwnProperty(E("elementProperties"))) return;
    const e = Ce(this);
    e.finalize(), e.l !== void 0 && (this.l = [...e.l]), this.elementProperties = new Map(e.elementProperties);
  }
  static finalize() {
    if (this.hasOwnProperty(E("finalized"))) return;
    if (this.finalized = !0, this._$Ei(), this.hasOwnProperty(E("properties"))) {
      const t = this.properties, s = [...Se(t), ...Ee(t)];
      for (const r of s) this.createProperty(r, t[r]);
    }
    const e = this[Symbol.metadata];
    if (e !== null) {
      const t = litPropertyMetadata.get(e);
      if (t !== void 0) for (const [s, r] of t) this.elementProperties.set(s, r);
    }
    this._$Eh = /* @__PURE__ */ new Map();
    for (const [t, s] of this.elementProperties) {
      const r = this._$Eu(t, s);
      r !== void 0 && this._$Eh.set(r, t);
    }
    this.elementStyles = this.finalizeStyles(this.styles);
  }
  static finalizeStyles(e) {
    const t = [];
    if (Array.isArray(e)) {
      const s = new Set(e.flat(1 / 0).reverse());
      for (const r of s) t.unshift(X(r));
    } else e !== void 0 && t.push(X(e));
    return t;
  }
  static _$Eu(e, t) {
    const s = t.attribute;
    return s === !1 ? void 0 : typeof s == "string" ? s : typeof e == "string" ? e.toLowerCase() : void 0;
  }
  constructor() {
    super(), this._$Ep = void 0, this.isUpdatePending = !1, this.hasUpdated = !1, this._$Em = null, this._$Ev();
  }
  _$Ev() {
    this._$ES = new Promise((e) => this.enableUpdating = e), this._$AL = /* @__PURE__ */ new Map(), this._$E_(), this.requestUpdate(), this.constructor.l?.forEach((e) => e(this));
  }
  addController(e) {
    (this._$EO ??= /* @__PURE__ */ new Set()).add(e), this.renderRoot !== void 0 && this.isConnected && e.hostConnected?.();
  }
  removeController(e) {
    this._$EO?.delete(e);
  }
  _$E_() {
    const e = /* @__PURE__ */ new Map(), t = this.constructor.elementProperties;
    for (const s of t.keys()) this.hasOwnProperty(s) && (e.set(s, this[s]), delete this[s]);
    e.size > 0 && (this._$Ep = e);
  }
  createRenderRoot() {
    const e = this.shadowRoot ?? this.attachShadow(this.constructor.shadowRootOptions);
    return we(e, this.constructor.elementStyles), e;
  }
  connectedCallback() {
    this.renderRoot ??= this.createRenderRoot(), this.enableUpdating(!0), this._$EO?.forEach((e) => e.hostConnected?.());
  }
  enableUpdating(e) {
  }
  disconnectedCallback() {
    this._$EO?.forEach((e) => e.hostDisconnected?.());
  }
  attributeChangedCallback(e, t, s) {
    this._$AK(e, s);
  }
  _$ET(e, t) {
    const s = this.constructor.elementProperties.get(e), r = this.constructor._$Eu(e, s);
    if (r !== void 0 && s.reflect === !0) {
      const n = (s.converter?.toAttribute !== void 0 ? s.converter : I).toAttribute(t, s.type);
      this._$Em = e, n == null ? this.removeAttribute(r) : this.setAttribute(r, n), this._$Em = null;
    }
  }
  _$AK(e, t) {
    const s = this.constructor, r = s._$Eh.get(e);
    if (r !== void 0 && this._$Em !== r) {
      const n = s.getPropertyOptions(r), a = typeof n.converter == "function" ? { fromAttribute: n.converter } : n.converter?.fromAttribute !== void 0 ? n.converter : I;
      this._$Em = r;
      const o = a.fromAttribute(t, n.type);
      this[r] = o ?? this._$Ej?.get(r) ?? o, this._$Em = null;
    }
  }
  requestUpdate(e, t, s, r = !1, n) {
    if (e !== void 0) {
      const a = this.constructor;
      if (r === !1 && (n = this[e]), s ??= a.getPropertyOptions(e), !((s.hasChanged ?? W)(n, t) || s.useDefault && s.reflect && n === this._$Ej?.get(e) && !this.hasAttribute(a._$Eu(e, s)))) return;
      this.C(e, t, s);
    }
    this.isUpdatePending === !1 && (this._$ES = this._$EP());
  }
  C(e, t, { useDefault: s, reflect: r, wrapped: n }, a) {
    s && !(this._$Ej ??= /* @__PURE__ */ new Map()).has(e) && (this._$Ej.set(e, a ?? t ?? this[e]), n !== !0 || a !== void 0) || (this._$AL.has(e) || (this.hasUpdated || s || (t = void 0), this._$AL.set(e, t)), r === !0 && this._$Em !== e && (this._$Eq ??= /* @__PURE__ */ new Set()).add(e));
  }
  async _$EP() {
    this.isUpdatePending = !0;
    try {
      await this._$ES;
    } catch (t) {
      Promise.reject(t);
    }
    const e = this.scheduleUpdate();
    return e != null && await e, !this.isUpdatePending;
  }
  scheduleUpdate() {
    return this.performUpdate();
  }
  performUpdate() {
    if (!this.isUpdatePending) return;
    if (!this.hasUpdated) {
      if (this.renderRoot ??= this.createRenderRoot(), this._$Ep) {
        for (const [r, n] of this._$Ep) this[r] = n;
        this._$Ep = void 0;
      }
      const s = this.constructor.elementProperties;
      if (s.size > 0) for (const [r, n] of s) {
        const { wrapped: a } = n, o = this[r];
        a !== !0 || this._$AL.has(r) || o === void 0 || this.C(r, void 0, n, o);
      }
    }
    let e = !1;
    const t = this._$AL;
    try {
      e = this.shouldUpdate(t), e ? (this.willUpdate(t), this._$EO?.forEach((s) => s.hostUpdate?.()), this.update(t)) : this._$EM();
    } catch (s) {
      throw e = !1, this._$EM(), s;
    }
    e && this._$AE(t);
  }
  willUpdate(e) {
  }
  _$AE(e) {
    this._$EO?.forEach((t) => t.hostUpdated?.()), this.hasUpdated || (this.hasUpdated = !0, this.firstUpdated(e)), this.updated(e);
  }
  _$EM() {
    this._$AL = /* @__PURE__ */ new Map(), this.isUpdatePending = !1;
  }
  get updateComplete() {
    return this.getUpdateComplete();
  }
  getUpdateComplete() {
    return this._$ES;
  }
  shouldUpdate(e) {
    return !0;
  }
  update(e) {
    this._$Eq &&= this._$Eq.forEach((t) => this._$ET(t, this[t])), this._$EM();
  }
  updated(e) {
  }
  firstUpdated(e) {
  }
};
x.elementStyles = [], x.shadowRootOptions = { mode: "open" }, x[E("elementProperties")] = /* @__PURE__ */ new Map(), x[E("finalized")] = /* @__PURE__ */ new Map(), Ue?.({ ReactiveElement: x }), (L.reactiveElementVersions ??= []).push("2.1.2");
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const K = globalThis, Q = (i) => i, H = K.trustedTypes, ee = H ? H.createPolicy("lit-html", { createHTML: (i) => i }) : void 0, ce = "$lit$", m = `lit$${Math.random().toFixed(9).slice(2)}$`, ue = "?" + m, Ne = `<${ue}>`, w = document, T = () => w.createComment(""), U = (i) => i === null || typeof i != "object" && typeof i != "function", Z = Array.isArray, Oe = (i) => Z(i) || typeof i?.[Symbol.iterator] == "function", B = `[ 	
\f\r]`, S = /<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g, te = /-->/g, se = />/g, $ = RegExp(`>|${B}(?:([^\\s"'>=/]+)(${B}*=${B}*(?:[^ 	
\f\r"'\`<>=]|("|')|))|$)`, "g"), re = /'/g, ie = /"/g, pe = /^(?:script|style|textarea|title)$/i, ge = (i) => (e, ...t) => ({ _$litType$: i, strings: e, values: t }), c = ge(1), fe = ge(2), A = Symbol.for("lit-noChange"), h = Symbol.for("lit-nothing"), ne = /* @__PURE__ */ new WeakMap(), y = w.createTreeWalker(w, 129);
function be(i, e) {
  if (!Z(i) || !i.hasOwnProperty("raw")) throw Error("invalid template strings array");
  return ee !== void 0 ? ee.createHTML(e) : e;
}
const Pe = (i, e) => {
  const t = i.length - 1, s = [];
  let r, n = e === 2 ? "<svg>" : e === 3 ? "<math>" : "", a = S;
  for (let o = 0; o < t; o++) {
    const l = i[o];
    let u, p, d = -1, f = 0;
    for (; f < l.length && (a.lastIndex = f, p = a.exec(l), p !== null); ) f = a.lastIndex, a === S ? p[1] === "!--" ? a = te : p[1] !== void 0 ? a = se : p[2] !== void 0 ? (pe.test(p[2]) && (r = RegExp("</" + p[2], "g")), a = $) : p[3] !== void 0 && (a = $) : a === $ ? p[0] === ">" ? (a = r ?? S, d = -1) : p[1] === void 0 ? d = -2 : (d = a.lastIndex - p[2].length, u = p[1], a = p[3] === void 0 ? $ : p[3] === '"' ? ie : re) : a === ie || a === re ? a = $ : a === te || a === se ? a = S : (a = $, r = void 0);
    const _ = a === $ && i[o + 1].startsWith("/>") ? " " : "";
    n += a === S ? l + Ne : d >= 0 ? (s.push(u), l.slice(0, d) + ce + l.slice(d) + m + _) : l + m + (d === -2 ? o : _);
  }
  return [be(i, n + (i[t] || "<?>") + (e === 2 ? "</svg>" : e === 3 ? "</math>" : "")), s];
};
class N {
  constructor({ strings: e, _$litType$: t }, s) {
    let r;
    this.parts = [];
    let n = 0, a = 0;
    const o = e.length - 1, l = this.parts, [u, p] = Pe(e, t);
    if (this.el = N.createElement(u, s), y.currentNode = this.el.content, t === 2 || t === 3) {
      const d = this.el.content.firstChild;
      d.replaceWith(...d.childNodes);
    }
    for (; (r = y.nextNode()) !== null && l.length < o; ) {
      if (r.nodeType === 1) {
        if (r.hasAttributes()) for (const d of r.getAttributeNames()) if (d.endsWith(ce)) {
          const f = p[a++], _ = r.getAttribute(d).split(m), P = /([.?@])?(.*)/.exec(f);
          l.push({ type: 1, index: n, name: P[2], strings: _, ctor: P[1] === "." ? Me : P[1] === "?" ? Ie : P[1] === "@" ? He : z }), r.removeAttribute(d);
        } else d.startsWith(m) && (l.push({ type: 6, index: n }), r.removeAttribute(d));
        if (pe.test(r.tagName)) {
          const d = r.textContent.split(m), f = d.length - 1;
          if (f > 0) {
            r.textContent = H ? H.emptyScript : "";
            for (let _ = 0; _ < f; _++) r.append(d[_], T()), y.nextNode(), l.push({ type: 2, index: ++n });
            r.append(d[f], T());
          }
        }
      } else if (r.nodeType === 8) if (r.data === ue) l.push({ type: 2, index: n });
      else {
        let d = -1;
        for (; (d = r.data.indexOf(m, d + 1)) !== -1; ) l.push({ type: 7, index: n }), d += m.length - 1;
      }
      n++;
    }
  }
  static createElement(e, t) {
    const s = w.createElement("template");
    return s.innerHTML = e, s;
  }
}
function k(i, e, t = i, s) {
  if (e === A) return e;
  let r = s !== void 0 ? t._$Co?.[s] : t._$Cl;
  const n = U(e) ? void 0 : e._$litDirective$;
  return r?.constructor !== n && (r?._$AO?.(!1), n === void 0 ? r = void 0 : (r = new n(i), r._$AT(i, t, s)), s !== void 0 ? (t._$Co ??= [])[s] = r : t._$Cl = r), r !== void 0 && (e = k(i, r._$AS(i, e.values), r, s)), e;
}
class Re {
  constructor(e, t) {
    this._$AV = [], this._$AN = void 0, this._$AD = e, this._$AM = t;
  }
  get parentNode() {
    return this._$AM.parentNode;
  }
  get _$AU() {
    return this._$AM._$AU;
  }
  u(e) {
    const { el: { content: t }, parts: s } = this._$AD, r = (e?.creationScope ?? w).importNode(t, !0);
    y.currentNode = r;
    let n = y.nextNode(), a = 0, o = 0, l = s[0];
    for (; l !== void 0; ) {
      if (a === l.index) {
        let u;
        l.type === 2 ? u = new O(n, n.nextSibling, this, e) : l.type === 1 ? u = new l.ctor(n, l.name, l.strings, this, e) : l.type === 6 && (u = new De(n, this, e)), this._$AV.push(u), l = s[++o];
      }
      a !== l?.index && (n = y.nextNode(), a++);
    }
    return y.currentNode = w, r;
  }
  p(e) {
    let t = 0;
    for (const s of this._$AV) s !== void 0 && (s.strings !== void 0 ? (s._$AI(e, s, t), t += s.strings.length - 2) : s._$AI(e[t])), t++;
  }
}
class O {
  get _$AU() {
    return this._$AM?._$AU ?? this._$Cv;
  }
  constructor(e, t, s, r) {
    this.type = 2, this._$AH = h, this._$AN = void 0, this._$AA = e, this._$AB = t, this._$AM = s, this.options = r, this._$Cv = r?.isConnected ?? !0;
  }
  get parentNode() {
    let e = this._$AA.parentNode;
    const t = this._$AM;
    return t !== void 0 && e?.nodeType === 11 && (e = t.parentNode), e;
  }
  get startNode() {
    return this._$AA;
  }
  get endNode() {
    return this._$AB;
  }
  _$AI(e, t = this) {
    e = k(this, e, t), U(e) ? e === h || e == null || e === "" ? (this._$AH !== h && this._$AR(), this._$AH = h) : e !== this._$AH && e !== A && this._(e) : e._$litType$ !== void 0 ? this.$(e) : e.nodeType !== void 0 ? this.T(e) : Oe(e) ? this.k(e) : this._(e);
  }
  O(e) {
    return this._$AA.parentNode.insertBefore(e, this._$AB);
  }
  T(e) {
    this._$AH !== e && (this._$AR(), this._$AH = this.O(e));
  }
  _(e) {
    this._$AH !== h && U(this._$AH) ? this._$AA.nextSibling.data = e : this.T(w.createTextNode(e)), this._$AH = e;
  }
  $(e) {
    const { values: t, _$litType$: s } = e, r = typeof s == "number" ? this._$AC(e) : (s.el === void 0 && (s.el = N.createElement(be(s.h, s.h[0]), this.options)), s);
    if (this._$AH?._$AD === r) this._$AH.p(t);
    else {
      const n = new Re(r, this), a = n.u(this.options);
      n.p(t), this.T(a), this._$AH = n;
    }
  }
  _$AC(e) {
    let t = ne.get(e.strings);
    return t === void 0 && ne.set(e.strings, t = new N(e)), t;
  }
  k(e) {
    Z(this._$AH) || (this._$AH = [], this._$AR());
    const t = this._$AH;
    let s, r = 0;
    for (const n of e) r === t.length ? t.push(s = new O(this.O(T()), this.O(T()), this, this.options)) : s = t[r], s._$AI(n), r++;
    r < t.length && (this._$AR(s && s._$AB.nextSibling, r), t.length = r);
  }
  _$AR(e = this._$AA.nextSibling, t) {
    for (this._$AP?.(!1, !0, t); e !== this._$AB; ) {
      const s = Q(e).nextSibling;
      Q(e).remove(), e = s;
    }
  }
  setConnected(e) {
    this._$AM === void 0 && (this._$Cv = e, this._$AP?.(e));
  }
}
class z {
  get tagName() {
    return this.element.tagName;
  }
  get _$AU() {
    return this._$AM._$AU;
  }
  constructor(e, t, s, r, n) {
    this.type = 1, this._$AH = h, this._$AN = void 0, this.element = e, this.name = t, this._$AM = r, this.options = n, s.length > 2 || s[0] !== "" || s[1] !== "" ? (this._$AH = Array(s.length - 1).fill(new String()), this.strings = s) : this._$AH = h;
  }
  _$AI(e, t = this, s, r) {
    const n = this.strings;
    let a = !1;
    if (n === void 0) e = k(this, e, t, 0), a = !U(e) || e !== this._$AH && e !== A, a && (this._$AH = e);
    else {
      const o = e;
      let l, u;
      for (e = n[0], l = 0; l < n.length - 1; l++) u = k(this, o[s + l], t, l), u === A && (u = this._$AH[l]), a ||= !U(u) || u !== this._$AH[l], u === h ? e = h : e !== h && (e += (u ?? "") + n[l + 1]), this._$AH[l] = u;
    }
    a && !r && this.j(e);
  }
  j(e) {
    e === h ? this.element.removeAttribute(this.name) : this.element.setAttribute(this.name, e ?? "");
  }
}
class Me extends z {
  constructor() {
    super(...arguments), this.type = 3;
  }
  j(e) {
    this.element[this.name] = e === h ? void 0 : e;
  }
}
class Ie extends z {
  constructor() {
    super(...arguments), this.type = 4;
  }
  j(e) {
    this.element.toggleAttribute(this.name, !!e && e !== h);
  }
}
class He extends z {
  constructor(e, t, s, r, n) {
    super(e, t, s, r, n), this.type = 5;
  }
  _$AI(e, t = this) {
    if ((e = k(this, e, t, 0) ?? h) === A) return;
    const s = this._$AH, r = e === h && s !== h || e.capture !== s.capture || e.once !== s.once || e.passive !== s.passive, n = e !== h && (s === h || r);
    r && this.element.removeEventListener(this.name, this, s), n && this.element.addEventListener(this.name, this, e), this._$AH = e;
  }
  handleEvent(e) {
    typeof this._$AH == "function" ? this._$AH.call(this.options?.host ?? this.element, e) : this._$AH.handleEvent(e);
  }
}
class De {
  constructor(e, t, s) {
    this.element = e, this.type = 6, this._$AN = void 0, this._$AM = t, this.options = s;
  }
  get _$AU() {
    return this._$AM._$AU;
  }
  _$AI(e) {
    k(this, e);
  }
}
const Le = K.litHtmlPolyfillSupport;
Le?.(N, O), (K.litHtmlVersions ??= []).push("3.3.3");
const ze = (i, e, t) => {
  const s = t?.renderBefore ?? e;
  let r = s._$litPart$;
  if (r === void 0) {
    const n = t?.renderBefore ?? null;
    s._$litPart$ = r = new O(e.insertBefore(T(), n), n, void 0, t ?? {});
  }
  return r._$AI(i), r;
};
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const q = globalThis;
class C extends x {
  constructor() {
    super(...arguments), this.renderOptions = { host: this }, this._$Do = void 0;
  }
  createRenderRoot() {
    const e = super.createRenderRoot();
    return this.renderOptions.renderBefore ??= e.firstChild, e;
  }
  update(e) {
    const t = this.render();
    this.hasUpdated || (this.renderOptions.isConnected = this.isConnected), super.update(e), this._$Do = ze(t, this.renderRoot, this.renderOptions);
  }
  connectedCallback() {
    super.connectedCallback(), this._$Do?.setConnected(!0);
  }
  disconnectedCallback() {
    super.disconnectedCallback(), this._$Do?.setConnected(!1);
  }
  render() {
    return A;
  }
}
C._$litElement$ = !0, C.finalized = !0, q.litElementHydrateSupport?.({ LitElement: C });
const Be = q.litElementPolyfillSupport;
Be?.({ LitElement: C });
(q.litElementVersions ??= []).push("4.2.2");
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const Fe = { attribute: !0, type: String, converter: I, reflect: !1, hasChanged: W }, je = (i = Fe, e, t) => {
  const { kind: s, metadata: r } = t;
  let n = globalThis.litPropertyMetadata.get(r);
  if (n === void 0 && globalThis.litPropertyMetadata.set(r, n = /* @__PURE__ */ new Map()), s === "setter" && ((i = Object.create(i)).wrapped = !0), n.set(t.name, i), s === "accessor") {
    const { name: a } = t;
    return { set(o) {
      const l = e.get.call(this);
      e.set.call(this, o), this.requestUpdate(a, l, i, !0, o);
    }, init(o) {
      return o !== void 0 && this.C(a, void 0, i, o), o;
    } };
  }
  if (s === "setter") {
    const { name: a } = t;
    return function(o) {
      const l = this[a];
      e.call(this, o), this.requestUpdate(a, l, i, !0, o);
    };
  }
  throw Error("Unsupported decorator location: " + s);
};
function _e(i) {
  return (e, t) => typeof t == "object" ? je(i, e, t) : ((s, r, n) => {
    const a = r.hasOwnProperty(n);
    return r.constructor.createProperty(n, s), a ? Object.getOwnPropertyDescriptor(r, n) : void 0;
  })(i, e, t);
}
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
function v(i) {
  return _e({ ...i, state: !0, attribute: !1 });
}
function Ve(i) {
  return i.callWS({ type: "release_notes_manager/data" });
}
function We(i, e) {
  return i.connection.subscribeMessage(() => e(), {
    type: "release_notes_manager/subscribe"
  });
}
function Ke(i, e) {
  const t = () => e();
  return i.connection.addEventListener("ready", t), () => i.connection.removeEventListener("ready", t);
}
const Ze = {
  de: {
    defaultTitle: "Release Notes",
    showNewestOnly: "Nur neuestes Release anzeigen",
    search: "Suchen …",
    searchLabel: "Suchen",
    category: "Kategorie",
    allCategories: "Alle Kategorien",
    loadFailed: "Die Release Notes konnten nicht geladen werden.",
    retry: "Erneut versuchen",
    loading: "Lädt",
    noReleases: "Noch keine Releases vorhanden.",
    noMatches: "Keine Releases gefunden.",
    loadMore: "Weitere Releases laden ({count} verbleibend)",
    version: "Version {version}",
    current: "Aktuell",
    feature: "Feature",
    features: "Features",
    change: "Änderung",
    changes: "Änderungen",
    issue: "Fehler",
    issues: "Fehler",
    newFeatures: "Neue Features",
    changesAndFixes: "Änderungen / Bugfixes",
    knownIssues: "Bekannte Fehler",
    resolvedIn: "Gelöst in {version}"
  },
  en: {
    defaultTitle: "Release Notes",
    showNewestOnly: "Show newest release only",
    search: "Search …",
    searchLabel: "Search",
    category: "Category",
    allCategories: "All categories",
    loadFailed: "The release notes could not be loaded.",
    retry: "Try again",
    loading: "Loading",
    noReleases: "No releases yet.",
    noMatches: "No releases found.",
    loadMore: "Load more releases ({count} remaining)",
    version: "Version {version}",
    current: "Current",
    feature: "feature",
    features: "features",
    change: "change",
    changes: "changes",
    issue: "known issue",
    issues: "known issues",
    newFeatures: "New features",
    changesAndFixes: "Changes / bug fixes",
    knownIssues: "Known issues",
    resolvedIn: "Fixed in {version}"
  }
};
function qe(i) {
  return (i ?? "").toLowerCase().startsWith("de") ? "de" : "en";
}
function Ge(i, e, t = {}) {
  return Ze[i][e].replace(/\{(\w+)\}/g, (s, r) => String(t[r] ?? ""));
}
const Xe = {
  general: { de: "Allgemein", en: "General" },
  heating: { de: "Heizung", en: "Heating" },
  energy: { de: "Energie", en: "Energy" },
  automation: { de: "Automation", en: "Automation" },
  device: { de: "Gerät", en: "Device" },
  integration: { de: "Integration", en: "Integration" },
  component: { de: "Komponente", en: "Component" },
  ui: { de: "UI/UX", en: "UI/UX" },
  performance: { de: "Performance", en: "Performance" },
  security: { de: "Sicherheit", en: "Security" },
  bugfix: { de: "Bugfix", en: "Bug fix" },
  breaking: { de: "Breaking Change", en: "Breaking change" },
  update: { de: "Update", en: "Update" }
}, F = { de: "Integration / Addon", en: "Integration / Add-on" };
function ae(i, e) {
  const t = Xe[e.id];
  return t && (e.label === t.de || e.label === t.en) ? t[i] : e.label === F.de || e.label === F.en ? F[i] : e.label;
}
const Ye = { DMY: "en-GB", MDY: "en-US", YMD: "sv-SE" };
function Je(i, e, t) {
  if (!i)
    return "";
  const [s, r, n] = i.split("-"), a = new Date(Date.UTC(Number(s), Number(r) - 1, Number(n)));
  if (Number.isNaN(a.getTime()))
    return i;
  const o = t?.date_format ? Ye[t.date_format] : void 0;
  try {
    if (o)
      return new Intl.DateTimeFormat(o, { year: "numeric", month: "2-digit", day: "2-digit", timeZone: "UTC" }).format(a);
    if (t?.date_format === "system")
      return new Intl.DateTimeFormat(void 0, { dateStyle: "medium", timeZone: "UTC" }).format(a);
    if (t?.date_format === "language" && t.language)
      return new Intl.DateTimeFormat(t.language, { dateStyle: "medium", timeZone: "UTC" }).format(a);
  } catch {
  }
  return e === "de" ? `${n}.${r}.${s}` : new Intl.DateTimeFormat("en", { dateStyle: "medium", timeZone: "UTC" }).format(a);
}
const Qe = [
  "white",
  "gray",
  "black",
  "red",
  "orange",
  "yellow",
  "green",
  "blue-light",
  "blue-dark",
  "purple",
  "pink"
], et = {
  white: "white",
  gray: "gray",
  slate: "gray",
  zinc: "gray",
  neutral: "gray",
  stone: "gray",
  black: "black",
  red: "red",
  rose: "pink",
  orange: "orange",
  amber: "yellow",
  yellow: "yellow",
  green: "green",
  emerald: "green",
  lime: "green",
  teal: "green",
  sky: "blue-light",
  cyan: "blue-light",
  indigo: "blue-dark",
  violet: "purple",
  purple: "purple",
  fuchsia: "pink",
  pink: "pink"
};
function tt(i) {
  if (Qe.includes(i ?? ""))
    return i;
  const e = /bg-([a-z]+)(?:-(\d+))?/.exec(i ?? "");
  if (!e)
    return "gray";
  const t = e[1], s = Number.parseInt(e[2] ?? "0", 10);
  return t === "blue" ? s >= 500 ? "blue-dark" : "blue-light" : t === "gray" && s >= 700 ? "black" : et[t] ?? "gray";
}
function st(i, e) {
  const t = e || "general";
  return i.find((s) => s.id === t) ?? { id: t, label: t, color: "gray" };
}
function rt(i) {
  const e = [...i].sort(
    (t, s) => new Date(s.date).getTime() - new Date(t.date).getTime() || s.id - t.id
  );
  return e.length > 0 ? e[0].id : null;
}
function it(i, e, t) {
  const s = e.trim().toLowerCase();
  return i.filter((r) => {
    const n = !s || JSON.stringify(r).toLowerCase().includes(s), a = t === "all" || (r.features ?? []).some((o) => o.category === t) || (r.changes ?? []).some((o) => o.category === t);
    return n && a;
  });
}
function me(i) {
  return (i.knownIssues ?? []).filter((e) => e.status !== "resolved");
}
function ve(i) {
  return (i.knownIssues ?? []).filter(
    (e) => e.status === "resolved" && e.resolvedInVersion === i.version
  );
}
function nt(i) {
  return {
    features: (i.features ?? []).length,
    changes: (i.changes ?? []).length + ve(i).length,
    issues: me(i).length
  };
}
const at = ye`
  :host {
    display: block;
    color: var(--primary-text-color);
    background: var(--ha-card-background, var(--card-background-color, #fff));
    border: var(--ha-card-border-width, 1px) solid var(--ha-card-border-color, var(--divider-color, transparent));
    border-radius: var(--ha-card-border-radius, 12px);
    box-shadow: var(--ha-card-box-shadow, none);
    overflow: hidden;
    --rn-muted: var(--secondary-text-color);
    --rn-line: var(--divider-color, rgba(127, 127, 127, 0.3));
    --rn-surface: var(--ha-card-background, var(--card-background-color, #fff));
    --rn-accent: var(--primary-color, #03a9f4);
    --rn-head-bg: color-mix(in srgb, var(--primary-text-color, #000) 4%, transparent);
    --rn-success: var(--success-color, #43a047);
    --rn-warning: var(--warning-color, #ffa600);
    --rn-info: var(--info-color, #039be5);

    /* Kategorie-Farben (hell), Kontrast >= 4,5:1 */
    --lbl-white-bg: #ffffff; --lbl-white-fg: #202124; --lbl-white-bd: #bfc3c9;
    --lbl-gray-bg: #e8eaed; --lbl-gray-fg: #3c4043;
    --lbl-black-bg: #2b2d31; --lbl-black-fg: #ffffff;
    --lbl-red-bg: #fde2e1; --lbl-red-fg: #a3221b;
    --lbl-orange-bg: #ffe8d4; --lbl-orange-fg: #9a3d0a;
    --lbl-yellow-bg: #fdf1c4; --lbl-yellow-fg: #6f4a00;
    --lbl-green-bg: #dcf3e3; --lbl-green-fg: #1b6b36;
    --lbl-blue-light-bg: #d6e9fc; --lbl-blue-light-fg: #144f8a;
    --lbl-blue-dark-bg: #1f5fbf; --lbl-blue-dark-fg: #ffffff;
    --lbl-purple-bg: #efe3fb; --lbl-purple-fg: #6a2ba3;
    --lbl-pink-bg: #fce1ee; --lbl-pink-fg: #9b1d57;
  }

  :host([dark]) {
    --lbl-white-bg: transparent; --lbl-white-fg: #f1f3f4; --lbl-white-bd: #6b6f76;
    --lbl-gray-bg: #3a3d42; --lbl-gray-fg: #dfe1e5;
    --lbl-black-bg: #e6e7e9; --lbl-black-fg: #141516;
    --lbl-red-bg: #4a1f1f; --lbl-red-fg: #ffb3ad;
    --lbl-orange-bg: #4a2a14; --lbl-orange-fg: #ffc28f;
    --lbl-yellow-bg: #463a10; --lbl-yellow-fg: #f5d66b;
    --lbl-green-bg: #173d26; --lbl-green-fg: #8fdcaa;
    --lbl-blue-light-bg: #18344f; --lbl-blue-light-fg: #9ccbfa;
    --lbl-blue-dark-bg: #2f6fd0; --lbl-blue-dark-fg: #ffffff;
    --lbl-purple-bg: #362151; --lbl-purple-fg: #d7b8fb;
    --lbl-pink-bg: #4a1b33; --lbl-pink-fg: #ffb0d4;
  }

  * {
    box-sizing: border-box;
  }

  button,
  input,
  select {
    font: inherit;
    color: inherit;
  }

  button:focus-visible,
  input:focus-visible,
  select:focus-visible,
  [role="button"]:focus-visible {
    outline: 2px solid var(--rn-accent);
    outline-offset: 2px;
  }

  .muted {
    color: var(--rn-muted);
  }

  /* Kopf */
  .toolbar {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 8px;
    padding: 12px 8px 8px 16px;
  }

  .title {
    display: flex;
    align-items: center;
    gap: 10px;
    margin: 0;
    font-size: 1.15em;
    font-weight: 500;
  }

  .title svg {
    width: 26px;
    height: 26px;
    flex-shrink: 0;
  }

  .icon {
    display: inline-grid;
    place-items: center;
    width: 36px;
    height: 36px;
    padding: 0;
    border: 0;
    border-radius: 50%;
    background: transparent;
    color: var(--rn-muted);
    cursor: pointer;
  }

  .icon:hover {
    background: var(--rn-head-bg);
    color: var(--primary-text-color);
  }

  .icon svg {
    width: 20px;
    height: 20px;
  }

  .filters {
    display: flex;
    flex-wrap: wrap;
    gap: 8px;
    padding: 0 16px 12px;
  }

  .filters input {
    flex: 1 1 10rem;
    min-width: 0;
  }

  input,
  select {
    padding: 6px 10px;
    background: var(--rn-surface);
    border: 1px solid var(--rn-line);
    border-radius: 8px;
  }

  input::placeholder {
    color: var(--rn-muted);
  }

  button.text {
    padding: 6px 14px;
    background: transparent;
    border: 1px solid var(--rn-accent);
    border-radius: 8px;
    color: var(--rn-accent);
    cursor: pointer;
  }

  /* Releases */
  .releases {
    border-top: 1px solid var(--rn-line);
  }

  .release + .release {
    border-top: 1px solid var(--rn-line);
  }

  .release-head {
    position: relative;
    display: flex;
    flex-direction: column;
    gap: 8px;
    padding: 12px 44px 12px 16px;
    cursor: pointer;
  }

  .release-head::after {
    content: "";
    position: absolute;
    top: 50%;
    right: 18px;
    width: 7px;
    height: 7px;
    margin-top: -6px;
    border-right: 2px solid var(--rn-muted);
    border-bottom: 2px solid var(--rn-muted);
    transform: rotate(45deg);
  }

  .release.open .release-head::after {
    margin-top: -2px;
    transform: rotate(-135deg);
  }

  .release-title-row {
    display: flex;
    flex-wrap: wrap;
    align-items: baseline;
    justify-content: space-between;
    gap: 4px 12px;
  }

  .release-title {
    margin: 0;
    min-width: 0;
    font-size: 1.05em;
    font-weight: 500;
    overflow-wrap: anywhere;
  }

  .release-date {
    color: var(--rn-muted);
    font-variant-numeric: tabular-nums;
    white-space: nowrap;
  }

  .release-body {
    display: flex;
    flex-direction: column;
    gap: 12px;
    padding: 12px 16px 16px;
    border-top: 1px solid var(--rn-line);
    background: var(--rn-head-bg);
  }

  .group {
    border: 1px solid var(--rn-line);
    border-radius: 10px;
    overflow: hidden;
    background: var(--rn-surface);
  }

  .group-head {
    display: flex;
    align-items: center;
    gap: 8px;
    padding: 8px 12px;
    background: color-mix(in srgb, var(--group-color) 14%, transparent);
  }

  .group.features {
    --group-color: var(--rn-success);
  }

  .group.changes {
    --group-color: var(--rn-info);
  }

  .group.issues {
    --group-color: var(--rn-warning);
  }

  .group .dot {
    width: 10px;
    height: 10px;
    flex-shrink: 0;
    background: var(--group-color);
  }

  .group-name {
    margin: 0;
    font-size: 0.95em;
    font-weight: 600;
  }

  .group-count {
    color: var(--rn-muted);
    font-size: 0.85em;
  }

  .group .items {
    padding: 0 12px;
  }

  ul {
    margin: 0;
    padding: 0;
    list-style: none;
  }

  .items > li + li {
    border-top: 1px solid var(--rn-line);
  }

  .item {
    display: flex;
    align-items: flex-start;
    gap: 12px;
    padding: 8px 0;
  }

  .item-main {
    flex: 1;
    min-width: 0;
  }

  .item-title {
    font-weight: 500;
    overflow-wrap: anywhere;
  }

  .item-toggle {
    position: relative;
    display: block;
    width: 100%;
    padding: 0 28px 0 0;
    border: 0;
    background: none;
    font-weight: 500;
    text-align: left;
    overflow-wrap: anywhere;
    cursor: pointer;
  }

  .item-toggle::after {
    content: "";
    position: absolute;
    top: 50%;
    right: 6px;
    width: 6px;
    height: 6px;
    margin-top: -5px;
    border-right: 2px solid var(--rn-muted);
    border-bottom: 2px solid var(--rn-muted);
    transform: rotate(45deg);
  }

  .item-toggle.open::after {
    margin-top: -1px;
    transform: rotate(-135deg);
  }

  .item-details,
  .note {
    padding: 8px 12px;
    border-radius: 8px;
    background: var(--rn-head-bg);
    color: var(--rn-muted);
    font-size: 0.93em;
    white-space: pre-line;
    overflow-wrap: anywhere;
  }

  .item-details {
    margin-top: 6px;
  }

  .item-resolution {
    margin-top: 4px;
    color: var(--rn-muted);
    font-size: 0.93em;
    white-space: pre-line;
  }

  /* Chips */
  .chips {
    display: flex;
    flex-wrap: wrap;
    gap: 6px;
  }

  .item .chips {
    margin-top: 4px;
  }

  .chip {
    display: inline-flex;
    align-items: center;
    gap: 6px;
    padding: 3px 10px;
    border-radius: 999px;
    background: color-mix(in srgb, var(--chip-color, var(--rn-accent)) 20%, transparent);
    color: var(--primary-text-color);
    font-size: 0.85em;
    font-weight: 500;
    line-height: 1.3;
    white-space: nowrap;
  }

  .dot {
    width: 8px;
    height: 8px;
    border-radius: 50%;
    background: var(--chip-color);
  }

  .chip.features,
  .chip.done {
    --chip-color: var(--rn-success);
  }

  .chip.changes {
    --chip-color: var(--rn-info);
  }

  .chip.issues {
    --chip-color: var(--rn-warning);
  }

  /* Kategorie-Labels */
  .lbl {
    flex-shrink: 0;
    width: 8rem;
    padding: 3px 8px;
    border: 1px solid var(--lbl-bd, transparent);
    border-radius: 6px;
    background: var(--lbl-bg);
    color: var(--lbl-fg);
    font-size: 0.82em;
    font-weight: 500;
    line-height: 1.35;
    text-align: center;
    hyphens: auto;
    overflow-wrap: anywhere;
  }

  .lbl-white { --lbl-bg: var(--lbl-white-bg); --lbl-fg: var(--lbl-white-fg); --lbl-bd: var(--lbl-white-bd); }
  .lbl-gray { --lbl-bg: var(--lbl-gray-bg); --lbl-fg: var(--lbl-gray-fg); }
  .lbl-black { --lbl-bg: var(--lbl-black-bg); --lbl-fg: var(--lbl-black-fg); }
  .lbl-red { --lbl-bg: var(--lbl-red-bg); --lbl-fg: var(--lbl-red-fg); }
  .lbl-orange { --lbl-bg: var(--lbl-orange-bg); --lbl-fg: var(--lbl-orange-fg); }
  .lbl-yellow { --lbl-bg: var(--lbl-yellow-bg); --lbl-fg: var(--lbl-yellow-fg); }
  .lbl-green { --lbl-bg: var(--lbl-green-bg); --lbl-fg: var(--lbl-green-fg); }
  .lbl-blue-light { --lbl-bg: var(--lbl-blue-light-bg); --lbl-fg: var(--lbl-blue-light-fg); }
  .lbl-blue-dark { --lbl-bg: var(--lbl-blue-dark-bg); --lbl-fg: var(--lbl-blue-dark-fg); }
  .lbl-purple { --lbl-bg: var(--lbl-purple-bg); --lbl-fg: var(--lbl-purple-fg); }
  .lbl-pink { --lbl-bg: var(--lbl-pink-bg); --lbl-fg: var(--lbl-pink-fg); }

  .more {
    padding: 4px 16px 16px;
    text-align: center;
  }

  .message {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 12px;
    padding: 24px 16px;
    border-top: 1px solid var(--rn-line);
    color: var(--rn-muted);
    text-align: center;
  }

  .spinner {
    width: 28px;
    height: 28px;
    border: 3px solid var(--rn-line);
    border-top-color: var(--rn-accent);
    border-radius: 50%;
    animation: rn-spin 0.9s linear infinite;
  }

  @keyframes rn-spin {
    to {
      transform: rotate(360deg);
    }
  }

  @media (max-width: 450px) {
    .lbl {
      width: 6.5rem;
    }
  }

  @media (prefers-reduced-motion: reduce) {
    .spinner {
      animation: none;
    }
  }
`;
var ot = Object.defineProperty, b = (i, e, t, s) => {
  for (var r = void 0, n = i.length - 1, a; n >= 0; n--)
    (a = i[n]) && (r = a(e, t, r) || r);
  return r && ot(e, t, r), r;
};
const R = 1, oe = 50, lt = 30, le = 3600, ht = fe`<rect width="64" height="64" rx="14" fill="#4338ca"/><rect x="16" y="11" width="28" height="38" rx="4" fill="#ffffff"/><path d="M36 11H44V19Z" fill="#4338ca"/><path d="M36 11V19H44Z" fill="#c7d2fe"/><rect x="21" y="25" width="18" height="3" rx="1.5" fill="#6462a0"/><rect x="21" y="31" width="14" height="3" rx="1.5" fill="#6462a0"/><rect x="21" y="37" width="10" height="3" rx="1.5" fill="#6462a0"/><rect x="32" y="40" width="25" height="15" rx="7.5" fill="#fbbf24"/><rect x="38" y="45" width="13" height="5" rx="2.5" fill="#312e81"/>`, dt = fe`<path fill="currentColor" d="M8,11H11V21H13V11H16L12,7L8,11M4,3V5H20V3H4Z"/>`;
function he(i, e, t) {
  return typeof i == "number" && Number.isInteger(i) && i >= e && i <= t;
}
class g extends C {
  constructor() {
    super(...arguments), this._config = { type: "custom:release-notes-card" }, this._failed = !1, this._search = "", this._category = "all", this._displayCount = R, this._expanded = /* @__PURE__ */ new Set(), this._details = /* @__PURE__ */ new Set(), this._started = !1, this._dark = !1, this._newestId = null;
  }
  get _lang() {
    return qe(this.hass?.locale?.language ?? this.hass?.language);
  }
  _t(e, t) {
    return Ge(this._lang, e, t);
  }
  setConfig(e) {
    if (e.count !== void 0 && !he(e.count, 1, oe))
      throw new Error(`count must be a whole number from 1 to ${oe}`);
    if (e.auto_collapse !== void 0 && !he(e.auto_collapse, 0, le))
      throw new Error(`auto_collapse must be a whole number of seconds from 0 to ${le}`);
    if (e.title !== void 0 && typeof e.title != "string")
      throw new Error("title must be a text");
    this._config = e, this._displayCount = e.count ?? R;
  }
  getCardSize() {
    return 4 + (this._config.count ?? R) * 3;
  }
  getGridOptions() {
    return { columns: 12, min_columns: 6 };
  }
  static getStubConfig() {
    return {};
  }
  connectedCallback() {
    super.connectedCallback(), this.hass && this._started && (this._watch(this.hass), this._load(this.hass, !0));
  }
  disconnectedCallback() {
    window.clearTimeout(this._collapseTimer), this._connectionUnsub?.(), this._connectionUnsub = void 0;
    const e = this._unsubscribe;
    this._unsubscribe = void 0, e?.then((t) => t()).catch(() => {
    }), super.disconnectedCallback();
  }
  // Home Assistant sets hass on every state change; only the first one and a
  // switch between light and dark mode matter here.
  shouldUpdate(e) {
    return !(e.size === 1 && e.has("hass") && this._started && !!this.hass?.themes?.darkMode === this._dark);
  }
  willUpdate(e) {
    !e.has("hass") || !this.hass || (this._dark = !!this.hass.themes?.darkMode, this.toggleAttribute("dark", this._dark), this._started || (this._started = !0, this._watch(this.hass), this._load(this.hass, !1)));
  }
  _watch(e) {
    this._unsubscribe || (this._unsubscribe = We(e, () => {
      this.hass && this._load(this.hass, !0);
    }), this._unsubscribe.catch((t) => {
      console.warn("release_notes_manager: subscribing to updates failed", t), this._unsubscribe = void 0;
    })), this._connectionUnsub || (this._connectionUnsub = Ke(e, () => {
      this.hass && this._load(this.hass, !this._failed);
    }));
  }
  async _load(e, t) {
    try {
      const s = await Ve(e), r = rt(s.releases);
      r !== null && r !== this._newestId && (this._expanded = /* @__PURE__ */ new Set([...this._expanded, r])), this._newestId = r, this._data = s, this._failed = !1;
    } catch (s) {
      console.error("release_notes_manager: loading the release notes failed", s), (!t || !this._data) && (this._failed = !0);
    }
  }
  _retry() {
    this._failed = !1, this.hass && this._load(this.hass, !1);
  }
  // Nach einer Bedienung klappt die Karte nach auto_collapse Sekunden wieder
  // auf die Ausgangsansicht zurück: nur das neueste Release, aufgeklappt.
  _touch() {
    window.clearTimeout(this._collapseTimer);
    const e = this._config.auto_collapse ?? lt;
    e > 0 && (this._collapseTimer = window.setTimeout(() => this._resetView(), e * 1e3));
  }
  _resetView() {
    window.clearTimeout(this._collapseTimer), this._displayCount = this._config.count ?? R, this._expanded = new Set(this._newestId !== null ? [this._newestId] : []), this._details = /* @__PURE__ */ new Set();
  }
  _toggleRelease(e) {
    const t = new Set(this._expanded);
    t.delete(e) || t.add(e), this._expanded = t, this._touch();
  }
  _toggleDetails(e) {
    const t = new Set(this._details);
    t.delete(e) || t.add(e), this._details = t, this._touch();
  }
  _showMore() {
    this._displayCount = this._data?.releases.length ?? this._displayCount, this._touch();
  }
  render() {
    if (!this.hass)
      return h;
    const e = this._lang, t = (this._data?.categories ?? []).map((s) => ({ id: s.id, label: ae(e, s) })).sort((s, r) => s.label.localeCompare(r.label, e));
    return c`
      <div class="toolbar">
        <h2 class="title"><svg viewBox="0 0 64 64" aria-hidden="true">${ht}</svg>${this._config.title ?? this._t("defaultTitle")}</h2>
        <button type="button" class="icon" title=${this._t("showNewestOnly")} aria-label=${this._t("showNewestOnly")} @click=${this._resetView}>
          <svg viewBox="0 0 24 24" aria-hidden="true">${dt}</svg>
        </button>
      </div>
      <div class="filters">
        <input
          type="search"
          placeholder=${this._t("search")}
          aria-label=${this._t("searchLabel")}
          .value=${this._search}
          @input=${(s) => {
      this._search = s.target.value, this._touch();
    }}
        />
        <select
          aria-label=${this._t("category")}
          @change=${(s) => {
      this._category = s.target.value, this._touch();
    }}
        >
          <option value="all" ?selected=${this._category === "all"}>${this._t("allCategories")}</option>
          ${t.map((s) => c`<option value=${s.id} ?selected=${this._category === s.id}>${s.label}</option>`)}
        </select>
      </div>
      ${this._renderReleases()}
    `;
  }
  _renderReleases() {
    if (!this._data)
      return this._failed ? c`<div class="message">
            <span>${this._t("loadFailed")}</span>
            <button type="button" class="text" @click=${this._retry}>${this._t("retry")}</button>
          </div>` : c`<div class="message"><div class="spinner" role="progressbar" aria-label=${this._t("loading")}></div></div>`;
    const e = it(this._data.releases, this._search, this._category);
    if (e.length === 0)
      return c`<div class="message">
        ${this._data.releases.length === 0 ? this._t("noReleases") : this._t("noMatches")}
      </div>`;
    const t = this._search ? e : e.slice(0, this._displayCount), s = e.length - t.length;
    return c`
      <div class="releases">${t.map((r) => this._renderRelease(r))}</div>
      ${s > 0 ? c`<div class="more">
            <button type="button" class="text" @click=${this._showMore}>${this._t("loadMore", { count: s })}</button>
          </div>` : h}
    `;
  }
  _renderRelease(e) {
    const t = this._expanded.has(e.id), s = nt(e), r = ve(e), n = me(e), a = () => this._toggleRelease(e.id);
    return c`<div class="release${t ? " open" : ""}">
      <div
        class="release-head"
        role="button"
        tabindex="0"
        aria-expanded=${t ? "true" : "false"}
        @click=${a}
        @keydown=${(o) => {
      (o.key === "Enter" || o.key === " ") && (o.preventDefault(), a());
    }}
      >
        <div class="release-title-row">
          <h3 class="release-title">${this._t("version", { version: e.version })}${e.name ? ` - ${e.name}` : ""}</h3>
          <span class="release-date">${Je(e.date, this._lang, this.hass?.locale)}</span>
        </div>
        <div class="chips">
          ${e.id === this._newestId ? c`<span class="chip">${this._t("current")}</span>` : h}
          ${s.features > 0 ? this._chip("features", s.features, this._t(s.features === 1 ? "feature" : "features")) : h}
          ${s.changes > 0 ? this._chip("changes", s.changes, this._t(s.changes === 1 ? "change" : "changes")) : h}
          ${s.issues > 0 ? this._chip("issues", s.issues, this._t(s.issues === 1 ? "issue" : "issues")) : h}
        </div>
      </div>
      ${t ? c`<div class="release-body">
            ${(e.features ?? []).length > 0 ? this._group("features", "newFeatures", (e.features ?? []).map((o) => this._renderItem(e, "f", o))) : h}
            ${(e.changes ?? []).length > 0 || r.length > 0 ? this._group("changes", "changesAndFixes", [
      ...(e.changes ?? []).map((o) => this._renderItem(e, "c", o)),
      ...r.map((o) => this._renderResolved(e, o))
    ]) : h}
            ${n.length > 0 ? this._group("issues", "knownIssues", n.map((o) => this._renderItem(e, "i", o))) : h}
            ${e.comments ? c`<div class="note">${e.comments}</div>` : h}
          </div>` : h}
    </div>`;
  }
  _group(e, t, s) {
    return c`<div class="group ${e}">
      <div class="group-head">
        <span class="dot"></span>
        <h4 class="group-name">${this._t(t)}</h4>
        <span class="group-count">${s.length}</span>
      </div>
      <ul class="items">${s.map((r) => c`<li class="item">${r}</li>`)}</ul>
    </div>`;
  }
  _chip(e, t, s) {
    return c`<span class="chip ${e}"><span class="dot"></span>${t} ${s}</span>`;
  }
  _label(e) {
    const t = st(this._data?.categories ?? [], e);
    return c`<span class="lbl lbl-${tt(t.color)}">${ae(this._lang, t)}</span>`;
  }
  _renderItem(e, t, s) {
    const r = `${e.id}-${t}-${s.id}`, n = this._details.has(r);
    return c`${this._label(s.category)}
      <div class="item-main">
        ${s.details ? c`<button
                type="button"
                class="item-toggle${n ? " open" : ""}"
                aria-expanded=${n ? "true" : "false"}
                @click=${() => this._toggleDetails(r)}
              >
                ${s.title}
              </button>
              ${n ? c`<div class="item-details">${s.details}</div>` : h}` : c`<div class="item-title">${s.title}</div>`}
      </div>`;
  }
  _renderResolved(e, t) {
    return c`${this._label(t.category)}
      <div class="item-main">
        <div class="item-title">${t.title}</div>
        <div class="chips"><span class="chip done">${this._t("resolvedIn", { version: e.version })}</span></div>
        ${t.resolution ? c`<div class="item-resolution">${t.resolution}</div>` : h}
      </div>`;
  }
  static {
    this.styles = at;
  }
}
b([
  _e({ attribute: !1 })
], g.prototype, "hass");
b([
  v()
], g.prototype, "_config");
b([
  v()
], g.prototype, "_data");
b([
  v()
], g.prototype, "_failed");
b([
  v()
], g.prototype, "_search");
b([
  v()
], g.prototype, "_category");
b([
  v()
], g.prototype, "_displayCount");
b([
  v()
], g.prototype, "_expanded");
b([
  v()
], g.prototype, "_details");
function ct(i, e) {
  let t = !0;
  for (const [s, r] of e)
    if (!i.get(s)) {
      try {
        i.define(s, r);
      } catch {
      }
      i.get(s) || (t = !1);
    }
  return t;
}
function ut(i, e = {}) {
  const t = e.registry ?? (() => window.customElements);
  let s = !1, r;
  const n = () => {
    const o = t();
    o !== r && (ct(o, i) ? r = o : s || (s = !0, e.onIncomplete?.()));
  };
  n();
  const a = setInterval(n, e.intervalMs ?? 2e3);
  return () => clearInterval(a);
}
ut([["release-notes-card", g]], {
  onIncomplete: () => console.warn("release_notes_manager: the element registry of this page refuses the card")
});
const D = window;
D.customCards = D.customCards ?? [];
D.customCards.some((i) => i.type === "release-notes-card") || D.customCards.push({
  type: "release-notes-card",
  name: "Release Notes",
  description: "Releases, changes and known issues from the Release Notes Manager"
});
