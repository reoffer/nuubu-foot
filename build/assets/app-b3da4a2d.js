var St = Object.freeze
  , sr = Object.defineProperty;
var Et = (e, t) => St(sr(e, "raw", {
    value: St(t || e.slice())
}));
function ws() {
    import.meta.url,
    import("_").catch( () => 1);
    async function *e() {}
}
var De = !1
  , je = !1
  , z = []
  , Le = -1;
function or(e) {
    ar(e)
}
function ar(e) {
    z.includes(e) || z.push(e),
    cr()
}
function Ut(e) {
    let t = z.indexOf(e);
    t !== -1 && t > Le && z.splice(t, 1)
}
function cr() {
    !je && !De && (De = !0,
    queueMicrotask(lr))
}
function lr() {
    De = !1,
    je = !0;
    for (let e = 0; e < z.length; e++)
        z[e](),
        Le = e;
    z.length = 0,
    Le = -1,
    je = !1
}
var X, H, Z, Ht, Fe = !0;
function ur(e) {
    Fe = !1,
    e(),
    Fe = !0
}
function fr(e) {
    X = e.reactive,
    Z = e.release,
    H = t => e.effect(t, {
        scheduler: n => {
            Fe ? or(n) : n()
        }
    }),
    Ht = e.raw
}
function Ct(e) {
    H = e
}
function dr(e) {
    let t = () => {}
    ;
    return [r => {
        let i = H(r);
        return e._x_effects || (e._x_effects = new Set,
        e._x_runEffects = () => {
            e._x_effects.forEach(o => o())
        }
        ),
        e._x_effects.add(i),
        t = () => {
            i !== void 0 && (e._x_effects.delete(i),
            Z(i))
        }
        ,
        i
    }
    , () => {
        t()
    }
    ]
}
function qt(e, t) {
    let n = !0, r, i = H( () => {
        let o = e();
        JSON.stringify(o),
        n ? r = o : queueMicrotask( () => {
            t(o, r),
            r = o
        }
        ),
        n = !1
    }
    );
    return () => Z(i)
}
function se(e, t, n={}) {
    e.dispatchEvent(new CustomEvent(t,{
        detail: n,
        bubbles: !0,
        composed: !0,
        cancelable: !0
    }))
}
function P(e, t) {
    if (typeof ShadowRoot == "function" && e instanceof ShadowRoot) {
        Array.from(e.children).forEach(i => P(i, t));
        return
    }
    let n = !1;
    if (t(e, () => n = !0),
    n)
        return;
    let r = e.firstElementChild;
    for (; r; )
        P(r, t),
        r = r.nextElementSibling
}
function T(e, ...t) {
    console.warn("Alpine Warning: ".concat(e), ...t)
}
var At = !1;
function pr() {
    At && T("Alpine has already been initialized on this page. Calling Alpine.start() more than once can cause problems."),
    At = !0,
    document.body || T("Unable to initialize. Trying to load Alpine before `<body>` is available. Did you forget to add `defer` in Alpine's `<script>` tag?"),
    se(document, "alpine:init"),
    se(document, "alpine:initializing"),
    ot(),
    gr(t => k(t, P)),
    rt(t => nt(t)),
    nn( (t, n) => {
        ut(t, n).forEach(r => r())
    }
    );
    let e = t => !Ee(t.parentElement, !0);
    Array.from(document.querySelectorAll(Yt().join(","))).filter(e).forEach(t => {
        k(t)
    }
    ),
    se(document, "alpine:initialized")
}
var tt = []
  , Wt = [];
function Jt() {
    return tt.map(e => e())
}
function Yt() {
    return tt.concat(Wt).map(e => e())
}
function Gt(e) {
    tt.push(e)
}
function Xt(e) {
    Wt.push(e)
}
function Ee(e, t=!1) {
    return ce(e, n => {
        if ((t ? Yt() : Jt()).some(i => n.matches(i)))
            return !0
    }
    )
}
function ce(e, t) {
    if (e) {
        if (t(e))
            return e;
        if (e._x_teleportBack && (e = e._x_teleportBack),
        !!e.parentElement)
            return ce(e.parentElement, t)
    }
}
function hr(e) {
    return Jt().some(t => e.matches(t))
}
var Zt = [];
function _r(e) {
    Zt.push(e)
}
function k(e, t=P, n= () => {}
) {
    Ir( () => {
        t(e, (r, i) => {
            n(r, i),
            Zt.forEach(o => o(r, i)),
            ut(r, r.attributes).forEach(o => o()),
            r._x_ignore && i()
        }
        )
    }
    )
}
function nt(e, t=P) {
    t(e, n => {
        sn(n),
        yr(n)
    }
    )
}
var Qt = []
  , en = []
  , tn = [];
function gr(e) {
    tn.push(e)
}
function rt(e, t) {
    typeof t == "function" ? (e._x_cleanups || (e._x_cleanups = []),
    e._x_cleanups.push(t)) : (t = e,
    en.push(t))
}
function nn(e) {
    Qt.push(e)
}
function rn(e, t, n) {
    e._x_attributeCleanups || (e._x_attributeCleanups = {}),
    e._x_attributeCleanups[t] || (e._x_attributeCleanups[t] = []),
    e._x_attributeCleanups[t].push(n)
}
function sn(e, t) {
    e._x_attributeCleanups && Object.entries(e._x_attributeCleanups).forEach( ([n,r]) => {
        (t === void 0 || t.includes(n)) && (r.forEach(i => i()),
        delete e._x_attributeCleanups[n])
    }
    )
}
function yr(e) {
    if (e._x_cleanups)
        for (; e._x_cleanups.length; )
            e._x_cleanups.pop()()
}
var it = new MutationObserver(ct)
  , st = !1;
function ot() {
    it.observe(document, {
        subtree: !0,
        childList: !0,
        attributes: !0,
        attributeOldValue: !0
    }),
    st = !0
}
function on() {
    vr(),
    it.disconnect(),
    st = !1
}
var te = [];
function vr() {
    let e = it.takeRecords();
    te.push( () => e.length > 0 && ct(e));
    let t = te.length;
    queueMicrotask( () => {
        if (te.length === t)
            for (; te.length > 0; )
                te.shift()()
    }
    )
}
function w(e) {
    if (!st)
        return e();
    on();
    let t = e();
    return ot(),
    t
}
var at = !1
  , me = [];
function xr() {
    at = !0
}
function br() {
    at = !1,
    ct(me),
    me = []
}
function ct(e) {
    if (at) {
        me = me.concat(e);
        return
    }
    let t = new Set
      , n = new Set
      , r = new Map
      , i = new Map;
    for (let o = 0; o < e.length; o++)
        if (!e[o].target._x_ignoreMutationObserver && (e[o].type === "childList" && (e[o].addedNodes.forEach(s => s.nodeType === 1 && t.add(s)),
        e[o].removedNodes.forEach(s => s.nodeType === 1 && n.add(s))),
        e[o].type === "attributes")) {
            let s = e[o].target
              , a = e[o].attributeName
              , c = e[o].oldValue
              , l = () => {
                r.has(s) || r.set(s, []),
                r.get(s).push({
                    name: a,
                    value: s.getAttribute(a)
                })
            }
              , u = () => {
                i.has(s) || i.set(s, []),
                i.get(s).push(a)
            }
            ;
            s.hasAttribute(a) && c === null ? l() : s.hasAttribute(a) ? (u(),
            l()) : u()
        }
    i.forEach( (o, s) => {
        sn(s, o)
    }
    ),
    r.forEach( (o, s) => {
        Qt.forEach(a => a(s, o))
    }
    );
    for (let o of n)
        t.has(o) || (en.forEach(s => s(o)),
        nt(o));
    t.forEach(o => {
        o._x_ignoreSelf = !0,
        o._x_ignore = !0
    }
    );
    for (let o of t)
        n.has(o) || o.isConnected && (delete o._x_ignoreSelf,
        delete o._x_ignore,
        tn.forEach(s => s(o)),
        o._x_ignore = !0,
        o._x_ignoreSelf = !0);
    t.forEach(o => {
        delete o._x_ignoreSelf,
        delete o._x_ignore
    }
    ),
    t = null,
    n = null,
    r = null,
    i = null
}
function an(e) {
    return ue(Y(e))
}
function le(e, t, n) {
    return e._x_dataStack = [t, ...Y(n || e)],
    () => {
        e._x_dataStack = e._x_dataStack.filter(r => r !== t)
    }
}
function Y(e) {
    return e._x_dataStack ? e._x_dataStack : typeof ShadowRoot == "function" && e instanceof ShadowRoot ? Y(e.host) : e.parentNode ? Y(e.parentNode) : []
}
function ue(e) {
    return new Proxy({
        objects: e
    },mr)
}
var mr = {
    ownKeys({objects: e}) {
        return Array.from(new Set(e.flatMap(t => Object.keys(t))))
    },
    has({objects: e}, t) {
        return t == Symbol.unscopables ? !1 : e.some(n => Object.prototype.hasOwnProperty.call(n, t) || Reflect.has(n, t))
    },
    get({objects: e}, t, n) {
        return t == "toJSON" ? wr : Reflect.get(e.find(r => Reflect.has(r, t)) || {}, t, n)
    },
    set({objects: e}, t, n, r) {
        const i = e.find(s => Object.prototype.hasOwnProperty.call(s, t)) || e[e.length - 1]
          , o = Object.getOwnPropertyDescriptor(i, t);
        return o != null && o.set && (o != null && o.get) ? Reflect.set(i, t, n, r) : Reflect.set(i, t, n)
    }
};
function wr() {
    return Reflect.ownKeys(this).reduce( (t, n) => (t[n] = Reflect.get(this, n),
    t), {})
}
function cn(e) {
    let t = r => typeof r == "object" && !Array.isArray(r) && r !== null
      , n = (r, i="") => {
        Object.entries(Object.getOwnPropertyDescriptors(r)).forEach( ([o,{value: s, enumerable: a}]) => {
            if (a === !1 || s === void 0 || typeof s == "object" && s !== null && s.__v_skip)
                return;
            let c = i === "" ? o : "".concat(i, ".").concat(o);
            typeof s == "object" && s !== null && s._x_interceptor ? r[o] = s.initialize(e, c, o) : t(s) && s !== r && !(s instanceof Element) && n(s, c)
        }
        )
    }
    ;
    return n(e)
}
function ln(e, t= () => {}
) {
    let n = {
        initialValue: void 0,
        _x_interceptor: !0,
        initialize(r, i, o) {
            return e(this.initialValue, () => Sr(r, i), s => Ne(r, i, s), i, o)
        }
    };
    return t(n),
    r => {
        if (typeof r == "object" && r !== null && r._x_interceptor) {
            let i = n.initialize.bind(n);
            n.initialize = (o, s, a) => {
                let c = r.initialize(o, s, a);
                return n.initialValue = c,
                i(o, s, a)
            }
        } else
            n.initialValue = r;
        return n
    }
}
function Sr(e, t) {
    return t.split(".").reduce( (n, r) => n[r], e)
}
function Ne(e, t, n) {
    if (typeof t == "string" && (t = t.split(".")),
    t.length === 1)
        e[t[0]] = n;
    else {
        if (t.length === 0)
            throw error;
        return e[t[0]] || (e[t[0]] = {}),
        Ne(e[t[0]], t.slice(1), n)
    }
}
var un = {};
function M(e, t) {
    un[e] = t
}
function ze(e, t) {
    return Object.entries(un).forEach( ([n,r]) => {
        let i = null;
        function o() {
            if (i)
                return i;
            {
                let[s,a] = gn(t);
                return i = {
                    interceptor: ln,
                    ...s
                },
                rt(t, a),
                i
            }
        }
        Object.defineProperty(e, "$".concat(n), {
            get() {
                return r(t, o())
            },
            enumerable: !1
        })
    }
    ),
    e
}
function Er(e, t, n, ...r) {
    try {
        return n(...r)
    } catch (i) {
        ae(i, e, t)
    }
}
function ae(e, t, n=void 0) {
    e = Object.assign(e != null ? e : {
        message: "No error message given."
    }, {
        el: t,
        expression: n
    }),
    console.warn("Alpine Expression Error: ".concat(e.message, "\n\n").concat(n ? 'Expression: "' + n + '"\n\n' : ""), t),
    setTimeout( () => {
        throw e
    }
    , 0)
}
var xe = !0;
function fn(e) {
    let t = xe;
    xe = !1;
    let n = e();
    return xe = t,
    n
}
function K(e, t, n={}) {
    let r;
    return C(e, t)(i => r = i, n),
    r
}
function C(...e) {
    return dn(...e)
}
var dn = pn;
function Cr(e) {
    dn = e
}
function pn(e, t) {
    let n = {};
    ze(n, e);
    let r = [n, ...Y(e)]
      , i = typeof t == "function" ? Ar(r, t) : Or(r, t, e);
    return Er.bind(null, e, t, i)
}
function Ar(e, t) {
    return (n= () => {}
    , {scope: r={}, params: i=[]}={}) => {
        let o = t.apply(ue([r, ...e]), i);
        we(n, o)
    }
}
var Be = {};
function Tr(e, t) {
    if (Be[e])
        return Be[e];
    let n = Object.getPrototypeOf(async function() {}).constructor
      , r = /^[\n\s]*if.*\(.*\)/.test(e.trim()) || /^(let|const)\s/.test(e.trim()) ? "(async()=>{ ".concat(e, " })()") : e
      , o = ( () => {
        try {
            let s = new n(["__self", "scope"],"with (scope) { __self.result = ".concat(r, " }; __self.finished = true; return __self.result;"));
            return Object.defineProperty(s, "name", {
                value: "[Alpine] ".concat(e)
            }),
            s
        } catch (s) {
            return ae(s, t, e),
            Promise.resolve()
        }
    }
    )();
    return Be[e] = o,
    o
}
function Or(e, t, n) {
    let r = Tr(t, n);
    return (i= () => {}
    , {scope: o={}, params: s=[]}={}) => {
        r.result = void 0,
        r.finished = !1;
        let a = ue([o, ...e]);
        if (typeof r == "function") {
            let c = r(r, a).catch(l => ae(l, n, t));
            r.finished ? (we(i, r.result, a, s, n),
            r.result = void 0) : c.then(l => {
                we(i, l, a, s, n)
            }
            ).catch(l => ae(l, n, t)).finally( () => r.result = void 0)
        }
    }
}
function we(e, t, n, r, i) {
    if (xe && typeof t == "function") {
        let o = t.apply(n, r);
        o instanceof Promise ? o.then(s => we(e, s, n, r)).catch(s => ae(s, i, t)) : e(o)
    } else
        typeof t == "object" && t instanceof Promise ? t.then(o => e(o)) : e(t)
}
var lt = "x-";
function Q(e="") {
    return lt + e
}
function Mr(e) {
    lt = e
}
var Ke = {}, Vt;
function v(e, t) {
    return Ke[e] = t,
    {
        before(n) {
            if (!Ke[n]) {
                console.warn(String.raw(Vt || (Vt = Et(["Cannot find directive `", "`. `", "` will use the default order of execution"], ["Cannot find directive \\`", "\\`. \\`", "\\` will use the default order of execution"])), n, e));
                return
            }
            const r = N.indexOf(n);
            N.splice(r >= 0 ? r : N.indexOf("DEFAULT"), 0, e)
        }
    }
}
function ut(e, t, n) {
    if (t = Array.from(t),
    e._x_virtualDirectives) {
        let o = Object.entries(e._x_virtualDirectives).map( ([a,c]) => ({
            name: a,
            value: c
        }))
          , s = hn(o);
        o = o.map(a => s.find(c => c.name === a.name) ? {
            name: "x-bind:".concat(a.name),
            value: '"'.concat(a.value, '"')
        } : a),
        t = t.concat(o)
    }
    let r = {};
    return t.map(xn( (o, s) => r[o] = s)).filter(mn).map(kr(r, n)).sort($r).map(o => Br(e, o))
}
function hn(e) {
    return Array.from(e).map(xn()).filter(t => !mn(t))
}
var Ve = !1
  , ie = new Map
  , _n = Symbol();
