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
  var s = Symbol.for("react.element"), f = Symbol.for("react.portal"), u = Symbol.for("react.fragment"), _ = Symbol.for("react.strict_mode"), j = Symbol.for("react.profiler"), g = Symbol.for("react.provider"), ne = Symbol.for("react.context"), G = Symbol.for("react.forward_ref"), T = Symbol.for("react.suspense"), B = Symbol.for("react.memo"), K = Symbol.for("react.lazy"), O = Symbol.iterator;
  function N(c) {
    return c === null || typeof c != "object" ? null : (c = O && c[O] || c["@@iterator"], typeof c == "function" ? c : null);
  }
  var de = { isMounted: function() {
    return !1;
  }, enqueueForceUpdate: function() {
  }, enqueueReplaceState: function() {
  }, enqueueSetState: function() {
  } }, je = Object.assign, ie = {};
  function A(c, w, U) {
    this.props = c, this.context = w, this.refs = ie, this.updater = U || de;
  }
  A.prototype.isReactComponent = {}, A.prototype.setState = function(c, w) {
    if (typeof c != "object" && typeof c != "function" && c != null) throw Error("setState(...): takes an object of state variables to update or a function which returns an object of state variables.");
    this.updater.enqueueSetState(this, c, w, "setState");
  }, A.prototype.forceUpdate = function(c) {
    this.updater.enqueueForceUpdate(this, c, "forceUpdate");
  };
  function me() {
  }
  me.prototype = A.prototype;
  function Z(c, w, U) {
    this.props = c, this.context = w, this.refs = ie, this.updater = U || de;
  }
  var Ne = Z.prototype = new me();
  Ne.constructor = Z, je(Ne, A.prototype), Ne.isPureReactComponent = !0;
  var ve = Array.isArray, be = Object.prototype.hasOwnProperty, I = { current: null }, P = { key: !0, ref: !0, __self: !0, __source: !0 };
  function H(c, w, U) {
    var S, L = {}, X = null, pe = null;
    if (w != null) for (S in w.ref !== void 0 && (pe = w.ref), w.key !== void 0 && (X = "" + w.key), w) be.call(w, S) && !P.hasOwnProperty(S) && (L[S] = w[S]);
    var ge = arguments.length - 2;
    if (ge === 1) L.children = U;
    else if (1 < ge) {
      for (var se = Array(ge), _e = 0; _e < ge; _e++) se[_e] = arguments[_e + 2];
      L.children = se;
    }
    if (c && c.defaultProps) for (S in ge = c.defaultProps, ge) L[S] === void 0 && (L[S] = ge[S]);
    return { $$typeof: s, type: c, key: X, ref: pe, props: L, _owner: I.current };
  }
  function q(c, w) {
    return { $$typeof: s, type: c.type, key: w, ref: c.ref, props: c.props, _owner: c._owner };
  }
  function z(c) {
    return typeof c == "object" && c !== null && c.$$typeof === s;
  }
  function Se(c) {
    var w = { "=": "=0", ":": "=2" };
    return "$" + c.replace(/[=:]/g, function(U) {
      return w[U];
    });
  }
  var ze = /\/+/g;
  function ke(c, w) {
    return typeof c == "object" && c !== null && c.key != null ? Se("" + c.key) : w.toString(36);
  }
  function V(c, w, U, S, L) {
    var X = typeof c;
    (X === "undefined" || X === "boolean") && (c = null);
    var pe = !1;
    if (c === null) pe = !0;
    else switch (X) {
      case "string":
      case "number":
        pe = !0;
        break;
      case "object":
        switch (c.$$typeof) {
          case s:
          case f:
            pe = !0;
        }
    }
    if (pe) return pe = c, L = L(pe), c = S === "" ? "." + ke(pe, 0) : S, ve(L) ? (U = "", c != null && (U = c.replace(ze, "$&/") + "/"), V(L, w, U, "", function(_e) {
      return _e;
    })) : L != null && (z(L) && (L = q(L, U + (!L.key || pe && pe.key === L.key ? "" : ("" + L.key).replace(ze, "$&/") + "/") + c)), w.push(L)), 1;
    if (pe = 0, S = S === "" ? "." : S + ":", ve(c)) for (var ge = 0; ge < c.length; ge++) {
      X = c[ge];
      var se = S + ke(X, ge);
      pe += V(X, w, U, se, L);
    }
    else if (se = N(c), typeof se == "function") for (c = se.call(c), ge = 0; !(X = c.next()).done; ) X = X.value, se = S + ke(X, ge++), pe += V(X, w, U, se, L);
    else if (X === "object") throw w = String(c), Error("Objects are not valid as a React child (found: " + (w === "[object Object]" ? "object with keys {" + Object.keys(c).join(", ") + "}" : w) + "). If you meant to render a collection of children, use an array instead.");
    return pe;
  }
  function ee(c, w, U) {
    if (c == null) return c;
    var S = [], L = 0;
    return V(c, S, "", "", function(X) {
      return w.call(U, X, L++);
    }), S;
  }
  function ye(c) {
    if (c._status === -1) {
      var w = c._result;
      w = w(), w.then(function(U) {
        (c._status === 0 || c._status === -1) && (c._status = 1, c._result = U);
      }, function(U) {
        (c._status === 0 || c._status === -1) && (c._status = 2, c._result = U);
      }), c._status === -1 && (c._status = 0, c._result = w);
    }
    if (c._status === 1) return c._result.default;
    throw c._result;
  }
  var fe = { current: null }, R = { transition: null }, F = { ReactCurrentDispatcher: fe, ReactCurrentBatchConfig: R, ReactCurrentOwner: I };
  function $() {
    throw Error("act(...) is not supported in production builds of React.");
  }
  return we.Children = { map: ee, forEach: function(c, w, U) {
    ee(c, function() {
      w.apply(this, arguments);
    }, U);
  }, count: function(c) {
    var w = 0;
    return ee(c, function() {
      w++;
    }), w;
  }, toArray: function(c) {
    return ee(c, function(w) {
      return w;
    }) || [];
  }, only: function(c) {
    if (!z(c)) throw Error("React.Children.only expected to receive a single React element child.");
    return c;
  } }, we.Component = A, we.Fragment = u, we.Profiler = j, we.PureComponent = Z, we.StrictMode = _, we.Suspense = T, we.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED = F, we.act = $, we.cloneElement = function(c, w, U) {
    if (c == null) throw Error("React.cloneElement(...): The argument must be a React element, but you passed " + c + ".");
    var S = je({}, c.props), L = c.key, X = c.ref, pe = c._owner;
    if (w != null) {
      if (w.ref !== void 0 && (X = w.ref, pe = I.current), w.key !== void 0 && (L = "" + w.key), c.type && c.type.defaultProps) var ge = c.type.defaultProps;
      for (se in w) be.call(w, se) && !P.hasOwnProperty(se) && (S[se] = w[se] === void 0 && ge !== void 0 ? ge[se] : w[se]);
    }
    var se = arguments.length - 2;
    if (se === 1) S.children = U;
    else if (1 < se) {
      ge = Array(se);
      for (var _e = 0; _e < se; _e++) ge[_e] = arguments[_e + 2];
      S.children = ge;
    }
    return { $$typeof: s, type: c.type, key: L, ref: X, props: S, _owner: pe };
  }, we.createContext = function(c) {
    return c = { $$typeof: ne, _currentValue: c, _currentValue2: c, _threadCount: 0, Provider: null, Consumer: null, _defaultValue: null, _globalName: null }, c.Provider = { $$typeof: g, _context: c }, c.Consumer = c;
  }, we.createElement = H, we.createFactory = function(c) {
    var w = H.bind(null, c);
    return w.type = c, w;
  }, we.createRef = function() {
    return { current: null };
  }, we.forwardRef = function(c) {
    return { $$typeof: G, render: c };
  }, we.isValidElement = z, we.lazy = function(c) {
    return { $$typeof: K, _payload: { _status: -1, _result: c }, _init: ye };
  }, we.memo = function(c, w) {
    return { $$typeof: B, type: c, compare: w === void 0 ? null : w };
  }, we.startTransition = function(c) {
    var w = R.transition;
    R.transition = {};
    try {
      c();
    } finally {
      R.transition = w;
    }
  }, we.unstable_act = $, we.useCallback = function(c, w) {
    return fe.current.useCallback(c, w);
  }, we.useContext = function(c) {
    return fe.current.useContext(c);
  }, we.useDebugValue = function() {
  }, we.useDeferredValue = function(c) {
    return fe.current.useDeferredValue(c);
  }, we.useEffect = function(c, w) {
    return fe.current.useEffect(c, w);
  }, we.useId = function() {
    return fe.current.useId();
  }, we.useImperativeHandle = function(c, w, U) {
    return fe.current.useImperativeHandle(c, w, U);
  }, we.useInsertionEffect = function(c, w) {
    return fe.current.useInsertionEffect(c, w);
  }, we.useLayoutEffect = function(c, w) {
    return fe.current.useLayoutEffect(c, w);
  }, we.useMemo = function(c, w) {
    return fe.current.useMemo(c, w);
  }, we.useReducer = function(c, w, U) {
    return fe.current.useReducer(c, w, U);
  }, we.useRef = function(c) {
    return fe.current.useRef(c);
  }, we.useState = function(c) {
    return fe.current.useState(c);
  }, we.useSyncExternalStore = function(c, w, U) {
    return fe.current.useSyncExternalStore(c, w, U);
  }, we.useTransition = function() {
    return fe.current.useTransition();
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
  var s = La(), f = Symbol.for("react.element"), u = Symbol.for("react.fragment"), _ = Object.prototype.hasOwnProperty, j = s.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner, g = { key: !0, ref: !0, __self: !0, __source: !0 };
  function ne(G, T, B) {
    var K, O = {}, N = null, de = null;
    B !== void 0 && (N = "" + B), T.key !== void 0 && (N = "" + T.key), T.ref !== void 0 && (de = T.ref);
    for (K in T) _.call(T, K) && !g.hasOwnProperty(K) && (O[K] = T[K]);
    if (G && G.defaultProps) for (K in T = G.defaultProps, T) O[K] === void 0 && (O[K] = T[K]);
    return { $$typeof: f, type: G, key: N, ref: de, props: O, _owner: j.current };
  }
  return ml.Fragment = u, ml.jsx = ne, ml.jsxs = ne, ml;
}
var hc;
function Vf() {
  return hc || (hc = 1, va.exports = Hf()), va.exports;
}
var o = Vf(), k = La(), Ti = {}, ya = { exports: {} }, Nt = {}, ka = { exports: {} }, wa = {};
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
    function f(R, F) {
      var $ = R.length;
      R.push(F);
      e: for (; 0 < $; ) {
        var c = $ - 1 >>> 1, w = R[c];
        if (0 < j(w, F)) R[c] = F, R[$] = w, $ = c;
        else break e;
      }
    }
    function u(R) {
      return R.length === 0 ? null : R[0];
    }
    function _(R) {
      if (R.length === 0) return null;
      var F = R[0], $ = R.pop();
      if ($ !== F) {
        R[0] = $;
        e: for (var c = 0, w = R.length, U = w >>> 1; c < U; ) {
          var S = 2 * (c + 1) - 1, L = R[S], X = S + 1, pe = R[X];
          if (0 > j(L, $)) X < w && 0 > j(pe, L) ? (R[c] = pe, R[X] = $, c = X) : (R[c] = L, R[S] = $, c = S);
          else if (X < w && 0 > j(pe, $)) R[c] = pe, R[X] = $, c = X;
          else break e;
        }
      }
      return F;
    }
    function j(R, F) {
      var $ = R.sortIndex - F.sortIndex;
      return $ !== 0 ? $ : R.id - F.id;
    }
    if (typeof performance == "object" && typeof performance.now == "function") {
      var g = performance;
      s.unstable_now = function() {
        return g.now();
      };
    } else {
      var ne = Date, G = ne.now();
      s.unstable_now = function() {
        return ne.now() - G;
      };
    }
    var T = [], B = [], K = 1, O = null, N = 3, de = !1, je = !1, ie = !1, A = typeof setTimeout == "function" ? setTimeout : null, me = typeof clearTimeout == "function" ? clearTimeout : null, Z = typeof setImmediate < "u" ? setImmediate : null;
    typeof navigator < "u" && navigator.scheduling !== void 0 && navigator.scheduling.isInputPending !== void 0 && navigator.scheduling.isInputPending.bind(navigator.scheduling);
    function Ne(R) {
      for (var F = u(B); F !== null; ) {
        if (F.callback === null) _(B);
        else if (F.startTime <= R) _(B), F.sortIndex = F.expirationTime, f(T, F);
        else break;
        F = u(B);
      }
    }
    function ve(R) {
      if (ie = !1, Ne(R), !je) if (u(T) !== null) je = !0, ye(be);
      else {
        var F = u(B);
        F !== null && fe(ve, F.startTime - R);
      }
    }
    function be(R, F) {
      je = !1, ie && (ie = !1, me(H), H = -1), de = !0;
      var $ = N;
      try {
        for (Ne(F), O = u(T); O !== null && (!(O.expirationTime > F) || R && !Se()); ) {
          var c = O.callback;
          if (typeof c == "function") {
            O.callback = null, N = O.priorityLevel;
            var w = c(O.expirationTime <= F);
            F = s.unstable_now(), typeof w == "function" ? O.callback = w : O === u(T) && _(T), Ne(F);
          } else _(T);
          O = u(T);
        }
        if (O !== null) var U = !0;
        else {
          var S = u(B);
          S !== null && fe(ve, S.startTime - F), U = !1;
        }
        return U;
      } finally {
        O = null, N = $, de = !1;
      }
    }
    var I = !1, P = null, H = -1, q = 5, z = -1;
    function Se() {
      return !(s.unstable_now() - z < q);
    }
    function ze() {
      if (P !== null) {
        var R = s.unstable_now();
        z = R;
        var F = !0;
        try {
          F = P(!0, R);
        } finally {
          F ? ke() : (I = !1, P = null);
        }
      } else I = !1;
    }
    var ke;
    if (typeof Z == "function") ke = function() {
      Z(ze);
    };
    else if (typeof MessageChannel < "u") {
      var V = new MessageChannel(), ee = V.port2;
      V.port1.onmessage = ze, ke = function() {
        ee.postMessage(null);
      };
    } else ke = function() {
      A(ze, 0);
    };
    function ye(R) {
      P = R, I || (I = !0, ke());
    }
    function fe(R, F) {
      H = A(function() {
        R(s.unstable_now());
      }, F);
    }
    s.unstable_IdlePriority = 5, s.unstable_ImmediatePriority = 1, s.unstable_LowPriority = 4, s.unstable_NormalPriority = 3, s.unstable_Profiling = null, s.unstable_UserBlockingPriority = 2, s.unstable_cancelCallback = function(R) {
      R.callback = null;
    }, s.unstable_continueExecution = function() {
      je || de || (je = !0, ye(be));
    }, s.unstable_forceFrameRate = function(R) {
      0 > R || 125 < R ? console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported") : q = 0 < R ? Math.floor(1e3 / R) : 5;
    }, s.unstable_getCurrentPriorityLevel = function() {
      return N;
    }, s.unstable_getFirstCallbackNode = function() {
      return u(T);
    }, s.unstable_next = function(R) {
      switch (N) {
        case 1:
        case 2:
        case 3:
          var F = 3;
          break;
        default:
          F = N;
      }
      var $ = N;
      N = F;
      try {
        return R();
      } finally {
        N = $;
      }
    }, s.unstable_pauseExecution = function() {
    }, s.unstable_requestPaint = function() {
    }, s.unstable_runWithPriority = function(R, F) {
      switch (R) {
        case 1:
        case 2:
        case 3:
        case 4:
        case 5:
          break;
        default:
          R = 3;
      }
      var $ = N;
      N = R;
      try {
        return F();
      } finally {
        N = $;
      }
    }, s.unstable_scheduleCallback = function(R, F, $) {
      var c = s.unstable_now();
      switch (typeof $ == "object" && $ !== null ? ($ = $.delay, $ = typeof $ == "number" && 0 < $ ? c + $ : c) : $ = c, R) {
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
      return w = $ + w, R = { id: K++, callback: F, priorityLevel: R, startTime: $, expirationTime: w, sortIndex: -1 }, $ > c ? (R.sortIndex = $, f(B, R), u(T) === null && R === u(B) && (ie ? (me(H), H = -1) : ie = !0, fe(ve, $ - c))) : (R.sortIndex = w, f(T, R), je || de || (je = !0, ye(be))), R;
    }, s.unstable_shouldYield = Se, s.unstable_wrapCallback = function(R) {
      var F = N;
      return function() {
        var $ = N;
        N = F;
        try {
          return R.apply(this, arguments);
        } finally {
          N = $;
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
  if (xc) return Nt;
  xc = 1;
  var s = La(), f = Bf();
  function u(e) {
    for (var t = "https://reactjs.org/docs/error-decoder.html?invariant=" + e, n = 1; n < arguments.length; n++) t += "&args[]=" + encodeURIComponent(arguments[n]);
    return "Minified React error #" + e + "; visit " + t + " for the full message or use the non-minified dev environment for full errors and additional helpful warnings.";
  }
  var _ = /* @__PURE__ */ new Set(), j = {};
  function g(e, t) {
    ne(e, t), ne(e + "Capture", t);
  }
  function ne(e, t) {
    for (j[e] = t, e = 0; e < t.length; e++) _.add(t[e]);
  }
  var G = !(typeof window > "u" || typeof window.document > "u" || typeof window.document.createElement > "u"), T = Object.prototype.hasOwnProperty, B = /^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/, K = {}, O = {};
  function N(e) {
    return T.call(O, e) ? !0 : T.call(K, e) ? !1 : B.test(e) ? O[e] = !0 : (K[e] = !0, !1);
  }
  function de(e, t, n, r) {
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
    if (t === null || typeof t > "u" || de(e, t, n, r)) return !0;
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
  function ie(e, t, n, r, l, i, a) {
    this.acceptsBooleans = t === 2 || t === 3 || t === 4, this.attributeName = r, this.attributeNamespace = l, this.mustUseProperty = n, this.propertyName = e, this.type = t, this.sanitizeURL = i, this.removeEmptyString = a;
  }
  var A = {};
  "children dangerouslySetInnerHTML defaultValue defaultChecked innerHTML suppressContentEditableWarning suppressHydrationWarning style".split(" ").forEach(function(e) {
    A[e] = new ie(e, 0, !1, e, null, !1, !1);
  }), [["acceptCharset", "accept-charset"], ["className", "class"], ["htmlFor", "for"], ["httpEquiv", "http-equiv"]].forEach(function(e) {
    var t = e[0];
    A[t] = new ie(t, 1, !1, e[1], null, !1, !1);
  }), ["contentEditable", "draggable", "spellCheck", "value"].forEach(function(e) {
    A[e] = new ie(e, 2, !1, e.toLowerCase(), null, !1, !1);
  }), ["autoReverse", "externalResourcesRequired", "focusable", "preserveAlpha"].forEach(function(e) {
    A[e] = new ie(e, 2, !1, e, null, !1, !1);
  }), "allowFullScreen async autoFocus autoPlay controls default defer disabled disablePictureInPicture disableRemotePlayback formNoValidate hidden loop noModule noValidate open playsInline readOnly required reversed scoped seamless itemScope".split(" ").forEach(function(e) {
    A[e] = new ie(e, 3, !1, e.toLowerCase(), null, !1, !1);
  }), ["checked", "multiple", "muted", "selected"].forEach(function(e) {
    A[e] = new ie(e, 3, !0, e, null, !1, !1);
  }), ["capture", "download"].forEach(function(e) {
    A[e] = new ie(e, 4, !1, e, null, !1, !1);
  }), ["cols", "rows", "size", "span"].forEach(function(e) {
    A[e] = new ie(e, 6, !1, e, null, !1, !1);
  }), ["rowSpan", "start"].forEach(function(e) {
    A[e] = new ie(e, 5, !1, e.toLowerCase(), null, !1, !1);
  });
  var me = /[\-:]([a-z])/g;
  function Z(e) {
    return e[1].toUpperCase();
  }
  "accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height".split(" ").forEach(function(e) {
    var t = e.replace(
      me,
      Z
    );
    A[t] = new ie(t, 1, !1, e, null, !1, !1);
  }), "xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type".split(" ").forEach(function(e) {
    var t = e.replace(me, Z);
    A[t] = new ie(t, 1, !1, e, "http://www.w3.org/1999/xlink", !1, !1);
  }), ["xml:base", "xml:lang", "xml:space"].forEach(function(e) {
    var t = e.replace(me, Z);
    A[t] = new ie(t, 1, !1, e, "http://www.w3.org/XML/1998/namespace", !1, !1);
  }), ["tabIndex", "crossOrigin"].forEach(function(e) {
    A[e] = new ie(e, 1, !1, e.toLowerCase(), null, !1, !1);
  }), A.xlinkHref = new ie("xlinkHref", 1, !1, "xlink:href", "http://www.w3.org/1999/xlink", !0, !1), ["src", "href", "action", "formAction"].forEach(function(e) {
    A[e] = new ie(e, 1, !1, e.toLowerCase(), null, !0, !0);
  });
  function Ne(e, t, n, r) {
    var l = A.hasOwnProperty(t) ? A[t] : null;
    (l !== null ? l.type !== 0 : r || !(2 < t.length) || t[0] !== "o" && t[0] !== "O" || t[1] !== "n" && t[1] !== "N") && (je(t, n, l, r) && (n = null), r || l === null ? N(t) && (n === null ? e.removeAttribute(t) : e.setAttribute(t, "" + n)) : l.mustUseProperty ? e[l.propertyName] = n === null ? l.type === 3 ? !1 : "" : n : (t = l.attributeName, r = l.attributeNamespace, n === null ? e.removeAttribute(t) : (l = l.type, n = l === 3 || l === 4 && n === !0 ? "" : "" + n, r ? e.setAttributeNS(r, t, n) : e.setAttribute(t, n))));
  }
  var ve = s.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED, be = Symbol.for("react.element"), I = Symbol.for("react.portal"), P = Symbol.for("react.fragment"), H = Symbol.for("react.strict_mode"), q = Symbol.for("react.profiler"), z = Symbol.for("react.provider"), Se = Symbol.for("react.context"), ze = Symbol.for("react.forward_ref"), ke = Symbol.for("react.suspense"), V = Symbol.for("react.suspense_list"), ee = Symbol.for("react.memo"), ye = Symbol.for("react.lazy"), fe = Symbol.for("react.offscreen"), R = Symbol.iterator;
  function F(e) {
    return e === null || typeof e != "object" ? null : (e = R && e[R] || e["@@iterator"], typeof e == "function" ? e : null);
  }
  var $ = Object.assign, c;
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
  var U = !1;
  function S(e, t) {
    if (!e || U) return "";
    U = !0;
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
      U = !1, Error.prepareStackTrace = n;
    }
    return (e = e ? e.displayName || e.name : "") ? w(e) : "";
  }
  function L(e) {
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
  function X(e) {
    if (e == null) return null;
    if (typeof e == "function") return e.displayName || e.name || null;
    if (typeof e == "string") return e;
    switch (e) {
      case P:
        return "Fragment";
      case I:
        return "Portal";
      case q:
        return "Profiler";
      case H:
        return "StrictMode";
      case ke:
        return "Suspense";
      case V:
        return "SuspenseList";
    }
    if (typeof e == "object") switch (e.$$typeof) {
      case Se:
        return (e.displayName || "Context") + ".Consumer";
      case z:
        return (e._context.displayName || "Context") + ".Provider";
      case ze:
        var t = e.render;
        return e = e.displayName, e || (e = t.displayName || t.name || "", e = e !== "" ? "ForwardRef(" + e + ")" : "ForwardRef"), e;
      case ee:
        return t = e.displayName || null, t !== null ? t : X(e.type) || "Memo";
      case ye:
        t = e._payload, e = e._init;
        try {
          return X(e(t));
        } catch {
        }
    }
    return null;
  }
  function pe(e) {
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
        return X(t);
      case 8:
        return t === H ? "StrictMode" : "Mode";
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
  function ge(e) {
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
  function _e(e) {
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
  function Ze(e) {
    e._valueTracker || (e._valueTracker = _e(e));
  }
  function gn(e) {
    if (!e) return !1;
    var t = e._valueTracker;
    if (!t) return !0;
    var n = t.getValue(), r = "";
    return e && (r = se(e) ? e.checked ? "true" : "false" : e.value), e = r, e !== n ? (t.setValue(e), !0) : !1;
  }
  function Zt(e) {
    if (e = e || (typeof document < "u" ? document : void 0), typeof e > "u") return null;
    try {
      return e.activeElement || e.body;
    } catch {
      return e.body;
    }
  }
  function _t(e, t) {
    var n = t.checked;
    return $({}, t, { defaultChecked: void 0, defaultValue: void 0, value: void 0, checked: n ?? e._wrapperState.initialChecked });
  }
  function Xt(e, t) {
    var n = t.defaultValue == null ? "" : t.defaultValue, r = t.checked != null ? t.checked : t.defaultChecked;
    n = ge(t.value != null ? t.value : n), e._wrapperState = { initialChecked: r, initialValue: n, controlled: t.type === "checkbox" || t.type === "radio" ? t.checked != null : t.value != null };
  }
  function Xe(e, t) {
    t = t.checked, t != null && Ne(e, "checked", t, !1);
  }
  function on(e, t) {
    Xe(e, t);
    var n = ge(t.value), r = t.type;
    if (n != null) r === "number" ? (n === 0 && e.value === "" || e.value != n) && (e.value = "" + n) : e.value !== "" + n && (e.value = "" + n);
    else if (r === "submit" || r === "reset") {
      e.removeAttribute("value");
      return;
    }
    t.hasOwnProperty("value") ? Rt(e, t.type, n) : t.hasOwnProperty("defaultValue") && Rt(e, t.type, ge(t.defaultValue)), t.checked == null && t.defaultChecked != null && (e.defaultChecked = !!t.defaultChecked);
  }
  function vt(e, t, n) {
    if (t.hasOwnProperty("value") || t.hasOwnProperty("defaultValue")) {
      var r = t.type;
      if (!(r !== "submit" && r !== "reset" || t.value !== void 0 && t.value !== null)) return;
      t = "" + e._wrapperState.initialValue, n || t === e.value || (e.value = t), e.defaultValue = t;
    }
    n = e.name, n !== "" && (e.name = ""), e.defaultChecked = !!e._wrapperState.initialChecked, n !== "" && (e.name = n);
  }
  function Rt(e, t, n) {
    (t !== "number" || Zt(e.ownerDocument) !== e) && (n == null ? e.defaultValue = "" + e._wrapperState.initialValue : e.defaultValue !== "" + n && (e.defaultValue = "" + n));
  }
  var rt = Array.isArray;
  function ut(e, t, n, r) {
    if (e = e.options, t) {
      t = {};
      for (var l = 0; l < n.length; l++) t["$" + n[l]] = !0;
      for (n = 0; n < e.length; n++) l = t.hasOwnProperty("$" + e[n].value), e[n].selected !== l && (e[n].selected = l), l && r && (e[n].defaultSelected = !0);
    } else {
      for (n = "" + ge(n), t = null, l = 0; l < e.length; l++) {
        if (e[l].value === n) {
          e[l].selected = !0, r && (e[l].defaultSelected = !0);
          return;
        }
        t !== null || e[l].disabled || (t = e[l]);
      }
      t !== null && (t.selected = !0);
    }
  }
  function Ve(e, t) {
    if (t.dangerouslySetInnerHTML != null) throw Error(u(91));
    return $({}, t, { value: void 0, defaultValue: void 0, children: "" + e._wrapperState.initialValue });
  }
  function We(e, t) {
    var n = t.value;
    if (n == null) {
      if (n = t.children, t = t.defaultValue, n != null) {
        if (t != null) throw Error(u(92));
        if (rt(n)) {
          if (1 < n.length) throw Error(u(93));
          n = n[0];
        }
        t = n;
      }
      t == null && (t = ""), n = t;
    }
    e._wrapperState = { initialValue: ge(n) };
  }
  function Un(e, t) {
    var n = ge(t.value), r = ge(t.defaultValue);
    n != null && (n = "" + n, n !== e.value && (e.value = n), t.defaultValue == null && e.defaultValue !== n && (e.defaultValue = n)), r != null && (e.defaultValue = "" + r);
  }
  function Hn(e) {
    var t = e.textContent;
    t === e._wrapperState.initialValue && t !== "" && t !== null && (e.value = t);
  }
  function Vn(e) {
    switch (e) {
      case "svg":
        return "http://www.w3.org/2000/svg";
      case "math":
        return "http://www.w3.org/1998/Math/MathML";
      default:
        return "http://www.w3.org/1999/xhtml";
    }
  }
  function Dt(e, t) {
    return e == null || e === "http://www.w3.org/1999/xhtml" ? Vn(t) : e === "http://www.w3.org/2000/svg" && t === "foreignObject" ? "http://www.w3.org/1999/xhtml" : e;
  }
  var jt, ar = (function(e) {
    return typeof MSApp < "u" && MSApp.execUnsafeLocalFunction ? function(t, n, r, l) {
      MSApp.execUnsafeLocalFunction(function() {
        return e(t, n, r, l);
      });
    } : e;
  })(function(e, t) {
    if (e.namespaceURI !== "http://www.w3.org/2000/svg" || "innerHTML" in e) e.innerHTML = t;
    else {
      for (jt = jt || document.createElement("div"), jt.innerHTML = "<svg>" + t.valueOf().toString() + "</svg>", t = jt.firstChild; e.firstChild; ) e.removeChild(e.firstChild);
      for (; t.firstChild; ) e.appendChild(t.firstChild);
    }
  });
  function mt(e, t) {
    if (t) {
      var n = e.firstChild;
      if (n && n === e.lastChild && n.nodeType === 3) {
        n.nodeValue = t;
        return;
      }
    }
    e.textContent = t;
  }
  var Je = {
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
  }, vn = ["Webkit", "ms", "Moz", "O"];
  Object.keys(Je).forEach(function(e) {
    vn.forEach(function(t) {
      t = t + e.charAt(0).toUpperCase() + e.substring(1), Je[t] = Je[e];
    });
  });
  function xt(e, t, n) {
    return t == null || typeof t == "boolean" || t === "" ? "" : n || typeof t != "number" || t === 0 || Je.hasOwnProperty(e) && Je[e] ? ("" + t).trim() : t + "px";
  }
  function Be(e, t) {
    e = e.style;
    for (var n in t) if (t.hasOwnProperty(n)) {
      var r = n.indexOf("--") === 0, l = xt(n, t[n], r);
      n === "float" && (n = "cssFloat"), r ? e.setProperty(n, l) : e[n] = l;
    }
  }
  var Wn = $({ menuitem: !0 }, { area: !0, base: !0, br: !0, col: !0, embed: !0, hr: !0, img: !0, input: !0, keygen: !0, link: !0, meta: !0, param: !0, source: !0, track: !0, wbr: !0 });
  function xe(e, t) {
    if (t) {
      if (Wn[e] && (t.children != null || t.dangerouslySetInnerHTML != null)) throw Error(u(137, e));
      if (t.dangerouslySetInnerHTML != null) {
        if (t.children != null) throw Error(u(60));
        if (typeof t.dangerouslySetInnerHTML != "object" || !("__html" in t.dangerouslySetInnerHTML)) throw Error(u(61));
      }
      if (t.style != null && typeof t.style != "object") throw Error(u(62));
    }
  }
  function v(e, t) {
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
  var ce = null;
  function Ie(e) {
    return e = e.target || e.srcElement || window, e.correspondingUseElement && (e = e.correspondingUseElement), e.nodeType === 3 ? e.parentNode : e;
  }
  var Ye = null, Ct = null, Ue = null;
  function yl(e) {
    if (e = Jr(e)) {
      if (typeof Ye != "function") throw Error(u(280));
      var t = e.stateNode;
      t && (t = Bl(t), Ye(e.stateNode, e.type, t));
    }
  }
  function kl(e) {
    Ct ? Ue ? Ue.push(e) : Ue = [e] : Ct = e;
  }
  function sr() {
    if (Ct) {
      var e = Ct, t = Ue;
      if (Ue = Ct = null, yl(e), t) for (e = 0; e < t.length; e++) yl(t[e]);
    }
  }
  function wl(e, t) {
    return e(t);
  }
  function bl() {
  }
  var Dr = !1;
  function Bn(e, t, n) {
    if (Dr) return e(t, n);
    Dr = !0;
    try {
      return wl(e, t, n);
    } finally {
      Dr = !1, (Ct !== null || Ue !== null) && (bl(), sr());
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
  var Qn = !1;
  if (G) try {
    var Yt = {};
    Object.defineProperty(Yt, "passive", { get: function() {
      Qn = !0;
    } }), window.addEventListener("test", Yt, Yt), window.removeEventListener("test", Yt, Yt);
  } catch {
    Qn = !1;
  }
  function Di(e, t, n, r, l, i, a, d, p) {
    var b = Array.prototype.slice.call(arguments, 3);
    try {
      t.apply(n, b);
    } catch (E) {
      this.onError(E);
    }
  }
  var xn = !1, ur = null, Gn = !1, cr = null, Li = { onError: function(e) {
    xn = !0, ur = e;
  } };
  function Sl(e, t, n, r, l, i, a, d, p) {
    xn = !1, ur = null, Di.apply(Li, arguments);
  }
  function Nl(e, t, n, r, l, i, a, d, p) {
    if (Sl.apply(this, arguments), xn) {
      if (xn) {
        var b = ur;
        xn = !1, ur = null;
      } else throw Error(u(198));
      Gn || (Gn = !0, cr = b);
    }
  }
  function m(e) {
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
  function W(e) {
    if (e.tag === 13) {
      var t = e.memoizedState;
      if (t === null && (e = e.alternate, e !== null && (t = e.memoizedState)), t !== null) return t.dehydrated;
    }
    return null;
  }
  function re(e) {
    if (m(e) !== e) throw Error(u(188));
  }
  function ue(e) {
    var t = e.alternate;
    if (!t) {
      if (t = m(e), t === null) throw Error(u(188));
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
  function De(e) {
    return e = ue(e), e !== null ? Te(e) : null;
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
  var Kt = f.unstable_scheduleCallback, Fa = f.unstable_cancelCallback, Xc = f.unstable_shouldYield, Yc = f.unstable_requestPaint, Qe = f.unstable_now, Kc = f.unstable_getCurrentPriorityLevel, $i = f.unstable_ImmediatePriority, Ua = f.unstable_UserBlockingPriority, jl = f.unstable_NormalPriority, qc = f.unstable_LowPriority, Ha = f.unstable_IdlePriority, Cl = null, qt = null;
  function Jc(e) {
    if (qt && typeof qt.onCommitFiberRoot == "function") try {
      qt.onCommitFiberRoot(Cl, e, void 0, (e.current.flags & 128) === 128);
    } catch {
    }
  }
  var Ut = Math.clz32 ? Math.clz32 : nd, ed = Math.log, td = Math.LN2;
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
    if ((r & 4) !== 0 && (r |= n & 16), t = e.entangledLanes, t !== 0) for (e = e.entanglements, t &= r; 0 < t; ) n = 31 - Ut(t), l = 1 << n, r |= e[n], t &= ~l;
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
      var a = 31 - Ut(i), d = 1 << a, p = l[a];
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
    e.pendingLanes |= t, t !== 536870912 && (e.suspendedLanes = 0, e.pingedLanes = 0), e = e.eventTimes, t = 31 - Ut(t), e[t] = n;
  }
  function id(e, t) {
    var n = e.pendingLanes & ~t;
    e.pendingLanes = t, e.suspendedLanes = 0, e.pingedLanes = 0, e.expiredLanes &= t, e.mutableReadLanes &= t, e.entangledLanes &= t, t = e.entanglements;
    var r = e.eventTimes;
    for (e = e.expirationTimes; 0 < n; ) {
      var l = 31 - Ut(n), i = 1 << l;
      t[l] = 0, r[l] = -1, e[l] = -1, n &= ~i;
    }
  }
  function Ai(e, t) {
    var n = e.entangledLanes |= t;
    for (e = e.entanglements; n; ) {
      var r = 31 - Ut(n), l = 1 << r;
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
    var t = Zn(e.target);
    if (t !== null) {
      var n = m(t);
      if (n !== null) {
        if (t = n.tag, t === 13) {
          if (t = W(n), t !== null) {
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
        ce = r, n.target.dispatchEvent(r), ce = null;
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
  var dr = ve.ReactCurrentBatchConfig, _l = !0;
  function ud(e, t, n, r) {
    var l = Pe, i = dr.transition;
    dr.transition = null;
    try {
      Pe = 1, Hi(e, t, n, r);
    } finally {
      Pe = l, dr.transition = i;
    }
  }
  function cd(e, t, n, r) {
    var l = Pe, i = dr.transition;
    dr.transition = null;
    try {
      Pe = 4, Hi(e, t, n, r);
    } finally {
      Pe = l, dr.transition = i;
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
    if (Rl = null, e = Ie(r), e = Zn(e), e !== null) if (t = m(e), t === null) e = null;
    else if (n = t.tag, n === 13) {
      if (e = W(t), e !== null) return e;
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
          case jl:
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
  function Et(e) {
    function t(n, r, l, i, a) {
      this._reactName = n, this._targetInst = l, this.type = r, this.nativeEvent = i, this.target = a, this.currentTarget = null;
      for (var d in e) e.hasOwnProperty(d) && (n = e[d], this[d] = n ? n(i) : i[d]);
      return this.isDefaultPrevented = (i.defaultPrevented != null ? i.defaultPrevented : i.returnValue === !1) ? $l : es, this.isPropagationStopped = es, this;
    }
    return $(t.prototype, { preventDefault: function() {
      this.defaultPrevented = !0;
      var n = this.nativeEvent;
      n && (n.preventDefault ? n.preventDefault() : typeof n.returnValue != "unknown" && (n.returnValue = !1), this.isDefaultPrevented = $l);
    }, stopPropagation: function() {
      var n = this.nativeEvent;
      n && (n.stopPropagation ? n.stopPropagation() : typeof n.cancelBubble != "unknown" && (n.cancelBubble = !0), this.isPropagationStopped = $l);
    }, persist: function() {
    }, isPersistent: $l }), t;
  }
  var fr = { eventPhase: 0, bubbles: 0, cancelable: 0, timeStamp: function(e) {
    return e.timeStamp || Date.now();
  }, defaultPrevented: 0, isTrusted: 0 }, Bi = Et(fr), Hr = $({}, fr, { view: 0, detail: 0 }), dd = Et(Hr), Qi, Gi, Vr, Ol = $({}, Hr, { screenX: 0, screenY: 0, clientX: 0, clientY: 0, pageX: 0, pageY: 0, ctrlKey: 0, shiftKey: 0, altKey: 0, metaKey: 0, getModifierState: Xi, button: 0, buttons: 0, relatedTarget: function(e) {
    return e.relatedTarget === void 0 ? e.fromElement === e.srcElement ? e.toElement : e.fromElement : e.relatedTarget;
  }, movementX: function(e) {
    return "movementX" in e ? e.movementX : (e !== Vr && (Vr && e.type === "mousemove" ? (Qi = e.screenX - Vr.screenX, Gi = e.screenY - Vr.screenY) : Gi = Qi = 0, Vr = e), Qi);
  }, movementY: function(e) {
    return "movementY" in e ? e.movementY : Gi;
  } }), ts = Et(Ol), fd = $({}, Ol, { dataTransfer: 0 }), pd = Et(fd), md = $({}, Hr, { relatedTarget: 0 }), Zi = Et(md), hd = $({}, fr, { animationName: 0, elapsedTime: 0, pseudoElement: 0 }), gd = Et(hd), vd = $({}, fr, { clipboardData: function(e) {
    return "clipboardData" in e ? e.clipboardData : window.clipboardData;
  } }), xd = Et(vd), yd = $({}, fr, { data: 0 }), ns = Et(yd), kd = {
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
  var Nd = $({}, Hr, { key: function(e) {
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
  } }), jd = Et(Nd), Cd = $({}, Ol, { pointerId: 0, width: 0, height: 0, pressure: 0, tangentialPressure: 0, tiltX: 0, tiltY: 0, twist: 0, pointerType: 0, isPrimary: 0 }), rs = Et(Cd), Ed = $({}, Hr, { touches: 0, targetTouches: 0, changedTouches: 0, altKey: 0, metaKey: 0, ctrlKey: 0, shiftKey: 0, getModifierState: Xi }), zd = Et(Ed), Md = $({}, fr, { propertyName: 0, elapsedTime: 0, pseudoElement: 0 }), Td = Et(Md), Pd = $({}, Ol, {
    deltaX: function(e) {
      return "deltaX" in e ? e.deltaX : "wheelDeltaX" in e ? -e.wheelDeltaX : 0;
    },
    deltaY: function(e) {
      return "deltaY" in e ? e.deltaY : "wheelDeltaY" in e ? -e.wheelDeltaY : "wheelDelta" in e ? -e.wheelDelta : 0;
    },
    deltaZ: 0,
    deltaMode: 0
  }), _d = Et(Pd), Rd = [9, 13, 27, 32], Yi = G && "CompositionEvent" in window, Wr = null;
  G && "documentMode" in document && (Wr = document.documentMode);
  var Dd = G && "TextEvent" in window && !Wr, ls = G && (!Yi || Wr && 8 < Wr && 11 >= Wr), is = " ", os = !1;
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
  var pr = !1;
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
    if (pr) return e === "compositionend" || !Yi && as(e, t) ? (e = Ja(), Dl = Wi = Sn = null, pr = !1, e) : null;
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
    var t = xr(e);
    if (gn(t)) return e;
  }
  function Ad(e, t) {
    if (e === "change") return t;
  }
  var ds = !1;
  if (G) {
    var Ki;
    if (G) {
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
      cs(t, Qr, e, Ie(e)), Bn(Id, t);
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
  var Ht = typeof Object.is == "function" ? Object.is : Wd;
  function Gr(e, t) {
    if (Ht(e, t)) return !0;
    if (typeof e != "object" || e === null || typeof t != "object" || t === null) return !1;
    var n = Object.keys(e), r = Object.keys(t);
    if (n.length !== r.length) return !1;
    for (r = 0; r < n.length; r++) {
      var l = n[r];
      if (!T.call(t, l) || !Ht(e[l], t[l])) return !1;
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
    for (var e = window, t = Zt(); t instanceof e.HTMLIFrameElement; ) {
      try {
        var n = typeof t.contentWindow.location.href == "string";
      } catch {
        n = !1;
      }
      if (n) e = t.contentWindow;
      else break;
      t = Zt(e.document);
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
  var Qd = G && "documentMode" in document && 11 >= document.documentMode, mr = null, eo = null, Zr = null, to = !1;
  function ys(e, t, n) {
    var r = n.window === n ? n.document : n.nodeType === 9 ? n : n.ownerDocument;
    to || mr == null || mr !== Zt(r) || (r = mr, "selectionStart" in r && Ji(r) ? r = { start: r.selectionStart, end: r.selectionEnd } : (r = (r.ownerDocument && r.ownerDocument.defaultView || window).getSelection(), r = { anchorNode: r.anchorNode, anchorOffset: r.anchorOffset, focusNode: r.focusNode, focusOffset: r.focusOffset }), Zr && Gr(Zr, r) || (Zr = r, r = Hl(eo, "onSelect"), 0 < r.length && (t = new Bi("onSelect", "select", null, t, n), e.push({ event: t, listeners: r }), t.target = mr)));
  }
  function Al(e, t) {
    var n = {};
    return n[e.toLowerCase()] = t.toLowerCase(), n["Webkit" + e] = "webkit" + t, n["Moz" + e] = "moz" + t, n;
  }
  var hr = { animationend: Al("Animation", "AnimationEnd"), animationiteration: Al("Animation", "AnimationIteration"), animationstart: Al("Animation", "AnimationStart"), transitionend: Al("Transition", "TransitionEnd") }, no = {}, ks = {};
  G && (ks = document.createElement("div").style, "AnimationEvent" in window || (delete hr.animationend.animation, delete hr.animationiteration.animation, delete hr.animationstart.animation), "TransitionEvent" in window || delete hr.transitionend.transition);
  function Fl(e) {
    if (no[e]) return no[e];
    if (!hr[e]) return e;
    var t = hr[e], n;
    for (n in t) if (t.hasOwnProperty(n) && n in ks) return no[e] = t[n];
    return e;
  }
  var ws = Fl("animationend"), bs = Fl("animationiteration"), Ss = Fl("animationstart"), Ns = Fl("transitionend"), js = /* @__PURE__ */ new Map(), Cs = "abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");
  function Nn(e, t) {
    js.set(e, t), g(t, [e]);
  }
  for (var ro = 0; ro < Cs.length; ro++) {
    var lo = Cs[ro], Gd = lo.toLowerCase(), Zd = lo[0].toUpperCase() + lo.slice(1);
    Nn(Gd, "on" + Zd);
  }
  Nn(ws, "onAnimationEnd"), Nn(bs, "onAnimationIteration"), Nn(Ss, "onAnimationStart"), Nn("dblclick", "onDoubleClick"), Nn("focusin", "onFocus"), Nn("focusout", "onBlur"), Nn(Ns, "onTransitionEnd"), ne("onMouseEnter", ["mouseout", "mouseover"]), ne("onMouseLeave", ["mouseout", "mouseover"]), ne("onPointerEnter", ["pointerout", "pointerover"]), ne("onPointerLeave", ["pointerout", "pointerover"]), g("onChange", "change click focusin focusout input keydown keyup selectionchange".split(" ")), g("onSelect", "focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")), g("onBeforeInput", ["compositionend", "keypress", "textInput", "paste"]), g("onCompositionEnd", "compositionend focusout keydown keypress keyup mousedown".split(" ")), g("onCompositionStart", "compositionstart focusout keydown keypress keyup mousedown".split(" ")), g("onCompositionUpdate", "compositionupdate focusout keydown keypress keyup mousedown".split(" "));
  var Xr = "abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "), Xd = new Set("cancel close invalid load scroll toggle".split(" ").concat(Xr));
  function Es(e, t, n) {
    var r = e.type || "unknown-event";
    e.currentTarget = n, Nl(r, t, void 0, e), e.currentTarget = null;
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
    if (Gn) throw e = cr, Gn = !1, cr = null, e;
  }
  function Le(e, t) {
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
      e[Ul] = !0, _.forEach(function(n) {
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
    n = l.bind(null, t, n, e), l = void 0, !Qn || t !== "touchstart" && t !== "touchmove" && t !== "wheel" || (l = !0), r ? l !== void 0 ? e.addEventListener(t, n, { capture: !0, passive: l }) : e.addEventListener(t, n, !0) : l !== void 0 ? e.addEventListener(t, n, { passive: l }) : e.addEventListener(t, n, !1);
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
          if (a = Zn(d), a === null) return;
          if (p = a.tag, p === 5 || p === 6) {
            r = i = a;
            continue e;
          }
          d = d.parentNode;
        }
      }
      r = r.return;
    }
    Bn(function() {
      var b = i, E = Ie(n), M = [];
      e: {
        var C = js.get(e);
        if (C !== void 0) {
          var Q = Bi, J = e;
          switch (e) {
            case "keypress":
              if (Ll(n) === 0) break e;
            case "keydown":
            case "keyup":
              Q = jd;
              break;
            case "focusin":
              J = "focus", Q = Zi;
              break;
            case "focusout":
              J = "blur", Q = Zi;
              break;
            case "beforeblur":
            case "afterblur":
              Q = Zi;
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
              Q = ts;
              break;
            case "drag":
            case "dragend":
            case "dragenter":
            case "dragexit":
            case "dragleave":
            case "dragover":
            case "dragstart":
            case "drop":
              Q = pd;
              break;
            case "touchcancel":
            case "touchend":
            case "touchmove":
            case "touchstart":
              Q = zd;
              break;
            case ws:
            case bs:
            case Ss:
              Q = gd;
              break;
            case Ns:
              Q = Td;
              break;
            case "scroll":
              Q = dd;
              break;
            case "wheel":
              Q = _d;
              break;
            case "copy":
            case "cut":
            case "paste":
              Q = xd;
              break;
            case "gotpointercapture":
            case "lostpointercapture":
            case "pointercancel":
            case "pointerdown":
            case "pointermove":
            case "pointerout":
            case "pointerover":
            case "pointerup":
              Q = rs;
          }
          var te = (t & 4) !== 0, Ge = !te && e === "scroll", x = te ? C !== null ? C + "Capture" : null : C;
          te = [];
          for (var h = b, y; h !== null; ) {
            y = h;
            var D = y.stateNode;
            if (y.tag === 5 && D !== null && (y = D, x !== null && (D = an(h, x), D != null && te.push(Kr(h, D, y)))), Ge) break;
            h = h.return;
          }
          0 < te.length && (C = new Q(C, J, null, n, E), M.push({ event: C, listeners: te }));
        }
      }
      if ((t & 7) === 0) {
        e: {
          if (C = e === "mouseover" || e === "pointerover", Q = e === "mouseout" || e === "pointerout", C && n !== ce && (J = n.relatedTarget || n.fromElement) && (Zn(J) || J[sn])) break e;
          if ((Q || C) && (C = E.window === E ? E : (C = E.ownerDocument) ? C.defaultView || C.parentWindow : window, Q ? (J = n.relatedTarget || n.toElement, Q = b, J = J ? Zn(J) : null, J !== null && (Ge = m(J), J !== Ge || J.tag !== 5 && J.tag !== 6) && (J = null)) : (Q = null, J = b), Q !== J)) {
            if (te = ts, D = "onMouseLeave", x = "onMouseEnter", h = "mouse", (e === "pointerout" || e === "pointerover") && (te = rs, D = "onPointerLeave", x = "onPointerEnter", h = "pointer"), Ge = Q == null ? C : xr(Q), y = J == null ? C : xr(J), C = new te(D, h + "leave", Q, n, E), C.target = Ge, C.relatedTarget = y, D = null, Zn(E) === b && (te = new te(x, h + "enter", J, n, E), te.target = y, te.relatedTarget = Ge, D = te), Ge = D, Q && J) t: {
              for (te = Q, x = J, h = 0, y = te; y; y = gr(y)) h++;
              for (y = 0, D = x; D; D = gr(D)) y++;
              for (; 0 < h - y; ) te = gr(te), h--;
              for (; 0 < y - h; ) x = gr(x), y--;
              for (; h--; ) {
                if (te === x || x !== null && te === x.alternate) break t;
                te = gr(te), x = gr(x);
              }
              te = null;
            }
            else te = null;
            Q !== null && Ts(M, C, Q, te, !1), J !== null && Ge !== null && Ts(M, Ge, J, te, !0);
          }
        }
        e: {
          if (C = b ? xr(b) : window, Q = C.nodeName && C.nodeName.toLowerCase(), Q === "select" || Q === "input" && C.type === "file") var le = Ad;
          else if (us(C)) if (ds) le = Vd;
          else {
            le = Ud;
            var oe = Fd;
          }
          else (Q = C.nodeName) && Q.toLowerCase() === "input" && (C.type === "checkbox" || C.type === "radio") && (le = Hd);
          if (le && (le = le(e, b))) {
            cs(M, le, n, E);
            break e;
          }
          oe && oe(e, C, b), e === "focusout" && (oe = C._wrapperState) && oe.controlled && C.type === "number" && Rt(C, "number", C.value);
        }
        switch (oe = b ? xr(b) : window, e) {
          case "focusin":
            (us(oe) || oe.contentEditable === "true") && (mr = oe, eo = b, Zr = null);
            break;
          case "focusout":
            Zr = eo = mr = null;
            break;
          case "mousedown":
            to = !0;
            break;
          case "contextmenu":
          case "mouseup":
          case "dragend":
            to = !1, ys(M, n, E);
            break;
          case "selectionchange":
            if (Qd) break;
          case "keydown":
          case "keyup":
            ys(M, n, E);
        }
        var ae;
        if (Yi) e: {
          switch (e) {
            case "compositionstart":
              var he = "onCompositionStart";
              break e;
            case "compositionend":
              he = "onCompositionEnd";
              break e;
            case "compositionupdate":
              he = "onCompositionUpdate";
              break e;
          }
          he = void 0;
        }
        else pr ? as(e, n) && (he = "onCompositionEnd") : e === "keydown" && n.keyCode === 229 && (he = "onCompositionStart");
        he && (ls && n.locale !== "ko" && (pr || he !== "onCompositionStart" ? he === "onCompositionEnd" && pr && (ae = Ja()) : (Sn = E, Wi = "value" in Sn ? Sn.value : Sn.textContent, pr = !0)), oe = Hl(b, he), 0 < oe.length && (he = new ns(he, e, null, n, E), M.push({ event: he, listeners: oe }), ae ? he.data = ae : (ae = ss(n), ae !== null && (he.data = ae)))), (ae = Dd ? Ld(e, n) : $d(e, n)) && (b = Hl(b, "onBeforeInput"), 0 < b.length && (E = new ns("onBeforeInput", "beforeinput", null, n, E), M.push({ event: E, listeners: b }), E.data = ae));
      }
      zs(M, t);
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
  function gr(e) {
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
  function jn(e) {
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
  var vr = Math.random().toString(36).slice(2), Jt = "__reactFiber$" + vr, qr = "__reactProps$" + vr, sn = "__reactContainer$" + vr, po = "__reactEvents$" + vr, tf = "__reactListeners$" + vr, nf = "__reactHandles$" + vr;
  function Zn(e) {
    var t = e[Jt];
    if (t) return t;
    for (var n = e.parentNode; n; ) {
      if (t = n[sn] || n[Jt]) {
        if (n = t.alternate, t.child !== null || n !== null && n.child !== null) for (e = Rs(e); e !== null; ) {
          if (n = e[Jt]) return n;
          e = Rs(e);
        }
        return t;
      }
      e = n, n = e.parentNode;
    }
    return null;
  }
  function Jr(e) {
    return e = e[Jt] || e[sn], !e || e.tag !== 5 && e.tag !== 6 && e.tag !== 13 && e.tag !== 3 ? null : e;
  }
  function xr(e) {
    if (e.tag === 5 || e.tag === 6) return e.stateNode;
    throw Error(u(33));
  }
  function Bl(e) {
    return e[qr] || null;
  }
  var mo = [], yr = -1;
  function Cn(e) {
    return { current: e };
  }
  function $e(e) {
    0 > yr || (e.current = mo[yr], mo[yr] = null, yr--);
  }
  function Re(e, t) {
    yr++, mo[yr] = e.current, e.current = t;
  }
  var En = {}, ct = Cn(En), yt = Cn(!1), Xn = En;
  function kr(e, t) {
    var n = e.type.contextTypes;
    if (!n) return En;
    var r = e.stateNode;
    if (r && r.__reactInternalMemoizedUnmaskedChildContext === t) return r.__reactInternalMemoizedMaskedChildContext;
    var l = {}, i;
    for (i in n) l[i] = t[i];
    return r && (e = e.stateNode, e.__reactInternalMemoizedUnmaskedChildContext = t, e.__reactInternalMemoizedMaskedChildContext = l), l;
  }
  function kt(e) {
    return e = e.childContextTypes, e != null;
  }
  function Ql() {
    $e(yt), $e(ct);
  }
  function Ds(e, t, n) {
    if (ct.current !== En) throw Error(u(168));
    Re(ct, t), Re(yt, n);
  }
  function Ls(e, t, n) {
    var r = e.stateNode;
    if (t = t.childContextTypes, typeof r.getChildContext != "function") return n;
    r = r.getChildContext();
    for (var l in r) if (!(l in t)) throw Error(u(108, pe(e) || "Unknown", l));
    return $({}, n, r);
  }
  function Gl(e) {
    return e = (e = e.stateNode) && e.__reactInternalMemoizedMergedChildContext || En, Xn = ct.current, Re(ct, e), Re(yt, yt.current), !0;
  }
  function $s(e, t, n) {
    var r = e.stateNode;
    if (!r) throw Error(u(169));
    n ? (e = Ls(e, t, Xn), r.__reactInternalMemoizedMergedChildContext = e, $e(yt), $e(ct), Re(ct, e)) : $e(yt), Re(yt, n);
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
        throw un !== null && (un = un.slice(e + 1)), Kt($i, zn), l;
      } finally {
        Pe = t, ho = !1;
      }
    }
    return null;
  }
  var wr = [], br = 0, Xl = null, Yl = 0, Lt = [], $t = 0, Yn = null, cn = 1, dn = "";
  function Kn(e, t) {
    wr[br++] = Yl, wr[br++] = Xl, Xl = e, Yl = t;
  }
  function Is(e, t, n) {
    Lt[$t++] = cn, Lt[$t++] = dn, Lt[$t++] = Yn, Yn = e;
    var r = cn;
    e = dn;
    var l = 32 - Ut(r) - 1;
    r &= ~(1 << l), n += 1;
    var i = 32 - Ut(t) + l;
    if (30 < i) {
      var a = l - l % 5;
      i = (r & (1 << a) - 1).toString(32), r >>= a, l -= a, cn = 1 << 32 - Ut(t) + l | n << l | r, dn = i + e;
    } else cn = 1 << i | n << l | r, dn = e;
  }
  function go(e) {
    e.return !== null && (Kn(e, 1), Is(e, 1, 0));
  }
  function vo(e) {
    for (; e === Xl; ) Xl = wr[--br], wr[br] = null, Yl = wr[--br], wr[br] = null;
    for (; e === Yn; ) Yn = Lt[--$t], Lt[$t] = null, dn = Lt[--$t], Lt[$t] = null, cn = Lt[--$t], Lt[$t] = null;
  }
  var zt = null, Mt = null, Oe = !1, Vt = null;
  function As(e, t) {
    var n = Ft(5, null, null, 0);
    n.elementType = "DELETED", n.stateNode = t, n.return = e, t = e.deletions, t === null ? (e.deletions = [n], e.flags |= 16) : t.push(n);
  }
  function Fs(e, t) {
    switch (e.tag) {
      case 5:
        var n = e.type;
        return t = t.nodeType !== 1 || n.toLowerCase() !== t.nodeName.toLowerCase() ? null : t, t !== null ? (e.stateNode = t, zt = e, Mt = jn(t.firstChild), !0) : !1;
      case 6:
        return t = e.pendingProps === "" || t.nodeType !== 3 ? null : t, t !== null ? (e.stateNode = t, zt = e, Mt = null, !0) : !1;
      case 13:
        return t = t.nodeType !== 8 ? null : t, t !== null ? (n = Yn !== null ? { id: cn, overflow: dn } : null, e.memoizedState = { dehydrated: t, treeContext: n, retryLane: 1073741824 }, n = Ft(18, null, null, 0), n.stateNode = t, n.return = e, e.child = n, zt = e, Mt = null, !0) : !1;
      default:
        return !1;
    }
  }
  function xo(e) {
    return (e.mode & 1) !== 0 && (e.flags & 128) === 0;
  }
  function yo(e) {
    if (Oe) {
      var t = Mt;
      if (t) {
        var n = t;
        if (!Fs(e, t)) {
          if (xo(e)) throw Error(u(418));
          t = jn(n.nextSibling);
          var r = zt;
          t && Fs(e, t) ? As(r, n) : (e.flags = e.flags & -4097 | 2, Oe = !1, zt = e);
        }
      } else {
        if (xo(e)) throw Error(u(418));
        e.flags = e.flags & -4097 | 2, Oe = !1, zt = e;
      }
    }
  }
  function Us(e) {
    for (e = e.return; e !== null && e.tag !== 5 && e.tag !== 3 && e.tag !== 13; ) e = e.return;
    zt = e;
  }
  function Kl(e) {
    if (e !== zt) return !1;
    if (!Oe) return Us(e), Oe = !0, !1;
    var t;
    if ((t = e.tag !== 3) && !(t = e.tag !== 5) && (t = e.type, t = t !== "head" && t !== "body" && !uo(e.type, e.memoizedProps)), t && (t = Mt)) {
      if (xo(e)) throw Hs(), Error(u(418));
      for (; t; ) As(e, t), t = jn(t.nextSibling);
    }
    if (Us(e), e.tag === 13) {
      if (e = e.memoizedState, e = e !== null ? e.dehydrated : null, !e) throw Error(u(317));
      e: {
        for (e = e.nextSibling, t = 0; e; ) {
          if (e.nodeType === 8) {
            var n = e.data;
            if (n === "/$") {
              if (t === 0) {
                Mt = jn(e.nextSibling);
                break e;
              }
              t--;
            } else n !== "$" && n !== "$!" && n !== "$?" || t++;
          }
          e = e.nextSibling;
        }
        Mt = null;
      }
    } else Mt = zt ? jn(e.stateNode.nextSibling) : null;
    return !0;
  }
  function Hs() {
    for (var e = Mt; e; ) e = jn(e.nextSibling);
  }
  function Sr() {
    Mt = zt = null, Oe = !1;
  }
  function ko(e) {
    Vt === null ? Vt = [e] : Vt.push(e);
  }
  var lf = ve.ReactCurrentBatchConfig;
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
    function t(x, h) {
      if (e) {
        var y = x.deletions;
        y === null ? (x.deletions = [h], x.flags |= 16) : y.push(h);
      }
    }
    function n(x, h) {
      if (!e) return null;
      for (; h !== null; ) t(x, h), h = h.sibling;
      return null;
    }
    function r(x, h) {
      for (x = /* @__PURE__ */ new Map(); h !== null; ) h.key !== null ? x.set(h.key, h) : x.set(h.index, h), h = h.sibling;
      return x;
    }
    function l(x, h) {
      return x = $n(x, h), x.index = 0, x.sibling = null, x;
    }
    function i(x, h, y) {
      return x.index = y, e ? (y = x.alternate, y !== null ? (y = y.index, y < h ? (x.flags |= 2, h) : y) : (x.flags |= 2, h)) : (x.flags |= 1048576, h);
    }
    function a(x) {
      return e && x.alternate === null && (x.flags |= 2), x;
    }
    function d(x, h, y, D) {
      return h === null || h.tag !== 6 ? (h = da(y, x.mode, D), h.return = x, h) : (h = l(h, y), h.return = x, h);
    }
    function p(x, h, y, D) {
      var le = y.type;
      return le === P ? E(x, h, y.props.children, D, y.key) : h !== null && (h.elementType === le || typeof le == "object" && le !== null && le.$$typeof === ye && Vs(le) === h.type) ? (D = l(h, y.props), D.ref = el(x, h, y), D.return = x, D) : (D = bi(y.type, y.key, y.props, null, x.mode, D), D.ref = el(x, h, y), D.return = x, D);
    }
    function b(x, h, y, D) {
      return h === null || h.tag !== 4 || h.stateNode.containerInfo !== y.containerInfo || h.stateNode.implementation !== y.implementation ? (h = fa(y, x.mode, D), h.return = x, h) : (h = l(h, y.children || []), h.return = x, h);
    }
    function E(x, h, y, D, le) {
      return h === null || h.tag !== 7 ? (h = ir(y, x.mode, D, le), h.return = x, h) : (h = l(h, y), h.return = x, h);
    }
    function M(x, h, y) {
      if (typeof h == "string" && h !== "" || typeof h == "number") return h = da("" + h, x.mode, y), h.return = x, h;
      if (typeof h == "object" && h !== null) {
        switch (h.$$typeof) {
          case be:
            return y = bi(h.type, h.key, h.props, null, x.mode, y), y.ref = el(x, null, h), y.return = x, y;
          case I:
            return h = fa(h, x.mode, y), h.return = x, h;
          case ye:
            var D = h._init;
            return M(x, D(h._payload), y);
        }
        if (rt(h) || F(h)) return h = ir(h, x.mode, y, null), h.return = x, h;
        ql(x, h);
      }
      return null;
    }
    function C(x, h, y, D) {
      var le = h !== null ? h.key : null;
      if (typeof y == "string" && y !== "" || typeof y == "number") return le !== null ? null : d(x, h, "" + y, D);
      if (typeof y == "object" && y !== null) {
        switch (y.$$typeof) {
          case be:
            return y.key === le ? p(x, h, y, D) : null;
          case I:
            return y.key === le ? b(x, h, y, D) : null;
          case ye:
            return le = y._init, C(
              x,
              h,
              le(y._payload),
              D
            );
        }
        if (rt(y) || F(y)) return le !== null ? null : E(x, h, y, D, null);
        ql(x, y);
      }
      return null;
    }
    function Q(x, h, y, D, le) {
      if (typeof D == "string" && D !== "" || typeof D == "number") return x = x.get(y) || null, d(h, x, "" + D, le);
      if (typeof D == "object" && D !== null) {
        switch (D.$$typeof) {
          case be:
            return x = x.get(D.key === null ? y : D.key) || null, p(h, x, D, le);
          case I:
            return x = x.get(D.key === null ? y : D.key) || null, b(h, x, D, le);
          case ye:
            var oe = D._init;
            return Q(x, h, y, oe(D._payload), le);
        }
        if (rt(D) || F(D)) return x = x.get(y) || null, E(h, x, D, le, null);
        ql(h, D);
      }
      return null;
    }
    function J(x, h, y, D) {
      for (var le = null, oe = null, ae = h, he = h = 0, ot = null; ae !== null && he < y.length; he++) {
        ae.index > he ? (ot = ae, ae = null) : ot = ae.sibling;
        var Me = C(x, ae, y[he], D);
        if (Me === null) {
          ae === null && (ae = ot);
          break;
        }
        e && ae && Me.alternate === null && t(x, ae), h = i(Me, h, he), oe === null ? le = Me : oe.sibling = Me, oe = Me, ae = ot;
      }
      if (he === y.length) return n(x, ae), Oe && Kn(x, he), le;
      if (ae === null) {
        for (; he < y.length; he++) ae = M(x, y[he], D), ae !== null && (h = i(ae, h, he), oe === null ? le = ae : oe.sibling = ae, oe = ae);
        return Oe && Kn(x, he), le;
      }
      for (ae = r(x, ae); he < y.length; he++) ot = Q(ae, x, he, y[he], D), ot !== null && (e && ot.alternate !== null && ae.delete(ot.key === null ? he : ot.key), h = i(ot, h, he), oe === null ? le = ot : oe.sibling = ot, oe = ot);
      return e && ae.forEach(function(On) {
        return t(x, On);
      }), Oe && Kn(x, he), le;
    }
    function te(x, h, y, D) {
      var le = F(y);
      if (typeof le != "function") throw Error(u(150));
      if (y = le.call(y), y == null) throw Error(u(151));
      for (var oe = le = null, ae = h, he = h = 0, ot = null, Me = y.next(); ae !== null && !Me.done; he++, Me = y.next()) {
        ae.index > he ? (ot = ae, ae = null) : ot = ae.sibling;
        var On = C(x, ae, Me.value, D);
        if (On === null) {
          ae === null && (ae = ot);
          break;
        }
        e && ae && On.alternate === null && t(x, ae), h = i(On, h, he), oe === null ? le = On : oe.sibling = On, oe = On, ae = ot;
      }
      if (Me.done) return n(
        x,
        ae
      ), Oe && Kn(x, he), le;
      if (ae === null) {
        for (; !Me.done; he++, Me = y.next()) Me = M(x, Me.value, D), Me !== null && (h = i(Me, h, he), oe === null ? le = Me : oe.sibling = Me, oe = Me);
        return Oe && Kn(x, he), le;
      }
      for (ae = r(x, ae); !Me.done; he++, Me = y.next()) Me = Q(ae, x, he, Me.value, D), Me !== null && (e && Me.alternate !== null && ae.delete(Me.key === null ? he : Me.key), h = i(Me, h, he), oe === null ? le = Me : oe.sibling = Me, oe = Me);
      return e && ae.forEach(function(If) {
        return t(x, If);
      }), Oe && Kn(x, he), le;
    }
    function Ge(x, h, y, D) {
      if (typeof y == "object" && y !== null && y.type === P && y.key === null && (y = y.props.children), typeof y == "object" && y !== null) {
        switch (y.$$typeof) {
          case be:
            e: {
              for (var le = y.key, oe = h; oe !== null; ) {
                if (oe.key === le) {
                  if (le = y.type, le === P) {
                    if (oe.tag === 7) {
                      n(x, oe.sibling), h = l(oe, y.props.children), h.return = x, x = h;
                      break e;
                    }
                  } else if (oe.elementType === le || typeof le == "object" && le !== null && le.$$typeof === ye && Vs(le) === oe.type) {
                    n(x, oe.sibling), h = l(oe, y.props), h.ref = el(x, oe, y), h.return = x, x = h;
                    break e;
                  }
                  n(x, oe);
                  break;
                } else t(x, oe);
                oe = oe.sibling;
              }
              y.type === P ? (h = ir(y.props.children, x.mode, D, y.key), h.return = x, x = h) : (D = bi(y.type, y.key, y.props, null, x.mode, D), D.ref = el(x, h, y), D.return = x, x = D);
            }
            return a(x);
          case I:
            e: {
              for (oe = y.key; h !== null; ) {
                if (h.key === oe) if (h.tag === 4 && h.stateNode.containerInfo === y.containerInfo && h.stateNode.implementation === y.implementation) {
                  n(x, h.sibling), h = l(h, y.children || []), h.return = x, x = h;
                  break e;
                } else {
                  n(x, h);
                  break;
                }
                else t(x, h);
                h = h.sibling;
              }
              h = fa(y, x.mode, D), h.return = x, x = h;
            }
            return a(x);
          case ye:
            return oe = y._init, Ge(x, h, oe(y._payload), D);
        }
        if (rt(y)) return J(x, h, y, D);
        if (F(y)) return te(x, h, y, D);
        ql(x, y);
      }
      return typeof y == "string" && y !== "" || typeof y == "number" ? (y = "" + y, h !== null && h.tag === 6 ? (n(x, h.sibling), h = l(h, y), h.return = x, x = h) : (n(x, h), h = da(y, x.mode, D), h.return = x, x = h), a(x)) : n(x, h);
    }
    return Ge;
  }
  var Nr = Ws(!0), Bs = Ws(!1), Jl = Cn(null), ei = null, jr = null, wo = null;
  function bo() {
    wo = jr = ei = null;
  }
  function So(e) {
    var t = Jl.current;
    $e(Jl), e._currentValue = t;
  }
  function No(e, t, n) {
    for (; e !== null; ) {
      var r = e.alternate;
      if ((e.childLanes & t) !== t ? (e.childLanes |= t, r !== null && (r.childLanes |= t)) : r !== null && (r.childLanes & t) !== t && (r.childLanes |= t), e === n) break;
      e = e.return;
    }
  }
  function Cr(e, t) {
    ei = e, wo = jr = null, e = e.dependencies, e !== null && e.firstContext !== null && ((e.lanes & t) !== 0 && (wt = !0), e.firstContext = null);
  }
  function Ot(e) {
    var t = e._currentValue;
    if (wo !== e) if (e = { context: e, memoizedValue: t, next: null }, jr === null) {
      if (ei === null) throw Error(u(308));
      jr = e, ei.dependencies = { lanes: 0, firstContext: e };
    } else jr = jr.next = e;
    return t;
  }
  var qn = null;
  function jo(e) {
    qn === null ? qn = [e] : qn.push(e);
  }
  function Qs(e, t, n, r) {
    var l = t.interleaved;
    return l === null ? (n.next = n, jo(t)) : (n.next = l.next, l.next = n), t.interleaved = n, fn(e, r);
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
    return l = r.interleaved, l === null ? (t.next = t, jo(r)) : (t.next = l.next, l.next = t), r.interleaved = t, fn(e, n);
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
      var E = e.alternate;
      E !== null && (E = E.updateQueue, d = E.lastBaseUpdate, d !== a && (d === null ? E.firstBaseUpdate = b : d.next = b, E.lastBaseUpdate = p));
    }
    if (i !== null) {
      var M = l.baseState;
      a = 0, E = b = p = null, d = i;
      do {
        var C = d.lane, Q = d.eventTime;
        if ((r & C) === C) {
          E !== null && (E = E.next = {
            eventTime: Q,
            lane: 0,
            tag: d.tag,
            payload: d.payload,
            callback: d.callback,
            next: null
          });
          e: {
            var J = e, te = d;
            switch (C = t, Q = n, te.tag) {
              case 1:
                if (J = te.payload, typeof J == "function") {
                  M = J.call(Q, M, C);
                  break e;
                }
                M = J;
                break e;
              case 3:
                J.flags = J.flags & -65537 | 128;
              case 0:
                if (J = te.payload, C = typeof J == "function" ? J.call(Q, M, C) : J, C == null) break e;
                M = $({}, M, C);
                break e;
              case 2:
                Mn = !0;
            }
          }
          d.callback !== null && d.lane !== 0 && (e.flags |= 64, C = l.effects, C === null ? l.effects = [d] : C.push(d));
        } else Q = { eventTime: Q, lane: C, tag: d.tag, payload: d.payload, callback: d.callback, next: null }, E === null ? (b = E = Q, p = M) : E = E.next = Q, a |= C;
        if (d = d.next, d === null) {
          if (d = l.shared.pending, d === null) break;
          C = d, d = C.next, C.next = null, l.lastBaseUpdate = C, l.shared.pending = null;
        }
      } while (!0);
      if (E === null && (p = M), l.baseState = p, l.firstBaseUpdate = b, l.lastBaseUpdate = E, t = l.shared.interleaved, t !== null) {
        l = t;
        do
          a |= l.lane, l = l.next;
        while (l !== t);
      } else i === null && (l.shared.lanes = 0);
      tr |= a, e.lanes = a, e.memoizedState = M;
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
  var tl = {}, en = Cn(tl), nl = Cn(tl), rl = Cn(tl);
  function Jn(e) {
    if (e === tl) throw Error(u(174));
    return e;
  }
  function Eo(e, t) {
    switch (Re(rl, t), Re(nl, e), Re(en, tl), e = t.nodeType, e) {
      case 9:
      case 11:
        t = (t = t.documentElement) ? t.namespaceURI : Dt(null, "");
        break;
      default:
        e = e === 8 ? t.parentNode : t, t = e.namespaceURI || null, e = e.tagName, t = Dt(t, e);
    }
    $e(en), Re(en, t);
  }
  function Er() {
    $e(en), $e(nl), $e(rl);
  }
  function Ys(e) {
    Jn(rl.current);
    var t = Jn(en.current), n = Dt(t, e.type);
    t !== n && (Re(nl, e), Re(en, n));
  }
  function zo(e) {
    nl.current === e && ($e(en), $e(nl));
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
  var li = ve.ReactCurrentDispatcher, Po = ve.ReactCurrentBatchConfig, er = 0, Fe = null, et = null, lt = null, ii = !1, ll = !1, il = 0, of = 0;
  function dt() {
    throw Error(u(321));
  }
  function _o(e, t) {
    if (t === null) return !1;
    for (var n = 0; n < t.length && n < e.length; n++) if (!Ht(e[n], t[n])) return !1;
    return !0;
  }
  function Ro(e, t, n, r, l, i) {
    if (er = i, Fe = t, t.memoizedState = null, t.updateQueue = null, t.lanes = 0, li.current = e === null || e.memoizedState === null ? cf : df, e = n(r, l), ll) {
      i = 0;
      do {
        if (ll = !1, il = 0, 25 <= i) throw Error(u(301));
        i += 1, lt = et = null, t.updateQueue = null, li.current = ff, e = n(r, l);
      } while (ll);
    }
    if (li.current = si, t = et !== null && et.next !== null, er = 0, lt = et = Fe = null, ii = !1, t) throw Error(u(300));
    return e;
  }
  function Do() {
    var e = il !== 0;
    return il = 0, e;
  }
  function tn() {
    var e = { memoizedState: null, baseState: null, baseQueue: null, queue: null, next: null };
    return lt === null ? Fe.memoizedState = lt = e : lt = lt.next = e, lt;
  }
  function It() {
    if (et === null) {
      var e = Fe.alternate;
      e = e !== null ? e.memoizedState : null;
    } else e = et.next;
    var t = lt === null ? Fe.memoizedState : lt.next;
    if (t !== null) lt = t, et = e;
    else {
      if (e === null) throw Error(u(310));
      et = e, e = { memoizedState: et.memoizedState, baseState: et.baseState, baseQueue: et.baseQueue, queue: et.queue, next: null }, lt === null ? Fe.memoizedState = lt = e : lt = lt.next = e;
    }
    return lt;
  }
  function ol(e, t) {
    return typeof t == "function" ? t(e) : t;
  }
  function Lo(e) {
    var t = It(), n = t.queue;
    if (n === null) throw Error(u(311));
    n.lastRenderedReducer = e;
    var r = et, l = r.baseQueue, i = n.pending;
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
        var E = b.lane;
        if ((er & E) === E) p !== null && (p = p.next = { lane: 0, action: b.action, hasEagerState: b.hasEagerState, eagerState: b.eagerState, next: null }), r = b.hasEagerState ? b.eagerState : e(r, b.action);
        else {
          var M = {
            lane: E,
            action: b.action,
            hasEagerState: b.hasEagerState,
            eagerState: b.eagerState,
            next: null
          };
          p === null ? (d = p = M, a = r) : p = p.next = M, Fe.lanes |= E, tr |= E;
        }
        b = b.next;
      } while (b !== null && b !== i);
      p === null ? a = r : p.next = d, Ht(r, t.memoizedState) || (wt = !0), t.memoizedState = r, t.baseState = a, t.baseQueue = p, n.lastRenderedState = r;
    }
    if (e = n.interleaved, e !== null) {
      l = e;
      do
        i = l.lane, Fe.lanes |= i, tr |= i, l = l.next;
      while (l !== e);
    } else l === null && (n.lanes = 0);
    return [t.memoizedState, n.dispatch];
  }
  function $o(e) {
    var t = It(), n = t.queue;
    if (n === null) throw Error(u(311));
    n.lastRenderedReducer = e;
    var r = n.dispatch, l = n.pending, i = t.memoizedState;
    if (l !== null) {
      n.pending = null;
      var a = l = l.next;
      do
        i = e(i, a.action), a = a.next;
      while (a !== l);
      Ht(i, t.memoizedState) || (wt = !0), t.memoizedState = i, t.baseQueue === null && (t.baseState = i), n.lastRenderedState = i;
    }
    return [i, r];
  }
  function Ks() {
  }
  function qs(e, t) {
    var n = Fe, r = It(), l = t(), i = !Ht(r.memoizedState, l);
    if (i && (r.memoizedState = l, wt = !0), r = r.queue, Oo(tu.bind(null, n, r, e), [e]), r.getSnapshot !== t || i || lt !== null && lt.memoizedState.tag & 1) {
      if (n.flags |= 2048, al(9, eu.bind(null, n, r, l, t), void 0, null), it === null) throw Error(u(349));
      (er & 30) !== 0 || Js(n, t, l);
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
      return !Ht(e, n);
    } catch {
      return !0;
    }
  }
  function ru(e) {
    var t = fn(e, 1);
    t !== null && Gt(t, e, 1, -1);
  }
  function lu(e) {
    var t = tn();
    return typeof e == "function" && (e = e()), t.memoizedState = t.baseState = e, e = { pending: null, interleaved: null, lanes: 0, dispatch: null, lastRenderedReducer: ol, lastRenderedState: e }, t.queue = e, e = e.dispatch = uf.bind(null, Fe, e), [t.memoizedState, e];
  }
  function al(e, t, n, r) {
    return e = { tag: e, create: t, destroy: n, deps: r, next: null }, t = Fe.updateQueue, t === null ? (t = { lastEffect: null, stores: null }, Fe.updateQueue = t, t.lastEffect = e.next = e) : (n = t.lastEffect, n === null ? t.lastEffect = e.next = e : (r = n.next, n.next = e, e.next = r, t.lastEffect = e)), e;
  }
  function iu() {
    return It().memoizedState;
  }
  function oi(e, t, n, r) {
    var l = tn();
    Fe.flags |= e, l.memoizedState = al(1 | t, n, void 0, r === void 0 ? null : r);
  }
  function ai(e, t, n, r) {
    var l = It();
    r = r === void 0 ? null : r;
    var i = void 0;
    if (et !== null) {
      var a = et.memoizedState;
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
    var n = It();
    t = t === void 0 ? null : t;
    var r = n.memoizedState;
    return r !== null && t !== null && _o(t, r[1]) ? r[0] : (n.memoizedState = [e, t], e);
  }
  function fu(e, t) {
    var n = It();
    t = t === void 0 ? null : t;
    var r = n.memoizedState;
    return r !== null && t !== null && _o(t, r[1]) ? r[0] : (e = e(), n.memoizedState = [e, t], e);
  }
  function pu(e, t, n) {
    return (er & 21) === 0 ? (e.baseState && (e.baseState = !1, wt = !0), e.memoizedState = n) : (Ht(n, t) || (n = Va(), Fe.lanes |= n, tr |= n, e.baseState = !0), t);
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
    return It().memoizedState;
  }
  function sf(e, t, n) {
    var r = Dn(e);
    if (n = { lane: r, action: n, hasEagerState: !1, eagerState: null, next: null }, hu(e)) gu(t, n);
    else if (n = Qs(e, t, n, r), n !== null) {
      var l = gt();
      Gt(n, e, r, l), vu(n, t, r);
    }
  }
  function uf(e, t, n) {
    var r = Dn(e), l = { lane: r, action: n, hasEagerState: !1, eagerState: null, next: null };
    if (hu(e)) gu(t, l);
    else {
      var i = e.alternate;
      if (e.lanes === 0 && (i === null || i.lanes === 0) && (i = t.lastRenderedReducer, i !== null)) try {
        var a = t.lastRenderedState, d = i(a, n);
        if (l.hasEagerState = !0, l.eagerState = d, Ht(d, a)) {
          var p = t.interleaved;
          p === null ? (l.next = l, jo(t)) : (l.next = p.next, p.next = l), t.interleaved = l;
          return;
        }
      } catch {
      } finally {
      }
      n = Qs(e, t, l, r), n !== null && (l = gt(), Gt(n, e, r, l), vu(n, t, r));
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
  var si = { readContext: Ot, useCallback: dt, useContext: dt, useEffect: dt, useImperativeHandle: dt, useInsertionEffect: dt, useLayoutEffect: dt, useMemo: dt, useReducer: dt, useRef: dt, useState: dt, useDebugValue: dt, useDeferredValue: dt, useTransition: dt, useMutableSource: dt, useSyncExternalStore: dt, useId: dt, unstable_isNewReconciler: !1 }, cf = { readContext: Ot, useCallback: function(e, t) {
    return tn().memoizedState = [e, t === void 0 ? null : t], e;
  }, useContext: Ot, useEffect: ou, useImperativeHandle: function(e, t, n) {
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
    var n = tn();
    return t = t === void 0 ? null : t, e = e(), n.memoizedState = [e, t], e;
  }, useReducer: function(e, t, n) {
    var r = tn();
    return t = n !== void 0 ? n(t) : t, r.memoizedState = r.baseState = t, e = { pending: null, interleaved: null, lanes: 0, dispatch: null, lastRenderedReducer: e, lastRenderedState: t }, r.queue = e, e = e.dispatch = sf.bind(null, Fe, e), [r.memoizedState, e];
  }, useRef: function(e) {
    var t = tn();
    return e = { current: e }, t.memoizedState = e;
  }, useState: lu, useDebugValue: Io, useDeferredValue: function(e) {
    return tn().memoizedState = e;
  }, useTransition: function() {
    var e = lu(!1), t = e[0];
    return e = af.bind(null, e[1]), tn().memoizedState = e, [t, e];
  }, useMutableSource: function() {
  }, useSyncExternalStore: function(e, t, n) {
    var r = Fe, l = tn();
    if (Oe) {
      if (n === void 0) throw Error(u(407));
      n = n();
    } else {
      if (n = t(), it === null) throw Error(u(349));
      (er & 30) !== 0 || Js(r, t, n);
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
    var e = tn(), t = it.identifierPrefix;
    if (Oe) {
      var n = dn, r = cn;
      n = (r & ~(1 << 32 - Ut(r) - 1)).toString(32) + n, t = ":" + t + "R" + n, n = il++, 0 < n && (t += "H" + n.toString(32)), t += ":";
    } else n = of++, t = ":" + t + "r" + n.toString(32) + ":";
    return e.memoizedState = t;
  }, unstable_isNewReconciler: !1 }, df = {
    readContext: Ot,
    useCallback: du,
    useContext: Ot,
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
      var t = It();
      return pu(t, et.memoizedState, e);
    },
    useTransition: function() {
      var e = Lo(ol)[0], t = It().memoizedState;
      return [e, t];
    },
    useMutableSource: Ks,
    useSyncExternalStore: qs,
    useId: mu,
    unstable_isNewReconciler: !1
  }, ff = { readContext: Ot, useCallback: du, useContext: Ot, useEffect: Oo, useImperativeHandle: cu, useInsertionEffect: au, useLayoutEffect: su, useMemo: fu, useReducer: $o, useRef: iu, useState: function() {
    return $o(ol);
  }, useDebugValue: Io, useDeferredValue: function(e) {
    var t = It();
    return et === null ? t.memoizedState = e : pu(t, et.memoizedState, e);
  }, useTransition: function() {
    var e = $o(ol)[0], t = It().memoizedState;
    return [e, t];
  }, useMutableSource: Ks, useSyncExternalStore: qs, useId: mu, unstable_isNewReconciler: !1 };
  function Wt(e, t) {
    if (e && e.defaultProps) {
      t = $({}, t), e = e.defaultProps;
      for (var n in e) t[n] === void 0 && (t[n] = e[n]);
      return t;
    }
    return t;
  }
  function Ao(e, t, n, r) {
    t = e.memoizedState, n = n(r, t), n = n == null ? t : $({}, t, n), e.memoizedState = n, e.lanes === 0 && (e.updateQueue.baseState = n);
  }
  var ui = { isMounted: function(e) {
    return (e = e._reactInternals) ? m(e) === e : !1;
  }, enqueueSetState: function(e, t, n) {
    e = e._reactInternals;
    var r = gt(), l = Dn(e), i = pn(r, l);
    i.payload = t, n != null && (i.callback = n), t = Tn(e, i, l), t !== null && (Gt(t, e, l, r), ti(t, e, l));
  }, enqueueReplaceState: function(e, t, n) {
    e = e._reactInternals;
    var r = gt(), l = Dn(e), i = pn(r, l);
    i.tag = 1, i.payload = t, n != null && (i.callback = n), t = Tn(e, i, l), t !== null && (Gt(t, e, l, r), ti(t, e, l));
  }, enqueueForceUpdate: function(e, t) {
    e = e._reactInternals;
    var n = gt(), r = Dn(e), l = pn(n, r);
    l.tag = 2, t != null && (l.callback = t), t = Tn(e, l, r), t !== null && (Gt(t, e, r, n), ti(t, e, r));
  } };
  function xu(e, t, n, r, l, i, a) {
    return e = e.stateNode, typeof e.shouldComponentUpdate == "function" ? e.shouldComponentUpdate(r, i, a) : t.prototype && t.prototype.isPureReactComponent ? !Gr(n, r) || !Gr(l, i) : !0;
  }
  function yu(e, t, n) {
    var r = !1, l = En, i = t.contextType;
    return typeof i == "object" && i !== null ? i = Ot(i) : (l = kt(t) ? Xn : ct.current, r = t.contextTypes, i = (r = r != null) ? kr(e, l) : En), t = new t(n, i), e.memoizedState = t.state !== null && t.state !== void 0 ? t.state : null, t.updater = ui, e.stateNode = t, t._reactInternals = e, r && (e = e.stateNode, e.__reactInternalMemoizedUnmaskedChildContext = l, e.__reactInternalMemoizedMaskedChildContext = i), t;
  }
  function ku(e, t, n, r) {
    e = t.state, typeof t.componentWillReceiveProps == "function" && t.componentWillReceiveProps(n, r), typeof t.UNSAFE_componentWillReceiveProps == "function" && t.UNSAFE_componentWillReceiveProps(n, r), t.state !== e && ui.enqueueReplaceState(t, t.state, null);
  }
  function Fo(e, t, n, r) {
    var l = e.stateNode;
    l.props = n, l.state = e.memoizedState, l.refs = {}, Co(e);
    var i = t.contextType;
    typeof i == "object" && i !== null ? l.context = Ot(i) : (i = kt(t) ? Xn : ct.current, l.context = kr(e, i)), l.state = e.memoizedState, i = t.getDerivedStateFromProps, typeof i == "function" && (Ao(e, t, i, n), l.state = e.memoizedState), typeof t.getDerivedStateFromProps == "function" || typeof l.getSnapshotBeforeUpdate == "function" || typeof l.UNSAFE_componentWillMount != "function" && typeof l.componentWillMount != "function" || (t = l.state, typeof l.componentWillMount == "function" && l.componentWillMount(), typeof l.UNSAFE_componentWillMount == "function" && l.UNSAFE_componentWillMount(), t !== l.state && ui.enqueueReplaceState(l, l.state, null), ni(e, n, l, r), l.state = e.memoizedState), typeof l.componentDidMount == "function" && (e.flags |= 4194308);
  }
  function zr(e, t) {
    try {
      var n = "", r = t;
      do
        n += L(r), r = r.return;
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
  function Nu(e) {
    do {
      var t;
      if ((t = e.tag === 13) && (t = e.memoizedState, t = t !== null ? t.dehydrated !== null : !0), t) return e;
      e = e.return;
    } while (e !== null);
    return null;
  }
  function ju(e, t, n, r, l) {
    return (e.mode & 1) === 0 ? (e === t ? e.flags |= 65536 : (e.flags |= 128, n.flags |= 131072, n.flags &= -52805, n.tag === 1 && (n.alternate === null ? n.tag = 17 : (t = pn(-1, 1), t.tag = 2, Tn(n, t, 1))), n.lanes |= 1), e) : (e.flags |= 65536, e.lanes = l, e);
  }
  var mf = ve.ReactCurrentOwner, wt = !1;
  function ht(e, t, n, r) {
    t.child = e === null ? Bs(t, null, n, r) : Nr(t, e.child, n, r);
  }
  function Cu(e, t, n, r, l) {
    n = n.render;
    var i = t.ref;
    return Cr(t, l), r = Ro(e, t, n, r, i, l), n = Do(), e !== null && !wt ? (t.updateQueue = e.updateQueue, t.flags &= -2053, e.lanes &= ~l, mn(e, t, l)) : (Oe && n && go(t), t.flags |= 1, ht(e, t, r, l), t.child);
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
      if (Gr(i, r) && e.ref === t.ref) if (wt = !1, t.pendingProps = r = i, (e.lanes & l) !== 0) (e.flags & 131072) !== 0 && (wt = !0);
      else return t.lanes = e.lanes, mn(e, t, l);
    }
    return Vo(e, t, n, r, l);
  }
  function Mu(e, t, n) {
    var r = t.pendingProps, l = r.children, i = e !== null ? e.memoizedState : null;
    if (r.mode === "hidden") if ((t.mode & 1) === 0) t.memoizedState = { baseLanes: 0, cachePool: null, transitions: null }, Re(Tr, Tt), Tt |= n;
    else {
      if ((n & 1073741824) === 0) return e = i !== null ? i.baseLanes | n : n, t.lanes = t.childLanes = 1073741824, t.memoizedState = { baseLanes: e, cachePool: null, transitions: null }, t.updateQueue = null, Re(Tr, Tt), Tt |= e, null;
      t.memoizedState = { baseLanes: 0, cachePool: null, transitions: null }, r = i !== null ? i.baseLanes : n, Re(Tr, Tt), Tt |= r;
    }
    else i !== null ? (r = i.baseLanes | n, t.memoizedState = null) : r = n, Re(Tr, Tt), Tt |= r;
    return ht(e, t, l, n), t.child;
  }
  function Tu(e, t) {
    var n = t.ref;
    (e === null && n !== null || e !== null && e.ref !== n) && (t.flags |= 512, t.flags |= 2097152);
  }
  function Vo(e, t, n, r, l) {
    var i = kt(n) ? Xn : ct.current;
    return i = kr(t, i), Cr(t, l), n = Ro(e, t, n, r, i, l), r = Do(), e !== null && !wt ? (t.updateQueue = e.updateQueue, t.flags &= -2053, e.lanes &= ~l, mn(e, t, l)) : (Oe && r && go(t), t.flags |= 1, ht(e, t, n, l), t.child);
  }
  function Pu(e, t, n, r, l) {
    if (kt(n)) {
      var i = !0;
      Gl(t);
    } else i = !1;
    if (Cr(t, l), t.stateNode === null) di(e, t), yu(t, n, r), Fo(t, n, r, l), r = !0;
    else if (e === null) {
      var a = t.stateNode, d = t.memoizedProps;
      a.props = d;
      var p = a.context, b = n.contextType;
      typeof b == "object" && b !== null ? b = Ot(b) : (b = kt(n) ? Xn : ct.current, b = kr(t, b));
      var E = n.getDerivedStateFromProps, M = typeof E == "function" || typeof a.getSnapshotBeforeUpdate == "function";
      M || typeof a.UNSAFE_componentWillReceiveProps != "function" && typeof a.componentWillReceiveProps != "function" || (d !== r || p !== b) && ku(t, a, r, b), Mn = !1;
      var C = t.memoizedState;
      a.state = C, ni(t, r, a, l), p = t.memoizedState, d !== r || C !== p || yt.current || Mn ? (typeof E == "function" && (Ao(t, n, E, r), p = t.memoizedState), (d = Mn || xu(t, n, d, r, C, p, b)) ? (M || typeof a.UNSAFE_componentWillMount != "function" && typeof a.componentWillMount != "function" || (typeof a.componentWillMount == "function" && a.componentWillMount(), typeof a.UNSAFE_componentWillMount == "function" && a.UNSAFE_componentWillMount()), typeof a.componentDidMount == "function" && (t.flags |= 4194308)) : (typeof a.componentDidMount == "function" && (t.flags |= 4194308), t.memoizedProps = r, t.memoizedState = p), a.props = r, a.state = p, a.context = b, r = d) : (typeof a.componentDidMount == "function" && (t.flags |= 4194308), r = !1);
    } else {
      a = t.stateNode, Gs(e, t), d = t.memoizedProps, b = t.type === t.elementType ? d : Wt(t.type, d), a.props = b, M = t.pendingProps, C = a.context, p = n.contextType, typeof p == "object" && p !== null ? p = Ot(p) : (p = kt(n) ? Xn : ct.current, p = kr(t, p));
      var Q = n.getDerivedStateFromProps;
      (E = typeof Q == "function" || typeof a.getSnapshotBeforeUpdate == "function") || typeof a.UNSAFE_componentWillReceiveProps != "function" && typeof a.componentWillReceiveProps != "function" || (d !== M || C !== p) && ku(t, a, r, p), Mn = !1, C = t.memoizedState, a.state = C, ni(t, r, a, l);
      var J = t.memoizedState;
      d !== M || C !== J || yt.current || Mn ? (typeof Q == "function" && (Ao(t, n, Q, r), J = t.memoizedState), (b = Mn || xu(t, n, b, r, C, J, p) || !1) ? (E || typeof a.UNSAFE_componentWillUpdate != "function" && typeof a.componentWillUpdate != "function" || (typeof a.componentWillUpdate == "function" && a.componentWillUpdate(r, J, p), typeof a.UNSAFE_componentWillUpdate == "function" && a.UNSAFE_componentWillUpdate(r, J, p)), typeof a.componentDidUpdate == "function" && (t.flags |= 4), typeof a.getSnapshotBeforeUpdate == "function" && (t.flags |= 1024)) : (typeof a.componentDidUpdate != "function" || d === e.memoizedProps && C === e.memoizedState || (t.flags |= 4), typeof a.getSnapshotBeforeUpdate != "function" || d === e.memoizedProps && C === e.memoizedState || (t.flags |= 1024), t.memoizedProps = r, t.memoizedState = J), a.props = r, a.state = J, a.context = p, r = b) : (typeof a.componentDidUpdate != "function" || d === e.memoizedProps && C === e.memoizedState || (t.flags |= 4), typeof a.getSnapshotBeforeUpdate != "function" || d === e.memoizedProps && C === e.memoizedState || (t.flags |= 1024), r = !1);
    }
    return Wo(e, t, n, r, i, l);
  }
  function Wo(e, t, n, r, l, i) {
    Tu(e, t);
    var a = (t.flags & 128) !== 0;
    if (!r && !a) return l && $s(t, n, !1), mn(e, t, i);
    r = t.stateNode, mf.current = t;
    var d = a && typeof n.getDerivedStateFromError != "function" ? null : r.render();
    return t.flags |= 1, e !== null && a ? (t.child = Nr(t, e.child, null, i), t.child = Nr(t, null, d, i)) : ht(e, t, d, i), t.memoizedState = r.state, l && $s(t, n, !0), t.child;
  }
  function _u(e) {
    var t = e.stateNode;
    t.pendingContext ? Ds(e, t.pendingContext, t.pendingContext !== t.context) : t.context && Ds(e, t.context, !1), Eo(e, t.containerInfo);
  }
  function Ru(e, t, n, r, l) {
    return Sr(), ko(l), t.flags |= 256, ht(e, t, n, r), t.child;
  }
  var Bo = { dehydrated: null, treeContext: null, retryLane: 0 };
  function Qo(e) {
    return { baseLanes: e, cachePool: null, transitions: null };
  }
  function Du(e, t, n) {
    var r = t.pendingProps, l = Ae.current, i = !1, a = (t.flags & 128) !== 0, d;
    if ((d = a) || (d = e !== null && e.memoizedState === null ? !1 : (l & 2) !== 0), d ? (i = !0, t.flags &= -129) : (e === null || e.memoizedState !== null) && (l |= 1), Re(Ae, l & 1), e === null)
      return yo(t), e = t.memoizedState, e !== null && (e = e.dehydrated, e !== null) ? ((t.mode & 1) === 0 ? t.lanes = 1 : e.data === "$!" ? t.lanes = 8 : t.lanes = 1073741824, null) : (a = r.children, e = r.fallback, i ? (r = t.mode, i = t.child, a = { mode: "hidden", children: a }, (r & 1) === 0 && i !== null ? (i.childLanes = 0, i.pendingProps = a) : i = Si(a, r, 0, null), e = ir(e, r, n, null), i.return = t, e.return = t, i.sibling = e, t.child = i, t.child.memoizedState = Qo(n), t.memoizedState = Bo, e) : Go(t, a));
    if (l = e.memoizedState, l !== null && (d = l.dehydrated, d !== null)) return hf(e, t, a, r, d, l, n);
    if (i) {
      i = r.fallback, a = t.mode, l = e.child, d = l.sibling;
      var p = { mode: "hidden", children: r.children };
      return (a & 1) === 0 && t.child !== l ? (r = t.child, r.childLanes = 0, r.pendingProps = p, t.deletions = null) : (r = $n(l, p), r.subtreeFlags = l.subtreeFlags & 14680064), d !== null ? i = $n(d, i) : (i = ir(i, a, n, null), i.flags |= 2), i.return = t, r.return = t, r.sibling = i, t.child = r, r = i, i = t.child, a = e.child.memoizedState, a = a === null ? Qo(n) : { baseLanes: a.baseLanes | n, cachePool: null, transitions: a.transitions }, i.memoizedState = a, i.childLanes = e.childLanes & ~n, t.memoizedState = Bo, r;
    }
    return i = e.child, e = i.sibling, r = $n(i, { mode: "visible", children: r.children }), (t.mode & 1) === 0 && (r.lanes = n), r.return = t, r.sibling = null, e !== null && (n = t.deletions, n === null ? (t.deletions = [e], t.flags |= 16) : n.push(e)), t.child = r, t.memoizedState = null, r;
  }
  function Go(e, t) {
    return t = Si({ mode: "visible", children: t }, e.mode, 0, null), t.return = e, e.child = t;
  }
  function ci(e, t, n, r) {
    return r !== null && ko(r), Nr(t, e.child, null, n), e = Go(t, t.pendingProps.children), e.flags |= 2, t.memoizedState = null, e;
  }
  function hf(e, t, n, r, l, i, a) {
    if (n)
      return t.flags & 256 ? (t.flags &= -257, r = Uo(Error(u(422))), ci(e, t, a, r)) : t.memoizedState !== null ? (t.child = e.child, t.flags |= 128, null) : (i = r.fallback, l = t.mode, r = Si({ mode: "visible", children: r.children }, l, 0, null), i = ir(i, l, a, null), i.flags |= 2, r.return = t, i.return = t, r.sibling = i, t.child = r, (t.mode & 1) !== 0 && Nr(t, e.child, null, a), t.child.memoizedState = Qo(a), t.memoizedState = Bo, i);
    if ((t.mode & 1) === 0) return ci(e, t, a, null);
    if (l.data === "$!") {
      if (r = l.nextSibling && l.nextSibling.dataset, r) var d = r.dgst;
      return r = d, i = Error(u(419)), r = Uo(i, r, void 0), ci(e, t, a, r);
    }
    if (d = (a & e.childLanes) !== 0, wt || d) {
      if (r = it, r !== null) {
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
        l = (l & (r.suspendedLanes | a)) !== 0 ? 0 : l, l !== 0 && l !== i.retryLane && (i.retryLane = l, fn(e, l), Gt(r, e, l, -1));
      }
      return ua(), r = Uo(Error(u(421))), ci(e, t, a, r);
    }
    return l.data === "$?" ? (t.flags |= 128, t.child = e.child, t = zf.bind(null, e), l._reactRetry = t, null) : (e = i.treeContext, Mt = jn(l.nextSibling), zt = t, Oe = !0, Vt = null, e !== null && (Lt[$t++] = cn, Lt[$t++] = dn, Lt[$t++] = Yn, cn = e.id, dn = e.overflow, Yn = t), t = Go(t, r.children), t.flags |= 4096, t);
  }
  function Lu(e, t, n) {
    e.lanes |= t;
    var r = e.alternate;
    r !== null && (r.lanes |= t), No(e.return, t, n);
  }
  function Zo(e, t, n, r, l) {
    var i = e.memoizedState;
    i === null ? e.memoizedState = { isBackwards: t, rendering: null, renderingStartTime: 0, last: r, tail: n, tailMode: l } : (i.isBackwards = t, i.rendering = null, i.renderingStartTime = 0, i.last = r, i.tail = n, i.tailMode = l);
  }
  function $u(e, t, n) {
    var r = t.pendingProps, l = r.revealOrder, i = r.tail;
    if (ht(e, t, r.children, n), r = Ae.current, (r & 2) !== 0) r = r & 1 | 2, t.flags |= 128;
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
    if (Re(Ae, r), (t.mode & 1) === 0) t.memoizedState = null;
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
    if (e !== null && (t.dependencies = e.dependencies), tr |= t.lanes, (n & t.childLanes) === 0) return null;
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
        _u(t), Sr();
        break;
      case 5:
        Ys(t);
        break;
      case 1:
        kt(t.type) && Gl(t);
        break;
      case 4:
        Eo(t, t.stateNode.containerInfo);
        break;
      case 10:
        var r = t.type._context, l = t.memoizedProps.value;
        Re(Jl, r._currentValue), r._currentValue = l;
        break;
      case 13:
        if (r = t.memoizedState, r !== null)
          return r.dehydrated !== null ? (Re(Ae, Ae.current & 1), t.flags |= 128, null) : (n & t.child.childLanes) !== 0 ? Du(e, t, n) : (Re(Ae, Ae.current & 1), e = mn(e, t, n), e !== null ? e.sibling : null);
        Re(Ae, Ae.current & 1);
        break;
      case 19:
        if (r = (n & t.childLanes) !== 0, (e.flags & 128) !== 0) {
          if (r) return $u(e, t, n);
          t.flags |= 128;
        }
        if (l = t.memoizedState, l !== null && (l.rendering = null, l.tail = null, l.lastEffect = null), Re(Ae, Ae.current), r) break;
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
      e = t.stateNode, Jn(en.current);
      var i = null;
      switch (n) {
        case "input":
          l = _t(e, l), r = _t(e, r), i = [];
          break;
        case "select":
          l = $({}, l, { value: void 0 }), r = $({}, r, { value: void 0 }), i = [];
          break;
        case "textarea":
          l = Ve(e, l), r = Ve(e, r), i = [];
          break;
        default:
          typeof l.onClick != "function" && typeof r.onClick == "function" && (e.onclick = Wl);
      }
      xe(n, r);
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
        else b === "dangerouslySetInnerHTML" ? (p = p ? p.__html : void 0, d = d ? d.__html : void 0, p != null && d !== p && (i = i || []).push(b, p)) : b === "children" ? typeof p != "string" && typeof p != "number" || (i = i || []).push(b, "" + p) : b !== "suppressContentEditableWarning" && b !== "suppressHydrationWarning" && (j.hasOwnProperty(b) ? (p != null && b === "onScroll" && Le("scroll", e), i || d === p || (i = [])) : (i = i || []).push(b, p));
      }
      n && (i = i || []).push("style", n);
      var b = i;
      (t.updateQueue = b) && (t.flags |= 4);
    }
  }, Au = function(e, t, n, r) {
    n !== r && (t.flags |= 4);
  };
  function sl(e, t) {
    if (!Oe) switch (e.tailMode) {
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
  function ft(e) {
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
        return ft(t), null;
      case 1:
        return kt(t.type) && Ql(), ft(t), null;
      case 3:
        return r = t.stateNode, Er(), $e(yt), $e(ct), To(), r.pendingContext && (r.context = r.pendingContext, r.pendingContext = null), (e === null || e.child === null) && (Kl(t) ? t.flags |= 4 : e === null || e.memoizedState.isDehydrated && (t.flags & 256) === 0 || (t.flags |= 1024, Vt !== null && (oa(Vt), Vt = null))), Xo(e, t), ft(t), null;
      case 5:
        zo(t);
        var l = Jn(rl.current);
        if (n = t.type, e !== null && t.stateNode != null) Iu(e, t, n, r, l), e.ref !== t.ref && (t.flags |= 512, t.flags |= 2097152);
        else {
          if (!r) {
            if (t.stateNode === null) throw Error(u(166));
            return ft(t), null;
          }
          if (e = Jn(en.current), Kl(t)) {
            r = t.stateNode, n = t.type;
            var i = t.memoizedProps;
            switch (r[Jt] = t, r[qr] = i, e = (t.mode & 1) !== 0, n) {
              case "dialog":
                Le("cancel", r), Le("close", r);
                break;
              case "iframe":
              case "object":
              case "embed":
                Le("load", r);
                break;
              case "video":
              case "audio":
                for (l = 0; l < Xr.length; l++) Le(Xr[l], r);
                break;
              case "source":
                Le("error", r);
                break;
              case "img":
              case "image":
              case "link":
                Le(
                  "error",
                  r
                ), Le("load", r);
                break;
              case "details":
                Le("toggle", r);
                break;
              case "input":
                Xt(r, i), Le("invalid", r);
                break;
              case "select":
                r._wrapperState = { wasMultiple: !!i.multiple }, Le("invalid", r);
                break;
              case "textarea":
                We(r, i), Le("invalid", r);
            }
            xe(n, i), l = null;
            for (var a in i) if (i.hasOwnProperty(a)) {
              var d = i[a];
              a === "children" ? typeof d == "string" ? r.textContent !== d && (i.suppressHydrationWarning !== !0 && Vl(r.textContent, d, e), l = ["children", d]) : typeof d == "number" && r.textContent !== "" + d && (i.suppressHydrationWarning !== !0 && Vl(
                r.textContent,
                d,
                e
              ), l = ["children", "" + d]) : j.hasOwnProperty(a) && d != null && a === "onScroll" && Le("scroll", r);
            }
            switch (n) {
              case "input":
                Ze(r), vt(r, i, !0);
                break;
              case "textarea":
                Ze(r), Hn(r);
                break;
              case "select":
              case "option":
                break;
              default:
                typeof i.onClick == "function" && (r.onclick = Wl);
            }
            r = l, t.updateQueue = r, r !== null && (t.flags |= 4);
          } else {
            a = l.nodeType === 9 ? l : l.ownerDocument, e === "http://www.w3.org/1999/xhtml" && (e = Vn(n)), e === "http://www.w3.org/1999/xhtml" ? n === "script" ? (e = a.createElement("div"), e.innerHTML = "<script><\/script>", e = e.removeChild(e.firstChild)) : typeof r.is == "string" ? e = a.createElement(n, { is: r.is }) : (e = a.createElement(n), n === "select" && (a = e, r.multiple ? a.multiple = !0 : r.size && (a.size = r.size))) : e = a.createElementNS(e, n), e[Jt] = t, e[qr] = r, Ou(e, t, !1, !1), t.stateNode = e;
            e: {
              switch (a = v(n, r), n) {
                case "dialog":
                  Le("cancel", e), Le("close", e), l = r;
                  break;
                case "iframe":
                case "object":
                case "embed":
                  Le("load", e), l = r;
                  break;
                case "video":
                case "audio":
                  for (l = 0; l < Xr.length; l++) Le(Xr[l], e);
                  l = r;
                  break;
                case "source":
                  Le("error", e), l = r;
                  break;
                case "img":
                case "image":
                case "link":
                  Le(
                    "error",
                    e
                  ), Le("load", e), l = r;
                  break;
                case "details":
                  Le("toggle", e), l = r;
                  break;
                case "input":
                  Xt(e, r), l = _t(e, r), Le("invalid", e);
                  break;
                case "option":
                  l = r;
                  break;
                case "select":
                  e._wrapperState = { wasMultiple: !!r.multiple }, l = $({}, r, { value: void 0 }), Le("invalid", e);
                  break;
                case "textarea":
                  We(e, r), l = Ve(e, r), Le("invalid", e);
                  break;
                default:
                  l = r;
              }
              xe(n, l), d = l;
              for (i in d) if (d.hasOwnProperty(i)) {
                var p = d[i];
                i === "style" ? Be(e, p) : i === "dangerouslySetInnerHTML" ? (p = p ? p.__html : void 0, p != null && ar(e, p)) : i === "children" ? typeof p == "string" ? (n !== "textarea" || p !== "") && mt(e, p) : typeof p == "number" && mt(e, "" + p) : i !== "suppressContentEditableWarning" && i !== "suppressHydrationWarning" && i !== "autoFocus" && (j.hasOwnProperty(i) ? p != null && i === "onScroll" && Le("scroll", e) : p != null && Ne(e, i, p, a));
              }
              switch (n) {
                case "input":
                  Ze(e), vt(e, r, !1);
                  break;
                case "textarea":
                  Ze(e), Hn(e);
                  break;
                case "option":
                  r.value != null && e.setAttribute("value", "" + ge(r.value));
                  break;
                case "select":
                  e.multiple = !!r.multiple, i = r.value, i != null ? ut(e, !!r.multiple, i, !1) : r.defaultValue != null && ut(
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
        return ft(t), null;
      case 6:
        if (e && t.stateNode != null) Au(e, t, e.memoizedProps, r);
        else {
          if (typeof r != "string" && t.stateNode === null) throw Error(u(166));
          if (n = Jn(rl.current), Jn(en.current), Kl(t)) {
            if (r = t.stateNode, n = t.memoizedProps, r[Jt] = t, (i = r.nodeValue !== n) && (e = zt, e !== null)) switch (e.tag) {
              case 3:
                Vl(r.nodeValue, n, (e.mode & 1) !== 0);
                break;
              case 5:
                e.memoizedProps.suppressHydrationWarning !== !0 && Vl(r.nodeValue, n, (e.mode & 1) !== 0);
            }
            i && (t.flags |= 4);
          } else r = (n.nodeType === 9 ? n : n.ownerDocument).createTextNode(r), r[Jt] = t, t.stateNode = r;
        }
        return ft(t), null;
      case 13:
        if ($e(Ae), r = t.memoizedState, e === null || e.memoizedState !== null && e.memoizedState.dehydrated !== null) {
          if (Oe && Mt !== null && (t.mode & 1) !== 0 && (t.flags & 128) === 0) Hs(), Sr(), t.flags |= 98560, i = !1;
          else if (i = Kl(t), r !== null && r.dehydrated !== null) {
            if (e === null) {
              if (!i) throw Error(u(318));
              if (i = t.memoizedState, i = i !== null ? i.dehydrated : null, !i) throw Error(u(317));
              i[Jt] = t;
            } else Sr(), (t.flags & 128) === 0 && (t.memoizedState = null), t.flags |= 4;
            ft(t), i = !1;
          } else Vt !== null && (oa(Vt), Vt = null), i = !0;
          if (!i) return t.flags & 65536 ? t : null;
        }
        return (t.flags & 128) !== 0 ? (t.lanes = n, t) : (r = r !== null, r !== (e !== null && e.memoizedState !== null) && r && (t.child.flags |= 8192, (t.mode & 1) !== 0 && (e === null || (Ae.current & 1) !== 0 ? tt === 0 && (tt = 3) : ua())), t.updateQueue !== null && (t.flags |= 4), ft(t), null);
      case 4:
        return Er(), Xo(e, t), e === null && Yr(t.stateNode.containerInfo), ft(t), null;
      case 10:
        return So(t.type._context), ft(t), null;
      case 17:
        return kt(t.type) && Ql(), ft(t), null;
      case 19:
        if ($e(Ae), i = t.memoizedState, i === null) return ft(t), null;
        if (r = (t.flags & 128) !== 0, a = i.rendering, a === null) if (r) sl(i, !1);
        else {
          if (tt !== 0 || e !== null && (e.flags & 128) !== 0) for (e = t.child; e !== null; ) {
            if (a = ri(e), a !== null) {
              for (t.flags |= 128, sl(i, !1), r = a.updateQueue, r !== null && (t.updateQueue = r, t.flags |= 4), t.subtreeFlags = 0, r = n, n = t.child; n !== null; ) i = n, e = r, i.flags &= 14680066, a = i.alternate, a === null ? (i.childLanes = 0, i.lanes = e, i.child = null, i.subtreeFlags = 0, i.memoizedProps = null, i.memoizedState = null, i.updateQueue = null, i.dependencies = null, i.stateNode = null) : (i.childLanes = a.childLanes, i.lanes = a.lanes, i.child = a.child, i.subtreeFlags = 0, i.deletions = null, i.memoizedProps = a.memoizedProps, i.memoizedState = a.memoizedState, i.updateQueue = a.updateQueue, i.type = a.type, e = a.dependencies, i.dependencies = e === null ? null : { lanes: e.lanes, firstContext: e.firstContext }), n = n.sibling;
              return Re(Ae, Ae.current & 1 | 2), t.child;
            }
            e = e.sibling;
          }
          i.tail !== null && Qe() > Pr && (t.flags |= 128, r = !0, sl(i, !1), t.lanes = 4194304);
        }
        else {
          if (!r) if (e = ri(a), e !== null) {
            if (t.flags |= 128, r = !0, n = e.updateQueue, n !== null && (t.updateQueue = n, t.flags |= 4), sl(i, !0), i.tail === null && i.tailMode === "hidden" && !a.alternate && !Oe) return ft(t), null;
          } else 2 * Qe() - i.renderingStartTime > Pr && n !== 1073741824 && (t.flags |= 128, r = !0, sl(i, !1), t.lanes = 4194304);
          i.isBackwards ? (a.sibling = t.child, t.child = a) : (n = i.last, n !== null ? n.sibling = a : t.child = a, i.last = a);
        }
        return i.tail !== null ? (t = i.tail, i.rendering = t, i.tail = t.sibling, i.renderingStartTime = Qe(), t.sibling = null, n = Ae.current, Re(Ae, r ? n & 1 | 2 : n & 1), t) : (ft(t), null);
      case 22:
      case 23:
        return sa(), r = t.memoizedState !== null, e !== null && e.memoizedState !== null !== r && (t.flags |= 8192), r && (t.mode & 1) !== 0 ? (Tt & 1073741824) !== 0 && (ft(t), t.subtreeFlags & 6 && (t.flags |= 8192)) : ft(t), null;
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
        return kt(t.type) && Ql(), e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
      case 3:
        return Er(), $e(yt), $e(ct), To(), e = t.flags, (e & 65536) !== 0 && (e & 128) === 0 ? (t.flags = e & -65537 | 128, t) : null;
      case 5:
        return zo(t), null;
      case 13:
        if ($e(Ae), e = t.memoizedState, e !== null && e.dehydrated !== null) {
          if (t.alternate === null) throw Error(u(340));
          Sr();
        }
        return e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
      case 19:
        return $e(Ae), null;
      case 4:
        return Er(), null;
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
  var fi = !1, pt = !1, yf = typeof WeakSet == "function" ? WeakSet : Set, Y = null;
  function Mr(e, t) {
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
          var a = 0, d = -1, p = -1, b = 0, E = 0, M = e, C = null;
          t: for (; ; ) {
            for (var Q; M !== n || l !== 0 && M.nodeType !== 3 || (d = a + l), M !== i || r !== 0 && M.nodeType !== 3 || (p = a + r), M.nodeType === 3 && (a += M.nodeValue.length), (Q = M.firstChild) !== null; )
              C = M, M = Q;
            for (; ; ) {
              if (M === e) break t;
              if (C === n && ++b === l && (d = a), C === i && ++E === r && (p = a), (Q = M.nextSibling) !== null) break;
              M = C, C = M.parentNode;
            }
            M = Q;
          }
          n = d === -1 || p === -1 ? null : { start: d, end: p };
        } else n = null;
      }
      n = n || { start: 0, end: 0 };
    } else n = null;
    for (so = { focusedElem: e, selectionRange: n }, _l = !1, Y = t; Y !== null; ) if (t = Y, e = t.child, (t.subtreeFlags & 1028) !== 0 && e !== null) e.return = t, Y = e;
    else for (; Y !== null; ) {
      t = Y;
      try {
        var J = t.alternate;
        if ((t.flags & 1024) !== 0) switch (t.tag) {
          case 0:
          case 11:
          case 15:
            break;
          case 1:
            if (J !== null) {
              var te = J.memoizedProps, Ge = J.memoizedState, x = t.stateNode, h = x.getSnapshotBeforeUpdate(t.elementType === t.type ? te : Wt(t.type, te), Ge);
              x.__reactInternalSnapshotBeforeUpdate = h;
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
      } catch (D) {
        He(t, t.return, D);
      }
      if (e = t.sibling, e !== null) {
        e.return = t.return, Y = e;
        break;
      }
      Y = t.return;
    }
    return J = Fu, Fu = !1, J;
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
    t !== null && (e.alternate = null, Uu(t)), e.child = null, e.deletions = null, e.sibling = null, e.tag === 5 && (t = e.stateNode, t !== null && (delete t[Jt], delete t[qr], delete t[po], delete t[tf], delete t[nf])), e.stateNode = null, e.return = null, e.dependencies = null, e.memoizedProps = null, e.memoizedState = null, e.pendingProps = null, e.stateNode = null, e.updateQueue = null;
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
  var at = null, Bt = !1;
  function Pn(e, t, n) {
    for (n = n.child; n !== null; ) Wu(e, t, n), n = n.sibling;
  }
  function Wu(e, t, n) {
    if (qt && typeof qt.onCommitFiberUnmount == "function") try {
      qt.onCommitFiberUnmount(Cl, n);
    } catch {
    }
    switch (n.tag) {
      case 5:
        pt || Mr(n, t);
      case 6:
        var r = at, l = Bt;
        at = null, Pn(e, t, n), at = r, Bt = l, at !== null && (Bt ? (e = at, n = n.stateNode, e.nodeType === 8 ? e.parentNode.removeChild(n) : e.removeChild(n)) : at.removeChild(n.stateNode));
        break;
      case 18:
        at !== null && (Bt ? (e = at, n = n.stateNode, e.nodeType === 8 ? fo(e.parentNode, n) : e.nodeType === 1 && fo(e, n), Ur(e)) : fo(at, n.stateNode));
        break;
      case 4:
        r = at, l = Bt, at = n.stateNode.containerInfo, Bt = !0, Pn(e, t, n), at = r, Bt = l;
        break;
      case 0:
      case 11:
      case 14:
      case 15:
        if (!pt && (r = n.updateQueue, r !== null && (r = r.lastEffect, r !== null))) {
          l = r = r.next;
          do {
            var i = l, a = i.destroy;
            i = i.tag, a !== void 0 && ((i & 2) !== 0 || (i & 4) !== 0) && Yo(n, t, a), l = l.next;
          } while (l !== r);
        }
        Pn(e, t, n);
        break;
      case 1:
        if (!pt && (Mr(n, t), r = n.stateNode, typeof r.componentWillUnmount == "function")) try {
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
        n.mode & 1 ? (pt = (r = pt) || n.memoizedState !== null, Pn(e, t, n), pt = r) : Pn(e, t, n);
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
  function Qt(e, t) {
    var n = t.deletions;
    if (n !== null) for (var r = 0; r < n.length; r++) {
      var l = n[r];
      try {
        var i = e, a = t, d = a;
        e: for (; d !== null; ) {
          switch (d.tag) {
            case 5:
              at = d.stateNode, Bt = !1;
              break e;
            case 3:
              at = d.stateNode.containerInfo, Bt = !0;
              break e;
            case 4:
              at = d.stateNode.containerInfo, Bt = !0;
              break e;
          }
          d = d.return;
        }
        if (at === null) throw Error(u(160));
        Wu(i, a, l), at = null, Bt = !1;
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
        if (Qt(t, e), nn(e), r & 4) {
          try {
            ul(3, e, e.return), pi(3, e);
          } catch (te) {
            He(e, e.return, te);
          }
          try {
            ul(5, e, e.return);
          } catch (te) {
            He(e, e.return, te);
          }
        }
        break;
      case 1:
        Qt(t, e), nn(e), r & 512 && n !== null && Mr(n, n.return);
        break;
      case 5:
        if (Qt(t, e), nn(e), r & 512 && n !== null && Mr(n, n.return), e.flags & 32) {
          var l = e.stateNode;
          try {
            mt(l, "");
          } catch (te) {
            He(e, e.return, te);
          }
        }
        if (r & 4 && (l = e.stateNode, l != null)) {
          var i = e.memoizedProps, a = n !== null ? n.memoizedProps : i, d = e.type, p = e.updateQueue;
          if (e.updateQueue = null, p !== null) try {
            d === "input" && i.type === "radio" && i.name != null && Xe(l, i), v(d, a);
            var b = v(d, i);
            for (a = 0; a < p.length; a += 2) {
              var E = p[a], M = p[a + 1];
              E === "style" ? Be(l, M) : E === "dangerouslySetInnerHTML" ? ar(l, M) : E === "children" ? mt(l, M) : Ne(l, E, M, b);
            }
            switch (d) {
              case "input":
                on(l, i);
                break;
              case "textarea":
                Un(l, i);
                break;
              case "select":
                var C = l._wrapperState.wasMultiple;
                l._wrapperState.wasMultiple = !!i.multiple;
                var Q = i.value;
                Q != null ? ut(l, !!i.multiple, Q, !1) : C !== !!i.multiple && (i.defaultValue != null ? ut(
                  l,
                  !!i.multiple,
                  i.defaultValue,
                  !0
                ) : ut(l, !!i.multiple, i.multiple ? [] : "", !1));
            }
            l[qr] = i;
          } catch (te) {
            He(e, e.return, te);
          }
        }
        break;
      case 6:
        if (Qt(t, e), nn(e), r & 4) {
          if (e.stateNode === null) throw Error(u(162));
          l = e.stateNode, i = e.memoizedProps;
          try {
            l.nodeValue = i;
          } catch (te) {
            He(e, e.return, te);
          }
        }
        break;
      case 3:
        if (Qt(t, e), nn(e), r & 4 && n !== null && n.memoizedState.isDehydrated) try {
          Ur(t.containerInfo);
        } catch (te) {
          He(e, e.return, te);
        }
        break;
      case 4:
        Qt(t, e), nn(e);
        break;
      case 13:
        Qt(t, e), nn(e), l = e.child, l.flags & 8192 && (i = l.memoizedState !== null, l.stateNode.isHidden = i, !i || l.alternate !== null && l.alternate.memoizedState !== null || (na = Qe())), r & 4 && Bu(e);
        break;
      case 22:
        if (E = n !== null && n.memoizedState !== null, e.mode & 1 ? (pt = (b = pt) || E, Qt(t, e), pt = b) : Qt(t, e), nn(e), r & 8192) {
          if (b = e.memoizedState !== null, (e.stateNode.isHidden = b) && !E && (e.mode & 1) !== 0) for (Y = e, E = e.child; E !== null; ) {
            for (M = Y = E; Y !== null; ) {
              switch (C = Y, Q = C.child, C.tag) {
                case 0:
                case 11:
                case 14:
                case 15:
                  ul(4, C, C.return);
                  break;
                case 1:
                  Mr(C, C.return);
                  var J = C.stateNode;
                  if (typeof J.componentWillUnmount == "function") {
                    r = C, n = C.return;
                    try {
                      t = r, J.props = t.memoizedProps, J.state = t.memoizedState, J.componentWillUnmount();
                    } catch (te) {
                      He(r, n, te);
                    }
                  }
                  break;
                case 5:
                  Mr(C, C.return);
                  break;
                case 22:
                  if (C.memoizedState !== null) {
                    Xu(M);
                    continue;
                  }
              }
              Q !== null ? (Q.return = C, Y = Q) : Xu(M);
            }
            E = E.sibling;
          }
          e: for (E = null, M = e; ; ) {
            if (M.tag === 5) {
              if (E === null) {
                E = M;
                try {
                  l = M.stateNode, b ? (i = l.style, typeof i.setProperty == "function" ? i.setProperty("display", "none", "important") : i.display = "none") : (d = M.stateNode, p = M.memoizedProps.style, a = p != null && p.hasOwnProperty("display") ? p.display : null, d.style.display = xt("display", a));
                } catch (te) {
                  He(e, e.return, te);
                }
              }
            } else if (M.tag === 6) {
              if (E === null) try {
                M.stateNode.nodeValue = b ? "" : M.memoizedProps;
              } catch (te) {
                He(e, e.return, te);
              }
            } else if ((M.tag !== 22 && M.tag !== 23 || M.memoizedState === null || M === e) && M.child !== null) {
              M.child.return = M, M = M.child;
              continue;
            }
            if (M === e) break e;
            for (; M.sibling === null; ) {
              if (M.return === null || M.return === e) break e;
              E === M && (E = null), M = M.return;
            }
            E === M && (E = null), M.sibling.return = M.return, M = M.sibling;
          }
        }
        break;
      case 19:
        Qt(t, e), nn(e), r & 4 && Bu(e);
        break;
      case 21:
        break;
      default:
        Qt(
          t,
          e
        ), nn(e);
    }
  }
  function nn(e) {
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
            r.flags & 32 && (mt(l, ""), r.flags &= -33);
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
    Y = e, Gu(e);
  }
  function Gu(e, t, n) {
    for (var r = (e.mode & 1) !== 0; Y !== null; ) {
      var l = Y, i = l.child;
      if (l.tag === 22 && r) {
        var a = l.memoizedState !== null || fi;
        if (!a) {
          var d = l.alternate, p = d !== null && d.memoizedState !== null || pt;
          d = fi;
          var b = pt;
          if (fi = a, (pt = p) && !b) for (Y = l; Y !== null; ) a = Y, p = a.child, a.tag === 22 && a.memoizedState !== null ? Yu(l) : p !== null ? (p.return = a, Y = p) : Yu(l);
          for (; i !== null; ) Y = i, Gu(i), i = i.sibling;
          Y = l, fi = d, pt = b;
        }
        Zu(e);
      } else (l.subtreeFlags & 8772) !== 0 && i !== null ? (i.return = l, Y = i) : Zu(e);
    }
  }
  function Zu(e) {
    for (; Y !== null; ) {
      var t = Y;
      if ((t.flags & 8772) !== 0) {
        var n = t.alternate;
        try {
          if ((t.flags & 8772) !== 0) switch (t.tag) {
            case 0:
            case 11:
            case 15:
              pt || pi(5, t);
              break;
            case 1:
              var r = t.stateNode;
              if (t.flags & 4 && !pt) if (n === null) r.componentDidMount();
              else {
                var l = t.elementType === t.type ? n.memoizedProps : Wt(t.type, n.memoizedProps);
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
                  var E = b.memoizedState;
                  if (E !== null) {
                    var M = E.dehydrated;
                    M !== null && Ur(M);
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
          pt || t.flags & 512 && Ko(t);
        } catch (C) {
          He(t, t.return, C);
        }
      }
      if (t === e) {
        Y = null;
        break;
      }
      if (n = t.sibling, n !== null) {
        n.return = t.return, Y = n;
        break;
      }
      Y = t.return;
    }
  }
  function Xu(e) {
    for (; Y !== null; ) {
      var t = Y;
      if (t === e) {
        Y = null;
        break;
      }
      var n = t.sibling;
      if (n !== null) {
        n.return = t.return, Y = n;
        break;
      }
      Y = t.return;
    }
  }
  function Yu(e) {
    for (; Y !== null; ) {
      var t = Y;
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
        Y = null;
        break;
      }
      var d = t.sibling;
      if (d !== null) {
        d.return = t.return, Y = d;
        break;
      }
      Y = t.return;
    }
  }
  var bf = Math.ceil, mi = ve.ReactCurrentDispatcher, ea = ve.ReactCurrentOwner, At = ve.ReactCurrentBatchConfig, Ce = 0, it = null, Ke = null, st = 0, Tt = 0, Tr = Cn(0), tt = 0, cl = null, tr = 0, hi = 0, ta = 0, dl = null, bt = null, na = 0, Pr = 1 / 0, hn = null, gi = !1, ra = null, _n = null, vi = !1, Rn = null, xi = 0, fl = 0, la = null, yi = -1, ki = 0;
  function gt() {
    return (Ce & 6) !== 0 ? Qe() : yi !== -1 ? yi : yi = Qe();
  }
  function Dn(e) {
    return (e.mode & 1) === 0 ? 1 : (Ce & 2) !== 0 && st !== 0 ? st & -st : lf.transition !== null ? (ki === 0 && (ki = Va()), ki) : (e = Pe, e !== 0 || (e = window.event, e = e === void 0 ? 16 : qa(e.type)), e);
  }
  function Gt(e, t, n, r) {
    if (50 < fl) throw fl = 0, la = null, Error(u(185));
    $r(e, n, r), ((Ce & 2) === 0 || e !== it) && (e === it && ((Ce & 2) === 0 && (hi |= n), tt === 4 && Ln(e, st)), St(e, r), n === 1 && Ce === 0 && (t.mode & 1) === 0 && (Pr = Qe() + 500, Zl && zn()));
  }
  function St(e, t) {
    var n = e.callbackNode;
    ld(e, t);
    var r = Ml(e, e === it ? st : 0);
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
            n = jl;
            break;
          case 536870912:
            n = Ha;
            break;
          default:
            n = jl;
        }
        n = oc(n, Ku.bind(null, e));
      }
      e.callbackPriority = t, e.callbackNode = n;
    }
  }
  function Ku(e, t) {
    if (yi = -1, ki = 0, (Ce & 6) !== 0) throw Error(u(327));
    var n = e.callbackNode;
    if (_r() && e.callbackNode !== n) return null;
    var r = Ml(e, e === it ? st : 0);
    if (r === 0) return null;
    if ((r & 30) !== 0 || (r & e.expiredLanes) !== 0 || t) t = wi(e, r);
    else {
      t = r;
      var l = Ce;
      Ce |= 2;
      var i = ec();
      (it !== e || st !== t) && (hn = null, Pr = Qe() + 500, rr(e, t));
      do
        try {
          jf();
          break;
        } catch (d) {
          Ju(e, d);
        }
      while (!0);
      bo(), mi.current = i, Ce = l, Ke !== null ? t = 0 : (it = null, st = 0, t = tt);
    }
    if (t !== 0) {
      if (t === 2 && (l = Oi(e), l !== 0 && (r = l, t = ia(e, l))), t === 1) throw n = cl, rr(e, 0), Ln(e, r), St(e, Qe()), n;
      if (t === 6) Ln(e, r);
      else {
        if (l = e.current.alternate, (r & 30) === 0 && !Sf(l) && (t = wi(e, r), t === 2 && (i = Oi(e), i !== 0 && (r = i, t = ia(e, i))), t === 1)) throw n = cl, rr(e, 0), Ln(e, r), St(e, Qe()), n;
        switch (e.finishedWork = l, e.finishedLanes = r, t) {
          case 0:
          case 1:
            throw Error(u(345));
          case 2:
            lr(e, bt, hn);
            break;
          case 3:
            if (Ln(e, r), (r & 130023424) === r && (t = na + 500 - Qe(), 10 < t)) {
              if (Ml(e, 0) !== 0) break;
              if (l = e.suspendedLanes, (l & r) !== r) {
                gt(), e.pingedLanes |= e.suspendedLanes & l;
                break;
              }
              e.timeoutHandle = co(lr.bind(null, e, bt, hn), t);
              break;
            }
            lr(e, bt, hn);
            break;
          case 4:
            if (Ln(e, r), (r & 4194240) === r) break;
            for (t = e.eventTimes, l = -1; 0 < r; ) {
              var a = 31 - Ut(r);
              i = 1 << a, a = t[a], a > l && (l = a), r &= ~i;
            }
            if (r = l, r = Qe() - r, r = (120 > r ? 120 : 480 > r ? 480 : 1080 > r ? 1080 : 1920 > r ? 1920 : 3e3 > r ? 3e3 : 4320 > r ? 4320 : 1960 * bf(r / 1960)) - r, 10 < r) {
              e.timeoutHandle = co(lr.bind(null, e, bt, hn), r);
              break;
            }
            lr(e, bt, hn);
            break;
          case 5:
            lr(e, bt, hn);
            break;
          default:
            throw Error(u(329));
        }
      }
    }
    return St(e, Qe()), e.callbackNode === n ? Ku.bind(null, e) : null;
  }
  function ia(e, t) {
    var n = dl;
    return e.current.memoizedState.isDehydrated && (rr(e, t).flags |= 256), e = wi(e, t), e !== 2 && (t = bt, bt = n, t !== null && oa(t)), e;
  }
  function oa(e) {
    bt === null ? bt = e : bt.push.apply(bt, e);
  }
  function Sf(e) {
    for (var t = e; ; ) {
      if (t.flags & 16384) {
        var n = t.updateQueue;
        if (n !== null && (n = n.stores, n !== null)) for (var r = 0; r < n.length; r++) {
          var l = n[r], i = l.getSnapshot;
          l = l.value;
          try {
            if (!Ht(i(), l)) return !1;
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
      var n = 31 - Ut(t), r = 1 << n;
      e[n] = -1, t &= ~r;
    }
  }
  function qu(e) {
    if ((Ce & 6) !== 0) throw Error(u(327));
    _r();
    var t = Ml(e, 0);
    if ((t & 1) === 0) return St(e, Qe()), null;
    var n = wi(e, t);
    if (e.tag !== 0 && n === 2) {
      var r = Oi(e);
      r !== 0 && (t = r, n = ia(e, r));
    }
    if (n === 1) throw n = cl, rr(e, 0), Ln(e, t), St(e, Qe()), n;
    if (n === 6) throw Error(u(345));
    return e.finishedWork = e.current.alternate, e.finishedLanes = t, lr(e, bt, hn), St(e, Qe()), null;
  }
  function aa(e, t) {
    var n = Ce;
    Ce |= 1;
    try {
      return e(t);
    } finally {
      Ce = n, Ce === 0 && (Pr = Qe() + 500, Zl && zn());
    }
  }
  function nr(e) {
    Rn !== null && Rn.tag === 0 && (Ce & 6) === 0 && _r();
    var t = Ce;
    Ce |= 1;
    var n = At.transition, r = Pe;
    try {
      if (At.transition = null, Pe = 1, e) return e();
    } finally {
      Pe = r, At.transition = n, Ce = t, (Ce & 6) === 0 && zn();
    }
  }
  function sa() {
    Tt = Tr.current, $e(Tr);
  }
  function rr(e, t) {
    e.finishedWork = null, e.finishedLanes = 0;
    var n = e.timeoutHandle;
    if (n !== -1 && (e.timeoutHandle = -1, qd(n)), Ke !== null) for (n = Ke.return; n !== null; ) {
      var r = n;
      switch (vo(r), r.tag) {
        case 1:
          r = r.type.childContextTypes, r != null && Ql();
          break;
        case 3:
          Er(), $e(yt), $e(ct), To();
          break;
        case 5:
          zo(r);
          break;
        case 4:
          Er();
          break;
        case 13:
          $e(Ae);
          break;
        case 19:
          $e(Ae);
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
    if (it = e, Ke = e = $n(e.current, null), st = Tt = t, tt = 0, cl = null, ta = hi = tr = 0, bt = dl = null, qn !== null) {
      for (t = 0; t < qn.length; t++) if (n = qn[t], r = n.interleaved, r !== null) {
        n.interleaved = null;
        var l = r.next, i = n.pending;
        if (i !== null) {
          var a = i.next;
          i.next = l, r.next = a;
        }
        n.pending = r;
      }
      qn = null;
    }
    return e;
  }
  function Ju(e, t) {
    do {
      var n = Ke;
      try {
        if (bo(), li.current = si, ii) {
          for (var r = Fe.memoizedState; r !== null; ) {
            var l = r.queue;
            l !== null && (l.pending = null), r = r.next;
          }
          ii = !1;
        }
        if (er = 0, lt = et = Fe = null, ll = !1, il = 0, ea.current = null, n === null || n.return === null) {
          tt = 1, cl = t, Ke = null;
          break;
        }
        e: {
          var i = e, a = n.return, d = n, p = t;
          if (t = st, d.flags |= 32768, p !== null && typeof p == "object" && typeof p.then == "function") {
            var b = p, E = d, M = E.tag;
            if ((E.mode & 1) === 0 && (M === 0 || M === 11 || M === 15)) {
              var C = E.alternate;
              C ? (E.updateQueue = C.updateQueue, E.memoizedState = C.memoizedState, E.lanes = C.lanes) : (E.updateQueue = null, E.memoizedState = null);
            }
            var Q = Nu(a);
            if (Q !== null) {
              Q.flags &= -257, ju(Q, a, d, i, t), Q.mode & 1 && Su(i, b, t), t = Q, p = b;
              var J = t.updateQueue;
              if (J === null) {
                var te = /* @__PURE__ */ new Set();
                te.add(p), t.updateQueue = te;
              } else J.add(p);
              break e;
            } else {
              if ((t & 1) === 0) {
                Su(i, b, t), ua();
                break e;
              }
              p = Error(u(426));
            }
          } else if (Oe && d.mode & 1) {
            var Ge = Nu(a);
            if (Ge !== null) {
              (Ge.flags & 65536) === 0 && (Ge.flags |= 256), ju(Ge, a, d, i, t), ko(zr(p, d));
              break e;
            }
          }
          i = p = zr(p, d), tt !== 4 && (tt = 2), dl === null ? dl = [i] : dl.push(i), i = a;
          do {
            switch (i.tag) {
              case 3:
                i.flags |= 65536, t &= -t, i.lanes |= t;
                var x = wu(i, p, t);
                Zs(i, x);
                break e;
              case 1:
                d = p;
                var h = i.type, y = i.stateNode;
                if ((i.flags & 128) === 0 && (typeof h.getDerivedStateFromError == "function" || y !== null && typeof y.componentDidCatch == "function" && (_n === null || !_n.has(y)))) {
                  i.flags |= 65536, t &= -t, i.lanes |= t;
                  var D = bu(i, d, t);
                  Zs(i, D);
                  break e;
                }
            }
            i = i.return;
          } while (i !== null);
        }
        nc(n);
      } catch (le) {
        t = le, Ke === n && n !== null && (Ke = n = n.return);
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
    (tt === 0 || tt === 3 || tt === 2) && (tt = 4), it === null || (tr & 268435455) === 0 && (hi & 268435455) === 0 || Ln(it, st);
  }
  function wi(e, t) {
    var n = Ce;
    Ce |= 2;
    var r = ec();
    (it !== e || st !== t) && (hn = null, rr(e, t));
    do
      try {
        Nf();
        break;
      } catch (l) {
        Ju(e, l);
      }
    while (!0);
    if (bo(), Ce = n, mi.current = r, Ke !== null) throw Error(u(261));
    return it = null, st = 0, tt;
  }
  function Nf() {
    for (; Ke !== null; ) tc(Ke);
  }
  function jf() {
    for (; Ke !== null && !Xc(); ) tc(Ke);
  }
  function tc(e) {
    var t = ic(e.alternate, e, Tt);
    e.memoizedProps = e.pendingProps, t === null ? nc(e) : Ke = t, ea.current = null;
  }
  function nc(e) {
    var t = e;
    do {
      var n = t.alternate;
      if (e = t.return, (t.flags & 32768) === 0) {
        if (n = vf(n, t, Tt), n !== null) {
          Ke = n;
          return;
        }
      } else {
        if (n = xf(n, t), n !== null) {
          n.flags &= 32767, Ke = n;
          return;
        }
        if (e !== null) e.flags |= 32768, e.subtreeFlags = 0, e.deletions = null;
        else {
          tt = 6, Ke = null;
          return;
        }
      }
      if (t = t.sibling, t !== null) {
        Ke = t;
        return;
      }
      Ke = t = e;
    } while (t !== null);
    tt === 0 && (tt = 5);
  }
  function lr(e, t, n) {
    var r = Pe, l = At.transition;
    try {
      At.transition = null, Pe = 1, Cf(e, t, n, r);
    } finally {
      At.transition = l, Pe = r;
    }
    return null;
  }
  function Cf(e, t, n, r) {
    do
      _r();
    while (Rn !== null);
    if ((Ce & 6) !== 0) throw Error(u(327));
    n = e.finishedWork;
    var l = e.finishedLanes;
    if (n === null) return null;
    if (e.finishedWork = null, e.finishedLanes = 0, n === e.current) throw Error(u(177));
    e.callbackNode = null, e.callbackPriority = 0;
    var i = n.lanes | n.childLanes;
    if (id(e, i), e === it && (Ke = it = null, st = 0), (n.subtreeFlags & 2064) === 0 && (n.flags & 2064) === 0 || vi || (vi = !0, oc(jl, function() {
      return _r(), null;
    })), i = (n.flags & 15990) !== 0, (n.subtreeFlags & 15990) !== 0 || i) {
      i = At.transition, At.transition = null;
      var a = Pe;
      Pe = 1;
      var d = Ce;
      Ce |= 4, ea.current = null, kf(e, n), Qu(n, e), Bd(so), _l = !!ao, so = ao = null, e.current = n, wf(n), Yc(), Ce = d, Pe = a, At.transition = i;
    } else e.current = n;
    if (vi && (vi = !1, Rn = e, xi = l), i = e.pendingLanes, i === 0 && (_n = null), Jc(n.stateNode), St(e, Qe()), t !== null) for (r = e.onRecoverableError, n = 0; n < t.length; n++) l = t[n], r(l.value, { componentStack: l.stack, digest: l.digest });
    if (gi) throw gi = !1, e = ra, ra = null, e;
    return (xi & 1) !== 0 && e.tag !== 0 && _r(), i = e.pendingLanes, (i & 1) !== 0 ? e === la ? fl++ : (fl = 0, la = e) : fl = 0, zn(), null;
  }
  function _r() {
    if (Rn !== null) {
      var e = Wa(xi), t = At.transition, n = Pe;
      try {
        if (At.transition = null, Pe = 16 > e ? 16 : e, Rn === null) var r = !1;
        else {
          if (e = Rn, Rn = null, xi = 0, (Ce & 6) !== 0) throw Error(u(331));
          var l = Ce;
          for (Ce |= 4, Y = e.current; Y !== null; ) {
            var i = Y, a = i.child;
            if ((Y.flags & 16) !== 0) {
              var d = i.deletions;
              if (d !== null) {
                for (var p = 0; p < d.length; p++) {
                  var b = d[p];
                  for (Y = b; Y !== null; ) {
                    var E = Y;
                    switch (E.tag) {
                      case 0:
                      case 11:
                      case 15:
                        ul(8, E, i);
                    }
                    var M = E.child;
                    if (M !== null) M.return = E, Y = M;
                    else for (; Y !== null; ) {
                      E = Y;
                      var C = E.sibling, Q = E.return;
                      if (Uu(E), E === b) {
                        Y = null;
                        break;
                      }
                      if (C !== null) {
                        C.return = Q, Y = C;
                        break;
                      }
                      Y = Q;
                    }
                  }
                }
                var J = i.alternate;
                if (J !== null) {
                  var te = J.child;
                  if (te !== null) {
                    J.child = null;
                    do {
                      var Ge = te.sibling;
                      te.sibling = null, te = Ge;
                    } while (te !== null);
                  }
                }
                Y = i;
              }
            }
            if ((i.subtreeFlags & 2064) !== 0 && a !== null) a.return = i, Y = a;
            else e: for (; Y !== null; ) {
              if (i = Y, (i.flags & 2048) !== 0) switch (i.tag) {
                case 0:
                case 11:
                case 15:
                  ul(9, i, i.return);
              }
              var x = i.sibling;
              if (x !== null) {
                x.return = i.return, Y = x;
                break e;
              }
              Y = i.return;
            }
          }
          var h = e.current;
          for (Y = h; Y !== null; ) {
            a = Y;
            var y = a.child;
            if ((a.subtreeFlags & 2064) !== 0 && y !== null) y.return = a, Y = y;
            else e: for (a = h; Y !== null; ) {
              if (d = Y, (d.flags & 2048) !== 0) try {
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
                Y = null;
                break e;
              }
              var D = d.sibling;
              if (D !== null) {
                D.return = d.return, Y = D;
                break e;
              }
              Y = d.return;
            }
          }
          if (Ce = l, zn(), qt && typeof qt.onPostCommitFiberRoot == "function") try {
            qt.onPostCommitFiberRoot(Cl, e);
          } catch {
          }
          r = !0;
        }
        return r;
      } finally {
        Pe = n, At.transition = t;
      }
    }
    return !1;
  }
  function rc(e, t, n) {
    t = zr(n, t), t = wu(e, t, 1), e = Tn(e, t, 1), t = gt(), e !== null && ($r(e, 1, t), St(e, t));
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
          e = zr(n, e), e = bu(t, e, 1), t = Tn(t, e, 1), e = gt(), t !== null && ($r(t, 1, e), St(t, e));
          break;
        }
      }
      t = t.return;
    }
  }
  function Ef(e, t, n) {
    var r = e.pingCache;
    r !== null && r.delete(t), t = gt(), e.pingedLanes |= e.suspendedLanes & n, it === e && (st & n) === n && (tt === 4 || tt === 3 && (st & 130023424) === st && 500 > Qe() - na ? rr(e, 0) : ta |= n), St(e, t);
  }
  function lc(e, t) {
    t === 0 && ((e.mode & 1) === 0 ? t = 1 : (t = zl, zl <<= 1, (zl & 130023424) === 0 && (zl = 4194304)));
    var n = gt();
    e = fn(e, t), e !== null && ($r(e, t, n), St(e, n));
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
    if (e !== null) if (e.memoizedProps !== t.pendingProps || yt.current) wt = !0;
    else {
      if ((e.lanes & n) === 0 && (t.flags & 128) === 0) return wt = !1, gf(e, t, n);
      wt = (e.flags & 131072) !== 0;
    }
    else wt = !1, Oe && (t.flags & 1048576) !== 0 && Is(t, Yl, t.index);
    switch (t.lanes = 0, t.tag) {
      case 2:
        var r = t.type;
        di(e, t), e = t.pendingProps;
        var l = kr(t, ct.current);
        Cr(t, n), l = Ro(null, t, r, e, l, n);
        var i = Do();
        return t.flags |= 1, typeof l == "object" && l !== null && typeof l.render == "function" && l.$$typeof === void 0 ? (t.tag = 1, t.memoizedState = null, t.updateQueue = null, kt(r) ? (i = !0, Gl(t)) : i = !1, t.memoizedState = l.state !== null && l.state !== void 0 ? l.state : null, Co(t), l.updater = ui, t.stateNode = l, l._reactInternals = t, Fo(t, r, e, n), t = Wo(null, t, r, !0, i, n)) : (t.tag = 0, Oe && i && go(t), ht(null, t, l, n), t = t.child), t;
      case 16:
        r = t.elementType;
        e: {
          switch (di(e, t), e = t.pendingProps, l = r._init, r = l(r._payload), t.type = r, l = t.tag = Pf(r), e = Wt(r, e), l) {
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
              t = Eu(null, t, r, Wt(r.type, e), n);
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
        return r = t.type, l = t.pendingProps, l = t.elementType === r ? l : Wt(r, l), Vo(e, t, r, l, n);
      case 1:
        return r = t.type, l = t.pendingProps, l = t.elementType === r ? l : Wt(r, l), Pu(e, t, r, l, n);
      case 3:
        e: {
          if (_u(t), e === null) throw Error(u(387));
          r = t.pendingProps, i = t.memoizedState, l = i.element, Gs(e, t), ni(t, r, null, n);
          var a = t.memoizedState;
          if (r = a.element, i.isDehydrated) if (i = { element: r, isDehydrated: !1, cache: a.cache, pendingSuspenseBoundaries: a.pendingSuspenseBoundaries, transitions: a.transitions }, t.updateQueue.baseState = i, t.memoizedState = i, t.flags & 256) {
            l = zr(Error(u(423)), t), t = Ru(e, t, r, n, l);
            break e;
          } else if (r !== l) {
            l = zr(Error(u(424)), t), t = Ru(e, t, r, n, l);
            break e;
          } else for (Mt = jn(t.stateNode.containerInfo.firstChild), zt = t, Oe = !0, Vt = null, n = Bs(t, null, r, n), t.child = n; n; ) n.flags = n.flags & -3 | 4096, n = n.sibling;
          else {
            if (Sr(), r === l) {
              t = mn(e, t, n);
              break e;
            }
            ht(e, t, r, n);
          }
          t = t.child;
        }
        return t;
      case 5:
        return Ys(t), e === null && yo(t), r = t.type, l = t.pendingProps, i = e !== null ? e.memoizedProps : null, a = l.children, uo(r, l) ? a = null : i !== null && uo(r, i) && (t.flags |= 32), Tu(e, t), ht(e, t, a, n), t.child;
      case 6:
        return e === null && yo(t), null;
      case 13:
        return Du(e, t, n);
      case 4:
        return Eo(t, t.stateNode.containerInfo), r = t.pendingProps, e === null ? t.child = Nr(t, null, r, n) : ht(e, t, r, n), t.child;
      case 11:
        return r = t.type, l = t.pendingProps, l = t.elementType === r ? l : Wt(r, l), Cu(e, t, r, l, n);
      case 7:
        return ht(e, t, t.pendingProps, n), t.child;
      case 8:
        return ht(e, t, t.pendingProps.children, n), t.child;
      case 12:
        return ht(e, t, t.pendingProps.children, n), t.child;
      case 10:
        e: {
          if (r = t.type._context, l = t.pendingProps, i = t.memoizedProps, a = l.value, Re(Jl, r._currentValue), r._currentValue = a, i !== null) if (Ht(i.value, a)) {
            if (i.children === l.children && !yt.current) {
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
                      var E = b.pending;
                      E === null ? p.next = p : (p.next = E.next, E.next = p), b.pending = p;
                    }
                  }
                  i.lanes |= n, p = i.alternate, p !== null && (p.lanes |= n), No(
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
              a.lanes |= n, d = a.alternate, d !== null && (d.lanes |= n), No(a, n, t), a = i.sibling;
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
          ht(e, t, l.children, n), t = t.child;
        }
        return t;
      case 9:
        return l = t.type, r = t.pendingProps.children, Cr(t, n), l = Ot(l), r = r(l), t.flags |= 1, ht(e, t, r, n), t.child;
      case 14:
        return r = t.type, l = Wt(r, t.pendingProps), l = Wt(r.type, l), Eu(e, t, r, l, n);
      case 15:
        return zu(e, t, t.type, t.pendingProps, n);
      case 17:
        return r = t.type, l = t.pendingProps, l = t.elementType === r ? l : Wt(r, l), di(e, t), t.tag = 1, kt(r) ? (e = !0, Gl(t)) : e = !1, Cr(t, n), yu(t, r, l), Fo(t, r, l, n), Wo(null, t, r, !0, e, n);
      case 19:
        return $u(e, t, n);
      case 22:
        return Mu(e, t, n);
    }
    throw Error(u(156, t.tag));
  };
  function oc(e, t) {
    return Kt(e, t);
  }
  function Tf(e, t, n, r) {
    this.tag = e, this.key = n, this.sibling = this.child = this.return = this.stateNode = this.type = this.elementType = null, this.index = 0, this.ref = null, this.pendingProps = t, this.dependencies = this.memoizedState = this.updateQueue = this.memoizedProps = null, this.mode = r, this.subtreeFlags = this.flags = 0, this.deletions = null, this.childLanes = this.lanes = 0, this.alternate = null;
  }
  function Ft(e, t, n, r) {
    return new Tf(e, t, n, r);
  }
  function ca(e) {
    return e = e.prototype, !(!e || !e.isReactComponent);
  }
  function Pf(e) {
    if (typeof e == "function") return ca(e) ? 1 : 0;
    if (e != null) {
      if (e = e.$$typeof, e === ze) return 11;
      if (e === ee) return 14;
    }
    return 2;
  }
  function $n(e, t) {
    var n = e.alternate;
    return n === null ? (n = Ft(e.tag, t, e.key, e.mode), n.elementType = e.elementType, n.type = e.type, n.stateNode = e.stateNode, n.alternate = e, e.alternate = n) : (n.pendingProps = t, n.type = e.type, n.flags = 0, n.subtreeFlags = 0, n.deletions = null), n.flags = e.flags & 14680064, n.childLanes = e.childLanes, n.lanes = e.lanes, n.child = e.child, n.memoizedProps = e.memoizedProps, n.memoizedState = e.memoizedState, n.updateQueue = e.updateQueue, t = e.dependencies, n.dependencies = t === null ? null : { lanes: t.lanes, firstContext: t.firstContext }, n.sibling = e.sibling, n.index = e.index, n.ref = e.ref, n;
  }
  function bi(e, t, n, r, l, i) {
    var a = 2;
    if (r = e, typeof e == "function") ca(e) && (a = 1);
    else if (typeof e == "string") a = 5;
    else e: switch (e) {
      case P:
        return ir(n.children, l, i, t);
      case H:
        a = 8, l |= 8;
        break;
      case q:
        return e = Ft(12, n, t, l | 2), e.elementType = q, e.lanes = i, e;
      case ke:
        return e = Ft(13, n, t, l), e.elementType = ke, e.lanes = i, e;
      case V:
        return e = Ft(19, n, t, l), e.elementType = V, e.lanes = i, e;
      case fe:
        return Si(n, l, i, t);
      default:
        if (typeof e == "object" && e !== null) switch (e.$$typeof) {
          case z:
            a = 10;
            break e;
          case Se:
            a = 9;
            break e;
          case ze:
            a = 11;
            break e;
          case ee:
            a = 14;
            break e;
          case ye:
            a = 16, r = null;
            break e;
        }
        throw Error(u(130, e == null ? e : typeof e, ""));
    }
    return t = Ft(a, n, t, l), t.elementType = e, t.type = r, t.lanes = i, t;
  }
  function ir(e, t, n, r) {
    return e = Ft(7, e, r, t), e.lanes = n, e;
  }
  function Si(e, t, n, r) {
    return e = Ft(22, e, r, t), e.elementType = fe, e.lanes = n, e.stateNode = { isHidden: !1 }, e;
  }
  function da(e, t, n) {
    return e = Ft(6, e, null, t), e.lanes = n, e;
  }
  function fa(e, t, n) {
    return t = Ft(4, e.children !== null ? e.children : [], e.key, t), t.lanes = n, t.stateNode = { containerInfo: e.containerInfo, pendingChildren: null, implementation: e.implementation }, t;
  }
  function _f(e, t, n, r, l) {
    this.tag = t, this.containerInfo = e, this.finishedWork = this.pingCache = this.current = this.pendingChildren = null, this.timeoutHandle = -1, this.callbackNode = this.pendingContext = this.context = null, this.callbackPriority = 0, this.eventTimes = Ii(0), this.expirationTimes = Ii(-1), this.entangledLanes = this.finishedLanes = this.mutableReadLanes = this.expiredLanes = this.pingedLanes = this.suspendedLanes = this.pendingLanes = 0, this.entanglements = Ii(0), this.identifierPrefix = r, this.onRecoverableError = l, this.mutableSourceEagerHydrationData = null;
  }
  function pa(e, t, n, r, l, i, a, d, p) {
    return e = new _f(e, t, n, d, p), t === 1 ? (t = 1, i === !0 && (t |= 8)) : t = 0, i = Ft(3, null, null, t), e.current = i, i.stateNode = e, i.memoizedState = { element: r, isDehydrated: n, cache: null, transitions: null, pendingSuspenseBoundaries: null }, Co(i), e;
  }
  function Rf(e, t, n) {
    var r = 3 < arguments.length && arguments[3] !== void 0 ? arguments[3] : null;
    return { $$typeof: I, key: r == null ? null : "" + r, children: e, containerInfo: t, implementation: n };
  }
  function ac(e) {
    if (!e) return En;
    e = e._reactInternals;
    e: {
      if (m(e) !== e || e.tag !== 1) throw Error(u(170));
      var t = e;
      do {
        switch (t.tag) {
          case 3:
            t = t.stateNode.context;
            break e;
          case 1:
            if (kt(t.type)) {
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
      if (kt(n)) return Ls(e, n, t);
    }
    return t;
  }
  function sc(e, t, n, r, l, i, a, d, p) {
    return e = pa(n, r, !0, e, l, i, a, d, p), e.context = ac(null), n = e.current, r = gt(), l = Dn(n), i = pn(r, l), i.callback = t ?? null, Tn(n, i, l), e.current.lanes = l, $r(e, l, r), St(e, r), e;
  }
  function Ni(e, t, n, r) {
    var l = t.current, i = gt(), a = Dn(l);
    return n = ac(n), t.context === null ? t.context = n : t.pendingContext = n, t = pn(i, a), t.payload = { element: e }, r = r === void 0 ? null : r, r !== null && (t.callback = r), e = Tn(l, t, a), e !== null && (Gt(e, l, a, i), ti(e, l, a)), a;
  }
  function ji(e) {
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
    Ni(e, t, null, null);
  }, Ci.prototype.unmount = ha.prototype.unmount = function() {
    var e = this._internalRoot;
    if (e !== null) {
      this._internalRoot = null;
      var t = e.containerInfo;
      nr(function() {
        Ni(null, e, null, null);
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
          var b = ji(a);
          i.call(b);
        };
      }
      var a = sc(t, r, e, 0, null, !1, !1, "", dc);
      return e._reactRootContainer = a, e[sn] = a.current, Yr(e.nodeType === 8 ? e.parentNode : e), nr(), a;
    }
    for (; l = e.lastChild; ) e.removeChild(l);
    if (typeof r == "function") {
      var d = r;
      r = function() {
        var b = ji(p);
        d.call(b);
      };
    }
    var p = pa(e, 0, !1, null, null, !1, !1, "", dc);
    return e._reactRootContainer = p, e[sn] = p.current, Yr(e.nodeType === 8 ? e.parentNode : e), nr(function() {
      Ni(t, p, n, r);
    }), p;
  }
  function zi(e, t, n, r, l) {
    var i = n._reactRootContainer;
    if (i) {
      var a = i;
      if (typeof l == "function") {
        var d = l;
        l = function() {
          var p = ji(a);
          d.call(p);
        };
      }
      Ni(t, a, e, l);
    } else a = Lf(n, t, e, l, r);
    return ji(a);
  }
  Ba = function(e) {
    switch (e.tag) {
      case 3:
        var t = e.stateNode;
        if (t.current.memoizedState.isDehydrated) {
          var n = Lr(t.pendingLanes);
          n !== 0 && (Ai(t, n | 1), St(t, Qe()), (Ce & 6) === 0 && (Pr = Qe() + 500, zn()));
        }
        break;
      case 13:
        nr(function() {
          var r = fn(e, 1);
          if (r !== null) {
            var l = gt();
            Gt(r, e, 1, l);
          }
        }), ma(e, 1);
    }
  }, Fi = function(e) {
    if (e.tag === 13) {
      var t = fn(e, 134217728);
      if (t !== null) {
        var n = gt();
        Gt(t, e, 134217728, n);
      }
      ma(e, 134217728);
    }
  }, Qa = function(e) {
    if (e.tag === 13) {
      var t = Dn(e), n = fn(e, t);
      if (n !== null) {
        var r = gt();
        Gt(n, e, t, r);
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
  }, Ye = function(e, t, n) {
    switch (t) {
      case "input":
        if (on(e, n), t = n.name, n.type === "radio" && t != null) {
          for (n = e; n.parentNode; ) n = n.parentNode;
          for (n = n.querySelectorAll("input[name=" + JSON.stringify("" + t) + '][type="radio"]'), t = 0; t < n.length; t++) {
            var r = n[t];
            if (r !== e && r.form === e.form) {
              var l = Bl(r);
              if (!l) throw Error(u(90));
              gn(r), on(r, l);
            }
          }
        }
        break;
      case "textarea":
        Un(e, n);
        break;
      case "select":
        t = n.value, t != null && ut(e, !!n.multiple, t, !1);
    }
  }, wl = aa, bl = nr;
  var $f = { usingClientEntryPoint: !1, Events: [Jr, xr, Bl, kl, sr, aa] }, pl = { findFiberByHostInstance: Zn, bundleType: 0, version: "18.3.1", rendererPackageName: "react-dom" }, Of = { bundleType: pl.bundleType, version: pl.version, rendererPackageName: pl.rendererPackageName, rendererConfig: pl.rendererConfig, overrideHookState: null, overrideHookStateDeletePath: null, overrideHookStateRenamePath: null, overrideProps: null, overridePropsDeletePath: null, overridePropsRenamePath: null, setErrorHandler: null, setSuspenseHandler: null, scheduleUpdate: null, currentDispatcherRef: ve.ReactCurrentDispatcher, findHostInstanceByFiber: function(e) {
    return e = De(e), e === null ? null : e.stateNode;
  }, findFiberByHostInstance: pl.findFiberByHostInstance || Df, findHostInstancesForRefresh: null, scheduleRefresh: null, scheduleRoot: null, setRefreshHandler: null, getCurrentFiber: null, reconcilerVersion: "18.3.1-next-f1338f8080-20240426" };
  if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u") {
    var Mi = __REACT_DEVTOOLS_GLOBAL_HOOK__;
    if (!Mi.isDisabled && Mi.supportsFiber) try {
      Cl = Mi.inject(Of), qt = Mi;
    } catch {
    }
  }
  return Nt.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED = $f, Nt.createPortal = function(e, t) {
    var n = 2 < arguments.length && arguments[2] !== void 0 ? arguments[2] : null;
    if (!ga(t)) throw Error(u(200));
    return Rf(e, t, null, n);
  }, Nt.createRoot = function(e, t) {
    if (!ga(e)) throw Error(u(299));
    var n = !1, r = "", l = cc;
    return t != null && (t.unstable_strictMode === !0 && (n = !0), t.identifierPrefix !== void 0 && (r = t.identifierPrefix), t.onRecoverableError !== void 0 && (l = t.onRecoverableError)), t = pa(e, 1, !1, null, null, n, !1, r, l), e[sn] = t.current, Yr(e.nodeType === 8 ? e.parentNode : e), new ha(t);
  }, Nt.findDOMNode = function(e) {
    if (e == null) return null;
    if (e.nodeType === 1) return e;
    var t = e._reactInternals;
    if (t === void 0)
      throw typeof e.render == "function" ? Error(u(188)) : (e = Object.keys(e).join(","), Error(u(268, e)));
    return e = De(t), e = e === null ? null : e.stateNode, e;
  }, Nt.flushSync = function(e) {
    return nr(e);
  }, Nt.hydrate = function(e, t, n) {
    if (!Ei(t)) throw Error(u(200));
    return zi(null, e, t, !0, n);
  }, Nt.hydrateRoot = function(e, t, n) {
    if (!ga(e)) throw Error(u(405));
    var r = n != null && n.hydratedSources || null, l = !1, i = "", a = cc;
    if (n != null && (n.unstable_strictMode === !0 && (l = !0), n.identifierPrefix !== void 0 && (i = n.identifierPrefix), n.onRecoverableError !== void 0 && (a = n.onRecoverableError)), t = sc(t, null, e, 1, n ?? null, l, !1, i, a), e[sn] = t.current, Yr(e), r) for (e = 0; e < r.length; e++) n = r[e], l = n._getVersion, l = l(n._source), t.mutableSourceEagerHydrationData == null ? t.mutableSourceEagerHydrationData = [n, l] : t.mutableSourceEagerHydrationData.push(
      n,
      l
    );
    return new Ci(t);
  }, Nt.render = function(e, t, n) {
    if (!Ei(t)) throw Error(u(200));
    return zi(null, e, t, !1, n);
  }, Nt.unmountComponentAtNode = function(e) {
    if (!Ei(e)) throw Error(u(40));
    return e._reactRootContainer ? (nr(function() {
      zi(null, null, e, !1, function() {
        e._reactRootContainer = null, e[sn] = null;
      });
    }), !0) : !1;
  }, Nt.unstable_batchedUpdates = aa, Nt.unstable_renderSubtreeIntoContainer = function(e, t, n, r) {
    if (!Ei(n)) throw Error(u(200));
    if (e == null || e._reactInternals === void 0) throw Error(u(38));
    return zi(e, t, n, !1, r);
  }, Nt.version = "18.3.1-next-f1338f8080-20240426", Nt;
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
const Yf = (s) => s.replace(/([a-z0-9])([A-Z])/g, "$1-$2").toLowerCase(), Oc = (...s) => s.filter((f, u, _) => !!f && f.trim() !== "" && _.indexOf(f) === u).join(" ").trim();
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
    absoluteStrokeWidth: _,
    className: j = "",
    children: g,
    iconNode: ne,
    ...G
  }, T) => k.createElement(
    "svg",
    {
      ref: T,
      ...Kf,
      width: f,
      height: f,
      stroke: s,
      strokeWidth: _ ? Number(u) * 24 / Number(f) : u,
      className: Oc("lucide", j),
      ...G
    },
    [
      ...ne.map(([B, K]) => k.createElement(B, K)),
      ...Array.isArray(g) ? g : [g]
    ]
  )
);
/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Ee = (s, f) => {
  const u = k.forwardRef(
    ({ className: _, ...j }, g) => k.createElement(qf, {
      ref: g,
      iconNode: f,
      className: Oc(`lucide-${Yf(s)}`, _),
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
const Jf = Ee("CalendarClock", [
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
const ep = Ee("Calendar", [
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
const $a = Ee("Camera", [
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
const Ma = Ee("Check", [["path", { d: "M20 6 9 17l-5-5", key: "1gmf2c" }]]);
/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Ta = Ee("ChevronLeft", [
  ["path", { d: "m15 18-6-6 6-6", key: "1wnfg3" }]
]);
/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Pa = Ee("ChevronRight", [
  ["path", { d: "m9 18 6-6-6-6", key: "mthhwq" }]
]);
/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const _a = Ee("Clock", [
  ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
  ["polyline", { points: "12 6 12 12 16 14", key: "68esgv" }]
]);
/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const tp = Ee("Cpu", [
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
const np = Ee("Crosshair", [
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
const _i = Ee("Download", [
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
const rp = Ee("Globe", [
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
const lp = Ee("HardDrive", [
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
const Ri = Ee("History", [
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
const ip = Ee("LayoutGrid", [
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
const op = Ee("LogOut", [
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
const Oa = Ee("Maximize2", [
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
const ap = Ee("Menu", [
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
const sp = Ee("Network", [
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
const wc = Ee("Pause", [
  ["rect", { x: "14", y: "4", width: "4", height: "16", rx: "1", key: "zuxfzm" }],
  ["rect", { x: "6", y: "4", width: "4", height: "16", rx: "1", key: "1okwgv" }]
]);
/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const bc = Ee("Play", [
  ["polygon", { points: "6 3 20 12 6 21 6 3", key: "1oa8hb" }]
]);
/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Rr = Ee("RefreshCw", [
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
const up = Ee("RotateCcw", [
  ["path", { d: "M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8", key: "1357e3" }],
  ["path", { d: "M3 3v5h5", key: "1xhq8a" }]
]);
/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const ba = Ee("Save", [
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
const Ra = Ee("Scissors", [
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
const cp = Ee("Settings", [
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
const Ic = Ee("Shield", [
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
const dp = Ee("Sun", [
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
const Ac = Ee("Video", [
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
const fp = Ee("Volume2", [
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
const pp = Ee("VolumeX", [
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
const mp = Ee("X", [
  ["path", { d: "M18 6 6 18", key: "1bl5f8" }],
  ["path", { d: "m6 6 12 12", key: "d8bk6v" }]
]);
/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Fc = Ee("ZoomIn", [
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
const Uc = Ee("ZoomOut", [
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
async function ln(s, f) {
  const u = await vl(s, {
    ...f,
    headers: {
      "Content-Type": "application/json",
      ...(f == null ? void 0 : f.headers) ?? {}
    }
  });
  if (u.status === 401)
    throw new Error("UNAUTHORIZED");
  const _ = await u.text();
  let j = {};
  if (_)
    try {
      j = JSON.parse(_);
    } catch {
      const g = _.replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim().slice(0, 120);
      throw new Error(
        u.ok ? `Risposta non valida dal server (${g || "non JSON"})` : `HTTP ${u.status}${g ? `: ${g}` : ""}`
      );
    }
  if (!u.ok) {
    const g = typeof j.error == "string" && j.error ? j.error : `HTTP ${u.status}`;
    throw new Error(g);
  }
  return j;
}
async function Pi(s, f) {
  return (await ln("/sign", {
    method: "POST",
    body: JSON.stringify({ path: s }),
    signal: f
  })).url;
}
const nt = {
  me: () => ln("/auth/me"),
  login: (s, f) => ln("/auth/login", {
    method: "POST",
    body: JSON.stringify({ username: s, password: f })
  }),
  logout: () => ln("/auth/logout", { method: "POST" }),
  systemStatus: () => ln("/system/status"),
  channels: () => ln("/channels"),
  playbackDates: (s, f = !1) => ln(
    `/playback/dates?channel=${s}${f ? "&refresh=1" : ""}`
  ),
  playbackFiles: (s, f) => ln(
    `/playback/files?channel=${s}&date=${encodeURIComponent(f)}`
  ),
  settings: () => ln("/settings"),
  updateSettings: (s) => ln("/settings", {
    method: "PUT",
    body: JSON.stringify(s)
  }),
  async negotiateWebRTC(s, f, u) {
    const _ = await vl(`/live/${s}/webrtc`, {
      method: "POST",
      headers: { "Content-Type": "application/sdp" },
      body: f,
      signal: u
    });
    if (_.status === 401)
      throw new Error("UNAUTHORIZED");
    const j = await _.text();
    if (!_.ok)
      throw new Error(j || `WebRTC signaling failed (${_.status})`);
    return j;
  },
  resolveLiveStreamUrl: (s, f) => hl() ? Pi(`/api/life_dvr/live/${s}/stream.mp4`, f) : Promise.resolve(`api/live/${s}/stream.mp4`),
  fetchLiveStream: (s, f) => vl(`/live/${s}/stream.mp4`, { signal: f }),
  resolveLiveSnapshotUrl: (s, f) => hl() ? Pi(`/api/life_dvr/live/${s}/snapshot`, f) : Promise.resolve(`api/live/${s}/snapshot?t=${Date.now()}`),
  fetchPlaybackStream: (s, f, u, _, j) => hl() ? vl(`/playback/stream/${s}/${f}/${u}/${_}`, { signal: j }) : vl(
    `/playback/stream?channel=${s}&start=${f}&stop=${u}&seek=${_}`,
    { signal: j }
  ),
  resolvePlaybackStreamUrl: (s, f, u, _, j) => hl() ? Pi(
    `/api/life_dvr/playback/stream/${s}/${f}/${u}/${_}`,
    j
  ) : Promise.resolve(
    `api/playback/stream?channel=${s}&start=${f}&stop=${u}&seek=${_}`
  ),
  resolvePlaybackDownloadUrl: (s, f, u, _) => hl() ? Pi(`/api/life_dvr/playback/download/${s}/${f}/${u}`, _) : Promise.resolve(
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
function hp({ onSuccess: s }) {
  const [f, u] = k.useState("admin"), [_, j] = k.useState(""), [g, ne] = k.useState(""), [G, T] = k.useState(!1), B = async (K) => {
    K.preventDefault(), ne(""), T(!0);
    try {
      const O = await nt.login(f.trim(), _);
      s(O.user);
    } catch (O) {
      ne(O instanceof Error ? O.message : "Errore di autenticazione");
    } finally {
      T(!1);
    }
  };
  return /* @__PURE__ */ o.jsx("div", { className: "login-wrap", children: /* @__PURE__ */ o.jsxs("form", { className: "card login-card", onSubmit: B, children: [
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
          onChange: (K) => u(K.target.value),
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
          value: _,
          onChange: (K) => j(K.target.value),
          autoComplete: "current-password",
          required: !0
        }
      )
    ] }),
    g && /* @__PURE__ */ o.jsx("div", { className: "alert-err", style: { padding: "8px 10px", fontSize: 12.5 }, children: g === "UNAUTHORIZED" ? "Credenziali non valide" : g }),
    /* @__PURE__ */ o.jsx("button", { className: "btn solid", type: "submit", disabled: G, style: { padding: "10px 14px", fontWeight: 600 }, children: G ? "Accesso..." : "Accedi" })
  ] }) });
}
const Hc = "data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7";
function gp() {
  if (typeof window > "u") return null;
  const s = window;
  return s.MediaSource ?? s.ManagedMediaSource ?? null;
}
function vp(s) {
  const f = new DataView(s.buffer, s.byteOffset, s.byteLength);
  let u = 0;
  for (; u + 8 <= s.byteLength; ) {
    const _ = f.getUint32(u, !1);
    if (_ < 8)
      return [new Uint8Array(s), new Uint8Array(0)];
    if (u + _ > s.byteLength)
      break;
    u += _;
  }
  return u === 0 ? [null, new Uint8Array(s)] : [new Uint8Array(s.subarray(0, u)), new Uint8Array(s.subarray(u))];
}
function xp(s, f) {
  if (s.byteLength === 0) return new Uint8Array(f);
  if (f.byteLength === 0) return new Uint8Array(s);
  const u = new Uint8Array(s.byteLength + f.byteLength);
  return u.set(s, 0), u.set(f, s.byteLength), u;
}
function or(s) {
  return s.updating ? new Promise((f) => {
    const u = () => {
      s.removeEventListener("updateend", u), s.removeEventListener("error", u), f();
    };
    s.addEventListener("updateend", u), s.addEventListener("error", u);
  }) : Promise.resolve();
}
async function Nc(s, f) {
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
  fetchResponse: _,
  onUnsupported: j,
  onAutoMuted: g,
  onProgress: ne,
  onBufferReady: G,
  onStreamEnd: T
}) {
  let B = null, K = null;
  const O = () => {
    K && (K.cancel().catch(() => {
    }), K = null), s.pause(), s.srcObject = null, s.hasAttribute("src") && (s.removeAttribute("src"), s.load()), B && (URL.revokeObjectURL(B), B = null);
  }, N = gp();
  if (!N)
    return j(), O;
  const de = await _(f);
  if (de.status === 401)
    throw new Error("UNAUTHORIZED");
  if (!de.ok || !de.body) {
    let P = `HTTP ${de.status}`;
    try {
      const H = await de.text();
      H && (P = JSON.parse(H).error || H);
    } catch {
    }
    throw new Error(P);
  }
  const A = [
    de.headers.get("Content-Type") || "",
    'video/mp4; codecs="avc1.42001F"',
    'video/mp4; codecs="avc1.42E01E"',
    'video/mp4; codecs="avc1.640029"'
  ].filter(Boolean).find((P) => N.isTypeSupported(P));
  if (!A)
    return de.body.cancel().catch(() => {
    }), j(), O;
  const me = new N();
  if (B = URL.createObjectURL(me), s.src = B, await new Promise((P, H) => {
    const q = () => {
      me.removeEventListener("sourceopen", q), P();
    }, z = () => H(new DOMException("Aborted", "AbortError"));
    if (f.aborted) {
      z();
      return;
    }
    f.addEventListener("abort", z, { once: !0 }), me.addEventListener("sourceopen", q, { once: !0 });
  }), f.aborted || me.readyState !== "open")
    return O;
  const Z = me.addSourceBuffer(A);
  K = de.body.getReader();
  const Ne = () => {
    K == null || K.cancel().catch(() => {
    });
  };
  f.addEventListener("abort", Ne, { once: !0 });
  let ve = new Uint8Array(0), be = 0, I = !1;
  try {
    for (; !f.aborted; ) {
      const P = s.paused ? 35 : 25;
      for (; !u && !f.aborted && me.readyState === "open" && Z.buffered.length > 0 && Z.buffered.end(Z.buffered.length - 1) - s.currentTime > P; )
        await new Promise((V) => window.setTimeout(V, 250));
      if (f.aborted || me.readyState !== "open") break;
      const { done: H, value: q } = await K.read();
      if (H) break;
      if (!q || q.byteLength === 0) continue;
      ve = xp(ve, q);
      const [z, Se] = vp(ve);
      if (ve = Se, !z || z.byteLength === 0) continue;
      if (me.readyState !== "open" || (await or(Z), f.aborted || me.readyState !== "open")) break;
      const ze = u ? 2 : 12, ke = u ? 5 : 25;
      if (be % 20 === 0 && Z.buffered.length > 0 && !Z.updating) {
        const V = Z.buffered.start(0);
        s.currentTime - V > ke && (Z.remove(0, s.currentTime - ze), await or(Z));
      }
      if (f.aborted || me.readyState !== "open") break;
      try {
        Z.appendBuffer(z), await or(Z);
      } catch (V) {
        if (V instanceof DOMException && V.name === "QuotaExceededError" && Z.buffered.length > 0 && s.currentTime - Z.buffered.start(0) > 2) {
          if (await or(Z), Z.remove(0, Math.max(Z.buffered.start(0), s.currentTime - 2)), await or(Z), f.aborted || me.readyState !== "open") break;
          Z.appendBuffer(z), await or(Z);
        } else
          throw V;
      }
      if (be++, G == null || G(), ne == null || ne(), u) {
        if (s.paused && Z.buffered.length > 0 && Nc(s, g), Z.buffered.length > 0) {
          const V = Z.buffered.end(Z.buffered.length - 1), ee = Z.buffered.start(0);
          V - s.currentTime > 1.2 && (s.currentTime = Math.max(ee, V - 0.15));
        }
      } else !I && Z.buffered.length > 0 && (I = !0, Nc(s, g));
    }
  } finally {
    f.removeEventListener("abort", Ne);
  }
  if (!f.aborted && me.readyState === "open") {
    await or(Z);
    const P = Z.buffered.length > 0 ? Z.buffered.end(Z.buffered.length - 1) : 0;
    if (me.readyState === "open")
      try {
        me.endOfStream();
      } catch {
      }
    if (be === 0)
      throw new Error("Nessun fotogramma ricevuto dallo stream playback");
    T == null || T({ chunksAppended: be, bufferedEndSec: P });
  }
  return O;
}
const Pt = 1, Wc = 4, jc = 0.5;
function Da(s, f, u) {
  return Math.max(f, Math.min(u, s));
}
function Na(s, f, u) {
  if (f <= 1 || !s) return { x: 0, y: 0 };
  const _ = s.clientWidth, j = s.clientHeight, g = Math.max(0, _ * (f - 1) / 2), ne = Math.max(0, j * (f - 1) / 2);
  return {
    x: Da(u.x, -g, g),
    y: Da(u.y, -ne, ne)
  };
}
function Cc(s, f) {
  return Math.hypot(s.clientX - f.clientX, s.clientY - f.clientY);
}
function Bc(s) {
  const f = k.useRef(null), [u, _] = k.useState(Pt), [j, g] = k.useState({ x: 0, y: 0 }), [ne, G] = k.useState(!1), T = k.useRef(Pt), B = k.useRef({ active: !1, pointerId: -1, startX: 0, startY: 0, origPanX: 0, origPanY: 0, moved: !1 }), K = k.useRef({ active: !1, startDist: 0, startZoom: Pt }), O = k.useRef(!1), N = k.useCallback((I) => {
    const P = Math.round(Da(I, Pt, Wc) * 100) / 100;
    T.current = P, _(P), g((H) => Na(f.current, P, H));
  }, []), de = k.useCallback(() => {
    T.current = Pt, _(Pt), g({ x: 0, y: 0 }), G(!1), B.current.active = !1, K.current.active = !1;
  }, []);
  k.useEffect(() => {
    de();
  }, [s, de]), k.useEffect(() => {
    const I = f.current;
    if (!I || typeof ResizeObserver > "u") return;
    const P = new ResizeObserver(() => {
      g((H) => Na(I, T.current, H));
    });
    return P.observe(I), () => P.disconnect();
  }, []), k.useEffect(() => {
    const I = f.current;
    if (!I) return;
    const P = (z) => {
      if (z.touches.length === 2) {
        z.preventDefault();
        const Se = Cc(z.touches[0], z.touches[1]);
        Se > 0 && (K.current = {
          active: !0,
          startDist: Se,
          startZoom: T.current
        }, B.current.active = !1, G(!1), O.current = !0);
      }
    }, H = (z) => {
      if (z.touches.length >= 2) {
        z.preventDefault();
        const Se = Cc(z.touches[0], z.touches[1]);
        if (!K.current.active) {
          Se > 0 && (K.current = {
            active: !0,
            startDist: Se,
            startZoom: T.current
          });
          return;
        }
        K.current.startDist > 0 && N(K.current.startZoom * (Se / K.current.startDist));
      }
    }, q = (z) => {
      z.touches.length < 2 && K.current.active && (K.current.active = !1, window.setTimeout(() => {
        O.current = !1;
      }, 80));
    };
    return I.addEventListener("touchstart", P, { passive: !1 }), I.addEventListener("touchmove", H, { passive: !1 }), I.addEventListener("touchend", q), I.addEventListener("touchcancel", q), () => {
      I.removeEventListener("touchstart", P), I.removeEventListener("touchmove", H), I.removeEventListener("touchend", q), I.removeEventListener("touchcancel", q);
    };
  }, [N]);
  const je = k.useCallback(() => {
    N(T.current + jc);
  }, [N]), ie = k.useCallback(() => {
    N(T.current - jc);
  }, [N]), A = k.useCallback(
    (I) => {
      const P = typeof document < "u" && document.fullscreenElement !== null;
      if (T.current <= Pt && !I.ctrlKey && !P) return;
      I.preventDefault(), I.stopPropagation();
      const H = I.deltaY < 0 ? 0.25 : -0.25;
      N(T.current + H);
    },
    [N]
  ), me = k.useCallback(
    (I) => {
      var P, H;
      K.current.active || I.button !== 0 && I.pointerType === "mouse" || T.current > Pt && ((H = (P = I.currentTarget).setPointerCapture) == null || H.call(P, I.pointerId), B.current = {
        active: !0,
        pointerId: I.pointerId,
        startX: I.clientX,
        startY: I.clientY,
        origPanX: j.x,
        origPanY: j.y,
        moved: !1
      }, G(!0));
    },
    [j]
  ), Z = k.useCallback((I) => {
    if (!K.current.active && B.current.active && B.current.pointerId === I.pointerId && T.current > Pt) {
      const P = I.clientX - B.current.startX, H = I.clientY - B.current.startY;
      (Math.abs(P) > 4 || Math.abs(H) > 4) && (B.current.moved = !0, O.current = !0);
      const q = Na(f.current, T.current, {
        x: B.current.origPanX + P,
        y: B.current.origPanY + H
      });
      g(q);
    }
  }, []), Ne = k.useCallback((I) => {
    B.current.active && B.current.pointerId === I.pointerId && (B.current.active = !1, G(!1)), O.current && window.setTimeout(() => {
      O.current = !1;
    }, 60);
  }, []), ve = k.useCallback(() => O.current ? (O.current = !1, !0) : !1, []), be = u > Pt ? {
    transform: `translate3d(${j.x.toFixed(1)}px, ${j.y.toFixed(1)}px, 0) scale(${u})`,
    transformOrigin: "center center"
  } : void 0;
  return {
    viewportRef: f,
    zoom: u,
    isZoomed: u > Pt,
    dragging: ne,
    videoStyle: be,
    zoomIn: je,
    zoomOut: ie,
    resetZoom: de,
    consumeDragClick: ve,
    bindViewport: {
      onWheel: A,
      onPointerDown: me,
      onPointerMove: Z,
      onPointerUp: Ne,
      onPointerCancel: Ne
    }
  };
}
function Qc({ zoom: s, onZoomIn: f, onZoomOut: u, onReset: _, compact: j = !1 }) {
  const g = s > Pt;
  return /* @__PURE__ */ o.jsxs(
    "div",
    {
      className: `zoom-ctrl ${j ? "compact" : ""}`,
      onClick: (ne) => ne.stopPropagation(),
      onDoubleClick: (ne) => ne.stopPropagation(),
      children: [
        g && /* @__PURE__ */ o.jsxs(o.Fragment, { children: [
          /* @__PURE__ */ o.jsx(
            "button",
            {
              type: "button",
              className: "zoom-btn",
              onClick: u,
              disabled: s <= Pt,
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
              onClick: _,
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
function yp(s) {
  if (s === "localhost" || s === "127.0.0.1" || s.endsWith(".local") || /^10\./.test(s) || /^192\.168\./.test(s)) return !0;
  const f = /^172\.(\d+)\./.exec(s);
  return f ? Number(f[1]) >= 16 && Number(f[1]) <= 31 : !1;
}
function kp() {
  return typeof window > "u" || yp(window.location.hostname) ? "webrtc" : "fmp4";
}
function Ec(s, f) {
  const u = document.createElement("a");
  u.href = s, u.download = f, document.body.appendChild(u), u.click(), u.remove();
}
function wp({
  channel: s,
  encoding: f,
  selected: u = !1,
  featured: _ = !1,
  focusTitle: j,
  globalRetryTick: g = 0,
  onSelect: ne,
  onFocus: G,
  onOpenPlayback: T,
  onStatusChange: B
}) {
  const K = k.useRef(null), O = k.useRef(null), N = Bc(s.userChannel), [de, je] = k.useState(kp), [ie, A] = k.useState("connecting"), [me, Z] = k.useState(""), [Ne, ve] = k.useState(""), [be, I] = k.useState(0), [P, H] = k.useState(null);
  k.useEffect(() => {
    B == null || B(s.userChannel, ie, de);
  }, [s.userChannel, ie, de, B]), k.useEffect(() => {
    const V = new AbortController();
    let ee = null, ye = null, fe = null, R = null, F = !1;
    const $ = () => {
      ye !== null && (window.clearTimeout(ye), ye = null), fe !== null && (window.clearTimeout(fe), fe = null);
    }, c = () => {
      $(), R == null || R(), R = null;
      const L = O.current;
      L && (L.pause(), L.srcObject = null, L.hasAttribute("src") && (L.removeAttribute("src"), L.load())), ee && (ee.onconnectionstatechange = null, ee.ontrack = null, ee.close(), ee = null);
    }, w = () => {
      F || (c(), je("fmp4"));
    };
    async function U() {
      var L;
      A("connecting"), Z(""), ve("");
      try {
        ee = new RTCPeerConnection({
          iceServers: [{ urls: "stun:stun.l.google.com:19302" }]
        }), ee.addTransceiver("video", { direction: "recvonly" }), fe = window.setTimeout(() => {
          fe = null, F || w();
        }, 2500), ee.ontrack = (se) => {
          if (!(F || !O.current))
            if (se.streams && se.streams[0])
              O.current.srcObject = se.streams[0];
            else {
              const _e = new MediaStream([se.track]);
              O.current.srcObject = _e;
            }
        }, ee.onconnectionstatechange = () => {
          if (!ee || F) return;
          const se = ee.connectionState;
          if (se === "connected") {
            $();
            return;
          }
          if (se === "failed" || se === "closed") {
            w();
            return;
          }
          se === "disconnected" && ye === null && (ye = window.setTimeout(() => {
            ye = null, !(F || !ee) && ee.connectionState !== "connected" && (c(), A("error"), Z("WebRTC disconnesso"));
          }, 2500));
        };
        const X = await ee.createOffer();
        await ee.setLocalDescription(X), await bp(ee, 350);
        const pe = ((L = ee.localDescription) == null ? void 0 : L.sdp) ?? X.sdp ?? "", ge = await nt.negotiateWebRTC(s.userChannel, pe, V.signal);
        if (F || !ee) return;
        await ee.setRemoteDescription({ type: "answer", sdp: ge });
      } catch (X) {
        if (F || V.signal.aborted) return;
        if (X instanceof Error && X.message === "UNAUTHORIZED") {
          c(), A("error"), Z("Sessione scaduta");
          return;
        }
        w();
      }
    }
    async function S() {
      A("connecting"), Z(""), ve("");
      const L = O.current;
      if (L)
        try {
          R = await Vc({
            video: L,
            signal: V.signal,
            isLive: !0,
            fetchResponse: (X) => nt.fetchLiveStream(s.userChannel, X),
            onUnsupported: () => {
              nt.resolveLiveStreamUrl(s.userChannel, V.signal).then((X) => {
                F || ve(X);
              }).catch(() => {
              });
            }
          });
        } catch (X) {
          if (F || V.signal.aborted) return;
          A("error"), Z(X instanceof Error ? X.message : "Errore stream MP4");
        }
    }
    return window.addEventListener("pagehide", c), de === "webrtc" ? U() : S(), () => {
      F = !0, V.abort(), window.removeEventListener("pagehide", c), c();
    };
  }, [s.userChannel, de, be, g]);
  const q = () => {
    const V = K.current ?? O.current;
    V && (document.fullscreenElement ? document.exitFullscreen() : V.requestFullscreen && V.requestFullscreen());
  }, z = () => {
    ve(""), je((V) => V === "webrtc" ? "fmp4" : "webrtc"), I((V) => V + 1);
  }, Se = async () => {
    const V = O.current, ee = (/* @__PURE__ */ new Date()).toISOString().replace(/[:.]/g, "-").slice(0, 19);
    if (V && V.videoWidth > 0 && V.videoHeight > 0)
      try {
        const ye = document.createElement("canvas");
        ye.width = V.videoWidth, ye.height = V.videoHeight;
        const fe = ye.getContext("2d");
        if (fe) {
          fe.drawImage(V, 0, 0, ye.width, ye.height);
          const R = await new Promise((F) => ye.toBlob(F, "image/png"));
          if (R) {
            const F = URL.createObjectURL(R);
            Ec(F, `cam${s.userChannel}_${ee}.png`), window.setTimeout(() => URL.revokeObjectURL(F), 4e3);
            return;
          }
        }
      } catch {
      }
    try {
      const ye = await nt.resolveLiveSnapshotUrl(s.userChannel);
      Ec(ye, `cam${s.userChannel}_${ee}.jpg`);
    } catch {
    }
  }, ze = () => {
    const V = O.current;
    if (!V || de !== "fmp4" || !Ne || V.buffered.length === 0) return;
    const ee = V.buffered.end(V.buffered.length - 1);
    ee - V.currentTime > 3.5 && (V.currentTime = Math.max(0, ee - 0.4));
  }, ke = [];
  return f != null && f.frameRate && ke.push(`${f.frameRate} fps`), f != null && f.bitrateKbps && ke.push(`${f.bitrateKbps} kbps`), ke.length === 0 && P && ke.push(`${P.w}×${P.h}`), /* @__PURE__ */ o.jsxs(
    "div",
    {
      ref: K,
      className: `cam-tile ${u ? "selected" : ""} ${_ ? "featured" : ""}`,
      onClick: () => {
        N.consumeDragClick() || ne == null || ne();
      },
      onDoubleClick: G ?? q,
      children: [
        /* @__PURE__ */ o.jsxs("div", { className: "cam-hud-top", onClick: (V) => V.stopPropagation(), children: [
          /* @__PURE__ */ o.jsxs("div", { className: "hud-pill", children: [
            /* @__PURE__ */ o.jsx("span", { className: `dot ${ie === "live" ? "ok" : ie === "connecting" ? "warn" : "err"}` }),
            /* @__PURE__ */ o.jsxs("span", { className: "cam-id mono", children: [
              "CH ",
              s.userChannel
            ] }),
            /* @__PURE__ */ o.jsx("span", { className: "cam-name", children: s.name }),
            /* @__PURE__ */ o.jsx(
              "button",
              {
                type: "button",
                className: `proto-tag ${ie}`,
                onClick: z,
                title: "Cambia trasporto live (WebRTC / HTTPS MP4)",
                children: ie === "live" ? de === "webrtc" ? "WEBRTC" : "HTTPS MP4" : ie === "connecting" ? de === "webrtc" ? "WEBRTC…" : "MP4…" : "OFFLINE"
              }
            )
          ] }),
          /* @__PURE__ */ o.jsxs("div", { className: "hud-actions", children: [
            T && /* @__PURE__ */ o.jsx(
              "button",
              {
                type: "button",
                className: "hud-icon",
                title: "Apri playback",
                onClick: T,
                children: /* @__PURE__ */ o.jsx(Ri, { size: 14 })
              }
            ),
            /* @__PURE__ */ o.jsx(
              "button",
              {
                type: "button",
                className: "hud-icon",
                title: "Istantanea",
                onClick: () => void Se(),
                children: /* @__PURE__ */ o.jsx($a, { size: 13 })
              }
            ),
            /* @__PURE__ */ o.jsx(
              "button",
              {
                type: "button",
                className: "hud-icon",
                title: "Riconnetti",
                onClick: () => I((V) => V + 1),
                children: /* @__PURE__ */ o.jsx(Rr, { size: 13 })
              }
            ),
            /* @__PURE__ */ o.jsx(
              "button",
              {
                type: "button",
                className: "hud-icon",
                title: j ?? (G ? "Espandi" : "Schermo intero"),
                onClick: G ?? q,
                children: /* @__PURE__ */ o.jsx(Oa, { size: 13 })
              }
            )
          ] })
        ] }),
        /* @__PURE__ */ o.jsxs(
          "div",
          {
            ref: N.viewportRef,
            className: `cam-media-wrap ${N.isZoomed ? "zoomed" : ""} ${N.dragging ? "dragging" : ""}`,
            style: { touchAction: N.isZoomed ? "none" : "pan-y" },
            ...N.bindViewport,
            children: [
              /* @__PURE__ */ o.jsx(
                "video",
                {
                  ref: O,
                  src: de === "fmp4" && Ne ? Ne : void 0,
                  poster: Hc,
                  autoPlay: !0,
                  playsInline: !0,
                  muted: !0,
                  style: N.videoStyle,
                  onLoadedMetadata: (V) => {
                    const ee = V.currentTarget;
                    ee.videoWidth > 0 && ee.videoHeight > 0 && H({ w: ee.videoWidth, h: ee.videoHeight });
                  },
                  onLoadedData: () => A("live"),
                  onPlaying: () => A("live"),
                  onTimeUpdate: ze,
                  onError: (V) => {
                    if (de !== "fmp4" || !Ne && !V.currentTarget.src) return;
                    const ee = V.currentTarget.error;
                    (ee == null ? void 0 : ee.code) !== MediaError.MEDIA_ERR_ABORTED && (A("error"), Z("Stream MP4 non disponibile"));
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
                  ke.length > 0 && /* @__PURE__ */ o.jsx("div", { className: "telemetry mono hide-sm", children: ke.join(" · ") }),
                  /* @__PURE__ */ o.jsx(
                    Qc,
                    {
                      compact: !0,
                      zoom: N.zoom,
                      onZoomIn: N.zoomIn,
                      onZoomOut: N.zoomOut,
                      onReset: N.resetZoom
                    }
                  )
                ] })
              ] }),
              ie !== "live" && /* @__PURE__ */ o.jsxs("div", { className: "video-overlay", onClick: (V) => V.stopPropagation(), children: [
                /* @__PURE__ */ o.jsx("span", { children: ie === "connecting" ? de === "webrtc" ? "Avvio stream WebRTC..." : "Avvio stream HTTPS MP4..." : me || "Stream non disponibile" }),
                ie === "error" && /* @__PURE__ */ o.jsxs("button", { type: "button", className: "btn", onClick: () => I((V) => V + 1), children: [
                  /* @__PURE__ */ o.jsx(Rr, { size: 13 }),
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
function bp(s, f) {
  return s.iceGatheringState === "complete" ? Promise.resolve() : new Promise((u) => {
    const _ = window.setTimeout(() => {
      s.removeEventListener("icegatheringstatechange", j), u();
    }, f), j = () => {
      s.iceGatheringState === "complete" && (window.clearTimeout(_), s.removeEventListener("icegatheringstatechange", j), u());
    };
    s.addEventListener("icegatheringstatechange", j);
  });
}
const Gc = "life_dvr_live_layout", Sp = ["bento", "focus", "2x2", "2x3", "3x2", "3x3", "1x1"];
function Np() {
  try {
    const s = window.localStorage.getItem(Gc);
    if (s && Sp.includes(s)) return s;
  } catch {
  }
  return "bento";
}
function jp({
  channels: s,
  channelSettings: f,
  status: u,
  diskOverwrite: _,
  initialFocusChannel: j,
  onClearInitialFocus: g,
  onOpenPlayback: ne
}) {
  var c, w, U;
  const [G, T] = k.useState(Np), [B, K] = k.useState(((c = s[0]) == null ? void 0 : c.userChannel) ?? 1), [O, N] = k.useState(((w = s[0]) == null ? void 0 : w.userChannel) ?? 1), [de, je] = k.useState(0), [ie, A] = k.useState(0), [me, Z] = k.useState({}), Ne = k.useRef(null);
  k.useEffect(() => {
    try {
      window.localStorage.setItem(Gc, G);
    } catch {
    }
  }, [G]), k.useEffect(() => {
    s.length > 0 && (s.some((S) => S.userChannel === B) || K(s[0].userChannel), s.some((S) => S.userChannel === O) || N(s[0].userChannel));
  }, [s, B, O]), k.useEffect(() => {
    j !== void 0 && (K(j), N(j), T("1x1"), g == null || g());
  }, [j, g]);
  const ve = k.useCallback((S, L, X) => {
    Z((pe) => {
      const ge = pe[S];
      return ge && ge.state === L && ge.mode === X ? pe : { ...pe, [S]: { state: L, mode: X } };
    });
  }, []), be = k.useMemo(() => {
    const S = /* @__PURE__ */ new Map();
    for (const L of f ?? [])
      S.set(L.userChannel, L);
    return S;
  }, [f]), I = s.length > 4 ? Math.ceil(s.length / 4) : 1, P = Math.min(de, Math.max(0, I - 1)), H = s.length <= 4 ? 0 : Math.min(P * 4, Math.max(0, s.length - 4)), q = k.useMemo(() => {
    if (s.length === 0) return [];
    switch (G) {
      case "1x1":
        return s.filter((S) => S.userChannel === B);
      case "2x2":
        return s.slice(H, H + 4);
      case "focus": {
        const S = s.find((X) => X.userChannel === O) ?? s[0], L = s.filter((X) => X.userChannel !== S.userChannel);
        return [S, ...L];
      }
      default:
        return s;
    }
  }, [s, G, B, O, H]), z = s.find((S) => S.userChannel === B) ?? s[0] ?? null, Se = q.filter((S) => {
    var L;
    return ((L = me[S.userChannel]) == null ? void 0 : L.state) === "live";
  }).length, ze = q.reduce((S, L) => {
    var X, pe;
    return ((X = me[L.userChannel]) == null ? void 0 : X.state) !== "live" ? S : S + (((pe = be.get(L.userChannel)) == null ? void 0 : pe.bitrateKbps) ?? 0);
  }, 0), ke = s.filter((S) => S.recordMask !== 0).length, V = z ? (U = me[z.userChannel]) == null ? void 0 : U.mode : void 0, ee = () => {
    const S = Ne.current;
    S && (document.fullscreenElement ? document.exitFullscreen() : S.requestFullscreen && S.requestFullscreen());
  }, ye = (S, L) => {
    const X = G === "focus" && L === 0, pe = G === "focus" && L > 0;
    let ge, se;
    return pe ? (ge = () => {
      N(S.userChannel), K(S.userChannel);
    }, se = "Metti nel riquadro principale") : G !== "1x1" && (ge = () => {
      K(S.userChannel), N(S.userChannel), T("1x1");
    }, se = "Espandi (1×1)"), /* @__PURE__ */ o.jsx(
      wp,
      {
        channel: S,
        encoding: be.get(S.userChannel),
        selected: (z == null ? void 0 : z.userChannel) === S.userChannel,
        featured: X,
        focusTitle: se,
        globalRetryTick: ie,
        onSelect: () => K(S.userChannel),
        onFocus: ge,
        onOpenPlayback: () => ne(S.userChannel),
        onStatusChange: ve
      },
      S.userChannel
    );
  }, fe = q.length >= 4 ? 2 : 1, R = G === "1x1" || q.length <= 1 ? "cols-1" : G === "focus" ? "focus-matrix" : G === "2x2" || G === "2x3" ? "cols-2" : "cols-3", F = [
    { id: "bento", label: q.length >= 3 ? `2+${q.length - 2}` : "2+N", title: "2 riquadri grandi sopra + gli altri piccoli sotto" },
    { id: "focus", label: q.length >= 2 ? `1+${q.length - 1}` : "1+N", title: "1 riquadro grande principale + gli altri piccoli a lato" }
  ], $ = [
    { id: "1x1", label: "1×1", title: "Singola camera grande" },
    { id: "2x2", label: "2×2", title: "Griglia 2×2 (4 camere per pagina)" },
    { id: "2x3", label: "2×3", title: "Griglia uniforme 2 colonne" },
    { id: "3x2", label: "3×2", title: "Griglia uniforme 3 colonne" },
    ...s.length > 6 ? [{ id: "3x3", label: "3×3", title: "Griglia 3×3 (fino a 9 camere)" }] : []
  ];
  return /* @__PURE__ */ o.jsxs("div", { className: "live-stage", ref: Ne, children: [
    /* @__PURE__ */ o.jsxs("div", { className: "live-toolbar", children: [
      /* @__PURE__ */ o.jsxs("div", { className: "toolbar-left", children: [
        /* @__PURE__ */ o.jsxs("div", { className: "seg-group", title: "Layout misti (riquadri grandi + piccoli)", children: [
          /* @__PURE__ */ o.jsx("span", { className: "seg-prefix hide-sm", children: /* @__PURE__ */ o.jsx(ip, { size: 12 }) }),
          F.map((S) => /* @__PURE__ */ o.jsx(
            "button",
            {
              type: "button",
              className: `seg-item mono ${G === S.id ? "active" : ""}`,
              title: S.title,
              onClick: () => T(S.id),
              children: S.label
            },
            S.id
          ))
        ] }),
        /* @__PURE__ */ o.jsx("div", { className: "seg-group", title: "Griglie uniformi X×X", children: $.map((S) => /* @__PURE__ */ o.jsx(
          "button",
          {
            type: "button",
            className: `seg-item mono ${G === S.id ? "active" : ""}`,
            title: S.title,
            onClick: () => T(S.id),
            children: S.label
          },
          S.id
        )) }),
        G === "2x2" && s.length > 4 && /* @__PURE__ */ o.jsxs("div", { className: "seg-group mono", title: "Pagina camere 2×2", children: [
          /* @__PURE__ */ o.jsx(
            "button",
            {
              type: "button",
              className: "seg-item",
              style: { padding: "4px 6px" },
              onClick: () => je((S) => (S - 1 + I) % I),
              title: "Camere precedenti",
              children: /* @__PURE__ */ o.jsx(Ta, { size: 13 })
            }
          ),
          /* @__PURE__ */ o.jsxs("span", { style: { fontSize: 11, color: "var(--text-dim)", padding: "0 4px" }, children: [
            "CH ",
            H + 1,
            "–",
            Math.min(s.length, H + 4)
          ] }),
          /* @__PURE__ */ o.jsx(
            "button",
            {
              type: "button",
              className: "seg-item",
              style: { padding: "4px 6px" },
              onClick: () => je((S) => (S + 1) % I),
              title: "Camere successive",
              children: /* @__PURE__ */ o.jsx(Pa, { size: 13 })
            }
          )
        ] }),
        G === "1x1" && s.length > 0 && /* @__PURE__ */ o.jsx("div", { className: "seg-group wrap-pills", children: s.map((S) => /* @__PURE__ */ o.jsxs(
          "button",
          {
            type: "button",
            className: `seg-item ${S.userChannel === B ? "active" : ""}`,
            onClick: () => K(S.userChannel),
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
              className: `dot ${Se === q.length && q.length > 0 ? "ok" : Se > 0 ? "warn" : "err"}`
            }
          ),
          Se,
          "/",
          q.length,
          " stream attivi",
          ze > 0 ? ` · ~${(ze / 1e3).toFixed(1)} Mbps` : ""
        ] }),
        /* @__PURE__ */ o.jsxs(
          "button",
          {
            type: "button",
            className: "btn",
            onClick: () => A((S) => S + 1),
            title: "Riconnetti tutti gli stream",
            children: [
              /* @__PURE__ */ o.jsx(Rr, { size: 13 }),
              " Riconnetti"
            ]
          }
        ),
        /* @__PURE__ */ o.jsxs(
          "button",
          {
            type: "button",
            className: "btn hide-sm",
            onClick: ee,
            title: "Schermo intero",
            children: [
              /* @__PURE__ */ o.jsx(Oa, { size: 13 }),
              " Schermo intero"
            ]
          }
        )
      ] })
    ] }),
    q.length === 0 ? /* @__PURE__ */ o.jsx("div", { className: "card", style: { padding: 20, color: "var(--muted)" }, children: "Nessun canale configurato." }) : G === "bento" && q.length >= 3 ? /* @__PURE__ */ o.jsxs("div", { className: "bento-live", children: [
      /* @__PURE__ */ o.jsx("div", { className: "row-top", children: q.slice(0, fe).map((S, L) => ye(S, L)) }),
      /* @__PURE__ */ o.jsx(
        "div",
        {
          className: "row-bot",
          style: q.length - fe !== 3 ? { gridTemplateColumns: `repeat(${Math.min(4, q.length - fe)}, minmax(0, 1fr))` } : void 0,
          children: q.slice(fe).map((S, L) => ye(S, fe + L))
        }
      )
    ] }) : /* @__PURE__ */ o.jsx("div", { className: `cam-grid ${R}`, children: q.map(ye) }),
    z && /* @__PURE__ */ o.jsxs("div", { className: "live-footer", children: [
      /* @__PURE__ */ o.jsxs("div", { className: "footer-left", children: [
        /* @__PURE__ */ o.jsxs("span", { children: [
          "Selezione: ",
          /* @__PURE__ */ o.jsxs("strong", { style: { color: "var(--text)" }, children: [
            "CH ",
            z.userChannel,
            " · ",
            z.name
          ] })
        ] }),
        /* @__PURE__ */ o.jsx("span", { className: "sep hide-sm", children: "|" }),
        /* @__PURE__ */ o.jsxs("span", { className: "hide-sm", children: [
          "Trasporto:",
          " ",
          /* @__PURE__ */ o.jsx("span", { className: "mono", style: { color: "var(--text-dim)" }, children: V === "fmp4" ? "HTTPS fMP4" : "go2rtc WebRTC" })
        ] }),
        /* @__PURE__ */ o.jsx("span", { className: "sep hide-md", children: "|" }),
        /* @__PURE__ */ o.jsxs("span", { className: "hide-md", children: [
          "Registrazione attiva su ",
          ke,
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
          _ !== void 0 ? ` · ${_ ? "Sovrascrittura attiva" : "Sovrascrittura off"}` : ""
        ] }) : null,
        /* @__PURE__ */ o.jsxs(
          "button",
          {
            type: "button",
            className: "btn primary",
            style: { padding: "4px 10px", fontSize: 11.5 },
            onClick: () => ne(z.userChannel),
            children: [
              /* @__PURE__ */ o.jsx(Ri, { size: 13 }),
              " Apri Playback CH ",
              z.userChannel
            ]
          }
        )
      ] })
    ] })
  ] });
}
const Cp = [
  { label: "24h", span: 86400 },
  { label: "6h", span: 21600 },
  { label: "2h", span: 7200 },
  { label: "30m", span: 1800 },
  { label: "10m", span: 600 }
];
function ja(s) {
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
const Ep = k.memo(function({
  date: f,
  files: u,
  activeClip: _,
  currentDvrTs: j,
  clipRange: g,
  onMarkIn: ne,
  onMarkOut: G,
  onClearRange: T,
  onExportRange: B,
  onSeekTimestamp: K
}) {
  const O = k.useMemo(() => {
    const [c, w, U] = f.split("-").map(Number), S = Date.UTC(c, w - 1, U, 0, 0, 0) / 1e3;
    return { start: S, end: S + 86400 };
  }, [f]), [N, de] = k.useState(86400), [je, ie] = k.useState(O.start), [A, me] = k.useState(null), [Z, Ne] = k.useState(0), [ve, be] = k.useState(800);
  k.useEffect(() => {
    ie(O.start);
  }, [O.start]);
  const I = k.useRef(null);
  k.useEffect(() => {
    const c = I.current;
    if (!c || typeof ResizeObserver > "u") return;
    const w = new ResizeObserver((U) => {
      for (const S of U)
        S.contentRect.width > 0 && be(S.contentRect.width);
    });
    return w.observe(c), () => w.disconnect();
  }, []);
  const P = k.useRef({ active: !1, startX: 0, origViewStart: 0, moved: !1 }), H = An(je, O.start, O.end - N), q = H + N, z = (c, w) => {
    const U = An(c, 300, 86400), S = j >= O.start && j <= O.end ? j : H + N / 2, L = An(S - U / 2, O.start, O.end - U);
    de(U), ie(L);
  }, Se = () => {
    j >= O.start && j <= O.end && ie(An(j - N / 2, O.start, O.end - N));
  }, ze = k.useMemo(() => {
    const c = ve < 520;
    let w = c ? 14400 : 7200;
    N <= 600 ? w = c ? 120 : 60 : N <= 1800 ? w = c ? 600 : 300 : N <= 7200 ? w = c ? 1800 : 900 : N <= 21600 && (w = c ? 3600 : 1800);
    const U = Math.ceil(H / w) * w, S = [];
    for (let L = U; L <= q; L += w) {
      const X = (L - H) / N * 100;
      X >= 0 && X <= 96 && S.push({
        ts: L,
        pct: X,
        label: N <= 1800 ? Fn(L) : ja(L)
      });
    }
    return S;
  }, [H, q, N, ve]), ke = (c) => {
    const w = I.current;
    if (!w) return null;
    const U = w.getBoundingClientRect();
    if (U.width <= 0) return null;
    const S = An((c - U.left) / U.width, 0, 1);
    return { ts: Math.floor(H + S * N), pct: S * 100, width: U.width };
  }, V = (c) => {
    c.target.closest(".tl-range-pill") || (c.currentTarget.setPointerCapture(c.pointerId), P.current = {
      active: !0,
      startX: c.clientX,
      origViewStart: H,
      moved: !1
    });
  }, ee = (c) => {
    const w = ke(c.clientX);
    if (w && (me(w.ts), Ne(w.pct)), !P.current.active || !I.current) return;
    const U = c.clientX - P.current.startX;
    if (Math.abs(U) > 4 && (P.current.moved = !0), P.current.moved && N < 86400) {
      const S = I.current.getBoundingClientRect().width || 1, L = -U / S * N;
      ie(An(P.current.origViewStart + L, O.start, O.end - N));
    }
  }, ye = (c) => {
    c.currentTarget.hasPointerCapture(c.pointerId) && c.currentTarget.releasePointerCapture(c.pointerId);
    const w = P.current.moved;
    if (P.current.active = !1, !w) {
      const U = ke(c.clientX);
      U && K(U.ts);
    }
  }, fe = k.useMemo(() => A === null ? !1 : u.some((c) => A >= c.startTime && A <= c.stopTime), [u, A]), R = k.useMemo(() => u.some((c) => c.type !== 1), [u]), F = j >= H && j <= q ? (j - H) / N * 100 : null, $ = k.useMemo(() => {
    if (!g || g.stop <= g.start || g.stop < H || g.start > q) return null;
    const c = Math.max(0, (g.start - H) / N * 100), w = Math.min(100, (g.stop - H) / N * 100), U = Math.max(0.5, w - c);
    return {
      left: c,
      width: U,
      center: An(c + U / 2, 14, 86)
    };
  }, [g, H, q, N]);
  return /* @__PURE__ */ o.jsxs("div", { className: "card timeline-card", children: [
    /* @__PURE__ */ o.jsxs("div", { className: "tl-head", children: [
      /* @__PURE__ */ o.jsxs("div", { className: "tl-head-left", children: [
        /* @__PURE__ */ o.jsx("span", { style: { fontSize: 12, fontWeight: 600 }, children: "Timeline 24h" }),
        /* @__PURE__ */ o.jsx("div", { className: "seg-group mono", style: { padding: 2 }, children: Cp.map((c) => /* @__PURE__ */ o.jsx(
          "button",
          {
            type: "button",
            className: `seg-item ${N === c.span ? "active" : ""}`,
            style: { padding: "3px 8px", fontSize: 11 },
            onClick: () => z(c.span),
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
            onClick: () => z(Math.round(N / 2)),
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
            onClick: () => z(Math.round(N * 2)),
            title: "Allontana (Zoom out)",
            children: /* @__PURE__ */ o.jsx(Uc, { size: 13 })
          }
        ),
        N < 86400 && /* @__PURE__ */ o.jsxs(
          "button",
          {
            type: "button",
            className: "btn",
            style: { padding: "4px 9px", fontSize: 11 },
            onClick: Se,
            title: "Centra sul cursore corrente",
            children: [
              /* @__PURE__ */ o.jsx(np, { size: 13 }),
              " Playhead"
            ]
          }
        ),
        ne && G && j > 0 && /* @__PURE__ */ o.jsxs("div", { className: "seg-group mono", style: { padding: 2 }, children: [
          /* @__PURE__ */ o.jsxs(
            "button",
            {
              type: "button",
              className: "seg-item",
              style: { padding: "3px 7px", fontSize: 11 },
              onClick: ne,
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
              onClick: G,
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
        R && /* @__PURE__ */ o.jsxs("span", { className: "leg-item", children: [
          /* @__PURE__ */ o.jsx("span", { className: "swatch", style: { background: "var(--warn)" } }),
          "Evento"
        ] }),
        /* @__PURE__ */ o.jsxs("span", { className: "leg-item", children: [
          /* @__PURE__ */ o.jsx("span", { className: "swatch", style: { background: "var(--accent)" } }),
          "Attivo"
        ] }),
        g && /* @__PURE__ */ o.jsxs("span", { className: "leg-item", children: [
          /* @__PURE__ */ o.jsx("span", { className: "swatch", style: { background: "var(--ok)" } }),
          "Selezione clip"
        ] })
      ] }) })
    ] }),
    /* @__PURE__ */ o.jsxs(
      "div",
      {
        ref: I,
        className: "tl-track",
        onPointerDown: V,
        onPointerMove: ee,
        onPointerUp: ye,
        onPointerCancel: () => {
          P.current.active = !1;
        },
        onPointerLeave: () => {
          P.current.active || me(null);
        },
        children: [
          /* @__PURE__ */ o.jsx("div", { className: "tl-segs", children: u.map((c) => {
            if (c.stopTime < H || c.startTime > q) return null;
            const w = Math.max(0, (c.startTime - H) / N * 100), U = Math.min(100, (c.stopTime - H) / N * 100), S = Math.max(0.35, U - w), L = (_ == null ? void 0 : _.fileName) === c.fileName;
            return /* @__PURE__ */ o.jsx(
              "div",
              {
                className: `tl-seg ${L ? "active" : ""}`,
                style: { left: `${w}%`, width: `${S}%` },
                children: c.type !== 1 && /* @__PURE__ */ o.jsx("div", { className: "tl-motion", style: { left: 0, width: "100%" } })
              },
              c.fileName
            );
          }) }),
          $ && g && /* @__PURE__ */ o.jsxs(o.Fragment, { children: [
            /* @__PURE__ */ o.jsx(
              "div",
              {
                className: "tl-range",
                style: { left: `${$.left}%`, width: `${$.width}%` }
              }
            ),
            /* @__PURE__ */ o.jsxs("div", { className: "tl-range-pill mono", style: { left: `${$.center}%` }, children: [
              /* @__PURE__ */ o.jsxs("span", { children: [
                "IN ",
                ja(g.start),
                " – OUT ",
                ja(g.stop)
              ] }),
              B && /* @__PURE__ */ o.jsxs(
                "button",
                {
                  type: "button",
                  className: "tl-range-act",
                  onClick: () => B(g.start, Math.min(g.stop, g.start + 1800)),
                  title: "Esporta selezione (max 30 min)",
                  children: [
                    /* @__PURE__ */ o.jsx(_i, { size: 10 }),
                    " Esporta"
                  ]
                }
              ),
              T && /* @__PURE__ */ o.jsx(
                "button",
                {
                  type: "button",
                  className: "tl-range-act",
                  onClick: T,
                  title: "Annulla selezione",
                  children: /* @__PURE__ */ o.jsx(mp, { size: 10 })
                }
              )
            ] })
          ] }),
          A !== null && /* @__PURE__ */ o.jsxs(o.Fragment, { children: [
            /* @__PURE__ */ o.jsx("div", { className: "tl-hover", style: { left: `${Z}%` } }),
            /* @__PURE__ */ o.jsxs(
              "div",
              {
                className: `tl-tooltip mono ${fe ? "has-rec" : ""}`,
                style: { left: `${An(Z, 9, 91)}%` },
                children: [
                  Fn(A),
                  fe ? " · Reg. attiva" : ""
                ]
              }
            )
          ] }),
          F !== null && /* @__PURE__ */ o.jsx("div", { className: "tl-cursor", style: { left: `${F}%` } }),
          /* @__PURE__ */ o.jsx("div", { className: "tl-ticks", children: ze.map((c) => /* @__PURE__ */ o.jsx("div", { className: "tl-tick mono", style: { left: `${c.pct}%` }, children: c.label }, c.ts)) })
        ]
      }
    )
  ] });
}), Zc = ["Gen", "Feb", "Mar", "Apr", "Mag", "Giu", "Lug", "Ago", "Set", "Ott", "Nov", "Dic"], zp = [0.5, 1, 2, 4];
function Ca() {
  const s = /* @__PURE__ */ new Date(), f = s.getFullYear(), u = String(s.getMonth() + 1).padStart(2, "0"), _ = String(s.getDate()).padStart(2, "0");
  return `${f}-${u}-${_}`;
}
function zc(s) {
  const [, f, u] = s.split("-").map(Number);
  return `${u} ${Zc[(f - 1) % 12] ?? String(f).padStart(2, "0")}`;
}
function gl(s) {
  const f = Math.max(0, Math.floor(s)), u = Math.floor(f / 3600), _ = Math.floor(f % 3600 / 60), j = f % 60;
  return u > 0 ? `${u}h ${String(_).padStart(2, "0")}m` : `${String(_).padStart(2, "0")}:${String(j).padStart(2, "0")}`;
}
function Mp({ channels: s, initialChannel: f }) {
  var Sl, Nl;
  const [u, _] = k.useState(f ?? ((Sl = s[0]) == null ? void 0 : Sl.userChannel) ?? 1), [j, g] = k.useState(Ca), [ne, G] = k.useState(() => {
    const [m, W] = Ca().split("-").map(Number);
    return { year: m, monthIdx: W - 1 };
  }), [T, B] = k.useState(null), [K, O] = k.useState(!1), [N, de] = k.useState([]), [je, ie] = k.useState(!1), [A, me] = k.useState(""), [Z, Ne] = k.useState(!0), [ve, be] = k.useState("all"), [I, P] = k.useState(() => /* @__PURE__ */ new Set()), [H, q] = k.useState(null), [z, Se] = k.useState(null), [ze, ke] = k.useState(0), [V, ee] = k.useState(0), [ye, fe] = k.useState(0), [R, F] = k.useState(0), [$, c] = k.useState(!1), [w, U] = k.useState(!0), [S, L] = k.useState(1), [X, pe] = k.useState(!1), [ge, se] = k.useState(!1), [_e, Ze] = k.useState(""), [gn, Zt] = k.useState(null), [_t, Xt] = k.useState(""), Xe = k.useRef(null), on = k.useRef(null), vt = k.useRef(null), Rt = k.useRef(0), rt = k.useRef(!1), ut = k.useRef(!1), Ve = Bc(u), We = () => {
    vt.current !== null && (window.clearTimeout(vt.current), vt.current = null), se(!1);
  }, Un = () => {
    vt.current === null && (vt.current = window.setTimeout(() => {
      vt.current = null, se(!0);
    }, 220));
  };
  k.useEffect(() => () => {
    vt.current !== null && window.clearTimeout(vt.current);
  }, []), k.useEffect(() => {
    f && _(f);
  }, [f]), k.useEffect(() => {
    const [m, W] = j.split("-").map(Number);
    m && W && G({ year: m, monthIdx: W - 1 });
  }, [j]);
  const Hn = async (m = u, W = !1) => {
    O(!0);
    try {
      const re = await nt.playbackDates(m, W);
      B(re), re.maxDate && g((ue) => ue > re.maxDate || !re.dates.includes(ue) ? re.maxDate : ue);
    } catch {
    } finally {
      O(!1);
    }
  };
  k.useEffect(() => {
    B(null), Hn(u, !1);
  }, [u]);
  const Vn = async (m = u, W = j, re = !1) => {
    const ue = ++Rt.current;
    ie(!0), me("");
    try {
      const De = await nt.playbackFiles(m, W);
      if (ue !== Rt.current) return;
      if (de(De.files), P(/* @__PURE__ */ new Set()), De.files.length > 0 && re) {
        const Te = De.files[De.files.length - 1];
        We(), pe(!1), Ze(""), F(0), Se(Te), ke(Te.startTime), ee((Kt) => Kt + 1), c(!1);
      }
    } catch (De) {
      if (ue !== Rt.current) return;
      me(De instanceof Error ? De.message : "Errore ricerca registrazioni"), de([]);
    } finally {
      ue === Rt.current && ie(!1);
    }
  };
  k.useEffect(() => {
    We(), pe(!1), Ze(""), Se(null), ke(0), fe(0), F(0), be("all"), q(null), Vn(u, j, !0);
  }, [u, j]);
  const Dt = (T == null ? void 0 : T.maxDate) || Ca(), jt = T == null ? void 0 : T.minDate, ar = (m) => {
    if (m) {
      if (Dt && m > Dt) {
        g(Dt);
        return;
      }
      if (jt && m < jt) {
        g(jt);
        return;
      }
      g(m);
    }
  }, mt = k.useMemo(() => {
    const [m, W, re] = j.split("-").map(Number), ue = Date.UTC(m, W - 1, re, 0, 0, 0) / 1e3;
    return { start: ue, end: ue + 86400 };
  }, [j]), Je = (m, W) => {
    const re = Math.max(m.startTime, Math.min(m.stopTime - 2, Math.floor(W)));
    We(), rt.current = !1, ut.current = !1, pe(!1), Ze(""), F(0), Se(m), ke(re), ee((ue) => ue + 1), fe(0), Zt(null), c(!1);
  }, vn = (m) => {
    if (N.length === 0) return;
    const W = N.find((re) => m >= re.startTime && m <= re.stopTime) ?? N.reduce(
      (re, ue) => Math.abs(ue.startTime - m) < Math.abs(re.startTime - m) ? ue : re
    );
    Je(W, m);
  }, xt = z ? Math.max(1, z.stopTime - z.startTime) : 0, Be = z ? Math.min(z.stopTime, ze + Math.floor(ye)) : 0, Wn = z ? Math.max(0, Math.min(xt, Be - z.startTime)) : 0, xe = gn !== null ? gn : Wn, v = z ? z.startTime + xe : 0, ce = xt > 0 ? Math.min(100, Math.max(0, xe / xt * 100)) : 0;
  k.useEffect(() => {
    if (!z) {
      Xt("");
      return;
    }
    const m = Xe.current;
    if (!m) return;
    const W = new AbortController();
    let re = !1, ue = null;
    ut.current = !1, Xt("");
    const De = () => {
      ue == null || ue(), ue = null, m.pause(), m.srcObject = null, m.hasAttribute("src") && (m.removeAttribute("src"), m.load());
    };
    return window.addEventListener("pagehide", De), Vc({
      video: m,
      signal: W.signal,
      isLive: !1,
      fetchResponse: (Te) => nt.fetchPlaybackStream(u, z.startTime, z.stopTime, ze, Te),
      onUnsupported: () => {
        nt.resolvePlaybackStreamUrl(u, z.startTime, z.stopTime, ze, W.signal).then((Te) => {
          re || Xt(Te);
        }).catch((Te) => {
          re || W.signal.aborted || (We(), c(!0), Ze(Te instanceof Error ? Te.message : "Errore avvio playback"));
        });
      },
      onAutoMuted: () => U(!0),
      onBufferReady: () => Ze(""),
      onProgress: () => Bn(),
      onStreamEnd: ({ bufferedEndSec: Te }) => {
        const Kt = z.stopTime - ze;
        Kt > 20 && Kt - Te > 12 && (ut.current = !0);
      }
    }).then((Te) => {
      re ? Te() : ue = Te;
    }).catch((Te) => {
      re || W.signal.aborted || (We(), c(!0), Ze(Te instanceof Error ? Te.message : "Impossibile caricare questo punto dal DVR."));
    }), () => {
      re = !0, W.abort(), window.removeEventListener("pagehide", De), De();
    };
  }, [u, z, ze, V]);
  const Ie = async (m, W) => {
    try {
      const re = await nt.resolvePlaybackDownloadUrl(u, m, W), ue = document.createElement("a");
      ue.href = re, ue.download = "", document.body.appendChild(ue), ue.click(), ue.remove();
    } catch (re) {
      me(re instanceof Error ? re.message : "Errore download clip");
    }
  }, Ye = async () => {
    const m = N.filter((W) => I.has(W.fileName));
    for (let W = 0; W < m.length; W++)
      await Ie(m[W].startTime, m[W].stopTime), W + 1 < m.length && await new Promise((re) => window.setTimeout(re, 250));
  }, Ct = () => {
    const m = Xe.current;
    if (!m || m.videoWidth === 0 || m.videoHeight === 0) return;
    const W = document.createElement("canvas");
    W.width = m.videoWidth, W.height = m.videoHeight;
    const re = W.getContext("2d");
    re && (re.drawImage(m, 0, 0, W.width, W.height), W.toBlob((ue) => {
      if (!ue) return;
      const De = URL.createObjectURL(ue), Te = document.createElement("a");
      Te.href = De, Te.download = `pb_cam${u}_${j}_${Fn(v || Be).replace(/:/g, "")}.png`, document.body.appendChild(Te), Te.click(), Te.remove(), window.setTimeout(() => URL.revokeObjectURL(De), 4e3);
    }, "image/png"));
  }, Ue = z ? N.findIndex((m) => m.fileName === z.fileName) : -1, yl = ((Nl = s.find((m) => m.userChannel === u)) == null ? void 0 : Nl.name) || `Camera ${u}`, kl = () => {
    if (ut.current) {
      We(), c(!0), Ze("Playback interrotto prima della fine (sessione occupata da un altro utente o disconnessione DVR).");
      return;
    }
    if (Ue >= 0 && Ue + 1 < N.length) {
      const m = N[Ue + 1];
      Je(m, m.startTime);
    } else
      c(!0);
  }, sr = () => {
    const m = Xe.current;
    m && (m.paused ? (m.play(), c(!1)) : (m.pause(), c(!0)));
  }, wl = () => {
    const m = Xe.current;
    m && (m.muted = !m.muted, U(m.muted));
  }, bl = (m) => {
    L(m), Xe.current && (Xe.current.playbackRate = m);
  }, Dr = () => {
    const m = on.current;
    m && (document.fullscreenElement ? document.exitFullscreen() : m.requestFullscreen && m.requestFullscreen());
  }, Bn = () => {
    const m = Xe.current;
    if (!m || !z || xt <= 0 || m.buffered.length === 0) return;
    const W = ze + m.buffered.end(m.buffered.length - 1), re = Math.min(100, Math.max(0, (W - z.startTime) / xt * 100));
    F((ue) => Math.abs(re - ue) >= 0.5 ? re : ue);
  }, an = k.useMemo(() => {
    let m = 0, W = 0;
    const re = /* @__PURE__ */ new Set();
    for (const ue of N)
      m += Math.max(0, ue.stopTime - ue.startTime), W += ue.size, re.add(Fn(ue.startTime).slice(0, 2));
    return {
      durationLabel: gl(m),
      sizeGb: (W / (1024 * 1024 * 1024)).toFixed(1),
      hours: Array.from(re).sort()
    };
  }, [N]), Qn = k.useMemo(() => {
    let m = N;
    return ve !== "all" && (m = m.filter((W) => Fn(W.startTime).slice(0, 2) === ve)), Z ? [...m].reverse() : m;
  }, [N, ve, Z]), Yt = k.useMemo(() => {
    let m = 0, W = 0;
    for (const re of N)
      I.has(re.fileName) && (m++, W += re.size);
    return { count: m, bytes: W };
  }, [N, I]), Di = (m) => {
    P((W) => {
      const re = new Set(W);
      return re.has(m) ? re.delete(m) : re.add(m), re;
    });
  }, xn = k.useMemo(() => new Set((T == null ? void 0 : T.dates) ?? []), [T]), ur = k.useMemo(() => {
    const m = (new Date(Date.UTC(ne.year, ne.monthIdx, 1)).getUTCDay() + 6) % 7, W = new Date(Date.UTC(ne.year, ne.monthIdx + 1, 0)).getUTCDate(), re = [];
    for (let ue = 0; ue < m; ue++) re.push(null);
    for (let ue = 1; ue <= W; ue++) {
      const De = `${ne.year}-${String(ne.monthIdx + 1).padStart(2, "0")}-${String(ue).padStart(2, "0")}`, Te = !!(Dt && De > Dt || jt && De < jt);
      re.push({
        day: ue,
        ymd: De,
        avail: xn.has(De),
        selected: De === j,
        disabled: Te
      });
    }
    return re;
  }, [ne, xn, j, jt, Dt]), Gn = (m) => {
    G((W) => {
      const re = new Date(Date.UTC(W.year, W.monthIdx + m, 1));
      return { year: re.getUTCFullYear(), monthIdx: re.getUTCMonth() };
    });
  }, cr = z ? Math.max(z.startTime, Be - 60) : 0, Li = z ? Math.min(z.stopTime, cr + 120) : 0;
  return /* @__PURE__ */ o.jsxs("div", { className: "pb-view", children: [
    /* @__PURE__ */ o.jsxs("div", { className: "pb-topbar", children: [
      /* @__PURE__ */ o.jsx("div", { className: "pb-left-filters", children: /* @__PURE__ */ o.jsx("div", { className: "seg-group wrap-pills", children: s.map((m) => /* @__PURE__ */ o.jsxs(
        "button",
        {
          type: "button",
          className: `seg-item ${m.userChannel === u ? "active" : ""}`,
          onClick: () => _(m.userChannel),
          children: [
            "CH ",
            m.userChannel,
            " · ",
            m.name
          ]
        },
        m.userChannel
      )) }) }),
      /* @__PURE__ */ o.jsx("div", { className: "pb-right-filters", children: /* @__PURE__ */ o.jsxs(
        "button",
        {
          type: "button",
          className: "btn",
          disabled: je || K,
          onClick: () => {
            Hn(u, !0), Vn(u, j, !1);
          },
          title: "Ricarica date e registrazioni dal DVR",
          children: [
            /* @__PURE__ */ o.jsx(Rr, { size: 13 }),
            " Aggiorna"
          ]
        }
      ) })
    ] }),
    A && /* @__PURE__ */ o.jsx("div", { className: "card alert-err", children: A }),
    /* @__PURE__ */ o.jsxs("div", { className: "pb-grid", children: [
      /* @__PURE__ */ o.jsxs("div", { className: "pb-main", children: [
        /* @__PURE__ */ o.jsxs("div", { className: "card player-card", ref: on, children: [
          z && /* @__PURE__ */ o.jsxs("div", { className: "video-top-hud", onClick: (m) => m.stopPropagation(), children: [
            /* @__PURE__ */ o.jsxs("div", { className: "pb-badge", children: [
              /* @__PURE__ */ o.jsx("span", { className: "dot accent" }),
              /* @__PURE__ */ o.jsxs("strong", { children: [
                "CH ",
                u,
                " · ",
                yl
              ] }),
              /* @__PURE__ */ o.jsx("span", { className: "mono", style: { color: "var(--accent)" }, children: Fn(v) }),
              /* @__PURE__ */ o.jsx("span", { className: "hide-sm", style: { color: "var(--muted)" }, children: "·" }),
              /* @__PURE__ */ o.jsxs("span", { className: "mono hide-sm", style: { opacity: 0.85 }, children: [
                "Seg. ",
                Ue >= 0 ? Ue + 1 : "-",
                "/",
                N.length,
                " (",
                gl(xt),
                ")"
              ] })
            ] }),
            /* @__PURE__ */ o.jsxs("div", { className: "pb-actions-hud", children: [
              /* @__PURE__ */ o.jsxs(
                "button",
                {
                  type: "button",
                  className: "glass-btn",
                  disabled: !X,
                  onClick: Ct,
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
                  onClick: () => void Ie(cr, Li),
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
                  onClick: () => void Ie(z.startTime, z.stopTime),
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
              ref: Ve.viewportRef,
              className: `video-stage ${Ve.isZoomed ? "zoomed" : ""} ${Ve.dragging ? "dragging" : ""}`,
              onClick: () => {
                Ve.consumeDragClick() || sr();
              },
              style: {
                cursor: Ve.isZoomed ? Ve.dragging ? "grabbing" : "grab" : z ? "pointer" : "default",
                touchAction: Ve.isZoomed ? "none" : "pan-y"
              },
              ...Ve.bindViewport,
              children: z ? /* @__PURE__ */ o.jsxs(o.Fragment, { children: [
                /* @__PURE__ */ o.jsx(
                  "video",
                  {
                    ref: Xe,
                    src: _t || void 0,
                    poster: Hc,
                    autoPlay: !0,
                    playsInline: !0,
                    muted: w,
                    style: Ve.videoStyle,
                    onLoadedData: () => {
                      pe(!0), We(), Bn(), Xe.current && (Xe.current.playbackRate = S);
                    },
                    onCanPlay: () => {
                      pe(!0), We(), Ze("");
                    },
                    onProgress: Bn,
                    onTimeUpdate: () => {
                      Xe.current && fe(Xe.current.currentTime), Bn(), We();
                    },
                    onPlaying: () => {
                      pe(!0), We(), Ze(""), c(!1);
                    },
                    onPause: () => {
                      We(), c(!0);
                    },
                    onWaiting: () => {
                      _e || Un();
                    },
                    onStalled: () => {
                      _e || Un();
                    },
                    onError: (m) => {
                      const W = m.currentTarget.error;
                      (W == null ? void 0 : W.code) !== MediaError.MEDIA_ERR_ABORTED && (!_t && !m.currentTarget.src || (We(), c(!0), Ze("Impossibile caricare questo punto dal DVR.")));
                    },
                    onEnded: kl
                  },
                  `${u}-${z.fileName}-${ze}-${V}`
                ),
                /* @__PURE__ */ o.jsx("div", { className: "cam-grad-top" }),
                !X && !_e && /* @__PURE__ */ o.jsx("div", { className: "video-overlay", style: { pointerEvents: "none" }, children: "Connessione stream playback dal DVR..." }),
                X && ge && !_e && /* @__PURE__ */ o.jsx("div", { className: "video-buffer-pill", children: "Buffer DVR..." }),
                _e && /* @__PURE__ */ o.jsxs("div", { className: "video-overlay", onClick: (m) => m.stopPropagation(), children: [
                  /* @__PURE__ */ o.jsx("span", { children: _e }),
                  /* @__PURE__ */ o.jsxs(
                    "button",
                    {
                      type: "button",
                      className: "btn solid",
                      onClick: () => Je(
                        z,
                        ut.current ? Math.max(ze, Be) : ze
                      ),
                      children: [
                        /* @__PURE__ */ o.jsx(Rr, { size: 13 }),
                        " ",
                        ut.current ? "Riprendi da qui" : "Riprova"
                      ]
                    }
                  )
                ] })
              ] }) : /* @__PURE__ */ o.jsx("div", { className: "video-overlay", children: je ? "Ricerca registrazioni sul DVR..." : "Nessuna registrazione disponibile per questa data" })
            }
          ),
          z && /* @__PURE__ */ o.jsxs("div", { className: "transport", children: [
            /* @__PURE__ */ o.jsxs("div", { className: "scrub-row", children: [
              /* @__PURE__ */ o.jsx("span", { className: "mono-time mono", children: gl(xe) }),
              /* @__PURE__ */ o.jsxs("div", { className: "scrub-visual-wrap", children: [
                /* @__PURE__ */ o.jsxs("div", { className: "scrub-track", children: [
                  /* @__PURE__ */ o.jsx("div", { className: "scrub-buffer", style: { width: `${R}%` } }),
                  /* @__PURE__ */ o.jsx("div", { className: "scrub-fill", style: { width: `${ce}%` } }),
                  /* @__PURE__ */ o.jsx("div", { className: "scrub-thumb", style: { left: `${ce}%` } })
                ] }),
                /* @__PURE__ */ o.jsx(
                  "input",
                  {
                    type: "range",
                    className: "clip-scrubber-overlay",
                    "aria-label": "Posizione nel segmento",
                    min: 0,
                    max: xt,
                    step: 1,
                    value: xe,
                    onPointerDown: () => {
                      rt.current = !0;
                    },
                    onTouchStart: () => {
                      rt.current = !0;
                    },
                    onChange: (m) => Zt(Number(m.target.value)),
                    onPointerUp: (m) => {
                      rt.current && (rt.current = !1, Je(z, z.startTime + Number(m.currentTarget.value)));
                    },
                    onPointerCancel: (m) => {
                      rt.current && (rt.current = !1, Je(z, z.startTime + Number(m.currentTarget.value)));
                    },
                    onTouchEnd: (m) => {
                      rt.current && (rt.current = !1, Je(z, z.startTime + Number(m.currentTarget.value)));
                    },
                    onKeyUp: (m) => {
                      (m.key === "ArrowLeft" || m.key === "ArrowRight") && Je(z, z.startTime + Number(m.target.value));
                    }
                  }
                )
              ] }),
              /* @__PURE__ */ o.jsx("span", { className: "mono-time mono", style: { textAlign: "right" }, children: gl(xt) })
            ] }),
            /* @__PURE__ */ o.jsxs("div", { className: "ctrl-row", children: [
              /* @__PURE__ */ o.jsxs("div", { className: "ctrl-left", children: [
                /* @__PURE__ */ o.jsx(
                  "button",
                  {
                    type: "button",
                    className: "btn icon-only",
                    disabled: Ue <= 0,
                    onClick: () => Ue > 0 && Je(N[Ue - 1], N[Ue - 1].startTime),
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
                    onClick: sr,
                    title: $ ? "Riproduci" : "Pausa",
                    children: $ ? /* @__PURE__ */ o.jsx(bc, { size: 14, fill: "currentColor" }) : /* @__PURE__ */ o.jsx(wc, { size: 14, fill: "currentColor" })
                  }
                ),
                /* @__PURE__ */ o.jsx(
                  "button",
                  {
                    type: "button",
                    className: "btn icon-only",
                    disabled: Ue < 0 || Ue >= N.length - 1,
                    onClick: () => Ue >= 0 && Ue < N.length - 1 && Je(N[Ue + 1], N[Ue + 1].startTime),
                    title: "Segmento successivo",
                    children: /* @__PURE__ */ o.jsx(Pa, { size: 14 })
                  }
                ),
                /* @__PURE__ */ o.jsx("button", { type: "button", className: "btn icon-only", onClick: wl, title: "Audio", children: w ? /* @__PURE__ */ o.jsx(pp, { size: 14 }) : /* @__PURE__ */ o.jsx(fp, { size: 14 }) })
              ] }),
              /* @__PURE__ */ o.jsx("div", { className: "ctrl-center", children: /* @__PURE__ */ o.jsxs("div", { className: "step-strip mono", children: [
                [-300, -60, -15, -5].map((m) => /* @__PURE__ */ o.jsx(
                  "button",
                  {
                    type: "button",
                    className: "step-btn",
                    onClick: () => vn(Be + m),
                    children: m <= -60 ? `${m / 60}m` : `${m}s`
                  },
                  m
                )),
                /* @__PURE__ */ o.jsx("span", { className: "step-div" }),
                [5, 15, 60, 300].map((m) => /* @__PURE__ */ o.jsxs(
                  "button",
                  {
                    type: "button",
                    className: "step-btn",
                    onClick: () => vn(Be + m),
                    children: [
                      "+",
                      m >= 60 ? `${m / 60}m` : `${m}s`
                    ]
                  },
                  m
                ))
              ] }) }),
              /* @__PURE__ */ o.jsxs("div", { className: "ctrl-right", children: [
                /* @__PURE__ */ o.jsx("div", { className: "seg-group mono", style: { padding: 2 }, children: zp.map((m) => /* @__PURE__ */ o.jsxs(
                  "button",
                  {
                    type: "button",
                    className: `seg-item ${S === m ? "active" : ""}`,
                    style: { padding: "3px 7px", fontSize: 11 },
                    onClick: () => bl(m),
                    children: [
                      m,
                      "×"
                    ]
                  },
                  m
                )) }),
                /* @__PURE__ */ o.jsx(
                  Qc,
                  {
                    zoom: Ve.zoom,
                    onZoomIn: Ve.zoomIn,
                    onZoomOut: Ve.zoomOut,
                    onReset: Ve.resetZoom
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
          Ep,
          {
            date: j,
            files: N,
            activeClip: z,
            currentDvrTs: Be,
            clipRange: H,
            onMarkIn: () => {
              Be && q((m) => ({
                start: Be,
                stop: m && m.stop > Be ? m.stop : Math.min(mt.end, Be + 120)
              }));
            },
            onMarkOut: () => {
              Be && q((m) => ({
                start: m && m.start < Be ? m.start : Math.max(mt.start, Be - 120),
                stop: Be
              }));
            },
            onClearRange: () => q(null),
            onExportRange: (m, W) => void Ie(m, W),
            onSeekTimestamp: vn
          }
        )
      ] }),
      /* @__PURE__ */ o.jsxs("aside", { className: "pb-sidebar", children: [
        /* @__PURE__ */ o.jsxs("div", { className: "card cal-card", children: [
          /* @__PURE__ */ o.jsxs("div", { className: "card-hdr", children: [
            /* @__PURE__ */ o.jsxs("span", { className: "card-title", children: [
              /* @__PURE__ */ o.jsx(ep, { size: 14, color: "var(--accent)" }),
              "Giorni disponibili · ",
              Zc[ne.monthIdx],
              " ",
              ne.year
            ] }),
            /* @__PURE__ */ o.jsxs("div", { style: { display: "flex", gap: 4 }, children: [
              /* @__PURE__ */ o.jsx("button", { type: "button", className: "sm-btn", onClick: () => Gn(-1), title: "Mese precedente", children: /* @__PURE__ */ o.jsx(Ta, { size: 13 }) }),
              /* @__PURE__ */ o.jsx("button", { type: "button", className: "sm-btn", onClick: () => Gn(1), title: "Mese successivo", children: /* @__PURE__ */ o.jsx(Pa, { size: 13 }) })
            ] })
          ] }),
          /* @__PURE__ */ o.jsxs("div", { className: "cal-grid", children: [
            ["L", "M", "M", "G", "V", "S", "D"].map((m, W) => /* @__PURE__ */ o.jsx("div", { className: "cal-dow", children: m }, W)),
            ur.map(
              (m, W) => m === null ? /* @__PURE__ */ o.jsx("div", { className: "cal-day empty" }, `e-${W}`) : /* @__PURE__ */ o.jsx(
                "button",
                {
                  type: "button",
                  disabled: m.disabled,
                  className: `cal-day mono ${m.avail ? "avail" : ""} ${m.selected ? "selected" : ""}`,
                  onClick: () => ar(m.ymd),
                  children: m.day
                },
                m.ymd
              )
            )
          ] }),
          /* @__PURE__ */ o.jsxs("div", { className: "cal-foot", children: [
            /* @__PURE__ */ o.jsxs("span", { children: [
              /* @__PURE__ */ o.jsx("span", { className: "dot ok", style: { marginRight: 5 } }),
              T != null && T.dates.length ? `${T.dates.length} giorni (${zc(T.dates[0])}–${zc(
                T.dates[T.dates.length - 1]
              )})` : K ? "Scansione giorni..." : "Nessun archivio"
            ] }),
            /* @__PURE__ */ o.jsxs("span", { className: "mono", style: { color: "var(--text-dim)" }, children: [
              N.length,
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
                Qn.length,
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
                value: ve,
                onChange: (m) => be(m.target.value),
                children: [
                  /* @__PURE__ */ o.jsx("option", { value: "all", children: "Tutte le ore" }),
                  an.hours.map((m) => /* @__PURE__ */ o.jsxs("option", { value: m, children: [
                    "Ore ",
                    m,
                    ":xx"
                  ] }, m))
                ]
              }
            ),
            /* @__PURE__ */ o.jsx(
              "button",
              {
                type: "button",
                className: "mini-select",
                onClick: () => Ne((m) => !m),
                style: { cursor: "pointer" },
                children: Z ? "Recenti ↓" : "Mattina ↑"
              }
            )
          ] }),
          Yt.count > 0 && /* @__PURE__ */ o.jsxs("div", { className: "seg-bulk-bar", children: [
            /* @__PURE__ */ o.jsxs("span", { children: [
              /* @__PURE__ */ o.jsx("strong", { children: Yt.count }),
              " ",
              Yt.count === 1 ? "segmento" : "segmenti",
              " (",
              Sc(Yt.bytes),
              ")"
            ] }),
            /* @__PURE__ */ o.jsxs("div", { style: { display: "flex", alignItems: "center", gap: 8 }, children: [
              /* @__PURE__ */ o.jsxs(
                "button",
                {
                  type: "button",
                  className: "tl-range-act",
                  style: { color: "var(--accent)", fontWeight: 600 },
                  onClick: () => void Ye(),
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
                  onClick: () => P(/* @__PURE__ */ new Set()),
                  children: "Pulisci"
                }
              )
            ] })
          ] }),
          Qn.length === 0 ? /* @__PURE__ */ o.jsx("p", { style: { color: "var(--muted)", fontSize: 12.5 }, children: je ? "Caricamento segmenti..." : "Nessuna registrazione trovata per i filtri selezionati." }) : /* @__PURE__ */ o.jsx("div", { className: "seg-list", children: Qn.map((m) => {
            const W = (z == null ? void 0 : z.fileName) === m.fileName, re = I.has(m.fileName), ue = Math.max(1, m.stopTime - m.startTime), De = W ? Math.min(100, Math.max(0, Wn / ue * 100)) : 0;
            return /* @__PURE__ */ o.jsxs("div", { className: `seg-row ${W ? "active" : ""}`, children: [
              /* @__PURE__ */ o.jsx(
                "button",
                {
                  type: "button",
                  className: `chk ${re ? "checked" : ""}`,
                  onClick: () => Di(m.fileName),
                  "aria-label": "Seleziona segmento",
                  children: re && /* @__PURE__ */ o.jsx(Ma, { size: 11, strokeWidth: 3 })
                }
              ),
              /* @__PURE__ */ o.jsxs("div", { className: "seg-info", children: [
                /* @__PURE__ */ o.jsxs("div", { className: "seg-time-line", children: [
                  /* @__PURE__ */ o.jsxs("span", { className: "seg-time mono", children: [
                    Fn(m.startTime),
                    " → ",
                    Fn(m.stopTime)
                  ] }),
                  /* @__PURE__ */ o.jsx("span", { className: "seg-dur mono", children: gl(ue) })
                ] }),
                /* @__PURE__ */ o.jsxs("div", { className: "seg-meta", children: [
                  /* @__PURE__ */ o.jsx("span", { className: "mono", children: Sc(m.size) }),
                  /* @__PURE__ */ o.jsx("span", { children: "·" }),
                  /* @__PURE__ */ o.jsx("span", { children: m.type === 1 ? "Continuo" : `Evento (${m.type})` })
                ] }),
                W && /* @__PURE__ */ o.jsx("div", { className: "seg-prog", children: /* @__PURE__ */ o.jsx("div", { style: { width: `${De}%` } }) })
              ] }),
              /* @__PURE__ */ o.jsxs("div", { className: "seg-btns", children: [
                /* @__PURE__ */ o.jsx(
                  "button",
                  {
                    type: "button",
                    className: "sm-btn play",
                    onClick: () => W ? sr() : Je(m, m.startTime),
                    title: W && !$ ? "Pausa" : "Riproduci",
                    children: W && !$ ? /* @__PURE__ */ o.jsx(wc, { size: 12, fill: "currentColor" }) : /* @__PURE__ */ o.jsx(bc, { size: 12, fill: "currentColor" })
                  }
                ),
                /* @__PURE__ */ o.jsx(
                  "button",
                  {
                    type: "button",
                    className: "sm-btn",
                    onClick: () => {
                      const Te = Math.floor((m.startTime + m.stopTime) / 2), Kt = Math.max(m.startTime, Te - 60);
                      Ie(Kt, Math.min(m.stopTime, Kt + 120));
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
                    onClick: () => void Ie(m.startTime, m.stopTime),
                    title: "Scarica segmento MP4",
                    children: /* @__PURE__ */ o.jsx(_i, { size: 12 })
                  }
                )
              ] })
            ] }, m.fileName);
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
], Tp = ["ntp1.inrim.it", "pool.ntp.org", "time.google.com", "time.cloudflare.com"], _c = {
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
function qe(s) {
  return String(s).padStart(2, "0");
}
function Ia(s) {
  return `${s.getFullYear()}-${qe(s.getMonth() + 1)}-${qe(s.getDate())}`;
}
function Aa(s) {
  return `${qe(s.getHours())}:${qe(s.getMinutes())}:${qe(s.getSeconds())}`;
}
function Ea(s) {
  return `${Ia(s)} ${Aa(s)}`;
}
function Pp(s) {
  if (!s) return null;
  const f = /^(\d{4})-(\d{2})-(\d{2})[ T](\d{2}):(\d{2})(?::(\d{2}))?$/.exec(s.trim());
  if (!f) return null;
  const u = Number(f[1]), _ = Number(f[2]) - 1, j = Number(f[3]), g = Number(f[4]), ne = Number(f[5]), G = Number(f[6] ?? "0"), T = new Date(u, _, j, g, ne, G);
  return Number.isNaN(T.getTime()) ? null : T;
}
function _p(s) {
  const f = /^(\d{4}-\d{2}-\d{2})[ T](\d{2}:\d{2}:\d{2})/.exec((s ?? "").trim());
  if (f)
    return { date: f[1], time: f[2] };
  const u = /* @__PURE__ */ new Date();
  return { date: Ia(u), time: Aa(u) };
}
function Rp(s) {
  const f = Math.abs(Math.round(s));
  if (f <= 3) return "Sincronizzato";
  const u = s >= 0 ? "+" : "-", _ = Math.floor(f / 3600), j = Math.floor(f % 3600 / 60), g = f % 60;
  return _ > 0 ? `Scostamento ${u}${_}h ${j}m` : j > 0 ? `Scostamento ${u}${j}m ${g}s` : `Scostamento ${u}${g}s`;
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
function Dp(s, f) {
  return s.enable === f.enable && s.adjustMinutes === f.adjustMinutes && s.beginMonth === f.beginMonth && s.beginWeekIndex === f.beginWeekIndex && s.beginWeekDay === f.beginWeekDay && s.beginHour === f.beginHour && s.beginMinute === f.beginMinute && s.endMonth === f.endMonth && s.endWeekIndex === f.endWeekIndex && s.endWeekDay === f.endWeekDay && s.endHour === f.endHour && s.endMinute === f.endMinute;
}
function Lp({
  status: s,
  initialSettings: f = null,
  onSettingsLoaded: u,
  onOpenLive: _,
  onOpenPlayback: j
}) {
  const [g, ne] = k.useState(f), [G, T] = k.useState(!f), [B, K] = k.useState(""), [O, N] = k.useState(""), [de, je] = k.useState(""), [ie, A] = k.useState({}), [me, Z] = k.useState(() => Date.now()), [Ne, ve] = k.useState(() => Date.now()), [be, I] = k.useState(""), [P, H] = k.useState(""), [q, z] = k.useState(!1), [Se, ze] = k.useState(!1), [ke, V] = k.useState("ntp1.inrim.it"), [ee, ye] = k.useState(86400), [fe, R] = k.useState(1), [F, $] = k.useState(0), [c, w] = k.useState(_c), [U, S] = k.useState(""), [L, X] = k.useState(""), [pe, ge] = k.useState("2"), [se, _e] = k.useState(!0), Ze = (v) => {
    const ce = _p(v.device.dvrTime);
    I(ce.date), H(ce.time), z(!1), ze(v.ntp.enable), V(v.ntp.server || ""), ye(v.ntp.interval || 86400), R(v.ntp.tzHour), $(v.ntp.tzMinute), w($c(v.dst)), S(v.device.dvrName || ""), X(v.device.dvrId || ""), ge(v.device.videoStandard || "2"), _e(v.device.diskOverwrite);
  }, gn = (v) => {
    ne(v), ve(Date.now()), Ze(v), u == null || u(v);
  }, Zt = async () => {
    T(!0), N("");
    try {
      const v = await nt.settings();
      gn(v);
    } catch (v) {
      N(v instanceof Error ? v.message : "Errore lettura impostazioni");
    } finally {
      T(!1);
    }
  };
  k.useEffect(() => {
    f && Ze(f), Zt();
  }, []), k.useEffect(() => {
    const v = window.setInterval(() => Z(Date.now()), 1e3);
    return () => window.clearInterval(v);
  }, []), k.useEffect(() => {
    const v = (g == null ? void 0 : g.channels) ?? [];
    if (v.length === 0) return;
    const ce = new AbortController();
    return Promise.all(
      v.map(async (Ie) => {
        try {
          const Ye = await nt.resolveLiveSnapshotUrl(Ie.userChannel, ce.signal);
          ce.signal.aborted || A((Ct) => ({ ...Ct, [Ie.userChannel]: Ye }));
        } catch {
        }
      })
    ), () => ce.abort();
  }, [g == null ? void 0 : g.channels]);
  const _t = k.useMemo(() => {
    const v = (g == null ? void 0 : g.device.dvrTime) || (s == null ? void 0 : s.dvrTime), ce = Pp(v);
    if (!ce) return null;
    const Ie = Math.max(0, me - Ne);
    return new Date(ce.getTime() + Ie);
  }, [g == null ? void 0 : g.device.dvrTime, s == null ? void 0 : s.dvrTime, me, Ne]), Xt = k.useMemo(() => new Date(me), [me]), Xe = k.useMemo(() => _t ? (_t.getTime() - Xt.getTime()) / 1e3 : null, [_t, Xt]), on = k.useMemo(() => g ? Se !== g.ntp.enable || ke.trim() !== (g.ntp.server || "") || ee !== (g.ntp.interval || 86400) || fe !== g.ntp.tzHour || F !== g.ntp.tzMinute : !1, [g, Se, ke, ee, fe, F]), vt = k.useMemo(() => g ? !Dp(c, $c(g.dst)) : !1, [g, c]), Rt = q || on || vt, rt = k.useMemo(() => g ? U.trim() !== (g.device.dvrName || "") || L.trim() !== (g.device.dvrId || "") || pe !== (g.device.videoStandard || "2") : !1, [g, U, L, pe]), ut = k.useMemo(() => g ? se !== g.device.diskOverwrite : !1, [g, se]), Ve = Rt || rt || ut, We = async (v, ce, Ie) => {
    K(v), N(""), je("");
    try {
      const Ye = await nt.updateSettings(ce);
      gn(Ye), je(Ie);
    } catch (Ye) {
      N(Ye instanceof Error ? Ye.message : "Errore salvataggio impostazioni");
    } finally {
      K("");
    }
  }, Un = () => {
    const v = Ea(/* @__PURE__ */ new Date());
    We("sync", { device: { dvrTime: v } }, `Ora DVR sincronizzata a ${v}`);
  }, Hn = () => {
    const v = /* @__PURE__ */ new Date();
    I(Ia(v)), H(Aa(v)), z(!0);
  }, Vn = () => {
    if (!g) return;
    const v = {};
    if (q) {
      if (!be || !Lc(P)) {
        N("Inserisci una data e un orario 24h validi (HH:MM:SS)");
        return;
      }
      v.device = {
        dvrTime: `${be} ${Dc(P)}`
      };
    }
    on && (v.ntp = {
      enable: Se,
      server: ke.trim(),
      interval: Number(ee),
      tzHour: Number(fe),
      tzMinute: Number(F)
    }), vt && (v.dst = { ...c }), !(!v.device && !v.ntp && !v.dst) && We("timeNtpDst", v, "Impostazioni orario, NTP e ora legale salvate sul DVR");
  }, Dt = () => {
    if (!be || !Lc(P)) {
      N("Inserisci una data e un orario 24h validi (HH:MM:SS)");
      return;
    }
    const v = `${be} ${Dc(P)}`;
    We("timeNtpDst", { device: { dvrTime: v } }, `Ora DVR impostata a ${v}`);
  }, jt = () => {
    g && We(
      "device",
      {
        device: {
          dvrName: U.trim(),
          dvrId: L.trim(),
          videoStandard: pe
        }
      },
      "Parametri dispositivo salvati sul DVR"
    );
  }, ar = () => {
    g && We(
      "disk",
      {
        device: {
          diskOverwrite: se
        }
      },
      `Sovrascrittura disco ${se ? "attivata" : "disattivata"}`
    );
  }, mt = s != null && s.diskTotalMb ? s.diskTotalMb / 1024 : 0, Je = s != null && s.diskFreeMb ? s.diskFreeMb / 1024 : 0, vn = Math.max(0, mt - Je), xt = mt > 0 ? Math.min(100, Math.max(0, vn / mt * 100)) : 0, Be = (g == null ? void 0 : g.channels.length) ?? (s == null ? void 0 : s.channels.length) ?? 0, Wn = /* @__PURE__ */ new Map();
  for (const v of (s == null ? void 0 : s.channels) ?? [])
    Wn.set(v.userChannel, v.recordMask);
  const xe = G || B !== "";
  return /* @__PURE__ */ o.jsxs("div", { className: "settings-view", children: [
    /* @__PURE__ */ o.jsxs("div", { className: "set-head", children: [
      /* @__PURE__ */ o.jsxs("div", { className: "set-title-wrap", children: [
        /* @__PURE__ */ o.jsxs("div", { className: "set-title-row", children: [
          /* @__PURE__ */ o.jsx("h1", { className: "set-title", children: "Configurazione & Diagnostica DVR" }),
          /* @__PURE__ */ o.jsxs("span", { className: Ve ? "pill-warn" : "pill-ok", children: [
            /* @__PURE__ */ o.jsx("span", { className: `dot ${Ve ? "warn" : "ok"}` }),
            Ve ? "Modifiche non salvate" : "Modifica Ora, NTP, DST & Dispositivo"
          ] })
        ] }),
        /* @__PURE__ */ o.jsx("p", { className: "set-sub", children: "Gestione orologio DVR, sincronizzazione NTP, ora legale (DST), archiviazione disco e diagnostica canali" })
      ] }),
      /* @__PURE__ */ o.jsxs("button", { type: "button", className: "btn", onClick: () => void Zt(), disabled: xe, children: [
        /* @__PURE__ */ o.jsx(Rr, { size: 13 }),
        " Aggiorna stato"
      ] })
    ] }),
    O && /* @__PURE__ */ o.jsx("div", { className: "card alert-err", children: O }),
    de && /* @__PURE__ */ o.jsxs("div", { className: "card alert-ok", children: [
      /* @__PURE__ */ o.jsx(Ma, { size: 14 }),
      /* @__PURE__ */ o.jsx("span", { children: de })
    ] }),
    /* @__PURE__ */ o.jsxs("section", { className: "card time-hero-card", children: [
      /* @__PURE__ */ o.jsxs("div", { className: "info-hdr time-hero-hdr", children: [
        /* @__PURE__ */ o.jsxs("span", { className: "info-title", children: [
          /* @__PURE__ */ o.jsx("span", { className: "info-ico", children: /* @__PURE__ */ o.jsx(Jf, { size: 15 }) }),
          "Orologio DVR, NTP & Ora Legale (DST)"
        ] }),
        /* @__PURE__ */ o.jsxs("div", { className: "time-hero-actions", children: [
          Xe !== null && /* @__PURE__ */ o.jsxs("span", { className: Math.abs(Xe) <= 3 ? "pill-ok" : "pill-warn", children: [
            /* @__PURE__ */ o.jsx("span", { className: `dot ${Math.abs(Xe) <= 3 ? "ok" : "warn"}` }),
            Rp(Xe)
          ] }),
          /* @__PURE__ */ o.jsxs(
            "button",
            {
              type: "button",
              className: "btn solid",
              onClick: Un,
              disabled: xe || !g,
              title: "Imposta subito l'orologio del DVR uguale all'orario corrente del dispositivo",
              children: [
                /* @__PURE__ */ o.jsx(_a, { size: 13 }),
                B === "sync" ? "Sincronizzazione..." : "Sincronizza ora adesso"
              ]
            }
          )
        ] })
      ] }),
      /* @__PURE__ */ o.jsxs("div", { className: "clock-compare-strip", children: [
        /* @__PURE__ */ o.jsxs("div", { className: "clock-box", children: [
          /* @__PURE__ */ o.jsx("span", { className: "clock-lbl", children: "Ora DVR attuale" }),
          /* @__PURE__ */ o.jsx("span", { className: "clock-val mono", children: _t ? Ea(_t) : (g == null ? void 0 : g.device.dvrTime) || (s == null ? void 0 : s.dvrTime) || "-" })
        ] }),
        /* @__PURE__ */ o.jsxs("div", { className: "clock-box", children: [
          /* @__PURE__ */ o.jsx("span", { className: "clock-lbl", children: "Ora corrente locale" }),
          /* @__PURE__ */ o.jsx("span", { className: "clock-val mono", children: Ea(Xt) })
        ] }),
        /* @__PURE__ */ o.jsxs("div", { className: "clock-box", children: [
          /* @__PURE__ */ o.jsx("span", { className: "clock-lbl", children: "Stato NTP / Ora Legale" }),
          /* @__PURE__ */ o.jsxs("span", { className: "clock-val", children: [
            Se ? `NTP (${ke})` : "Manuale",
            " · ",
            c.enable ? `DST +${c.adjustMinutes}m` : "DST Off"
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
            q && /* @__PURE__ */ o.jsx("span", { className: "pill-warn", children: "Modificato" })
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
                  onChange: (v) => {
                    I(v.target.value), z(!0);
                  },
                  disabled: xe || !g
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
                  value: P,
                  onChange: (v) => {
                    H(v.target.value), z(!0);
                  },
                  disabled: xe || !g
                }
              )
            ] })
          ] }),
          /* @__PURE__ */ o.jsxs("div", { className: "inline-actions", children: [
            /* @__PURE__ */ o.jsx("button", { type: "button", className: "btn", onClick: Hn, disabled: xe || !g, children: "Usa ora corrente" }),
            /* @__PURE__ */ o.jsxs(
              "button",
              {
                type: "button",
                className: "btn primary",
                onClick: Dt,
                disabled: xe || !g || !q,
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
                  checked: Se,
                  onChange: (v) => ze(v.target.checked),
                  disabled: xe || !g
                }
              ),
              /* @__PURE__ */ o.jsx("span", { className: "switch-track" }),
              /* @__PURE__ */ o.jsx("span", { children: Se ? "Attivo" : "Spento" })
            ] })
          ] }),
          /* @__PURE__ */ o.jsxs("label", { className: "field", children: [
            /* @__PURE__ */ o.jsx("span", { children: "Server NTP" }),
            /* @__PURE__ */ o.jsx(
              "input",
              {
                type: "text",
                className: "input mono",
                value: ke,
                placeholder: "ntp1.inrim.it",
                maxLength: 64,
                onChange: (v) => V(v.target.value),
                disabled: xe || !g
              }
            )
          ] }),
          /* @__PURE__ */ o.jsx("div", { className: "preset-chips", children: Tp.map((v) => /* @__PURE__ */ o.jsx(
            "button",
            {
              type: "button",
              className: `chip-btn mono ${ke.trim() === v ? "active" : ""}`,
              onClick: () => V(v),
              disabled: xe || !g,
              children: v
            },
            v
          )) }),
          /* @__PURE__ */ o.jsxs("div", { className: "form-row-3", children: [
            /* @__PURE__ */ o.jsxs("label", { className: "field", children: [
              /* @__PURE__ */ o.jsx("span", { children: "Fuso orario (Ore)" }),
              /* @__PURE__ */ o.jsx(
                "select",
                {
                  className: "input mono",
                  value: fe,
                  onChange: (v) => R(Number(v.target.value)),
                  disabled: xe || !g,
                  children: Array.from({ length: 27 }, (v, ce) => ce - 12).map((v) => /* @__PURE__ */ o.jsx("option", { value: v, children: `UTC${v >= 0 ? "+" : ""}${v}${v === 1 ? " (Italia)" : ""}` }, v))
                }
              )
            ] }),
            /* @__PURE__ */ o.jsxs("label", { className: "field", children: [
              /* @__PURE__ */ o.jsx("span", { children: "Minuti" }),
              /* @__PURE__ */ o.jsx(
                "select",
                {
                  className: "input mono",
                  value: F,
                  onChange: (v) => $(Number(v.target.value)),
                  disabled: xe || !g,
                  children: [0, 15, 30, 45].map((v) => /* @__PURE__ */ o.jsx("option", { value: v, children: qe(v) }, v))
                }
              )
            ] }),
            /* @__PURE__ */ o.jsxs("label", { className: "field", children: [
              /* @__PURE__ */ o.jsx("span", { children: "Intervallo" }),
              /* @__PURE__ */ o.jsxs(
                "select",
                {
                  className: "input",
                  value: ee,
                  onChange: (v) => ye(Number(v.target.value)),
                  disabled: xe || !g,
                  children: [
                    /* @__PURE__ */ o.jsx("option", { value: 3600, children: "1 ora" }),
                    /* @__PURE__ */ o.jsx("option", { value: 21600, children: "6 ore" }),
                    /* @__PURE__ */ o.jsx("option", { value: 43200, children: "12 ore" }),
                    /* @__PURE__ */ o.jsx("option", { value: 86400, children: "24 ore" }),
                    ![3600, 21600, 43200, 86400].includes(ee) && /* @__PURE__ */ o.jsxs("option", { value: ee, children: [
                      ee,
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
              /* @__PURE__ */ o.jsx(dp, { size: 14 }),
              " Ora Legale (DST)"
            ] }),
            /* @__PURE__ */ o.jsxs("label", { className: "switch-wrap", children: [
              /* @__PURE__ */ o.jsx(
                "input",
                {
                  type: "checkbox",
                  checked: c.enable,
                  onChange: (v) => w((ce) => ({ ...ce, enable: v.target.checked })),
                  disabled: xe || !g
                }
              ),
              /* @__PURE__ */ o.jsx("span", { className: "switch-track" }),
              /* @__PURE__ */ o.jsx("span", { children: c.enable ? "Attiva" : "Spenta" })
            ] })
          ] }),
          /* @__PURE__ */ o.jsxs("div", { className: "inline-actions", style: { justifyContent: "space-between" }, children: [
            /* @__PURE__ */ o.jsx(
              "button",
              {
                type: "button",
                className: "btn",
                onClick: () => w({ ..._c }),
                disabled: xe || !g,
                children: "Applica regola Italia / UE (Mar → Ott)"
              }
            ),
            /* @__PURE__ */ o.jsxs("label", { className: "field inline-field", children: [
              /* @__PURE__ */ o.jsx("span", { children: "Offset" }),
              /* @__PURE__ */ o.jsxs(
                "select",
                {
                  className: "input mono",
                  value: c.adjustMinutes,
                  onChange: (v) => w((ce) => ({ ...ce, adjustMinutes: Number(v.target.value) })),
                  disabled: xe || !g,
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
          /* @__PURE__ */ o.jsxs("div", { className: `dst-rules ${c.enable ? "" : "muted-block"}`, children: [
            /* @__PURE__ */ o.jsxs("div", { className: "dst-rule-box", children: [
              /* @__PURE__ */ o.jsx("div", { className: "dst-rule-title", children: "Inizio Ora Legale" }),
              /* @__PURE__ */ o.jsxs("div", { className: "form-row-2", children: [
                /* @__PURE__ */ o.jsxs("label", { className: "field", children: [
                  /* @__PURE__ */ o.jsx("span", { children: "Mese" }),
                  /* @__PURE__ */ o.jsx(
                    "select",
                    {
                      className: "input",
                      value: c.beginMonth,
                      onChange: (v) => w((ce) => ({ ...ce, beginMonth: Number(v.target.value) })),
                      disabled: xe || !g,
                      children: Mc.map((v, ce) => /* @__PURE__ */ o.jsx("option", { value: ce + 1, children: v }, v))
                    }
                  )
                ] }),
                /* @__PURE__ */ o.jsxs("label", { className: "field", children: [
                  /* @__PURE__ */ o.jsx("span", { children: "Settimana" }),
                  /* @__PURE__ */ o.jsx(
                    "select",
                    {
                      className: "input",
                      value: c.beginWeekIndex,
                      onChange: (v) => w((ce) => ({ ...ce, beginWeekIndex: Number(v.target.value) })),
                      disabled: xe || !g,
                      children: Tc.map((v) => /* @__PURE__ */ o.jsx("option", { value: v.value, children: v.label }, v.value))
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
                      value: c.beginWeekDay,
                      onChange: (v) => w((ce) => ({ ...ce, beginWeekDay: Number(v.target.value) })),
                      disabled: xe || !g,
                      children: Pc.map((v) => /* @__PURE__ */ o.jsx("option", { value: v.value, children: v.label }, v.value))
                    }
                  )
                ] }),
                /* @__PURE__ */ o.jsxs("label", { className: "field", children: [
                  /* @__PURE__ */ o.jsx("span", { children: "Ora (24h)" }),
                  /* @__PURE__ */ o.jsxs(
                    "select",
                    {
                      className: "input mono",
                      value: `${qe(c.beginHour)}:${qe(c.beginMinute)}`,
                      onChange: (v) => {
                        const [ce, Ie] = v.target.value.split(":");
                        w((Ye) => ({
                          ...Ye,
                          beginHour: Number(ce || 0),
                          beginMinute: Number(Ie || 0),
                          beginSecond: 0
                        }));
                      },
                      disabled: xe || !g,
                      children: [
                        Array.from({ length: 24 }, (v, ce) => `${qe(ce)}:00`).map((v) => /* @__PURE__ */ o.jsx("option", { value: v, children: v }, v)),
                        c.beginMinute !== 0 && /* @__PURE__ */ o.jsx("option", { value: `${qe(c.beginHour)}:${qe(c.beginMinute)}`, children: `${qe(c.beginHour)}:${qe(c.beginMinute)}` })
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
                      value: c.endMonth,
                      onChange: (v) => w((ce) => ({ ...ce, endMonth: Number(v.target.value) })),
                      disabled: xe || !g,
                      children: Mc.map((v, ce) => /* @__PURE__ */ o.jsx("option", { value: ce + 1, children: v }, v))
                    }
                  )
                ] }),
                /* @__PURE__ */ o.jsxs("label", { className: "field", children: [
                  /* @__PURE__ */ o.jsx("span", { children: "Settimana" }),
                  /* @__PURE__ */ o.jsx(
                    "select",
                    {
                      className: "input",
                      value: c.endWeekIndex,
                      onChange: (v) => w((ce) => ({ ...ce, endWeekIndex: Number(v.target.value) })),
                      disabled: xe || !g,
                      children: Tc.map((v) => /* @__PURE__ */ o.jsx("option", { value: v.value, children: v.label }, v.value))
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
                      value: c.endWeekDay,
                      onChange: (v) => w((ce) => ({ ...ce, endWeekDay: Number(v.target.value) })),
                      disabled: xe || !g,
                      children: Pc.map((v) => /* @__PURE__ */ o.jsx("option", { value: v.value, children: v.label }, v.value))
                    }
                  )
                ] }),
                /* @__PURE__ */ o.jsxs("label", { className: "field", children: [
                  /* @__PURE__ */ o.jsx("span", { children: "Ora (24h)" }),
                  /* @__PURE__ */ o.jsxs(
                    "select",
                    {
                      className: "input mono",
                      value: `${qe(c.endHour)}:${qe(c.endMinute)}`,
                      onChange: (v) => {
                        const [ce, Ie] = v.target.value.split(":");
                        w((Ye) => ({
                          ...Ye,
                          endHour: Number(ce || 0),
                          endMinute: Number(Ie || 0),
                          endSecond: 0
                        }));
                      },
                      disabled: xe || !g,
                      children: [
                        Array.from({ length: 24 }, (v, ce) => `${qe(ce)}:00`).map((v) => /* @__PURE__ */ o.jsx("option", { value: v, children: v }, v)),
                        c.endMinute !== 0 && /* @__PURE__ */ o.jsx("option", { value: `${qe(c.endHour)}:${qe(c.endMinute)}`, children: `${qe(c.endHour)}:${qe(c.endMinute)}` })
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
        /* @__PURE__ */ o.jsx("span", { className: "footer-hint", children: Se ? "Con NTP attivo il DVR mantiene l'ora allineata al server NTP usando Fuso Orario e DST." : "NTP disabilitato: l'orologio avanza col quarzo interno del DVR (consigliato abilitare NTP)." }),
        /* @__PURE__ */ o.jsxs("div", { className: "inline-actions", children: [
          Rt && g && /* @__PURE__ */ o.jsxs(
            "button",
            {
              type: "button",
              className: "btn ghost",
              onClick: () => Ze(g),
              disabled: xe,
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
              onClick: Vn,
              disabled: xe || !g || !Rt,
              children: [
                /* @__PURE__ */ o.jsx(ba, { size: 13 }),
                B === "timeNtpDst" ? "Salvataggio..." : "Salva Ora, NTP & DST"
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
        /* @__PURE__ */ o.jsxs("div", { className: "form-row-2", children: [
          /* @__PURE__ */ o.jsxs("label", { className: "field", children: [
            /* @__PURE__ */ o.jsx("span", { children: "Nome DVR" }),
            /* @__PURE__ */ o.jsx(
              "input",
              {
                type: "text",
                className: "input mono",
                value: U,
                maxLength: 32,
                onChange: (v) => S(v.target.value),
                disabled: xe || !g
              }
            )
          ] }),
          /* @__PURE__ */ o.jsxs("div", { className: "form-row-2", children: [
            /* @__PURE__ */ o.jsxs("label", { className: "field", children: [
              /* @__PURE__ */ o.jsx("span", { children: "ID DVR" }),
              /* @__PURE__ */ o.jsx(
                "input",
                {
                  type: "text",
                  className: "input mono",
                  value: L,
                  maxLength: 6,
                  onChange: (v) => X(v.target.value),
                  disabled: xe || !g
                }
              )
            ] }),
            /* @__PURE__ */ o.jsxs("label", { className: "field", children: [
              /* @__PURE__ */ o.jsx("span", { children: "Standard" }),
              /* @__PURE__ */ o.jsxs(
                "select",
                {
                  className: "input mono",
                  value: pe,
                  onChange: (v) => ge(v.target.value),
                  disabled: xe || !g,
                  children: [
                    /* @__PURE__ */ o.jsx("option", { value: "2", children: "PAL" }),
                    /* @__PURE__ */ o.jsx("option", { value: "1", children: "NTSC" })
                  ]
                }
              )
            ] })
          ] })
        ] }),
        /* @__PURE__ */ o.jsxs("div", { className: "kv-list", children: [
          /* @__PURE__ */ o.jsx(rn, { k: "Board", v: (s == null ? void 0 : s.boardName) || "-", mono: !0 }),
          /* @__PURE__ */ o.jsx(rn, { k: "Firmware", v: (s == null ? void 0 : s.firmware) || "-", mono: !0 }),
          /* @__PURE__ */ o.jsx(
            rn,
            {
              k: "Canali Analogici",
              v: s != null && s.analogChannels ? `${Be} / ${s.analogChannels} attivi` : String(Be || "-"),
              mono: !0
            }
          )
        ] }),
        rt && /* @__PURE__ */ o.jsxs("div", { className: "card-footer compact", children: [
          /* @__PURE__ */ o.jsx(
            "button",
            {
              type: "button",
              className: "btn ghost",
              onClick: () => g && Ze(g),
              disabled: xe,
              children: "Annulla"
            }
          ),
          /* @__PURE__ */ o.jsxs("button", { type: "button", className: "btn solid", onClick: jt, disabled: xe, children: [
            /* @__PURE__ */ o.jsx(ba, { size: 13 }),
            " ",
            B === "device" ? "Salvataggio..." : "Salva dispositivo"
          ] })
        ] })
      ] }),
      /* @__PURE__ */ o.jsxs("section", { className: "card info-card", children: [
        /* @__PURE__ */ o.jsxs("div", { className: "info-hdr", children: [
          /* @__PURE__ */ o.jsxs("span", { className: "info-title", children: [
            /* @__PURE__ */ o.jsx("span", { className: "info-ico", children: /* @__PURE__ */ o.jsx(lp, { size: 15 }) }),
            "Archiviazione Disco"
          ] }),
          /* @__PURE__ */ o.jsxs("span", { className: se ? "pill-ok" : "pill-muted", children: [
            /* @__PURE__ */ o.jsx("span", { className: `dot ${se ? "ok" : ""}` }),
            se ? "Sovrascrittura Attiva" : "Sovrascrittura Off"
          ] })
        ] }),
        /* @__PURE__ */ o.jsxs("div", { children: [
          /* @__PURE__ */ o.jsxs("div", { className: "disk-hero", children: [
            /* @__PURE__ */ o.jsxs("span", { className: "disk-big mono", children: [
              mt > 0 ? `${Je.toFixed(1)} GB ` : "- ",
              /* @__PURE__ */ o.jsx("span", { style: { fontSize: 12, fontWeight: 400, color: "var(--muted)" }, children: "liberi" })
            ] }),
            /* @__PURE__ */ o.jsx("span", { className: "mono", style: { fontSize: 11.5, color: "var(--text-dim)" }, children: mt > 0 ? `${vn.toFixed(1)} / ${mt.toFixed(1)} GB (${xt.toFixed(1)}%)` : "-" })
          ] }),
          /* @__PURE__ */ o.jsx("div", { className: "disk-bar", children: /* @__PURE__ */ o.jsx("div", { className: "disk-fill", style: { width: `${xt}%` } }) })
        ] }),
        /* @__PURE__ */ o.jsxs("div", { className: "kv-list", children: [
          /* @__PURE__ */ o.jsx(rn, { k: "Modello Disco", v: (s == null ? void 0 : s.diskModel) || "-", mono: !0 }),
          /* @__PURE__ */ o.jsx(rn, { k: "Standard Video", v: Rc(g == null ? void 0 : g.device.videoStandard), mono: !0 }),
          /* @__PURE__ */ o.jsxs("div", { className: "kv", children: [
            /* @__PURE__ */ o.jsx("span", { className: "kv-k", children: "Sovrascrittura a disco pieno" }),
            /* @__PURE__ */ o.jsxs("label", { className: "switch-wrap", children: [
              /* @__PURE__ */ o.jsx(
                "input",
                {
                  type: "checkbox",
                  checked: se,
                  onChange: (v) => _e(v.target.checked),
                  disabled: xe || !g
                }
              ),
              /* @__PURE__ */ o.jsx("span", { className: "switch-track" }),
              /* @__PURE__ */ o.jsx("span", { children: se ? "Attiva" : "Spenta" })
            ] })
          ] })
        ] }),
        ut && /* @__PURE__ */ o.jsxs("div", { className: "card-footer compact", children: [
          /* @__PURE__ */ o.jsx(
            "button",
            {
              type: "button",
              className: "btn ghost",
              onClick: () => g && _e(g.device.diskOverwrite),
              disabled: xe,
              children: "Annulla"
            }
          ),
          /* @__PURE__ */ o.jsxs("button", { type: "button", className: "btn solid", onClick: ar, disabled: xe, children: [
            /* @__PURE__ */ o.jsx(ba, { size: 13 }),
            " ",
            B === "disk" ? "Salvataggio..." : "Salva disco"
          ] })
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
          /* @__PURE__ */ o.jsx(rn, { k: "Configurazione IP", v: g != null && g.network.dhcpEnable ? "DHCP" : "Statico" }),
          /* @__PURE__ */ o.jsx(rn, { k: "Indirizzo IP", v: (g == null ? void 0 : g.network.ip) || "-", mono: !0 }),
          /* @__PURE__ */ o.jsx(rn, { k: "Gateway / DNS", v: g != null && g.network.gateway ? `${g.network.gateway} · ${g.network.dns1 || "-"}` : "-", mono: !0 }),
          /* @__PURE__ */ o.jsx(rn, { k: "Porta Comandi / Media", v: g ? `${g.network.cmdPort} / ${g.network.dataPort}` : "-", mono: !0 }),
          /* @__PURE__ */ o.jsx(rn, { k: "Porta HTTP / Mobile", v: g ? `${g.network.httpPort} / ${g.network.mobilePort}` : "-", mono: !0 })
        ] })
      ] })
    ] }),
    g && g.channels.length > 0 && /* @__PURE__ */ o.jsxs("section", { className: "card ch-card", children: [
      /* @__PURE__ */ o.jsxs("div", { className: "info-hdr", children: [
        /* @__PURE__ */ o.jsxs("span", { className: "info-title", children: [
          "Canali e Parametri di Registrazione",
          " ",
          /* @__PURE__ */ o.jsxs("span", { className: "mono", style: { color: "var(--muted)", fontWeight: 500 }, children: [
            "(",
            g.channels.length,
            ")"
          ] })
        ] }),
        /* @__PURE__ */ o.jsxs("span", { className: "hide-sm", style: { fontSize: 11.5, color: "var(--muted)" }, children: [
          "Standard ",
          Rc(g.device.videoStandard),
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
        g.channels.map((v) => {
          const ce = Math.min(100, Math.max(0, v.brightness / 255 * 100)), Ie = Math.min(100, Math.max(0, v.contrast / 255 * 100)), Ye = Wn.get(v.userChannel) ?? 0, Ct = ie[v.userChannel];
          return /* @__PURE__ */ o.jsxs("div", { className: "ch-row", children: [
            /* @__PURE__ */ o.jsxs("div", { className: "ch-ident", children: [
              /* @__PURE__ */ o.jsx("div", { className: "ch-thumb", children: Ct ? /* @__PURE__ */ o.jsx("img", { src: Ct, alt: `CH ${v.userChannel}` }) : /* @__PURE__ */ o.jsx("div", { className: "ch-thumb-empty", children: /* @__PURE__ */ o.jsx($a, { size: 14 }) }) }),
              /* @__PURE__ */ o.jsxs("div", { children: [
                /* @__PURE__ */ o.jsxs("div", { className: "ch-name", children: [
                  /* @__PURE__ */ o.jsxs("span", { className: "mono", style: { color: "var(--accent)" }, children: [
                    "CH ",
                    v.userChannel
                  ] }),
                  " ",
                  "· ",
                  v.name
                ] }),
                /* @__PURE__ */ o.jsxs("div", { className: "ch-sub", children: [
                  "Protocollo ch ",
                  v.protoChannel
                ] })
              ] })
            ] }),
            /* @__PURE__ */ o.jsxs("div", { children: [
              /* @__PURE__ */ o.jsxs("div", { className: "mono", style: { fontSize: 12, color: "var(--text)" }, children: [
                v.frameRate,
                " fps · ",
                v.bitrateKbps,
                " kbps"
              ] }),
              /* @__PURE__ */ o.jsx("div", { style: { fontSize: 11, color: "var(--muted)", marginTop: 2 }, children: "H.264 Stream" })
            ] }),
            /* @__PURE__ */ o.jsx("div", { children: /* @__PURE__ */ o.jsxs("span", { className: v.motionEnable ? "pill-ok" : "pill-muted", children: [
              /* @__PURE__ */ o.jsx(
                "span",
                {
                  className: `dot ${v.motionEnable ? "ok" : ""}`,
                  style: v.motionEnable ? void 0 : { background: "var(--muted)" }
                }
              ),
              v.motionEnable ? "Attivo" : "Spento"
            ] }) }),
            /* @__PURE__ */ o.jsxs("div", { className: "slider-pair", children: [
              /* @__PURE__ */ o.jsxs("div", { className: "slider-line", children: [
                /* @__PURE__ */ o.jsx("span", { style: { width: 26 }, children: "Lum" }),
                /* @__PURE__ */ o.jsx("div", { className: "mini-bar", children: /* @__PURE__ */ o.jsx("div", { style: { width: `${ce}%` } }) }),
                /* @__PURE__ */ o.jsx("span", { className: "mono", style: { color: "var(--text-dim)", minWidth: 26, textAlign: "right" }, children: v.brightness })
              ] }),
              /* @__PURE__ */ o.jsxs("div", { className: "slider-line", children: [
                /* @__PURE__ */ o.jsx("span", { style: { width: 26 }, children: "Con" }),
                /* @__PURE__ */ o.jsx("div", { className: "mini-bar", children: /* @__PURE__ */ o.jsx("div", { style: { width: `${Ie}%` } }) }),
                /* @__PURE__ */ o.jsx("span", { className: "mono", style: { color: "var(--text-dim)", minWidth: 26, textAlign: "right" }, children: v.contrast })
              ] })
            ] }),
            /* @__PURE__ */ o.jsxs("div", { className: "ch-actions", children: [
              /* @__PURE__ */ o.jsxs("span", { className: Ye !== 0 ? "pill-ok" : "pill-muted", children: [
                /* @__PURE__ */ o.jsx("span", { className: `dot ${Ye !== 0 ? "ok" : ""}` }),
                Ye !== 0 ? "Reg. attiva" : "Reg. spenta"
              ] }),
              _ && /* @__PURE__ */ o.jsxs(
                "button",
                {
                  type: "button",
                  className: "btn",
                  style: { padding: "4px 9px", fontSize: 11 },
                  onClick: () => _(v.userChannel),
                  children: [
                    /* @__PURE__ */ o.jsx(Ac, { size: 12 }),
                    " Live"
                  ]
                }
              ),
              j && /* @__PURE__ */ o.jsxs(
                "button",
                {
                  type: "button",
                  className: "btn",
                  style: { padding: "4px 9px", fontSize: 11 },
                  onClick: () => j(v.userChannel),
                  children: [
                    /* @__PURE__ */ o.jsx(Ri, { size: 12 }),
                    " Playback"
                  ]
                }
              )
            ] })
          ] }, v.userChannel);
        })
      ] }) })
    ] })
  ] });
}
function rn({ k: s, v: f, mono: u = !1 }) {
  return /* @__PURE__ */ o.jsxs("div", { className: "kv", children: [
    /* @__PURE__ */ o.jsx("span", { className: "kv-k", children: s }),
    /* @__PURE__ */ o.jsx("span", { className: `kv-v ${u ? "mono" : ""}`, children: f })
  ] });
}
const $p = ["Gen", "Feb", "Mar", "Apr", "Mag", "Giu", "Lug", "Ago", "Set", "Ott", "Nov", "Dic"];
function Op(s) {
  if (!s) return "-- · --:--:--";
  const f = /^(\d{4})-(\d{2})-(\d{2})\s+(\d{2}:\d{2}:\d{2})$/.exec(s.trim());
  if (!f) return s;
  const u = Number(f[2]) - 1, _ = $p[u] ?? f[2];
  return `${Number(f[3])} ${_} ${f[1]} · ${f[4]}`;
}
function Ip({ haMode: s = !1, haUser: f, haNarrow: u = !1, onToggleMenu: _ }) {
  const [j, g] = k.useState(s ? f || "Home Assistant" : null), [ne, G] = k.useState(!s), [T, B] = k.useState("live"), [K, O] = k.useState(void 0), [N, de] = k.useState(void 0), [je, ie] = k.useState([]), [A, me] = k.useState(null), [Z, Ne] = k.useState(null), ve = k.useCallback(async () => {
    try {
      const [P, H] = await Promise.all([nt.channels(), nt.systemStatus()]);
      ie(P.channels), me(H), nt.settings().then(Ne).catch(() => {
      });
    } catch (P) {
      !s && P instanceof Error && P.message === "UNAUTHORIZED" && g(null);
    }
  }, [s]);
  k.useEffect(() => {
    if (s) {
      g(f || "Home Assistant"), G(!1);
      return;
    }
    nt.me().then((P) => g(P.user)).catch(() => g(null)).finally(() => G(!1));
  }, [s, f]), k.useEffect(() => {
    if (!j) return;
    ve();
    const P = window.setInterval(() => {
      nt.systemStatus().then(me).catch(() => {
      });
    }, 15e3);
    return () => window.clearInterval(P);
  }, [j, ve]);
  const be = async () => {
    await nt.logout().catch(() => {
    }), g(null);
  }, I = k.useMemo(() => {
    if (!(A != null && A.diskTotalMb)) return null;
    const P = A.diskFreeMb / 1024, H = A.diskTotalMb / 1024, q = P / H < 0.1;
    return {
      label: `${P.toFixed(1)} / ${H.toFixed(1)} GB`,
      lowDisk: q
    };
  }, [A == null ? void 0 : A.diskFreeMb, A == null ? void 0 : A.diskTotalMb]);
  return ne ? /* @__PURE__ */ o.jsx("div", { className: "login-wrap", style: { color: "var(--muted)" }, children: "Caricamento..." }) : !j && !s ? /* @__PURE__ */ o.jsx(hp, { onSuccess: (P) => g(P) }) : /* @__PURE__ */ o.jsxs("div", { className: "app-shell", children: [
    /* @__PURE__ */ o.jsxs("header", { className: "topbar", children: [
      /* @__PURE__ */ o.jsxs("div", { className: "brand-area", children: [
        s && u && _ && /* @__PURE__ */ o.jsx(
          "button",
          {
            type: "button",
            className: "btn icon-only",
            onClick: _,
            title: "Menu Home Assistant",
            children: /* @__PURE__ */ o.jsx(ap, { size: 16 })
          }
        ),
        /* @__PURE__ */ o.jsx("div", { className: "logo-mark", children: /* @__PURE__ */ o.jsx(Ic, { size: 17 }) }),
        /* @__PURE__ */ o.jsx("span", { className: "brand-title", children: "Life DVR" }),
        /* @__PURE__ */ o.jsxs("span", { className: "status-chip", children: [
          /* @__PURE__ */ o.jsx("span", { className: `dot ${A != null && A.connected ? "ok" : "err"}` }),
          A != null && A.connected ? `${A.dvrName || "DVR"} Online · ${je.length} ch` : "Riconnessione..."
        ] })
      ] }),
      /* @__PURE__ */ o.jsxs("nav", { className: "nav-pills", "aria-label": "Navigazione principale", children: [
        /* @__PURE__ */ o.jsxs(
          "button",
          {
            type: "button",
            className: `nav-tab ${T === "live" ? "active" : ""}`,
            onClick: () => B("live"),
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
            className: `nav-tab ${T === "playback" ? "active" : ""}`,
            onClick: () => B("playback"),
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
            className: `nav-tab ${T === "settings" ? "active" : ""}`,
            onClick: () => B("settings"),
            children: [
              /* @__PURE__ */ o.jsx(cp, { size: 15 }),
              " Impostazioni"
            ]
          }
        )
      ] }),
      /* @__PURE__ */ o.jsxs("div", { className: "topbar-right", children: [
        (A == null ? void 0 : A.dvrTime) && /* @__PURE__ */ o.jsxs("div", { className: "clock-pill mono hide-sm", title: "Ora corrente DVR", children: [
          /* @__PURE__ */ o.jsx(_a, { size: 13 }),
          /* @__PURE__ */ o.jsx("span", { children: Op(A.dvrTime) })
        ] }),
        I && /* @__PURE__ */ o.jsxs("div", { className: "status-chip mono hide-md", title: "Spazio disco libero / totale", children: [
          /* @__PURE__ */ o.jsx("span", { className: `dot ${I.lowDisk ? "warn" : "ok"}` }),
          /* @__PURE__ */ o.jsx("span", { children: I.label })
        ] }),
        !s && /* @__PURE__ */ o.jsxs(
          "button",
          {
            type: "button",
            className: "btn ghost",
            onClick: be,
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
      T === "live" && /* @__PURE__ */ o.jsx(
        jp,
        {
          channels: je,
          channelSettings: Z == null ? void 0 : Z.channels,
          status: A,
          diskOverwrite: Z == null ? void 0 : Z.device.diskOverwrite,
          initialFocusChannel: N,
          onClearInitialFocus: () => de(void 0),
          onOpenPlayback: (P) => {
            O(P), B("playback");
          }
        }
      ),
      T === "playback" && /* @__PURE__ */ o.jsx(Mp, { channels: je, initialChannel: K }),
      T === "settings" && /* @__PURE__ */ o.jsx(
        Lp,
        {
          status: A,
          initialSettings: Z,
          onSettingsLoaded: (P) => {
            Ne(P), me(
              (H) => H && {
                ...H,
                dvrTime: P.device.dvrTime || H.dvrTime,
                dvrName: P.device.dvrName || H.dvrName
              }
            );
          },
          onOpenLive: (P) => {
            de(P), B("live");
          },
          onOpenPlayback: (P) => {
            O(P), B("playback");
          }
        }
      )
    ] })
  ] });
}
const Ap = ':host{display:block;width:100%;min-height:100%}:root,:host{--bg: #080a0f;--surface: #0e121a;--surface-2: #141924;--surface-3: #1a2130;--surface-inset: #080a0f;--topbar-bg: rgba(10, 13, 20, .88);--border: rgba(255, 255, 255, .075);--border-strong: rgba(255, 255, 255, .14);--border-subtle: rgba(255, 255, 255, .05);--card-radius: 12px;--text: #f1f5f9;--text-dim: #cbd5e1;--muted: #7e8ca0;--accent: #38bdf8;--accent-strong: #0284c7;--accent-hover: #0369a1;--accent-text: #ffffff;--accent-bg: rgba(56, 189, 248, .13);--accent-bg-hover: rgba(56, 189, 248, .22);--accent-border: rgba(56, 189, 248, .36);--ok: #22c55e;--ok-text: #4ade80;--ok-bg: rgba(34, 197, 94, .13);--warn: #f59e0b;--warn-text: #fbbf24;--warn-bg: rgba(245, 158, 11, .14);--err: #ef4444;--err-text: #fca5a5;--err-bg: rgba(239, 68, 68, .1);--err-border: rgba(239, 68, 68, .45);--bg-glow: radial-gradient(1200px 600px at 50% -120px, rgba(56, 189, 248, .06), transparent 65%);--track-bg: rgba(255, 255, 255, .1);--buffer-bg: rgba(255, 255, 255, .16);--thumb-bg: #ffffff;--hover-cursor: rgba(255, 255, 255, .45);--chk-fg: #080a0f;--cal-muted: #64748b;--cal-selected-fg: #ffffff;--tl-seg-bg: rgba(56, 189, 248, .24);--tl-seg-border: rgba(56, 189, 248, .65);--tl-seg-active-bg: rgba(56, 189, 248, .45);--tl-seg-active-border: #7dd3fc;--hud-bg: rgba(8, 10, 15, .74);--hud-bg-hover: rgba(26, 33, 48, .9);--hud-border: rgba(255, 255, 255, .12);--hud-text: #f1f5f9;--hud-dim: #cbd5e1;--sans: Inter, "Noto Sans", system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;--mono: "JetBrains Mono", "Fira Code", ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace}:host([data-ha-theme="dark"]),.dvr-root[data-ha-theme=dark]{--bg: var(--primary-background-color, #080a0f);--surface: var(--card-background-color, var(--ha-card-background, #0e121a));--surface-2: var(--secondary-background-color, #141924);--surface-3: color-mix(in srgb, var(--surface) 78%, var(--text) 22%);--surface-inset: color-mix(in srgb, var(--bg) 70%, var(--surface));--topbar-bg: color-mix(in srgb, var(--surface) 92%, transparent);--border: var(--divider-color, rgba(255, 255, 255, .085));--border-strong: color-mix(in srgb, var(--text) 22%, transparent);--border-subtle: color-mix(in srgb, var(--border) 60%, transparent);--card-radius: var(--ha-card-border-radius, 12px);--text: var(--primary-text-color, #f1f5f9);--text-dim: color-mix(in srgb, var(--text) 82%, var(--muted));--muted: var(--secondary-text-color, #7e8ca0);--accent: var(--primary-color, #38bdf8);--accent-strong: var(--primary-color, #0284c7);--accent-hover: color-mix(in srgb, var(--accent-strong) 84%, #000);--accent-text: var(--text-primary-color, #ffffff);--accent-bg: color-mix(in srgb, var(--accent) 15%, transparent);--accent-bg-hover: color-mix(in srgb, var(--accent) 24%, transparent);--accent-border: color-mix(in srgb, var(--accent) 42%, transparent);--ok: var(--success-color, #22c55e);--ok-text: color-mix(in srgb, var(--ok) 78%, #ffffff);--ok-bg: color-mix(in srgb, var(--ok) 15%, transparent);--warn: var(--warning-color, #f59e0b);--warn-text: color-mix(in srgb, var(--warn) 78%, #ffffff);--warn-bg: color-mix(in srgb, var(--warn) 15%, transparent);--err: var(--error-color, #ef4444);--err-text: color-mix(in srgb, var(--err) 72%, #ffffff);--err-bg: color-mix(in srgb, var(--err) 12%, transparent);--err-border: color-mix(in srgb, var(--err) 45%, transparent);--bg-glow: radial-gradient(1200px 600px at 50% -120px, color-mix(in srgb, var(--accent) 8%, transparent), transparent 65%);--cal-muted: var(--muted);--tl-seg-bg: color-mix(in srgb, var(--accent) 24%, transparent);--tl-seg-border: color-mix(in srgb, var(--accent) 68%, transparent);--tl-seg-active-bg: color-mix(in srgb, var(--accent) 45%, transparent);--tl-seg-active-border: color-mix(in srgb, var(--accent) 85%, #ffffff);color-scheme:dark}:host([data-ha-theme="light"]),.dvr-root[data-ha-theme=light]{--bg: var(--primary-background-color, #f1f5f9);--surface: var(--card-background-color, var(--ha-card-background, #ffffff));--surface-2: var(--secondary-background-color, #e2e8f0);--surface-3: color-mix(in srgb, var(--surface) 84%, var(--primary-color, #0284c7) 16%);--surface-inset: color-mix(in srgb, var(--secondary-background-color, #e2e8f0) 48%, var(--surface));--topbar-bg: color-mix(in srgb, var(--surface) 94%, transparent);--border: var(--divider-color, rgba(15, 23, 42, .12));--border-strong: color-mix(in srgb, var(--text) 24%, transparent);--border-subtle: color-mix(in srgb, var(--border) 65%, transparent);--card-radius: var(--ha-card-border-radius, 12px);--text: var(--primary-text-color, #0f172a);--text-dim: color-mix(in srgb, var(--text) 85%, var(--bg));--muted: var(--secondary-text-color, #475569);--accent: var(--primary-color, #0284c7);--accent-strong: var(--primary-color, #0284c7);--accent-hover: color-mix(in srgb, var(--accent-strong) 84%, #000);--accent-text: var(--text-primary-color, #ffffff);--accent-bg: color-mix(in srgb, var(--accent) 13%, transparent);--accent-bg-hover: color-mix(in srgb, var(--accent) 21%, transparent);--accent-border: color-mix(in srgb, var(--accent) 44%, transparent);--ok: var(--success-color, #16a34a);--ok-text: color-mix(in srgb, var(--ok) 82%, #000000);--ok-bg: color-mix(in srgb, var(--ok) 14%, transparent);--warn: var(--warning-color, #d97706);--warn-text: color-mix(in srgb, var(--warn) 82%, #000000);--warn-bg: color-mix(in srgb, var(--warn) 14%, transparent);--err: var(--error-color, #dc2626);--err-text: color-mix(in srgb, var(--err) 82%, #000000);--err-bg: color-mix(in srgb, var(--err) 11%, transparent);--err-border: color-mix(in srgb, var(--err) 40%, transparent);--bg-glow: none;--track-bg: color-mix(in srgb, var(--text) 14%, transparent);--buffer-bg: color-mix(in srgb, var(--text) 24%, transparent);--thumb-bg: var(--surface);--hover-cursor: color-mix(in srgb, var(--text) 42%, transparent);--chk-fg: var(--text-primary-color, #ffffff);--cal-muted: color-mix(in srgb, var(--muted) 75%, transparent);--cal-selected-fg: var(--text);--tl-seg-bg: color-mix(in srgb, var(--accent) 22%, transparent);--tl-seg-border: color-mix(in srgb, var(--accent) 78%, transparent);--tl-seg-active-bg: color-mix(in srgb, var(--accent) 42%, transparent);--tl-seg-active-border: var(--accent);color-scheme:light}*,*:before,*:after{box-sizing:border-box}html,body,#root,.dvr-root{margin:0;min-height:100%;background:var(--bg-glow),var(--bg);color:var(--text);font-family:var(--sans);font-size:13px;-webkit-font-smoothing:antialiased}button,input,select{font:inherit;color:inherit}button{background:none;border:0;padding:0}.mono{font-family:var(--mono);font-variant-numeric:tabular-nums}.app-shell{display:flex;flex-direction:column;min-height:100dvh}.topbar{position:sticky;top:0;z-index:30;min-height:54px;flex-shrink:0;display:flex;align-items:center;justify-content:space-between;gap:12px;padding:6px 20px;background:var(--topbar-bg);-webkit-backdrop-filter:blur(12px);backdrop-filter:blur(12px);border-bottom:1px solid var(--border)}.brand-area{display:flex;align-items:center;gap:10px}.logo-mark{width:30px;height:30px;border-radius:9px;background:linear-gradient(135deg,var(--accent-bg),transparent);border:1px solid var(--accent-border);color:var(--accent);display:flex;align-items:center;justify-content:center;flex-shrink:0}.brand-title{font-size:14.5px;font-weight:650;letter-spacing:-.02em;color:var(--text);white-space:nowrap}.status-chip{display:inline-flex;align-items:center;gap:6px;padding:4px 10px;border-radius:999px;background:var(--surface);border:1px solid var(--border);font-size:11.5px;color:var(--text-dim);white-space:nowrap}.dot{width:7px;height:7px;border-radius:50%;display:inline-block;background:var(--muted);flex-shrink:0}.dot.ok{background:var(--ok);box-shadow:0 0 8px #22c55ea6}.dot.warn{background:var(--warn)}.dot.accent{background:var(--accent)}.dot.err{background:var(--err);box-shadow:0 0 6px #ef4444b3}.nav-pills{display:flex;align-items:center;gap:4px;padding:4px;border-radius:11px;background:var(--surface);border:1px solid var(--border)}.nav-tab{display:inline-flex;align-items:center;justify-content:center;gap:7px;padding:6px 15px;border-radius:8px;font-size:12.5px;font-weight:500;color:var(--muted);letter-spacing:-.01em;cursor:pointer;white-space:nowrap;transition:background .15s ease,color .15s ease}.nav-tab:hover{color:var(--text-dim)}.nav-tab.active{background:var(--surface-3);color:var(--text);box-shadow:inset 0 1px 0 var(--border-subtle)}.topbar-right{display:flex;align-items:center;gap:8px}.clock-pill{display:inline-flex;align-items:center;gap:7px;padding:5px 11px;border-radius:8px;background:var(--surface);border:1px solid var(--border);color:var(--text-dim);font-size:11.5px;white-space:nowrap}.btn{display:inline-flex;align-items:center;justify-content:center;gap:6px;padding:6px 11px;border-radius:8px;border:1px solid var(--border);background:var(--surface);color:var(--text-dim);font-size:12px;font-weight:500;white-space:nowrap;cursor:pointer;transition:background .15s ease,border-color .15s ease,color .15s ease}.btn:hover:not(:disabled){background:var(--surface-2);border-color:var(--border-strong);color:var(--text)}.btn.primary{background:var(--accent-bg);border-color:var(--accent-border);color:var(--accent)}.btn.primary:hover:not(:disabled){background:var(--accent-bg-hover)}.btn.solid{background:var(--accent-strong);border-color:var(--accent);color:var(--accent-text)}.btn.solid:hover:not(:disabled){background:var(--accent-hover)}.btn.ghost{background:transparent;border-color:var(--border)}.btn.icon-only{padding:6px 8px}.btn:disabled{opacity:.45;cursor:not-allowed}.seg-group{display:inline-flex;align-items:center;gap:3px;padding:3px;border-radius:9px;background:var(--surface);border:1px solid var(--border)}.seg-group.wrap-pills{display:inline-flex;flex-wrap:wrap;max-width:100%}.seg-group.wrap-pills .seg-item{max-width:100%;overflow:hidden;text-overflow:ellipsis}.seg-prefix{display:inline-flex;align-items:center;padding:0 4px 0 6px;color:var(--muted)}.seg-item{display:inline-flex;align-items:center;gap:5px;padding:5px 10px;border-radius:6px;font-size:12px;font-weight:500;color:var(--muted);white-space:nowrap;cursor:pointer;transition:background .15s ease,color .15s ease}.seg-item:hover{color:var(--text-dim)}.seg-item.active{background:var(--surface-3);color:var(--text)}.card{background:var(--surface);border:1px solid var(--border);border-radius:var(--card-radius)}.alert-err{padding:10px 14px;border-radius:10px;border:1px solid var(--err-border);background:var(--err-bg);color:var(--err-text);font-size:12.5px}.alert-ok{display:flex;align-items:center;gap:8px;padding:10px 14px;border-radius:10px;border:1px solid color-mix(in srgb,var(--ok) 42%,transparent);background:var(--ok-bg);color:var(--ok-text);font-size:12.5px}.main-content{flex:1;padding:16px 20px 18px;display:flex;flex-direction:column;min-height:0;width:100%;max-width:1720px;margin:0 auto}.login-wrap{min-height:100dvh;display:grid;place-items:center;padding:24px}.login-card{width:100%;max-width:390px;padding:24px;display:flex;flex-direction:column;gap:15px;box-shadow:0 24px 60px #0000008c}.field{display:flex;flex-direction:column;gap:5px;min-width:0}.field label,.field>span{font-size:11.5px;color:var(--muted);font-weight:500}.field.inline-field{flex-direction:row;align-items:center;gap:8px}.field.inline-field>span{white-space:nowrap}.input{width:100%;min-width:0;background:var(--surface-inset);border:1px solid var(--border-strong);border-radius:8px;padding:7px 10px;font-size:12.5px;color:var(--text)}.input:focus{outline:none;border-color:var(--accent)}.input:disabled{opacity:.55;cursor:not-allowed}.live-stage{flex:1;display:flex;flex-direction:column;gap:12px;min-height:0}.live-stage:fullscreen{background:var(--bg);padding:12px}.live-toolbar{display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:10px;flex-shrink:0}.toolbar-left,.toolbar-right{display:flex;align-items:center;flex-wrap:wrap;gap:8px}.bento-live{display:flex;flex-direction:column;gap:12px}.bento-live .row-top{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:12px}.bento-live .row-bot{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:12px}.cam-grid{display:grid;gap:12px}.cam-grid.cols-1{grid-template-columns:1fr}.cam-grid.cols-2{grid-template-columns:repeat(2,minmax(0,1fr))}.cam-grid.cols-3{grid-template-columns:repeat(3,minmax(0,1fr))}.cam-grid.focus-matrix{grid-template-columns:repeat(4,minmax(0,1fr));grid-auto-flow:dense}.cam-grid.focus-matrix .cam-tile.featured{grid-column:span 2;grid-row:span 2;aspect-ratio:auto;height:100%;min-height:280px}.cam-tile{position:relative;display:flex;flex-direction:column;border-radius:12px;overflow:hidden;background:#04060a;border:1px solid var(--border);aspect-ratio:16 / 9;cursor:pointer;transition:border-color .15s ease,box-shadow .15s ease}.cam-media-wrap{position:relative;flex:1;width:100%;min-height:0;background:#04060a;overflow:hidden}.cam-grid.cols-1 .cam-tile{max-height:76dvh;margin:0 auto;width:100%}.cam-tile.selected{border-color:var(--accent);box-shadow:0 0 0 1px var(--accent-border)}.cam-tile video{width:100%;height:100%;object-fit:contain;display:block;background:#04060a;pointer-events:none;transition:transform .08s ease-out;will-change:transform}.cam-media-wrap.zoomed{cursor:grab}.cam-media-wrap.zoomed.dragging{cursor:grabbing}.cam-media-wrap.dragging video,.video-stage.dragging video{transition:none}.cam-grad-top{position:absolute;inset:0 0 auto 0;height:68px;background:linear-gradient(to bottom,rgba(6,8,13,.72),transparent);pointer-events:none;z-index:2}.cam-grad-bot{position:absolute;inset:auto 0 0 0;height:58px;background:linear-gradient(to top,rgba(6,8,13,.88) 0%,rgba(6,8,13,.42) 55%,transparent 100%);pointer-events:none;z-index:2}.cam-hud-top{position:absolute;top:10px;left:10px;right:10px;z-index:4;display:flex;align-items:center;justify-content:space-between;gap:8px}.hud-pill{display:inline-flex;align-items:center;gap:7px;padding:5px 10px;border-radius:8px;background:var(--hud-bg);-webkit-backdrop-filter:blur(8px);backdrop-filter:blur(8px);border:1px solid var(--hud-border);white-space:nowrap;max-width:calc(100% - 130px);overflow:hidden}.cam-id{font-size:11px;color:#38bdf8;font-weight:600}.cam-name{font-size:12px;font-weight:600;color:var(--hud-text);letter-spacing:.01em;overflow:hidden;text-overflow:ellipsis}.proto-tag{font-size:10px;font-weight:600;letter-spacing:.04em;padding:2px 6px;border-radius:5px;background:#94a3b838;color:var(--hud-dim);cursor:pointer}.proto-tag.live{background:#22c55e38;color:#4ade80}.proto-tag.connecting{background:#f59e0b38;color:#fbbf24}.proto-tag.error{background:#ef44443d;color:#fca5a5}.hud-actions{display:flex;align-items:center;gap:5px;flex-shrink:0}.hud-icon{width:28px;height:28px;border-radius:7px;background:var(--hud-bg);-webkit-backdrop-filter:blur(8px);backdrop-filter:blur(8px);border:1px solid var(--hud-border);color:var(--hud-dim);display:flex;align-items:center;justify-content:center;cursor:pointer}.hud-icon:hover{background:var(--hud-bg-hover);color:var(--hud-text);border-color:#ffffff47}.cam-hud-bot{position:absolute;bottom:9px;left:11px;right:11px;z-index:4;display:flex;align-items:center;justify-content:space-between;gap:8px;font-size:11px;pointer-events:none}.cam-hud-bot-right{display:flex;align-items:center;gap:7px;pointer-events:auto}.zoom-ctrl{display:inline-flex;align-items:center;gap:2px;padding:2px;border-radius:7px;background:var(--bg);border:1px solid var(--border);color:var(--text-dim)}.zoom-btn,.zoom-val{display:inline-flex;align-items:center;justify-content:center;height:22px;min-width:22px;padding:0 5px;border-radius:5px;cursor:pointer;color:inherit}.zoom-val{font-size:11px;font-weight:600;color:var(--accent)}.zoom-btn:hover:not(:disabled),.zoom-val:hover{background:var(--surface-2);color:var(--text)}.zoom-btn:disabled{opacity:.4;cursor:not-allowed}.zoom-ctrl.compact{padding:1px 2px;background:var(--hud-bg);-webkit-backdrop-filter:blur(8px);backdrop-filter:blur(8px);border-color:var(--hud-border);color:var(--hud-dim)}.zoom-ctrl.compact .zoom-btn,.zoom-ctrl.compact .zoom-val{height:20px;min-width:20px;padding:0 4px}.zoom-ctrl.compact .zoom-btn:hover:not(:disabled),.zoom-ctrl.compact .zoom-val:hover{background:var(--hud-bg-hover);color:var(--hud-text)}.zoom-ctrl.compact .zoom-val{color:#38bdf8}.rec-pill{display:inline-flex;align-items:center;gap:5px;padding:2px 7px;border-radius:5px;background:var(--hud-bg);border:1px solid var(--hud-border);font-size:10px;font-weight:600;color:var(--hud-dim);letter-spacing:.04em}.telemetry{font-size:11px;color:var(--hud-text);text-shadow:0 1px 3px rgba(0,0,0,.85)}.video-overlay{position:absolute;top:0;right:0;bottom:0;left:0;z-index:3;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:10px;padding:16px;background:#04060ab8;color:var(--hud-dim);font-size:12.5px;text-align:center}.video-buffer-pill{position:absolute;left:12px;bottom:12px;z-index:5;padding:4px 10px;border-radius:999px;font-size:11.5px;background:#080a0fd1;border:1px solid rgba(56,189,248,.4);color:#38bdf8;pointer-events:none}.live-footer{min-height:38px;flex-shrink:0;display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:10px;padding:6px 14px;border-radius:10px;background:var(--surface);border:1px solid var(--border);font-size:11.5px;color:var(--muted)}.footer-left,.footer-right{display:flex;align-items:center;flex-wrap:wrap;gap:12px}.sep{color:var(--border-strong)}.pb-view{flex:1;display:flex;flex-direction:column;gap:12px;min-height:0}.pb-topbar{display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:10px;flex-shrink:0}.pb-left-filters,.pb-right-filters{display:flex;align-items:center;flex-wrap:wrap;gap:8px;min-width:0;max-width:100%}.pb-grid{display:grid;grid-template-columns:minmax(0,1fr) clamp(320px,28vw,392px);align-items:start;gap:14px}.pb-main{display:flex;flex-direction:column;gap:12px;min-width:0}.player-card{position:relative;display:flex;flex-direction:column;overflow:hidden}.video-stage{position:relative;width:100%;aspect-ratio:16 / 9;max-height:62dvh;background:#04060a;overflow:hidden}.player-card:fullscreen{display:flex;flex-direction:column;background:#04060a}.player-card:fullscreen .video-stage{flex:1;aspect-ratio:auto;max-height:none}.video-stage video{width:100%;height:100%;object-fit:contain;display:block;background:#04060a;pointer-events:none;transition:transform .08s ease-out;will-change:transform}.video-top-hud{position:absolute;top:12px;left:12px;right:12px;z-index:4;display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:8px}.pb-badge{display:inline-flex;align-items:center;gap:8px;padding:6px 12px;border-radius:9px;background:var(--hud-bg);-webkit-backdrop-filter:blur(10px);backdrop-filter:blur(10px);border:1px solid var(--hud-border);color:var(--hud-text);font-size:12px}.pb-actions-hud{display:flex;align-items:center;gap:6px}.glass-btn{display:inline-flex;align-items:center;gap:6px;padding:6px 10px;border-radius:8px;background:var(--hud-bg);-webkit-backdrop-filter:blur(10px);backdrop-filter:blur(10px);border:1px solid var(--hud-border);color:var(--hud-text);font-size:11.5px;font-weight:500;cursor:pointer}.glass-btn:hover:not(:disabled){background:var(--hud-bg-hover);border-color:#ffffff47}.glass-btn.accent{background:#0284c7db;border-color:#38bdf8b3;color:#fff}.glass-btn.accent:hover:not(:disabled){background:#0369a1f2}.glass-btn:disabled{opacity:.45;cursor:not-allowed}.transport{padding:10px 14px 12px;background:var(--surface);border-top:1px solid var(--border);display:flex;flex-direction:column;gap:9px;flex-shrink:0}.scrub-row{display:flex;align-items:center;gap:10px}.mono-time{font-size:11.5px;color:var(--text-dim);min-width:42px}.scrub-visual-wrap{position:relative;flex:1;height:18px;display:flex;align-items:center}.scrub-track{position:relative;width:100%;height:5px;border-radius:999px;background:var(--track-bg)}.scrub-buffer{position:absolute;left:0;top:0;bottom:0;border-radius:999px;background:var(--buffer-bg)}.scrub-fill{position:absolute;left:0;top:0;bottom:0;border-radius:999px;background:var(--accent)}.scrub-thumb{position:absolute;top:50%;transform:translate(-50%,-50%);width:13px;height:13px;border-radius:50%;background:var(--thumb-bg);border:2.5px solid var(--accent);box-shadow:0 0 8px var(--accent-border);pointer-events:none}.clip-scrubber-overlay{position:absolute;top:0;right:0;bottom:0;left:0;width:100%;height:100%;margin:0;opacity:0;cursor:pointer;touch-action:none}.ctrl-row{display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:8px}.ctrl-left,.ctrl-center,.ctrl-right{display:flex;align-items:center;gap:6px}.step-strip{display:inline-flex;align-items:center;flex-wrap:wrap;background:var(--bg);border:1px solid var(--border);border-radius:8px;padding:2px;gap:2px}.step-btn{padding:4px 8px;border-radius:6px;font-size:11px;color:var(--text-dim);cursor:pointer}.step-btn:hover{background:var(--surface-2);color:var(--text)}.step-div{width:1px;height:14px;background:var(--border);margin:0 2px}.timeline-card{padding:12px 14px 13px;display:flex;flex-direction:column;gap:10px;flex-shrink:0}.tl-head{display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:8px}.tl-head-left,.tl-head-right{display:flex;align-items:center;flex-wrap:wrap;gap:7px}.legend{display:inline-flex;align-items:center;gap:12px;font-size:11px;color:var(--muted)}.leg-item{display:inline-flex;align-items:center;gap:5px}.swatch{width:8px;height:8px;border-radius:2px;display:inline-block}.tl-track{position:relative;height:86px;background:var(--surface-inset);border:1px solid var(--border);border-radius:9px;overflow:hidden;cursor:pointer;-webkit-user-select:none;user-select:none;touch-action:none}.tl-segs{position:absolute;left:0;right:0;top:28px;height:34px}.tl-seg{position:absolute;top:0;bottom:0;background:var(--tl-seg-bg);border-top:2px solid var(--tl-seg-border);border-right:1px solid var(--surface);border-radius:2px}.tl-seg.active{background:var(--tl-seg-active-bg);border-top:2px solid var(--tl-seg-active-border)}.tl-motion{position:absolute;bottom:0;height:4px;background:var(--warn);border-radius:1px;opacity:.95}.tl-range{position:absolute;top:25px;bottom:21px;background:var(--ok-bg);border-left:2px solid var(--ok);border-right:2px solid var(--ok);border-top:1px dashed var(--ok);z-index:3;pointer-events:none}.tl-range-pill{position:absolute;top:4px;transform:translate(-50%);padding:2px 8px;border-radius:5px;background:var(--ok);border:1px solid var(--ok);color:#fff;font-size:10px;display:inline-flex;align-items:center;gap:6px;z-index:6;white-space:nowrap}.tl-range-act{display:inline-flex;align-items:center;gap:4px;color:#fff;cursor:pointer}.tl-range-act:hover{text-decoration:underline}.tl-cursor{position:absolute;top:22px;bottom:0;width:2px;background:var(--ok);box-shadow:0 0 8px var(--ok-bg);z-index:5;pointer-events:none}.tl-cursor:before{content:"";position:absolute;top:0;left:-4px;width:10px;height:7px;background:var(--ok);clip-path:polygon(0 0,100% 0,50% 100%)}.tl-hover{position:absolute;top:22px;bottom:20px;width:1px;background:var(--hover-cursor);z-index:4;pointer-events:none}.tl-tooltip{position:absolute;top:4px;transform:translate(-50%);padding:2px 7px;border-radius:5px;background:var(--surface);border:1px solid var(--border-strong);font-size:10px;color:var(--text);z-index:6;white-space:nowrap;pointer-events:none}.tl-tooltip.has-rec{border-color:var(--accent-border);color:var(--accent)}.tl-ticks{position:absolute;left:0;right:0;bottom:0;height:20px;border-top:1px solid var(--border-subtle);pointer-events:none}.tl-tick{position:absolute;bottom:0;height:18px;border-left:1px solid var(--border);padding-left:4px;font-size:10px;color:var(--muted);line-height:18px}.pb-sidebar{display:flex;flex-direction:column;gap:12px;min-height:0}.cal-card{padding:12px 14px;flex-shrink:0}.card-hdr{display:flex;align-items:center;justify-content:space-between;margin-bottom:8px}.card-title{display:inline-flex;align-items:center;gap:7px;font-size:12.5px;font-weight:600;color:var(--text)}.cal-grid{display:grid;grid-template-columns:repeat(7,1fr);gap:4px;text-align:center}.cal-dow{font-size:10.5px;color:var(--muted);padding-bottom:2px;font-weight:500}.cal-day{position:relative;height:26px;border-radius:7px;display:flex;flex-direction:column;align-items:center;justify-content:center;font-size:11.5px;color:var(--cal-muted);cursor:pointer}.cal-day.empty{cursor:default}.cal-day:disabled{opacity:.35;cursor:not-allowed}.cal-day:not(:disabled):not(.empty):hover{background:var(--surface-2);color:var(--text)}.cal-day.avail{background:var(--surface-2);color:var(--text-dim);border:1px solid var(--border)}.cal-day.avail:after{content:"";width:4px;height:4px;border-radius:50%;background:var(--ok);margin-top:1px}.cal-day.selected{background:var(--accent-bg);border:1px solid var(--accent);color:var(--cal-selected-fg);font-weight:650}.cal-day.selected:after{background:var(--accent)}.cal-foot{margin-top:9px;padding-top:8px;border-top:1px solid var(--border);display:flex;align-items:center;justify-content:space-between;font-size:11px;color:var(--muted)}.seg-card{flex:1;padding:12px 14px;display:flex;flex-direction:column;gap:9px;min-height:260px}.seg-filters{display:flex;align-items:center;justify-content:space-between;gap:6px}.mini-select{display:inline-flex;align-items:center;gap:6px;padding:5px 9px;border-radius:7px;background:var(--surface-inset);border:1px solid var(--border);font-size:11.5px;color:var(--text-dim)}.seg-bulk-bar{display:flex;align-items:center;justify-content:space-between;padding:6px 10px;border-radius:8px;background:var(--accent-bg);border:1px solid var(--accent-border);font-size:11.5px;color:var(--accent)}.seg-list{flex:1;display:flex;flex-direction:column;gap:7px;max-height:310px;overflow-y:auto;padding-right:2px}.seg-row{display:flex;align-items:center;gap:9px;padding:8px 10px;border-radius:9px;background:var(--surface-inset);border:1px solid var(--border)}.seg-row.active{border-color:var(--accent-border);background:var(--accent-bg)}.chk{width:15px;height:15px;border-radius:4px;border:1px solid var(--border-strong);display:flex;align-items:center;justify-content:center;flex-shrink:0;color:var(--chk-fg);cursor:pointer}.chk.checked{background:var(--accent);border-color:var(--accent)}.seg-info{flex:1;min-width:0}.seg-time-line{display:flex;align-items:center;justify-content:space-between;gap:6px}.seg-time{font-size:11.5px;font-weight:600;color:var(--text);white-space:nowrap}.seg-dur{font-size:10.5px;padding:1px 6px;border-radius:5px;background:var(--surface-2);color:var(--accent)}.seg-meta{display:flex;align-items:center;gap:8px;margin-top:3px;font-size:11px;color:var(--muted)}.seg-prog{margin-top:6px;height:3px;border-radius:999px;background:var(--surface-3);overflow:hidden}.seg-prog>div{height:100%;background:var(--accent)}.seg-btns{display:flex;align-items:center;gap:4px;flex-shrink:0}.sm-btn{width:26px;height:26px;border-radius:7px;background:var(--surface-2);border:1px solid var(--border);color:var(--text-dim);display:flex;align-items:center;justify-content:center;cursor:pointer}.sm-btn:hover{border-color:var(--border-strong);color:var(--text)}.sm-btn.play{background:var(--accent-strong);border-color:var(--accent);color:var(--accent-text)}.settings-view{display:flex;flex-direction:column;gap:14px}.set-head{display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:10px}.set-title-wrap{display:flex;flex-direction:column;gap:3px}.set-title-row{display:flex;align-items:center;flex-wrap:wrap;gap:10px}.set-title{margin:0;font-size:16px;font-weight:650;letter-spacing:-.02em}.mvp-pill{padding:3px 9px;border-radius:999px;background:var(--surface-2);border:1px solid var(--border);font-size:11px;color:var(--muted)}.set-sub{margin:0;font-size:12px;color:var(--muted)}.time-hero-card{padding:16px 18px;display:flex;flex-direction:column;gap:14px}.time-hero-hdr{flex-wrap:wrap}.time-hero-actions{display:flex;align-items:center;flex-wrap:wrap;gap:8px}.clock-compare-strip{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:10px}.clock-box{display:flex;flex-direction:column;gap:3px;padding:10px 12px;border-radius:10px;background:var(--surface-inset);border:1px solid var(--border)}.clock-lbl{font-size:11px;color:var(--muted)}.clock-val{font-size:13px;font-weight:600;color:var(--text);overflow-wrap:anywhere}.time-grid-2{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:14px}.subpanel{display:flex;flex-direction:column;gap:10px;padding:13px 14px;border-radius:10px;background:var(--surface-inset);border:1px solid var(--border)}.subpanel-hdr{display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap}.subpanel-title{display:inline-flex;align-items:center;gap:7px;font-size:12.5px;font-weight:600;color:var(--text)}.subpanel-sep{height:1px;background:var(--border);margin:2px 0}.form-row-2{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px}.form-row-3{display:grid;grid-template-columns:1.3fr .7fr 1fr;gap:10px}.inline-actions{display:flex;align-items:center;flex-wrap:wrap;gap:8px}.preset-chips{display:flex;align-items:center;flex-wrap:wrap;gap:6px}.chip-btn{padding:3px 9px;border-radius:999px;border:1px solid var(--border);background:var(--surface);color:var(--muted);font-size:11px;cursor:pointer;transition:background .15s ease,border-color .15s ease,color .15s ease}.chip-btn:hover:not(:disabled){border-color:var(--border-strong);color:var(--text)}.chip-btn.active{background:var(--accent-bg);border-color:var(--accent-border);color:var(--accent)}.chip-btn:disabled{opacity:.5;cursor:not-allowed}.switch-wrap{display:inline-flex;align-items:center;gap:7px;cursor:pointer;font-size:12px;color:var(--text-dim);-webkit-user-select:none;user-select:none}.switch-wrap input{position:absolute;opacity:0;width:0;height:0}.switch-track{position:relative;width:34px;height:19px;border-radius:999px;background:var(--surface-3);border:1px solid var(--border-strong);transition:background .15s ease,border-color .15s ease;flex-shrink:0}.switch-track:after{content:"";position:absolute;top:2px;left:2px;width:13px;height:13px;border-radius:50%;background:var(--text-dim);transition:transform .15s ease,background .15s ease}.switch-wrap input:checked+.switch-track{background:var(--accent-strong);border-color:var(--accent)}.switch-wrap input:checked+.switch-track:after{transform:translate(15px);background:var(--accent-text)}.switch-wrap input:disabled+.switch-track{opacity:.5;cursor:not-allowed}.dst-rules{display:flex;flex-direction:column;gap:10px;transition:opacity .15s ease}.dst-rules.muted-block{opacity:.65}.dst-rule-box{display:flex;flex-direction:column;gap:8px;padding:10px 11px;border-radius:8px;background:var(--surface);border:1px solid var(--border-subtle)}.dst-rule-title{font-size:11px;font-weight:600;text-transform:uppercase;letter-spacing:.04em;color:var(--muted)}.card-footer{display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:10px;padding-top:10px;border-top:1px solid var(--border)}.card-footer.compact{justify-content:flex-end;padding-top:8px}.footer-hint{font-size:11.5px;color:var(--muted)}.bento-3{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:14px}.info-card{padding:16px 18px;display:flex;flex-direction:column;gap:12px}.info-hdr{display:flex;align-items:center;justify-content:space-between;gap:8px}.info-title{display:inline-flex;align-items:center;gap:8px;font-size:13px;font-weight:600;color:var(--text)}.info-ico{width:28px;height:28px;border-radius:8px;background:var(--surface-2);border:1px solid var(--border);color:var(--accent);display:flex;align-items:center;justify-content:center}.kv-list{display:flex;flex-direction:column;gap:8px}.kv{display:flex;align-items:center;justify-content:space-between;gap:12px;padding-bottom:7px;border-bottom:1px solid var(--border-subtle);font-size:12px}.kv:last-child{border-bottom:0;padding-bottom:0}.kv-k{color:var(--muted)}.kv-v{color:var(--text);font-weight:500;text-align:right;overflow-wrap:anywhere}.disk-hero{display:flex;align-items:baseline;justify-content:space-between;margin-bottom:6px}.disk-big{font-size:20px;font-weight:650;color:var(--text);letter-spacing:-.02em}.disk-bar{height:8px;border-radius:999px;background:var(--surface-inset);border:1px solid var(--border);overflow:hidden;margin-bottom:4px}.disk-fill{height:100%;background:linear-gradient(90deg,var(--accent-strong) 0%,var(--accent) 72%,var(--warn) 100%);border-radius:999px}.pill-ok,.pill-muted,.pill-warn{display:inline-flex;align-items:center;gap:5px;padding:2px 8px;border-radius:999px;font-size:11px;font-weight:550;white-space:nowrap}.pill-ok{background:var(--ok-bg);color:var(--ok-text)}.pill-muted{background:var(--surface-2);border:1px solid var(--border);color:var(--muted)}.pill-warn{background:var(--warn-bg);color:var(--warn-text)}.ch-card{padding:16px 18px;display:flex;flex-direction:column;gap:12px}.ch-table-scroll{overflow-x:auto}.ch-table{display:flex;flex-direction:column;gap:8px;min-width:780px}.ch-thead{display:grid;grid-template-columns:240px 185px 115px 220px 1fr;align-items:center;padding:0 12px 6px;border-bottom:1px solid var(--border);font-size:11px;color:var(--muted);text-transform:uppercase;letter-spacing:.04em}.ch-row{display:grid;grid-template-columns:240px 185px 115px 220px 1fr;align-items:center;padding:10px 12px;border-radius:10px;background:var(--surface-inset);border:1px solid var(--border)}.ch-ident{display:flex;align-items:center;gap:12px}.ch-thumb{width:68px;height:38px;border-radius:6px;overflow:hidden;border:1px solid var(--border-strong);background:var(--surface-2);flex-shrink:0}.ch-thumb img{width:100%;height:100%;object-fit:cover;display:block}.ch-thumb-empty{width:100%;height:100%;display:flex;align-items:center;justify-content:center;color:var(--muted)}.ch-name{font-size:12.5px;font-weight:600;color:var(--text)}.ch-sub{font-size:11px;color:var(--muted);margin-top:2px}.slider-pair{display:flex;flex-direction:column;gap:5px;padding-right:14px}.slider-line{display:flex;align-items:center;gap:8px;font-size:11px;color:var(--muted)}.mini-bar{flex:1;height:4px;border-radius:999px;background:var(--surface-3);overflow:hidden}.mini-bar>div{height:100%;background:var(--accent)}.ch-actions{display:flex;align-items:center;justify-content:flex-end;gap:6px}@media(max-width:1140px){.hide-md{display:none}.pb-grid{grid-template-columns:1fr}.bento-3{grid-template-columns:repeat(2,minmax(0,1fr))}.time-grid-2{grid-template-columns:1fr}.cam-grid.focus-matrix{grid-template-columns:repeat(2,minmax(0,1fr))}.cam-grid.focus-matrix .cam-tile.featured{grid-column:span 2;grid-row:span 1;aspect-ratio:16 / 9;height:auto;min-height:220px}}@media(max-width:820px){.hide-sm{display:none}.topbar{flex-wrap:wrap;padding:8px 12px}.nav-pills{order:3;width:100%;justify-content:space-around}.nav-tab{flex:1;padding:6px 8px}.main-content{padding:12px}.bento-live .row-top,.bento-live .row-bot,.cam-grid.cols-2,.cam-grid.cols-3,.cam-grid.focus-matrix,.bento-3,.clock-compare-strip,.form-row-2,.form-row-3{grid-template-columns:1fr;flex:none}.cam-grid.focus-matrix .cam-tile.featured{grid-column:span 1;grid-row:span 1;aspect-ratio:16 / 9;height:auto;min-height:190px}.bento-live .cam-tile,.cam-grid .cam-tile{aspect-ratio:16 / 9;min-height:190px}.video-stage{aspect-ratio:16 / 9;min-height:200px}.pb-left-filters{width:100%}.seg-group.wrap-pills{display:flex;width:100%;flex-wrap:wrap}.seg-group.wrap-pills .seg-item{flex:1 1 auto;justify-content:center;min-width:0}.player-card:not(:fullscreen) .video-top-hud{position:static;background:var(--surface);border-bottom:1px solid var(--border);padding:8px 10px;gap:8px}.player-card:not(:fullscreen) .video-stage .cam-grad-top{display:none}.player-card:not(:fullscreen) .pb-badge{background:transparent;border:0;padding:0;-webkit-backdrop-filter:none;backdrop-filter:none;color:var(--text)}.player-card:not(:fullscreen) .pb-actions-hud{width:100%;flex-wrap:wrap}.player-card:not(:fullscreen) .glass-btn{background:var(--surface-2);border-color:var(--border);color:var(--text);-webkit-backdrop-filter:none;backdrop-filter:none;padding:5px 9px}.player-card:not(:fullscreen) .glass-btn.accent{background:var(--accent-strong);border-color:var(--accent);color:var(--accent-text)}.ctrl-row{justify-content:center}}@media(max-width:640px){.cam-tile:not(:fullscreen){aspect-ratio:auto;min-height:0}.cam-tile:not(:fullscreen) .cam-hud-top{position:static;background:var(--surface);border-bottom:1px solid var(--border);padding:6px 8px}.cam-tile:not(:fullscreen) .cam-media-wrap{flex:none;aspect-ratio:16 / 9}.cam-tile:not(:fullscreen) .cam-grad-top{display:none}.cam-tile:not(:fullscreen) .hud-pill{background:transparent;border:0;padding:0;-webkit-backdrop-filter:none;backdrop-filter:none;max-width:none;flex:1;min-width:0}.cam-tile:not(:fullscreen) .cam-id{color:var(--accent)}.cam-tile:not(:fullscreen) .cam-name{color:var(--text)}.cam-tile:not(:fullscreen) .hud-icon{background:var(--surface-2);border-color:var(--border);color:var(--text-dim);-webkit-backdrop-filter:none;backdrop-filter:none}.cam-tile:not(:fullscreen) .proto-tag{background:var(--surface-2);color:var(--text-dim)}.cam-tile:not(:fullscreen) .proto-tag.live{background:var(--ok-bg);color:var(--ok-text)}.cam-tile:not(:fullscreen) .proto-tag.connecting{background:var(--warn-bg);color:var(--warn-text)}.cam-tile:not(:fullscreen) .proto-tag.error{background:var(--err-bg);color:var(--err-text)}}';
function za(s) {
  var f, u;
  return typeof ((f = s == null ? void 0 : s.themes) == null ? void 0 : f.darkMode) == "boolean" ? s.themes.darkMode : typeof window < "u" && !!((u = window.matchMedia) != null && u.call(window, "(prefers-color-scheme: dark)").matches);
}
class Fp extends HTMLElement {
  constructor() {
    super();
    In(this, "_hass", null);
    In(this, "_narrow", !1);
    In(this, "_darkMode", !0);
    In(this, "_themeName", "");
    In(this, "_userName", "");
    In(this, "_root", null);
    In(this, "_mountNode", null);
    const u = this.attachShadow({ mode: "open" }), _ = document.createElement("style");
    _.textContent = Ap;
    const j = document.createElement("div");
    j.className = "dvr-root";
    const g = za(null);
    this._darkMode = g, j.setAttribute("data-ha-theme", g ? "dark" : "light"), u.appendChild(_), u.appendChild(j), this._mountNode = j;
  }
  applyThemeAttr(u) {
    var j;
    const _ = u ? "dark" : "light";
    this.setAttribute("data-ha-theme", _), (j = this._mountNode) == null || j.setAttribute("data-ha-theme", _);
  }
  set hass(u) {
    var T, B;
    const _ = !this._hass && !!u, j = za(u), g = ((T = u == null ? void 0 : u.themes) == null ? void 0 : T.theme) || "", ne = ((B = u == null ? void 0 : u.user) == null ? void 0 : B.name) || "", G = _ || j !== this._darkMode || g !== this._themeName || ne !== this._userName;
    this._hass = u, this._darkMode = j, this._themeName = g, this._userName = ne, this.applyThemeAttr(j), Sa(() => this._hass), G && this.render();
  }
  set narrow(u) {
    const _ = !!u;
    this._narrow !== _ && (this._narrow = _, this.render());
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
        Ip,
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
customElements.get("life-dvr-panel") || customElements.define("life-dvr-panel", Fp);
