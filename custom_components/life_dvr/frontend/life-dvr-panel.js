var vf = Object.defineProperty;
var xf = (s, h, u) => h in s ? vf(s, h, { enumerable: !0, configurable: !0, writable: !0, value: u }) : s[h] = u;
var Cn = (s, h, u) => xf(s, typeof h != "symbol" ? h + "" : h, u);
var xa = { exports: {} }, hl = {}, ya = { exports: {} }, ge = {};
/**
 * @license React
 * react.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var lc;
function yf() {
  if (lc) return ge;
  lc = 1;
  var s = Symbol.for("react.element"), h = Symbol.for("react.portal"), u = Symbol.for("react.fragment"), _ = Symbol.for("react.strict_mode"), C = Symbol.for("react.profiler"), S = Symbol.for("react.provider"), ie = Symbol.for("react.context"), K = Symbol.for("react.forward_ref"), M = Symbol.for("react.suspense"), J = Symbol.for("react.memo"), W = Symbol.for("react.lazy"), P = Symbol.iterator;
  function D(d) {
    return d === null || typeof d != "object" ? null : (d = P && d[P] || d["@@iterator"], typeof d == "function" ? d : null);
  }
  var je = { isMounted: function() {
    return !1;
  }, enqueueForceUpdate: function() {
  }, enqueueReplaceState: function() {
  }, enqueueSetState: function() {
  } }, se = Object.assign, ee = {};
  function R(d, y, H) {
    this.props = d, this.context = y, this.refs = ee, this.updater = H || je;
  }
  R.prototype.isReactComponent = {}, R.prototype.setState = function(d, y) {
    if (typeof d != "object" && typeof d != "function" && d != null) throw Error("setState(...): takes an object of state variables to update or a function which returns an object of state variables.");
    this.updater.enqueueSetState(this, d, y, "setState");
  }, R.prototype.forceUpdate = function(d) {
    this.updater.enqueueForceUpdate(this, d, "forceUpdate");
  };
  function Y() {
  }
  Y.prototype = R.prototype;
  function he(d, y, H) {
    this.props = d, this.context = y, this.refs = ee, this.updater = H || je;
  }
  var ve = he.prototype = new Y();
  ve.constructor = he, se(ve, R.prototype), ve.isPureReactComponent = !0;
  var U = Array.isArray, de = Object.prototype.hasOwnProperty, Z = { current: null }, O = { key: !0, ref: !0, __self: !0, __source: !0 };
  function ce(d, y, H) {
    var k, $ = {}, oe = null, fe = null;
    if (y != null) for (k in y.ref !== void 0 && (fe = y.ref), y.key !== void 0 && (oe = "" + y.key), y) de.call(y, k) && !O.hasOwnProperty(k) && ($[k] = y[k]);
    var ae = arguments.length - 2;
    if (ae === 1) $.children = H;
    else if (1 < ae) {
      for (var we = Array(ae), Ie = 0; Ie < ae; Ie++) we[Ie] = arguments[Ie + 2];
      $.children = we;
    }
    if (d && d.defaultProps) for (k in ae = d.defaultProps, ae) $[k] === void 0 && ($[k] = ae[k]);
    return { $$typeof: s, type: d, key: oe, ref: fe, props: $, _owner: Z.current };
  }
  function me(d, y) {
    return { $$typeof: s, type: d.type, key: y, ref: d.ref, props: d.props, _owner: d._owner };
  }
  function A(d) {
    return typeof d == "object" && d !== null && d.$$typeof === s;
  }
  function Ne(d) {
    var y = { "=": "=0", ":": "=2" };
    return "$" + d.replace(/[=:]/g, function(H) {
      return y[H];
    });
  }
  var xe = /\/+/g;
  function Q(d, y) {
    return typeof d == "object" && d !== null && d.key != null ? Ne("" + d.key) : y.toString(36);
  }
  function te(d, y, H, k, $) {
    var oe = typeof d;
    (oe === "undefined" || oe === "boolean") && (d = null);
    var fe = !1;
    if (d === null) fe = !0;
    else switch (oe) {
      case "string":
      case "number":
        fe = !0;
        break;
      case "object":
        switch (d.$$typeof) {
          case s:
          case h:
            fe = !0;
        }
    }
    if (fe) return fe = d, $ = $(fe), d = k === "" ? "." + Q(fe, 0) : k, U($) ? (H = "", d != null && (H = d.replace(xe, "$&/") + "/"), te($, y, H, "", function(Ie) {
      return Ie;
    })) : $ != null && (A($) && ($ = me($, H + (!$.key || fe && fe.key === $.key ? "" : ("" + $.key).replace(xe, "$&/") + "/") + d)), y.push($)), 1;
    if (fe = 0, k = k === "" ? "." : k + ":", U(d)) for (var ae = 0; ae < d.length; ae++) {
      oe = d[ae];
      var we = k + Q(oe, ae);
      fe += te(oe, y, H, we, $);
    }
    else if (we = D(d), typeof we == "function") for (d = we.call(d), ae = 0; !(oe = d.next()).done; ) oe = oe.value, we = k + Q(oe, ae++), fe += te(oe, y, H, we, $);
    else if (oe === "object") throw y = String(d), Error("Objects are not valid as a React child (found: " + (y === "[object Object]" ? "object with keys {" + Object.keys(d).join(", ") + "}" : y) + "). If you meant to render a collection of children, use an array instead.");
    return fe;
  }
  function ye(d, y, H) {
    if (d == null) return d;
    var k = [], $ = 0;
    return te(d, k, "", "", function(oe) {
      return y.call(H, oe, $++);
    }), k;
  }
  function Se(d) {
    if (d._status === -1) {
      var y = d._result;
      y = y(), y.then(function(H) {
        (d._status === 0 || d._status === -1) && (d._status = 1, d._result = H);
      }, function(H) {
        (d._status === 0 || d._status === -1) && (d._status = 2, d._result = H);
      }), d._status === -1 && (d._status = 0, d._result = y);
    }
    if (d._status === 1) return d._result.default;
    throw d._result;
  }
  var pe = { current: null }, z = { transition: null }, V = { ReactCurrentDispatcher: pe, ReactCurrentBatchConfig: z, ReactCurrentOwner: Z };
  function w() {
    throw Error("act(...) is not supported in production builds of React.");
  }
  return ge.Children = { map: ye, forEach: function(d, y, H) {
    ye(d, function() {
      y.apply(this, arguments);
    }, H);
  }, count: function(d) {
    var y = 0;
    return ye(d, function() {
      y++;
    }), y;
  }, toArray: function(d) {
    return ye(d, function(y) {
      return y;
    }) || [];
  }, only: function(d) {
    if (!A(d)) throw Error("React.Children.only expected to receive a single React element child.");
    return d;
  } }, ge.Component = R, ge.Fragment = u, ge.Profiler = C, ge.PureComponent = he, ge.StrictMode = _, ge.Suspense = M, ge.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED = V, ge.act = w, ge.cloneElement = function(d, y, H) {
    if (d == null) throw Error("React.cloneElement(...): The argument must be a React element, but you passed " + d + ".");
    var k = se({}, d.props), $ = d.key, oe = d.ref, fe = d._owner;
    if (y != null) {
      if (y.ref !== void 0 && (oe = y.ref, fe = Z.current), y.key !== void 0 && ($ = "" + y.key), d.type && d.type.defaultProps) var ae = d.type.defaultProps;
      for (we in y) de.call(y, we) && !O.hasOwnProperty(we) && (k[we] = y[we] === void 0 && ae !== void 0 ? ae[we] : y[we]);
    }
    var we = arguments.length - 2;
    if (we === 1) k.children = H;
    else if (1 < we) {
      ae = Array(we);
      for (var Ie = 0; Ie < we; Ie++) ae[Ie] = arguments[Ie + 2];
      k.children = ae;
    }
    return { $$typeof: s, type: d.type, key: $, ref: oe, props: k, _owner: fe };
  }, ge.createContext = function(d) {
    return d = { $$typeof: ie, _currentValue: d, _currentValue2: d, _threadCount: 0, Provider: null, Consumer: null, _defaultValue: null, _globalName: null }, d.Provider = { $$typeof: S, _context: d }, d.Consumer = d;
  }, ge.createElement = ce, ge.createFactory = function(d) {
    var y = ce.bind(null, d);
    return y.type = d, y;
  }, ge.createRef = function() {
    return { current: null };
  }, ge.forwardRef = function(d) {
    return { $$typeof: K, render: d };
  }, ge.isValidElement = A, ge.lazy = function(d) {
    return { $$typeof: W, _payload: { _status: -1, _result: d }, _init: Se };
  }, ge.memo = function(d, y) {
    return { $$typeof: J, type: d, compare: y === void 0 ? null : y };
  }, ge.startTransition = function(d) {
    var y = z.transition;
    z.transition = {};
    try {
      d();
    } finally {
      z.transition = y;
    }
  }, ge.unstable_act = w, ge.useCallback = function(d, y) {
    return pe.current.useCallback(d, y);
  }, ge.useContext = function(d) {
    return pe.current.useContext(d);
  }, ge.useDebugValue = function() {
  }, ge.useDeferredValue = function(d) {
    return pe.current.useDeferredValue(d);
  }, ge.useEffect = function(d, y) {
    return pe.current.useEffect(d, y);
  }, ge.useId = function() {
    return pe.current.useId();
  }, ge.useImperativeHandle = function(d, y, H) {
    return pe.current.useImperativeHandle(d, y, H);
  }, ge.useInsertionEffect = function(d, y) {
    return pe.current.useInsertionEffect(d, y);
  }, ge.useLayoutEffect = function(d, y) {
    return pe.current.useLayoutEffect(d, y);
  }, ge.useMemo = function(d, y) {
    return pe.current.useMemo(d, y);
  }, ge.useReducer = function(d, y, H) {
    return pe.current.useReducer(d, y, H);
  }, ge.useRef = function(d) {
    return pe.current.useRef(d);
  }, ge.useState = function(d) {
    return pe.current.useState(d);
  }, ge.useSyncExternalStore = function(d, y, H) {
    return pe.current.useSyncExternalStore(d, y, H);
  }, ge.useTransition = function() {
    return pe.current.useTransition();
  }, ge.version = "18.3.1", ge;
}
var ic;
function _a() {
  return ic || (ic = 1, ya.exports = yf()), ya.exports;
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
var oc;
function wf() {
  if (oc) return hl;
  oc = 1;
  var s = _a(), h = Symbol.for("react.element"), u = Symbol.for("react.fragment"), _ = Object.prototype.hasOwnProperty, C = s.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner, S = { key: !0, ref: !0, __self: !0, __source: !0 };
  function ie(K, M, J) {
    var W, P = {}, D = null, je = null;
    J !== void 0 && (D = "" + J), M.key !== void 0 && (D = "" + M.key), M.ref !== void 0 && (je = M.ref);
    for (W in M) _.call(M, W) && !S.hasOwnProperty(W) && (P[W] = M[W]);
    if (K && K.defaultProps) for (W in M = K.defaultProps, M) P[W] === void 0 && (P[W] = M[W]);
    return { $$typeof: h, type: K, key: D, ref: je, props: P, _owner: C.current };
  }
  return hl.Fragment = u, hl.jsx = ie, hl.jsxs = ie, hl;
}
var ac;
function kf() {
  return ac || (ac = 1, xa.exports = wf()), xa.exports;
}
var o = kf(), b = _a(), Mi = {}, wa = { exports: {} }, dt = {}, ka = { exports: {} }, Sa = {};
/**
 * @license React
 * scheduler.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var sc;
function Sf() {
  return sc || (sc = 1, (function(s) {
    function h(z, V) {
      var w = z.length;
      z.push(V);
      e: for (; 0 < w; ) {
        var d = w - 1 >>> 1, y = z[d];
        if (0 < C(y, V)) z[d] = V, z[w] = y, w = d;
        else break e;
      }
    }
    function u(z) {
      return z.length === 0 ? null : z[0];
    }
    function _(z) {
      if (z.length === 0) return null;
      var V = z[0], w = z.pop();
      if (w !== V) {
        z[0] = w;
        e: for (var d = 0, y = z.length, H = y >>> 1; d < H; ) {
          var k = 2 * (d + 1) - 1, $ = z[k], oe = k + 1, fe = z[oe];
          if (0 > C($, w)) oe < y && 0 > C(fe, $) ? (z[d] = fe, z[oe] = w, d = oe) : (z[d] = $, z[k] = w, d = k);
          else if (oe < y && 0 > C(fe, w)) z[d] = fe, z[oe] = w, d = oe;
          else break e;
        }
      }
      return V;
    }
    function C(z, V) {
      var w = z.sortIndex - V.sortIndex;
      return w !== 0 ? w : z.id - V.id;
    }
    if (typeof performance == "object" && typeof performance.now == "function") {
      var S = performance;
      s.unstable_now = function() {
        return S.now();
      };
    } else {
      var ie = Date, K = ie.now();
      s.unstable_now = function() {
        return ie.now() - K;
      };
    }
    var M = [], J = [], W = 1, P = null, D = 3, je = !1, se = !1, ee = !1, R = typeof setTimeout == "function" ? setTimeout : null, Y = typeof clearTimeout == "function" ? clearTimeout : null, he = typeof setImmediate < "u" ? setImmediate : null;
    typeof navigator < "u" && navigator.scheduling !== void 0 && navigator.scheduling.isInputPending !== void 0 && navigator.scheduling.isInputPending.bind(navigator.scheduling);
    function ve(z) {
      for (var V = u(J); V !== null; ) {
        if (V.callback === null) _(J);
        else if (V.startTime <= z) _(J), V.sortIndex = V.expirationTime, h(M, V);
        else break;
        V = u(J);
      }
    }
    function U(z) {
      if (ee = !1, ve(z), !se) if (u(M) !== null) se = !0, Se(de);
      else {
        var V = u(J);
        V !== null && pe(U, V.startTime - z);
      }
    }
    function de(z, V) {
      se = !1, ee && (ee = !1, Y(ce), ce = -1), je = !0;
      var w = D;
      try {
        for (ve(V), P = u(M); P !== null && (!(P.expirationTime > V) || z && !Ne()); ) {
          var d = P.callback;
          if (typeof d == "function") {
            P.callback = null, D = P.priorityLevel;
            var y = d(P.expirationTime <= V);
            V = s.unstable_now(), typeof y == "function" ? P.callback = y : P === u(M) && _(M), ve(V);
          } else _(M);
          P = u(M);
        }
        if (P !== null) var H = !0;
        else {
          var k = u(J);
          k !== null && pe(U, k.startTime - V), H = !1;
        }
        return H;
      } finally {
        P = null, D = w, je = !1;
      }
    }
    var Z = !1, O = null, ce = -1, me = 5, A = -1;
    function Ne() {
      return !(s.unstable_now() - A < me);
    }
    function xe() {
      if (O !== null) {
        var z = s.unstable_now();
        A = z;
        var V = !0;
        try {
          V = O(!0, z);
        } finally {
          V ? Q() : (Z = !1, O = null);
        }
      } else Z = !1;
    }
    var Q;
    if (typeof he == "function") Q = function() {
      he(xe);
    };
    else if (typeof MessageChannel < "u") {
      var te = new MessageChannel(), ye = te.port2;
      te.port1.onmessage = xe, Q = function() {
        ye.postMessage(null);
      };
    } else Q = function() {
      R(xe, 0);
    };
    function Se(z) {
      O = z, Z || (Z = !0, Q());
    }
    function pe(z, V) {
      ce = R(function() {
        z(s.unstable_now());
      }, V);
    }
    s.unstable_IdlePriority = 5, s.unstable_ImmediatePriority = 1, s.unstable_LowPriority = 4, s.unstable_NormalPriority = 3, s.unstable_Profiling = null, s.unstable_UserBlockingPriority = 2, s.unstable_cancelCallback = function(z) {
      z.callback = null;
    }, s.unstable_continueExecution = function() {
      se || je || (se = !0, Se(de));
    }, s.unstable_forceFrameRate = function(z) {
      0 > z || 125 < z ? console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported") : me = 0 < z ? Math.floor(1e3 / z) : 5;
    }, s.unstable_getCurrentPriorityLevel = function() {
      return D;
    }, s.unstable_getFirstCallbackNode = function() {
      return u(M);
    }, s.unstable_next = function(z) {
      switch (D) {
        case 1:
        case 2:
        case 3:
          var V = 3;
          break;
        default:
          V = D;
      }
      var w = D;
      D = V;
      try {
        return z();
      } finally {
        D = w;
      }
    }, s.unstable_pauseExecution = function() {
    }, s.unstable_requestPaint = function() {
    }, s.unstable_runWithPriority = function(z, V) {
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
      var w = D;
      D = z;
      try {
        return V();
      } finally {
        D = w;
      }
    }, s.unstable_scheduleCallback = function(z, V, w) {
      var d = s.unstable_now();
      switch (typeof w == "object" && w !== null ? (w = w.delay, w = typeof w == "number" && 0 < w ? d + w : d) : w = d, z) {
        case 1:
          var y = -1;
          break;
        case 2:
          y = 250;
          break;
        case 5:
          y = 1073741823;
          break;
        case 4:
          y = 1e4;
          break;
        default:
          y = 5e3;
      }
      return y = w + y, z = { id: W++, callback: V, priorityLevel: z, startTime: w, expirationTime: y, sortIndex: -1 }, w > d ? (z.sortIndex = w, h(J, z), u(M) === null && z === u(J) && (ee ? (Y(ce), ce = -1) : ee = !0, pe(U, w - d))) : (z.sortIndex = y, h(M, z), se || je || (se = !0, Se(de))), z;
    }, s.unstable_shouldYield = Ne, s.unstable_wrapCallback = function(z) {
      var V = D;
      return function() {
        var w = D;
        D = V;
        try {
          return z.apply(this, arguments);
        } finally {
          D = w;
        }
      };
    };
  })(Sa)), Sa;
}
var uc;
function bf() {
  return uc || (uc = 1, ka.exports = Sf()), ka.exports;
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
var cc;
function Nf() {
  if (cc) return dt;
  cc = 1;
  var s = _a(), h = bf();
  function u(e) {
    for (var t = "https://reactjs.org/docs/error-decoder.html?invariant=" + e, n = 1; n < arguments.length; n++) t += "&args[]=" + encodeURIComponent(arguments[n]);
    return "Minified React error #" + e + "; visit " + t + " for the full message or use the non-minified dev environment for full errors and additional helpful warnings.";
  }
  var _ = /* @__PURE__ */ new Set(), C = {};
  function S(e, t) {
    ie(e, t), ie(e + "Capture", t);
  }
  function ie(e, t) {
    for (C[e] = t, e = 0; e < t.length; e++) _.add(t[e]);
  }
  var K = !(typeof window > "u" || typeof window.document > "u" || typeof window.document.createElement > "u"), M = Object.prototype.hasOwnProperty, J = /^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/, W = {}, P = {};
  function D(e) {
    return M.call(P, e) ? !0 : M.call(W, e) ? !1 : J.test(e) ? P[e] = !0 : (W[e] = !0, !1);
  }
  function je(e, t, n, r) {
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
  function se(e, t, n, r) {
    if (t === null || typeof t > "u" || je(e, t, n, r)) return !0;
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
  function ee(e, t, n, r, l, i, a) {
    this.acceptsBooleans = t === 2 || t === 3 || t === 4, this.attributeName = r, this.attributeNamespace = l, this.mustUseProperty = n, this.propertyName = e, this.type = t, this.sanitizeURL = i, this.removeEmptyString = a;
  }
  var R = {};
  "children dangerouslySetInnerHTML defaultValue defaultChecked innerHTML suppressContentEditableWarning suppressHydrationWarning style".split(" ").forEach(function(e) {
    R[e] = new ee(e, 0, !1, e, null, !1, !1);
  }), [["acceptCharset", "accept-charset"], ["className", "class"], ["htmlFor", "for"], ["httpEquiv", "http-equiv"]].forEach(function(e) {
    var t = e[0];
    R[t] = new ee(t, 1, !1, e[1], null, !1, !1);
  }), ["contentEditable", "draggable", "spellCheck", "value"].forEach(function(e) {
    R[e] = new ee(e, 2, !1, e.toLowerCase(), null, !1, !1);
  }), ["autoReverse", "externalResourcesRequired", "focusable", "preserveAlpha"].forEach(function(e) {
    R[e] = new ee(e, 2, !1, e, null, !1, !1);
  }), "allowFullScreen async autoFocus autoPlay controls default defer disabled disablePictureInPicture disableRemotePlayback formNoValidate hidden loop noModule noValidate open playsInline readOnly required reversed scoped seamless itemScope".split(" ").forEach(function(e) {
    R[e] = new ee(e, 3, !1, e.toLowerCase(), null, !1, !1);
  }), ["checked", "multiple", "muted", "selected"].forEach(function(e) {
    R[e] = new ee(e, 3, !0, e, null, !1, !1);
  }), ["capture", "download"].forEach(function(e) {
    R[e] = new ee(e, 4, !1, e, null, !1, !1);
  }), ["cols", "rows", "size", "span"].forEach(function(e) {
    R[e] = new ee(e, 6, !1, e, null, !1, !1);
  }), ["rowSpan", "start"].forEach(function(e) {
    R[e] = new ee(e, 5, !1, e.toLowerCase(), null, !1, !1);
  });
  var Y = /[\-:]([a-z])/g;
  function he(e) {
    return e[1].toUpperCase();
  }
  "accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height".split(" ").forEach(function(e) {
    var t = e.replace(
      Y,
      he
    );
    R[t] = new ee(t, 1, !1, e, null, !1, !1);
  }), "xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type".split(" ").forEach(function(e) {
    var t = e.replace(Y, he);
    R[t] = new ee(t, 1, !1, e, "http://www.w3.org/1999/xlink", !1, !1);
  }), ["xml:base", "xml:lang", "xml:space"].forEach(function(e) {
    var t = e.replace(Y, he);
    R[t] = new ee(t, 1, !1, e, "http://www.w3.org/XML/1998/namespace", !1, !1);
  }), ["tabIndex", "crossOrigin"].forEach(function(e) {
    R[e] = new ee(e, 1, !1, e.toLowerCase(), null, !1, !1);
  }), R.xlinkHref = new ee("xlinkHref", 1, !1, "xlink:href", "http://www.w3.org/1999/xlink", !0, !1), ["src", "href", "action", "formAction"].forEach(function(e) {
    R[e] = new ee(e, 1, !1, e.toLowerCase(), null, !0, !0);
  });
  function ve(e, t, n, r) {
    var l = R.hasOwnProperty(t) ? R[t] : null;
    (l !== null ? l.type !== 0 : r || !(2 < t.length) || t[0] !== "o" && t[0] !== "O" || t[1] !== "n" && t[1] !== "N") && (se(t, n, l, r) && (n = null), r || l === null ? D(t) && (n === null ? e.removeAttribute(t) : e.setAttribute(t, "" + n)) : l.mustUseProperty ? e[l.propertyName] = n === null ? l.type === 3 ? !1 : "" : n : (t = l.attributeName, r = l.attributeNamespace, n === null ? e.removeAttribute(t) : (l = l.type, n = l === 3 || l === 4 && n === !0 ? "" : "" + n, r ? e.setAttributeNS(r, t, n) : e.setAttribute(t, n))));
  }
  var U = s.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED, de = Symbol.for("react.element"), Z = Symbol.for("react.portal"), O = Symbol.for("react.fragment"), ce = Symbol.for("react.strict_mode"), me = Symbol.for("react.profiler"), A = Symbol.for("react.provider"), Ne = Symbol.for("react.context"), xe = Symbol.for("react.forward_ref"), Q = Symbol.for("react.suspense"), te = Symbol.for("react.suspense_list"), ye = Symbol.for("react.memo"), Se = Symbol.for("react.lazy"), pe = Symbol.for("react.offscreen"), z = Symbol.iterator;
  function V(e) {
    return e === null || typeof e != "object" ? null : (e = z && e[z] || e["@@iterator"], typeof e == "function" ? e : null);
  }
  var w = Object.assign, d;
  function y(e) {
    if (d === void 0) try {
      throw Error();
    } catch (n) {
      var t = n.stack.trim().match(/\n( *(at )?)/);
      d = t && t[1] || "";
    }
    return `
` + d + e;
  }
  var H = !1;
  function k(e, t) {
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
        } catch (x) {
          var r = x;
        }
        Reflect.construct(e, [], t);
      } else {
        try {
          t.call();
        } catch (x) {
          r = x;
        }
        e.call(t.prototype);
      }
      else {
        try {
          throw Error();
        } catch (x) {
          r = x;
        }
        e();
      }
    } catch (x) {
      if (x && r && typeof x.stack == "string") {
        for (var l = x.stack.split(`
`), i = r.stack.split(`
`), a = l.length - 1, c = i.length - 1; 1 <= a && 0 <= c && l[a] !== i[c]; ) c--;
        for (; 1 <= a && 0 <= c; a--, c--) if (l[a] !== i[c]) {
          if (a !== 1 || c !== 1)
            do
              if (a--, c--, 0 > c || l[a] !== i[c]) {
                var f = `
` + l[a].replace(" at new ", " at ");
                return e.displayName && f.includes("<anonymous>") && (f = f.replace("<anonymous>", e.displayName)), f;
              }
            while (1 <= a && 0 <= c);
          break;
        }
      }
    } finally {
      H = !1, Error.prepareStackTrace = n;
    }
    return (e = e ? e.displayName || e.name : "") ? y(e) : "";
  }
  function $(e) {
    switch (e.tag) {
      case 5:
        return y(e.type);
      case 16:
        return y("Lazy");
      case 13:
        return y("Suspense");
      case 19:
        return y("SuspenseList");
      case 0:
      case 2:
      case 15:
        return e = k(e.type, !1), e;
      case 11:
        return e = k(e.type.render, !1), e;
      case 1:
        return e = k(e.type, !0), e;
      default:
        return "";
    }
  }
  function oe(e) {
    if (e == null) return null;
    if (typeof e == "function") return e.displayName || e.name || null;
    if (typeof e == "string") return e;
    switch (e) {
      case O:
        return "Fragment";
      case Z:
        return "Portal";
      case me:
        return "Profiler";
      case ce:
        return "StrictMode";
      case Q:
        return "Suspense";
      case te:
        return "SuspenseList";
    }
    if (typeof e == "object") switch (e.$$typeof) {
      case Ne:
        return (e.displayName || "Context") + ".Consumer";
      case A:
        return (e._context.displayName || "Context") + ".Provider";
      case xe:
        var t = e.render;
        return e = e.displayName, e || (e = t.displayName || t.name || "", e = e !== "" ? "ForwardRef(" + e + ")" : "ForwardRef"), e;
      case ye:
        return t = e.displayName || null, t !== null ? t : oe(e.type) || "Memo";
      case Se:
        t = e._payload, e = e._init;
        try {
          return oe(e(t));
        } catch {
        }
    }
    return null;
  }
  function fe(e) {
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
        return oe(t);
      case 8:
        return t === ce ? "StrictMode" : "Mode";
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
  function ae(e) {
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
  function we(e) {
    var t = e.type;
    return (e = e.nodeName) && e.toLowerCase() === "input" && (t === "checkbox" || t === "radio");
  }
  function Ie(e) {
    var t = we(e) ? "checked" : "value", n = Object.getOwnPropertyDescriptor(e.constructor.prototype, t), r = "" + e[t];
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
  function lt(e) {
    e._valueTracker || (e._valueTracker = Ie(e));
  }
  function Cr(e) {
    if (!e) return !1;
    var t = e._valueTracker;
    if (!t) return !0;
    var n = t.getValue(), r = "";
    return e && (r = we(e) ? e.checked ? "true" : "false" : e.value), e = r, e !== n ? (t.setValue(e), !0) : !1;
  }
  function zn(e) {
    if (e = e || (typeof document < "u" ? document : void 0), typeof e > "u") return null;
    try {
      return e.activeElement || e.body;
    } catch {
      return e.body;
    }
  }
  function Kn(e, t) {
    var n = t.checked;
    return w({}, t, { defaultChecked: void 0, defaultValue: void 0, value: void 0, checked: n ?? e._wrapperState.initialChecked });
  }
  function Er(e, t) {
    var n = t.defaultValue == null ? "" : t.defaultValue, r = t.checked != null ? t.checked : t.defaultChecked;
    n = ae(t.value != null ? t.value : n), e._wrapperState = { initialChecked: r, initialValue: n, controlled: t.type === "checkbox" || t.type === "radio" ? t.checked != null : t.value != null };
  }
  function zr(e, t) {
    t = t.checked, t != null && ve(e, "checked", t, !1);
  }
  function Xn(e, t) {
    zr(e, t);
    var n = ae(t.value), r = t.type;
    if (n != null) r === "number" ? (n === 0 && e.value === "" || e.value != n) && (e.value = "" + n) : e.value !== "" + n && (e.value = "" + n);
    else if (r === "submit" || r === "reset") {
      e.removeAttribute("value");
      return;
    }
    t.hasOwnProperty("value") ? Tn(e, t.type, n) : t.hasOwnProperty("defaultValue") && Tn(e, t.type, ae(t.defaultValue)), t.checked == null && t.defaultChecked != null && (e.defaultChecked = !!t.defaultChecked);
  }
  function Tr(e, t, n) {
    if (t.hasOwnProperty("value") || t.hasOwnProperty("defaultValue")) {
      var r = t.type;
      if (!(r !== "submit" && r !== "reset" || t.value !== void 0 && t.value !== null)) return;
      t = "" + e._wrapperState.initialValue, n || t === e.value || (e.value = t), e.defaultValue = t;
    }
    n = e.name, n !== "" && (e.name = ""), e.defaultChecked = !!e._wrapperState.initialChecked, n !== "" && (e.name = n);
  }
  function Tn(e, t, n) {
    (t !== "number" || zn(e.ownerDocument) !== e) && (n == null ? e.defaultValue = "" + e._wrapperState.initialValue : e.defaultValue !== "" + n && (e.defaultValue = "" + n));
  }
  var Be = Array.isArray;
  function Vt(e, t, n, r) {
    if (e = e.options, t) {
      t = {};
      for (var l = 0; l < n.length; l++) t["$" + n[l]] = !0;
      for (n = 0; n < e.length; n++) l = t.hasOwnProperty("$" + e[n].value), e[n].selected !== l && (e[n].selected = l), l && r && (e[n].defaultSelected = !0);
    } else {
      for (n = "" + ae(n), t = null, l = 0; l < e.length; l++) {
        if (e[l].value === n) {
          e[l].selected = !0, r && (e[l].defaultSelected = !0);
          return;
        }
        t !== null || e[l].disabled || (t = e[l]);
      }
      t !== null && (t.selected = !0);
    }
  }
  function wt(e, t) {
    if (t.dangerouslySetInnerHTML != null) throw Error(u(91));
    return w({}, t, { value: void 0, defaultValue: void 0, children: "" + e._wrapperState.initialValue });
  }
  function _n(e, t) {
    var n = t.value;
    if (n == null) {
      if (n = t.children, t = t.defaultValue, n != null) {
        if (t != null) throw Error(u(92));
        if (Be(n)) {
          if (1 < n.length) throw Error(u(93));
          n = n[0];
        }
        t = n;
      }
      t == null && (t = ""), n = t;
    }
    e._wrapperState = { initialValue: ae(n) };
  }
  function kt(e, t) {
    var n = ae(t.value), r = ae(t.defaultValue);
    n != null && (n = "" + n, n !== e.value && (e.value = n), t.defaultValue == null && e.defaultValue !== n && (e.defaultValue = n)), r != null && (e.defaultValue = "" + r);
  }
  function it(e) {
    var t = e.textContent;
    t === e._wrapperState.initialValue && t !== "" && t !== null && (e.value = t);
  }
  function _r(e) {
    switch (e) {
      case "svg":
        return "http://www.w3.org/2000/svg";
      case "math":
        return "http://www.w3.org/1998/Math/MathML";
      default:
        return "http://www.w3.org/1999/xhtml";
    }
  }
  function Yn(e, t) {
    return e == null || e === "http://www.w3.org/1999/xhtml" ? _r(t) : e === "http://www.w3.org/2000/svg" && t === "foreignObject" ? "http://www.w3.org/1999/xhtml" : e;
  }
  var Pn, Dt = (function(e) {
    return typeof MSApp < "u" && MSApp.execUnsafeLocalFunction ? function(t, n, r, l) {
      MSApp.execUnsafeLocalFunction(function() {
        return e(t, n, r, l);
      });
    } : e;
  })(function(e, t) {
    if (e.namespaceURI !== "http://www.w3.org/2000/svg" || "innerHTML" in e) e.innerHTML = t;
    else {
      for (Pn = Pn || document.createElement("div"), Pn.innerHTML = "<svg>" + t.valueOf().toString() + "</svg>", t = Pn.firstChild; e.firstChild; ) e.removeChild(e.firstChild);
      for (; t.firstChild; ) e.appendChild(t.firstChild);
    }
  });
  function ft(e, t) {
    if (t) {
      var n = e.firstChild;
      if (n && n === e.lastChild && n.nodeType === 3) {
        n.nodeValue = t;
        return;
      }
    }
    e.textContent = t;
  }
  var rn = {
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
  }, Pr = ["Webkit", "ms", "Moz", "O"];
  Object.keys(rn).forEach(function(e) {
    Pr.forEach(function(t) {
      t = t + e.charAt(0).toUpperCase() + e.substring(1), rn[t] = rn[e];
    });
  });
  function pt(e, t, n) {
    return t == null || typeof t == "boolean" || t === "" ? "" : n || typeof t != "number" || t === 0 || rn.hasOwnProperty(e) && rn[e] ? ("" + t).trim() : t + "px";
  }
  function Mn(e, t) {
    e = e.style;
    for (var n in t) if (t.hasOwnProperty(n)) {
      var r = n.indexOf("--") === 0, l = pt(n, t[n], r);
      n === "float" && (n = "cssFloat"), r ? e.setProperty(n, l) : e[n] = l;
    }
  }
  var Ot = w({ menuitem: !0 }, { area: !0, base: !0, br: !0, col: !0, embed: !0, hr: !0, img: !0, input: !0, keygen: !0, link: !0, meta: !0, param: !0, source: !0, track: !0, wbr: !0 });
  function $e(e, t) {
    if (t) {
      if (Ot[e] && (t.children != null || t.dangerouslySetInnerHTML != null)) throw Error(u(137, e));
      if (t.dangerouslySetInnerHTML != null) {
        if (t.children != null) throw Error(u(60));
        if (typeof t.dangerouslySetInnerHTML != "object" || !("__html" in t.dangerouslySetInnerHTML)) throw Error(u(61));
      }
      if (t.style != null && typeof t.style != "object") throw Error(u(62));
    }
  }
  function qn(e, t) {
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
  var ln = null;
  function Zn(e) {
    return e = e.target || e.srcElement || window, e.correspondingUseElement && (e = e.correspondingUseElement), e.nodeType === 3 ? e.parentNode : e;
  }
  var Jn = null, on = null, mt = null;
  function wl(e) {
    if (e = el(e)) {
      if (typeof Jn != "function") throw Error(u(280));
      var t = e.stateNode;
      t && (t = Gl(t), Jn(e.stateNode, e.type, t));
    }
  }
  function kl(e) {
    on ? mt ? mt.push(e) : mt = [e] : on = e;
  }
  function We() {
    if (on) {
      var e = on, t = mt;
      if (mt = on = null, wl(e), t) for (e = 0; e < t.length; e++) wl(t[e]);
    }
  }
  function Sl(e, t) {
    return e(t);
  }
  function bl() {
  }
  var Rn = !1;
  function Nl(e, t, n) {
    if (Rn) return e(t, n);
    Rn = !0;
    try {
      return Sl(e, t, n);
    } finally {
      Rn = !1, (on !== null || mt !== null) && (bl(), We());
    }
  }
  function Ln(e, t) {
    var n = e.stateNode;
    if (n === null) return null;
    var r = Gl(n);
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
  var Mr = !1;
  if (K) try {
    var $t = {};
    Object.defineProperty($t, "passive", { get: function() {
      Mr = !0;
    } }), window.addEventListener("test", $t, $t), window.removeEventListener("test", $t, $t);
  } catch {
    Mr = !1;
  }
  function Rr(e, t, n, r, l, i, a, c, f) {
    var x = Array.prototype.slice.call(arguments, 3);
    try {
      t.apply(n, x);
    } catch (j) {
      this.onError(j);
    }
  }
  var Bt = !1, Wt = null, er = !1, tr = null, Oi = { onError: function(e) {
    Bt = !0, Wt = e;
  } };
  function jl(e, t, n, r, l, i, a, c, f) {
    Bt = !1, Wt = null, Rr.apply(Oi, arguments);
  }
  function Cl(e, t, n, r, l, i, a, c, f) {
    if (jl.apply(this, arguments), Bt) {
      if (Bt) {
        var x = Wt;
        Bt = !1, Wt = null;
      } else throw Error(u(198));
      er || (er = !0, tr = x);
    }
  }
  function Qt(e) {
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
  function Lr(e) {
    if (e.tag === 13) {
      var t = e.memoizedState;
      if (t === null && (e = e.alternate, e !== null && (t = e.memoizedState)), t !== null) return t.dehydrated;
    }
    return null;
  }
  function Dr(e) {
    if (Qt(e) !== e) throw Error(u(188));
  }
  function p(e) {
    var t = e.alternate;
    if (!t) {
      if (t = Qt(e), t === null) throw Error(u(188));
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
          if (i === n) return Dr(l), e;
          if (i === r) return Dr(l), t;
          i = i.sibling;
        }
        throw Error(u(188));
      }
      if (n.return !== r.return) n = l, r = i;
      else {
        for (var a = !1, c = l.child; c; ) {
          if (c === n) {
            a = !0, n = l, r = i;
            break;
          }
          if (c === r) {
            a = !0, r = l, n = i;
            break;
          }
          c = c.sibling;
        }
        if (!a) {
          for (c = i.child; c; ) {
            if (c === n) {
              a = !0, n = i, r = l;
              break;
            }
            if (c === r) {
              a = !0, r = i, n = l;
              break;
            }
            c = c.sibling;
          }
          if (!a) throw Error(u(189));
        }
      }
      if (n.alternate !== r) throw Error(u(190));
    }
    if (n.tag !== 3) throw Error(u(188));
    return n.stateNode.current === n ? e : t;
  }
  function L(e) {
    return e = p(e), e !== null ? X(e) : null;
  }
  function X(e) {
    if (e.tag === 5 || e.tag === 6) return e;
    for (e = e.child; e !== null; ) {
      var t = X(e);
      if (t !== null) return t;
      e = e.sibling;
    }
    return null;
  }
  var le = h.unstable_scheduleCallback, Te = h.unstable_cancelCallback, Ce = h.unstable_shouldYield, nr = h.unstable_requestPaint, Ae = h.unstable_now, Tc = h.unstable_getCurrentPriorityLevel, $i = h.unstable_ImmediatePriority, Ra = h.unstable_UserBlockingPriority, El = h.unstable_NormalPriority, _c = h.unstable_LowPriority, La = h.unstable_IdlePriority, zl = null, At = null;
  function Pc(e) {
    if (At && typeof At.onCommitFiberRoot == "function") try {
      At.onCommitFiberRoot(zl, e, void 0, (e.current.flags & 128) === 128);
    } catch {
    }
  }
  var zt = Math.clz32 ? Math.clz32 : Lc, Mc = Math.log, Rc = Math.LN2;
  function Lc(e) {
    return e >>>= 0, e === 0 ? 32 : 31 - (Mc(e) / Rc | 0) | 0;
  }
  var Tl = 64, _l = 4194304;
  function Or(e) {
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
  function Pl(e, t) {
    var n = e.pendingLanes;
    if (n === 0) return 0;
    var r = 0, l = e.suspendedLanes, i = e.pingedLanes, a = n & 268435455;
    if (a !== 0) {
      var c = a & ~l;
      c !== 0 ? r = Or(c) : (i &= a, i !== 0 && (r = Or(i)));
    } else a = n & ~l, a !== 0 ? r = Or(a) : i !== 0 && (r = Or(i));
    if (r === 0) return 0;
    if (t !== 0 && t !== r && (t & l) === 0 && (l = r & -r, i = t & -t, l >= i || l === 16 && (i & 4194240) !== 0)) return t;
    if ((r & 4) !== 0 && (r |= n & 16), t = e.entangledLanes, t !== 0) for (e = e.entanglements, t &= r; 0 < t; ) n = 31 - zt(t), l = 1 << n, r |= e[n], t &= ~l;
    return r;
  }
  function Dc(e, t) {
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
  function Oc(e, t) {
    for (var n = e.suspendedLanes, r = e.pingedLanes, l = e.expirationTimes, i = e.pendingLanes; 0 < i; ) {
      var a = 31 - zt(i), c = 1 << a, f = l[a];
      f === -1 ? ((c & n) === 0 || (c & r) !== 0) && (l[a] = Dc(c, t)) : f <= t && (e.expiredLanes |= c), i &= ~c;
    }
  }
  function Ai(e) {
    return e = e.pendingLanes & -1073741825, e !== 0 ? e : e & 1073741824 ? 1073741824 : 0;
  }
  function Da() {
    var e = Tl;
    return Tl <<= 1, (Tl & 4194240) === 0 && (Tl = 64), e;
  }
  function Fi(e) {
    for (var t = [], n = 0; 31 > n; n++) t.push(e);
    return t;
  }
  function $r(e, t, n) {
    e.pendingLanes |= t, t !== 536870912 && (e.suspendedLanes = 0, e.pingedLanes = 0), e = e.eventTimes, t = 31 - zt(t), e[t] = n;
  }
  function $c(e, t) {
    var n = e.pendingLanes & ~t;
    e.pendingLanes = t, e.suspendedLanes = 0, e.pingedLanes = 0, e.expiredLanes &= t, e.mutableReadLanes &= t, e.entangledLanes &= t, t = e.entanglements;
    var r = e.eventTimes;
    for (e = e.expirationTimes; 0 < n; ) {
      var l = 31 - zt(n), i = 1 << l;
      t[l] = 0, r[l] = -1, e[l] = -1, n &= ~i;
    }
  }
  function Ii(e, t) {
    var n = e.entangledLanes |= t;
    for (e = e.entanglements; n; ) {
      var r = 31 - zt(n), l = 1 << r;
      l & t | e[r] & t && (e[r] |= t), n &= ~l;
    }
  }
  var Ee = 0;
  function Oa(e) {
    return e &= -e, 1 < e ? 4 < e ? (e & 268435455) !== 0 ? 16 : 536870912 : 4 : 1;
  }
  var $a, Ui, Aa, Fa, Ia, Hi = !1, Ml = [], an = null, sn = null, un = null, Ar = /* @__PURE__ */ new Map(), Fr = /* @__PURE__ */ new Map(), cn = [], Ac = "mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(" ");
  function Ua(e, t) {
    switch (e) {
      case "focusin":
      case "focusout":
        an = null;
        break;
      case "dragenter":
      case "dragleave":
        sn = null;
        break;
      case "mouseover":
      case "mouseout":
        un = null;
        break;
      case "pointerover":
      case "pointerout":
        Ar.delete(t.pointerId);
        break;
      case "gotpointercapture":
      case "lostpointercapture":
        Fr.delete(t.pointerId);
    }
  }
  function Ir(e, t, n, r, l, i) {
    return e === null || e.nativeEvent !== i ? (e = { blockedOn: t, domEventName: n, eventSystemFlags: r, nativeEvent: i, targetContainers: [l] }, t !== null && (t = el(t), t !== null && Ui(t)), e) : (e.eventSystemFlags |= r, t = e.targetContainers, l !== null && t.indexOf(l) === -1 && t.push(l), e);
  }
  function Fc(e, t, n, r, l) {
    switch (t) {
      case "focusin":
        return an = Ir(an, e, t, n, r, l), !0;
      case "dragenter":
        return sn = Ir(sn, e, t, n, r, l), !0;
      case "mouseover":
        return un = Ir(un, e, t, n, r, l), !0;
      case "pointerover":
        var i = l.pointerId;
        return Ar.set(i, Ir(Ar.get(i) || null, e, t, n, r, l)), !0;
      case "gotpointercapture":
        return i = l.pointerId, Fr.set(i, Ir(Fr.get(i) || null, e, t, n, r, l)), !0;
    }
    return !1;
  }
  function Ha(e) {
    var t = Dn(e.target);
    if (t !== null) {
      var n = Qt(t);
      if (n !== null) {
        if (t = n.tag, t === 13) {
          if (t = Lr(n), t !== null) {
            e.blockedOn = t, Ia(e.priority, function() {
              Aa(n);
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
  function Rl(e) {
    if (e.blockedOn !== null) return !1;
    for (var t = e.targetContainers; 0 < t.length; ) {
      var n = Bi(e.domEventName, e.eventSystemFlags, t[0], e.nativeEvent);
      if (n === null) {
        n = e.nativeEvent;
        var r = new n.constructor(n.type, n);
        ln = r, n.target.dispatchEvent(r), ln = null;
      } else return t = el(n), t !== null && Ui(t), e.blockedOn = n, !1;
      t.shift();
    }
    return !0;
  }
  function Va(e, t, n) {
    Rl(e) && n.delete(t);
  }
  function Ic() {
    Hi = !1, an !== null && Rl(an) && (an = null), sn !== null && Rl(sn) && (sn = null), un !== null && Rl(un) && (un = null), Ar.forEach(Va), Fr.forEach(Va);
  }
  function Ur(e, t) {
    e.blockedOn === t && (e.blockedOn = null, Hi || (Hi = !0, h.unstable_scheduleCallback(h.unstable_NormalPriority, Ic)));
  }
  function Hr(e) {
    function t(l) {
      return Ur(l, e);
    }
    if (0 < Ml.length) {
      Ur(Ml[0], e);
      for (var n = 1; n < Ml.length; n++) {
        var r = Ml[n];
        r.blockedOn === e && (r.blockedOn = null);
      }
    }
    for (an !== null && Ur(an, e), sn !== null && Ur(sn, e), un !== null && Ur(un, e), Ar.forEach(t), Fr.forEach(t), n = 0; n < cn.length; n++) r = cn[n], r.blockedOn === e && (r.blockedOn = null);
    for (; 0 < cn.length && (n = cn[0], n.blockedOn === null); ) Ha(n), n.blockedOn === null && cn.shift();
  }
  var rr = U.ReactCurrentBatchConfig, Ll = !0;
  function Uc(e, t, n, r) {
    var l = Ee, i = rr.transition;
    rr.transition = null;
    try {
      Ee = 1, Vi(e, t, n, r);
    } finally {
      Ee = l, rr.transition = i;
    }
  }
  function Hc(e, t, n, r) {
    var l = Ee, i = rr.transition;
    rr.transition = null;
    try {
      Ee = 4, Vi(e, t, n, r);
    } finally {
      Ee = l, rr.transition = i;
    }
  }
  function Vi(e, t, n, r) {
    if (Ll) {
      var l = Bi(e, t, n, r);
      if (l === null) ao(e, t, r, Dl, n), Ua(e, r);
      else if (Fc(l, e, t, n, r)) r.stopPropagation();
      else if (Ua(e, r), t & 4 && -1 < Ac.indexOf(e)) {
        for (; l !== null; ) {
          var i = el(l);
          if (i !== null && $a(i), i = Bi(e, t, n, r), i === null && ao(e, t, r, Dl, n), i === l) break;
          l = i;
        }
        l !== null && r.stopPropagation();
      } else ao(e, t, r, null, n);
    }
  }
  var Dl = null;
  function Bi(e, t, n, r) {
    if (Dl = null, e = Zn(r), e = Dn(e), e !== null) if (t = Qt(e), t === null) e = null;
    else if (n = t.tag, n === 13) {
      if (e = Lr(t), e !== null) return e;
      e = null;
    } else if (n === 3) {
      if (t.stateNode.current.memoizedState.isDehydrated) return t.tag === 3 ? t.stateNode.containerInfo : null;
      e = null;
    } else t !== e && (e = null);
    return Dl = e, null;
  }
  function Ba(e) {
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
        switch (Tc()) {
          case $i:
            return 1;
          case Ra:
            return 4;
          case El:
          case _c:
            return 16;
          case La:
            return 536870912;
          default:
            return 16;
        }
      default:
        return 16;
    }
  }
  var dn = null, Wi = null, Ol = null;
  function Wa() {
    if (Ol) return Ol;
    var e, t = Wi, n = t.length, r, l = "value" in dn ? dn.value : dn.textContent, i = l.length;
    for (e = 0; e < n && t[e] === l[e]; e++) ;
    var a = n - e;
    for (r = 1; r <= a && t[n - r] === l[i - r]; r++) ;
    return Ol = l.slice(e, 1 < r ? 1 - r : void 0);
  }
  function $l(e) {
    var t = e.keyCode;
    return "charCode" in e ? (e = e.charCode, e === 0 && t === 13 && (e = 13)) : e = t, e === 10 && (e = 13), 32 <= e || e === 13 ? e : 0;
  }
  function Al() {
    return !0;
  }
  function Qa() {
    return !1;
  }
  function ht(e) {
    function t(n, r, l, i, a) {
      this._reactName = n, this._targetInst = l, this.type = r, this.nativeEvent = i, this.target = a, this.currentTarget = null;
      for (var c in e) e.hasOwnProperty(c) && (n = e[c], this[c] = n ? n(i) : i[c]);
      return this.isDefaultPrevented = (i.defaultPrevented != null ? i.defaultPrevented : i.returnValue === !1) ? Al : Qa, this.isPropagationStopped = Qa, this;
    }
    return w(t.prototype, { preventDefault: function() {
      this.defaultPrevented = !0;
      var n = this.nativeEvent;
      n && (n.preventDefault ? n.preventDefault() : typeof n.returnValue != "unknown" && (n.returnValue = !1), this.isDefaultPrevented = Al);
    }, stopPropagation: function() {
      var n = this.nativeEvent;
      n && (n.stopPropagation ? n.stopPropagation() : typeof n.cancelBubble != "unknown" && (n.cancelBubble = !0), this.isPropagationStopped = Al);
    }, persist: function() {
    }, isPersistent: Al }), t;
  }
  var lr = { eventPhase: 0, bubbles: 0, cancelable: 0, timeStamp: function(e) {
    return e.timeStamp || Date.now();
  }, defaultPrevented: 0, isTrusted: 0 }, Qi = ht(lr), Vr = w({}, lr, { view: 0, detail: 0 }), Vc = ht(Vr), Gi, Ki, Br, Fl = w({}, Vr, { screenX: 0, screenY: 0, clientX: 0, clientY: 0, pageX: 0, pageY: 0, ctrlKey: 0, shiftKey: 0, altKey: 0, metaKey: 0, getModifierState: Yi, button: 0, buttons: 0, relatedTarget: function(e) {
    return e.relatedTarget === void 0 ? e.fromElement === e.srcElement ? e.toElement : e.fromElement : e.relatedTarget;
  }, movementX: function(e) {
    return "movementX" in e ? e.movementX : (e !== Br && (Br && e.type === "mousemove" ? (Gi = e.screenX - Br.screenX, Ki = e.screenY - Br.screenY) : Ki = Gi = 0, Br = e), Gi);
  }, movementY: function(e) {
    return "movementY" in e ? e.movementY : Ki;
  } }), Ga = ht(Fl), Bc = w({}, Fl, { dataTransfer: 0 }), Wc = ht(Bc), Qc = w({}, Vr, { relatedTarget: 0 }), Xi = ht(Qc), Gc = w({}, lr, { animationName: 0, elapsedTime: 0, pseudoElement: 0 }), Kc = ht(Gc), Xc = w({}, lr, { clipboardData: function(e) {
    return "clipboardData" in e ? e.clipboardData : window.clipboardData;
  } }), Yc = ht(Xc), qc = w({}, lr, { data: 0 }), Ka = ht(qc), Zc = {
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
  }, Jc = {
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
  }, ed = { Alt: "altKey", Control: "ctrlKey", Meta: "metaKey", Shift: "shiftKey" };
  function td(e) {
    var t = this.nativeEvent;
    return t.getModifierState ? t.getModifierState(e) : (e = ed[e]) ? !!t[e] : !1;
  }
  function Yi() {
    return td;
  }
  var nd = w({}, Vr, { key: function(e) {
    if (e.key) {
      var t = Zc[e.key] || e.key;
      if (t !== "Unidentified") return t;
    }
    return e.type === "keypress" ? (e = $l(e), e === 13 ? "Enter" : String.fromCharCode(e)) : e.type === "keydown" || e.type === "keyup" ? Jc[e.keyCode] || "Unidentified" : "";
  }, code: 0, location: 0, ctrlKey: 0, shiftKey: 0, altKey: 0, metaKey: 0, repeat: 0, locale: 0, getModifierState: Yi, charCode: function(e) {
    return e.type === "keypress" ? $l(e) : 0;
  }, keyCode: function(e) {
    return e.type === "keydown" || e.type === "keyup" ? e.keyCode : 0;
  }, which: function(e) {
    return e.type === "keypress" ? $l(e) : e.type === "keydown" || e.type === "keyup" ? e.keyCode : 0;
  } }), rd = ht(nd), ld = w({}, Fl, { pointerId: 0, width: 0, height: 0, pressure: 0, tangentialPressure: 0, tiltX: 0, tiltY: 0, twist: 0, pointerType: 0, isPrimary: 0 }), Xa = ht(ld), id = w({}, Vr, { touches: 0, targetTouches: 0, changedTouches: 0, altKey: 0, metaKey: 0, ctrlKey: 0, shiftKey: 0, getModifierState: Yi }), od = ht(id), ad = w({}, lr, { propertyName: 0, elapsedTime: 0, pseudoElement: 0 }), sd = ht(ad), ud = w({}, Fl, {
    deltaX: function(e) {
      return "deltaX" in e ? e.deltaX : "wheelDeltaX" in e ? -e.wheelDeltaX : 0;
    },
    deltaY: function(e) {
      return "deltaY" in e ? e.deltaY : "wheelDeltaY" in e ? -e.wheelDeltaY : "wheelDelta" in e ? -e.wheelDelta : 0;
    },
    deltaZ: 0,
    deltaMode: 0
  }), cd = ht(ud), dd = [9, 13, 27, 32], qi = K && "CompositionEvent" in window, Wr = null;
  K && "documentMode" in document && (Wr = document.documentMode);
  var fd = K && "TextEvent" in window && !Wr, Ya = K && (!qi || Wr && 8 < Wr && 11 >= Wr), qa = " ", Za = !1;
  function Ja(e, t) {
    switch (e) {
      case "keyup":
        return dd.indexOf(t.keyCode) !== -1;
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
  function es(e) {
    return e = e.detail, typeof e == "object" && "data" in e ? e.data : null;
  }
  var ir = !1;
  function pd(e, t) {
    switch (e) {
      case "compositionend":
        return es(t);
      case "keypress":
        return t.which !== 32 ? null : (Za = !0, qa);
      case "textInput":
        return e = t.data, e === qa && Za ? null : e;
      default:
        return null;
    }
  }
  function md(e, t) {
    if (ir) return e === "compositionend" || !qi && Ja(e, t) ? (e = Wa(), Ol = Wi = dn = null, ir = !1, e) : null;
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
        return Ya && t.locale !== "ko" ? null : t.data;
      default:
        return null;
    }
  }
  var hd = { color: !0, date: !0, datetime: !0, "datetime-local": !0, email: !0, month: !0, number: !0, password: !0, range: !0, search: !0, tel: !0, text: !0, time: !0, url: !0, week: !0 };
  function ts(e) {
    var t = e && e.nodeName && e.nodeName.toLowerCase();
    return t === "input" ? !!hd[e.type] : t === "textarea";
  }
  function ns(e, t, n, r) {
    kl(r), t = Bl(t, "onChange"), 0 < t.length && (n = new Qi("onChange", "change", null, n, r), e.push({ event: n, listeners: t }));
  }
  var Qr = null, Gr = null;
  function gd(e) {
    ws(e, 0);
  }
  function Il(e) {
    var t = cr(e);
    if (Cr(t)) return e;
  }
  function vd(e, t) {
    if (e === "change") return t;
  }
  var rs = !1;
  if (K) {
    var Zi;
    if (K) {
      var Ji = "oninput" in document;
      if (!Ji) {
        var ls = document.createElement("div");
        ls.setAttribute("oninput", "return;"), Ji = typeof ls.oninput == "function";
      }
      Zi = Ji;
    } else Zi = !1;
    rs = Zi && (!document.documentMode || 9 < document.documentMode);
  }
  function is() {
    Qr && (Qr.detachEvent("onpropertychange", os), Gr = Qr = null);
  }
  function os(e) {
    if (e.propertyName === "value" && Il(Gr)) {
      var t = [];
      ns(t, Gr, e, Zn(e)), Nl(gd, t);
    }
  }
  function xd(e, t, n) {
    e === "focusin" ? (is(), Qr = t, Gr = n, Qr.attachEvent("onpropertychange", os)) : e === "focusout" && is();
  }
  function yd(e) {
    if (e === "selectionchange" || e === "keyup" || e === "keydown") return Il(Gr);
  }
  function wd(e, t) {
    if (e === "click") return Il(t);
  }
  function kd(e, t) {
    if (e === "input" || e === "change") return Il(t);
  }
  function Sd(e, t) {
    return e === t && (e !== 0 || 1 / e === 1 / t) || e !== e && t !== t;
  }
  var Tt = typeof Object.is == "function" ? Object.is : Sd;
  function Kr(e, t) {
    if (Tt(e, t)) return !0;
    if (typeof e != "object" || e === null || typeof t != "object" || t === null) return !1;
    var n = Object.keys(e), r = Object.keys(t);
    if (n.length !== r.length) return !1;
    for (r = 0; r < n.length; r++) {
      var l = n[r];
      if (!M.call(t, l) || !Tt(e[l], t[l])) return !1;
    }
    return !0;
  }
  function as(e) {
    for (; e && e.firstChild; ) e = e.firstChild;
    return e;
  }
  function ss(e, t) {
    var n = as(e);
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
      n = as(n);
    }
  }
  function us(e, t) {
    return e && t ? e === t ? !0 : e && e.nodeType === 3 ? !1 : t && t.nodeType === 3 ? us(e, t.parentNode) : "contains" in e ? e.contains(t) : e.compareDocumentPosition ? !!(e.compareDocumentPosition(t) & 16) : !1 : !1;
  }
  function cs() {
    for (var e = window, t = zn(); t instanceof e.HTMLIFrameElement; ) {
      try {
        var n = typeof t.contentWindow.location.href == "string";
      } catch {
        n = !1;
      }
      if (n) e = t.contentWindow;
      else break;
      t = zn(e.document);
    }
    return t;
  }
  function eo(e) {
    var t = e && e.nodeName && e.nodeName.toLowerCase();
    return t && (t === "input" && (e.type === "text" || e.type === "search" || e.type === "tel" || e.type === "url" || e.type === "password") || t === "textarea" || e.contentEditable === "true");
  }
  function bd(e) {
    var t = cs(), n = e.focusedElem, r = e.selectionRange;
    if (t !== n && n && n.ownerDocument && us(n.ownerDocument.documentElement, n)) {
      if (r !== null && eo(n)) {
        if (t = r.start, e = r.end, e === void 0 && (e = t), "selectionStart" in n) n.selectionStart = t, n.selectionEnd = Math.min(e, n.value.length);
        else if (e = (t = n.ownerDocument || document) && t.defaultView || window, e.getSelection) {
          e = e.getSelection();
          var l = n.textContent.length, i = Math.min(r.start, l);
          r = r.end === void 0 ? i : Math.min(r.end, l), !e.extend && i > r && (l = r, r = i, i = l), l = ss(n, i);
          var a = ss(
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
  var Nd = K && "documentMode" in document && 11 >= document.documentMode, or = null, to = null, Xr = null, no = !1;
  function ds(e, t, n) {
    var r = n.window === n ? n.document : n.nodeType === 9 ? n : n.ownerDocument;
    no || or == null || or !== zn(r) || (r = or, "selectionStart" in r && eo(r) ? r = { start: r.selectionStart, end: r.selectionEnd } : (r = (r.ownerDocument && r.ownerDocument.defaultView || window).getSelection(), r = { anchorNode: r.anchorNode, anchorOffset: r.anchorOffset, focusNode: r.focusNode, focusOffset: r.focusOffset }), Xr && Kr(Xr, r) || (Xr = r, r = Bl(to, "onSelect"), 0 < r.length && (t = new Qi("onSelect", "select", null, t, n), e.push({ event: t, listeners: r }), t.target = or)));
  }
  function Ul(e, t) {
    var n = {};
    return n[e.toLowerCase()] = t.toLowerCase(), n["Webkit" + e] = "webkit" + t, n["Moz" + e] = "moz" + t, n;
  }
  var ar = { animationend: Ul("Animation", "AnimationEnd"), animationiteration: Ul("Animation", "AnimationIteration"), animationstart: Ul("Animation", "AnimationStart"), transitionend: Ul("Transition", "TransitionEnd") }, ro = {}, fs = {};
  K && (fs = document.createElement("div").style, "AnimationEvent" in window || (delete ar.animationend.animation, delete ar.animationiteration.animation, delete ar.animationstart.animation), "TransitionEvent" in window || delete ar.transitionend.transition);
  function Hl(e) {
    if (ro[e]) return ro[e];
    if (!ar[e]) return e;
    var t = ar[e], n;
    for (n in t) if (t.hasOwnProperty(n) && n in fs) return ro[e] = t[n];
    return e;
  }
  var ps = Hl("animationend"), ms = Hl("animationiteration"), hs = Hl("animationstart"), gs = Hl("transitionend"), vs = /* @__PURE__ */ new Map(), xs = "abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");
  function fn(e, t) {
    vs.set(e, t), S(t, [e]);
  }
  for (var lo = 0; lo < xs.length; lo++) {
    var io = xs[lo], jd = io.toLowerCase(), Cd = io[0].toUpperCase() + io.slice(1);
    fn(jd, "on" + Cd);
  }
  fn(ps, "onAnimationEnd"), fn(ms, "onAnimationIteration"), fn(hs, "onAnimationStart"), fn("dblclick", "onDoubleClick"), fn("focusin", "onFocus"), fn("focusout", "onBlur"), fn(gs, "onTransitionEnd"), ie("onMouseEnter", ["mouseout", "mouseover"]), ie("onMouseLeave", ["mouseout", "mouseover"]), ie("onPointerEnter", ["pointerout", "pointerover"]), ie("onPointerLeave", ["pointerout", "pointerover"]), S("onChange", "change click focusin focusout input keydown keyup selectionchange".split(" ")), S("onSelect", "focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")), S("onBeforeInput", ["compositionend", "keypress", "textInput", "paste"]), S("onCompositionEnd", "compositionend focusout keydown keypress keyup mousedown".split(" ")), S("onCompositionStart", "compositionstart focusout keydown keypress keyup mousedown".split(" ")), S("onCompositionUpdate", "compositionupdate focusout keydown keypress keyup mousedown".split(" "));
  var Yr = "abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "), Ed = new Set("cancel close invalid load scroll toggle".split(" ").concat(Yr));
  function ys(e, t, n) {
    var r = e.type || "unknown-event";
    e.currentTarget = n, Cl(r, t, void 0, e), e.currentTarget = null;
  }
  function ws(e, t) {
    t = (t & 4) !== 0;
    for (var n = 0; n < e.length; n++) {
      var r = e[n], l = r.event;
      r = r.listeners;
      e: {
        var i = void 0;
        if (t) for (var a = r.length - 1; 0 <= a; a--) {
          var c = r[a], f = c.instance, x = c.currentTarget;
          if (c = c.listener, f !== i && l.isPropagationStopped()) break e;
          ys(l, c, x), i = f;
        }
        else for (a = 0; a < r.length; a++) {
          if (c = r[a], f = c.instance, x = c.currentTarget, c = c.listener, f !== i && l.isPropagationStopped()) break e;
          ys(l, c, x), i = f;
        }
      }
    }
    if (er) throw e = tr, er = !1, tr = null, e;
  }
  function Pe(e, t) {
    var n = t[mo];
    n === void 0 && (n = t[mo] = /* @__PURE__ */ new Set());
    var r = e + "__bubble";
    n.has(r) || (ks(t, e, 2, !1), n.add(r));
  }
  function oo(e, t, n) {
    var r = 0;
    t && (r |= 4), ks(n, e, r, t);
  }
  var Vl = "_reactListening" + Math.random().toString(36).slice(2);
  function qr(e) {
    if (!e[Vl]) {
      e[Vl] = !0, _.forEach(function(n) {
        n !== "selectionchange" && (Ed.has(n) || oo(n, !1, e), oo(n, !0, e));
      });
      var t = e.nodeType === 9 ? e : e.ownerDocument;
      t === null || t[Vl] || (t[Vl] = !0, oo("selectionchange", !1, t));
    }
  }
  function ks(e, t, n, r) {
    switch (Ba(t)) {
      case 1:
        var l = Uc;
        break;
      case 4:
        l = Hc;
        break;
      default:
        l = Vi;
    }
    n = l.bind(null, t, n, e), l = void 0, !Mr || t !== "touchstart" && t !== "touchmove" && t !== "wheel" || (l = !0), r ? l !== void 0 ? e.addEventListener(t, n, { capture: !0, passive: l }) : e.addEventListener(t, n, !0) : l !== void 0 ? e.addEventListener(t, n, { passive: l }) : e.addEventListener(t, n, !1);
  }
  function ao(e, t, n, r, l) {
    var i = r;
    if ((t & 1) === 0 && (t & 2) === 0 && r !== null) e: for (; ; ) {
      if (r === null) return;
      var a = r.tag;
      if (a === 3 || a === 4) {
        var c = r.stateNode.containerInfo;
        if (c === l || c.nodeType === 8 && c.parentNode === l) break;
        if (a === 4) for (a = r.return; a !== null; ) {
          var f = a.tag;
          if ((f === 3 || f === 4) && (f = a.stateNode.containerInfo, f === l || f.nodeType === 8 && f.parentNode === l)) return;
          a = a.return;
        }
        for (; c !== null; ) {
          if (a = Dn(c), a === null) return;
          if (f = a.tag, f === 5 || f === 6) {
            r = i = a;
            continue e;
          }
          c = c.parentNode;
        }
      }
      r = r.return;
    }
    Nl(function() {
      var x = i, j = Zn(n), E = [];
      e: {
        var N = vs.get(e);
        if (N !== void 0) {
          var F = Qi, B = e;
          switch (e) {
            case "keypress":
              if ($l(n) === 0) break e;
            case "keydown":
            case "keyup":
              F = rd;
              break;
            case "focusin":
              B = "focus", F = Xi;
              break;
            case "focusout":
              B = "blur", F = Xi;
              break;
            case "beforeblur":
            case "afterblur":
              F = Xi;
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
              F = Ga;
              break;
            case "drag":
            case "dragend":
            case "dragenter":
            case "dragexit":
            case "dragleave":
            case "dragover":
            case "dragstart":
            case "drop":
              F = Wc;
              break;
            case "touchcancel":
            case "touchend":
            case "touchmove":
            case "touchstart":
              F = od;
              break;
            case ps:
            case ms:
            case hs:
              F = Kc;
              break;
            case gs:
              F = sd;
              break;
            case "scroll":
              F = Vc;
              break;
            case "wheel":
              F = cd;
              break;
            case "copy":
            case "cut":
            case "paste":
              F = Yc;
              break;
            case "gotpointercapture":
            case "lostpointercapture":
            case "pointercancel":
            case "pointerdown":
            case "pointermove":
            case "pointerout":
            case "pointerover":
            case "pointerup":
              F = Xa;
          }
          var G = (t & 4) !== 0, Fe = !G && e === "scroll", g = G ? N !== null ? N + "Capture" : null : N;
          G = [];
          for (var m = x, v; m !== null; ) {
            v = m;
            var T = v.stateNode;
            if (v.tag === 5 && T !== null && (v = T, g !== null && (T = Ln(m, g), T != null && G.push(Zr(m, T, v)))), Fe) break;
            m = m.return;
          }
          0 < G.length && (N = new F(N, B, null, n, j), E.push({ event: N, listeners: G }));
        }
      }
      if ((t & 7) === 0) {
        e: {
          if (N = e === "mouseover" || e === "pointerover", F = e === "mouseout" || e === "pointerout", N && n !== ln && (B = n.relatedTarget || n.fromElement) && (Dn(B) || B[Gt])) break e;
          if ((F || N) && (N = j.window === j ? j : (N = j.ownerDocument) ? N.defaultView || N.parentWindow : window, F ? (B = n.relatedTarget || n.toElement, F = x, B = B ? Dn(B) : null, B !== null && (Fe = Qt(B), B !== Fe || B.tag !== 5 && B.tag !== 6) && (B = null)) : (F = null, B = x), F !== B)) {
            if (G = Ga, T = "onMouseLeave", g = "onMouseEnter", m = "mouse", (e === "pointerout" || e === "pointerover") && (G = Xa, T = "onPointerLeave", g = "onPointerEnter", m = "pointer"), Fe = F == null ? N : cr(F), v = B == null ? N : cr(B), N = new G(T, m + "leave", F, n, j), N.target = Fe, N.relatedTarget = v, T = null, Dn(j) === x && (G = new G(g, m + "enter", B, n, j), G.target = v, G.relatedTarget = Fe, T = G), Fe = T, F && B) t: {
              for (G = F, g = B, m = 0, v = G; v; v = sr(v)) m++;
              for (v = 0, T = g; T; T = sr(T)) v++;
              for (; 0 < m - v; ) G = sr(G), m--;
              for (; 0 < v - m; ) g = sr(g), v--;
              for (; m--; ) {
                if (G === g || g !== null && G === g.alternate) break t;
                G = sr(G), g = sr(g);
              }
              G = null;
            }
            else G = null;
            F !== null && Ss(E, N, F, G, !1), B !== null && Fe !== null && Ss(E, Fe, B, G, !0);
          }
        }
        e: {
          if (N = x ? cr(x) : window, F = N.nodeName && N.nodeName.toLowerCase(), F === "select" || F === "input" && N.type === "file") var q = vd;
          else if (ts(N)) if (rs) q = kd;
          else {
            q = yd;
            var ne = xd;
          }
          else (F = N.nodeName) && F.toLowerCase() === "input" && (N.type === "checkbox" || N.type === "radio") && (q = wd);
          if (q && (q = q(e, x))) {
            ns(E, q, n, j);
            break e;
          }
          ne && ne(e, N, x), e === "focusout" && (ne = N._wrapperState) && ne.controlled && N.type === "number" && Tn(N, "number", N.value);
        }
        switch (ne = x ? cr(x) : window, e) {
          case "focusin":
            (ts(ne) || ne.contentEditable === "true") && (or = ne, to = x, Xr = null);
            break;
          case "focusout":
            Xr = to = or = null;
            break;
          case "mousedown":
            no = !0;
            break;
          case "contextmenu":
          case "mouseup":
          case "dragend":
            no = !1, ds(E, n, j);
            break;
          case "selectionchange":
            if (Nd) break;
          case "keydown":
          case "keyup":
            ds(E, n, j);
        }
        var re;
        if (qi) e: {
          switch (e) {
            case "compositionstart":
              var ue = "onCompositionStart";
              break e;
            case "compositionend":
              ue = "onCompositionEnd";
              break e;
            case "compositionupdate":
              ue = "onCompositionUpdate";
              break e;
          }
          ue = void 0;
        }
        else ir ? Ja(e, n) && (ue = "onCompositionEnd") : e === "keydown" && n.keyCode === 229 && (ue = "onCompositionStart");
        ue && (Ya && n.locale !== "ko" && (ir || ue !== "onCompositionStart" ? ue === "onCompositionEnd" && ir && (re = Wa()) : (dn = j, Wi = "value" in dn ? dn.value : dn.textContent, ir = !0)), ne = Bl(x, ue), 0 < ne.length && (ue = new Ka(ue, e, null, n, j), E.push({ event: ue, listeners: ne }), re ? ue.data = re : (re = es(n), re !== null && (ue.data = re)))), (re = fd ? pd(e, n) : md(e, n)) && (x = Bl(x, "onBeforeInput"), 0 < x.length && (j = new Ka("onBeforeInput", "beforeinput", null, n, j), E.push({ event: j, listeners: x }), j.data = re));
      }
      ws(E, t);
    });
  }
  function Zr(e, t, n) {
    return { instance: e, listener: t, currentTarget: n };
  }
  function Bl(e, t) {
    for (var n = t + "Capture", r = []; e !== null; ) {
      var l = e, i = l.stateNode;
      l.tag === 5 && i !== null && (l = i, i = Ln(e, n), i != null && r.unshift(Zr(e, i, l)), i = Ln(e, t), i != null && r.push(Zr(e, i, l))), e = e.return;
    }
    return r;
  }
  function sr(e) {
    if (e === null) return null;
    do
      e = e.return;
    while (e && e.tag !== 5);
    return e || null;
  }
  function Ss(e, t, n, r, l) {
    for (var i = t._reactName, a = []; n !== null && n !== r; ) {
      var c = n, f = c.alternate, x = c.stateNode;
      if (f !== null && f === r) break;
      c.tag === 5 && x !== null && (c = x, l ? (f = Ln(n, i), f != null && a.unshift(Zr(n, f, c))) : l || (f = Ln(n, i), f != null && a.push(Zr(n, f, c)))), n = n.return;
    }
    a.length !== 0 && e.push({ event: t, listeners: a });
  }
  var zd = /\r\n?/g, Td = /\u0000|\uFFFD/g;
  function bs(e) {
    return (typeof e == "string" ? e : "" + e).replace(zd, `
`).replace(Td, "");
  }
  function Wl(e, t, n) {
    if (t = bs(t), bs(e) !== t && n) throw Error(u(425));
  }
  function Ql() {
  }
  var so = null, uo = null;
  function co(e, t) {
    return e === "textarea" || e === "noscript" || typeof t.children == "string" || typeof t.children == "number" || typeof t.dangerouslySetInnerHTML == "object" && t.dangerouslySetInnerHTML !== null && t.dangerouslySetInnerHTML.__html != null;
  }
  var fo = typeof setTimeout == "function" ? setTimeout : void 0, _d = typeof clearTimeout == "function" ? clearTimeout : void 0, Ns = typeof Promise == "function" ? Promise : void 0, Pd = typeof queueMicrotask == "function" ? queueMicrotask : typeof Ns < "u" ? function(e) {
    return Ns.resolve(null).then(e).catch(Md);
  } : fo;
  function Md(e) {
    setTimeout(function() {
      throw e;
    });
  }
  function po(e, t) {
    var n = t, r = 0;
    do {
      var l = n.nextSibling;
      if (e.removeChild(n), l && l.nodeType === 8) if (n = l.data, n === "/$") {
        if (r === 0) {
          e.removeChild(l), Hr(t);
          return;
        }
        r--;
      } else n !== "$" && n !== "$?" && n !== "$!" || r++;
      n = l;
    } while (n);
    Hr(t);
  }
  function pn(e) {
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
  function js(e) {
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
  var ur = Math.random().toString(36).slice(2), Ft = "__reactFiber$" + ur, Jr = "__reactProps$" + ur, Gt = "__reactContainer$" + ur, mo = "__reactEvents$" + ur, Rd = "__reactListeners$" + ur, Ld = "__reactHandles$" + ur;
  function Dn(e) {
    var t = e[Ft];
    if (t) return t;
    for (var n = e.parentNode; n; ) {
      if (t = n[Gt] || n[Ft]) {
        if (n = t.alternate, t.child !== null || n !== null && n.child !== null) for (e = js(e); e !== null; ) {
          if (n = e[Ft]) return n;
          e = js(e);
        }
        return t;
      }
      e = n, n = e.parentNode;
    }
    return null;
  }
  function el(e) {
    return e = e[Ft] || e[Gt], !e || e.tag !== 5 && e.tag !== 6 && e.tag !== 13 && e.tag !== 3 ? null : e;
  }
  function cr(e) {
    if (e.tag === 5 || e.tag === 6) return e.stateNode;
    throw Error(u(33));
  }
  function Gl(e) {
    return e[Jr] || null;
  }
  var ho = [], dr = -1;
  function mn(e) {
    return { current: e };
  }
  function Me(e) {
    0 > dr || (e.current = ho[dr], ho[dr] = null, dr--);
  }
  function _e(e, t) {
    dr++, ho[dr] = e.current, e.current = t;
  }
  var hn = {}, Ze = mn(hn), ot = mn(!1), On = hn;
  function fr(e, t) {
    var n = e.type.contextTypes;
    if (!n) return hn;
    var r = e.stateNode;
    if (r && r.__reactInternalMemoizedUnmaskedChildContext === t) return r.__reactInternalMemoizedMaskedChildContext;
    var l = {}, i;
    for (i in n) l[i] = t[i];
    return r && (e = e.stateNode, e.__reactInternalMemoizedUnmaskedChildContext = t, e.__reactInternalMemoizedMaskedChildContext = l), l;
  }
  function at(e) {
    return e = e.childContextTypes, e != null;
  }
  function Kl() {
    Me(ot), Me(Ze);
  }
  function Cs(e, t, n) {
    if (Ze.current !== hn) throw Error(u(168));
    _e(Ze, t), _e(ot, n);
  }
  function Es(e, t, n) {
    var r = e.stateNode;
    if (t = t.childContextTypes, typeof r.getChildContext != "function") return n;
    r = r.getChildContext();
    for (var l in r) if (!(l in t)) throw Error(u(108, fe(e) || "Unknown", l));
    return w({}, n, r);
  }
  function Xl(e) {
    return e = (e = e.stateNode) && e.__reactInternalMemoizedMergedChildContext || hn, On = Ze.current, _e(Ze, e), _e(ot, ot.current), !0;
  }
  function zs(e, t, n) {
    var r = e.stateNode;
    if (!r) throw Error(u(169));
    n ? (e = Es(e, t, On), r.__reactInternalMemoizedMergedChildContext = e, Me(ot), Me(Ze), _e(Ze, e)) : Me(ot), _e(ot, n);
  }
  var Kt = null, Yl = !1, go = !1;
  function Ts(e) {
    Kt === null ? Kt = [e] : Kt.push(e);
  }
  function Dd(e) {
    Yl = !0, Ts(e);
  }
  function gn() {
    if (!go && Kt !== null) {
      go = !0;
      var e = 0, t = Ee;
      try {
        var n = Kt;
        for (Ee = 1; e < n.length; e++) {
          var r = n[e];
          do
            r = r(!0);
          while (r !== null);
        }
        Kt = null, Yl = !1;
      } catch (l) {
        throw Kt !== null && (Kt = Kt.slice(e + 1)), le($i, gn), l;
      } finally {
        Ee = t, go = !1;
      }
    }
    return null;
  }
  var pr = [], mr = 0, ql = null, Zl = 0, St = [], bt = 0, $n = null, Xt = 1, Yt = "";
  function An(e, t) {
    pr[mr++] = Zl, pr[mr++] = ql, ql = e, Zl = t;
  }
  function _s(e, t, n) {
    St[bt++] = Xt, St[bt++] = Yt, St[bt++] = $n, $n = e;
    var r = Xt;
    e = Yt;
    var l = 32 - zt(r) - 1;
    r &= ~(1 << l), n += 1;
    var i = 32 - zt(t) + l;
    if (30 < i) {
      var a = l - l % 5;
      i = (r & (1 << a) - 1).toString(32), r >>= a, l -= a, Xt = 1 << 32 - zt(t) + l | n << l | r, Yt = i + e;
    } else Xt = 1 << i | n << l | r, Yt = e;
  }
  function vo(e) {
    e.return !== null && (An(e, 1), _s(e, 1, 0));
  }
  function xo(e) {
    for (; e === ql; ) ql = pr[--mr], pr[mr] = null, Zl = pr[--mr], pr[mr] = null;
    for (; e === $n; ) $n = St[--bt], St[bt] = null, Yt = St[--bt], St[bt] = null, Xt = St[--bt], St[bt] = null;
  }
  var gt = null, vt = null, Re = !1, _t = null;
  function Ps(e, t) {
    var n = Et(5, null, null, 0);
    n.elementType = "DELETED", n.stateNode = t, n.return = e, t = e.deletions, t === null ? (e.deletions = [n], e.flags |= 16) : t.push(n);
  }
  function Ms(e, t) {
    switch (e.tag) {
      case 5:
        var n = e.type;
        return t = t.nodeType !== 1 || n.toLowerCase() !== t.nodeName.toLowerCase() ? null : t, t !== null ? (e.stateNode = t, gt = e, vt = pn(t.firstChild), !0) : !1;
      case 6:
        return t = e.pendingProps === "" || t.nodeType !== 3 ? null : t, t !== null ? (e.stateNode = t, gt = e, vt = null, !0) : !1;
      case 13:
        return t = t.nodeType !== 8 ? null : t, t !== null ? (n = $n !== null ? { id: Xt, overflow: Yt } : null, e.memoizedState = { dehydrated: t, treeContext: n, retryLane: 1073741824 }, n = Et(18, null, null, 0), n.stateNode = t, n.return = e, e.child = n, gt = e, vt = null, !0) : !1;
      default:
        return !1;
    }
  }
  function yo(e) {
    return (e.mode & 1) !== 0 && (e.flags & 128) === 0;
  }
  function wo(e) {
    if (Re) {
      var t = vt;
      if (t) {
        var n = t;
        if (!Ms(e, t)) {
          if (yo(e)) throw Error(u(418));
          t = pn(n.nextSibling);
          var r = gt;
          t && Ms(e, t) ? Ps(r, n) : (e.flags = e.flags & -4097 | 2, Re = !1, gt = e);
        }
      } else {
        if (yo(e)) throw Error(u(418));
        e.flags = e.flags & -4097 | 2, Re = !1, gt = e;
      }
    }
  }
  function Rs(e) {
    for (e = e.return; e !== null && e.tag !== 5 && e.tag !== 3 && e.tag !== 13; ) e = e.return;
    gt = e;
  }
  function Jl(e) {
    if (e !== gt) return !1;
    if (!Re) return Rs(e), Re = !0, !1;
    var t;
    if ((t = e.tag !== 3) && !(t = e.tag !== 5) && (t = e.type, t = t !== "head" && t !== "body" && !co(e.type, e.memoizedProps)), t && (t = vt)) {
      if (yo(e)) throw Ls(), Error(u(418));
      for (; t; ) Ps(e, t), t = pn(t.nextSibling);
    }
    if (Rs(e), e.tag === 13) {
      if (e = e.memoizedState, e = e !== null ? e.dehydrated : null, !e) throw Error(u(317));
      e: {
        for (e = e.nextSibling, t = 0; e; ) {
          if (e.nodeType === 8) {
            var n = e.data;
            if (n === "/$") {
              if (t === 0) {
                vt = pn(e.nextSibling);
                break e;
              }
              t--;
            } else n !== "$" && n !== "$!" && n !== "$?" || t++;
          }
          e = e.nextSibling;
        }
        vt = null;
      }
    } else vt = gt ? pn(e.stateNode.nextSibling) : null;
    return !0;
  }
  function Ls() {
    for (var e = vt; e; ) e = pn(e.nextSibling);
  }
  function hr() {
    vt = gt = null, Re = !1;
  }
  function ko(e) {
    _t === null ? _t = [e] : _t.push(e);
  }
  var Od = U.ReactCurrentBatchConfig;
  function tl(e, t, n) {
    if (e = n.ref, e !== null && typeof e != "function" && typeof e != "object") {
      if (n._owner) {
        if (n = n._owner, n) {
          if (n.tag !== 1) throw Error(u(309));
          var r = n.stateNode;
        }
        if (!r) throw Error(u(147, e));
        var l = r, i = "" + e;
        return t !== null && t.ref !== null && typeof t.ref == "function" && t.ref._stringRef === i ? t.ref : (t = function(a) {
          var c = l.refs;
          a === null ? delete c[i] : c[i] = a;
        }, t._stringRef = i, t);
      }
      if (typeof e != "string") throw Error(u(284));
      if (!n._owner) throw Error(u(290, e));
    }
    return e;
  }
  function ei(e, t) {
    throw e = Object.prototype.toString.call(t), Error(u(31, e === "[object Object]" ? "object with keys {" + Object.keys(t).join(", ") + "}" : e));
  }
  function Ds(e) {
    var t = e._init;
    return t(e._payload);
  }
  function Os(e) {
    function t(g, m) {
      if (e) {
        var v = g.deletions;
        v === null ? (g.deletions = [m], g.flags |= 16) : v.push(m);
      }
    }
    function n(g, m) {
      if (!e) return null;
      for (; m !== null; ) t(g, m), m = m.sibling;
      return null;
    }
    function r(g, m) {
      for (g = /* @__PURE__ */ new Map(); m !== null; ) m.key !== null ? g.set(m.key, m) : g.set(m.index, m), m = m.sibling;
      return g;
    }
    function l(g, m) {
      return g = Nn(g, m), g.index = 0, g.sibling = null, g;
    }
    function i(g, m, v) {
      return g.index = v, e ? (v = g.alternate, v !== null ? (v = v.index, v < m ? (g.flags |= 2, m) : v) : (g.flags |= 2, m)) : (g.flags |= 1048576, m);
    }
    function a(g) {
      return e && g.alternate === null && (g.flags |= 2), g;
    }
    function c(g, m, v, T) {
      return m === null || m.tag !== 6 ? (m = fa(v, g.mode, T), m.return = g, m) : (m = l(m, v), m.return = g, m);
    }
    function f(g, m, v, T) {
      var q = v.type;
      return q === O ? j(g, m, v.props.children, T, v.key) : m !== null && (m.elementType === q || typeof q == "object" && q !== null && q.$$typeof === Se && Ds(q) === m.type) ? (T = l(m, v.props), T.ref = tl(g, m, v), T.return = g, T) : (T = Ni(v.type, v.key, v.props, null, g.mode, T), T.ref = tl(g, m, v), T.return = g, T);
    }
    function x(g, m, v, T) {
      return m === null || m.tag !== 4 || m.stateNode.containerInfo !== v.containerInfo || m.stateNode.implementation !== v.implementation ? (m = pa(v, g.mode, T), m.return = g, m) : (m = l(m, v.children || []), m.return = g, m);
    }
    function j(g, m, v, T, q) {
      return m === null || m.tag !== 7 ? (m = Qn(v, g.mode, T, q), m.return = g, m) : (m = l(m, v), m.return = g, m);
    }
    function E(g, m, v) {
      if (typeof m == "string" && m !== "" || typeof m == "number") return m = fa("" + m, g.mode, v), m.return = g, m;
      if (typeof m == "object" && m !== null) {
        switch (m.$$typeof) {
          case de:
            return v = Ni(m.type, m.key, m.props, null, g.mode, v), v.ref = tl(g, null, m), v.return = g, v;
          case Z:
            return m = pa(m, g.mode, v), m.return = g, m;
          case Se:
            var T = m._init;
            return E(g, T(m._payload), v);
        }
        if (Be(m) || V(m)) return m = Qn(m, g.mode, v, null), m.return = g, m;
        ei(g, m);
      }
      return null;
    }
    function N(g, m, v, T) {
      var q = m !== null ? m.key : null;
      if (typeof v == "string" && v !== "" || typeof v == "number") return q !== null ? null : c(g, m, "" + v, T);
      if (typeof v == "object" && v !== null) {
        switch (v.$$typeof) {
          case de:
            return v.key === q ? f(g, m, v, T) : null;
          case Z:
            return v.key === q ? x(g, m, v, T) : null;
          case Se:
            return q = v._init, N(
              g,
              m,
              q(v._payload),
              T
            );
        }
        if (Be(v) || V(v)) return q !== null ? null : j(g, m, v, T, null);
        ei(g, v);
      }
      return null;
    }
    function F(g, m, v, T, q) {
      if (typeof T == "string" && T !== "" || typeof T == "number") return g = g.get(v) || null, c(m, g, "" + T, q);
      if (typeof T == "object" && T !== null) {
        switch (T.$$typeof) {
          case de:
            return g = g.get(T.key === null ? v : T.key) || null, f(m, g, T, q);
          case Z:
            return g = g.get(T.key === null ? v : T.key) || null, x(m, g, T, q);
          case Se:
            var ne = T._init;
            return F(g, m, v, ne(T._payload), q);
        }
        if (Be(T) || V(T)) return g = g.get(v) || null, j(m, g, T, q, null);
        ei(m, T);
      }
      return null;
    }
    function B(g, m, v, T) {
      for (var q = null, ne = null, re = m, ue = m = 0, Ke = null; re !== null && ue < v.length; ue++) {
        re.index > ue ? (Ke = re, re = null) : Ke = re.sibling;
        var be = N(g, re, v[ue], T);
        if (be === null) {
          re === null && (re = Ke);
          break;
        }
        e && re && be.alternate === null && t(g, re), m = i(be, m, ue), ne === null ? q = be : ne.sibling = be, ne = be, re = Ke;
      }
      if (ue === v.length) return n(g, re), Re && An(g, ue), q;
      if (re === null) {
        for (; ue < v.length; ue++) re = E(g, v[ue], T), re !== null && (m = i(re, m, ue), ne === null ? q = re : ne.sibling = re, ne = re);
        return Re && An(g, ue), q;
      }
      for (re = r(g, re); ue < v.length; ue++) Ke = F(re, g, ue, v[ue], T), Ke !== null && (e && Ke.alternate !== null && re.delete(Ke.key === null ? ue : Ke.key), m = i(Ke, m, ue), ne === null ? q = Ke : ne.sibling = Ke, ne = Ke);
      return e && re.forEach(function(jn) {
        return t(g, jn);
      }), Re && An(g, ue), q;
    }
    function G(g, m, v, T) {
      var q = V(v);
      if (typeof q != "function") throw Error(u(150));
      if (v = q.call(v), v == null) throw Error(u(151));
      for (var ne = q = null, re = m, ue = m = 0, Ke = null, be = v.next(); re !== null && !be.done; ue++, be = v.next()) {
        re.index > ue ? (Ke = re, re = null) : Ke = re.sibling;
        var jn = N(g, re, be.value, T);
        if (jn === null) {
          re === null && (re = Ke);
          break;
        }
        e && re && jn.alternate === null && t(g, re), m = i(jn, m, ue), ne === null ? q = jn : ne.sibling = jn, ne = jn, re = Ke;
      }
      if (be.done) return n(
        g,
        re
      ), Re && An(g, ue), q;
      if (re === null) {
        for (; !be.done; ue++, be = v.next()) be = E(g, be.value, T), be !== null && (m = i(be, m, ue), ne === null ? q = be : ne.sibling = be, ne = be);
        return Re && An(g, ue), q;
      }
      for (re = r(g, re); !be.done; ue++, be = v.next()) be = F(re, g, ue, be.value, T), be !== null && (e && be.alternate !== null && re.delete(be.key === null ? ue : be.key), m = i(be, m, ue), ne === null ? q = be : ne.sibling = be, ne = be);
      return e && re.forEach(function(gf) {
        return t(g, gf);
      }), Re && An(g, ue), q;
    }
    function Fe(g, m, v, T) {
      if (typeof v == "object" && v !== null && v.type === O && v.key === null && (v = v.props.children), typeof v == "object" && v !== null) {
        switch (v.$$typeof) {
          case de:
            e: {
              for (var q = v.key, ne = m; ne !== null; ) {
                if (ne.key === q) {
                  if (q = v.type, q === O) {
                    if (ne.tag === 7) {
                      n(g, ne.sibling), m = l(ne, v.props.children), m.return = g, g = m;
                      break e;
                    }
                  } else if (ne.elementType === q || typeof q == "object" && q !== null && q.$$typeof === Se && Ds(q) === ne.type) {
                    n(g, ne.sibling), m = l(ne, v.props), m.ref = tl(g, ne, v), m.return = g, g = m;
                    break e;
                  }
                  n(g, ne);
                  break;
                } else t(g, ne);
                ne = ne.sibling;
              }
              v.type === O ? (m = Qn(v.props.children, g.mode, T, v.key), m.return = g, g = m) : (T = Ni(v.type, v.key, v.props, null, g.mode, T), T.ref = tl(g, m, v), T.return = g, g = T);
            }
            return a(g);
          case Z:
            e: {
              for (ne = v.key; m !== null; ) {
                if (m.key === ne) if (m.tag === 4 && m.stateNode.containerInfo === v.containerInfo && m.stateNode.implementation === v.implementation) {
                  n(g, m.sibling), m = l(m, v.children || []), m.return = g, g = m;
                  break e;
                } else {
                  n(g, m);
                  break;
                }
                else t(g, m);
                m = m.sibling;
              }
              m = pa(v, g.mode, T), m.return = g, g = m;
            }
            return a(g);
          case Se:
            return ne = v._init, Fe(g, m, ne(v._payload), T);
        }
        if (Be(v)) return B(g, m, v, T);
        if (V(v)) return G(g, m, v, T);
        ei(g, v);
      }
      return typeof v == "string" && v !== "" || typeof v == "number" ? (v = "" + v, m !== null && m.tag === 6 ? (n(g, m.sibling), m = l(m, v), m.return = g, g = m) : (n(g, m), m = fa(v, g.mode, T), m.return = g, g = m), a(g)) : n(g, m);
    }
    return Fe;
  }
  var gr = Os(!0), $s = Os(!1), ti = mn(null), ni = null, vr = null, So = null;
  function bo() {
    So = vr = ni = null;
  }
  function No(e) {
    var t = ti.current;
    Me(ti), e._currentValue = t;
  }
  function jo(e, t, n) {
    for (; e !== null; ) {
      var r = e.alternate;
      if ((e.childLanes & t) !== t ? (e.childLanes |= t, r !== null && (r.childLanes |= t)) : r !== null && (r.childLanes & t) !== t && (r.childLanes |= t), e === n) break;
      e = e.return;
    }
  }
  function xr(e, t) {
    ni = e, So = vr = null, e = e.dependencies, e !== null && e.firstContext !== null && ((e.lanes & t) !== 0 && (st = !0), e.firstContext = null);
  }
  function Nt(e) {
    var t = e._currentValue;
    if (So !== e) if (e = { context: e, memoizedValue: t, next: null }, vr === null) {
      if (ni === null) throw Error(u(308));
      vr = e, ni.dependencies = { lanes: 0, firstContext: e };
    } else vr = vr.next = e;
    return t;
  }
  var Fn = null;
  function Co(e) {
    Fn === null ? Fn = [e] : Fn.push(e);
  }
  function As(e, t, n, r) {
    var l = t.interleaved;
    return l === null ? (n.next = n, Co(t)) : (n.next = l.next, l.next = n), t.interleaved = n, qt(e, r);
  }
  function qt(e, t) {
    e.lanes |= t;
    var n = e.alternate;
    for (n !== null && (n.lanes |= t), n = e, e = e.return; e !== null; ) e.childLanes |= t, n = e.alternate, n !== null && (n.childLanes |= t), n = e, e = e.return;
    return n.tag === 3 ? n.stateNode : null;
  }
  var vn = !1;
  function Eo(e) {
    e.updateQueue = { baseState: e.memoizedState, firstBaseUpdate: null, lastBaseUpdate: null, shared: { pending: null, interleaved: null, lanes: 0 }, effects: null };
  }
  function Fs(e, t) {
    e = e.updateQueue, t.updateQueue === e && (t.updateQueue = { baseState: e.baseState, firstBaseUpdate: e.firstBaseUpdate, lastBaseUpdate: e.lastBaseUpdate, shared: e.shared, effects: e.effects });
  }
  function Zt(e, t) {
    return { eventTime: e, lane: t, tag: 0, payload: null, callback: null, next: null };
  }
  function xn(e, t, n) {
    var r = e.updateQueue;
    if (r === null) return null;
    if (r = r.shared, (ke & 2) !== 0) {
      var l = r.pending;
      return l === null ? t.next = t : (t.next = l.next, l.next = t), r.pending = t, qt(e, n);
    }
    return l = r.interleaved, l === null ? (t.next = t, Co(r)) : (t.next = l.next, l.next = t), r.interleaved = t, qt(e, n);
  }
  function ri(e, t, n) {
    if (t = t.updateQueue, t !== null && (t = t.shared, (n & 4194240) !== 0)) {
      var r = t.lanes;
      r &= e.pendingLanes, n |= r, t.lanes = n, Ii(e, n);
    }
  }
  function Is(e, t) {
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
  function li(e, t, n, r) {
    var l = e.updateQueue;
    vn = !1;
    var i = l.firstBaseUpdate, a = l.lastBaseUpdate, c = l.shared.pending;
    if (c !== null) {
      l.shared.pending = null;
      var f = c, x = f.next;
      f.next = null, a === null ? i = x : a.next = x, a = f;
      var j = e.alternate;
      j !== null && (j = j.updateQueue, c = j.lastBaseUpdate, c !== a && (c === null ? j.firstBaseUpdate = x : c.next = x, j.lastBaseUpdate = f));
    }
    if (i !== null) {
      var E = l.baseState;
      a = 0, j = x = f = null, c = i;
      do {
        var N = c.lane, F = c.eventTime;
        if ((r & N) === N) {
          j !== null && (j = j.next = {
            eventTime: F,
            lane: 0,
            tag: c.tag,
            payload: c.payload,
            callback: c.callback,
            next: null
          });
          e: {
            var B = e, G = c;
            switch (N = t, F = n, G.tag) {
              case 1:
                if (B = G.payload, typeof B == "function") {
                  E = B.call(F, E, N);
                  break e;
                }
                E = B;
                break e;
              case 3:
                B.flags = B.flags & -65537 | 128;
              case 0:
                if (B = G.payload, N = typeof B == "function" ? B.call(F, E, N) : B, N == null) break e;
                E = w({}, E, N);
                break e;
              case 2:
                vn = !0;
            }
          }
          c.callback !== null && c.lane !== 0 && (e.flags |= 64, N = l.effects, N === null ? l.effects = [c] : N.push(c));
        } else F = { eventTime: F, lane: N, tag: c.tag, payload: c.payload, callback: c.callback, next: null }, j === null ? (x = j = F, f = E) : j = j.next = F, a |= N;
        if (c = c.next, c === null) {
          if (c = l.shared.pending, c === null) break;
          N = c, c = N.next, N.next = null, l.lastBaseUpdate = N, l.shared.pending = null;
        }
      } while (!0);
      if (j === null && (f = E), l.baseState = f, l.firstBaseUpdate = x, l.lastBaseUpdate = j, t = l.shared.interleaved, t !== null) {
        l = t;
        do
          a |= l.lane, l = l.next;
        while (l !== t);
      } else i === null && (l.shared.lanes = 0);
      Hn |= a, e.lanes = a, e.memoizedState = E;
    }
  }
  function Us(e, t, n) {
    if (e = t.effects, t.effects = null, e !== null) for (t = 0; t < e.length; t++) {
      var r = e[t], l = r.callback;
      if (l !== null) {
        if (r.callback = null, r = n, typeof l != "function") throw Error(u(191, l));
        l.call(r);
      }
    }
  }
  var nl = {}, It = mn(nl), rl = mn(nl), ll = mn(nl);
  function In(e) {
    if (e === nl) throw Error(u(174));
    return e;
  }
  function zo(e, t) {
    switch (_e(ll, t), _e(rl, e), _e(It, nl), e = t.nodeType, e) {
      case 9:
      case 11:
        t = (t = t.documentElement) ? t.namespaceURI : Yn(null, "");
        break;
      default:
        e = e === 8 ? t.parentNode : t, t = e.namespaceURI || null, e = e.tagName, t = Yn(t, e);
    }
    Me(It), _e(It, t);
  }
  function yr() {
    Me(It), Me(rl), Me(ll);
  }
  function Hs(e) {
    In(ll.current);
    var t = In(It.current), n = Yn(t, e.type);
    t !== n && (_e(rl, e), _e(It, n));
  }
  function To(e) {
    rl.current === e && (Me(It), Me(rl));
  }
  var Le = mn(0);
  function ii(e) {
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
  var _o = [];
  function Po() {
    for (var e = 0; e < _o.length; e++) _o[e]._workInProgressVersionPrimary = null;
    _o.length = 0;
  }
  var oi = U.ReactCurrentDispatcher, Mo = U.ReactCurrentBatchConfig, Un = 0, De = null, He = null, Qe = null, ai = !1, il = !1, ol = 0, $d = 0;
  function Je() {
    throw Error(u(321));
  }
  function Ro(e, t) {
    if (t === null) return !1;
    for (var n = 0; n < t.length && n < e.length; n++) if (!Tt(e[n], t[n])) return !1;
    return !0;
  }
  function Lo(e, t, n, r, l, i) {
    if (Un = i, De = t, t.memoizedState = null, t.updateQueue = null, t.lanes = 0, oi.current = e === null || e.memoizedState === null ? Ud : Hd, e = n(r, l), il) {
      i = 0;
      do {
        if (il = !1, ol = 0, 25 <= i) throw Error(u(301));
        i += 1, Qe = He = null, t.updateQueue = null, oi.current = Vd, e = n(r, l);
      } while (il);
    }
    if (oi.current = ci, t = He !== null && He.next !== null, Un = 0, Qe = He = De = null, ai = !1, t) throw Error(u(300));
    return e;
  }
  function Do() {
    var e = ol !== 0;
    return ol = 0, e;
  }
  function Ut() {
    var e = { memoizedState: null, baseState: null, baseQueue: null, queue: null, next: null };
    return Qe === null ? De.memoizedState = Qe = e : Qe = Qe.next = e, Qe;
  }
  function jt() {
    if (He === null) {
      var e = De.alternate;
      e = e !== null ? e.memoizedState : null;
    } else e = He.next;
    var t = Qe === null ? De.memoizedState : Qe.next;
    if (t !== null) Qe = t, He = e;
    else {
      if (e === null) throw Error(u(310));
      He = e, e = { memoizedState: He.memoizedState, baseState: He.baseState, baseQueue: He.baseQueue, queue: He.queue, next: null }, Qe === null ? De.memoizedState = Qe = e : Qe = Qe.next = e;
    }
    return Qe;
  }
  function al(e, t) {
    return typeof t == "function" ? t(e) : t;
  }
  function Oo(e) {
    var t = jt(), n = t.queue;
    if (n === null) throw Error(u(311));
    n.lastRenderedReducer = e;
    var r = He, l = r.baseQueue, i = n.pending;
    if (i !== null) {
      if (l !== null) {
        var a = l.next;
        l.next = i.next, i.next = a;
      }
      r.baseQueue = l = i, n.pending = null;
    }
    if (l !== null) {
      i = l.next, r = r.baseState;
      var c = a = null, f = null, x = i;
      do {
        var j = x.lane;
        if ((Un & j) === j) f !== null && (f = f.next = { lane: 0, action: x.action, hasEagerState: x.hasEagerState, eagerState: x.eagerState, next: null }), r = x.hasEagerState ? x.eagerState : e(r, x.action);
        else {
          var E = {
            lane: j,
            action: x.action,
            hasEagerState: x.hasEagerState,
            eagerState: x.eagerState,
            next: null
          };
          f === null ? (c = f = E, a = r) : f = f.next = E, De.lanes |= j, Hn |= j;
        }
        x = x.next;
      } while (x !== null && x !== i);
      f === null ? a = r : f.next = c, Tt(r, t.memoizedState) || (st = !0), t.memoizedState = r, t.baseState = a, t.baseQueue = f, n.lastRenderedState = r;
    }
    if (e = n.interleaved, e !== null) {
      l = e;
      do
        i = l.lane, De.lanes |= i, Hn |= i, l = l.next;
      while (l !== e);
    } else l === null && (n.lanes = 0);
    return [t.memoizedState, n.dispatch];
  }
  function $o(e) {
    var t = jt(), n = t.queue;
    if (n === null) throw Error(u(311));
    n.lastRenderedReducer = e;
    var r = n.dispatch, l = n.pending, i = t.memoizedState;
    if (l !== null) {
      n.pending = null;
      var a = l = l.next;
      do
        i = e(i, a.action), a = a.next;
      while (a !== l);
      Tt(i, t.memoizedState) || (st = !0), t.memoizedState = i, t.baseQueue === null && (t.baseState = i), n.lastRenderedState = i;
    }
    return [i, r];
  }
  function Vs() {
  }
  function Bs(e, t) {
    var n = De, r = jt(), l = t(), i = !Tt(r.memoizedState, l);
    if (i && (r.memoizedState = l, st = !0), r = r.queue, Ao(Gs.bind(null, n, r, e), [e]), r.getSnapshot !== t || i || Qe !== null && Qe.memoizedState.tag & 1) {
      if (n.flags |= 2048, sl(9, Qs.bind(null, n, r, l, t), void 0, null), Ge === null) throw Error(u(349));
      (Un & 30) !== 0 || Ws(n, t, l);
    }
    return l;
  }
  function Ws(e, t, n) {
    e.flags |= 16384, e = { getSnapshot: t, value: n }, t = De.updateQueue, t === null ? (t = { lastEffect: null, stores: null }, De.updateQueue = t, t.stores = [e]) : (n = t.stores, n === null ? t.stores = [e] : n.push(e));
  }
  function Qs(e, t, n, r) {
    t.value = n, t.getSnapshot = r, Ks(t) && Xs(e);
  }
  function Gs(e, t, n) {
    return n(function() {
      Ks(t) && Xs(e);
    });
  }
  function Ks(e) {
    var t = e.getSnapshot;
    e = e.value;
    try {
      var n = t();
      return !Tt(e, n);
    } catch {
      return !0;
    }
  }
  function Xs(e) {
    var t = qt(e, 1);
    t !== null && Lt(t, e, 1, -1);
  }
  function Ys(e) {
    var t = Ut();
    return typeof e == "function" && (e = e()), t.memoizedState = t.baseState = e, e = { pending: null, interleaved: null, lanes: 0, dispatch: null, lastRenderedReducer: al, lastRenderedState: e }, t.queue = e, e = e.dispatch = Id.bind(null, De, e), [t.memoizedState, e];
  }
  function sl(e, t, n, r) {
    return e = { tag: e, create: t, destroy: n, deps: r, next: null }, t = De.updateQueue, t === null ? (t = { lastEffect: null, stores: null }, De.updateQueue = t, t.lastEffect = e.next = e) : (n = t.lastEffect, n === null ? t.lastEffect = e.next = e : (r = n.next, n.next = e, e.next = r, t.lastEffect = e)), e;
  }
  function qs() {
    return jt().memoizedState;
  }
  function si(e, t, n, r) {
    var l = Ut();
    De.flags |= e, l.memoizedState = sl(1 | t, n, void 0, r === void 0 ? null : r);
  }
  function ui(e, t, n, r) {
    var l = jt();
    r = r === void 0 ? null : r;
    var i = void 0;
    if (He !== null) {
      var a = He.memoizedState;
      if (i = a.destroy, r !== null && Ro(r, a.deps)) {
        l.memoizedState = sl(t, n, i, r);
        return;
      }
    }
    De.flags |= e, l.memoizedState = sl(1 | t, n, i, r);
  }
  function Zs(e, t) {
    return si(8390656, 8, e, t);
  }
  function Ao(e, t) {
    return ui(2048, 8, e, t);
  }
  function Js(e, t) {
    return ui(4, 2, e, t);
  }
  function eu(e, t) {
    return ui(4, 4, e, t);
  }
  function tu(e, t) {
    if (typeof t == "function") return e = e(), t(e), function() {
      t(null);
    };
    if (t != null) return e = e(), t.current = e, function() {
      t.current = null;
    };
  }
  function nu(e, t, n) {
    return n = n != null ? n.concat([e]) : null, ui(4, 4, tu.bind(null, t, e), n);
  }
  function Fo() {
  }
  function ru(e, t) {
    var n = jt();
    t = t === void 0 ? null : t;
    var r = n.memoizedState;
    return r !== null && t !== null && Ro(t, r[1]) ? r[0] : (n.memoizedState = [e, t], e);
  }
  function lu(e, t) {
    var n = jt();
    t = t === void 0 ? null : t;
    var r = n.memoizedState;
    return r !== null && t !== null && Ro(t, r[1]) ? r[0] : (e = e(), n.memoizedState = [e, t], e);
  }
  function iu(e, t, n) {
    return (Un & 21) === 0 ? (e.baseState && (e.baseState = !1, st = !0), e.memoizedState = n) : (Tt(n, t) || (n = Da(), De.lanes |= n, Hn |= n, e.baseState = !0), t);
  }
  function Ad(e, t) {
    var n = Ee;
    Ee = n !== 0 && 4 > n ? n : 4, e(!0);
    var r = Mo.transition;
    Mo.transition = {};
    try {
      e(!1), t();
    } finally {
      Ee = n, Mo.transition = r;
    }
  }
  function ou() {
    return jt().memoizedState;
  }
  function Fd(e, t, n) {
    var r = Sn(e);
    if (n = { lane: r, action: n, hasEagerState: !1, eagerState: null, next: null }, au(e)) su(t, n);
    else if (n = As(e, t, n, r), n !== null) {
      var l = rt();
      Lt(n, e, r, l), uu(n, t, r);
    }
  }
  function Id(e, t, n) {
    var r = Sn(e), l = { lane: r, action: n, hasEagerState: !1, eagerState: null, next: null };
    if (au(e)) su(t, l);
    else {
      var i = e.alternate;
      if (e.lanes === 0 && (i === null || i.lanes === 0) && (i = t.lastRenderedReducer, i !== null)) try {
        var a = t.lastRenderedState, c = i(a, n);
        if (l.hasEagerState = !0, l.eagerState = c, Tt(c, a)) {
          var f = t.interleaved;
          f === null ? (l.next = l, Co(t)) : (l.next = f.next, f.next = l), t.interleaved = l;
          return;
        }
      } catch {
      } finally {
      }
      n = As(e, t, l, r), n !== null && (l = rt(), Lt(n, e, r, l), uu(n, t, r));
    }
  }
  function au(e) {
    var t = e.alternate;
    return e === De || t !== null && t === De;
  }
  function su(e, t) {
    il = ai = !0;
    var n = e.pending;
    n === null ? t.next = t : (t.next = n.next, n.next = t), e.pending = t;
  }
  function uu(e, t, n) {
    if ((n & 4194240) !== 0) {
      var r = t.lanes;
      r &= e.pendingLanes, n |= r, t.lanes = n, Ii(e, n);
    }
  }
  var ci = { readContext: Nt, useCallback: Je, useContext: Je, useEffect: Je, useImperativeHandle: Je, useInsertionEffect: Je, useLayoutEffect: Je, useMemo: Je, useReducer: Je, useRef: Je, useState: Je, useDebugValue: Je, useDeferredValue: Je, useTransition: Je, useMutableSource: Je, useSyncExternalStore: Je, useId: Je, unstable_isNewReconciler: !1 }, Ud = { readContext: Nt, useCallback: function(e, t) {
    return Ut().memoizedState = [e, t === void 0 ? null : t], e;
  }, useContext: Nt, useEffect: Zs, useImperativeHandle: function(e, t, n) {
    return n = n != null ? n.concat([e]) : null, si(
      4194308,
      4,
      tu.bind(null, t, e),
      n
    );
  }, useLayoutEffect: function(e, t) {
    return si(4194308, 4, e, t);
  }, useInsertionEffect: function(e, t) {
    return si(4, 2, e, t);
  }, useMemo: function(e, t) {
    var n = Ut();
    return t = t === void 0 ? null : t, e = e(), n.memoizedState = [e, t], e;
  }, useReducer: function(e, t, n) {
    var r = Ut();
    return t = n !== void 0 ? n(t) : t, r.memoizedState = r.baseState = t, e = { pending: null, interleaved: null, lanes: 0, dispatch: null, lastRenderedReducer: e, lastRenderedState: t }, r.queue = e, e = e.dispatch = Fd.bind(null, De, e), [r.memoizedState, e];
  }, useRef: function(e) {
    var t = Ut();
    return e = { current: e }, t.memoizedState = e;
  }, useState: Ys, useDebugValue: Fo, useDeferredValue: function(e) {
    return Ut().memoizedState = e;
  }, useTransition: function() {
    var e = Ys(!1), t = e[0];
    return e = Ad.bind(null, e[1]), Ut().memoizedState = e, [t, e];
  }, useMutableSource: function() {
  }, useSyncExternalStore: function(e, t, n) {
    var r = De, l = Ut();
    if (Re) {
      if (n === void 0) throw Error(u(407));
      n = n();
    } else {
      if (n = t(), Ge === null) throw Error(u(349));
      (Un & 30) !== 0 || Ws(r, t, n);
    }
    l.memoizedState = n;
    var i = { value: n, getSnapshot: t };
    return l.queue = i, Zs(Gs.bind(
      null,
      r,
      i,
      e
    ), [e]), r.flags |= 2048, sl(9, Qs.bind(null, r, i, n, t), void 0, null), n;
  }, useId: function() {
    var e = Ut(), t = Ge.identifierPrefix;
    if (Re) {
      var n = Yt, r = Xt;
      n = (r & ~(1 << 32 - zt(r) - 1)).toString(32) + n, t = ":" + t + "R" + n, n = ol++, 0 < n && (t += "H" + n.toString(32)), t += ":";
    } else n = $d++, t = ":" + t + "r" + n.toString(32) + ":";
    return e.memoizedState = t;
  }, unstable_isNewReconciler: !1 }, Hd = {
    readContext: Nt,
    useCallback: ru,
    useContext: Nt,
    useEffect: Ao,
    useImperativeHandle: nu,
    useInsertionEffect: Js,
    useLayoutEffect: eu,
    useMemo: lu,
    useReducer: Oo,
    useRef: qs,
    useState: function() {
      return Oo(al);
    },
    useDebugValue: Fo,
    useDeferredValue: function(e) {
      var t = jt();
      return iu(t, He.memoizedState, e);
    },
    useTransition: function() {
      var e = Oo(al)[0], t = jt().memoizedState;
      return [e, t];
    },
    useMutableSource: Vs,
    useSyncExternalStore: Bs,
    useId: ou,
    unstable_isNewReconciler: !1
  }, Vd = { readContext: Nt, useCallback: ru, useContext: Nt, useEffect: Ao, useImperativeHandle: nu, useInsertionEffect: Js, useLayoutEffect: eu, useMemo: lu, useReducer: $o, useRef: qs, useState: function() {
    return $o(al);
  }, useDebugValue: Fo, useDeferredValue: function(e) {
    var t = jt();
    return He === null ? t.memoizedState = e : iu(t, He.memoizedState, e);
  }, useTransition: function() {
    var e = $o(al)[0], t = jt().memoizedState;
    return [e, t];
  }, useMutableSource: Vs, useSyncExternalStore: Bs, useId: ou, unstable_isNewReconciler: !1 };
  function Pt(e, t) {
    if (e && e.defaultProps) {
      t = w({}, t), e = e.defaultProps;
      for (var n in e) t[n] === void 0 && (t[n] = e[n]);
      return t;
    }
    return t;
  }
  function Io(e, t, n, r) {
    t = e.memoizedState, n = n(r, t), n = n == null ? t : w({}, t, n), e.memoizedState = n, e.lanes === 0 && (e.updateQueue.baseState = n);
  }
  var di = { isMounted: function(e) {
    return (e = e._reactInternals) ? Qt(e) === e : !1;
  }, enqueueSetState: function(e, t, n) {
    e = e._reactInternals;
    var r = rt(), l = Sn(e), i = Zt(r, l);
    i.payload = t, n != null && (i.callback = n), t = xn(e, i, l), t !== null && (Lt(t, e, l, r), ri(t, e, l));
  }, enqueueReplaceState: function(e, t, n) {
    e = e._reactInternals;
    var r = rt(), l = Sn(e), i = Zt(r, l);
    i.tag = 1, i.payload = t, n != null && (i.callback = n), t = xn(e, i, l), t !== null && (Lt(t, e, l, r), ri(t, e, l));
  }, enqueueForceUpdate: function(e, t) {
    e = e._reactInternals;
    var n = rt(), r = Sn(e), l = Zt(n, r);
    l.tag = 2, t != null && (l.callback = t), t = xn(e, l, r), t !== null && (Lt(t, e, r, n), ri(t, e, r));
  } };
  function cu(e, t, n, r, l, i, a) {
    return e = e.stateNode, typeof e.shouldComponentUpdate == "function" ? e.shouldComponentUpdate(r, i, a) : t.prototype && t.prototype.isPureReactComponent ? !Kr(n, r) || !Kr(l, i) : !0;
  }
  function du(e, t, n) {
    var r = !1, l = hn, i = t.contextType;
    return typeof i == "object" && i !== null ? i = Nt(i) : (l = at(t) ? On : Ze.current, r = t.contextTypes, i = (r = r != null) ? fr(e, l) : hn), t = new t(n, i), e.memoizedState = t.state !== null && t.state !== void 0 ? t.state : null, t.updater = di, e.stateNode = t, t._reactInternals = e, r && (e = e.stateNode, e.__reactInternalMemoizedUnmaskedChildContext = l, e.__reactInternalMemoizedMaskedChildContext = i), t;
  }
  function fu(e, t, n, r) {
    e = t.state, typeof t.componentWillReceiveProps == "function" && t.componentWillReceiveProps(n, r), typeof t.UNSAFE_componentWillReceiveProps == "function" && t.UNSAFE_componentWillReceiveProps(n, r), t.state !== e && di.enqueueReplaceState(t, t.state, null);
  }
  function Uo(e, t, n, r) {
    var l = e.stateNode;
    l.props = n, l.state = e.memoizedState, l.refs = {}, Eo(e);
    var i = t.contextType;
    typeof i == "object" && i !== null ? l.context = Nt(i) : (i = at(t) ? On : Ze.current, l.context = fr(e, i)), l.state = e.memoizedState, i = t.getDerivedStateFromProps, typeof i == "function" && (Io(e, t, i, n), l.state = e.memoizedState), typeof t.getDerivedStateFromProps == "function" || typeof l.getSnapshotBeforeUpdate == "function" || typeof l.UNSAFE_componentWillMount != "function" && typeof l.componentWillMount != "function" || (t = l.state, typeof l.componentWillMount == "function" && l.componentWillMount(), typeof l.UNSAFE_componentWillMount == "function" && l.UNSAFE_componentWillMount(), t !== l.state && di.enqueueReplaceState(l, l.state, null), li(e, n, l, r), l.state = e.memoizedState), typeof l.componentDidMount == "function" && (e.flags |= 4194308);
  }
  function wr(e, t) {
    try {
      var n = "", r = t;
      do
        n += $(r), r = r.return;
      while (r);
      var l = n;
    } catch (i) {
      l = `
Error generating stack: ` + i.message + `
` + i.stack;
    }
    return { value: e, source: t, stack: l, digest: null };
  }
  function Ho(e, t, n) {
    return { value: e, source: null, stack: n ?? null, digest: t ?? null };
  }
  function Vo(e, t) {
    try {
      console.error(t.value);
    } catch (n) {
      setTimeout(function() {
        throw n;
      });
    }
  }
  var Bd = typeof WeakMap == "function" ? WeakMap : Map;
  function pu(e, t, n) {
    n = Zt(-1, n), n.tag = 3, n.payload = { element: null };
    var r = t.value;
    return n.callback = function() {
      xi || (xi = !0, la = r), Vo(e, t);
    }, n;
  }
  function mu(e, t, n) {
    n = Zt(-1, n), n.tag = 3;
    var r = e.type.getDerivedStateFromError;
    if (typeof r == "function") {
      var l = t.value;
      n.payload = function() {
        return r(l);
      }, n.callback = function() {
        Vo(e, t);
      };
    }
    var i = e.stateNode;
    return i !== null && typeof i.componentDidCatch == "function" && (n.callback = function() {
      Vo(e, t), typeof r != "function" && (wn === null ? wn = /* @__PURE__ */ new Set([this]) : wn.add(this));
      var a = t.stack;
      this.componentDidCatch(t.value, { componentStack: a !== null ? a : "" });
    }), n;
  }
  function hu(e, t, n) {
    var r = e.pingCache;
    if (r === null) {
      r = e.pingCache = new Bd();
      var l = /* @__PURE__ */ new Set();
      r.set(t, l);
    } else l = r.get(t), l === void 0 && (l = /* @__PURE__ */ new Set(), r.set(t, l));
    l.has(n) || (l.add(n), e = lf.bind(null, e, t, n), t.then(e, e));
  }
  function gu(e) {
    do {
      var t;
      if ((t = e.tag === 13) && (t = e.memoizedState, t = t !== null ? t.dehydrated !== null : !0), t) return e;
      e = e.return;
    } while (e !== null);
    return null;
  }
  function vu(e, t, n, r, l) {
    return (e.mode & 1) === 0 ? (e === t ? e.flags |= 65536 : (e.flags |= 128, n.flags |= 131072, n.flags &= -52805, n.tag === 1 && (n.alternate === null ? n.tag = 17 : (t = Zt(-1, 1), t.tag = 2, xn(n, t, 1))), n.lanes |= 1), e) : (e.flags |= 65536, e.lanes = l, e);
  }
  var Wd = U.ReactCurrentOwner, st = !1;
  function nt(e, t, n, r) {
    t.child = e === null ? $s(t, null, n, r) : gr(t, e.child, n, r);
  }
  function xu(e, t, n, r, l) {
    n = n.render;
    var i = t.ref;
    return xr(t, l), r = Lo(e, t, n, r, i, l), n = Do(), e !== null && !st ? (t.updateQueue = e.updateQueue, t.flags &= -2053, e.lanes &= ~l, Jt(e, t, l)) : (Re && n && vo(t), t.flags |= 1, nt(e, t, r, l), t.child);
  }
  function yu(e, t, n, r, l) {
    if (e === null) {
      var i = n.type;
      return typeof i == "function" && !da(i) && i.defaultProps === void 0 && n.compare === null && n.defaultProps === void 0 ? (t.tag = 15, t.type = i, wu(e, t, i, r, l)) : (e = Ni(n.type, null, r, t, t.mode, l), e.ref = t.ref, e.return = t, t.child = e);
    }
    if (i = e.child, (e.lanes & l) === 0) {
      var a = i.memoizedProps;
      if (n = n.compare, n = n !== null ? n : Kr, n(a, r) && e.ref === t.ref) return Jt(e, t, l);
    }
    return t.flags |= 1, e = Nn(i, r), e.ref = t.ref, e.return = t, t.child = e;
  }
  function wu(e, t, n, r, l) {
    if (e !== null) {
      var i = e.memoizedProps;
      if (Kr(i, r) && e.ref === t.ref) if (st = !1, t.pendingProps = r = i, (e.lanes & l) !== 0) (e.flags & 131072) !== 0 && (st = !0);
      else return t.lanes = e.lanes, Jt(e, t, l);
    }
    return Bo(e, t, n, r, l);
  }
  function ku(e, t, n) {
    var r = t.pendingProps, l = r.children, i = e !== null ? e.memoizedState : null;
    if (r.mode === "hidden") if ((t.mode & 1) === 0) t.memoizedState = { baseLanes: 0, cachePool: null, transitions: null }, _e(Sr, xt), xt |= n;
    else {
      if ((n & 1073741824) === 0) return e = i !== null ? i.baseLanes | n : n, t.lanes = t.childLanes = 1073741824, t.memoizedState = { baseLanes: e, cachePool: null, transitions: null }, t.updateQueue = null, _e(Sr, xt), xt |= e, null;
      t.memoizedState = { baseLanes: 0, cachePool: null, transitions: null }, r = i !== null ? i.baseLanes : n, _e(Sr, xt), xt |= r;
    }
    else i !== null ? (r = i.baseLanes | n, t.memoizedState = null) : r = n, _e(Sr, xt), xt |= r;
    return nt(e, t, l, n), t.child;
  }
  function Su(e, t) {
    var n = t.ref;
    (e === null && n !== null || e !== null && e.ref !== n) && (t.flags |= 512, t.flags |= 2097152);
  }
  function Bo(e, t, n, r, l) {
    var i = at(n) ? On : Ze.current;
    return i = fr(t, i), xr(t, l), n = Lo(e, t, n, r, i, l), r = Do(), e !== null && !st ? (t.updateQueue = e.updateQueue, t.flags &= -2053, e.lanes &= ~l, Jt(e, t, l)) : (Re && r && vo(t), t.flags |= 1, nt(e, t, n, l), t.child);
  }
  function bu(e, t, n, r, l) {
    if (at(n)) {
      var i = !0;
      Xl(t);
    } else i = !1;
    if (xr(t, l), t.stateNode === null) pi(e, t), du(t, n, r), Uo(t, n, r, l), r = !0;
    else if (e === null) {
      var a = t.stateNode, c = t.memoizedProps;
      a.props = c;
      var f = a.context, x = n.contextType;
      typeof x == "object" && x !== null ? x = Nt(x) : (x = at(n) ? On : Ze.current, x = fr(t, x));
      var j = n.getDerivedStateFromProps, E = typeof j == "function" || typeof a.getSnapshotBeforeUpdate == "function";
      E || typeof a.UNSAFE_componentWillReceiveProps != "function" && typeof a.componentWillReceiveProps != "function" || (c !== r || f !== x) && fu(t, a, r, x), vn = !1;
      var N = t.memoizedState;
      a.state = N, li(t, r, a, l), f = t.memoizedState, c !== r || N !== f || ot.current || vn ? (typeof j == "function" && (Io(t, n, j, r), f = t.memoizedState), (c = vn || cu(t, n, c, r, N, f, x)) ? (E || typeof a.UNSAFE_componentWillMount != "function" && typeof a.componentWillMount != "function" || (typeof a.componentWillMount == "function" && a.componentWillMount(), typeof a.UNSAFE_componentWillMount == "function" && a.UNSAFE_componentWillMount()), typeof a.componentDidMount == "function" && (t.flags |= 4194308)) : (typeof a.componentDidMount == "function" && (t.flags |= 4194308), t.memoizedProps = r, t.memoizedState = f), a.props = r, a.state = f, a.context = x, r = c) : (typeof a.componentDidMount == "function" && (t.flags |= 4194308), r = !1);
    } else {
      a = t.stateNode, Fs(e, t), c = t.memoizedProps, x = t.type === t.elementType ? c : Pt(t.type, c), a.props = x, E = t.pendingProps, N = a.context, f = n.contextType, typeof f == "object" && f !== null ? f = Nt(f) : (f = at(n) ? On : Ze.current, f = fr(t, f));
      var F = n.getDerivedStateFromProps;
      (j = typeof F == "function" || typeof a.getSnapshotBeforeUpdate == "function") || typeof a.UNSAFE_componentWillReceiveProps != "function" && typeof a.componentWillReceiveProps != "function" || (c !== E || N !== f) && fu(t, a, r, f), vn = !1, N = t.memoizedState, a.state = N, li(t, r, a, l);
      var B = t.memoizedState;
      c !== E || N !== B || ot.current || vn ? (typeof F == "function" && (Io(t, n, F, r), B = t.memoizedState), (x = vn || cu(t, n, x, r, N, B, f) || !1) ? (j || typeof a.UNSAFE_componentWillUpdate != "function" && typeof a.componentWillUpdate != "function" || (typeof a.componentWillUpdate == "function" && a.componentWillUpdate(r, B, f), typeof a.UNSAFE_componentWillUpdate == "function" && a.UNSAFE_componentWillUpdate(r, B, f)), typeof a.componentDidUpdate == "function" && (t.flags |= 4), typeof a.getSnapshotBeforeUpdate == "function" && (t.flags |= 1024)) : (typeof a.componentDidUpdate != "function" || c === e.memoizedProps && N === e.memoizedState || (t.flags |= 4), typeof a.getSnapshotBeforeUpdate != "function" || c === e.memoizedProps && N === e.memoizedState || (t.flags |= 1024), t.memoizedProps = r, t.memoizedState = B), a.props = r, a.state = B, a.context = f, r = x) : (typeof a.componentDidUpdate != "function" || c === e.memoizedProps && N === e.memoizedState || (t.flags |= 4), typeof a.getSnapshotBeforeUpdate != "function" || c === e.memoizedProps && N === e.memoizedState || (t.flags |= 1024), r = !1);
    }
    return Wo(e, t, n, r, i, l);
  }
  function Wo(e, t, n, r, l, i) {
    Su(e, t);
    var a = (t.flags & 128) !== 0;
    if (!r && !a) return l && zs(t, n, !1), Jt(e, t, i);
    r = t.stateNode, Wd.current = t;
    var c = a && typeof n.getDerivedStateFromError != "function" ? null : r.render();
    return t.flags |= 1, e !== null && a ? (t.child = gr(t, e.child, null, i), t.child = gr(t, null, c, i)) : nt(e, t, c, i), t.memoizedState = r.state, l && zs(t, n, !0), t.child;
  }
  function Nu(e) {
    var t = e.stateNode;
    t.pendingContext ? Cs(e, t.pendingContext, t.pendingContext !== t.context) : t.context && Cs(e, t.context, !1), zo(e, t.containerInfo);
  }
  function ju(e, t, n, r, l) {
    return hr(), ko(l), t.flags |= 256, nt(e, t, n, r), t.child;
  }
  var Qo = { dehydrated: null, treeContext: null, retryLane: 0 };
  function Go(e) {
    return { baseLanes: e, cachePool: null, transitions: null };
  }
  function Cu(e, t, n) {
    var r = t.pendingProps, l = Le.current, i = !1, a = (t.flags & 128) !== 0, c;
    if ((c = a) || (c = e !== null && e.memoizedState === null ? !1 : (l & 2) !== 0), c ? (i = !0, t.flags &= -129) : (e === null || e.memoizedState !== null) && (l |= 1), _e(Le, l & 1), e === null)
      return wo(t), e = t.memoizedState, e !== null && (e = e.dehydrated, e !== null) ? ((t.mode & 1) === 0 ? t.lanes = 1 : e.data === "$!" ? t.lanes = 8 : t.lanes = 1073741824, null) : (a = r.children, e = r.fallback, i ? (r = t.mode, i = t.child, a = { mode: "hidden", children: a }, (r & 1) === 0 && i !== null ? (i.childLanes = 0, i.pendingProps = a) : i = ji(a, r, 0, null), e = Qn(e, r, n, null), i.return = t, e.return = t, i.sibling = e, t.child = i, t.child.memoizedState = Go(n), t.memoizedState = Qo, e) : Ko(t, a));
    if (l = e.memoizedState, l !== null && (c = l.dehydrated, c !== null)) return Qd(e, t, a, r, c, l, n);
    if (i) {
      i = r.fallback, a = t.mode, l = e.child, c = l.sibling;
      var f = { mode: "hidden", children: r.children };
      return (a & 1) === 0 && t.child !== l ? (r = t.child, r.childLanes = 0, r.pendingProps = f, t.deletions = null) : (r = Nn(l, f), r.subtreeFlags = l.subtreeFlags & 14680064), c !== null ? i = Nn(c, i) : (i = Qn(i, a, n, null), i.flags |= 2), i.return = t, r.return = t, r.sibling = i, t.child = r, r = i, i = t.child, a = e.child.memoizedState, a = a === null ? Go(n) : { baseLanes: a.baseLanes | n, cachePool: null, transitions: a.transitions }, i.memoizedState = a, i.childLanes = e.childLanes & ~n, t.memoizedState = Qo, r;
    }
    return i = e.child, e = i.sibling, r = Nn(i, { mode: "visible", children: r.children }), (t.mode & 1) === 0 && (r.lanes = n), r.return = t, r.sibling = null, e !== null && (n = t.deletions, n === null ? (t.deletions = [e], t.flags |= 16) : n.push(e)), t.child = r, t.memoizedState = null, r;
  }
  function Ko(e, t) {
    return t = ji({ mode: "visible", children: t }, e.mode, 0, null), t.return = e, e.child = t;
  }
  function fi(e, t, n, r) {
    return r !== null && ko(r), gr(t, e.child, null, n), e = Ko(t, t.pendingProps.children), e.flags |= 2, t.memoizedState = null, e;
  }
  function Qd(e, t, n, r, l, i, a) {
    if (n)
      return t.flags & 256 ? (t.flags &= -257, r = Ho(Error(u(422))), fi(e, t, a, r)) : t.memoizedState !== null ? (t.child = e.child, t.flags |= 128, null) : (i = r.fallback, l = t.mode, r = ji({ mode: "visible", children: r.children }, l, 0, null), i = Qn(i, l, a, null), i.flags |= 2, r.return = t, i.return = t, r.sibling = i, t.child = r, (t.mode & 1) !== 0 && gr(t, e.child, null, a), t.child.memoizedState = Go(a), t.memoizedState = Qo, i);
    if ((t.mode & 1) === 0) return fi(e, t, a, null);
    if (l.data === "$!") {
      if (r = l.nextSibling && l.nextSibling.dataset, r) var c = r.dgst;
      return r = c, i = Error(u(419)), r = Ho(i, r, void 0), fi(e, t, a, r);
    }
    if (c = (a & e.childLanes) !== 0, st || c) {
      if (r = Ge, r !== null) {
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
        l = (l & (r.suspendedLanes | a)) !== 0 ? 0 : l, l !== 0 && l !== i.retryLane && (i.retryLane = l, qt(e, l), Lt(r, e, l, -1));
      }
      return ca(), r = Ho(Error(u(421))), fi(e, t, a, r);
    }
    return l.data === "$?" ? (t.flags |= 128, t.child = e.child, t = of.bind(null, e), l._reactRetry = t, null) : (e = i.treeContext, vt = pn(l.nextSibling), gt = t, Re = !0, _t = null, e !== null && (St[bt++] = Xt, St[bt++] = Yt, St[bt++] = $n, Xt = e.id, Yt = e.overflow, $n = t), t = Ko(t, r.children), t.flags |= 4096, t);
  }
  function Eu(e, t, n) {
    e.lanes |= t;
    var r = e.alternate;
    r !== null && (r.lanes |= t), jo(e.return, t, n);
  }
  function Xo(e, t, n, r, l) {
    var i = e.memoizedState;
    i === null ? e.memoizedState = { isBackwards: t, rendering: null, renderingStartTime: 0, last: r, tail: n, tailMode: l } : (i.isBackwards = t, i.rendering = null, i.renderingStartTime = 0, i.last = r, i.tail = n, i.tailMode = l);
  }
  function zu(e, t, n) {
    var r = t.pendingProps, l = r.revealOrder, i = r.tail;
    if (nt(e, t, r.children, n), r = Le.current, (r & 2) !== 0) r = r & 1 | 2, t.flags |= 128;
    else {
      if (e !== null && (e.flags & 128) !== 0) e: for (e = t.child; e !== null; ) {
        if (e.tag === 13) e.memoizedState !== null && Eu(e, n, t);
        else if (e.tag === 19) Eu(e, n, t);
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
    if (_e(Le, r), (t.mode & 1) === 0) t.memoizedState = null;
    else switch (l) {
      case "forwards":
        for (n = t.child, l = null; n !== null; ) e = n.alternate, e !== null && ii(e) === null && (l = n), n = n.sibling;
        n = l, n === null ? (l = t.child, t.child = null) : (l = n.sibling, n.sibling = null), Xo(t, !1, l, n, i);
        break;
      case "backwards":
        for (n = null, l = t.child, t.child = null; l !== null; ) {
          if (e = l.alternate, e !== null && ii(e) === null) {
            t.child = l;
            break;
          }
          e = l.sibling, l.sibling = n, n = l, l = e;
        }
        Xo(t, !0, n, null, i);
        break;
      case "together":
        Xo(t, !1, null, null, void 0);
        break;
      default:
        t.memoizedState = null;
    }
    return t.child;
  }
  function pi(e, t) {
    (t.mode & 1) === 0 && e !== null && (e.alternate = null, t.alternate = null, t.flags |= 2);
  }
  function Jt(e, t, n) {
    if (e !== null && (t.dependencies = e.dependencies), Hn |= t.lanes, (n & t.childLanes) === 0) return null;
    if (e !== null && t.child !== e.child) throw Error(u(153));
    if (t.child !== null) {
      for (e = t.child, n = Nn(e, e.pendingProps), t.child = n, n.return = t; e.sibling !== null; ) e = e.sibling, n = n.sibling = Nn(e, e.pendingProps), n.return = t;
      n.sibling = null;
    }
    return t.child;
  }
  function Gd(e, t, n) {
    switch (t.tag) {
      case 3:
        Nu(t), hr();
        break;
      case 5:
        Hs(t);
        break;
      case 1:
        at(t.type) && Xl(t);
        break;
      case 4:
        zo(t, t.stateNode.containerInfo);
        break;
      case 10:
        var r = t.type._context, l = t.memoizedProps.value;
        _e(ti, r._currentValue), r._currentValue = l;
        break;
      case 13:
        if (r = t.memoizedState, r !== null)
          return r.dehydrated !== null ? (_e(Le, Le.current & 1), t.flags |= 128, null) : (n & t.child.childLanes) !== 0 ? Cu(e, t, n) : (_e(Le, Le.current & 1), e = Jt(e, t, n), e !== null ? e.sibling : null);
        _e(Le, Le.current & 1);
        break;
      case 19:
        if (r = (n & t.childLanes) !== 0, (e.flags & 128) !== 0) {
          if (r) return zu(e, t, n);
          t.flags |= 128;
        }
        if (l = t.memoizedState, l !== null && (l.rendering = null, l.tail = null, l.lastEffect = null), _e(Le, Le.current), r) break;
        return null;
      case 22:
      case 23:
        return t.lanes = 0, ku(e, t, n);
    }
    return Jt(e, t, n);
  }
  var Tu, Yo, _u, Pu;
  Tu = function(e, t) {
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
  }, Yo = function() {
  }, _u = function(e, t, n, r) {
    var l = e.memoizedProps;
    if (l !== r) {
      e = t.stateNode, In(It.current);
      var i = null;
      switch (n) {
        case "input":
          l = Kn(e, l), r = Kn(e, r), i = [];
          break;
        case "select":
          l = w({}, l, { value: void 0 }), r = w({}, r, { value: void 0 }), i = [];
          break;
        case "textarea":
          l = wt(e, l), r = wt(e, r), i = [];
          break;
        default:
          typeof l.onClick != "function" && typeof r.onClick == "function" && (e.onclick = Ql);
      }
      $e(n, r);
      var a;
      n = null;
      for (x in l) if (!r.hasOwnProperty(x) && l.hasOwnProperty(x) && l[x] != null) if (x === "style") {
        var c = l[x];
        for (a in c) c.hasOwnProperty(a) && (n || (n = {}), n[a] = "");
      } else x !== "dangerouslySetInnerHTML" && x !== "children" && x !== "suppressContentEditableWarning" && x !== "suppressHydrationWarning" && x !== "autoFocus" && (C.hasOwnProperty(x) ? i || (i = []) : (i = i || []).push(x, null));
      for (x in r) {
        var f = r[x];
        if (c = l != null ? l[x] : void 0, r.hasOwnProperty(x) && f !== c && (f != null || c != null)) if (x === "style") if (c) {
          for (a in c) !c.hasOwnProperty(a) || f && f.hasOwnProperty(a) || (n || (n = {}), n[a] = "");
          for (a in f) f.hasOwnProperty(a) && c[a] !== f[a] && (n || (n = {}), n[a] = f[a]);
        } else n || (i || (i = []), i.push(
          x,
          n
        )), n = f;
        else x === "dangerouslySetInnerHTML" ? (f = f ? f.__html : void 0, c = c ? c.__html : void 0, f != null && c !== f && (i = i || []).push(x, f)) : x === "children" ? typeof f != "string" && typeof f != "number" || (i = i || []).push(x, "" + f) : x !== "suppressContentEditableWarning" && x !== "suppressHydrationWarning" && (C.hasOwnProperty(x) ? (f != null && x === "onScroll" && Pe("scroll", e), i || c === f || (i = [])) : (i = i || []).push(x, f));
      }
      n && (i = i || []).push("style", n);
      var x = i;
      (t.updateQueue = x) && (t.flags |= 4);
    }
  }, Pu = function(e, t, n, r) {
    n !== r && (t.flags |= 4);
  };
  function ul(e, t) {
    if (!Re) switch (e.tailMode) {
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
  function et(e) {
    var t = e.alternate !== null && e.alternate.child === e.child, n = 0, r = 0;
    if (t) for (var l = e.child; l !== null; ) n |= l.lanes | l.childLanes, r |= l.subtreeFlags & 14680064, r |= l.flags & 14680064, l.return = e, l = l.sibling;
    else for (l = e.child; l !== null; ) n |= l.lanes | l.childLanes, r |= l.subtreeFlags, r |= l.flags, l.return = e, l = l.sibling;
    return e.subtreeFlags |= r, e.childLanes = n, t;
  }
  function Kd(e, t, n) {
    var r = t.pendingProps;
    switch (xo(t), t.tag) {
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
        return et(t), null;
      case 1:
        return at(t.type) && Kl(), et(t), null;
      case 3:
        return r = t.stateNode, yr(), Me(ot), Me(Ze), Po(), r.pendingContext && (r.context = r.pendingContext, r.pendingContext = null), (e === null || e.child === null) && (Jl(t) ? t.flags |= 4 : e === null || e.memoizedState.isDehydrated && (t.flags & 256) === 0 || (t.flags |= 1024, _t !== null && (aa(_t), _t = null))), Yo(e, t), et(t), null;
      case 5:
        To(t);
        var l = In(ll.current);
        if (n = t.type, e !== null && t.stateNode != null) _u(e, t, n, r, l), e.ref !== t.ref && (t.flags |= 512, t.flags |= 2097152);
        else {
          if (!r) {
            if (t.stateNode === null) throw Error(u(166));
            return et(t), null;
          }
          if (e = In(It.current), Jl(t)) {
            r = t.stateNode, n = t.type;
            var i = t.memoizedProps;
            switch (r[Ft] = t, r[Jr] = i, e = (t.mode & 1) !== 0, n) {
              case "dialog":
                Pe("cancel", r), Pe("close", r);
                break;
              case "iframe":
              case "object":
              case "embed":
                Pe("load", r);
                break;
              case "video":
              case "audio":
                for (l = 0; l < Yr.length; l++) Pe(Yr[l], r);
                break;
              case "source":
                Pe("error", r);
                break;
              case "img":
              case "image":
              case "link":
                Pe(
                  "error",
                  r
                ), Pe("load", r);
                break;
              case "details":
                Pe("toggle", r);
                break;
              case "input":
                Er(r, i), Pe("invalid", r);
                break;
              case "select":
                r._wrapperState = { wasMultiple: !!i.multiple }, Pe("invalid", r);
                break;
              case "textarea":
                _n(r, i), Pe("invalid", r);
            }
            $e(n, i), l = null;
            for (var a in i) if (i.hasOwnProperty(a)) {
              var c = i[a];
              a === "children" ? typeof c == "string" ? r.textContent !== c && (i.suppressHydrationWarning !== !0 && Wl(r.textContent, c, e), l = ["children", c]) : typeof c == "number" && r.textContent !== "" + c && (i.suppressHydrationWarning !== !0 && Wl(
                r.textContent,
                c,
                e
              ), l = ["children", "" + c]) : C.hasOwnProperty(a) && c != null && a === "onScroll" && Pe("scroll", r);
            }
            switch (n) {
              case "input":
                lt(r), Tr(r, i, !0);
                break;
              case "textarea":
                lt(r), it(r);
                break;
              case "select":
              case "option":
                break;
              default:
                typeof i.onClick == "function" && (r.onclick = Ql);
            }
            r = l, t.updateQueue = r, r !== null && (t.flags |= 4);
          } else {
            a = l.nodeType === 9 ? l : l.ownerDocument, e === "http://www.w3.org/1999/xhtml" && (e = _r(n)), e === "http://www.w3.org/1999/xhtml" ? n === "script" ? (e = a.createElement("div"), e.innerHTML = "<script><\/script>", e = e.removeChild(e.firstChild)) : typeof r.is == "string" ? e = a.createElement(n, { is: r.is }) : (e = a.createElement(n), n === "select" && (a = e, r.multiple ? a.multiple = !0 : r.size && (a.size = r.size))) : e = a.createElementNS(e, n), e[Ft] = t, e[Jr] = r, Tu(e, t, !1, !1), t.stateNode = e;
            e: {
              switch (a = qn(n, r), n) {
                case "dialog":
                  Pe("cancel", e), Pe("close", e), l = r;
                  break;
                case "iframe":
                case "object":
                case "embed":
                  Pe("load", e), l = r;
                  break;
                case "video":
                case "audio":
                  for (l = 0; l < Yr.length; l++) Pe(Yr[l], e);
                  l = r;
                  break;
                case "source":
                  Pe("error", e), l = r;
                  break;
                case "img":
                case "image":
                case "link":
                  Pe(
                    "error",
                    e
                  ), Pe("load", e), l = r;
                  break;
                case "details":
                  Pe("toggle", e), l = r;
                  break;
                case "input":
                  Er(e, r), l = Kn(e, r), Pe("invalid", e);
                  break;
                case "option":
                  l = r;
                  break;
                case "select":
                  e._wrapperState = { wasMultiple: !!r.multiple }, l = w({}, r, { value: void 0 }), Pe("invalid", e);
                  break;
                case "textarea":
                  _n(e, r), l = wt(e, r), Pe("invalid", e);
                  break;
                default:
                  l = r;
              }
              $e(n, l), c = l;
              for (i in c) if (c.hasOwnProperty(i)) {
                var f = c[i];
                i === "style" ? Mn(e, f) : i === "dangerouslySetInnerHTML" ? (f = f ? f.__html : void 0, f != null && Dt(e, f)) : i === "children" ? typeof f == "string" ? (n !== "textarea" || f !== "") && ft(e, f) : typeof f == "number" && ft(e, "" + f) : i !== "suppressContentEditableWarning" && i !== "suppressHydrationWarning" && i !== "autoFocus" && (C.hasOwnProperty(i) ? f != null && i === "onScroll" && Pe("scroll", e) : f != null && ve(e, i, f, a));
              }
              switch (n) {
                case "input":
                  lt(e), Tr(e, r, !1);
                  break;
                case "textarea":
                  lt(e), it(e);
                  break;
                case "option":
                  r.value != null && e.setAttribute("value", "" + ae(r.value));
                  break;
                case "select":
                  e.multiple = !!r.multiple, i = r.value, i != null ? Vt(e, !!r.multiple, i, !1) : r.defaultValue != null && Vt(
                    e,
                    !!r.multiple,
                    r.defaultValue,
                    !0
                  );
                  break;
                default:
                  typeof l.onClick == "function" && (e.onclick = Ql);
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
        return et(t), null;
      case 6:
        if (e && t.stateNode != null) Pu(e, t, e.memoizedProps, r);
        else {
          if (typeof r != "string" && t.stateNode === null) throw Error(u(166));
          if (n = In(ll.current), In(It.current), Jl(t)) {
            if (r = t.stateNode, n = t.memoizedProps, r[Ft] = t, (i = r.nodeValue !== n) && (e = gt, e !== null)) switch (e.tag) {
              case 3:
                Wl(r.nodeValue, n, (e.mode & 1) !== 0);
                break;
              case 5:
                e.memoizedProps.suppressHydrationWarning !== !0 && Wl(r.nodeValue, n, (e.mode & 1) !== 0);
            }
            i && (t.flags |= 4);
          } else r = (n.nodeType === 9 ? n : n.ownerDocument).createTextNode(r), r[Ft] = t, t.stateNode = r;
        }
        return et(t), null;
      case 13:
        if (Me(Le), r = t.memoizedState, e === null || e.memoizedState !== null && e.memoizedState.dehydrated !== null) {
          if (Re && vt !== null && (t.mode & 1) !== 0 && (t.flags & 128) === 0) Ls(), hr(), t.flags |= 98560, i = !1;
          else if (i = Jl(t), r !== null && r.dehydrated !== null) {
            if (e === null) {
              if (!i) throw Error(u(318));
              if (i = t.memoizedState, i = i !== null ? i.dehydrated : null, !i) throw Error(u(317));
              i[Ft] = t;
            } else hr(), (t.flags & 128) === 0 && (t.memoizedState = null), t.flags |= 4;
            et(t), i = !1;
          } else _t !== null && (aa(_t), _t = null), i = !0;
          if (!i) return t.flags & 65536 ? t : null;
        }
        return (t.flags & 128) !== 0 ? (t.lanes = n, t) : (r = r !== null, r !== (e !== null && e.memoizedState !== null) && r && (t.child.flags |= 8192, (t.mode & 1) !== 0 && (e === null || (Le.current & 1) !== 0 ? Ve === 0 && (Ve = 3) : ca())), t.updateQueue !== null && (t.flags |= 4), et(t), null);
      case 4:
        return yr(), Yo(e, t), e === null && qr(t.stateNode.containerInfo), et(t), null;
      case 10:
        return No(t.type._context), et(t), null;
      case 17:
        return at(t.type) && Kl(), et(t), null;
      case 19:
        if (Me(Le), i = t.memoizedState, i === null) return et(t), null;
        if (r = (t.flags & 128) !== 0, a = i.rendering, a === null) if (r) ul(i, !1);
        else {
          if (Ve !== 0 || e !== null && (e.flags & 128) !== 0) for (e = t.child; e !== null; ) {
            if (a = ii(e), a !== null) {
              for (t.flags |= 128, ul(i, !1), r = a.updateQueue, r !== null && (t.updateQueue = r, t.flags |= 4), t.subtreeFlags = 0, r = n, n = t.child; n !== null; ) i = n, e = r, i.flags &= 14680066, a = i.alternate, a === null ? (i.childLanes = 0, i.lanes = e, i.child = null, i.subtreeFlags = 0, i.memoizedProps = null, i.memoizedState = null, i.updateQueue = null, i.dependencies = null, i.stateNode = null) : (i.childLanes = a.childLanes, i.lanes = a.lanes, i.child = a.child, i.subtreeFlags = 0, i.deletions = null, i.memoizedProps = a.memoizedProps, i.memoizedState = a.memoizedState, i.updateQueue = a.updateQueue, i.type = a.type, e = a.dependencies, i.dependencies = e === null ? null : { lanes: e.lanes, firstContext: e.firstContext }), n = n.sibling;
              return _e(Le, Le.current & 1 | 2), t.child;
            }
            e = e.sibling;
          }
          i.tail !== null && Ae() > br && (t.flags |= 128, r = !0, ul(i, !1), t.lanes = 4194304);
        }
        else {
          if (!r) if (e = ii(a), e !== null) {
            if (t.flags |= 128, r = !0, n = e.updateQueue, n !== null && (t.updateQueue = n, t.flags |= 4), ul(i, !0), i.tail === null && i.tailMode === "hidden" && !a.alternate && !Re) return et(t), null;
          } else 2 * Ae() - i.renderingStartTime > br && n !== 1073741824 && (t.flags |= 128, r = !0, ul(i, !1), t.lanes = 4194304);
          i.isBackwards ? (a.sibling = t.child, t.child = a) : (n = i.last, n !== null ? n.sibling = a : t.child = a, i.last = a);
        }
        return i.tail !== null ? (t = i.tail, i.rendering = t, i.tail = t.sibling, i.renderingStartTime = Ae(), t.sibling = null, n = Le.current, _e(Le, r ? n & 1 | 2 : n & 1), t) : (et(t), null);
      case 22:
      case 23:
        return ua(), r = t.memoizedState !== null, e !== null && e.memoizedState !== null !== r && (t.flags |= 8192), r && (t.mode & 1) !== 0 ? (xt & 1073741824) !== 0 && (et(t), t.subtreeFlags & 6 && (t.flags |= 8192)) : et(t), null;
      case 24:
        return null;
      case 25:
        return null;
    }
    throw Error(u(156, t.tag));
  }
  function Xd(e, t) {
    switch (xo(t), t.tag) {
      case 1:
        return at(t.type) && Kl(), e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
      case 3:
        return yr(), Me(ot), Me(Ze), Po(), e = t.flags, (e & 65536) !== 0 && (e & 128) === 0 ? (t.flags = e & -65537 | 128, t) : null;
      case 5:
        return To(t), null;
      case 13:
        if (Me(Le), e = t.memoizedState, e !== null && e.dehydrated !== null) {
          if (t.alternate === null) throw Error(u(340));
          hr();
        }
        return e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
      case 19:
        return Me(Le), null;
      case 4:
        return yr(), null;
      case 10:
        return No(t.type._context), null;
      case 22:
      case 23:
        return ua(), null;
      case 24:
        return null;
      default:
        return null;
    }
  }
  var mi = !1, tt = !1, Yd = typeof WeakSet == "function" ? WeakSet : Set, I = null;
  function kr(e, t) {
    var n = e.ref;
    if (n !== null) if (typeof n == "function") try {
      n(null);
    } catch (r) {
      Oe(e, t, r);
    }
    else n.current = null;
  }
  function qo(e, t, n) {
    try {
      n();
    } catch (r) {
      Oe(e, t, r);
    }
  }
  var Mu = !1;
  function qd(e, t) {
    if (so = Ll, e = cs(), eo(e)) {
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
          var a = 0, c = -1, f = -1, x = 0, j = 0, E = e, N = null;
          t: for (; ; ) {
            for (var F; E !== n || l !== 0 && E.nodeType !== 3 || (c = a + l), E !== i || r !== 0 && E.nodeType !== 3 || (f = a + r), E.nodeType === 3 && (a += E.nodeValue.length), (F = E.firstChild) !== null; )
              N = E, E = F;
            for (; ; ) {
              if (E === e) break t;
              if (N === n && ++x === l && (c = a), N === i && ++j === r && (f = a), (F = E.nextSibling) !== null) break;
              E = N, N = E.parentNode;
            }
            E = F;
          }
          n = c === -1 || f === -1 ? null : { start: c, end: f };
        } else n = null;
      }
      n = n || { start: 0, end: 0 };
    } else n = null;
    for (uo = { focusedElem: e, selectionRange: n }, Ll = !1, I = t; I !== null; ) if (t = I, e = t.child, (t.subtreeFlags & 1028) !== 0 && e !== null) e.return = t, I = e;
    else for (; I !== null; ) {
      t = I;
      try {
        var B = t.alternate;
        if ((t.flags & 1024) !== 0) switch (t.tag) {
          case 0:
          case 11:
          case 15:
            break;
          case 1:
            if (B !== null) {
              var G = B.memoizedProps, Fe = B.memoizedState, g = t.stateNode, m = g.getSnapshotBeforeUpdate(t.elementType === t.type ? G : Pt(t.type, G), Fe);
              g.__reactInternalSnapshotBeforeUpdate = m;
            }
            break;
          case 3:
            var v = t.stateNode.containerInfo;
            v.nodeType === 1 ? v.textContent = "" : v.nodeType === 9 && v.documentElement && v.removeChild(v.documentElement);
            break;
          case 5:
          case 6:
          case 4:
          case 17:
            break;
          default:
            throw Error(u(163));
        }
      } catch (T) {
        Oe(t, t.return, T);
      }
      if (e = t.sibling, e !== null) {
        e.return = t.return, I = e;
        break;
      }
      I = t.return;
    }
    return B = Mu, Mu = !1, B;
  }
  function cl(e, t, n) {
    var r = t.updateQueue;
    if (r = r !== null ? r.lastEffect : null, r !== null) {
      var l = r = r.next;
      do {
        if ((l.tag & e) === e) {
          var i = l.destroy;
          l.destroy = void 0, i !== void 0 && qo(t, n, i);
        }
        l = l.next;
      } while (l !== r);
    }
  }
  function hi(e, t) {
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
  function Zo(e) {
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
  function Ru(e) {
    var t = e.alternate;
    t !== null && (e.alternate = null, Ru(t)), e.child = null, e.deletions = null, e.sibling = null, e.tag === 5 && (t = e.stateNode, t !== null && (delete t[Ft], delete t[Jr], delete t[mo], delete t[Rd], delete t[Ld])), e.stateNode = null, e.return = null, e.dependencies = null, e.memoizedProps = null, e.memoizedState = null, e.pendingProps = null, e.stateNode = null, e.updateQueue = null;
  }
  function Lu(e) {
    return e.tag === 5 || e.tag === 3 || e.tag === 4;
  }
  function Du(e) {
    e: for (; ; ) {
      for (; e.sibling === null; ) {
        if (e.return === null || Lu(e.return)) return null;
        e = e.return;
      }
      for (e.sibling.return = e.return, e = e.sibling; e.tag !== 5 && e.tag !== 6 && e.tag !== 18; ) {
        if (e.flags & 2 || e.child === null || e.tag === 4) continue e;
        e.child.return = e, e = e.child;
      }
      if (!(e.flags & 2)) return e.stateNode;
    }
  }
  function Jo(e, t, n) {
    var r = e.tag;
    if (r === 5 || r === 6) e = e.stateNode, t ? n.nodeType === 8 ? n.parentNode.insertBefore(e, t) : n.insertBefore(e, t) : (n.nodeType === 8 ? (t = n.parentNode, t.insertBefore(e, n)) : (t = n, t.appendChild(e)), n = n._reactRootContainer, n != null || t.onclick !== null || (t.onclick = Ql));
    else if (r !== 4 && (e = e.child, e !== null)) for (Jo(e, t, n), e = e.sibling; e !== null; ) Jo(e, t, n), e = e.sibling;
  }
  function ea(e, t, n) {
    var r = e.tag;
    if (r === 5 || r === 6) e = e.stateNode, t ? n.insertBefore(e, t) : n.appendChild(e);
    else if (r !== 4 && (e = e.child, e !== null)) for (ea(e, t, n), e = e.sibling; e !== null; ) ea(e, t, n), e = e.sibling;
  }
  var Ye = null, Mt = !1;
  function yn(e, t, n) {
    for (n = n.child; n !== null; ) Ou(e, t, n), n = n.sibling;
  }
  function Ou(e, t, n) {
    if (At && typeof At.onCommitFiberUnmount == "function") try {
      At.onCommitFiberUnmount(zl, n);
    } catch {
    }
    switch (n.tag) {
      case 5:
        tt || kr(n, t);
      case 6:
        var r = Ye, l = Mt;
        Ye = null, yn(e, t, n), Ye = r, Mt = l, Ye !== null && (Mt ? (e = Ye, n = n.stateNode, e.nodeType === 8 ? e.parentNode.removeChild(n) : e.removeChild(n)) : Ye.removeChild(n.stateNode));
        break;
      case 18:
        Ye !== null && (Mt ? (e = Ye, n = n.stateNode, e.nodeType === 8 ? po(e.parentNode, n) : e.nodeType === 1 && po(e, n), Hr(e)) : po(Ye, n.stateNode));
        break;
      case 4:
        r = Ye, l = Mt, Ye = n.stateNode.containerInfo, Mt = !0, yn(e, t, n), Ye = r, Mt = l;
        break;
      case 0:
      case 11:
      case 14:
      case 15:
        if (!tt && (r = n.updateQueue, r !== null && (r = r.lastEffect, r !== null))) {
          l = r = r.next;
          do {
            var i = l, a = i.destroy;
            i = i.tag, a !== void 0 && ((i & 2) !== 0 || (i & 4) !== 0) && qo(n, t, a), l = l.next;
          } while (l !== r);
        }
        yn(e, t, n);
        break;
      case 1:
        if (!tt && (kr(n, t), r = n.stateNode, typeof r.componentWillUnmount == "function")) try {
          r.props = n.memoizedProps, r.state = n.memoizedState, r.componentWillUnmount();
        } catch (c) {
          Oe(n, t, c);
        }
        yn(e, t, n);
        break;
      case 21:
        yn(e, t, n);
        break;
      case 22:
        n.mode & 1 ? (tt = (r = tt) || n.memoizedState !== null, yn(e, t, n), tt = r) : yn(e, t, n);
        break;
      default:
        yn(e, t, n);
    }
  }
  function $u(e) {
    var t = e.updateQueue;
    if (t !== null) {
      e.updateQueue = null;
      var n = e.stateNode;
      n === null && (n = e.stateNode = new Yd()), t.forEach(function(r) {
        var l = af.bind(null, e, r);
        n.has(r) || (n.add(r), r.then(l, l));
      });
    }
  }
  function Rt(e, t) {
    var n = t.deletions;
    if (n !== null) for (var r = 0; r < n.length; r++) {
      var l = n[r];
      try {
        var i = e, a = t, c = a;
        e: for (; c !== null; ) {
          switch (c.tag) {
            case 5:
              Ye = c.stateNode, Mt = !1;
              break e;
            case 3:
              Ye = c.stateNode.containerInfo, Mt = !0;
              break e;
            case 4:
              Ye = c.stateNode.containerInfo, Mt = !0;
              break e;
          }
          c = c.return;
        }
        if (Ye === null) throw Error(u(160));
        Ou(i, a, l), Ye = null, Mt = !1;
        var f = l.alternate;
        f !== null && (f.return = null), l.return = null;
      } catch (x) {
        Oe(l, t, x);
      }
    }
    if (t.subtreeFlags & 12854) for (t = t.child; t !== null; ) Au(t, e), t = t.sibling;
  }
  function Au(e, t) {
    var n = e.alternate, r = e.flags;
    switch (e.tag) {
      case 0:
      case 11:
      case 14:
      case 15:
        if (Rt(t, e), Ht(e), r & 4) {
          try {
            cl(3, e, e.return), hi(3, e);
          } catch (G) {
            Oe(e, e.return, G);
          }
          try {
            cl(5, e, e.return);
          } catch (G) {
            Oe(e, e.return, G);
          }
        }
        break;
      case 1:
        Rt(t, e), Ht(e), r & 512 && n !== null && kr(n, n.return);
        break;
      case 5:
        if (Rt(t, e), Ht(e), r & 512 && n !== null && kr(n, n.return), e.flags & 32) {
          var l = e.stateNode;
          try {
            ft(l, "");
          } catch (G) {
            Oe(e, e.return, G);
          }
        }
        if (r & 4 && (l = e.stateNode, l != null)) {
          var i = e.memoizedProps, a = n !== null ? n.memoizedProps : i, c = e.type, f = e.updateQueue;
          if (e.updateQueue = null, f !== null) try {
            c === "input" && i.type === "radio" && i.name != null && zr(l, i), qn(c, a);
            var x = qn(c, i);
            for (a = 0; a < f.length; a += 2) {
              var j = f[a], E = f[a + 1];
              j === "style" ? Mn(l, E) : j === "dangerouslySetInnerHTML" ? Dt(l, E) : j === "children" ? ft(l, E) : ve(l, j, E, x);
            }
            switch (c) {
              case "input":
                Xn(l, i);
                break;
              case "textarea":
                kt(l, i);
                break;
              case "select":
                var N = l._wrapperState.wasMultiple;
                l._wrapperState.wasMultiple = !!i.multiple;
                var F = i.value;
                F != null ? Vt(l, !!i.multiple, F, !1) : N !== !!i.multiple && (i.defaultValue != null ? Vt(
                  l,
                  !!i.multiple,
                  i.defaultValue,
                  !0
                ) : Vt(l, !!i.multiple, i.multiple ? [] : "", !1));
            }
            l[Jr] = i;
          } catch (G) {
            Oe(e, e.return, G);
          }
        }
        break;
      case 6:
        if (Rt(t, e), Ht(e), r & 4) {
          if (e.stateNode === null) throw Error(u(162));
          l = e.stateNode, i = e.memoizedProps;
          try {
            l.nodeValue = i;
          } catch (G) {
            Oe(e, e.return, G);
          }
        }
        break;
      case 3:
        if (Rt(t, e), Ht(e), r & 4 && n !== null && n.memoizedState.isDehydrated) try {
          Hr(t.containerInfo);
        } catch (G) {
          Oe(e, e.return, G);
        }
        break;
      case 4:
        Rt(t, e), Ht(e);
        break;
      case 13:
        Rt(t, e), Ht(e), l = e.child, l.flags & 8192 && (i = l.memoizedState !== null, l.stateNode.isHidden = i, !i || l.alternate !== null && l.alternate.memoizedState !== null || (ra = Ae())), r & 4 && $u(e);
        break;
      case 22:
        if (j = n !== null && n.memoizedState !== null, e.mode & 1 ? (tt = (x = tt) || j, Rt(t, e), tt = x) : Rt(t, e), Ht(e), r & 8192) {
          if (x = e.memoizedState !== null, (e.stateNode.isHidden = x) && !j && (e.mode & 1) !== 0) for (I = e, j = e.child; j !== null; ) {
            for (E = I = j; I !== null; ) {
              switch (N = I, F = N.child, N.tag) {
                case 0:
                case 11:
                case 14:
                case 15:
                  cl(4, N, N.return);
                  break;
                case 1:
                  kr(N, N.return);
                  var B = N.stateNode;
                  if (typeof B.componentWillUnmount == "function") {
                    r = N, n = N.return;
                    try {
                      t = r, B.props = t.memoizedProps, B.state = t.memoizedState, B.componentWillUnmount();
                    } catch (G) {
                      Oe(r, n, G);
                    }
                  }
                  break;
                case 5:
                  kr(N, N.return);
                  break;
                case 22:
                  if (N.memoizedState !== null) {
                    Uu(E);
                    continue;
                  }
              }
              F !== null ? (F.return = N, I = F) : Uu(E);
            }
            j = j.sibling;
          }
          e: for (j = null, E = e; ; ) {
            if (E.tag === 5) {
              if (j === null) {
                j = E;
                try {
                  l = E.stateNode, x ? (i = l.style, typeof i.setProperty == "function" ? i.setProperty("display", "none", "important") : i.display = "none") : (c = E.stateNode, f = E.memoizedProps.style, a = f != null && f.hasOwnProperty("display") ? f.display : null, c.style.display = pt("display", a));
                } catch (G) {
                  Oe(e, e.return, G);
                }
              }
            } else if (E.tag === 6) {
              if (j === null) try {
                E.stateNode.nodeValue = x ? "" : E.memoizedProps;
              } catch (G) {
                Oe(e, e.return, G);
              }
            } else if ((E.tag !== 22 && E.tag !== 23 || E.memoizedState === null || E === e) && E.child !== null) {
              E.child.return = E, E = E.child;
              continue;
            }
            if (E === e) break e;
            for (; E.sibling === null; ) {
              if (E.return === null || E.return === e) break e;
              j === E && (j = null), E = E.return;
            }
            j === E && (j = null), E.sibling.return = E.return, E = E.sibling;
          }
        }
        break;
      case 19:
        Rt(t, e), Ht(e), r & 4 && $u(e);
        break;
      case 21:
        break;
      default:
        Rt(
          t,
          e
        ), Ht(e);
    }
  }
  function Ht(e) {
    var t = e.flags;
    if (t & 2) {
      try {
        e: {
          for (var n = e.return; n !== null; ) {
            if (Lu(n)) {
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
            r.flags & 32 && (ft(l, ""), r.flags &= -33);
            var i = Du(e);
            ea(e, i, l);
            break;
          case 3:
          case 4:
            var a = r.stateNode.containerInfo, c = Du(e);
            Jo(e, c, a);
            break;
          default:
            throw Error(u(161));
        }
      } catch (f) {
        Oe(e, e.return, f);
      }
      e.flags &= -3;
    }
    t & 4096 && (e.flags &= -4097);
  }
  function Zd(e, t, n) {
    I = e, Fu(e);
  }
  function Fu(e, t, n) {
    for (var r = (e.mode & 1) !== 0; I !== null; ) {
      var l = I, i = l.child;
      if (l.tag === 22 && r) {
        var a = l.memoizedState !== null || mi;
        if (!a) {
          var c = l.alternate, f = c !== null && c.memoizedState !== null || tt;
          c = mi;
          var x = tt;
          if (mi = a, (tt = f) && !x) for (I = l; I !== null; ) a = I, f = a.child, a.tag === 22 && a.memoizedState !== null ? Hu(l) : f !== null ? (f.return = a, I = f) : Hu(l);
          for (; i !== null; ) I = i, Fu(i), i = i.sibling;
          I = l, mi = c, tt = x;
        }
        Iu(e);
      } else (l.subtreeFlags & 8772) !== 0 && i !== null ? (i.return = l, I = i) : Iu(e);
    }
  }
  function Iu(e) {
    for (; I !== null; ) {
      var t = I;
      if ((t.flags & 8772) !== 0) {
        var n = t.alternate;
        try {
          if ((t.flags & 8772) !== 0) switch (t.tag) {
            case 0:
            case 11:
            case 15:
              tt || hi(5, t);
              break;
            case 1:
              var r = t.stateNode;
              if (t.flags & 4 && !tt) if (n === null) r.componentDidMount();
              else {
                var l = t.elementType === t.type ? n.memoizedProps : Pt(t.type, n.memoizedProps);
                r.componentDidUpdate(l, n.memoizedState, r.__reactInternalSnapshotBeforeUpdate);
              }
              var i = t.updateQueue;
              i !== null && Us(t, i, r);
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
                Us(t, a, n);
              }
              break;
            case 5:
              var c = t.stateNode;
              if (n === null && t.flags & 4) {
                n = c;
                var f = t.memoizedProps;
                switch (t.type) {
                  case "button":
                  case "input":
                  case "select":
                  case "textarea":
                    f.autoFocus && n.focus();
                    break;
                  case "img":
                    f.src && (n.src = f.src);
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
                var x = t.alternate;
                if (x !== null) {
                  var j = x.memoizedState;
                  if (j !== null) {
                    var E = j.dehydrated;
                    E !== null && Hr(E);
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
          tt || t.flags & 512 && Zo(t);
        } catch (N) {
          Oe(t, t.return, N);
        }
      }
      if (t === e) {
        I = null;
        break;
      }
      if (n = t.sibling, n !== null) {
        n.return = t.return, I = n;
        break;
      }
      I = t.return;
    }
  }
  function Uu(e) {
    for (; I !== null; ) {
      var t = I;
      if (t === e) {
        I = null;
        break;
      }
      var n = t.sibling;
      if (n !== null) {
        n.return = t.return, I = n;
        break;
      }
      I = t.return;
    }
  }
  function Hu(e) {
    for (; I !== null; ) {
      var t = I;
      try {
        switch (t.tag) {
          case 0:
          case 11:
          case 15:
            var n = t.return;
            try {
              hi(4, t);
            } catch (f) {
              Oe(t, n, f);
            }
            break;
          case 1:
            var r = t.stateNode;
            if (typeof r.componentDidMount == "function") {
              var l = t.return;
              try {
                r.componentDidMount();
              } catch (f) {
                Oe(t, l, f);
              }
            }
            var i = t.return;
            try {
              Zo(t);
            } catch (f) {
              Oe(t, i, f);
            }
            break;
          case 5:
            var a = t.return;
            try {
              Zo(t);
            } catch (f) {
              Oe(t, a, f);
            }
        }
      } catch (f) {
        Oe(t, t.return, f);
      }
      if (t === e) {
        I = null;
        break;
      }
      var c = t.sibling;
      if (c !== null) {
        c.return = t.return, I = c;
        break;
      }
      I = t.return;
    }
  }
  var Jd = Math.ceil, gi = U.ReactCurrentDispatcher, ta = U.ReactCurrentOwner, Ct = U.ReactCurrentBatchConfig, ke = 0, Ge = null, Ue = null, qe = 0, xt = 0, Sr = mn(0), Ve = 0, dl = null, Hn = 0, vi = 0, na = 0, fl = null, ut = null, ra = 0, br = 1 / 0, en = null, xi = !1, la = null, wn = null, yi = !1, kn = null, wi = 0, pl = 0, ia = null, ki = -1, Si = 0;
  function rt() {
    return (ke & 6) !== 0 ? Ae() : ki !== -1 ? ki : ki = Ae();
  }
  function Sn(e) {
    return (e.mode & 1) === 0 ? 1 : (ke & 2) !== 0 && qe !== 0 ? qe & -qe : Od.transition !== null ? (Si === 0 && (Si = Da()), Si) : (e = Ee, e !== 0 || (e = window.event, e = e === void 0 ? 16 : Ba(e.type)), e);
  }
  function Lt(e, t, n, r) {
    if (50 < pl) throw pl = 0, ia = null, Error(u(185));
    $r(e, n, r), ((ke & 2) === 0 || e !== Ge) && (e === Ge && ((ke & 2) === 0 && (vi |= n), Ve === 4 && bn(e, qe)), ct(e, r), n === 1 && ke === 0 && (t.mode & 1) === 0 && (br = Ae() + 500, Yl && gn()));
  }
  function ct(e, t) {
    var n = e.callbackNode;
    Oc(e, t);
    var r = Pl(e, e === Ge ? qe : 0);
    if (r === 0) n !== null && Te(n), e.callbackNode = null, e.callbackPriority = 0;
    else if (t = r & -r, e.callbackPriority !== t) {
      if (n != null && Te(n), t === 1) e.tag === 0 ? Dd(Bu.bind(null, e)) : Ts(Bu.bind(null, e)), Pd(function() {
        (ke & 6) === 0 && gn();
      }), n = null;
      else {
        switch (Oa(r)) {
          case 1:
            n = $i;
            break;
          case 4:
            n = Ra;
            break;
          case 16:
            n = El;
            break;
          case 536870912:
            n = La;
            break;
          default:
            n = El;
        }
        n = Zu(n, Vu.bind(null, e));
      }
      e.callbackPriority = t, e.callbackNode = n;
    }
  }
  function Vu(e, t) {
    if (ki = -1, Si = 0, (ke & 6) !== 0) throw Error(u(327));
    var n = e.callbackNode;
    if (Nr() && e.callbackNode !== n) return null;
    var r = Pl(e, e === Ge ? qe : 0);
    if (r === 0) return null;
    if ((r & 30) !== 0 || (r & e.expiredLanes) !== 0 || t) t = bi(e, r);
    else {
      t = r;
      var l = ke;
      ke |= 2;
      var i = Qu();
      (Ge !== e || qe !== t) && (en = null, br = Ae() + 500, Bn(e, t));
      do
        try {
          nf();
          break;
        } catch (c) {
          Wu(e, c);
        }
      while (!0);
      bo(), gi.current = i, ke = l, Ue !== null ? t = 0 : (Ge = null, qe = 0, t = Ve);
    }
    if (t !== 0) {
      if (t === 2 && (l = Ai(e), l !== 0 && (r = l, t = oa(e, l))), t === 1) throw n = dl, Bn(e, 0), bn(e, r), ct(e, Ae()), n;
      if (t === 6) bn(e, r);
      else {
        if (l = e.current.alternate, (r & 30) === 0 && !ef(l) && (t = bi(e, r), t === 2 && (i = Ai(e), i !== 0 && (r = i, t = oa(e, i))), t === 1)) throw n = dl, Bn(e, 0), bn(e, r), ct(e, Ae()), n;
        switch (e.finishedWork = l, e.finishedLanes = r, t) {
          case 0:
          case 1:
            throw Error(u(345));
          case 2:
            Wn(e, ut, en);
            break;
          case 3:
            if (bn(e, r), (r & 130023424) === r && (t = ra + 500 - Ae(), 10 < t)) {
              if (Pl(e, 0) !== 0) break;
              if (l = e.suspendedLanes, (l & r) !== r) {
                rt(), e.pingedLanes |= e.suspendedLanes & l;
                break;
              }
              e.timeoutHandle = fo(Wn.bind(null, e, ut, en), t);
              break;
            }
            Wn(e, ut, en);
            break;
          case 4:
            if (bn(e, r), (r & 4194240) === r) break;
            for (t = e.eventTimes, l = -1; 0 < r; ) {
              var a = 31 - zt(r);
              i = 1 << a, a = t[a], a > l && (l = a), r &= ~i;
            }
            if (r = l, r = Ae() - r, r = (120 > r ? 120 : 480 > r ? 480 : 1080 > r ? 1080 : 1920 > r ? 1920 : 3e3 > r ? 3e3 : 4320 > r ? 4320 : 1960 * Jd(r / 1960)) - r, 10 < r) {
              e.timeoutHandle = fo(Wn.bind(null, e, ut, en), r);
              break;
            }
            Wn(e, ut, en);
            break;
          case 5:
            Wn(e, ut, en);
            break;
          default:
            throw Error(u(329));
        }
      }
    }
    return ct(e, Ae()), e.callbackNode === n ? Vu.bind(null, e) : null;
  }
  function oa(e, t) {
    var n = fl;
    return e.current.memoizedState.isDehydrated && (Bn(e, t).flags |= 256), e = bi(e, t), e !== 2 && (t = ut, ut = n, t !== null && aa(t)), e;
  }
  function aa(e) {
    ut === null ? ut = e : ut.push.apply(ut, e);
  }
  function ef(e) {
    for (var t = e; ; ) {
      if (t.flags & 16384) {
        var n = t.updateQueue;
        if (n !== null && (n = n.stores, n !== null)) for (var r = 0; r < n.length; r++) {
          var l = n[r], i = l.getSnapshot;
          l = l.value;
          try {
            if (!Tt(i(), l)) return !1;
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
  function bn(e, t) {
    for (t &= ~na, t &= ~vi, e.suspendedLanes |= t, e.pingedLanes &= ~t, e = e.expirationTimes; 0 < t; ) {
      var n = 31 - zt(t), r = 1 << n;
      e[n] = -1, t &= ~r;
    }
  }
  function Bu(e) {
    if ((ke & 6) !== 0) throw Error(u(327));
    Nr();
    var t = Pl(e, 0);
    if ((t & 1) === 0) return ct(e, Ae()), null;
    var n = bi(e, t);
    if (e.tag !== 0 && n === 2) {
      var r = Ai(e);
      r !== 0 && (t = r, n = oa(e, r));
    }
    if (n === 1) throw n = dl, Bn(e, 0), bn(e, t), ct(e, Ae()), n;
    if (n === 6) throw Error(u(345));
    return e.finishedWork = e.current.alternate, e.finishedLanes = t, Wn(e, ut, en), ct(e, Ae()), null;
  }
  function sa(e, t) {
    var n = ke;
    ke |= 1;
    try {
      return e(t);
    } finally {
      ke = n, ke === 0 && (br = Ae() + 500, Yl && gn());
    }
  }
  function Vn(e) {
    kn !== null && kn.tag === 0 && (ke & 6) === 0 && Nr();
    var t = ke;
    ke |= 1;
    var n = Ct.transition, r = Ee;
    try {
      if (Ct.transition = null, Ee = 1, e) return e();
    } finally {
      Ee = r, Ct.transition = n, ke = t, (ke & 6) === 0 && gn();
    }
  }
  function ua() {
    xt = Sr.current, Me(Sr);
  }
  function Bn(e, t) {
    e.finishedWork = null, e.finishedLanes = 0;
    var n = e.timeoutHandle;
    if (n !== -1 && (e.timeoutHandle = -1, _d(n)), Ue !== null) for (n = Ue.return; n !== null; ) {
      var r = n;
      switch (xo(r), r.tag) {
        case 1:
          r = r.type.childContextTypes, r != null && Kl();
          break;
        case 3:
          yr(), Me(ot), Me(Ze), Po();
          break;
        case 5:
          To(r);
          break;
        case 4:
          yr();
          break;
        case 13:
          Me(Le);
          break;
        case 19:
          Me(Le);
          break;
        case 10:
          No(r.type._context);
          break;
        case 22:
        case 23:
          ua();
      }
      n = n.return;
    }
    if (Ge = e, Ue = e = Nn(e.current, null), qe = xt = t, Ve = 0, dl = null, na = vi = Hn = 0, ut = fl = null, Fn !== null) {
      for (t = 0; t < Fn.length; t++) if (n = Fn[t], r = n.interleaved, r !== null) {
        n.interleaved = null;
        var l = r.next, i = n.pending;
        if (i !== null) {
          var a = i.next;
          i.next = l, r.next = a;
        }
        n.pending = r;
      }
      Fn = null;
    }
    return e;
  }
  function Wu(e, t) {
    do {
      var n = Ue;
      try {
        if (bo(), oi.current = ci, ai) {
          for (var r = De.memoizedState; r !== null; ) {
            var l = r.queue;
            l !== null && (l.pending = null), r = r.next;
          }
          ai = !1;
        }
        if (Un = 0, Qe = He = De = null, il = !1, ol = 0, ta.current = null, n === null || n.return === null) {
          Ve = 1, dl = t, Ue = null;
          break;
        }
        e: {
          var i = e, a = n.return, c = n, f = t;
          if (t = qe, c.flags |= 32768, f !== null && typeof f == "object" && typeof f.then == "function") {
            var x = f, j = c, E = j.tag;
            if ((j.mode & 1) === 0 && (E === 0 || E === 11 || E === 15)) {
              var N = j.alternate;
              N ? (j.updateQueue = N.updateQueue, j.memoizedState = N.memoizedState, j.lanes = N.lanes) : (j.updateQueue = null, j.memoizedState = null);
            }
            var F = gu(a);
            if (F !== null) {
              F.flags &= -257, vu(F, a, c, i, t), F.mode & 1 && hu(i, x, t), t = F, f = x;
              var B = t.updateQueue;
              if (B === null) {
                var G = /* @__PURE__ */ new Set();
                G.add(f), t.updateQueue = G;
              } else B.add(f);
              break e;
            } else {
              if ((t & 1) === 0) {
                hu(i, x, t), ca();
                break e;
              }
              f = Error(u(426));
            }
          } else if (Re && c.mode & 1) {
            var Fe = gu(a);
            if (Fe !== null) {
              (Fe.flags & 65536) === 0 && (Fe.flags |= 256), vu(Fe, a, c, i, t), ko(wr(f, c));
              break e;
            }
          }
          i = f = wr(f, c), Ve !== 4 && (Ve = 2), fl === null ? fl = [i] : fl.push(i), i = a;
          do {
            switch (i.tag) {
              case 3:
                i.flags |= 65536, t &= -t, i.lanes |= t;
                var g = pu(i, f, t);
                Is(i, g);
                break e;
              case 1:
                c = f;
                var m = i.type, v = i.stateNode;
                if ((i.flags & 128) === 0 && (typeof m.getDerivedStateFromError == "function" || v !== null && typeof v.componentDidCatch == "function" && (wn === null || !wn.has(v)))) {
                  i.flags |= 65536, t &= -t, i.lanes |= t;
                  var T = mu(i, c, t);
                  Is(i, T);
                  break e;
                }
            }
            i = i.return;
          } while (i !== null);
        }
        Ku(n);
      } catch (q) {
        t = q, Ue === n && n !== null && (Ue = n = n.return);
        continue;
      }
      break;
    } while (!0);
  }
  function Qu() {
    var e = gi.current;
    return gi.current = ci, e === null ? ci : e;
  }
  function ca() {
    (Ve === 0 || Ve === 3 || Ve === 2) && (Ve = 4), Ge === null || (Hn & 268435455) === 0 && (vi & 268435455) === 0 || bn(Ge, qe);
  }
  function bi(e, t) {
    var n = ke;
    ke |= 2;
    var r = Qu();
    (Ge !== e || qe !== t) && (en = null, Bn(e, t));
    do
      try {
        tf();
        break;
      } catch (l) {
        Wu(e, l);
      }
    while (!0);
    if (bo(), ke = n, gi.current = r, Ue !== null) throw Error(u(261));
    return Ge = null, qe = 0, Ve;
  }
  function tf() {
    for (; Ue !== null; ) Gu(Ue);
  }
  function nf() {
    for (; Ue !== null && !Ce(); ) Gu(Ue);
  }
  function Gu(e) {
    var t = qu(e.alternate, e, xt);
    e.memoizedProps = e.pendingProps, t === null ? Ku(e) : Ue = t, ta.current = null;
  }
  function Ku(e) {
    var t = e;
    do {
      var n = t.alternate;
      if (e = t.return, (t.flags & 32768) === 0) {
        if (n = Kd(n, t, xt), n !== null) {
          Ue = n;
          return;
        }
      } else {
        if (n = Xd(n, t), n !== null) {
          n.flags &= 32767, Ue = n;
          return;
        }
        if (e !== null) e.flags |= 32768, e.subtreeFlags = 0, e.deletions = null;
        else {
          Ve = 6, Ue = null;
          return;
        }
      }
      if (t = t.sibling, t !== null) {
        Ue = t;
        return;
      }
      Ue = t = e;
    } while (t !== null);
    Ve === 0 && (Ve = 5);
  }
  function Wn(e, t, n) {
    var r = Ee, l = Ct.transition;
    try {
      Ct.transition = null, Ee = 1, rf(e, t, n, r);
    } finally {
      Ct.transition = l, Ee = r;
    }
    return null;
  }
  function rf(e, t, n, r) {
    do
      Nr();
    while (kn !== null);
    if ((ke & 6) !== 0) throw Error(u(327));
    n = e.finishedWork;
    var l = e.finishedLanes;
    if (n === null) return null;
    if (e.finishedWork = null, e.finishedLanes = 0, n === e.current) throw Error(u(177));
    e.callbackNode = null, e.callbackPriority = 0;
    var i = n.lanes | n.childLanes;
    if ($c(e, i), e === Ge && (Ue = Ge = null, qe = 0), (n.subtreeFlags & 2064) === 0 && (n.flags & 2064) === 0 || yi || (yi = !0, Zu(El, function() {
      return Nr(), null;
    })), i = (n.flags & 15990) !== 0, (n.subtreeFlags & 15990) !== 0 || i) {
      i = Ct.transition, Ct.transition = null;
      var a = Ee;
      Ee = 1;
      var c = ke;
      ke |= 4, ta.current = null, qd(e, n), Au(n, e), bd(uo), Ll = !!so, uo = so = null, e.current = n, Zd(n), nr(), ke = c, Ee = a, Ct.transition = i;
    } else e.current = n;
    if (yi && (yi = !1, kn = e, wi = l), i = e.pendingLanes, i === 0 && (wn = null), Pc(n.stateNode), ct(e, Ae()), t !== null) for (r = e.onRecoverableError, n = 0; n < t.length; n++) l = t[n], r(l.value, { componentStack: l.stack, digest: l.digest });
    if (xi) throw xi = !1, e = la, la = null, e;
    return (wi & 1) !== 0 && e.tag !== 0 && Nr(), i = e.pendingLanes, (i & 1) !== 0 ? e === ia ? pl++ : (pl = 0, ia = e) : pl = 0, gn(), null;
  }
  function Nr() {
    if (kn !== null) {
      var e = Oa(wi), t = Ct.transition, n = Ee;
      try {
        if (Ct.transition = null, Ee = 16 > e ? 16 : e, kn === null) var r = !1;
        else {
          if (e = kn, kn = null, wi = 0, (ke & 6) !== 0) throw Error(u(331));
          var l = ke;
          for (ke |= 4, I = e.current; I !== null; ) {
            var i = I, a = i.child;
            if ((I.flags & 16) !== 0) {
              var c = i.deletions;
              if (c !== null) {
                for (var f = 0; f < c.length; f++) {
                  var x = c[f];
                  for (I = x; I !== null; ) {
                    var j = I;
                    switch (j.tag) {
                      case 0:
                      case 11:
                      case 15:
                        cl(8, j, i);
                    }
                    var E = j.child;
                    if (E !== null) E.return = j, I = E;
                    else for (; I !== null; ) {
                      j = I;
                      var N = j.sibling, F = j.return;
                      if (Ru(j), j === x) {
                        I = null;
                        break;
                      }
                      if (N !== null) {
                        N.return = F, I = N;
                        break;
                      }
                      I = F;
                    }
                  }
                }
                var B = i.alternate;
                if (B !== null) {
                  var G = B.child;
                  if (G !== null) {
                    B.child = null;
                    do {
                      var Fe = G.sibling;
                      G.sibling = null, G = Fe;
                    } while (G !== null);
                  }
                }
                I = i;
              }
            }
            if ((i.subtreeFlags & 2064) !== 0 && a !== null) a.return = i, I = a;
            else e: for (; I !== null; ) {
              if (i = I, (i.flags & 2048) !== 0) switch (i.tag) {
                case 0:
                case 11:
                case 15:
                  cl(9, i, i.return);
              }
              var g = i.sibling;
              if (g !== null) {
                g.return = i.return, I = g;
                break e;
              }
              I = i.return;
            }
          }
          var m = e.current;
          for (I = m; I !== null; ) {
            a = I;
            var v = a.child;
            if ((a.subtreeFlags & 2064) !== 0 && v !== null) v.return = a, I = v;
            else e: for (a = m; I !== null; ) {
              if (c = I, (c.flags & 2048) !== 0) try {
                switch (c.tag) {
                  case 0:
                  case 11:
                  case 15:
                    hi(9, c);
                }
              } catch (q) {
                Oe(c, c.return, q);
              }
              if (c === a) {
                I = null;
                break e;
              }
              var T = c.sibling;
              if (T !== null) {
                T.return = c.return, I = T;
                break e;
              }
              I = c.return;
            }
          }
          if (ke = l, gn(), At && typeof At.onPostCommitFiberRoot == "function") try {
            At.onPostCommitFiberRoot(zl, e);
          } catch {
          }
          r = !0;
        }
        return r;
      } finally {
        Ee = n, Ct.transition = t;
      }
    }
    return !1;
  }
  function Xu(e, t, n) {
    t = wr(n, t), t = pu(e, t, 1), e = xn(e, t, 1), t = rt(), e !== null && ($r(e, 1, t), ct(e, t));
  }
  function Oe(e, t, n) {
    if (e.tag === 3) Xu(e, e, n);
    else for (; t !== null; ) {
      if (t.tag === 3) {
        Xu(t, e, n);
        break;
      } else if (t.tag === 1) {
        var r = t.stateNode;
        if (typeof t.type.getDerivedStateFromError == "function" || typeof r.componentDidCatch == "function" && (wn === null || !wn.has(r))) {
          e = wr(n, e), e = mu(t, e, 1), t = xn(t, e, 1), e = rt(), t !== null && ($r(t, 1, e), ct(t, e));
          break;
        }
      }
      t = t.return;
    }
  }
  function lf(e, t, n) {
    var r = e.pingCache;
    r !== null && r.delete(t), t = rt(), e.pingedLanes |= e.suspendedLanes & n, Ge === e && (qe & n) === n && (Ve === 4 || Ve === 3 && (qe & 130023424) === qe && 500 > Ae() - ra ? Bn(e, 0) : na |= n), ct(e, t);
  }
  function Yu(e, t) {
    t === 0 && ((e.mode & 1) === 0 ? t = 1 : (t = _l, _l <<= 1, (_l & 130023424) === 0 && (_l = 4194304)));
    var n = rt();
    e = qt(e, t), e !== null && ($r(e, t, n), ct(e, n));
  }
  function of(e) {
    var t = e.memoizedState, n = 0;
    t !== null && (n = t.retryLane), Yu(e, n);
  }
  function af(e, t) {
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
    r !== null && r.delete(t), Yu(e, n);
  }
  var qu;
  qu = function(e, t, n) {
    if (e !== null) if (e.memoizedProps !== t.pendingProps || ot.current) st = !0;
    else {
      if ((e.lanes & n) === 0 && (t.flags & 128) === 0) return st = !1, Gd(e, t, n);
      st = (e.flags & 131072) !== 0;
    }
    else st = !1, Re && (t.flags & 1048576) !== 0 && _s(t, Zl, t.index);
    switch (t.lanes = 0, t.tag) {
      case 2:
        var r = t.type;
        pi(e, t), e = t.pendingProps;
        var l = fr(t, Ze.current);
        xr(t, n), l = Lo(null, t, r, e, l, n);
        var i = Do();
        return t.flags |= 1, typeof l == "object" && l !== null && typeof l.render == "function" && l.$$typeof === void 0 ? (t.tag = 1, t.memoizedState = null, t.updateQueue = null, at(r) ? (i = !0, Xl(t)) : i = !1, t.memoizedState = l.state !== null && l.state !== void 0 ? l.state : null, Eo(t), l.updater = di, t.stateNode = l, l._reactInternals = t, Uo(t, r, e, n), t = Wo(null, t, r, !0, i, n)) : (t.tag = 0, Re && i && vo(t), nt(null, t, l, n), t = t.child), t;
      case 16:
        r = t.elementType;
        e: {
          switch (pi(e, t), e = t.pendingProps, l = r._init, r = l(r._payload), t.type = r, l = t.tag = uf(r), e = Pt(r, e), l) {
            case 0:
              t = Bo(null, t, r, e, n);
              break e;
            case 1:
              t = bu(null, t, r, e, n);
              break e;
            case 11:
              t = xu(null, t, r, e, n);
              break e;
            case 14:
              t = yu(null, t, r, Pt(r.type, e), n);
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
        return r = t.type, l = t.pendingProps, l = t.elementType === r ? l : Pt(r, l), Bo(e, t, r, l, n);
      case 1:
        return r = t.type, l = t.pendingProps, l = t.elementType === r ? l : Pt(r, l), bu(e, t, r, l, n);
      case 3:
        e: {
          if (Nu(t), e === null) throw Error(u(387));
          r = t.pendingProps, i = t.memoizedState, l = i.element, Fs(e, t), li(t, r, null, n);
          var a = t.memoizedState;
          if (r = a.element, i.isDehydrated) if (i = { element: r, isDehydrated: !1, cache: a.cache, pendingSuspenseBoundaries: a.pendingSuspenseBoundaries, transitions: a.transitions }, t.updateQueue.baseState = i, t.memoizedState = i, t.flags & 256) {
            l = wr(Error(u(423)), t), t = ju(e, t, r, n, l);
            break e;
          } else if (r !== l) {
            l = wr(Error(u(424)), t), t = ju(e, t, r, n, l);
            break e;
          } else for (vt = pn(t.stateNode.containerInfo.firstChild), gt = t, Re = !0, _t = null, n = $s(t, null, r, n), t.child = n; n; ) n.flags = n.flags & -3 | 4096, n = n.sibling;
          else {
            if (hr(), r === l) {
              t = Jt(e, t, n);
              break e;
            }
            nt(e, t, r, n);
          }
          t = t.child;
        }
        return t;
      case 5:
        return Hs(t), e === null && wo(t), r = t.type, l = t.pendingProps, i = e !== null ? e.memoizedProps : null, a = l.children, co(r, l) ? a = null : i !== null && co(r, i) && (t.flags |= 32), Su(e, t), nt(e, t, a, n), t.child;
      case 6:
        return e === null && wo(t), null;
      case 13:
        return Cu(e, t, n);
      case 4:
        return zo(t, t.stateNode.containerInfo), r = t.pendingProps, e === null ? t.child = gr(t, null, r, n) : nt(e, t, r, n), t.child;
      case 11:
        return r = t.type, l = t.pendingProps, l = t.elementType === r ? l : Pt(r, l), xu(e, t, r, l, n);
      case 7:
        return nt(e, t, t.pendingProps, n), t.child;
      case 8:
        return nt(e, t, t.pendingProps.children, n), t.child;
      case 12:
        return nt(e, t, t.pendingProps.children, n), t.child;
      case 10:
        e: {
          if (r = t.type._context, l = t.pendingProps, i = t.memoizedProps, a = l.value, _e(ti, r._currentValue), r._currentValue = a, i !== null) if (Tt(i.value, a)) {
            if (i.children === l.children && !ot.current) {
              t = Jt(e, t, n);
              break e;
            }
          } else for (i = t.child, i !== null && (i.return = t); i !== null; ) {
            var c = i.dependencies;
            if (c !== null) {
              a = i.child;
              for (var f = c.firstContext; f !== null; ) {
                if (f.context === r) {
                  if (i.tag === 1) {
                    f = Zt(-1, n & -n), f.tag = 2;
                    var x = i.updateQueue;
                    if (x !== null) {
                      x = x.shared;
                      var j = x.pending;
                      j === null ? f.next = f : (f.next = j.next, j.next = f), x.pending = f;
                    }
                  }
                  i.lanes |= n, f = i.alternate, f !== null && (f.lanes |= n), jo(
                    i.return,
                    n,
                    t
                  ), c.lanes |= n;
                  break;
                }
                f = f.next;
              }
            } else if (i.tag === 10) a = i.type === t.type ? null : i.child;
            else if (i.tag === 18) {
              if (a = i.return, a === null) throw Error(u(341));
              a.lanes |= n, c = a.alternate, c !== null && (c.lanes |= n), jo(a, n, t), a = i.sibling;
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
          nt(e, t, l.children, n), t = t.child;
        }
        return t;
      case 9:
        return l = t.type, r = t.pendingProps.children, xr(t, n), l = Nt(l), r = r(l), t.flags |= 1, nt(e, t, r, n), t.child;
      case 14:
        return r = t.type, l = Pt(r, t.pendingProps), l = Pt(r.type, l), yu(e, t, r, l, n);
      case 15:
        return wu(e, t, t.type, t.pendingProps, n);
      case 17:
        return r = t.type, l = t.pendingProps, l = t.elementType === r ? l : Pt(r, l), pi(e, t), t.tag = 1, at(r) ? (e = !0, Xl(t)) : e = !1, xr(t, n), du(t, r, l), Uo(t, r, l, n), Wo(null, t, r, !0, e, n);
      case 19:
        return zu(e, t, n);
      case 22:
        return ku(e, t, n);
    }
    throw Error(u(156, t.tag));
  };
  function Zu(e, t) {
    return le(e, t);
  }
  function sf(e, t, n, r) {
    this.tag = e, this.key = n, this.sibling = this.child = this.return = this.stateNode = this.type = this.elementType = null, this.index = 0, this.ref = null, this.pendingProps = t, this.dependencies = this.memoizedState = this.updateQueue = this.memoizedProps = null, this.mode = r, this.subtreeFlags = this.flags = 0, this.deletions = null, this.childLanes = this.lanes = 0, this.alternate = null;
  }
  function Et(e, t, n, r) {
    return new sf(e, t, n, r);
  }
  function da(e) {
    return e = e.prototype, !(!e || !e.isReactComponent);
  }
  function uf(e) {
    if (typeof e == "function") return da(e) ? 1 : 0;
    if (e != null) {
      if (e = e.$$typeof, e === xe) return 11;
      if (e === ye) return 14;
    }
    return 2;
  }
  function Nn(e, t) {
    var n = e.alternate;
    return n === null ? (n = Et(e.tag, t, e.key, e.mode), n.elementType = e.elementType, n.type = e.type, n.stateNode = e.stateNode, n.alternate = e, e.alternate = n) : (n.pendingProps = t, n.type = e.type, n.flags = 0, n.subtreeFlags = 0, n.deletions = null), n.flags = e.flags & 14680064, n.childLanes = e.childLanes, n.lanes = e.lanes, n.child = e.child, n.memoizedProps = e.memoizedProps, n.memoizedState = e.memoizedState, n.updateQueue = e.updateQueue, t = e.dependencies, n.dependencies = t === null ? null : { lanes: t.lanes, firstContext: t.firstContext }, n.sibling = e.sibling, n.index = e.index, n.ref = e.ref, n;
  }
  function Ni(e, t, n, r, l, i) {
    var a = 2;
    if (r = e, typeof e == "function") da(e) && (a = 1);
    else if (typeof e == "string") a = 5;
    else e: switch (e) {
      case O:
        return Qn(n.children, l, i, t);
      case ce:
        a = 8, l |= 8;
        break;
      case me:
        return e = Et(12, n, t, l | 2), e.elementType = me, e.lanes = i, e;
      case Q:
        return e = Et(13, n, t, l), e.elementType = Q, e.lanes = i, e;
      case te:
        return e = Et(19, n, t, l), e.elementType = te, e.lanes = i, e;
      case pe:
        return ji(n, l, i, t);
      default:
        if (typeof e == "object" && e !== null) switch (e.$$typeof) {
          case A:
            a = 10;
            break e;
          case Ne:
            a = 9;
            break e;
          case xe:
            a = 11;
            break e;
          case ye:
            a = 14;
            break e;
          case Se:
            a = 16, r = null;
            break e;
        }
        throw Error(u(130, e == null ? e : typeof e, ""));
    }
    return t = Et(a, n, t, l), t.elementType = e, t.type = r, t.lanes = i, t;
  }
  function Qn(e, t, n, r) {
    return e = Et(7, e, r, t), e.lanes = n, e;
  }
  function ji(e, t, n, r) {
    return e = Et(22, e, r, t), e.elementType = pe, e.lanes = n, e.stateNode = { isHidden: !1 }, e;
  }
  function fa(e, t, n) {
    return e = Et(6, e, null, t), e.lanes = n, e;
  }
  function pa(e, t, n) {
    return t = Et(4, e.children !== null ? e.children : [], e.key, t), t.lanes = n, t.stateNode = { containerInfo: e.containerInfo, pendingChildren: null, implementation: e.implementation }, t;
  }
  function cf(e, t, n, r, l) {
    this.tag = t, this.containerInfo = e, this.finishedWork = this.pingCache = this.current = this.pendingChildren = null, this.timeoutHandle = -1, this.callbackNode = this.pendingContext = this.context = null, this.callbackPriority = 0, this.eventTimes = Fi(0), this.expirationTimes = Fi(-1), this.entangledLanes = this.finishedLanes = this.mutableReadLanes = this.expiredLanes = this.pingedLanes = this.suspendedLanes = this.pendingLanes = 0, this.entanglements = Fi(0), this.identifierPrefix = r, this.onRecoverableError = l, this.mutableSourceEagerHydrationData = null;
  }
  function ma(e, t, n, r, l, i, a, c, f) {
    return e = new cf(e, t, n, c, f), t === 1 ? (t = 1, i === !0 && (t |= 8)) : t = 0, i = Et(3, null, null, t), e.current = i, i.stateNode = e, i.memoizedState = { element: r, isDehydrated: n, cache: null, transitions: null, pendingSuspenseBoundaries: null }, Eo(i), e;
  }
  function df(e, t, n) {
    var r = 3 < arguments.length && arguments[3] !== void 0 ? arguments[3] : null;
    return { $$typeof: Z, key: r == null ? null : "" + r, children: e, containerInfo: t, implementation: n };
  }
  function Ju(e) {
    if (!e) return hn;
    e = e._reactInternals;
    e: {
      if (Qt(e) !== e || e.tag !== 1) throw Error(u(170));
      var t = e;
      do {
        switch (t.tag) {
          case 3:
            t = t.stateNode.context;
            break e;
          case 1:
            if (at(t.type)) {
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
      if (at(n)) return Es(e, n, t);
    }
    return t;
  }
  function ec(e, t, n, r, l, i, a, c, f) {
    return e = ma(n, r, !0, e, l, i, a, c, f), e.context = Ju(null), n = e.current, r = rt(), l = Sn(n), i = Zt(r, l), i.callback = t ?? null, xn(n, i, l), e.current.lanes = l, $r(e, l, r), ct(e, r), e;
  }
  function Ci(e, t, n, r) {
    var l = t.current, i = rt(), a = Sn(l);
    return n = Ju(n), t.context === null ? t.context = n : t.pendingContext = n, t = Zt(i, a), t.payload = { element: e }, r = r === void 0 ? null : r, r !== null && (t.callback = r), e = xn(l, t, a), e !== null && (Lt(e, l, a, i), ri(e, l, a)), a;
  }
  function Ei(e) {
    if (e = e.current, !e.child) return null;
    switch (e.child.tag) {
      case 5:
        return e.child.stateNode;
      default:
        return e.child.stateNode;
    }
  }
  function tc(e, t) {
    if (e = e.memoizedState, e !== null && e.dehydrated !== null) {
      var n = e.retryLane;
      e.retryLane = n !== 0 && n < t ? n : t;
    }
  }
  function ha(e, t) {
    tc(e, t), (e = e.alternate) && tc(e, t);
  }
  function ff() {
    return null;
  }
  var nc = typeof reportError == "function" ? reportError : function(e) {
    console.error(e);
  };
  function ga(e) {
    this._internalRoot = e;
  }
  zi.prototype.render = ga.prototype.render = function(e) {
    var t = this._internalRoot;
    if (t === null) throw Error(u(409));
    Ci(e, t, null, null);
  }, zi.prototype.unmount = ga.prototype.unmount = function() {
    var e = this._internalRoot;
    if (e !== null) {
      this._internalRoot = null;
      var t = e.containerInfo;
      Vn(function() {
        Ci(null, e, null, null);
      }), t[Gt] = null;
    }
  };
  function zi(e) {
    this._internalRoot = e;
  }
  zi.prototype.unstable_scheduleHydration = function(e) {
    if (e) {
      var t = Fa();
      e = { blockedOn: null, target: e, priority: t };
      for (var n = 0; n < cn.length && t !== 0 && t < cn[n].priority; n++) ;
      cn.splice(n, 0, e), n === 0 && Ha(e);
    }
  };
  function va(e) {
    return !(!e || e.nodeType !== 1 && e.nodeType !== 9 && e.nodeType !== 11);
  }
  function Ti(e) {
    return !(!e || e.nodeType !== 1 && e.nodeType !== 9 && e.nodeType !== 11 && (e.nodeType !== 8 || e.nodeValue !== " react-mount-point-unstable "));
  }
  function rc() {
  }
  function pf(e, t, n, r, l) {
    if (l) {
      if (typeof r == "function") {
        var i = r;
        r = function() {
          var x = Ei(a);
          i.call(x);
        };
      }
      var a = ec(t, r, e, 0, null, !1, !1, "", rc);
      return e._reactRootContainer = a, e[Gt] = a.current, qr(e.nodeType === 8 ? e.parentNode : e), Vn(), a;
    }
    for (; l = e.lastChild; ) e.removeChild(l);
    if (typeof r == "function") {
      var c = r;
      r = function() {
        var x = Ei(f);
        c.call(x);
      };
    }
    var f = ma(e, 0, !1, null, null, !1, !1, "", rc);
    return e._reactRootContainer = f, e[Gt] = f.current, qr(e.nodeType === 8 ? e.parentNode : e), Vn(function() {
      Ci(t, f, n, r);
    }), f;
  }
  function _i(e, t, n, r, l) {
    var i = n._reactRootContainer;
    if (i) {
      var a = i;
      if (typeof l == "function") {
        var c = l;
        l = function() {
          var f = Ei(a);
          c.call(f);
        };
      }
      Ci(t, a, e, l);
    } else a = pf(n, t, e, l, r);
    return Ei(a);
  }
  $a = function(e) {
    switch (e.tag) {
      case 3:
        var t = e.stateNode;
        if (t.current.memoizedState.isDehydrated) {
          var n = Or(t.pendingLanes);
          n !== 0 && (Ii(t, n | 1), ct(t, Ae()), (ke & 6) === 0 && (br = Ae() + 500, gn()));
        }
        break;
      case 13:
        Vn(function() {
          var r = qt(e, 1);
          if (r !== null) {
            var l = rt();
            Lt(r, e, 1, l);
          }
        }), ha(e, 1);
    }
  }, Ui = function(e) {
    if (e.tag === 13) {
      var t = qt(e, 134217728);
      if (t !== null) {
        var n = rt();
        Lt(t, e, 134217728, n);
      }
      ha(e, 134217728);
    }
  }, Aa = function(e) {
    if (e.tag === 13) {
      var t = Sn(e), n = qt(e, t);
      if (n !== null) {
        var r = rt();
        Lt(n, e, t, r);
      }
      ha(e, t);
    }
  }, Fa = function() {
    return Ee;
  }, Ia = function(e, t) {
    var n = Ee;
    try {
      return Ee = e, t();
    } finally {
      Ee = n;
    }
  }, Jn = function(e, t, n) {
    switch (t) {
      case "input":
        if (Xn(e, n), t = n.name, n.type === "radio" && t != null) {
          for (n = e; n.parentNode; ) n = n.parentNode;
          for (n = n.querySelectorAll("input[name=" + JSON.stringify("" + t) + '][type="radio"]'), t = 0; t < n.length; t++) {
            var r = n[t];
            if (r !== e && r.form === e.form) {
              var l = Gl(r);
              if (!l) throw Error(u(90));
              Cr(r), Xn(r, l);
            }
          }
        }
        break;
      case "textarea":
        kt(e, n);
        break;
      case "select":
        t = n.value, t != null && Vt(e, !!n.multiple, t, !1);
    }
  }, Sl = sa, bl = Vn;
  var mf = { usingClientEntryPoint: !1, Events: [el, cr, Gl, kl, We, sa] }, ml = { findFiberByHostInstance: Dn, bundleType: 0, version: "18.3.1", rendererPackageName: "react-dom" }, hf = { bundleType: ml.bundleType, version: ml.version, rendererPackageName: ml.rendererPackageName, rendererConfig: ml.rendererConfig, overrideHookState: null, overrideHookStateDeletePath: null, overrideHookStateRenamePath: null, overrideProps: null, overridePropsDeletePath: null, overridePropsRenamePath: null, setErrorHandler: null, setSuspenseHandler: null, scheduleUpdate: null, currentDispatcherRef: U.ReactCurrentDispatcher, findHostInstanceByFiber: function(e) {
    return e = L(e), e === null ? null : e.stateNode;
  }, findFiberByHostInstance: ml.findFiberByHostInstance || ff, findHostInstancesForRefresh: null, scheduleRefresh: null, scheduleRoot: null, setRefreshHandler: null, getCurrentFiber: null, reconcilerVersion: "18.3.1-next-f1338f8080-20240426" };
  if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u") {
    var Pi = __REACT_DEVTOOLS_GLOBAL_HOOK__;
    if (!Pi.isDisabled && Pi.supportsFiber) try {
      zl = Pi.inject(hf), At = Pi;
    } catch {
    }
  }
  return dt.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED = mf, dt.createPortal = function(e, t) {
    var n = 2 < arguments.length && arguments[2] !== void 0 ? arguments[2] : null;
    if (!va(t)) throw Error(u(200));
    return df(e, t, null, n);
  }, dt.createRoot = function(e, t) {
    if (!va(e)) throw Error(u(299));
    var n = !1, r = "", l = nc;
    return t != null && (t.unstable_strictMode === !0 && (n = !0), t.identifierPrefix !== void 0 && (r = t.identifierPrefix), t.onRecoverableError !== void 0 && (l = t.onRecoverableError)), t = ma(e, 1, !1, null, null, n, !1, r, l), e[Gt] = t.current, qr(e.nodeType === 8 ? e.parentNode : e), new ga(t);
  }, dt.findDOMNode = function(e) {
    if (e == null) return null;
    if (e.nodeType === 1) return e;
    var t = e._reactInternals;
    if (t === void 0)
      throw typeof e.render == "function" ? Error(u(188)) : (e = Object.keys(e).join(","), Error(u(268, e)));
    return e = L(t), e = e === null ? null : e.stateNode, e;
  }, dt.flushSync = function(e) {
    return Vn(e);
  }, dt.hydrate = function(e, t, n) {
    if (!Ti(t)) throw Error(u(200));
    return _i(null, e, t, !0, n);
  }, dt.hydrateRoot = function(e, t, n) {
    if (!va(e)) throw Error(u(405));
    var r = n != null && n.hydratedSources || null, l = !1, i = "", a = nc;
    if (n != null && (n.unstable_strictMode === !0 && (l = !0), n.identifierPrefix !== void 0 && (i = n.identifierPrefix), n.onRecoverableError !== void 0 && (a = n.onRecoverableError)), t = ec(t, null, e, 1, n ?? null, l, !1, i, a), e[Gt] = t.current, qr(e), r) for (e = 0; e < r.length; e++) n = r[e], l = n._getVersion, l = l(n._source), t.mutableSourceEagerHydrationData == null ? t.mutableSourceEagerHydrationData = [n, l] : t.mutableSourceEagerHydrationData.push(
      n,
      l
    );
    return new zi(t);
  }, dt.render = function(e, t, n) {
    if (!Ti(t)) throw Error(u(200));
    return _i(null, e, t, !1, n);
  }, dt.unmountComponentAtNode = function(e) {
    if (!Ti(e)) throw Error(u(40));
    return e._reactRootContainer ? (Vn(function() {
      _i(null, null, e, !1, function() {
        e._reactRootContainer = null, e[Gt] = null;
      });
    }), !0) : !1;
  }, dt.unstable_batchedUpdates = sa, dt.unstable_renderSubtreeIntoContainer = function(e, t, n, r) {
    if (!Ti(n)) throw Error(u(200));
    if (e == null || e._reactInternals === void 0) throw Error(u(38));
    return _i(e, t, n, !1, r);
  }, dt.version = "18.3.1-next-f1338f8080-20240426", dt;
}
var dc;
function jf() {
  if (dc) return wa.exports;
  dc = 1;
  function s() {
    if (!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" || typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"))
      try {
        __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(s);
      } catch (h) {
        console.error(h);
      }
  }
  return s(), wa.exports = Nf(), wa.exports;
}
var fc;
function Cf() {
  if (fc) return Mi;
  fc = 1;
  var s = jf();
  return Mi.createRoot = s.createRoot, Mi.hydrateRoot = s.hydrateRoot, Mi;
}
var Ef = Cf();
/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const zf = (s) => s.replace(/([a-z0-9])([A-Z])/g, "$1-$2").toLowerCase(), kc = (...s) => s.filter((h, u, _) => !!h && h.trim() !== "" && _.indexOf(h) === u).join(" ").trim();
/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
var Tf = {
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
const _f = b.forwardRef(
  ({
    color: s = "currentColor",
    size: h = 24,
    strokeWidth: u = 2,
    absoluteStrokeWidth: _,
    className: C = "",
    children: S,
    iconNode: ie,
    ...K
  }, M) => b.createElement(
    "svg",
    {
      ref: M,
      ...Tf,
      width: h,
      height: h,
      stroke: s,
      strokeWidth: _ ? Number(u) * 24 / Number(h) : u,
      className: kc("lucide", C),
      ...K
    },
    [
      ...ie.map(([J, W]) => b.createElement(J, W)),
      ...Array.isArray(S) ? S : [S]
    ]
  )
);
/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const ze = (s, h) => {
  const u = b.forwardRef(
    ({ className: _, ...C }, S) => b.createElement(_f, {
      ref: S,
      iconNode: h,
      className: kc(`lucide-${zf(s)}`, _),
      ...C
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
const pc = ze("Calendar", [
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
const Pa = ze("Camera", [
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
const Pf = ze("Check", [["path", { d: "M20 6 9 17l-5-5", key: "1gmf2c" }]]);
/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Ea = ze("ChevronLeft", [
  ["path", { d: "m15 18-6-6 6-6", key: "1wnfg3" }]
]);
/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const za = ze("ChevronRight", [
  ["path", { d: "m9 18 6-6-6-6", key: "mthhwq" }]
]);
/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Sc = ze("Clock", [
  ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
  ["polyline", { points: "12 6 12 12 16 14", key: "68esgv" }]
]);
/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Mf = ze("Cpu", [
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
const Rf = ze("Crosshair", [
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
const Li = ze("Download", [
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
const Lf = ze("HardDrive", [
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
const Di = ze("History", [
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
const Df = ze("LayoutGrid", [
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
const Of = ze("LogOut", [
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
const Ma = ze("Maximize2", [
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
const $f = ze("Menu", [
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
const Af = ze("Network", [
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
const mc = ze("Pause", [
  ["rect", { x: "14", y: "4", width: "4", height: "16", rx: "1", key: "zuxfzm" }],
  ["rect", { x: "6", y: "4", width: "4", height: "16", rx: "1", key: "1okwgv" }]
]);
/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const hc = ze("Play", [
  ["polygon", { points: "6 3 20 12 6 21 6 3", key: "1oa8hb" }]
]);
/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const jr = ze("RefreshCw", [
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
const Ta = ze("Scissors", [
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
const Ff = ze("Settings", [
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
const bc = ze("Shield", [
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
const Nc = ze("Video", [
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
const If = ze("Volume2", [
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
const Uf = ze("VolumeX", [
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
const Hf = ze("X", [
  ["path", { d: "M18 6 6 18", key: "1bl5f8" }],
  ["path", { d: "m6 6 12 12", key: "d8bk6v" }]
]);
/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Vf = ze("ZoomIn", [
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
const Bf = ze("ZoomOut", [
  ["circle", { cx: "11", cy: "11", r: "8", key: "4ej97u" }],
  ["line", { x1: "21", x2: "16.65", y1: "21", y2: "16.65", key: "13gj7c" }],
  ["line", { x1: "8", x2: "14", y1: "11", y2: "11", key: "durymu" }]
]);
let yl = null;
function ba(s) {
  yl = s;
}
function gl() {
  return yl !== null;
}
async function xl(s, h) {
  const u = yl == null ? void 0 : yl();
  return u ? u.fetchWithAuth(`/api/life_dvr${s}`, h) : fetch(`api${s}`, {
    credentials: "same-origin",
    ...h
  });
}
async function tn(s, h) {
  const u = await xl(s, {
    ...h,
    headers: {
      "Content-Type": "application/json",
      ...(h == null ? void 0 : h.headers) ?? {}
    }
  });
  if (u.status === 401)
    throw new Error("UNAUTHORIZED");
  const _ = await u.text(), C = _ ? JSON.parse(_) : {};
  if (!u.ok)
    throw new Error(C.error || `HTTP ${u.status}`);
  return C;
}
async function Ri(s, h) {
  return (await tn("/sign", {
    method: "POST",
    body: JSON.stringify({ path: s }),
    signal: h
  })).url;
}
const Xe = {
  me: () => tn("/auth/me"),
  login: (s, h) => tn("/auth/login", {
    method: "POST",
    body: JSON.stringify({ username: s, password: h })
  }),
  logout: () => tn("/auth/logout", { method: "POST" }),
  systemStatus: () => tn("/system/status"),
  channels: () => tn("/channels"),
  playbackDates: (s, h = !1) => tn(
    `/playback/dates?channel=${s}${h ? "&refresh=1" : ""}`
  ),
  playbackFiles: (s, h) => tn(
    `/playback/files?channel=${s}&date=${encodeURIComponent(h)}`
  ),
  settings: () => tn("/settings"),
  async negotiateWebRTC(s, h, u) {
    const _ = await xl(`/live/${s}/webrtc`, {
      method: "POST",
      headers: { "Content-Type": "application/sdp" },
      body: h,
      signal: u
    });
    if (_.status === 401)
      throw new Error("UNAUTHORIZED");
    const C = await _.text();
    if (!_.ok)
      throw new Error(C || `WebRTC signaling failed (${_.status})`);
    return C;
  },
  resolveLiveStreamUrl: (s, h) => gl() ? Ri(`/api/life_dvr/live/${s}/stream.mp4`, h) : Promise.resolve(`api/live/${s}/stream.mp4`),
  fetchLiveStream: (s, h) => xl(`/live/${s}/stream.mp4`, { signal: h }),
  resolveLiveSnapshotUrl: (s, h) => gl() ? Ri(`/api/life_dvr/live/${s}/snapshot`, h) : Promise.resolve(`api/live/${s}/snapshot?t=${Date.now()}`),
  fetchPlaybackStream: (s, h, u, _, C) => gl() ? xl(`/playback/stream/${s}/${h}/${u}/${_}`, { signal: C }) : xl(
    `/playback/stream?channel=${s}&start=${h}&stop=${u}&seek=${_}`,
    { signal: C }
  ),
  resolvePlaybackStreamUrl: (s, h, u, _, C) => gl() ? Ri(
    `/api/life_dvr/playback/stream/${s}/${h}/${u}/${_}`,
    C
  ) : Promise.resolve(
    `api/playback/stream?channel=${s}&start=${h}&stop=${u}&seek=${_}`
  ),
  resolvePlaybackDownloadUrl: (s, h, u, _) => gl() ? Ri(`/api/life_dvr/playback/download/${s}/${h}/${u}`, _) : Promise.resolve(
    `api/playback/download?channel=${s}&start=${h}&stop=${u}`
  )
};
function nn(s) {
  return new Date(s * 1e3).toLocaleTimeString("it-IT", {
    timeZone: "UTC",
    hour12: !1
  });
}
function gc(s) {
  return s <= 0 ? "0 MB" : `${(s / (1024 * 1024)).toFixed(1)} MB`;
}
function Wf({ onSuccess: s }) {
  const [h, u] = b.useState("admin"), [_, C] = b.useState(""), [S, ie] = b.useState(""), [K, M] = b.useState(!1), J = async (W) => {
    W.preventDefault(), ie(""), M(!0);
    try {
      const P = await Xe.login(h.trim(), _);
      s(P.user);
    } catch (P) {
      ie(P instanceof Error ? P.message : "Errore di autenticazione");
    } finally {
      M(!1);
    }
  };
  return /* @__PURE__ */ o.jsx("div", { className: "login-wrap", children: /* @__PURE__ */ o.jsxs("form", { className: "card login-card", onSubmit: J, children: [
    /* @__PURE__ */ o.jsxs("div", { className: "brand-area", style: { marginBottom: 4 }, children: [
      /* @__PURE__ */ o.jsx("div", { className: "logo-mark", children: /* @__PURE__ */ o.jsx(bc, { size: 18 }) }),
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
          value: h,
          onChange: (W) => u(W.target.value),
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
          onChange: (W) => C(W.target.value),
          autoComplete: "current-password",
          required: !0
        }
      )
    ] }),
    S && /* @__PURE__ */ o.jsx("div", { className: "alert-err", style: { padding: "8px 10px", fontSize: 12.5 }, children: S === "UNAUTHORIZED" ? "Credenziali non valide" : S }),
    /* @__PURE__ */ o.jsx("button", { className: "btn solid", type: "submit", disabled: K, style: { padding: "10px 14px", fontWeight: 600 }, children: K ? "Accesso..." : "Accedi" })
  ] }) });
}
const jc = "data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7";
function Qf() {
  if (typeof window > "u") return null;
  const s = window;
  return s.MediaSource ?? s.ManagedMediaSource ?? null;
}
function Gf(s) {
  const h = new DataView(s.buffer, s.byteOffset, s.byteLength);
  let u = 0;
  for (; u + 8 <= s.byteLength; ) {
    const _ = h.getUint32(u, !1);
    if (_ < 8)
      return [new Uint8Array(s), new Uint8Array(0)];
    if (u + _ > s.byteLength)
      break;
    u += _;
  }
  return u === 0 ? [null, new Uint8Array(s)] : [new Uint8Array(s.subarray(0, u)), new Uint8Array(s.subarray(u))];
}
function Kf(s, h) {
  if (s.byteLength === 0) return new Uint8Array(h);
  if (h.byteLength === 0) return new Uint8Array(s);
  const u = new Uint8Array(s.byteLength + h.byteLength);
  return u.set(s, 0), u.set(h, s.byteLength), u;
}
function Gn(s) {
  return s.updating ? new Promise((h) => {
    const u = () => {
      s.removeEventListener("updateend", u), s.removeEventListener("error", u), h();
    };
    s.addEventListener("updateend", u), s.addEventListener("error", u);
  }) : Promise.resolve();
}
async function vc(s, h) {
  try {
    await s.play();
  } catch {
    if (!s.muted) {
      s.muted = !0, h == null || h();
      try {
        await s.play();
      } catch {
      }
    }
  }
}
async function Cc({
  video: s,
  signal: h,
  isLive: u,
  fetchResponse: _,
  onUnsupported: C,
  onAutoMuted: S,
  onProgress: ie,
  onBufferReady: K
}) {
  let M = null, J = null;
  const W = () => {
    J && (J.cancel().catch(() => {
    }), J = null), s.pause(), s.srcObject = null, s.hasAttribute("src") && (s.removeAttribute("src"), s.load()), M && (URL.revokeObjectURL(M), M = null);
  }, P = Qf();
  if (!P)
    return C(), W;
  const D = await _(h);
  if (D.status === 401)
    throw new Error("UNAUTHORIZED");
  if (!D.ok || !D.body) {
    let de = `HTTP ${D.status}`;
    try {
      const Z = await D.text();
      Z && (de = JSON.parse(Z).error || Z);
    } catch {
    }
    throw new Error(de);
  }
  const ee = [
    D.headers.get("Content-Type") || "",
    'video/mp4; codecs="avc1.42001F"',
    'video/mp4; codecs="avc1.42E01E"',
    'video/mp4; codecs="avc1.640029"'
  ].filter(Boolean).find((de) => P.isTypeSupported(de));
  if (!ee)
    return D.body.cancel().catch(() => {
    }), C(), W;
  const R = new P();
  if (M = URL.createObjectURL(R), s.src = M, await new Promise((de, Z) => {
    const O = () => {
      R.removeEventListener("sourceopen", O), de();
    }, ce = () => Z(new DOMException("Aborted", "AbortError"));
    if (h.aborted) {
      ce();
      return;
    }
    h.addEventListener("abort", ce, { once: !0 }), R.addEventListener("sourceopen", O, { once: !0 });
  }), h.aborted || R.readyState !== "open")
    return W;
  const Y = R.addSourceBuffer(ee);
  J = D.body.getReader();
  let he = new Uint8Array(0), ve = 0, U = !1;
  for (; !h.aborted; ) {
    for (; !u && !h.aborted && R.readyState === "open" && s.paused && Y.buffered.length > 0 && Y.buffered.end(Y.buffered.length - 1) - s.currentTime > 90; )
      await new Promise((Ne) => window.setTimeout(Ne, 250));
    if (h.aborted || R.readyState !== "open") break;
    const { done: de, value: Z } = await J.read();
    if (de) break;
    if (!Z || Z.byteLength === 0) continue;
    he = Kf(he, Z);
    const [O, ce] = Gf(he);
    if (he = ce, !O || O.byteLength === 0) continue;
    if (R.readyState !== "open" || (await Gn(Y), h.aborted || R.readyState !== "open")) break;
    const me = u ? 3 : 20, A = u ? 8 : 45;
    if (ve % 25 === 0 && Y.buffered.length > 0 && !Y.updating) {
      const Ne = Y.buffered.start(0);
      s.currentTime - Ne > A && (Y.remove(0, s.currentTime - me), await Gn(Y));
    }
    if (h.aborted || R.readyState !== "open") break;
    try {
      Y.appendBuffer(O), await Gn(Y);
    } catch (Ne) {
      if (Ne instanceof DOMException && Ne.name === "QuotaExceededError" && Y.buffered.length > 0 && s.currentTime - Y.buffered.start(0) > 2) {
        if (await Gn(Y), Y.remove(0, Math.max(Y.buffered.start(0), s.currentTime - 2)), await Gn(Y), h.aborted || R.readyState !== "open") break;
        Y.appendBuffer(O), await Gn(Y);
      } else
        throw Ne;
    }
    if (ve++, K == null || K(), ie == null || ie(), u) {
      if (s.paused && Y.buffered.length > 0 && vc(s, S), Y.buffered.length > 0) {
        const Ne = Y.buffered.end(Y.buffered.length - 1), xe = Y.buffered.start(0);
        Ne - s.currentTime > 2 && (s.currentTime = Math.max(xe, Ne - 0.25));
      }
    } else !U && Y.buffered.length > 0 && (U = !0, vc(s, S));
  }
  if (!h.aborted && R.readyState === "open") {
    if (await Gn(Y), R.readyState === "open")
      try {
        R.endOfStream();
      } catch {
      }
    if (ve === 0)
      throw new Error("Nessun fotogramma ricevuto dallo stream playback");
  }
  return W;
}
function Xf(s) {
  if (s === "localhost" || s === "127.0.0.1" || s.endsWith(".local") || /^10\./.test(s) || /^192\.168\./.test(s)) return !0;
  const h = /^172\.(\d+)\./.exec(s);
  return h ? Number(h[1]) >= 16 && Number(h[1]) <= 31 : !1;
}
function Yf() {
  return typeof window > "u" || Xf(window.location.hostname) ? "webrtc" : "fmp4";
}
function xc(s, h) {
  const u = document.createElement("a");
  u.href = s, u.download = h, document.body.appendChild(u), u.click(), u.remove();
}
function qf({
  channel: s,
  encoding: h,
  selected: u = !1,
  featured: _ = !1,
  focusTitle: C,
  globalRetryTick: S = 0,
  onSelect: ie,
  onFocus: K,
  onOpenPlayback: M,
  onStatusChange: J
}) {
  const W = b.useRef(null), P = b.useRef(null), [D, je] = b.useState(Yf), [se, ee] = b.useState("connecting"), [R, Y] = b.useState(""), [he, ve] = b.useState(""), [U, de] = b.useState(0), [Z, O] = b.useState(null);
  b.useEffect(() => {
    J == null || J(s.userChannel, se, D);
  }, [s.userChannel, se, D, J]), b.useEffect(() => {
    const Q = new AbortController();
    let te = null, ye = null, Se = null, pe = null, z = !1;
    const V = () => {
      ye !== null && (window.clearTimeout(ye), ye = null), Se !== null && (window.clearTimeout(Se), Se = null);
    }, w = () => {
      V(), pe == null || pe(), pe = null;
      const k = P.current;
      k && (k.pause(), k.srcObject = null, k.hasAttribute("src") && (k.removeAttribute("src"), k.load())), te && (te.onconnectionstatechange = null, te.ontrack = null, te.close(), te = null);
    }, d = () => {
      z || (w(), je("fmp4"));
    };
    async function y() {
      var k;
      ee("connecting"), Y(""), ve("");
      try {
        te = new RTCPeerConnection({
          iceServers: [{ urls: "stun:stun.l.google.com:19302" }]
        }), te.addTransceiver("video", { direction: "recvonly" }), Se = window.setTimeout(() => {
          Se = null, z || d();
        }, 2500), te.ontrack = (ae) => {
          if (!(z || !P.current))
            if (ae.streams && ae.streams[0])
              P.current.srcObject = ae.streams[0];
            else {
              const we = new MediaStream([ae.track]);
              P.current.srcObject = we;
            }
        }, te.onconnectionstatechange = () => {
          if (!te || z) return;
          const ae = te.connectionState;
          if (ae === "connected") {
            V();
            return;
          }
          if (ae === "failed" || ae === "closed") {
            d();
            return;
          }
          ae === "disconnected" && ye === null && (ye = window.setTimeout(() => {
            ye = null, !(z || !te) && te.connectionState !== "connected" && (w(), ee("error"), Y("WebRTC disconnesso"));
          }, 2500));
        };
        const $ = await te.createOffer();
        await te.setLocalDescription($), await Zf(te, 350);
        const oe = ((k = te.localDescription) == null ? void 0 : k.sdp) ?? $.sdp ?? "", fe = await Xe.negotiateWebRTC(s.userChannel, oe, Q.signal);
        if (z || !te) return;
        await te.setRemoteDescription({ type: "answer", sdp: fe });
      } catch ($) {
        if (z || Q.signal.aborted) return;
        if ($ instanceof Error && $.message === "UNAUTHORIZED") {
          w(), ee("error"), Y("Sessione scaduta");
          return;
        }
        d();
      }
    }
    async function H() {
      ee("connecting"), Y(""), ve("");
      const k = P.current;
      if (k)
        try {
          pe = await Cc({
            video: k,
            signal: Q.signal,
            isLive: !0,
            fetchResponse: ($) => Xe.fetchLiveStream(s.userChannel, $),
            onUnsupported: () => {
              Xe.resolveLiveStreamUrl(s.userChannel, Q.signal).then(($) => {
                z || ve($);
              }).catch(() => {
              });
            }
          });
        } catch ($) {
          if (z || Q.signal.aborted) return;
          ee("error"), Y($ instanceof Error ? $.message : "Errore stream MP4");
        }
    }
    return window.addEventListener("pagehide", w), D === "webrtc" ? y() : H(), () => {
      z = !0, Q.abort(), window.removeEventListener("pagehide", w), w();
    };
  }, [s.userChannel, D, U, S]);
  const ce = () => {
    const Q = W.current ?? P.current;
    Q && (document.fullscreenElement ? document.exitFullscreen() : Q.requestFullscreen && Q.requestFullscreen());
  }, me = () => {
    ve(""), je((Q) => Q === "webrtc" ? "fmp4" : "webrtc"), de((Q) => Q + 1);
  }, A = async () => {
    const Q = P.current, te = (/* @__PURE__ */ new Date()).toISOString().replace(/[:.]/g, "-").slice(0, 19);
    if (Q && Q.videoWidth > 0 && Q.videoHeight > 0)
      try {
        const ye = document.createElement("canvas");
        ye.width = Q.videoWidth, ye.height = Q.videoHeight;
        const Se = ye.getContext("2d");
        if (Se) {
          Se.drawImage(Q, 0, 0, ye.width, ye.height);
          const pe = await new Promise((z) => ye.toBlob(z, "image/png"));
          if (pe) {
            const z = URL.createObjectURL(pe);
            xc(z, `cam${s.userChannel}_${te}.png`), window.setTimeout(() => URL.revokeObjectURL(z), 4e3);
            return;
          }
        }
      } catch {
      }
    try {
      const ye = await Xe.resolveLiveSnapshotUrl(s.userChannel);
      xc(ye, `cam${s.userChannel}_${te}.jpg`);
    } catch {
    }
  }, Ne = () => {
    const Q = P.current;
    if (!Q || D !== "fmp4" || !he || Q.buffered.length === 0) return;
    const te = Q.buffered.end(Q.buffered.length - 1);
    te - Q.currentTime > 3.5 && (Q.currentTime = Math.max(0, te - 0.4));
  }, xe = [];
  return h != null && h.frameRate && xe.push(`${h.frameRate} fps`), h != null && h.bitrateKbps && xe.push(`${h.bitrateKbps} kbps`), xe.length === 0 && Z && xe.push(`${Z.w}×${Z.h}`), /* @__PURE__ */ o.jsxs(
    "div",
    {
      ref: W,
      className: `cam-tile ${u ? "selected" : ""} ${_ ? "featured" : ""}`,
      onClick: () => ie == null ? void 0 : ie(),
      onDoubleClick: K ?? ce,
      children: [
        /* @__PURE__ */ o.jsxs("div", { className: "cam-hud-top", onClick: (Q) => Q.stopPropagation(), children: [
          /* @__PURE__ */ o.jsxs("div", { className: "hud-pill", children: [
            /* @__PURE__ */ o.jsx("span", { className: `dot ${se === "live" ? "ok" : se === "connecting" ? "warn" : "err"}` }),
            /* @__PURE__ */ o.jsxs("span", { className: "cam-id mono", children: [
              "CH ",
              s.userChannel
            ] }),
            /* @__PURE__ */ o.jsx("span", { className: "cam-name", children: s.name }),
            /* @__PURE__ */ o.jsx(
              "button",
              {
                type: "button",
                className: `proto-tag ${se}`,
                onClick: me,
                title: "Cambia trasporto live (WebRTC / HTTPS MP4)",
                children: se === "live" ? D === "webrtc" ? "WEBRTC" : "HTTPS MP4" : se === "connecting" ? D === "webrtc" ? "WEBRTC…" : "MP4…" : "OFFLINE"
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
                children: /* @__PURE__ */ o.jsx(Di, { size: 14 })
              }
            ),
            /* @__PURE__ */ o.jsx(
              "button",
              {
                type: "button",
                className: "hud-icon",
                title: "Istantanea",
                onClick: () => void A(),
                children: /* @__PURE__ */ o.jsx(Pa, { size: 13 })
              }
            ),
            /* @__PURE__ */ o.jsx(
              "button",
              {
                type: "button",
                className: "hud-icon",
                title: "Riconnetti",
                onClick: () => de((Q) => Q + 1),
                children: /* @__PURE__ */ o.jsx(jr, { size: 13 })
              }
            ),
            /* @__PURE__ */ o.jsx(
              "button",
              {
                type: "button",
                className: "hud-icon",
                title: C ?? (K ? "Espandi" : "Schermo intero"),
                onClick: K ?? ce,
                children: /* @__PURE__ */ o.jsx(Ma, { size: 13 })
              }
            )
          ] })
        ] }),
        /* @__PURE__ */ o.jsxs("div", { className: "cam-media-wrap", children: [
          /* @__PURE__ */ o.jsx(
            "video",
            {
              ref: P,
              src: D === "fmp4" && he ? he : void 0,
              poster: jc,
              autoPlay: !0,
              playsInline: !0,
              muted: !0,
              onLoadedMetadata: (Q) => {
                const te = Q.currentTarget;
                te.videoWidth > 0 && te.videoHeight > 0 && O({ w: te.videoWidth, h: te.videoHeight });
              },
              onLoadedData: () => ee("live"),
              onPlaying: () => ee("live"),
              onTimeUpdate: Ne,
              onError: (Q) => {
                if (D !== "fmp4" || !he && !Q.currentTarget.src) return;
                const te = Q.currentTarget.error;
                (te == null ? void 0 : te.code) !== MediaError.MEDIA_ERR_ABORTED && (ee("error"), Y("Stream MP4 non disponibile"));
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
            xe.length > 0 && /* @__PURE__ */ o.jsx("div", { className: "telemetry mono", children: xe.join(" · ") })
          ] }),
          se !== "live" && /* @__PURE__ */ o.jsxs("div", { className: "video-overlay", onClick: (Q) => Q.stopPropagation(), children: [
            /* @__PURE__ */ o.jsx("span", { children: se === "connecting" ? D === "webrtc" ? "Avvio stream WebRTC..." : "Avvio stream HTTPS MP4..." : R || "Stream non disponibile" }),
            se === "error" && /* @__PURE__ */ o.jsxs("button", { type: "button", className: "btn", onClick: () => de((Q) => Q + 1), children: [
              /* @__PURE__ */ o.jsx(jr, { size: 13 }),
              " Riprova"
            ] })
          ] })
        ] })
      ]
    }
  );
}
function Zf(s, h) {
  return s.iceGatheringState === "complete" ? Promise.resolve() : new Promise((u) => {
    const _ = window.setTimeout(() => {
      s.removeEventListener("icegatheringstatechange", C), u();
    }, h), C = () => {
      s.iceGatheringState === "complete" && (window.clearTimeout(_), s.removeEventListener("icegatheringstatechange", C), u());
    };
    s.addEventListener("icegatheringstatechange", C);
  });
}
const Ec = "life_dvr_live_layout", Jf = ["bento", "focus", "2x2", "2x3", "3x2", "3x3", "1x1"];
function ep() {
  try {
    const s = window.localStorage.getItem(Ec);
    if (s && Jf.includes(s)) return s;
  } catch {
  }
  return "bento";
}
function tp({
  channels: s,
  channelSettings: h,
  status: u,
  diskOverwrite: _,
  initialFocusChannel: C,
  onClearInitialFocus: S,
  onOpenPlayback: ie
}) {
  var d, y, H;
  const [K, M] = b.useState(ep), [J, W] = b.useState(((d = s[0]) == null ? void 0 : d.userChannel) ?? 1), [P, D] = b.useState(((y = s[0]) == null ? void 0 : y.userChannel) ?? 1), [je, se] = b.useState(0), [ee, R] = b.useState(0), [Y, he] = b.useState({}), ve = b.useRef(null);
  b.useEffect(() => {
    try {
      window.localStorage.setItem(Ec, K);
    } catch {
    }
  }, [K]), b.useEffect(() => {
    s.length > 0 && (s.some((k) => k.userChannel === J) || W(s[0].userChannel), s.some((k) => k.userChannel === P) || D(s[0].userChannel));
  }, [s, J, P]), b.useEffect(() => {
    C !== void 0 && (W(C), D(C), M("1x1"), S == null || S());
  }, [C, S]);
  const U = b.useCallback((k, $, oe) => {
    he((fe) => {
      const ae = fe[k];
      return ae && ae.state === $ && ae.mode === oe ? fe : { ...fe, [k]: { state: $, mode: oe } };
    });
  }, []), de = b.useMemo(() => {
    const k = /* @__PURE__ */ new Map();
    for (const $ of h ?? [])
      k.set($.userChannel, $);
    return k;
  }, [h]), Z = s.length > 4 ? Math.ceil(s.length / 4) : 1, O = Math.min(je, Math.max(0, Z - 1)), ce = s.length <= 4 ? 0 : Math.min(O * 4, Math.max(0, s.length - 4)), me = b.useMemo(() => {
    if (s.length === 0) return [];
    switch (K) {
      case "1x1":
        return s.filter((k) => k.userChannel === J);
      case "2x2":
        return s.slice(ce, ce + 4);
      case "focus": {
        const k = s.find((oe) => oe.userChannel === P) ?? s[0], $ = s.filter((oe) => oe.userChannel !== k.userChannel);
        return [k, ...$];
      }
      default:
        return s;
    }
  }, [s, K, J, P, ce]), A = s.find((k) => k.userChannel === J) ?? s[0] ?? null, Ne = me.filter((k) => {
    var $;
    return (($ = Y[k.userChannel]) == null ? void 0 : $.state) === "live";
  }).length, xe = me.reduce((k, $) => {
    var oe, fe;
    return ((oe = Y[$.userChannel]) == null ? void 0 : oe.state) !== "live" ? k : k + (((fe = de.get($.userChannel)) == null ? void 0 : fe.bitrateKbps) ?? 0);
  }, 0), Q = s.filter((k) => k.recordMask !== 0).length, te = A ? (H = Y[A.userChannel]) == null ? void 0 : H.mode : void 0, ye = () => {
    const k = ve.current;
    k && (document.fullscreenElement ? document.exitFullscreen() : k.requestFullscreen && k.requestFullscreen());
  }, Se = (k, $) => {
    const oe = K === "focus" && $ === 0, fe = K === "focus" && $ > 0;
    let ae, we;
    return fe ? (ae = () => {
      D(k.userChannel), W(k.userChannel);
    }, we = "Metti nel riquadro principale") : K !== "1x1" && (ae = () => {
      W(k.userChannel), D(k.userChannel), M("1x1");
    }, we = "Espandi (1×1)"), /* @__PURE__ */ o.jsx(
      qf,
      {
        channel: k,
        encoding: de.get(k.userChannel),
        selected: (A == null ? void 0 : A.userChannel) === k.userChannel,
        featured: oe,
        focusTitle: we,
        globalRetryTick: ee,
        onSelect: () => W(k.userChannel),
        onFocus: ae,
        onOpenPlayback: () => ie(k.userChannel),
        onStatusChange: U
      },
      k.userChannel
    );
  }, pe = me.length >= 4 ? 2 : 1, z = K === "1x1" || me.length <= 1 ? "cols-1" : K === "focus" ? "focus-matrix" : K === "2x2" || K === "2x3" ? "cols-2" : "cols-3", V = [
    { id: "bento", label: me.length >= 3 ? `2+${me.length - 2}` : "2+N", title: "2 riquadri grandi sopra + gli altri piccoli sotto" },
    { id: "focus", label: me.length >= 2 ? `1+${me.length - 1}` : "1+N", title: "1 riquadro grande principale + gli altri piccoli a lato" }
  ], w = [
    { id: "1x1", label: "1×1", title: "Singola camera grande" },
    { id: "2x2", label: "2×2", title: "Griglia 2×2 (4 camere per pagina)" },
    { id: "2x3", label: "2×3", title: "Griglia uniforme 2 colonne" },
    { id: "3x2", label: "3×2", title: "Griglia uniforme 3 colonne" },
    ...s.length > 6 ? [{ id: "3x3", label: "3×3", title: "Griglia 3×3 (fino a 9 camere)" }] : []
  ];
  return /* @__PURE__ */ o.jsxs("div", { className: "live-stage", ref: ve, children: [
    /* @__PURE__ */ o.jsxs("div", { className: "live-toolbar", children: [
      /* @__PURE__ */ o.jsxs("div", { className: "toolbar-left", children: [
        /* @__PURE__ */ o.jsxs("div", { className: "seg-group", title: "Layout misti (riquadri grandi + piccoli)", children: [
          /* @__PURE__ */ o.jsx("span", { className: "seg-prefix hide-sm", children: /* @__PURE__ */ o.jsx(Df, { size: 12 }) }),
          V.map((k) => /* @__PURE__ */ o.jsx(
            "button",
            {
              type: "button",
              className: `seg-item mono ${K === k.id ? "active" : ""}`,
              title: k.title,
              onClick: () => M(k.id),
              children: k.label
            },
            k.id
          ))
        ] }),
        /* @__PURE__ */ o.jsx("div", { className: "seg-group", title: "Griglie uniformi X×X", children: w.map((k) => /* @__PURE__ */ o.jsx(
          "button",
          {
            type: "button",
            className: `seg-item mono ${K === k.id ? "active" : ""}`,
            title: k.title,
            onClick: () => M(k.id),
            children: k.label
          },
          k.id
        )) }),
        K === "2x2" && s.length > 4 && /* @__PURE__ */ o.jsxs("div", { className: "seg-group mono", title: "Pagina camere 2×2", children: [
          /* @__PURE__ */ o.jsx(
            "button",
            {
              type: "button",
              className: "seg-item",
              style: { padding: "4px 6px" },
              onClick: () => se((k) => (k - 1 + Z) % Z),
              title: "Camere precedenti",
              children: /* @__PURE__ */ o.jsx(Ea, { size: 13 })
            }
          ),
          /* @__PURE__ */ o.jsxs("span", { style: { fontSize: 11, color: "var(--text-dim)", padding: "0 4px" }, children: [
            "CH ",
            ce + 1,
            "–",
            Math.min(s.length, ce + 4)
          ] }),
          /* @__PURE__ */ o.jsx(
            "button",
            {
              type: "button",
              className: "seg-item",
              style: { padding: "4px 6px" },
              onClick: () => se((k) => (k + 1) % Z),
              title: "Camere successive",
              children: /* @__PURE__ */ o.jsx(za, { size: 13 })
            }
          )
        ] }),
        K === "1x1" && s.length > 0 && /* @__PURE__ */ o.jsx("div", { className: "seg-group wrap-pills", children: s.map((k) => /* @__PURE__ */ o.jsxs(
          "button",
          {
            type: "button",
            className: `seg-item ${k.userChannel === J ? "active" : ""}`,
            onClick: () => W(k.userChannel),
            children: [
              "CH ",
              k.userChannel,
              " · ",
              k.name
            ]
          },
          k.userChannel
        )) })
      ] }),
      /* @__PURE__ */ o.jsxs("div", { className: "toolbar-right", children: [
        /* @__PURE__ */ o.jsxs("span", { className: "status-chip mono", children: [
          /* @__PURE__ */ o.jsx(
            "span",
            {
              className: `dot ${Ne === me.length && me.length > 0 ? "ok" : Ne > 0 ? "warn" : "err"}`
            }
          ),
          Ne,
          "/",
          me.length,
          " stream attivi",
          xe > 0 ? ` · ~${(xe / 1e3).toFixed(1)} Mbps` : ""
        ] }),
        /* @__PURE__ */ o.jsxs(
          "button",
          {
            type: "button",
            className: "btn",
            onClick: () => R((k) => k + 1),
            title: "Riconnetti tutti gli stream",
            children: [
              /* @__PURE__ */ o.jsx(jr, { size: 13 }),
              " Riconnetti"
            ]
          }
        ),
        /* @__PURE__ */ o.jsxs(
          "button",
          {
            type: "button",
            className: "btn hide-sm",
            onClick: ye,
            title: "Schermo intero",
            children: [
              /* @__PURE__ */ o.jsx(Ma, { size: 13 }),
              " Schermo intero"
            ]
          }
        )
      ] })
    ] }),
    me.length === 0 ? /* @__PURE__ */ o.jsx("div", { className: "card", style: { padding: 20, color: "var(--muted)" }, children: "Nessun canale configurato." }) : K === "bento" && me.length >= 3 ? /* @__PURE__ */ o.jsxs("div", { className: "bento-live", children: [
      /* @__PURE__ */ o.jsx("div", { className: "row-top", children: me.slice(0, pe).map((k, $) => Se(k, $)) }),
      /* @__PURE__ */ o.jsx(
        "div",
        {
          className: "row-bot",
          style: me.length - pe !== 3 ? { gridTemplateColumns: `repeat(${Math.min(4, me.length - pe)}, minmax(0, 1fr))` } : void 0,
          children: me.slice(pe).map((k, $) => Se(k, pe + $))
        }
      )
    ] }) : /* @__PURE__ */ o.jsx("div", { className: `cam-grid ${z}`, children: me.map(Se) }),
    A && /* @__PURE__ */ o.jsxs("div", { className: "live-footer", children: [
      /* @__PURE__ */ o.jsxs("div", { className: "footer-left", children: [
        /* @__PURE__ */ o.jsxs("span", { children: [
          "Selezione: ",
          /* @__PURE__ */ o.jsxs("strong", { style: { color: "var(--text)" }, children: [
            "CH ",
            A.userChannel,
            " · ",
            A.name
          ] })
        ] }),
        /* @__PURE__ */ o.jsx("span", { className: "sep hide-sm", children: "|" }),
        /* @__PURE__ */ o.jsxs("span", { className: "hide-sm", children: [
          "Trasporto:",
          " ",
          /* @__PURE__ */ o.jsx("span", { className: "mono", style: { color: "var(--text-dim)" }, children: te === "fmp4" ? "HTTPS fMP4" : "go2rtc WebRTC" })
        ] }),
        /* @__PURE__ */ o.jsx("span", { className: "sep hide-md", children: "|" }),
        /* @__PURE__ */ o.jsxs("span", { className: "hide-md", children: [
          "Registrazione attiva su ",
          Q,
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
            onClick: () => ie(A.userChannel),
            children: [
              /* @__PURE__ */ o.jsx(Di, { size: 13 }),
              " Apri Playback CH ",
              A.userChannel
            ]
          }
        )
      ] })
    ] })
  ] });
}
const np = [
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
function En(s, h, u) {
  return Math.max(h, Math.min(u, s));
}
function rp({
  date: s,
  files: h,
  activeClip: u,
  currentDvrTs: _,
  clipRange: C,
  onMarkIn: S,
  onMarkOut: ie,
  onClearRange: K,
  onExportRange: M,
  onSeekTimestamp: J
}) {
  const W = b.useMemo(() => {
    const [w, d, y] = s.split("-").map(Number), H = Date.UTC(w, d - 1, y, 0, 0, 0) / 1e3;
    return { start: H, end: H + 86400 };
  }, [s]), [P, D] = b.useState(86400), [je, se] = b.useState(W.start), [ee, R] = b.useState(null), [Y, he] = b.useState(0), [ve, U] = b.useState(800);
  b.useEffect(() => {
    se(W.start);
  }, [W.start]);
  const de = b.useRef(null);
  b.useEffect(() => {
    const w = de.current;
    if (!w || typeof ResizeObserver > "u") return;
    const d = new ResizeObserver((y) => {
      for (const H of y)
        H.contentRect.width > 0 && U(H.contentRect.width);
    });
    return d.observe(w), () => d.disconnect();
  }, []);
  const Z = b.useRef({ active: !1, startX: 0, origViewStart: 0, moved: !1 }), O = En(je, W.start, W.end - P), ce = O + P, me = (w, d) => {
    const y = En(w, 300, 86400), H = _ >= W.start && _ <= W.end ? _ : O + P / 2, k = En(H - y / 2, W.start, W.end - y);
    D(y), se(k);
  }, A = () => {
    _ >= W.start && _ <= W.end && se(En(_ - P / 2, W.start, W.end - P));
  }, Ne = b.useMemo(() => {
    const w = ve < 520;
    let d = w ? 14400 : 7200;
    P <= 600 ? d = w ? 120 : 60 : P <= 1800 ? d = w ? 600 : 300 : P <= 7200 ? d = w ? 1800 : 900 : P <= 21600 && (d = w ? 3600 : 1800);
    const y = Math.ceil(O / d) * d, H = [];
    for (let k = y; k <= ce; k += d) {
      const $ = (k - O) / P * 100;
      $ >= 0 && $ <= 96 && H.push({
        ts: k,
        pct: $,
        label: P <= 1800 ? nn(k) : Na(k)
      });
    }
    return H;
  }, [O, ce, P, ve]), xe = (w) => {
    const d = de.current;
    if (!d) return null;
    const y = d.getBoundingClientRect();
    if (y.width <= 0) return null;
    const H = En((w - y.left) / y.width, 0, 1);
    return { ts: Math.floor(O + H * P), pct: H * 100, width: y.width };
  }, Q = (w) => {
    w.target.closest(".tl-range-pill") || (w.currentTarget.setPointerCapture(w.pointerId), Z.current = {
      active: !0,
      startX: w.clientX,
      origViewStart: O,
      moved: !1
    });
  }, te = (w) => {
    const d = xe(w.clientX);
    if (d && (R(d.ts), he(d.pct)), !Z.current.active || !de.current) return;
    const y = w.clientX - Z.current.startX;
    if (Math.abs(y) > 4 && (Z.current.moved = !0), Z.current.moved && P < 86400) {
      const H = de.current.getBoundingClientRect().width || 1, k = -y / H * P;
      se(En(Z.current.origViewStart + k, W.start, W.end - P));
    }
  }, ye = (w) => {
    w.currentTarget.hasPointerCapture(w.pointerId) && w.currentTarget.releasePointerCapture(w.pointerId);
    const d = Z.current.moved;
    if (Z.current.active = !1, !d) {
      const y = xe(w.clientX);
      y && J(y.ts);
    }
  }, Se = b.useMemo(() => ee === null ? !1 : h.some((w) => ee >= w.startTime && ee <= w.stopTime), [h, ee]), pe = b.useMemo(() => h.some((w) => w.type !== 1), [h]), z = _ >= O && _ <= ce ? (_ - O) / P * 100 : null, V = b.useMemo(() => {
    if (!C || C.stop <= C.start || C.stop < O || C.start > ce) return null;
    const w = Math.max(0, (C.start - O) / P * 100), d = Math.min(100, (C.stop - O) / P * 100), y = Math.max(0.5, d - w);
    return {
      left: w,
      width: y,
      center: En(w + y / 2, 14, 86)
    };
  }, [C, O, ce, P]);
  return /* @__PURE__ */ o.jsxs("div", { className: "card timeline-card", children: [
    /* @__PURE__ */ o.jsxs("div", { className: "tl-head", children: [
      /* @__PURE__ */ o.jsxs("div", { className: "tl-head-left", children: [
        /* @__PURE__ */ o.jsx("span", { style: { fontSize: 12, fontWeight: 600 }, children: "Timeline 24h" }),
        /* @__PURE__ */ o.jsx("div", { className: "seg-group mono", style: { padding: 2 }, children: np.map((w) => /* @__PURE__ */ o.jsx(
          "button",
          {
            type: "button",
            className: `seg-item ${P === w.span ? "active" : ""}`,
            style: { padding: "3px 8px", fontSize: 11 },
            onClick: () => me(w.span),
            children: w.label
          },
          w.label
        )) }),
        /* @__PURE__ */ o.jsx(
          "button",
          {
            type: "button",
            className: "btn icon-only",
            style: { padding: "4px 7px" },
            onClick: () => me(Math.round(P / 2)),
            title: "Avvicina (Zoom in)",
            children: /* @__PURE__ */ o.jsx(Vf, { size: 13 })
          }
        ),
        /* @__PURE__ */ o.jsx(
          "button",
          {
            type: "button",
            className: "btn icon-only",
            style: { padding: "4px 7px" },
            onClick: () => me(Math.round(P * 2)),
            title: "Allontana (Zoom out)",
            children: /* @__PURE__ */ o.jsx(Bf, { size: 13 })
          }
        ),
        P < 86400 && /* @__PURE__ */ o.jsxs(
          "button",
          {
            type: "button",
            className: "btn",
            style: { padding: "4px 9px", fontSize: 11 },
            onClick: A,
            title: "Centra sul cursore corrente",
            children: [
              /* @__PURE__ */ o.jsx(Rf, { size: 13 }),
              " Playhead"
            ]
          }
        ),
        S && ie && _ > 0 && /* @__PURE__ */ o.jsxs("div", { className: "seg-group mono", style: { padding: 2 }, children: [
          /* @__PURE__ */ o.jsxs(
            "button",
            {
              type: "button",
              className: "seg-item",
              style: { padding: "3px 7px", fontSize: 11 },
              onClick: S,
              title: "Imposta inizio selezione clip al playhead",
              children: [
                /* @__PURE__ */ o.jsx(Ta, { size: 11 }),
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
              onClick: ie,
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
        pe && /* @__PURE__ */ o.jsxs("span", { className: "leg-item", children: [
          /* @__PURE__ */ o.jsx("span", { className: "swatch", style: { background: "var(--warn)" } }),
          "Evento"
        ] }),
        /* @__PURE__ */ o.jsxs("span", { className: "leg-item", children: [
          /* @__PURE__ */ o.jsx("span", { className: "swatch", style: { background: "var(--accent)" } }),
          "Attivo"
        ] }),
        C && /* @__PURE__ */ o.jsxs("span", { className: "leg-item", children: [
          /* @__PURE__ */ o.jsx("span", { className: "swatch", style: { background: "var(--ok)" } }),
          "Selezione clip"
        ] })
      ] }) })
    ] }),
    /* @__PURE__ */ o.jsxs(
      "div",
      {
        ref: de,
        className: "tl-track",
        onPointerDown: Q,
        onPointerMove: te,
        onPointerUp: ye,
        onPointerCancel: () => {
          Z.current.active = !1;
        },
        onPointerLeave: () => {
          Z.current.active || R(null);
        },
        children: [
          /* @__PURE__ */ o.jsx("div", { className: "tl-segs", children: h.map((w) => {
            if (w.stopTime < O || w.startTime > ce) return null;
            const d = Math.max(0, (w.startTime - O) / P * 100), y = Math.min(100, (w.stopTime - O) / P * 100), H = Math.max(0.35, y - d), k = (u == null ? void 0 : u.fileName) === w.fileName;
            return /* @__PURE__ */ o.jsx(
              "div",
              {
                className: `tl-seg ${k ? "active" : ""}`,
                style: { left: `${d}%`, width: `${H}%` },
                children: w.type !== 1 && /* @__PURE__ */ o.jsx("div", { className: "tl-motion", style: { left: 0, width: "100%" } })
              },
              w.fileName
            );
          }) }),
          V && C && /* @__PURE__ */ o.jsxs(o.Fragment, { children: [
            /* @__PURE__ */ o.jsx(
              "div",
              {
                className: "tl-range",
                style: { left: `${V.left}%`, width: `${V.width}%` }
              }
            ),
            /* @__PURE__ */ o.jsxs("div", { className: "tl-range-pill mono", style: { left: `${V.center}%` }, children: [
              /* @__PURE__ */ o.jsxs("span", { children: [
                "IN ",
                Na(C.start),
                " – OUT ",
                Na(C.stop)
              ] }),
              M && /* @__PURE__ */ o.jsxs(
                "button",
                {
                  type: "button",
                  className: "tl-range-act",
                  onClick: () => M(C.start, Math.min(C.stop, C.start + 1800)),
                  title: "Esporta selezione (max 30 min)",
                  children: [
                    /* @__PURE__ */ o.jsx(Li, { size: 10 }),
                    " Esporta"
                  ]
                }
              ),
              K && /* @__PURE__ */ o.jsx(
                "button",
                {
                  type: "button",
                  className: "tl-range-act",
                  onClick: K,
                  title: "Annulla selezione",
                  children: /* @__PURE__ */ o.jsx(Hf, { size: 10 })
                }
              )
            ] })
          ] }),
          ee !== null && /* @__PURE__ */ o.jsxs(o.Fragment, { children: [
            /* @__PURE__ */ o.jsx("div", { className: "tl-hover", style: { left: `${Y}%` } }),
            /* @__PURE__ */ o.jsxs(
              "div",
              {
                className: `tl-tooltip mono ${Se ? "has-rec" : ""}`,
                style: { left: `${En(Y, 9, 91)}%` },
                children: [
                  nn(ee),
                  Se ? " · Reg. attiva" : ""
                ]
              }
            )
          ] }),
          z !== null && /* @__PURE__ */ o.jsx("div", { className: "tl-cursor", style: { left: `${z}%` } }),
          /* @__PURE__ */ o.jsx("div", { className: "tl-ticks", children: Ne.map((w) => /* @__PURE__ */ o.jsx("div", { className: "tl-tick mono", style: { left: `${w.pct}%` }, children: w.label }, w.ts)) })
        ]
      }
    )
  ] });
}
const zc = ["Gen", "Feb", "Mar", "Apr", "Mag", "Giu", "Lug", "Ago", "Set", "Ott", "Nov", "Dic"], lp = [0.5, 1, 2, 4];
function ja() {
  const s = /* @__PURE__ */ new Date(), h = s.getFullYear(), u = String(s.getMonth() + 1).padStart(2, "0"), _ = String(s.getDate()).padStart(2, "0");
  return `${h}-${u}-${_}`;
}
function yc(s) {
  const [, h, u] = s.split("-").map(Number);
  return `${u} ${zc[(h - 1) % 12] ?? String(h).padStart(2, "0")}`;
}
function vl(s) {
  const h = Math.max(0, Math.floor(s)), u = Math.floor(h / 3600), _ = Math.floor(h % 3600 / 60), C = h % 60;
  return u > 0 ? `${u}h ${String(_).padStart(2, "0")}m` : `${String(_).padStart(2, "0")}:${String(C).padStart(2, "0")}`;
}
function ip({ channels: s, initialChannel: h }) {
  var Lr, Dr;
  const [u, _] = b.useState(h ?? ((Lr = s[0]) == null ? void 0 : Lr.userChannel) ?? 1), [C, S] = b.useState(ja), [ie, K] = b.useState(() => {
    const [p, L] = ja().split("-").map(Number);
    return { year: p, monthIdx: L - 1 };
  }), [M, J] = b.useState(null), [W, P] = b.useState(!1), [D, je] = b.useState([]), [se, ee] = b.useState(!1), [R, Y] = b.useState(""), [he, ve] = b.useState(!0), [U, de] = b.useState("all"), [Z, O] = b.useState(() => /* @__PURE__ */ new Set()), [ce, me] = b.useState(null), [A, Ne] = b.useState(null), [xe, Q] = b.useState(0), [te, ye] = b.useState(0), [Se, pe] = b.useState(0), [z, V] = b.useState(0), [w, d] = b.useState(!1), [y, H] = b.useState(!0), [k, $] = b.useState(1), [oe, fe] = b.useState(!1), [ae, we] = b.useState(!1), [Ie, lt] = b.useState(""), [Cr, zn] = b.useState(null), [Kn, Er] = b.useState("00:00:00"), [zr, Xn] = b.useState(!1), [Tr, Tn] = b.useState(""), Be = b.useRef(null), Vt = b.useRef(null), wt = b.useRef(null), _n = b.useRef(0), kt = b.useRef(!1), it = () => {
    wt.current !== null && (window.clearTimeout(wt.current), wt.current = null), we(!1);
  }, _r = () => {
    wt.current === null && (wt.current = window.setTimeout(() => {
      wt.current = null, we(!0);
    }, 220));
  };
  b.useEffect(() => () => {
    wt.current !== null && window.clearTimeout(wt.current);
  }, []), b.useEffect(() => {
    h && _(h);
  }, [h]), b.useEffect(() => {
    const [p, L] = C.split("-").map(Number);
    p && L && K({ year: p, monthIdx: L - 1 });
  }, [C]);
  const Yn = async (p = u, L = !1) => {
    P(!0);
    try {
      const X = await Xe.playbackDates(p, L);
      J(X), X.maxDate && S((le) => le > X.maxDate || !X.dates.includes(le) ? X.maxDate : le);
    } catch {
    } finally {
      P(!1);
    }
  };
  b.useEffect(() => {
    J(null), Yn(u, !1);
  }, [u]);
  const Pn = async (p = u, L = C, X = !1) => {
    const le = ++_n.current;
    ee(!0), Y("");
    try {
      const Te = await Xe.playbackFiles(p, L);
      if (le !== _n.current) return;
      if (je(Te.files), O(/* @__PURE__ */ new Set()), Te.files.length > 0 && X) {
        const Ce = Te.files[Te.files.length - 1];
        it(), fe(!1), lt(""), V(0), Ne(Ce), Q(Ce.startTime), ye((nr) => nr + 1), d(!1);
      }
    } catch (Te) {
      if (le !== _n.current) return;
      Y(Te instanceof Error ? Te.message : "Errore ricerca registrazioni"), je([]);
    } finally {
      le === _n.current && ee(!1);
    }
  };
  b.useEffect(() => {
    it(), fe(!1), lt(""), Ne(null), Q(0), pe(0), V(0), de("all"), me(null), Pn(u, C, !0);
  }, [u, C]);
  const Dt = (M == null ? void 0 : M.maxDate) || ja(), ft = M == null ? void 0 : M.minDate, rn = (p) => {
    if (p) {
      if (Dt && p > Dt) {
        S(Dt);
        return;
      }
      if (ft && p < ft) {
        S(ft);
        return;
      }
      S(p);
    }
  }, Pr = b.useMemo(() => {
    const [p, L, X] = C.split("-").map(Number), le = Date.UTC(p, L - 1, X, 0, 0, 0) / 1e3;
    return { start: le, end: le + 86400 };
  }, [C]), pt = (p, L) => {
    const X = Math.max(p.startTime, Math.min(p.stopTime - 2, Math.floor(L)));
    it(), kt.current = !1, fe(!1), lt(""), V(0), Ne(p), Q(X), ye((le) => le + 1), pe(0), zn(null), d(!1);
  }, Mn = (p) => {
    if (D.length === 0) return;
    const L = D.find((X) => p >= X.startTime && p <= X.stopTime) ?? D.reduce(
      (X, le) => Math.abs(le.startTime - p) < Math.abs(X.startTime - p) ? le : X
    );
    pt(L, p);
  }, Ot = A ? Math.max(1, A.stopTime - A.startTime) : 0, $e = A ? Math.min(A.stopTime, xe + Math.floor(Se)) : 0, qn = A ? Math.max(0, Math.min(Ot, $e - A.startTime)) : 0, ln = Cr !== null ? Cr : qn, Zn = A ? A.startTime + ln : 0, Jn = Ot > 0 ? Math.min(100, Math.max(0, ln / Ot * 100)) : 0;
  b.useEffect(() => {
    $e > 0 && !zr && Er(nn($e));
  }, [$e, zr]);
  const on = (p) => {
    p.preventDefault();
    const L = Kn.split(":").map(Number);
    if (L.length < 2 || L.some(Number.isNaN)) return;
    const X = L[0] ?? 0, le = L[1] ?? 0, Te = L[2] ?? 0, Ce = Pr.start + X * 3600 + le * 60 + Te;
    Mn(Ce);
  };
  b.useEffect(() => {
    if (!A) {
      Tn("");
      return;
    }
    const p = Be.current;
    if (!p) return;
    const L = new AbortController();
    let X = !1, le = null;
    Tn("");
    const Te = () => {
      le == null || le(), le = null, p.pause(), p.srcObject = null, p.hasAttribute("src") && (p.removeAttribute("src"), p.load());
    };
    return window.addEventListener("pagehide", Te), Cc({
      video: p,
      signal: L.signal,
      isLive: !1,
      fetchResponse: (Ce) => Xe.fetchPlaybackStream(u, A.startTime, A.stopTime, xe, Ce),
      onUnsupported: () => {
        Xe.resolvePlaybackStreamUrl(u, A.startTime, A.stopTime, xe, L.signal).then((Ce) => {
          X || Tn(Ce);
        }).catch((Ce) => {
          X || L.signal.aborted || (it(), d(!0), lt(Ce instanceof Error ? Ce.message : "Errore avvio playback"));
        });
      },
      onAutoMuted: () => H(!0),
      onBufferReady: () => lt(""),
      onProgress: () => $t()
    }).then((Ce) => {
      X ? Ce() : le = Ce;
    }).catch((Ce) => {
      X || L.signal.aborted || (it(), d(!0), lt(Ce instanceof Error ? Ce.message : "Impossibile caricare questo punto dal DVR."));
    }), () => {
      X = !0, L.abort(), window.removeEventListener("pagehide", Te), Te();
    };
  }, [u, A, xe, te]);
  const mt = async (p, L) => {
    try {
      const X = await Xe.resolvePlaybackDownloadUrl(u, p, L), le = document.createElement("a");
      le.href = X, le.download = "", document.body.appendChild(le), le.click(), le.remove();
    } catch (X) {
      Y(X instanceof Error ? X.message : "Errore download clip");
    }
  }, wl = async () => {
    const p = D.filter((L) => Z.has(L.fileName));
    for (let L = 0; L < p.length; L++)
      await mt(p[L].startTime, p[L].stopTime), L + 1 < p.length && await new Promise((X) => window.setTimeout(X, 250));
  }, kl = () => {
    const p = Be.current;
    if (!p || p.videoWidth === 0 || p.videoHeight === 0) return;
    const L = document.createElement("canvas");
    L.width = p.videoWidth, L.height = p.videoHeight;
    const X = L.getContext("2d");
    X && (X.drawImage(p, 0, 0, L.width, L.height), L.toBlob((le) => {
      if (!le) return;
      const Te = URL.createObjectURL(le), Ce = document.createElement("a");
      Ce.href = Te, Ce.download = `pb_cam${u}_${C}_${nn(Zn || $e).replace(/:/g, "")}.png`, document.body.appendChild(Ce), Ce.click(), Ce.remove(), window.setTimeout(() => URL.revokeObjectURL(Te), 4e3);
    }, "image/png"));
  }, We = A ? D.findIndex((p) => p.fileName === A.fileName) : -1, Sl = ((Dr = s.find((p) => p.userChannel === u)) == null ? void 0 : Dr.name) || `Camera ${u}`, bl = () => {
    if (We >= 0 && We + 1 < D.length) {
      const p = D[We + 1];
      pt(p, p.startTime);
    } else
      d(!0);
  }, Rn = () => {
    const p = Be.current;
    p && (p.paused ? (p.play(), d(!1)) : (p.pause(), d(!0)));
  }, Nl = () => {
    const p = Be.current;
    p && (p.muted = !p.muted, H(p.muted));
  }, Ln = (p) => {
    $(p), Be.current && (Be.current.playbackRate = p);
  }, Mr = () => {
    const p = Vt.current;
    p && (document.fullscreenElement ? document.exitFullscreen() : p.requestFullscreen && p.requestFullscreen());
  }, $t = () => {
    const p = Be.current;
    if (!p || !A || Ot <= 0 || p.buffered.length === 0) return;
    const L = xe + p.buffered.end(p.buffered.length - 1), X = Math.min(100, Math.max(0, (L - A.startTime) / Ot * 100));
    V(X);
  }, Rr = b.useMemo(() => {
    let p = 0, L = 0;
    const X = /* @__PURE__ */ new Set();
    for (const le of D)
      p += Math.max(0, le.stopTime - le.startTime), L += le.size, X.add(nn(le.startTime).slice(0, 2));
    return {
      durationLabel: vl(p),
      sizeGb: (L / (1024 * 1024 * 1024)).toFixed(1),
      hours: Array.from(X).sort()
    };
  }, [D]), Bt = b.useMemo(() => {
    let p = D;
    return U !== "all" && (p = p.filter((L) => nn(L.startTime).slice(0, 2) === U)), he ? [...p].reverse() : p;
  }, [D, U, he]), Wt = b.useMemo(() => {
    let p = 0, L = 0;
    for (const X of D)
      Z.has(X.fileName) && (p++, L += X.size);
    return { count: p, bytes: L };
  }, [D, Z]), er = (p) => {
    O((L) => {
      const X = new Set(L);
      return X.has(p) ? X.delete(p) : X.add(p), X;
    });
  }, tr = b.useMemo(() => new Set((M == null ? void 0 : M.dates) ?? []), [M]), Oi = b.useMemo(() => {
    const p = (new Date(Date.UTC(ie.year, ie.monthIdx, 1)).getUTCDay() + 6) % 7, L = new Date(Date.UTC(ie.year, ie.monthIdx + 1, 0)).getUTCDate(), X = [];
    for (let le = 0; le < p; le++) X.push(null);
    for (let le = 1; le <= L; le++) {
      const Te = `${ie.year}-${String(ie.monthIdx + 1).padStart(2, "0")}-${String(le).padStart(2, "0")}`, Ce = !!(Dt && Te > Dt || ft && Te < ft);
      X.push({
        day: le,
        ymd: Te,
        avail: tr.has(Te),
        selected: Te === C,
        disabled: Ce
      });
    }
    return X;
  }, [ie, tr, C, ft, Dt]), jl = (p) => {
    K((L) => {
      const X = new Date(Date.UTC(L.year, L.monthIdx + p, 1));
      return { year: X.getUTCFullYear(), monthIdx: X.getUTCMonth() };
    });
  }, Cl = A ? Math.max(A.startTime, $e - 60) : 0, Qt = A ? Math.min(A.stopTime, Cl + 120) : 0;
  return /* @__PURE__ */ o.jsxs("div", { className: "pb-view", children: [
    /* @__PURE__ */ o.jsxs("div", { className: "pb-topbar", children: [
      /* @__PURE__ */ o.jsx("div", { className: "pb-left-filters", children: /* @__PURE__ */ o.jsx("div", { className: "seg-group wrap-pills", children: s.map((p) => /* @__PURE__ */ o.jsxs(
        "button",
        {
          type: "button",
          className: `seg-item ${p.userChannel === u ? "active" : ""}`,
          onClick: () => _(p.userChannel),
          children: [
            "CH ",
            p.userChannel,
            " · ",
            p.name
          ]
        },
        p.userChannel
      )) }) }),
      /* @__PURE__ */ o.jsxs("div", { className: "pb-right-filters", children: [
        /* @__PURE__ */ o.jsxs("label", { className: "jump-box mono", title: "Data registrazioni (orologio DVR)", children: [
          /* @__PURE__ */ o.jsx(pc, { size: 14, color: "var(--accent)" }),
          /* @__PURE__ */ o.jsx(
            "input",
            {
              className: "bare-input mono",
              type: "date",
              value: C,
              min: ft,
              max: Dt,
              onChange: (p) => rn(p.target.value)
            }
          )
        ] }),
        /* @__PURE__ */ o.jsxs("form", { onSubmit: on, className: "pb-jump-form", children: [
          /* @__PURE__ */ o.jsxs("label", { className: "jump-box mono", title: "Salta all'orario (24h HH:MM:SS)", children: [
            /* @__PURE__ */ o.jsx(Sc, { size: 13, color: "var(--muted)" }),
            /* @__PURE__ */ o.jsx(
              "input",
              {
                className: "bare-input mono",
                type: "text",
                inputMode: "numeric",
                maxLength: 8,
                placeholder: "HH:MM:SS",
                style: { width: 68 },
                value: Kn,
                onFocus: () => Xn(!0),
                onBlur: () => Xn(!1),
                onChange: (p) => Er(p.target.value)
              }
            )
          ] }),
          /* @__PURE__ */ o.jsx("button", { className: "btn solid", type: "submit", disabled: D.length === 0, children: "Vai all'orario" })
        ] }),
        /* @__PURE__ */ o.jsx(
          "button",
          {
            type: "button",
            className: "btn icon-only",
            disabled: se || W,
            onClick: () => {
              Yn(u, !0), Pn(u, C, !1);
            },
            title: "Ricarica date e registrazioni dal DVR",
            children: /* @__PURE__ */ o.jsx(jr, { size: 14 })
          }
        )
      ] })
    ] }),
    R && /* @__PURE__ */ o.jsx("div", { className: "card alert-err", children: R }),
    /* @__PURE__ */ o.jsxs("div", { className: "pb-grid", children: [
      /* @__PURE__ */ o.jsxs("div", { className: "pb-main", children: [
        /* @__PURE__ */ o.jsxs("div", { className: "card player-card", ref: Vt, children: [
          A && /* @__PURE__ */ o.jsxs("div", { className: "video-top-hud", onClick: (p) => p.stopPropagation(), children: [
            /* @__PURE__ */ o.jsxs("div", { className: "pb-badge", children: [
              /* @__PURE__ */ o.jsx("span", { className: "dot accent" }),
              /* @__PURE__ */ o.jsxs("strong", { children: [
                "CH ",
                u,
                " · ",
                Sl
              ] }),
              /* @__PURE__ */ o.jsx("span", { className: "mono", style: { color: "var(--accent)" }, children: nn(Zn) }),
              /* @__PURE__ */ o.jsx("span", { className: "hide-sm", style: { color: "var(--muted)" }, children: "·" }),
              /* @__PURE__ */ o.jsxs("span", { className: "mono hide-sm", style: { opacity: 0.85 }, children: [
                "Seg. ",
                We >= 0 ? We + 1 : "-",
                "/",
                D.length,
                " (",
                vl(Ot),
                ")"
              ] })
            ] }),
            /* @__PURE__ */ o.jsxs("div", { className: "pb-actions-hud", children: [
              /* @__PURE__ */ o.jsxs(
                "button",
                {
                  type: "button",
                  className: "glass-btn",
                  disabled: !oe,
                  onClick: kl,
                  title: "Salva istantanea del fotogramma corrente",
                  children: [
                    /* @__PURE__ */ o.jsx(Pa, { size: 13 }),
                    " Snapshot"
                  ]
                }
              ),
              /* @__PURE__ */ o.jsxs(
                "button",
                {
                  type: "button",
                  className: "glass-btn",
                  onClick: () => void mt(Cl, Qt),
                  title: "Esporta clip di 2 minuti attorno a questo momento",
                  children: [
                    /* @__PURE__ */ o.jsx(Ta, { size: 13 }),
                    " Clip 2m"
                  ]
                }
              ),
              /* @__PURE__ */ o.jsxs(
                "button",
                {
                  type: "button",
                  className: "glass-btn accent",
                  onClick: () => void mt(A.startTime, A.stopTime),
                  title: "Scarica intero segmento MP4",
                  children: [
                    /* @__PURE__ */ o.jsx(Li, { size: 13 }),
                    " Segmento MP4"
                  ]
                }
              )
            ] })
          ] }),
          /* @__PURE__ */ o.jsx(
            "div",
            {
              className: "video-stage",
              onClick: Rn,
              style: { cursor: A ? "pointer" : "default" },
              children: A ? /* @__PURE__ */ o.jsxs(o.Fragment, { children: [
                /* @__PURE__ */ o.jsx(
                  "video",
                  {
                    ref: Be,
                    src: Tr || void 0,
                    poster: jc,
                    autoPlay: !0,
                    playsInline: !0,
                    muted: y,
                    onLoadedData: () => {
                      fe(!0), it(), $t(), Be.current && (Be.current.playbackRate = k);
                    },
                    onCanPlay: () => {
                      fe(!0), it(), lt("");
                    },
                    onProgress: $t,
                    onTimeUpdate: () => {
                      Be.current && pe(Be.current.currentTime), $t(), it();
                    },
                    onPlaying: () => {
                      fe(!0), it(), lt(""), d(!1);
                    },
                    onPause: () => {
                      it(), d(!0);
                    },
                    onWaiting: () => {
                      Ie || _r();
                    },
                    onStalled: () => {
                      Ie || _r();
                    },
                    onError: (p) => {
                      const L = p.currentTarget.error;
                      (L == null ? void 0 : L.code) !== MediaError.MEDIA_ERR_ABORTED && (!Tr && !p.currentTarget.src || (it(), d(!0), lt("Impossibile caricare questo punto dal DVR.")));
                    },
                    onEnded: bl
                  },
                  `${u}-${A.fileName}-${xe}-${te}`
                ),
                /* @__PURE__ */ o.jsx("div", { className: "cam-grad-top" }),
                !oe && !Ie && /* @__PURE__ */ o.jsx("div", { className: "video-overlay", style: { pointerEvents: "none" }, children: "Connessione stream playback dal DVR..." }),
                oe && ae && !Ie && /* @__PURE__ */ o.jsx("div", { className: "video-buffer-pill", children: "Buffer DVR..." }),
                Ie && /* @__PURE__ */ o.jsxs("div", { className: "video-overlay", onClick: (p) => p.stopPropagation(), children: [
                  /* @__PURE__ */ o.jsx("span", { children: Ie }),
                  /* @__PURE__ */ o.jsxs(
                    "button",
                    {
                      type: "button",
                      className: "btn solid",
                      onClick: () => pt(A, xe),
                      children: [
                        /* @__PURE__ */ o.jsx(jr, { size: 13 }),
                        " Riprova"
                      ]
                    }
                  )
                ] })
              ] }) : /* @__PURE__ */ o.jsx("div", { className: "video-overlay", children: se ? "Ricerca registrazioni sul DVR..." : "Nessuna registrazione disponibile per questa data" })
            }
          ),
          A && /* @__PURE__ */ o.jsxs("div", { className: "transport", children: [
            /* @__PURE__ */ o.jsxs("div", { className: "scrub-row", children: [
              /* @__PURE__ */ o.jsx("span", { className: "mono-time mono", children: vl(ln) }),
              /* @__PURE__ */ o.jsxs("div", { className: "scrub-visual-wrap", children: [
                /* @__PURE__ */ o.jsxs("div", { className: "scrub-track", children: [
                  /* @__PURE__ */ o.jsx("div", { className: "scrub-buffer", style: { width: `${z}%` } }),
                  /* @__PURE__ */ o.jsx("div", { className: "scrub-fill", style: { width: `${Jn}%` } }),
                  /* @__PURE__ */ o.jsx("div", { className: "scrub-thumb", style: { left: `${Jn}%` } })
                ] }),
                /* @__PURE__ */ o.jsx(
                  "input",
                  {
                    type: "range",
                    className: "clip-scrubber-overlay",
                    "aria-label": "Posizione nel segmento",
                    min: 0,
                    max: Ot,
                    step: 1,
                    value: ln,
                    onPointerDown: () => {
                      kt.current = !0;
                    },
                    onTouchStart: () => {
                      kt.current = !0;
                    },
                    onChange: (p) => zn(Number(p.target.value)),
                    onPointerUp: (p) => {
                      kt.current && (kt.current = !1, pt(A, A.startTime + Number(p.currentTarget.value)));
                    },
                    onPointerCancel: (p) => {
                      kt.current && (kt.current = !1, pt(A, A.startTime + Number(p.currentTarget.value)));
                    },
                    onTouchEnd: (p) => {
                      kt.current && (kt.current = !1, pt(A, A.startTime + Number(p.currentTarget.value)));
                    },
                    onKeyUp: (p) => {
                      (p.key === "ArrowLeft" || p.key === "ArrowRight") && pt(A, A.startTime + Number(p.target.value));
                    }
                  }
                )
              ] }),
              /* @__PURE__ */ o.jsx("span", { className: "mono-time mono", style: { textAlign: "right" }, children: vl(Ot) })
            ] }),
            /* @__PURE__ */ o.jsxs("div", { className: "ctrl-row", children: [
              /* @__PURE__ */ o.jsxs("div", { className: "ctrl-left", children: [
                /* @__PURE__ */ o.jsx(
                  "button",
                  {
                    type: "button",
                    className: "btn icon-only",
                    disabled: We <= 0,
                    onClick: () => We > 0 && pt(D[We - 1], D[We - 1].startTime),
                    title: "Segmento precedente",
                    children: /* @__PURE__ */ o.jsx(Ea, { size: 14 })
                  }
                ),
                /* @__PURE__ */ o.jsx(
                  "button",
                  {
                    type: "button",
                    className: "btn solid",
                    style: { padding: "6px 12px" },
                    onClick: Rn,
                    title: w ? "Riproduci" : "Pausa",
                    children: w ? /* @__PURE__ */ o.jsx(hc, { size: 14, fill: "currentColor" }) : /* @__PURE__ */ o.jsx(mc, { size: 14, fill: "currentColor" })
                  }
                ),
                /* @__PURE__ */ o.jsx(
                  "button",
                  {
                    type: "button",
                    className: "btn icon-only",
                    disabled: We < 0 || We >= D.length - 1,
                    onClick: () => We >= 0 && We < D.length - 1 && pt(D[We + 1], D[We + 1].startTime),
                    title: "Segmento successivo",
                    children: /* @__PURE__ */ o.jsx(za, { size: 14 })
                  }
                ),
                /* @__PURE__ */ o.jsx("button", { type: "button", className: "btn icon-only", onClick: Nl, title: "Audio", children: y ? /* @__PURE__ */ o.jsx(Uf, { size: 14 }) : /* @__PURE__ */ o.jsx(If, { size: 14 }) })
              ] }),
              /* @__PURE__ */ o.jsx("div", { className: "ctrl-center", children: /* @__PURE__ */ o.jsxs("div", { className: "step-strip mono", children: [
                [-300, -60, -15, -5].map((p) => /* @__PURE__ */ o.jsx(
                  "button",
                  {
                    type: "button",
                    className: "step-btn",
                    onClick: () => Mn($e + p),
                    children: p <= -60 ? `${p / 60}m` : `${p}s`
                  },
                  p
                )),
                /* @__PURE__ */ o.jsx("span", { className: "step-div" }),
                [5, 15, 60, 300].map((p) => /* @__PURE__ */ o.jsxs(
                  "button",
                  {
                    type: "button",
                    className: "step-btn",
                    onClick: () => Mn($e + p),
                    children: [
                      "+",
                      p >= 60 ? `${p / 60}m` : `${p}s`
                    ]
                  },
                  p
                ))
              ] }) }),
              /* @__PURE__ */ o.jsxs("div", { className: "ctrl-right", children: [
                /* @__PURE__ */ o.jsx("div", { className: "seg-group mono", style: { padding: 2 }, children: lp.map((p) => /* @__PURE__ */ o.jsxs(
                  "button",
                  {
                    type: "button",
                    className: `seg-item ${k === p ? "active" : ""}`,
                    style: { padding: "3px 7px", fontSize: 11 },
                    onClick: () => Ln(p),
                    children: [
                      p,
                      "×"
                    ]
                  },
                  p
                )) }),
                /* @__PURE__ */ o.jsx(
                  "button",
                  {
                    type: "button",
                    className: "btn icon-only",
                    onClick: Mr,
                    title: "Schermo intero",
                    children: /* @__PURE__ */ o.jsx(Ma, { size: 13 })
                  }
                )
              ] })
            ] })
          ] })
        ] }),
        /* @__PURE__ */ o.jsx(
          rp,
          {
            date: C,
            files: D,
            activeClip: A,
            currentDvrTs: $e,
            clipRange: ce,
            onMarkIn: () => {
              $e && me((p) => ({
                start: $e,
                stop: p && p.stop > $e ? p.stop : Math.min(Pr.end, $e + 120)
              }));
            },
            onMarkOut: () => {
              $e && me((p) => ({
                start: p && p.start < $e ? p.start : Math.max(Pr.start, $e - 120),
                stop: $e
              }));
            },
            onClearRange: () => me(null),
            onExportRange: (p, L) => void mt(p, L),
            onSeekTimestamp: Mn
          }
        )
      ] }),
      /* @__PURE__ */ o.jsxs("aside", { className: "pb-sidebar", children: [
        /* @__PURE__ */ o.jsxs("div", { className: "card cal-card", children: [
          /* @__PURE__ */ o.jsxs("div", { className: "card-hdr", children: [
            /* @__PURE__ */ o.jsxs("span", { className: "card-title", children: [
              /* @__PURE__ */ o.jsx(pc, { size: 14, color: "var(--accent)" }),
              "Giorni disponibili · ",
              zc[ie.monthIdx],
              " ",
              ie.year
            ] }),
            /* @__PURE__ */ o.jsxs("div", { style: { display: "flex", gap: 4 }, children: [
              /* @__PURE__ */ o.jsx("button", { type: "button", className: "sm-btn", onClick: () => jl(-1), title: "Mese precedente", children: /* @__PURE__ */ o.jsx(Ea, { size: 13 }) }),
              /* @__PURE__ */ o.jsx("button", { type: "button", className: "sm-btn", onClick: () => jl(1), title: "Mese successivo", children: /* @__PURE__ */ o.jsx(za, { size: 13 }) })
            ] })
          ] }),
          /* @__PURE__ */ o.jsxs("div", { className: "cal-grid", children: [
            ["L", "M", "M", "G", "V", "S", "D"].map((p, L) => /* @__PURE__ */ o.jsx("div", { className: "cal-dow", children: p }, L)),
            Oi.map(
              (p, L) => p === null ? /* @__PURE__ */ o.jsx("div", { className: "cal-day empty" }, `e-${L}`) : /* @__PURE__ */ o.jsx(
                "button",
                {
                  type: "button",
                  disabled: p.disabled,
                  className: `cal-day mono ${p.avail ? "avail" : ""} ${p.selected ? "selected" : ""}`,
                  onClick: () => rn(p.ymd),
                  children: p.day
                },
                p.ymd
              )
            )
          ] }),
          /* @__PURE__ */ o.jsxs("div", { className: "cal-foot", children: [
            /* @__PURE__ */ o.jsxs("span", { children: [
              /* @__PURE__ */ o.jsx("span", { className: "dot ok", style: { marginRight: 5 } }),
              M != null && M.dates.length ? `${M.dates.length} giorni (${yc(M.dates[0])}–${yc(
                M.dates[M.dates.length - 1]
              )})` : W ? "Scansione giorni..." : "Nessun archivio"
            ] }),
            /* @__PURE__ */ o.jsxs("span", { className: "mono", style: { color: "var(--text-dim)" }, children: [
              D.length,
              " seg · ",
              Rr.sizeGb,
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
                Bt.length,
                ")"
              ] })
            ] }),
            /* @__PURE__ */ o.jsxs("span", { className: "mono", style: { fontSize: 11, color: "var(--muted)" }, children: [
              Rr.durationLabel,
              " oggi"
            ] })
          ] }),
          /* @__PURE__ */ o.jsxs("div", { className: "seg-filters", children: [
            /* @__PURE__ */ o.jsxs(
              "select",
              {
                className: "mini-select",
                value: U,
                onChange: (p) => de(p.target.value),
                children: [
                  /* @__PURE__ */ o.jsx("option", { value: "all", children: "Tutte le ore" }),
                  Rr.hours.map((p) => /* @__PURE__ */ o.jsxs("option", { value: p, children: [
                    "Ore ",
                    p,
                    ":xx"
                  ] }, p))
                ]
              }
            ),
            /* @__PURE__ */ o.jsx(
              "button",
              {
                type: "button",
                className: "mini-select",
                onClick: () => ve((p) => !p),
                style: { cursor: "pointer" },
                children: he ? "Recenti ↓" : "Mattina ↑"
              }
            )
          ] }),
          Wt.count > 0 && /* @__PURE__ */ o.jsxs("div", { className: "seg-bulk-bar", children: [
            /* @__PURE__ */ o.jsxs("span", { children: [
              /* @__PURE__ */ o.jsx("strong", { children: Wt.count }),
              " ",
              Wt.count === 1 ? "segmento" : "segmenti",
              " (",
              gc(Wt.bytes),
              ")"
            ] }),
            /* @__PURE__ */ o.jsxs("div", { style: { display: "flex", alignItems: "center", gap: 8 }, children: [
              /* @__PURE__ */ o.jsxs(
                "button",
                {
                  type: "button",
                  className: "tl-range-act",
                  style: { color: "var(--accent)", fontWeight: 600 },
                  onClick: () => void wl(),
                  children: [
                    /* @__PURE__ */ o.jsx(Li, { size: 12 }),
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
                  onClick: () => O(/* @__PURE__ */ new Set()),
                  children: "Pulisci"
                }
              )
            ] })
          ] }),
          Bt.length === 0 ? /* @__PURE__ */ o.jsx("p", { style: { color: "var(--muted)", fontSize: 12.5 }, children: se ? "Caricamento segmenti..." : "Nessuna registrazione trovata per i filtri selezionati." }) : /* @__PURE__ */ o.jsx("div", { className: "seg-list", children: Bt.map((p) => {
            const L = (A == null ? void 0 : A.fileName) === p.fileName, X = Z.has(p.fileName), le = Math.max(1, p.stopTime - p.startTime), Te = L ? Math.min(100, Math.max(0, qn / le * 100)) : 0;
            return /* @__PURE__ */ o.jsxs("div", { className: `seg-row ${L ? "active" : ""}`, children: [
              /* @__PURE__ */ o.jsx(
                "button",
                {
                  type: "button",
                  className: `chk ${X ? "checked" : ""}`,
                  onClick: () => er(p.fileName),
                  "aria-label": "Seleziona segmento",
                  children: X && /* @__PURE__ */ o.jsx(Pf, { size: 11, strokeWidth: 3 })
                }
              ),
              /* @__PURE__ */ o.jsxs("div", { className: "seg-info", children: [
                /* @__PURE__ */ o.jsxs("div", { className: "seg-time-line", children: [
                  /* @__PURE__ */ o.jsxs("span", { className: "seg-time mono", children: [
                    nn(p.startTime),
                    " → ",
                    nn(p.stopTime)
                  ] }),
                  /* @__PURE__ */ o.jsx("span", { className: "seg-dur mono", children: vl(le) })
                ] }),
                /* @__PURE__ */ o.jsxs("div", { className: "seg-meta", children: [
                  /* @__PURE__ */ o.jsx("span", { className: "mono", children: gc(p.size) }),
                  /* @__PURE__ */ o.jsx("span", { children: "·" }),
                  /* @__PURE__ */ o.jsx("span", { children: p.type === 1 ? "Continuo" : `Evento (${p.type})` })
                ] }),
                L && /* @__PURE__ */ o.jsx("div", { className: "seg-prog", children: /* @__PURE__ */ o.jsx("div", { style: { width: `${Te}%` } }) })
              ] }),
              /* @__PURE__ */ o.jsxs("div", { className: "seg-btns", children: [
                /* @__PURE__ */ o.jsx(
                  "button",
                  {
                    type: "button",
                    className: "sm-btn play",
                    onClick: () => L ? Rn() : pt(p, p.startTime),
                    title: L && !w ? "Pausa" : "Riproduci",
                    children: L && !w ? /* @__PURE__ */ o.jsx(mc, { size: 12, fill: "currentColor" }) : /* @__PURE__ */ o.jsx(hc, { size: 12, fill: "currentColor" })
                  }
                ),
                /* @__PURE__ */ o.jsx(
                  "button",
                  {
                    type: "button",
                    className: "sm-btn",
                    onClick: () => {
                      const Ce = Math.floor((p.startTime + p.stopTime) / 2), nr = Math.max(p.startTime, Ce - 60);
                      mt(nr, Math.min(p.stopTime, nr + 120));
                    },
                    title: "Esporta clip 2 minuti dal segmento",
                    children: /* @__PURE__ */ o.jsx(Ta, { size: 12 })
                  }
                ),
                /* @__PURE__ */ o.jsx(
                  "button",
                  {
                    type: "button",
                    className: "sm-btn",
                    onClick: () => void mt(p.startTime, p.stopTime),
                    title: "Scarica segmento MP4",
                    children: /* @__PURE__ */ o.jsx(Li, { size: 12 })
                  }
                )
              ] })
            ] }, p.fileName);
          }) })
        ] })
      ] })
    ] })
  ] });
}
function wc(s) {
  return s === "2" ? "PAL" : s === "1" ? "NTSC" : s || "-";
}
function op({
  status: s,
  initialSettings: h = null,
  onSettingsLoaded: u,
  onOpenLive: _,
  onOpenPlayback: C
}) {
  const [S, ie] = b.useState(h), [K, M] = b.useState(!h), [J, W] = b.useState(""), [P, D] = b.useState({}), je = async () => {
    M(!0), W("");
    try {
      const U = await Xe.settings();
      ie(U), u == null || u(U);
    } catch (U) {
      W(U instanceof Error ? U.message : "Errore lettura impostazioni");
    } finally {
      M(!1);
    }
  };
  b.useEffect(() => {
    je();
  }, []), b.useEffect(() => {
    const U = (S == null ? void 0 : S.channels) ?? [];
    if (U.length === 0) return;
    const de = new AbortController();
    return Promise.all(
      U.map(async (Z) => {
        try {
          const O = await Xe.resolveLiveSnapshotUrl(Z.userChannel, de.signal);
          de.signal.aborted || D((ce) => ({ ...ce, [Z.userChannel]: O }));
        } catch {
        }
      })
    ), () => de.abort();
  }, [S == null ? void 0 : S.channels]);
  const se = s != null && s.diskTotalMb ? s.diskTotalMb / 1024 : 0, ee = s != null && s.diskFreeMb ? s.diskFreeMb / 1024 : 0, R = Math.max(0, se - ee), Y = se > 0 ? Math.min(100, Math.max(0, R / se * 100)) : 0, he = (S == null ? void 0 : S.channels.length) ?? (s == null ? void 0 : s.channels.length) ?? 0, ve = /* @__PURE__ */ new Map();
  for (const U of (s == null ? void 0 : s.channels) ?? [])
    ve.set(U.userChannel, U.recordMask);
  return /* @__PURE__ */ o.jsxs("div", { className: "settings-view", children: [
    /* @__PURE__ */ o.jsxs("div", { className: "set-head", children: [
      /* @__PURE__ */ o.jsxs("div", { className: "set-title-wrap", children: [
        /* @__PURE__ */ o.jsxs("div", { className: "set-title-row", children: [
          /* @__PURE__ */ o.jsx("h1", { className: "set-title", children: "Configurazione & Diagnostica DVR" }),
          /* @__PURE__ */ o.jsx("span", { className: "mvp-pill", children: "Sola lettura · Funzioni di modifica in completamento" })
        ] }),
        /* @__PURE__ */ o.jsx("p", { className: "set-sub", children: "Stato hardware DVRIP, archiviazione disco, rete e parametri di codifica dei canali" })
      ] }),
      /* @__PURE__ */ o.jsxs("button", { type: "button", className: "btn", onClick: () => void je(), disabled: K, children: [
        /* @__PURE__ */ o.jsx(jr, { size: 13 }),
        " Aggiorna stato"
      ] })
    ] }),
    J && /* @__PURE__ */ o.jsx("div", { className: "card alert-err", children: J }),
    /* @__PURE__ */ o.jsxs("div", { className: "bento-3", children: [
      /* @__PURE__ */ o.jsxs("section", { className: "card info-card", children: [
        /* @__PURE__ */ o.jsxs("div", { className: "info-hdr", children: [
          /* @__PURE__ */ o.jsxs("span", { className: "info-title", children: [
            /* @__PURE__ */ o.jsx("span", { className: "info-ico", children: /* @__PURE__ */ o.jsx(Mf, { size: 15 }) }),
            "Dispositivo"
          ] }),
          /* @__PURE__ */ o.jsxs("span", { className: s != null && s.connected ? "pill-ok" : "pill-warn", children: [
            /* @__PURE__ */ o.jsx("span", { className: `dot ${s != null && s.connected ? "ok" : "err"}` }),
            s != null && s.connected ? "Connesso" : "Disconnesso"
          ] })
        ] }),
        /* @__PURE__ */ o.jsxs("div", { className: "kv-list", children: [
          /* @__PURE__ */ o.jsx(yt, { k: "Nome DVR", v: (S == null ? void 0 : S.device.dvrName) || (s == null ? void 0 : s.dvrName) || "-", mono: !0 }),
          /* @__PURE__ */ o.jsx(yt, { k: "Board", v: (s == null ? void 0 : s.boardName) || "-", mono: !0 }),
          /* @__PURE__ */ o.jsx(yt, { k: "Firmware", v: (s == null ? void 0 : s.firmware) || "-", mono: !0 }),
          /* @__PURE__ */ o.jsx(yt, { k: "Ora DVR", v: (S == null ? void 0 : S.device.dvrTime) || (s == null ? void 0 : s.dvrTime) || "-", mono: !0 }),
          /* @__PURE__ */ o.jsx(
            yt,
            {
              k: "Canali Analogici",
              v: s != null && s.analogChannels ? `${he} / ${s.analogChannels} attivi` : String(he || "-"),
              mono: !0
            }
          )
        ] })
      ] }),
      /* @__PURE__ */ o.jsxs("section", { className: "card info-card", children: [
        /* @__PURE__ */ o.jsxs("div", { className: "info-hdr", children: [
          /* @__PURE__ */ o.jsxs("span", { className: "info-title", children: [
            /* @__PURE__ */ o.jsx("span", { className: "info-ico", children: /* @__PURE__ */ o.jsx(Lf, { size: 15 }) }),
            "Archiviazione Disco"
          ] }),
          /* @__PURE__ */ o.jsxs("span", { className: S != null && S.device.diskOverwrite ? "pill-ok" : "pill-muted", children: [
            /* @__PURE__ */ o.jsx("span", { className: `dot ${S != null && S.device.diskOverwrite ? "ok" : ""}` }),
            S != null && S.device.diskOverwrite ? "Sovrascrittura Attiva" : "Sovrascrittura Off"
          ] })
        ] }),
        /* @__PURE__ */ o.jsxs("div", { children: [
          /* @__PURE__ */ o.jsxs("div", { className: "disk-hero", children: [
            /* @__PURE__ */ o.jsxs("span", { className: "disk-big mono", children: [
              se > 0 ? `${ee.toFixed(1)} GB ` : "- ",
              /* @__PURE__ */ o.jsx("span", { style: { fontSize: 12, fontWeight: 400, color: "var(--muted)" }, children: "liberi" })
            ] }),
            /* @__PURE__ */ o.jsx("span", { className: "mono", style: { fontSize: 11.5, color: "var(--text-dim)" }, children: se > 0 ? `${R.toFixed(1)} / ${se.toFixed(1)} GB (${Y.toFixed(1)}%)` : "-" })
          ] }),
          /* @__PURE__ */ o.jsx("div", { className: "disk-bar", children: /* @__PURE__ */ o.jsx("div", { className: "disk-fill", style: { width: `${Y}%` } }) })
        ] }),
        /* @__PURE__ */ o.jsxs("div", { className: "kv-list", children: [
          /* @__PURE__ */ o.jsx(yt, { k: "Modello Disco", v: (s == null ? void 0 : s.diskModel) || "-", mono: !0 }),
          /* @__PURE__ */ o.jsx(yt, { k: "Standard Video", v: wc(S == null ? void 0 : S.device.videoStandard), mono: !0 }),
          /* @__PURE__ */ o.jsx(
            yt,
            {
              k: "Gestione ciclo",
              v: S != null && S.device.diskOverwrite ? "Sovrascrittura automatica" : "Arresto a disco pieno"
            }
          )
        ] })
      ] }),
      /* @__PURE__ */ o.jsxs("section", { className: "card info-card", children: [
        /* @__PURE__ */ o.jsxs("div", { className: "info-hdr", children: [
          /* @__PURE__ */ o.jsxs("span", { className: "info-title", children: [
            /* @__PURE__ */ o.jsx("span", { className: "info-ico", children: /* @__PURE__ */ o.jsx(Af, { size: 15 }) }),
            "Rete & NTP"
          ] }),
          /* @__PURE__ */ o.jsx("span", { className: S != null && S.ntp.enable ? "pill-ok" : "pill-warn", children: S != null && S.ntp.enable ? S.ntp.server || "NTP Attivo" : "NTP Disabilitato" })
        ] }),
        /* @__PURE__ */ o.jsxs("div", { className: "kv-list", children: [
          /* @__PURE__ */ o.jsx(yt, { k: "Configurazione IP", v: S != null && S.network.dhcpEnable ? "DHCP" : "Statico" }),
          /* @__PURE__ */ o.jsx(yt, { k: "Porta Comandi", v: String((S == null ? void 0 : S.network.cmdPort) ?? "-"), mono: !0 }),
          /* @__PURE__ */ o.jsx(yt, { k: "Porta Media", v: String((S == null ? void 0 : S.network.dataPort) ?? "-"), mono: !0 }),
          /* @__PURE__ */ o.jsx(yt, { k: "Porta HTTP", v: String((S == null ? void 0 : S.network.httpPort) ?? "-"), mono: !0 }),
          /* @__PURE__ */ o.jsx(
            yt,
            {
              k: "Fuso Orario",
              v: S ? `UTC${S.ntp.tzHour >= 0 ? "+" : ""}${S.ntp.tzHour}:${String(
                S.ntp.tzMinute
              ).padStart(2, "0")}` : "-",
              mono: !0
            }
          )
        ] })
      ] })
    ] }),
    S && S.channels.length > 0 && /* @__PURE__ */ o.jsxs("section", { className: "card ch-card", children: [
      /* @__PURE__ */ o.jsxs("div", { className: "info-hdr", children: [
        /* @__PURE__ */ o.jsxs("span", { className: "info-title", children: [
          "Canali e Parametri di Registrazione",
          " ",
          /* @__PURE__ */ o.jsxs("span", { className: "mono", style: { color: "var(--muted)", fontWeight: 500 }, children: [
            "(",
            S.channels.length,
            ")"
          ] })
        ] }),
        /* @__PURE__ */ o.jsxs("span", { className: "hide-sm", style: { fontSize: 11.5, color: "var(--muted)" }, children: [
          "Standard ",
          wc(S.device.videoStandard),
          " · Passthrough WebRTC / fMP4"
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
        S.channels.map((U) => {
          const de = Math.min(100, Math.max(0, U.brightness / 255 * 100)), Z = Math.min(100, Math.max(0, U.contrast / 255 * 100)), O = ve.get(U.userChannel) ?? 0, ce = P[U.userChannel];
          return /* @__PURE__ */ o.jsxs("div", { className: "ch-row", children: [
            /* @__PURE__ */ o.jsxs("div", { className: "ch-ident", children: [
              /* @__PURE__ */ o.jsx("div", { className: "ch-thumb", children: ce ? /* @__PURE__ */ o.jsx("img", { src: ce, alt: `CH ${U.userChannel}` }) : /* @__PURE__ */ o.jsx("div", { className: "ch-thumb-empty", children: /* @__PURE__ */ o.jsx(Pa, { size: 14 }) }) }),
              /* @__PURE__ */ o.jsxs("div", { children: [
                /* @__PURE__ */ o.jsxs("div", { className: "ch-name", children: [
                  /* @__PURE__ */ o.jsxs("span", { className: "mono", style: { color: "var(--accent)" }, children: [
                    "CH ",
                    U.userChannel
                  ] }),
                  " ",
                  "· ",
                  U.name
                ] }),
                /* @__PURE__ */ o.jsxs("div", { className: "ch-sub", children: [
                  "Protocollo ch ",
                  U.protoChannel
                ] })
              ] })
            ] }),
            /* @__PURE__ */ o.jsxs("div", { children: [
              /* @__PURE__ */ o.jsxs("div", { className: "mono", style: { fontSize: 12, color: "var(--text)" }, children: [
                U.frameRate,
                " fps · ",
                U.bitrateKbps,
                " kbps"
              ] }),
              /* @__PURE__ */ o.jsx("div", { style: { fontSize: 11, color: "var(--muted)", marginTop: 2 }, children: "H.264 Stream" })
            ] }),
            /* @__PURE__ */ o.jsx("div", { children: /* @__PURE__ */ o.jsxs("span", { className: U.motionEnable ? "pill-ok" : "pill-muted", children: [
              /* @__PURE__ */ o.jsx(
                "span",
                {
                  className: `dot ${U.motionEnable ? "ok" : ""}`,
                  style: U.motionEnable ? void 0 : { background: "var(--muted)" }
                }
              ),
              U.motionEnable ? "Attivo" : "Spento"
            ] }) }),
            /* @__PURE__ */ o.jsxs("div", { className: "slider-pair", children: [
              /* @__PURE__ */ o.jsxs("div", { className: "slider-line", children: [
                /* @__PURE__ */ o.jsx("span", { style: { width: 26 }, children: "Lum" }),
                /* @__PURE__ */ o.jsx("div", { className: "mini-bar", children: /* @__PURE__ */ o.jsx("div", { style: { width: `${de}%` } }) }),
                /* @__PURE__ */ o.jsx("span", { className: "mono", style: { color: "var(--text-dim)", minWidth: 26, textAlign: "right" }, children: U.brightness })
              ] }),
              /* @__PURE__ */ o.jsxs("div", { className: "slider-line", children: [
                /* @__PURE__ */ o.jsx("span", { style: { width: 26 }, children: "Con" }),
                /* @__PURE__ */ o.jsx("div", { className: "mini-bar", children: /* @__PURE__ */ o.jsx("div", { style: { width: `${Z}%` } }) }),
                /* @__PURE__ */ o.jsx("span", { className: "mono", style: { color: "var(--text-dim)", minWidth: 26, textAlign: "right" }, children: U.contrast })
              ] })
            ] }),
            /* @__PURE__ */ o.jsxs("div", { className: "ch-actions", children: [
              /* @__PURE__ */ o.jsxs("span", { className: O !== 0 ? "pill-ok" : "pill-muted", children: [
                /* @__PURE__ */ o.jsx("span", { className: `dot ${O !== 0 ? "ok" : ""}` }),
                O !== 0 ? "Reg. attiva" : "Reg. spenta"
              ] }),
              _ && /* @__PURE__ */ o.jsxs(
                "button",
                {
                  type: "button",
                  className: "btn",
                  style: { padding: "4px 9px", fontSize: 11 },
                  onClick: () => _(U.userChannel),
                  children: [
                    /* @__PURE__ */ o.jsx(Nc, { size: 12 }),
                    " Live"
                  ]
                }
              ),
              C && /* @__PURE__ */ o.jsxs(
                "button",
                {
                  type: "button",
                  className: "btn",
                  style: { padding: "4px 9px", fontSize: 11 },
                  onClick: () => C(U.userChannel),
                  children: [
                    /* @__PURE__ */ o.jsx(Di, { size: 12 }),
                    " Playback"
                  ]
                }
              )
            ] })
          ] }, U.userChannel);
        })
      ] }) })
    ] })
  ] });
}
function yt({ k: s, v: h, mono: u = !1 }) {
  return /* @__PURE__ */ o.jsxs("div", { className: "kv", children: [
    /* @__PURE__ */ o.jsx("span", { className: "kv-k", children: s }),
    /* @__PURE__ */ o.jsx("span", { className: `kv-v ${u ? "mono" : ""}`, children: h })
  ] });
}
const ap = ["Gen", "Feb", "Mar", "Apr", "Mag", "Giu", "Lug", "Ago", "Set", "Ott", "Nov", "Dic"];
function sp(s) {
  if (!s) return "-- · --:--:--";
  const h = /^(\d{4})-(\d{2})-(\d{2})\s+(\d{2}:\d{2}:\d{2})$/.exec(s.trim());
  if (!h) return s;
  const u = Number(h[2]) - 1, _ = ap[u] ?? h[2];
  return `${Number(h[3])} ${_} ${h[1]} · ${h[4]}`;
}
function up({ haMode: s = !1, haUser: h, haNarrow: u = !1, onToggleMenu: _ }) {
  const [C, S] = b.useState(s ? h || "Home Assistant" : null), [ie, K] = b.useState(!s), [M, J] = b.useState("live"), [W, P] = b.useState(void 0), [D, je] = b.useState(void 0), [se, ee] = b.useState([]), [R, Y] = b.useState(null), [he, ve] = b.useState(null), U = b.useCallback(async () => {
    try {
      const [O, ce] = await Promise.all([Xe.channels(), Xe.systemStatus()]);
      ee(O.channels), Y(ce), Xe.settings().then(ve).catch(() => {
      });
    } catch (O) {
      !s && O instanceof Error && O.message === "UNAUTHORIZED" && S(null);
    }
  }, [s]);
  b.useEffect(() => {
    if (s) {
      S(h || "Home Assistant"), K(!1);
      return;
    }
    Xe.me().then((O) => S(O.user)).catch(() => S(null)).finally(() => K(!1));
  }, [s, h]), b.useEffect(() => {
    if (!C) return;
    U();
    const O = window.setInterval(() => {
      Xe.systemStatus().then(Y).catch(() => {
      });
    }, 15e3);
    return () => window.clearInterval(O);
  }, [C, U]);
  const de = async () => {
    await Xe.logout().catch(() => {
    }), S(null);
  }, Z = b.useMemo(() => {
    if (!(R != null && R.diskTotalMb)) return null;
    const O = R.diskFreeMb / 1024, ce = R.diskTotalMb / 1024, me = O / ce < 0.1;
    return {
      label: `${O.toFixed(1)} / ${ce.toFixed(1)} GB`,
      lowDisk: me
    };
  }, [R == null ? void 0 : R.diskFreeMb, R == null ? void 0 : R.diskTotalMb]);
  return ie ? /* @__PURE__ */ o.jsx("div", { className: "login-wrap", style: { color: "var(--muted)" }, children: "Caricamento..." }) : !C && !s ? /* @__PURE__ */ o.jsx(Wf, { onSuccess: (O) => S(O) }) : /* @__PURE__ */ o.jsxs("div", { className: "app-shell", children: [
    /* @__PURE__ */ o.jsxs("header", { className: "topbar", children: [
      /* @__PURE__ */ o.jsxs("div", { className: "brand-area", children: [
        s && u && _ && /* @__PURE__ */ o.jsx(
          "button",
          {
            type: "button",
            className: "btn icon-only",
            onClick: _,
            title: "Menu Home Assistant",
            children: /* @__PURE__ */ o.jsx($f, { size: 16 })
          }
        ),
        /* @__PURE__ */ o.jsx("div", { className: "logo-mark", children: /* @__PURE__ */ o.jsx(bc, { size: 17 }) }),
        /* @__PURE__ */ o.jsx("span", { className: "brand-title", children: "Life DVR" }),
        /* @__PURE__ */ o.jsxs("span", { className: "status-chip", children: [
          /* @__PURE__ */ o.jsx("span", { className: `dot ${R != null && R.connected ? "ok" : "err"}` }),
          R != null && R.connected ? `${R.dvrName || "DVR"} Online · ${se.length} ch` : "Riconnessione..."
        ] })
      ] }),
      /* @__PURE__ */ o.jsxs("nav", { className: "nav-pills", "aria-label": "Navigazione principale", children: [
        /* @__PURE__ */ o.jsxs(
          "button",
          {
            type: "button",
            className: `nav-tab ${M === "live" ? "active" : ""}`,
            onClick: () => J("live"),
            children: [
              /* @__PURE__ */ o.jsx(Nc, { size: 15 }),
              " Live"
            ]
          }
        ),
        /* @__PURE__ */ o.jsxs(
          "button",
          {
            type: "button",
            className: `nav-tab ${M === "playback" ? "active" : ""}`,
            onClick: () => J("playback"),
            children: [
              /* @__PURE__ */ o.jsx(Di, { size: 15 }),
              " Playback"
            ]
          }
        ),
        /* @__PURE__ */ o.jsxs(
          "button",
          {
            type: "button",
            className: `nav-tab ${M === "settings" ? "active" : ""}`,
            onClick: () => J("settings"),
            children: [
              /* @__PURE__ */ o.jsx(Ff, { size: 15 }),
              " Impostazioni"
            ]
          }
        )
      ] }),
      /* @__PURE__ */ o.jsxs("div", { className: "topbar-right", children: [
        (R == null ? void 0 : R.dvrTime) && /* @__PURE__ */ o.jsxs("div", { className: "clock-pill mono hide-sm", title: "Ora corrente DVR", children: [
          /* @__PURE__ */ o.jsx(Sc, { size: 13 }),
          /* @__PURE__ */ o.jsx("span", { children: sp(R.dvrTime) })
        ] }),
        Z && /* @__PURE__ */ o.jsxs("div", { className: "status-chip mono hide-md", title: "Spazio disco libero / totale", children: [
          /* @__PURE__ */ o.jsx("span", { className: `dot ${Z.lowDisk ? "warn" : "ok"}` }),
          /* @__PURE__ */ o.jsx("span", { children: Z.label })
        ] }),
        !s && /* @__PURE__ */ o.jsxs(
          "button",
          {
            type: "button",
            className: "btn ghost",
            onClick: de,
            title: `Esci (${C})`,
            children: [
              /* @__PURE__ */ o.jsx(Of, { size: 14 }),
              " Esci"
            ]
          }
        )
      ] })
    ] }),
    /* @__PURE__ */ o.jsxs("main", { className: "main-content", children: [
      M === "live" && /* @__PURE__ */ o.jsx(
        tp,
        {
          channels: se,
          channelSettings: he == null ? void 0 : he.channels,
          status: R,
          diskOverwrite: he == null ? void 0 : he.device.diskOverwrite,
          initialFocusChannel: D,
          onClearInitialFocus: () => je(void 0),
          onOpenPlayback: (O) => {
            P(O), J("playback");
          }
        }
      ),
      M === "playback" && /* @__PURE__ */ o.jsx(ip, { channels: se, initialChannel: W }),
      M === "settings" && /* @__PURE__ */ o.jsx(
        op,
        {
          status: R,
          initialSettings: he,
          onSettingsLoaded: ve,
          onOpenLive: (O) => {
            je(O), J("live");
          },
          onOpenPlayback: (O) => {
            P(O), J("playback");
          }
        }
      )
    ] })
  ] });
}
const cp = ':host{display:block;width:100%;min-height:100%}:root,:host{--bg: #080a0f;--surface: #0e121a;--surface-2: #141924;--surface-3: #1a2130;--surface-inset: #080a0f;--topbar-bg: rgba(10, 13, 20, .88);--border: rgba(255, 255, 255, .075);--border-strong: rgba(255, 255, 255, .14);--border-subtle: rgba(255, 255, 255, .05);--card-radius: 12px;--text: #f1f5f9;--text-dim: #cbd5e1;--muted: #7e8ca0;--accent: #38bdf8;--accent-strong: #0284c7;--accent-hover: #0369a1;--accent-text: #ffffff;--accent-bg: rgba(56, 189, 248, .13);--accent-bg-hover: rgba(56, 189, 248, .22);--accent-border: rgba(56, 189, 248, .36);--ok: #22c55e;--ok-text: #4ade80;--ok-bg: rgba(34, 197, 94, .13);--warn: #f59e0b;--warn-text: #fbbf24;--warn-bg: rgba(245, 158, 11, .14);--err: #ef4444;--err-text: #fca5a5;--err-bg: rgba(239, 68, 68, .1);--err-border: rgba(239, 68, 68, .45);--bg-glow: radial-gradient(1200px 600px at 50% -120px, rgba(56, 189, 248, .06), transparent 65%);--track-bg: rgba(255, 255, 255, .1);--buffer-bg: rgba(255, 255, 255, .16);--thumb-bg: #ffffff;--hover-cursor: rgba(255, 255, 255, .45);--chk-fg: #080a0f;--cal-muted: #64748b;--cal-selected-fg: #ffffff;--tl-seg-bg: rgba(56, 189, 248, .24);--tl-seg-border: rgba(56, 189, 248, .65);--tl-seg-active-bg: rgba(56, 189, 248, .45);--tl-seg-active-border: #7dd3fc;--hud-bg: rgba(8, 10, 15, .74);--hud-bg-hover: rgba(26, 33, 48, .9);--hud-border: rgba(255, 255, 255, .12);--hud-text: #f1f5f9;--hud-dim: #cbd5e1;--sans: Inter, "Noto Sans", system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;--mono: "JetBrains Mono", "Fira Code", ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace}:host([data-ha-theme="dark"]),.dvr-root[data-ha-theme=dark]{--bg: var(--primary-background-color, #080a0f);--surface: var(--card-background-color, var(--ha-card-background, #0e121a));--surface-2: var(--secondary-background-color, #141924);--surface-3: color-mix(in srgb, var(--surface) 78%, var(--text) 22%);--surface-inset: color-mix(in srgb, var(--bg) 70%, var(--surface));--topbar-bg: color-mix(in srgb, var(--surface) 92%, transparent);--border: var(--divider-color, rgba(255, 255, 255, .085));--border-strong: color-mix(in srgb, var(--text) 22%, transparent);--border-subtle: color-mix(in srgb, var(--border) 60%, transparent);--card-radius: var(--ha-card-border-radius, 12px);--text: var(--primary-text-color, #f1f5f9);--text-dim: color-mix(in srgb, var(--text) 82%, var(--muted));--muted: var(--secondary-text-color, #7e8ca0);--accent: var(--primary-color, #38bdf8);--accent-strong: var(--primary-color, #0284c7);--accent-hover: color-mix(in srgb, var(--accent-strong) 84%, #000);--accent-text: var(--text-primary-color, #ffffff);--accent-bg: color-mix(in srgb, var(--accent) 15%, transparent);--accent-bg-hover: color-mix(in srgb, var(--accent) 24%, transparent);--accent-border: color-mix(in srgb, var(--accent) 42%, transparent);--ok: var(--success-color, #22c55e);--ok-text: color-mix(in srgb, var(--ok) 78%, #ffffff);--ok-bg: color-mix(in srgb, var(--ok) 15%, transparent);--warn: var(--warning-color, #f59e0b);--warn-text: color-mix(in srgb, var(--warn) 78%, #ffffff);--warn-bg: color-mix(in srgb, var(--warn) 15%, transparent);--err: var(--error-color, #ef4444);--err-text: color-mix(in srgb, var(--err) 72%, #ffffff);--err-bg: color-mix(in srgb, var(--err) 12%, transparent);--err-border: color-mix(in srgb, var(--err) 45%, transparent);--bg-glow: radial-gradient(1200px 600px at 50% -120px, color-mix(in srgb, var(--accent) 8%, transparent), transparent 65%);--cal-muted: var(--muted);--tl-seg-bg: color-mix(in srgb, var(--accent) 24%, transparent);--tl-seg-border: color-mix(in srgb, var(--accent) 68%, transparent);--tl-seg-active-bg: color-mix(in srgb, var(--accent) 45%, transparent);--tl-seg-active-border: color-mix(in srgb, var(--accent) 85%, #ffffff);color-scheme:dark}:host([data-ha-theme="light"]),.dvr-root[data-ha-theme=light]{--bg: var(--primary-background-color, #f1f5f9);--surface: var(--card-background-color, var(--ha-card-background, #ffffff));--surface-2: var(--secondary-background-color, #e2e8f0);--surface-3: color-mix(in srgb, var(--surface) 84%, var(--primary-color, #0284c7) 16%);--surface-inset: color-mix(in srgb, var(--secondary-background-color, #e2e8f0) 48%, var(--surface));--topbar-bg: color-mix(in srgb, var(--surface) 94%, transparent);--border: var(--divider-color, rgba(15, 23, 42, .12));--border-strong: color-mix(in srgb, var(--text) 24%, transparent);--border-subtle: color-mix(in srgb, var(--border) 65%, transparent);--card-radius: var(--ha-card-border-radius, 12px);--text: var(--primary-text-color, #0f172a);--text-dim: color-mix(in srgb, var(--text) 85%, var(--bg));--muted: var(--secondary-text-color, #475569);--accent: var(--primary-color, #0284c7);--accent-strong: var(--primary-color, #0284c7);--accent-hover: color-mix(in srgb, var(--accent-strong) 84%, #000);--accent-text: var(--text-primary-color, #ffffff);--accent-bg: color-mix(in srgb, var(--accent) 13%, transparent);--accent-bg-hover: color-mix(in srgb, var(--accent) 21%, transparent);--accent-border: color-mix(in srgb, var(--accent) 44%, transparent);--ok: var(--success-color, #16a34a);--ok-text: color-mix(in srgb, var(--ok) 82%, #000000);--ok-bg: color-mix(in srgb, var(--ok) 14%, transparent);--warn: var(--warning-color, #d97706);--warn-text: color-mix(in srgb, var(--warn) 82%, #000000);--warn-bg: color-mix(in srgb, var(--warn) 14%, transparent);--err: var(--error-color, #dc2626);--err-text: color-mix(in srgb, var(--err) 82%, #000000);--err-bg: color-mix(in srgb, var(--err) 11%, transparent);--err-border: color-mix(in srgb, var(--err) 40%, transparent);--bg-glow: none;--track-bg: color-mix(in srgb, var(--text) 14%, transparent);--buffer-bg: color-mix(in srgb, var(--text) 24%, transparent);--thumb-bg: var(--surface);--hover-cursor: color-mix(in srgb, var(--text) 42%, transparent);--chk-fg: var(--text-primary-color, #ffffff);--cal-muted: color-mix(in srgb, var(--muted) 75%, transparent);--cal-selected-fg: var(--text);--tl-seg-bg: color-mix(in srgb, var(--accent) 22%, transparent);--tl-seg-border: color-mix(in srgb, var(--accent) 78%, transparent);--tl-seg-active-bg: color-mix(in srgb, var(--accent) 42%, transparent);--tl-seg-active-border: var(--accent);color-scheme:light}*,*:before,*:after{box-sizing:border-box}html,body,#root,.dvr-root{margin:0;min-height:100%;background:var(--bg-glow),var(--bg);color:var(--text);font-family:var(--sans);font-size:13px;-webkit-font-smoothing:antialiased}button,input,select{font:inherit;color:inherit}button{background:none;border:0;padding:0}.mono{font-family:var(--mono);font-variant-numeric:tabular-nums}.app-shell{display:flex;flex-direction:column;min-height:100dvh}.topbar{position:sticky;top:0;z-index:30;min-height:54px;flex-shrink:0;display:flex;align-items:center;justify-content:space-between;gap:12px;padding:6px 20px;background:var(--topbar-bg);-webkit-backdrop-filter:blur(12px);backdrop-filter:blur(12px);border-bottom:1px solid var(--border)}.brand-area{display:flex;align-items:center;gap:10px}.logo-mark{width:30px;height:30px;border-radius:9px;background:linear-gradient(135deg,var(--accent-bg),transparent);border:1px solid var(--accent-border);color:var(--accent);display:flex;align-items:center;justify-content:center;flex-shrink:0}.brand-title{font-size:14.5px;font-weight:650;letter-spacing:-.02em;color:var(--text);white-space:nowrap}.status-chip{display:inline-flex;align-items:center;gap:6px;padding:4px 10px;border-radius:999px;background:var(--surface);border:1px solid var(--border);font-size:11.5px;color:var(--text-dim);white-space:nowrap}.dot{width:7px;height:7px;border-radius:50%;display:inline-block;background:var(--muted);flex-shrink:0}.dot.ok{background:var(--ok);box-shadow:0 0 8px #22c55ea6}.dot.warn{background:var(--warn)}.dot.accent{background:var(--accent)}.dot.err{background:var(--err);box-shadow:0 0 6px #ef4444b3}.nav-pills{display:flex;align-items:center;gap:4px;padding:4px;border-radius:11px;background:var(--surface);border:1px solid var(--border)}.nav-tab{display:inline-flex;align-items:center;justify-content:center;gap:7px;padding:6px 15px;border-radius:8px;font-size:12.5px;font-weight:500;color:var(--muted);letter-spacing:-.01em;cursor:pointer;white-space:nowrap;transition:background .15s ease,color .15s ease}.nav-tab:hover{color:var(--text-dim)}.nav-tab.active{background:var(--surface-3);color:var(--text);box-shadow:inset 0 1px 0 var(--border-subtle)}.topbar-right{display:flex;align-items:center;gap:8px}.clock-pill{display:inline-flex;align-items:center;gap:7px;padding:5px 11px;border-radius:8px;background:var(--surface);border:1px solid var(--border);color:var(--text-dim);font-size:11.5px;white-space:nowrap}.btn{display:inline-flex;align-items:center;justify-content:center;gap:6px;padding:6px 11px;border-radius:8px;border:1px solid var(--border);background:var(--surface);color:var(--text-dim);font-size:12px;font-weight:500;white-space:nowrap;cursor:pointer;transition:background .15s ease,border-color .15s ease,color .15s ease}.btn:hover:not(:disabled){background:var(--surface-2);border-color:var(--border-strong);color:var(--text)}.btn.primary{background:var(--accent-bg);border-color:var(--accent-border);color:var(--accent)}.btn.primary:hover:not(:disabled){background:var(--accent-bg-hover)}.btn.solid{background:var(--accent-strong);border-color:var(--accent);color:var(--accent-text)}.btn.solid:hover:not(:disabled){background:var(--accent-hover)}.btn.ghost{background:transparent;border-color:var(--border)}.btn.icon-only{padding:6px 8px}.btn:disabled{opacity:.45;cursor:not-allowed}.seg-group{display:inline-flex;align-items:center;gap:3px;padding:3px;border-radius:9px;background:var(--surface);border:1px solid var(--border)}.seg-group.wrap-pills{flex-wrap:wrap}.seg-prefix{display:inline-flex;align-items:center;padding:0 4px 0 6px;color:var(--muted)}.seg-item{display:inline-flex;align-items:center;gap:5px;padding:5px 10px;border-radius:6px;font-size:12px;font-weight:500;color:var(--muted);white-space:nowrap;cursor:pointer;transition:background .15s ease,color .15s ease}.seg-item:hover{color:var(--text-dim)}.seg-item.active{background:var(--surface-3);color:var(--text)}.card{background:var(--surface);border:1px solid var(--border);border-radius:var(--card-radius)}.alert-err{padding:10px 14px;border-radius:10px;border:1px solid var(--err-border);background:var(--err-bg);color:var(--err-text);font-size:12.5px}.main-content{flex:1;padding:16px 20px 18px;display:flex;flex-direction:column;min-height:0;width:100%;max-width:1720px;margin:0 auto}.login-wrap{min-height:100dvh;display:grid;place-items:center;padding:24px}.login-card{width:100%;max-width:390px;padding:24px;display:flex;flex-direction:column;gap:15px;box-shadow:0 24px 60px #0000008c}.field{display:flex;flex-direction:column;gap:5px}.field label{font-size:11.5px;color:var(--muted);font-weight:500}.input{background:var(--bg);border:1px solid var(--border-strong);border-radius:8px;padding:8px 11px;font-size:13px;color:var(--text)}.input:focus{outline:none;border-color:var(--accent)}.live-stage{flex:1;display:flex;flex-direction:column;gap:12px;min-height:0}.live-stage:fullscreen{background:var(--bg);padding:12px}.live-toolbar{display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:10px;flex-shrink:0}.toolbar-left,.toolbar-right{display:flex;align-items:center;flex-wrap:wrap;gap:8px}.bento-live{display:flex;flex-direction:column;gap:12px}.bento-live .row-top{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:12px}.bento-live .row-bot{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:12px}.cam-grid{display:grid;gap:12px}.cam-grid.cols-1{grid-template-columns:1fr}.cam-grid.cols-2{grid-template-columns:repeat(2,minmax(0,1fr))}.cam-grid.cols-3{grid-template-columns:repeat(3,minmax(0,1fr))}.cam-grid.focus-matrix{grid-template-columns:repeat(4,minmax(0,1fr));grid-auto-flow:dense}.cam-grid.focus-matrix .cam-tile.featured{grid-column:span 2;grid-row:span 2;aspect-ratio:auto;height:100%;min-height:280px}.cam-tile{position:relative;display:flex;flex-direction:column;border-radius:12px;overflow:hidden;background:#04060a;border:1px solid var(--border);aspect-ratio:16 / 9;cursor:pointer;transition:border-color .15s ease,box-shadow .15s ease}.cam-media-wrap{position:relative;flex:1;width:100%;min-height:0;background:#04060a;overflow:hidden}.cam-grid.cols-1 .cam-tile{max-height:76dvh;margin:0 auto;width:100%}.cam-tile.selected{border-color:var(--accent);box-shadow:0 0 0 1px var(--accent-border)}.cam-tile video{width:100%;height:100%;object-fit:contain;display:block;background:#04060a}.cam-grad-top{position:absolute;inset:0 0 auto 0;height:68px;background:linear-gradient(to bottom,rgba(6,8,13,.72),transparent);pointer-events:none;z-index:2}.cam-grad-bot{position:absolute;inset:auto 0 0 0;height:58px;background:linear-gradient(to top,rgba(6,8,13,.88) 0%,rgba(6,8,13,.42) 55%,transparent 100%);pointer-events:none;z-index:2}.cam-hud-top{position:absolute;top:10px;left:10px;right:10px;z-index:4;display:flex;align-items:center;justify-content:space-between;gap:8px}.hud-pill{display:inline-flex;align-items:center;gap:7px;padding:5px 10px;border-radius:8px;background:var(--hud-bg);-webkit-backdrop-filter:blur(8px);backdrop-filter:blur(8px);border:1px solid var(--hud-border);white-space:nowrap;max-width:calc(100% - 130px);overflow:hidden}.cam-id{font-size:11px;color:#38bdf8;font-weight:600}.cam-name{font-size:12px;font-weight:600;color:var(--hud-text);letter-spacing:.01em;overflow:hidden;text-overflow:ellipsis}.proto-tag{font-size:10px;font-weight:600;letter-spacing:.04em;padding:2px 6px;border-radius:5px;background:#94a3b838;color:var(--hud-dim);cursor:pointer}.proto-tag.live{background:#22c55e38;color:#4ade80}.proto-tag.connecting{background:#f59e0b38;color:#fbbf24}.proto-tag.error{background:#ef44443d;color:#fca5a5}.hud-actions{display:flex;align-items:center;gap:5px;flex-shrink:0}.hud-icon{width:28px;height:28px;border-radius:7px;background:var(--hud-bg);-webkit-backdrop-filter:blur(8px);backdrop-filter:blur(8px);border:1px solid var(--hud-border);color:var(--hud-dim);display:flex;align-items:center;justify-content:center;cursor:pointer}.hud-icon:hover{background:var(--hud-bg-hover);color:var(--hud-text);border-color:#ffffff47}.cam-hud-bot{position:absolute;bottom:9px;left:11px;right:11px;z-index:4;display:flex;align-items:center;justify-content:space-between;font-size:11px;pointer-events:none}.rec-pill{display:inline-flex;align-items:center;gap:5px;padding:2px 7px;border-radius:5px;background:var(--hud-bg);border:1px solid var(--hud-border);font-size:10px;font-weight:600;color:var(--hud-dim);letter-spacing:.04em}.telemetry{font-size:11px;color:var(--hud-text);text-shadow:0 1px 3px rgba(0,0,0,.85)}.video-overlay{position:absolute;top:0;right:0;bottom:0;left:0;z-index:3;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:10px;padding:16px;background:#04060ab8;color:var(--hud-dim);font-size:12.5px;text-align:center}.video-buffer-pill{position:absolute;left:12px;bottom:12px;z-index:5;padding:4px 10px;border-radius:999px;font-size:11.5px;background:#080a0fd1;border:1px solid rgba(56,189,248,.4);color:#38bdf8;pointer-events:none}.live-footer{min-height:38px;flex-shrink:0;display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:10px;padding:6px 14px;border-radius:10px;background:var(--surface);border:1px solid var(--border);font-size:11.5px;color:var(--muted)}.footer-left,.footer-right{display:flex;align-items:center;flex-wrap:wrap;gap:12px}.sep{color:var(--border-strong)}.pb-view{flex:1;display:flex;flex-direction:column;gap:12px;min-height:0}.pb-topbar{display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:10px;flex-shrink:0}.pb-left-filters,.pb-right-filters,.pb-jump-form{display:flex;align-items:center;flex-wrap:wrap;gap:8px}.jump-box{display:inline-flex;align-items:center;gap:6px;padding:4px 10px;border-radius:8px;background:var(--surface);border:1px solid var(--border);font-size:12px;color:var(--text)}.bare-input{background:transparent;border:0;outline:none;color:var(--text);font-size:12px}.pb-grid{display:grid;grid-template-columns:minmax(0,1fr) clamp(320px,28vw,392px);align-items:start;gap:14px}.pb-main{display:flex;flex-direction:column;gap:12px;min-width:0}.player-card{position:relative;display:flex;flex-direction:column;overflow:hidden}.video-stage{position:relative;width:100%;aspect-ratio:16 / 9;max-height:62dvh;background:#04060a;overflow:hidden}.player-card:fullscreen{display:flex;flex-direction:column;background:#04060a}.player-card:fullscreen .video-stage{flex:1;aspect-ratio:auto;max-height:none}.video-stage video{width:100%;height:100%;object-fit:contain;display:block;background:#04060a}.video-top-hud{position:absolute;top:12px;left:12px;right:12px;z-index:4;display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:8px}.pb-badge{display:inline-flex;align-items:center;gap:8px;padding:6px 12px;border-radius:9px;background:var(--hud-bg);-webkit-backdrop-filter:blur(10px);backdrop-filter:blur(10px);border:1px solid var(--hud-border);color:var(--hud-text);font-size:12px}.pb-actions-hud{display:flex;align-items:center;gap:6px}.glass-btn{display:inline-flex;align-items:center;gap:6px;padding:6px 10px;border-radius:8px;background:var(--hud-bg);-webkit-backdrop-filter:blur(10px);backdrop-filter:blur(10px);border:1px solid var(--hud-border);color:var(--hud-text);font-size:11.5px;font-weight:500;cursor:pointer}.glass-btn:hover:not(:disabled){background:var(--hud-bg-hover);border-color:#ffffff47}.glass-btn.accent{background:#0284c7db;border-color:#38bdf8b3;color:#fff}.glass-btn.accent:hover:not(:disabled){background:#0369a1f2}.glass-btn:disabled{opacity:.45;cursor:not-allowed}.transport{padding:10px 14px 12px;background:var(--surface);border-top:1px solid var(--border);display:flex;flex-direction:column;gap:9px;flex-shrink:0}.scrub-row{display:flex;align-items:center;gap:10px}.mono-time{font-size:11.5px;color:var(--text-dim);min-width:42px}.scrub-visual-wrap{position:relative;flex:1;height:18px;display:flex;align-items:center}.scrub-track{position:relative;width:100%;height:5px;border-radius:999px;background:var(--track-bg)}.scrub-buffer{position:absolute;left:0;top:0;bottom:0;border-radius:999px;background:var(--buffer-bg)}.scrub-fill{position:absolute;left:0;top:0;bottom:0;border-radius:999px;background:var(--accent)}.scrub-thumb{position:absolute;top:50%;transform:translate(-50%,-50%);width:13px;height:13px;border-radius:50%;background:var(--thumb-bg);border:2.5px solid var(--accent);box-shadow:0 0 8px var(--accent-border);pointer-events:none}.clip-scrubber-overlay{position:absolute;top:0;right:0;bottom:0;left:0;width:100%;height:100%;margin:0;opacity:0;cursor:pointer;touch-action:none}.ctrl-row{display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:8px}.ctrl-left,.ctrl-center,.ctrl-right{display:flex;align-items:center;gap:6px}.step-strip{display:inline-flex;align-items:center;flex-wrap:wrap;background:var(--bg);border:1px solid var(--border);border-radius:8px;padding:2px;gap:2px}.step-btn{padding:4px 8px;border-radius:6px;font-size:11px;color:var(--text-dim);cursor:pointer}.step-btn:hover{background:var(--surface-2);color:var(--text)}.step-div{width:1px;height:14px;background:var(--border);margin:0 2px}.timeline-card{padding:12px 14px 13px;display:flex;flex-direction:column;gap:10px;flex-shrink:0}.tl-head{display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:8px}.tl-head-left,.tl-head-right{display:flex;align-items:center;flex-wrap:wrap;gap:7px}.legend{display:inline-flex;align-items:center;gap:12px;font-size:11px;color:var(--muted)}.leg-item{display:inline-flex;align-items:center;gap:5px}.swatch{width:8px;height:8px;border-radius:2px;display:inline-block}.tl-track{position:relative;height:86px;background:var(--surface-inset);border:1px solid var(--border);border-radius:9px;overflow:hidden;cursor:pointer;-webkit-user-select:none;user-select:none;touch-action:none}.tl-segs{position:absolute;left:0;right:0;top:28px;height:34px}.tl-seg{position:absolute;top:0;bottom:0;background:var(--tl-seg-bg);border-top:2px solid var(--tl-seg-border);border-right:1px solid var(--surface);border-radius:2px}.tl-seg.active{background:var(--tl-seg-active-bg);border-top:2px solid var(--tl-seg-active-border)}.tl-motion{position:absolute;bottom:0;height:4px;background:var(--warn);border-radius:1px;opacity:.95}.tl-range{position:absolute;top:25px;bottom:21px;background:var(--ok-bg);border-left:2px solid var(--ok);border-right:2px solid var(--ok);border-top:1px dashed var(--ok);z-index:3;pointer-events:none}.tl-range-pill{position:absolute;top:4px;transform:translate(-50%);padding:2px 8px;border-radius:5px;background:var(--ok);border:1px solid var(--ok);color:#fff;font-size:10px;display:inline-flex;align-items:center;gap:6px;z-index:6;white-space:nowrap}.tl-range-act{display:inline-flex;align-items:center;gap:4px;color:#fff;cursor:pointer}.tl-range-act:hover{text-decoration:underline}.tl-cursor{position:absolute;top:22px;bottom:0;width:2px;background:var(--ok);box-shadow:0 0 8px var(--ok-bg);z-index:5;pointer-events:none}.tl-cursor:before{content:"";position:absolute;top:0;left:-4px;width:10px;height:7px;background:var(--ok);clip-path:polygon(0 0,100% 0,50% 100%)}.tl-hover{position:absolute;top:22px;bottom:20px;width:1px;background:var(--hover-cursor);z-index:4;pointer-events:none}.tl-tooltip{position:absolute;top:4px;transform:translate(-50%);padding:2px 7px;border-radius:5px;background:var(--surface);border:1px solid var(--border-strong);font-size:10px;color:var(--text);z-index:6;white-space:nowrap;pointer-events:none}.tl-tooltip.has-rec{border-color:var(--accent-border);color:var(--accent)}.tl-ticks{position:absolute;left:0;right:0;bottom:0;height:20px;border-top:1px solid var(--border-subtle);pointer-events:none}.tl-tick{position:absolute;bottom:0;height:18px;border-left:1px solid var(--border);padding-left:4px;font-size:10px;color:var(--muted);line-height:18px}.pb-sidebar{display:flex;flex-direction:column;gap:12px;min-height:0}.cal-card{padding:12px 14px;flex-shrink:0}.card-hdr{display:flex;align-items:center;justify-content:space-between;margin-bottom:8px}.card-title{display:inline-flex;align-items:center;gap:7px;font-size:12.5px;font-weight:600;color:var(--text)}.cal-grid{display:grid;grid-template-columns:repeat(7,1fr);gap:4px;text-align:center}.cal-dow{font-size:10.5px;color:var(--muted);padding-bottom:2px;font-weight:500}.cal-day{position:relative;height:26px;border-radius:7px;display:flex;flex-direction:column;align-items:center;justify-content:center;font-size:11.5px;color:var(--cal-muted);cursor:pointer}.cal-day.empty{cursor:default}.cal-day:disabled{opacity:.35;cursor:not-allowed}.cal-day:not(:disabled):not(.empty):hover{background:var(--surface-2);color:var(--text)}.cal-day.avail{background:var(--surface-2);color:var(--text-dim);border:1px solid var(--border)}.cal-day.avail:after{content:"";width:4px;height:4px;border-radius:50%;background:var(--ok);margin-top:1px}.cal-day.selected{background:var(--accent-bg);border:1px solid var(--accent);color:var(--cal-selected-fg);font-weight:650}.cal-day.selected:after{background:var(--accent)}.cal-foot{margin-top:9px;padding-top:8px;border-top:1px solid var(--border);display:flex;align-items:center;justify-content:space-between;font-size:11px;color:var(--muted)}.seg-card{flex:1;padding:12px 14px;display:flex;flex-direction:column;gap:9px;min-height:260px}.seg-filters{display:flex;align-items:center;justify-content:space-between;gap:6px}.mini-select{display:inline-flex;align-items:center;gap:6px;padding:5px 9px;border-radius:7px;background:var(--surface-inset);border:1px solid var(--border);font-size:11.5px;color:var(--text-dim)}.seg-bulk-bar{display:flex;align-items:center;justify-content:space-between;padding:6px 10px;border-radius:8px;background:var(--accent-bg);border:1px solid var(--accent-border);font-size:11.5px;color:var(--accent)}.seg-list{flex:1;display:flex;flex-direction:column;gap:7px;max-height:310px;overflow-y:auto;padding-right:2px}.seg-row{display:flex;align-items:center;gap:9px;padding:8px 10px;border-radius:9px;background:var(--surface-inset);border:1px solid var(--border)}.seg-row.active{border-color:var(--accent-border);background:var(--accent-bg)}.chk{width:15px;height:15px;border-radius:4px;border:1px solid var(--border-strong);display:flex;align-items:center;justify-content:center;flex-shrink:0;color:var(--chk-fg);cursor:pointer}.chk.checked{background:var(--accent);border-color:var(--accent)}.seg-info{flex:1;min-width:0}.seg-time-line{display:flex;align-items:center;justify-content:space-between;gap:6px}.seg-time{font-size:11.5px;font-weight:600;color:var(--text);white-space:nowrap}.seg-dur{font-size:10.5px;padding:1px 6px;border-radius:5px;background:var(--surface-2);color:var(--accent)}.seg-meta{display:flex;align-items:center;gap:8px;margin-top:3px;font-size:11px;color:var(--muted)}.seg-prog{margin-top:6px;height:3px;border-radius:999px;background:var(--surface-3);overflow:hidden}.seg-prog>div{height:100%;background:var(--accent)}.seg-btns{display:flex;align-items:center;gap:4px;flex-shrink:0}.sm-btn{width:26px;height:26px;border-radius:7px;background:var(--surface-2);border:1px solid var(--border);color:var(--text-dim);display:flex;align-items:center;justify-content:center;cursor:pointer}.sm-btn:hover{border-color:var(--border-strong);color:var(--text)}.sm-btn.play{background:var(--accent-strong);border-color:var(--accent);color:var(--accent-text)}.settings-view{display:flex;flex-direction:column;gap:14px}.set-head{display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:10px}.set-title-wrap{display:flex;flex-direction:column;gap:3px}.set-title-row{display:flex;align-items:center;flex-wrap:wrap;gap:10px}.set-title{margin:0;font-size:16px;font-weight:650;letter-spacing:-.02em}.mvp-pill{padding:3px 9px;border-radius:999px;background:var(--surface-2);border:1px solid var(--border);font-size:11px;color:var(--muted)}.set-sub{margin:0;font-size:12px;color:var(--muted)}.bento-3{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:14px}.info-card{padding:16px 18px;display:flex;flex-direction:column;gap:12px}.info-hdr{display:flex;align-items:center;justify-content:space-between;gap:8px}.info-title{display:inline-flex;align-items:center;gap:8px;font-size:13px;font-weight:600;color:var(--text)}.info-ico{width:28px;height:28px;border-radius:8px;background:var(--surface-2);border:1px solid var(--border);color:var(--accent);display:flex;align-items:center;justify-content:center}.kv-list{display:flex;flex-direction:column;gap:8px}.kv{display:flex;align-items:center;justify-content:space-between;gap:12px;padding-bottom:7px;border-bottom:1px solid var(--border-subtle);font-size:12px}.kv:last-child{border-bottom:0;padding-bottom:0}.kv-k{color:var(--muted)}.kv-v{color:var(--text);font-weight:500;text-align:right;overflow-wrap:anywhere}.disk-hero{display:flex;align-items:baseline;justify-content:space-between;margin-bottom:6px}.disk-big{font-size:20px;font-weight:650;color:var(--text);letter-spacing:-.02em}.disk-bar{height:8px;border-radius:999px;background:var(--surface-inset);border:1px solid var(--border);overflow:hidden;margin-bottom:4px}.disk-fill{height:100%;background:linear-gradient(90deg,var(--accent-strong) 0%,var(--accent) 72%,var(--warn) 100%);border-radius:999px}.pill-ok,.pill-muted,.pill-warn{display:inline-flex;align-items:center;gap:5px;padding:2px 8px;border-radius:999px;font-size:11px;font-weight:550;white-space:nowrap}.pill-ok{background:var(--ok-bg);color:var(--ok-text)}.pill-muted{background:var(--surface-2);border:1px solid var(--border);color:var(--muted)}.pill-warn{background:var(--warn-bg);color:var(--warn-text)}.ch-card{padding:16px 18px;display:flex;flex-direction:column;gap:12px}.ch-table-scroll{overflow-x:auto}.ch-table{display:flex;flex-direction:column;gap:8px;min-width:780px}.ch-thead{display:grid;grid-template-columns:240px 185px 115px 220px 1fr;align-items:center;padding:0 12px 6px;border-bottom:1px solid var(--border);font-size:11px;color:var(--muted);text-transform:uppercase;letter-spacing:.04em}.ch-row{display:grid;grid-template-columns:240px 185px 115px 220px 1fr;align-items:center;padding:10px 12px;border-radius:10px;background:var(--surface-inset);border:1px solid var(--border)}.ch-ident{display:flex;align-items:center;gap:12px}.ch-thumb{width:68px;height:38px;border-radius:6px;overflow:hidden;border:1px solid var(--border-strong);background:var(--surface-2);flex-shrink:0}.ch-thumb img{width:100%;height:100%;object-fit:cover;display:block}.ch-thumb-empty{width:100%;height:100%;display:flex;align-items:center;justify-content:center;color:var(--muted)}.ch-name{font-size:12.5px;font-weight:600;color:var(--text)}.ch-sub{font-size:11px;color:var(--muted);margin-top:2px}.slider-pair{display:flex;flex-direction:column;gap:5px;padding-right:14px}.slider-line{display:flex;align-items:center;gap:8px;font-size:11px;color:var(--muted)}.mini-bar{flex:1;height:4px;border-radius:999px;background:var(--surface-3);overflow:hidden}.mini-bar>div{height:100%;background:var(--accent)}.ch-actions{display:flex;align-items:center;justify-content:flex-end;gap:6px}@media(max-width:1140px){.hide-md{display:none}.pb-grid{grid-template-columns:1fr}.bento-3,.cam-grid.focus-matrix{grid-template-columns:repeat(2,minmax(0,1fr))}.cam-grid.focus-matrix .cam-tile.featured{grid-column:span 2;grid-row:span 1;aspect-ratio:16 / 9;height:auto;min-height:220px}}@media(max-width:820px){.hide-sm{display:none}.topbar{flex-wrap:wrap;padding:8px 12px}.nav-pills{order:3;width:100%;justify-content:space-around}.nav-tab{flex:1;padding:6px 8px}.main-content{padding:12px}.bento-live .row-top,.bento-live .row-bot,.cam-grid.cols-2,.cam-grid.cols-3,.cam-grid.focus-matrix,.bento-3{grid-template-columns:1fr;flex:none}.cam-grid.focus-matrix .cam-tile.featured{grid-column:span 1;grid-row:span 1;aspect-ratio:16 / 9;height:auto;min-height:190px}.bento-live .cam-tile,.cam-grid .cam-tile{aspect-ratio:16 / 9;min-height:190px}.video-stage{aspect-ratio:16 / 9;min-height:200px}.pb-left-filters{width:100%;overflow-x:auto;padding-bottom:2px}.pb-left-filters .seg-group.wrap-pills{flex-wrap:nowrap;width:max-content;min-width:100%}.player-card:not(:fullscreen) .video-top-hud{position:static;background:var(--surface);border-bottom:1px solid var(--border);padding:8px 10px;gap:8px}.player-card:not(:fullscreen) .video-stage .cam-grad-top{display:none}.player-card:not(:fullscreen) .pb-badge{background:transparent;border:0;padding:0;-webkit-backdrop-filter:none;backdrop-filter:none;color:var(--text)}.player-card:not(:fullscreen) .pb-actions-hud{width:100%;flex-wrap:wrap}.player-card:not(:fullscreen) .glass-btn{background:var(--surface-2);border-color:var(--border);color:var(--text);-webkit-backdrop-filter:none;backdrop-filter:none;padding:5px 9px}.player-card:not(:fullscreen) .glass-btn.accent{background:var(--accent-strong);border-color:var(--accent);color:var(--accent-text)}.ctrl-row{justify-content:center}}@media(max-width:640px){.cam-tile:not(:fullscreen){aspect-ratio:auto;min-height:0}.cam-tile:not(:fullscreen) .cam-hud-top{position:static;background:var(--surface);border-bottom:1px solid var(--border);padding:6px 8px}.cam-tile:not(:fullscreen) .cam-media-wrap{flex:none;aspect-ratio:16 / 9}.cam-tile:not(:fullscreen) .cam-grad-top{display:none}.cam-tile:not(:fullscreen) .hud-pill{background:transparent;border:0;padding:0;-webkit-backdrop-filter:none;backdrop-filter:none;max-width:none;flex:1;min-width:0}.cam-tile:not(:fullscreen) .cam-id{color:var(--accent)}.cam-tile:not(:fullscreen) .cam-name{color:var(--text)}.cam-tile:not(:fullscreen) .hud-icon{background:var(--surface-2);border-color:var(--border);color:var(--text-dim);-webkit-backdrop-filter:none;backdrop-filter:none}.cam-tile:not(:fullscreen) .proto-tag{background:var(--surface-2);color:var(--text-dim)}.cam-tile:not(:fullscreen) .proto-tag.live{background:var(--ok-bg);color:var(--ok-text)}.cam-tile:not(:fullscreen) .proto-tag.connecting{background:var(--warn-bg);color:var(--warn-text)}.cam-tile:not(:fullscreen) .proto-tag.error{background:var(--err-bg);color:var(--err-text)}}';
function Ca(s) {
  var h, u;
  return typeof ((h = s == null ? void 0 : s.themes) == null ? void 0 : h.darkMode) == "boolean" ? s.themes.darkMode : typeof window < "u" && !!((u = window.matchMedia) != null && u.call(window, "(prefers-color-scheme: dark)").matches);
}
class dp extends HTMLElement {
  constructor() {
    super();
    Cn(this, "_hass", null);
    Cn(this, "_narrow", !1);
    Cn(this, "_darkMode", !0);
    Cn(this, "_themeName", "");
    Cn(this, "_userName", "");
    Cn(this, "_root", null);
    Cn(this, "_mountNode", null);
    const u = this.attachShadow({ mode: "open" }), _ = document.createElement("style");
    _.textContent = cp;
    const C = document.createElement("div");
    C.className = "dvr-root";
    const S = Ca(null);
    this._darkMode = S, C.setAttribute("data-ha-theme", S ? "dark" : "light"), u.appendChild(_), u.appendChild(C), this._mountNode = C;
  }
  applyThemeAttr(u) {
    var C;
    const _ = u ? "dark" : "light";
    this.setAttribute("data-ha-theme", _), (C = this._mountNode) == null || C.setAttribute("data-ha-theme", _);
  }
  set hass(u) {
    var M, J;
    const _ = !this._hass && !!u, C = Ca(u), S = ((M = u == null ? void 0 : u.themes) == null ? void 0 : M.theme) || "", ie = ((J = u == null ? void 0 : u.user) == null ? void 0 : J.name) || "", K = _ || C !== this._darkMode || S !== this._themeName || ie !== this._userName;
    this._hass = u, this._darkMode = C, this._themeName = S, this._userName = ie, this.applyThemeAttr(C), ba(() => this._hass), K && this.render();
  }
  set narrow(u) {
    const _ = !!u;
    this._narrow !== _ && (this._narrow = _, this.render());
  }
  set panel(u) {
  }
  connectedCallback() {
    ba(() => this._hass), !this._root && this._mountNode && (this._root = Ef.createRoot(this._mountNode)), this.applyThemeAttr(Ca(this._hass)), this.render();
  }
  disconnectedCallback() {
    this._root && (this._root.unmount(), this._root = null), ba(null);
  }
  render() {
    var u;
    !this._root || !this._hass || this._root.render(
      /* @__PURE__ */ o.jsx(b.StrictMode, { children: /* @__PURE__ */ o.jsx(
        up,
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
customElements.get("life-dvr-panel") || customElements.define("life-dvr-panel", dp);
