var Af = Object.defineProperty;
var Ff = (s, f, u) => f in s ? Af(s, f, { enumerable: !0, configurable: !0, writable: !0, value: u }) : s[f] = u;
var In = (s, f, u) => Ff(s, typeof f != "symbol" ? f + "" : f, u);
var va = { exports: {} }, ml = {}, xa = { exports: {} }, we = {};
/**
 * @license React
 * react.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var fc;
function Uf() {
  if (fc) return we;
  fc = 1;
  var s = Symbol.for("react.element"), f = Symbol.for("react.portal"), u = Symbol.for("react.fragment"), P = Symbol.for("react.strict_mode"), j = Symbol.for("react.profiler"), _ = Symbol.for("react.provider"), te = Symbol.for("react.context"), B = Symbol.for("react.forward_ref"), M = Symbol.for("react.suspense"), Q = Symbol.for("react.memo"), q = Symbol.for("react.lazy"), $ = Symbol.iterator;
  function m(c) {
    return c === null || typeof c != "object" ? null : (c = $ && c[$] || c["@@iterator"], typeof c == "function" ? c : null);
  }
  var pe = { isMounted: function() {
    return !1;
  }, enqueueForceUpdate: function() {
  }, enqueueReplaceState: function() {
  }, enqueueSetState: function() {
  } }, je = Object.assign, ue = {};
  function I(c, w, H) {
    this.props = c, this.context = w, this.refs = ue, this.updater = H || pe;
  }
  I.prototype.isReactComponent = {}, I.prototype.setState = function(c, w) {
    if (typeof c != "object" && typeof c != "function" && c != null) throw Error("setState(...): takes an object of state variables to update or a function which returns an object of state variables.");
    this.updater.enqueueSetState(this, c, w, "setState");
  }, I.prototype.forceUpdate = function(c) {
    this.updater.enqueueForceUpdate(this, c, "forceUpdate");
  };
  function ve() {
  }
  ve.prototype = I.prototype;
  function J(c, w, H) {
    this.props = c, this.context = w, this.refs = ue, this.updater = H || pe;
  }
  var ke = J.prototype = new ve();
  ke.constructor = J, je(ke, I.prototype), ke.isPureReactComponent = !0;
  var xe = Array.isArray, ae = Object.prototype.hasOwnProperty, L = { current: null }, X = { key: !0, ref: !0, __self: !0, __source: !0 };
  function Y(c, w, H) {
    var S, O = {}, G = null, he = null;
    if (w != null) for (S in w.ref !== void 0 && (he = w.ref), w.key !== void 0 && (G = "" + w.key), w) ae.call(w, S) && !X.hasOwnProperty(S) && (O[S] = w[S]);
    var W = arguments.length - 2;
    if (W === 1) O.children = H;
    else if (1 < W) {
      for (var se = Array(W), Re = 0; Re < W; Re++) se[Re] = arguments[Re + 2];
      O.children = se;
    }
    if (c && c.defaultProps) for (S in W = c.defaultProps, W) O[S] === void 0 && (O[S] = W[S]);
    return { $$typeof: s, type: c, key: G, ref: he, props: O, _owner: L.current };
  }
  function ie(c, w) {
    return { $$typeof: s, type: c.type, key: w, ref: c.ref, props: c.props, _owner: c._owner };
  }
  function T(c) {
    return typeof c == "object" && c !== null && c.$$typeof === s;
  }
  function Me(c) {
    var w = { "=": "=0", ":": "=2" };
    return "$" + c.replace(/[=:]/g, function(H) {
      return w[H];
    });
  }
  var be = /\/+/g;
  function Se(c, w) {
    return typeof c == "object" && c !== null && c.key != null ? Me("" + c.key) : w.toString(36);
  }
  function F(c, w, H, S, O) {
    var G = typeof c;
    (G === "undefined" || G === "boolean") && (c = null);
    var he = !1;
    if (c === null) he = !0;
    else switch (G) {
      case "string":
      case "number":
        he = !0;
        break;
      case "object":
        switch (c.$$typeof) {
          case s:
          case f:
            he = !0;
        }
    }
    if (he) return he = c, O = O(he), c = S === "" ? "." + Se(he, 0) : S, xe(O) ? (H = "", c != null && (H = c.replace(be, "$&/") + "/"), F(O, w, H, "", function(Re) {
      return Re;
    })) : O != null && (T(O) && (O = ie(O, H + (!O.key || he && he.key === O.key ? "" : ("" + O.key).replace(be, "$&/") + "/") + c)), w.push(O)), 1;
    if (he = 0, S = S === "" ? "." : S + ":", xe(c)) for (var W = 0; W < c.length; W++) {
      G = c[W];
      var se = S + Se(G, W);
      he += F(G, w, H, se, O);
    }
    else if (se = m(c), typeof se == "function") for (c = se.call(c), W = 0; !(G = c.next()).done; ) G = G.value, se = S + Se(G, W++), he += F(G, w, H, se, O);
    else if (G === "object") throw w = String(c), Error("Objects are not valid as a React child (found: " + (w === "[object Object]" ? "object with keys {" + Object.keys(c).join(", ") + "}" : w) + "). If you meant to render a collection of children, use an array instead.");
    return he;
  }
  function oe(c, w, H) {
    if (c == null) return c;
    var S = [], O = 0;
    return F(c, S, "", "", function(G) {
      return w.call(H, G, O++);
    }), S;
  }
  function ye(c) {
    if (c._status === -1) {
      var w = c._result;
      w = w(), w.then(function(H) {
        (c._status === 0 || c._status === -1) && (c._status = 1, c._result = H);
      }, function(H) {
        (c._status === 0 || c._status === -1) && (c._status = 2, c._result = H);
      }), c._status === -1 && (c._status = 0, c._result = w);
    }
    if (c._status === 1) return c._result.default;
    throw c._result;
  }
  var me = { current: null }, z = { transition: null }, A = { ReactCurrentDispatcher: me, ReactCurrentBatchConfig: z, ReactCurrentOwner: L };
  function D() {
    throw Error("act(...) is not supported in production builds of React.");
  }
  return we.Children = { map: oe, forEach: function(c, w, H) {
    oe(c, function() {
      w.apply(this, arguments);
    }, H);
  }, count: function(c) {
    var w = 0;
    return oe(c, function() {
      w++;
    }), w;
  }, toArray: function(c) {
    return oe(c, function(w) {
      return w;
    }) || [];
  }, only: function(c) {
    if (!T(c)) throw Error("React.Children.only expected to receive a single React element child.");
    return c;
  } }, we.Component = I, we.Fragment = u, we.Profiler = j, we.PureComponent = J, we.StrictMode = P, we.Suspense = M, we.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED = A, we.act = D, we.cloneElement = function(c, w, H) {
    if (c == null) throw Error("React.cloneElement(...): The argument must be a React element, but you passed " + c + ".");
    var S = je({}, c.props), O = c.key, G = c.ref, he = c._owner;
    if (w != null) {
      if (w.ref !== void 0 && (G = w.ref, he = L.current), w.key !== void 0 && (O = "" + w.key), c.type && c.type.defaultProps) var W = c.type.defaultProps;
      for (se in w) ae.call(w, se) && !X.hasOwnProperty(se) && (S[se] = w[se] === void 0 && W !== void 0 ? W[se] : w[se]);
    }
    var se = arguments.length - 2;
    if (se === 1) S.children = H;
    else if (1 < se) {
      W = Array(se);
      for (var Re = 0; Re < se; Re++) W[Re] = arguments[Re + 2];
      S.children = W;
    }
    return { $$typeof: s, type: c.type, key: O, ref: G, props: S, _owner: he };
  }, we.createContext = function(c) {
    return c = { $$typeof: te, _currentValue: c, _currentValue2: c, _threadCount: 0, Provider: null, Consumer: null, _defaultValue: null, _globalName: null }, c.Provider = { $$typeof: _, _context: c }, c.Consumer = c;
  }, we.createElement = Y, we.createFactory = function(c) {
    var w = Y.bind(null, c);
    return w.type = c, w;
  }, we.createRef = function() {
    return { current: null };
  }, we.forwardRef = function(c) {
    return { $$typeof: B, render: c };
  }, we.isValidElement = T, we.lazy = function(c) {
    return { $$typeof: q, _payload: { _status: -1, _result: c }, _init: ye };
  }, we.memo = function(c, w) {
    return { $$typeof: Q, type: c, compare: w === void 0 ? null : w };
  }, we.startTransition = function(c) {
    var w = z.transition;
    z.transition = {};
    try {
      c();
    } finally {
      z.transition = w;
    }
  }, we.unstable_act = D, we.useCallback = function(c, w) {
    return me.current.useCallback(c, w);
  }, we.useContext = function(c) {
    return me.current.useContext(c);
  }, we.useDebugValue = function() {
  }, we.useDeferredValue = function(c) {
    return me.current.useDeferredValue(c);
  }, we.useEffect = function(c, w) {
    return me.current.useEffect(c, w);
  }, we.useId = function() {
    return me.current.useId();
  }, we.useImperativeHandle = function(c, w, H) {
    return me.current.useImperativeHandle(c, w, H);
  }, we.useInsertionEffect = function(c, w) {
    return me.current.useInsertionEffect(c, w);
  }, we.useLayoutEffect = function(c, w) {
    return me.current.useLayoutEffect(c, w);
  }, we.useMemo = function(c, w) {
    return me.current.useMemo(c, w);
  }, we.useReducer = function(c, w, H) {
    return me.current.useReducer(c, w, H);
  }, we.useRef = function(c) {
    return me.current.useRef(c);
  }, we.useState = function(c) {
    return me.current.useState(c);
  }, we.useSyncExternalStore = function(c, w, H) {
    return me.current.useSyncExternalStore(c, w, H);
  }, we.useTransition = function() {
    return me.current.useTransition();
  }, we.version = "18.3.1", we;
}
var pc;
function La() {
  return pc || (pc = 1, xa.exports = Uf()), xa.exports;
}
/**
 * @license React
 * react-jsx-runtime.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var mc;
function Hf() {
  if (mc) return ml;
  mc = 1;
  var s = La(), f = Symbol.for("react.element"), u = Symbol.for("react.fragment"), P = Object.prototype.hasOwnProperty, j = s.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner, _ = { key: !0, ref: !0, __self: !0, __source: !0 };
  function te(B, M, Q) {
    var q, $ = {}, m = null, pe = null;
    Q !== void 0 && (m = "" + Q), M.key !== void 0 && (m = "" + M.key), M.ref !== void 0 && (pe = M.ref);
    for (q in M) P.call(M, q) && !_.hasOwnProperty(q) && ($[q] = M[q]);
    if (B && B.defaultProps) for (q in M = B.defaultProps, M) $[q] === void 0 && ($[q] = M[q]);
    return { $$typeof: f, type: B, key: m, ref: pe, props: $, _owner: j.current };
  }
  return ml.Fragment = u, ml.jsx = te, ml.jsxs = te, ml;
}
var hc;
function Vf() {
  return hc || (hc = 1, va.exports = Hf()), va.exports;
}
var o = Vf(), k = La(), Ti = {}, ya = { exports: {} }, bt = {}, ka = { exports: {} }, wa = {};
/**
 * @license React
 * scheduler.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var gc;
function Wf() {
  return gc || (gc = 1, (function(s) {
    function f(z, A) {
      var D = z.length;
      z.push(A);
      e: for (; 0 < D; ) {
        var c = D - 1 >>> 1, w = z[c];
        if (0 < j(w, A)) z[c] = A, z[D] = w, D = c;
        else break e;
      }
    }
    function u(z) {
      return z.length === 0 ? null : z[0];
    }
    function P(z) {
      if (z.length === 0) return null;
      var A = z[0], D = z.pop();
      if (D !== A) {
        z[0] = D;
        e: for (var c = 0, w = z.length, H = w >>> 1; c < H; ) {
          var S = 2 * (c + 1) - 1, O = z[S], G = S + 1, he = z[G];
          if (0 > j(O, D)) G < w && 0 > j(he, O) ? (z[c] = he, z[G] = D, c = G) : (z[c] = O, z[S] = D, c = S);
          else if (G < w && 0 > j(he, D)) z[c] = he, z[G] = D, c = G;
          else break e;
        }
      }
      return A;
    }
    function j(z, A) {
      var D = z.sortIndex - A.sortIndex;
      return D !== 0 ? D : z.id - A.id;
    }
    if (typeof performance == "object" && typeof performance.now == "function") {
      var _ = performance;
      s.unstable_now = function() {
        return _.now();
      };
    } else {
      var te = Date, B = te.now();
      s.unstable_now = function() {
        return te.now() - B;
      };
    }
    var M = [], Q = [], q = 1, $ = null, m = 3, pe = !1, je = !1, ue = !1, I = typeof setTimeout == "function" ? setTimeout : null, ve = typeof clearTimeout == "function" ? clearTimeout : null, J = typeof setImmediate < "u" ? setImmediate : null;
    typeof navigator < "u" && navigator.scheduling !== void 0 && navigator.scheduling.isInputPending !== void 0 && navigator.scheduling.isInputPending.bind(navigator.scheduling);
    function ke(z) {
      for (var A = u(Q); A !== null; ) {
        if (A.callback === null) P(Q);
        else if (A.startTime <= z) P(Q), A.sortIndex = A.expirationTime, f(M, A);
        else break;
        A = u(Q);
      }
    }
    function xe(z) {
      if (ue = !1, ke(z), !je) if (u(M) !== null) je = !0, ye(ae);
      else {
        var A = u(Q);
        A !== null && me(xe, A.startTime - z);
      }
    }
    function ae(z, A) {
      je = !1, ue && (ue = !1, ve(Y), Y = -1), pe = !0;
      var D = m;
      try {
        for (ke(A), $ = u(M); $ !== null && (!($.expirationTime > A) || z && !Me()); ) {
          var c = $.callback;
          if (typeof c == "function") {
            $.callback = null, m = $.priorityLevel;
            var w = c($.expirationTime <= A);
            A = s.unstable_now(), typeof w == "function" ? $.callback = w : $ === u(M) && P(M), ke(A);
          } else P(M);
          $ = u(M);
        }
        if ($ !== null) var H = !0;
        else {
          var S = u(Q);
          S !== null && me(xe, S.startTime - A), H = !1;
        }
        return H;
      } finally {
        $ = null, m = D, pe = !1;
      }
    }
    var L = !1, X = null, Y = -1, ie = 5, T = -1;
    function Me() {
      return !(s.unstable_now() - T < ie);
    }
    function be() {
      if (X !== null) {
        var z = s.unstable_now();
        T = z;
        var A = !0;
        try {
          A = X(!0, z);
        } finally {
          A ? Se() : (L = !1, X = null);
        }
      } else L = !1;
    }
    var Se;
    if (typeof J == "function") Se = function() {
      J(be);
    };
    else if (typeof MessageChannel < "u") {
      var F = new MessageChannel(), oe = F.port2;
      F.port1.onmessage = be, Se = function() {
        oe.postMessage(null);
      };
    } else Se = function() {
      I(be, 0);
    };
    function ye(z) {
      X = z, L || (L = !0, Se());
    }
    function me(z, A) {
      Y = I(function() {
        z(s.unstable_now());
      }, A);
    }
    s.unstable_IdlePriority = 5, s.unstable_ImmediatePriority = 1, s.unstable_LowPriority = 4, s.unstable_NormalPriority = 3, s.unstable_Profiling = null, s.unstable_UserBlockingPriority = 2, s.unstable_cancelCallback = function(z) {
      z.callback = null;
    }, s.unstable_continueExecution = function() {
      je || pe || (je = !0, ye(ae));
    }, s.unstable_forceFrameRate = function(z) {
      0 > z || 125 < z ? console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported") : ie = 0 < z ? Math.floor(1e3 / z) : 5;
    }, s.unstable_getCurrentPriorityLevel = function() {
      return m;
    }, s.unstable_getFirstCallbackNode = function() {
      return u(M);
    }, s.unstable_next = function(z) {
      switch (m) {
        case 1:
        case 2:
        case 3:
          var A = 3;
          break;
        default:
          A = m;
      }
      var D = m;
      m = A;
      try {
        return z();
      } finally {
        m = D;
      }
    }, s.unstable_pauseExecution = function() {
    }, s.unstable_requestPaint = function() {
    }, s.unstable_runWithPriority = function(z, A) {
      switch (z) {
        case 1:
        case 2:
        case 3:
        case 4:
        case 5:
          break;
        default:
          z = 3;
      }
      var D = m;
      m = z;
      try {
        return A();
      } finally {
        m = D;
      }
    }, s.unstable_scheduleCallback = function(z, A, D) {
      var c = s.unstable_now();
      switch (typeof D == "object" && D !== null ? (D = D.delay, D = typeof D == "number" && 0 < D ? c + D : c) : D = c, z) {
        case 1:
          var w = -1;
          break;
        case 2:
          w = 250;
          break;
        case 5:
          w = 1073741823;
          break;
        case 4:
          w = 1e4;
          break;
        default:
          w = 5e3;
      }
      return w = D + w, z = { id: q++, callback: A, priorityLevel: z, startTime: D, expirationTime: w, sortIndex: -1 }, D > c ? (z.sortIndex = D, f(Q, z), u(M) === null && z === u(Q) && (ue ? (ve(Y), Y = -1) : ue = !0, me(xe, D - c))) : (z.sortIndex = w, f(M, z), je || pe || (je = !0, ye(ae))), z;
    }, s.unstable_shouldYield = Me, s.unstable_wrapCallback = function(z) {
      var A = m;
      return function() {
        var D = m;
        m = A;
        try {
          return z.apply(this, arguments);
        } finally {
          m = D;
        }
      };
    };
  })(wa)), wa;
}
var vc;
function Bf() {
  return vc || (vc = 1, ka.exports = Wf()), ka.exports;
}
/**
 * @license React
 * react-dom.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var xc;
function Qf() {
  if (xc) return bt;
  xc = 1;
  var s = La(), f = Bf();
  function u(e) {
    for (var t = "https://reactjs.org/docs/error-decoder.html?invariant=" + e, n = 1; n < arguments.length; n++) t += "&args[]=" + encodeURIComponent(arguments[n]);
    return "Minified React error #" + e + "; visit " + t + " for the full message or use the non-minified dev environment for full errors and additional helpful warnings.";
  }
  var P = /* @__PURE__ */ new Set(), j = {};
  function _(e, t) {
    te(e, t), te(e + "Capture", t);
  }
  function te(e, t) {
    for (j[e] = t, e = 0; e < t.length; e++) P.add(t[e]);
  }
  var B = !(typeof window > "u" || typeof window.document > "u" || typeof window.document.createElement > "u"), M = Object.prototype.hasOwnProperty, Q = /^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/, q = {}, $ = {};
  function m(e) {
    return M.call($, e) ? !0 : M.call(q, e) ? !1 : Q.test(e) ? $[e] = !0 : (q[e] = !0, !1);
  }
  function pe(e, t, n, r) {
    if (n !== null && n.type === 0) return !1;
    switch (typeof t) {
      case "function":
      case "symbol":
        return !0;
      case "boolean":
        return r ? !1 : n !== null ? !n.acceptsBooleans : (e = e.toLowerCase().slice(0, 5), e !== "data-" && e !== "aria-");
      default:
        return !1;
    }
  }
  function je(e, t, n, r) {
    if (t === null || typeof t > "u" || pe(e, t, n, r)) return !0;
    if (r) return !1;
    if (n !== null) switch (n.type) {
      case 3:
        return !t;
      case 4:
        return t === !1;
      case 5:
        return isNaN(t);
      case 6:
        return isNaN(t) || 1 > t;
    }
    return !1;
  }
  function ue(e, t, n, r, l, i, a) {
    this.acceptsBooleans = t === 2 || t === 3 || t === 4, this.attributeName = r, this.attributeNamespace = l, this.mustUseProperty = n, this.propertyName = e, this.type = t, this.sanitizeURL = i, this.removeEmptyString = a;
  }
  var I = {};
  "children dangerouslySetInnerHTML defaultValue defaultChecked innerHTML suppressContentEditableWarning suppressHydrationWarning style".split(" ").forEach(function(e) {
    I[e] = new ue(e, 0, !1, e, null, !1, !1);
  }), [["acceptCharset", "accept-charset"], ["className", "class"], ["htmlFor", "for"], ["httpEquiv", "http-equiv"]].forEach(function(e) {
    var t = e[0];
    I[t] = new ue(t, 1, !1, e[1], null, !1, !1);
  }), ["contentEditable", "draggable", "spellCheck", "value"].forEach(function(e) {
    I[e] = new ue(e, 2, !1, e.toLowerCase(), null, !1, !1);
  }), ["autoReverse", "externalResourcesRequired", "focusable", "preserveAlpha"].forEach(function(e) {
    I[e] = new ue(e, 2, !1, e, null, !1, !1);
  }), "allowFullScreen async autoFocus autoPlay controls default defer disabled disablePictureInPicture disableRemotePlayback formNoValidate hidden loop noModule noValidate open playsInline readOnly required reversed scoped seamless itemScope".split(" ").forEach(function(e) {
    I[e] = new ue(e, 3, !1, e.toLowerCase(), null, !1, !1);
  }), ["checked", "multiple", "muted", "selected"].forEach(function(e) {
    I[e] = new ue(e, 3, !0, e, null, !1, !1);
  }), ["capture", "download"].forEach(function(e) {
    I[e] = new ue(e, 4, !1, e, null, !1, !1);
  }), ["cols", "rows", "size", "span"].forEach(function(e) {
    I[e] = new ue(e, 6, !1, e, null, !1, !1);
  }), ["rowSpan", "start"].forEach(function(e) {
    I[e] = new ue(e, 5, !1, e.toLowerCase(), null, !1, !1);
  });
  var ve = /[\-:]([a-z])/g;
  function J(e) {
    return e[1].toUpperCase();
  }
  "accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height".split(" ").forEach(function(e) {
    var t = e.replace(
      ve,
      J
    );
    I[t] = new ue(t, 1, !1, e, null, !1, !1);
  }), "xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type".split(" ").forEach(function(e) {
    var t = e.replace(ve, J);
    I[t] = new ue(t, 1, !1, e, "http://www.w3.org/1999/xlink", !1, !1);
  }), ["xml:base", "xml:lang", "xml:space"].forEach(function(e) {
    var t = e.replace(ve, J);
    I[t] = new ue(t, 1, !1, e, "http://www.w3.org/XML/1998/namespace", !1, !1);
  }), ["tabIndex", "crossOrigin"].forEach(function(e) {
    I[e] = new ue(e, 1, !1, e.toLowerCase(), null, !1, !1);
  }), I.xlinkHref = new ue("xlinkHref", 1, !1, "xlink:href", "http://www.w3.org/1999/xlink", !0, !1), ["src", "href", "action", "formAction"].forEach(function(e) {
    I[e] = new ue(e, 1, !1, e.toLowerCase(), null, !0, !0);
  });
  function ke(e, t, n, r) {
    var l = I.hasOwnProperty(t) ? I[t] : null;
    (l !== null ? l.type !== 0 : r || !(2 < t.length) || t[0] !== "o" && t[0] !== "O" || t[1] !== "n" && t[1] !== "N") && (je(t, n, l, r) && (n = null), r || l === null ? m(t) && (n === null ? e.removeAttribute(t) : e.setAttribute(t, "" + n)) : l.mustUseProperty ? e[l.propertyName] = n === null ? l.type === 3 ? !1 : "" : n : (t = l.attributeName, r = l.attributeNamespace, n === null ? e.removeAttribute(t) : (l = l.type, n = l === 3 || l === 4 && n === !0 ? "" : "" + n, r ? e.setAttributeNS(r, t, n) : e.setAttribute(t, n))));
  }
  var xe = s.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED, ae = Symbol.for("react.element"), L = Symbol.for("react.portal"), X = Symbol.for("react.fragment"), Y = Symbol.for("react.strict_mode"), ie = Symbol.for("react.profiler"), T = Symbol.for("react.provider"), Me = Symbol.for("react.context"), be = Symbol.for("react.forward_ref"), Se = Symbol.for("react.suspense"), F = Symbol.for("react.suspense_list"), oe = Symbol.for("react.memo"), ye = Symbol.for("react.lazy"), me = Symbol.for("react.offscreen"), z = Symbol.iterator;
  function A(e) {
    return e === null || typeof e != "object" ? null : (e = z && e[z] || e["@@iterator"], typeof e == "function" ? e : null);
  }
  var D = Object.assign, c;
  function w(e) {
    if (c === void 0) try {
      throw Error();
    } catch (n) {
      var t = n.stack.trim().match(/\n( *(at )?)/);
      c = t && t[1] || "";
    }
    return `
` + c + e;
  }
  var H = !1;
  function S(e, t) {
    if (!e || H) return "";
    H = !0;
    var n = Error.prepareStackTrace;
    Error.prepareStackTrace = void 0;
    try {
      if (t) if (t = function() {
        throw Error();
      }, Object.defineProperty(t.prototype, "props", { set: function() {
        throw Error();
      } }), typeof Reflect == "object" && Reflect.construct) {
        try {
          Reflect.construct(t, []);
        } catch (b) {
          var r = b;
        }
        Reflect.construct(e, [], t);
      } else {
        try {
          t.call();
        } catch (b) {
          r = b;
        }
        e.call(t.prototype);
      }
      else {
        try {
          throw Error();
        } catch (b) {
          r = b;
        }
        e();
      }
    } catch (b) {
      if (b && r && typeof b.stack == "string") {
        for (var l = b.stack.split(`
`), i = r.stack.split(`
`), a = l.length - 1, d = i.length - 1; 1 <= a && 0 <= d && l[a] !== i[d]; ) d--;
        for (; 1 <= a && 0 <= d; a--, d--) if (l[a] !== i[d]) {
          if (a !== 1 || d !== 1)
            do
              if (a--, d--, 0 > d || l[a] !== i[d]) {
                var p = `
` + l[a].replace(" at new ", " at ");
                return e.displayName && p.includes("<anonymous>") && (p = p.replace("<anonymous>", e.displayName)), p;
              }
            while (1 <= a && 0 <= d);
          break;
        }
      }
    } finally {
      H = !1, Error.prepareStackTrace = n;
    }
    return (e = e ? e.displayName || e.name : "") ? w(e) : "";
  }
  function O(e) {
    switch (e.tag) {
      case 5:
        return w(e.type);
      case 16:
        return w("Lazy");
      case 13:
        return w("Suspense");
      case 19:
        return w("SuspenseList");
      case 0:
      case 2:
      case 15:
        return e = S(e.type, !1), e;
      case 11:
        return e = S(e.type.render, !1), e;
      case 1:
        return e = S(e.type, !0), e;
      default:
        return "";
    }
  }
  function G(e) {
    if (e == null) return null;
    if (typeof e == "function") return e.displayName || e.name || null;
    if (typeof e == "string") return e;
    switch (e) {
      case X:
        return "Fragment";
      case L:
        return "Portal";
      case ie:
        return "Profiler";
      case Y:
        return "StrictMode";
      case Se:
        return "Suspense";
      case F:
        return "SuspenseList";
    }
    if (typeof e == "object") switch (e.$$typeof) {
      case Me:
        return (e.displayName || "Context") + ".Consumer";
      case T:
        return (e._context.displayName || "Context") + ".Provider";
      case be:
        var t = e.render;
        return e = e.displayName, e || (e = t.displayName || t.name || "", e = e !== "" ? "ForwardRef(" + e + ")" : "ForwardRef"), e;
      case oe:
        return t = e.displayName || null, t !== null ? t : G(e.type) || "Memo";
      case ye:
        t = e._payload, e = e._init;
        try {
          return G(e(t));
        } catch {
        }
    }
    return null;
  }
  function he(e) {
    var t = e.type;
    switch (e.tag) {
      case 24:
        return "Cache";
      case 9:
        return (t.displayName || "Context") + ".Consumer";
      case 10:
        return (t._context.displayName || "Context") + ".Provider";
      case 18:
        return "DehydratedFragment";
      case 11:
        return e = t.render, e = e.displayName || e.name || "", t.displayName || (e !== "" ? "ForwardRef(" + e + ")" : "ForwardRef");
      case 7:
        return "Fragment";
      case 5:
        return t;
      case 4:
        return "Portal";
      case 3:
        return "Root";
      case 6:
        return "Text";
      case 16:
        return G(t);
      case 8:
        return t === Y ? "StrictMode" : "Mode";
      case 22:
        return "Offscreen";
      case 12:
        return "Profiler";
      case 21:
        return "Scope";
      case 13:
        return "Suspense";
      case 19:
        return "SuspenseList";
      case 25:
        return "TracingMarker";
      case 1:
      case 0:
      case 17:
      case 2:
      case 14:
      case 15:
        if (typeof t == "function") return t.displayName || t.name || null;
        if (typeof t == "string") return t;
    }
    return null;
  }
  function W(e) {
    switch (typeof e) {
      case "boolean":
      case "number":
      case "string":
      case "undefined":
        return e;
      case "object":
        return e;
      default:
        return "";
    }
  }
  function se(e) {
    var t = e.type;
    return (e = e.nodeName) && e.toLowerCase() === "input" && (t === "checkbox" || t === "radio");
  }
  function Re(e) {
    var t = se(e) ? "checked" : "value", n = Object.getOwnPropertyDescriptor(e.constructor.prototype, t), r = "" + e[t];
    if (!e.hasOwnProperty(t) && typeof n < "u" && typeof n.get == "function" && typeof n.set == "function") {
      var l = n.get, i = n.set;
      return Object.defineProperty(e, t, { configurable: !0, get: function() {
        return l.call(this);
      }, set: function(a) {
        r = "" + a, i.call(this, a);
      } }), Object.defineProperty(e, t, { enumerable: n.enumerable }), { getValue: function() {
        return r;
      }, setValue: function(a) {
        r = "" + a;
      }, stopTracking: function() {
        e._valueTracker = null, delete e[t];
      } };
    }
  }
  function et(e) {
    e._valueTracker || (e._valueTracker = Re(e));
  }
  function on(e) {
    if (!e) return !1;
    var t = e._valueTracker;
    if (!t) return !0;
    var n = t.getValue(), r = "";
    return e && (r = se(e) ? e.checked ? "true" : "false" : e.value), e = r, e !== n ? (t.setValue(e), !0) : !1;
  }
  function Yt(e) {
    if (e = e || (typeof document < "u" ? document : void 0), typeof e > "u") return null;
    try {
      return e.activeElement || e.body;
    } catch {
      return e.body;
    }
  }
  function gn(e, t) {
    var n = t.checked;
    return D({}, t, { defaultChecked: void 0, defaultValue: void 0, value: void 0, checked: n ?? e._wrapperState.initialChecked });
  }
  function Mt(e, t) {
    var n = t.defaultValue == null ? "" : t.defaultValue, r = t.checked != null ? t.checked : t.defaultChecked;
    n = W(t.value != null ? t.value : n), e._wrapperState = { initialChecked: r, initialValue: n, controlled: t.type === "checkbox" || t.type === "radio" ? t.checked != null : t.value != null };
  }
  function Ze(e, t) {
    t = t.checked, t != null && ke(e, "checked", t, !1);
  }
  function It(e, t) {
    Ze(e, t);
    var n = W(t.value), r = t.type;
    if (n != null) r === "number" ? (n === 0 && e.value === "" || e.value != n) && (e.value = "" + n) : e.value !== "" + n && (e.value = "" + n);
    else if (r === "submit" || r === "reset") {
      e.removeAttribute("value");
      return;
    }
    t.hasOwnProperty("value") ? At(e, t.type, n) : t.hasOwnProperty("defaultValue") && At(e, t.type, W(t.defaultValue)), t.checked == null && t.defaultChecked != null && (e.defaultChecked = !!t.defaultChecked);
  }
  function ht(e, t, n) {
    if (t.hasOwnProperty("value") || t.hasOwnProperty("defaultValue")) {
      var r = t.type;
      if (!(r !== "submit" && r !== "reset" || t.value !== void 0 && t.value !== null)) return;
      t = "" + e._wrapperState.initialValue, n || t === e.value || (e.value = t), e.defaultValue = t;
    }
    n = e.name, n !== "" && (e.name = ""), e.defaultChecked = !!e._wrapperState.initialChecked, n !== "" && (e.name = n);
  }
  function At(e, t, n) {
    (t !== "number" || Yt(e.ownerDocument) !== e) && (n == null ? e.defaultValue = "" + e._wrapperState.initialValue : e.defaultValue !== "" + n && (e.defaultValue = "" + n));
  }
  var Ve = Array.isArray;
  function lt(e, t, n, r) {
    if (e = e.options, t) {
      t = {};
      for (var l = 0; l < n.length; l++) t["$" + n[l]] = !0;
      for (n = 0; n < e.length; n++) l = t.hasOwnProperty("$" + e[n].value), e[n].selected !== l && (e[n].selected = l), l && r && (e[n].defaultSelected = !0);
    } else {
      for (n = "" + W(n), t = null, l = 0; l < e.length; l++) {
        if (e[l].value === n) {
          e[l].selected = !0, r && (e[l].defaultSelected = !0);
          return;
        }
        t !== null || e[l].disabled || (t = e[l]);
      }
      t !== null && (t.selected = !0);
    }
  }
  function Xe(e, t) {
    if (t.dangerouslySetInnerHTML != null) throw Error(u(91));
    return D({}, t, { value: void 0, defaultValue: void 0, children: "" + e._wrapperState.initialValue });
  }
  function it(e, t) {
    var n = t.value;
    if (n == null) {
      if (n = t.children, t = t.defaultValue, n != null) {
        if (t != null) throw Error(u(92));
        if (Ve(n)) {
          if (1 < n.length) throw Error(u(93));
          n = n[0];
        }
        t = n;
      }
      t == null && (t = ""), n = t;
    }
    e._wrapperState = { initialValue: W(n) };
  }
  function Un(e, t) {
    var n = W(t.value), r = W(t.defaultValue);
    n != null && (n = "" + n, n !== e.value && (e.value = n), t.defaultValue == null && e.defaultValue !== n && (e.defaultValue = n)), r != null && (e.defaultValue = "" + r);
  }
  function Hn(e) {
    var t = e.textContent;
    t === e._wrapperState.initialValue && t !== "" && t !== null && (e.value = t);
  }
  function Tt(e) {
    switch (e) {
      case "svg":
        return "http://www.w3.org/2000/svg";
      case "math":
        return "http://www.w3.org/1998/Math/MathML";
      default:
        return "http://www.w3.org/1999/xhtml";
    }
  }
  function St(e, t) {
    return e == null || e === "http://www.w3.org/1999/xhtml" ? Tt(t) : e === "http://www.w3.org/2000/svg" && t === "foreignObject" ? "http://www.w3.org/1999/xhtml" : e;
  }
  var gt, Vn = (function(e) {
    return typeof MSApp < "u" && MSApp.execUnsafeLocalFunction ? function(t, n, r, l) {
      MSApp.execUnsafeLocalFunction(function() {
        return e(t, n, r, l);
      });
    } : e;
  })(function(e, t) {
    if (e.namespaceURI !== "http://www.w3.org/2000/svg" || "innerHTML" in e) e.innerHTML = t;
    else {
      for (gt = gt || document.createElement("div"), gt.innerHTML = "<svg>" + t.valueOf().toString() + "</svg>", t = gt.firstChild; e.firstChild; ) e.removeChild(e.firstChild);
      for (; t.firstChild; ) e.appendChild(t.firstChild);
    }
  });
  function Ft(e, t) {
    if (t) {
      var n = e.firstChild;
      if (n && n === e.lastChild && n.nodeType === 3) {
        n.nodeValue = t;
        return;
      }
    }
    e.textContent = t;
  }
  var Ye = {
    animationIterationCount: !0,
    aspectRatio: !0,
    borderImageOutset: !0,
    borderImageSlice: !0,
    borderImageWidth: !0,
    boxFlex: !0,
    boxFlexGroup: !0,
    boxOrdinalGroup: !0,
    columnCount: !0,
    columns: !0,
    flex: !0,
    flexGrow: !0,
    flexPositive: !0,
    flexShrink: !0,
    flexNegative: !0,
    flexOrder: !0,
    gridArea: !0,
    gridRow: !0,
    gridRowEnd: !0,
    gridRowSpan: !0,
    gridRowStart: !0,
    gridColumn: !0,
    gridColumnEnd: !0,
    gridColumnSpan: !0,
    gridColumnStart: !0,
    fontWeight: !0,
    lineClamp: !0,
    lineHeight: !0,
    opacity: !0,
    order: !0,
    orphans: !0,
    tabSize: !0,
    widows: !0,
    zIndex: !0,
    zoom: !0,
    fillOpacity: !0,
    floodOpacity: !0,
    stopOpacity: !0,
    strokeDasharray: !0,
    strokeDashoffset: !0,
    strokeMiterlimit: !0,
    strokeOpacity: !0,
    strokeWidth: !0
  }, Ee = ["Webkit", "ms", "Moz", "O"];
  Object.keys(Ye).forEach(function(e) {
    Ee.forEach(function(t) {
      t = t + e.charAt(0).toUpperCase() + e.substring(1), Ye[t] = Ye[e];
    });
  });
  function x(e, t, n) {
    return t == null || typeof t == "boolean" || t === "" ? "" : n || typeof t != "number" || t === 0 || Ye.hasOwnProperty(e) && Ye[e] ? ("" + t).trim() : t + "px";
  }
  function U(e, t) {
    e = e.style;
    for (var n in t) if (t.hasOwnProperty(n)) {
      var r = n.indexOf("--") === 0, l = x(n, t[n], r);
      n === "float" && (n = "cssFloat"), r ? e.setProperty(n, l) : e[n] = l;
    }
  }
  var ot = D({ menuitem: !0 }, { area: !0, base: !0, br: !0, col: !0, embed: !0, hr: !0, img: !0, input: !0, keygen: !0, link: !0, meta: !0, param: !0, source: !0, track: !0, wbr: !0 });
  function De(e, t) {
    if (t) {
      if (ot[e] && (t.children != null || t.dangerouslySetInnerHTML != null)) throw Error(u(137, e));
      if (t.dangerouslySetInnerHTML != null) {
        if (t.children != null) throw Error(u(60));
        if (typeof t.dangerouslySetInnerHTML != "object" || !("__html" in t.dangerouslySetInnerHTML)) throw Error(u(61));
      }
      if (t.style != null && typeof t.style != "object") throw Error(u(62));
    }
  }
  function Ut(e, t) {
    if (e.indexOf("-") === -1) return typeof t.is == "string";
    switch (e) {
      case "annotation-xml":
      case "color-profile":
      case "font-face":
      case "font-face-src":
      case "font-face-uri":
      case "font-face-format":
      case "font-face-name":
      case "missing-glyph":
        return !1;
      default:
        return !0;
    }
  }
  var or = null;
  function Kt(e) {
    return e = e.target || e.srcElement || window, e.correspondingUseElement && (e = e.correspondingUseElement), e.nodeType === 3 ? e.parentNode : e;
  }
  var Rr = null, vn = null, Ue = null;
  function yl(e) {
    if (e = Jr(e)) {
      if (typeof Rr != "function") throw Error(u(280));
      var t = e.stateNode;
      t && (t = Bl(t), Rr(e.stateNode, e.type, t));
    }
  }
  function kl(e) {
    vn ? Ue ? Ue.push(e) : Ue = [e] : vn = e;
  }
  function ar() {
    if (vn) {
      var e = vn, t = Ue;
      if (Ue = vn = null, yl(e), t) for (e = 0; e < t.length; e++) yl(t[e]);
    }
  }
  function wl(e, t) {
    return e(t);
  }
  function bl() {
  }
  var Dr = !1;
  function Wn(e, t, n) {
    if (Dr) return e(t, n);
    Dr = !0;
    try {
      return wl(e, t, n);
    } finally {
      Dr = !1, (vn !== null || Ue !== null) && (bl(), ar());
    }
  }
  function an(e, t) {
    var n = e.stateNode;
    if (n === null) return null;
    var r = Bl(n);
    if (r === null) return null;
    n = r[t];
    e: switch (t) {
      case "onClick":
      case "onClickCapture":
      case "onDoubleClick":
      case "onDoubleClickCapture":
      case "onMouseDown":
      case "onMouseDownCapture":
      case "onMouseMove":
      case "onMouseMoveCapture":
      case "onMouseUp":
      case "onMouseUpCapture":
      case "onMouseEnter":
        (r = !r.disabled) || (e = e.type, r = !(e === "button" || e === "input" || e === "select" || e === "textarea")), e = !r;
        break e;
      default:
        e = !1;
    }
    if (e) return null;
    if (n && typeof n != "function") throw Error(u(231, t, typeof n));
    return n;
  }
  var Bn = !1;
  if (B) try {
    var qt = {};
    Object.defineProperty(qt, "passive", { get: function() {
      Bn = !0;
    } }), window.addEventListener("test", qt, qt), window.removeEventListener("test", qt, qt);
  } catch {
    Bn = !1;
  }
  function Di(e, t, n, r, l, i, a, d, p) {
    var b = Array.prototype.slice.call(arguments, 3);
    try {
      t.apply(n, b);
    } catch (C) {
      this.onError(C);
    }
  }
  var xn = !1, sr = null, Qn = !1, ur = null, Li = { onError: function(e) {
    xn = !0, sr = e;
  } };
  function Sl(e, t, n, r, l, i, a, d, p) {
    xn = !1, sr = null, Di.apply(Li, arguments);
  }
  function jl(e, t, n, r, l, i, a, d, p) {
    if (Sl.apply(this, arguments), xn) {
      if (xn) {
        var b = sr;
        xn = !1, sr = null;
      } else throw Error(u(198));
      Qn || (Qn = !0, ur = b);
    }
  }
  function h(e) {
    var t = e, n = e;
    if (e.alternate) for (; t.return; ) t = t.return;
    else {
      e = t;
      do
        t = e, (t.flags & 4098) !== 0 && (n = t.return), e = t.return;
      while (e);
    }
    return t.tag === 3 ? n : null;
  }
  function V(e) {
    if (e.tag === 13) {
      var t = e.memoizedState;
      if (t === null && (e = e.alternate, e !== null && (t = e.memoizedState)), t !== null) return t.dehydrated;
    }
    return null;
  }
  function re(e) {
    if (h(e) !== e) throw Error(u(188));
  }
  function fe(e) {
    var t = e.alternate;
    if (!t) {
      if (t = h(e), t === null) throw Error(u(188));
      return t !== e ? null : e;
    }
    for (var n = e, r = t; ; ) {
      var l = n.return;
      if (l === null) break;
      var i = l.alternate;
      if (i === null) {
        if (r = l.return, r !== null) {
          n = r;
          continue;
        }
        break;
      }
      if (l.child === i.child) {
        for (i = l.child; i; ) {
          if (i === n) return re(l), e;
          if (i === r) return re(l), t;
          i = i.sibling;
        }
        throw Error(u(188));
      }
      if (n.return !== r.return) n = l, r = i;
      else {
        for (var a = !1, d = l.child; d; ) {
          if (d === n) {
            a = !0, n = l, r = i;
            break;
          }
          if (d === r) {
            a = !0, r = l, n = i;
            break;
          }
          d = d.sibling;
        }
        if (!a) {
          for (d = i.child; d; ) {
            if (d === n) {
              a = !0, n = i, r = l;
              break;
            }
            if (d === r) {
              a = !0, r = i, n = l;
              break;
            }
            d = d.sibling;
          }
          if (!a) throw Error(u(189));
        }
      }
      if (n.alternate !== r) throw Error(u(190));
    }
    if (n.tag !== 3) throw Error(u(188));
    return n.stateNode.current === n ? e : t;
  }
  function Le(e) {
    return e = fe(e), e !== null ? Te(e) : null;
  }
  function Te(e) {
    if (e.tag === 5 || e.tag === 6) return e;
    for (e = e.child; e !== null; ) {
      var t = Te(e);
      if (t !== null) return t;
      e = e.sibling;
    }
    return null;
  }
  var Jt = f.unstable_scheduleCallback, Fa = f.unstable_cancelCallback, Xc = f.unstable_shouldYield, Yc = f.unstable_requestPaint, We = f.unstable_now, Kc = f.unstable_getCurrentPriorityLevel, $i = f.unstable_ImmediatePriority, Ua = f.unstable_UserBlockingPriority, Nl = f.unstable_NormalPriority, qc = f.unstable_LowPriority, Ha = f.unstable_IdlePriority, Cl = null, en = null;
  function Jc(e) {
    if (en && typeof en.onCommitFiberRoot == "function") try {
      en.onCommitFiberRoot(Cl, e, void 0, (e.current.flags & 128) === 128);
    } catch {
    }
  }
  var Ht = Math.clz32 ? Math.clz32 : nd, ed = Math.log, td = Math.LN2;
  function nd(e) {
    return e >>>= 0, e === 0 ? 32 : 31 - (ed(e) / td | 0) | 0;
  }
  var El = 64, zl = 4194304;
  function Lr(e) {
    switch (e & -e) {
      case 1:
        return 1;
      case 2:
        return 2;
      case 4:
        return 4;
      case 8:
        return 8;
      case 16:
        return 16;
      case 32:
        return 32;
      case 64:
      case 128:
      case 256:
      case 512:
      case 1024:
      case 2048:
      case 4096:
      case 8192:
      case 16384:
      case 32768:
      case 65536:
      case 131072:
      case 262144:
      case 524288:
      case 1048576:
      case 2097152:
        return e & 4194240;
      case 4194304:
      case 8388608:
      case 16777216:
      case 33554432:
      case 67108864:
        return e & 130023424;
      case 134217728:
        return 134217728;
      case 268435456:
        return 268435456;
      case 536870912:
        return 536870912;
      case 1073741824:
        return 1073741824;
      default:
        return e;
    }
  }
  function Ml(e, t) {
    var n = e.pendingLanes;
    if (n === 0) return 0;
    var r = 0, l = e.suspendedLanes, i = e.pingedLanes, a = n & 268435455;
    if (a !== 0) {
      var d = a & ~l;
      d !== 0 ? r = Lr(d) : (i &= a, i !== 0 && (r = Lr(i)));
    } else a = n & ~l, a !== 0 ? r = Lr(a) : i !== 0 && (r = Lr(i));
    if (r === 0) return 0;
    if (t !== 0 && t !== r && (t & l) === 0 && (l = r & -r, i = t & -t, l >= i || l === 16 && (i & 4194240) !== 0)) return t;
    if ((r & 4) !== 0 && (r |= n & 16), t = e.entangledLanes, t !== 0) for (e = e.entanglements, t &= r; 0 < t; ) n = 31 - Ht(t), l = 1 << n, r |= e[n], t &= ~l;
    return r;
  }
  function rd(e, t) {
    switch (e) {
      case 1:
      case 2:
      case 4:
        return t + 250;
      case 8:
      case 16:
      case 32:
      case 64:
      case 128:
      case 256:
      case 512:
      case 1024:
      case 2048:
      case 4096:
      case 8192:
      case 16384:
      case 32768:
      case 65536:
      case 131072:
      case 262144:
      case 524288:
      case 1048576:
      case 2097152:
        return t + 5e3;
      case 4194304:
      case 8388608:
      case 16777216:
      case 33554432:
      case 67108864:
        return -1;
      case 134217728:
      case 268435456:
      case 536870912:
      case 1073741824:
        return -1;
      default:
        return -1;
    }
  }
  function ld(e, t) {
    for (var n = e.suspendedLanes, r = e.pingedLanes, l = e.expirationTimes, i = e.pendingLanes; 0 < i; ) {
      var a = 31 - Ht(i), d = 1 << a, p = l[a];
      p === -1 ? ((d & n) === 0 || (d & r) !== 0) && (l[a] = rd(d, t)) : p <= t && (e.expiredLanes |= d), i &= ~d;
    }
  }
  function Oi(e) {
    return e = e.pendingLanes & -1073741825, e !== 0 ? e : e & 1073741824 ? 1073741824 : 0;
  }
  function Va() {
    var e = El;
    return El <<= 1, (El & 4194240) === 0 && (El = 64), e;
  }
  function Ii(e) {
    for (var t = [], n = 0; 31 > n; n++) t.push(e);
    return t;
  }
  function $r(e, t, n) {
    e.pendingLanes |= t, t !== 536870912 && (e.suspendedLanes = 0, e.pingedLanes = 0), e = e.eventTimes, t = 31 - Ht(t), e[t] = n;
  }
  function id(e, t) {
    var n = e.pendingLanes & ~t;
    e.pendingLanes = t, e.suspendedLanes = 0, e.pingedLanes = 0, e.expiredLanes &= t, e.mutableReadLanes &= t, e.entangledLanes &= t, t = e.entanglements;
    var r = e.eventTimes;
    for (e = e.expirationTimes; 0 < n; ) {
      var l = 31 - Ht(n), i = 1 << l;
      t[l] = 0, r[l] = -1, e[l] = -1, n &= ~i;
    }
  }
  function Ai(e, t) {
    var n = e.entangledLanes |= t;
    for (e = e.entanglements; n; ) {
      var r = 31 - Ht(n), l = 1 << r;
      l & t | e[r] & t && (e[r] |= t), n &= ~l;
    }
  }
  var Pe = 0;
  function Wa(e) {
    return e &= -e, 1 < e ? 4 < e ? (e & 268435455) !== 0 ? 16 : 536870912 : 4 : 1;
  }
  var Ba, Fi, Qa, Ga, Za, Ui = !1, Tl = [], yn = null, kn = null, wn = null, Or = /* @__PURE__ */ new Map(), Ir = /* @__PURE__ */ new Map(), bn = [], od = "mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(" ");
  function Xa(e, t) {
    switch (e) {
      case "focusin":
      case "focusout":
        yn = null;
        break;
      case "dragenter":
      case "dragleave":
        kn = null;
        break;
      case "mouseover":
      case "mouseout":
        wn = null;
        break;
      case "pointerover":
      case "pointerout":
        Or.delete(t.pointerId);
        break;
      case "gotpointercapture":
      case "lostpointercapture":
        Ir.delete(t.pointerId);
    }
  }
  function Ar(e, t, n, r, l, i) {
    return e === null || e.nativeEvent !== i ? (e = { blockedOn: t, domEventName: n, eventSystemFlags: r, nativeEvent: i, targetContainers: [l] }, t !== null && (t = Jr(t), t !== null && Fi(t)), e) : (e.eventSystemFlags |= r, t = e.targetContainers, l !== null && t.indexOf(l) === -1 && t.push(l), e);
  }
  function ad(e, t, n, r, l) {
    switch (t) {
      case "focusin":
        return yn = Ar(yn, e, t, n, r, l), !0;
      case "dragenter":
        return kn = Ar(kn, e, t, n, r, l), !0;
      case "mouseover":
        return wn = Ar(wn, e, t, n, r, l), !0;
      case "pointerover":
        var i = l.pointerId;
        return Or.set(i, Ar(Or.get(i) || null, e, t, n, r, l)), !0;
      case "gotpointercapture":
        return i = l.pointerId, Ir.set(i, Ar(Ir.get(i) || null, e, t, n, r, l)), !0;
    }
    return !1;
  }
  function Ya(e) {
    var t = Gn(e.target);
    if (t !== null) {
      var n = h(t);
      if (n !== null) {
        if (t = n.tag, t === 13) {
          if (t = V(n), t !== null) {
            e.blockedOn = t, Za(e.priority, function() {
              Qa(n);
            });
            return;
          }
        } else if (t === 3 && n.stateNode.current.memoizedState.isDehydrated) {
          e.blockedOn = n.tag === 3 ? n.stateNode.containerInfo : null;
          return;
        }
      }
    }
    e.blockedOn = null;
  }
  function Pl(e) {
    if (e.blockedOn !== null) return !1;
    for (var t = e.targetContainers; 0 < t.length; ) {
      var n = Vi(e.domEventName, e.eventSystemFlags, t[0], e.nativeEvent);
      if (n === null) {
        n = e.nativeEvent;
        var r = new n.constructor(n.type, n);
        or = r, n.target.dispatchEvent(r), or = null;
      } else return t = Jr(n), t !== null && Fi(t), e.blockedOn = n, !1;
      t.shift();
    }
    return !0;
  }
  function Ka(e, t, n) {
    Pl(e) && n.delete(t);
  }
  function sd() {
    Ui = !1, yn !== null && Pl(yn) && (yn = null), kn !== null && Pl(kn) && (kn = null), wn !== null && Pl(wn) && (wn = null), Or.forEach(Ka), Ir.forEach(Ka);
  }
  function Fr(e, t) {
    e.blockedOn === t && (e.blockedOn = null, Ui || (Ui = !0, f.unstable_scheduleCallback(f.unstable_NormalPriority, sd)));
  }
  function Ur(e) {
    function t(l) {
      return Fr(l, e);
    }
    if (0 < Tl.length) {
      Fr(Tl[0], e);
      for (var n = 1; n < Tl.length; n++) {
        var r = Tl[n];
        r.blockedOn === e && (r.blockedOn = null);
      }
    }
    for (yn !== null && Fr(yn, e), kn !== null && Fr(kn, e), wn !== null && Fr(wn, e), Or.forEach(t), Ir.forEach(t), n = 0; n < bn.length; n++) r = bn[n], r.blockedOn === e && (r.blockedOn = null);
    for (; 0 < bn.length && (n = bn[0], n.blockedOn === null); ) Ya(n), n.blockedOn === null && bn.shift();
  }
  var cr = xe.ReactCurrentBatchConfig, _l = !0;
  function ud(e, t, n, r) {
    var l = Pe, i = cr.transition;
    cr.transition = null;
    try {
      Pe = 1, Hi(e, t, n, r);
    } finally {
      Pe = l, cr.transition = i;
    }
  }
  function cd(e, t, n, r) {
    var l = Pe, i = cr.transition;
    cr.transition = null;
    try {
      Pe = 4, Hi(e, t, n, r);
    } finally {
      Pe = l, cr.transition = i;
    }
  }
  function Hi(e, t, n, r) {
    if (_l) {
      var l = Vi(e, t, n, r);
      if (l === null) oo(e, t, r, Rl, n), Xa(e, r);
      else if (ad(l, e, t, n, r)) r.stopPropagation();
      else if (Xa(e, r), t & 4 && -1 < od.indexOf(e)) {
        for (; l !== null; ) {
          var i = Jr(l);
          if (i !== null && Ba(i), i = Vi(e, t, n, r), i === null && oo(e, t, r, Rl, n), i === l) break;
          l = i;
        }
        l !== null && r.stopPropagation();
      } else oo(e, t, r, null, n);
    }
  }
  var Rl = null;
  function Vi(e, t, n, r) {
    if (Rl = null, e = Kt(r), e = Gn(e), e !== null) if (t = h(e), t === null) e = null;
    else if (n = t.tag, n === 13) {
      if (e = V(t), e !== null) return e;
      e = null;
    } else if (n === 3) {
      if (t.stateNode.current.memoizedState.isDehydrated) return t.tag === 3 ? t.stateNode.containerInfo : null;
      e = null;
    } else t !== e && (e = null);
    return Rl = e, null;
  }
  function qa(e) {
    switch (e) {
      case "cancel":
      case "click":
      case "close":
      case "contextmenu":
      case "copy":
      case "cut":
      case "auxclick":
      case "dblclick":
      case "dragend":
      case "dragstart":
      case "drop":
      case "focusin":
      case "focusout":
      case "input":
      case "invalid":
      case "keydown":
      case "keypress":
      case "keyup":
      case "mousedown":
      case "mouseup":
      case "paste":
      case "pause":
      case "play":
      case "pointercancel":
      case "pointerdown":
      case "pointerup":
      case "ratechange":
      case "reset":
      case "resize":
      case "seeked":
      case "submit":
      case "touchcancel":
      case "touchend":
      case "touchstart":
      case "volumechange":
      case "change":
      case "selectionchange":
      case "textInput":
      case "compositionstart":
      case "compositionend":
      case "compositionupdate":
      case "beforeblur":
      case "afterblur":
      case "beforeinput":
      case "blur":
      case "fullscreenchange":
      case "focus":
      case "hashchange":
      case "popstate":
      case "select":
      case "selectstart":
        return 1;
      case "drag":
      case "dragenter":
      case "dragexit":
      case "dragleave":
      case "dragover":
      case "mousemove":
      case "mouseout":
      case "mouseover":
      case "pointermove":
      case "pointerout":
      case "pointerover":
      case "scroll":
      case "toggle":
      case "touchmove":
      case "wheel":
      case "mouseenter":
      case "mouseleave":
      case "pointerenter":
      case "pointerleave":
        return 4;
      case "message":
        switch (Kc()) {
          case $i:
            return 1;
          case Ua:
            return 4;
          case Nl:
          case qc:
            return 16;
          case Ha:
            return 536870912;
          default:
            return 16;
        }
      default:
        return 16;
    }
  }
  var Sn = null, Wi = null, Dl = null;
  function Ja() {
    if (Dl) return Dl;
    var e, t = Wi, n = t.length, r, l = "value" in Sn ? Sn.value : Sn.textContent, i = l.length;
    for (e = 0; e < n && t[e] === l[e]; e++) ;
    var a = n - e;
    for (r = 1; r <= a && t[n - r] === l[i - r]; r++) ;
    return Dl = l.slice(e, 1 < r ? 1 - r : void 0);
  }
  function Ll(e) {
    var t = e.keyCode;
    return "charCode" in e ? (e = e.charCode, e === 0 && t === 13 && (e = 13)) : e = t, e === 10 && (e = 13), 32 <= e || e === 13 ? e : 0;
  }
  function $l() {
    return !0;
  }
  function es() {
    return !1;
  }
  function jt(e) {
    function t(n, r, l, i, a) {
      this._reactName = n, this._targetInst = l, this.type = r, this.nativeEvent = i, this.target = a, this.currentTarget = null;
      for (var d in e) e.hasOwnProperty(d) && (n = e[d], this[d] = n ? n(i) : i[d]);
      return this.isDefaultPrevented = (i.defaultPrevented != null ? i.defaultPrevented : i.returnValue === !1) ? $l : es, this.isPropagationStopped = es, this;
    }
    return D(t.prototype, { preventDefault: function() {
      this.defaultPrevented = !0;
      var n = this.nativeEvent;
      n && (n.preventDefault ? n.preventDefault() : typeof n.returnValue != "unknown" && (n.returnValue = !1), this.isDefaultPrevented = $l);
    }, stopPropagation: function() {
      var n = this.nativeEvent;
      n && (n.stopPropagation ? n.stopPropagation() : typeof n.cancelBubble != "unknown" && (n.cancelBubble = !0), this.isPropagationStopped = $l);
    }, persist: function() {
    }, isPersistent: $l }), t;
  }
  var dr = { eventPhase: 0, bubbles: 0, cancelable: 0, timeStamp: function(e) {
    return e.timeStamp || Date.now();
  }, defaultPrevented: 0, isTrusted: 0 }, Bi = jt(dr), Hr = D({}, dr, { view: 0, detail: 0 }), dd = jt(Hr), Qi, Gi, Vr, Ol = D({}, Hr, { screenX: 0, screenY: 0, clientX: 0, clientY: 0, pageX: 0, pageY: 0, ctrlKey: 0, shiftKey: 0, altKey: 0, metaKey: 0, getModifierState: Xi, button: 0, buttons: 0, relatedTarget: function(e) {
    return e.relatedTarget === void 0 ? e.fromElement === e.srcElement ? e.toElement : e.fromElement : e.relatedTarget;
  }, movementX: function(e) {
    return "movementX" in e ? e.movementX : (e !== Vr && (Vr && e.type === "mousemove" ? (Qi = e.screenX - Vr.screenX, Gi = e.screenY - Vr.screenY) : Gi = Qi = 0, Vr = e), Qi);
  }, movementY: function(e) {
    return "movementY" in e ? e.movementY : Gi;
  } }), ts = jt(Ol), fd = D({}, Ol, { dataTransfer: 0 }), pd = jt(fd), md = D({}, Hr, { relatedTarget: 0 }), Zi = jt(md), hd = D({}, dr, { animationName: 0, elapsedTime: 0, pseudoElement: 0 }), gd = jt(hd), vd = D({}, dr, { clipboardData: function(e) {
    return "clipboardData" in e ? e.clipboardData : window.clipboardData;
  } }), xd = jt(vd), yd = D({}, dr, { data: 0 }), ns = jt(yd), kd = {
    Esc: "Escape",
    Spacebar: " ",
    Left: "ArrowLeft",
    Up: "ArrowUp",
    Right: "ArrowRight",
    Down: "ArrowDown",
    Del: "Delete",
    Win: "OS",
    Menu: "ContextMenu",
    Apps: "ContextMenu",
    Scroll: "ScrollLock",
    MozPrintableKey: "Unidentified"
  }, wd = {
    8: "Backspace",
    9: "Tab",
    12: "Clear",
    13: "Enter",
    16: "Shift",
    17: "Control",
    18: "Alt",
    19: "Pause",
    20: "CapsLock",
    27: "Escape",
    32: " ",
    33: "PageUp",
    34: "PageDown",
    35: "End",
    36: "Home",
    37: "ArrowLeft",
    38: "ArrowUp",
    39: "ArrowRight",
    40: "ArrowDown",
    45: "Insert",
    46: "Delete",
    112: "F1",
    113: "F2",
    114: "F3",
    115: "F4",
    116: "F5",
    117: "F6",
    118: "F7",
    119: "F8",
    120: "F9",
    121: "F10",
    122: "F11",
    123: "F12",
    144: "NumLock",
    145: "ScrollLock",
    224: "Meta"
  }, bd = { Alt: "altKey", Control: "ctrlKey", Meta: "metaKey", Shift: "shiftKey" };
  function Sd(e) {
    var t = this.nativeEvent;
    return t.getModifierState ? t.getModifierState(e) : (e = bd[e]) ? !!t[e] : !1;
  }
  function Xi() {
    return Sd;
  }
  var jd = D({}, Hr, { key: function(e) {
    if (e.key) {
      var t = kd[e.key] || e.key;
      if (t !== "Unidentified") return t;
    }
    return e.type === "keypress" ? (e = Ll(e), e === 13 ? "Enter" : String.fromCharCode(e)) : e.type === "keydown" || e.type === "keyup" ? wd[e.keyCode] || "Unidentified" : "";
  }, code: 0, location: 0, ctrlKey: 0, shiftKey: 0, altKey: 0, metaKey: 0, repeat: 0, locale: 0, getModifierState: Xi, charCode: function(e) {
    return e.type === "keypress" ? Ll(e) : 0;
  }, keyCode: function(e) {
    return e.type === "keydown" || e.type === "keyup" ? e.keyCode : 0;
  }, which: function(e) {
    return e.type === "keypress" ? Ll(e) : e.type === "keydown" || e.type === "keyup" ? e.keyCode : 0;
  } }), Nd = jt(jd), Cd = D({}, Ol, { pointerId: 0, width: 0, height: 0, pressure: 0, tangentialPressure: 0, tiltX: 0, tiltY: 0, twist: 0, pointerType: 0, isPrimary: 0 }), rs = jt(Cd), Ed = D({}, Hr, { touches: 0, targetTouches: 0, changedTouches: 0, altKey: 0, metaKey: 0, ctrlKey: 0, shiftKey: 0, getModifierState: Xi }), zd = jt(Ed), Md = D({}, dr, { propertyName: 0, elapsedTime: 0, pseudoElement: 0 }), Td = jt(Md), Pd = D({}, Ol, {
    deltaX: function(e) {
      return "deltaX" in e ? e.deltaX : "wheelDeltaX" in e ? -e.wheelDeltaX : 0;
    },
    deltaY: function(e) {
      return "deltaY" in e ? e.deltaY : "wheelDeltaY" in e ? -e.wheelDeltaY : "wheelDelta" in e ? -e.wheelDelta : 0;
    },
    deltaZ: 0,
    deltaMode: 0
  }), _d = jt(Pd), Rd = [9, 13, 27, 32], Yi = B && "CompositionEvent" in window, Wr = null;
  B && "documentMode" in document && (Wr = document.documentMode);
  var Dd = B && "TextEvent" in window && !Wr, ls = B && (!Yi || Wr && 8 < Wr && 11 >= Wr), is = " ", os = !1;
  function as(e, t) {
    switch (e) {
      case "keyup":
        return Rd.indexOf(t.keyCode) !== -1;
      case "keydown":
        return t.keyCode !== 229;
      case "keypress":
      case "mousedown":
      case "focusout":
        return !0;
      default:
        return !1;
    }
  }
  function ss(e) {
    return e = e.detail, typeof e == "object" && "data" in e ? e.data : null;
  }
  var fr = !1;
  function Ld(e, t) {
    switch (e) {
      case "compositionend":
        return ss(t);
      case "keypress":
        return t.which !== 32 ? null : (os = !0, is);
      case "textInput":
        return e = t.data, e === is && os ? null : e;
      default:
        return null;
    }
  }
  function $d(e, t) {
    if (fr) return e === "compositionend" || !Yi && as(e, t) ? (e = Ja(), Dl = Wi = Sn = null, fr = !1, e) : null;
    switch (e) {
      case "paste":
        return null;
      case "keypress":
        if (!(t.ctrlKey || t.altKey || t.metaKey) || t.ctrlKey && t.altKey) {
          if (t.char && 1 < t.char.length) return t.char;
          if (t.which) return String.fromCharCode(t.which);
        }
        return null;
      case "compositionend":
        return ls && t.locale !== "ko" ? null : t.data;
      default:
        return null;
    }
  }
  var Od = { color: !0, date: !0, datetime: !0, "datetime-local": !0, email: !0, month: !0, number: !0, password: !0, range: !0, search: !0, tel: !0, text: !0, time: !0, url: !0, week: !0 };
  function us(e) {
    var t = e && e.nodeName && e.nodeName.toLowerCase();
    return t === "input" ? !!Od[e.type] : t === "textarea";
  }
  function cs(e, t, n, r) {
    kl(r), t = Hl(t, "onChange"), 0 < t.length && (n = new Bi("onChange", "change", null, n, r), e.push({ event: n, listeners: t }));
  }
  var Br = null, Qr = null;
  function Id(e) {
    zs(e, 0);
  }
  function Il(e) {
    var t = vr(e);
    if (on(t)) return e;
  }
  function Ad(e, t) {
    if (e === "change") return t;
  }
  var ds = !1;
  if (B) {
    var Ki;
    if (B) {
      var qi = "oninput" in document;
      if (!qi) {
        var fs = document.createElement("div");
        fs.setAttribute("oninput", "return;"), qi = typeof fs.oninput == "function";
      }
      Ki = qi;
    } else Ki = !1;
    ds = Ki && (!document.documentMode || 9 < document.documentMode);
  }
  function ps() {
    Br && (Br.detachEvent("onpropertychange", ms), Qr = Br = null);
  }
  function ms(e) {
    if (e.propertyName === "value" && Il(Qr)) {
      var t = [];
      cs(t, Qr, e, Kt(e)), Wn(Id, t);
    }
  }
  function Fd(e, t, n) {
    e === "focusin" ? (ps(), Br = t, Qr = n, Br.attachEvent("onpropertychange", ms)) : e === "focusout" && ps();
  }
  function Ud(e) {
    if (e === "selectionchange" || e === "keyup" || e === "keydown") return Il(Qr);
  }
  function Hd(e, t) {
    if (e === "click") return Il(t);
  }
  function Vd(e, t) {
    if (e === "input" || e === "change") return Il(t);
  }
  function Wd(e, t) {
    return e === t && (e !== 0 || 1 / e === 1 / t) || e !== e && t !== t;
  }
  var Vt = typeof Object.is == "function" ? Object.is : Wd;
  function Gr(e, t) {
    if (Vt(e, t)) return !0;
    if (typeof e != "object" || e === null || typeof t != "object" || t === null) return !1;
    var n = Object.keys(e), r = Object.keys(t);
    if (n.length !== r.length) return !1;
    for (r = 0; r < n.length; r++) {
      var l = n[r];
      if (!M.call(t, l) || !Vt(e[l], t[l])) return !1;
    }
    return !0;
  }
  function hs(e) {
    for (; e && e.firstChild; ) e = e.firstChild;
    return e;
  }
  function gs(e, t) {
    var n = hs(e);
    e = 0;
    for (var r; n; ) {
      if (n.nodeType === 3) {
        if (r = e + n.textContent.length, e <= t && r >= t) return { node: n, offset: t - e };
        e = r;
      }
      e: {
        for (; n; ) {
          if (n.nextSibling) {
            n = n.nextSibling;
            break e;
          }
          n = n.parentNode;
        }
        n = void 0;
      }
      n = hs(n);
    }
  }
  function vs(e, t) {
    return e && t ? e === t ? !0 : e && e.nodeType === 3 ? !1 : t && t.nodeType === 3 ? vs(e, t.parentNode) : "contains" in e ? e.contains(t) : e.compareDocumentPosition ? !!(e.compareDocumentPosition(t) & 16) : !1 : !1;
  }
  function xs() {
    for (var e = window, t = Yt(); t instanceof e.HTMLIFrameElement; ) {
      try {
        var n = typeof t.contentWindow.location.href == "string";
      } catch {
        n = !1;
      }
      if (n) e = t.contentWindow;
      else break;
      t = Yt(e.document);
    }
    return t;
  }
  function Ji(e) {
    var t = e && e.nodeName && e.nodeName.toLowerCase();
    return t && (t === "input" && (e.type === "text" || e.type === "search" || e.type === "tel" || e.type === "url" || e.type === "password") || t === "textarea" || e.contentEditable === "true");
  }
  function Bd(e) {
    var t = xs(), n = e.focusedElem, r = e.selectionRange;
    if (t !== n && n && n.ownerDocument && vs(n.ownerDocument.documentElement, n)) {
      if (r !== null && Ji(n)) {
        if (t = r.start, e = r.end, e === void 0 && (e = t), "selectionStart" in n) n.selectionStart = t, n.selectionEnd = Math.min(e, n.value.length);
        else if (e = (t = n.ownerDocument || document) && t.defaultView || window, e.getSelection) {
          e = e.getSelection();
          var l = n.textContent.length, i = Math.min(r.start, l);
          r = r.end === void 0 ? i : Math.min(r.end, l), !e.extend && i > r && (l = r, r = i, i = l), l = gs(n, i);
          var a = gs(
            n,
            r
          );
          l && a && (e.rangeCount !== 1 || e.anchorNode !== l.node || e.anchorOffset !== l.offset || e.focusNode !== a.node || e.focusOffset !== a.offset) && (t = t.createRange(), t.setStart(l.node, l.offset), e.removeAllRanges(), i > r ? (e.addRange(t), e.extend(a.node, a.offset)) : (t.setEnd(a.node, a.offset), e.addRange(t)));
        }
      }
      for (t = [], e = n; e = e.parentNode; ) e.nodeType === 1 && t.push({ element: e, left: e.scrollLeft, top: e.scrollTop });
      for (typeof n.focus == "function" && n.focus(), n = 0; n < t.length; n++) e = t[n], e.element.scrollLeft = e.left, e.element.scrollTop = e.top;
    }
  }
  var Qd = B && "documentMode" in document && 11 >= document.documentMode, pr = null, eo = null, Zr = null, to = !1;
  function ys(e, t, n) {
    var r = n.window === n ? n.document : n.nodeType === 9 ? n : n.ownerDocument;
    to || pr == null || pr !== Yt(r) || (r = pr, "selectionStart" in r && Ji(r) ? r = { start: r.selectionStart, end: r.selectionEnd } : (r = (r.ownerDocument && r.ownerDocument.defaultView || window).getSelection(), r = { anchorNode: r.anchorNode, anchorOffset: r.anchorOffset, focusNode: r.focusNode, focusOffset: r.focusOffset }), Zr && Gr(Zr, r) || (Zr = r, r = Hl(eo, "onSelect"), 0 < r.length && (t = new Bi("onSelect", "select", null, t, n), e.push({ event: t, listeners: r }), t.target = pr)));
  }
  function Al(e, t) {
    var n = {};
    return n[e.toLowerCase()] = t.toLowerCase(), n["Webkit" + e] = "webkit" + t, n["Moz" + e] = "moz" + t, n;
  }
  var mr = { animationend: Al("Animation", "AnimationEnd"), animationiteration: Al("Animation", "AnimationIteration"), animationstart: Al("Animation", "AnimationStart"), transitionend: Al("Transition", "TransitionEnd") }, no = {}, ks = {};
  B && (ks = document.createElement("div").style, "AnimationEvent" in window || (delete mr.animationend.animation, delete mr.animationiteration.animation, delete mr.animationstart.animation), "TransitionEvent" in window || delete mr.transitionend.transition);
  function Fl(e) {
    if (no[e]) return no[e];
    if (!mr[e]) return e;
    var t = mr[e], n;
    for (n in t) if (t.hasOwnProperty(n) && n in ks) return no[e] = t[n];
    return e;
  }
  var ws = Fl("animationend"), bs = Fl("animationiteration"), Ss = Fl("animationstart"), js = Fl("transitionend"), Ns = /* @__PURE__ */ new Map(), Cs = "abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");
  function jn(e, t) {
    Ns.set(e, t), _(t, [e]);
  }
  for (var ro = 0; ro < Cs.length; ro++) {
    var lo = Cs[ro], Gd = lo.toLowerCase(), Zd = lo[0].toUpperCase() + lo.slice(1);
    jn(Gd, "on" + Zd);
  }
  jn(ws, "onAnimationEnd"), jn(bs, "onAnimationIteration"), jn(Ss, "onAnimationStart"), jn("dblclick", "onDoubleClick"), jn("focusin", "onFocus"), jn("focusout", "onBlur"), jn(js, "onTransitionEnd"), te("onMouseEnter", ["mouseout", "mouseover"]), te("onMouseLeave", ["mouseout", "mouseover"]), te("onPointerEnter", ["pointerout", "pointerover"]), te("onPointerLeave", ["pointerout", "pointerover"]), _("onChange", "change click focusin focusout input keydown keyup selectionchange".split(" ")), _("onSelect", "focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")), _("onBeforeInput", ["compositionend", "keypress", "textInput", "paste"]), _("onCompositionEnd", "compositionend focusout keydown keypress keyup mousedown".split(" ")), _("onCompositionStart", "compositionstart focusout keydown keypress keyup mousedown".split(" ")), _("onCompositionUpdate", "compositionupdate focusout keydown keypress keyup mousedown".split(" "));
  var Xr = "abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "), Xd = new Set("cancel close invalid load scroll toggle".split(" ").concat(Xr));
  function Es(e, t, n) {
    var r = e.type || "unknown-event";
    e.currentTarget = n, jl(r, t, void 0, e), e.currentTarget = null;
  }
  function zs(e, t) {
    t = (t & 4) !== 0;
    for (var n = 0; n < e.length; n++) {
      var r = e[n], l = r.event;
      r = r.listeners;
      e: {
        var i = void 0;
        if (t) for (var a = r.length - 1; 0 <= a; a--) {
          var d = r[a], p = d.instance, b = d.currentTarget;
          if (d = d.listener, p !== i && l.isPropagationStopped()) break e;
          Es(l, d, b), i = p;
        }
        else for (a = 0; a < r.length; a++) {
          if (d = r[a], p = d.instance, b = d.currentTarget, d = d.listener, p !== i && l.isPropagationStopped()) break e;
          Es(l, d, b), i = p;
        }
      }
    }
    if (Qn) throw e = ur, Qn = !1, ur = null, e;
  }
  function $e(e, t) {
    var n = t[po];
    n === void 0 && (n = t[po] = /* @__PURE__ */ new Set());
    var r = e + "__bubble";
    n.has(r) || (Ms(t, e, 2, !1), n.add(r));
  }
  function io(e, t, n) {
    var r = 0;
    t && (r |= 4), Ms(n, e, r, t);
  }
  var Ul = "_reactListening" + Math.random().toString(36).slice(2);
  function Yr(e) {
    if (!e[Ul]) {
      e[Ul] = !0, P.forEach(function(n) {
        n !== "selectionchange" && (Xd.has(n) || io(n, !1, e), io(n, !0, e));
      });
      var t = e.nodeType === 9 ? e : e.ownerDocument;
      t === null || t[Ul] || (t[Ul] = !0, io("selectionchange", !1, t));
    }
  }
  function Ms(e, t, n, r) {
    switch (qa(t)) {
      case 1:
        var l = ud;
        break;
      case 4:
        l = cd;
        break;
      default:
        l = Hi;
    }
    n = l.bind(null, t, n, e), l = void 0, !Bn || t !== "touchstart" && t !== "touchmove" && t !== "wheel" || (l = !0), r ? l !== void 0 ? e.addEventListener(t, n, { capture: !0, passive: l }) : e.addEventListener(t, n, !0) : l !== void 0 ? e.addEventListener(t, n, { passive: l }) : e.addEventListener(t, n, !1);
  }
  function oo(e, t, n, r, l) {
    var i = r;
    if ((t & 1) === 0 && (t & 2) === 0 && r !== null) e: for (; ; ) {
      if (r === null) return;
      var a = r.tag;
      if (a === 3 || a === 4) {
        var d = r.stateNode.containerInfo;
        if (d === l || d.nodeType === 8 && d.parentNode === l) break;
        if (a === 4) for (a = r.return; a !== null; ) {
          var p = a.tag;
          if ((p === 3 || p === 4) && (p = a.stateNode.containerInfo, p === l || p.nodeType === 8 && p.parentNode === l)) return;
          a = a.return;
        }
        for (; d !== null; ) {
          if (a = Gn(d), a === null) return;
          if (p = a.tag, p === 5 || p === 6) {
            r = i = a;
            continue e;
          }
          d = d.parentNode;
        }
      }
      r = r.return;
    }
    Wn(function() {
      var b = i, C = Kt(n), E = [];
      e: {
        var N = Ns.get(e);
        if (N !== void 0) {
          var Z = Bi, ee = e;
          switch (e) {
            case "keypress":
              if (Ll(n) === 0) break e;
            case "keydown":
            case "keyup":
              Z = Nd;
              break;
            case "focusin":
              ee = "focus", Z = Zi;
              break;
            case "focusout":
              ee = "blur", Z = Zi;
              break;
            case "beforeblur":
            case "afterblur":
              Z = Zi;
              break;
            case "click":
              if (n.button === 2) break e;
            case "auxclick":
            case "dblclick":
            case "mousedown":
            case "mousemove":
            case "mouseup":
            case "mouseout":
            case "mouseover":
            case "contextmenu":
              Z = ts;
              break;
            case "drag":
            case "dragend":
            case "dragenter":
            case "dragexit":
            case "dragleave":
            case "dragover":
            case "dragstart":
            case "drop":
              Z = pd;
              break;
            case "touchcancel":
            case "touchend":
            case "touchmove":
            case "touchstart":
              Z = zd;
              break;
            case ws:
            case bs:
            case Ss:
              Z = gd;
              break;
            case js:
              Z = Td;
              break;
            case "scroll":
              Z = dd;
              break;
            case "wheel":
              Z = _d;
              break;
            case "copy":
            case "cut":
            case "paste":
              Z = xd;
              break;
            case "gotpointercapture":
            case "lostpointercapture":
            case "pointercancel":
            case "pointerdown":
            case "pointermove":
            case "pointerout":
            case "pointerover":
            case "pointerup":
              Z = rs;
          }
          var ne = (t & 4) !== 0, Be = !ne && e === "scroll", v = ne ? N !== null ? N + "Capture" : null : N;
          ne = [];
          for (var g = b, y; g !== null; ) {
            y = g;
            var R = y.stateNode;
            if (y.tag === 5 && R !== null && (y = R, v !== null && (R = an(g, v), R != null && ne.push(Kr(g, R, y)))), Be) break;
            g = g.return;
          }
          0 < ne.length && (N = new Z(N, ee, null, n, C), E.push({ event: N, listeners: ne }));
        }
      }
      if ((t & 7) === 0) {
        e: {
          if (N = e === "mouseover" || e === "pointerover", Z = e === "mouseout" || e === "pointerout", N && n !== or && (ee = n.relatedTarget || n.fromElement) && (Gn(ee) || ee[sn])) break e;
          if ((Z || N) && (N = C.window === C ? C : (N = C.ownerDocument) ? N.defaultView || N.parentWindow : window, Z ? (ee = n.relatedTarget || n.toElement, Z = b, ee = ee ? Gn(ee) : null, ee !== null && (Be = h(ee), ee !== Be || ee.tag !== 5 && ee.tag !== 6) && (ee = null)) : (Z = null, ee = b), Z !== ee)) {
            if (ne = ts, R = "onMouseLeave", v = "onMouseEnter", g = "mouse", (e === "pointerout" || e === "pointerover") && (ne = rs, R = "onPointerLeave", v = "onPointerEnter", g = "pointer"), Be = Z == null ? N : vr(Z), y = ee == null ? N : vr(ee), N = new ne(R, g + "leave", Z, n, C), N.target = Be, N.relatedTarget = y, R = null, Gn(C) === b && (ne = new ne(v, g + "enter", ee, n, C), ne.target = y, ne.relatedTarget = Be, R = ne), Be = R, Z && ee) t: {
              for (ne = Z, v = ee, g = 0, y = ne; y; y = hr(y)) g++;
              for (y = 0, R = v; R; R = hr(R)) y++;
              for (; 0 < g - y; ) ne = hr(ne), g--;
              for (; 0 < y - g; ) v = hr(v), y--;
              for (; g--; ) {
                if (ne === v || v !== null && ne === v.alternate) break t;
                ne = hr(ne), v = hr(v);
              }
              ne = null;
            }
            else ne = null;
            Z !== null && Ts(E, N, Z, ne, !1), ee !== null && Be !== null && Ts(E, Be, ee, ne, !0);
          }
        }
        e: {
          if (N = b ? vr(b) : window, Z = N.nodeName && N.nodeName.toLowerCase(), Z === "select" || Z === "input" && N.type === "file") var le = Ad;
          else if (us(N)) if (ds) le = Vd;
          else {
            le = Ud;
            var ce = Fd;
          }
          else (Z = N.nodeName) && Z.toLowerCase() === "input" && (N.type === "checkbox" || N.type === "radio") && (le = Hd);
          if (le && (le = le(e, b))) {
            cs(E, le, n, C);
            break e;
          }
          ce && ce(e, N, b), e === "focusout" && (ce = N._wrapperState) && ce.controlled && N.type === "number" && At(N, "number", N.value);
        }
        switch (ce = b ? vr(b) : window, e) {
          case "focusin":
            (us(ce) || ce.contentEditable === "true") && (pr = ce, eo = b, Zr = null);
            break;
          case "focusout":
            Zr = eo = pr = null;
            break;
          case "mousedown":
            to = !0;
            break;
          case "contextmenu":
          case "mouseup":
          case "dragend":
            to = !1, ys(E, n, C);
            break;
          case "selectionchange":
            if (Qd) break;
          case "keydown":
          case "keyup":
            ys(E, n, C);
        }
        var de;
        if (Yi) e: {
          switch (e) {
            case "compositionstart":
              var ge = "onCompositionStart";
              break e;
            case "compositionend":
              ge = "onCompositionEnd";
              break e;
            case "compositionupdate":
              ge = "onCompositionUpdate";
              break e;
          }
          ge = void 0;
        }
        else fr ? as(e, n) && (ge = "onCompositionEnd") : e === "keydown" && n.keyCode === 229 && (ge = "onCompositionStart");
        ge && (ls && n.locale !== "ko" && (fr || ge !== "onCompositionStart" ? ge === "onCompositionEnd" && fr && (de = Ja()) : (Sn = C, Wi = "value" in Sn ? Sn.value : Sn.textContent, fr = !0)), ce = Hl(b, ge), 0 < ce.length && (ge = new ns(ge, e, null, n, C), E.push({ event: ge, listeners: ce }), de ? ge.data = de : (de = ss(n), de !== null && (ge.data = de)))), (de = Dd ? Ld(e, n) : $d(e, n)) && (b = Hl(b, "onBeforeInput"), 0 < b.length && (C = new ns("onBeforeInput", "beforeinput", null, n, C), E.push({ event: C, listeners: b }), C.data = de));
      }
      zs(E, t);
    });
  }
  function Kr(e, t, n) {
    return { instance: e, listener: t, currentTarget: n };
  }
  function Hl(e, t) {
    for (var n = t + "Capture", r = []; e !== null; ) {
      var l = e, i = l.stateNode;
      l.tag === 5 && i !== null && (l = i, i = an(e, n), i != null && r.unshift(Kr(e, i, l)), i = an(e, t), i != null && r.push(Kr(e, i, l))), e = e.return;
    }
    return r;
  }
  function hr(e) {
    if (e === null) return null;
    do
      e = e.return;
    while (e && e.tag !== 5);
    return e || null;
  }
  function Ts(e, t, n, r, l) {
    for (var i = t._reactName, a = []; n !== null && n !== r; ) {
      var d = n, p = d.alternate, b = d.stateNode;
      if (p !== null && p === r) break;
      d.tag === 5 && b !== null && (d = b, l ? (p = an(n, i), p != null && a.unshift(Kr(n, p, d))) : l || (p = an(n, i), p != null && a.push(Kr(n, p, d)))), n = n.return;
    }
    a.length !== 0 && e.push({ event: t, listeners: a });
  }
  var Yd = /\r\n?/g, Kd = /\u0000|\uFFFD/g;
  function Ps(e) {
    return (typeof e == "string" ? e : "" + e).replace(Yd, `
`).replace(Kd, "");
  }
  function Vl(e, t, n) {
    if (t = Ps(t), Ps(e) !== t && n) throw Error(u(425));
  }
  function Wl() {
  }
  var ao = null, so = null;
  function uo(e, t) {
    return e === "textarea" || e === "noscript" || typeof t.children == "string" || typeof t.children == "number" || typeof t.dangerouslySetInnerHTML == "object" && t.dangerouslySetInnerHTML !== null && t.dangerouslySetInnerHTML.__html != null;
  }
  var co = typeof setTimeout == "function" ? setTimeout : void 0, qd = typeof clearTimeout == "function" ? clearTimeout : void 0, _s = typeof Promise == "function" ? Promise : void 0, Jd = typeof queueMicrotask == "function" ? queueMicrotask : typeof _s < "u" ? function(e) {
    return _s.resolve(null).then(e).catch(ef);
  } : co;
  function ef(e) {
    setTimeout(function() {
      throw e;
    });
  }
  function fo(e, t) {
    var n = t, r = 0;
    do {
      var l = n.nextSibling;
      if (e.removeChild(n), l && l.nodeType === 8) if (n = l.data, n === "/$") {
        if (r === 0) {
          e.removeChild(l), Ur(t);
          return;
        }
        r--;
      } else n !== "$" && n !== "$?" && n !== "$!" || r++;
      n = l;
    } while (n);
    Ur(t);
  }
  function Nn(e) {
    for (; e != null; e = e.nextSibling) {
      var t = e.nodeType;
      if (t === 1 || t === 3) break;
      if (t === 8) {
        if (t = e.data, t === "$" || t === "$!" || t === "$?") break;
        if (t === "/$") return null;
      }
    }
    return e;
  }
  function Rs(e) {
    e = e.previousSibling;
    for (var t = 0; e; ) {
      if (e.nodeType === 8) {
        var n = e.data;
        if (n === "$" || n === "$!" || n === "$?") {
          if (t === 0) return e;
          t--;
        } else n === "/$" && t++;
      }
      e = e.previousSibling;
    }
    return null;
  }
  var gr = Math.random().toString(36).slice(2), tn = "__reactFiber$" + gr, qr = "__reactProps$" + gr, sn = "__reactContainer$" + gr, po = "__reactEvents$" + gr, tf = "__reactListeners$" + gr, nf = "__reactHandles$" + gr;
  function Gn(e) {
    var t = e[tn];
    if (t) return t;
    for (var n = e.parentNode; n; ) {
      if (t = n[sn] || n[tn]) {
        if (n = t.alternate, t.child !== null || n !== null && n.child !== null) for (e = Rs(e); e !== null; ) {
          if (n = e[tn]) return n;
          e = Rs(e);
        }
        return t;
      }
      e = n, n = e.parentNode;
    }
    return null;
  }
  function Jr(e) {
    return e = e[tn] || e[sn], !e || e.tag !== 5 && e.tag !== 6 && e.tag !== 13 && e.tag !== 3 ? null : e;
  }
  function vr(e) {
    if (e.tag === 5 || e.tag === 6) return e.stateNode;
    throw Error(u(33));
  }
  function Bl(e) {
    return e[qr] || null;
  }
  var mo = [], xr = -1;
  function Cn(e) {
    return { current: e };
  }
  function Oe(e) {
    0 > xr || (e.current = mo[xr], mo[xr] = null, xr--);
  }
  function _e(e, t) {
    xr++, mo[xr] = e.current, e.current = t;
  }
  var En = {}, ut = Cn(En), vt = Cn(!1), Zn = En;
  function yr(e, t) {
    var n = e.type.contextTypes;
    if (!n) return En;
    var r = e.stateNode;
    if (r && r.__reactInternalMemoizedUnmaskedChildContext === t) return r.__reactInternalMemoizedMaskedChildContext;
    var l = {}, i;
    for (i in n) l[i] = t[i];
    return r && (e = e.stateNode, e.__reactInternalMemoizedUnmaskedChildContext = t, e.__reactInternalMemoizedMaskedChildContext = l), l;
  }
  function xt(e) {
    return e = e.childContextTypes, e != null;
  }
  function Ql() {
    Oe(vt), Oe(ut);
  }
  function Ds(e, t, n) {
    if (ut.current !== En) throw Error(u(168));
    _e(ut, t), _e(vt, n);
  }
  function Ls(e, t, n) {
    var r = e.stateNode;
    if (t = t.childContextTypes, typeof r.getChildContext != "function") return n;
    r = r.getChildContext();
    for (var l in r) if (!(l in t)) throw Error(u(108, he(e) || "Unknown", l));
    return D({}, n, r);
  }
  function Gl(e) {
    return e = (e = e.stateNode) && e.__reactInternalMemoizedMergedChildContext || En, Zn = ut.current, _e(ut, e), _e(vt, vt.current), !0;
  }
  function $s(e, t, n) {
    var r = e.stateNode;
    if (!r) throw Error(u(169));
    n ? (e = Ls(e, t, Zn), r.__reactInternalMemoizedMergedChildContext = e, Oe(vt), Oe(ut), _e(ut, e)) : Oe(vt), _e(vt, n);
  }
  var un = null, Zl = !1, ho = !1;
  function Os(e) {
    un === null ? un = [e] : un.push(e);
  }
  function rf(e) {
    Zl = !0, Os(e);
  }
  function zn() {
    if (!ho && un !== null) {
      ho = !0;
      var e = 0, t = Pe;
      try {
        var n = un;
        for (Pe = 1; e < n.length; e++) {
          var r = n[e];
          do
            r = r(!0);
          while (r !== null);
        }
        un = null, Zl = !1;
      } catch (l) {
        throw un !== null && (un = un.slice(e + 1)), Jt($i, zn), l;
      } finally {
        Pe = t, ho = !1;
      }
    }
    return null;
  }
  var kr = [], wr = 0, Xl = null, Yl = 0, Pt = [], _t = 0, Xn = null, cn = 1, dn = "";
  function Yn(e, t) {
    kr[wr++] = Yl, kr[wr++] = Xl, Xl = e, Yl = t;
  }
  function Is(e, t, n) {
    Pt[_t++] = cn, Pt[_t++] = dn, Pt[_t++] = Xn, Xn = e;
    var r = cn;
    e = dn;
    var l = 32 - Ht(r) - 1;
    r &= ~(1 << l), n += 1;
    var i = 32 - Ht(t) + l;
    if (30 < i) {
      var a = l - l % 5;
      i = (r & (1 << a) - 1).toString(32), r >>= a, l -= a, cn = 1 << 32 - Ht(t) + l | n << l | r, dn = i + e;
    } else cn = 1 << i | n << l | r, dn = e;
  }
  function go(e) {
    e.return !== null && (Yn(e, 1), Is(e, 1, 0));
  }
  function vo(e) {
    for (; e === Xl; ) Xl = kr[--wr], kr[wr] = null, Yl = kr[--wr], kr[wr] = null;
    for (; e === Xn; ) Xn = Pt[--_t], Pt[_t] = null, dn = Pt[--_t], Pt[_t] = null, cn = Pt[--_t], Pt[_t] = null;
  }
  var Nt = null, Ct = null, Ie = !1, Wt = null;
  function As(e, t) {
    var n = $t(5, null, null, 0);
    n.elementType = "DELETED", n.stateNode = t, n.return = e, t = e.deletions, t === null ? (e.deletions = [n], e.flags |= 16) : t.push(n);
  }
  function Fs(e, t) {
    switch (e.tag) {
      case 5:
        var n = e.type;
        return t = t.nodeType !== 1 || n.toLowerCase() !== t.nodeName.toLowerCase() ? null : t, t !== null ? (e.stateNode = t, Nt = e, Ct = Nn(t.firstChild), !0) : !1;
      case 6:
        return t = e.pendingProps === "" || t.nodeType !== 3 ? null : t, t !== null ? (e.stateNode = t, Nt = e, Ct = null, !0) : !1;
      case 13:
        return t = t.nodeType !== 8 ? null : t, t !== null ? (n = Xn !== null ? { id: cn, overflow: dn } : null, e.memoizedState = { dehydrated: t, treeContext: n, retryLane: 1073741824 }, n = $t(18, null, null, 0), n.stateNode = t, n.return = e, e.child = n, Nt = e, Ct = null, !0) : !1;
      default:
        return !1;
    }
  }
  function xo(e) {
    return (e.mode & 1) !== 0 && (e.flags & 128) === 0;
  }
  function yo(e) {
    if (Ie) {
      var t = Ct;
      if (t) {
        var n = t;
        if (!Fs(e, t)) {
          if (xo(e)) throw Error(u(418));
          t = Nn(n.nextSibling);
          var r = Nt;
          t && Fs(e, t) ? As(r, n) : (e.flags = e.flags & -4097 | 2, Ie = !1, Nt = e);
        }
      } else {
        if (xo(e)) throw Error(u(418));
        e.flags = e.flags & -4097 | 2, Ie = !1, Nt = e;
      }
    }
  }
  function Us(e) {
    for (e = e.return; e !== null && e.tag !== 5 && e.tag !== 3 && e.tag !== 13; ) e = e.return;
    Nt = e;
  }
  function Kl(e) {
    if (e !== Nt) return !1;
    if (!Ie) return Us(e), Ie = !0, !1;
    var t;
    if ((t = e.tag !== 3) && !(t = e.tag !== 5) && (t = e.type, t = t !== "head" && t !== "body" && !uo(e.type, e.memoizedProps)), t && (t = Ct)) {
      if (xo(e)) throw Hs(), Error(u(418));
      for (; t; ) As(e, t), t = Nn(t.nextSibling);
    }
    if (Us(e), e.tag === 13) {
      if (e = e.memoizedState, e = e !== null ? e.dehydrated : null, !e) throw Error(u(317));
      e: {
        for (e = e.nextSibling, t = 0; e; ) {
          if (e.nodeType === 8) {
            var n = e.data;
            if (n === "/$") {
              if (t === 0) {
                Ct = Nn(e.nextSibling);
                break e;
              }
              t--;
            } else n !== "$" && n !== "$!" && n !== "$?" || t++;
          }
          e = e.nextSibling;
        }
        Ct = null;
      }
    } else Ct = Nt ? Nn(e.stateNode.nextSibling) : null;
    return !0;
  }
  function Hs() {
    for (var e = Ct; e; ) e = Nn(e.nextSibling);
  }
  function br() {
    Ct = Nt = null, Ie = !1;
  }
  function ko(e) {
    Wt === null ? Wt = [e] : Wt.push(e);
  }
  var lf = xe.ReactCurrentBatchConfig;
  function el(e, t, n) {
    if (e = n.ref, e !== null && typeof e != "function" && typeof e != "object") {
      if (n._owner) {
        if (n = n._owner, n) {
          if (n.tag !== 1) throw Error(u(309));
          var r = n.stateNode;
        }
        if (!r) throw Error(u(147, e));
        var l = r, i = "" + e;
        return t !== null && t.ref !== null && typeof t.ref == "function" && t.ref._stringRef === i ? t.ref : (t = function(a) {
          var d = l.refs;
          a === null ? delete d[i] : d[i] = a;
        }, t._stringRef = i, t);
      }
      if (typeof e != "string") throw Error(u(284));
      if (!n._owner) throw Error(u(290, e));
    }
    return e;
  }
  function ql(e, t) {
    throw e = Object.prototype.toString.call(t), Error(u(31, e === "[object Object]" ? "object with keys {" + Object.keys(t).join(", ") + "}" : e));
  }
  function Vs(e) {
    var t = e._init;
    return t(e._payload);
  }
  function Ws(e) {
    function t(v, g) {
      if (e) {
        var y = v.deletions;
        y === null ? (v.deletions = [g], v.flags |= 16) : y.push(g);
      }
    }
    function n(v, g) {
      if (!e) return null;
      for (; g !== null; ) t(v, g), g = g.sibling;
      return null;
    }
    function r(v, g) {
      for (v = /* @__PURE__ */ new Map(); g !== null; ) g.key !== null ? v.set(g.key, g) : v.set(g.index, g), g = g.sibling;
      return v;
    }
    function l(v, g) {
      return v = $n(v, g), v.index = 0, v.sibling = null, v;
    }
    function i(v, g, y) {
      return v.index = y, e ? (y = v.alternate, y !== null ? (y = y.index, y < g ? (v.flags |= 2, g) : y) : (v.flags |= 2, g)) : (v.flags |= 1048576, g);
    }
    function a(v) {
      return e && v.alternate === null && (v.flags |= 2), v;
    }
    function d(v, g, y, R) {
      return g === null || g.tag !== 6 ? (g = da(y, v.mode, R), g.return = v, g) : (g = l(g, y), g.return = v, g);
    }
    function p(v, g, y, R) {
      var le = y.type;
      return le === X ? C(v, g, y.props.children, R, y.key) : g !== null && (g.elementType === le || typeof le == "object" && le !== null && le.$$typeof === ye && Vs(le) === g.type) ? (R = l(g, y.props), R.ref = el(v, g, y), R.return = v, R) : (R = bi(y.type, y.key, y.props, null, v.mode, R), R.ref = el(v, g, y), R.return = v, R);
    }
    function b(v, g, y, R) {
      return g === null || g.tag !== 4 || g.stateNode.containerInfo !== y.containerInfo || g.stateNode.implementation !== y.implementation ? (g = fa(y, v.mode, R), g.return = v, g) : (g = l(g, y.children || []), g.return = v, g);
    }
    function C(v, g, y, R, le) {
      return g === null || g.tag !== 7 ? (g = lr(y, v.mode, R, le), g.return = v, g) : (g = l(g, y), g.return = v, g);
    }
    function E(v, g, y) {
      if (typeof g == "string" && g !== "" || typeof g == "number") return g = da("" + g, v.mode, y), g.return = v, g;
      if (typeof g == "object" && g !== null) {
        switch (g.$$typeof) {
          case ae:
            return y = bi(g.type, g.key, g.props, null, v.mode, y), y.ref = el(v, null, g), y.return = v, y;
          case L:
            return g = fa(g, v.mode, y), g.return = v, g;
          case ye:
            var R = g._init;
            return E(v, R(g._payload), y);
        }
        if (Ve(g) || A(g)) return g = lr(g, v.mode, y, null), g.return = v, g;
        ql(v, g);
      }
      return null;
    }
    function N(v, g, y, R) {
      var le = g !== null ? g.key : null;
      if (typeof y == "string" && y !== "" || typeof y == "number") return le !== null ? null : d(v, g, "" + y, R);
      if (typeof y == "object" && y !== null) {
        switch (y.$$typeof) {
          case ae:
            return y.key === le ? p(v, g, y, R) : null;
          case L:
            return y.key === le ? b(v, g, y, R) : null;
          case ye:
            return le = y._init, N(
              v,
              g,
              le(y._payload),
              R
            );
        }
        if (Ve(y) || A(y)) return le !== null ? null : C(v, g, y, R, null);
        ql(v, y);
      }
      return null;
    }
    function Z(v, g, y, R, le) {
      if (typeof R == "string" && R !== "" || typeof R == "number") return v = v.get(y) || null, d(g, v, "" + R, le);
      if (typeof R == "object" && R !== null) {
        switch (R.$$typeof) {
          case ae:
            return v = v.get(R.key === null ? y : R.key) || null, p(g, v, R, le);
          case L:
            return v = v.get(R.key === null ? y : R.key) || null, b(g, v, R, le);
          case ye:
            var ce = R._init;
            return Z(v, g, y, ce(R._payload), le);
        }
        if (Ve(R) || A(R)) return v = v.get(y) || null, C(g, v, R, le, null);
        ql(g, R);
      }
      return null;
    }
    function ee(v, g, y, R) {
      for (var le = null, ce = null, de = g, ge = g = 0, rt = null; de !== null && ge < y.length; ge++) {
        de.index > ge ? (rt = de, de = null) : rt = de.sibling;
        var ze = N(v, de, y[ge], R);
        if (ze === null) {
          de === null && (de = rt);
          break;
        }
        e && de && ze.alternate === null && t(v, de), g = i(ze, g, ge), ce === null ? le = ze : ce.sibling = ze, ce = ze, de = rt;
      }
      if (ge === y.length) return n(v, de), Ie && Yn(v, ge), le;
      if (de === null) {
        for (; ge < y.length; ge++) de = E(v, y[ge], R), de !== null && (g = i(de, g, ge), ce === null ? le = de : ce.sibling = de, ce = de);
        return Ie && Yn(v, ge), le;
      }
      for (de = r(v, de); ge < y.length; ge++) rt = Z(de, v, ge, y[ge], R), rt !== null && (e && rt.alternate !== null && de.delete(rt.key === null ? ge : rt.key), g = i(rt, g, ge), ce === null ? le = rt : ce.sibling = rt, ce = rt);
      return e && de.forEach(function(On) {
        return t(v, On);
      }), Ie && Yn(v, ge), le;
    }
    function ne(v, g, y, R) {
      var le = A(y);
      if (typeof le != "function") throw Error(u(150));
      if (y = le.call(y), y == null) throw Error(u(151));
      for (var ce = le = null, de = g, ge = g = 0, rt = null, ze = y.next(); de !== null && !ze.done; ge++, ze = y.next()) {
        de.index > ge ? (rt = de, de = null) : rt = de.sibling;
        var On = N(v, de, ze.value, R);
        if (On === null) {
          de === null && (de = rt);
          break;
        }
        e && de && On.alternate === null && t(v, de), g = i(On, g, ge), ce === null ? le = On : ce.sibling = On, ce = On, de = rt;
      }
      if (ze.done) return n(
        v,
        de
      ), Ie && Yn(v, ge), le;
      if (de === null) {
        for (; !ze.done; ge++, ze = y.next()) ze = E(v, ze.value, R), ze !== null && (g = i(ze, g, ge), ce === null ? le = ze : ce.sibling = ze, ce = ze);
        return Ie && Yn(v, ge), le;
      }
      for (de = r(v, de); !ze.done; ge++, ze = y.next()) ze = Z(de, v, ge, ze.value, R), ze !== null && (e && ze.alternate !== null && de.delete(ze.key === null ? ge : ze.key), g = i(ze, g, ge), ce === null ? le = ze : ce.sibling = ze, ce = ze);
      return e && de.forEach(function(If) {
        return t(v, If);
      }), Ie && Yn(v, ge), le;
    }
    function Be(v, g, y, R) {
      if (typeof y == "object" && y !== null && y.type === X && y.key === null && (y = y.props.children), typeof y == "object" && y !== null) {
        switch (y.$$typeof) {
          case ae:
            e: {
              for (var le = y.key, ce = g; ce !== null; ) {
                if (ce.key === le) {
                  if (le = y.type, le === X) {
                    if (ce.tag === 7) {
                      n(v, ce.sibling), g = l(ce, y.props.children), g.return = v, v = g;
                      break e;
                    }
                  } else if (ce.elementType === le || typeof le == "object" && le !== null && le.$$typeof === ye && Vs(le) === ce.type) {
                    n(v, ce.sibling), g = l(ce, y.props), g.ref = el(v, ce, y), g.return = v, v = g;
                    break e;
                  }
                  n(v, ce);
                  break;
                } else t(v, ce);
                ce = ce.sibling;
              }
              y.type === X ? (g = lr(y.props.children, v.mode, R, y.key), g.return = v, v = g) : (R = bi(y.type, y.key, y.props, null, v.mode, R), R.ref = el(v, g, y), R.return = v, v = R);
            }
            return a(v);
          case L:
            e: {
              for (ce = y.key; g !== null; ) {
                if (g.key === ce) if (g.tag === 4 && g.stateNode.containerInfo === y.containerInfo && g.stateNode.implementation === y.implementation) {
                  n(v, g.sibling), g = l(g, y.children || []), g.return = v, v = g;
                  break e;
                } else {
                  n(v, g);
                  break;
                }
                else t(v, g);
                g = g.sibling;
              }
              g = fa(y, v.mode, R), g.return = v, v = g;
            }
            return a(v);
          case ye:
            return ce = y._init, Be(v, g, ce(y._payload), R);
        }
        if (Ve(y)) return ee(v, g, y, R);
        if (A(y)) return ne(v, g, y, R);
        ql(v, y);
      }
      return typeof y == "string" && y !== "" || typeof y == "number" ? (y = "" + y, g !== null && g.tag === 6 ? (n(v, g.sibling), g = l(g, y), g.return = v, v = g) : (n(v, g), g = da(y, v.mode, R), g.return = v, v = g), a(v)) : n(v, g);
    }
    return Be;
  }
  var Sr = Ws(!0), Bs = Ws(!1), Jl = Cn(null), ei = null, jr = null, wo = null;
  function bo() {
    wo = jr = ei = null;
  }
  function So(e) {
    var t = Jl.current;
    Oe(Jl), e._currentValue = t;
  }
  function jo(e, t, n) {
    for (; e !== null; ) {
      var r = e.alternate;
      if ((e.childLanes & t) !== t ? (e.childLanes |= t, r !== null && (r.childLanes |= t)) : r !== null && (r.childLanes & t) !== t && (r.childLanes |= t), e === n) break;
      e = e.return;
    }
  }
  function Nr(e, t) {
    ei = e, wo = jr = null, e = e.dependencies, e !== null && e.firstContext !== null && ((e.lanes & t) !== 0 && (yt = !0), e.firstContext = null);
  }
  function Rt(e) {
    var t = e._currentValue;
    if (wo !== e) if (e = { context: e, memoizedValue: t, next: null }, jr === null) {
      if (ei === null) throw Error(u(308));
      jr = e, ei.dependencies = { lanes: 0, firstContext: e };
    } else jr = jr.next = e;
    return t;
  }
  var Kn = null;
  function No(e) {
    Kn === null ? Kn = [e] : Kn.push(e);
  }
  function Qs(e, t, n, r) {
    var l = t.interleaved;
    return l === null ? (n.next = n, No(t)) : (n.next = l.next, l.next = n), t.interleaved = n, fn(e, r);
  }
  function fn(e, t) {
    e.lanes |= t;
    var n = e.alternate;
    for (n !== null && (n.lanes |= t), n = e, e = e.return; e !== null; ) e.childLanes |= t, n = e.alternate, n !== null && (n.childLanes |= t), n = e, e = e.return;
    return n.tag === 3 ? n.stateNode : null;
  }
  var Mn = !1;
  function Co(e) {
    e.updateQueue = { baseState: e.memoizedState, firstBaseUpdate: null, lastBaseUpdate: null, shared: { pending: null, interleaved: null, lanes: 0 }, effects: null };
  }
  function Gs(e, t) {
    e = e.updateQueue, t.updateQueue === e && (t.updateQueue = { baseState: e.baseState, firstBaseUpdate: e.firstBaseUpdate, lastBaseUpdate: e.lastBaseUpdate, shared: e.shared, effects: e.effects });
  }
  function pn(e, t) {
    return { eventTime: e, lane: t, tag: 0, payload: null, callback: null, next: null };
  }
  function Tn(e, t, n) {
    var r = e.updateQueue;
    if (r === null) return null;
    if (r = r.shared, (Ce & 2) !== 0) {
      var l = r.pending;
      return l === null ? t.next = t : (t.next = l.next, l.next = t), r.pending = t, fn(e, n);
    }
    return l = r.interleaved, l === null ? (t.next = t, No(r)) : (t.next = l.next, l.next = t), r.interleaved = t, fn(e, n);
  }
  function ti(e, t, n) {
    if (t = t.updateQueue, t !== null && (t = t.shared, (n & 4194240) !== 0)) {
      var r = t.lanes;
      r &= e.pendingLanes, n |= r, t.lanes = n, Ai(e, n);
    }
  }
  function Zs(e, t) {
    var n = e.updateQueue, r = e.alternate;
    if (r !== null && (r = r.updateQueue, n === r)) {
      var l = null, i = null;
      if (n = n.firstBaseUpdate, n !== null) {
        do {
          var a = { eventTime: n.eventTime, lane: n.lane, tag: n.tag, payload: n.payload, callback: n.callback, next: null };
          i === null ? l = i = a : i = i.next = a, n = n.next;
        } while (n !== null);
        i === null ? l = i = t : i = i.next = t;
      } else l = i = t;
      n = { baseState: r.baseState, firstBaseUpdate: l, lastBaseUpdate: i, shared: r.shared, effects: r.effects }, e.updateQueue = n;
      return;
    }
    e = n.lastBaseUpdate, e === null ? n.firstBaseUpdate = t : e.next = t, n.lastBaseUpdate = t;
  }
  function ni(e, t, n, r) {
    var l = e.updateQueue;
    Mn = !1;
    var i = l.firstBaseUpdate, a = l.lastBaseUpdate, d = l.shared.pending;
    if (d !== null) {
      l.shared.pending = null;
      var p = d, b = p.next;
      p.next = null, a === null ? i = b : a.next = b, a = p;
      var C = e.alternate;
      C !== null && (C = C.updateQueue, d = C.lastBaseUpdate, d !== a && (d === null ? C.firstBaseUpdate = b : d.next = b, C.lastBaseUpdate = p));
    }
    if (i !== null) {
      var E = l.baseState;
      a = 0, C = b = p = null, d = i;
      do {
        var N = d.lane, Z = d.eventTime;
        if ((r & N) === N) {
          C !== null && (C = C.next = {
            eventTime: Z,
            lane: 0,
            tag: d.tag,
            payload: d.payload,
            callback: d.callback,
            next: null
          });
          e: {
            var ee = e, ne = d;
            switch (N = t, Z = n, ne.tag) {
              case 1:
                if (ee = ne.payload, typeof ee == "function") {
                  E = ee.call(Z, E, N);
                  break e;
                }
                E = ee;
                break e;
              case 3:
                ee.flags = ee.flags & -65537 | 128;
              case 0:
                if (ee = ne.payload, N = typeof ee == "function" ? ee.call(Z, E, N) : ee, N == null) break e;
                E = D({}, E, N);
                break e;
              case 2:
                Mn = !0;
            }
          }
          d.callback !== null && d.lane !== 0 && (e.flags |= 64, N = l.effects, N === null ? l.effects = [d] : N.push(d));
        } else Z = { eventTime: Z, lane: N, tag: d.tag, payload: d.payload, callback: d.callback, next: null }, C === null ? (b = C = Z, p = E) : C = C.next = Z, a |= N;
        if (d = d.next, d === null) {
          if (d = l.shared.pending, d === null) break;
          N = d, d = N.next, N.next = null, l.lastBaseUpdate = N, l.shared.pending = null;
        }
      } while (!0);
      if (C === null && (p = E), l.baseState = p, l.firstBaseUpdate = b, l.lastBaseUpdate = C, t = l.shared.interleaved, t !== null) {
        l = t;
        do
          a |= l.lane, l = l.next;
        while (l !== t);
      } else i === null && (l.shared.lanes = 0);
      er |= a, e.lanes = a, e.memoizedState = E;
    }
  }
  function Xs(e, t, n) {
    if (e = t.effects, t.effects = null, e !== null) for (t = 0; t < e.length; t++) {
      var r = e[t], l = r.callback;
      if (l !== null) {
        if (r.callback = null, r = n, typeof l != "function") throw Error(u(191, l));
        l.call(r);
      }
    }
  }
  var tl = {}, nn = Cn(tl), nl = Cn(tl), rl = Cn(tl);
  function qn(e) {
    if (e === tl) throw Error(u(174));
    return e;
  }
  function Eo(e, t) {
    switch (_e(rl, t), _e(nl, e), _e(nn, tl), e = t.nodeType, e) {
      case 9:
      case 11:
        t = (t = t.documentElement) ? t.namespaceURI : St(null, "");
        break;
      default:
        e = e === 8 ? t.parentNode : t, t = e.namespaceURI || null, e = e.tagName, t = St(t, e);
    }
    Oe(nn), _e(nn, t);
  }
  function Cr() {
    Oe(nn), Oe(nl), Oe(rl);
  }
  function Ys(e) {
    qn(rl.current);
    var t = qn(nn.current), n = St(t, e.type);
    t !== n && (_e(nl, e), _e(nn, n));
  }
  function zo(e) {
    nl.current === e && (Oe(nn), Oe(nl));
  }
  var Ae = Cn(0);
  function ri(e) {
    for (var t = e; t !== null; ) {
      if (t.tag === 13) {
        var n = t.memoizedState;
        if (n !== null && (n = n.dehydrated, n === null || n.data === "$?" || n.data === "$!")) return t;
      } else if (t.tag === 19 && t.memoizedProps.revealOrder !== void 0) {
        if ((t.flags & 128) !== 0) return t;
      } else if (t.child !== null) {
        t.child.return = t, t = t.child;
        continue;
      }
      if (t === e) break;
      for (; t.sibling === null; ) {
        if (t.return === null || t.return === e) return null;
        t = t.return;
      }
      t.sibling.return = t.return, t = t.sibling;
    }
    return null;
  }
  var Mo = [];
  function To() {
    for (var e = 0; e < Mo.length; e++) Mo[e]._workInProgressVersionPrimary = null;
    Mo.length = 0;
  }
  var li = xe.ReactCurrentDispatcher, Po = xe.ReactCurrentBatchConfig, Jn = 0, Fe = null, Ke = null, tt = null, ii = !1, ll = !1, il = 0, of = 0;
  function ct() {
    throw Error(u(321));
  }
  function _o(e, t) {
    if (t === null) return !1;
    for (var n = 0; n < t.length && n < e.length; n++) if (!Vt(e[n], t[n])) return !1;
    return !0;
  }
  function Ro(e, t, n, r, l, i) {
    if (Jn = i, Fe = t, t.memoizedState = null, t.updateQueue = null, t.lanes = 0, li.current = e === null || e.memoizedState === null ? cf : df, e = n(r, l), ll) {
      i = 0;
      do {
        if (ll = !1, il = 0, 25 <= i) throw Error(u(301));
        i += 1, tt = Ke = null, t.updateQueue = null, li.current = ff, e = n(r, l);
      } while (ll);
    }
    if (li.current = si, t = Ke !== null && Ke.next !== null, Jn = 0, tt = Ke = Fe = null, ii = !1, t) throw Error(u(300));
    return e;
  }
  function Do() {
    var e = il !== 0;
    return il = 0, e;
  }
  function rn() {
    var e = { memoizedState: null, baseState: null, baseQueue: null, queue: null, next: null };
    return tt === null ? Fe.memoizedState = tt = e : tt = tt.next = e, tt;
  }
  function Dt() {
    if (Ke === null) {
      var e = Fe.alternate;
      e = e !== null ? e.memoizedState : null;
    } else e = Ke.next;
    var t = tt === null ? Fe.memoizedState : tt.next;
    if (t !== null) tt = t, Ke = e;
    else {
      if (e === null) throw Error(u(310));
      Ke = e, e = { memoizedState: Ke.memoizedState, baseState: Ke.baseState, baseQueue: Ke.baseQueue, queue: Ke.queue, next: null }, tt === null ? Fe.memoizedState = tt = e : tt = tt.next = e;
    }
    return tt;
  }
  function ol(e, t) {
    return typeof t == "function" ? t(e) : t;
  }
  function Lo(e) {
    var t = Dt(), n = t.queue;
    if (n === null) throw Error(u(311));
    n.lastRenderedReducer = e;
    var r = Ke, l = r.baseQueue, i = n.pending;
    if (i !== null) {
      if (l !== null) {
        var a = l.next;
        l.next = i.next, i.next = a;
      }
      r.baseQueue = l = i, n.pending = null;
    }
    if (l !== null) {
      i = l.next, r = r.baseState;
      var d = a = null, p = null, b = i;
      do {
        var C = b.lane;
        if ((Jn & C) === C) p !== null && (p = p.next = { lane: 0, action: b.action, hasEagerState: b.hasEagerState, eagerState: b.eagerState, next: null }), r = b.hasEagerState ? b.eagerState : e(r, b.action);
        else {
          var E = {
            lane: C,
            action: b.action,
            hasEagerState: b.hasEagerState,
            eagerState: b.eagerState,
            next: null
          };
          p === null ? (d = p = E, a = r) : p = p.next = E, Fe.lanes |= C, er |= C;
        }
        b = b.next;
      } while (b !== null && b !== i);
      p === null ? a = r : p.next = d, Vt(r, t.memoizedState) || (yt = !0), t.memoizedState = r, t.baseState = a, t.baseQueue = p, n.lastRenderedState = r;
    }
    if (e = n.interleaved, e !== null) {
      l = e;
      do
        i = l.lane, Fe.lanes |= i, er |= i, l = l.next;
      while (l !== e);
    } else l === null && (n.lanes = 0);
    return [t.memoizedState, n.dispatch];
  }
  function $o(e) {
    var t = Dt(), n = t.queue;
    if (n === null) throw Error(u(311));
    n.lastRenderedReducer = e;
    var r = n.dispatch, l = n.pending, i = t.memoizedState;
    if (l !== null) {
      n.pending = null;
      var a = l = l.next;
      do
        i = e(i, a.action), a = a.next;
      while (a !== l);
      Vt(i, t.memoizedState) || (yt = !0), t.memoizedState = i, t.baseQueue === null && (t.baseState = i), n.lastRenderedState = i;
    }
    return [i, r];
  }
  function Ks() {
  }
  function qs(e, t) {
    var n = Fe, r = Dt(), l = t(), i = !Vt(r.memoizedState, l);
    if (i && (r.memoizedState = l, yt = !0), r = r.queue, Oo(tu.bind(null, n, r, e), [e]), r.getSnapshot !== t || i || tt !== null && tt.memoizedState.tag & 1) {
      if (n.flags |= 2048, al(9, eu.bind(null, n, r, l, t), void 0, null), nt === null) throw Error(u(349));
      (Jn & 30) !== 0 || Js(n, t, l);
    }
    return l;
  }
  function Js(e, t, n) {
    e.flags |= 16384, e = { getSnapshot: t, value: n }, t = Fe.updateQueue, t === null ? (t = { lastEffect: null, stores: null }, Fe.updateQueue = t, t.stores = [e]) : (n = t.stores, n === null ? t.stores = [e] : n.push(e));
  }
  function eu(e, t, n, r) {
    t.value = n, t.getSnapshot = r, nu(t) && ru(e);
  }
  function tu(e, t, n) {
    return n(function() {
      nu(t) && ru(e);
    });
  }
  function nu(e) {
    var t = e.getSnapshot;
    e = e.value;
    try {
      var n = t();
      return !Vt(e, n);
    } catch {
      return !0;
    }
  }
  function ru(e) {
    var t = fn(e, 1);
    t !== null && Zt(t, e, 1, -1);
  }
  function lu(e) {
    var t = rn();
    return typeof e == "function" && (e = e()), t.memoizedState = t.baseState = e, e = { pending: null, interleaved: null, lanes: 0, dispatch: null, lastRenderedReducer: ol, lastRenderedState: e }, t.queue = e, e = e.dispatch = uf.bind(null, Fe, e), [t.memoizedState, e];
  }
  function al(e, t, n, r) {
    return e = { tag: e, create: t, destroy: n, deps: r, next: null }, t = Fe.updateQueue, t === null ? (t = { lastEffect: null, stores: null }, Fe.updateQueue = t, t.lastEffect = e.next = e) : (n = t.lastEffect, n === null ? t.lastEffect = e.next = e : (r = n.next, n.next = e, e.next = r, t.lastEffect = e)), e;
  }
  function iu() {
    return Dt().memoizedState;
  }
  function oi(e, t, n, r) {
    var l = rn();
    Fe.flags |= e, l.memoizedState = al(1 | t, n, void 0, r === void 0 ? null : r);
  }
  function ai(e, t, n, r) {
    var l = Dt();
    r = r === void 0 ? null : r;
    var i = void 0;
    if (Ke !== null) {
      var a = Ke.memoizedState;
      if (i = a.destroy, r !== null && _o(r, a.deps)) {
        l.memoizedState = al(t, n, i, r);
        return;
      }
    }
    Fe.flags |= e, l.memoizedState = al(1 | t, n, i, r);
  }
  function ou(e, t) {
    return oi(8390656, 8, e, t);
  }
  function Oo(e, t) {
    return ai(2048, 8, e, t);
  }
  function au(e, t) {
    return ai(4, 2, e, t);
  }
  function su(e, t) {
    return ai(4, 4, e, t);
  }
  function uu(e, t) {
    if (typeof t == "function") return e = e(), t(e), function() {
      t(null);
    };
    if (t != null) return e = e(), t.current = e, function() {
      t.current = null;
    };
  }
  function cu(e, t, n) {
    return n = n != null ? n.concat([e]) : null, ai(4, 4, uu.bind(null, t, e), n);
  }
  function Io() {
  }
  function du(e, t) {
    var n = Dt();
    t = t === void 0 ? null : t;
    var r = n.memoizedState;
    return r !== null && t !== null && _o(t, r[1]) ? r[0] : (n.memoizedState = [e, t], e);
  }
  function fu(e, t) {
    var n = Dt();
    t = t === void 0 ? null : t;
    var r = n.memoizedState;
    return r !== null && t !== null && _o(t, r[1]) ? r[0] : (e = e(), n.memoizedState = [e, t], e);
  }
  function pu(e, t, n) {
    return (Jn & 21) === 0 ? (e.baseState && (e.baseState = !1, yt = !0), e.memoizedState = n) : (Vt(n, t) || (n = Va(), Fe.lanes |= n, er |= n, e.baseState = !0), t);
  }
  function af(e, t) {
    var n = Pe;
    Pe = n !== 0 && 4 > n ? n : 4, e(!0);
    var r = Po.transition;
    Po.transition = {};
    try {
      e(!1), t();
    } finally {
      Pe = n, Po.transition = r;
    }
  }
  function mu() {
    return Dt().memoizedState;
  }
  function sf(e, t, n) {
    var r = Dn(e);
    if (n = { lane: r, action: n, hasEagerState: !1, eagerState: null, next: null }, hu(e)) gu(t, n);
    else if (n = Qs(e, t, n, r), n !== null) {
      var l = mt();
      Zt(n, e, r, l), vu(n, t, r);
    }
  }
  function uf(e, t, n) {
    var r = Dn(e), l = { lane: r, action: n, hasEagerState: !1, eagerState: null, next: null };
    if (hu(e)) gu(t, l);
    else {
      var i = e.alternate;
      if (e.lanes === 0 && (i === null || i.lanes === 0) && (i = t.lastRenderedReducer, i !== null)) try {
        var a = t.lastRenderedState, d = i(a, n);
        if (l.hasEagerState = !0, l.eagerState = d, Vt(d, a)) {
          var p = t.interleaved;
          p === null ? (l.next = l, No(t)) : (l.next = p.next, p.next = l), t.interleaved = l;
          return;
        }
      } catch {
      } finally {
      }
      n = Qs(e, t, l, r), n !== null && (l = mt(), Zt(n, e, r, l), vu(n, t, r));
    }
  }
  function hu(e) {
    var t = e.alternate;
    return e === Fe || t !== null && t === Fe;
  }
  function gu(e, t) {
    ll = ii = !0;
    var n = e.pending;
    n === null ? t.next = t : (t.next = n.next, n.next = t), e.pending = t;
  }
  function vu(e, t, n) {
    if ((n & 4194240) !== 0) {
      var r = t.lanes;
      r &= e.pendingLanes, n |= r, t.lanes = n, Ai(e, n);
    }
  }
  var si = { readContext: Rt, useCallback: ct, useContext: ct, useEffect: ct, useImperativeHandle: ct, useInsertionEffect: ct, useLayoutEffect: ct, useMemo: ct, useReducer: ct, useRef: ct, useState: ct, useDebugValue: ct, useDeferredValue: ct, useTransition: ct, useMutableSource: ct, useSyncExternalStore: ct, useId: ct, unstable_isNewReconciler: !1 }, cf = { readContext: Rt, useCallback: function(e, t) {
    return rn().memoizedState = [e, t === void 0 ? null : t], e;
  }, useContext: Rt, useEffect: ou, useImperativeHandle: function(e, t, n) {
    return n = n != null ? n.concat([e]) : null, oi(
      4194308,
      4,
      uu.bind(null, t, e),
      n
    );
  }, useLayoutEffect: function(e, t) {
    return oi(4194308, 4, e, t);
  }, useInsertionEffect: function(e, t) {
    return oi(4, 2, e, t);
  }, useMemo: function(e, t) {
    var n = rn();
    return t = t === void 0 ? null : t, e = e(), n.memoizedState = [e, t], e;
  }, useReducer: function(e, t, n) {
    var r = rn();
    return t = n !== void 0 ? n(t) : t, r.memoizedState = r.baseState = t, e = { pending: null, interleaved: null, lanes: 0, dispatch: null, lastRenderedReducer: e, lastRenderedState: t }, r.queue = e, e = e.dispatch = sf.bind(null, Fe, e), [r.memoizedState, e];
  }, useRef: function(e) {
    var t = rn();
    return e = { current: e }, t.memoizedState = e;
  }, useState: lu, useDebugValue: Io, useDeferredValue: function(e) {
    return rn().memoizedState = e;
  }, useTransition: function() {
    var e = lu(!1), t = e[0];
    return e = af.bind(null, e[1]), rn().memoizedState = e, [t, e];
  }, useMutableSource: function() {
  }, useSyncExternalStore: function(e, t, n) {
    var r = Fe, l = rn();
    if (Ie) {
      if (n === void 0) throw Error(u(407));
      n = n();
    } else {
      if (n = t(), nt === null) throw Error(u(349));
      (Jn & 30) !== 0 || Js(r, t, n);
    }
    l.memoizedState = n;
    var i = { value: n, getSnapshot: t };
    return l.queue = i, ou(tu.bind(
      null,
      r,
      i,
      e
    ), [e]), r.flags |= 2048, al(9, eu.bind(null, r, i, n, t), void 0, null), n;
  }, useId: function() {
    var e = rn(), t = nt.identifierPrefix;
    if (Ie) {
      var n = dn, r = cn;
      n = (r & ~(1 << 32 - Ht(r) - 1)).toString(32) + n, t = ":" + t + "R" + n, n = il++, 0 < n && (t += "H" + n.toString(32)), t += ":";
    } else n = of++, t = ":" + t + "r" + n.toString(32) + ":";
    return e.memoizedState = t;
  }, unstable_isNewReconciler: !1 }, df = {
    readContext: Rt,
    useCallback: du,
    useContext: Rt,
    useEffect: Oo,
    useImperativeHandle: cu,
    useInsertionEffect: au,
    useLayoutEffect: su,
    useMemo: fu,
    useReducer: Lo,
    useRef: iu,
    useState: function() {
      return Lo(ol);
    },
    useDebugValue: Io,
    useDeferredValue: function(e) {
      var t = Dt();
      return pu(t, Ke.memoizedState, e);
    },
    useTransition: function() {
      var e = Lo(ol)[0], t = Dt().memoizedState;
      return [e, t];
    },
    useMutableSource: Ks,
    useSyncExternalStore: qs,
    useId: mu,
    unstable_isNewReconciler: !1
  }, ff = { readContext: Rt, useCallback: du, useContext: Rt, useEffect: Oo, useImperativeHandle: cu, useInsertionEffect: au, useLayoutEffect: su, useMemo: fu, useReducer: $o, useRef: iu, useState: function() {
    return $o(ol);
  }, useDebugValue: Io, useDeferredValue: function(e) {
    var t = Dt();
    return Ke === null ? t.memoizedState = e : pu(t, Ke.memoizedState, e);
  }, useTransition: function() {
    var e = $o(ol)[0], t = Dt().memoizedState;
    return [e, t];
  }, useMutableSource: Ks, useSyncExternalStore: qs, useId: mu, unstable_isNewReconciler: !1 };
  function Bt(e, t) {
    if (e && e.defaultProps) {
      t = D({}, t), e = e.defaultProps;
      for (var n in e) t[n] === void 0 && (t[n] = e[n]);
      return t;
    }
    return t;
  }
  function Ao(e, t, n, r) {
    t = e.memoizedState, n = n(r, t), n = n == null ? t : D({}, t, n), e.memoizedState = n, e.lanes === 0 && (e.updateQueue.baseState = n);
  }
  var ui = { isMounted: function(e) {
    return (e = e._reactInternals) ? h(e) === e : !1;
  }, enqueueSetState: function(e, t, n) {
    e = e._reactInternals;
    var r = mt(), l = Dn(e), i = pn(r, l);
    i.payload = t, n != null && (i.callback = n), t = Tn(e, i, l), t !== null && (Zt(t, e, l, r), ti(t, e, l));
  }, enqueueReplaceState: function(e, t, n) {
    e = e._reactInternals;
    var r = mt(), l = Dn(e), i = pn(r, l);
    i.tag = 1, i.payload = t, n != null && (i.callback = n), t = Tn(e, i, l), t !== null && (Zt(t, e, l, r), ti(t, e, l));
  }, enqueueForceUpdate: function(e, t) {
    e = e._reactInternals;
    var n = mt(), r = Dn(e), l = pn(n, r);
    l.tag = 2, t != null && (l.callback = t), t = Tn(e, l, r), t !== null && (Zt(t, e, r, n), ti(t, e, r));
  } };
  function xu(e, t, n, r, l, i, a) {
    return e = e.stateNode, typeof e.shouldComponentUpdate == "function" ? e.shouldComponentUpdate(r, i, a) : t.prototype && t.prototype.isPureReactComponent ? !Gr(n, r) || !Gr(l, i) : !0;
  }
  function yu(e, t, n) {
    var r = !1, l = En, i = t.contextType;
    return typeof i == "object" && i !== null ? i = Rt(i) : (l = xt(t) ? Zn : ut.current, r = t.contextTypes, i = (r = r != null) ? yr(e, l) : En), t = new t(n, i), e.memoizedState = t.state !== null && t.state !== void 0 ? t.state : null, t.updater = ui, e.stateNode = t, t._reactInternals = e, r && (e = e.stateNode, e.__reactInternalMemoizedUnmaskedChildContext = l, e.__reactInternalMemoizedMaskedChildContext = i), t;
  }
  function ku(e, t, n, r) {
    e = t.state, typeof t.componentWillReceiveProps == "function" && t.componentWillReceiveProps(n, r), typeof t.UNSAFE_componentWillReceiveProps == "function" && t.UNSAFE_componentWillReceiveProps(n, r), t.state !== e && ui.enqueueReplaceState(t, t.state, null);
  }
  function Fo(e, t, n, r) {
    var l = e.stateNode;
    l.props = n, l.state = e.memoizedState, l.refs = {}, Co(e);
    var i = t.contextType;
    typeof i == "object" && i !== null ? l.context = Rt(i) : (i = xt(t) ? Zn : ut.current, l.context = yr(e, i)), l.state = e.memoizedState, i = t.getDerivedStateFromProps, typeof i == "function" && (Ao(e, t, i, n), l.state = e.memoizedState), typeof t.getDerivedStateFromProps == "function" || typeof l.getSnapshotBeforeUpdate == "function" || typeof l.UNSAFE_componentWillMount != "function" && typeof l.componentWillMount != "function" || (t = l.state, typeof l.componentWillMount == "function" && l.componentWillMount(), typeof l.UNSAFE_componentWillMount == "function" && l.UNSAFE_componentWillMount(), t !== l.state && ui.enqueueReplaceState(l, l.state, null), ni(e, n, l, r), l.state = e.memoizedState), typeof l.componentDidMount == "function" && (e.flags |= 4194308);
  }
  function Er(e, t) {
    try {
      var n = "", r = t;
      do
        n += O(r), r = r.return;
      while (r);
      var l = n;
    } catch (i) {
      l = `
Error generating stack: ` + i.message + `
` + i.stack;
    }
    return { value: e, source: t, stack: l, digest: null };
  }
  function Uo(e, t, n) {
    return { value: e, source: null, stack: n ?? null, digest: t ?? null };
  }
  function Ho(e, t) {
    try {
      console.error(t.value);
    } catch (n) {
      setTimeout(function() {
        throw n;
      });
    }
  }
  var pf = typeof WeakMap == "function" ? WeakMap : Map;
  function wu(e, t, n) {
    n = pn(-1, n), n.tag = 3, n.payload = { element: null };
    var r = t.value;
    return n.callback = function() {
      gi || (gi = !0, ra = r), Ho(e, t);
    }, n;
  }
  function bu(e, t, n) {
    n = pn(-1, n), n.tag = 3;
    var r = e.type.getDerivedStateFromError;
    if (typeof r == "function") {
      var l = t.value;
      n.payload = function() {
        return r(l);
      }, n.callback = function() {
        Ho(e, t);
      };
    }
    var i = e.stateNode;
    return i !== null && typeof i.componentDidCatch == "function" && (n.callback = function() {
      Ho(e, t), typeof r != "function" && (_n === null ? _n = /* @__PURE__ */ new Set([this]) : _n.add(this));
      var a = t.stack;
      this.componentDidCatch(t.value, { componentStack: a !== null ? a : "" });
    }), n;
  }
  function Su(e, t, n) {
    var r = e.pingCache;
    if (r === null) {
      r = e.pingCache = new pf();
      var l = /* @__PURE__ */ new Set();
      r.set(t, l);
    } else l = r.get(t), l === void 0 && (l = /* @__PURE__ */ new Set(), r.set(t, l));
    l.has(n) || (l.add(n), e = Ef.bind(null, e, t, n), t.then(e, e));
  }
  function ju(e) {
    do {
      var t;
      if ((t = e.tag === 13) && (t = e.memoizedState, t = t !== null ? t.dehydrated !== null : !0), t) return e;
      e = e.return;
    } while (e !== null);
    return null;
  }
  function Nu(e, t, n, r, l) {
    return (e.mode & 1) === 0 ? (e === t ? e.flags |= 65536 : (e.flags |= 128, n.flags |= 131072, n.flags &= -52805, n.tag === 1 && (n.alternate === null ? n.tag = 17 : (t = pn(-1, 1), t.tag = 2, Tn(n, t, 1))), n.lanes |= 1), e) : (e.flags |= 65536, e.lanes = l, e);
  }
  var mf = xe.ReactCurrentOwner, yt = !1;
  function pt(e, t, n, r) {
    t.child = e === null ? Bs(t, null, n, r) : Sr(t, e.child, n, r);
  }
  function Cu(e, t, n, r, l) {
    n = n.render;
    var i = t.ref;
    return Nr(t, l), r = Ro(e, t, n, r, i, l), n = Do(), e !== null && !yt ? (t.updateQueue = e.updateQueue, t.flags &= -2053, e.lanes &= ~l, mn(e, t, l)) : (Ie && n && go(t), t.flags |= 1, pt(e, t, r, l), t.child);
  }
  function Eu(e, t, n, r, l) {
    if (e === null) {
      var i = n.type;
      return typeof i == "function" && !ca(i) && i.defaultProps === void 0 && n.compare === null && n.defaultProps === void 0 ? (t.tag = 15, t.type = i, zu(e, t, i, r, l)) : (e = bi(n.type, null, r, t, t.mode, l), e.ref = t.ref, e.return = t, t.child = e);
    }
    if (i = e.child, (e.lanes & l) === 0) {
      var a = i.memoizedProps;
      if (n = n.compare, n = n !== null ? n : Gr, n(a, r) && e.ref === t.ref) return mn(e, t, l);
    }
    return t.flags |= 1, e = $n(i, r), e.ref = t.ref, e.return = t, t.child = e;
  }
  function zu(e, t, n, r, l) {
    if (e !== null) {
      var i = e.memoizedProps;
      if (Gr(i, r) && e.ref === t.ref) if (yt = !1, t.pendingProps = r = i, (e.lanes & l) !== 0) (e.flags & 131072) !== 0 && (yt = !0);
      else return t.lanes = e.lanes, mn(e, t, l);
    }
    return Vo(e, t, n, r, l);
  }
  function Mu(e, t, n) {
    var r = t.pendingProps, l = r.children, i = e !== null ? e.memoizedState : null;
    if (r.mode === "hidden") if ((t.mode & 1) === 0) t.memoizedState = { baseLanes: 0, cachePool: null, transitions: null }, _e(Mr, Et), Et |= n;
    else {
      if ((n & 1073741824) === 0) return e = i !== null ? i.baseLanes | n : n, t.lanes = t.childLanes = 1073741824, t.memoizedState = { baseLanes: e, cachePool: null, transitions: null }, t.updateQueue = null, _e(Mr, Et), Et |= e, null;
      t.memoizedState = { baseLanes: 0, cachePool: null, transitions: null }, r = i !== null ? i.baseLanes : n, _e(Mr, Et), Et |= r;
    }
    else i !== null ? (r = i.baseLanes | n, t.memoizedState = null) : r = n, _e(Mr, Et), Et |= r;
    return pt(e, t, l, n), t.child;
  }
  function Tu(e, t) {
    var n = t.ref;
    (e === null && n !== null || e !== null && e.ref !== n) && (t.flags |= 512, t.flags |= 2097152);
  }
  function Vo(e, t, n, r, l) {
    var i = xt(n) ? Zn : ut.current;
    return i = yr(t, i), Nr(t, l), n = Ro(e, t, n, r, i, l), r = Do(), e !== null && !yt ? (t.updateQueue = e.updateQueue, t.flags &= -2053, e.lanes &= ~l, mn(e, t, l)) : (Ie && r && go(t), t.flags |= 1, pt(e, t, n, l), t.child);
  }
  function Pu(e, t, n, r, l) {
    if (xt(n)) {
      var i = !0;
      Gl(t);
    } else i = !1;
    if (Nr(t, l), t.stateNode === null) di(e, t), yu(t, n, r), Fo(t, n, r, l), r = !0;
    else if (e === null) {
      var a = t.stateNode, d = t.memoizedProps;
      a.props = d;
      var p = a.context, b = n.contextType;
      typeof b == "object" && b !== null ? b = Rt(b) : (b = xt(n) ? Zn : ut.current, b = yr(t, b));
      var C = n.getDerivedStateFromProps, E = typeof C == "function" || typeof a.getSnapshotBeforeUpdate == "function";
      E || typeof a.UNSAFE_componentWillReceiveProps != "function" && typeof a.componentWillReceiveProps != "function" || (d !== r || p !== b) && ku(t, a, r, b), Mn = !1;
      var N = t.memoizedState;
      a.state = N, ni(t, r, a, l), p = t.memoizedState, d !== r || N !== p || vt.current || Mn ? (typeof C == "function" && (Ao(t, n, C, r), p = t.memoizedState), (d = Mn || xu(t, n, d, r, N, p, b)) ? (E || typeof a.UNSAFE_componentWillMount != "function" && typeof a.componentWillMount != "function" || (typeof a.componentWillMount == "function" && a.componentWillMount(), typeof a.UNSAFE_componentWillMount == "function" && a.UNSAFE_componentWillMount()), typeof a.componentDidMount == "function" && (t.flags |= 4194308)) : (typeof a.componentDidMount == "function" && (t.flags |= 4194308), t.memoizedProps = r, t.memoizedState = p), a.props = r, a.state = p, a.context = b, r = d) : (typeof a.componentDidMount == "function" && (t.flags |= 4194308), r = !1);
    } else {
      a = t.stateNode, Gs(e, t), d = t.memoizedProps, b = t.type === t.elementType ? d : Bt(t.type, d), a.props = b, E = t.pendingProps, N = a.context, p = n.contextType, typeof p == "object" && p !== null ? p = Rt(p) : (p = xt(n) ? Zn : ut.current, p = yr(t, p));
      var Z = n.getDerivedStateFromProps;
      (C = typeof Z == "function" || typeof a.getSnapshotBeforeUpdate == "function") || typeof a.UNSAFE_componentWillReceiveProps != "function" && typeof a.componentWillReceiveProps != "function" || (d !== E || N !== p) && ku(t, a, r, p), Mn = !1, N = t.memoizedState, a.state = N, ni(t, r, a, l);
      var ee = t.memoizedState;
      d !== E || N !== ee || vt.current || Mn ? (typeof Z == "function" && (Ao(t, n, Z, r), ee = t.memoizedState), (b = Mn || xu(t, n, b, r, N, ee, p) || !1) ? (C || typeof a.UNSAFE_componentWillUpdate != "function" && typeof a.componentWillUpdate != "function" || (typeof a.componentWillUpdate == "function" && a.componentWillUpdate(r, ee, p), typeof a.UNSAFE_componentWillUpdate == "function" && a.UNSAFE_componentWillUpdate(r, ee, p)), typeof a.componentDidUpdate == "function" && (t.flags |= 4), typeof a.getSnapshotBeforeUpdate == "function" && (t.flags |= 1024)) : (typeof a.componentDidUpdate != "function" || d === e.memoizedProps && N === e.memoizedState || (t.flags |= 4), typeof a.getSnapshotBeforeUpdate != "function" || d === e.memoizedProps && N === e.memoizedState || (t.flags |= 1024), t.memoizedProps = r, t.memoizedState = ee), a.props = r, a.state = ee, a.context = p, r = b) : (typeof a.componentDidUpdate != "function" || d === e.memoizedProps && N === e.memoizedState || (t.flags |= 4), typeof a.getSnapshotBeforeUpdate != "function" || d === e.memoizedProps && N === e.memoizedState || (t.flags |= 1024), r = !1);
    }
    return Wo(e, t, n, r, i, l);
  }
  function Wo(e, t, n, r, l, i) {
    Tu(e, t);
    var a = (t.flags & 128) !== 0;
    if (!r && !a) return l && $s(t, n, !1), mn(e, t, i);
    r = t.stateNode, mf.current = t;
    var d = a && typeof n.getDerivedStateFromError != "function" ? null : r.render();
    return t.flags |= 1, e !== null && a ? (t.child = Sr(t, e.child, null, i), t.child = Sr(t, null, d, i)) : pt(e, t, d, i), t.memoizedState = r.state, l && $s(t, n, !0), t.child;
  }
  function _u(e) {
    var t = e.stateNode;
    t.pendingContext ? Ds(e, t.pendingContext, t.pendingContext !== t.context) : t.context && Ds(e, t.context, !1), Eo(e, t.containerInfo);
  }
  function Ru(e, t, n, r, l) {
    return br(), ko(l), t.flags |= 256, pt(e, t, n, r), t.child;
  }
  var Bo = { dehydrated: null, treeContext: null, retryLane: 0 };
  function Qo(e) {
    return { baseLanes: e, cachePool: null, transitions: null };
  }
  function Du(e, t, n) {
    var r = t.pendingProps, l = Ae.current, i = !1, a = (t.flags & 128) !== 0, d;
    if ((d = a) || (d = e !== null && e.memoizedState === null ? !1 : (l & 2) !== 0), d ? (i = !0, t.flags &= -129) : (e === null || e.memoizedState !== null) && (l |= 1), _e(Ae, l & 1), e === null)
      return yo(t), e = t.memoizedState, e !== null && (e = e.dehydrated, e !== null) ? ((t.mode & 1) === 0 ? t.lanes = 1 : e.data === "$!" ? t.lanes = 8 : t.lanes = 1073741824, null) : (a = r.children, e = r.fallback, i ? (r = t.mode, i = t.child, a = { mode: "hidden", children: a }, (r & 1) === 0 && i !== null ? (i.childLanes = 0, i.pendingProps = a) : i = Si(a, r, 0, null), e = lr(e, r, n, null), i.return = t, e.return = t, i.sibling = e, t.child = i, t.child.memoizedState = Qo(n), t.memoizedState = Bo, e) : Go(t, a));
    if (l = e.memoizedState, l !== null && (d = l.dehydrated, d !== null)) return hf(e, t, a, r, d, l, n);
    if (i) {
      i = r.fallback, a = t.mode, l = e.child, d = l.sibling;
      var p = { mode: "hidden", children: r.children };
      return (a & 1) === 0 && t.child !== l ? (r = t.child, r.childLanes = 0, r.pendingProps = p, t.deletions = null) : (r = $n(l, p), r.subtreeFlags = l.subtreeFlags & 14680064), d !== null ? i = $n(d, i) : (i = lr(i, a, n, null), i.flags |= 2), i.return = t, r.return = t, r.sibling = i, t.child = r, r = i, i = t.child, a = e.child.memoizedState, a = a === null ? Qo(n) : { baseLanes: a.baseLanes | n, cachePool: null, transitions: a.transitions }, i.memoizedState = a, i.childLanes = e.childLanes & ~n, t.memoizedState = Bo, r;
    }
    return i = e.child, e = i.sibling, r = $n(i, { mode: "visible", children: r.children }), (t.mode & 1) === 0 && (r.lanes = n), r.return = t, r.sibling = null, e !== null && (n = t.deletions, n === null ? (t.deletions = [e], t.flags |= 16) : n.push(e)), t.child = r, t.memoizedState = null, r;
  }
  function Go(e, t) {
    return t = Si({ mode: "visible", children: t }, e.mode, 0, null), t.return = e, e.child = t;
  }
  function ci(e, t, n, r) {
    return r !== null && ko(r), Sr(t, e.child, null, n), e = Go(t, t.pendingProps.children), e.flags |= 2, t.memoizedState = null, e;
  }
  function hf(e, t, n, r, l, i, a) {
    if (n)
      return t.flags & 256 ? (t.flags &= -257, r = Uo(Error(u(422))), ci(e, t, a, r)) : t.memoizedState !== null ? (t.child = e.child, t.flags |= 128, null) : (i = r.fallback, l = t.mode, r = Si({ mode: "visible", children: r.children }, l, 0, null), i = lr(i, l, a, null), i.flags |= 2, r.return = t, i.return = t, r.sibling = i, t.child = r, (t.mode & 1) !== 0 && Sr(t, e.child, null, a), t.child.memoizedState = Qo(a), t.memoizedState = Bo, i);
    if ((t.mode & 1) === 0) return ci(e, t, a, null);
    if (l.data === "$!") {
      if (r = l.nextSibling && l.nextSibling.dataset, r) var d = r.dgst;
      return r = d, i = Error(u(419)), r = Uo(i, r, void 0), ci(e, t, a, r);
    }
    if (d = (a & e.childLanes) !== 0, yt || d) {
      if (r = nt, r !== null) {
        switch (a & -a) {
          case 4:
            l = 2;
            break;
          case 16:
            l = 8;
            break;
          case 64:
          case 128:
          case 256:
          case 512:
          case 1024:
          case 2048:
          case 4096:
          case 8192:
          case 16384:
          case 32768:
          case 65536:
          case 131072:
          case 262144:
          case 524288:
          case 1048576:
          case 2097152:
          case 4194304:
          case 8388608:
          case 16777216:
          case 33554432:
          case 67108864:
            l = 32;
            break;
          case 536870912:
            l = 268435456;
            break;
          default:
            l = 0;
        }
        l = (l & (r.suspendedLanes | a)) !== 0 ? 0 : l, l !== 0 && l !== i.retryLane && (i.retryLane = l, fn(e, l), Zt(r, e, l, -1));
      }
      return ua(), r = Uo(Error(u(421))), ci(e, t, a, r);
    }
    return l.data === "$?" ? (t.flags |= 128, t.child = e.child, t = zf.bind(null, e), l._reactRetry = t, null) : (e = i.treeContext, Ct = Nn(l.nextSibling), Nt = t, Ie = !0, Wt = null, e !== null && (Pt[_t++] = cn, Pt[_t++] = dn, Pt[_t++] = Xn, cn = e.id, dn = e.overflow, Xn = t), t = Go(t, r.children), t.flags |= 4096, t);
  }
  function Lu(e, t, n) {
    e.lanes |= t;
    var r = e.alternate;
    r !== null && (r.lanes |= t), jo(e.return, t, n);
  }
  function Zo(e, t, n, r, l) {
    var i = e.memoizedState;
    i === null ? e.memoizedState = { isBackwards: t, rendering: null, renderingStartTime: 0, last: r, tail: n, tailMode: l } : (i.isBackwards = t, i.rendering = null, i.renderingStartTime = 0, i.last = r, i.tail = n, i.tailMode = l);
  }
  function $u(e, t, n) {
    var r = t.pendingProps, l = r.revealOrder, i = r.tail;
    if (pt(e, t, r.children, n), r = Ae.current, (r & 2) !== 0) r = r & 1 | 2, t.flags |= 128;
    else {
      if (e !== null && (e.flags & 128) !== 0) e: for (e = t.child; e !== null; ) {
        if (e.tag === 13) e.memoizedState !== null && Lu(e, n, t);
        else if (e.tag === 19) Lu(e, n, t);
        else if (e.child !== null) {
          e.child.return = e, e = e.child;
          continue;
        }
        if (e === t) break e;
        for (; e.sibling === null; ) {
          if (e.return === null || e.return === t) break e;
          e = e.return;
        }
        e.sibling.return = e.return, e = e.sibling;
      }
      r &= 1;
    }
    if (_e(Ae, r), (t.mode & 1) === 0) t.memoizedState = null;
    else switch (l) {
      case "forwards":
        for (n = t.child, l = null; n !== null; ) e = n.alternate, e !== null && ri(e) === null && (l = n), n = n.sibling;
        n = l, n === null ? (l = t.child, t.child = null) : (l = n.sibling, n.sibling = null), Zo(t, !1, l, n, i);
        break;
      case "backwards":
        for (n = null, l = t.child, t.child = null; l !== null; ) {
          if (e = l.alternate, e !== null && ri(e) === null) {
            t.child = l;
            break;
          }
          e = l.sibling, l.sibling = n, n = l, l = e;
        }
        Zo(t, !0, n, null, i);
        break;
      case "together":
        Zo(t, !1, null, null, void 0);
        break;
      default:
        t.memoizedState = null;
    }
    return t.child;
  }
  function di(e, t) {
    (t.mode & 1) === 0 && e !== null && (e.alternate = null, t.alternate = null, t.flags |= 2);
  }
  function mn(e, t, n) {
    if (e !== null && (t.dependencies = e.dependencies), er |= t.lanes, (n & t.childLanes) === 0) return null;
    if (e !== null && t.child !== e.child) throw Error(u(153));
    if (t.child !== null) {
      for (e = t.child, n = $n(e, e.pendingProps), t.child = n, n.return = t; e.sibling !== null; ) e = e.sibling, n = n.sibling = $n(e, e.pendingProps), n.return = t;
      n.sibling = null;
    }
    return t.child;
  }
  function gf(e, t, n) {
    switch (t.tag) {
      case 3:
        _u(t), br();
        break;
      case 5:
        Ys(t);
        break;
      case 1:
        xt(t.type) && Gl(t);
        break;
      case 4:
        Eo(t, t.stateNode.containerInfo);
        break;
      case 10:
        var r = t.type._context, l = t.memoizedProps.value;
        _e(Jl, r._currentValue), r._currentValue = l;
        break;
      case 13:
        if (r = t.memoizedState, r !== null)
          return r.dehydrated !== null ? (_e(Ae, Ae.current & 1), t.flags |= 128, null) : (n & t.child.childLanes) !== 0 ? Du(e, t, n) : (_e(Ae, Ae.current & 1), e = mn(e, t, n), e !== null ? e.sibling : null);
        _e(Ae, Ae.current & 1);
        break;
      case 19:
        if (r = (n & t.childLanes) !== 0, (e.flags & 128) !== 0) {
          if (r) return $u(e, t, n);
          t.flags |= 128;
        }
        if (l = t.memoizedState, l !== null && (l.rendering = null, l.tail = null, l.lastEffect = null), _e(Ae, Ae.current), r) break;
        return null;
      case 22:
      case 23:
        return t.lanes = 0, Mu(e, t, n);
    }
    return mn(e, t, n);
  }
  var Ou, Xo, Iu, Au;
  Ou = function(e, t) {
    for (var n = t.child; n !== null; ) {
      if (n.tag === 5 || n.tag === 6) e.appendChild(n.stateNode);
      else if (n.tag !== 4 && n.child !== null) {
        n.child.return = n, n = n.child;
        continue;
      }
      if (n === t) break;
      for (; n.sibling === null; ) {
        if (n.return === null || n.return === t) return;
        n = n.return;
      }
      n.sibling.return = n.return, n = n.sibling;
    }
  }, Xo = function() {
  }, Iu = function(e, t, n, r) {
    var l = e.memoizedProps;
    if (l !== r) {
      e = t.stateNode, qn(nn.current);
      var i = null;
      switch (n) {
        case "input":
          l = gn(e, l), r = gn(e, r), i = [];
          break;
        case "select":
          l = D({}, l, { value: void 0 }), r = D({}, r, { value: void 0 }), i = [];
          break;
        case "textarea":
          l = Xe(e, l), r = Xe(e, r), i = [];
          break;
        default:
          typeof l.onClick != "function" && typeof r.onClick == "function" && (e.onclick = Wl);
      }
      De(n, r);
      var a;
      n = null;
      for (b in l) if (!r.hasOwnProperty(b) && l.hasOwnProperty(b) && l[b] != null) if (b === "style") {
        var d = l[b];
        for (a in d) d.hasOwnProperty(a) && (n || (n = {}), n[a] = "");
      } else b !== "dangerouslySetInnerHTML" && b !== "children" && b !== "suppressContentEditableWarning" && b !== "suppressHydrationWarning" && b !== "autoFocus" && (j.hasOwnProperty(b) ? i || (i = []) : (i = i || []).push(b, null));
      for (b in r) {
        var p = r[b];
        if (d = l != null ? l[b] : void 0, r.hasOwnProperty(b) && p !== d && (p != null || d != null)) if (b === "style") if (d) {
          for (a in d) !d.hasOwnProperty(a) || p && p.hasOwnProperty(a) || (n || (n = {}), n[a] = "");
          for (a in p) p.hasOwnProperty(a) && d[a] !== p[a] && (n || (n = {}), n[a] = p[a]);
        } else n || (i || (i = []), i.push(
          b,
          n
        )), n = p;
        else b === "dangerouslySetInnerHTML" ? (p = p ? p.__html : void 0, d = d ? d.__html : void 0, p != null && d !== p && (i = i || []).push(b, p)) : b === "children" ? typeof p != "string" && typeof p != "number" || (i = i || []).push(b, "" + p) : b !== "suppressContentEditableWarning" && b !== "suppressHydrationWarning" && (j.hasOwnProperty(b) ? (p != null && b === "onScroll" && $e("scroll", e), i || d === p || (i = [])) : (i = i || []).push(b, p));
      }
      n && (i = i || []).push("style", n);
      var b = i;
      (t.updateQueue = b) && (t.flags |= 4);
    }
  }, Au = function(e, t, n, r) {
    n !== r && (t.flags |= 4);
  };
  function sl(e, t) {
    if (!Ie) switch (e.tailMode) {
      case "hidden":
        t = e.tail;
        for (var n = null; t !== null; ) t.alternate !== null && (n = t), t = t.sibling;
        n === null ? e.tail = null : n.sibling = null;
        break;
      case "collapsed":
        n = e.tail;
        for (var r = null; n !== null; ) n.alternate !== null && (r = n), n = n.sibling;
        r === null ? t || e.tail === null ? e.tail = null : e.tail.sibling = null : r.sibling = null;
    }
  }
  function dt(e) {
    var t = e.alternate !== null && e.alternate.child === e.child, n = 0, r = 0;
    if (t) for (var l = e.child; l !== null; ) n |= l.lanes | l.childLanes, r |= l.subtreeFlags & 14680064, r |= l.flags & 14680064, l.return = e, l = l.sibling;
    else for (l = e.child; l !== null; ) n |= l.lanes | l.childLanes, r |= l.subtreeFlags, r |= l.flags, l.return = e, l = l.sibling;
    return e.subtreeFlags |= r, e.childLanes = n, t;
  }
  function vf(e, t, n) {
    var r = t.pendingProps;
    switch (vo(t), t.tag) {
      case 2:
      case 16:
      case 15:
      case 0:
      case 11:
      case 7:
      case 8:
      case 12:
      case 9:
      case 14:
        return dt(t), null;
      case 1:
        return xt(t.type) && Ql(), dt(t), null;
      case 3:
        return r = t.stateNode, Cr(), Oe(vt), Oe(ut), To(), r.pendingContext && (r.context = r.pendingContext, r.pendingContext = null), (e === null || e.child === null) && (Kl(t) ? t.flags |= 4 : e === null || e.memoizedState.isDehydrated && (t.flags & 256) === 0 || (t.flags |= 1024, Wt !== null && (oa(Wt), Wt = null))), Xo(e, t), dt(t), null;
      case 5:
        zo(t);
        var l = qn(rl.current);
        if (n = t.type, e !== null && t.stateNode != null) Iu(e, t, n, r, l), e.ref !== t.ref && (t.flags |= 512, t.flags |= 2097152);
        else {
          if (!r) {
            if (t.stateNode === null) throw Error(u(166));
            return dt(t), null;
          }
          if (e = qn(nn.current), Kl(t)) {
            r = t.stateNode, n = t.type;
            var i = t.memoizedProps;
            switch (r[tn] = t, r[qr] = i, e = (t.mode & 1) !== 0, n) {
              case "dialog":
                $e("cancel", r), $e("close", r);
                break;
              case "iframe":
              case "object":
              case "embed":
                $e("load", r);
                break;
              case "video":
              case "audio":
                for (l = 0; l < Xr.length; l++) $e(Xr[l], r);
                break;
              case "source":
                $e("error", r);
                break;
              case "img":
              case "image":
              case "link":
                $e(
                  "error",
                  r
                ), $e("load", r);
                break;
              case "details":
                $e("toggle", r);
                break;
              case "input":
                Mt(r, i), $e("invalid", r);
                break;
              case "select":
                r._wrapperState = { wasMultiple: !!i.multiple }, $e("invalid", r);
                break;
              case "textarea":
                it(r, i), $e("invalid", r);
            }
            De(n, i), l = null;
            for (var a in i) if (i.hasOwnProperty(a)) {
              var d = i[a];
              a === "children" ? typeof d == "string" ? r.textContent !== d && (i.suppressHydrationWarning !== !0 && Vl(r.textContent, d, e), l = ["children", d]) : typeof d == "number" && r.textContent !== "" + d && (i.suppressHydrationWarning !== !0 && Vl(
                r.textContent,
                d,
                e
              ), l = ["children", "" + d]) : j.hasOwnProperty(a) && d != null && a === "onScroll" && $e("scroll", r);
            }
            switch (n) {
              case "input":
                et(r), ht(r, i, !0);
                break;
              case "textarea":
                et(r), Hn(r);
                break;
              case "select":
              case "option":
                break;
              default:
                typeof i.onClick == "function" && (r.onclick = Wl);
            }
            r = l, t.updateQueue = r, r !== null && (t.flags |= 4);
          } else {
            a = l.nodeType === 9 ? l : l.ownerDocument, e === "http://www.w3.org/1999/xhtml" && (e = Tt(n)), e === "http://www.w3.org/1999/xhtml" ? n === "script" ? (e = a.createElement("div"), e.innerHTML = "<script><\/script>", e = e.removeChild(e.firstChild)) : typeof r.is == "string" ? e = a.createElement(n, { is: r.is }) : (e = a.createElement(n), n === "select" && (a = e, r.multiple ? a.multiple = !0 : r.size && (a.size = r.size))) : e = a.createElementNS(e, n), e[tn] = t, e[qr] = r, Ou(e, t, !1, !1), t.stateNode = e;
            e: {
              switch (a = Ut(n, r), n) {
                case "dialog":
                  $e("cancel", e), $e("close", e), l = r;
                  break;
                case "iframe":
                case "object":
                case "embed":
                  $e("load", e), l = r;
                  break;
                case "video":
                case "audio":
                  for (l = 0; l < Xr.length; l++) $e(Xr[l], e);
                  l = r;
                  break;
                case "source":
                  $e("error", e), l = r;
                  break;
                case "img":
                case "image":
                case "link":
                  $e(
                    "error",
                    e
                  ), $e("load", e), l = r;
                  break;
                case "details":
                  $e("toggle", e), l = r;
                  break;
                case "input":
                  Mt(e, r), l = gn(e, r), $e("invalid", e);
                  break;
                case "option":
                  l = r;
                  break;
                case "select":
                  e._wrapperState = { wasMultiple: !!r.multiple }, l = D({}, r, { value: void 0 }), $e("invalid", e);
                  break;
                case "textarea":
                  it(e, r), l = Xe(e, r), $e("invalid", e);
                  break;
                default:
                  l = r;
              }
              De(n, l), d = l;
              for (i in d) if (d.hasOwnProperty(i)) {
                var p = d[i];
                i === "style" ? U(e, p) : i === "dangerouslySetInnerHTML" ? (p = p ? p.__html : void 0, p != null && Vn(e, p)) : i === "children" ? typeof p == "string" ? (n !== "textarea" || p !== "") && Ft(e, p) : typeof p == "number" && Ft(e, "" + p) : i !== "suppressContentEditableWarning" && i !== "suppressHydrationWarning" && i !== "autoFocus" && (j.hasOwnProperty(i) ? p != null && i === "onScroll" && $e("scroll", e) : p != null && ke(e, i, p, a));
              }
              switch (n) {
                case "input":
                  et(e), ht(e, r, !1);
                  break;
                case "textarea":
                  et(e), Hn(e);
                  break;
                case "option":
                  r.value != null && e.setAttribute("value", "" + W(r.value));
                  break;
                case "select":
                  e.multiple = !!r.multiple, i = r.value, i != null ? lt(e, !!r.multiple, i, !1) : r.defaultValue != null && lt(
                    e,
                    !!r.multiple,
                    r.defaultValue,
                    !0
                  );
                  break;
                default:
                  typeof l.onClick == "function" && (e.onclick = Wl);
              }
              switch (n) {
                case "button":
                case "input":
                case "select":
                case "textarea":
                  r = !!r.autoFocus;
                  break e;
                case "img":
                  r = !0;
                  break e;
                default:
                  r = !1;
              }
            }
            r && (t.flags |= 4);
          }
          t.ref !== null && (t.flags |= 512, t.flags |= 2097152);
        }
        return dt(t), null;
      case 6:
        if (e && t.stateNode != null) Au(e, t, e.memoizedProps, r);
        else {
          if (typeof r != "string" && t.stateNode === null) throw Error(u(166));
          if (n = qn(rl.current), qn(nn.current), Kl(t)) {
            if (r = t.stateNode, n = t.memoizedProps, r[tn] = t, (i = r.nodeValue !== n) && (e = Nt, e !== null)) switch (e.tag) {
              case 3:
                Vl(r.nodeValue, n, (e.mode & 1) !== 0);
                break;
              case 5:
                e.memoizedProps.suppressHydrationWarning !== !0 && Vl(r.nodeValue, n, (e.mode & 1) !== 0);
            }
            i && (t.flags |= 4);
          } else r = (n.nodeType === 9 ? n : n.ownerDocument).createTextNode(r), r[tn] = t, t.stateNode = r;
        }
        return dt(t), null;
      case 13:
        if (Oe(Ae), r = t.memoizedState, e === null || e.memoizedState !== null && e.memoizedState.dehydrated !== null) {
          if (Ie && Ct !== null && (t.mode & 1) !== 0 && (t.flags & 128) === 0) Hs(), br(), t.flags |= 98560, i = !1;
          else if (i = Kl(t), r !== null && r.dehydrated !== null) {
            if (e === null) {
              if (!i) throw Error(u(318));
              if (i = t.memoizedState, i = i !== null ? i.dehydrated : null, !i) throw Error(u(317));
              i[tn] = t;
            } else br(), (t.flags & 128) === 0 && (t.memoizedState = null), t.flags |= 4;
            dt(t), i = !1;
          } else Wt !== null && (oa(Wt), Wt = null), i = !0;
          if (!i) return t.flags & 65536 ? t : null;
        }
        return (t.flags & 128) !== 0 ? (t.lanes = n, t) : (r = r !== null, r !== (e !== null && e.memoizedState !== null) && r && (t.child.flags |= 8192, (t.mode & 1) !== 0 && (e === null || (Ae.current & 1) !== 0 ? qe === 0 && (qe = 3) : ua())), t.updateQueue !== null && (t.flags |= 4), dt(t), null);
      case 4:
        return Cr(), Xo(e, t), e === null && Yr(t.stateNode.containerInfo), dt(t), null;
      case 10:
        return So(t.type._context), dt(t), null;
      case 17:
        return xt(t.type) && Ql(), dt(t), null;
      case 19:
        if (Oe(Ae), i = t.memoizedState, i === null) return dt(t), null;
        if (r = (t.flags & 128) !== 0, a = i.rendering, a === null) if (r) sl(i, !1);
        else {
          if (qe !== 0 || e !== null && (e.flags & 128) !== 0) for (e = t.child; e !== null; ) {
            if (a = ri(e), a !== null) {
              for (t.flags |= 128, sl(i, !1), r = a.updateQueue, r !== null && (t.updateQueue = r, t.flags |= 4), t.subtreeFlags = 0, r = n, n = t.child; n !== null; ) i = n, e = r, i.flags &= 14680066, a = i.alternate, a === null ? (i.childLanes = 0, i.lanes = e, i.child = null, i.subtreeFlags = 0, i.memoizedProps = null, i.memoizedState = null, i.updateQueue = null, i.dependencies = null, i.stateNode = null) : (i.childLanes = a.childLanes, i.lanes = a.lanes, i.child = a.child, i.subtreeFlags = 0, i.deletions = null, i.memoizedProps = a.memoizedProps, i.memoizedState = a.memoizedState, i.updateQueue = a.updateQueue, i.type = a.type, e = a.dependencies, i.dependencies = e === null ? null : { lanes: e.lanes, firstContext: e.firstContext }), n = n.sibling;
              return _e(Ae, Ae.current & 1 | 2), t.child;
            }
            e = e.sibling;
          }
          i.tail !== null && We() > Tr && (t.flags |= 128, r = !0, sl(i, !1), t.lanes = 4194304);
        }
        else {
          if (!r) if (e = ri(a), e !== null) {
            if (t.flags |= 128, r = !0, n = e.updateQueue, n !== null && (t.updateQueue = n, t.flags |= 4), sl(i, !0), i.tail === null && i.tailMode === "hidden" && !a.alternate && !Ie) return dt(t), null;
          } else 2 * We() - i.renderingStartTime > Tr && n !== 1073741824 && (t.flags |= 128, r = !0, sl(i, !1), t.lanes = 4194304);
          i.isBackwards ? (a.sibling = t.child, t.child = a) : (n = i.last, n !== null ? n.sibling = a : t.child = a, i.last = a);
        }
        return i.tail !== null ? (t = i.tail, i.rendering = t, i.tail = t.sibling, i.renderingStartTime = We(), t.sibling = null, n = Ae.current, _e(Ae, r ? n & 1 | 2 : n & 1), t) : (dt(t), null);
      case 22:
      case 23:
        return sa(), r = t.memoizedState !== null, e !== null && e.memoizedState !== null !== r && (t.flags |= 8192), r && (t.mode & 1) !== 0 ? (Et & 1073741824) !== 0 && (dt(t), t.subtreeFlags & 6 && (t.flags |= 8192)) : dt(t), null;
      case 24:
        return null;
      case 25:
        return null;
    }
    throw Error(u(156, t.tag));
  }
  function xf(e, t) {
    switch (vo(t), t.tag) {
      case 1:
        return xt(t.type) && Ql(), e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
      case 3:
        return Cr(), Oe(vt), Oe(ut), To(), e = t.flags, (e & 65536) !== 0 && (e & 128) === 0 ? (t.flags = e & -65537 | 128, t) : null;
      case 5:
        return zo(t), null;
      case 13:
        if (Oe(Ae), e = t.memoizedState, e !== null && e.dehydrated !== null) {
          if (t.alternate === null) throw Error(u(340));
          br();
        }
        return e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
      case 19:
        return Oe(Ae), null;
      case 4:
        return Cr(), null;
      case 10:
        return So(t.type._context), null;
      case 22:
      case 23:
        return sa(), null;
      case 24:
        return null;
      default:
        return null;
    }
  }
  var fi = !1, ft = !1, yf = typeof WeakSet == "function" ? WeakSet : Set, K = null;
  function zr(e, t) {
    var n = e.ref;
    if (n !== null) if (typeof n == "function") try {
      n(null);
    } catch (r) {
      He(e, t, r);
    }
    else n.current = null;
  }
  function Yo(e, t, n) {
    try {
      n();
    } catch (r) {
      He(e, t, r);
    }
  }
  var Fu = !1;
  function kf(e, t) {
    if (ao = _l, e = xs(), Ji(e)) {
      if ("selectionStart" in e) var n = { start: e.selectionStart, end: e.selectionEnd };
      else e: {
        n = (n = e.ownerDocument) && n.defaultView || window;
        var r = n.getSelection && n.getSelection();
        if (r && r.rangeCount !== 0) {
          n = r.anchorNode;
          var l = r.anchorOffset, i = r.focusNode;
          r = r.focusOffset;
          try {
            n.nodeType, i.nodeType;
          } catch {
            n = null;
            break e;
          }
          var a = 0, d = -1, p = -1, b = 0, C = 0, E = e, N = null;
          t: for (; ; ) {
            for (var Z; E !== n || l !== 0 && E.nodeType !== 3 || (d = a + l), E !== i || r !== 0 && E.nodeType !== 3 || (p = a + r), E.nodeType === 3 && (a += E.nodeValue.length), (Z = E.firstChild) !== null; )
              N = E, E = Z;
            for (; ; ) {
              if (E === e) break t;
              if (N === n && ++b === l && (d = a), N === i && ++C === r && (p = a), (Z = E.nextSibling) !== null) break;
              E = N, N = E.parentNode;
            }
            E = Z;
          }
          n = d === -1 || p === -1 ? null : { start: d, end: p };
        } else n = null;
      }
      n = n || { start: 0, end: 0 };
    } else n = null;
    for (so = { focusedElem: e, selectionRange: n }, _l = !1, K = t; K !== null; ) if (t = K, e = t.child, (t.subtreeFlags & 1028) !== 0 && e !== null) e.return = t, K = e;
    else for (; K !== null; ) {
      t = K;
      try {
        var ee = t.alternate;
        if ((t.flags & 1024) !== 0) switch (t.tag) {
          case 0:
          case 11:
          case 15:
            break;
          case 1:
            if (ee !== null) {
              var ne = ee.memoizedProps, Be = ee.memoizedState, v = t.stateNode, g = v.getSnapshotBeforeUpdate(t.elementType === t.type ? ne : Bt(t.type, ne), Be);
              v.__reactInternalSnapshotBeforeUpdate = g;
            }
            break;
          case 3:
            var y = t.stateNode.containerInfo;
            y.nodeType === 1 ? y.textContent = "" : y.nodeType === 9 && y.documentElement && y.removeChild(y.documentElement);
            break;
          case 5:
          case 6:
          case 4:
          case 17:
            break;
          default:
            throw Error(u(163));
        }
      } catch (R) {
        He(t, t.return, R);
      }
      if (e = t.sibling, e !== null) {
        e.return = t.return, K = e;
        break;
      }
      K = t.return;
    }
    return ee = Fu, Fu = !1, ee;
  }
  function ul(e, t, n) {
    var r = t.updateQueue;
    if (r = r !== null ? r.lastEffect : null, r !== null) {
      var l = r = r.next;
      do {
        if ((l.tag & e) === e) {
          var i = l.destroy;
          l.destroy = void 0, i !== void 0 && Yo(t, n, i);
        }
        l = l.next;
      } while (l !== r);
    }
  }
  function pi(e, t) {
    if (t = t.updateQueue, t = t !== null ? t.lastEffect : null, t !== null) {
      var n = t = t.next;
      do {
        if ((n.tag & e) === e) {
          var r = n.create;
          n.destroy = r();
        }
        n = n.next;
      } while (n !== t);
    }
  }
  function Ko(e) {
    var t = e.ref;
    if (t !== null) {
      var n = e.stateNode;
      switch (e.tag) {
        case 5:
          e = n;
          break;
        default:
          e = n;
      }
      typeof t == "function" ? t(e) : t.current = e;
    }
  }
  function Uu(e) {
    var t = e.alternate;
    t !== null && (e.alternate = null, Uu(t)), e.child = null, e.deletions = null, e.sibling = null, e.tag === 5 && (t = e.stateNode, t !== null && (delete t[tn], delete t[qr], delete t[po], delete t[tf], delete t[nf])), e.stateNode = null, e.return = null, e.dependencies = null, e.memoizedProps = null, e.memoizedState = null, e.pendingProps = null, e.stateNode = null, e.updateQueue = null;
  }
  function Hu(e) {
    return e.tag === 5 || e.tag === 3 || e.tag === 4;
  }
  function Vu(e) {
    e: for (; ; ) {
      for (; e.sibling === null; ) {
        if (e.return === null || Hu(e.return)) return null;
        e = e.return;
      }
      for (e.sibling.return = e.return, e = e.sibling; e.tag !== 5 && e.tag !== 6 && e.tag !== 18; ) {
        if (e.flags & 2 || e.child === null || e.tag === 4) continue e;
        e.child.return = e, e = e.child;
      }
      if (!(e.flags & 2)) return e.stateNode;
    }
  }
  function qo(e, t, n) {
    var r = e.tag;
    if (r === 5 || r === 6) e = e.stateNode, t ? n.nodeType === 8 ? n.parentNode.insertBefore(e, t) : n.insertBefore(e, t) : (n.nodeType === 8 ? (t = n.parentNode, t.insertBefore(e, n)) : (t = n, t.appendChild(e)), n = n._reactRootContainer, n != null || t.onclick !== null || (t.onclick = Wl));
    else if (r !== 4 && (e = e.child, e !== null)) for (qo(e, t, n), e = e.sibling; e !== null; ) qo(e, t, n), e = e.sibling;
  }
  function Jo(e, t, n) {
    var r = e.tag;
    if (r === 5 || r === 6) e = e.stateNode, t ? n.insertBefore(e, t) : n.appendChild(e);
    else if (r !== 4 && (e = e.child, e !== null)) for (Jo(e, t, n), e = e.sibling; e !== null; ) Jo(e, t, n), e = e.sibling;
  }
  var at = null, Qt = !1;
  function Pn(e, t, n) {
    for (n = n.child; n !== null; ) Wu(e, t, n), n = n.sibling;
  }
  function Wu(e, t, n) {
    if (en && typeof en.onCommitFiberUnmount == "function") try {
      en.onCommitFiberUnmount(Cl, n);
    } catch {
    }
    switch (n.tag) {
      case 5:
        ft || zr(n, t);
      case 6:
        var r = at, l = Qt;
        at = null, Pn(e, t, n), at = r, Qt = l, at !== null && (Qt ? (e = at, n = n.stateNode, e.nodeType === 8 ? e.parentNode.removeChild(n) : e.removeChild(n)) : at.removeChild(n.stateNode));
        break;
      case 18:
        at !== null && (Qt ? (e = at, n = n.stateNode, e.nodeType === 8 ? fo(e.parentNode, n) : e.nodeType === 1 && fo(e, n), Ur(e)) : fo(at, n.stateNode));
        break;
      case 4:
        r = at, l = Qt, at = n.stateNode.containerInfo, Qt = !0, Pn(e, t, n), at = r, Qt = l;
        break;
      case 0:
      case 11:
      case 14:
      case 15:
        if (!ft && (r = n.updateQueue, r !== null && (r = r.lastEffect, r !== null))) {
          l = r = r.next;
          do {
            var i = l, a = i.destroy;
            i = i.tag, a !== void 0 && ((i & 2) !== 0 || (i & 4) !== 0) && Yo(n, t, a), l = l.next;
          } while (l !== r);
        }
        Pn(e, t, n);
        break;
      case 1:
        if (!ft && (zr(n, t), r = n.stateNode, typeof r.componentWillUnmount == "function")) try {
          r.props = n.memoizedProps, r.state = n.memoizedState, r.componentWillUnmount();
        } catch (d) {
          He(n, t, d);
        }
        Pn(e, t, n);
        break;
      case 21:
        Pn(e, t, n);
        break;
      case 22:
        n.mode & 1 ? (ft = (r = ft) || n.memoizedState !== null, Pn(e, t, n), ft = r) : Pn(e, t, n);
        break;
      default:
        Pn(e, t, n);
    }
  }
  function Bu(e) {
    var t = e.updateQueue;
    if (t !== null) {
      e.updateQueue = null;
      var n = e.stateNode;
      n === null && (n = e.stateNode = new yf()), t.forEach(function(r) {
        var l = Mf.bind(null, e, r);
        n.has(r) || (n.add(r), r.then(l, l));
      });
    }
  }
  function Gt(e, t) {
    var n = t.deletions;
    if (n !== null) for (var r = 0; r < n.length; r++) {
      var l = n[r];
      try {
        var i = e, a = t, d = a;
        e: for (; d !== null; ) {
          switch (d.tag) {
            case 5:
              at = d.stateNode, Qt = !1;
              break e;
            case 3:
              at = d.stateNode.containerInfo, Qt = !0;
              break e;
            case 4:
              at = d.stateNode.containerInfo, Qt = !0;
              break e;
          }
          d = d.return;
        }
        if (at === null) throw Error(u(160));
        Wu(i, a, l), at = null, Qt = !1;
        var p = l.alternate;
        p !== null && (p.return = null), l.return = null;
      } catch (b) {
        He(l, t, b);
      }
    }
    if (t.subtreeFlags & 12854) for (t = t.child; t !== null; ) Qu(t, e), t = t.sibling;
  }
  function Qu(e, t) {
    var n = e.alternate, r = e.flags;
    switch (e.tag) {
      case 0:
      case 11:
      case 14:
      case 15:
        if (Gt(t, e), ln(e), r & 4) {
          try {
            ul(3, e, e.return), pi(3, e);
          } catch (ne) {
            He(e, e.return, ne);
          }
          try {
            ul(5, e, e.return);
          } catch (ne) {
            He(e, e.return, ne);
          }
        }
        break;
      case 1:
        Gt(t, e), ln(e), r & 512 && n !== null && zr(n, n.return);
        break;
      case 5:
        if (Gt(t, e), ln(e), r & 512 && n !== null && zr(n, n.return), e.flags & 32) {
          var l = e.stateNode;
          try {
            Ft(l, "");
          } catch (ne) {
            He(e, e.return, ne);
          }
        }
        if (r & 4 && (l = e.stateNode, l != null)) {
          var i = e.memoizedProps, a = n !== null ? n.memoizedProps : i, d = e.type, p = e.updateQueue;
          if (e.updateQueue = null, p !== null) try {
            d === "input" && i.type === "radio" && i.name != null && Ze(l, i), Ut(d, a);
            var b = Ut(d, i);
            for (a = 0; a < p.length; a += 2) {
              var C = p[a], E = p[a + 1];
              C === "style" ? U(l, E) : C === "dangerouslySetInnerHTML" ? Vn(l, E) : C === "children" ? Ft(l, E) : ke(l, C, E, b);
            }
            switch (d) {
              case "input":
                It(l, i);
                break;
              case "textarea":
                Un(l, i);
                break;
              case "select":
                var N = l._wrapperState.wasMultiple;
                l._wrapperState.wasMultiple = !!i.multiple;
                var Z = i.value;
                Z != null ? lt(l, !!i.multiple, Z, !1) : N !== !!i.multiple && (i.defaultValue != null ? lt(
                  l,
                  !!i.multiple,
                  i.defaultValue,
                  !0
                ) : lt(l, !!i.multiple, i.multiple ? [] : "", !1));
            }
            l[qr] = i;
          } catch (ne) {
            He(e, e.return, ne);
          }
        }
        break;
      case 6:
        if (Gt(t, e), ln(e), r & 4) {
          if (e.stateNode === null) throw Error(u(162));
          l = e.stateNode, i = e.memoizedProps;
          try {
            l.nodeValue = i;
          } catch (ne) {
            He(e, e.return, ne);
          }
        }
        break;
      case 3:
        if (Gt(t, e), ln(e), r & 4 && n !== null && n.memoizedState.isDehydrated) try {
          Ur(t.containerInfo);
        } catch (ne) {
          He(e, e.return, ne);
        }
        break;
      case 4:
        Gt(t, e), ln(e);
        break;
      case 13:
        Gt(t, e), ln(e), l = e.child, l.flags & 8192 && (i = l.memoizedState !== null, l.stateNode.isHidden = i, !i || l.alternate !== null && l.alternate.memoizedState !== null || (na = We())), r & 4 && Bu(e);
        break;
      case 22:
        if (C = n !== null && n.memoizedState !== null, e.mode & 1 ? (ft = (b = ft) || C, Gt(t, e), ft = b) : Gt(t, e), ln(e), r & 8192) {
          if (b = e.memoizedState !== null, (e.stateNode.isHidden = b) && !C && (e.mode & 1) !== 0) for (K = e, C = e.child; C !== null; ) {
            for (E = K = C; K !== null; ) {
              switch (N = K, Z = N.child, N.tag) {
                case 0:
                case 11:
                case 14:
                case 15:
                  ul(4, N, N.return);
                  break;
                case 1:
                  zr(N, N.return);
                  var ee = N.stateNode;
                  if (typeof ee.componentWillUnmount == "function") {
                    r = N, n = N.return;
                    try {
                      t = r, ee.props = t.memoizedProps, ee.state = t.memoizedState, ee.componentWillUnmount();
                    } catch (ne) {
                      He(r, n, ne);
                    }
                  }
                  break;
                case 5:
                  zr(N, N.return);
                  break;
                case 22:
                  if (N.memoizedState !== null) {
                    Xu(E);
                    continue;
                  }
              }
              Z !== null ? (Z.return = N, K = Z) : Xu(E);
            }
            C = C.sibling;
          }
          e: for (C = null, E = e; ; ) {
            if (E.tag === 5) {
              if (C === null) {
                C = E;
                try {
                  l = E.stateNode, b ? (i = l.style, typeof i.setProperty == "function" ? i.setProperty("display", "none", "important") : i.display = "none") : (d = E.stateNode, p = E.memoizedProps.style, a = p != null && p.hasOwnProperty("display") ? p.display : null, d.style.display = x("display", a));
                } catch (ne) {
                  He(e, e.return, ne);
                }
              }
            } else if (E.tag === 6) {
              if (C === null) try {
                E.stateNode.nodeValue = b ? "" : E.memoizedProps;
              } catch (ne) {
                He(e, e.return, ne);
              }
            } else if ((E.tag !== 22 && E.tag !== 23 || E.memoizedState === null || E === e) && E.child !== null) {
              E.child.return = E, E = E.child;
              continue;
            }
            if (E === e) break e;
            for (; E.sibling === null; ) {
              if (E.return === null || E.return === e) break e;
              C === E && (C = null), E = E.return;
            }
            C === E && (C = null), E.sibling.return = E.return, E = E.sibling;
          }
        }
        break;
      case 19:
        Gt(t, e), ln(e), r & 4 && Bu(e);
        break;
      case 21:
        break;
      default:
        Gt(
          t,
          e
        ), ln(e);
    }
  }
  function ln(e) {
    var t = e.flags;
    if (t & 2) {
      try {
        e: {
          for (var n = e.return; n !== null; ) {
            if (Hu(n)) {
              var r = n;
              break e;
            }
            n = n.return;
          }
          throw Error(u(160));
        }
        switch (r.tag) {
          case 5:
            var l = r.stateNode;
            r.flags & 32 && (Ft(l, ""), r.flags &= -33);
            var i = Vu(e);
            Jo(e, i, l);
            break;
          case 3:
          case 4:
            var a = r.stateNode.containerInfo, d = Vu(e);
            qo(e, d, a);
            break;
          default:
            throw Error(u(161));
        }
      } catch (p) {
        He(e, e.return, p);
      }
      e.flags &= -3;
    }
    t & 4096 && (e.flags &= -4097);
  }
  function wf(e, t, n) {
    K = e, Gu(e);
  }
  function Gu(e, t, n) {
    for (var r = (e.mode & 1) !== 0; K !== null; ) {
      var l = K, i = l.child;
      if (l.tag === 22 && r) {
        var a = l.memoizedState !== null || fi;
        if (!a) {
          var d = l.alternate, p = d !== null && d.memoizedState !== null || ft;
          d = fi;
          var b = ft;
          if (fi = a, (ft = p) && !b) for (K = l; K !== null; ) a = K, p = a.child, a.tag === 22 && a.memoizedState !== null ? Yu(l) : p !== null ? (p.return = a, K = p) : Yu(l);
          for (; i !== null; ) K = i, Gu(i), i = i.sibling;
          K = l, fi = d, ft = b;
        }
        Zu(e);
      } else (l.subtreeFlags & 8772) !== 0 && i !== null ? (i.return = l, K = i) : Zu(e);
    }
  }
  function Zu(e) {
    for (; K !== null; ) {
      var t = K;
      if ((t.flags & 8772) !== 0) {
        var n = t.alternate;
        try {
          if ((t.flags & 8772) !== 0) switch (t.tag) {
            case 0:
            case 11:
            case 15:
              ft || pi(5, t);
              break;
            case 1:
              var r = t.stateNode;
              if (t.flags & 4 && !ft) if (n === null) r.componentDidMount();
              else {
                var l = t.elementType === t.type ? n.memoizedProps : Bt(t.type, n.memoizedProps);
                r.componentDidUpdate(l, n.memoizedState, r.__reactInternalSnapshotBeforeUpdate);
              }
              var i = t.updateQueue;
              i !== null && Xs(t, i, r);
              break;
            case 3:
              var a = t.updateQueue;
              if (a !== null) {
                if (n = null, t.child !== null) switch (t.child.tag) {
                  case 5:
                    n = t.child.stateNode;
                    break;
                  case 1:
                    n = t.child.stateNode;
                }
                Xs(t, a, n);
              }
              break;
            case 5:
              var d = t.stateNode;
              if (n === null && t.flags & 4) {
                n = d;
                var p = t.memoizedProps;
                switch (t.type) {
                  case "button":
                  case "input":
                  case "select":
                  case "textarea":
                    p.autoFocus && n.focus();
                    break;
                  case "img":
                    p.src && (n.src = p.src);
                }
              }
              break;
            case 6:
              break;
            case 4:
              break;
            case 12:
              break;
            case 13:
              if (t.memoizedState === null) {
                var b = t.alternate;
                if (b !== null) {
                  var C = b.memoizedState;
                  if (C !== null) {
                    var E = C.dehydrated;
                    E !== null && Ur(E);
                  }
                }
              }
              break;
            case 19:
            case 17:
            case 21:
            case 22:
            case 23:
            case 25:
              break;
            default:
              throw Error(u(163));
          }
          ft || t.flags & 512 && Ko(t);
        } catch (N) {
          He(t, t.return, N);
        }
      }
      if (t === e) {
        K = null;
        break;
      }
      if (n = t.sibling, n !== null) {
        n.return = t.return, K = n;
        break;
      }
      K = t.return;
    }
  }
  function Xu(e) {
    for (; K !== null; ) {
      var t = K;
      if (t === e) {
        K = null;
        break;
      }
      var n = t.sibling;
      if (n !== null) {
        n.return = t.return, K = n;
        break;
      }
      K = t.return;
    }
  }
  function Yu(e) {
    for (; K !== null; ) {
      var t = K;
      try {
        switch (t.tag) {
          case 0:
          case 11:
          case 15:
            var n = t.return;
            try {
              pi(4, t);
            } catch (p) {
              He(t, n, p);
            }
            break;
          case 1:
            var r = t.stateNode;
            if (typeof r.componentDidMount == "function") {
              var l = t.return;
              try {
                r.componentDidMount();
              } catch (p) {
                He(t, l, p);
              }
            }
            var i = t.return;
            try {
              Ko(t);
            } catch (p) {
              He(t, i, p);
            }
            break;
          case 5:
            var a = t.return;
            try {
              Ko(t);
            } catch (p) {
              He(t, a, p);
            }
        }
      } catch (p) {
        He(t, t.return, p);
      }
      if (t === e) {
        K = null;
        break;
      }
      var d = t.sibling;
      if (d !== null) {
        d.return = t.return, K = d;
        break;
      }
      K = t.return;
    }
  }
  var bf = Math.ceil, mi = xe.ReactCurrentDispatcher, ea = xe.ReactCurrentOwner, Lt = xe.ReactCurrentBatchConfig, Ce = 0, nt = null, Qe = null, st = 0, Et = 0, Mr = Cn(0), qe = 0, cl = null, er = 0, hi = 0, ta = 0, dl = null, kt = null, na = 0, Tr = 1 / 0, hn = null, gi = !1, ra = null, _n = null, vi = !1, Rn = null, xi = 0, fl = 0, la = null, yi = -1, ki = 0;
  function mt() {
    return (Ce & 6) !== 0 ? We() : yi !== -1 ? yi : yi = We();
  }
  function Dn(e) {
    return (e.mode & 1) === 0 ? 1 : (Ce & 2) !== 0 && st !== 0 ? st & -st : lf.transition !== null ? (ki === 0 && (ki = Va()), ki) : (e = Pe, e !== 0 || (e = window.event, e = e === void 0 ? 16 : qa(e.type)), e);
  }
  function Zt(e, t, n, r) {
    if (50 < fl) throw fl = 0, la = null, Error(u(185));
    $r(e, n, r), ((Ce & 2) === 0 || e !== nt) && (e === nt && ((Ce & 2) === 0 && (hi |= n), qe === 4 && Ln(e, st)), wt(e, r), n === 1 && Ce === 0 && (t.mode & 1) === 0 && (Tr = We() + 500, Zl && zn()));
  }
  function wt(e, t) {
    var n = e.callbackNode;
    ld(e, t);
    var r = Ml(e, e === nt ? st : 0);
    if (r === 0) n !== null && Fa(n), e.callbackNode = null, e.callbackPriority = 0;
    else if (t = r & -r, e.callbackPriority !== t) {
      if (n != null && Fa(n), t === 1) e.tag === 0 ? rf(qu.bind(null, e)) : Os(qu.bind(null, e)), Jd(function() {
        (Ce & 6) === 0 && zn();
      }), n = null;
      else {
        switch (Wa(r)) {
          case 1:
            n = $i;
            break;
          case 4:
            n = Ua;
            break;
          case 16:
            n = Nl;
            break;
          case 536870912:
            n = Ha;
            break;
          default:
            n = Nl;
        }
        n = oc(n, Ku.bind(null, e));
      }
      e.callbackPriority = t, e.callbackNode = n;
    }
  }
  function Ku(e, t) {
    if (yi = -1, ki = 0, (Ce & 6) !== 0) throw Error(u(327));
    var n = e.callbackNode;
    if (Pr() && e.callbackNode !== n) return null;
    var r = Ml(e, e === nt ? st : 0);
    if (r === 0) return null;
    if ((r & 30) !== 0 || (r & e.expiredLanes) !== 0 || t) t = wi(e, r);
    else {
      t = r;
      var l = Ce;
      Ce |= 2;
      var i = ec();
      (nt !== e || st !== t) && (hn = null, Tr = We() + 500, nr(e, t));
      do
        try {
          Nf();
          break;
        } catch (d) {
          Ju(e, d);
        }
      while (!0);
      bo(), mi.current = i, Ce = l, Qe !== null ? t = 0 : (nt = null, st = 0, t = qe);
    }
    if (t !== 0) {
      if (t === 2 && (l = Oi(e), l !== 0 && (r = l, t = ia(e, l))), t === 1) throw n = cl, nr(e, 0), Ln(e, r), wt(e, We()), n;
      if (t === 6) Ln(e, r);
      else {
        if (l = e.current.alternate, (r & 30) === 0 && !Sf(l) && (t = wi(e, r), t === 2 && (i = Oi(e), i !== 0 && (r = i, t = ia(e, i))), t === 1)) throw n = cl, nr(e, 0), Ln(e, r), wt(e, We()), n;
        switch (e.finishedWork = l, e.finishedLanes = r, t) {
          case 0:
          case 1:
            throw Error(u(345));
          case 2:
            rr(e, kt, hn);
            break;
          case 3:
            if (Ln(e, r), (r & 130023424) === r && (t = na + 500 - We(), 10 < t)) {
              if (Ml(e, 0) !== 0) break;
              if (l = e.suspendedLanes, (l & r) !== r) {
                mt(), e.pingedLanes |= e.suspendedLanes & l;
                break;
              }
              e.timeoutHandle = co(rr.bind(null, e, kt, hn), t);
              break;
            }
            rr(e, kt, hn);
            break;
          case 4:
            if (Ln(e, r), (r & 4194240) === r) break;
            for (t = e.eventTimes, l = -1; 0 < r; ) {
              var a = 31 - Ht(r);
              i = 1 << a, a = t[a], a > l && (l = a), r &= ~i;
            }
            if (r = l, r = We() - r, r = (120 > r ? 120 : 480 > r ? 480 : 1080 > r ? 1080 : 1920 > r ? 1920 : 3e3 > r ? 3e3 : 4320 > r ? 4320 : 1960 * bf(r / 1960)) - r, 10 < r) {
              e.timeoutHandle = co(rr.bind(null, e, kt, hn), r);
              break;
            }
            rr(e, kt, hn);
            break;
          case 5:
            rr(e, kt, hn);
            break;
          default:
            throw Error(u(329));
        }
      }
    }
    return wt(e, We()), e.callbackNode === n ? Ku.bind(null, e) : null;
  }
  function ia(e, t) {
    var n = dl;
    return e.current.memoizedState.isDehydrated && (nr(e, t).flags |= 256), e = wi(e, t), e !== 2 && (t = kt, kt = n, t !== null && oa(t)), e;
  }
  function oa(e) {
    kt === null ? kt = e : kt.push.apply(kt, e);
  }
  function Sf(e) {
    for (var t = e; ; ) {
      if (t.flags & 16384) {
        var n = t.updateQueue;
        if (n !== null && (n = n.stores, n !== null)) for (var r = 0; r < n.length; r++) {
          var l = n[r], i = l.getSnapshot;
          l = l.value;
          try {
            if (!Vt(i(), l)) return !1;
          } catch {
            return !1;
          }
        }
      }
      if (n = t.child, t.subtreeFlags & 16384 && n !== null) n.return = t, t = n;
      else {
        if (t === e) break;
        for (; t.sibling === null; ) {
          if (t.return === null || t.return === e) return !0;
          t = t.return;
        }
        t.sibling.return = t.return, t = t.sibling;
      }
    }
    return !0;
  }
  function Ln(e, t) {
    for (t &= ~ta, t &= ~hi, e.suspendedLanes |= t, e.pingedLanes &= ~t, e = e.expirationTimes; 0 < t; ) {
      var n = 31 - Ht(t), r = 1 << n;
      e[n] = -1, t &= ~r;
    }
  }
  function qu(e) {
    if ((Ce & 6) !== 0) throw Error(u(327));
    Pr();
    var t = Ml(e, 0);
    if ((t & 1) === 0) return wt(e, We()), null;
    var n = wi(e, t);
    if (e.tag !== 0 && n === 2) {
      var r = Oi(e);
      r !== 0 && (t = r, n = ia(e, r));
    }
    if (n === 1) throw n = cl, nr(e, 0), Ln(e, t), wt(e, We()), n;
    if (n === 6) throw Error(u(345));
    return e.finishedWork = e.current.alternate, e.finishedLanes = t, rr(e, kt, hn), wt(e, We()), null;
  }
  function aa(e, t) {
    var n = Ce;
    Ce |= 1;
    try {
      return e(t);
    } finally {
      Ce = n, Ce === 0 && (Tr = We() + 500, Zl && zn());
    }
  }
  function tr(e) {
    Rn !== null && Rn.tag === 0 && (Ce & 6) === 0 && Pr();
    var t = Ce;
    Ce |= 1;
    var n = Lt.transition, r = Pe;
    try {
      if (Lt.transition = null, Pe = 1, e) return e();
    } finally {
      Pe = r, Lt.transition = n, Ce = t, (Ce & 6) === 0 && zn();
    }
  }
  function sa() {
    Et = Mr.current, Oe(Mr);
  }
  function nr(e, t) {
    e.finishedWork = null, e.finishedLanes = 0;
    var n = e.timeoutHandle;
    if (n !== -1 && (e.timeoutHandle = -1, qd(n)), Qe !== null) for (n = Qe.return; n !== null; ) {
      var r = n;
      switch (vo(r), r.tag) {
        case 1:
          r = r.type.childContextTypes, r != null && Ql();
          break;
        case 3:
          Cr(), Oe(vt), Oe(ut), To();
          break;
        case 5:
          zo(r);
          break;
        case 4:
          Cr();
          break;
        case 13:
          Oe(Ae);
          break;
        case 19:
          Oe(Ae);
          break;
        case 10:
          So(r.type._context);
          break;
        case 22:
        case 23:
          sa();
      }
      n = n.return;
    }
    if (nt = e, Qe = e = $n(e.current, null), st = Et = t, qe = 0, cl = null, ta = hi = er = 0, kt = dl = null, Kn !== null) {
      for (t = 0; t < Kn.length; t++) if (n = Kn[t], r = n.interleaved, r !== null) {
        n.interleaved = null;
        var l = r.next, i = n.pending;
        if (i !== null) {
          var a = i.next;
          i.next = l, r.next = a;
        }
        n.pending = r;
      }
      Kn = null;
    }
    return e;
  }
  function Ju(e, t) {
    do {
      var n = Qe;
      try {
        if (bo(), li.current = si, ii) {
          for (var r = Fe.memoizedState; r !== null; ) {
            var l = r.queue;
            l !== null && (l.pending = null), r = r.next;
          }
          ii = !1;
        }
        if (Jn = 0, tt = Ke = Fe = null, ll = !1, il = 0, ea.current = null, n === null || n.return === null) {
          qe = 1, cl = t, Qe = null;
          break;
        }
        e: {
          var i = e, a = n.return, d = n, p = t;
          if (t = st, d.flags |= 32768, p !== null && typeof p == "object" && typeof p.then == "function") {
            var b = p, C = d, E = C.tag;
            if ((C.mode & 1) === 0 && (E === 0 || E === 11 || E === 15)) {
              var N = C.alternate;
              N ? (C.updateQueue = N.updateQueue, C.memoizedState = N.memoizedState, C.lanes = N.lanes) : (C.updateQueue = null, C.memoizedState = null);
            }
            var Z = ju(a);
            if (Z !== null) {
              Z.flags &= -257, Nu(Z, a, d, i, t), Z.mode & 1 && Su(i, b, t), t = Z, p = b;
              var ee = t.updateQueue;
              if (ee === null) {
                var ne = /* @__PURE__ */ new Set();
                ne.add(p), t.updateQueue = ne;
              } else ee.add(p);
              break e;
            } else {
              if ((t & 1) === 0) {
                Su(i, b, t), ua();
                break e;
              }
              p = Error(u(426));
            }
          } else if (Ie && d.mode & 1) {
            var Be = ju(a);
            if (Be !== null) {
              (Be.flags & 65536) === 0 && (Be.flags |= 256), Nu(Be, a, d, i, t), ko(Er(p, d));
              break e;
            }
          }
          i = p = Er(p, d), qe !== 4 && (qe = 2), dl === null ? dl = [i] : dl.push(i), i = a;
          do {
            switch (i.tag) {
              case 3:
                i.flags |= 65536, t &= -t, i.lanes |= t;
                var v = wu(i, p, t);
                Zs(i, v);
                break e;
              case 1:
                d = p;
                var g = i.type, y = i.stateNode;
                if ((i.flags & 128) === 0 && (typeof g.getDerivedStateFromError == "function" || y !== null && typeof y.componentDidCatch == "function" && (_n === null || !_n.has(y)))) {
                  i.flags |= 65536, t &= -t, i.lanes |= t;
                  var R = bu(i, d, t);
                  Zs(i, R);
                  break e;
                }
            }
            i = i.return;
          } while (i !== null);
        }
        nc(n);
      } catch (le) {
        t = le, Qe === n && n !== null && (Qe = n = n.return);
        continue;
      }
      break;
    } while (!0);
  }
  function ec() {
    var e = mi.current;
    return mi.current = si, e === null ? si : e;
  }
  function ua() {
    (qe === 0 || qe === 3 || qe === 2) && (qe = 4), nt === null || (er & 268435455) === 0 && (hi & 268435455) === 0 || Ln(nt, st);
  }
  function wi(e, t) {
    var n = Ce;
    Ce |= 2;
    var r = ec();
    (nt !== e || st !== t) && (hn = null, nr(e, t));
    do
      try {
        jf();
        break;
      } catch (l) {
        Ju(e, l);
      }
    while (!0);
    if (bo(), Ce = n, mi.current = r, Qe !== null) throw Error(u(261));
    return nt = null, st = 0, qe;
  }
  function jf() {
    for (; Qe !== null; ) tc(Qe);
  }
  function Nf() {
    for (; Qe !== null && !Xc(); ) tc(Qe);
  }
  function tc(e) {
    var t = ic(e.alternate, e, Et);
    e.memoizedProps = e.pendingProps, t === null ? nc(e) : Qe = t, ea.current = null;
  }
  function nc(e) {
    var t = e;
    do {
      var n = t.alternate;
      if (e = t.return, (t.flags & 32768) === 0) {
        if (n = vf(n, t, Et), n !== null) {
          Qe = n;
          return;
        }
      } else {
        if (n = xf(n, t), n !== null) {
          n.flags &= 32767, Qe = n;
          return;
        }
        if (e !== null) e.flags |= 32768, e.subtreeFlags = 0, e.deletions = null;
        else {
          qe = 6, Qe = null;
          return;
        }
      }
      if (t = t.sibling, t !== null) {
        Qe = t;
        return;
      }
      Qe = t = e;
    } while (t !== null);
    qe === 0 && (qe = 5);
  }
  function rr(e, t, n) {
    var r = Pe, l = Lt.transition;
    try {
      Lt.transition = null, Pe = 1, Cf(e, t, n, r);
    } finally {
      Lt.transition = l, Pe = r;
    }
    return null;
  }
  function Cf(e, t, n, r) {
    do
      Pr();
    while (Rn !== null);
    if ((Ce & 6) !== 0) throw Error(u(327));
    n = e.finishedWork;
    var l = e.finishedLanes;
    if (n === null) return null;
    if (e.finishedWork = null, e.finishedLanes = 0, n === e.current) throw Error(u(177));
    e.callbackNode = null, e.callbackPriority = 0;
    var i = n.lanes | n.childLanes;
    if (id(e, i), e === nt && (Qe = nt = null, st = 0), (n.subtreeFlags & 2064) === 0 && (n.flags & 2064) === 0 || vi || (vi = !0, oc(Nl, function() {
      return Pr(), null;
    })), i = (n.flags & 15990) !== 0, (n.subtreeFlags & 15990) !== 0 || i) {
      i = Lt.transition, Lt.transition = null;
      var a = Pe;
      Pe = 1;
      var d = Ce;
      Ce |= 4, ea.current = null, kf(e, n), Qu(n, e), Bd(so), _l = !!ao, so = ao = null, e.current = n, wf(n), Yc(), Ce = d, Pe = a, Lt.transition = i;
    } else e.current = n;
    if (vi && (vi = !1, Rn = e, xi = l), i = e.pendingLanes, i === 0 && (_n = null), Jc(n.stateNode), wt(e, We()), t !== null) for (r = e.onRecoverableError, n = 0; n < t.length; n++) l = t[n], r(l.value, { componentStack: l.stack, digest: l.digest });
    if (gi) throw gi = !1, e = ra, ra = null, e;
    return (xi & 1) !== 0 && e.tag !== 0 && Pr(), i = e.pendingLanes, (i & 1) !== 0 ? e === la ? fl++ : (fl = 0, la = e) : fl = 0, zn(), null;
  }
  function Pr() {
    if (Rn !== null) {
      var e = Wa(xi), t = Lt.transition, n = Pe;
      try {
        if (Lt.transition = null, Pe = 16 > e ? 16 : e, Rn === null) var r = !1;
        else {
          if (e = Rn, Rn = null, xi = 0, (Ce & 6) !== 0) throw Error(u(331));
          var l = Ce;
          for (Ce |= 4, K = e.current; K !== null; ) {
            var i = K, a = i.child;
            if ((K.flags & 16) !== 0) {
              var d = i.deletions;
              if (d !== null) {
                for (var p = 0; p < d.length; p++) {
                  var b = d[p];
                  for (K = b; K !== null; ) {
                    var C = K;
                    switch (C.tag) {
                      case 0:
                      case 11:
                      case 15:
                        ul(8, C, i);
                    }
                    var E = C.child;
                    if (E !== null) E.return = C, K = E;
                    else for (; K !== null; ) {
                      C = K;
                      var N = C.sibling, Z = C.return;
                      if (Uu(C), C === b) {
                        K = null;
                        break;
                      }
                      if (N !== null) {
                        N.return = Z, K = N;
                        break;
                      }
                      K = Z;
                    }
                  }
                }
                var ee = i.alternate;
                if (ee !== null) {
                  var ne = ee.child;
                  if (ne !== null) {
                    ee.child = null;
                    do {
                      var Be = ne.sibling;
                      ne.sibling = null, ne = Be;
                    } while (ne !== null);
                  }
                }
                K = i;
              }
            }
            if ((i.subtreeFlags & 2064) !== 0 && a !== null) a.return = i, K = a;
            else e: for (; K !== null; ) {
              if (i = K, (i.flags & 2048) !== 0) switch (i.tag) {
                case 0:
                case 11:
                case 15:
                  ul(9, i, i.return);
              }
              var v = i.sibling;
              if (v !== null) {
                v.return = i.return, K = v;
                break e;
              }
              K = i.return;
            }
          }
          var g = e.current;
          for (K = g; K !== null; ) {
            a = K;
            var y = a.child;
            if ((a.subtreeFlags & 2064) !== 0 && y !== null) y.return = a, K = y;
            else e: for (a = g; K !== null; ) {
              if (d = K, (d.flags & 2048) !== 0) try {
                switch (d.tag) {
                  case 0:
                  case 11:
                  case 15:
                    pi(9, d);
                }
              } catch (le) {
                He(d, d.return, le);
              }
              if (d === a) {
                K = null;
                break e;
              }
              var R = d.sibling;
              if (R !== null) {
                R.return = d.return, K = R;
                break e;
              }
              K = d.return;
            }
          }
          if (Ce = l, zn(), en && typeof en.onPostCommitFiberRoot == "function") try {
            en.onPostCommitFiberRoot(Cl, e);
          } catch {
          }
          r = !0;
        }
        return r;
      } finally {
        Pe = n, Lt.transition = t;
      }
    }
    return !1;
  }
  function rc(e, t, n) {
    t = Er(n, t), t = wu(e, t, 1), e = Tn(e, t, 1), t = mt(), e !== null && ($r(e, 1, t), wt(e, t));
  }
  function He(e, t, n) {
    if (e.tag === 3) rc(e, e, n);
    else for (; t !== null; ) {
      if (t.tag === 3) {
        rc(t, e, n);
        break;
      } else if (t.tag === 1) {
        var r = t.stateNode;
        if (typeof t.type.getDerivedStateFromError == "function" || typeof r.componentDidCatch == "function" && (_n === null || !_n.has(r))) {
          e = Er(n, e), e = bu(t, e, 1), t = Tn(t, e, 1), e = mt(), t !== null && ($r(t, 1, e), wt(t, e));
          break;
        }
      }
      t = t.return;
    }
  }
  function Ef(e, t, n) {
    var r = e.pingCache;
    r !== null && r.delete(t), t = mt(), e.pingedLanes |= e.suspendedLanes & n, nt === e && (st & n) === n && (qe === 4 || qe === 3 && (st & 130023424) === st && 500 > We() - na ? nr(e, 0) : ta |= n), wt(e, t);
  }
  function lc(e, t) {
    t === 0 && ((e.mode & 1) === 0 ? t = 1 : (t = zl, zl <<= 1, (zl & 130023424) === 0 && (zl = 4194304)));
    var n = mt();
    e = fn(e, t), e !== null && ($r(e, t, n), wt(e, n));
  }
  function zf(e) {
    var t = e.memoizedState, n = 0;
    t !== null && (n = t.retryLane), lc(e, n);
  }
  function Mf(e, t) {
    var n = 0;
    switch (e.tag) {
      case 13:
        var r = e.stateNode, l = e.memoizedState;
        l !== null && (n = l.retryLane);
        break;
      case 19:
        r = e.stateNode;
        break;
      default:
        throw Error(u(314));
    }
    r !== null && r.delete(t), lc(e, n);
  }
  var ic;
  ic = function(e, t, n) {
    if (e !== null) if (e.memoizedProps !== t.pendingProps || vt.current) yt = !0;
    else {
      if ((e.lanes & n) === 0 && (t.flags & 128) === 0) return yt = !1, gf(e, t, n);
      yt = (e.flags & 131072) !== 0;
    }
    else yt = !1, Ie && (t.flags & 1048576) !== 0 && Is(t, Yl, t.index);
    switch (t.lanes = 0, t.tag) {
      case 2:
        var r = t.type;
        di(e, t), e = t.pendingProps;
        var l = yr(t, ut.current);
        Nr(t, n), l = Ro(null, t, r, e, l, n);
        var i = Do();
        return t.flags |= 1, typeof l == "object" && l !== null && typeof l.render == "function" && l.$$typeof === void 0 ? (t.tag = 1, t.memoizedState = null, t.updateQueue = null, xt(r) ? (i = !0, Gl(t)) : i = !1, t.memoizedState = l.state !== null && l.state !== void 0 ? l.state : null, Co(t), l.updater = ui, t.stateNode = l, l._reactInternals = t, Fo(t, r, e, n), t = Wo(null, t, r, !0, i, n)) : (t.tag = 0, Ie && i && go(t), pt(null, t, l, n), t = t.child), t;
      case 16:
        r = t.elementType;
        e: {
          switch (di(e, t), e = t.pendingProps, l = r._init, r = l(r._payload), t.type = r, l = t.tag = Pf(r), e = Bt(r, e), l) {
            case 0:
              t = Vo(null, t, r, e, n);
              break e;
            case 1:
              t = Pu(null, t, r, e, n);
              break e;
            case 11:
              t = Cu(null, t, r, e, n);
              break e;
            case 14:
              t = Eu(null, t, r, Bt(r.type, e), n);
              break e;
          }
          throw Error(u(
            306,
            r,
            ""
          ));
        }
        return t;
      case 0:
        return r = t.type, l = t.pendingProps, l = t.elementType === r ? l : Bt(r, l), Vo(e, t, r, l, n);
      case 1:
        return r = t.type, l = t.pendingProps, l = t.elementType === r ? l : Bt(r, l), Pu(e, t, r, l, n);
      case 3:
        e: {
          if (_u(t), e === null) throw Error(u(387));
          r = t.pendingProps, i = t.memoizedState, l = i.element, Gs(e, t), ni(t, r, null, n);
          var a = t.memoizedState;
          if (r = a.element, i.isDehydrated) if (i = { element: r, isDehydrated: !1, cache: a.cache, pendingSuspenseBoundaries: a.pendingSuspenseBoundaries, transitions: a.transitions }, t.updateQueue.baseState = i, t.memoizedState = i, t.flags & 256) {
            l = Er(Error(u(423)), t), t = Ru(e, t, r, n, l);
            break e;
          } else if (r !== l) {
            l = Er(Error(u(424)), t), t = Ru(e, t, r, n, l);
            break e;
          } else for (Ct = Nn(t.stateNode.containerInfo.firstChild), Nt = t, Ie = !0, Wt = null, n = Bs(t, null, r, n), t.child = n; n; ) n.flags = n.flags & -3 | 4096, n = n.sibling;
          else {
            if (br(), r === l) {
              t = mn(e, t, n);
              break e;
            }
            pt(e, t, r, n);
          }
          t = t.child;
        }
        return t;
      case 5:
        return Ys(t), e === null && yo(t), r = t.type, l = t.pendingProps, i = e !== null ? e.memoizedProps : null, a = l.children, uo(r, l) ? a = null : i !== null && uo(r, i) && (t.flags |= 32), Tu(e, t), pt(e, t, a, n), t.child;
      case 6:
        return e === null && yo(t), null;
      case 13:
        return Du(e, t, n);
      case 4:
        return Eo(t, t.stateNode.containerInfo), r = t.pendingProps, e === null ? t.child = Sr(t, null, r, n) : pt(e, t, r, n), t.child;
      case 11:
        return r = t.type, l = t.pendingProps, l = t.elementType === r ? l : Bt(r, l), Cu(e, t, r, l, n);
      case 7:
        return pt(e, t, t.pendingProps, n), t.child;
      case 8:
        return pt(e, t, t.pendingProps.children, n), t.child;
      case 12:
        return pt(e, t, t.pendingProps.children, n), t.child;
      case 10:
        e: {
          if (r = t.type._context, l = t.pendingProps, i = t.memoizedProps, a = l.value, _e(Jl, r._currentValue), r._currentValue = a, i !== null) if (Vt(i.value, a)) {
            if (i.children === l.children && !vt.current) {
              t = mn(e, t, n);
              break e;
            }
          } else for (i = t.child, i !== null && (i.return = t); i !== null; ) {
            var d = i.dependencies;
            if (d !== null) {
              a = i.child;
              for (var p = d.firstContext; p !== null; ) {
                if (p.context === r) {
                  if (i.tag === 1) {
                    p = pn(-1, n & -n), p.tag = 2;
                    var b = i.updateQueue;
                    if (b !== null) {
                      b = b.shared;
                      var C = b.pending;
                      C === null ? p.next = p : (p.next = C.next, C.next = p), b.pending = p;
                    }
                  }
                  i.lanes |= n, p = i.alternate, p !== null && (p.lanes |= n), jo(
                    i.return,
                    n,
                    t
                  ), d.lanes |= n;
                  break;
                }
                p = p.next;
              }
            } else if (i.tag === 10) a = i.type === t.type ? null : i.child;
            else if (i.tag === 18) {
              if (a = i.return, a === null) throw Error(u(341));
              a.lanes |= n, d = a.alternate, d !== null && (d.lanes |= n), jo(a, n, t), a = i.sibling;
            } else a = i.child;
            if (a !== null) a.return = i;
            else for (a = i; a !== null; ) {
              if (a === t) {
                a = null;
                break;
              }
              if (i = a.sibling, i !== null) {
                i.return = a.return, a = i;
                break;
              }
              a = a.return;
            }
            i = a;
          }
          pt(e, t, l.children, n), t = t.child;
        }
        return t;
      case 9:
        return l = t.type, r = t.pendingProps.children, Nr(t, n), l = Rt(l), r = r(l), t.flags |= 1, pt(e, t, r, n), t.child;
      case 14:
        return r = t.type, l = Bt(r, t.pendingProps), l = Bt(r.type, l), Eu(e, t, r, l, n);
      case 15:
        return zu(e, t, t.type, t.pendingProps, n);
      case 17:
        return r = t.type, l = t.pendingProps, l = t.elementType === r ? l : Bt(r, l), di(e, t), t.tag = 1, xt(r) ? (e = !0, Gl(t)) : e = !1, Nr(t, n), yu(t, r, l), Fo(t, r, l, n), Wo(null, t, r, !0, e, n);
      case 19:
        return $u(e, t, n);
      case 22:
        return Mu(e, t, n);
    }
    throw Error(u(156, t.tag));
  };
  function oc(e, t) {
    return Jt(e, t);
  }
  function Tf(e, t, n, r) {
    this.tag = e, this.key = n, this.sibling = this.child = this.return = this.stateNode = this.type = this.elementType = null, this.index = 0, this.ref = null, this.pendingProps = t, this.dependencies = this.memoizedState = this.updateQueue = this.memoizedProps = null, this.mode = r, this.subtreeFlags = this.flags = 0, this.deletions = null, this.childLanes = this.lanes = 0, this.alternate = null;
  }
  function $t(e, t, n, r) {
    return new Tf(e, t, n, r);
  }
  function ca(e) {
    return e = e.prototype, !(!e || !e.isReactComponent);
  }
  function Pf(e) {
    if (typeof e == "function") return ca(e) ? 1 : 0;
    if (e != null) {
      if (e = e.$$typeof, e === be) return 11;
      if (e === oe) return 14;
    }
    return 2;
  }
  function $n(e, t) {
    var n = e.alternate;
    return n === null ? (n = $t(e.tag, t, e.key, e.mode), n.elementType = e.elementType, n.type = e.type, n.stateNode = e.stateNode, n.alternate = e, e.alternate = n) : (n.pendingProps = t, n.type = e.type, n.flags = 0, n.subtreeFlags = 0, n.deletions = null), n.flags = e.flags & 14680064, n.childLanes = e.childLanes, n.lanes = e.lanes, n.child = e.child, n.memoizedProps = e.memoizedProps, n.memoizedState = e.memoizedState, n.updateQueue = e.updateQueue, t = e.dependencies, n.dependencies = t === null ? null : { lanes: t.lanes, firstContext: t.firstContext }, n.sibling = e.sibling, n.index = e.index, n.ref = e.ref, n;
  }
  function bi(e, t, n, r, l, i) {
    var a = 2;
    if (r = e, typeof e == "function") ca(e) && (a = 1);
    else if (typeof e == "string") a = 5;
    else e: switch (e) {
      case X:
        return lr(n.children, l, i, t);
      case Y:
        a = 8, l |= 8;
        break;
      case ie:
        return e = $t(12, n, t, l | 2), e.elementType = ie, e.lanes = i, e;
      case Se:
        return e = $t(13, n, t, l), e.elementType = Se, e.lanes = i, e;
      case F:
        return e = $t(19, n, t, l), e.elementType = F, e.lanes = i, e;
      case me:
        return Si(n, l, i, t);
      default:
        if (typeof e == "object" && e !== null) switch (e.$$typeof) {
          case T:
            a = 10;
            break e;
          case Me:
            a = 9;
            break e;
          case be:
            a = 11;
            break e;
          case oe:
            a = 14;
            break e;
          case ye:
            a = 16, r = null;
            break e;
        }
        throw Error(u(130, e == null ? e : typeof e, ""));
    }
    return t = $t(a, n, t, l), t.elementType = e, t.type = r, t.lanes = i, t;
  }
  function lr(e, t, n, r) {
    return e = $t(7, e, r, t), e.lanes = n, e;
  }
  function Si(e, t, n, r) {
    return e = $t(22, e, r, t), e.elementType = me, e.lanes = n, e.stateNode = { isHidden: !1 }, e;
  }
  function da(e, t, n) {
    return e = $t(6, e, null, t), e.lanes = n, e;
  }
  function fa(e, t, n) {
    return t = $t(4, e.children !== null ? e.children : [], e.key, t), t.lanes = n, t.stateNode = { containerInfo: e.containerInfo, pendingChildren: null, implementation: e.implementation }, t;
  }
  function _f(e, t, n, r, l) {
    this.tag = t, this.containerInfo = e, this.finishedWork = this.pingCache = this.current = this.pendingChildren = null, this.timeoutHandle = -1, this.callbackNode = this.pendingContext = this.context = null, this.callbackPriority = 0, this.eventTimes = Ii(0), this.expirationTimes = Ii(-1), this.entangledLanes = this.finishedLanes = this.mutableReadLanes = this.expiredLanes = this.pingedLanes = this.suspendedLanes = this.pendingLanes = 0, this.entanglements = Ii(0), this.identifierPrefix = r, this.onRecoverableError = l, this.mutableSourceEagerHydrationData = null;
  }
  function pa(e, t, n, r, l, i, a, d, p) {
    return e = new _f(e, t, n, d, p), t === 1 ? (t = 1, i === !0 && (t |= 8)) : t = 0, i = $t(3, null, null, t), e.current = i, i.stateNode = e, i.memoizedState = { element: r, isDehydrated: n, cache: null, transitions: null, pendingSuspenseBoundaries: null }, Co(i), e;
  }
  function Rf(e, t, n) {
    var r = 3 < arguments.length && arguments[3] !== void 0 ? arguments[3] : null;
    return { $$typeof: L, key: r == null ? null : "" + r, children: e, containerInfo: t, implementation: n };
  }
  function ac(e) {
    if (!e) return En;
    e = e._reactInternals;
    e: {
      if (h(e) !== e || e.tag !== 1) throw Error(u(170));
      var t = e;
      do {
        switch (t.tag) {
          case 3:
            t = t.stateNode.context;
            break e;
          case 1:
            if (xt(t.type)) {
              t = t.stateNode.__reactInternalMemoizedMergedChildContext;
              break e;
            }
        }
        t = t.return;
      } while (t !== null);
      throw Error(u(171));
    }
    if (e.tag === 1) {
      var n = e.type;
      if (xt(n)) return Ls(e, n, t);
    }
    return t;
  }
  function sc(e, t, n, r, l, i, a, d, p) {
    return e = pa(n, r, !0, e, l, i, a, d, p), e.context = ac(null), n = e.current, r = mt(), l = Dn(n), i = pn(r, l), i.callback = t ?? null, Tn(n, i, l), e.current.lanes = l, $r(e, l, r), wt(e, r), e;
  }
  function ji(e, t, n, r) {
    var l = t.current, i = mt(), a = Dn(l);
    return n = ac(n), t.context === null ? t.context = n : t.pendingContext = n, t = pn(i, a), t.payload = { element: e }, r = r === void 0 ? null : r, r !== null && (t.callback = r), e = Tn(l, t, a), e !== null && (Zt(e, l, a, i), ti(e, l, a)), a;
  }
  function Ni(e) {
    if (e = e.current, !e.child) return null;
    switch (e.child.tag) {
      case 5:
        return e.child.stateNode;
      default:
        return e.child.stateNode;
    }
  }
  function uc(e, t) {
    if (e = e.memoizedState, e !== null && e.dehydrated !== null) {
      var n = e.retryLane;
      e.retryLane = n !== 0 && n < t ? n : t;
    }
  }
  function ma(e, t) {
    uc(e, t), (e = e.alternate) && uc(e, t);
  }
  function Df() {
    return null;
  }
  var cc = typeof reportError == "function" ? reportError : function(e) {
    console.error(e);
  };
  function ha(e) {
    this._internalRoot = e;
  }
  Ci.prototype.render = ha.prototype.render = function(e) {
    var t = this._internalRoot;
    if (t === null) throw Error(u(409));
    ji(e, t, null, null);
  }, Ci.prototype.unmount = ha.prototype.unmount = function() {
    var e = this._internalRoot;
    if (e !== null) {
      this._internalRoot = null;
      var t = e.containerInfo;
      tr(function() {
        ji(null, e, null, null);
      }), t[sn] = null;
    }
  };
  function Ci(e) {
    this._internalRoot = e;
  }
  Ci.prototype.unstable_scheduleHydration = function(e) {
    if (e) {
      var t = Ga();
      e = { blockedOn: null, target: e, priority: t };
      for (var n = 0; n < bn.length && t !== 0 && t < bn[n].priority; n++) ;
      bn.splice(n, 0, e), n === 0 && Ya(e);
    }
  };
  function ga(e) {
    return !(!e || e.nodeType !== 1 && e.nodeType !== 9 && e.nodeType !== 11);
  }
  function Ei(e) {
    return !(!e || e.nodeType !== 1 && e.nodeType !== 9 && e.nodeType !== 11 && (e.nodeType !== 8 || e.nodeValue !== " react-mount-point-unstable "));
  }
  function dc() {
  }
  function Lf(e, t, n, r, l) {
    if (l) {
      if (typeof r == "function") {
        var i = r;
        r = function() {
          var b = Ni(a);
          i.call(b);
        };
      }
      var a = sc(t, r, e, 0, null, !1, !1, "", dc);
      return e._reactRootContainer = a, e[sn] = a.current, Yr(e.nodeType === 8 ? e.parentNode : e), tr(), a;
    }
    for (; l = e.lastChild; ) e.removeChild(l);
    if (typeof r == "function") {
      var d = r;
      r = function() {
        var b = Ni(p);
        d.call(b);
      };
    }
    var p = pa(e, 0, !1, null, null, !1, !1, "", dc);
    return e._reactRootContainer = p, e[sn] = p.current, Yr(e.nodeType === 8 ? e.parentNode : e), tr(function() {
      ji(t, p, n, r);
    }), p;
  }
  function zi(e, t, n, r, l) {
    var i = n._reactRootContainer;
    if (i) {
      var a = i;
      if (typeof l == "function") {
        var d = l;
        l = function() {
          var p = Ni(a);
          d.call(p);
        };
      }
      ji(t, a, e, l);
    } else a = Lf(n, t, e, l, r);
    return Ni(a);
  }
  Ba = function(e) {
    switch (e.tag) {
      case 3:
        var t = e.stateNode;
        if (t.current.memoizedState.isDehydrated) {
          var n = Lr(t.pendingLanes);
          n !== 0 && (Ai(t, n | 1), wt(t, We()), (Ce & 6) === 0 && (Tr = We() + 500, zn()));
        }
        break;
      case 13:
        tr(function() {
          var r = fn(e, 1);
          if (r !== null) {
            var l = mt();
            Zt(r, e, 1, l);
          }
        }), ma(e, 1);
    }
  }, Fi = function(e) {
    if (e.tag === 13) {
      var t = fn(e, 134217728);
      if (t !== null) {
        var n = mt();
        Zt(t, e, 134217728, n);
      }
      ma(e, 134217728);
    }
  }, Qa = function(e) {
    if (e.tag === 13) {
      var t = Dn(e), n = fn(e, t);
      if (n !== null) {
        var r = mt();
        Zt(n, e, t, r);
      }
      ma(e, t);
    }
  }, Ga = function() {
    return Pe;
  }, Za = function(e, t) {
    var n = Pe;
    try {
      return Pe = e, t();
    } finally {
      Pe = n;
    }
  }, Rr = function(e, t, n) {
    switch (t) {
      case "input":
        if (It(e, n), t = n.name, n.type === "radio" && t != null) {
          for (n = e; n.parentNode; ) n = n.parentNode;
          for (n = n.querySelectorAll("input[name=" + JSON.stringify("" + t) + '][type="radio"]'), t = 0; t < n.length; t++) {
            var r = n[t];
            if (r !== e && r.form === e.form) {
              var l = Bl(r);
              if (!l) throw Error(u(90));
              on(r), It(r, l);
            }
          }
        }
        break;
      case "textarea":
        Un(e, n);
        break;
      case "select":
        t = n.value, t != null && lt(e, !!n.multiple, t, !1);
    }
  }, wl = aa, bl = tr;
  var $f = { usingClientEntryPoint: !1, Events: [Jr, vr, Bl, kl, ar, aa] }, pl = { findFiberByHostInstance: Gn, bundleType: 0, version: "18.3.1", rendererPackageName: "react-dom" }, Of = { bundleType: pl.bundleType, version: pl.version, rendererPackageName: pl.rendererPackageName, rendererConfig: pl.rendererConfig, overrideHookState: null, overrideHookStateDeletePath: null, overrideHookStateRenamePath: null, overrideProps: null, overridePropsDeletePath: null, overridePropsRenamePath: null, setErrorHandler: null, setSuspenseHandler: null, scheduleUpdate: null, currentDispatcherRef: xe.ReactCurrentDispatcher, findHostInstanceByFiber: function(e) {
    return e = Le(e), e === null ? null : e.stateNode;
  }, findFiberByHostInstance: pl.findFiberByHostInstance || Df, findHostInstancesForRefresh: null, scheduleRefresh: null, scheduleRoot: null, setRefreshHandler: null, getCurrentFiber: null, reconcilerVersion: "18.3.1-next-f1338f8080-20240426" };
  if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u") {
    var Mi = __REACT_DEVTOOLS_GLOBAL_HOOK__;
    if (!Mi.isDisabled && Mi.supportsFiber) try {
      Cl = Mi.inject(Of), en = Mi;
    } catch {
    }
  }
  return bt.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED = $f, bt.createPortal = function(e, t) {
    var n = 2 < arguments.length && arguments[2] !== void 0 ? arguments[2] : null;
    if (!ga(t)) throw Error(u(200));
    return Rf(e, t, null, n);
  }, bt.createRoot = function(e, t) {
    if (!ga(e)) throw Error(u(299));
    var n = !1, r = "", l = cc;
    return t != null && (t.unstable_strictMode === !0 && (n = !0), t.identifierPrefix !== void 0 && (r = t.identifierPrefix), t.onRecoverableError !== void 0 && (l = t.onRecoverableError)), t = pa(e, 1, !1, null, null, n, !1, r, l), e[sn] = t.current, Yr(e.nodeType === 8 ? e.parentNode : e), new ha(t);
  }, bt.findDOMNode = function(e) {
    if (e == null) return null;
    if (e.nodeType === 1) return e;
    var t = e._reactInternals;
    if (t === void 0)
      throw typeof e.render == "function" ? Error(u(188)) : (e = Object.keys(e).join(","), Error(u(268, e)));
    return e = Le(t), e = e === null ? null : e.stateNode, e;
  }, bt.flushSync = function(e) {
    return tr(e);
  }, bt.hydrate = function(e, t, n) {
    if (!Ei(t)) throw Error(u(200));
    return zi(null, e, t, !0, n);
  }, bt.hydrateRoot = function(e, t, n) {
    if (!ga(e)) throw Error(u(405));
    var r = n != null && n.hydratedSources || null, l = !1, i = "", a = cc;
    if (n != null && (n.unstable_strictMode === !0 && (l = !0), n.identifierPrefix !== void 0 && (i = n.identifierPrefix), n.onRecoverableError !== void 0 && (a = n.onRecoverableError)), t = sc(t, null, e, 1, n ?? null, l, !1, i, a), e[sn] = t.current, Yr(e), r) for (e = 0; e < r.length; e++) n = r[e], l = n._getVersion, l = l(n._source), t.mutableSourceEagerHydrationData == null ? t.mutableSourceEagerHydrationData = [n, l] : t.mutableSourceEagerHydrationData.push(
      n,
      l
    );
    return new Ci(t);
  }, bt.render = function(e, t, n) {
    if (!Ei(t)) throw Error(u(200));
    return zi(null, e, t, !1, n);
  }, bt.unmountComponentAtNode = function(e) {
    if (!Ei(e)) throw Error(u(40));
    return e._reactRootContainer ? (tr(function() {
      zi(null, null, e, !1, function() {
        e._reactRootContainer = null, e[sn] = null;
      });
    }), !0) : !1;
  }, bt.unstable_batchedUpdates = aa, bt.unstable_renderSubtreeIntoContainer = function(e, t, n, r) {
    if (!Ei(n)) throw Error(u(200));
    if (e == null || e._reactInternals === void 0) throw Error(u(38));
    return zi(e, t, n, !1, r);
  }, bt.version = "18.3.1-next-f1338f8080-20240426", bt;
}
var yc;
function Gf() {
  if (yc) return ya.exports;
  yc = 1;
  function s() {
    if (!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" || typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"))
      try {
        __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(s);
      } catch (f) {
        console.error(f);
      }
  }
  return s(), ya.exports = Qf(), ya.exports;
}
var kc;
function Zf() {
  if (kc) return Ti;
  kc = 1;
  var s = Gf();
  return Ti.createRoot = s.createRoot, Ti.hydrateRoot = s.hydrateRoot, Ti;
}
var Xf = Zf();
/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Yf = (s) => s.replace(/([a-z0-9])([A-Z])/g, "$1-$2").toLowerCase(), Oc = (...s) => s.filter((f, u, P) => !!f && f.trim() !== "" && P.indexOf(f) === u).join(" ").trim();
/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
var Kf = {
  xmlns: "http://www.w3.org/2000/svg",
  width: 24,
  height: 24,
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 2,
  strokeLinecap: "round",
  strokeLinejoin: "round"
};
/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const qf = k.forwardRef(
  ({
    color: s = "currentColor",
    size: f = 24,
    strokeWidth: u = 2,
    absoluteStrokeWidth: P,
    className: j = "",
    children: _,
    iconNode: te,
    ...B
  }, M) => k.createElement(
    "svg",
    {
      ref: M,
      ...Kf,
      width: f,
      height: f,
      stroke: s,
      strokeWidth: P ? Number(u) * 24 / Number(f) : u,
      className: Oc("lucide", j),
      ...B
    },
    [
      ...te.map(([Q, q]) => k.createElement(Q, q)),
      ...Array.isArray(_) ? _ : [_]
    ]
  )
);
/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Ne = (s, f) => {
  const u = k.forwardRef(
    ({ className: P, ...j }, _) => k.createElement(qf, {
      ref: _,
      iconNode: f,
      className: Oc(`lucide-${Yf(s)}`, P),
      ...j
    })
  );
  return u.displayName = `${s}`, u;
};
/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Jf = Ne("CalendarClock", [
  ["path", { d: "M21 7.5V6a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h3.5", key: "1osxxc" }],
  ["path", { d: "M16 2v4", key: "4m81vk" }],
  ["path", { d: "M8 2v4", key: "1cmpym" }],
  ["path", { d: "M3 10h5", key: "r794hk" }],
  ["path", { d: "M17.5 17.5 16 16.3V14", key: "akvzfd" }],
  ["circle", { cx: "16", cy: "16", r: "6", key: "qoo3c4" }]
]);
/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const ep = Ne("Calendar", [
  ["path", { d: "M8 2v4", key: "1cmpym" }],
  ["path", { d: "M16 2v4", key: "4m81vk" }],
  ["rect", { width: "18", height: "18", x: "3", y: "4", rx: "2", key: "1hopcy" }],
  ["path", { d: "M3 10h18", key: "8toen8" }]
]);
/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const $a = Ne("Camera", [
  [
    "path",
    {
      d: "M14.5 4h-5L7 7H4a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-3l-2.5-3z",
      key: "1tc9qg"
    }
  ],
  ["circle", { cx: "12", cy: "13", r: "3", key: "1vg3eu" }]
]);
/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Ma = Ne("Check", [["path", { d: "M20 6 9 17l-5-5", key: "1gmf2c" }]]);
/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Ta = Ne("ChevronLeft", [
  ["path", { d: "m15 18-6-6 6-6", key: "1wnfg3" }]
]);
/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Pa = Ne("ChevronRight", [
  ["path", { d: "m9 18 6-6-6-6", key: "mthhwq" }]
]);
/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const _a = Ne("Clock", [
  ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
  ["polyline", { points: "12 6 12 12 16 14", key: "68esgv" }]
]);
/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const tp = Ne("Cpu", [
  ["rect", { width: "16", height: "16", x: "4", y: "4", rx: "2", key: "14l7u7" }],
  ["rect", { width: "6", height: "6", x: "9", y: "9", rx: "1", key: "5aljv4" }],
  ["path", { d: "M15 2v2", key: "13l42r" }],
  ["path", { d: "M15 20v2", key: "15mkzm" }],
  ["path", { d: "M2 15h2", key: "1gxd5l" }],
  ["path", { d: "M2 9h2", key: "1bbxkp" }],
  ["path", { d: "M20 15h2", key: "19e6y8" }],
  ["path", { d: "M20 9h2", key: "19tzq7" }],
  ["path", { d: "M9 2v2", key: "165o2o" }],
  ["path", { d: "M9 20v2", key: "i2bqo8" }]
]);
/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const np = Ne("Crosshair", [
  ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
  ["line", { x1: "22", x2: "18", y1: "12", y2: "12", key: "l9bcsi" }],
  ["line", { x1: "6", x2: "2", y1: "12", y2: "12", key: "13hhkx" }],
  ["line", { x1: "12", x2: "12", y1: "6", y2: "2", key: "10w3f3" }],
  ["line", { x1: "12", x2: "12", y1: "22", y2: "18", key: "15g9kq" }]
]);
/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const _i = Ne("Download", [
  ["path", { d: "M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4", key: "ih7n3h" }],
  ["polyline", { points: "7 10 12 15 17 10", key: "2ggqvy" }],
  ["line", { x1: "12", x2: "12", y1: "15", y2: "3", key: "1vk2je" }]
]);
/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const rp = Ne("Globe", [
  ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
  ["path", { d: "M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20", key: "13o1zl" }],
  ["path", { d: "M2 12h20", key: "9i4pu4" }]
]);
/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const lp = Ne("HardDrive", [
  ["line", { x1: "22", x2: "2", y1: "12", y2: "12", key: "1y58io" }],
  [
    "path",
    {
      d: "M5.45 5.11 2 12v6a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-6l-3.45-6.89A2 2 0 0 0 16.76 4H7.24a2 2 0 0 0-1.79 1.11z",
      key: "oot6mr"
    }
  ],
  ["line", { x1: "6", x2: "6.01", y1: "16", y2: "16", key: "sgf278" }],
  ["line", { x1: "10", x2: "10.01", y1: "16", y2: "16", key: "1l4acy" }]
]);
/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Ri = Ne("History", [
  ["path", { d: "M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8", key: "1357e3" }],
  ["path", { d: "M3 3v5h5", key: "1xhq8a" }],
  ["path", { d: "M12 7v5l4 2", key: "1fdv2h" }]
]);
/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const ip = Ne("LayoutGrid", [
  ["rect", { width: "7", height: "7", x: "3", y: "3", rx: "1", key: "1g98yp" }],
  ["rect", { width: "7", height: "7", x: "14", y: "3", rx: "1", key: "6d4xhi" }],
  ["rect", { width: "7", height: "7", x: "14", y: "14", rx: "1", key: "nxv5o0" }],
  ["rect", { width: "7", height: "7", x: "3", y: "14", rx: "1", key: "1bb6yr" }]
]);
/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const ba = Ne("Lock", [
  ["rect", { width: "18", height: "11", x: "3", y: "11", rx: "2", ry: "2", key: "1w4ew1" }],
  ["path", { d: "M7 11V7a5 5 0 0 1 10 0v4", key: "fwvmzm" }]
]);
/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const op = Ne("LogOut", [
  ["path", { d: "M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4", key: "1uf3rs" }],
  ["polyline", { points: "16 17 21 12 16 7", key: "1gabdz" }],
  ["line", { x1: "21", x2: "9", y1: "12", y2: "12", key: "1uyos4" }]
]);
/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Oa = Ne("Maximize2", [
  ["polyline", { points: "15 3 21 3 21 9", key: "mznyad" }],
  ["polyline", { points: "9 21 3 21 3 15", key: "1avn1i" }],
  ["line", { x1: "21", x2: "14", y1: "3", y2: "10", key: "ota7mn" }],
  ["line", { x1: "3", x2: "10", y1: "21", y2: "14", key: "1atl0r" }]
]);
/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const ap = Ne("Menu", [
  ["line", { x1: "4", x2: "20", y1: "12", y2: "12", key: "1e0a9i" }],
  ["line", { x1: "4", x2: "20", y1: "6", y2: "6", key: "1owob3" }],
  ["line", { x1: "4", x2: "20", y1: "18", y2: "18", key: "yk5zj1" }]
]);
/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const sp = Ne("Network", [
  ["rect", { x: "16", y: "16", width: "6", height: "6", rx: "1", key: "4q2zg0" }],
  ["rect", { x: "2", y: "16", width: "6", height: "6", rx: "1", key: "8cvhb9" }],
  ["rect", { x: "9", y: "2", width: "6", height: "6", rx: "1", key: "1egb70" }],
  ["path", { d: "M5 16v-3a1 1 0 0 1 1-1h12a1 1 0 0 1 1 1v3", key: "1jsf9p" }],
  ["path", { d: "M12 12V8", key: "2874zd" }]
]);
/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const wc = Ne("Pause", [
  ["rect", { x: "14", y: "4", width: "4", height: "16", rx: "1", key: "zuxfzm" }],
  ["rect", { x: "6", y: "4", width: "4", height: "16", rx: "1", key: "1okwgv" }]
]);
/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const bc = Ne("Play", [
  ["polygon", { points: "6 3 20 12 6 21 6 3", key: "1oa8hb" }]
]);
/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const _r = Ne("RefreshCw", [
  ["path", { d: "M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8", key: "v9h5vc" }],
  ["path", { d: "M21 3v5h-5", key: "1q7to0" }],
  ["path", { d: "M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16", key: "3uifl3" }],
  ["path", { d: "M8 16H3v5", key: "1cv678" }]
]);
/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const up = Ne("RotateCcw", [
  ["path", { d: "M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8", key: "1357e3" }],
  ["path", { d: "M3 3v5h5", key: "1xhq8a" }]
]);
/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const cp = Ne("Save", [
  [
    "path",
    {
      d: "M15.2 3a2 2 0 0 1 1.4.6l3.8 3.8a2 2 0 0 1 .6 1.4V19a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2z",
      key: "1c8476"
    }
  ],
  ["path", { d: "M17 21v-7a1 1 0 0 0-1-1H8a1 1 0 0 0-1 1v7", key: "1ydtos" }],
  ["path", { d: "M7 3v4a1 1 0 0 0 1 1h7", key: "t51u73" }]
]);
/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Ra = Ne("Scissors", [
  ["circle", { cx: "6", cy: "6", r: "3", key: "1lh9wr" }],
  ["path", { d: "M8.12 8.12 12 12", key: "1alkpv" }],
  ["path", { d: "M20 4 8.12 15.88", key: "xgtan2" }],
  ["circle", { cx: "6", cy: "18", r: "3", key: "fqmcym" }],
  ["path", { d: "M14.8 14.8 20 20", key: "ptml3r" }]
]);
/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const dp = Ne("Settings", [
  [
    "path",
    {
      d: "M12.22 2h-.44a2 2 0 0 0-2 2v.18a2 2 0 0 1-1 1.73l-.43.25a2 2 0 0 1-2 0l-.15-.08a2 2 0 0 0-2.73.73l-.22.38a2 2 0 0 0 .73 2.73l.15.1a2 2 0 0 1 1 1.72v.51a2 2 0 0 1-1 1.74l-.15.09a2 2 0 0 0-.73 2.73l.22.38a2 2 0 0 0 2.73.73l.15-.08a2 2 0 0 1 2 0l.43.25a2 2 0 0 1 1 1.73V20a2 2 0 0 0 2 2h.44a2 2 0 0 0 2-2v-.18a2 2 0 0 1 1-1.73l.43-.25a2 2 0 0 1 2 0l.15.08a2 2 0 0 0 2.73-.73l.22-.39a2 2 0 0 0-.73-2.73l-.15-.08a2 2 0 0 1-1-1.74v-.5a2 2 0 0 1 1-1.74l.15-.09a2 2 0 0 0 .73-2.73l-.22-.38a2 2 0 0 0-2.73-.73l-.15.08a2 2 0 0 1-2 0l-.43-.25a2 2 0 0 1-1-1.73V4a2 2 0 0 0-2-2z",
      key: "1qme2f"
    }
  ],
  ["circle", { cx: "12", cy: "12", r: "3", key: "1v7zrd" }]
]);
/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Ic = Ne("Shield", [
  [
    "path",
    {
      d: "M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z",
      key: "oel41y"
    }
  ]
]);
/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const fp = Ne("Sun", [
  ["circle", { cx: "12", cy: "12", r: "4", key: "4exip2" }],
  ["path", { d: "M12 2v2", key: "tus03m" }],
  ["path", { d: "M12 20v2", key: "1lh1kg" }],
  ["path", { d: "m4.93 4.93 1.41 1.41", key: "149t6j" }],
  ["path", { d: "m17.66 17.66 1.41 1.41", key: "ptbguv" }],
  ["path", { d: "M2 12h2", key: "1t8f8n" }],
  ["path", { d: "M20 12h2", key: "1q8mjw" }],
  ["path", { d: "m6.34 17.66-1.41 1.41", key: "1m8zz5" }],
  ["path", { d: "m19.07 4.93-1.41 1.41", key: "1shlcs" }]
]);
/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Ac = Ne("Video", [
  [
    "path",
    {
      d: "m16 13 5.223 3.482a.5.5 0 0 0 .777-.416V7.87a.5.5 0 0 0-.752-.432L16 10.5",
      key: "ftymec"
    }
  ],
  ["rect", { x: "2", y: "6", width: "14", height: "12", rx: "2", key: "158x01" }]
]);
/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const pp = Ne("Volume2", [
  [
    "path",
    {
      d: "M11 4.702a.705.705 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.705.705 0 0 0 11 19.298z",
      key: "uqj9uw"
    }
  ],
  ["path", { d: "M16 9a5 5 0 0 1 0 6", key: "1q6k2b" }],
  ["path", { d: "M19.364 18.364a9 9 0 0 0 0-12.728", key: "ijwkga" }]
]);
/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const mp = Ne("VolumeX", [
  [
    "path",
    {
      d: "M11 4.702a.705.705 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.705.705 0 0 0 11 19.298z",
      key: "uqj9uw"
    }
  ],
  ["line", { x1: "22", x2: "16", y1: "9", y2: "15", key: "1ewh16" }],
  ["line", { x1: "16", x2: "22", y1: "9", y2: "15", key: "5ykzw1" }]
]);
/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const hp = Ne("X", [
  ["path", { d: "M18 6 6 18", key: "1bl5f8" }],
  ["path", { d: "m6 6 12 12", key: "d8bk6v" }]
]);
/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Fc = Ne("ZoomIn", [
  ["circle", { cx: "11", cy: "11", r: "8", key: "4ej97u" }],
  ["line", { x1: "21", x2: "16.65", y1: "21", y2: "16.65", key: "13gj7c" }],
  ["line", { x1: "11", x2: "11", y1: "8", y2: "14", key: "1vmskp" }],
  ["line", { x1: "8", x2: "14", y1: "11", y2: "11", key: "durymu" }]
]);
/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Uc = Ne("ZoomOut", [
  ["circle", { cx: "11", cy: "11", r: "8", key: "4ej97u" }],
  ["line", { x1: "21", x2: "16.65", y1: "21", y2: "16.65", key: "13gj7c" }],
  ["line", { x1: "8", x2: "14", y1: "11", y2: "11", key: "durymu" }]
]);
let xl = null;
function Sa(s) {
  xl = s;
}
function hl() {
  return xl !== null;
}
async function vl(s, f) {
  const u = xl == null ? void 0 : xl();
  return u ? u.fetchWithAuth(`/api/life_dvr${s}`, f) : fetch(`api${s}`, {
    credentials: "same-origin",
    ...f
  });
}
async function Xt(s, f) {
  const u = await vl(s, {
    ...f,
    headers: {
      "Content-Type": "application/json",
      ...(f == null ? void 0 : f.headers) ?? {}
    }
  });
  if (u.status === 401)
    throw new Error("UNAUTHORIZED");
  const P = await u.text();
  let j = {};
  if (P)
    try {
      j = JSON.parse(P);
    } catch {
      const _ = P.replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim().slice(0, 120);
      throw new Error(
        u.ok ? `Risposta non valida dal server (${_ || "non JSON"})` : `HTTP ${u.status}${_ ? `: ${_}` : ""}`
      );
    }
  if (!u.ok) {
    const _ = typeof j.error == "string" && j.error ? j.error : `HTTP ${u.status}`;
    throw new Error(_);
  }
  return j;
}
async function Pi(s, f) {
  return (await Xt("/sign", {
    method: "POST",
    body: JSON.stringify({ path: s }),
    signal: f
  })).url;
}
const Je = {
  me: () => Xt("/auth/me"),
  login: (s, f) => Xt("/auth/login", {
    method: "POST",
    body: JSON.stringify({ username: s, password: f })
  }),
  logout: () => Xt("/auth/logout", { method: "POST" }),
  systemStatus: () => Xt("/system/status"),
  channels: () => Xt("/channels"),
  playbackDates: (s, f = !1) => Xt(
    `/playback/dates?channel=${s}${f ? "&refresh=1" : ""}`
  ),
  playbackFiles: (s, f) => Xt(
    `/playback/files?channel=${s}&date=${encodeURIComponent(f)}`
  ),
  settings: (s) => Xt("/settings", {
    headers: { "X-Settings-Token": s }
  }),
  unlockSettings: (s) => Xt("/settings/unlock", {
    method: "POST",
    body: JSON.stringify({ password: s })
  }),
  updateSettings: (s, f) => Xt("/settings", {
    method: "PUT",
    headers: { "X-Settings-Token": f },
    body: JSON.stringify(s)
  }),
  async negotiateWebRTC(s, f, u) {
    const P = await vl(`/live/${s}/webrtc`, {
      method: "POST",
      headers: { "Content-Type": "application/sdp" },
      body: f,
      signal: u
    });
    if (P.status === 401)
      throw new Error("UNAUTHORIZED");
    const j = await P.text();
    if (!P.ok)
      throw new Error(j || `WebRTC signaling failed (${P.status})`);
    return j;
  },
  resolveLiveStreamUrl: (s, f) => hl() ? Pi(`/api/life_dvr/live/${s}/stream.mp4`, f) : Promise.resolve(`api/live/${s}/stream.mp4`),
  fetchLiveStream: (s, f) => vl(`/live/${s}/stream.mp4`, { signal: f }),
  resolveLiveSnapshotUrl: (s, f) => hl() ? Pi(`/api/life_dvr/live/${s}/snapshot`, f) : Promise.resolve(`api/live/${s}/snapshot?t=${Date.now()}`),
  fetchPlaybackStream: (s, f, u, P, j) => hl() ? vl(`/playback/stream/${s}/${f}/${u}/${P}`, { signal: j }) : vl(
    `/playback/stream?channel=${s}&start=${f}&stop=${u}&seek=${P}`,
    { signal: j }
  ),
  resolvePlaybackStreamUrl: (s, f, u, P, j) => hl() ? Pi(
    `/api/life_dvr/playback/stream/${s}/${f}/${u}/${P}`,
    j
  ) : Promise.resolve(
    `api/playback/stream?channel=${s}&start=${f}&stop=${u}&seek=${P}`
  ),
  resolvePlaybackDownloadUrl: (s, f, u, P) => hl() ? Pi(`/api/life_dvr/playback/download/${s}/${f}/${u}`, P) : Promise.resolve(
    `api/playback/download?channel=${s}&start=${f}&stop=${u}`
  )
};
function Fn(s) {
  return new Date(s * 1e3).toLocaleTimeString("it-IT", {
    timeZone: "UTC",
    hour12: !1
  });
}
function Sc(s) {
  return s <= 0 ? "0 MB" : `${(s / (1024 * 1024)).toFixed(1)} MB`;
}
function gp({ onSuccess: s }) {
  const [f, u] = k.useState("admin"), [P, j] = k.useState(""), [_, te] = k.useState(""), [B, M] = k.useState(!1), Q = async (q) => {
    q.preventDefault(), te(""), M(!0);
    try {
      const $ = await Je.login(f.trim(), P);
      s($.user);
    } catch ($) {
      te($ instanceof Error ? $.message : "Errore di autenticazione");
    } finally {
      M(!1);
    }
  };
  return /* @__PURE__ */ o.jsx("div", { className: "login-wrap", children: /* @__PURE__ */ o.jsxs("form", { className: "card login-card", onSubmit: Q, children: [
    /* @__PURE__ */ o.jsxs("div", { className: "brand-area", style: { marginBottom: 4 }, children: [
      /* @__PURE__ */ o.jsx("div", { className: "logo-mark", children: /* @__PURE__ */ o.jsx(Ic, { size: 18 }) }),
      /* @__PURE__ */ o.jsxs("div", { children: [
        /* @__PURE__ */ o.jsx("div", { className: "brand-title", children: "Life DVR" }),
        /* @__PURE__ */ o.jsx("div", { style: { fontSize: 12, color: "var(--muted)" }, children: "Console NVR & Playback" })
      ] })
    ] }),
    /* @__PURE__ */ o.jsxs("div", { className: "field", children: [
      /* @__PURE__ */ o.jsx("label", { htmlFor: "username", children: "Utente" }),
      /* @__PURE__ */ o.jsx(
        "input",
        {
          id: "username",
          className: "input",
          value: f,
          onChange: (q) => u(q.target.value),
          autoComplete: "username",
          required: !0
        }
      )
    ] }),
    /* @__PURE__ */ o.jsxs("div", { className: "field", children: [
      /* @__PURE__ */ o.jsx("label", { htmlFor: "password", children: "Password" }),
      /* @__PURE__ */ o.jsx(
        "input",
        {
          id: "password",
          type: "password",
          className: "input",
          value: P,
          onChange: (q) => j(q.target.value),
          autoComplete: "current-password",
          required: !0
        }
      )
    ] }),
    _ && /* @__PURE__ */ o.jsx("div", { className: "alert-err", style: { padding: "8px 10px", fontSize: 12.5 }, children: _ === "UNAUTHORIZED" ? "Credenziali non valide" : _ }),
    /* @__PURE__ */ o.jsx("button", { className: "btn solid", type: "submit", disabled: B, style: { padding: "10px 14px", fontWeight: 600 }, children: B ? "Accesso..." : "Accedi" })
  ] }) });
}
const Hc = "data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7";
function vp() {
  if (typeof window > "u") return null;
  const s = window;
  return s.MediaSource ?? s.ManagedMediaSource ?? null;
}
function xp(s) {
  const f = new DataView(s.buffer, s.byteOffset, s.byteLength);
  let u = 0;
  for (; u + 8 <= s.byteLength; ) {
    const P = f.getUint32(u, !1);
    if (P < 8)
      return [new Uint8Array(s), new Uint8Array(0)];
    if (u + P > s.byteLength)
      break;
    u += P;
  }
  return u === 0 ? [null, new Uint8Array(s)] : [new Uint8Array(s.subarray(0, u)), new Uint8Array(s.subarray(u))];
}
function yp(s, f) {
  if (s.byteLength === 0) return new Uint8Array(f);
  if (f.byteLength === 0) return new Uint8Array(s);
  const u = new Uint8Array(s.byteLength + f.byteLength);
  return u.set(s, 0), u.set(f, s.byteLength), u;
}
function ir(s) {
  return s.updating ? new Promise((f) => {
    const u = () => {
      s.removeEventListener("updateend", u), s.removeEventListener("error", u), f();
    };
    s.addEventListener("updateend", u), s.addEventListener("error", u);
  }) : Promise.resolve();
}
async function jc(s, f) {
  try {
    await s.play();
  } catch {
    if (!s.muted) {
      s.muted = !0, f == null || f();
      try {
        await s.play();
      } catch {
      }
    }
  }
}
async function Vc({
  video: s,
  signal: f,
  isLive: u,
  fetchResponse: P,
  onUnsupported: j,
  onAutoMuted: _,
  onProgress: te,
  onBufferReady: B,
  onStreamEnd: M
}) {
  let Q = null, q = null;
  const $ = () => {
    q && (q.cancel().catch(() => {
    }), q = null), s.pause(), s.srcObject = null, s.hasAttribute("src") && (s.removeAttribute("src"), s.load()), Q && (URL.revokeObjectURL(Q), Q = null);
  }, m = vp();
  if (!m)
    return j(), $;
  const pe = await P(f);
  if (pe.status === 401)
    throw new Error("UNAUTHORIZED");
  if (!pe.ok || !pe.body) {
    let X = `HTTP ${pe.status}`;
    try {
      const Y = await pe.text();
      Y && (X = JSON.parse(Y).error || Y);
    } catch {
    }
    throw new Error(X);
  }
  const I = [
    pe.headers.get("Content-Type") || "",
    'video/mp4; codecs="avc1.42001F"',
    'video/mp4; codecs="avc1.42E01E"',
    'video/mp4; codecs="avc1.640029"'
  ].filter(Boolean).find((X) => m.isTypeSupported(X));
  if (!I)
    return pe.body.cancel().catch(() => {
    }), j(), $;
  const ve = new m();
  if (Q = URL.createObjectURL(ve), s.src = Q, await new Promise((X, Y) => {
    const ie = () => {
      ve.removeEventListener("sourceopen", ie), X();
    }, T = () => Y(new DOMException("Aborted", "AbortError"));
    if (f.aborted) {
      T();
      return;
    }
    f.addEventListener("abort", T, { once: !0 }), ve.addEventListener("sourceopen", ie, { once: !0 });
  }), f.aborted || ve.readyState !== "open")
    return $;
  const J = ve.addSourceBuffer(I);
  q = pe.body.getReader();
  const ke = () => {
    q == null || q.cancel().catch(() => {
    });
  };
  f.addEventListener("abort", ke, { once: !0 });
  let xe = new Uint8Array(0), ae = 0, L = !1;
  try {
    for (; !f.aborted; ) {
      const X = s.paused ? 35 : 25;
      for (; !u && !f.aborted && ve.readyState === "open" && J.buffered.length > 0 && J.buffered.end(J.buffered.length - 1) - s.currentTime > X; )
        await new Promise((F) => window.setTimeout(F, 250));
      if (f.aborted || ve.readyState !== "open") break;
      const { done: Y, value: ie } = await q.read();
      if (Y) break;
      if (!ie || ie.byteLength === 0) continue;
      xe = yp(xe, ie);
      const [T, Me] = xp(xe);
      if (xe = Me, !T || T.byteLength === 0) continue;
      if (ve.readyState !== "open" || (await ir(J), f.aborted || ve.readyState !== "open")) break;
      const be = u ? 2 : 12, Se = u ? 5 : 25;
      if (ae % 20 === 0 && J.buffered.length > 0 && !J.updating) {
        const F = J.buffered.start(0);
        s.currentTime - F > Se && (J.remove(0, s.currentTime - be), await ir(J));
      }
      if (f.aborted || ve.readyState !== "open") break;
      try {
        J.appendBuffer(T), await ir(J);
      } catch (F) {
        if (F instanceof DOMException && F.name === "QuotaExceededError" && J.buffered.length > 0 && s.currentTime - J.buffered.start(0) > 2) {
          if (await ir(J), J.remove(0, Math.max(J.buffered.start(0), s.currentTime - 2)), await ir(J), f.aborted || ve.readyState !== "open") break;
          J.appendBuffer(T), await ir(J);
        } else
          throw F;
      }
      if (ae++, B == null || B(), te == null || te(), u) {
        if (s.paused && J.buffered.length > 0 && jc(s, _), J.buffered.length > 0) {
          const F = J.buffered.end(J.buffered.length - 1), oe = J.buffered.start(0);
          F - s.currentTime > 1.2 && (s.currentTime = Math.max(oe, F - 0.15));
        }
      } else !L && J.buffered.length > 0 && (L = !0, jc(s, _));
    }
  } finally {
    f.removeEventListener("abort", ke);
  }
  if (!f.aborted && ve.readyState === "open") {
    await ir(J);
    const X = J.buffered.length > 0 ? J.buffered.end(J.buffered.length - 1) : 0;
    if (ve.readyState === "open")
      try {
        ve.endOfStream();
      } catch {
      }
    if (ae === 0)
      throw new Error("Nessun fotogramma ricevuto dallo stream playback");
    M == null || M({ chunksAppended: ae, bufferedEndSec: X });
  }
  return $;
}
const zt = 1, Wc = 4, Nc = 0.5;
function Da(s, f, u) {
  return Math.max(f, Math.min(u, s));
}
function ja(s, f, u) {
  if (f <= 1 || !s) return { x: 0, y: 0 };
  const P = s.clientWidth, j = s.clientHeight, _ = Math.max(0, P * (f - 1) / 2), te = Math.max(0, j * (f - 1) / 2);
  return {
    x: Da(u.x, -_, _),
    y: Da(u.y, -te, te)
  };
}
function Cc(s, f) {
  return Math.hypot(s.clientX - f.clientX, s.clientY - f.clientY);
}
function Bc(s) {
  const f = k.useRef(null), [u, P] = k.useState(zt), [j, _] = k.useState({ x: 0, y: 0 }), [te, B] = k.useState(!1), M = k.useRef(zt), Q = k.useRef({ active: !1, pointerId: -1, startX: 0, startY: 0, origPanX: 0, origPanY: 0, moved: !1 }), q = k.useRef({ active: !1, startDist: 0, startZoom: zt }), $ = k.useRef(!1), m = k.useCallback((L) => {
    const X = Math.round(Da(L, zt, Wc) * 100) / 100;
    M.current = X, P(X), _((Y) => ja(f.current, X, Y));
  }, []), pe = k.useCallback(() => {
    M.current = zt, P(zt), _({ x: 0, y: 0 }), B(!1), Q.current.active = !1, q.current.active = !1;
  }, []);
  k.useEffect(() => {
    pe();
  }, [s, pe]), k.useEffect(() => {
    const L = f.current;
    if (!L || typeof ResizeObserver > "u") return;
    const X = new ResizeObserver(() => {
      _((Y) => ja(L, M.current, Y));
    });
    return X.observe(L), () => X.disconnect();
  }, []), k.useEffect(() => {
    const L = f.current;
    if (!L) return;
    const X = (T) => {
      if (T.touches.length === 2) {
        T.preventDefault();
        const Me = Cc(T.touches[0], T.touches[1]);
        Me > 0 && (q.current = {
          active: !0,
          startDist: Me,
          startZoom: M.current
        }, Q.current.active = !1, B(!1), $.current = !0);
      }
    }, Y = (T) => {
      if (T.touches.length >= 2) {
        T.preventDefault();
        const Me = Cc(T.touches[0], T.touches[1]);
        if (!q.current.active) {
          Me > 0 && (q.current = {
            active: !0,
            startDist: Me,
            startZoom: M.current
          });
          return;
        }
        q.current.startDist > 0 && m(q.current.startZoom * (Me / q.current.startDist));
      }
    }, ie = (T) => {
      T.touches.length < 2 && q.current.active && (q.current.active = !1, window.setTimeout(() => {
        $.current = !1;
      }, 80));
    };
    return L.addEventListener("touchstart", X, { passive: !1 }), L.addEventListener("touchmove", Y, { passive: !1 }), L.addEventListener("touchend", ie), L.addEventListener("touchcancel", ie), () => {
      L.removeEventListener("touchstart", X), L.removeEventListener("touchmove", Y), L.removeEventListener("touchend", ie), L.removeEventListener("touchcancel", ie);
    };
  }, [m]);
  const je = k.useCallback(() => {
    m(M.current + Nc);
  }, [m]), ue = k.useCallback(() => {
    m(M.current - Nc);
  }, [m]), I = k.useCallback(
    (L) => {
      const X = typeof document < "u" && document.fullscreenElement !== null;
      if (M.current <= zt && !L.ctrlKey && !X) return;
      L.preventDefault(), L.stopPropagation();
      const Y = L.deltaY < 0 ? 0.25 : -0.25;
      m(M.current + Y);
    },
    [m]
  ), ve = k.useCallback(
    (L) => {
      var X, Y;
      q.current.active || L.button !== 0 && L.pointerType === "mouse" || M.current > zt && ((Y = (X = L.currentTarget).setPointerCapture) == null || Y.call(X, L.pointerId), Q.current = {
        active: !0,
        pointerId: L.pointerId,
        startX: L.clientX,
        startY: L.clientY,
        origPanX: j.x,
        origPanY: j.y,
        moved: !1
      }, B(!0));
    },
    [j]
  ), J = k.useCallback((L) => {
    if (!q.current.active && Q.current.active && Q.current.pointerId === L.pointerId && M.current > zt) {
      const X = L.clientX - Q.current.startX, Y = L.clientY - Q.current.startY;
      (Math.abs(X) > 4 || Math.abs(Y) > 4) && (Q.current.moved = !0, $.current = !0);
      const ie = ja(f.current, M.current, {
        x: Q.current.origPanX + X,
        y: Q.current.origPanY + Y
      });
      _(ie);
    }
  }, []), ke = k.useCallback((L) => {
    Q.current.active && Q.current.pointerId === L.pointerId && (Q.current.active = !1, B(!1)), $.current && window.setTimeout(() => {
      $.current = !1;
    }, 60);
  }, []), xe = k.useCallback(() => $.current ? ($.current = !1, !0) : !1, []), ae = u > zt ? {
    transform: `translate3d(${j.x.toFixed(1)}px, ${j.y.toFixed(1)}px, 0) scale(${u})`,
    transformOrigin: "center center"
  } : void 0;
  return {
    viewportRef: f,
    zoom: u,
    isZoomed: u > zt,
    dragging: te,
    videoStyle: ae,
    zoomIn: je,
    zoomOut: ue,
    resetZoom: pe,
    consumeDragClick: xe,
    bindViewport: {
      onWheel: I,
      onPointerDown: ve,
      onPointerMove: J,
      onPointerUp: ke,
      onPointerCancel: ke
    }
  };
}
function Qc({ zoom: s, onZoomIn: f, onZoomOut: u, onReset: P, compact: j = !1 }) {
  const _ = s > zt;
  return /* @__PURE__ */ o.jsxs(
    "div",
    {
      className: `zoom-ctrl ${j ? "compact" : ""}`,
      onClick: (te) => te.stopPropagation(),
      onDoubleClick: (te) => te.stopPropagation(),
      children: [
        _ && /* @__PURE__ */ o.jsxs(o.Fragment, { children: [
          /* @__PURE__ */ o.jsx(
            "button",
            {
              type: "button",
              className: "zoom-btn",
              onClick: u,
              disabled: s <= zt,
              title: "Riduci zoom",
              "aria-label": "Riduci zoom",
              children: /* @__PURE__ */ o.jsx(Uc, { size: j ? 12 : 13 })
            }
          ),
          /* @__PURE__ */ o.jsxs(
            "button",
            {
              type: "button",
              className: "zoom-val mono",
              onClick: P,
              title: "Ripristina zoom 1×",
              children: [
                s.toFixed(1).replace(/\.0$/, ""),
                "×"
              ]
            }
          )
        ] }),
        /* @__PURE__ */ o.jsx(
          "button",
          {
            type: "button",
            className: "zoom-btn",
            onClick: f,
            disabled: s >= Wc,
            title: "Ingrandisci (zoom)",
            "aria-label": "Ingrandisci",
            children: /* @__PURE__ */ o.jsx(Fc, { size: j ? 12 : 13 })
          }
        )
      ]
    }
  );
}
function kp(s) {
  if (s === "localhost" || s === "127.0.0.1" || s.endsWith(".local") || /^10\./.test(s) || /^192\.168\./.test(s)) return !0;
  const f = /^172\.(\d+)\./.exec(s);
  return f ? Number(f[1]) >= 16 && Number(f[1]) <= 31 : !1;
}
function wp() {
  return typeof window > "u" || kp(window.location.hostname) ? "webrtc" : "fmp4";
}
function Ec(s, f) {
  const u = document.createElement("a");
  u.href = s, u.download = f, document.body.appendChild(u), u.click(), u.remove();
}
function bp({
  channel: s,
  encoding: f,
  selected: u = !1,
  featured: P = !1,
  focusTitle: j,
  globalRetryTick: _ = 0,
  onSelect: te,
  onFocus: B,
  onOpenPlayback: M,
  onStatusChange: Q
}) {
  const q = k.useRef(null), $ = k.useRef(null), m = Bc(s.userChannel), [pe, je] = k.useState(wp), [ue, I] = k.useState("connecting"), [ve, J] = k.useState(""), [ke, xe] = k.useState(""), [ae, L] = k.useState(0), [X, Y] = k.useState(null);
  k.useEffect(() => {
    Q == null || Q(s.userChannel, ue, pe);
  }, [s.userChannel, ue, pe, Q]), k.useEffect(() => {
    const F = new AbortController();
    let oe = null, ye = null, me = null, z = null, A = !1;
    const D = () => {
      ye !== null && (window.clearTimeout(ye), ye = null), me !== null && (window.clearTimeout(me), me = null);
    }, c = () => {
      D(), z == null || z(), z = null;
      const O = $.current;
      O && (O.pause(), O.srcObject = null, O.hasAttribute("src") && (O.removeAttribute("src"), O.load())), oe && (oe.onconnectionstatechange = null, oe.ontrack = null, oe.close(), oe = null);
    }, w = () => {
      A || (c(), je("fmp4"));
    };
    async function H() {
      var O;
      I("connecting"), J(""), xe("");
      try {
        oe = new RTCPeerConnection({
          iceServers: [{ urls: "stun:stun.l.google.com:19302" }]
        }), oe.addTransceiver("video", { direction: "recvonly" }), me = window.setTimeout(() => {
          me = null, A || w();
        }, 2500), oe.ontrack = (se) => {
          if (!(A || !$.current))
            if (se.streams && se.streams[0])
              $.current.srcObject = se.streams[0];
            else {
              const Re = new MediaStream([se.track]);
              $.current.srcObject = Re;
            }
        }, oe.onconnectionstatechange = () => {
          if (!oe || A) return;
          const se = oe.connectionState;
          if (se === "connected") {
            D();
            return;
          }
          if (se === "failed" || se === "closed") {
            w();
            return;
          }
          se === "disconnected" && ye === null && (ye = window.setTimeout(() => {
            ye = null, !(A || !oe) && oe.connectionState !== "connected" && (c(), I("error"), J("WebRTC disconnesso"));
          }, 2500));
        };
        const G = await oe.createOffer();
        await oe.setLocalDescription(G), await Sp(oe, 350);
        const he = ((O = oe.localDescription) == null ? void 0 : O.sdp) ?? G.sdp ?? "", W = await Je.negotiateWebRTC(s.userChannel, he, F.signal);
        if (A || !oe) return;
        await oe.setRemoteDescription({ type: "answer", sdp: W });
      } catch (G) {
        if (A || F.signal.aborted) return;
        if (G instanceof Error && G.message === "UNAUTHORIZED") {
          c(), I("error"), J("Sessione scaduta");
          return;
        }
        w();
      }
    }
    async function S() {
      I("connecting"), J(""), xe("");
      const O = $.current;
      if (O)
        try {
          z = await Vc({
            video: O,
            signal: F.signal,
            isLive: !0,
            fetchResponse: (G) => Je.fetchLiveStream(s.userChannel, G),
            onUnsupported: () => {
              Je.resolveLiveStreamUrl(s.userChannel, F.signal).then((G) => {
                A || xe(G);
              }).catch(() => {
              });
            }
          });
        } catch (G) {
          if (A || F.signal.aborted) return;
          I("error"), J(G instanceof Error ? G.message : "Errore stream MP4");
        }
    }
    return window.addEventListener("pagehide", c), pe === "webrtc" ? H() : S(), () => {
      A = !0, F.abort(), window.removeEventListener("pagehide", c), c();
    };
  }, [s.userChannel, pe, ae, _]);
  const ie = () => {
    const F = q.current ?? $.current;
    F && (document.fullscreenElement ? document.exitFullscreen() : F.requestFullscreen && F.requestFullscreen());
  }, T = () => {
    xe(""), je((F) => F === "webrtc" ? "fmp4" : "webrtc"), L((F) => F + 1);
  }, Me = async () => {
    const F = $.current, oe = (/* @__PURE__ */ new Date()).toISOString().replace(/[:.]/g, "-").slice(0, 19);
    if (F && F.videoWidth > 0 && F.videoHeight > 0)
      try {
        const ye = document.createElement("canvas");
        ye.width = F.videoWidth, ye.height = F.videoHeight;
        const me = ye.getContext("2d");
        if (me) {
          me.drawImage(F, 0, 0, ye.width, ye.height);
          const z = await new Promise((A) => ye.toBlob(A, "image/png"));
          if (z) {
            const A = URL.createObjectURL(z);
            Ec(A, `cam${s.userChannel}_${oe}.png`), window.setTimeout(() => URL.revokeObjectURL(A), 4e3);
            return;
          }
        }
      } catch {
      }
    try {
      const ye = await Je.resolveLiveSnapshotUrl(s.userChannel);
      Ec(ye, `cam${s.userChannel}_${oe}.jpg`);
    } catch {
    }
  }, be = () => {
    const F = $.current;
    if (!F || pe !== "fmp4" || !ke || F.buffered.length === 0) return;
    const oe = F.buffered.end(F.buffered.length - 1);
    oe - F.currentTime > 3.5 && (F.currentTime = Math.max(0, oe - 0.4));
  }, Se = [];
  return f != null && f.frameRate && Se.push(`${f.frameRate} fps`), f != null && f.bitrateKbps && Se.push(`${f.bitrateKbps} kbps`), Se.length === 0 && X && Se.push(`${X.w}×${X.h}`), /* @__PURE__ */ o.jsxs(
    "div",
    {
      ref: q,
      className: `cam-tile ${u ? "selected" : ""} ${P ? "featured" : ""}`,
      onClick: () => {
        m.consumeDragClick() || te == null || te();
      },
      onDoubleClick: B ?? ie,
      children: [
        /* @__PURE__ */ o.jsxs("div", { className: "cam-hud-top", onClick: (F) => F.stopPropagation(), children: [
          /* @__PURE__ */ o.jsxs("div", { className: "hud-pill", children: [
            /* @__PURE__ */ o.jsx("span", { className: `dot ${ue === "live" ? "ok" : ue === "connecting" ? "warn" : "err"}` }),
            /* @__PURE__ */ o.jsxs("span", { className: "cam-id mono", children: [
              "CH ",
              s.userChannel
            ] }),
            /* @__PURE__ */ o.jsx("span", { className: "cam-name", children: s.name }),
            /* @__PURE__ */ o.jsx(
              "button",
              {
                type: "button",
                className: `proto-tag ${ue}`,
                onClick: T,
                title: "Cambia trasporto live (WebRTC / HTTPS MP4)",
                children: ue === "live" ? pe === "webrtc" ? "WEBRTC" : "HTTPS MP4" : ue === "connecting" ? pe === "webrtc" ? "WEBRTC…" : "MP4…" : "OFFLINE"
              }
            )
          ] }),
          /* @__PURE__ */ o.jsxs("div", { className: "hud-actions", children: [
            M && /* @__PURE__ */ o.jsx(
              "button",
              {
                type: "button",
                className: "hud-icon",
                title: "Apri playback",
                onClick: M,
                children: /* @__PURE__ */ o.jsx(Ri, { size: 14 })
              }
            ),
            /* @__PURE__ */ o.jsx(
              "button",
              {
                type: "button",
                className: "hud-icon",
                title: "Istantanea",
                onClick: () => void Me(),
                children: /* @__PURE__ */ o.jsx($a, { size: 13 })
              }
            ),
            /* @__PURE__ */ o.jsx(
              "button",
              {
                type: "button",
                className: "hud-icon",
                title: "Riconnetti",
                onClick: () => L((F) => F + 1),
                children: /* @__PURE__ */ o.jsx(_r, { size: 13 })
              }
            ),
            /* @__PURE__ */ o.jsx(
              "button",
              {
                type: "button",
                className: "hud-icon",
                title: j ?? (B ? "Espandi" : "Schermo intero"),
                onClick: B ?? ie,
                children: /* @__PURE__ */ o.jsx(Oa, { size: 13 })
              }
            )
          ] })
        ] }),
        /* @__PURE__ */ o.jsxs(
          "div",
          {
            ref: m.viewportRef,
            className: `cam-media-wrap ${m.isZoomed ? "zoomed" : ""} ${m.dragging ? "dragging" : ""}`,
            style: { touchAction: m.isZoomed ? "none" : "pan-y" },
            ...m.bindViewport,
            children: [
              /* @__PURE__ */ o.jsx(
                "video",
                {
                  ref: $,
                  src: pe === "fmp4" && ke ? ke : void 0,
                  poster: Hc,
                  autoPlay: !0,
                  playsInline: !0,
                  muted: !0,
                  style: m.videoStyle,
                  onLoadedMetadata: (F) => {
                    const oe = F.currentTarget;
                    oe.videoWidth > 0 && oe.videoHeight > 0 && Y({ w: oe.videoWidth, h: oe.videoHeight });
                  },
                  onLoadedData: () => I("live"),
                  onPlaying: () => I("live"),
                  onTimeUpdate: be,
                  onError: (F) => {
                    if (pe !== "fmp4" || !ke && !F.currentTarget.src) return;
                    const oe = F.currentTarget.error;
                    (oe == null ? void 0 : oe.code) !== MediaError.MEDIA_ERR_ABORTED && (I("error"), J("Stream MP4 non disponibile"));
                  }
                }
              ),
              /* @__PURE__ */ o.jsx("div", { className: "cam-grad-top" }),
              /* @__PURE__ */ o.jsx("div", { className: "cam-grad-bot" }),
              /* @__PURE__ */ o.jsxs("div", { className: "cam-hud-bot", children: [
                /* @__PURE__ */ o.jsx("div", { children: s.recordMask !== 0 && /* @__PURE__ */ o.jsxs("span", { className: "rec-pill", children: [
                  /* @__PURE__ */ o.jsx("span", { className: "dot err" }),
                  "REC"
                ] }) }),
                /* @__PURE__ */ o.jsxs("div", { className: "cam-hud-bot-right", children: [
                  Se.length > 0 && /* @__PURE__ */ o.jsx("div", { className: "telemetry mono hide-sm", children: Se.join(" · ") }),
                  /* @__PURE__ */ o.jsx(
                    Qc,
                    {
                      compact: !0,
                      zoom: m.zoom,
                      onZoomIn: m.zoomIn,
                      onZoomOut: m.zoomOut,
                      onReset: m.resetZoom
                    }
                  )
                ] })
              ] }),
              ue !== "live" && /* @__PURE__ */ o.jsxs("div", { className: "video-overlay", onClick: (F) => F.stopPropagation(), children: [
                /* @__PURE__ */ o.jsx("span", { children: ue === "connecting" ? pe === "webrtc" ? "Avvio stream WebRTC..." : "Avvio stream HTTPS MP4..." : ve || "Stream non disponibile" }),
                ue === "error" && /* @__PURE__ */ o.jsxs("button", { type: "button", className: "btn", onClick: () => L((F) => F + 1), children: [
                  /* @__PURE__ */ o.jsx(_r, { size: 13 }),
                  " Riprova"
                ] })
              ] })
            ]
          }
        )
      ]
    }
  );
}
function Sp(s, f) {
  return s.iceGatheringState === "complete" ? Promise.resolve() : new Promise((u) => {
    const P = window.setTimeout(() => {
      s.removeEventListener("icegatheringstatechange", j), u();
    }, f), j = () => {
      s.iceGatheringState === "complete" && (window.clearTimeout(P), s.removeEventListener("icegatheringstatechange", j), u());
    };
    s.addEventListener("icegatheringstatechange", j);
  });
}
const Gc = "life_dvr_live_layout", jp = ["bento", "focus", "2x2", "2x3", "3x2", "3x3", "1x1"];
function Np() {
  try {
    const s = window.localStorage.getItem(Gc);
    if (s && jp.includes(s)) return s;
  } catch {
  }
  return "bento";
}
function Cp({
  channels: s,
  channelSettings: f,
  status: u,
  diskOverwrite: P,
  initialFocusChannel: j,
  onClearInitialFocus: _,
  onOpenPlayback: te
}) {
  var c, w, H;
  const [B, M] = k.useState(Np), [Q, q] = k.useState(((c = s[0]) == null ? void 0 : c.userChannel) ?? 1), [$, m] = k.useState(((w = s[0]) == null ? void 0 : w.userChannel) ?? 1), [pe, je] = k.useState(0), [ue, I] = k.useState(0), [ve, J] = k.useState({}), ke = k.useRef(null);
  k.useEffect(() => {
    try {
      window.localStorage.setItem(Gc, B);
    } catch {
    }
  }, [B]), k.useEffect(() => {
    s.length > 0 && (s.some((S) => S.userChannel === Q) || q(s[0].userChannel), s.some((S) => S.userChannel === $) || m(s[0].userChannel));
  }, [s, Q, $]), k.useEffect(() => {
    j !== void 0 && (q(j), m(j), M("1x1"), _ == null || _());
  }, [j, _]);
  const xe = k.useCallback((S, O, G) => {
    J((he) => {
      const W = he[S];
      return W && W.state === O && W.mode === G ? he : { ...he, [S]: { state: O, mode: G } };
    });
  }, []), ae = k.useMemo(() => {
    const S = /* @__PURE__ */ new Map();
    for (const O of f ?? [])
      S.set(O.userChannel, O);
    return S;
  }, [f]), L = s.length > 4 ? Math.ceil(s.length / 4) : 1, X = Math.min(pe, Math.max(0, L - 1)), Y = s.length <= 4 ? 0 : Math.min(X * 4, Math.max(0, s.length - 4)), ie = k.useMemo(() => {
    if (s.length === 0) return [];
    switch (B) {
      case "1x1":
        return s.filter((S) => S.userChannel === Q);
      case "2x2":
        return s.slice(Y, Y + 4);
      case "focus": {
        const S = s.find((G) => G.userChannel === $) ?? s[0], O = s.filter((G) => G.userChannel !== S.userChannel);
        return [S, ...O];
      }
      default:
        return s;
    }
  }, [s, B, Q, $, Y]), T = s.find((S) => S.userChannel === Q) ?? s[0] ?? null, Me = ie.filter((S) => {
    var O;
    return ((O = ve[S.userChannel]) == null ? void 0 : O.state) === "live";
  }).length, be = ie.reduce((S, O) => {
    var G, he;
    return ((G = ve[O.userChannel]) == null ? void 0 : G.state) !== "live" ? S : S + (((he = ae.get(O.userChannel)) == null ? void 0 : he.bitrateKbps) ?? 0);
  }, 0), Se = s.filter((S) => S.recordMask !== 0).length, F = T ? (H = ve[T.userChannel]) == null ? void 0 : H.mode : void 0, oe = () => {
    const S = ke.current;
    S && (document.fullscreenElement ? document.exitFullscreen() : S.requestFullscreen && S.requestFullscreen());
  }, ye = (S, O) => {
    const G = B === "focus" && O === 0, he = B === "focus" && O > 0;
    let W, se;
    return he ? (W = () => {
      m(S.userChannel), q(S.userChannel);
    }, se = "Metti nel riquadro principale") : B !== "1x1" && (W = () => {
      q(S.userChannel), m(S.userChannel), M("1x1");
    }, se = "Espandi (1×1)"), /* @__PURE__ */ o.jsx(
      bp,
      {
        channel: S,
        encoding: ae.get(S.userChannel),
        selected: (T == null ? void 0 : T.userChannel) === S.userChannel,
        featured: G,
        focusTitle: se,
        globalRetryTick: ue,
        onSelect: () => q(S.userChannel),
        onFocus: W,
        onOpenPlayback: () => te(S.userChannel),
        onStatusChange: xe
      },
      S.userChannel
    );
  }, me = ie.length >= 4 ? 2 : 1, z = B === "1x1" || ie.length <= 1 ? "cols-1" : B === "focus" ? "focus-matrix" : B === "2x2" || B === "2x3" ? "cols-2" : "cols-3", A = [
    { id: "bento", label: ie.length >= 3 ? `2+${ie.length - 2}` : "2+N", title: "2 riquadri grandi sopra + gli altri piccoli sotto" },
    { id: "focus", label: ie.length >= 2 ? `1+${ie.length - 1}` : "1+N", title: "1 riquadro grande principale + gli altri piccoli a lato" }
  ], D = [
    { id: "1x1", label: "1×1", title: "Singola camera grande" },
    { id: "2x2", label: "2×2", title: "Griglia 2×2 (4 camere per pagina)" },
    { id: "2x3", label: "2×3", title: "Griglia uniforme 2 colonne" },
    { id: "3x2", label: "3×2", title: "Griglia uniforme 3 colonne" },
    ...s.length > 6 ? [{ id: "3x3", label: "3×3", title: "Griglia 3×3 (fino a 9 camere)" }] : []
  ];
  return /* @__PURE__ */ o.jsxs("div", { className: "live-stage", ref: ke, children: [
    /* @__PURE__ */ o.jsxs("div", { className: "live-toolbar", children: [
      /* @__PURE__ */ o.jsxs("div", { className: "toolbar-left", children: [
        /* @__PURE__ */ o.jsxs("div", { className: "seg-group", title: "Layout misti (riquadri grandi + piccoli)", children: [
          /* @__PURE__ */ o.jsx("span", { className: "seg-prefix hide-sm", children: /* @__PURE__ */ o.jsx(ip, { size: 12 }) }),
          A.map((S) => /* @__PURE__ */ o.jsx(
            "button",
            {
              type: "button",
              className: `seg-item mono ${B === S.id ? "active" : ""}`,
              title: S.title,
              onClick: () => M(S.id),
              children: S.label
            },
            S.id
          ))
        ] }),
        /* @__PURE__ */ o.jsx("div", { className: "seg-group", title: "Griglie uniformi X×X", children: D.map((S) => /* @__PURE__ */ o.jsx(
          "button",
          {
            type: "button",
            className: `seg-item mono ${B === S.id ? "active" : ""}`,
            title: S.title,
            onClick: () => M(S.id),
            children: S.label
          },
          S.id
        )) }),
        B === "2x2" && s.length > 4 && /* @__PURE__ */ o.jsxs("div", { className: "seg-group mono", title: "Pagina camere 2×2", children: [
          /* @__PURE__ */ o.jsx(
            "button",
            {
              type: "button",
              className: "seg-item",
              style: { padding: "4px 6px" },
              onClick: () => je((S) => (S - 1 + L) % L),
              title: "Camere precedenti",
              children: /* @__PURE__ */ o.jsx(Ta, { size: 13 })
            }
          ),
          /* @__PURE__ */ o.jsxs("span", { style: { fontSize: 11, color: "var(--text-dim)", padding: "0 4px" }, children: [
            "CH ",
            Y + 1,
            "–",
            Math.min(s.length, Y + 4)
          ] }),
          /* @__PURE__ */ o.jsx(
            "button",
            {
              type: "button",
              className: "seg-item",
              style: { padding: "4px 6px" },
              onClick: () => je((S) => (S + 1) % L),
              title: "Camere successive",
              children: /* @__PURE__ */ o.jsx(Pa, { size: 13 })
            }
          )
        ] }),
        B === "1x1" && s.length > 0 && /* @__PURE__ */ o.jsx("div", { className: "seg-group wrap-pills", children: s.map((S) => /* @__PURE__ */ o.jsxs(
          "button",
          {
            type: "button",
            className: `seg-item ${S.userChannel === Q ? "active" : ""}`,
            onClick: () => q(S.userChannel),
            children: [
              "CH ",
              S.userChannel,
              " · ",
              S.name
            ]
          },
          S.userChannel
        )) })
      ] }),
      /* @__PURE__ */ o.jsxs("div", { className: "toolbar-right", children: [
        /* @__PURE__ */ o.jsxs("span", { className: "status-chip mono", children: [
          /* @__PURE__ */ o.jsx(
            "span",
            {
              className: `dot ${Me === ie.length && ie.length > 0 ? "ok" : Me > 0 ? "warn" : "err"}`
            }
          ),
          Me,
          "/",
          ie.length,
          " stream attivi",
          be > 0 ? ` · ~${(be / 1e3).toFixed(1)} Mbps` : ""
        ] }),
        /* @__PURE__ */ o.jsxs(
          "button",
          {
            type: "button",
            className: "btn",
            onClick: () => I((S) => S + 1),
            title: "Riconnetti tutti gli stream",
            children: [
              /* @__PURE__ */ o.jsx(_r, { size: 13 }),
              " Riconnetti"
            ]
          }
        ),
        /* @__PURE__ */ o.jsxs(
          "button",
          {
            type: "button",
            className: "btn hide-sm",
            onClick: oe,
            title: "Schermo intero",
            children: [
              /* @__PURE__ */ o.jsx(Oa, { size: 13 }),
              " Schermo intero"
            ]
          }
        )
      ] })
    ] }),
    ie.length === 0 ? /* @__PURE__ */ o.jsx("div", { className: "card", style: { padding: 20, color: "var(--muted)" }, children: "Nessun canale configurato." }) : B === "bento" && ie.length >= 3 ? /* @__PURE__ */ o.jsxs("div", { className: "bento-live", children: [
      /* @__PURE__ */ o.jsx("div", { className: "row-top", children: ie.slice(0, me).map((S, O) => ye(S, O)) }),
      /* @__PURE__ */ o.jsx(
        "div",
        {
          className: "row-bot",
          style: ie.length - me !== 3 ? { gridTemplateColumns: `repeat(${Math.min(4, ie.length - me)}, minmax(0, 1fr))` } : void 0,
          children: ie.slice(me).map((S, O) => ye(S, me + O))
        }
      )
    ] }) : /* @__PURE__ */ o.jsx("div", { className: `cam-grid ${z}`, children: ie.map(ye) }),
    T && /* @__PURE__ */ o.jsxs("div", { className: "live-footer", children: [
      /* @__PURE__ */ o.jsxs("div", { className: "footer-left", children: [
        /* @__PURE__ */ o.jsxs("span", { children: [
          "Selezione: ",
          /* @__PURE__ */ o.jsxs("strong", { style: { color: "var(--text)" }, children: [
            "CH ",
            T.userChannel,
            " · ",
            T.name
          ] })
        ] }),
        /* @__PURE__ */ o.jsx("span", { className: "sep hide-sm", children: "|" }),
        /* @__PURE__ */ o.jsxs("span", { className: "hide-sm", children: [
          "Trasporto:",
          " ",
          /* @__PURE__ */ o.jsx("span", { className: "mono", style: { color: "var(--text-dim)" }, children: F === "fmp4" ? "HTTPS fMP4" : "go2rtc WebRTC" })
        ] }),
        /* @__PURE__ */ o.jsx("span", { className: "sep hide-md", children: "|" }),
        /* @__PURE__ */ o.jsxs("span", { className: "hide-md", children: [
          "Registrazione attiva su ",
          Se,
          " / ",
          s.length,
          " canali"
        ] })
      ] }),
      /* @__PURE__ */ o.jsxs("div", { className: "footer-right", children: [
        u != null && u.diskTotalMb ? /* @__PURE__ */ o.jsxs("span", { className: "hide-md", children: [
          "Disco",
          " ",
          /* @__PURE__ */ o.jsxs("span", { className: "mono", style: { color: "var(--text-dim)" }, children: [
            u.diskModel ? `${u.diskModel.split(" ")[0]} ` : "",
            (u.diskTotalMb / 1024).toFixed(1),
            " GB"
          ] }),
          P !== void 0 ? ` · ${P ? "Sovrascrittura attiva" : "Sovrascrittura off"}` : ""
        ] }) : null,
        /* @__PURE__ */ o.jsxs(
          "button",
          {
            type: "button",
            className: "btn primary",
            style: { padding: "4px 10px", fontSize: 11.5 },
            onClick: () => te(T.userChannel),
            children: [
              /* @__PURE__ */ o.jsx(Ri, { size: 13 }),
              " Apri Playback CH ",
              T.userChannel
            ]
          }
        )
      ] })
    ] })
  ] });
}
const Ep = [
  { label: "24h", span: 86400 },
  { label: "6h", span: 21600 },
  { label: "2h", span: 7200 },
  { label: "30m", span: 1800 },
  { label: "10m", span: 600 }
];
function Na(s) {
  return new Date(s * 1e3).toLocaleTimeString("it-IT", {
    timeZone: "UTC",
    hour: "2-digit",
    minute: "2-digit",
    hour12: !1
  });
}
function An(s, f, u) {
  return Math.max(f, Math.min(u, s));
}
const zp = k.memo(function({
  date: f,
  files: u,
  activeClip: P,
  currentDvrTs: j,
  clipRange: _,
  onMarkIn: te,
  onMarkOut: B,
  onClearRange: M,
  onExportRange: Q,
  onSeekTimestamp: q
}) {
  const $ = k.useMemo(() => {
    const [c, w, H] = f.split("-").map(Number), S = Date.UTC(c, w - 1, H, 0, 0, 0) / 1e3;
    return { start: S, end: S + 86400 };
  }, [f]), [m, pe] = k.useState(86400), [je, ue] = k.useState($.start), [I, ve] = k.useState(null), [J, ke] = k.useState(0), [xe, ae] = k.useState(800);
  k.useEffect(() => {
    ue($.start);
  }, [$.start]);
  const L = k.useRef(null);
  k.useEffect(() => {
    const c = L.current;
    if (!c || typeof ResizeObserver > "u") return;
    const w = new ResizeObserver((H) => {
      for (const S of H)
        S.contentRect.width > 0 && ae(S.contentRect.width);
    });
    return w.observe(c), () => w.disconnect();
  }, []);
  const X = k.useRef({ active: !1, startX: 0, origViewStart: 0, moved: !1 }), Y = An(je, $.start, $.end - m), ie = Y + m, T = (c, w) => {
    const H = An(c, 300, 86400), S = j >= $.start && j <= $.end ? j : Y + m / 2, O = An(S - H / 2, $.start, $.end - H);
    pe(H), ue(O);
  }, Me = () => {
    j >= $.start && j <= $.end && ue(An(j - m / 2, $.start, $.end - m));
  }, be = k.useMemo(() => {
    const c = xe < 520;
    let w = c ? 14400 : 7200;
    m <= 600 ? w = c ? 120 : 60 : m <= 1800 ? w = c ? 600 : 300 : m <= 7200 ? w = c ? 1800 : 900 : m <= 21600 && (w = c ? 3600 : 1800);
    const H = Math.ceil(Y / w) * w, S = [];
    for (let O = H; O <= ie; O += w) {
      const G = (O - Y) / m * 100;
      G >= 0 && G <= 96 && S.push({
        ts: O,
        pct: G,
        label: m <= 1800 ? Fn(O) : Na(O)
      });
    }
    return S;
  }, [Y, ie, m, xe]), Se = (c) => {
    const w = L.current;
    if (!w) return null;
    const H = w.getBoundingClientRect();
    if (H.width <= 0) return null;
    const S = An((c - H.left) / H.width, 0, 1);
    return { ts: Math.floor(Y + S * m), pct: S * 100, width: H.width };
  }, F = (c) => {
    c.target.closest(".tl-range-pill") || (c.currentTarget.setPointerCapture(c.pointerId), X.current = {
      active: !0,
      startX: c.clientX,
      origViewStart: Y,
      moved: !1
    });
  }, oe = (c) => {
    const w = Se(c.clientX);
    if (w && (ve(w.ts), ke(w.pct)), !X.current.active || !L.current) return;
    const H = c.clientX - X.current.startX;
    if (Math.abs(H) > 4 && (X.current.moved = !0), X.current.moved && m < 86400) {
      const S = L.current.getBoundingClientRect().width || 1, O = -H / S * m;
      ue(An(X.current.origViewStart + O, $.start, $.end - m));
    }
  }, ye = (c) => {
    c.currentTarget.hasPointerCapture(c.pointerId) && c.currentTarget.releasePointerCapture(c.pointerId);
    const w = X.current.moved;
    if (X.current.active = !1, !w) {
      const H = Se(c.clientX);
      H && q(H.ts);
    }
  }, me = k.useMemo(() => I === null ? !1 : u.some((c) => I >= c.startTime && I <= c.stopTime), [u, I]), z = k.useMemo(() => u.some((c) => c.type !== 1), [u]), A = j >= Y && j <= ie ? (j - Y) / m * 100 : null, D = k.useMemo(() => {
    if (!_ || _.stop <= _.start || _.stop < Y || _.start > ie) return null;
    const c = Math.max(0, (_.start - Y) / m * 100), w = Math.min(100, (_.stop - Y) / m * 100), H = Math.max(0.5, w - c);
    return {
      left: c,
      width: H,
      center: An(c + H / 2, 14, 86)
    };
  }, [_, Y, ie, m]);
  return /* @__PURE__ */ o.jsxs("div", { className: "card timeline-card", children: [
    /* @__PURE__ */ o.jsxs("div", { className: "tl-head", children: [
      /* @__PURE__ */ o.jsxs("div", { className: "tl-head-left", children: [
        /* @__PURE__ */ o.jsx("span", { style: { fontSize: 12, fontWeight: 600 }, children: "Timeline 24h" }),
        /* @__PURE__ */ o.jsx("div", { className: "seg-group mono", style: { padding: 2 }, children: Ep.map((c) => /* @__PURE__ */ o.jsx(
          "button",
          {
            type: "button",
            className: `seg-item ${m === c.span ? "active" : ""}`,
            style: { padding: "3px 8px", fontSize: 11 },
            onClick: () => T(c.span),
            children: c.label
          },
          c.label
        )) }),
        /* @__PURE__ */ o.jsx(
          "button",
          {
            type: "button",
            className: "btn icon-only",
            style: { padding: "4px 7px" },
            onClick: () => T(Math.round(m / 2)),
            title: "Avvicina (Zoom in)",
            children: /* @__PURE__ */ o.jsx(Fc, { size: 13 })
          }
        ),
        /* @__PURE__ */ o.jsx(
          "button",
          {
            type: "button",
            className: "btn icon-only",
            style: { padding: "4px 7px" },
            onClick: () => T(Math.round(m * 2)),
            title: "Allontana (Zoom out)",
            children: /* @__PURE__ */ o.jsx(Uc, { size: 13 })
          }
        ),
        m < 86400 && /* @__PURE__ */ o.jsxs(
          "button",
          {
            type: "button",
            className: "btn",
            style: { padding: "4px 9px", fontSize: 11 },
            onClick: Me,
            title: "Centra sul cursore corrente",
            children: [
              /* @__PURE__ */ o.jsx(np, { size: 13 }),
              " Playhead"
            ]
          }
        ),
        te && B && j > 0 && /* @__PURE__ */ o.jsxs("div", { className: "seg-group mono", style: { padding: 2 }, children: [
          /* @__PURE__ */ o.jsxs(
            "button",
            {
              type: "button",
              className: "seg-item",
              style: { padding: "3px 7px", fontSize: 11 },
              onClick: te,
              title: "Imposta inizio selezione clip al playhead",
              children: [
                /* @__PURE__ */ o.jsx(Ra, { size: 11 }),
                " IN"
              ]
            }
          ),
          /* @__PURE__ */ o.jsx(
            "button",
            {
              type: "button",
              className: "seg-item",
              style: { padding: "3px 7px", fontSize: 11 },
              onClick: B,
              title: "Imposta fine selezione clip al playhead",
              children: "OUT"
            }
          )
        ] })
      ] }),
      /* @__PURE__ */ o.jsx("div", { className: "tl-head-right", children: /* @__PURE__ */ o.jsxs("div", { className: "legend", children: [
        /* @__PURE__ */ o.jsxs("span", { className: "leg-item", children: [
          /* @__PURE__ */ o.jsx("span", { className: "swatch", style: { background: "var(--tl-seg-border)" } }),
          "Continuo"
        ] }),
        z && /* @__PURE__ */ o.jsxs("span", { className: "leg-item", children: [
          /* @__PURE__ */ o.jsx("span", { className: "swatch", style: { background: "var(--warn)" } }),
          "Evento"
        ] }),
        /* @__PURE__ */ o.jsxs("span", { className: "leg-item", children: [
          /* @__PURE__ */ o.jsx("span", { className: "swatch", style: { background: "var(--accent)" } }),
          "Attivo"
        ] }),
        _ && /* @__PURE__ */ o.jsxs("span", { className: "leg-item", children: [
          /* @__PURE__ */ o.jsx("span", { className: "swatch", style: { background: "var(--ok)" } }),
          "Selezione clip"
        ] })
      ] }) })
    ] }),
    /* @__PURE__ */ o.jsxs(
      "div",
      {
        ref: L,
        className: "tl-track",
        onPointerDown: F,
        onPointerMove: oe,
        onPointerUp: ye,
        onPointerCancel: () => {
          X.current.active = !1;
        },
        onPointerLeave: () => {
          X.current.active || ve(null);
        },
        children: [
          /* @__PURE__ */ o.jsx("div", { className: "tl-segs", children: u.map((c) => {
            if (c.stopTime < Y || c.startTime > ie) return null;
            const w = Math.max(0, (c.startTime - Y) / m * 100), H = Math.min(100, (c.stopTime - Y) / m * 100), S = Math.max(0.35, H - w), O = (P == null ? void 0 : P.fileName) === c.fileName;
            return /* @__PURE__ */ o.jsx(
              "div",
              {
                className: `tl-seg ${O ? "active" : ""}`,
                style: { left: `${w}%`, width: `${S}%` },
                children: c.type !== 1 && /* @__PURE__ */ o.jsx("div", { className: "tl-motion", style: { left: 0, width: "100%" } })
              },
              c.fileName
            );
          }) }),
          D && _ && /* @__PURE__ */ o.jsxs(o.Fragment, { children: [
            /* @__PURE__ */ o.jsx(
              "div",
              {
                className: "tl-range",
                style: { left: `${D.left}%`, width: `${D.width}%` }
              }
            ),
            /* @__PURE__ */ o.jsxs("div", { className: "tl-range-pill mono", style: { left: `${D.center}%` }, children: [
              /* @__PURE__ */ o.jsxs("span", { children: [
                "IN ",
                Na(_.start),
                " – OUT ",
                Na(_.stop)
              ] }),
              Q && /* @__PURE__ */ o.jsxs(
                "button",
                {
                  type: "button",
                  className: "tl-range-act",
                  onClick: () => Q(_.start, Math.min(_.stop, _.start + 1800)),
                  title: "Esporta selezione (max 30 min)",
                  children: [
                    /* @__PURE__ */ o.jsx(_i, { size: 10 }),
                    " Esporta"
                  ]
                }
              ),
              M && /* @__PURE__ */ o.jsx(
                "button",
                {
                  type: "button",
                  className: "tl-range-act",
                  onClick: M,
                  title: "Annulla selezione",
                  children: /* @__PURE__ */ o.jsx(hp, { size: 10 })
                }
              )
            ] })
          ] }),
          I !== null && /* @__PURE__ */ o.jsxs(o.Fragment, { children: [
            /* @__PURE__ */ o.jsx("div", { className: "tl-hover", style: { left: `${J}%` } }),
            /* @__PURE__ */ o.jsxs(
              "div",
              {
                className: `tl-tooltip mono ${me ? "has-rec" : ""}`,
                style: { left: `${An(J, 9, 91)}%` },
                children: [
                  Fn(I),
                  me ? " · Reg. attiva" : ""
                ]
              }
            )
          ] }),
          A !== null && /* @__PURE__ */ o.jsx("div", { className: "tl-cursor", style: { left: `${A}%` } }),
          /* @__PURE__ */ o.jsx("div", { className: "tl-ticks", children: be.map((c) => /* @__PURE__ */ o.jsx("div", { className: "tl-tick mono", style: { left: `${c.pct}%` }, children: c.label }, c.ts)) })
        ]
      }
    )
  ] });
}), Zc = ["Gen", "Feb", "Mar", "Apr", "Mag", "Giu", "Lug", "Ago", "Set", "Ott", "Nov", "Dic"], Mp = [0.5, 1, 2, 4];
function Ca() {
  const s = /* @__PURE__ */ new Date(), f = s.getFullYear(), u = String(s.getMonth() + 1).padStart(2, "0"), P = String(s.getDate()).padStart(2, "0");
  return `${f}-${u}-${P}`;
}
function zc(s) {
  const [, f, u] = s.split("-").map(Number);
  return `${u} ${Zc[(f - 1) % 12] ?? String(f).padStart(2, "0")}`;
}
function gl(s) {
  const f = Math.max(0, Math.floor(s)), u = Math.floor(f / 3600), P = Math.floor(f % 3600 / 60), j = f % 60;
  return u > 0 ? `${u}h ${String(P).padStart(2, "0")}m` : `${String(P).padStart(2, "0")}:${String(j).padStart(2, "0")}`;
}
function Tp({ channels: s, initialChannel: f }) {
  var Sl, jl;
  const [u, P] = k.useState(f ?? ((Sl = s[0]) == null ? void 0 : Sl.userChannel) ?? 1), [j, _] = k.useState(Ca), [te, B] = k.useState(() => {
    const [h, V] = Ca().split("-").map(Number);
    return { year: h, monthIdx: V - 1 };
  }), [M, Q] = k.useState(null), [q, $] = k.useState(!1), [m, pe] = k.useState([]), [je, ue] = k.useState(!1), [I, ve] = k.useState(""), [J, ke] = k.useState(!0), [xe, ae] = k.useState("all"), [L, X] = k.useState(() => /* @__PURE__ */ new Set()), [Y, ie] = k.useState(null), [T, Me] = k.useState(null), [be, Se] = k.useState(0), [F, oe] = k.useState(0), [ye, me] = k.useState(0), [z, A] = k.useState(0), [D, c] = k.useState(!1), [w, H] = k.useState(!0), [S, O] = k.useState(1), [G, he] = k.useState(!1), [W, se] = k.useState(!1), [Re, et] = k.useState(""), [on, Yt] = k.useState(null), [gn, Mt] = k.useState(""), Ze = k.useRef(null), It = k.useRef(null), ht = k.useRef(null), At = k.useRef(0), Ve = k.useRef(!1), lt = k.useRef(!1), Xe = Bc(u), it = () => {
    ht.current !== null && (window.clearTimeout(ht.current), ht.current = null), se(!1);
  }, Un = () => {
    ht.current === null && (ht.current = window.setTimeout(() => {
      ht.current = null, se(!0);
    }, 220));
  };
  k.useEffect(() => () => {
    ht.current !== null && window.clearTimeout(ht.current);
  }, []), k.useEffect(() => {
    f && P(f);
  }, [f]), k.useEffect(() => {
    const [h, V] = j.split("-").map(Number);
    h && V && B({ year: h, monthIdx: V - 1 });
  }, [j]);
  const Hn = async (h = u, V = !1) => {
    $(!0);
    try {
      const re = await Je.playbackDates(h, V);
      Q(re), re.maxDate && _((fe) => fe > re.maxDate || !re.dates.includes(fe) ? re.maxDate : fe);
    } catch {
    } finally {
      $(!1);
    }
  };
  k.useEffect(() => {
    Q(null), Hn(u, !1);
  }, [u]);
  const Tt = async (h = u, V = j, re = !1) => {
    const fe = ++At.current;
    ue(!0), ve("");
    try {
      const Le = await Je.playbackFiles(h, V);
      if (fe !== At.current) return;
      if (pe(Le.files), X(/* @__PURE__ */ new Set()), Le.files.length > 0 && re) {
        const Te = Le.files[Le.files.length - 1];
        it(), he(!1), et(""), A(0), Me(Te), Se(Te.startTime), oe((Jt) => Jt + 1), c(!1);
      }
    } catch (Le) {
      if (fe !== At.current) return;
      ve(Le instanceof Error ? Le.message : "Errore ricerca registrazioni"), pe([]);
    } finally {
      fe === At.current && ue(!1);
    }
  };
  k.useEffect(() => {
    it(), he(!1), et(""), Me(null), Se(0), me(0), A(0), ae("all"), ie(null), Tt(u, j, !0);
  }, [u, j]);
  const St = (M == null ? void 0 : M.maxDate) || Ca(), gt = M == null ? void 0 : M.minDate, Vn = (h) => {
    if (h) {
      if (St && h > St) {
        _(St);
        return;
      }
      if (gt && h < gt) {
        _(gt);
        return;
      }
      _(h);
    }
  }, Ft = k.useMemo(() => {
    const [h, V, re] = j.split("-").map(Number), fe = Date.UTC(h, V - 1, re, 0, 0, 0) / 1e3;
    return { start: fe, end: fe + 86400 };
  }, [j]), Ye = (h, V) => {
    const re = Math.max(h.startTime, Math.min(h.stopTime - 2, Math.floor(V)));
    it(), Ve.current = !1, lt.current = !1, he(!1), et(""), A(0), Me(h), Se(re), oe((fe) => fe + 1), me(0), Yt(null), c(!1);
  }, Ee = (h) => {
    if (m.length === 0) return;
    const V = m.find((re) => h >= re.startTime && h <= re.stopTime) ?? m.reduce(
      (re, fe) => Math.abs(fe.startTime - h) < Math.abs(re.startTime - h) ? fe : re
    );
    Ye(V, h);
  }, x = T ? Math.max(1, T.stopTime - T.startTime) : 0, U = T ? Math.min(T.stopTime, be + Math.floor(ye)) : 0, ot = T ? Math.max(0, Math.min(x, U - T.startTime)) : 0, De = on !== null ? on : ot, Ut = T ? T.startTime + De : 0, or = x > 0 ? Math.min(100, Math.max(0, De / x * 100)) : 0;
  k.useEffect(() => {
    if (!T) {
      Mt("");
      return;
    }
    const h = Ze.current;
    if (!h) return;
    const V = new AbortController();
    let re = !1, fe = null;
    lt.current = !1, Mt("");
    const Le = () => {
      fe == null || fe(), fe = null, h.pause(), h.srcObject = null, h.hasAttribute("src") && (h.removeAttribute("src"), h.load());
    };
    return window.addEventListener("pagehide", Le), Vc({
      video: h,
      signal: V.signal,
      isLive: !1,
      fetchResponse: (Te) => Je.fetchPlaybackStream(u, T.startTime, T.stopTime, be, Te),
      onUnsupported: () => {
        Je.resolvePlaybackStreamUrl(u, T.startTime, T.stopTime, be, V.signal).then((Te) => {
          re || Mt(Te);
        }).catch((Te) => {
          re || V.signal.aborted || (it(), c(!0), et(Te instanceof Error ? Te.message : "Errore avvio playback"));
        });
      },
      onAutoMuted: () => H(!0),
      onBufferReady: () => et(""),
      onProgress: () => Wn(),
      onStreamEnd: ({ bufferedEndSec: Te }) => {
        const Jt = T.stopTime - be;
        Jt > 20 && Jt - Te > 12 && (lt.current = !0);
      }
    }).then((Te) => {
      re ? Te() : fe = Te;
    }).catch((Te) => {
      re || V.signal.aborted || (it(), c(!0), et(Te instanceof Error ? Te.message : "Impossibile caricare questo punto dal DVR."));
    }), () => {
      re = !0, V.abort(), window.removeEventListener("pagehide", Le), Le();
    };
  }, [u, T, be, F]);
  const Kt = async (h, V) => {
    try {
      const re = await Je.resolvePlaybackDownloadUrl(u, h, V), fe = document.createElement("a");
      fe.href = re, fe.download = "", document.body.appendChild(fe), fe.click(), fe.remove();
    } catch (re) {
      ve(re instanceof Error ? re.message : "Errore download clip");
    }
  }, Rr = async () => {
    const h = m.filter((V) => L.has(V.fileName));
    for (let V = 0; V < h.length; V++)
      await Kt(h[V].startTime, h[V].stopTime), V + 1 < h.length && await new Promise((re) => window.setTimeout(re, 250));
  }, vn = () => {
    const h = Ze.current;
    if (!h || h.videoWidth === 0 || h.videoHeight === 0) return;
    const V = document.createElement("canvas");
    V.width = h.videoWidth, V.height = h.videoHeight;
    const re = V.getContext("2d");
    re && (re.drawImage(h, 0, 0, V.width, V.height), V.toBlob((fe) => {
      if (!fe) return;
      const Le = URL.createObjectURL(fe), Te = document.createElement("a");
      Te.href = Le, Te.download = `pb_cam${u}_${j}_${Fn(Ut || U).replace(/:/g, "")}.png`, document.body.appendChild(Te), Te.click(), Te.remove(), window.setTimeout(() => URL.revokeObjectURL(Le), 4e3);
    }, "image/png"));
  }, Ue = T ? m.findIndex((h) => h.fileName === T.fileName) : -1, yl = ((jl = s.find((h) => h.userChannel === u)) == null ? void 0 : jl.name) || `Camera ${u}`, kl = () => {
    if (lt.current) {
      it(), c(!0), et("Playback interrotto prima della fine (sessione occupata da un altro utente o disconnessione DVR).");
      return;
    }
    if (Ue >= 0 && Ue + 1 < m.length) {
      const h = m[Ue + 1];
      Ye(h, h.startTime);
    } else
      c(!0);
  }, ar = () => {
    const h = Ze.current;
    h && (h.paused ? (h.play(), c(!1)) : (h.pause(), c(!0)));
  }, wl = () => {
    const h = Ze.current;
    h && (h.muted = !h.muted, H(h.muted));
  }, bl = (h) => {
    O(h), Ze.current && (Ze.current.playbackRate = h);
  }, Dr = () => {
    const h = It.current;
    h && (document.fullscreenElement ? document.exitFullscreen() : h.requestFullscreen && h.requestFullscreen());
  }, Wn = () => {
    const h = Ze.current;
    if (!h || !T || x <= 0 || h.buffered.length === 0) return;
    const V = be + h.buffered.end(h.buffered.length - 1), re = Math.min(100, Math.max(0, (V - T.startTime) / x * 100));
    A((fe) => Math.abs(re - fe) >= 0.5 ? re : fe);
  }, an = k.useMemo(() => {
    let h = 0, V = 0;
    const re = /* @__PURE__ */ new Set();
    for (const fe of m)
      h += Math.max(0, fe.stopTime - fe.startTime), V += fe.size, re.add(Fn(fe.startTime).slice(0, 2));
    return {
      durationLabel: gl(h),
      sizeGb: (V / (1024 * 1024 * 1024)).toFixed(1),
      hours: Array.from(re).sort()
    };
  }, [m]), Bn = k.useMemo(() => {
    let h = m;
    return xe !== "all" && (h = h.filter((V) => Fn(V.startTime).slice(0, 2) === xe)), J ? [...h].reverse() : h;
  }, [m, xe, J]), qt = k.useMemo(() => {
    let h = 0, V = 0;
    for (const re of m)
      L.has(re.fileName) && (h++, V += re.size);
    return { count: h, bytes: V };
  }, [m, L]), Di = (h) => {
    X((V) => {
      const re = new Set(V);
      return re.has(h) ? re.delete(h) : re.add(h), re;
    });
  }, xn = k.useMemo(() => new Set((M == null ? void 0 : M.dates) ?? []), [M]), sr = k.useMemo(() => {
    const h = (new Date(Date.UTC(te.year, te.monthIdx, 1)).getUTCDay() + 6) % 7, V = new Date(Date.UTC(te.year, te.monthIdx + 1, 0)).getUTCDate(), re = [];
    for (let fe = 0; fe < h; fe++) re.push(null);
    for (let fe = 1; fe <= V; fe++) {
      const Le = `${te.year}-${String(te.monthIdx + 1).padStart(2, "0")}-${String(fe).padStart(2, "0")}`, Te = !!(St && Le > St || gt && Le < gt);
      re.push({
        day: fe,
        ymd: Le,
        avail: xn.has(Le),
        selected: Le === j,
        disabled: Te
      });
    }
    return re;
  }, [te, xn, j, gt, St]), Qn = (h) => {
    B((V) => {
      const re = new Date(Date.UTC(V.year, V.monthIdx + h, 1));
      return { year: re.getUTCFullYear(), monthIdx: re.getUTCMonth() };
    });
  }, ur = T ? Math.max(T.startTime, U - 60) : 0, Li = T ? Math.min(T.stopTime, ur + 120) : 0;
  return /* @__PURE__ */ o.jsxs("div", { className: "pb-view", children: [
    /* @__PURE__ */ o.jsxs("div", { className: "pb-topbar", children: [
      /* @__PURE__ */ o.jsx("div", { className: "pb-left-filters", children: /* @__PURE__ */ o.jsx("div", { className: "seg-group wrap-pills", children: s.map((h) => /* @__PURE__ */ o.jsxs(
        "button",
        {
          type: "button",
          className: `seg-item ${h.userChannel === u ? "active" : ""}`,
          onClick: () => P(h.userChannel),
          children: [
            "CH ",
            h.userChannel,
            " · ",
            h.name
          ]
        },
        h.userChannel
      )) }) }),
      /* @__PURE__ */ o.jsx("div", { className: "pb-right-filters", children: /* @__PURE__ */ o.jsxs(
        "button",
        {
          type: "button",
          className: "btn",
          disabled: je || q,
          onClick: () => {
            Hn(u, !0), Tt(u, j, !1);
          },
          title: "Ricarica date e registrazioni dal DVR",
          children: [
            /* @__PURE__ */ o.jsx(_r, { size: 13 }),
            " Aggiorna"
          ]
        }
      ) })
    ] }),
    I && /* @__PURE__ */ o.jsx("div", { className: "card alert-err", children: I }),
    /* @__PURE__ */ o.jsxs("div", { className: "pb-grid", children: [
      /* @__PURE__ */ o.jsxs("div", { className: "pb-main", children: [
        /* @__PURE__ */ o.jsxs("div", { className: "card player-card", ref: It, children: [
          T && /* @__PURE__ */ o.jsxs("div", { className: "video-top-hud", onClick: (h) => h.stopPropagation(), children: [
            /* @__PURE__ */ o.jsxs("div", { className: "pb-badge", children: [
              /* @__PURE__ */ o.jsx("span", { className: "dot accent" }),
              /* @__PURE__ */ o.jsxs("strong", { children: [
                "CH ",
                u,
                " · ",
                yl
              ] }),
              /* @__PURE__ */ o.jsx("span", { className: "mono", style: { color: "var(--accent)" }, children: Fn(Ut) }),
              /* @__PURE__ */ o.jsx("span", { className: "hide-sm", style: { color: "var(--muted)" }, children: "·" }),
              /* @__PURE__ */ o.jsxs("span", { className: "mono hide-sm", style: { opacity: 0.85 }, children: [
                "Seg. ",
                Ue >= 0 ? Ue + 1 : "-",
                "/",
                m.length,
                " (",
                gl(x),
                ")"
              ] })
            ] }),
            /* @__PURE__ */ o.jsxs("div", { className: "pb-actions-hud", children: [
              /* @__PURE__ */ o.jsxs(
                "button",
                {
                  type: "button",
                  className: "glass-btn",
                  disabled: !G,
                  onClick: vn,
                  title: "Salva istantanea del fotogramma corrente",
                  children: [
                    /* @__PURE__ */ o.jsx($a, { size: 13 }),
                    " Snapshot"
                  ]
                }
              ),
              /* @__PURE__ */ o.jsxs(
                "button",
                {
                  type: "button",
                  className: "glass-btn",
                  onClick: () => void Kt(ur, Li),
                  title: "Esporta clip di 2 minuti attorno a questo momento",
                  children: [
                    /* @__PURE__ */ o.jsx(Ra, { size: 13 }),
                    " Clip 2m"
                  ]
                }
              ),
              /* @__PURE__ */ o.jsxs(
                "button",
                {
                  type: "button",
                  className: "glass-btn accent",
                  onClick: () => void Kt(T.startTime, T.stopTime),
                  title: "Scarica intero segmento MP4",
                  children: [
                    /* @__PURE__ */ o.jsx(_i, { size: 13 }),
                    " Segmento MP4"
                  ]
                }
              )
            ] })
          ] }),
          /* @__PURE__ */ o.jsx(
            "div",
            {
              ref: Xe.viewportRef,
              className: `video-stage ${Xe.isZoomed ? "zoomed" : ""} ${Xe.dragging ? "dragging" : ""}`,
              onClick: () => {
                Xe.consumeDragClick() || ar();
              },
              style: {
                cursor: Xe.isZoomed ? Xe.dragging ? "grabbing" : "grab" : T ? "pointer" : "default",
                touchAction: Xe.isZoomed ? "none" : "pan-y"
              },
              ...Xe.bindViewport,
              children: T ? /* @__PURE__ */ o.jsxs(o.Fragment, { children: [
                /* @__PURE__ */ o.jsx(
                  "video",
                  {
                    ref: Ze,
                    src: gn || void 0,
                    poster: Hc,
                    autoPlay: !0,
                    playsInline: !0,
                    muted: w,
                    style: Xe.videoStyle,
                    onLoadedData: () => {
                      he(!0), it(), Wn(), Ze.current && (Ze.current.playbackRate = S);
                    },
                    onCanPlay: () => {
                      he(!0), it(), et("");
                    },
                    onProgress: Wn,
                    onTimeUpdate: () => {
                      Ze.current && me(Ze.current.currentTime), Wn(), it();
                    },
                    onPlaying: () => {
                      he(!0), it(), et(""), c(!1);
                    },
                    onPause: () => {
                      it(), c(!0);
                    },
                    onWaiting: () => {
                      Re || Un();
                    },
                    onStalled: () => {
                      Re || Un();
                    },
                    onError: (h) => {
                      const V = h.currentTarget.error;
                      (V == null ? void 0 : V.code) !== MediaError.MEDIA_ERR_ABORTED && (!gn && !h.currentTarget.src || (it(), c(!0), et("Impossibile caricare questo punto dal DVR.")));
                    },
                    onEnded: kl
                  },
                  `${u}-${T.fileName}-${be}-${F}`
                ),
                /* @__PURE__ */ o.jsx("div", { className: "cam-grad-top" }),
                !G && !Re && /* @__PURE__ */ o.jsx("div", { className: "video-overlay", style: { pointerEvents: "none" }, children: "Connessione stream playback dal DVR..." }),
                G && W && !Re && /* @__PURE__ */ o.jsx("div", { className: "video-buffer-pill", children: "Buffer DVR..." }),
                Re && /* @__PURE__ */ o.jsxs("div", { className: "video-overlay", onClick: (h) => h.stopPropagation(), children: [
                  /* @__PURE__ */ o.jsx("span", { children: Re }),
                  /* @__PURE__ */ o.jsxs(
                    "button",
                    {
                      type: "button",
                      className: "btn solid",
                      onClick: () => Ye(
                        T,
                        lt.current ? Math.max(be, U) : be
                      ),
                      children: [
                        /* @__PURE__ */ o.jsx(_r, { size: 13 }),
                        " ",
                        lt.current ? "Riprendi da qui" : "Riprova"
                      ]
                    }
                  )
                ] })
              ] }) : /* @__PURE__ */ o.jsx("div", { className: "video-overlay", children: je ? "Ricerca registrazioni sul DVR..." : "Nessuna registrazione disponibile per questa data" })
            }
          ),
          T && /* @__PURE__ */ o.jsxs("div", { className: "transport", children: [
            /* @__PURE__ */ o.jsxs("div", { className: "scrub-row", children: [
              /* @__PURE__ */ o.jsx("span", { className: "mono-time mono", children: gl(De) }),
              /* @__PURE__ */ o.jsxs("div", { className: "scrub-visual-wrap", children: [
                /* @__PURE__ */ o.jsxs("div", { className: "scrub-track", children: [
                  /* @__PURE__ */ o.jsx("div", { className: "scrub-buffer", style: { width: `${z}%` } }),
                  /* @__PURE__ */ o.jsx("div", { className: "scrub-fill", style: { width: `${or}%` } }),
                  /* @__PURE__ */ o.jsx("div", { className: "scrub-thumb", style: { left: `${or}%` } })
                ] }),
                /* @__PURE__ */ o.jsx(
                  "input",
                  {
                    type: "range",
                    className: "clip-scrubber-overlay",
                    "aria-label": "Posizione nel segmento",
                    min: 0,
                    max: x,
                    step: 1,
                    value: De,
                    onPointerDown: () => {
                      Ve.current = !0;
                    },
                    onTouchStart: () => {
                      Ve.current = !0;
                    },
                    onChange: (h) => Yt(Number(h.target.value)),
                    onPointerUp: (h) => {
                      Ve.current && (Ve.current = !1, Ye(T, T.startTime + Number(h.currentTarget.value)));
                    },
                    onPointerCancel: (h) => {
                      Ve.current && (Ve.current = !1, Ye(T, T.startTime + Number(h.currentTarget.value)));
                    },
                    onTouchEnd: (h) => {
                      Ve.current && (Ve.current = !1, Ye(T, T.startTime + Number(h.currentTarget.value)));
                    },
                    onKeyUp: (h) => {
                      (h.key === "ArrowLeft" || h.key === "ArrowRight") && Ye(T, T.startTime + Number(h.target.value));
                    }
                  }
                )
              ] }),
              /* @__PURE__ */ o.jsx("span", { className: "mono-time mono", style: { textAlign: "right" }, children: gl(x) })
            ] }),
            /* @__PURE__ */ o.jsxs("div", { className: "ctrl-row", children: [
              /* @__PURE__ */ o.jsxs("div", { className: "ctrl-left", children: [
                /* @__PURE__ */ o.jsx(
                  "button",
                  {
                    type: "button",
                    className: "btn icon-only",
                    disabled: Ue <= 0,
                    onClick: () => Ue > 0 && Ye(m[Ue - 1], m[Ue - 1].startTime),
                    title: "Segmento precedente",
                    children: /* @__PURE__ */ o.jsx(Ta, { size: 14 })
                  }
                ),
                /* @__PURE__ */ o.jsx(
                  "button",
                  {
                    type: "button",
                    className: "btn solid",
                    style: { padding: "6px 12px" },
                    onClick: ar,
                    title: D ? "Riproduci" : "Pausa",
                    children: D ? /* @__PURE__ */ o.jsx(bc, { size: 14, fill: "currentColor" }) : /* @__PURE__ */ o.jsx(wc, { size: 14, fill: "currentColor" })
                  }
                ),
                /* @__PURE__ */ o.jsx(
                  "button",
                  {
                    type: "button",
                    className: "btn icon-only",
                    disabled: Ue < 0 || Ue >= m.length - 1,
                    onClick: () => Ue >= 0 && Ue < m.length - 1 && Ye(m[Ue + 1], m[Ue + 1].startTime),
                    title: "Segmento successivo",
                    children: /* @__PURE__ */ o.jsx(Pa, { size: 14 })
                  }
                ),
                /* @__PURE__ */ o.jsx("button", { type: "button", className: "btn icon-only", onClick: wl, title: "Audio", children: w ? /* @__PURE__ */ o.jsx(mp, { size: 14 }) : /* @__PURE__ */ o.jsx(pp, { size: 14 }) })
              ] }),
              /* @__PURE__ */ o.jsx("div", { className: "ctrl-center", children: /* @__PURE__ */ o.jsxs("div", { className: "step-strip mono", children: [
                [-300, -60, -15, -5].map((h) => /* @__PURE__ */ o.jsx(
                  "button",
                  {
                    type: "button",
                    className: "step-btn",
                    onClick: () => Ee(U + h),
                    children: h <= -60 ? `${h / 60}m` : `${h}s`
                  },
                  h
                )),
                /* @__PURE__ */ o.jsx("span", { className: "step-div" }),
                [5, 15, 60, 300].map((h) => /* @__PURE__ */ o.jsxs(
                  "button",
                  {
                    type: "button",
                    className: "step-btn",
                    onClick: () => Ee(U + h),
                    children: [
                      "+",
                      h >= 60 ? `${h / 60}m` : `${h}s`
                    ]
                  },
                  h
                ))
              ] }) }),
              /* @__PURE__ */ o.jsxs("div", { className: "ctrl-right", children: [
                /* @__PURE__ */ o.jsx("div", { className: "seg-group mono", style: { padding: 2 }, children: Mp.map((h) => /* @__PURE__ */ o.jsxs(
                  "button",
                  {
                    type: "button",
                    className: `seg-item ${S === h ? "active" : ""}`,
                    style: { padding: "3px 7px", fontSize: 11 },
                    onClick: () => bl(h),
                    children: [
                      h,
                      "×"
                    ]
                  },
                  h
                )) }),
                /* @__PURE__ */ o.jsx(
                  Qc,
                  {
                    zoom: Xe.zoom,
                    onZoomIn: Xe.zoomIn,
                    onZoomOut: Xe.zoomOut,
                    onReset: Xe.resetZoom
                  }
                ),
                /* @__PURE__ */ o.jsx(
                  "button",
                  {
                    type: "button",
                    className: "btn icon-only",
                    onClick: Dr,
                    title: "Schermo intero",
                    children: /* @__PURE__ */ o.jsx(Oa, { size: 13 })
                  }
                )
              ] })
            ] })
          ] })
        ] }),
        /* @__PURE__ */ o.jsx(
          zp,
          {
            date: j,
            files: m,
            activeClip: T,
            currentDvrTs: U,
            clipRange: Y,
            onMarkIn: () => {
              U && ie((h) => ({
                start: U,
                stop: h && h.stop > U ? h.stop : Math.min(Ft.end, U + 120)
              }));
            },
            onMarkOut: () => {
              U && ie((h) => ({
                start: h && h.start < U ? h.start : Math.max(Ft.start, U - 120),
                stop: U
              }));
            },
            onClearRange: () => ie(null),
            onExportRange: (h, V) => void Kt(h, V),
            onSeekTimestamp: Ee
          }
        )
      ] }),
      /* @__PURE__ */ o.jsxs("aside", { className: "pb-sidebar", children: [
        /* @__PURE__ */ o.jsxs("div", { className: "card cal-card", children: [
          /* @__PURE__ */ o.jsxs("div", { className: "card-hdr", children: [
            /* @__PURE__ */ o.jsxs("span", { className: "card-title", children: [
              /* @__PURE__ */ o.jsx(ep, { size: 14, color: "var(--accent)" }),
              "Giorni disponibili · ",
              Zc[te.monthIdx],
              " ",
              te.year
            ] }),
            /* @__PURE__ */ o.jsxs("div", { style: { display: "flex", gap: 4 }, children: [
              /* @__PURE__ */ o.jsx("button", { type: "button", className: "sm-btn", onClick: () => Qn(-1), title: "Mese precedente", children: /* @__PURE__ */ o.jsx(Ta, { size: 13 }) }),
              /* @__PURE__ */ o.jsx("button", { type: "button", className: "sm-btn", onClick: () => Qn(1), title: "Mese successivo", children: /* @__PURE__ */ o.jsx(Pa, { size: 13 }) })
            ] })
          ] }),
          /* @__PURE__ */ o.jsxs("div", { className: "cal-grid", children: [
            ["L", "M", "M", "G", "V", "S", "D"].map((h, V) => /* @__PURE__ */ o.jsx("div", { className: "cal-dow", children: h }, V)),
            sr.map(
              (h, V) => h === null ? /* @__PURE__ */ o.jsx("div", { className: "cal-day empty" }, `e-${V}`) : /* @__PURE__ */ o.jsx(
                "button",
                {
                  type: "button",
                  disabled: h.disabled,
                  className: `cal-day mono ${h.avail ? "avail" : ""} ${h.selected ? "selected" : ""}`,
                  onClick: () => Vn(h.ymd),
                  children: h.day
                },
                h.ymd
              )
            )
          ] }),
          /* @__PURE__ */ o.jsxs("div", { className: "cal-foot", children: [
            /* @__PURE__ */ o.jsxs("span", { children: [
              /* @__PURE__ */ o.jsx("span", { className: "dot ok", style: { marginRight: 5 } }),
              M != null && M.dates.length ? `${M.dates.length} giorni (${zc(M.dates[0])}–${zc(
                M.dates[M.dates.length - 1]
              )})` : q ? "Scansione giorni..." : "Nessun archivio"
            ] }),
            /* @__PURE__ */ o.jsxs("span", { className: "mono", style: { color: "var(--text-dim)" }, children: [
              m.length,
              " seg · ",
              an.sizeGb,
              " GB"
            ] })
          ] })
        ] }),
        /* @__PURE__ */ o.jsxs("div", { className: "card seg-card", children: [
          /* @__PURE__ */ o.jsxs("div", { className: "card-hdr", style: { marginBottom: 0 }, children: [
            /* @__PURE__ */ o.jsxs("span", { className: "card-title", children: [
              "Gestione Segmenti",
              " ",
              /* @__PURE__ */ o.jsxs("span", { className: "mono", style: { color: "var(--muted)", fontWeight: 500 }, children: [
                "(",
                Bn.length,
                ")"
              ] })
            ] }),
            /* @__PURE__ */ o.jsxs("span", { className: "mono", style: { fontSize: 11, color: "var(--muted)" }, children: [
              an.durationLabel,
              " oggi"
            ] })
          ] }),
          /* @__PURE__ */ o.jsxs("div", { className: "seg-filters", children: [
            /* @__PURE__ */ o.jsxs(
              "select",
              {
                className: "mini-select",
                value: xe,
                onChange: (h) => ae(h.target.value),
                children: [
                  /* @__PURE__ */ o.jsx("option", { value: "all", children: "Tutte le ore" }),
                  an.hours.map((h) => /* @__PURE__ */ o.jsxs("option", { value: h, children: [
                    "Ore ",
                    h,
                    ":xx"
                  ] }, h))
                ]
              }
            ),
            /* @__PURE__ */ o.jsx(
              "button",
              {
                type: "button",
                className: "mini-select",
                onClick: () => ke((h) => !h),
                style: { cursor: "pointer" },
                children: J ? "Recenti ↓" : "Mattina ↑"
              }
            )
          ] }),
          qt.count > 0 && /* @__PURE__ */ o.jsxs("div", { className: "seg-bulk-bar", children: [
            /* @__PURE__ */ o.jsxs("span", { children: [
              /* @__PURE__ */ o.jsx("strong", { children: qt.count }),
              " ",
              qt.count === 1 ? "segmento" : "segmenti",
              " (",
              Sc(qt.bytes),
              ")"
            ] }),
            /* @__PURE__ */ o.jsxs("div", { style: { display: "flex", alignItems: "center", gap: 8 }, children: [
              /* @__PURE__ */ o.jsxs(
                "button",
                {
                  type: "button",
                  className: "tl-range-act",
                  style: { color: "var(--accent)", fontWeight: 600 },
                  onClick: () => void Rr(),
                  children: [
                    /* @__PURE__ */ o.jsx(_i, { size: 12 }),
                    " Esporta"
                  ]
                }
              ),
              /* @__PURE__ */ o.jsx(
                "button",
                {
                  type: "button",
                  className: "tl-range-act",
                  style: { color: "var(--muted)" },
                  onClick: () => X(/* @__PURE__ */ new Set()),
                  children: "Pulisci"
                }
              )
            ] })
          ] }),
          Bn.length === 0 ? /* @__PURE__ */ o.jsx("p", { style: { color: "var(--muted)", fontSize: 12.5 }, children: je ? "Caricamento segmenti..." : "Nessuna registrazione trovata per i filtri selezionati." }) : /* @__PURE__ */ o.jsx("div", { className: "seg-list", children: Bn.map((h) => {
            const V = (T == null ? void 0 : T.fileName) === h.fileName, re = L.has(h.fileName), fe = Math.max(1, h.stopTime - h.startTime), Le = V ? Math.min(100, Math.max(0, ot / fe * 100)) : 0;
            return /* @__PURE__ */ o.jsxs("div", { className: `seg-row ${V ? "active" : ""}`, children: [
              /* @__PURE__ */ o.jsx(
                "button",
                {
                  type: "button",
                  className: `chk ${re ? "checked" : ""}`,
                  onClick: () => Di(h.fileName),
                  "aria-label": "Seleziona segmento",
                  children: re && /* @__PURE__ */ o.jsx(Ma, { size: 11, strokeWidth: 3 })
                }
              ),
              /* @__PURE__ */ o.jsxs("div", { className: "seg-info", children: [
                /* @__PURE__ */ o.jsxs("div", { className: "seg-time-line", children: [
                  /* @__PURE__ */ o.jsxs("span", { className: "seg-time mono", children: [
                    Fn(h.startTime),
                    " → ",
                    Fn(h.stopTime)
                  ] }),
                  /* @__PURE__ */ o.jsx("span", { className: "seg-dur mono", children: gl(fe) })
                ] }),
                /* @__PURE__ */ o.jsxs("div", { className: "seg-meta", children: [
                  /* @__PURE__ */ o.jsx("span", { className: "mono", children: Sc(h.size) }),
                  /* @__PURE__ */ o.jsx("span", { children: "·" }),
                  /* @__PURE__ */ o.jsx("span", { children: h.type === 1 ? "Continuo" : `Evento (${h.type})` })
                ] }),
                V && /* @__PURE__ */ o.jsx("div", { className: "seg-prog", children: /* @__PURE__ */ o.jsx("div", { style: { width: `${Le}%` } }) })
              ] }),
              /* @__PURE__ */ o.jsxs("div", { className: "seg-btns", children: [
                /* @__PURE__ */ o.jsx(
                  "button",
                  {
                    type: "button",
                    className: "sm-btn play",
                    onClick: () => V ? ar() : Ye(h, h.startTime),
                    title: V && !D ? "Pausa" : "Riproduci",
                    children: V && !D ? /* @__PURE__ */ o.jsx(wc, { size: 12, fill: "currentColor" }) : /* @__PURE__ */ o.jsx(bc, { size: 12, fill: "currentColor" })
                  }
                ),
                /* @__PURE__ */ o.jsx(
                  "button",
                  {
                    type: "button",
                    className: "sm-btn",
                    onClick: () => {
                      const Te = Math.floor((h.startTime + h.stopTime) / 2), Jt = Math.max(h.startTime, Te - 60);
                      Kt(Jt, Math.min(h.stopTime, Jt + 120));
                    },
                    title: "Esporta clip 2 minuti dal segmento",
                    children: /* @__PURE__ */ o.jsx(Ra, { size: 12 })
                  }
                ),
                /* @__PURE__ */ o.jsx(
                  "button",
                  {
                    type: "button",
                    className: "sm-btn",
                    onClick: () => void Kt(h.startTime, h.stopTime),
                    title: "Scarica segmento MP4",
                    children: /* @__PURE__ */ o.jsx(_i, { size: 12 })
                  }
                )
              ] })
            ] }, h.fileName);
          }) })
        ] })
      ] })
    ] })
  ] });
}
const Mc = [
  "Gennaio",
  "Febbraio",
  "Marzo",
  "Aprile",
  "Maggio",
  "Giugno",
  "Luglio",
  "Agosto",
  "Settembre",
  "Ottobre",
  "Novembre",
  "Dicembre"
], Tc = [
  { value: 1, label: "1ª settimana" },
  { value: 2, label: "2ª settimana" },
  { value: 3, label: "3ª settimana" },
  { value: 4, label: "4ª settimana" },
  { value: 5, label: "Ultima settimana" }
], Pc = [
  { value: 0, label: "Domenica" },
  { value: 1, label: "Lunedì" },
  { value: 2, label: "Martedì" },
  { value: 3, label: "Mercoledì" },
  { value: 4, label: "Giovedì" },
  { value: 5, label: "Venerdì" },
  { value: 6, label: "Sabato" }
], Pp = ["ntp1.inrim.it", "pool.ntp.org", "time.google.com", "time.cloudflare.com"], _c = {
  enable: !0,
  adjustMinutes: 60,
  beginMonth: 3,
  beginWeekIndex: 5,
  beginWeekDay: 0,
  beginHour: 2,
  beginMinute: 0,
  beginSecond: 0,
  endMonth: 10,
  endWeekIndex: 5,
  endWeekDay: 0,
  endHour: 3,
  endMinute: 0,
  endSecond: 0
};
function Ge(s) {
  return String(s).padStart(2, "0");
}
function Ia(s) {
  return `${s.getFullYear()}-${Ge(s.getMonth() + 1)}-${Ge(s.getDate())}`;
}
function Aa(s) {
  return `${Ge(s.getHours())}:${Ge(s.getMinutes())}:${Ge(s.getSeconds())}`;
}
function Ea(s) {
  return `${Ia(s)} ${Aa(s)}`;
}
function _p(s) {
  if (!s) return null;
  const f = /^(\d{4})-(\d{2})-(\d{2})[ T](\d{2}):(\d{2})(?::(\d{2}))?$/.exec(s.trim());
  if (!f) return null;
  const u = Number(f[1]), P = Number(f[2]) - 1, j = Number(f[3]), _ = Number(f[4]), te = Number(f[5]), B = Number(f[6] ?? "0"), M = new Date(u, P, j, _, te, B);
  return Number.isNaN(M.getTime()) ? null : M;
}
function Rp(s) {
  const f = /^(\d{4}-\d{2}-\d{2})[ T](\d{2}:\d{2}:\d{2})/.exec((s ?? "").trim());
  if (f)
    return { date: f[1], time: f[2] };
  const u = /* @__PURE__ */ new Date();
  return { date: Ia(u), time: Aa(u) };
}
function Dp(s) {
  const f = Math.abs(Math.round(s));
  if (f <= 3) return "Sincronizzato";
  const u = s >= 0 ? "+" : "-", P = Math.floor(f / 3600), j = Math.floor(f % 3600 / 60), _ = f % 60;
  return P > 0 ? `Scostamento ${u}${P}h ${j}m` : j > 0 ? `Scostamento ${u}${j}m ${_}s` : `Scostamento ${u}${_}s`;
}
function Rc(s) {
  return s === "2" ? "PAL" : s === "1" ? "NTSC" : s || "-";
}
function Dc(s) {
  const f = s.trim().split(":");
  return f.length === 2 ? `${f[0].padStart(2, "0")}:${f[1].padStart(2, "0")}:00` : f.length === 3 ? `${f[0].padStart(2, "0")}:${f[1].padStart(2, "0")}:${f[2].padStart(2, "0")}` : s.trim();
}
function Lc(s) {
  return /^([01]?\d|2[0-3]):[0-5]\d(:[0-5]\d)?$/.test(s.trim());
}
function $c(s) {
  return {
    ...s,
    adjustMinutes: s.adjustMinutes || 60,
    beginMonth: s.beginMonth || 3,
    beginWeekIndex: s.beginWeekIndex || 5,
    endMonth: s.endMonth || 10,
    endWeekIndex: s.endWeekIndex || 5
  };
}
function Lp(s, f) {
  return s.enable === f.enable && s.adjustMinutes === f.adjustMinutes && s.beginMonth === f.beginMonth && s.beginWeekIndex === f.beginWeekIndex && s.beginWeekDay === f.beginWeekDay && s.beginHour === f.beginHour && s.beginMinute === f.beginMinute && s.endMonth === f.endMonth && s.endWeekIndex === f.endWeekIndex && s.endWeekDay === f.endWeekDay && s.endHour === f.endHour && s.endMinute === f.endMinute;
}
function $p({
  status: s,
  onSettingsLoaded: f,
  onOpenLive: u,
  onOpenPlayback: P
}) {
  const [j, _] = k.useState(""), [te, B] = k.useState(""), [M, Q] = k.useState(!1), [q, $] = k.useState(""), [m, pe] = k.useState(null), [je, ue] = k.useState(!1), [I, ve] = k.useState(""), [J, ke] = k.useState(""), [xe, ae] = k.useState(""), [L, X] = k.useState({}), [Y, ie] = k.useState(() => Date.now()), [T, Me] = k.useState(() => Date.now()), [be, Se] = k.useState(""), [F, oe] = k.useState(""), [ye, me] = k.useState(!1), [z, A] = k.useState(!1), [D, c] = k.useState("ntp1.inrim.it"), [w, H] = k.useState(86400), [S, O] = k.useState(1), [G, he] = k.useState(0), [W, se] = k.useState(_c), Re = (x) => {
    const U = Rp(x.device.dvrTime);
    Se(U.date), oe(U.time), me(!1), A(x.ntp.enable), c(x.ntp.server || ""), H(x.ntp.interval || 86400), O(x.ntp.tzHour), he(x.ntp.tzMinute), se($c(x.dst));
  }, et = (x) => {
    pe(x), Me(Date.now()), Re(x), f == null || f(x);
  }, on = (x = "") => {
    _(""), B(""), pe(null), X({}), ke(""), ae(""), $(x);
  }, Yt = async (x = j) => {
    if (x) {
      ue(!0), ke("");
      try {
        const U = await Je.settings(x);
        et(U);
      } catch (U) {
        if (U instanceof Error && U.message === "settings_locked") {
          on("Sessione impostazioni scaduta, inserisci nuovamente la password");
          return;
        }
        ke(U instanceof Error ? U.message : "Errore lettura impostazioni");
      } finally {
        ue(!1);
      }
    }
  }, gn = async (x) => {
    x.preventDefault(), $(""), Q(!0);
    try {
      const U = await Je.unlockSettings(te);
      B(""), _(U.token), Yt(U.token);
    } catch (U) {
      U instanceof Error ? U.message === "invalid_password" ? $("Password non valida") : U.message === "UNAUTHORIZED" ? $("Sessione principale scaduta, effettua nuovamente il login") : $(U.message) : $("Errore durante la verifica della password");
    } finally {
      Q(!1);
    }
  };
  k.useEffect(() => {
    const x = window.setInterval(() => ie(Date.now()), 1e3);
    return () => window.clearInterval(x);
  }, []), k.useEffect(() => {
    const x = (m == null ? void 0 : m.channels) ?? [];
    if (x.length === 0) return;
    const U = new AbortController();
    return Promise.all(
      x.map(async (ot) => {
        try {
          const De = await Je.resolveLiveSnapshotUrl(ot.userChannel, U.signal);
          U.signal.aborted || X((Ut) => ({ ...Ut, [ot.userChannel]: De }));
        } catch {
        }
      })
    ), () => U.abort();
  }, [m == null ? void 0 : m.channels]);
  const Mt = k.useMemo(() => {
    const x = (m == null ? void 0 : m.device.dvrTime) || (s == null ? void 0 : s.dvrTime), U = _p(x);
    if (!U) return null;
    const ot = Math.max(0, Y - T);
    return new Date(U.getTime() + ot);
  }, [m == null ? void 0 : m.device.dvrTime, s == null ? void 0 : s.dvrTime, Y, T]), Ze = k.useMemo(() => new Date(Y), [Y]), It = k.useMemo(() => Mt ? (Mt.getTime() - Ze.getTime()) / 1e3 : null, [Mt, Ze]), ht = k.useMemo(() => m ? z !== m.ntp.enable || D.trim() !== (m.ntp.server || "") || w !== (m.ntp.interval || 86400) || S !== m.ntp.tzHour || G !== m.ntp.tzMinute : !1, [m, z, D, w, S, G]), At = k.useMemo(() => m ? !Lp(W, $c(m.dst)) : !1, [m, W]), Ve = ye || ht || At, lt = async (x, U, ot) => {
    if (j) {
      ve(x), ke(""), ae("");
      try {
        const De = await Je.updateSettings(U, j);
        et(De), ae(ot);
      } catch (De) {
        if (De instanceof Error && De.message === "settings_locked") {
          on("Sessione impostazioni scaduta, inserisci nuovamente la password");
          return;
        }
        ke(De instanceof Error ? De.message : "Errore salvataggio impostazioni");
      } finally {
        ve("");
      }
    }
  }, Xe = () => {
    const x = Ea(/* @__PURE__ */ new Date());
    lt("sync", { device: { dvrTime: x } }, `Ora DVR sincronizzata a ${x}`);
  }, it = () => {
    const x = /* @__PURE__ */ new Date();
    Se(Ia(x)), oe(Aa(x)), me(!0);
  }, Un = () => {
    if (!m) return;
    const x = {};
    if (ye) {
      if (!be || !Lc(F)) {
        ke("Inserisci una data e un orario 24h validi (HH:MM:SS)");
        return;
      }
      x.device = {
        dvrTime: `${be} ${Dc(F)}`
      };
    }
    ht && (x.ntp = {
      enable: z,
      server: D.trim(),
      interval: Number(w),
      tzHour: Number(S),
      tzMinute: Number(G)
    }), At && (x.dst = { ...W }), !(!x.device && !x.ntp && !x.dst) && lt("timeNtpDst", x, "Impostazioni orario, NTP e ora legale salvate sul DVR");
  }, Hn = () => {
    if (!be || !Lc(F)) {
      ke("Inserisci una data e un orario 24h validi (HH:MM:SS)");
      return;
    }
    const x = `${be} ${Dc(F)}`;
    lt("timeNtpDst", { device: { dvrTime: x } }, `Ora DVR impostata a ${x}`);
  }, Tt = s != null && s.diskTotalMb ? s.diskTotalMb / 1024 : 0, St = s != null && s.diskFreeMb ? s.diskFreeMb / 1024 : 0, gt = Math.max(0, Tt - St), Vn = Tt > 0 ? Math.min(100, Math.max(0, gt / Tt * 100)) : 0, Ft = (m == null ? void 0 : m.channels.length) ?? (s == null ? void 0 : s.channels.length) ?? 0, Ye = /* @__PURE__ */ new Map();
  for (const x of (s == null ? void 0 : s.channels) ?? [])
    Ye.set(x.userChannel, x.recordMask);
  const Ee = je || I !== "";
  return j ? /* @__PURE__ */ o.jsxs("div", { className: "settings-view", children: [
    /* @__PURE__ */ o.jsxs("div", { className: "set-head", children: [
      /* @__PURE__ */ o.jsxs("div", { className: "set-title-wrap", children: [
        /* @__PURE__ */ o.jsxs("div", { className: "set-title-row", children: [
          /* @__PURE__ */ o.jsx("h1", { className: "set-title", children: "Configurazione & Diagnostica DVR" }),
          /* @__PURE__ */ o.jsxs("span", { className: Ve ? "pill-warn" : "pill-ok", children: [
            /* @__PURE__ */ o.jsx("span", { className: `dot ${Ve ? "warn" : "ok"}` }),
            Ve ? "Modifiche non salvate" : "Modifica Ora, NTP & Ora Legale"
          ] })
        ] }),
        /* @__PURE__ */ o.jsx("p", { className: "set-sub", children: "Gestione orologio DVR, sincronizzazione NTP, ora legale (DST) e diagnostica hardware/canali in sola lettura" })
      ] }),
      /* @__PURE__ */ o.jsxs("div", { className: "inline-actions", children: [
        /* @__PURE__ */ o.jsxs("button", { type: "button", className: "btn", onClick: () => void Yt(), disabled: Ee, children: [
          /* @__PURE__ */ o.jsx(_r, { size: 13 }),
          " Aggiorna stato"
        ] }),
        /* @__PURE__ */ o.jsxs("button", { type: "button", className: "btn", onClick: () => on(""), disabled: Ee, children: [
          /* @__PURE__ */ o.jsx(ba, { size: 13 }),
          " Blocca"
        ] })
      ] })
    ] }),
    J && /* @__PURE__ */ o.jsx("div", { className: "card alert-err", children: J }),
    je && !m && /* @__PURE__ */ o.jsx("div", { className: "card", style: { padding: "12px 14px", fontSize: 12.5, color: "var(--muted)" }, children: "Caricamento impostazioni DVR in corso..." }),
    xe && /* @__PURE__ */ o.jsxs("div", { className: "card alert-ok", children: [
      /* @__PURE__ */ o.jsx(Ma, { size: 14 }),
      /* @__PURE__ */ o.jsx("span", { children: xe })
    ] }),
    /* @__PURE__ */ o.jsxs("section", { className: "card time-hero-card", children: [
      /* @__PURE__ */ o.jsxs("div", { className: "info-hdr time-hero-hdr", children: [
        /* @__PURE__ */ o.jsxs("span", { className: "info-title", children: [
          /* @__PURE__ */ o.jsx("span", { className: "info-ico", children: /* @__PURE__ */ o.jsx(Jf, { size: 15 }) }),
          "Orologio DVR, NTP & Ora Legale (DST)"
        ] }),
        /* @__PURE__ */ o.jsxs("div", { className: "time-hero-actions", children: [
          It !== null && /* @__PURE__ */ o.jsxs("span", { className: Math.abs(It) <= 3 ? "pill-ok" : "pill-warn", children: [
            /* @__PURE__ */ o.jsx("span", { className: `dot ${Math.abs(It) <= 3 ? "ok" : "warn"}` }),
            Dp(It)
          ] }),
          /* @__PURE__ */ o.jsxs(
            "button",
            {
              type: "button",
              className: "btn solid",
              onClick: Xe,
              disabled: Ee || !m,
              title: "Imposta subito l'orologio del DVR uguale all'orario corrente del dispositivo",
              children: [
                /* @__PURE__ */ o.jsx(_a, { size: 13 }),
                I === "sync" ? "Sincronizzazione..." : "Sincronizza ora adesso"
              ]
            }
          )
        ] })
      ] }),
      /* @__PURE__ */ o.jsxs("div", { className: "clock-compare-strip", children: [
        /* @__PURE__ */ o.jsxs("div", { className: "clock-box", children: [
          /* @__PURE__ */ o.jsx("span", { className: "clock-lbl", children: "Ora DVR attuale" }),
          /* @__PURE__ */ o.jsx("span", { className: "clock-val mono", children: Mt ? Ea(Mt) : (m == null ? void 0 : m.device.dvrTime) || (s == null ? void 0 : s.dvrTime) || "-" })
        ] }),
        /* @__PURE__ */ o.jsxs("div", { className: "clock-box", children: [
          /* @__PURE__ */ o.jsx("span", { className: "clock-lbl", children: "Ora corrente locale" }),
          /* @__PURE__ */ o.jsx("span", { className: "clock-val mono", children: Ea(Ze) })
        ] }),
        /* @__PURE__ */ o.jsxs("div", { className: "clock-box", children: [
          /* @__PURE__ */ o.jsx("span", { className: "clock-lbl", children: "Stato NTP / Ora Legale" }),
          /* @__PURE__ */ o.jsxs("span", { className: "clock-val", children: [
            z ? `NTP (${D})` : "Manuale",
            " · ",
            W.enable ? `DST +${W.adjustMinutes}m` : "DST Off"
          ] })
        ] })
      ] }),
      /* @__PURE__ */ o.jsxs("div", { className: "time-grid-2", children: [
        /* @__PURE__ */ o.jsxs("div", { className: "subpanel", children: [
          /* @__PURE__ */ o.jsxs("div", { className: "subpanel-hdr", children: [
            /* @__PURE__ */ o.jsxs("span", { className: "subpanel-title", children: [
              /* @__PURE__ */ o.jsx(_a, { size: 14 }),
              " Impostazione Orario Manuale"
            ] }),
            ye && /* @__PURE__ */ o.jsx("span", { className: "pill-warn", children: "Modificato" })
          ] }),
          /* @__PURE__ */ o.jsxs("div", { className: "form-row-2", children: [
            /* @__PURE__ */ o.jsxs("label", { className: "field", children: [
              /* @__PURE__ */ o.jsx("span", { children: "Data DVR" }),
              /* @__PURE__ */ o.jsx(
                "input",
                {
                  type: "date",
                  className: "input mono",
                  value: be,
                  onChange: (x) => {
                    Se(x.target.value), me(!0);
                  },
                  disabled: Ee || !m
                }
              )
            ] }),
            /* @__PURE__ */ o.jsxs("label", { className: "field", children: [
              /* @__PURE__ */ o.jsx("span", { children: "Ora DVR (24h · HH:MM:SS)" }),
              /* @__PURE__ */ o.jsx(
                "input",
                {
                  type: "text",
                  inputMode: "numeric",
                  placeholder: "HH:MM:SS",
                  maxLength: 8,
                  className: "input mono",
                  value: F,
                  onChange: (x) => {
                    oe(x.target.value), me(!0);
                  },
                  disabled: Ee || !m
                }
              )
            ] })
          ] }),
          /* @__PURE__ */ o.jsxs("div", { className: "inline-actions", children: [
            /* @__PURE__ */ o.jsx("button", { type: "button", className: "btn", onClick: it, disabled: Ee || !m, children: "Usa ora corrente" }),
            /* @__PURE__ */ o.jsxs(
              "button",
              {
                type: "button",
                className: "btn primary",
                onClick: Hn,
                disabled: Ee || !m || !ye,
                children: [
                  /* @__PURE__ */ o.jsx(Ma, { size: 13 }),
                  " Applica ora manuale"
                ]
              }
            )
          ] }),
          /* @__PURE__ */ o.jsx("div", { className: "subpanel-sep" }),
          /* @__PURE__ */ o.jsxs("div", { className: "subpanel-hdr", children: [
            /* @__PURE__ */ o.jsxs("span", { className: "subpanel-title", children: [
              /* @__PURE__ */ o.jsx(rp, { size: 14 }),
              " Sincronizzazione NTP"
            ] }),
            /* @__PURE__ */ o.jsxs("label", { className: "switch-wrap", children: [
              /* @__PURE__ */ o.jsx(
                "input",
                {
                  type: "checkbox",
                  checked: z,
                  onChange: (x) => A(x.target.checked),
                  disabled: Ee || !m
                }
              ),
              /* @__PURE__ */ o.jsx("span", { className: "switch-track" }),
              /* @__PURE__ */ o.jsx("span", { children: z ? "Attivo" : "Spento" })
            ] })
          ] }),
          /* @__PURE__ */ o.jsxs("label", { className: "field", children: [
            /* @__PURE__ */ o.jsx("span", { children: "Server NTP" }),
            /* @__PURE__ */ o.jsx(
              "input",
              {
                type: "text",
                className: "input mono",
                value: D,
                placeholder: "ntp1.inrim.it",
                maxLength: 64,
                onChange: (x) => c(x.target.value),
                disabled: Ee || !m
              }
            )
          ] }),
          /* @__PURE__ */ o.jsx("div", { className: "preset-chips", children: Pp.map((x) => /* @__PURE__ */ o.jsx(
            "button",
            {
              type: "button",
              className: `chip-btn mono ${D.trim() === x ? "active" : ""}`,
              onClick: () => c(x),
              disabled: Ee || !m,
              children: x
            },
            x
          )) }),
          /* @__PURE__ */ o.jsxs("div", { className: "form-row-3", children: [
            /* @__PURE__ */ o.jsxs("label", { className: "field", children: [
              /* @__PURE__ */ o.jsx("span", { children: "Fuso orario (Ore)" }),
              /* @__PURE__ */ o.jsx(
                "select",
                {
                  className: "input mono",
                  value: S,
                  onChange: (x) => O(Number(x.target.value)),
                  disabled: Ee || !m,
                  children: Array.from({ length: 27 }, (x, U) => U - 12).map((x) => /* @__PURE__ */ o.jsx("option", { value: x, children: `UTC${x >= 0 ? "+" : ""}${x}${x === 1 ? " (Italia)" : ""}` }, x))
                }
              )
            ] }),
            /* @__PURE__ */ o.jsxs("label", { className: "field", children: [
              /* @__PURE__ */ o.jsx("span", { children: "Minuti" }),
              /* @__PURE__ */ o.jsx(
                "select",
                {
                  className: "input mono",
                  value: G,
                  onChange: (x) => he(Number(x.target.value)),
                  disabled: Ee || !m,
                  children: [0, 15, 30, 45].map((x) => /* @__PURE__ */ o.jsx("option", { value: x, children: Ge(x) }, x))
                }
              )
            ] }),
            /* @__PURE__ */ o.jsxs("label", { className: "field", children: [
              /* @__PURE__ */ o.jsx("span", { children: "Intervallo" }),
              /* @__PURE__ */ o.jsxs(
                "select",
                {
                  className: "input",
                  value: w,
                  onChange: (x) => H(Number(x.target.value)),
                  disabled: Ee || !m,
                  children: [
                    /* @__PURE__ */ o.jsx("option", { value: 3600, children: "1 ora" }),
                    /* @__PURE__ */ o.jsx("option", { value: 21600, children: "6 ore" }),
                    /* @__PURE__ */ o.jsx("option", { value: 43200, children: "12 ore" }),
                    /* @__PURE__ */ o.jsx("option", { value: 86400, children: "24 ore" }),
                    ![3600, 21600, 43200, 86400].includes(w) && /* @__PURE__ */ o.jsxs("option", { value: w, children: [
                      w,
                      "s"
                    ] })
                  ]
                }
              )
            ] })
          ] })
        ] }),
        /* @__PURE__ */ o.jsxs("div", { className: "subpanel", children: [
          /* @__PURE__ */ o.jsxs("div", { className: "subpanel-hdr", children: [
            /* @__PURE__ */ o.jsxs("span", { className: "subpanel-title", children: [
              /* @__PURE__ */ o.jsx(fp, { size: 14 }),
              " Ora Legale (DST)"
            ] }),
            /* @__PURE__ */ o.jsxs("label", { className: "switch-wrap", children: [
              /* @__PURE__ */ o.jsx(
                "input",
                {
                  type: "checkbox",
                  checked: W.enable,
                  onChange: (x) => se((U) => ({ ...U, enable: x.target.checked })),
                  disabled: Ee || !m
                }
              ),
              /* @__PURE__ */ o.jsx("span", { className: "switch-track" }),
              /* @__PURE__ */ o.jsx("span", { children: W.enable ? "Attiva" : "Spenta" })
            ] })
          ] }),
          /* @__PURE__ */ o.jsxs("div", { className: "inline-actions", style: { justifyContent: "space-between" }, children: [
            /* @__PURE__ */ o.jsx(
              "button",
              {
                type: "button",
                className: "btn",
                onClick: () => se({ ..._c }),
                disabled: Ee || !m,
                children: "Applica regola Italia / UE (Mar → Ott)"
              }
            ),
            /* @__PURE__ */ o.jsxs("label", { className: "field inline-field", children: [
              /* @__PURE__ */ o.jsx("span", { children: "Offset" }),
              /* @__PURE__ */ o.jsxs(
                "select",
                {
                  className: "input mono",
                  value: W.adjustMinutes,
                  onChange: (x) => se((U) => ({ ...U, adjustMinutes: Number(x.target.value) })),
                  disabled: Ee || !m,
                  children: [
                    /* @__PURE__ */ o.jsx("option", { value: 15, children: "+15 min" }),
                    /* @__PURE__ */ o.jsx("option", { value: 30, children: "+30 min" }),
                    /* @__PURE__ */ o.jsx("option", { value: 60, children: "+60 min" }),
                    /* @__PURE__ */ o.jsx("option", { value: 120, children: "+120 min" })
                  ]
                }
              )
            ] })
          ] }),
          /* @__PURE__ */ o.jsxs("div", { className: `dst-rules ${W.enable ? "" : "muted-block"}`, children: [
            /* @__PURE__ */ o.jsxs("div", { className: "dst-rule-box", children: [
              /* @__PURE__ */ o.jsx("div", { className: "dst-rule-title", children: "Inizio Ora Legale" }),
              /* @__PURE__ */ o.jsxs("div", { className: "form-row-2", children: [
                /* @__PURE__ */ o.jsxs("label", { className: "field", children: [
                  /* @__PURE__ */ o.jsx("span", { children: "Mese" }),
                  /* @__PURE__ */ o.jsx(
                    "select",
                    {
                      className: "input",
                      value: W.beginMonth,
                      onChange: (x) => se((U) => ({ ...U, beginMonth: Number(x.target.value) })),
                      disabled: Ee || !m,
                      children: Mc.map((x, U) => /* @__PURE__ */ o.jsx("option", { value: U + 1, children: x }, x))
                    }
                  )
                ] }),
                /* @__PURE__ */ o.jsxs("label", { className: "field", children: [
                  /* @__PURE__ */ o.jsx("span", { children: "Settimana" }),
                  /* @__PURE__ */ o.jsx(
                    "select",
                    {
                      className: "input",
                      value: W.beginWeekIndex,
                      onChange: (x) => se((U) => ({ ...U, beginWeekIndex: Number(x.target.value) })),
                      disabled: Ee || !m,
                      children: Tc.map((x) => /* @__PURE__ */ o.jsx("option", { value: x.value, children: x.label }, x.value))
                    }
                  )
                ] })
              ] }),
              /* @__PURE__ */ o.jsxs("div", { className: "form-row-2", children: [
                /* @__PURE__ */ o.jsxs("label", { className: "field", children: [
                  /* @__PURE__ */ o.jsx("span", { children: "Giorno" }),
                  /* @__PURE__ */ o.jsx(
                    "select",
                    {
                      className: "input",
                      value: W.beginWeekDay,
                      onChange: (x) => se((U) => ({ ...U, beginWeekDay: Number(x.target.value) })),
                      disabled: Ee || !m,
                      children: Pc.map((x) => /* @__PURE__ */ o.jsx("option", { value: x.value, children: x.label }, x.value))
                    }
                  )
                ] }),
                /* @__PURE__ */ o.jsxs("label", { className: "field", children: [
                  /* @__PURE__ */ o.jsx("span", { children: "Ora (24h)" }),
                  /* @__PURE__ */ o.jsxs(
                    "select",
                    {
                      className: "input mono",
                      value: `${Ge(W.beginHour)}:${Ge(W.beginMinute)}`,
                      onChange: (x) => {
                        const [U, ot] = x.target.value.split(":");
                        se((De) => ({
                          ...De,
                          beginHour: Number(U || 0),
                          beginMinute: Number(ot || 0),
                          beginSecond: 0
                        }));
                      },
                      disabled: Ee || !m,
                      children: [
                        Array.from({ length: 24 }, (x, U) => `${Ge(U)}:00`).map((x) => /* @__PURE__ */ o.jsx("option", { value: x, children: x }, x)),
                        W.beginMinute !== 0 && /* @__PURE__ */ o.jsx("option", { value: `${Ge(W.beginHour)}:${Ge(W.beginMinute)}`, children: `${Ge(W.beginHour)}:${Ge(W.beginMinute)}` })
                      ]
                    }
                  )
                ] })
              ] })
            ] }),
            /* @__PURE__ */ o.jsxs("div", { className: "dst-rule-box", children: [
              /* @__PURE__ */ o.jsx("div", { className: "dst-rule-title", children: "Fine Ora Legale" }),
              /* @__PURE__ */ o.jsxs("div", { className: "form-row-2", children: [
                /* @__PURE__ */ o.jsxs("label", { className: "field", children: [
                  /* @__PURE__ */ o.jsx("span", { children: "Mese" }),
                  /* @__PURE__ */ o.jsx(
                    "select",
                    {
                      className: "input",
                      value: W.endMonth,
                      onChange: (x) => se((U) => ({ ...U, endMonth: Number(x.target.value) })),
                      disabled: Ee || !m,
                      children: Mc.map((x, U) => /* @__PURE__ */ o.jsx("option", { value: U + 1, children: x }, x))
                    }
                  )
                ] }),
                /* @__PURE__ */ o.jsxs("label", { className: "field", children: [
                  /* @__PURE__ */ o.jsx("span", { children: "Settimana" }),
                  /* @__PURE__ */ o.jsx(
                    "select",
                    {
                      className: "input",
                      value: W.endWeekIndex,
                      onChange: (x) => se((U) => ({ ...U, endWeekIndex: Number(x.target.value) })),
                      disabled: Ee || !m,
                      children: Tc.map((x) => /* @__PURE__ */ o.jsx("option", { value: x.value, children: x.label }, x.value))
                    }
                  )
                ] })
              ] }),
              /* @__PURE__ */ o.jsxs("div", { className: "form-row-2", children: [
                /* @__PURE__ */ o.jsxs("label", { className: "field", children: [
                  /* @__PURE__ */ o.jsx("span", { children: "Giorno" }),
                  /* @__PURE__ */ o.jsx(
                    "select",
                    {
                      className: "input",
                      value: W.endWeekDay,
                      onChange: (x) => se((U) => ({ ...U, endWeekDay: Number(x.target.value) })),
                      disabled: Ee || !m,
                      children: Pc.map((x) => /* @__PURE__ */ o.jsx("option", { value: x.value, children: x.label }, x.value))
                    }
                  )
                ] }),
                /* @__PURE__ */ o.jsxs("label", { className: "field", children: [
                  /* @__PURE__ */ o.jsx("span", { children: "Ora (24h)" }),
                  /* @__PURE__ */ o.jsxs(
                    "select",
                    {
                      className: "input mono",
                      value: `${Ge(W.endHour)}:${Ge(W.endMinute)}`,
                      onChange: (x) => {
                        const [U, ot] = x.target.value.split(":");
                        se((De) => ({
                          ...De,
                          endHour: Number(U || 0),
                          endMinute: Number(ot || 0),
                          endSecond: 0
                        }));
                      },
                      disabled: Ee || !m,
                      children: [
                        Array.from({ length: 24 }, (x, U) => `${Ge(U)}:00`).map((x) => /* @__PURE__ */ o.jsx("option", { value: x, children: x }, x)),
                        W.endMinute !== 0 && /* @__PURE__ */ o.jsx("option", { value: `${Ge(W.endHour)}:${Ge(W.endMinute)}`, children: `${Ge(W.endHour)}:${Ge(W.endMinute)}` })
                      ]
                    }
                  )
                ] })
              ] })
            ] })
          ] })
        ] })
      ] }),
      /* @__PURE__ */ o.jsxs("div", { className: "card-footer", children: [
        /* @__PURE__ */ o.jsx("span", { className: "footer-hint", children: z ? "Con NTP attivo il DVR mantiene l'ora allineata al server NTP usando Fuso Orario e DST." : "NTP disabilitato: l'orologio avanza col quarzo interno del DVR (consigliato abilitare NTP)." }),
        /* @__PURE__ */ o.jsxs("div", { className: "inline-actions", children: [
          Ve && m && /* @__PURE__ */ o.jsxs(
            "button",
            {
              type: "button",
              className: "btn ghost",
              onClick: () => Re(m),
              disabled: Ee,
              children: [
                /* @__PURE__ */ o.jsx(up, { size: 13 }),
                " Ripristina"
              ]
            }
          ),
          /* @__PURE__ */ o.jsxs(
            "button",
            {
              type: "button",
              className: "btn solid",
              onClick: Un,
              disabled: Ee || !m || !Ve,
              children: [
                /* @__PURE__ */ o.jsx(cp, { size: 13 }),
                I === "timeNtpDst" ? "Salvataggio..." : "Salva Ora, NTP & DST"
              ]
            }
          )
        ] })
      ] })
    ] }),
    /* @__PURE__ */ o.jsxs("div", { className: "bento-3", children: [
      /* @__PURE__ */ o.jsxs("section", { className: "card info-card", children: [
        /* @__PURE__ */ o.jsxs("div", { className: "info-hdr", children: [
          /* @__PURE__ */ o.jsxs("span", { className: "info-title", children: [
            /* @__PURE__ */ o.jsx("span", { className: "info-ico", children: /* @__PURE__ */ o.jsx(tp, { size: 15 }) }),
            "Dispositivo"
          ] }),
          /* @__PURE__ */ o.jsxs("span", { className: s != null && s.connected ? "pill-ok" : "pill-warn", children: [
            /* @__PURE__ */ o.jsx("span", { className: `dot ${s != null && s.connected ? "ok" : "err"}` }),
            s != null && s.connected ? "Connesso" : "Disconnesso"
          ] })
        ] }),
        /* @__PURE__ */ o.jsxs("div", { className: "kv-list", children: [
          /* @__PURE__ */ o.jsx(Ot, { k: "Nome / ID DVR", v: m ? `${m.device.dvrName || "-"} (#${m.device.dvrId || "-"})` : (s == null ? void 0 : s.dvrName) || "-", mono: !0 }),
          /* @__PURE__ */ o.jsx(Ot, { k: "Board", v: (s == null ? void 0 : s.boardName) || "-", mono: !0 }),
          /* @__PURE__ */ o.jsx(Ot, { k: "Firmware", v: (s == null ? void 0 : s.firmware) || "-", mono: !0 }),
          /* @__PURE__ */ o.jsx(Ot, { k: "Standard Video", v: Rc(m == null ? void 0 : m.device.videoStandard), mono: !0 }),
          /* @__PURE__ */ o.jsx(
            Ot,
            {
              k: "Canali Analogici",
              v: s != null && s.analogChannels ? `${Ft} / ${s.analogChannels} attivi` : String(Ft || "-"),
              mono: !0
            }
          )
        ] })
      ] }),
      /* @__PURE__ */ o.jsxs("section", { className: "card info-card", children: [
        /* @__PURE__ */ o.jsxs("div", { className: "info-hdr", children: [
          /* @__PURE__ */ o.jsxs("span", { className: "info-title", children: [
            /* @__PURE__ */ o.jsx("span", { className: "info-ico", children: /* @__PURE__ */ o.jsx(lp, { size: 15 }) }),
            "Archiviazione Disco"
          ] }),
          /* @__PURE__ */ o.jsxs("span", { className: m != null && m.device.diskOverwrite ? "pill-ok" : "pill-muted", children: [
            /* @__PURE__ */ o.jsx("span", { className: `dot ${m != null && m.device.diskOverwrite ? "ok" : ""}` }),
            m != null && m.device.diskOverwrite ? "Sovrascrittura Attiva" : "Sovrascrittura Off"
          ] })
        ] }),
        /* @__PURE__ */ o.jsxs("div", { children: [
          /* @__PURE__ */ o.jsxs("div", { className: "disk-hero", children: [
            /* @__PURE__ */ o.jsxs("span", { className: "disk-big mono", children: [
              Tt > 0 ? `${St.toFixed(1)} GB ` : "- ",
              /* @__PURE__ */ o.jsx("span", { style: { fontSize: 12, fontWeight: 400, color: "var(--muted)" }, children: "liberi" })
            ] }),
            /* @__PURE__ */ o.jsx("span", { className: "mono", style: { fontSize: 11.5, color: "var(--text-dim)" }, children: Tt > 0 ? `${gt.toFixed(1)} / ${Tt.toFixed(1)} GB (${Vn.toFixed(1)}%)` : "-" })
          ] }),
          /* @__PURE__ */ o.jsx("div", { className: "disk-bar", children: /* @__PURE__ */ o.jsx("div", { className: "disk-fill", style: { width: `${Vn}%` } }) })
        ] }),
        /* @__PURE__ */ o.jsxs("div", { className: "kv-list", children: [
          /* @__PURE__ */ o.jsx(Ot, { k: "Modello Disco", v: (s == null ? void 0 : s.diskModel) || "-", mono: !0 }),
          /* @__PURE__ */ o.jsx(
            Ot,
            {
              k: "Gestione ciclo",
              v: m != null && m.device.diskOverwrite ? "Sovrascrittura automatica (bloccata)" : "Arresto a disco pieno"
            }
          )
        ] })
      ] }),
      /* @__PURE__ */ o.jsxs("section", { className: "card info-card", children: [
        /* @__PURE__ */ o.jsxs("div", { className: "info-hdr", children: [
          /* @__PURE__ */ o.jsxs("span", { className: "info-title", children: [
            /* @__PURE__ */ o.jsx("span", { className: "info-ico", children: /* @__PURE__ */ o.jsx(sp, { size: 15 }) }),
            "Rete & Diagnostica"
          ] }),
          /* @__PURE__ */ o.jsx("span", { className: "pill-muted", children: "Sola lettura" })
        ] }),
        /* @__PURE__ */ o.jsxs("div", { className: "kv-list", children: [
          /* @__PURE__ */ o.jsx(Ot, { k: "Configurazione IP", v: m != null && m.network.dhcpEnable ? "DHCP" : "Statico" }),
          /* @__PURE__ */ o.jsx(Ot, { k: "Indirizzo IP", v: (m == null ? void 0 : m.network.ip) || "-", mono: !0 }),
          /* @__PURE__ */ o.jsx(Ot, { k: "Gateway / DNS", v: m != null && m.network.gateway ? `${m.network.gateway} · ${m.network.dns1 || "-"}` : "-", mono: !0 }),
          /* @__PURE__ */ o.jsx(Ot, { k: "Porta Comandi / Media", v: m ? `${m.network.cmdPort} / ${m.network.dataPort}` : "-", mono: !0 }),
          /* @__PURE__ */ o.jsx(Ot, { k: "Porta HTTP / Mobile", v: m ? `${m.network.httpPort} / ${m.network.mobilePort}` : "-", mono: !0 })
        ] })
      ] })
    ] }),
    m && m.channels.length > 0 && /* @__PURE__ */ o.jsxs("section", { className: "card ch-card", children: [
      /* @__PURE__ */ o.jsxs("div", { className: "info-hdr", children: [
        /* @__PURE__ */ o.jsxs("span", { className: "info-title", children: [
          "Canali e Parametri di Registrazione",
          " ",
          /* @__PURE__ */ o.jsxs("span", { className: "mono", style: { color: "var(--muted)", fontWeight: 500 }, children: [
            "(",
            m.channels.length,
            ")"
          ] })
        ] }),
        /* @__PURE__ */ o.jsxs("span", { className: "hide-sm", style: { fontSize: 11.5, color: "var(--muted)" }, children: [
          "Standard ",
          Rc(m.device.videoStandard),
          " · Parametri canale in sola lettura"
        ] })
      ] }),
      /* @__PURE__ */ o.jsx("div", { className: "ch-table-scroll", children: /* @__PURE__ */ o.jsxs("div", { className: "ch-table", children: [
        /* @__PURE__ */ o.jsxs("div", { className: "ch-thead", children: [
          /* @__PURE__ */ o.jsx("span", { children: "Canale" }),
          /* @__PURE__ */ o.jsx("span", { children: "Codifica Stream" }),
          /* @__PURE__ */ o.jsx("span", { children: "Motion" }),
          /* @__PURE__ */ o.jsx("span", { children: "Luminosità / Contrasto" }),
          /* @__PURE__ */ o.jsx("span", { style: { textAlign: "right" }, children: "Stato & Azioni" })
        ] }),
        m.channels.map((x) => {
          const U = Math.min(100, Math.max(0, x.brightness / 255 * 100)), ot = Math.min(100, Math.max(0, x.contrast / 255 * 100)), De = Ye.get(x.userChannel) ?? 0, Ut = L[x.userChannel];
          return /* @__PURE__ */ o.jsxs("div", { className: "ch-row", children: [
            /* @__PURE__ */ o.jsxs("div", { className: "ch-ident", children: [
              /* @__PURE__ */ o.jsx("div", { className: "ch-thumb", children: Ut ? /* @__PURE__ */ o.jsx("img", { src: Ut, alt: `CH ${x.userChannel}` }) : /* @__PURE__ */ o.jsx("div", { className: "ch-thumb-empty", children: /* @__PURE__ */ o.jsx($a, { size: 14 }) }) }),
              /* @__PURE__ */ o.jsxs("div", { children: [
                /* @__PURE__ */ o.jsxs("div", { className: "ch-name", children: [
                  /* @__PURE__ */ o.jsxs("span", { className: "mono", style: { color: "var(--accent)" }, children: [
                    "CH ",
                    x.userChannel
                  ] }),
                  " ",
                  "· ",
                  x.name
                ] }),
                /* @__PURE__ */ o.jsxs("div", { className: "ch-sub", children: [
                  "Protocollo ch ",
                  x.protoChannel
                ] })
              ] })
            ] }),
            /* @__PURE__ */ o.jsxs("div", { children: [
              /* @__PURE__ */ o.jsxs("div", { className: "mono", style: { fontSize: 12, color: "var(--text)" }, children: [
                x.frameRate,
                " fps · ",
                x.bitrateKbps,
                " kbps"
              ] }),
              /* @__PURE__ */ o.jsx("div", { style: { fontSize: 11, color: "var(--muted)", marginTop: 2 }, children: "H.264 Stream" })
            ] }),
            /* @__PURE__ */ o.jsx("div", { children: /* @__PURE__ */ o.jsxs("span", { className: x.motionEnable ? "pill-ok" : "pill-muted", children: [
              /* @__PURE__ */ o.jsx(
                "span",
                {
                  className: `dot ${x.motionEnable ? "ok" : ""}`,
                  style: x.motionEnable ? void 0 : { background: "var(--muted)" }
                }
              ),
              x.motionEnable ? "Attivo" : "Spento"
            ] }) }),
            /* @__PURE__ */ o.jsxs("div", { className: "slider-pair", children: [
              /* @__PURE__ */ o.jsxs("div", { className: "slider-line", children: [
                /* @__PURE__ */ o.jsx("span", { style: { width: 26 }, children: "Lum" }),
                /* @__PURE__ */ o.jsx("div", { className: "mini-bar", children: /* @__PURE__ */ o.jsx("div", { style: { width: `${U}%` } }) }),
                /* @__PURE__ */ o.jsx("span", { className: "mono", style: { color: "var(--text-dim)", minWidth: 26, textAlign: "right" }, children: x.brightness })
              ] }),
              /* @__PURE__ */ o.jsxs("div", { className: "slider-line", children: [
                /* @__PURE__ */ o.jsx("span", { style: { width: 26 }, children: "Con" }),
                /* @__PURE__ */ o.jsx("div", { className: "mini-bar", children: /* @__PURE__ */ o.jsx("div", { style: { width: `${ot}%` } }) }),
                /* @__PURE__ */ o.jsx("span", { className: "mono", style: { color: "var(--text-dim)", minWidth: 26, textAlign: "right" }, children: x.contrast })
              ] })
            ] }),
            /* @__PURE__ */ o.jsxs("div", { className: "ch-actions", children: [
              /* @__PURE__ */ o.jsxs("span", { className: De !== 0 ? "pill-ok" : "pill-muted", children: [
                /* @__PURE__ */ o.jsx("span", { className: `dot ${De !== 0 ? "ok" : ""}` }),
                De !== 0 ? "Reg. attiva" : "Reg. spenta"
              ] }),
              u && /* @__PURE__ */ o.jsxs(
                "button",
                {
                  type: "button",
                  className: "btn",
                  style: { padding: "4px 9px", fontSize: 11 },
                  onClick: () => u(x.userChannel),
                  children: [
                    /* @__PURE__ */ o.jsx(Ac, { size: 12 }),
                    " Live"
                  ]
                }
              ),
              P && /* @__PURE__ */ o.jsxs(
                "button",
                {
                  type: "button",
                  className: "btn",
                  style: { padding: "4px 9px", fontSize: 11 },
                  onClick: () => P(x.userChannel),
                  children: [
                    /* @__PURE__ */ o.jsx(Ri, { size: 12 }),
                    " Playback"
                  ]
                }
              )
            ] })
          ] }, x.userChannel);
        })
      ] }) })
    ] })
  ] }) : /* @__PURE__ */ o.jsx("div", { className: "settings-lock-wrap", children: /* @__PURE__ */ o.jsxs("form", { className: "card login-card settings-lock-card", onSubmit: gn, children: [
    /* @__PURE__ */ o.jsxs("div", { className: "brand-area", style: { marginBottom: 4 }, children: [
      /* @__PURE__ */ o.jsx("div", { className: "logo-mark", children: /* @__PURE__ */ o.jsx(ba, { size: 17 }) }),
      /* @__PURE__ */ o.jsxs("div", { children: [
        /* @__PURE__ */ o.jsx("div", { className: "brand-title", children: "Accesso Impostazioni DVR" }),
        /* @__PURE__ */ o.jsx("div", { style: { fontSize: 12, color: "var(--muted)" }, children: "Inserisci la password dell'applicativo per aprire configurazione e diagnostica" })
      ] })
    ] }),
    /* @__PURE__ */ o.jsxs("div", { className: "field", children: [
      /* @__PURE__ */ o.jsx("label", { htmlFor: "settings-unlock-password", children: "Password applicativa" }),
      /* @__PURE__ */ o.jsx(
        "input",
        {
          id: "settings-unlock-password",
          type: "password",
          className: "input",
          value: te,
          onChange: (x) => B(x.target.value),
          autoComplete: "current-password",
          placeholder: "Inserisci la password...",
          autoFocus: !0,
          required: !0
        }
      )
    ] }),
    q && /* @__PURE__ */ o.jsx("div", { className: "alert-err", style: { padding: "8px 10px", fontSize: 12.5 }, children: q }),
    /* @__PURE__ */ o.jsxs(
      "button",
      {
        className: "btn solid",
        type: "submit",
        disabled: M || !te,
        style: { padding: "10px 14px", fontWeight: 600, justifyContent: "center" },
        children: [
          /* @__PURE__ */ o.jsx(ba, { size: 14 }),
          M ? "Verifica in corso..." : "Sblocca Impostazioni"
        ]
      }
    )
  ] }) });
}
function Ot({ k: s, v: f, mono: u = !1 }) {
  return /* @__PURE__ */ o.jsxs("div", { className: "kv", children: [
    /* @__PURE__ */ o.jsx("span", { className: "kv-k", children: s }),
    /* @__PURE__ */ o.jsx("span", { className: `kv-v ${u ? "mono" : ""}`, children: f })
  ] });
}
const Op = ["Gen", "Feb", "Mar", "Apr", "Mag", "Giu", "Lug", "Ago", "Set", "Ott", "Nov", "Dic"];
function Ip(s) {
  if (!s) return "-- · --:--:--";
  const f = /^(\d{4})-(\d{2})-(\d{2})\s+(\d{2}:\d{2}:\d{2})$/.exec(s.trim());
  if (!f) return s;
  const u = Number(f[2]) - 1, P = Op[u] ?? f[2];
  return `${Number(f[3])} ${P} ${f[1]} · ${f[4]}`;
}
function Ap({ haMode: s = !1, haUser: f, haNarrow: u = !1, onToggleMenu: P }) {
  const [j, _] = k.useState(s ? f || "Home Assistant" : null), [te, B] = k.useState(!s), [M, Q] = k.useState("live"), [q, $] = k.useState(void 0), [m, pe] = k.useState(void 0), [je, ue] = k.useState([]), [I, ve] = k.useState(null), J = k.useCallback(async () => {
    try {
      const [ae, L] = await Promise.all([Je.channels(), Je.systemStatus()]);
      ue(ae.channels), ve(L);
    } catch (ae) {
      !s && ae instanceof Error && ae.message === "UNAUTHORIZED" && _(null);
    }
  }, [s]);
  k.useEffect(() => {
    if (s) {
      _(f || "Home Assistant"), B(!1);
      return;
    }
    Je.me().then((ae) => _(ae.user)).catch(() => _(null)).finally(() => B(!1));
  }, [s, f]), k.useEffect(() => {
    if (!j) return;
    J();
    const ae = window.setInterval(() => {
      Je.systemStatus().then(ve).catch(() => {
      });
    }, 15e3);
    return () => window.clearInterval(ae);
  }, [j, J]);
  const ke = async () => {
    await Je.logout().catch(() => {
    }), _(null);
  }, xe = k.useMemo(() => {
    if (!(I != null && I.diskTotalMb)) return null;
    const ae = I.diskFreeMb / 1024, L = I.diskTotalMb / 1024, X = ae / L < 0.1;
    return {
      label: `${ae.toFixed(1)} / ${L.toFixed(1)} GB`,
      lowDisk: X
    };
  }, [I == null ? void 0 : I.diskFreeMb, I == null ? void 0 : I.diskTotalMb]);
  return te ? /* @__PURE__ */ o.jsx("div", { className: "login-wrap", style: { color: "var(--muted)" }, children: "Caricamento..." }) : !j && !s ? /* @__PURE__ */ o.jsx(gp, { onSuccess: (ae) => _(ae) }) : /* @__PURE__ */ o.jsxs("div", { className: "app-shell", children: [
    /* @__PURE__ */ o.jsxs("header", { className: "topbar", children: [
      /* @__PURE__ */ o.jsxs("div", { className: "brand-area", children: [
        s && u && P && /* @__PURE__ */ o.jsx(
          "button",
          {
            type: "button",
            className: "btn icon-only",
            onClick: P,
            title: "Menu Home Assistant",
            children: /* @__PURE__ */ o.jsx(ap, { size: 16 })
          }
        ),
        /* @__PURE__ */ o.jsx("div", { className: "logo-mark", children: /* @__PURE__ */ o.jsx(Ic, { size: 17 }) }),
        /* @__PURE__ */ o.jsx("span", { className: "brand-title", children: "Life DVR" }),
        /* @__PURE__ */ o.jsxs("span", { className: "status-chip", children: [
          /* @__PURE__ */ o.jsx("span", { className: `dot ${I != null && I.connected ? "ok" : "err"}` }),
          I != null && I.connected ? `${I.dvrName || "DVR"} Online · ${je.length} ch` : "Riconnessione..."
        ] })
      ] }),
      /* @__PURE__ */ o.jsxs("nav", { className: "nav-pills", "aria-label": "Navigazione principale", children: [
        /* @__PURE__ */ o.jsxs(
          "button",
          {
            type: "button",
            className: `nav-tab ${M === "live" ? "active" : ""}`,
            onClick: () => Q("live"),
            children: [
              /* @__PURE__ */ o.jsx(Ac, { size: 15 }),
              " Live"
            ]
          }
        ),
        /* @__PURE__ */ o.jsxs(
          "button",
          {
            type: "button",
            className: `nav-tab ${M === "playback" ? "active" : ""}`,
            onClick: () => Q("playback"),
            children: [
              /* @__PURE__ */ o.jsx(Ri, { size: 15 }),
              " Playback"
            ]
          }
        ),
        /* @__PURE__ */ o.jsxs(
          "button",
          {
            type: "button",
            className: `nav-tab ${M === "settings" ? "active" : ""}`,
            onClick: () => Q("settings"),
            children: [
              /* @__PURE__ */ o.jsx(dp, { size: 15 }),
              " Impostazioni"
            ]
          }
        )
      ] }),
      /* @__PURE__ */ o.jsxs("div", { className: "topbar-right", children: [
        (I == null ? void 0 : I.dvrTime) && /* @__PURE__ */ o.jsxs("div", { className: "clock-pill mono hide-sm", title: "Ora corrente DVR", children: [
          /* @__PURE__ */ o.jsx(_a, { size: 13 }),
          /* @__PURE__ */ o.jsx("span", { children: Ip(I.dvrTime) })
        ] }),
        xe && /* @__PURE__ */ o.jsxs("div", { className: "status-chip mono hide-md", title: "Spazio disco libero / totale", children: [
          /* @__PURE__ */ o.jsx("span", { className: `dot ${xe.lowDisk ? "warn" : "ok"}` }),
          /* @__PURE__ */ o.jsx("span", { children: xe.label })
        ] }),
        !s && /* @__PURE__ */ o.jsxs(
          "button",
          {
            type: "button",
            className: "btn ghost",
            onClick: ke,
            title: `Esci (${j})`,
            children: [
              /* @__PURE__ */ o.jsx(op, { size: 14 }),
              " Esci"
            ]
          }
        )
      ] })
    ] }),
    /* @__PURE__ */ o.jsxs("main", { className: "main-content", children: [
      M === "live" && /* @__PURE__ */ o.jsx(
        Cp,
        {
          channels: je,
          status: I,
          initialFocusChannel: m,
          onClearInitialFocus: () => pe(void 0),
          onOpenPlayback: (ae) => {
            $(ae), Q("playback");
          }
        }
      ),
      M === "playback" && /* @__PURE__ */ o.jsx(Tp, { channels: je, initialChannel: q }),
      M === "settings" && /* @__PURE__ */ o.jsx(
        $p,
        {
          status: I,
          onSettingsLoaded: (ae) => {
            ve(
              (L) => L && {
                ...L,
                dvrTime: ae.device.dvrTime || L.dvrTime,
                dvrName: ae.device.dvrName || L.dvrName
              }
            );
          },
          onOpenLive: (ae) => {
            pe(ae), Q("live");
          },
          onOpenPlayback: (ae) => {
            $(ae), Q("playback");
          }
        }
      )
    ] })
  ] });
}
const Fp = ':host{display:block;width:100%;min-height:100%}:root,:host{--bg: #080a0f;--surface: #0e121a;--surface-2: #141924;--surface-3: #1a2130;--surface-inset: #080a0f;--topbar-bg: rgba(10, 13, 20, .88);--border: rgba(255, 255, 255, .075);--border-strong: rgba(255, 255, 255, .14);--border-subtle: rgba(255, 255, 255, .05);--card-radius: 12px;--text: #f1f5f9;--text-dim: #cbd5e1;--muted: #7e8ca0;--accent: #38bdf8;--accent-strong: #0284c7;--accent-hover: #0369a1;--accent-text: #ffffff;--accent-bg: rgba(56, 189, 248, .13);--accent-bg-hover: rgba(56, 189, 248, .22);--accent-border: rgba(56, 189, 248, .36);--ok: #22c55e;--ok-text: #4ade80;--ok-bg: rgba(34, 197, 94, .13);--warn: #f59e0b;--warn-text: #fbbf24;--warn-bg: rgba(245, 158, 11, .14);--err: #ef4444;--err-text: #fca5a5;--err-bg: rgba(239, 68, 68, .1);--err-border: rgba(239, 68, 68, .45);--bg-glow: radial-gradient(1200px 600px at 50% -120px, rgba(56, 189, 248, .06), transparent 65%);--track-bg: rgba(255, 255, 255, .1);--buffer-bg: rgba(255, 255, 255, .16);--thumb-bg: #ffffff;--hover-cursor: rgba(255, 255, 255, .45);--chk-fg: #080a0f;--cal-muted: #64748b;--cal-selected-fg: #ffffff;--tl-seg-bg: rgba(56, 189, 248, .24);--tl-seg-border: rgba(56, 189, 248, .65);--tl-seg-active-bg: rgba(56, 189, 248, .45);--tl-seg-active-border: #7dd3fc;--hud-bg: rgba(8, 10, 15, .74);--hud-bg-hover: rgba(26, 33, 48, .9);--hud-border: rgba(255, 255, 255, .12);--hud-text: #f1f5f9;--hud-dim: #cbd5e1;--sans: Inter, "Noto Sans", system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;--mono: "JetBrains Mono", "Fira Code", ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace}:host([data-ha-theme="dark"]),.dvr-root[data-ha-theme=dark]{--bg: var(--primary-background-color, #080a0f);--surface: var(--card-background-color, var(--ha-card-background, #0e121a));--surface-2: var(--secondary-background-color, #141924);--surface-3: color-mix(in srgb, var(--surface) 78%, var(--text) 22%);--surface-inset: color-mix(in srgb, var(--bg) 70%, var(--surface));--topbar-bg: color-mix(in srgb, var(--surface) 92%, transparent);--border: var(--divider-color, rgba(255, 255, 255, .085));--border-strong: color-mix(in srgb, var(--text) 22%, transparent);--border-subtle: color-mix(in srgb, var(--border) 60%, transparent);--card-radius: var(--ha-card-border-radius, 12px);--text: var(--primary-text-color, #f1f5f9);--text-dim: color-mix(in srgb, var(--text) 82%, var(--muted));--muted: var(--secondary-text-color, #7e8ca0);--accent: var(--primary-color, #38bdf8);--accent-strong: var(--primary-color, #0284c7);--accent-hover: color-mix(in srgb, var(--accent-strong) 84%, #000);--accent-text: var(--text-primary-color, #ffffff);--accent-bg: color-mix(in srgb, var(--accent) 15%, transparent);--accent-bg-hover: color-mix(in srgb, var(--accent) 24%, transparent);--accent-border: color-mix(in srgb, var(--accent) 42%, transparent);--ok: var(--success-color, #22c55e);--ok-text: color-mix(in srgb, var(--ok) 78%, #ffffff);--ok-bg: color-mix(in srgb, var(--ok) 15%, transparent);--warn: var(--warning-color, #f59e0b);--warn-text: color-mix(in srgb, var(--warn) 78%, #ffffff);--warn-bg: color-mix(in srgb, var(--warn) 15%, transparent);--err: var(--error-color, #ef4444);--err-text: color-mix(in srgb, var(--err) 72%, #ffffff);--err-bg: color-mix(in srgb, var(--err) 12%, transparent);--err-border: color-mix(in srgb, var(--err) 45%, transparent);--bg-glow: radial-gradient(1200px 600px at 50% -120px, color-mix(in srgb, var(--accent) 8%, transparent), transparent 65%);--cal-muted: var(--muted);--tl-seg-bg: color-mix(in srgb, var(--accent) 24%, transparent);--tl-seg-border: color-mix(in srgb, var(--accent) 68%, transparent);--tl-seg-active-bg: color-mix(in srgb, var(--accent) 45%, transparent);--tl-seg-active-border: color-mix(in srgb, var(--accent) 85%, #ffffff);color-scheme:dark}:host([data-ha-theme="light"]),.dvr-root[data-ha-theme=light]{--bg: var(--primary-background-color, #f1f5f9);--surface: var(--card-background-color, var(--ha-card-background, #ffffff));--surface-2: var(--secondary-background-color, #e2e8f0);--surface-3: color-mix(in srgb, var(--surface) 84%, var(--primary-color, #0284c7) 16%);--surface-inset: color-mix(in srgb, var(--secondary-background-color, #e2e8f0) 48%, var(--surface));--topbar-bg: color-mix(in srgb, var(--surface) 94%, transparent);--border: var(--divider-color, rgba(15, 23, 42, .12));--border-strong: color-mix(in srgb, var(--text) 24%, transparent);--border-subtle: color-mix(in srgb, var(--border) 65%, transparent);--card-radius: var(--ha-card-border-radius, 12px);--text: var(--primary-text-color, #0f172a);--text-dim: color-mix(in srgb, var(--text) 85%, var(--bg));--muted: var(--secondary-text-color, #475569);--accent: var(--primary-color, #0284c7);--accent-strong: var(--primary-color, #0284c7);--accent-hover: color-mix(in srgb, var(--accent-strong) 84%, #000);--accent-text: var(--text-primary-color, #ffffff);--accent-bg: color-mix(in srgb, var(--accent) 13%, transparent);--accent-bg-hover: color-mix(in srgb, var(--accent) 21%, transparent);--accent-border: color-mix(in srgb, var(--accent) 44%, transparent);--ok: var(--success-color, #16a34a);--ok-text: color-mix(in srgb, var(--ok) 82%, #000000);--ok-bg: color-mix(in srgb, var(--ok) 14%, transparent);--warn: var(--warning-color, #d97706);--warn-text: color-mix(in srgb, var(--warn) 82%, #000000);--warn-bg: color-mix(in srgb, var(--warn) 14%, transparent);--err: var(--error-color, #dc2626);--err-text: color-mix(in srgb, var(--err) 82%, #000000);--err-bg: color-mix(in srgb, var(--err) 11%, transparent);--err-border: color-mix(in srgb, var(--err) 40%, transparent);--bg-glow: none;--track-bg: color-mix(in srgb, var(--text) 14%, transparent);--buffer-bg: color-mix(in srgb, var(--text) 24%, transparent);--thumb-bg: var(--surface);--hover-cursor: color-mix(in srgb, var(--text) 42%, transparent);--chk-fg: var(--text-primary-color, #ffffff);--cal-muted: color-mix(in srgb, var(--muted) 75%, transparent);--cal-selected-fg: var(--text);--tl-seg-bg: color-mix(in srgb, var(--accent) 22%, transparent);--tl-seg-border: color-mix(in srgb, var(--accent) 78%, transparent);--tl-seg-active-bg: color-mix(in srgb, var(--accent) 42%, transparent);--tl-seg-active-border: var(--accent);color-scheme:light}*,*:before,*:after{box-sizing:border-box}html,body,#root,.dvr-root{margin:0;min-height:100%;background:var(--bg-glow),var(--bg);color:var(--text);font-family:var(--sans);font-size:13px;-webkit-font-smoothing:antialiased}button,input,select{font:inherit;color:inherit}button{background:none;border:0;padding:0}.mono{font-family:var(--mono);font-variant-numeric:tabular-nums}.app-shell{display:flex;flex-direction:column;min-height:100dvh}.topbar{position:sticky;top:0;z-index:30;min-height:54px;flex-shrink:0;display:flex;align-items:center;justify-content:space-between;gap:12px;padding:6px 20px;background:var(--topbar-bg);-webkit-backdrop-filter:blur(12px);backdrop-filter:blur(12px);border-bottom:1px solid var(--border)}.brand-area{display:flex;align-items:center;gap:10px}.logo-mark{width:30px;height:30px;border-radius:9px;background:linear-gradient(135deg,var(--accent-bg),transparent);border:1px solid var(--accent-border);color:var(--accent);display:flex;align-items:center;justify-content:center;flex-shrink:0}.brand-title{font-size:14.5px;font-weight:650;letter-spacing:-.02em;color:var(--text);white-space:nowrap}.status-chip{display:inline-flex;align-items:center;gap:6px;padding:4px 10px;border-radius:999px;background:var(--surface);border:1px solid var(--border);font-size:11.5px;color:var(--text-dim);white-space:nowrap}.dot{width:7px;height:7px;border-radius:50%;display:inline-block;background:var(--muted);flex-shrink:0}.dot.ok{background:var(--ok);box-shadow:0 0 8px #22c55ea6}.dot.warn{background:var(--warn)}.dot.accent{background:var(--accent)}.dot.err{background:var(--err);box-shadow:0 0 6px #ef4444b3}.nav-pills{display:flex;align-items:center;gap:4px;padding:4px;border-radius:11px;background:var(--surface);border:1px solid var(--border)}.nav-tab{display:inline-flex;align-items:center;justify-content:center;gap:7px;padding:6px 15px;border-radius:8px;font-size:12.5px;font-weight:500;color:var(--muted);letter-spacing:-.01em;cursor:pointer;white-space:nowrap;transition:background .15s ease,color .15s ease}.nav-tab:hover{color:var(--text-dim)}.nav-tab.active{background:var(--surface-3);color:var(--text);box-shadow:inset 0 1px 0 var(--border-subtle)}.topbar-right{display:flex;align-items:center;gap:8px}.clock-pill{display:inline-flex;align-items:center;gap:7px;padding:5px 11px;border-radius:8px;background:var(--surface);border:1px solid var(--border);color:var(--text-dim);font-size:11.5px;white-space:nowrap}.btn{display:inline-flex;align-items:center;justify-content:center;gap:6px;padding:6px 11px;border-radius:8px;border:1px solid var(--border);background:var(--surface);color:var(--text-dim);font-size:12px;font-weight:500;white-space:nowrap;cursor:pointer;transition:background .15s ease,border-color .15s ease,color .15s ease}.btn:hover:not(:disabled){background:var(--surface-2);border-color:var(--border-strong);color:var(--text)}.btn.primary{background:var(--accent-bg);border-color:var(--accent-border);color:var(--accent)}.btn.primary:hover:not(:disabled){background:var(--accent-bg-hover)}.btn.solid{background:var(--accent-strong);border-color:var(--accent);color:var(--accent-text)}.btn.solid:hover:not(:disabled){background:var(--accent-hover)}.btn.ghost{background:transparent;border-color:var(--border)}.btn.icon-only{padding:6px 8px}.btn:disabled{opacity:.45;cursor:not-allowed}.seg-group{display:inline-flex;align-items:center;gap:3px;padding:3px;border-radius:9px;background:var(--surface);border:1px solid var(--border)}.seg-group.wrap-pills{display:inline-flex;flex-wrap:wrap;max-width:100%}.seg-group.wrap-pills .seg-item{max-width:100%;overflow:hidden;text-overflow:ellipsis}.seg-prefix{display:inline-flex;align-items:center;padding:0 4px 0 6px;color:var(--muted)}.seg-item{display:inline-flex;align-items:center;gap:5px;padding:5px 10px;border-radius:6px;font-size:12px;font-weight:500;color:var(--muted);white-space:nowrap;cursor:pointer;transition:background .15s ease,color .15s ease}.seg-item:hover{color:var(--text-dim)}.seg-item.active{background:var(--surface-3);color:var(--text)}.card{background:var(--surface);border:1px solid var(--border);border-radius:var(--card-radius)}.alert-err{padding:10px 14px;border-radius:10px;border:1px solid var(--err-border);background:var(--err-bg);color:var(--err-text);font-size:12.5px}.alert-ok{display:flex;align-items:center;gap:8px;padding:10px 14px;border-radius:10px;border:1px solid color-mix(in srgb,var(--ok) 42%,transparent);background:var(--ok-bg);color:var(--ok-text);font-size:12.5px}.main-content{flex:1;padding:16px 20px 18px;display:flex;flex-direction:column;min-height:0;width:100%;max-width:1720px;margin:0 auto}.login-wrap{min-height:100dvh;display:grid;place-items:center;padding:24px}.login-card{width:100%;max-width:390px;padding:24px;display:flex;flex-direction:column;gap:15px;box-shadow:0 24px 60px #0000008c}.field{display:flex;flex-direction:column;gap:5px;min-width:0}.field label,.field>span{font-size:11.5px;color:var(--muted);font-weight:500}.field.inline-field{flex-direction:row;align-items:center;gap:8px}.field.inline-field>span{white-space:nowrap}.input{width:100%;min-width:0;background:var(--surface-inset);border:1px solid var(--border-strong);border-radius:8px;padding:7px 10px;font-size:12.5px;color:var(--text)}.input:focus{outline:none;border-color:var(--accent)}.input:disabled{opacity:.55;cursor:not-allowed}.live-stage{flex:1;display:flex;flex-direction:column;gap:12px;min-height:0}.live-stage:fullscreen{background:var(--bg);padding:12px}.live-toolbar{display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:10px;flex-shrink:0}.toolbar-left,.toolbar-right{display:flex;align-items:center;flex-wrap:wrap;gap:8px}.bento-live{display:flex;flex-direction:column;gap:12px}.bento-live .row-top{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:12px}.bento-live .row-bot{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:12px}.cam-grid{display:grid;gap:12px}.cam-grid.cols-1{grid-template-columns:1fr}.cam-grid.cols-2{grid-template-columns:repeat(2,minmax(0,1fr))}.cam-grid.cols-3{grid-template-columns:repeat(3,minmax(0,1fr))}.cam-grid.focus-matrix{grid-template-columns:repeat(4,minmax(0,1fr));grid-auto-flow:dense}.cam-grid.focus-matrix .cam-tile.featured{grid-column:span 2;grid-row:span 2;aspect-ratio:auto;height:100%;min-height:280px}.cam-tile{position:relative;display:flex;flex-direction:column;border-radius:12px;overflow:hidden;background:#04060a;border:1px solid var(--border);aspect-ratio:16 / 9;cursor:pointer;transition:border-color .15s ease,box-shadow .15s ease}.cam-media-wrap{position:relative;flex:1;width:100%;min-height:0;background:#04060a;overflow:hidden}.cam-grid.cols-1 .cam-tile{max-height:76dvh;margin:0 auto;width:100%}.cam-tile.selected{border-color:var(--accent);box-shadow:0 0 0 1px var(--accent-border)}.cam-tile video{width:100%;height:100%;object-fit:contain;display:block;background:#04060a;pointer-events:none;transition:transform .08s ease-out;will-change:transform}.cam-media-wrap.zoomed{cursor:grab}.cam-media-wrap.zoomed.dragging{cursor:grabbing}.cam-media-wrap.dragging video,.video-stage.dragging video{transition:none}.cam-grad-top{position:absolute;inset:0 0 auto 0;height:68px;background:linear-gradient(to bottom,rgba(6,8,13,.72),transparent);pointer-events:none;z-index:2}.cam-grad-bot{position:absolute;inset:auto 0 0 0;height:58px;background:linear-gradient(to top,rgba(6,8,13,.88) 0%,rgba(6,8,13,.42) 55%,transparent 100%);pointer-events:none;z-index:2}.cam-hud-top{position:absolute;top:10px;left:10px;right:10px;z-index:4;display:flex;align-items:center;justify-content:space-between;gap:8px}.hud-pill{display:inline-flex;align-items:center;gap:7px;padding:5px 10px;border-radius:8px;background:var(--hud-bg);-webkit-backdrop-filter:blur(8px);backdrop-filter:blur(8px);border:1px solid var(--hud-border);white-space:nowrap;max-width:calc(100% - 130px);overflow:hidden}.cam-id{font-size:11px;color:#38bdf8;font-weight:600}.cam-name{font-size:12px;font-weight:600;color:var(--hud-text);letter-spacing:.01em;overflow:hidden;text-overflow:ellipsis}.proto-tag{font-size:10px;font-weight:600;letter-spacing:.04em;padding:2px 6px;border-radius:5px;background:#94a3b838;color:var(--hud-dim);cursor:pointer}.proto-tag.live{background:#22c55e38;color:#4ade80}.proto-tag.connecting{background:#f59e0b38;color:#fbbf24}.proto-tag.error{background:#ef44443d;color:#fca5a5}.hud-actions{display:flex;align-items:center;gap:5px;flex-shrink:0}.hud-icon{width:28px;height:28px;border-radius:7px;background:var(--hud-bg);-webkit-backdrop-filter:blur(8px);backdrop-filter:blur(8px);border:1px solid var(--hud-border);color:var(--hud-dim);display:flex;align-items:center;justify-content:center;cursor:pointer}.hud-icon:hover{background:var(--hud-bg-hover);color:var(--hud-text);border-color:#ffffff47}.cam-hud-bot{position:absolute;bottom:9px;left:11px;right:11px;z-index:4;display:flex;align-items:center;justify-content:space-between;gap:8px;font-size:11px;pointer-events:none}.cam-hud-bot-right{display:flex;align-items:center;gap:7px;pointer-events:auto}.zoom-ctrl{display:inline-flex;align-items:center;gap:2px;padding:2px;border-radius:7px;background:var(--bg);border:1px solid var(--border);color:var(--text-dim)}.zoom-btn,.zoom-val{display:inline-flex;align-items:center;justify-content:center;height:22px;min-width:22px;padding:0 5px;border-radius:5px;cursor:pointer;color:inherit}.zoom-val{font-size:11px;font-weight:600;color:var(--accent)}.zoom-btn:hover:not(:disabled),.zoom-val:hover{background:var(--surface-2);color:var(--text)}.zoom-btn:disabled{opacity:.4;cursor:not-allowed}.zoom-ctrl.compact{padding:1px 2px;background:var(--hud-bg);-webkit-backdrop-filter:blur(8px);backdrop-filter:blur(8px);border-color:var(--hud-border);color:var(--hud-dim)}.zoom-ctrl.compact .zoom-btn,.zoom-ctrl.compact .zoom-val{height:20px;min-width:20px;padding:0 4px}.zoom-ctrl.compact .zoom-btn:hover:not(:disabled),.zoom-ctrl.compact .zoom-val:hover{background:var(--hud-bg-hover);color:var(--hud-text)}.zoom-ctrl.compact .zoom-val{color:#38bdf8}.rec-pill{display:inline-flex;align-items:center;gap:5px;padding:2px 7px;border-radius:5px;background:var(--hud-bg);border:1px solid var(--hud-border);font-size:10px;font-weight:600;color:var(--hud-dim);letter-spacing:.04em}.telemetry{font-size:11px;color:var(--hud-text);text-shadow:0 1px 3px rgba(0,0,0,.85)}.video-overlay{position:absolute;top:0;right:0;bottom:0;left:0;z-index:3;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:10px;padding:16px;background:#04060ab8;color:var(--hud-dim);font-size:12.5px;text-align:center}.video-buffer-pill{position:absolute;left:12px;bottom:12px;z-index:5;padding:4px 10px;border-radius:999px;font-size:11.5px;background:#080a0fd1;border:1px solid rgba(56,189,248,.4);color:#38bdf8;pointer-events:none}.live-footer{min-height:38px;flex-shrink:0;display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:10px;padding:6px 14px;border-radius:10px;background:var(--surface);border:1px solid var(--border);font-size:11.5px;color:var(--muted)}.footer-left,.footer-right{display:flex;align-items:center;flex-wrap:wrap;gap:12px}.sep{color:var(--border-strong)}.pb-view{flex:1;display:flex;flex-direction:column;gap:12px;min-height:0}.pb-topbar{display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:10px;flex-shrink:0}.pb-left-filters,.pb-right-filters{display:flex;align-items:center;flex-wrap:wrap;gap:8px;min-width:0;max-width:100%}.pb-grid{display:grid;grid-template-columns:minmax(0,1fr) clamp(320px,28vw,392px);align-items:start;gap:14px}.pb-main{display:flex;flex-direction:column;gap:12px;min-width:0}.player-card{position:relative;display:flex;flex-direction:column;overflow:hidden}.video-stage{position:relative;width:100%;aspect-ratio:16 / 9;max-height:62dvh;background:#04060a;overflow:hidden}.player-card:fullscreen{display:flex;flex-direction:column;background:#04060a}.player-card:fullscreen .video-stage{flex:1;aspect-ratio:auto;max-height:none}.video-stage video{width:100%;height:100%;object-fit:contain;display:block;background:#04060a;pointer-events:none;transition:transform .08s ease-out;will-change:transform}.video-top-hud{position:absolute;top:12px;left:12px;right:12px;z-index:4;display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:8px}.pb-badge{display:inline-flex;align-items:center;gap:8px;padding:6px 12px;border-radius:9px;background:var(--hud-bg);-webkit-backdrop-filter:blur(10px);backdrop-filter:blur(10px);border:1px solid var(--hud-border);color:var(--hud-text);font-size:12px}.pb-actions-hud{display:flex;align-items:center;gap:6px}.glass-btn{display:inline-flex;align-items:center;gap:6px;padding:6px 10px;border-radius:8px;background:var(--hud-bg);-webkit-backdrop-filter:blur(10px);backdrop-filter:blur(10px);border:1px solid var(--hud-border);color:var(--hud-text);font-size:11.5px;font-weight:500;cursor:pointer}.glass-btn:hover:not(:disabled){background:var(--hud-bg-hover);border-color:#ffffff47}.glass-btn.accent{background:#0284c7db;border-color:#38bdf8b3;color:#fff}.glass-btn.accent:hover:not(:disabled){background:#0369a1f2}.glass-btn:disabled{opacity:.45;cursor:not-allowed}.transport{padding:10px 14px 12px;background:var(--surface);border-top:1px solid var(--border);display:flex;flex-direction:column;gap:9px;flex-shrink:0}.scrub-row{display:flex;align-items:center;gap:10px}.mono-time{font-size:11.5px;color:var(--text-dim);min-width:42px}.scrub-visual-wrap{position:relative;flex:1;height:18px;display:flex;align-items:center}.scrub-track{position:relative;width:100%;height:5px;border-radius:999px;background:var(--track-bg)}.scrub-buffer{position:absolute;left:0;top:0;bottom:0;border-radius:999px;background:var(--buffer-bg)}.scrub-fill{position:absolute;left:0;top:0;bottom:0;border-radius:999px;background:var(--accent)}.scrub-thumb{position:absolute;top:50%;transform:translate(-50%,-50%);width:13px;height:13px;border-radius:50%;background:var(--thumb-bg);border:2.5px solid var(--accent);box-shadow:0 0 8px var(--accent-border);pointer-events:none}.clip-scrubber-overlay{position:absolute;top:0;right:0;bottom:0;left:0;width:100%;height:100%;margin:0;opacity:0;cursor:pointer;touch-action:none}.ctrl-row{display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:8px}.ctrl-left,.ctrl-center,.ctrl-right{display:flex;align-items:center;gap:6px}.step-strip{display:inline-flex;align-items:center;flex-wrap:wrap;background:var(--bg);border:1px solid var(--border);border-radius:8px;padding:2px;gap:2px}.step-btn{padding:4px 8px;border-radius:6px;font-size:11px;color:var(--text-dim);cursor:pointer}.step-btn:hover{background:var(--surface-2);color:var(--text)}.step-div{width:1px;height:14px;background:var(--border);margin:0 2px}.timeline-card{padding:12px 14px 13px;display:flex;flex-direction:column;gap:10px;flex-shrink:0}.tl-head{display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:8px}.tl-head-left,.tl-head-right{display:flex;align-items:center;flex-wrap:wrap;gap:7px}.legend{display:inline-flex;align-items:center;gap:12px;font-size:11px;color:var(--muted)}.leg-item{display:inline-flex;align-items:center;gap:5px}.swatch{width:8px;height:8px;border-radius:2px;display:inline-block}.tl-track{position:relative;height:86px;background:var(--surface-inset);border:1px solid var(--border);border-radius:9px;overflow:hidden;cursor:pointer;-webkit-user-select:none;user-select:none;touch-action:none}.tl-segs{position:absolute;left:0;right:0;top:28px;height:34px}.tl-seg{position:absolute;top:0;bottom:0;background:var(--tl-seg-bg);border-top:2px solid var(--tl-seg-border);border-right:1px solid var(--surface);border-radius:2px}.tl-seg.active{background:var(--tl-seg-active-bg);border-top:2px solid var(--tl-seg-active-border)}.tl-motion{position:absolute;bottom:0;height:4px;background:var(--warn);border-radius:1px;opacity:.95}.tl-range{position:absolute;top:25px;bottom:21px;background:var(--ok-bg);border-left:2px solid var(--ok);border-right:2px solid var(--ok);border-top:1px dashed var(--ok);z-index:3;pointer-events:none}.tl-range-pill{position:absolute;top:4px;transform:translate(-50%);padding:2px 8px;border-radius:5px;background:var(--ok);border:1px solid var(--ok);color:#fff;font-size:10px;display:inline-flex;align-items:center;gap:6px;z-index:6;white-space:nowrap}.tl-range-act{display:inline-flex;align-items:center;gap:4px;color:#fff;cursor:pointer}.tl-range-act:hover{text-decoration:underline}.tl-cursor{position:absolute;top:22px;bottom:0;width:2px;background:var(--ok);box-shadow:0 0 8px var(--ok-bg);z-index:5;pointer-events:none}.tl-cursor:before{content:"";position:absolute;top:0;left:-4px;width:10px;height:7px;background:var(--ok);clip-path:polygon(0 0,100% 0,50% 100%)}.tl-hover{position:absolute;top:22px;bottom:20px;width:1px;background:var(--hover-cursor);z-index:4;pointer-events:none}.tl-tooltip{position:absolute;top:4px;transform:translate(-50%);padding:2px 7px;border-radius:5px;background:var(--surface);border:1px solid var(--border-strong);font-size:10px;color:var(--text);z-index:6;white-space:nowrap;pointer-events:none}.tl-tooltip.has-rec{border-color:var(--accent-border);color:var(--accent)}.tl-ticks{position:absolute;left:0;right:0;bottom:0;height:20px;border-top:1px solid var(--border-subtle);pointer-events:none}.tl-tick{position:absolute;bottom:0;height:18px;border-left:1px solid var(--border);padding-left:4px;font-size:10px;color:var(--muted);line-height:18px}.pb-sidebar{display:flex;flex-direction:column;gap:12px;min-height:0}.cal-card{padding:12px 14px;flex-shrink:0}.card-hdr{display:flex;align-items:center;justify-content:space-between;margin-bottom:8px}.card-title{display:inline-flex;align-items:center;gap:7px;font-size:12.5px;font-weight:600;color:var(--text)}.cal-grid{display:grid;grid-template-columns:repeat(7,1fr);gap:4px;text-align:center}.cal-dow{font-size:10.5px;color:var(--muted);padding-bottom:2px;font-weight:500}.cal-day{position:relative;height:26px;border-radius:7px;display:flex;flex-direction:column;align-items:center;justify-content:center;font-size:11.5px;color:var(--cal-muted);cursor:pointer}.cal-day.empty{cursor:default}.cal-day:disabled{opacity:.35;cursor:not-allowed}.cal-day:not(:disabled):not(.empty):hover{background:var(--surface-2);color:var(--text)}.cal-day.avail{background:var(--surface-2);color:var(--text-dim);border:1px solid var(--border)}.cal-day.avail:after{content:"";width:4px;height:4px;border-radius:50%;background:var(--ok);margin-top:1px}.cal-day.selected{background:var(--accent-bg);border:1px solid var(--accent);color:var(--cal-selected-fg);font-weight:650}.cal-day.selected:after{background:var(--accent)}.cal-foot{margin-top:9px;padding-top:8px;border-top:1px solid var(--border);display:flex;align-items:center;justify-content:space-between;font-size:11px;color:var(--muted)}.seg-card{flex:1;padding:12px 14px;display:flex;flex-direction:column;gap:9px;min-height:260px}.seg-filters{display:flex;align-items:center;justify-content:space-between;gap:6px}.mini-select{display:inline-flex;align-items:center;gap:6px;padding:5px 9px;border-radius:7px;background:var(--surface-inset);border:1px solid var(--border);font-size:11.5px;color:var(--text-dim)}.seg-bulk-bar{display:flex;align-items:center;justify-content:space-between;padding:6px 10px;border-radius:8px;background:var(--accent-bg);border:1px solid var(--accent-border);font-size:11.5px;color:var(--accent)}.seg-list{flex:1;display:flex;flex-direction:column;gap:7px;max-height:310px;overflow-y:auto;padding-right:2px}.seg-row{display:flex;align-items:center;gap:9px;padding:8px 10px;border-radius:9px;background:var(--surface-inset);border:1px solid var(--border)}.seg-row.active{border-color:var(--accent-border);background:var(--accent-bg)}.chk{width:15px;height:15px;border-radius:4px;border:1px solid var(--border-strong);display:flex;align-items:center;justify-content:center;flex-shrink:0;color:var(--chk-fg);cursor:pointer}.chk.checked{background:var(--accent);border-color:var(--accent)}.seg-info{flex:1;min-width:0}.seg-time-line{display:flex;align-items:center;justify-content:space-between;gap:6px}.seg-time{font-size:11.5px;font-weight:600;color:var(--text);white-space:nowrap}.seg-dur{font-size:10.5px;padding:1px 6px;border-radius:5px;background:var(--surface-2);color:var(--accent)}.seg-meta{display:flex;align-items:center;gap:8px;margin-top:3px;font-size:11px;color:var(--muted)}.seg-prog{margin-top:6px;height:3px;border-radius:999px;background:var(--surface-3);overflow:hidden}.seg-prog>div{height:100%;background:var(--accent)}.seg-btns{display:flex;align-items:center;gap:4px;flex-shrink:0}.sm-btn{width:26px;height:26px;border-radius:7px;background:var(--surface-2);border:1px solid var(--border);color:var(--text-dim);display:flex;align-items:center;justify-content:center;cursor:pointer}.sm-btn:hover{border-color:var(--border-strong);color:var(--text)}.sm-btn.play{background:var(--accent-strong);border-color:var(--accent);color:var(--accent-text)}.settings-lock-wrap{min-height:min(62dvh,460px);display:grid;place-items:center;padding:24px 12px}.settings-lock-card{max-width:420px;box-shadow:0 18px 44px #00000047}.settings-view{display:flex;flex-direction:column;gap:14px}.set-head{display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:10px}.set-title-wrap{display:flex;flex-direction:column;gap:3px}.set-title-row{display:flex;align-items:center;flex-wrap:wrap;gap:10px}.set-title{margin:0;font-size:16px;font-weight:650;letter-spacing:-.02em}.mvp-pill{padding:3px 9px;border-radius:999px;background:var(--surface-2);border:1px solid var(--border);font-size:11px;color:var(--muted)}.set-sub{margin:0;font-size:12px;color:var(--muted)}.time-hero-card{padding:16px 18px;display:flex;flex-direction:column;gap:14px}.time-hero-hdr{flex-wrap:wrap}.time-hero-actions{display:flex;align-items:center;flex-wrap:wrap;gap:8px}.clock-compare-strip{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:10px}.clock-box{display:flex;flex-direction:column;gap:3px;padding:10px 12px;border-radius:10px;background:var(--surface-inset);border:1px solid var(--border)}.clock-lbl{font-size:11px;color:var(--muted)}.clock-val{font-size:13px;font-weight:600;color:var(--text);overflow-wrap:anywhere}.time-grid-2{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:14px}.subpanel{display:flex;flex-direction:column;gap:10px;padding:13px 14px;border-radius:10px;background:var(--surface-inset);border:1px solid var(--border)}.subpanel-hdr{display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap}.subpanel-title{display:inline-flex;align-items:center;gap:7px;font-size:12.5px;font-weight:600;color:var(--text)}.subpanel-sep{height:1px;background:var(--border);margin:2px 0}.form-row-2{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px}.form-row-3{display:grid;grid-template-columns:1.3fr .7fr 1fr;gap:10px}.inline-actions{display:flex;align-items:center;flex-wrap:wrap;gap:8px}.preset-chips{display:flex;align-items:center;flex-wrap:wrap;gap:6px}.chip-btn{padding:3px 9px;border-radius:999px;border:1px solid var(--border);background:var(--surface);color:var(--muted);font-size:11px;cursor:pointer;transition:background .15s ease,border-color .15s ease,color .15s ease}.chip-btn:hover:not(:disabled){border-color:var(--border-strong);color:var(--text)}.chip-btn.active{background:var(--accent-bg);border-color:var(--accent-border);color:var(--accent)}.chip-btn:disabled{opacity:.5;cursor:not-allowed}.switch-wrap{display:inline-flex;align-items:center;gap:7px;cursor:pointer;font-size:12px;color:var(--text-dim);-webkit-user-select:none;user-select:none}.switch-wrap input{position:absolute;opacity:0;width:0;height:0}.switch-track{position:relative;width:34px;height:19px;border-radius:999px;background:var(--surface-3);border:1px solid var(--border-strong);transition:background .15s ease,border-color .15s ease;flex-shrink:0}.switch-track:after{content:"";position:absolute;top:2px;left:2px;width:13px;height:13px;border-radius:50%;background:var(--text-dim);transition:transform .15s ease,background .15s ease}.switch-wrap input:checked+.switch-track{background:var(--accent-strong);border-color:var(--accent)}.switch-wrap input:checked+.switch-track:after{transform:translate(15px);background:var(--accent-text)}.switch-wrap input:disabled+.switch-track{opacity:.5;cursor:not-allowed}.dst-rules{display:flex;flex-direction:column;gap:10px;transition:opacity .15s ease}.dst-rules.muted-block{opacity:.65}.dst-rule-box{display:flex;flex-direction:column;gap:8px;padding:10px 11px;border-radius:8px;background:var(--surface);border:1px solid var(--border-subtle)}.dst-rule-title{font-size:11px;font-weight:600;text-transform:uppercase;letter-spacing:.04em;color:var(--muted)}.card-footer{display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:10px;padding-top:10px;border-top:1px solid var(--border)}.card-footer.compact{justify-content:flex-end;padding-top:8px}.footer-hint{font-size:11.5px;color:var(--muted)}.bento-3{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:14px}.info-card{padding:16px 18px;display:flex;flex-direction:column;gap:12px}.info-hdr{display:flex;align-items:center;justify-content:space-between;gap:8px}.info-title{display:inline-flex;align-items:center;gap:8px;font-size:13px;font-weight:600;color:var(--text)}.info-ico{width:28px;height:28px;border-radius:8px;background:var(--surface-2);border:1px solid var(--border);color:var(--accent);display:flex;align-items:center;justify-content:center}.kv-list{display:flex;flex-direction:column;gap:8px}.kv{display:flex;align-items:center;justify-content:space-between;gap:12px;padding-bottom:7px;border-bottom:1px solid var(--border-subtle);font-size:12px}.kv:last-child{border-bottom:0;padding-bottom:0}.kv-k{color:var(--muted)}.kv-v{color:var(--text);font-weight:500;text-align:right;overflow-wrap:anywhere}.disk-hero{display:flex;align-items:baseline;justify-content:space-between;margin-bottom:6px}.disk-big{font-size:20px;font-weight:650;color:var(--text);letter-spacing:-.02em}.disk-bar{height:8px;border-radius:999px;background:var(--surface-inset);border:1px solid var(--border);overflow:hidden;margin-bottom:4px}.disk-fill{height:100%;background:linear-gradient(90deg,var(--accent-strong) 0%,var(--accent) 72%,var(--warn) 100%);border-radius:999px}.pill-ok,.pill-muted,.pill-warn{display:inline-flex;align-items:center;gap:5px;padding:2px 8px;border-radius:999px;font-size:11px;font-weight:550;white-space:nowrap}.pill-ok{background:var(--ok-bg);color:var(--ok-text)}.pill-muted{background:var(--surface-2);border:1px solid var(--border);color:var(--muted)}.pill-warn{background:var(--warn-bg);color:var(--warn-text)}.ch-card{padding:16px 18px;display:flex;flex-direction:column;gap:12px}.ch-table-scroll{overflow-x:auto}.ch-table{display:flex;flex-direction:column;gap:8px;min-width:780px}.ch-thead{display:grid;grid-template-columns:240px 185px 115px 220px 1fr;align-items:center;padding:0 12px 6px;border-bottom:1px solid var(--border);font-size:11px;color:var(--muted);text-transform:uppercase;letter-spacing:.04em}.ch-row{display:grid;grid-template-columns:240px 185px 115px 220px 1fr;align-items:center;padding:10px 12px;border-radius:10px;background:var(--surface-inset);border:1px solid var(--border)}.ch-ident{display:flex;align-items:center;gap:12px}.ch-thumb{width:68px;height:38px;border-radius:6px;overflow:hidden;border:1px solid var(--border-strong);background:var(--surface-2);flex-shrink:0}.ch-thumb img{width:100%;height:100%;object-fit:cover;display:block}.ch-thumb-empty{width:100%;height:100%;display:flex;align-items:center;justify-content:center;color:var(--muted)}.ch-name{font-size:12.5px;font-weight:600;color:var(--text)}.ch-sub{font-size:11px;color:var(--muted);margin-top:2px}.slider-pair{display:flex;flex-direction:column;gap:5px;padding-right:14px}.slider-line{display:flex;align-items:center;gap:8px;font-size:11px;color:var(--muted)}.mini-bar{flex:1;height:4px;border-radius:999px;background:var(--surface-3);overflow:hidden}.mini-bar>div{height:100%;background:var(--accent)}.ch-actions{display:flex;align-items:center;justify-content:flex-end;gap:6px}@media(max-width:1140px){.hide-md{display:none}.pb-grid{grid-template-columns:1fr}.bento-3{grid-template-columns:repeat(2,minmax(0,1fr))}.time-grid-2{grid-template-columns:1fr}.cam-grid.focus-matrix{grid-template-columns:repeat(2,minmax(0,1fr))}.cam-grid.focus-matrix .cam-tile.featured{grid-column:span 2;grid-row:span 1;aspect-ratio:16 / 9;height:auto;min-height:220px}}@media(max-width:820px){.hide-sm{display:none}.topbar{flex-wrap:wrap;padding:8px 12px}.nav-pills{order:3;width:100%;justify-content:space-around}.nav-tab{flex:1;padding:6px 8px}.main-content{padding:12px}.bento-live .row-top,.bento-live .row-bot,.cam-grid.cols-2,.cam-grid.cols-3,.cam-grid.focus-matrix,.bento-3,.clock-compare-strip,.form-row-2,.form-row-3{grid-template-columns:1fr;flex:none}.cam-grid.focus-matrix .cam-tile.featured{grid-column:span 1;grid-row:span 1;aspect-ratio:16 / 9;height:auto;min-height:190px}.bento-live .cam-tile,.cam-grid .cam-tile{aspect-ratio:16 / 9;min-height:190px}.video-stage{aspect-ratio:16 / 9;min-height:200px}.pb-left-filters{width:100%}.seg-group.wrap-pills{display:flex;width:100%;flex-wrap:wrap}.seg-group.wrap-pills .seg-item{flex:1 1 auto;justify-content:center;min-width:0}.player-card:not(:fullscreen) .video-top-hud{position:static;background:var(--surface);border-bottom:1px solid var(--border);padding:8px 10px;gap:8px}.player-card:not(:fullscreen) .video-stage .cam-grad-top{display:none}.player-card:not(:fullscreen) .pb-badge{background:transparent;border:0;padding:0;-webkit-backdrop-filter:none;backdrop-filter:none;color:var(--text)}.player-card:not(:fullscreen) .pb-actions-hud{width:100%;flex-wrap:wrap}.player-card:not(:fullscreen) .glass-btn{background:var(--surface-2);border-color:var(--border);color:var(--text);-webkit-backdrop-filter:none;backdrop-filter:none;padding:5px 9px}.player-card:not(:fullscreen) .glass-btn.accent{background:var(--accent-strong);border-color:var(--accent);color:var(--accent-text)}.ctrl-row{justify-content:center}}@media(max-width:640px){.cam-tile:not(:fullscreen){aspect-ratio:auto;min-height:0}.cam-tile:not(:fullscreen) .cam-hud-top{position:static;background:var(--surface);border-bottom:1px solid var(--border);padding:6px 8px}.cam-tile:not(:fullscreen) .cam-media-wrap{flex:none;aspect-ratio:16 / 9}.cam-tile:not(:fullscreen) .cam-grad-top{display:none}.cam-tile:not(:fullscreen) .hud-pill{background:transparent;border:0;padding:0;-webkit-backdrop-filter:none;backdrop-filter:none;max-width:none;flex:1;min-width:0}.cam-tile:not(:fullscreen) .cam-id{color:var(--accent)}.cam-tile:not(:fullscreen) .cam-name{color:var(--text)}.cam-tile:not(:fullscreen) .hud-icon{background:var(--surface-2);border-color:var(--border);color:var(--text-dim);-webkit-backdrop-filter:none;backdrop-filter:none}.cam-tile:not(:fullscreen) .proto-tag{background:var(--surface-2);color:var(--text-dim)}.cam-tile:not(:fullscreen) .proto-tag.live{background:var(--ok-bg);color:var(--ok-text)}.cam-tile:not(:fullscreen) .proto-tag.connecting{background:var(--warn-bg);color:var(--warn-text)}.cam-tile:not(:fullscreen) .proto-tag.error{background:var(--err-bg);color:var(--err-text)}}';
function za(s) {
  var f, u;
  return typeof ((f = s == null ? void 0 : s.themes) == null ? void 0 : f.darkMode) == "boolean" ? s.themes.darkMode : typeof window < "u" && !!((u = window.matchMedia) != null && u.call(window, "(prefers-color-scheme: dark)").matches);
}
class Up extends HTMLElement {
  constructor() {
    super();
    In(this, "_hass", null);
    In(this, "_narrow", !1);
    In(this, "_darkMode", !0);
    In(this, "_themeName", "");
    In(this, "_userName", "");
    In(this, "_root", null);
    In(this, "_mountNode", null);
    const u = this.attachShadow({ mode: "open" }), P = document.createElement("style");
    P.textContent = Fp;
    const j = document.createElement("div");
    j.className = "dvr-root";
    const _ = za(null);
    this._darkMode = _, j.setAttribute("data-ha-theme", _ ? "dark" : "light"), u.appendChild(P), u.appendChild(j), this._mountNode = j;
  }
  applyThemeAttr(u) {
    var j;
    const P = u ? "dark" : "light";
    this.setAttribute("data-ha-theme", P), (j = this._mountNode) == null || j.setAttribute("data-ha-theme", P);
  }
  set hass(u) {
    var M, Q;
    const P = !this._hass && !!u, j = za(u), _ = ((M = u == null ? void 0 : u.themes) == null ? void 0 : M.theme) || "", te = ((Q = u == null ? void 0 : u.user) == null ? void 0 : Q.name) || "", B = P || j !== this._darkMode || _ !== this._themeName || te !== this._userName;
    this._hass = u, this._darkMode = j, this._themeName = _, this._userName = te, this.applyThemeAttr(j), Sa(() => this._hass), B && this.render();
  }
  set narrow(u) {
    const P = !!u;
    this._narrow !== P && (this._narrow = P, this.render());
  }
  set panel(u) {
  }
  connectedCallback() {
    Sa(() => this._hass), !this._root && this._mountNode && (this._root = Xf.createRoot(this._mountNode)), this.applyThemeAttr(za(this._hass)), this.render();
  }
  disconnectedCallback() {
    this._root && (this._root.unmount(), this._root = null), Sa(null);
  }
  render() {
    var u;
    !this._root || !this._hass || this._root.render(
      /* @__PURE__ */ o.jsx(k.StrictMode, { children: /* @__PURE__ */ o.jsx(
        Ap,
        {
          haMode: !0,
          haUser: ((u = this._hass.user) == null ? void 0 : u.name) || "Home Assistant",
          haNarrow: this._narrow,
          onToggleMenu: () => {
            this.dispatchEvent(
              new CustomEvent("hass-toggle-menu", {
                bubbles: !0,
                composed: !0
              })
            );
          }
        }
      ) })
    );
  }
}
customElements.get("life-dvr-panel") || customElements.define("life-dvr-panel", Up);