function Ir(e) {
    Ve = !0;
    let t = Symbol();
    _n = t,
    ie.set(t, []);
    let n = () => {
        for (; ie.get(t).length; )
            ie.get(t).shift()();
        ie.delete(t)
    }
      , r = () => {
        Ve = !1,
        n()
    }
    ;
    e(n),
    r()
}
function gn(e) {
    let t = []
      , n = a => t.push(a)
      , [r,i] = dr(e);
    return t.push(i),
    [{
        Alpine: fe,
        effect: r,
        cleanup: n,
        evaluateLater: C.bind(C, e),
        evaluate: K.bind(K, e)
    }, () => t.forEach(a => a())]
}
function Br(e, t) {
    let n = () => {}
      , r = Ke[t.type] || n
      , [i,o] = gn(e);
    rn(e, t.original, o);
    let s = () => {
        e._x_ignore || e._x_ignoreSelf || (r.inline && r.inline(e, t, i),
        r = r.bind(r, e, t, i),
        Ve ? ie.get(_n).push(r) : r())
    }
    ;
    return s.runCleanups = o,
    s
}
var yn = (e, t) => ({name: n, value: r}) => (n.startsWith(e) && (n = n.replace(e, t)),
{
    name: n,
    value: r
})
  , vn = e => e;
function xn(e= () => {}
) {
    return ({name: t, value: n}) => {
        let {name: r, value: i} = bn.reduce( (o, s) => s(o), {
            name: t,
            value: n
        });
        return r !== t && e(r, t),
        {
            name: r,
            value: i
        }
    }
}
var bn = [];
function ft(e) {
    bn.push(e)
}
function mn({name: e}) {
    return wn().test(e)
}
var wn = () => new RegExp("^".concat(lt, "([^:^.]+)\\b"));
function kr(e, t) {
    return ({name: n, value: r}) => {
        let i = n.match(wn())
          , o = n.match(/:([a-zA-Z0-9\-_:]+)/)
          , s = n.match(/\.[^.\]]+(?=[^\]]*$)/g) || []
          , a = t || e[n] || n;
        return {
            type: i ? i[1] : null,
            value: o ? o[1] : null,
            modifiers: s.map(c => c.replace(".", "")),
            expression: r,
            original: a
        }
    }
}
var Ue = "DEFAULT"
  , N = ["ignore", "ref", "data", "id", "anchor", "bind", "init", "for", "model", "modelable", "transition", "show", "if", Ue, "teleport"];
function $r(e, t) {
    let n = N.indexOf(e.type) === -1 ? Ue : e.type
      , r = N.indexOf(t.type) === -1 ? Ue : t.type;
    return N.indexOf(n) - N.indexOf(r)
}
var He = []
  , dt = !1;
function pt(e= () => {}
) {
    return queueMicrotask( () => {
        dt || setTimeout( () => {
            qe()
        }
        )
    }
    ),
    new Promise(t => {
        He.push( () => {
            e(),
            t()
        }
        )
    }
    )
}
function qe() {
    for (dt = !1; He.length; )
        He.shift()()
}
function Pr() {
    dt = !0
}
function ht(e, t) {
    return Array.isArray(t) ? Tt(e, t.join(" ")) : typeof t == "object" && t !== null ? Rr(e, t) : typeof t == "function" ? ht(e, t()) : Tt(e, t)
}
function Tt(e, t) {
    let n = i => i.split(" ").filter(o => !e.classList.contains(o)).filter(Boolean)
      , r = i => (e.classList.add(...i),
    () => {
        e.classList.remove(...i)
    }
    );
    return t = t === !0 ? t = "" : t || "",
    r(n(t))
}
function Rr(e, t) {
    let n = a => a.split(" ").filter(Boolean)
      , r = Object.entries(t).flatMap( ([a,c]) => c ? n(a) : !1).filter(Boolean)
      , i = Object.entries(t).flatMap( ([a,c]) => c ? !1 : n(a)).filter(Boolean)
      , o = []
      , s = [];
    return i.forEach(a => {
        e.classList.contains(a) && (e.classList.remove(a),
        s.push(a))
    }
    ),
    r.forEach(a => {
        e.classList.contains(a) || (e.classList.add(a),
        o.push(a))
    }
    ),
    () => {
        s.forEach(a => e.classList.add(a)),
        o.forEach(a => e.classList.remove(a))
    }
}
function Ce(e, t) {
    return typeof t == "object" && t !== null ? Dr(e, t) : jr(e, t)
}
function Dr(e, t) {
    let n = {};
    return Object.entries(t).forEach( ([r,i]) => {
        n[r] = e.style[r],
        r.startsWith("--") || (r = Lr(r)),
        e.style.setProperty(r, i)
    }
    ),
    setTimeout( () => {
        e.style.length === 0 && e.removeAttribute("style")
    }
    ),
    () => {
        Ce(e, n)
    }
}
function jr(e, t) {
    let n = e.getAttribute("style", t);
    return e.setAttribute("style", t),
    () => {
        e.setAttribute("style", n || "")
    }
}
function Lr(e) {
    return e.replace(/([a-z])([A-Z])/g, "$1-$2").toLowerCase()
}
function We(e, t= () => {}
) {
    let n = !1;
    return function() {
        n ? t.apply(this, arguments) : (n = !0,
        e.apply(this, arguments))
    }
}
v("transition", (e, {value: t, modifiers: n, expression: r}, {evaluate: i}) => {
    typeof r == "function" && (r = i(r)),
    r !== !1 && (!r || typeof r == "boolean" ? Nr(e, n, t) : Fr(e, r, t))
}
);
function Fr(e, t, n) {
    Sn(e, ht, ""),
    {
        enter: i => {
            e._x_transition.enter.during = i
        }
        ,
        "enter-start": i => {
            e._x_transition.enter.start = i
        }
        ,
        "enter-end": i => {
            e._x_transition.enter.end = i
        }
        ,
        leave: i => {
            e._x_transition.leave.during = i
        }
        ,
        "leave-start": i => {
            e._x_transition.leave.start = i
        }
        ,
        "leave-end": i => {
            e._x_transition.leave.end = i
        }
    }[n](t)
}
function Nr(e, t, n) {
    Sn(e, Ce);
    let r = !t.includes("in") && !t.includes("out") && !n
      , i = r || t.includes("in") || ["enter"].includes(n)
      , o = r || t.includes("out") || ["leave"].includes(n);
    t.includes("in") && !r && (t = t.filter( (_, y) => y < t.indexOf("out"))),
    t.includes("out") && !r && (t = t.filter( (_, y) => y > t.indexOf("out")));
    let s = !t.includes("opacity") && !t.includes("scale")
      , a = s || t.includes("opacity")
      , c = s || t.includes("scale")
      , l = a ? 0 : 1
      , u = c ? ne(t, "scale", 95) / 100 : 1
      , f = ne(t, "delay", 0) / 1e3
      , d = ne(t, "origin", "center")
      , h = "opacity, transform"
      , I = ne(t, "duration", 150) / 1e3
      , de = ne(t, "duration", 75) / 1e3
      , p = "cubic-bezier(0.4, 0.0, 0.2, 1)";
    i && (e._x_transition.enter.during = {
        transformOrigin: d,
        transitionDelay: "".concat(f, "s"),
        transitionProperty: h,
        transitionDuration: "".concat(I, "s"),
        transitionTimingFunction: p
    },
    e._x_transition.enter.start = {
        opacity: l,
        transform: "scale(".concat(u, ")")
    },
    e._x_transition.enter.end = {
        opacity: 1,
        transform: "scale(1)"
    }),
    o && (e._x_transition.leave.during = {
        transformOrigin: d,
        transitionDelay: "".concat(f, "s"),
        transitionProperty: h,
        transitionDuration: "".concat(de, "s"),
        transitionTimingFunction: p
    },
    e._x_transition.leave.start = {
        opacity: 1,
        transform: "scale(1)"
    },
    e._x_transition.leave.end = {
        opacity: l,
        transform: "scale(".concat(u, ")")
    })
}
function Sn(e, t, n={}) {
    e._x_transition || (e._x_transition = {
        enter: {
            during: n,
            start: n,
            end: n
        },
        leave: {
            during: n,
            start: n,
            end: n
        },
        in(r= () => {}
        , i= () => {}
        ) {
            Je(e, t, {
                during: this.enter.during,
                start: this.enter.start,
                end: this.enter.end
            }, r, i)
        },
        out(r= () => {}
        , i= () => {}
        ) {
            Je(e, t, {
                during: this.leave.during,
                start: this.leave.start,
                end: this.leave.end
            }, r, i)
        }
    })
}
window.Element.prototype._x_toggleAndCascadeWithTransitions = function(e, t, n, r) {
    const i = document.visibilityState === "visible" ? requestAnimationFrame : setTimeout;
    let o = () => i(n);
    if (t) {
        e._x_transition && (e._x_transition.enter || e._x_transition.leave) ? e._x_transition.enter && (Object.entries(e._x_transition.enter.during).length || Object.entries(e._x_transition.enter.start).length || Object.entries(e._x_transition.enter.end).length) ? e._x_transition.in(n) : o() : e._x_transition ? e._x_transition.in(n) : o();
        return
    }
    e._x_hidePromise = e._x_transition ? new Promise( (s, a) => {
        e._x_transition.out( () => {}
        , () => s(r)),
        e._x_transitioning && e._x_transitioning.beforeCancel( () => a({
            isFromCancelledTransition: !0
        }))
    }
    ) : Promise.resolve(r),
    queueMicrotask( () => {
        let s = En(e);
        s ? (s._x_hideChildren || (s._x_hideChildren = []),
        s._x_hideChildren.push(e)) : i( () => {
            let a = c => {
                let l = Promise.all([c._x_hidePromise, ...(c._x_hideChildren || []).map(a)]).then( ([u]) => u());
                return delete c._x_hidePromise,
                delete c._x_hideChildren,
                l
            }
            ;
            a(e).catch(c => {
                if (!c.isFromCancelledTransition)
                    throw c
            }
            )
        }
        )
    }
    )
}
;
function En(e) {
    let t = e.parentNode;
    if (t)
        return t._x_hidePromise ? t : En(t)
}
function Je(e, t, {during: n, start: r, end: i}={}, o= () => {}
, s= () => {}
) {
    if (e._x_transitioning && e._x_transitioning.cancel(),
    Object.keys(n).length === 0 && Object.keys(r).length === 0 && Object.keys(i).length === 0) {
        o(),
        s();
        return
    }
    let a, c, l;
    zr(e, {
        start() {
            a = t(e, r)
        },
        during() {
            c = t(e, n)
        },
        before: o,
        end() {
            a(),
            l = t(e, i)
        },
        after: s,
        cleanup() {
            c(),
            l()
        }
    })
}
function zr(e, t) {
    let n, r, i, o = We( () => {
        w( () => {
            n = !0,
            r || t.before(),
            i || (t.end(),
            qe()),
            t.after(),
            e.isConnected && t.cleanup(),
            delete e._x_transitioning
        }
        )
    }
    );
    e._x_transitioning = {
        beforeCancels: [],
        beforeCancel(s) {
            this.beforeCancels.push(s)
        },
        cancel: We(function() {
            for (; this.beforeCancels.length; )
                this.beforeCancels.shift()();
            o()
        }),
        finish: o
    },
    w( () => {
        t.start(),
        t.during()
    }
    ),
    Pr(),
    requestAnimationFrame( () => {
        if (n)
            return;
        let s = Number(getComputedStyle(e).transitionDuration.replace(/,.*/, "").replace("s", "")) * 1e3
          , a = Number(getComputedStyle(e).transitionDelay.replace(/,.*/, "").replace("s", "")) * 1e3;
        s === 0 && (s = Number(getComputedStyle(e).animationDuration.replace("s", "")) * 1e3),
        w( () => {
            t.before()
        }
        ),
        r = !0,
        requestAnimationFrame( () => {
            n || (w( () => {
                t.end()
            }
            ),
            qe(),
            setTimeout(e._x_transitioning.finish, s + a),
            i = !0)
        }
        )
    }
    )
}
function ne(e, t, n) {
    if (e.indexOf(t) === -1)
        return n;
    const r = e[e.indexOf(t) + 1];
    if (!r || t === "scale" && isNaN(r))
        return n;
    if (t === "duration" || t === "delay") {
        let i = r.match(/([0-9]+)ms/);
        if (i)
            return i[1]
    }
    return t === "origin" && ["top", "right", "left", "center", "bottom"].includes(e[e.indexOf(t) + 2]) ? [r, e[e.indexOf(t) + 2]].join(" ") : r
}
var R = !1;
function q(e, t= () => {}
) {
    return (...n) => R ? t(...n) : e(...n)
}
function Kr(e) {
    return (...t) => R && e(...t)
}
var Cn = [];
function Ae(e) {
    Cn.push(e)
}
function Vr(e, t) {
    Cn.forEach(n => n(e, t)),
    R = !0,
    An( () => {
        k(t, (n, r) => {
            r(n, () => {}
            )
        }
        )
    }
    ),
    R = !1
}
var Ye = !1;
function Ur(e, t) {
    t._x_dataStack || (t._x_dataStack = e._x_dataStack),
    R = !0,
    Ye = !0,
    An( () => {
        Hr(t)
    }
    ),
    R = !1,
    Ye = !1
}
function Hr(e) {
    let t = !1;
    k(e, (r, i) => {
        P(r, (o, s) => {
            if (t && hr(o))
                return s();
            t = !0,
            i(o, s)
        }
        )
    }
    )
}
function An(e) {
    let t = H;
    Ct( (n, r) => {
        let i = t(n);
        return Z(i),
        () => {}
    }
    ),
    e(),
    Ct(t)
}
function Tn(e, t, n, r=[]) {
    switch (e._x_bindings || (e._x_bindings = X({})),
    e._x_bindings[t] = n,
    t = r.includes("camel") ? Qr(t) : t,
    t) {
    case "value":
        qr(e, n);
        break;
    case "style":
        Jr(e, n);
        break;
    case "class":
        Wr(e, n);
        break;
    case "selected":
    case "checked":
        Yr(e, t, n);
        break;
    default:
        On(e, t, n);
        break
    }
}
function qr(e, t) {
    if (e.type === "radio")
        e.attributes.value === void 0 && (e.value = t),
        window.fromModel && (typeof t == "boolean" ? e.checked = be(e.value) === t : e.checked = Ot(e.value, t));
    else if (e.type === "checkbox")
        Number.isInteger(t) ? e.value = t : !Array.isArray(t) && typeof t != "boolean" && ![null, void 0].includes(t) ? e.value = String(t) : Array.isArray(t) ? e.checked = t.some(n => Ot(n, e.value)) : e.checked = !!t;
    else if (e.tagName === "SELECT")
        Zr(e, t);
    else {
        if (e.value === t)
            return;
        e.value = t === void 0 ? "" : t
    }
}
function Wr(e, t) {
    e._x_undoAddedClasses && e._x_undoAddedClasses(),
    e._x_undoAddedClasses = ht(e, t)
}
function Jr(e, t) {
    e._x_undoAddedStyles && e._x_undoAddedStyles(),
    e._x_undoAddedStyles = Ce(e, t)
}
function Yr(e, t, n) {
    On(e, t, n),
    Xr(e, t, n)
}
function On(e, t, n) {
    [null, void 0, !1].includes(n) && ei(t) ? e.removeAttribute(t) : (Mn(t) && (n = t),
    Gr(e, t, n))
}
function Gr(e, t, n) {
    e.getAttribute(t) != n && e.setAttribute(t, n)
}
function Xr(e, t, n) {
    e[t] !== n && (e[t] = n)
}
function Zr(e, t) {
    const n = [].concat(t).map(r => r + "");
    Array.from(e.options).forEach(r => {
        r.selected = n.includes(r.value)
    }
    )
}
function Qr(e) {
    return e.toLowerCase().replace(/-(\w)/g, (t, n) => n.toUpperCase())
}
function Ot(e, t) {
    return e == t
}
function be(e) {
    return [1, "1", "true", "on", "yes", !0].includes(e) ? !0 : [0, "0", "false", "off", "no", !1].includes(e) ? !1 : e ? !!e : null
}
function Mn(e) {
    return ["disabled", "checked", "required", "readonly", "open", "selected", "autofocus", "itemscope", "multiple", "novalidate", "allowfullscreen", "allowpaymentrequest", "formnovalidate", "autoplay", "controls", "loop", "muted", "playsinline", "default", "ismap", "reversed", "async", "defer", "nomodule"].includes(e)
}
function ei(e) {
    return !["aria-pressed", "aria-checked", "aria-expanded", "aria-selected"].includes(e)
}
function ti(e, t, n) {
    return e._x_bindings && e._x_bindings[t] !== void 0 ? e._x_bindings[t] : In(e, t, n)
}
function ni(e, t, n, r=!0) {
    if (e._x_bindings && e._x_bindings[t] !== void 0)
        return e._x_bindings[t];
    if (e._x_inlineBindings && e._x_inlineBindings[t] !== void 0) {
        let i = e._x_inlineBindings[t];
        return i.extract = r,
        fn( () => K(e, i.expression))
    }
    return In(e, t, n)
}
function In(e, t, n) {
    let r = e.getAttribute(t);
    return r === null ? typeof n == "function" ? n() : n : r === "" ? !0 : Mn(t) ? !![t, "true"].includes(r) : r
}
function Bn(e, t) {
    var n;
    return function() {
        var r = this
          , i = arguments
          , o = function() {
            n = null,
            e.apply(r, i)
        };
        clearTimeout(n),
        n = setTimeout(o, t)
    }
}
function kn(e, t) {
    let n;
    return function() {
        let r = this
          , i = arguments;
        n || (e.apply(r, i),
        n = !0,
        setTimeout( () => n = !1, t))
    }
}
function $n({get: e, set: t}, {get: n, set: r}) {
    let i = !0, o, s = H( () => {
        let a = e()
          , c = n();
        if (i)
            r(ke(a)),
            i = !1;
        else {
            let l = JSON.stringify(a)
              , u = JSON.stringify(c);
            l !== o ? r(ke(a)) : l !== u && t(ke(c))
        }
        o = JSON.stringify(e()),
        JSON.stringify(n())
    }
    );
    return () => {
        Z(s)
    }
}
function ke(e) {
    return typeof e == "object" ? JSON.parse(JSON.stringify(e)) : e
}
function ri(e) {
    (Array.isArray(e) ? e : [e]).forEach(n => n(fe))
}
var F = {}
  , Mt = !1;
function ii(e, t) {
    if (Mt || (F = X(F),
    Mt = !0),
    t === void 0)
        return F[e];
    F[e] = t,
    typeof t == "object" && t !== null && t.hasOwnProperty("init") && typeof t.init == "function" && F[e].init(),
    cn(F[e])
}
function si() {
    return F
}
var Pn = {};
function oi(e, t) {
    let n = typeof t != "function" ? () => t : t;
    return e instanceof Element ? Rn(e, n()) : (Pn[e] = n,
    () => {}
    )
}
function ai(e) {
    return Object.entries(Pn).forEach( ([t,n]) => {
        Object.defineProperty(e, t, {
            get() {
                return (...r) => n(...r)
            }
        })
    }
    ),
    e
}
function Rn(e, t, n) {
    let r = [];
    for (; r.length; )
        r.pop()();
    let i = Object.entries(t).map( ([s,a]) => ({
        name: s,
        value: a
    }))
      , o = hn(i);
    return i = i.map(s => o.find(a => a.name === s.name) ? {
        name: "x-bind:".concat(s.name),
        value: '"'.concat(s.value, '"')
    } : s),
    ut(e, i, n).map(s => {
        r.push(s.runCleanups),
        s()
    }
    ),
    () => {
        for (; r.length; )
            r.pop()()
    }
}
var Dn = {};
function ci(e, t) {
    Dn[e] = t
}
function li(e, t) {
    return Object.entries(Dn).forEach( ([n,r]) => {
        Object.defineProperty(e, n, {
            get() {
                return (...i) => r.bind(t)(...i)
            },
            enumerable: !1
        })
    }
    ),
    e
}
var ui = {
    get reactive() {
        return X
    },
    get release() {
        return Z
    },
    get effect() {
        return H
    },
    get raw() {
        return Ht
    },
    version: "3.13.8",
    flushAndStopDeferringMutations: br,
    dontAutoEvaluateFunctions: fn,
    disableEffectScheduling: ur,
    startObservingMutations: ot,
    stopObservingMutations: on,
    setReactivityEngine: fr,
    onAttributeRemoved: rn,
    onAttributesAdded: nn,
    closestDataStack: Y,
    skipDuringClone: q,
    onlyDuringClone: Kr,
    addRootSelector: Gt,
    addInitSelector: Xt,
    interceptClone: Ae,
    addScopeToNode: le,
    deferMutations: xr,
    mapAttributes: ft,
    evaluateLater: C,
    interceptInit: _r,
    setEvaluator: Cr,
    mergeProxies: ue,
    extractProp: ni,
    findClosest: ce,
    onElRemoved: rt,
    closestRoot: Ee,
    destroyTree: nt,
    interceptor: ln,
    transition: Je,
    setStyles: Ce,
    mutateDom: w,
    directive: v,
    entangle: $n,
    throttle: kn,
    debounce: Bn,
    evaluate: K,
    initTree: k,
    nextTick: pt,
    prefixed: Q,
    prefix: Mr,
    plugin: ri,
    magic: M,
    store: ii,
    start: pr,
    clone: Ur,
    cloneNode: Vr,
    bound: ti,
    $data: an,
    watch: qt,
    walk: P,
    data: ci,
    bind: oi
}
  , fe = ui;
function fi(e, t) {
    const n = Object.create(null)
      , r = e.split(",");
    for (let i = 0; i < r.length; i++)
        n[r[i]] = !0;
    return t ? i => !!n[i.toLowerCase()] : i => !!n[i]
}
var di = Object.freeze({}), pi = Object.prototype.hasOwnProperty, Te = (e, t) => pi.call(e, t), V = Array.isArray, oe = e => jn(e) === "[object Map]", hi = e => typeof e == "string", _t = e => typeof e == "symbol", Oe = e => e !== null && typeof e == "object", _i = Object.prototype.toString, jn = e => _i.call(e), Ln = e => jn(e).slice(8, -1), gt = e => hi(e) && e !== "NaN" && e[0] !== "-" && "" + parseInt(e, 10) === e, gi = e => {
    const t = Object.create(null);
    return n => t[n] || (t[n] = e(n))
}
, yi = gi(e => e.charAt(0).toUpperCase() + e.slice(1)), Fn = (e, t) => e !== t && (e === e || t === t), Ge = new WeakMap, re = [], B, U = Symbol("iterate"), Xe = Symbol("Map key iterate");
function vi(e) {
    return e && e._isEffect === !0
}
function xi(e, t=di) {
    vi(e) && (e = e.raw);
    const n = wi(e, t);
    return t.lazy || n(),
    n
}
function bi(e) {
    e.active && (Nn(e),
    e.options.onStop && e.options.onStop(),
    e.active = !1)
}
var mi = 0;
function wi(e, t) {
    const n = function() {
        if (!n.active)
            return e();
        if (!re.includes(n)) {
            Nn(n);
            try {
                return Ei(),
                re.push(n),
                B = n,
                e()
            } finally {
                re.pop(),
                zn(),
                B = re[re.length - 1]
            }
        }
    };
    return n.id = mi++,
    n.allowRecurse = !!t.allowRecurse,
    n._isEffect = !0,
    n.active = !0,
    n.raw = e,
    n.deps = [],
    n.options = t,
    n
}
function Nn(e) {
    const {deps: t} = e;
    if (t.length) {
        for (let n = 0; n < t.length; n++)
            t[n].delete(e);
        t.length = 0
    }
}
var G = !0
  , yt = [];
function Si() {
    yt.push(G),
    G = !1
}
function Ei() {
    yt.push(G),
    G = !0
}
function zn() {
    const e = yt.pop();
    G = e === void 0 ? !0 : e
}
function O(e, t, n) {
    if (!G || B === void 0)
        return;
    let r = Ge.get(e);
    r || Ge.set(e, r = new Map);
    let i = r.get(n);
    i || r.set(n, i = new Set),
    i.has(B) || (i.add(B),
    B.deps.push(i),
    B.options.onTrack && B.options.onTrack({
        effect: B,
        target: e,
        type: t,
        key: n
    }))
}
function D(e, t, n, r, i, o) {
    const s = Ge.get(e);
    if (!s)
        return;
    const a = new Set
      , c = u => {
        u && u.forEach(f => {
            (f !== B || f.allowRecurse) && a.add(f)
        }
        )
    }
    ;
    if (t === "clear")
        s.forEach(c);
    else if (n === "length" && V(e))
        s.forEach( (u, f) => {
            (f === "length" || f >= r) && c(u)
        }
        );
    else
        switch (n !== void 0 && c(s.get(n)),
        t) {
        case "add":
            V(e) ? gt(n) && c(s.get("length")) : (c(s.get(U)),
            oe(e) && c(s.get(Xe)));
            break;
        case "delete":
            V(e) || (c(s.get(U)),
            oe(e) && c(s.get(Xe)));
            break;
        case "set":
            oe(e) && c(s.get(U));
            break
        }
    const l = u => {
        u.options.onTrigger && u.options.onTrigger({
            effect: u,
            target: e,
            key: n,
            type: t,
            newValue: r,
            oldValue: i,
            oldTarget: o
        }),
        u.options.scheduler ? u.options.scheduler(u) : u()
    }
    ;
    a.forEach(l)
}
var Ci = fi("__proto__,__v_isRef,__isVue")
  , Kn = new Set(Object.getOwnPropertyNames(Symbol).map(e => Symbol[e]).filter(_t))
  , Ai = Vn()
  , Ti = Vn(!0)
  , It = Oi();
function Oi() {
    const e = {};
    return ["includes", "indexOf", "lastIndexOf"].forEach(t => {
        e[t] = function(...n) {
            const r = g(this);
            for (let o = 0, s = this.length; o < s; o++)
                O(r, "get", o + "");
            const i = r[t](...n);
            return i === -1 || i === !1 ? r[t](...n.map(g)) : i
        }
    }
    ),
    ["push", "pop", "shift", "unshift", "splice"].forEach(t => {
        e[t] = function(...n) {
            Si();
            const r = g(this)[t].apply(this, n);
            return zn(),
            r
        }
    }
    ),
    e
}
function Vn(e=!1, t=!1) {
    return function(r, i, o) {
        if (i === "__v_isReactive")
            return !e;
        if (i === "__v_isReadonly")
            return e;
        if (i === "__v_raw" && o === (e ? t ? Ui : Wn : t ? Vi : qn).get(r))
            return r;
        const s = V(r);
        if (!e && s && Te(It, i))
            return Reflect.get(It, i, o);
        const a = Reflect.get(r, i, o);
        return (_t(i) ? Kn.has(i) : Ci(i)) || (e || O(r, "get", i),
        t) ? a : Ze(a) ? !s || !gt(i) ? a.value : a : Oe(a) ? e ? Jn(a) : mt(a) : a
    }
}
var Mi = Ii();
function Ii(e=!1) {
    return function(n, r, i, o) {
        let s = n[r];
        if (!e && (i = g(i),
        s = g(s),
        !V(n) && Ze(s) && !Ze(i)))
            return s.value = i,
            !0;
        const a = V(n) && gt(r) ? Number(r) < n.length : Te(n, r)
          , c = Reflect.set(n, r, i, o);
        return n === g(o) && (a ? Fn(i, s) && D(n, "set", r, i, s) : D(n, "add", r, i)),
        c
    }
}
function Bi(e, t) {
    const n = Te(e, t)
      , r = e[t]
      , i = Reflect.deleteProperty(e, t);
    return i && n && D(e, "delete", t, void 0, r),
    i
}
function ki(e, t) {
    const n = Reflect.has(e, t);
    return (!_t(t) || !Kn.has(t)) && O(e, "has", t),
    n
}
function $i(e) {
    return O(e, "iterate", V(e) ? "length" : U),
    Reflect.ownKeys(e)
}
var Pi = {
    get: Ai,
    set: Mi,
    deleteProperty: Bi,
    has: ki,
    ownKeys: $i
}
  , Ri = {
    get: Ti,
    set(e, t) {
        return console.warn('Set operation on key "'.concat(String(t), '" failed: target is readonly.'), e),
        !0
    },
    deleteProperty(e, t) {
        return console.warn('Delete operation on key "'.concat(String(t), '" failed: target is readonly.'), e),
        !0
    }
}
  , vt = e => Oe(e) ? mt(e) : e
  , xt = e => Oe(e) ? Jn(e) : e
  , bt = e => e
  , Me = e => Reflect.getPrototypeOf(e);
function pe(e, t, n=!1, r=!1) {
    e = e.__v_raw;
    const i = g(e)
      , o = g(t);
    t !== o && !n && O(i, "get", t),
    !n && O(i, "get", o);
    const {has: s} = Me(i)
      , a = r ? bt : n ? xt : vt;
    if (s.call(i, t))
        return a(e.get(t));
    if (s.call(i, o))
        return a(e.get(o));
    e !== i && e.get(t)
}
function he(e, t=!1) {
    const n = this.__v_raw
      , r = g(n)
      , i = g(e);
    return e !== i && !t && O(r, "has", e),
    !t && O(r, "has", i),
    e === i ? n.has(e) : n.has(e) || n.has(i)
}
function _e(e, t=!1) {
    return e = e.__v_raw,
    !t && O(g(e), "iterate", U),
    Reflect.get(e, "size", e)
}
function Bt(e) {
    e = g(e);
    const t = g(this);
    return Me(t).has.call(t, e) || (t.add(e),
    D(t, "add", e, e)),
    this
}
function kt(e, t) {
    t = g(t);
    const n = g(this)
      , {has: r, get: i} = Me(n);
    let o = r.call(n, e);
    o ? Hn(n, r, e) : (e = g(e),
    o = r.call(n, e));
    const s = i.call(n, e);
    return n.set(e, t),
    o ? Fn(t, s) && D(n, "set", e, t, s) : D(n, "add", e, t),
    this
}
function $t(e) {
    const t = g(this)
      , {has: n, get: r} = Me(t);
    let i = n.call(t, e);
    i ? Hn(t, n, e) : (e = g(e),
    i = n.call(t, e));
    const o = r ? r.call(t, e) : void 0
      , s = t.delete(e);
    return i && D(t, "delete", e, void 0, o),
    s
}
function Pt() {
    const e = g(this)
      , t = e.size !== 0
      , n = oe(e) ? new Map(e) : new Set(e)
      , r = e.clear();
    return t && D(e, "clear", void 0, void 0, n),
    r
}
function ge(e, t) {
    return function(r, i) {
        const o = this
          , s = o.__v_raw
          , a = g(s)
          , c = t ? bt : e ? xt : vt;
        return !e && O(a, "iterate", U),
        s.forEach( (l, u) => r.call(i, c(l), c(u), o))
    }
}
function ye(e, t, n) {
    return function(...r) {
        const i = this.__v_raw
          , o = g(i)
          , s = oe(o)
          , a = e === "entries" || e === Symbol.iterator && s
          , c = e === "keys" && s
          , l = i[e](...r)
          , u = n ? bt : t ? xt : vt;
        return !t && O(o, "iterate", c ? Xe : U),
        {
            next() {
                const {value: f, done: d} = l.next();
                return d ? {
                    value: f,
                    done: d
                } : {
                    value: a ? [u(f[0]), u(f[1])] : u(f),
                    done: d
                }
            },
            [Symbol.iterator]() {
                return this
            }
        }
    }
}
function $(e) {
    return function(...t) {
        {
            const n = t[0] ? 'on key "'.concat(t[0], '" ') : "";
            console.warn("".concat(yi(e), " operation ").concat(n, "failed: target is readonly."), g(this))
        }
        return e === "delete" ? !1 : this
    }
}
function Di() {
    const e = {
        get(o) {
            return pe(this, o)
        },
        get size() {
            return _e(this)
        },
        has: he,
        add: Bt,
        set: kt,
        delete: $t,
        clear: Pt,
        forEach: ge(!1, !1)
    }
      , t = {
        get(o) {
            return pe(this, o, !1, !0)
        },
        get size() {
            return _e(this)
        },
        has: he,
        add: Bt,
        set: kt,
        delete: $t,
        clear: Pt,
        forEach: ge(!1, !0)
    }
      , n = {
        get(o) {
            return pe(this, o, !0)
        },
        get size() {
            return _e(this, !0)
        },
        has(o) {
            return he.call(this, o, !0)
        },
        add: $("add"),
        set: $("set"),
        delete: $("delete"),
        clear: $("clear"),
        forEach: ge(!0, !1)
    }
      , r = {
        get(o) {
            return pe(this, o, !0, !0)
        },
        get size() {
            return _e(this, !0)
        },
        has(o) {
            return he.call(this, o, !0)
        },
        add: $("add"),
        set: $("set"),
        delete: $("delete"),
        clear: $("clear"),
        forEach: ge(!0, !0)
    };
    return ["keys", "values", "entries", Symbol.iterator].forEach(o => {
        e[o] = ye(o, !1, !1),
        n[o] = ye(o, !0, !1),
        t[o] = ye(o, !1, !0),
        r[o] = ye(o, !0, !0)
    }
    ),
    [e, n, t, r]
}
var [ji,Li,Fi,Ni] = Di();
function Un(e, t) {
    const n = t ? e ? Ni : Fi : e ? Li : ji;
    return (r, i, o) => i === "__v_isReactive" ? !e : i === "__v_isReadonly" ? e : i === "__v_raw" ? r : Reflect.get(Te(n, i) && i in r ? n : r, i, o)
}
var zi = {
    get: Un(!1, !1)
}
  , Ki = {
    get: Un(!0, !1)
};
function Hn(e, t, n) {
    const r = g(n);
    if (r !== n && t.call(e, r)) {
        const i = Ln(e);
        console.warn("Reactive ".concat(i, " contains both the raw and reactive versions of the same object").concat(i === "Map" ? " as keys" : "", ", which can lead to inconsistencies. Avoid differentiating between the raw and reactive versions of an object and only use the reactive version if possible."))
    }
}
var qn = new WeakMap
  , Vi = new WeakMap
  , Wn = new WeakMap
  , Ui = new WeakMap;
function Hi(e) {
    switch (e) {
    case "Object":
    case "Array":
        return 1;
    case "Map":
    case "Set":
    case "WeakMap":
    case "WeakSet":
        return 2;
    default:
        return 0
    }
}
function qi(e) {
    return e.__v_skip || !Object.isExtensible(e) ? 0 : Hi(Ln(e))
}
function mt(e) {
    return e && e.__v_isReadonly ? e : Yn(e, !1, Pi, zi, qn)
}
function Jn(e) {
    return Yn(e, !0, Ri, Ki, Wn)
}
function Yn(e, t, n, r, i) {
    if (!Oe(e))
        return console.warn("value cannot be made reactive: ".concat(String(e))),
        e;
    if (e.__v_raw && !(t && e.__v_isReactive))
        return e;
    const o = i.get(e);
    if (o)
        return o;
    const s = qi(e);
    if (s === 0)
        return e;
    const a = new Proxy(e,s === 2 ? r : n);
    return i.set(e, a),
    a
}
function g(e) {
    return e && g(e.__v_raw) || e
}
function Ze(e) {
    return !!(e && e.__v_isRef === !0)
}
M("nextTick", () => pt);
M("dispatch", e => se.bind(se, e));
M("watch", (e, {evaluateLater: t, cleanup: n}) => (r, i) => {
    let o = t(r)
      , a = qt( () => {
        let c;
        return o(l => c = l),
        c
    }
    , i);
    n(a)
}
);
M("store", si);
M("data", e => an(e));
M("root", e => Ee(e));
M("refs", e => (e._x_refs_proxy || (e._x_refs_proxy = ue(Wi(e))),
e._x_refs_proxy));
function Wi(e) {
    let t = [];
    return ce(e, n => {
        n._x_refs && t.push(n._x_refs)
    }
    ),
    t
}
var $e = {};
function Gn(e) {
    return $e[e] || ($e[e] = 0),
    ++$e[e]
}
function Ji(e, t) {
    return ce(e, n => {
        if (n._x_ids && n._x_ids[t])
            return !0
    }
    )
}
function Yi(e, t) {
    e._x_ids || (e._x_ids = {}),
    e._x_ids[t] || (e._x_ids[t] = Gn(t))
}
M("id", (e, {cleanup: t}) => (n, r=null) => {
    let i = "".concat(n).concat(r ? "-".concat(r) : "");
    return Gi(e, i, t, () => {
        let o = Ji(e, n)
          , s = o ? o._x_ids[n] : Gn(n);
        return r ? "".concat(n, "-").concat(s, "-").concat(r) : "".concat(n, "-").concat(s)
    }
    )
}
);
Ae( (e, t) => {
    e._x_id && (t._x_id = e._x_id)
}
);
function Gi(e, t, n, r) {
    if (e._x_id || (e._x_id = {}),
    e._x_id[t])
        return e._x_id[t];
    let i = r();
    return e._x_id[t] = i,
    n( () => {
        delete e._x_id[t]
    }
    ),
    i
}
M("el", e => e);
Xn("Focus", "focus", "focus");
Xn("Persist", "persist", "persist");
function Xn(e, t, n) {
    M(t, r => T("You can't use [$".concat(t, '] without first installing the "').concat(e, '" plugin here: https://alpinejs.dev/plugins/').concat(n), r))
}
v("modelable", (e, {expression: t}, {effect: n, evaluateLater: r, cleanup: i}) => {
    let o = r(t)
      , s = () => {
        let u;
        return o(f => u = f),
        u
    }
      , a = r("".concat(t, " = __placeholder"))
      , c = u => a( () => {}
    , {
        scope: {
            __placeholder: u
        }
    })
      , l = s();
    c(l),
    queueMicrotask( () => {
        if (!e._x_model)
            return;
        e._x_removeModelListeners.default();
        let u = e._x_model.get
          , f = e._x_model.set
          , d = $n({
            get() {
                return u()
            },
            set(h) {
                f(h)
            }
        }, {
            get() {
                return s()
            },
            set(h) {
                c(h)
            }
        });
        i(d)
    }
    )
}
);
v("teleport", (e, {modifiers: t, expression: n}, {cleanup: r}) => {
    e.tagName.toLowerCase() !== "template" && T("x-teleport can only be used on a <template> tag", e);
    let i = Rt(n)
      , o = e.content.cloneNode(!0).firstElementChild;
    e._x_teleport = o,
    o._x_teleportBack = e,
    e.setAttribute("data-teleport-template", !0),
    o.setAttribute("data-teleport-target", !0),
    e._x_forwardEvents && e._x_forwardEvents.forEach(a => {
        o.addEventListener(a, c => {
            c.stopPropagation(),
            e.dispatchEvent(new c.constructor(c.type,c))
        }
        )
    }
    ),
    le(o, {}, e);
    let s = (a, c, l) => {
        l.includes("prepend") ? c.parentNode.insertBefore(a, c) : l.includes("append") ? c.parentNode.insertBefore(a, c.nextSibling) : c.appendChild(a)
    }
    ;
    w( () => {
        s(o, i, t),
        k(o),
        o._x_ignore = !0
    }
    ),
    e._x_teleportPutBack = () => {
        let a = Rt(n);
        w( () => {
            s(e._x_teleport, a, t)
        }
        )
    }
    ,
    r( () => o.remove())
}
);
var Xi = document.createElement("div");
function Rt(e) {
    let t = q( () => document.querySelector(e), () => Xi)();
    return t || T('Cannot find x-teleport element for selector: "'.concat(e, '"')),
    t
}
var Zn = () => {}
;
Zn.inline = (e, {modifiers: t}, {cleanup: n}) => {
    t.includes("self") ? e._x_ignoreSelf = !0 : e._x_ignore = !0,
    n( () => {
        t.includes("self") ? delete e._x_ignoreSelf : delete e._x_ignore
    }
    )
}
;
v("ignore", Zn);
v("effect", q( (e, {expression: t}, {effect: n}) => {
    n(C(e, t))
}
));
function Qe(e, t, n, r) {
    let i = e
      , o = c => r(c)
      , s = {}
      , a = (c, l) => u => l(c, u);
    if (n.includes("dot") && (t = Zi(t)),
    n.includes("camel") && (t = Qi(t)),
    n.includes("passive") && (s.passive = !0),
    n.includes("capture") && (s.capture = !0),
    n.includes("window") && (i = window),
    n.includes("document") && (i = document),
    n.includes("debounce")) {
        let c = n[n.indexOf("debounce") + 1] || "invalid-wait"
          , l = Se(c.split("ms")[0]) ? Number(c.split("ms")[0]) : 250;
        o = Bn(o, l)
    }
    if (n.includes("throttle")) {
        let c = n[n.indexOf("throttle") + 1] || "invalid-wait"
          , l = Se(c.split("ms")[0]) ? Number(c.split("ms")[0]) : 250;
        o = kn(o, l)
    }
    return n.includes("prevent") && (o = a(o, (c, l) => {
        l.preventDefault(),
        c(l)
    }
    )),
    n.includes("stop") && (o = a(o, (c, l) => {
        l.stopPropagation(),
        c(l)
    }
    )),
    n.includes("self") && (o = a(o, (c, l) => {
        l.target === e && c(l)
    }
    )),
    (n.includes("away") || n.includes("outside")) && (i = document,
    o = a(o, (c, l) => {
        e.contains(l.target) || l.target.isConnected !== !1 && (e.offsetWidth < 1 && e.offsetHeight < 1 || e._x_isShown !== !1 && c(l))
    }
    )),
    n.includes("once") && (o = a(o, (c, l) => {
        c(l),
        i.removeEventListener(t, o, s)
    }
    )),
    o = a(o, (c, l) => {
        ts(t) && ns(l, n) || c(l)
    }
    ),
    i.addEventListener(t, o, s),
    () => {
        i.removeEventListener(t, o, s)
    }
}
function Zi(e) {
    return e.replace(/-/g, ".")
}
function Qi(e) {
    return e.toLowerCase().replace(/-(\w)/g, (t, n) => n.toUpperCase())
}
function Se(e) {
    return !Array.isArray(e) && !isNaN(e)
}
function es(e) {
    return [" ", "_"].includes(e) ? e : e.replace(/([a-z])([A-Z])/g, "$1-$2").replace(/[_\s]/, "-").toLowerCase()
}
function ts(e) {
    return ["keydown", "keyup"].includes(e)
}
function ns(e, t) {
    let n = t.filter(o => !["window", "document", "prevent", "stop", "once", "capture"].includes(o));
    if (n.includes("debounce")) {
        let o = n.indexOf("debounce");
        n.splice(o, Se((n[o + 1] || "invalid-wait").split("ms")[0]) ? 2 : 1)
    }
    if (n.includes("throttle")) {
        let o = n.indexOf("throttle");
        n.splice(o, Se((n[o + 1] || "invalid-wait").split("ms")[0]) ? 2 : 1)
    }
    if (n.length === 0 || n.length === 1 && Dt(e.key).includes(n[0]))
        return !1;
    const i = ["ctrl", "shift", "alt", "meta", "cmd", "super"].filter(o => n.includes(o));
    return n = n.filter(o => !i.includes(o)),
    !(i.length > 0 && i.filter(s => ((s === "cmd" || s === "super") && (s = "meta"),
    e["".concat(s, "Key")])).length === i.length && Dt(e.key).includes(n[0]))
}
function Dt(e) {
    if (!e)
        return [];
    e = es(e);
    let t = {
        ctrl: "control",
        slash: "/",
        space: " ",
        spacebar: " ",
        cmd: "meta",
        esc: "escape",
        up: "arrow-up",
        down: "arrow-down",
        left: "arrow-left",
        right: "arrow-right",
        period: ".",
        equal: "=",
        minus: "-",
        underscore: "_"
    };
    return t[e] = e,
    Object.keys(t).map(n => {
        if (t[n] === e)
            return n
    }
    ).filter(n => n)
}
v("model", (e, {modifiers: t, expression: n}, {effect: r, cleanup: i}) => {
    let o = e;
    t.includes("parent") && (o = e.parentNode);
    let s = C(o, n), a;
    typeof n == "string" ? a = C(o, "".concat(n, " = __placeholder")) : typeof n == "function" && typeof n() == "string" ? a = C(o, "".concat(n(), " = __placeholder")) : a = () => {}
    ;
    let c = () => {
        let d;
        return s(h => d = h),
        Lt(d) ? d.get() : d
    }
      , l = d => {
        let h;
        s(I => h = I),
        Lt(h) ? h.set(d) : a( () => {}
        , {
            scope: {
                __placeholder: d
            }
        })
    }
    ;
    typeof n == "string" && e.type === "radio" && w( () => {
        e.hasAttribute("name") || e.setAttribute("name", n)
    }
    );
    var u = e.tagName.toLowerCase() === "select" || ["checkbox", "radio"].includes(e.type) || t.includes("lazy") ? "change" : "input";
    let f = R ? () => {}
    : Qe(e, u, t, d => {
        l(jt(e, t, d, c()))
    }
    );
    if (t.includes("fill") && ([void 0, null, ""].includes(c()) || e.type === "checkbox" && Array.isArray(c())) && l(jt(e, t, {
        target: e
    }, c())),
    e._x_removeModelListeners || (e._x_removeModelListeners = {}),
    e._x_removeModelListeners.default = f,
    i( () => e._x_removeModelListeners.default()),
    e.form) {
        let d = Qe(e.form, "reset", [], h => {
            pt( () => e._x_model && e._x_model.set(e.value))
        }
        );
        i( () => d())
    }
    e._x_model = {
        get() {
            return c()
        },
        set(d) {
            l(d)
        }
    },
    e._x_forceModelUpdate = d => {
        d === void 0 && typeof n == "string" && n.match(/\./) && (d = ""),
        window.fromModel = !0,
        w( () => Tn(e, "value", d)),
        delete window.fromModel
    }
    ,
    r( () => {
        let d = c();
        t.includes("unintrusive") && document.activeElement.isSameNode(e) || e._x_forceModelUpdate(d)
    }
    )
}
);
function jt(e, t, n, r) {
    return w( () => {
        if (n instanceof CustomEvent && n.detail !== void 0)
            return n.detail !== null && n.detail !== void 0 ? n.detail : n.target.value;
        if (e.type === "checkbox")
            if (Array.isArray(r)) {
                let i = null;
                return t.includes("number") ? i = Pe(n.target.value) : t.includes("boolean") ? i = be(n.target.value) : i = n.target.value,
                n.target.checked ? r.concat([i]) : r.filter(o => !rs(o, i))
            } else
                return n.target.checked;
        else {
            if (e.tagName.toLowerCase() === "select" && e.multiple)
                return t.includes("number") ? Array.from(n.target.selectedOptions).map(i => {
                    let o = i.value || i.text;
                    return Pe(o)
                }
                ) : t.includes("boolean") ? Array.from(n.target.selectedOptions).map(i => {
                    let o = i.value || i.text;
                    return be(o)
                }
                ) : Array.from(n.target.selectedOptions).map(i => i.value || i.text);
            {
                let i;
                return e.type === "radio" ? n.target.checked ? i = n.target.value : i = r : i = n.target.value,
                t.includes("number") ? Pe(i) : t.includes("boolean") ? be(i) : t.includes("trim") ? i.trim() : i
            }
        }
    }
    )
}
function Pe(e) {
    let t = e ? parseFloat(e) : null;
    return is(t) ? t : e
}
function rs(e, t) {
    return e == t
}
function is(e) {
    return !Array.isArray(e) && !isNaN(e)
}
function Lt(e) {
    return e !== null && typeof e == "object" && typeof e.get == "function" && typeof e.set == "function"
}
v("cloak", e => queueMicrotask( () => w( () => e.removeAttribute(Q("cloak")))));
Xt( () => "[".concat(Q("init"), "]"));
v("init", q( (e, {expression: t}, {evaluate: n}) => typeof t == "string" ? !!t.trim() && n(t, {}, !1) : n(t, {}, !1)));
v("text", (e, {expression: t}, {effect: n, evaluateLater: r}) => {
    let i = r(t);
    n( () => {
        i(o => {
            w( () => {
                e.textContent = o
            }
            )
        }
        )
    }
    )
}
);
v("html", (e, {expression: t}, {effect: n, evaluateLater: r}) => {
    let i = r(t);
    n( () => {
        i(o => {
            w( () => {
                e.innerHTML = o,
                e._x_ignoreSelf = !0,
                k(e),
                delete e._x_ignoreSelf
            }
            )
        }
        )
    }
    )
}
);
ft(yn(":", vn(Q("bind:"))));
var Qn = (e, {value: t, modifiers: n, expression: r, original: i}, {effect: o, cleanup: s}) => {
    if (!t) {
        let c = {};
        ai(c),
        C(e, r)(u => {
            Rn(e, u, i)
        }
        , {
            scope: c
        });
        return
    }
    if (t === "key")
        return ss(e, r);
    if (e._x_inlineBindings && e._x_inlineBindings[t] && e._x_inlineBindings[t].extract)
        return;
    let a = C(e, r);
    o( () => a(c => {
        c === void 0 && typeof r == "string" && r.match(/\./) && (c = ""),
        w( () => Tn(e, t, c, n))
    }
    )),
    s( () => {
        e._x_undoAddedClasses && e._x_undoAddedClasses(),
        e._x_undoAddedStyles && e._x_undoAddedStyles()
    }
    )
}
;
Qn.inline = (e, {value: t, modifiers: n, expression: r}) => {
    t && (e._x_inlineBindings || (e._x_inlineBindings = {}),
    e._x_inlineBindings[t] = {
        expression: r,
        extract: !1
    })
}
;
v("bind", Qn);
function ss(e, t) {
    e._x_keyExpression = t
}
Gt( () => "[".concat(Q("data"), "]"));
v("data", (e, {expression: t}, {cleanup: n}) => {
    if (os(e))
        return;
    t = t === "" ? "{}" : t;
    let r = {};
    ze(r, e);
    let i = {};
    li(i, r);
    let o = K(e, t, {
        scope: i
    });
    (o === void 0 || o === !0) && (o = {}),
    ze(o, e);
    let s = X(o);
    cn(s);
    let a = le(e, s);
    s.init && K(e, s.init),
    n( () => {
        s.destroy && K(e, s.destroy),
        a()
    }
    )
}
);
Ae( (e, t) => {
    e._x_dataStack && (t._x_dataStack = e._x_dataStack,
    t.setAttribute("data-has-alpine-state", !0))
}
);
function os(e) {
    return R ? Ye ? !0 : e.hasAttribute("data-has-alpine-state") : !1
}
v("show", (e, {modifiers: t, expression: n}, {effect: r}) => {
    let i = C(e, n);
    e._x_doHide || (e._x_doHide = () => {
        w( () => {
            e.style.setProperty("display", "none", t.includes("important") ? "important" : void 0)
        }
        )
    }
    ),
    e._x_doShow || (e._x_doShow = () => {
        w( () => {
            e.style.length === 1 && e.style.display === "none" ? e.removeAttribute("style") : e.style.removeProperty("display")
        }
        )
    }
    );
    let o = () => {
        e._x_doHide(),
        e._x_isShown = !1
    }
    , s = () => {
        e._x_doShow(),
        e._x_isShown = !0
    }
    , a = () => setTimeout(s), c = We(f => f ? s() : o(), f => {
        typeof e._x_toggleAndCascadeWithTransitions == "function" ? e._x_toggleAndCascadeWithTransitions(e, f, s, o) : f ? a() : o()
    }
    ), l, u = !0;
    r( () => i(f => {
        !u && f === l || (t.includes("immediate") && (f ? a() : o()),
        c(f),
        l = f,
        u = !1)
    }
    ))
}
);
v("for", (e, {expression: t}, {effect: n, cleanup: r}) => {
    let i = cs(t)
      , o = C(e, i.items)
      , s = C(e, e._x_keyExpression || "index");
    e._x_prevKeys = [],
    e._x_lookup = {},
    n( () => as(e, i, o, s)),
    r( () => {
        Object.values(e._x_lookup).forEach(a => a.remove()),
        delete e._x_prevKeys,
        delete e._x_lookup
    }
    )
}
);
function as(e, t, n, r) {
    let i = s => typeof s == "object" && !Array.isArray(s)
      , o = e;
    n(s => {
        ls(s) && s >= 0 && (s = Array.from(Array(s).keys(), p => p + 1)),
        s === void 0 && (s = []);
        let a = e._x_lookup
          , c = e._x_prevKeys
          , l = []
          , u = [];
        if (i(s))
            s = Object.entries(s).map( ([p,_]) => {
                let y = Ft(t, _, p, s);
                r(E => {
                    u.includes(E) && T("Duplicate key on x-for", e),
                    u.push(E)
                }
                , {
                    scope: {
                        index: p,
                        ...y
                    }
                }),
                l.push(y)
            }
            );
        else
            for (let p = 0; p < s.length; p++) {
                let _ = Ft(t, s[p], p, s);
                r(y => {
                    u.includes(y) && T("Duplicate key on x-for", e),
                    u.push(y)
                }
                , {
                    scope: {
                        index: p,
                        ..._
                    }
                }),
                l.push(_)
            }
        let f = []
          , d = []
          , h = []
          , I = [];
        for (let p = 0; p < c.length; p++) {
            let _ = c[p];
            u.indexOf(_) === -1 && h.push(_)
        }
        c = c.filter(p => !h.includes(p));
        let de = "template";
        for (let p = 0; p < u.length; p++) {
            let _ = u[p]
              , y = c.indexOf(_);
            if (y === -1)
                c.splice(p, 0, _),
                f.push([de, p]);
            else if (y !== p) {
                let E = c.splice(p, 1)[0]
                  , A = c.splice(y - 1, 1)[0];
                c.splice(p, 0, A),
                c.splice(y, 0, E),
                d.push([E, A])
            } else
                I.push(_);
            de = _
        }
        for (let p = 0; p < h.length; p++) {
            let _ = h[p];
            a[_]._x_effects && a[_]._x_effects.forEach(Ut),
            a[_].remove(),
            a[_] = null,
            delete a[_]
        }
        for (let p = 0; p < d.length; p++) {
            let[_,y] = d[p]
              , E = a[_]
              , A = a[y]
              , J = document.createElement("div");
            w( () => {
                A || T('x-for ":key" is undefined or invalid', o, y, a),
                A.after(J),
                E.after(A),
                A._x_currentIfEl && A.after(A._x_currentIfEl),
                J.before(E),
                E._x_currentIfEl && E.after(E._x_currentIfEl),
                J.remove()
            }
            ),
            A._x_refreshXForScope(l[u.indexOf(y)])
        }
        for (let p = 0; p < f.length; p++) {
            let[_,y] = f[p]
              , E = _ === "template" ? o : a[_];
            E._x_currentIfEl && (E = E._x_currentIfEl);
            let A = l[y]
              , J = u[y]
              , ee = document.importNode(o.content, !0).firstElementChild
              , wt = X(A);
            le(ee, wt, o),
            ee._x_refreshXForScope = nr => {
                Object.entries(nr).forEach( ([rr,ir]) => {
                    wt[rr] = ir
                }
                )
            }
            ,
            w( () => {
                E.after(ee),
                q( () => k(ee))()
            }
            ),
            typeof J == "object" && T("x-for key cannot be an object, it must be a string or an integer", o),
            a[J] = ee
        }
        for (let p = 0; p < I.length; p++)
            a[I[p]]._x_refreshXForScope(l[u.indexOf(I[p])]);
        o._x_prevKeys = u
    }
    )
}
function cs(e) {
    let t = /,([^,\}\]]*)(?:,([^,\}\]]*))?$/
      , n = /^\s*\(|\)\s*$/g
      , r = /([\s\S]*?)\s+(?:in|of)\s+([\s\S]*)/
      , i = e.match(r);
    if (!i)
        return;
    let o = {};
    o.items = i[2].trim();
    let s = i[1].replace(n, "").trim()
      , a = s.match(t);
    return a ? (o.item = s.replace(t, "").trim(),
    o.index = a[1].trim(),
    a[2] && (o.collection = a[2].trim())) : o.item = s,
    o
}
function Ft(e, t, n, r) {
    let i = {};
    return /^\[.*\]$/.test(e.item) && Array.isArray(t) ? e.item.replace("[", "").replace("]", "").split(",").map(s => s.trim()).forEach( (s, a) => {
        i[s] = t[a]
    }
    ) : /^\{.*\}$/.test(e.item) && !Array.isArray(t) && typeof t == "object" ? e.item.replace("{", "").replace("}", "").split(",").map(s => s.trim()).forEach(s => {
        i[s] = t[s]
    }
    ) : i[e.item] = t,
    e.index && (i[e.index] = n),
    e.collection && (i[e.collection] = r),
    i
}
function ls(e) {
    return !Array.isArray(e) && !isNaN(e)
}
function er() {}
er.inline = (e, {expression: t}, {cleanup: n}) => {
    let r = Ee(e);
    r._x_refs || (r._x_refs = {}),
    r._x_refs[t] = e,
    n( () => delete r._x_refs[t])
}
;
v("ref", er);
v("if", (e, {expression: t}, {effect: n, cleanup: r}) => {
    e.tagName.toLowerCase() !== "template" && T("x-if can only be used on a <template> tag", e);
    let i = C(e, t)
      , o = () => {
        if (e._x_currentIfEl)
            return e._x_currentIfEl;
        let a = e.content.cloneNode(!0).firstElementChild;
        return le(a, {}, e),
        w( () => {
            e.after(a),
            q( () => k(a))()
        }
        ),
        e._x_currentIfEl = a,
        e._x_undoIf = () => {
            P(a, c => {
                c._x_effects && c._x_effects.forEach(Ut)
            }
            ),
            a.remove(),
            delete e._x_currentIfEl
        }
        ,
        a
    }
      , s = () => {
        e._x_undoIf && (e._x_undoIf(),
        delete e._x_undoIf)
    }
    ;
    n( () => i(a => {
        a ? o() : s()
    }
    )),
    r( () => e._x_undoIf && e._x_undoIf())
}
);
v("id", (e, {expression: t}, {evaluate: n}) => {
    n(t).forEach(i => Yi(e, i))
}
);
Ae( (e, t) => {
    e._x_ids && (t._x_ids = e._x_ids)
}
);
ft(yn("@", vn(Q("on:"))));
v("on", q( (e, {value: t, modifiers: n, expression: r}, {cleanup: i}) => {
    let o = r ? C(e, r) : () => {}
    ;
    e.tagName.toLowerCase() === "template" && (e._x_forwardEvents || (e._x_forwardEvents = []),
    e._x_forwardEvents.includes(t) || e._x_forwardEvents.push(t));
    let s = Qe(e, t, n, a => {
        o( () => {}
        , {
            scope: {
                $event: a
            },
            params: [a]
        })
    }
    );
    i( () => s())
}
));
Ie("Collapse", "collapse", "collapse");
Ie("Intersect", "intersect", "intersect");
Ie("Focus", "trap", "focus");
Ie("Mask", "mask", "mask");
function Ie(e, t, n) {
    v(t, r => T("You can't use [x-".concat(t, '] without first installing the "').concat(e, '" plugin here: https://alpinejs.dev/plugins/').concat(n), r))
}
fe.setEvaluator(pn);
fe.setReactivityEngine({
    reactive: mt,
    effect: xi,
    release: bi,
    raw: g
});
var us = fe
  , W = us;
function fs(e) {
    e.directive("collapse", t),
    t.inline = (n, {modifiers: r}) => {
        r.includes("min") && (n._x_doShow = () => {}
        ,
        n._x_doHide = () => {}
        )
    }
    ;
    function t(n, {modifiers: r}) {
        let i = Nt(r, "duration", 250) / 1e3
          , o = Nt(r, "min", 0)
          , s = !r.includes("min");
        n._x_isShown || (n.style.height = "".concat(o, "px")),
        !n._x_isShown && s && (n.hidden = !0),
        n._x_isShown || (n.style.overflow = "hidden");
        let a = (l, u) => {
            let f = e.setStyles(l, u);
            return u.height ? () => {}
            : f
        }
          , c = {
            transitionProperty: "height",
            transitionDuration: "".concat(i, "s"),
            transitionTimingFunction: "cubic-bezier(0.4, 0.0, 0.2, 1)"
        };
        n._x_transition = {
            in(l= () => {}
            , u= () => {}
            ) {
                s && (n.hidden = !1),
                s && (n.style.display = null);
                let f = n.getBoundingClientRect().height;
                n.style.height = "auto";
                let d = n.getBoundingClientRect().height;
                f === d && (f = o),
                e.transition(n, e.setStyles, {
                    during: c,
                    start: {
                        height: f + "px"
                    },
                    end: {
                        height: d + "px"
                    }
                }, () => n._x_isShown = !0, () => {
                    n.getBoundingClientRect().height == d && (n.style.overflow = null)
                }
                )
            },
            out(l= () => {}
            , u= () => {}
            ) {
                let f = n.getBoundingClientRect().height;
                e.transition(n, a, {
                    during: c,
                    start: {
                        height: f + "px"
                    },
                    end: {
                        height: o + "px"
                    }
                }, () => n.style.overflow = "hidden", () => {
                    n._x_isShown = !1,
                    n.style.height == "".concat(o, "px") && s && (n.style.display = "none",
                    n.hidden = !0)
                }
                )
            }
        }
    }
}
function Nt(e, t, n) {
    if (e.indexOf(t) === -1)
        return n;
    const r = e[e.indexOf(t) + 1];
    if (!r)
        return n;
    if (t === "duration") {
        let i = r.match(/([0-9]+)ms/);
        if (i)
            return i[1]
    }
    if (t === "min") {
        let i = r.match(/([0-9]+)px/);
        if (i)
            return i[1]
    }
    return r
}
var ds = fs;
function ps(e) {
    e.directive("intersect", e.skipDuringClone( (t, {value: n, expression: r, modifiers: i}, {evaluateLater: o, cleanup: s}) => {
        let a = o(r)
          , c = {
            rootMargin: gs(i),
            threshold: hs(i)
        }
          , l = new IntersectionObserver(u => {
            u.forEach(f => {
                f.isIntersecting !== (n === "leave") && (a(),
                i.includes("once") && l.disconnect())
            }
            )
        }
        ,c);
        l.observe(t),
        s( () => {
            l.disconnect()
        }
        )
    }
    ))
}
function hs(e) {
    if (e.includes("full"))
        return .99;
    if (e.includes("half"))
        return .5;
    if (!e.includes("threshold"))
        return 0;
    let t = e[e.indexOf("threshold") + 1];
    return t === "100" ? 1 : t === "0" ? 0 : Number(".".concat(t))
}
function _s(e) {
    let t = e.match(/^(-?[0-9]+)(px|%)?$/);
    return t ? t[1] + (t[2] || "px") : void 0
}
function gs(e) {
    const t = "margin"
      , n = "0px 0px 0px 0px"
      , r = e.indexOf(t);
    if (r === -1)
        return n;
    let i = [];
    for (let o = 1; o < 5; o++)
        i.push(_s(e[r + o] || ""));
    return i = i.filter(o => o !== void 0),
    i.length ? i.join(" ").trim() : n
}
var ys = ps;
document.addEventListener("alpine:initialized", () => {
    W.store("intersect").initialized = !0
}
);
W.store("intersect", {
    initialized: !1,
    visibleCtaButtons: [],
    get isCtaButtonVisible() {
        return this.initialized ? this.visibleCtaButtons.length > 0 : !0
    },
    addToVisibleCtaButtonsArray(e) {
        this.visibleCtaButtons.indexOf(e) === -1 && this.visibleCtaButtons.push(e)
    },
    removeFromVisibleCtaButtonsArray(e) {
        this.visibleCtaButtons.indexOf(e) >= 0 && this.visibleCtaButtons.splice(this.visibleCtaButtons.indexOf(e), 1)
    }
});
W.plugin(ys);
/*! js-cookie v3.0.5 | MIT */
function ve(e) {
    for (var t = 1; t < arguments.length; t++) {
        var n = arguments[t];
        for (var r in n)
            e[r] = n[r]
    }
    return e
}
var vs = {
    read: function(e) {
        return e[0] === '"' && (e = e.slice(1, -1)),
        e.replace(/(%[\dA-F]{2})+/gi, decodeURIComponent)
    },
    write: function(e) {
        return encodeURIComponent(e).replace(/%(2[346BF]|3[AC-F]|40|5[BDE]|60|7[BCD])/g, decodeURIComponent)
    }
};
function et(e, t) {
    function n(i, o, s) {
        if (!(typeof document > "u")) {
            s = ve({}, t, s),
            typeof s.expires == "number" && (s.expires = new Date(Date.now() + s.expires * 864e5)),
            s.expires && (s.expires = s.expires.toUTCString()),
            i = encodeURIComponent(i).replace(/%(2[346B]|5E|60|7C)/g, decodeURIComponent).replace(/[()]/g, escape);
            var a = "";
            for (var c in s)
                s[c] && (a += "; " + c,
                s[c] !== !0 && (a += "=" + s[c].split(";")[0]));
            return document.cookie = i + "=" + e.write(o, i) + a
        }
    }
    function r(i) {
        if (!(typeof document > "u" || arguments.length && !i)) {
            for (var o = document.cookie ? document.cookie.split("; ") : [], s = {}, a = 0; a < o.length; a++) {
                var c = o[a].split("=")
                  , l = c.slice(1).join("=");
                try {
                    var u = decodeURIComponent(c[0]);
                    if (s[u] = e.read(l, u),
                    i === u)
                        break
                } catch (f) {}
            }
            return i ? s[i] : s
        }
    }
    return Object.create({
        set: n,
        get: r,
        remove: function(i, o) {
            n(i, "", ve({}, o, {
                expires: -1
            }))
        },
        withAttributes: function(i) {
            return et(this.converter, ve({}, this.attributes, i))
        },
        withConverter: function(i) {
            return et(ve({}, this.converter, i), this.attributes)
        }
    }, {
        attributes: {
            value: Object.freeze(t)
        },
        converter: {
            value: Object.freeze(e)
        }
    })
}
var zt = et(vs, {
    path: "/"
});
function tr(e) {
    const t = {};
    if (!e)
        return t;
    const n = e.split("&")
      , r = /^([^\[]+)\[([^\]]+)]$/;
    return n.forEach(i => {
        let[o,s] = i.split("=");
        try {
            o = decodeURIComponent(o)
        } catch (a) {}
        try {
            s = decodeURIComponent(s)
        } catch (a) {}
        if (o.endsWith("[]")) {
            const a = o.slice(0, -2);
            t[a] || (t[a] = []),
            t[a].push(s)
        } else if (r.test(o)) {
            const a = r.exec(o)
              , c = a[2]
              , l = a[1];
            t[l] || (t[l] = {}),
            t[l][c] = s
        } else
            t[o] = s
    }
    ),
    t
}
function xs(e) {
    var r, i;
    const t = tr(e.location.search.slice(1));
    e.orbSessionData && ((r = t.uuid) != null || (t.uuid = e.orbSessionData.uuid));
    let n = (i = JSON.parse(zt.get("rpp") || '""').params) != null ? i : {};
    for (const [o,s] of Object.entries(n))
        if (t[o] && t[o] !== s) {
            n = {};
            break
        }
    for (const [o,s] of Object.entries(n))
        t[o] = s;
    zt.set("rpp", JSON.stringify({
        params: t
    }), {
        SameSite: "Lax",
        expires: parseInt("2", 10)
    })
}
document.addEventListener("alpine:init", () => {
    Alpine.data("pageVisibilityHandler", e => {
        var t;
        return {
            originalTitle: document.title,
            originalFavicon: ((t = document.getElementById("favicon")) == null ? void 0 : t.getAttribute("href")) || "",
            awayTitle: e || "Come back soon!",
            awayFavicon: "/images/icons/alert.svg",
            awayDelay: 1e4,
            visibilityTimer: null,
            init() {
                document.addEventListener("visibilitychange", this.handleVisibilityChange.bind(this))
            },
            handleVisibilityChange() {
                document.hidden ? this.startAwayTimer() : (this.restoreOriginalState(),
                this.clearAwayTimer())
            },
            startAwayTimer() {
                this.clearAwayTimer(),
                this.visibilityTimer = setTimeout(this.setAwayState.bind(this), this.awayDelay)
            },
            clearAwayTimer() {
                this.visibilityTimer && (clearTimeout(this.visibilityTimer),
                this.visibilityTimer = null)
            },
            setAwayState() {
                document.title = this.awayTitle,
                document.getElementById("favicon").setAttribute("href", this.awayFavicon)
            },
            restoreOriginalState() {
                document.title = this.originalTitle,
                document.getElementById("favicon").setAttribute("href", this.originalFavicon)
            }
        }
    }
    )
}
);
const S = "necessary"
  , x = "functional"
  , b = "analytics"
  , m = "marketing"
  , Kt = [S, x, b, m]
  , j = "mobile"
  , L = "desktop";
function Re(e) {
    window.dispatchEvent(new CustomEvent("consent:updated",{
        detail: {
            necessary: !0,
            ...e
        }
    }))
}
const bs = (e={}) => {
    var o;
    let t = {
        showBanner: !0,
        showManageSettings: !1,
        showPreferencesPopUp: !1,
        consentTypes: {
            [S]: !0,
            [b]: !1,
            [x]: !1,
            [m]: !1
        },
        consentDate: null,
        consentGranted: !1,
        categories: [],
        registeredScripts: {
            [S]: [],
            [b]: [],
            [x]: [],
            [m]: []
        },
        loadedScripts: {
            [S]: [],
            [b]: [],
            [x]: [],
            [m]: []
        },
        scriptElements: {},
        bannerExpanded: !0,
        translations: {},
        isConsentManagerActive: !1,
        _buildCategories() {
            return [{
                id: S,
                name: "this.translations.necessary_name",
                description: "this.translations.necessary_description",
                required: !0,
                expanded: !0,
                alwaysActive: !0
            }, {
                id: x,
                name: "this.translations.functional_name",
                description: "this.translations.functional_description",
                required: !1,
                expanded: !1,
                alwaysActive: !0
            }, {
                id: b,
                name: "this.translations.analytics_name",
                description: "this.translations.analytics_description",
                required: !1,
                expanded: !1
            }, {
                id: m,
                name: "this.translations.marketing_name",
                description: "this.translations.marketing_description",
                required: !1,
                expanded: !1
            }]
        },
        get consentCategories() {
            return this.categories.map(s => ({
                ...s,
                enabled: this.consentTypes[s.id]
            }))
        },
        collapseBanner() {
            this.bannerExpanded = !1,
            this.showManageSettings = !1
        },
        toggleBannerExpanded() {
            this.bannerExpanded = !this.bannerExpanded,
            this.showManageSettings = !1
        },
        togglePreferencesPopUp() {
            this.showPreferencesPopUp = !this.showPreferencesPopUp,
            this.showBanner = !1
        },
        getBannerVersion() {
            return window.consentBannerVersion
        },
        isMobileScreenSize() {
            return window.innerWidth < 768
        },
        acceptAll(s="accept_all_button") {
            this.consentTypes = {
                [S]: !0,
                [b]: !0,
                [x]: !0,
                [m]: !0
            };
            const a = this.showManageSettings ? "preferences" : "standard"
              , c = {
                functional: !0,
                analytics: !0,
                marketing: !0
            };
            this.consentDate = this.formatDateForStorage(new Date);
            const l = {
                banner_id: this.getBannerVersion(),
                closing_action: "accept_all",
                consent_source: s,
                cookie_preferences_on_close: c,
                screen_size: this.isMobileScreenSize() ? j : L
            };
            Re(c),
            this.trackBannerEvent("close", a, l),
            this.savePreferences()
        },
        acceptNecessary(s="necessary_only_button") {
            this.consentTypes = {
                [S]: !0,
                [b]: !1,
                [x]: !1,
                [m]: !1
            };
            const a = this.showManageSettings ? "preferences" : "standard"
              , c = {
                functional: !1,
                analytics: !1,
                marketing: !1
            };
            this.consentDate = null;
            const l = {
                banner_id: this.getBannerVersion(),
                closing_action: "reject_all",
                consent_source: s,
                cookie_preferences_on_close: c,
                screen_size: this.isMobileScreenSize() ? j : L
            };
            Re(c),
            this.trackBannerEvent("close", a, l),
            this.savePreferences()
        },
        acceptSelected(s="accept_selected_button") {
            const a = this.showManageSettings ? "preferences" : "standard"
              , c = {
                necessary: this.consentTypes[S],
                functional: this.consentTypes[x],
                analytics: this.consentTypes[b],
                marketing: this.consentTypes[m]
            }
              , l = {
                banner_id: this.getBannerVersion(),
                closing_action: "accept_selected",
                consent_source: s,
                cookie_preferences_on_close: c,
                screen_size: this.isMobileScreenSize() ? j : L
            };
            Re(c),
            this.trackBannerEvent("close", a, l),
            this.savePreferences()
        },
        toggleManageSettings(s="link_in_banner") {
            if (this.showBanner = !0,
            this.showManageSettings = !this.showManageSettings,
            (this.getBannerVersion() === "4" || this.getBannerVersion() === "1") && (this.bannerExpanded = !0),
            this.showManageSettings) {
                const a = {
                    banner_id: this.getBannerVersion(),
                    banner_opened_from: s,
                    cookie_preferences_on_open: {
                        [S]: this.consentTypes[S],
                        [x]: this.consentTypes[x],
                        [b]: this.consentTypes[b],
                        [m]: this.consentTypes[m]
                    },
                    screen_size: this.isMobileScreenSize() ? j : L
                };
                this.trackBannerEvent("open", "preferences", a)
            }
        },
        closeBanner(s="banner_close_button") {
            const a = {
                banner_id: this.getBannerVersion(),
                banner_closed_from: s,
                cookie_preferences_on_close: {
                    [S]: this.consentTypes[S],
                    [x]: this.consentTypes[x],
                    [b]: this.consentTypes[b],
                    [m]: this.consentTypes[m]
                },
                screen_size: this.isMobileScreenSize() ? j : L
            };
            this.trackBannerEvent("close", this.showManageSettings ? "preferences" : "standard", a),
            this.showManageSettings && (this.showManageSettings = !1),
            this.showBanner = !1
        },
        savePreferences() {
            if (this.showBanner = !1,
            this.bannerExpanded = !1,
            this.showManageSettings = !1,
            this.consentGranted = !0,
            this.isConsentManagerActive)
                this.consentDate = this.formatDateForStorage(new Date),
                this.saveConsentToCookie(),
                this.executeConsentedScripts(),
                this.dispatchConsentChanged();
            else {
                const s = {
                    [S]: this.consentTypes[S],
                    [x]: this.consentTypes[x],
                    [b]: this.consentTypes[b],
                    [m]: this.consentTypes[m]
                };
                this.isLocalStorageAvailable() && localStorage.setItem("cookie-consent", JSON.stringify(s))
            }
        },
        formatDateForStorage(s) {
            const a = I => I.toString().padStart(2, "0")
              , c = s.getFullYear()
              , l = a(s.getMonth() + 1)
              , u = a(s.getDate())
              , f = a(s.getHours())
              , d = a(s.getMinutes())
              , h = a(s.getSeconds());
            return "".concat(c, "-").concat(l, "-").concat(u, " ").concat(f, ":").concat(d, ":").concat(h)
        },
        saveConsentToCookie() {
            const s = {
                types: this.consentTypes,
                date: this.consentDate
            }
              , a = JSON.stringify(s)
              , c = new Date;
            c.setFullYear(c.getFullYear() + 1),
            document.cookie = "consent_preferences=".concat(encodeURIComponent(a), "; expires=").concat(c.toUTCString(), "; path=/; SameSite=Lax")
        },
        loadConsentFromCookie() {
            try {
                const s = this.getCookie("consent_preferences");
                if (s) {
                    const a = JSON.parse(s);
                    a.types ? (this.consentTypes = {
                        ...this.consentTypes,
                        ...a.types
                    },
                    this.consentDate = a.date || null) : this.consentTypes = {
                        ...this.consentTypes,
                        ...a
                    },
                    this.consentTypes[S] = !0
                }
            } catch (s) {
                console.error("Error loading consent from cookie:", s)
            }
        },
        isLocalStorageAvailable() {
            try {
                const s = "__test__";
                return localStorage.setItem(s, s),
                localStorage.removeItem(s),
                !0
            } catch (s) {
                return !1
            }
        },
        isValidConsentData(s) {
            return Kt.every(a => s.hasOwnProperty(a))
        },
        deleteInvalidConsent() {
            this.isLocalStorageAvailable() && (localStorage.removeItem("cookie-consent"),
            localStorage.removeItem("cookie-banner-shown"))
        },
        _resetConsentUI() {
            this.consentTypes = {
                [S]: !0,
                [x]: !1,
                [b]: !1,
                [m]: !1
            },
            this.consentGranted = !1,
            this.showBanner = !0,
            this.showManageSettings = !1
        },
        getCookie(s) {
            const c = "; ".concat(document.cookie).split("; ".concat(s, "="));
            if (c.length === 2) {
                const l = c.pop().split(";").shift();
                return decodeURIComponent(l)
            }
            return null
        },
        hasConsentBeenSet() {
            return !!this.getCookie("consent_preferences")
        },
        hasConsent(s) {
            return this.consentTypes[s] === !0
        },
        dispatchConsentChanged() {
            document.dispatchEvent(new CustomEvent("consentChanged",{
                detail: {
                    types: this.consentTypes,
                    date: this.consentDate
                }
            }))
        },
        registerScript(s, a, c={}) {
            if (!this.isConsentManagerActive)
                return Promise.resolve();
            if (!Kt.includes(s))
                return Promise.reject(new Error("Invalid consent type: ".concat(s)));
            const l = c.id || "script-".concat(s, "-").concat(Date.now(), "-").concat(Math.random().toString(36).substr(2, 9));
            c.id = l;
            const u = new Promise( (f, d) => {
                this.registeredScripts[s].push({
                    id: l,
                    callbackOrUrl: a,
                    options: c,
                    resolve: f,
                    reject: d,
                    executed: !1
                })
            }
            );
            return (this.hasConsent(s) || s === S) && this.executeScript(s, l),
            u
        },
        executeConsentedScripts() {
            this.isConsentManagerActive && Object.keys(this.registeredScripts).forEach(s => {
                (this.hasConsent(s) || s === S) && this.registeredScripts[s].forEach(a => {
                    a.executed || this.executeScript(s, a.id)
                }
                )
            }
            )
        },
        executeScript(s, a) {
            if (!this.isConsentManagerActive)
                return;
            const c = this.registeredScripts[s].findIndex(u => u.id === a);
            if (c === -1)
                return;
            const l = this.registeredScripts[s][c];
            if (!(l.executed || this.loadedScripts[s].includes(a))) {
                l.executed = !0,
                this.loadedScripts[s].push(a);
                try {
                    if (typeof l.callbackOrUrl == "function") {
                        const u = l.callbackOrUrl();
                        l.resolve(u)
                    } else if (typeof l.callbackOrUrl == "string") {
                        const u = document.createElement("script");
                        u.id = a,
                        l.options.async !== void 0 && (u.async = l.options.async),
                        l.options.defer !== void 0 && (u.defer = l.options.defer),
                        l.options.attributes && Object.entries(l.options.attributes).forEach( ([d,h]) => {
                            u.setAttribute(d, h)
                        }
                        ),
                        u.onload = () => l.resolve(u),
                        u.onerror = d => l.reject(new Error("Failed to load script: ".concat(l.callbackOrUrl))),
                        u.src = l.callbackOrUrl,
                        (l.options.appendTo ? document.querySelector(l.options.appendTo) : document.head).appendChild(u),
                        this.scriptElements[a] = u
                    } else
                        throw new Error("Script callback must be a function or URL string")
                } catch (u) {
                    l.reject(u)
                }
            }
        },
        loadScriptWithConsent(s, a, c={}) {
            if (!this.isConsentManagerActive)
                return null;
            if (Array.isArray(s)) {
                const l = () => {
                    s.every(f => this.consentTypes[f] === !0) && (typeof a == "function" ? a() : this.registerScript(s[0], a, c))
                }
                ;
                if (s.every(u => this.consentTypes[u] === !0))
                    return typeof a == "function" ? (a(),
                    null) : this.registerScript(s[0], a, c);
                for (const u of s)
                    document.addEventListener("consentChanged", f => {
                        var d, h;
                        ((h = (d = f.detail) == null ? void 0 : d.types) == null ? void 0 : h[u]) === !0 && l()
                    }
                    );
                return null
            } else
                return this.registerScript(s, a, c)
        },
        loadScriptByUrl(s, a, c={}) {
            return this.registerScript(s, a, c)
        },
        trackBannerEvent(s, a, c={}) {
            const l = "cookie_consent_banner_".concat(s, "_").concat(a);
            c.banner_id || (c.banner_id = this.getBannerVersion());
            const u = 50;
            let f = 0;
            const d = () => {
                if (!(f >= u)) {
                    if (typeof tracktor > "u" || !tracktor || typeof tracktor.customEvent != "function") {
                        f++,
                        setTimeout(d, 100);
                        return
                    }
                    try {
                        tracktor.customEvent(l, c)
                    } catch (h) {
                        console.error(h)
                    }
                }
            }
            ;
            d()
        }
    }, n;
    const r = tr(window.location.search.slice(1));
    if (r && r.cbv && (n = (o = r.cbv) != null ? o : r.cbv,
    t.isConsentManagerActive = r.ecm === "1"),
    !n) {
        t.showBanner = !1;
        return
    }
    n === "6" && (t.showBanner = !1,
    t.consentTypes[x] = !0,
    t.consentTypes[b] = !0,
    t.consentTypes[m] = !0);
    const i = localStorage.getItem("cookie-banner-shown");
    if (i || localStorage.setItem("cookie-banner-shown", "true"),
    t.isConsentManagerActive)
        t.loadConsentFromCookie(),
        window.ConsentManager = t,
        t.dispatchConsentChanged(),
        t.hasConsentBeenSet() && i ? (t.showBanner = !1,
        t.bannerExpanded = !1,
        t.consentGranted = !0) : !t.hasConsentBeenSet() && i ? n === "4" && window.consentBannerAlwaysVisible ? (t.showBanner = !0,
        t.bannerExpanded = !0) : (t.showBanner = !1,
        t.bannerExpanded = !1) : (t.showBanner = n !== "6",
        t.trackBannerEvent("open", "standard", {
            banner_id: n,
            screen_size: t.isMobileScreenSize() ? j : L,
            banner_opened_from: "initial_page_load",
            cookie_preferences_on_open: {
                [x]: t.consentTypes[x],
                [b]: t.consentTypes[b],
                [m]: t.consentTypes[m]
            }
        }));
    else if (!t.isLocalStorageAvailable())
        t.showBanner = !1;
    else {
        const s = localStorage.getItem("cookie-consent");
        if (s)
            try {
                const a = JSON.parse(s);
                t.isValidConsentData(a) ? (t.consentTypes = {
                    ...t.consentTypes,
                    ...a
                },
                t.consentGranted = !0,
                t.showBanner = !1) : (t.deleteInvalidConsent(),
                t._resetConsentUI())
            } catch (a) {
                t.deleteInvalidConsent(),
                t._resetConsentUI()
            }
        else
            i ? n === "4" && window.consentBannerAlwaysVisible ? (t.showBanner = !0,
            t.bannerExpanded = !0) : (t.showBanner = !1,
            t.bannerExpanded = !1) : (t.showBanner = n !== "6",
            t.trackBannerEvent("open", "standard", {
                banner_id: n,
                screen_size: t.isMobileScreenSize() ? j : L,
                banner_opened_from: "initial_page_load",
                cookie_preferences_on_open: {
                    functional: t.consentTypes[x],
                    analytics: t.consentTypes[b],
                    marketing: t.consentTypes[m]
                }
            }))
    }
    return t
}
;
W.plugin(ds);
window.Alpine = W;
W.store("consentStore", bs());
W.start();
xs(window);
export {ws as __vite_legacy_guard};
