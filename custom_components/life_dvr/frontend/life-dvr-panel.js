var Cf = Object.defineProperty;
var jf = (s, h, u) => h in s ? Cf(s, h, { enumerable: !0, configurable: !0, writable: !0, value: u }) : s[h] = u;
var zn = (s, h, u) => jf(s, typeof h != "symbol" ? h + "" : h, u);
var ga = { exports: {} }, dl = {}, va = { exports: {} }, xe = {};
/**
 * @license React
 * react.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var oc;
function Ef() {
  if (oc) return xe;
  oc = 1;
  var s = Symbol.for("react.element"), h = Symbol.for("react.portal"), u = Symbol.for("react.fragment"), M = Symbol.for("react.strict_mode"), N = Symbol.for("react.profiler"), w = Symbol.for("react.provider"), ne = Symbol.for("react.context"), Z = Symbol.for("react.forward_ref"), z = Symbol.for("react.suspense"), W = Symbol.for("react.memo"), Y = Symbol.for("react.lazy"), $ = Symbol.iterator;
  function S(d) {
    return d === null || typeof d != "object" ? null : (d = $ && d[$] || d["@@iterator"], typeof d == "function" ? d : null);
  }
  var ue = { isMounted: function() {
    return !1;
  }, enqueueForceUpdate: function() {
  }, enqueueReplaceState: function() {
  }, enqueueSetState: function() {
  } }, ge = Object.assign, oe = {};
  function O(d, y, H) {
    this.props = d, this.context = y, this.refs = oe, this.updater = H || ue;
  }
  O.prototype.isReactComponent = {}, O.prototype.setState = function(d, y) {
    if (typeof d != "object" && typeof d != "function" && d != null) throw Error("setState(...): takes an object of state variables to update or a function which returns an object of state variables.");
    this.updater.enqueueSetState(this, d, y, "setState");
  }, O.prototype.forceUpdate = function(d) {
    this.updater.enqueueForceUpdate(this, d, "forceUpdate");
  };
  function de() {
  }
  de.prototype = O.prototype;
  function G(d, y, H) {
    this.props = d, this.context = y, this.refs = oe, this.updater = H || ue;
  }
  var we = G.prototype = new de();
  we.constructor = G, ge(we, O.prototype), we.isPureReactComponent = !0;
  var U = Array.isArray, ye = Object.prototype.hasOwnProperty, L = { current: null }, P = { key: !0, ref: !0, __self: !0, __source: !0 };
  function V(d, y, H) {
    var b, D = {}, K = null, pe = null;
    if (y != null) for (b in y.ref !== void 0 && (pe = y.ref), y.key !== void 0 && (K = "" + y.key), y) ye.call(y, b) && !P.hasOwnProperty(b) && (D[b] = y[b]);
    var me = arguments.length - 2;
    if (me === 1) D.children = H;
    else if (1 < me) {
      for (var he = Array(me), Oe = 0; Oe < me; Oe++) he[Oe] = arguments[Oe + 2];
      D.children = he;
    }
    if (d && d.defaultProps) for (b in me = d.defaultProps, me) D[b] === void 0 && (D[b] = me[b]);
    return { $$typeof: s, type: d, key: K, ref: pe, props: D, _owner: L.current };
  }
  function re(d, y) {
    return { $$typeof: s, type: d.type, key: y, ref: d.ref, props: d.props, _owner: d._owner };
  }
  function T(d) {
    return typeof d == "object" && d !== null && d.$$typeof === s;
  }
  function Ee(d) {
    var y = { "=": "=0", ":": "=2" };
    return "$" + d.replace(/[=:]/g, function(H) {
      return y[H];
    });
  }
  var Ce = /\/+/g;
  function Se(d, y) {
    return typeof d == "object" && d !== null && d.key != null ? Ee("" + d.key) : y.toString(36);
  }
  function B(d, y, H, b, D) {
    var K = typeof d;
    (K === "undefined" || K === "boolean") && (d = null);
    var pe = !1;
    if (d === null) pe = !0;
    else switch (K) {
      case "string":
      case "number":
        pe = !0;
        break;
      case "object":
        switch (d.$$typeof) {
          case s:
          case h:
            pe = !0;
        }
    }
    if (pe) return pe = d, D = D(pe), d = b === "" ? "." + Se(pe, 0) : b, U(D) ? (H = "", d != null && (H = d.replace(Ce, "$&/") + "/"), B(D, y, H, "", function(Oe) {
      return Oe;
    })) : D != null && (T(D) && (D = re(D, H + (!D.key || pe && pe.key === D.key ? "" : ("" + D.key).replace(Ce, "$&/") + "/") + d)), y.push(D)), 1;
    if (pe = 0, b = b === "" ? "." : b + ":", U(d)) for (var me = 0; me < d.length; me++) {
      K = d[me];
      var he = b + Se(K, me);
      pe += B(K, y, H, he, D);
    }
    else if (he = S(d), typeof he == "function") for (d = he.call(d), me = 0; !(K = d.next()).done; ) K = K.value, he = b + Se(K, me++), pe += B(K, y, H, he, D);
    else if (K === "object") throw y = String(d), Error("Objects are not valid as a React child (found: " + (y === "[object Object]" ? "object with keys {" + Object.keys(d).join(", ") + "}" : y) + "). If you meant to render a collection of children, use an array instead.");
    return pe;
  }
  function le(d, y, H) {
    if (d == null) return d;
    var b = [], D = 0;
    return B(d, b, "", "", function(K) {
      return y.call(H, K, D++);
    }), b;
  }
  function ve(d) {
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
  var fe = { current: null }, R = { transition: null }, A = { ReactCurrentDispatcher: fe, ReactCurrentBatchConfig: R, ReactCurrentOwner: L };
  function I() {
    throw Error("act(...) is not supported in production builds of React.");
  }
  return xe.Children = { map: le, forEach: function(d, y, H) {
    le(d, function() {
      y.apply(this, arguments);
    }, H);
  }, count: function(d) {
    var y = 0;
    return le(d, function() {
      y++;
    }), y;
  }, toArray: function(d) {
    return le(d, function(y) {
      return y;
    }) || [];
  }, only: function(d) {
    if (!T(d)) throw Error("React.Children.only expected to receive a single React element child.");
    return d;
  } }, xe.Component = O, xe.Fragment = u, xe.Profiler = N, xe.PureComponent = G, xe.StrictMode = M, xe.Suspense = z, xe.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED = A, xe.act = I, xe.cloneElement = function(d, y, H) {
    if (d == null) throw Error("React.cloneElement(...): The argument must be a React element, but you passed " + d + ".");
    var b = ge({}, d.props), D = d.key, K = d.ref, pe = d._owner;
    if (y != null) {
      if (y.ref !== void 0 && (K = y.ref, pe = L.current), y.key !== void 0 && (D = "" + y.key), d.type && d.type.defaultProps) var me = d.type.defaultProps;
      for (he in y) ye.call(y, he) && !P.hasOwnProperty(he) && (b[he] = y[he] === void 0 && me !== void 0 ? me[he] : y[he]);
    }
    var he = arguments.length - 2;
    if (he === 1) b.children = H;
    else if (1 < he) {
      me = Array(he);
      for (var Oe = 0; Oe < he; Oe++) me[Oe] = arguments[Oe + 2];
      b.children = me;
    }
    return { $$typeof: s, type: d.type, key: D, ref: K, props: b, _owner: pe };
  }, xe.createContext = function(d) {
    return d = { $$typeof: ne, _currentValue: d, _currentValue2: d, _threadCount: 0, Provider: null, Consumer: null, _defaultValue: null, _globalName: null }, d.Provider = { $$typeof: w, _context: d }, d.Consumer = d;
  }, xe.createElement = V, xe.createFactory = function(d) {
    var y = V.bind(null, d);
    return y.type = d, y;
  }, xe.createRef = function() {
    return { current: null };
  }, xe.forwardRef = function(d) {
    return { $$typeof: Z, render: d };
  }, xe.isValidElement = T, xe.lazy = function(d) {
    return { $$typeof: Y, _payload: { _status: -1, _result: d }, _init: ve };
  }, xe.memo = function(d, y) {
    return { $$typeof: W, type: d, compare: y === void 0 ? null : y };
  }, xe.startTransition = function(d) {
    var y = R.transition;
    R.transition = {};
    try {
      d();
    } finally {
      R.transition = y;
    }
  }, xe.unstable_act = I, xe.useCallback = function(d, y) {
    return fe.current.useCallback(d, y);
  }, xe.useContext = function(d) {
    return fe.current.useContext(d);
  }, xe.useDebugValue = function() {
  }, xe.useDeferredValue = function(d) {
    return fe.current.useDeferredValue(d);
  }, xe.useEffect = function(d, y) {
    return fe.current.useEffect(d, y);
  }, xe.useId = function() {
    return fe.current.useId();
  }, xe.useImperativeHandle = function(d, y, H) {
    return fe.current.useImperativeHandle(d, y, H);
  }, xe.useInsertionEffect = function(d, y) {
    return fe.current.useInsertionEffect(d, y);
  }, xe.useLayoutEffect = function(d, y) {
    return fe.current.useLayoutEffect(d, y);
  }, xe.useMemo = function(d, y) {
    return fe.current.useMemo(d, y);
  }, xe.useReducer = function(d, y, H) {
    return fe.current.useReducer(d, y, H);
  }, xe.useRef = function(d) {
    return fe.current.useRef(d);
  }, xe.useState = function(d) {
    return fe.current.useState(d);
  }, xe.useSyncExternalStore = function(d, y, H) {
    return fe.current.useSyncExternalStore(d, y, H);
  }, xe.useTransition = function() {
    return fe.current.useTransition();
  }, xe.version = "18.3.1", xe;
}
var ic;
function Pa() {
  return ic || (ic = 1, va.exports = Ef()), va.exports;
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
var ac;
function zf() {
  if (ac) return dl;
  ac = 1;
  var s = Pa(), h = Symbol.for("react.element"), u = Symbol.for("react.fragment"), M = Object.prototype.hasOwnProperty, N = s.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner, w = { key: !0, ref: !0, __self: !0, __source: !0 };
  function ne(Z, z, W) {
    var Y, $ = {}, S = null, ue = null;
    W !== void 0 && (S = "" + W), z.key !== void 0 && (S = "" + z.key), z.ref !== void 0 && (ue = z.ref);
    for (Y in z) M.call(z, Y) && !w.hasOwnProperty(Y) && ($[Y] = z[Y]);
    if (Z && Z.defaultProps) for (Y in z = Z.defaultProps, z) $[Y] === void 0 && ($[Y] = z[Y]);
    return { $$typeof: h, type: Z, key: S, ref: ue, props: $, _owner: N.current };
  }
  return dl.Fragment = u, dl.jsx = ne, dl.jsxs = ne, dl;
}
var sc;
function Tf() {
  return sc || (sc = 1, ga.exports = zf()), ga.exports;
}
var i = Tf(), k = Pa(), Po = {}, xa = { exports: {} }, mt = {}, ya = { exports: {} }, wa = {};
/**
 * @license React
 * scheduler.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var uc;
function Pf() {
  return uc || (uc = 1, (function(s) {
    function h(R, A) {
      var I = R.length;
      R.push(A);
      e: for (; 0 < I; ) {
        var d = I - 1 >>> 1, y = R[d];
        if (0 < N(y, A)) R[d] = A, R[I] = y, I = d;
        else break e;
      }
    }
    function u(R) {
      return R.length === 0 ? null : R[0];
    }
    function M(R) {
      if (R.length === 0) return null;
      var A = R[0], I = R.pop();
      if (I !== A) {
        R[0] = I;
        e: for (var d = 0, y = R.length, H = y >>> 1; d < H; ) {
          var b = 2 * (d + 1) - 1, D = R[b], K = b + 1, pe = R[K];
          if (0 > N(D, I)) K < y && 0 > N(pe, D) ? (R[d] = pe, R[K] = I, d = K) : (R[d] = D, R[b] = I, d = b);
          else if (K < y && 0 > N(pe, I)) R[d] = pe, R[K] = I, d = K;
          else break e;
        }
      }
      return A;
    }
    function N(R, A) {
      var I = R.sortIndex - A.sortIndex;
      return I !== 0 ? I : R.id - A.id;
    }
    if (typeof performance == "object" && typeof performance.now == "function") {
      var w = performance;
      s.unstable_now = function() {
        return w.now();
      };
    } else {
      var ne = Date, Z = ne.now();
      s.unstable_now = function() {
        return ne.now() - Z;
      };
    }
    var z = [], W = [], Y = 1, $ = null, S = 3, ue = !1, ge = !1, oe = !1, O = typeof setTimeout == "function" ? setTimeout : null, de = typeof clearTimeout == "function" ? clearTimeout : null, G = typeof setImmediate < "u" ? setImmediate : null;
    typeof navigator < "u" && navigator.scheduling !== void 0 && navigator.scheduling.isInputPending !== void 0 && navigator.scheduling.isInputPending.bind(navigator.scheduling);
    function we(R) {
      for (var A = u(W); A !== null; ) {
        if (A.callback === null) M(W);
        else if (A.startTime <= R) M(W), A.sortIndex = A.expirationTime, h(z, A);
        else break;
        A = u(W);
      }
    }
    function U(R) {
      if (oe = !1, we(R), !ge) if (u(z) !== null) ge = !0, ve(ye);
      else {
        var A = u(W);
        A !== null && fe(U, A.startTime - R);
      }
    }
    function ye(R, A) {
      ge = !1, oe && (oe = !1, de(V), V = -1), ue = !0;
      var I = S;
      try {
        for (we(A), $ = u(z); $ !== null && (!($.expirationTime > A) || R && !Ee()); ) {
          var d = $.callback;
          if (typeof d == "function") {
            $.callback = null, S = $.priorityLevel;
            var y = d($.expirationTime <= A);
            A = s.unstable_now(), typeof y == "function" ? $.callback = y : $ === u(z) && M(z), we(A);
          } else M(z);
          $ = u(z);
        }
        if ($ !== null) var H = !0;
        else {
          var b = u(W);
          b !== null && fe(U, b.startTime - A), H = !1;
        }
        return H;
      } finally {
        $ = null, S = I, ue = !1;
      }
    }
    var L = !1, P = null, V = -1, re = 5, T = -1;
    function Ee() {
      return !(s.unstable_now() - T < re);
    }
    function Ce() {
      if (P !== null) {
        var R = s.unstable_now();
        T = R;
        var A = !0;
        try {
          A = P(!0, R);
        } finally {
          A ? Se() : (L = !1, P = null);
        }
      } else L = !1;
    }
    var Se;
    if (typeof G == "function") Se = function() {
      G(Ce);
    };
    else if (typeof MessageChannel < "u") {
      var B = new MessageChannel(), le = B.port2;
      B.port1.onmessage = Ce, Se = function() {
        le.postMessage(null);
      };
    } else Se = function() {
      O(Ce, 0);
    };
    function ve(R) {
      P = R, L || (L = !0, Se());
    }
    function fe(R, A) {
      V = O(function() {
        R(s.unstable_now());
      }, A);
    }
    s.unstable_IdlePriority = 5, s.unstable_ImmediatePriority = 1, s.unstable_LowPriority = 4, s.unstable_NormalPriority = 3, s.unstable_Profiling = null, s.unstable_UserBlockingPriority = 2, s.unstable_cancelCallback = function(R) {
      R.callback = null;
    }, s.unstable_continueExecution = function() {
      ge || ue || (ge = !0, ve(ye));
    }, s.unstable_forceFrameRate = function(R) {
      0 > R || 125 < R ? console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported") : re = 0 < R ? Math.floor(1e3 / R) : 5;
    }, s.unstable_getCurrentPriorityLevel = function() {
      return S;
    }, s.unstable_getFirstCallbackNode = function() {
      return u(z);
    }, s.unstable_next = function(R) {
      switch (S) {
        case 1:
        case 2:
        case 3:
          var A = 3;
          break;
        default:
          A = S;
      }
      var I = S;
      S = A;
      try {
        return R();
      } finally {
        S = I;
      }
    }, s.unstable_pauseExecution = function() {
    }, s.unstable_requestPaint = function() {
    }, s.unstable_runWithPriority = function(R, A) {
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
      var I = S;
      S = R;
      try {
        return A();
      } finally {
        S = I;
      }
    }, s.unstable_scheduleCallback = function(R, A, I) {
      var d = s.unstable_now();
      switch (typeof I == "object" && I !== null ? (I = I.delay, I = typeof I == "number" && 0 < I ? d + I : d) : I = d, R) {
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
      return y = I + y, R = { id: Y++, callback: A, priorityLevel: R, startTime: I, expirationTime: y, sortIndex: -1 }, I > d ? (R.sortIndex = I, h(W, R), u(z) === null && R === u(W) && (oe ? (de(V), V = -1) : oe = !0, fe(U, I - d))) : (R.sortIndex = y, h(z, R), ge || ue || (ge = !0, ve(ye))), R;
    }, s.unstable_shouldYield = Ee, s.unstable_wrapCallback = function(R) {
      var A = S;
      return function() {
        var I = S;
        S = A;
        try {
          return R.apply(this, arguments);
        } finally {
          S = I;
        }
      };
    };
  })(wa)), wa;
}
var cc;
function _f() {
  return cc || (cc = 1, ya.exports = Pf()), ya.exports;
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
var dc;
function Mf() {
  if (dc) return mt;
  dc = 1;
  var s = Pa(), h = _f();
  function u(e) {
    for (var t = "https://reactjs.org/docs/error-decoder.html?invariant=" + e, n = 1; n < arguments.length; n++) t += "&args[]=" + encodeURIComponent(arguments[n]);
    return "Minified React error #" + e + "; visit " + t + " for the full message or use the non-minified dev environment for full errors and additional helpful warnings.";
  }
  var M = /* @__PURE__ */ new Set(), N = {};
  function w(e, t) {
    ne(e, t), ne(e + "Capture", t);
  }
  function ne(e, t) {
    for (N[e] = t, e = 0; e < t.length; e++) M.add(t[e]);
  }
  var Z = !(typeof window > "u" || typeof window.document > "u" || typeof window.document.createElement > "u"), z = Object.prototype.hasOwnProperty, W = /^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/, Y = {}, $ = {};
  function S(e) {
    return z.call($, e) ? !0 : z.call(Y, e) ? !1 : W.test(e) ? $[e] = !0 : (Y[e] = !0, !1);
  }
  function ue(e, t, n, r) {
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
  function ge(e, t, n, r) {
    if (t === null || typeof t > "u" || ue(e, t, n, r)) return !0;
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
  function oe(e, t, n, r, l, o, a) {
    this.acceptsBooleans = t === 2 || t === 3 || t === 4, this.attributeName = r, this.attributeNamespace = l, this.mustUseProperty = n, this.propertyName = e, this.type = t, this.sanitizeURL = o, this.removeEmptyString = a;
  }
  var O = {};
  "children dangerouslySetInnerHTML defaultValue defaultChecked innerHTML suppressContentEditableWarning suppressHydrationWarning style".split(" ").forEach(function(e) {
    O[e] = new oe(e, 0, !1, e, null, !1, !1);
  }), [["acceptCharset", "accept-charset"], ["className", "class"], ["htmlFor", "for"], ["httpEquiv", "http-equiv"]].forEach(function(e) {
    var t = e[0];
    O[t] = new oe(t, 1, !1, e[1], null, !1, !1);
  }), ["contentEditable", "draggable", "spellCheck", "value"].forEach(function(e) {
    O[e] = new oe(e, 2, !1, e.toLowerCase(), null, !1, !1);
  }), ["autoReverse", "externalResourcesRequired", "focusable", "preserveAlpha"].forEach(function(e) {
    O[e] = new oe(e, 2, !1, e, null, !1, !1);
  }), "allowFullScreen async autoFocus autoPlay controls default defer disabled disablePictureInPicture disableRemotePlayback formNoValidate hidden loop noModule noValidate open playsInline readOnly required reversed scoped seamless itemScope".split(" ").forEach(function(e) {
    O[e] = new oe(e, 3, !1, e.toLowerCase(), null, !1, !1);
  }), ["checked", "multiple", "muted", "selected"].forEach(function(e) {
    O[e] = new oe(e, 3, !0, e, null, !1, !1);
  }), ["capture", "download"].forEach(function(e) {
    O[e] = new oe(e, 4, !1, e, null, !1, !1);
  }), ["cols", "rows", "size", "span"].forEach(function(e) {
    O[e] = new oe(e, 6, !1, e, null, !1, !1);
  }), ["rowSpan", "start"].forEach(function(e) {
    O[e] = new oe(e, 5, !1, e.toLowerCase(), null, !1, !1);
  });
  var de = /[\-:]([a-z])/g;
  function G(e) {
    return e[1].toUpperCase();
  }
  "accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height".split(" ").forEach(function(e) {
    var t = e.replace(
      de,
      G
    );
    O[t] = new oe(t, 1, !1, e, null, !1, !1);
  }), "xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type".split(" ").forEach(function(e) {
    var t = e.replace(de, G);
    O[t] = new oe(t, 1, !1, e, "http://www.w3.org/1999/xlink", !1, !1);
  }), ["xml:base", "xml:lang", "xml:space"].forEach(function(e) {
    var t = e.replace(de, G);
    O[t] = new oe(t, 1, !1, e, "http://www.w3.org/XML/1998/namespace", !1, !1);
  }), ["tabIndex", "crossOrigin"].forEach(function(e) {
    O[e] = new oe(e, 1, !1, e.toLowerCase(), null, !1, !1);
  }), O.xlinkHref = new oe("xlinkHref", 1, !1, "xlink:href", "http://www.w3.org/1999/xlink", !0, !1), ["src", "href", "action", "formAction"].forEach(function(e) {
    O[e] = new oe(e, 1, !1, e.toLowerCase(), null, !0, !0);
  });
  function we(e, t, n, r) {
    var l = O.hasOwnProperty(t) ? O[t] : null;
    (l !== null ? l.type !== 0 : r || !(2 < t.length) || t[0] !== "o" && t[0] !== "O" || t[1] !== "n" && t[1] !== "N") && (ge(t, n, l, r) && (n = null), r || l === null ? S(t) && (n === null ? e.removeAttribute(t) : e.setAttribute(t, "" + n)) : l.mustUseProperty ? e[l.propertyName] = n === null ? l.type === 3 ? !1 : "" : n : (t = l.attributeName, r = l.attributeNamespace, n === null ? e.removeAttribute(t) : (l = l.type, n = l === 3 || l === 4 && n === !0 ? "" : "" + n, r ? e.setAttributeNS(r, t, n) : e.setAttribute(t, n))));
  }
  var U = s.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED, ye = Symbol.for("react.element"), L = Symbol.for("react.portal"), P = Symbol.for("react.fragment"), V = Symbol.for("react.strict_mode"), re = Symbol.for("react.profiler"), T = Symbol.for("react.provider"), Ee = Symbol.for("react.context"), Ce = Symbol.for("react.forward_ref"), Se = Symbol.for("react.suspense"), B = Symbol.for("react.suspense_list"), le = Symbol.for("react.memo"), ve = Symbol.for("react.lazy"), fe = Symbol.for("react.offscreen"), R = Symbol.iterator;
  function A(e) {
    return e === null || typeof e != "object" ? null : (e = R && e[R] || e["@@iterator"], typeof e == "function" ? e : null);
  }
  var I = Object.assign, d;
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
  function b(e, t) {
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
`), o = r.stack.split(`
`), a = l.length - 1, c = o.length - 1; 1 <= a && 0 <= c && l[a] !== o[c]; ) c--;
        for (; 1 <= a && 0 <= c; a--, c--) if (l[a] !== o[c]) {
          if (a !== 1 || c !== 1)
            do
              if (a--, c--, 0 > c || l[a] !== o[c]) {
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
  function D(e) {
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
        return e = b(e.type, !1), e;
      case 11:
        return e = b(e.type.render, !1), e;
      case 1:
        return e = b(e.type, !0), e;
      default:
        return "";
    }
  }
  function K(e) {
    if (e == null) return null;
    if (typeof e == "function") return e.displayName || e.name || null;
    if (typeof e == "string") return e;
    switch (e) {
      case P:
        return "Fragment";
      case L:
        return "Portal";
      case re:
        return "Profiler";
      case V:
        return "StrictMode";
      case Se:
        return "Suspense";
      case B:
        return "SuspenseList";
    }
    if (typeof e == "object") switch (e.$$typeof) {
      case Ee:
        return (e.displayName || "Context") + ".Consumer";
      case T:
        return (e._context.displayName || "Context") + ".Provider";
      case Ce:
        var t = e.render;
        return e = e.displayName, e || (e = t.displayName || t.name || "", e = e !== "" ? "ForwardRef(" + e + ")" : "ForwardRef"), e;
      case le:
        return t = e.displayName || null, t !== null ? t : K(e.type) || "Memo";
      case ve:
        t = e._payload, e = e._init;
        try {
          return K(e(t));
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
        return K(t);
      case 8:
        return t === V ? "StrictMode" : "Mode";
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
  function me(e) {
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
  function he(e) {
    var t = e.type;
    return (e = e.nodeName) && e.toLowerCase() === "input" && (t === "checkbox" || t === "radio");
  }
  function Oe(e) {
    var t = he(e) ? "checked" : "value", n = Object.getOwnPropertyDescriptor(e.constructor.prototype, t), r = "" + e[t];
    if (!e.hasOwnProperty(t) && typeof n < "u" && typeof n.get == "function" && typeof n.set == "function") {
      var l = n.get, o = n.set;
      return Object.defineProperty(e, t, { configurable: !0, get: function() {
        return l.call(this);
      }, set: function(a) {
        r = "" + a, o.call(this, a);
      } }), Object.defineProperty(e, t, { enumerable: n.enumerable }), { getValue: function() {
        return r;
      }, setValue: function(a) {
        r = "" + a;
      }, stopTracking: function() {
        e._valueTracker = null, delete e[t];
      } };
    }
  }
  function rt(e) {
    e._valueTracker || (e._valueTracker = Oe(e));
  }
  function Cr(e) {
    if (!e) return !1;
    var t = e._valueTracker;
    if (!t) return !0;
    var n = t.getValue(), r = "";
    return e && (r = he(e) ? e.checked ? "true" : "false" : e.value), e = r, e !== n ? (t.setValue(e), !0) : !1;
  }
  function _n(e) {
    if (e = e || (typeof document < "u" ? document : void 0), typeof e > "u") return null;
    try {
      return e.activeElement || e.body;
    } catch {
      return e.body;
    }
  }
  function Zn(e, t) {
    var n = t.checked;
    return I({}, t, { defaultChecked: void 0, defaultValue: void 0, value: void 0, checked: n ?? e._wrapperState.initialChecked });
  }
  function Xn(e, t) {
    var n = t.defaultValue == null ? "" : t.defaultValue, r = t.checked != null ? t.checked : t.defaultChecked;
    n = me(t.value != null ? t.value : n), e._wrapperState = { initialChecked: r, initialValue: n, controlled: t.type === "checkbox" || t.type === "radio" ? t.checked != null : t.value != null };
  }
  function lt(e, t) {
    t = t.checked, t != null && we(e, "checked", t, !1);
  }
  function Yn(e, t) {
    lt(e, t);
    var n = me(t.value), r = t.type;
    if (n != null) r === "number" ? (n === 0 && e.value === "" || e.value != n) && (e.value = "" + n) : e.value !== "" + n && (e.value = "" + n);
    else if (r === "submit" || r === "reset") {
      e.removeAttribute("value");
      return;
    }
    t.hasOwnProperty("value") ? rn(e, t.type, n) : t.hasOwnProperty("defaultValue") && rn(e, t.type, me(t.defaultValue)), t.checked == null && t.defaultChecked != null && (e.defaultChecked = !!t.defaultChecked);
  }
  function zt(e, t, n) {
    if (t.hasOwnProperty("value") || t.hasOwnProperty("defaultValue")) {
      var r = t.type;
      if (!(r !== "submit" && r !== "reset" || t.value !== void 0 && t.value !== null)) return;
      t = "" + e._wrapperState.initialValue, n || t === e.value || (e.value = t), e.defaultValue = t;
    }
    n = e.name, n !== "" && (e.name = ""), e.defaultChecked = !!e._wrapperState.initialChecked, n !== "" && (e.name = n);
  }
  function rn(e, t, n) {
    (t !== "number" || _n(e.ownerDocument) !== e) && (n == null ? e.defaultValue = "" + e._wrapperState.initialValue : e.defaultValue !== "" + n && (e.defaultValue = "" + n));
  }
  var ot = Array.isArray;
  function ht(e, t, n, r) {
    if (e = e.options, t) {
      t = {};
      for (var l = 0; l < n.length; l++) t["$" + n[l]] = !0;
      for (n = 0; n < e.length; n++) l = t.hasOwnProperty("$" + e[n].value), e[n].selected !== l && (e[n].selected = l), l && r && (e[n].defaultSelected = !0);
    } else {
      for (n = "" + me(n), t = null, l = 0; l < e.length; l++) {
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
    return I({}, t, { value: void 0, defaultValue: void 0, children: "" + e._wrapperState.initialValue });
  }
  function it(e, t) {
    var n = t.value;
    if (n == null) {
      if (n = t.children, t = t.defaultValue, n != null) {
        if (t != null) throw Error(u(92));
        if (ot(n)) {
          if (1 < n.length) throw Error(u(93));
          n = n[0];
        }
        t = n;
      }
      t == null && (t = ""), n = t;
    }
    e._wrapperState = { initialValue: me(n) };
  }
  function jr(e, t) {
    var n = me(t.value), r = me(t.defaultValue);
    n != null && (n = "" + n, n !== e.value && (e.value = n), t.defaultValue == null && e.defaultValue !== n && (e.defaultValue = n)), r != null && (e.defaultValue = "" + r);
  }
  function Er(e) {
    var t = e.textContent;
    t === e._wrapperState.initialValue && t !== "" && t !== null && (e.value = t);
  }
  function zr(e) {
    switch (e) {
      case "svg":
        return "http://www.w3.org/2000/svg";
      case "math":
        return "http://www.w3.org/1998/Math/MathML";
      default:
        return "http://www.w3.org/1999/xhtml";
    }
  }
  function It(e, t) {
    return e == null || e === "http://www.w3.org/1999/xhtml" ? zr(t) : e === "http://www.w3.org/2000/svg" && t === "foreignObject" ? "http://www.w3.org/1999/xhtml" : e;
  }
  var Tt, gl = (function(e) {
    return typeof MSApp < "u" && MSApp.execUnsafeLocalFunction ? function(t, n, r, l) {
      MSApp.execUnsafeLocalFunction(function() {
        return e(t, n, r, l);
      });
    } : e;
  })(function(e, t) {
    if (e.namespaceURI !== "http://www.w3.org/2000/svg" || "innerHTML" in e) e.innerHTML = t;
    else {
      for (Tt = Tt || document.createElement("div"), Tt.innerHTML = "<svg>" + t.valueOf().toString() + "</svg>", t = Tt.firstChild; e.firstChild; ) e.removeChild(e.firstChild);
      for (; t.firstChild; ) e.appendChild(t.firstChild);
    }
  });
  function ln(e, t) {
    if (t) {
      var n = e.firstChild;
      if (n && n === e.lastChild && n.nodeType === 3) {
        n.nodeValue = t;
        return;
      }
    }
    e.textContent = t;
  }
  var qe = {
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
  }, Tr = ["Webkit", "ms", "Moz", "O"];
  Object.keys(qe).forEach(function(e) {
    Tr.forEach(function(t) {
      t = t + e.charAt(0).toUpperCase() + e.substring(1), qe[t] = qe[e];
    });
  });
  function Pt(e, t, n) {
    return t == null || typeof t == "boolean" || t === "" ? "" : n || typeof t != "number" || t === 0 || qe.hasOwnProperty(e) && qe[e] ? ("" + t).trim() : t + "px";
  }
  function Be(e, t) {
    e = e.style;
    for (var n in t) if (t.hasOwnProperty(n)) {
      var r = n.indexOf("--") === 0, l = Pt(n, t[n], r);
      n === "float" && (n = "cssFloat"), r ? e.setProperty(n, l) : e[n] = l;
    }
  }
  var vl = I({ menuitem: !0 }, { area: !0, base: !0, br: !0, col: !0, embed: !0, hr: !0, img: !0, input: !0, keygen: !0, link: !0, meta: !0, param: !0, source: !0, track: !0, wbr: !0 });
  function on(e, t) {
    if (t) {
      if (vl[e] && (t.children != null || t.dangerouslySetInnerHTML != null)) throw Error(u(137, e));
      if (t.dangerouslySetInnerHTML != null) {
        if (t.children != null) throw Error(u(60));
        if (typeof t.dangerouslySetInnerHTML != "object" || !("__html" in t.dangerouslySetInnerHTML)) throw Error(u(61));
      }
      if (t.style != null && typeof t.style != "object") throw Error(u(62));
    }
  }
  function Kn(e, t) {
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
  var qn = null;
  function At(e) {
    return e = e.target || e.srcElement || window, e.correspondingUseElement && (e = e.correspondingUseElement), e.nodeType === 3 ? e.parentNode : e;
  }
  var Pr = null, an = null, $e = null;
  function xl(e) {
    if (e = Yr(e)) {
      if (typeof Pr != "function") throw Error(u(280));
      var t = e.stateNode;
      t && (t = Bl(t), Pr(e.stateNode, e.type, t));
    }
  }
  function yl(e) {
    an ? $e ? $e.push(e) : $e = [e] : an = e;
  }
  function Jn() {
    if (an) {
      var e = an, t = $e;
      if ($e = an = null, xl(e), t) for (e = 0; e < t.length; e++) xl(t[e]);
    }
  }
  function wl(e, t) {
    return e(t);
  }
  function kl() {
  }
  var _r = !1;
  function Mn(e, t, n) {
    if (_r) return e(t, n);
    _r = !0;
    try {
      return wl(e, t, n);
    } finally {
      _r = !1, (an !== null || $e !== null) && (kl(), Jn());
    }
  }
  function Gt(e, t) {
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
  var Rn = !1;
  if (Z) try {
    var Ft = {};
    Object.defineProperty(Ft, "passive", { get: function() {
      Rn = !0;
    } }), window.addEventListener("test", Ft, Ft), window.removeEventListener("test", Ft, Ft);
  } catch {
    Rn = !1;
  }
  function Lo(e, t, n, r, l, o, a, c, f) {
    var x = Array.prototype.slice.call(arguments, 3);
    try {
      t.apply(n, x);
    } catch (j) {
      this.onError(j);
    }
  }
  var sn = !1, er = null, Ln = !1, tr = null, Do = { onError: function(e) {
    sn = !0, er = e;
  } };
  function bl(e, t, n, r, l, o, a, c, f) {
    sn = !1, er = null, Lo.apply(Do, arguments);
  }
  function Sl(e, t, n, r, l, o, a, c, f) {
    if (bl.apply(this, arguments), sn) {
      if (sn) {
        var x = er;
        sn = !1, er = null;
      } else throw Error(u(198));
      Ln || (Ln = !0, tr = x);
    }
  }
  function p(e) {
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
  function F(e) {
    if (e.tag === 13) {
      var t = e.memoizedState;
      if (t === null && (e = e.alternate, e !== null && (t = e.memoizedState)), t !== null) return t.dehydrated;
    }
    return null;
  }
  function ee(e) {
    if (p(e) !== e) throw Error(u(188));
  }
  function se(e) {
    var t = e.alternate;
    if (!t) {
      if (t = p(e), t === null) throw Error(u(188));
      return t !== e ? null : e;
    }
    for (var n = e, r = t; ; ) {
      var l = n.return;
      if (l === null) break;
      var o = l.alternate;
      if (o === null) {
        if (r = l.return, r !== null) {
          n = r;
          continue;
        }
        break;
      }
      if (l.child === o.child) {
        for (o = l.child; o; ) {
          if (o === n) return ee(l), e;
          if (o === r) return ee(l), t;
          o = o.sibling;
        }
        throw Error(u(188));
      }
      if (n.return !== r.return) n = l, r = o;
      else {
        for (var a = !1, c = l.child; c; ) {
          if (c === n) {
            a = !0, n = l, r = o;
            break;
          }
          if (c === r) {
            a = !0, r = l, n = o;
            break;
          }
          c = c.sibling;
        }
        if (!a) {
          for (c = o.child; c; ) {
            if (c === n) {
              a = !0, n = o, r = l;
              break;
            }
            if (c === r) {
              a = !0, r = o, n = l;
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
  function Pe(e) {
    return e = se(e), e !== null ? Ne(e) : null;
  }
  function Ne(e) {
    if (e.tag === 5 || e.tag === 6) return e;
    for (e = e.child; e !== null; ) {
      var t = Ne(e);
      if (t !== null) return t;
      e = e.sibling;
    }
    return null;
  }
  var Ut = h.unstable_scheduleCallback, Ra = h.unstable_cancelCallback, Dc = h.unstable_shouldYield, Oc = h.unstable_requestPaint, Ae = h.unstable_now, $c = h.unstable_getCurrentPriorityLevel, Oo = h.unstable_ImmediatePriority, La = h.unstable_UserBlockingPriority, Nl = h.unstable_NormalPriority, Ic = h.unstable_LowPriority, Da = h.unstable_IdlePriority, Cl = null, Ht = null;
  function Ac(e) {
    if (Ht && typeof Ht.onCommitFiberRoot == "function") try {
      Ht.onCommitFiberRoot(Cl, e, void 0, (e.current.flags & 128) === 128);
    } catch {
    }
  }
  var _t = Math.clz32 ? Math.clz32 : Hc, Fc = Math.log, Uc = Math.LN2;
  function Hc(e) {
    return e >>>= 0, e === 0 ? 32 : 31 - (Fc(e) / Uc | 0) | 0;
  }
  var jl = 64, El = 4194304;
  function Mr(e) {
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
  function zl(e, t) {
    var n = e.pendingLanes;
    if (n === 0) return 0;
    var r = 0, l = e.suspendedLanes, o = e.pingedLanes, a = n & 268435455;
    if (a !== 0) {
      var c = a & ~l;
      c !== 0 ? r = Mr(c) : (o &= a, o !== 0 && (r = Mr(o)));
    } else a = n & ~l, a !== 0 ? r = Mr(a) : o !== 0 && (r = Mr(o));
    if (r === 0) return 0;
    if (t !== 0 && t !== r && (t & l) === 0 && (l = r & -r, o = t & -t, l >= o || l === 16 && (o & 4194240) !== 0)) return t;
    if ((r & 4) !== 0 && (r |= n & 16), t = e.entangledLanes, t !== 0) for (e = e.entanglements, t &= r; 0 < t; ) n = 31 - _t(t), l = 1 << n, r |= e[n], t &= ~l;
    return r;
  }
  function Vc(e, t) {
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
  function Bc(e, t) {
    for (var n = e.suspendedLanes, r = e.pingedLanes, l = e.expirationTimes, o = e.pendingLanes; 0 < o; ) {
      var a = 31 - _t(o), c = 1 << a, f = l[a];
      f === -1 ? ((c & n) === 0 || (c & r) !== 0) && (l[a] = Vc(c, t)) : f <= t && (e.expiredLanes |= c), o &= ~c;
    }
  }
  function $o(e) {
    return e = e.pendingLanes & -1073741825, e !== 0 ? e : e & 1073741824 ? 1073741824 : 0;
  }
  function Oa() {
    var e = jl;
    return jl <<= 1, (jl & 4194240) === 0 && (jl = 64), e;
  }
  function Io(e) {
    for (var t = [], n = 0; 31 > n; n++) t.push(e);
    return t;
  }
  function Rr(e, t, n) {
    e.pendingLanes |= t, t !== 536870912 && (e.suspendedLanes = 0, e.pingedLanes = 0), e = e.eventTimes, t = 31 - _t(t), e[t] = n;
  }
  function Wc(e, t) {
    var n = e.pendingLanes & ~t;
    e.pendingLanes = t, e.suspendedLanes = 0, e.pingedLanes = 0, e.expiredLanes &= t, e.mutableReadLanes &= t, e.entangledLanes &= t, t = e.entanglements;
    var r = e.eventTimes;
    for (e = e.expirationTimes; 0 < n; ) {
      var l = 31 - _t(n), o = 1 << l;
      t[l] = 0, r[l] = -1, e[l] = -1, n &= ~o;
    }
  }
  function Ao(e, t) {
    var n = e.entangledLanes |= t;
    for (e = e.entanglements; n; ) {
      var r = 31 - _t(n), l = 1 << r;
      l & t | e[r] & t && (e[r] |= t), n &= ~l;
    }
  }
  var je = 0;
  function $a(e) {
    return e &= -e, 1 < e ? 4 < e ? (e & 268435455) !== 0 ? 16 : 536870912 : 4 : 1;
  }
  var Ia, Fo, Aa, Fa, Ua, Uo = !1, Tl = [], un = null, cn = null, dn = null, Lr = /* @__PURE__ */ new Map(), Dr = /* @__PURE__ */ new Map(), fn = [], Qc = "mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(" ");
  function Ha(e, t) {
    switch (e) {
      case "focusin":
      case "focusout":
        un = null;
        break;
      case "dragenter":
      case "dragleave":
        cn = null;
        break;
      case "mouseover":
      case "mouseout":
        dn = null;
        break;
      case "pointerover":
      case "pointerout":
        Lr.delete(t.pointerId);
        break;
      case "gotpointercapture":
      case "lostpointercapture":
        Dr.delete(t.pointerId);
    }
  }
  function Or(e, t, n, r, l, o) {
    return e === null || e.nativeEvent !== o ? (e = { blockedOn: t, domEventName: n, eventSystemFlags: r, nativeEvent: o, targetContainers: [l] }, t !== null && (t = Yr(t), t !== null && Fo(t)), e) : (e.eventSystemFlags |= r, t = e.targetContainers, l !== null && t.indexOf(l) === -1 && t.push(l), e);
  }
  function Gc(e, t, n, r, l) {
    switch (t) {
      case "focusin":
        return un = Or(un, e, t, n, r, l), !0;
      case "dragenter":
        return cn = Or(cn, e, t, n, r, l), !0;
      case "mouseover":
        return dn = Or(dn, e, t, n, r, l), !0;
      case "pointerover":
        var o = l.pointerId;
        return Lr.set(o, Or(Lr.get(o) || null, e, t, n, r, l)), !0;
      case "gotpointercapture":
        return o = l.pointerId, Dr.set(o, Or(Dr.get(o) || null, e, t, n, r, l)), !0;
    }
    return !1;
  }
  function Va(e) {
    var t = Dn(e.target);
    if (t !== null) {
      var n = p(t);
      if (n !== null) {
        if (t = n.tag, t === 13) {
          if (t = F(n), t !== null) {
            e.blockedOn = t, Ua(e.priority, function() {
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
  function Pl(e) {
    if (e.blockedOn !== null) return !1;
    for (var t = e.targetContainers; 0 < t.length; ) {
      var n = Vo(e.domEventName, e.eventSystemFlags, t[0], e.nativeEvent);
      if (n === null) {
        n = e.nativeEvent;
        var r = new n.constructor(n.type, n);
        qn = r, n.target.dispatchEvent(r), qn = null;
      } else return t = Yr(n), t !== null && Fo(t), e.blockedOn = n, !1;
      t.shift();
    }
    return !0;
  }
  function Ba(e, t, n) {
    Pl(e) && n.delete(t);
  }
  function Zc() {
    Uo = !1, un !== null && Pl(un) && (un = null), cn !== null && Pl(cn) && (cn = null), dn !== null && Pl(dn) && (dn = null), Lr.forEach(Ba), Dr.forEach(Ba);
  }
  function $r(e, t) {
    e.blockedOn === t && (e.blockedOn = null, Uo || (Uo = !0, h.unstable_scheduleCallback(h.unstable_NormalPriority, Zc)));
  }
  function Ir(e) {
    function t(l) {
      return $r(l, e);
    }
    if (0 < Tl.length) {
      $r(Tl[0], e);
      for (var n = 1; n < Tl.length; n++) {
        var r = Tl[n];
        r.blockedOn === e && (r.blockedOn = null);
      }
    }
    for (un !== null && $r(un, e), cn !== null && $r(cn, e), dn !== null && $r(dn, e), Lr.forEach(t), Dr.forEach(t), n = 0; n < fn.length; n++) r = fn[n], r.blockedOn === e && (r.blockedOn = null);
    for (; 0 < fn.length && (n = fn[0], n.blockedOn === null); ) Va(n), n.blockedOn === null && fn.shift();
  }
  var nr = U.ReactCurrentBatchConfig, _l = !0;
  function Xc(e, t, n, r) {
    var l = je, o = nr.transition;
    nr.transition = null;
    try {
      je = 1, Ho(e, t, n, r);
    } finally {
      je = l, nr.transition = o;
    }
  }
  function Yc(e, t, n, r) {
    var l = je, o = nr.transition;
    nr.transition = null;
    try {
      je = 4, Ho(e, t, n, r);
    } finally {
      je = l, nr.transition = o;
    }
  }
  function Ho(e, t, n, r) {
    if (_l) {
      var l = Vo(e, t, n, r);
      if (l === null) ii(e, t, r, Ml, n), Ha(e, r);
      else if (Gc(l, e, t, n, r)) r.stopPropagation();
      else if (Ha(e, r), t & 4 && -1 < Qc.indexOf(e)) {
        for (; l !== null; ) {
          var o = Yr(l);
          if (o !== null && Ia(o), o = Vo(e, t, n, r), o === null && ii(e, t, r, Ml, n), o === l) break;
          l = o;
        }
        l !== null && r.stopPropagation();
      } else ii(e, t, r, null, n);
    }
  }
  var Ml = null;
  function Vo(e, t, n, r) {
    if (Ml = null, e = At(r), e = Dn(e), e !== null) if (t = p(e), t === null) e = null;
    else if (n = t.tag, n === 13) {
      if (e = F(t), e !== null) return e;
      e = null;
    } else if (n === 3) {
      if (t.stateNode.current.memoizedState.isDehydrated) return t.tag === 3 ? t.stateNode.containerInfo : null;
      e = null;
    } else t !== e && (e = null);
    return Ml = e, null;
  }
  function Wa(e) {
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
        switch ($c()) {
          case Oo:
            return 1;
          case La:
            return 4;
          case Nl:
          case Ic:
            return 16;
          case Da:
            return 536870912;
          default:
            return 16;
        }
      default:
        return 16;
    }
  }
  var pn = null, Bo = null, Rl = null;
  function Qa() {
    if (Rl) return Rl;
    var e, t = Bo, n = t.length, r, l = "value" in pn ? pn.value : pn.textContent, o = l.length;
    for (e = 0; e < n && t[e] === l[e]; e++) ;
    var a = n - e;
    for (r = 1; r <= a && t[n - r] === l[o - r]; r++) ;
    return Rl = l.slice(e, 1 < r ? 1 - r : void 0);
  }
  function Ll(e) {
    var t = e.keyCode;
    return "charCode" in e ? (e = e.charCode, e === 0 && t === 13 && (e = 13)) : e = t, e === 10 && (e = 13), 32 <= e || e === 13 ? e : 0;
  }
  function Dl() {
    return !0;
  }
  function Ga() {
    return !1;
  }
  function gt(e) {
    function t(n, r, l, o, a) {
      this._reactName = n, this._targetInst = l, this.type = r, this.nativeEvent = o, this.target = a, this.currentTarget = null;
      for (var c in e) e.hasOwnProperty(c) && (n = e[c], this[c] = n ? n(o) : o[c]);
      return this.isDefaultPrevented = (o.defaultPrevented != null ? o.defaultPrevented : o.returnValue === !1) ? Dl : Ga, this.isPropagationStopped = Ga, this;
    }
    return I(t.prototype, { preventDefault: function() {
      this.defaultPrevented = !0;
      var n = this.nativeEvent;
      n && (n.preventDefault ? n.preventDefault() : typeof n.returnValue != "unknown" && (n.returnValue = !1), this.isDefaultPrevented = Dl);
    }, stopPropagation: function() {
      var n = this.nativeEvent;
      n && (n.stopPropagation ? n.stopPropagation() : typeof n.cancelBubble != "unknown" && (n.cancelBubble = !0), this.isPropagationStopped = Dl);
    }, persist: function() {
    }, isPersistent: Dl }), t;
  }
  var rr = { eventPhase: 0, bubbles: 0, cancelable: 0, timeStamp: function(e) {
    return e.timeStamp || Date.now();
  }, defaultPrevented: 0, isTrusted: 0 }, Wo = gt(rr), Ar = I({}, rr, { view: 0, detail: 0 }), Kc = gt(Ar), Qo, Go, Fr, Ol = I({}, Ar, { screenX: 0, screenY: 0, clientX: 0, clientY: 0, pageX: 0, pageY: 0, ctrlKey: 0, shiftKey: 0, altKey: 0, metaKey: 0, getModifierState: Xo, button: 0, buttons: 0, relatedTarget: function(e) {
    return e.relatedTarget === void 0 ? e.fromElement === e.srcElement ? e.toElement : e.fromElement : e.relatedTarget;
  }, movementX: function(e) {
    return "movementX" in e ? e.movementX : (e !== Fr && (Fr && e.type === "mousemove" ? (Qo = e.screenX - Fr.screenX, Go = e.screenY - Fr.screenY) : Go = Qo = 0, Fr = e), Qo);
  }, movementY: function(e) {
    return "movementY" in e ? e.movementY : Go;
  } }), Za = gt(Ol), qc = I({}, Ol, { dataTransfer: 0 }), Jc = gt(qc), ed = I({}, Ar, { relatedTarget: 0 }), Zo = gt(ed), td = I({}, rr, { animationName: 0, elapsedTime: 0, pseudoElement: 0 }), nd = gt(td), rd = I({}, rr, { clipboardData: function(e) {
    return "clipboardData" in e ? e.clipboardData : window.clipboardData;
  } }), ld = gt(rd), od = I({}, rr, { data: 0 }), Xa = gt(od), id = {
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
  }, ad = {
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
  }, sd = { Alt: "altKey", Control: "ctrlKey", Meta: "metaKey", Shift: "shiftKey" };
  function ud(e) {
    var t = this.nativeEvent;
    return t.getModifierState ? t.getModifierState(e) : (e = sd[e]) ? !!t[e] : !1;
  }
  function Xo() {
    return ud;
  }
  var cd = I({}, Ar, { key: function(e) {
    if (e.key) {
      var t = id[e.key] || e.key;
      if (t !== "Unidentified") return t;
    }
    return e.type === "keypress" ? (e = Ll(e), e === 13 ? "Enter" : String.fromCharCode(e)) : e.type === "keydown" || e.type === "keyup" ? ad[e.keyCode] || "Unidentified" : "";
  }, code: 0, location: 0, ctrlKey: 0, shiftKey: 0, altKey: 0, metaKey: 0, repeat: 0, locale: 0, getModifierState: Xo, charCode: function(e) {
    return e.type === "keypress" ? Ll(e) : 0;
  }, keyCode: function(e) {
    return e.type === "keydown" || e.type === "keyup" ? e.keyCode : 0;
  }, which: function(e) {
    return e.type === "keypress" ? Ll(e) : e.type === "keydown" || e.type === "keyup" ? e.keyCode : 0;
  } }), dd = gt(cd), fd = I({}, Ol, { pointerId: 0, width: 0, height: 0, pressure: 0, tangentialPressure: 0, tiltX: 0, tiltY: 0, twist: 0, pointerType: 0, isPrimary: 0 }), Ya = gt(fd), pd = I({}, Ar, { touches: 0, targetTouches: 0, changedTouches: 0, altKey: 0, metaKey: 0, ctrlKey: 0, shiftKey: 0, getModifierState: Xo }), md = gt(pd), hd = I({}, rr, { propertyName: 0, elapsedTime: 0, pseudoElement: 0 }), gd = gt(hd), vd = I({}, Ol, {
    deltaX: function(e) {
      return "deltaX" in e ? e.deltaX : "wheelDeltaX" in e ? -e.wheelDeltaX : 0;
    },
    deltaY: function(e) {
      return "deltaY" in e ? e.deltaY : "wheelDeltaY" in e ? -e.wheelDeltaY : "wheelDelta" in e ? -e.wheelDelta : 0;
    },
    deltaZ: 0,
    deltaMode: 0
  }), xd = gt(vd), yd = [9, 13, 27, 32], Yo = Z && "CompositionEvent" in window, Ur = null;
  Z && "documentMode" in document && (Ur = document.documentMode);
  var wd = Z && "TextEvent" in window && !Ur, Ka = Z && (!Yo || Ur && 8 < Ur && 11 >= Ur), qa = " ", Ja = !1;
  function es(e, t) {
    switch (e) {
      case "keyup":
        return yd.indexOf(t.keyCode) !== -1;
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
  function ts(e) {
    return e = e.detail, typeof e == "object" && "data" in e ? e.data : null;
  }
  var lr = !1;
  function kd(e, t) {
    switch (e) {
      case "compositionend":
        return ts(t);
      case "keypress":
        return t.which !== 32 ? null : (Ja = !0, qa);
      case "textInput":
        return e = t.data, e === qa && Ja ? null : e;
      default:
        return null;
    }
  }
  function bd(e, t) {
    if (lr) return e === "compositionend" || !Yo && es(e, t) ? (e = Qa(), Rl = Bo = pn = null, lr = !1, e) : null;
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
        return Ka && t.locale !== "ko" ? null : t.data;
      default:
        return null;
    }
  }
  var Sd = { color: !0, date: !0, datetime: !0, "datetime-local": !0, email: !0, month: !0, number: !0, password: !0, range: !0, search: !0, tel: !0, text: !0, time: !0, url: !0, week: !0 };
  function ns(e) {
    var t = e && e.nodeName && e.nodeName.toLowerCase();
    return t === "input" ? !!Sd[e.type] : t === "textarea";
  }
  function rs(e, t, n, r) {
    yl(r), t = Ul(t, "onChange"), 0 < t.length && (n = new Wo("onChange", "change", null, n, r), e.push({ event: n, listeners: t }));
  }
  var Hr = null, Vr = null;
  function Nd(e) {
    ks(e, 0);
  }
  function $l(e) {
    var t = ur(e);
    if (Cr(t)) return e;
  }
  function Cd(e, t) {
    if (e === "change") return t;
  }
  var ls = !1;
  if (Z) {
    var Ko;
    if (Z) {
      var qo = "oninput" in document;
      if (!qo) {
        var os = document.createElement("div");
        os.setAttribute("oninput", "return;"), qo = typeof os.oninput == "function";
      }
      Ko = qo;
    } else Ko = !1;
    ls = Ko && (!document.documentMode || 9 < document.documentMode);
  }
  function is() {
    Hr && (Hr.detachEvent("onpropertychange", as), Vr = Hr = null);
  }
  function as(e) {
    if (e.propertyName === "value" && $l(Vr)) {
      var t = [];
      rs(t, Vr, e, At(e)), Mn(Nd, t);
    }
  }
  function jd(e, t, n) {
    e === "focusin" ? (is(), Hr = t, Vr = n, Hr.attachEvent("onpropertychange", as)) : e === "focusout" && is();
  }
  function Ed(e) {
    if (e === "selectionchange" || e === "keyup" || e === "keydown") return $l(Vr);
  }
  function zd(e, t) {
    if (e === "click") return $l(t);
  }
  function Td(e, t) {
    if (e === "input" || e === "change") return $l(t);
  }
  function Pd(e, t) {
    return e === t && (e !== 0 || 1 / e === 1 / t) || e !== e && t !== t;
  }
  var Mt = typeof Object.is == "function" ? Object.is : Pd;
  function Br(e, t) {
    if (Mt(e, t)) return !0;
    if (typeof e != "object" || e === null || typeof t != "object" || t === null) return !1;
    var n = Object.keys(e), r = Object.keys(t);
    if (n.length !== r.length) return !1;
    for (r = 0; r < n.length; r++) {
      var l = n[r];
      if (!z.call(t, l) || !Mt(e[l], t[l])) return !1;
    }
    return !0;
  }
  function ss(e) {
    for (; e && e.firstChild; ) e = e.firstChild;
    return e;
  }
  function us(e, t) {
    var n = ss(e);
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
      n = ss(n);
    }
  }
  function cs(e, t) {
    return e && t ? e === t ? !0 : e && e.nodeType === 3 ? !1 : t && t.nodeType === 3 ? cs(e, t.parentNode) : "contains" in e ? e.contains(t) : e.compareDocumentPosition ? !!(e.compareDocumentPosition(t) & 16) : !1 : !1;
  }
  function ds() {
    for (var e = window, t = _n(); t instanceof e.HTMLIFrameElement; ) {
      try {
        var n = typeof t.contentWindow.location.href == "string";
      } catch {
        n = !1;
      }
      if (n) e = t.contentWindow;
      else break;
      t = _n(e.document);
    }
    return t;
  }
  function Jo(e) {
    var t = e && e.nodeName && e.nodeName.toLowerCase();
    return t && (t === "input" && (e.type === "text" || e.type === "search" || e.type === "tel" || e.type === "url" || e.type === "password") || t === "textarea" || e.contentEditable === "true");
  }
  function _d(e) {
    var t = ds(), n = e.focusedElem, r = e.selectionRange;
    if (t !== n && n && n.ownerDocument && cs(n.ownerDocument.documentElement, n)) {
      if (r !== null && Jo(n)) {
        if (t = r.start, e = r.end, e === void 0 && (e = t), "selectionStart" in n) n.selectionStart = t, n.selectionEnd = Math.min(e, n.value.length);
        else if (e = (t = n.ownerDocument || document) && t.defaultView || window, e.getSelection) {
          e = e.getSelection();
          var l = n.textContent.length, o = Math.min(r.start, l);
          r = r.end === void 0 ? o : Math.min(r.end, l), !e.extend && o > r && (l = r, r = o, o = l), l = us(n, o);
          var a = us(
            n,
            r
          );
          l && a && (e.rangeCount !== 1 || e.anchorNode !== l.node || e.anchorOffset !== l.offset || e.focusNode !== a.node || e.focusOffset !== a.offset) && (t = t.createRange(), t.setStart(l.node, l.offset), e.removeAllRanges(), o > r ? (e.addRange(t), e.extend(a.node, a.offset)) : (t.setEnd(a.node, a.offset), e.addRange(t)));
        }
      }
      for (t = [], e = n; e = e.parentNode; ) e.nodeType === 1 && t.push({ element: e, left: e.scrollLeft, top: e.scrollTop });
      for (typeof n.focus == "function" && n.focus(), n = 0; n < t.length; n++) e = t[n], e.element.scrollLeft = e.left, e.element.scrollTop = e.top;
    }
  }
  var Md = Z && "documentMode" in document && 11 >= document.documentMode, or = null, ei = null, Wr = null, ti = !1;
  function fs(e, t, n) {
    var r = n.window === n ? n.document : n.nodeType === 9 ? n : n.ownerDocument;
    ti || or == null || or !== _n(r) || (r = or, "selectionStart" in r && Jo(r) ? r = { start: r.selectionStart, end: r.selectionEnd } : (r = (r.ownerDocument && r.ownerDocument.defaultView || window).getSelection(), r = { anchorNode: r.anchorNode, anchorOffset: r.anchorOffset, focusNode: r.focusNode, focusOffset: r.focusOffset }), Wr && Br(Wr, r) || (Wr = r, r = Ul(ei, "onSelect"), 0 < r.length && (t = new Wo("onSelect", "select", null, t, n), e.push({ event: t, listeners: r }), t.target = or)));
  }
  function Il(e, t) {
    var n = {};
    return n[e.toLowerCase()] = t.toLowerCase(), n["Webkit" + e] = "webkit" + t, n["Moz" + e] = "moz" + t, n;
  }
  var ir = { animationend: Il("Animation", "AnimationEnd"), animationiteration: Il("Animation", "AnimationIteration"), animationstart: Il("Animation", "AnimationStart"), transitionend: Il("Transition", "TransitionEnd") }, ni = {}, ps = {};
  Z && (ps = document.createElement("div").style, "AnimationEvent" in window || (delete ir.animationend.animation, delete ir.animationiteration.animation, delete ir.animationstart.animation), "TransitionEvent" in window || delete ir.transitionend.transition);
  function Al(e) {
    if (ni[e]) return ni[e];
    if (!ir[e]) return e;
    var t = ir[e], n;
    for (n in t) if (t.hasOwnProperty(n) && n in ps) return ni[e] = t[n];
    return e;
  }
  var ms = Al("animationend"), hs = Al("animationiteration"), gs = Al("animationstart"), vs = Al("transitionend"), xs = /* @__PURE__ */ new Map(), ys = "abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");
  function mn(e, t) {
    xs.set(e, t), w(t, [e]);
  }
  for (var ri = 0; ri < ys.length; ri++) {
    var li = ys[ri], Rd = li.toLowerCase(), Ld = li[0].toUpperCase() + li.slice(1);
    mn(Rd, "on" + Ld);
  }
  mn(ms, "onAnimationEnd"), mn(hs, "onAnimationIteration"), mn(gs, "onAnimationStart"), mn("dblclick", "onDoubleClick"), mn("focusin", "onFocus"), mn("focusout", "onBlur"), mn(vs, "onTransitionEnd"), ne("onMouseEnter", ["mouseout", "mouseover"]), ne("onMouseLeave", ["mouseout", "mouseover"]), ne("onPointerEnter", ["pointerout", "pointerover"]), ne("onPointerLeave", ["pointerout", "pointerover"]), w("onChange", "change click focusin focusout input keydown keyup selectionchange".split(" ")), w("onSelect", "focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")), w("onBeforeInput", ["compositionend", "keypress", "textInput", "paste"]), w("onCompositionEnd", "compositionend focusout keydown keypress keyup mousedown".split(" ")), w("onCompositionStart", "compositionstart focusout keydown keypress keyup mousedown".split(" ")), w("onCompositionUpdate", "compositionupdate focusout keydown keypress keyup mousedown".split(" "));
  var Qr = "abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "), Dd = new Set("cancel close invalid load scroll toggle".split(" ").concat(Qr));
  function ws(e, t, n) {
    var r = e.type || "unknown-event";
    e.currentTarget = n, Sl(r, t, void 0, e), e.currentTarget = null;
  }
  function ks(e, t) {
    t = (t & 4) !== 0;
    for (var n = 0; n < e.length; n++) {
      var r = e[n], l = r.event;
      r = r.listeners;
      e: {
        var o = void 0;
        if (t) for (var a = r.length - 1; 0 <= a; a--) {
          var c = r[a], f = c.instance, x = c.currentTarget;
          if (c = c.listener, f !== o && l.isPropagationStopped()) break e;
          ws(l, c, x), o = f;
        }
        else for (a = 0; a < r.length; a++) {
          if (c = r[a], f = c.instance, x = c.currentTarget, c = c.listener, f !== o && l.isPropagationStopped()) break e;
          ws(l, c, x), o = f;
        }
      }
    }
    if (Ln) throw e = tr, Ln = !1, tr = null, e;
  }
  function _e(e, t) {
    var n = t[fi];
    n === void 0 && (n = t[fi] = /* @__PURE__ */ new Set());
    var r = e + "__bubble";
    n.has(r) || (bs(t, e, 2, !1), n.add(r));
  }
  function oi(e, t, n) {
    var r = 0;
    t && (r |= 4), bs(n, e, r, t);
  }
  var Fl = "_reactListening" + Math.random().toString(36).slice(2);
  function Gr(e) {
    if (!e[Fl]) {
      e[Fl] = !0, M.forEach(function(n) {
        n !== "selectionchange" && (Dd.has(n) || oi(n, !1, e), oi(n, !0, e));
      });
      var t = e.nodeType === 9 ? e : e.ownerDocument;
      t === null || t[Fl] || (t[Fl] = !0, oi("selectionchange", !1, t));
    }
  }
  function bs(e, t, n, r) {
    switch (Wa(t)) {
      case 1:
        var l = Xc;
        break;
      case 4:
        l = Yc;
        break;
      default:
        l = Ho;
    }
    n = l.bind(null, t, n, e), l = void 0, !Rn || t !== "touchstart" && t !== "touchmove" && t !== "wheel" || (l = !0), r ? l !== void 0 ? e.addEventListener(t, n, { capture: !0, passive: l }) : e.addEventListener(t, n, !0) : l !== void 0 ? e.addEventListener(t, n, { passive: l }) : e.addEventListener(t, n, !1);
  }
  function ii(e, t, n, r, l) {
    var o = r;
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
            r = o = a;
            continue e;
          }
          c = c.parentNode;
        }
      }
      r = r.return;
    }
    Mn(function() {
      var x = o, j = At(n), E = [];
      e: {
        var C = xs.get(e);
        if (C !== void 0) {
          var Q = Wo, q = e;
          switch (e) {
            case "keypress":
              if (Ll(n) === 0) break e;
            case "keydown":
            case "keyup":
              Q = dd;
              break;
            case "focusin":
              q = "focus", Q = Zo;
              break;
            case "focusout":
              q = "blur", Q = Zo;
              break;
            case "beforeblur":
            case "afterblur":
              Q = Zo;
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
              Q = Za;
              break;
            case "drag":
            case "dragend":
            case "dragenter":
            case "dragexit":
            case "dragleave":
            case "dragover":
            case "dragstart":
            case "drop":
              Q = Jc;
              break;
            case "touchcancel":
            case "touchend":
            case "touchmove":
            case "touchstart":
              Q = md;
              break;
            case ms:
            case hs:
            case gs:
              Q = nd;
              break;
            case vs:
              Q = gd;
              break;
            case "scroll":
              Q = Kc;
              break;
            case "wheel":
              Q = xd;
              break;
            case "copy":
            case "cut":
            case "paste":
              Q = ld;
              break;
            case "gotpointercapture":
            case "lostpointercapture":
            case "pointercancel":
            case "pointerdown":
            case "pointermove":
            case "pointerout":
            case "pointerover":
            case "pointerup":
              Q = Ya;
          }
          var J = (t & 4) !== 0, Fe = !J && e === "scroll", g = J ? C !== null ? C + "Capture" : null : C;
          J = [];
          for (var m = x, v; m !== null; ) {
            v = m;
            var _ = v.stateNode;
            if (v.tag === 5 && _ !== null && (v = _, g !== null && (_ = Gt(m, g), _ != null && J.push(Zr(m, _, v)))), Fe) break;
            m = m.return;
          }
          0 < J.length && (C = new Q(C, q, null, n, j), E.push({ event: C, listeners: J }));
        }
      }
      if ((t & 7) === 0) {
        e: {
          if (C = e === "mouseover" || e === "pointerover", Q = e === "mouseout" || e === "pointerout", C && n !== qn && (q = n.relatedTarget || n.fromElement) && (Dn(q) || q[Zt])) break e;
          if ((Q || C) && (C = j.window === j ? j : (C = j.ownerDocument) ? C.defaultView || C.parentWindow : window, Q ? (q = n.relatedTarget || n.toElement, Q = x, q = q ? Dn(q) : null, q !== null && (Fe = p(q), q !== Fe || q.tag !== 5 && q.tag !== 6) && (q = null)) : (Q = null, q = x), Q !== q)) {
            if (J = Za, _ = "onMouseLeave", g = "onMouseEnter", m = "mouse", (e === "pointerout" || e === "pointerover") && (J = Ya, _ = "onPointerLeave", g = "onPointerEnter", m = "pointer"), Fe = Q == null ? C : ur(Q), v = q == null ? C : ur(q), C = new J(_, m + "leave", Q, n, j), C.target = Fe, C.relatedTarget = v, _ = null, Dn(j) === x && (J = new J(g, m + "enter", q, n, j), J.target = v, J.relatedTarget = Fe, _ = J), Fe = _, Q && q) t: {
              for (J = Q, g = q, m = 0, v = J; v; v = ar(v)) m++;
              for (v = 0, _ = g; _; _ = ar(_)) v++;
              for (; 0 < m - v; ) J = ar(J), m--;
              for (; 0 < v - m; ) g = ar(g), v--;
              for (; m--; ) {
                if (J === g || g !== null && J === g.alternate) break t;
                J = ar(J), g = ar(g);
              }
              J = null;
            }
            else J = null;
            Q !== null && Ss(E, C, Q, J, !1), q !== null && Fe !== null && Ss(E, Fe, q, J, !0);
          }
        }
        e: {
          if (C = x ? ur(x) : window, Q = C.nodeName && C.nodeName.toLowerCase(), Q === "select" || Q === "input" && C.type === "file") var te = Cd;
          else if (ns(C)) if (ls) te = Td;
          else {
            te = Ed;
            var ie = jd;
          }
          else (Q = C.nodeName) && Q.toLowerCase() === "input" && (C.type === "checkbox" || C.type === "radio") && (te = zd);
          if (te && (te = te(e, x))) {
            rs(E, te, n, j);
            break e;
          }
          ie && ie(e, C, x), e === "focusout" && (ie = C._wrapperState) && ie.controlled && C.type === "number" && rn(C, "number", C.value);
        }
        switch (ie = x ? ur(x) : window, e) {
          case "focusin":
            (ns(ie) || ie.contentEditable === "true") && (or = ie, ei = x, Wr = null);
            break;
          case "focusout":
            Wr = ei = or = null;
            break;
          case "mousedown":
            ti = !0;
            break;
          case "contextmenu":
          case "mouseup":
          case "dragend":
            ti = !1, fs(E, n, j);
            break;
          case "selectionchange":
            if (Md) break;
          case "keydown":
          case "keyup":
            fs(E, n, j);
        }
        var ae;
        if (Yo) e: {
          switch (e) {
            case "compositionstart":
              var ce = "onCompositionStart";
              break e;
            case "compositionend":
              ce = "onCompositionEnd";
              break e;
            case "compositionupdate":
              ce = "onCompositionUpdate";
              break e;
          }
          ce = void 0;
        }
        else lr ? es(e, n) && (ce = "onCompositionEnd") : e === "keydown" && n.keyCode === 229 && (ce = "onCompositionStart");
        ce && (Ka && n.locale !== "ko" && (lr || ce !== "onCompositionStart" ? ce === "onCompositionEnd" && lr && (ae = Qa()) : (pn = j, Bo = "value" in pn ? pn.value : pn.textContent, lr = !0)), ie = Ul(x, ce), 0 < ie.length && (ce = new Xa(ce, e, null, n, j), E.push({ event: ce, listeners: ie }), ae ? ce.data = ae : (ae = ts(n), ae !== null && (ce.data = ae)))), (ae = wd ? kd(e, n) : bd(e, n)) && (x = Ul(x, "onBeforeInput"), 0 < x.length && (j = new Xa("onBeforeInput", "beforeinput", null, n, j), E.push({ event: j, listeners: x }), j.data = ae));
      }
      ks(E, t);
    });
  }
  function Zr(e, t, n) {
    return { instance: e, listener: t, currentTarget: n };
  }
  function Ul(e, t) {
    for (var n = t + "Capture", r = []; e !== null; ) {
      var l = e, o = l.stateNode;
      l.tag === 5 && o !== null && (l = o, o = Gt(e, n), o != null && r.unshift(Zr(e, o, l)), o = Gt(e, t), o != null && r.push(Zr(e, o, l))), e = e.return;
    }
    return r;
  }
  function ar(e) {
    if (e === null) return null;
    do
      e = e.return;
    while (e && e.tag !== 5);
    return e || null;
  }
  function Ss(e, t, n, r, l) {
    for (var o = t._reactName, a = []; n !== null && n !== r; ) {
      var c = n, f = c.alternate, x = c.stateNode;
      if (f !== null && f === r) break;
      c.tag === 5 && x !== null && (c = x, l ? (f = Gt(n, o), f != null && a.unshift(Zr(n, f, c))) : l || (f = Gt(n, o), f != null && a.push(Zr(n, f, c)))), n = n.return;
    }
    a.length !== 0 && e.push({ event: t, listeners: a });
  }
  var Od = /\r\n?/g, $d = /\u0000|\uFFFD/g;
  function Ns(e) {
    return (typeof e == "string" ? e : "" + e).replace(Od, `
`).replace($d, "");
  }
  function Hl(e, t, n) {
    if (t = Ns(t), Ns(e) !== t && n) throw Error(u(425));
  }
  function Vl() {
  }
  var ai = null, si = null;
  function ui(e, t) {
    return e === "textarea" || e === "noscript" || typeof t.children == "string" || typeof t.children == "number" || typeof t.dangerouslySetInnerHTML == "object" && t.dangerouslySetInnerHTML !== null && t.dangerouslySetInnerHTML.__html != null;
  }
  var ci = typeof setTimeout == "function" ? setTimeout : void 0, Id = typeof clearTimeout == "function" ? clearTimeout : void 0, Cs = typeof Promise == "function" ? Promise : void 0, Ad = typeof queueMicrotask == "function" ? queueMicrotask : typeof Cs < "u" ? function(e) {
    return Cs.resolve(null).then(e).catch(Fd);
  } : ci;
  function Fd(e) {
    setTimeout(function() {
      throw e;
    });
  }
  function di(e, t) {
    var n = t, r = 0;
    do {
      var l = n.nextSibling;
      if (e.removeChild(n), l && l.nodeType === 8) if (n = l.data, n === "/$") {
        if (r === 0) {
          e.removeChild(l), Ir(t);
          return;
        }
        r--;
      } else n !== "$" && n !== "$?" && n !== "$!" || r++;
      n = l;
    } while (n);
    Ir(t);
  }
  function hn(e) {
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
  var sr = Math.random().toString(36).slice(2), Vt = "__reactFiber$" + sr, Xr = "__reactProps$" + sr, Zt = "__reactContainer$" + sr, fi = "__reactEvents$" + sr, Ud = "__reactListeners$" + sr, Hd = "__reactHandles$" + sr;
  function Dn(e) {
    var t = e[Vt];
    if (t) return t;
    for (var n = e.parentNode; n; ) {
      if (t = n[Zt] || n[Vt]) {
        if (n = t.alternate, t.child !== null || n !== null && n.child !== null) for (e = js(e); e !== null; ) {
          if (n = e[Vt]) return n;
          e = js(e);
        }
        return t;
      }
      e = n, n = e.parentNode;
    }
    return null;
  }
  function Yr(e) {
    return e = e[Vt] || e[Zt], !e || e.tag !== 5 && e.tag !== 6 && e.tag !== 13 && e.tag !== 3 ? null : e;
  }
  function ur(e) {
    if (e.tag === 5 || e.tag === 6) return e.stateNode;
    throw Error(u(33));
  }
  function Bl(e) {
    return e[Xr] || null;
  }
  var pi = [], cr = -1;
  function gn(e) {
    return { current: e };
  }
  function Me(e) {
    0 > cr || (e.current = pi[cr], pi[cr] = null, cr--);
  }
  function Te(e, t) {
    cr++, pi[cr] = e.current, e.current = t;
  }
  var vn = {}, Je = gn(vn), ut = gn(!1), On = vn;
  function dr(e, t) {
    var n = e.type.contextTypes;
    if (!n) return vn;
    var r = e.stateNode;
    if (r && r.__reactInternalMemoizedUnmaskedChildContext === t) return r.__reactInternalMemoizedMaskedChildContext;
    var l = {}, o;
    for (o in n) l[o] = t[o];
    return r && (e = e.stateNode, e.__reactInternalMemoizedUnmaskedChildContext = t, e.__reactInternalMemoizedMaskedChildContext = l), l;
  }
  function ct(e) {
    return e = e.childContextTypes, e != null;
  }
  function Wl() {
    Me(ut), Me(Je);
  }
  function Es(e, t, n) {
    if (Je.current !== vn) throw Error(u(168));
    Te(Je, t), Te(ut, n);
  }
  function zs(e, t, n) {
    var r = e.stateNode;
    if (t = t.childContextTypes, typeof r.getChildContext != "function") return n;
    r = r.getChildContext();
    for (var l in r) if (!(l in t)) throw Error(u(108, pe(e) || "Unknown", l));
    return I({}, n, r);
  }
  function Ql(e) {
    return e = (e = e.stateNode) && e.__reactInternalMemoizedMergedChildContext || vn, On = Je.current, Te(Je, e), Te(ut, ut.current), !0;
  }
  function Ts(e, t, n) {
    var r = e.stateNode;
    if (!r) throw Error(u(169));
    n ? (e = zs(e, t, On), r.__reactInternalMemoizedMergedChildContext = e, Me(ut), Me(Je), Te(Je, e)) : Me(ut), Te(ut, n);
  }
  var Xt = null, Gl = !1, mi = !1;
  function Ps(e) {
    Xt === null ? Xt = [e] : Xt.push(e);
  }
  function Vd(e) {
    Gl = !0, Ps(e);
  }
  function xn() {
    if (!mi && Xt !== null) {
      mi = !0;
      var e = 0, t = je;
      try {
        var n = Xt;
        for (je = 1; e < n.length; e++) {
          var r = n[e];
          do
            r = r(!0);
          while (r !== null);
        }
        Xt = null, Gl = !1;
      } catch (l) {
        throw Xt !== null && (Xt = Xt.slice(e + 1)), Ut(Oo, xn), l;
      } finally {
        je = t, mi = !1;
      }
    }
    return null;
  }
  var fr = [], pr = 0, Zl = null, Xl = 0, bt = [], St = 0, $n = null, Yt = 1, Kt = "";
  function In(e, t) {
    fr[pr++] = Xl, fr[pr++] = Zl, Zl = e, Xl = t;
  }
  function _s(e, t, n) {
    bt[St++] = Yt, bt[St++] = Kt, bt[St++] = $n, $n = e;
    var r = Yt;
    e = Kt;
    var l = 32 - _t(r) - 1;
    r &= ~(1 << l), n += 1;
    var o = 32 - _t(t) + l;
    if (30 < o) {
      var a = l - l % 5;
      o = (r & (1 << a) - 1).toString(32), r >>= a, l -= a, Yt = 1 << 32 - _t(t) + l | n << l | r, Kt = o + e;
    } else Yt = 1 << o | n << l | r, Kt = e;
  }
  function hi(e) {
    e.return !== null && (In(e, 1), _s(e, 1, 0));
  }
  function gi(e) {
    for (; e === Zl; ) Zl = fr[--pr], fr[pr] = null, Xl = fr[--pr], fr[pr] = null;
    for (; e === $n; ) $n = bt[--St], bt[St] = null, Kt = bt[--St], bt[St] = null, Yt = bt[--St], bt[St] = null;
  }
  var vt = null, xt = null, Re = !1, Rt = null;
  function Ms(e, t) {
    var n = Et(5, null, null, 0);
    n.elementType = "DELETED", n.stateNode = t, n.return = e, t = e.deletions, t === null ? (e.deletions = [n], e.flags |= 16) : t.push(n);
  }
  function Rs(e, t) {
    switch (e.tag) {
      case 5:
        var n = e.type;
        return t = t.nodeType !== 1 || n.toLowerCase() !== t.nodeName.toLowerCase() ? null : t, t !== null ? (e.stateNode = t, vt = e, xt = hn(t.firstChild), !0) : !1;
      case 6:
        return t = e.pendingProps === "" || t.nodeType !== 3 ? null : t, t !== null ? (e.stateNode = t, vt = e, xt = null, !0) : !1;
      case 13:
        return t = t.nodeType !== 8 ? null : t, t !== null ? (n = $n !== null ? { id: Yt, overflow: Kt } : null, e.memoizedState = { dehydrated: t, treeContext: n, retryLane: 1073741824 }, n = Et(18, null, null, 0), n.stateNode = t, n.return = e, e.child = n, vt = e, xt = null, !0) : !1;
      default:
        return !1;
    }
  }
  function vi(e) {
    return (e.mode & 1) !== 0 && (e.flags & 128) === 0;
  }
  function xi(e) {
    if (Re) {
      var t = xt;
      if (t) {
        var n = t;
        if (!Rs(e, t)) {
          if (vi(e)) throw Error(u(418));
          t = hn(n.nextSibling);
          var r = vt;
          t && Rs(e, t) ? Ms(r, n) : (e.flags = e.flags & -4097 | 2, Re = !1, vt = e);
        }
      } else {
        if (vi(e)) throw Error(u(418));
        e.flags = e.flags & -4097 | 2, Re = !1, vt = e;
      }
    }
  }
  function Ls(e) {
    for (e = e.return; e !== null && e.tag !== 5 && e.tag !== 3 && e.tag !== 13; ) e = e.return;
    vt = e;
  }
  function Yl(e) {
    if (e !== vt) return !1;
    if (!Re) return Ls(e), Re = !0, !1;
    var t;
    if ((t = e.tag !== 3) && !(t = e.tag !== 5) && (t = e.type, t = t !== "head" && t !== "body" && !ui(e.type, e.memoizedProps)), t && (t = xt)) {
      if (vi(e)) throw Ds(), Error(u(418));
      for (; t; ) Ms(e, t), t = hn(t.nextSibling);
    }
    if (Ls(e), e.tag === 13) {
      if (e = e.memoizedState, e = e !== null ? e.dehydrated : null, !e) throw Error(u(317));
      e: {
        for (e = e.nextSibling, t = 0; e; ) {
          if (e.nodeType === 8) {
            var n = e.data;
            if (n === "/$") {
              if (t === 0) {
                xt = hn(e.nextSibling);
                break e;
              }
              t--;
            } else n !== "$" && n !== "$!" && n !== "$?" || t++;
          }
          e = e.nextSibling;
        }
        xt = null;
      }
    } else xt = vt ? hn(e.stateNode.nextSibling) : null;
    return !0;
  }
  function Ds() {
    for (var e = xt; e; ) e = hn(e.nextSibling);
  }
  function mr() {
    xt = vt = null, Re = !1;
  }
  function yi(e) {
    Rt === null ? Rt = [e] : Rt.push(e);
  }
  var Bd = U.ReactCurrentBatchConfig;
  function Kr(e, t, n) {
    if (e = n.ref, e !== null && typeof e != "function" && typeof e != "object") {
      if (n._owner) {
        if (n = n._owner, n) {
          if (n.tag !== 1) throw Error(u(309));
          var r = n.stateNode;
        }
        if (!r) throw Error(u(147, e));
        var l = r, o = "" + e;
        return t !== null && t.ref !== null && typeof t.ref == "function" && t.ref._stringRef === o ? t.ref : (t = function(a) {
          var c = l.refs;
          a === null ? delete c[o] : c[o] = a;
        }, t._stringRef = o, t);
      }
      if (typeof e != "string") throw Error(u(284));
      if (!n._owner) throw Error(u(290, e));
    }
    return e;
  }
  function Kl(e, t) {
    throw e = Object.prototype.toString.call(t), Error(u(31, e === "[object Object]" ? "object with keys {" + Object.keys(t).join(", ") + "}" : e));
  }
  function Os(e) {
    var t = e._init;
    return t(e._payload);
  }
  function $s(e) {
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
      return g = jn(g, m), g.index = 0, g.sibling = null, g;
    }
    function o(g, m, v) {
      return g.index = v, e ? (v = g.alternate, v !== null ? (v = v.index, v < m ? (g.flags |= 2, m) : v) : (g.flags |= 2, m)) : (g.flags |= 1048576, m);
    }
    function a(g) {
      return e && g.alternate === null && (g.flags |= 2), g;
    }
    function c(g, m, v, _) {
      return m === null || m.tag !== 6 ? (m = ca(v, g.mode, _), m.return = g, m) : (m = l(m, v), m.return = g, m);
    }
    function f(g, m, v, _) {
      var te = v.type;
      return te === P ? j(g, m, v.props.children, _, v.key) : m !== null && (m.elementType === te || typeof te == "object" && te !== null && te.$$typeof === ve && Os(te) === m.type) ? (_ = l(m, v.props), _.ref = Kr(g, m, v), _.return = g, _) : (_ = bo(v.type, v.key, v.props, null, g.mode, _), _.ref = Kr(g, m, v), _.return = g, _);
    }
    function x(g, m, v, _) {
      return m === null || m.tag !== 4 || m.stateNode.containerInfo !== v.containerInfo || m.stateNode.implementation !== v.implementation ? (m = da(v, g.mode, _), m.return = g, m) : (m = l(m, v.children || []), m.return = g, m);
    }
    function j(g, m, v, _, te) {
      return m === null || m.tag !== 7 ? (m = Qn(v, g.mode, _, te), m.return = g, m) : (m = l(m, v), m.return = g, m);
    }
    function E(g, m, v) {
      if (typeof m == "string" && m !== "" || typeof m == "number") return m = ca("" + m, g.mode, v), m.return = g, m;
      if (typeof m == "object" && m !== null) {
        switch (m.$$typeof) {
          case ye:
            return v = bo(m.type, m.key, m.props, null, g.mode, v), v.ref = Kr(g, null, m), v.return = g, v;
          case L:
            return m = da(m, g.mode, v), m.return = g, m;
          case ve:
            var _ = m._init;
            return E(g, _(m._payload), v);
        }
        if (ot(m) || A(m)) return m = Qn(m, g.mode, v, null), m.return = g, m;
        Kl(g, m);
      }
      return null;
    }
    function C(g, m, v, _) {
      var te = m !== null ? m.key : null;
      if (typeof v == "string" && v !== "" || typeof v == "number") return te !== null ? null : c(g, m, "" + v, _);
      if (typeof v == "object" && v !== null) {
        switch (v.$$typeof) {
          case ye:
            return v.key === te ? f(g, m, v, _) : null;
          case L:
            return v.key === te ? x(g, m, v, _) : null;
          case ve:
            return te = v._init, C(
              g,
              m,
              te(v._payload),
              _
            );
        }
        if (ot(v) || A(v)) return te !== null ? null : j(g, m, v, _, null);
        Kl(g, v);
      }
      return null;
    }
    function Q(g, m, v, _, te) {
      if (typeof _ == "string" && _ !== "" || typeof _ == "number") return g = g.get(v) || null, c(m, g, "" + _, te);
      if (typeof _ == "object" && _ !== null) {
        switch (_.$$typeof) {
          case ye:
            return g = g.get(_.key === null ? v : _.key) || null, f(m, g, _, te);
          case L:
            return g = g.get(_.key === null ? v : _.key) || null, x(m, g, _, te);
          case ve:
            var ie = _._init;
            return Q(g, m, v, ie(_._payload), te);
        }
        if (ot(_) || A(_)) return g = g.get(v) || null, j(m, g, _, te, null);
        Kl(m, _);
      }
      return null;
    }
    function q(g, m, v, _) {
      for (var te = null, ie = null, ae = m, ce = m = 0, Ge = null; ae !== null && ce < v.length; ce++) {
        ae.index > ce ? (Ge = ae, ae = null) : Ge = ae.sibling;
        var be = C(g, ae, v[ce], _);
        if (be === null) {
          ae === null && (ae = Ge);
          break;
        }
        e && ae && be.alternate === null && t(g, ae), m = o(be, m, ce), ie === null ? te = be : ie.sibling = be, ie = be, ae = Ge;
      }
      if (ce === v.length) return n(g, ae), Re && In(g, ce), te;
      if (ae === null) {
        for (; ce < v.length; ce++) ae = E(g, v[ce], _), ae !== null && (m = o(ae, m, ce), ie === null ? te = ae : ie.sibling = ae, ie = ae);
        return Re && In(g, ce), te;
      }
      for (ae = r(g, ae); ce < v.length; ce++) Ge = Q(ae, g, ce, v[ce], _), Ge !== null && (e && Ge.alternate !== null && ae.delete(Ge.key === null ? ce : Ge.key), m = o(Ge, m, ce), ie === null ? te = Ge : ie.sibling = Ge, ie = Ge);
      return e && ae.forEach(function(En) {
        return t(g, En);
      }), Re && In(g, ce), te;
    }
    function J(g, m, v, _) {
      var te = A(v);
      if (typeof te != "function") throw Error(u(150));
      if (v = te.call(v), v == null) throw Error(u(151));
      for (var ie = te = null, ae = m, ce = m = 0, Ge = null, be = v.next(); ae !== null && !be.done; ce++, be = v.next()) {
        ae.index > ce ? (Ge = ae, ae = null) : Ge = ae.sibling;
        var En = C(g, ae, be.value, _);
        if (En === null) {
          ae === null && (ae = Ge);
          break;
        }
        e && ae && En.alternate === null && t(g, ae), m = o(En, m, ce), ie === null ? te = En : ie.sibling = En, ie = En, ae = Ge;
      }
      if (be.done) return n(
        g,
        ae
      ), Re && In(g, ce), te;
      if (ae === null) {
        for (; !be.done; ce++, be = v.next()) be = E(g, be.value, _), be !== null && (m = o(be, m, ce), ie === null ? te = be : ie.sibling = be, ie = be);
        return Re && In(g, ce), te;
      }
      for (ae = r(g, ae); !be.done; ce++, be = v.next()) be = Q(ae, g, ce, be.value, _), be !== null && (e && be.alternate !== null && ae.delete(be.key === null ? ce : be.key), m = o(be, m, ce), ie === null ? te = be : ie.sibling = be, ie = be);
      return e && ae.forEach(function(Nf) {
        return t(g, Nf);
      }), Re && In(g, ce), te;
    }
    function Fe(g, m, v, _) {
      if (typeof v == "object" && v !== null && v.type === P && v.key === null && (v = v.props.children), typeof v == "object" && v !== null) {
        switch (v.$$typeof) {
          case ye:
            e: {
              for (var te = v.key, ie = m; ie !== null; ) {
                if (ie.key === te) {
                  if (te = v.type, te === P) {
                    if (ie.tag === 7) {
                      n(g, ie.sibling), m = l(ie, v.props.children), m.return = g, g = m;
                      break e;
                    }
                  } else if (ie.elementType === te || typeof te == "object" && te !== null && te.$$typeof === ve && Os(te) === ie.type) {
                    n(g, ie.sibling), m = l(ie, v.props), m.ref = Kr(g, ie, v), m.return = g, g = m;
                    break e;
                  }
                  n(g, ie);
                  break;
                } else t(g, ie);
                ie = ie.sibling;
              }
              v.type === P ? (m = Qn(v.props.children, g.mode, _, v.key), m.return = g, g = m) : (_ = bo(v.type, v.key, v.props, null, g.mode, _), _.ref = Kr(g, m, v), _.return = g, g = _);
            }
            return a(g);
          case L:
            e: {
              for (ie = v.key; m !== null; ) {
                if (m.key === ie) if (m.tag === 4 && m.stateNode.containerInfo === v.containerInfo && m.stateNode.implementation === v.implementation) {
                  n(g, m.sibling), m = l(m, v.children || []), m.return = g, g = m;
                  break e;
                } else {
                  n(g, m);
                  break;
                }
                else t(g, m);
                m = m.sibling;
              }
              m = da(v, g.mode, _), m.return = g, g = m;
            }
            return a(g);
          case ve:
            return ie = v._init, Fe(g, m, ie(v._payload), _);
        }
        if (ot(v)) return q(g, m, v, _);
        if (A(v)) return J(g, m, v, _);
        Kl(g, v);
      }
      return typeof v == "string" && v !== "" || typeof v == "number" ? (v = "" + v, m !== null && m.tag === 6 ? (n(g, m.sibling), m = l(m, v), m.return = g, g = m) : (n(g, m), m = ca(v, g.mode, _), m.return = g, g = m), a(g)) : n(g, m);
    }
    return Fe;
  }
  var hr = $s(!0), Is = $s(!1), ql = gn(null), Jl = null, gr = null, wi = null;
  function ki() {
    wi = gr = Jl = null;
  }
  function bi(e) {
    var t = ql.current;
    Me(ql), e._currentValue = t;
  }
  function Si(e, t, n) {
    for (; e !== null; ) {
      var r = e.alternate;
      if ((e.childLanes & t) !== t ? (e.childLanes |= t, r !== null && (r.childLanes |= t)) : r !== null && (r.childLanes & t) !== t && (r.childLanes |= t), e === n) break;
      e = e.return;
    }
  }
  function vr(e, t) {
    Jl = e, wi = gr = null, e = e.dependencies, e !== null && e.firstContext !== null && ((e.lanes & t) !== 0 && (dt = !0), e.firstContext = null);
  }
  function Nt(e) {
    var t = e._currentValue;
    if (wi !== e) if (e = { context: e, memoizedValue: t, next: null }, gr === null) {
      if (Jl === null) throw Error(u(308));
      gr = e, Jl.dependencies = { lanes: 0, firstContext: e };
    } else gr = gr.next = e;
    return t;
  }
  var An = null;
  function Ni(e) {
    An === null ? An = [e] : An.push(e);
  }
  function As(e, t, n, r) {
    var l = t.interleaved;
    return l === null ? (n.next = n, Ni(t)) : (n.next = l.next, l.next = n), t.interleaved = n, qt(e, r);
  }
  function qt(e, t) {
    e.lanes |= t;
    var n = e.alternate;
    for (n !== null && (n.lanes |= t), n = e, e = e.return; e !== null; ) e.childLanes |= t, n = e.alternate, n !== null && (n.childLanes |= t), n = e, e = e.return;
    return n.tag === 3 ? n.stateNode : null;
  }
  var yn = !1;
  function Ci(e) {
    e.updateQueue = { baseState: e.memoizedState, firstBaseUpdate: null, lastBaseUpdate: null, shared: { pending: null, interleaved: null, lanes: 0 }, effects: null };
  }
  function Fs(e, t) {
    e = e.updateQueue, t.updateQueue === e && (t.updateQueue = { baseState: e.baseState, firstBaseUpdate: e.firstBaseUpdate, lastBaseUpdate: e.lastBaseUpdate, shared: e.shared, effects: e.effects });
  }
  function Jt(e, t) {
    return { eventTime: e, lane: t, tag: 0, payload: null, callback: null, next: null };
  }
  function wn(e, t, n) {
    var r = e.updateQueue;
    if (r === null) return null;
    if (r = r.shared, (ke & 2) !== 0) {
      var l = r.pending;
      return l === null ? t.next = t : (t.next = l.next, l.next = t), r.pending = t, qt(e, n);
    }
    return l = r.interleaved, l === null ? (t.next = t, Ni(r)) : (t.next = l.next, l.next = t), r.interleaved = t, qt(e, n);
  }
  function eo(e, t, n) {
    if (t = t.updateQueue, t !== null && (t = t.shared, (n & 4194240) !== 0)) {
      var r = t.lanes;
      r &= e.pendingLanes, n |= r, t.lanes = n, Ao(e, n);
    }
  }
  function Us(e, t) {
    var n = e.updateQueue, r = e.alternate;
    if (r !== null && (r = r.updateQueue, n === r)) {
      var l = null, o = null;
      if (n = n.firstBaseUpdate, n !== null) {
        do {
          var a = { eventTime: n.eventTime, lane: n.lane, tag: n.tag, payload: n.payload, callback: n.callback, next: null };
          o === null ? l = o = a : o = o.next = a, n = n.next;
        } while (n !== null);
        o === null ? l = o = t : o = o.next = t;
      } else l = o = t;
      n = { baseState: r.baseState, firstBaseUpdate: l, lastBaseUpdate: o, shared: r.shared, effects: r.effects }, e.updateQueue = n;
      return;
    }
    e = n.lastBaseUpdate, e === null ? n.firstBaseUpdate = t : e.next = t, n.lastBaseUpdate = t;
  }
  function to(e, t, n, r) {
    var l = e.updateQueue;
    yn = !1;
    var o = l.firstBaseUpdate, a = l.lastBaseUpdate, c = l.shared.pending;
    if (c !== null) {
      l.shared.pending = null;
      var f = c, x = f.next;
      f.next = null, a === null ? o = x : a.next = x, a = f;
      var j = e.alternate;
      j !== null && (j = j.updateQueue, c = j.lastBaseUpdate, c !== a && (c === null ? j.firstBaseUpdate = x : c.next = x, j.lastBaseUpdate = f));
    }
    if (o !== null) {
      var E = l.baseState;
      a = 0, j = x = f = null, c = o;
      do {
        var C = c.lane, Q = c.eventTime;
        if ((r & C) === C) {
          j !== null && (j = j.next = {
            eventTime: Q,
            lane: 0,
            tag: c.tag,
            payload: c.payload,
            callback: c.callback,
            next: null
          });
          e: {
            var q = e, J = c;
            switch (C = t, Q = n, J.tag) {
              case 1:
                if (q = J.payload, typeof q == "function") {
                  E = q.call(Q, E, C);
                  break e;
                }
                E = q;
                break e;
              case 3:
                q.flags = q.flags & -65537 | 128;
              case 0:
                if (q = J.payload, C = typeof q == "function" ? q.call(Q, E, C) : q, C == null) break e;
                E = I({}, E, C);
                break e;
              case 2:
                yn = !0;
            }
          }
          c.callback !== null && c.lane !== 0 && (e.flags |= 64, C = l.effects, C === null ? l.effects = [c] : C.push(c));
        } else Q = { eventTime: Q, lane: C, tag: c.tag, payload: c.payload, callback: c.callback, next: null }, j === null ? (x = j = Q, f = E) : j = j.next = Q, a |= C;
        if (c = c.next, c === null) {
          if (c = l.shared.pending, c === null) break;
          C = c, c = C.next, C.next = null, l.lastBaseUpdate = C, l.shared.pending = null;
        }
      } while (!0);
      if (j === null && (f = E), l.baseState = f, l.firstBaseUpdate = x, l.lastBaseUpdate = j, t = l.shared.interleaved, t !== null) {
        l = t;
        do
          a |= l.lane, l = l.next;
        while (l !== t);
      } else o === null && (l.shared.lanes = 0);
      Hn |= a, e.lanes = a, e.memoizedState = E;
    }
  }
  function Hs(e, t, n) {
    if (e = t.effects, t.effects = null, e !== null) for (t = 0; t < e.length; t++) {
      var r = e[t], l = r.callback;
      if (l !== null) {
        if (r.callback = null, r = n, typeof l != "function") throw Error(u(191, l));
        l.call(r);
      }
    }
  }
  var qr = {}, Bt = gn(qr), Jr = gn(qr), el = gn(qr);
  function Fn(e) {
    if (e === qr) throw Error(u(174));
    return e;
  }
  function ji(e, t) {
    switch (Te(el, t), Te(Jr, e), Te(Bt, qr), e = t.nodeType, e) {
      case 9:
      case 11:
        t = (t = t.documentElement) ? t.namespaceURI : It(null, "");
        break;
      default:
        e = e === 8 ? t.parentNode : t, t = e.namespaceURI || null, e = e.tagName, t = It(t, e);
    }
    Me(Bt), Te(Bt, t);
  }
  function xr() {
    Me(Bt), Me(Jr), Me(el);
  }
  function Vs(e) {
    Fn(el.current);
    var t = Fn(Bt.current), n = It(t, e.type);
    t !== n && (Te(Jr, e), Te(Bt, n));
  }
  function Ei(e) {
    Jr.current === e && (Me(Bt), Me(Jr));
  }
  var Le = gn(0);
  function no(e) {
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
  var zi = [];
  function Ti() {
    for (var e = 0; e < zi.length; e++) zi[e]._workInProgressVersionPrimary = null;
    zi.length = 0;
  }
  var ro = U.ReactCurrentDispatcher, Pi = U.ReactCurrentBatchConfig, Un = 0, De = null, He = null, We = null, lo = !1, tl = !1, nl = 0, Wd = 0;
  function et() {
    throw Error(u(321));
  }
  function _i(e, t) {
    if (t === null) return !1;
    for (var n = 0; n < t.length && n < e.length; n++) if (!Mt(e[n], t[n])) return !1;
    return !0;
  }
  function Mi(e, t, n, r, l, o) {
    if (Un = o, De = t, t.memoizedState = null, t.updateQueue = null, t.lanes = 0, ro.current = e === null || e.memoizedState === null ? Xd : Yd, e = n(r, l), tl) {
      o = 0;
      do {
        if (tl = !1, nl = 0, 25 <= o) throw Error(u(301));
        o += 1, We = He = null, t.updateQueue = null, ro.current = Kd, e = n(r, l);
      } while (tl);
    }
    if (ro.current = ao, t = He !== null && He.next !== null, Un = 0, We = He = De = null, lo = !1, t) throw Error(u(300));
    return e;
  }
  function Ri() {
    var e = nl !== 0;
    return nl = 0, e;
  }
  function Wt() {
    var e = { memoizedState: null, baseState: null, baseQueue: null, queue: null, next: null };
    return We === null ? De.memoizedState = We = e : We = We.next = e, We;
  }
  function Ct() {
    if (He === null) {
      var e = De.alternate;
      e = e !== null ? e.memoizedState : null;
    } else e = He.next;
    var t = We === null ? De.memoizedState : We.next;
    if (t !== null) We = t, He = e;
    else {
      if (e === null) throw Error(u(310));
      He = e, e = { memoizedState: He.memoizedState, baseState: He.baseState, baseQueue: He.baseQueue, queue: He.queue, next: null }, We === null ? De.memoizedState = We = e : We = We.next = e;
    }
    return We;
  }
  function rl(e, t) {
    return typeof t == "function" ? t(e) : t;
  }
  function Li(e) {
    var t = Ct(), n = t.queue;
    if (n === null) throw Error(u(311));
    n.lastRenderedReducer = e;
    var r = He, l = r.baseQueue, o = n.pending;
    if (o !== null) {
      if (l !== null) {
        var a = l.next;
        l.next = o.next, o.next = a;
      }
      r.baseQueue = l = o, n.pending = null;
    }
    if (l !== null) {
      o = l.next, r = r.baseState;
      var c = a = null, f = null, x = o;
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
      } while (x !== null && x !== o);
      f === null ? a = r : f.next = c, Mt(r, t.memoizedState) || (dt = !0), t.memoizedState = r, t.baseState = a, t.baseQueue = f, n.lastRenderedState = r;
    }
    if (e = n.interleaved, e !== null) {
      l = e;
      do
        o = l.lane, De.lanes |= o, Hn |= o, l = l.next;
      while (l !== e);
    } else l === null && (n.lanes = 0);
    return [t.memoizedState, n.dispatch];
  }
  function Di(e) {
    var t = Ct(), n = t.queue;
    if (n === null) throw Error(u(311));
    n.lastRenderedReducer = e;
    var r = n.dispatch, l = n.pending, o = t.memoizedState;
    if (l !== null) {
      n.pending = null;
      var a = l = l.next;
      do
        o = e(o, a.action), a = a.next;
      while (a !== l);
      Mt(o, t.memoizedState) || (dt = !0), t.memoizedState = o, t.baseQueue === null && (t.baseState = o), n.lastRenderedState = o;
    }
    return [o, r];
  }
  function Bs() {
  }
  function Ws(e, t) {
    var n = De, r = Ct(), l = t(), o = !Mt(r.memoizedState, l);
    if (o && (r.memoizedState = l, dt = !0), r = r.queue, Oi(Zs.bind(null, n, r, e), [e]), r.getSnapshot !== t || o || We !== null && We.memoizedState.tag & 1) {
      if (n.flags |= 2048, ll(9, Gs.bind(null, n, r, l, t), void 0, null), Qe === null) throw Error(u(349));
      (Un & 30) !== 0 || Qs(n, t, l);
    }
    return l;
  }
  function Qs(e, t, n) {
    e.flags |= 16384, e = { getSnapshot: t, value: n }, t = De.updateQueue, t === null ? (t = { lastEffect: null, stores: null }, De.updateQueue = t, t.stores = [e]) : (n = t.stores, n === null ? t.stores = [e] : n.push(e));
  }
  function Gs(e, t, n, r) {
    t.value = n, t.getSnapshot = r, Xs(t) && Ys(e);
  }
  function Zs(e, t, n) {
    return n(function() {
      Xs(t) && Ys(e);
    });
  }
  function Xs(e) {
    var t = e.getSnapshot;
    e = e.value;
    try {
      var n = t();
      return !Mt(e, n);
    } catch {
      return !0;
    }
  }
  function Ys(e) {
    var t = qt(e, 1);
    t !== null && $t(t, e, 1, -1);
  }
  function Ks(e) {
    var t = Wt();
    return typeof e == "function" && (e = e()), t.memoizedState = t.baseState = e, e = { pending: null, interleaved: null, lanes: 0, dispatch: null, lastRenderedReducer: rl, lastRenderedState: e }, t.queue = e, e = e.dispatch = Zd.bind(null, De, e), [t.memoizedState, e];
  }
  function ll(e, t, n, r) {
    return e = { tag: e, create: t, destroy: n, deps: r, next: null }, t = De.updateQueue, t === null ? (t = { lastEffect: null, stores: null }, De.updateQueue = t, t.lastEffect = e.next = e) : (n = t.lastEffect, n === null ? t.lastEffect = e.next = e : (r = n.next, n.next = e, e.next = r, t.lastEffect = e)), e;
  }
  function qs() {
    return Ct().memoizedState;
  }
  function oo(e, t, n, r) {
    var l = Wt();
    De.flags |= e, l.memoizedState = ll(1 | t, n, void 0, r === void 0 ? null : r);
  }
  function io(e, t, n, r) {
    var l = Ct();
    r = r === void 0 ? null : r;
    var o = void 0;
    if (He !== null) {
      var a = He.memoizedState;
      if (o = a.destroy, r !== null && _i(r, a.deps)) {
        l.memoizedState = ll(t, n, o, r);
        return;
      }
    }
    De.flags |= e, l.memoizedState = ll(1 | t, n, o, r);
  }
  function Js(e, t) {
    return oo(8390656, 8, e, t);
  }
  function Oi(e, t) {
    return io(2048, 8, e, t);
  }
  function eu(e, t) {
    return io(4, 2, e, t);
  }
  function tu(e, t) {
    return io(4, 4, e, t);
  }
  function nu(e, t) {
    if (typeof t == "function") return e = e(), t(e), function() {
      t(null);
    };
    if (t != null) return e = e(), t.current = e, function() {
      t.current = null;
    };
  }
  function ru(e, t, n) {
    return n = n != null ? n.concat([e]) : null, io(4, 4, nu.bind(null, t, e), n);
  }
  function $i() {
  }
  function lu(e, t) {
    var n = Ct();
    t = t === void 0 ? null : t;
    var r = n.memoizedState;
    return r !== null && t !== null && _i(t, r[1]) ? r[0] : (n.memoizedState = [e, t], e);
  }
  function ou(e, t) {
    var n = Ct();
    t = t === void 0 ? null : t;
    var r = n.memoizedState;
    return r !== null && t !== null && _i(t, r[1]) ? r[0] : (e = e(), n.memoizedState = [e, t], e);
  }
  function iu(e, t, n) {
    return (Un & 21) === 0 ? (e.baseState && (e.baseState = !1, dt = !0), e.memoizedState = n) : (Mt(n, t) || (n = Oa(), De.lanes |= n, Hn |= n, e.baseState = !0), t);
  }
  function Qd(e, t) {
    var n = je;
    je = n !== 0 && 4 > n ? n : 4, e(!0);
    var r = Pi.transition;
    Pi.transition = {};
    try {
      e(!1), t();
    } finally {
      je = n, Pi.transition = r;
    }
  }
  function au() {
    return Ct().memoizedState;
  }
  function Gd(e, t, n) {
    var r = Nn(e);
    if (n = { lane: r, action: n, hasEagerState: !1, eagerState: null, next: null }, su(e)) uu(t, n);
    else if (n = As(e, t, n, r), n !== null) {
      var l = st();
      $t(n, e, r, l), cu(n, t, r);
    }
  }
  function Zd(e, t, n) {
    var r = Nn(e), l = { lane: r, action: n, hasEagerState: !1, eagerState: null, next: null };
    if (su(e)) uu(t, l);
    else {
      var o = e.alternate;
      if (e.lanes === 0 && (o === null || o.lanes === 0) && (o = t.lastRenderedReducer, o !== null)) try {
        var a = t.lastRenderedState, c = o(a, n);
        if (l.hasEagerState = !0, l.eagerState = c, Mt(c, a)) {
          var f = t.interleaved;
          f === null ? (l.next = l, Ni(t)) : (l.next = f.next, f.next = l), t.interleaved = l;
          return;
        }
      } catch {
      } finally {
      }
      n = As(e, t, l, r), n !== null && (l = st(), $t(n, e, r, l), cu(n, t, r));
    }
  }
  function su(e) {
    var t = e.alternate;
    return e === De || t !== null && t === De;
  }
  function uu(e, t) {
    tl = lo = !0;
    var n = e.pending;
    n === null ? t.next = t : (t.next = n.next, n.next = t), e.pending = t;
  }
  function cu(e, t, n) {
    if ((n & 4194240) !== 0) {
      var r = t.lanes;
      r &= e.pendingLanes, n |= r, t.lanes = n, Ao(e, n);
    }
  }
  var ao = { readContext: Nt, useCallback: et, useContext: et, useEffect: et, useImperativeHandle: et, useInsertionEffect: et, useLayoutEffect: et, useMemo: et, useReducer: et, useRef: et, useState: et, useDebugValue: et, useDeferredValue: et, useTransition: et, useMutableSource: et, useSyncExternalStore: et, useId: et, unstable_isNewReconciler: !1 }, Xd = { readContext: Nt, useCallback: function(e, t) {
    return Wt().memoizedState = [e, t === void 0 ? null : t], e;
  }, useContext: Nt, useEffect: Js, useImperativeHandle: function(e, t, n) {
    return n = n != null ? n.concat([e]) : null, oo(
      4194308,
      4,
      nu.bind(null, t, e),
      n
    );
  }, useLayoutEffect: function(e, t) {
    return oo(4194308, 4, e, t);
  }, useInsertionEffect: function(e, t) {
    return oo(4, 2, e, t);
  }, useMemo: function(e, t) {
    var n = Wt();
    return t = t === void 0 ? null : t, e = e(), n.memoizedState = [e, t], e;
  }, useReducer: function(e, t, n) {
    var r = Wt();
    return t = n !== void 0 ? n(t) : t, r.memoizedState = r.baseState = t, e = { pending: null, interleaved: null, lanes: 0, dispatch: null, lastRenderedReducer: e, lastRenderedState: t }, r.queue = e, e = e.dispatch = Gd.bind(null, De, e), [r.memoizedState, e];
  }, useRef: function(e) {
    var t = Wt();
    return e = { current: e }, t.memoizedState = e;
  }, useState: Ks, useDebugValue: $i, useDeferredValue: function(e) {
    return Wt().memoizedState = e;
  }, useTransition: function() {
    var e = Ks(!1), t = e[0];
    return e = Qd.bind(null, e[1]), Wt().memoizedState = e, [t, e];
  }, useMutableSource: function() {
  }, useSyncExternalStore: function(e, t, n) {
    var r = De, l = Wt();
    if (Re) {
      if (n === void 0) throw Error(u(407));
      n = n();
    } else {
      if (n = t(), Qe === null) throw Error(u(349));
      (Un & 30) !== 0 || Qs(r, t, n);
    }
    l.memoizedState = n;
    var o = { value: n, getSnapshot: t };
    return l.queue = o, Js(Zs.bind(
      null,
      r,
      o,
      e
    ), [e]), r.flags |= 2048, ll(9, Gs.bind(null, r, o, n, t), void 0, null), n;
  }, useId: function() {
    var e = Wt(), t = Qe.identifierPrefix;
    if (Re) {
      var n = Kt, r = Yt;
      n = (r & ~(1 << 32 - _t(r) - 1)).toString(32) + n, t = ":" + t + "R" + n, n = nl++, 0 < n && (t += "H" + n.toString(32)), t += ":";
    } else n = Wd++, t = ":" + t + "r" + n.toString(32) + ":";
    return e.memoizedState = t;
  }, unstable_isNewReconciler: !1 }, Yd = {
    readContext: Nt,
    useCallback: lu,
    useContext: Nt,
    useEffect: Oi,
    useImperativeHandle: ru,
    useInsertionEffect: eu,
    useLayoutEffect: tu,
    useMemo: ou,
    useReducer: Li,
    useRef: qs,
    useState: function() {
      return Li(rl);
    },
    useDebugValue: $i,
    useDeferredValue: function(e) {
      var t = Ct();
      return iu(t, He.memoizedState, e);
    },
    useTransition: function() {
      var e = Li(rl)[0], t = Ct().memoizedState;
      return [e, t];
    },
    useMutableSource: Bs,
    useSyncExternalStore: Ws,
    useId: au,
    unstable_isNewReconciler: !1
  }, Kd = { readContext: Nt, useCallback: lu, useContext: Nt, useEffect: Oi, useImperativeHandle: ru, useInsertionEffect: eu, useLayoutEffect: tu, useMemo: ou, useReducer: Di, useRef: qs, useState: function() {
    return Di(rl);
  }, useDebugValue: $i, useDeferredValue: function(e) {
    var t = Ct();
    return He === null ? t.memoizedState = e : iu(t, He.memoizedState, e);
  }, useTransition: function() {
    var e = Di(rl)[0], t = Ct().memoizedState;
    return [e, t];
  }, useMutableSource: Bs, useSyncExternalStore: Ws, useId: au, unstable_isNewReconciler: !1 };
  function Lt(e, t) {
    if (e && e.defaultProps) {
      t = I({}, t), e = e.defaultProps;
      for (var n in e) t[n] === void 0 && (t[n] = e[n]);
      return t;
    }
    return t;
  }
  function Ii(e, t, n, r) {
    t = e.memoizedState, n = n(r, t), n = n == null ? t : I({}, t, n), e.memoizedState = n, e.lanes === 0 && (e.updateQueue.baseState = n);
  }
  var so = { isMounted: function(e) {
    return (e = e._reactInternals) ? p(e) === e : !1;
  }, enqueueSetState: function(e, t, n) {
    e = e._reactInternals;
    var r = st(), l = Nn(e), o = Jt(r, l);
    o.payload = t, n != null && (o.callback = n), t = wn(e, o, l), t !== null && ($t(t, e, l, r), eo(t, e, l));
  }, enqueueReplaceState: function(e, t, n) {
    e = e._reactInternals;
    var r = st(), l = Nn(e), o = Jt(r, l);
    o.tag = 1, o.payload = t, n != null && (o.callback = n), t = wn(e, o, l), t !== null && ($t(t, e, l, r), eo(t, e, l));
  }, enqueueForceUpdate: function(e, t) {
    e = e._reactInternals;
    var n = st(), r = Nn(e), l = Jt(n, r);
    l.tag = 2, t != null && (l.callback = t), t = wn(e, l, r), t !== null && ($t(t, e, r, n), eo(t, e, r));
  } };
  function du(e, t, n, r, l, o, a) {
    return e = e.stateNode, typeof e.shouldComponentUpdate == "function" ? e.shouldComponentUpdate(r, o, a) : t.prototype && t.prototype.isPureReactComponent ? !Br(n, r) || !Br(l, o) : !0;
  }
  function fu(e, t, n) {
    var r = !1, l = vn, o = t.contextType;
    return typeof o == "object" && o !== null ? o = Nt(o) : (l = ct(t) ? On : Je.current, r = t.contextTypes, o = (r = r != null) ? dr(e, l) : vn), t = new t(n, o), e.memoizedState = t.state !== null && t.state !== void 0 ? t.state : null, t.updater = so, e.stateNode = t, t._reactInternals = e, r && (e = e.stateNode, e.__reactInternalMemoizedUnmaskedChildContext = l, e.__reactInternalMemoizedMaskedChildContext = o), t;
  }
  function pu(e, t, n, r) {
    e = t.state, typeof t.componentWillReceiveProps == "function" && t.componentWillReceiveProps(n, r), typeof t.UNSAFE_componentWillReceiveProps == "function" && t.UNSAFE_componentWillReceiveProps(n, r), t.state !== e && so.enqueueReplaceState(t, t.state, null);
  }
  function Ai(e, t, n, r) {
    var l = e.stateNode;
    l.props = n, l.state = e.memoizedState, l.refs = {}, Ci(e);
    var o = t.contextType;
    typeof o == "object" && o !== null ? l.context = Nt(o) : (o = ct(t) ? On : Je.current, l.context = dr(e, o)), l.state = e.memoizedState, o = t.getDerivedStateFromProps, typeof o == "function" && (Ii(e, t, o, n), l.state = e.memoizedState), typeof t.getDerivedStateFromProps == "function" || typeof l.getSnapshotBeforeUpdate == "function" || typeof l.UNSAFE_componentWillMount != "function" && typeof l.componentWillMount != "function" || (t = l.state, typeof l.componentWillMount == "function" && l.componentWillMount(), typeof l.UNSAFE_componentWillMount == "function" && l.UNSAFE_componentWillMount(), t !== l.state && so.enqueueReplaceState(l, l.state, null), to(e, n, l, r), l.state = e.memoizedState), typeof l.componentDidMount == "function" && (e.flags |= 4194308);
  }
  function yr(e, t) {
    try {
      var n = "", r = t;
      do
        n += D(r), r = r.return;
      while (r);
      var l = n;
    } catch (o) {
      l = `
Error generating stack: ` + o.message + `
` + o.stack;
    }
    return { value: e, source: t, stack: l, digest: null };
  }
  function Fi(e, t, n) {
    return { value: e, source: null, stack: n ?? null, digest: t ?? null };
  }
  function Ui(e, t) {
    try {
      console.error(t.value);
    } catch (n) {
      setTimeout(function() {
        throw n;
      });
    }
  }
  var qd = typeof WeakMap == "function" ? WeakMap : Map;
  function mu(e, t, n) {
    n = Jt(-1, n), n.tag = 3, n.payload = { element: null };
    var r = t.value;
    return n.callback = function() {
      go || (go = !0, na = r), Ui(e, t);
    }, n;
  }
  function hu(e, t, n) {
    n = Jt(-1, n), n.tag = 3;
    var r = e.type.getDerivedStateFromError;
    if (typeof r == "function") {
      var l = t.value;
      n.payload = function() {
        return r(l);
      }, n.callback = function() {
        Ui(e, t);
      };
    }
    var o = e.stateNode;
    return o !== null && typeof o.componentDidCatch == "function" && (n.callback = function() {
      Ui(e, t), typeof r != "function" && (bn === null ? bn = /* @__PURE__ */ new Set([this]) : bn.add(this));
      var a = t.stack;
      this.componentDidCatch(t.value, { componentStack: a !== null ? a : "" });
    }), n;
  }
  function gu(e, t, n) {
    var r = e.pingCache;
    if (r === null) {
      r = e.pingCache = new qd();
      var l = /* @__PURE__ */ new Set();
      r.set(t, l);
    } else l = r.get(t), l === void 0 && (l = /* @__PURE__ */ new Set(), r.set(t, l));
    l.has(n) || (l.add(n), e = pf.bind(null, e, t, n), t.then(e, e));
  }
  function vu(e) {
    do {
      var t;
      if ((t = e.tag === 13) && (t = e.memoizedState, t = t !== null ? t.dehydrated !== null : !0), t) return e;
      e = e.return;
    } while (e !== null);
    return null;
  }
  function xu(e, t, n, r, l) {
    return (e.mode & 1) === 0 ? (e === t ? e.flags |= 65536 : (e.flags |= 128, n.flags |= 131072, n.flags &= -52805, n.tag === 1 && (n.alternate === null ? n.tag = 17 : (t = Jt(-1, 1), t.tag = 2, wn(n, t, 1))), n.lanes |= 1), e) : (e.flags |= 65536, e.lanes = l, e);
  }
  var Jd = U.ReactCurrentOwner, dt = !1;
  function at(e, t, n, r) {
    t.child = e === null ? Is(t, null, n, r) : hr(t, e.child, n, r);
  }
  function yu(e, t, n, r, l) {
    n = n.render;
    var o = t.ref;
    return vr(t, l), r = Mi(e, t, n, r, o, l), n = Ri(), e !== null && !dt ? (t.updateQueue = e.updateQueue, t.flags &= -2053, e.lanes &= ~l, en(e, t, l)) : (Re && n && hi(t), t.flags |= 1, at(e, t, r, l), t.child);
  }
  function wu(e, t, n, r, l) {
    if (e === null) {
      var o = n.type;
      return typeof o == "function" && !ua(o) && o.defaultProps === void 0 && n.compare === null && n.defaultProps === void 0 ? (t.tag = 15, t.type = o, ku(e, t, o, r, l)) : (e = bo(n.type, null, r, t, t.mode, l), e.ref = t.ref, e.return = t, t.child = e);
    }
    if (o = e.child, (e.lanes & l) === 0) {
      var a = o.memoizedProps;
      if (n = n.compare, n = n !== null ? n : Br, n(a, r) && e.ref === t.ref) return en(e, t, l);
    }
    return t.flags |= 1, e = jn(o, r), e.ref = t.ref, e.return = t, t.child = e;
  }
  function ku(e, t, n, r, l) {
    if (e !== null) {
      var o = e.memoizedProps;
      if (Br(o, r) && e.ref === t.ref) if (dt = !1, t.pendingProps = r = o, (e.lanes & l) !== 0) (e.flags & 131072) !== 0 && (dt = !0);
      else return t.lanes = e.lanes, en(e, t, l);
    }
    return Hi(e, t, n, r, l);
  }
  function bu(e, t, n) {
    var r = t.pendingProps, l = r.children, o = e !== null ? e.memoizedState : null;
    if (r.mode === "hidden") if ((t.mode & 1) === 0) t.memoizedState = { baseLanes: 0, cachePool: null, transitions: null }, Te(kr, yt), yt |= n;
    else {
      if ((n & 1073741824) === 0) return e = o !== null ? o.baseLanes | n : n, t.lanes = t.childLanes = 1073741824, t.memoizedState = { baseLanes: e, cachePool: null, transitions: null }, t.updateQueue = null, Te(kr, yt), yt |= e, null;
      t.memoizedState = { baseLanes: 0, cachePool: null, transitions: null }, r = o !== null ? o.baseLanes : n, Te(kr, yt), yt |= r;
    }
    else o !== null ? (r = o.baseLanes | n, t.memoizedState = null) : r = n, Te(kr, yt), yt |= r;
    return at(e, t, l, n), t.child;
  }
  function Su(e, t) {
    var n = t.ref;
    (e === null && n !== null || e !== null && e.ref !== n) && (t.flags |= 512, t.flags |= 2097152);
  }
  function Hi(e, t, n, r, l) {
    var o = ct(n) ? On : Je.current;
    return o = dr(t, o), vr(t, l), n = Mi(e, t, n, r, o, l), r = Ri(), e !== null && !dt ? (t.updateQueue = e.updateQueue, t.flags &= -2053, e.lanes &= ~l, en(e, t, l)) : (Re && r && hi(t), t.flags |= 1, at(e, t, n, l), t.child);
  }
  function Nu(e, t, n, r, l) {
    if (ct(n)) {
      var o = !0;
      Ql(t);
    } else o = !1;
    if (vr(t, l), t.stateNode === null) co(e, t), fu(t, n, r), Ai(t, n, r, l), r = !0;
    else if (e === null) {
      var a = t.stateNode, c = t.memoizedProps;
      a.props = c;
      var f = a.context, x = n.contextType;
      typeof x == "object" && x !== null ? x = Nt(x) : (x = ct(n) ? On : Je.current, x = dr(t, x));
      var j = n.getDerivedStateFromProps, E = typeof j == "function" || typeof a.getSnapshotBeforeUpdate == "function";
      E || typeof a.UNSAFE_componentWillReceiveProps != "function" && typeof a.componentWillReceiveProps != "function" || (c !== r || f !== x) && pu(t, a, r, x), yn = !1;
      var C = t.memoizedState;
      a.state = C, to(t, r, a, l), f = t.memoizedState, c !== r || C !== f || ut.current || yn ? (typeof j == "function" && (Ii(t, n, j, r), f = t.memoizedState), (c = yn || du(t, n, c, r, C, f, x)) ? (E || typeof a.UNSAFE_componentWillMount != "function" && typeof a.componentWillMount != "function" || (typeof a.componentWillMount == "function" && a.componentWillMount(), typeof a.UNSAFE_componentWillMount == "function" && a.UNSAFE_componentWillMount()), typeof a.componentDidMount == "function" && (t.flags |= 4194308)) : (typeof a.componentDidMount == "function" && (t.flags |= 4194308), t.memoizedProps = r, t.memoizedState = f), a.props = r, a.state = f, a.context = x, r = c) : (typeof a.componentDidMount == "function" && (t.flags |= 4194308), r = !1);
    } else {
      a = t.stateNode, Fs(e, t), c = t.memoizedProps, x = t.type === t.elementType ? c : Lt(t.type, c), a.props = x, E = t.pendingProps, C = a.context, f = n.contextType, typeof f == "object" && f !== null ? f = Nt(f) : (f = ct(n) ? On : Je.current, f = dr(t, f));
      var Q = n.getDerivedStateFromProps;
      (j = typeof Q == "function" || typeof a.getSnapshotBeforeUpdate == "function") || typeof a.UNSAFE_componentWillReceiveProps != "function" && typeof a.componentWillReceiveProps != "function" || (c !== E || C !== f) && pu(t, a, r, f), yn = !1, C = t.memoizedState, a.state = C, to(t, r, a, l);
      var q = t.memoizedState;
      c !== E || C !== q || ut.current || yn ? (typeof Q == "function" && (Ii(t, n, Q, r), q = t.memoizedState), (x = yn || du(t, n, x, r, C, q, f) || !1) ? (j || typeof a.UNSAFE_componentWillUpdate != "function" && typeof a.componentWillUpdate != "function" || (typeof a.componentWillUpdate == "function" && a.componentWillUpdate(r, q, f), typeof a.UNSAFE_componentWillUpdate == "function" && a.UNSAFE_componentWillUpdate(r, q, f)), typeof a.componentDidUpdate == "function" && (t.flags |= 4), typeof a.getSnapshotBeforeUpdate == "function" && (t.flags |= 1024)) : (typeof a.componentDidUpdate != "function" || c === e.memoizedProps && C === e.memoizedState || (t.flags |= 4), typeof a.getSnapshotBeforeUpdate != "function" || c === e.memoizedProps && C === e.memoizedState || (t.flags |= 1024), t.memoizedProps = r, t.memoizedState = q), a.props = r, a.state = q, a.context = f, r = x) : (typeof a.componentDidUpdate != "function" || c === e.memoizedProps && C === e.memoizedState || (t.flags |= 4), typeof a.getSnapshotBeforeUpdate != "function" || c === e.memoizedProps && C === e.memoizedState || (t.flags |= 1024), r = !1);
    }
    return Vi(e, t, n, r, o, l);
  }
  function Vi(e, t, n, r, l, o) {
    Su(e, t);
    var a = (t.flags & 128) !== 0;
    if (!r && !a) return l && Ts(t, n, !1), en(e, t, o);
    r = t.stateNode, Jd.current = t;
    var c = a && typeof n.getDerivedStateFromError != "function" ? null : r.render();
    return t.flags |= 1, e !== null && a ? (t.child = hr(t, e.child, null, o), t.child = hr(t, null, c, o)) : at(e, t, c, o), t.memoizedState = r.state, l && Ts(t, n, !0), t.child;
  }
  function Cu(e) {
    var t = e.stateNode;
    t.pendingContext ? Es(e, t.pendingContext, t.pendingContext !== t.context) : t.context && Es(e, t.context, !1), ji(e, t.containerInfo);
  }
  function ju(e, t, n, r, l) {
    return mr(), yi(l), t.flags |= 256, at(e, t, n, r), t.child;
  }
  var Bi = { dehydrated: null, treeContext: null, retryLane: 0 };
  function Wi(e) {
    return { baseLanes: e, cachePool: null, transitions: null };
  }
  function Eu(e, t, n) {
    var r = t.pendingProps, l = Le.current, o = !1, a = (t.flags & 128) !== 0, c;
    if ((c = a) || (c = e !== null && e.memoizedState === null ? !1 : (l & 2) !== 0), c ? (o = !0, t.flags &= -129) : (e === null || e.memoizedState !== null) && (l |= 1), Te(Le, l & 1), e === null)
      return xi(t), e = t.memoizedState, e !== null && (e = e.dehydrated, e !== null) ? ((t.mode & 1) === 0 ? t.lanes = 1 : e.data === "$!" ? t.lanes = 8 : t.lanes = 1073741824, null) : (a = r.children, e = r.fallback, o ? (r = t.mode, o = t.child, a = { mode: "hidden", children: a }, (r & 1) === 0 && o !== null ? (o.childLanes = 0, o.pendingProps = a) : o = So(a, r, 0, null), e = Qn(e, r, n, null), o.return = t, e.return = t, o.sibling = e, t.child = o, t.child.memoizedState = Wi(n), t.memoizedState = Bi, e) : Qi(t, a));
    if (l = e.memoizedState, l !== null && (c = l.dehydrated, c !== null)) return ef(e, t, a, r, c, l, n);
    if (o) {
      o = r.fallback, a = t.mode, l = e.child, c = l.sibling;
      var f = { mode: "hidden", children: r.children };
      return (a & 1) === 0 && t.child !== l ? (r = t.child, r.childLanes = 0, r.pendingProps = f, t.deletions = null) : (r = jn(l, f), r.subtreeFlags = l.subtreeFlags & 14680064), c !== null ? o = jn(c, o) : (o = Qn(o, a, n, null), o.flags |= 2), o.return = t, r.return = t, r.sibling = o, t.child = r, r = o, o = t.child, a = e.child.memoizedState, a = a === null ? Wi(n) : { baseLanes: a.baseLanes | n, cachePool: null, transitions: a.transitions }, o.memoizedState = a, o.childLanes = e.childLanes & ~n, t.memoizedState = Bi, r;
    }
    return o = e.child, e = o.sibling, r = jn(o, { mode: "visible", children: r.children }), (t.mode & 1) === 0 && (r.lanes = n), r.return = t, r.sibling = null, e !== null && (n = t.deletions, n === null ? (t.deletions = [e], t.flags |= 16) : n.push(e)), t.child = r, t.memoizedState = null, r;
  }
  function Qi(e, t) {
    return t = So({ mode: "visible", children: t }, e.mode, 0, null), t.return = e, e.child = t;
  }
  function uo(e, t, n, r) {
    return r !== null && yi(r), hr(t, e.child, null, n), e = Qi(t, t.pendingProps.children), e.flags |= 2, t.memoizedState = null, e;
  }
  function ef(e, t, n, r, l, o, a) {
    if (n)
      return t.flags & 256 ? (t.flags &= -257, r = Fi(Error(u(422))), uo(e, t, a, r)) : t.memoizedState !== null ? (t.child = e.child, t.flags |= 128, null) : (o = r.fallback, l = t.mode, r = So({ mode: "visible", children: r.children }, l, 0, null), o = Qn(o, l, a, null), o.flags |= 2, r.return = t, o.return = t, r.sibling = o, t.child = r, (t.mode & 1) !== 0 && hr(t, e.child, null, a), t.child.memoizedState = Wi(a), t.memoizedState = Bi, o);
    if ((t.mode & 1) === 0) return uo(e, t, a, null);
    if (l.data === "$!") {
      if (r = l.nextSibling && l.nextSibling.dataset, r) var c = r.dgst;
      return r = c, o = Error(u(419)), r = Fi(o, r, void 0), uo(e, t, a, r);
    }
    if (c = (a & e.childLanes) !== 0, dt || c) {
      if (r = Qe, r !== null) {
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
        l = (l & (r.suspendedLanes | a)) !== 0 ? 0 : l, l !== 0 && l !== o.retryLane && (o.retryLane = l, qt(e, l), $t(r, e, l, -1));
      }
      return sa(), r = Fi(Error(u(421))), uo(e, t, a, r);
    }
    return l.data === "$?" ? (t.flags |= 128, t.child = e.child, t = mf.bind(null, e), l._reactRetry = t, null) : (e = o.treeContext, xt = hn(l.nextSibling), vt = t, Re = !0, Rt = null, e !== null && (bt[St++] = Yt, bt[St++] = Kt, bt[St++] = $n, Yt = e.id, Kt = e.overflow, $n = t), t = Qi(t, r.children), t.flags |= 4096, t);
  }
  function zu(e, t, n) {
    e.lanes |= t;
    var r = e.alternate;
    r !== null && (r.lanes |= t), Si(e.return, t, n);
  }
  function Gi(e, t, n, r, l) {
    var o = e.memoizedState;
    o === null ? e.memoizedState = { isBackwards: t, rendering: null, renderingStartTime: 0, last: r, tail: n, tailMode: l } : (o.isBackwards = t, o.rendering = null, o.renderingStartTime = 0, o.last = r, o.tail = n, o.tailMode = l);
  }
  function Tu(e, t, n) {
    var r = t.pendingProps, l = r.revealOrder, o = r.tail;
    if (at(e, t, r.children, n), r = Le.current, (r & 2) !== 0) r = r & 1 | 2, t.flags |= 128;
    else {
      if (e !== null && (e.flags & 128) !== 0) e: for (e = t.child; e !== null; ) {
        if (e.tag === 13) e.memoizedState !== null && zu(e, n, t);
        else if (e.tag === 19) zu(e, n, t);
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
    if (Te(Le, r), (t.mode & 1) === 0) t.memoizedState = null;
    else switch (l) {
      case "forwards":
        for (n = t.child, l = null; n !== null; ) e = n.alternate, e !== null && no(e) === null && (l = n), n = n.sibling;
        n = l, n === null ? (l = t.child, t.child = null) : (l = n.sibling, n.sibling = null), Gi(t, !1, l, n, o);
        break;
      case "backwards":
        for (n = null, l = t.child, t.child = null; l !== null; ) {
          if (e = l.alternate, e !== null && no(e) === null) {
            t.child = l;
            break;
          }
          e = l.sibling, l.sibling = n, n = l, l = e;
        }
        Gi(t, !0, n, null, o);
        break;
      case "together":
        Gi(t, !1, null, null, void 0);
        break;
      default:
        t.memoizedState = null;
    }
    return t.child;
  }
  function co(e, t) {
    (t.mode & 1) === 0 && e !== null && (e.alternate = null, t.alternate = null, t.flags |= 2);
  }
  function en(e, t, n) {
    if (e !== null && (t.dependencies = e.dependencies), Hn |= t.lanes, (n & t.childLanes) === 0) return null;
    if (e !== null && t.child !== e.child) throw Error(u(153));
    if (t.child !== null) {
      for (e = t.child, n = jn(e, e.pendingProps), t.child = n, n.return = t; e.sibling !== null; ) e = e.sibling, n = n.sibling = jn(e, e.pendingProps), n.return = t;
      n.sibling = null;
    }
    return t.child;
  }
  function tf(e, t, n) {
    switch (t.tag) {
      case 3:
        Cu(t), mr();
        break;
      case 5:
        Vs(t);
        break;
      case 1:
        ct(t.type) && Ql(t);
        break;
      case 4:
        ji(t, t.stateNode.containerInfo);
        break;
      case 10:
        var r = t.type._context, l = t.memoizedProps.value;
        Te(ql, r._currentValue), r._currentValue = l;
        break;
      case 13:
        if (r = t.memoizedState, r !== null)
          return r.dehydrated !== null ? (Te(Le, Le.current & 1), t.flags |= 128, null) : (n & t.child.childLanes) !== 0 ? Eu(e, t, n) : (Te(Le, Le.current & 1), e = en(e, t, n), e !== null ? e.sibling : null);
        Te(Le, Le.current & 1);
        break;
      case 19:
        if (r = (n & t.childLanes) !== 0, (e.flags & 128) !== 0) {
          if (r) return Tu(e, t, n);
          t.flags |= 128;
        }
        if (l = t.memoizedState, l !== null && (l.rendering = null, l.tail = null, l.lastEffect = null), Te(Le, Le.current), r) break;
        return null;
      case 22:
      case 23:
        return t.lanes = 0, bu(e, t, n);
    }
    return en(e, t, n);
  }
  var Pu, Zi, _u, Mu;
  Pu = function(e, t) {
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
  }, Zi = function() {
  }, _u = function(e, t, n, r) {
    var l = e.memoizedProps;
    if (l !== r) {
      e = t.stateNode, Fn(Bt.current);
      var o = null;
      switch (n) {
        case "input":
          l = Zn(e, l), r = Zn(e, r), o = [];
          break;
        case "select":
          l = I({}, l, { value: void 0 }), r = I({}, r, { value: void 0 }), o = [];
          break;
        case "textarea":
          l = Xe(e, l), r = Xe(e, r), o = [];
          break;
        default:
          typeof l.onClick != "function" && typeof r.onClick == "function" && (e.onclick = Vl);
      }
      on(n, r);
      var a;
      n = null;
      for (x in l) if (!r.hasOwnProperty(x) && l.hasOwnProperty(x) && l[x] != null) if (x === "style") {
        var c = l[x];
        for (a in c) c.hasOwnProperty(a) && (n || (n = {}), n[a] = "");
      } else x !== "dangerouslySetInnerHTML" && x !== "children" && x !== "suppressContentEditableWarning" && x !== "suppressHydrationWarning" && x !== "autoFocus" && (N.hasOwnProperty(x) ? o || (o = []) : (o = o || []).push(x, null));
      for (x in r) {
        var f = r[x];
        if (c = l != null ? l[x] : void 0, r.hasOwnProperty(x) && f !== c && (f != null || c != null)) if (x === "style") if (c) {
          for (a in c) !c.hasOwnProperty(a) || f && f.hasOwnProperty(a) || (n || (n = {}), n[a] = "");
          for (a in f) f.hasOwnProperty(a) && c[a] !== f[a] && (n || (n = {}), n[a] = f[a]);
        } else n || (o || (o = []), o.push(
          x,
          n
        )), n = f;
        else x === "dangerouslySetInnerHTML" ? (f = f ? f.__html : void 0, c = c ? c.__html : void 0, f != null && c !== f && (o = o || []).push(x, f)) : x === "children" ? typeof f != "string" && typeof f != "number" || (o = o || []).push(x, "" + f) : x !== "suppressContentEditableWarning" && x !== "suppressHydrationWarning" && (N.hasOwnProperty(x) ? (f != null && x === "onScroll" && _e("scroll", e), o || c === f || (o = [])) : (o = o || []).push(x, f));
      }
      n && (o = o || []).push("style", n);
      var x = o;
      (t.updateQueue = x) && (t.flags |= 4);
    }
  }, Mu = function(e, t, n, r) {
    n !== r && (t.flags |= 4);
  };
  function ol(e, t) {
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
  function tt(e) {
    var t = e.alternate !== null && e.alternate.child === e.child, n = 0, r = 0;
    if (t) for (var l = e.child; l !== null; ) n |= l.lanes | l.childLanes, r |= l.subtreeFlags & 14680064, r |= l.flags & 14680064, l.return = e, l = l.sibling;
    else for (l = e.child; l !== null; ) n |= l.lanes | l.childLanes, r |= l.subtreeFlags, r |= l.flags, l.return = e, l = l.sibling;
    return e.subtreeFlags |= r, e.childLanes = n, t;
  }
  function nf(e, t, n) {
    var r = t.pendingProps;
    switch (gi(t), t.tag) {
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
        return tt(t), null;
      case 1:
        return ct(t.type) && Wl(), tt(t), null;
      case 3:
        return r = t.stateNode, xr(), Me(ut), Me(Je), Ti(), r.pendingContext && (r.context = r.pendingContext, r.pendingContext = null), (e === null || e.child === null) && (Yl(t) ? t.flags |= 4 : e === null || e.memoizedState.isDehydrated && (t.flags & 256) === 0 || (t.flags |= 1024, Rt !== null && (oa(Rt), Rt = null))), Zi(e, t), tt(t), null;
      case 5:
        Ei(t);
        var l = Fn(el.current);
        if (n = t.type, e !== null && t.stateNode != null) _u(e, t, n, r, l), e.ref !== t.ref && (t.flags |= 512, t.flags |= 2097152);
        else {
          if (!r) {
            if (t.stateNode === null) throw Error(u(166));
            return tt(t), null;
          }
          if (e = Fn(Bt.current), Yl(t)) {
            r = t.stateNode, n = t.type;
            var o = t.memoizedProps;
            switch (r[Vt] = t, r[Xr] = o, e = (t.mode & 1) !== 0, n) {
              case "dialog":
                _e("cancel", r), _e("close", r);
                break;
              case "iframe":
              case "object":
              case "embed":
                _e("load", r);
                break;
              case "video":
              case "audio":
                for (l = 0; l < Qr.length; l++) _e(Qr[l], r);
                break;
              case "source":
                _e("error", r);
                break;
              case "img":
              case "image":
              case "link":
                _e(
                  "error",
                  r
                ), _e("load", r);
                break;
              case "details":
                _e("toggle", r);
                break;
              case "input":
                Xn(r, o), _e("invalid", r);
                break;
              case "select":
                r._wrapperState = { wasMultiple: !!o.multiple }, _e("invalid", r);
                break;
              case "textarea":
                it(r, o), _e("invalid", r);
            }
            on(n, o), l = null;
            for (var a in o) if (o.hasOwnProperty(a)) {
              var c = o[a];
              a === "children" ? typeof c == "string" ? r.textContent !== c && (o.suppressHydrationWarning !== !0 && Hl(r.textContent, c, e), l = ["children", c]) : typeof c == "number" && r.textContent !== "" + c && (o.suppressHydrationWarning !== !0 && Hl(
                r.textContent,
                c,
                e
              ), l = ["children", "" + c]) : N.hasOwnProperty(a) && c != null && a === "onScroll" && _e("scroll", r);
            }
            switch (n) {
              case "input":
                rt(r), zt(r, o, !0);
                break;
              case "textarea":
                rt(r), Er(r);
                break;
              case "select":
              case "option":
                break;
              default:
                typeof o.onClick == "function" && (r.onclick = Vl);
            }
            r = l, t.updateQueue = r, r !== null && (t.flags |= 4);
          } else {
            a = l.nodeType === 9 ? l : l.ownerDocument, e === "http://www.w3.org/1999/xhtml" && (e = zr(n)), e === "http://www.w3.org/1999/xhtml" ? n === "script" ? (e = a.createElement("div"), e.innerHTML = "<script><\/script>", e = e.removeChild(e.firstChild)) : typeof r.is == "string" ? e = a.createElement(n, { is: r.is }) : (e = a.createElement(n), n === "select" && (a = e, r.multiple ? a.multiple = !0 : r.size && (a.size = r.size))) : e = a.createElementNS(e, n), e[Vt] = t, e[Xr] = r, Pu(e, t, !1, !1), t.stateNode = e;
            e: {
              switch (a = Kn(n, r), n) {
                case "dialog":
                  _e("cancel", e), _e("close", e), l = r;
                  break;
                case "iframe":
                case "object":
                case "embed":
                  _e("load", e), l = r;
                  break;
                case "video":
                case "audio":
                  for (l = 0; l < Qr.length; l++) _e(Qr[l], e);
                  l = r;
                  break;
                case "source":
                  _e("error", e), l = r;
                  break;
                case "img":
                case "image":
                case "link":
                  _e(
                    "error",
                    e
                  ), _e("load", e), l = r;
                  break;
                case "details":
                  _e("toggle", e), l = r;
                  break;
                case "input":
                  Xn(e, r), l = Zn(e, r), _e("invalid", e);
                  break;
                case "option":
                  l = r;
                  break;
                case "select":
                  e._wrapperState = { wasMultiple: !!r.multiple }, l = I({}, r, { value: void 0 }), _e("invalid", e);
                  break;
                case "textarea":
                  it(e, r), l = Xe(e, r), _e("invalid", e);
                  break;
                default:
                  l = r;
              }
              on(n, l), c = l;
              for (o in c) if (c.hasOwnProperty(o)) {
                var f = c[o];
                o === "style" ? Be(e, f) : o === "dangerouslySetInnerHTML" ? (f = f ? f.__html : void 0, f != null && gl(e, f)) : o === "children" ? typeof f == "string" ? (n !== "textarea" || f !== "") && ln(e, f) : typeof f == "number" && ln(e, "" + f) : o !== "suppressContentEditableWarning" && o !== "suppressHydrationWarning" && o !== "autoFocus" && (N.hasOwnProperty(o) ? f != null && o === "onScroll" && _e("scroll", e) : f != null && we(e, o, f, a));
              }
              switch (n) {
                case "input":
                  rt(e), zt(e, r, !1);
                  break;
                case "textarea":
                  rt(e), Er(e);
                  break;
                case "option":
                  r.value != null && e.setAttribute("value", "" + me(r.value));
                  break;
                case "select":
                  e.multiple = !!r.multiple, o = r.value, o != null ? ht(e, !!r.multiple, o, !1) : r.defaultValue != null && ht(
                    e,
                    !!r.multiple,
                    r.defaultValue,
                    !0
                  );
                  break;
                default:
                  typeof l.onClick == "function" && (e.onclick = Vl);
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
        return tt(t), null;
      case 6:
        if (e && t.stateNode != null) Mu(e, t, e.memoizedProps, r);
        else {
          if (typeof r != "string" && t.stateNode === null) throw Error(u(166));
          if (n = Fn(el.current), Fn(Bt.current), Yl(t)) {
            if (r = t.stateNode, n = t.memoizedProps, r[Vt] = t, (o = r.nodeValue !== n) && (e = vt, e !== null)) switch (e.tag) {
              case 3:
                Hl(r.nodeValue, n, (e.mode & 1) !== 0);
                break;
              case 5:
                e.memoizedProps.suppressHydrationWarning !== !0 && Hl(r.nodeValue, n, (e.mode & 1) !== 0);
            }
            o && (t.flags |= 4);
          } else r = (n.nodeType === 9 ? n : n.ownerDocument).createTextNode(r), r[Vt] = t, t.stateNode = r;
        }
        return tt(t), null;
      case 13:
        if (Me(Le), r = t.memoizedState, e === null || e.memoizedState !== null && e.memoizedState.dehydrated !== null) {
          if (Re && xt !== null && (t.mode & 1) !== 0 && (t.flags & 128) === 0) Ds(), mr(), t.flags |= 98560, o = !1;
          else if (o = Yl(t), r !== null && r.dehydrated !== null) {
            if (e === null) {
              if (!o) throw Error(u(318));
              if (o = t.memoizedState, o = o !== null ? o.dehydrated : null, !o) throw Error(u(317));
              o[Vt] = t;
            } else mr(), (t.flags & 128) === 0 && (t.memoizedState = null), t.flags |= 4;
            tt(t), o = !1;
          } else Rt !== null && (oa(Rt), Rt = null), o = !0;
          if (!o) return t.flags & 65536 ? t : null;
        }
        return (t.flags & 128) !== 0 ? (t.lanes = n, t) : (r = r !== null, r !== (e !== null && e.memoizedState !== null) && r && (t.child.flags |= 8192, (t.mode & 1) !== 0 && (e === null || (Le.current & 1) !== 0 ? Ve === 0 && (Ve = 3) : sa())), t.updateQueue !== null && (t.flags |= 4), tt(t), null);
      case 4:
        return xr(), Zi(e, t), e === null && Gr(t.stateNode.containerInfo), tt(t), null;
      case 10:
        return bi(t.type._context), tt(t), null;
      case 17:
        return ct(t.type) && Wl(), tt(t), null;
      case 19:
        if (Me(Le), o = t.memoizedState, o === null) return tt(t), null;
        if (r = (t.flags & 128) !== 0, a = o.rendering, a === null) if (r) ol(o, !1);
        else {
          if (Ve !== 0 || e !== null && (e.flags & 128) !== 0) for (e = t.child; e !== null; ) {
            if (a = no(e), a !== null) {
              for (t.flags |= 128, ol(o, !1), r = a.updateQueue, r !== null && (t.updateQueue = r, t.flags |= 4), t.subtreeFlags = 0, r = n, n = t.child; n !== null; ) o = n, e = r, o.flags &= 14680066, a = o.alternate, a === null ? (o.childLanes = 0, o.lanes = e, o.child = null, o.subtreeFlags = 0, o.memoizedProps = null, o.memoizedState = null, o.updateQueue = null, o.dependencies = null, o.stateNode = null) : (o.childLanes = a.childLanes, o.lanes = a.lanes, o.child = a.child, o.subtreeFlags = 0, o.deletions = null, o.memoizedProps = a.memoizedProps, o.memoizedState = a.memoizedState, o.updateQueue = a.updateQueue, o.type = a.type, e = a.dependencies, o.dependencies = e === null ? null : { lanes: e.lanes, firstContext: e.firstContext }), n = n.sibling;
              return Te(Le, Le.current & 1 | 2), t.child;
            }
            e = e.sibling;
          }
          o.tail !== null && Ae() > br && (t.flags |= 128, r = !0, ol(o, !1), t.lanes = 4194304);
        }
        else {
          if (!r) if (e = no(a), e !== null) {
            if (t.flags |= 128, r = !0, n = e.updateQueue, n !== null && (t.updateQueue = n, t.flags |= 4), ol(o, !0), o.tail === null && o.tailMode === "hidden" && !a.alternate && !Re) return tt(t), null;
          } else 2 * Ae() - o.renderingStartTime > br && n !== 1073741824 && (t.flags |= 128, r = !0, ol(o, !1), t.lanes = 4194304);
          o.isBackwards ? (a.sibling = t.child, t.child = a) : (n = o.last, n !== null ? n.sibling = a : t.child = a, o.last = a);
        }
        return o.tail !== null ? (t = o.tail, o.rendering = t, o.tail = t.sibling, o.renderingStartTime = Ae(), t.sibling = null, n = Le.current, Te(Le, r ? n & 1 | 2 : n & 1), t) : (tt(t), null);
      case 22:
      case 23:
        return aa(), r = t.memoizedState !== null, e !== null && e.memoizedState !== null !== r && (t.flags |= 8192), r && (t.mode & 1) !== 0 ? (yt & 1073741824) !== 0 && (tt(t), t.subtreeFlags & 6 && (t.flags |= 8192)) : tt(t), null;
      case 24:
        return null;
      case 25:
        return null;
    }
    throw Error(u(156, t.tag));
  }
  function rf(e, t) {
    switch (gi(t), t.tag) {
      case 1:
        return ct(t.type) && Wl(), e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
      case 3:
        return xr(), Me(ut), Me(Je), Ti(), e = t.flags, (e & 65536) !== 0 && (e & 128) === 0 ? (t.flags = e & -65537 | 128, t) : null;
      case 5:
        return Ei(t), null;
      case 13:
        if (Me(Le), e = t.memoizedState, e !== null && e.dehydrated !== null) {
          if (t.alternate === null) throw Error(u(340));
          mr();
        }
        return e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
      case 19:
        return Me(Le), null;
      case 4:
        return xr(), null;
      case 10:
        return bi(t.type._context), null;
      case 22:
      case 23:
        return aa(), null;
      case 24:
        return null;
      default:
        return null;
    }
  }
  var fo = !1, nt = !1, lf = typeof WeakSet == "function" ? WeakSet : Set, X = null;
  function wr(e, t) {
    var n = e.ref;
    if (n !== null) if (typeof n == "function") try {
      n(null);
    } catch (r) {
      Ie(e, t, r);
    }
    else n.current = null;
  }
  function Xi(e, t, n) {
    try {
      n();
    } catch (r) {
      Ie(e, t, r);
    }
  }
  var Ru = !1;
  function of(e, t) {
    if (ai = _l, e = ds(), Jo(e)) {
      if ("selectionStart" in e) var n = { start: e.selectionStart, end: e.selectionEnd };
      else e: {
        n = (n = e.ownerDocument) && n.defaultView || window;
        var r = n.getSelection && n.getSelection();
        if (r && r.rangeCount !== 0) {
          n = r.anchorNode;
          var l = r.anchorOffset, o = r.focusNode;
          r = r.focusOffset;
          try {
            n.nodeType, o.nodeType;
          } catch {
            n = null;
            break e;
          }
          var a = 0, c = -1, f = -1, x = 0, j = 0, E = e, C = null;
          t: for (; ; ) {
            for (var Q; E !== n || l !== 0 && E.nodeType !== 3 || (c = a + l), E !== o || r !== 0 && E.nodeType !== 3 || (f = a + r), E.nodeType === 3 && (a += E.nodeValue.length), (Q = E.firstChild) !== null; )
              C = E, E = Q;
            for (; ; ) {
              if (E === e) break t;
              if (C === n && ++x === l && (c = a), C === o && ++j === r && (f = a), (Q = E.nextSibling) !== null) break;
              E = C, C = E.parentNode;
            }
            E = Q;
          }
          n = c === -1 || f === -1 ? null : { start: c, end: f };
        } else n = null;
      }
      n = n || { start: 0, end: 0 };
    } else n = null;
    for (si = { focusedElem: e, selectionRange: n }, _l = !1, X = t; X !== null; ) if (t = X, e = t.child, (t.subtreeFlags & 1028) !== 0 && e !== null) e.return = t, X = e;
    else for (; X !== null; ) {
      t = X;
      try {
        var q = t.alternate;
        if ((t.flags & 1024) !== 0) switch (t.tag) {
          case 0:
          case 11:
          case 15:
            break;
          case 1:
            if (q !== null) {
              var J = q.memoizedProps, Fe = q.memoizedState, g = t.stateNode, m = g.getSnapshotBeforeUpdate(t.elementType === t.type ? J : Lt(t.type, J), Fe);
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
      } catch (_) {
        Ie(t, t.return, _);
      }
      if (e = t.sibling, e !== null) {
        e.return = t.return, X = e;
        break;
      }
      X = t.return;
    }
    return q = Ru, Ru = !1, q;
  }
  function il(e, t, n) {
    var r = t.updateQueue;
    if (r = r !== null ? r.lastEffect : null, r !== null) {
      var l = r = r.next;
      do {
        if ((l.tag & e) === e) {
          var o = l.destroy;
          l.destroy = void 0, o !== void 0 && Xi(t, n, o);
        }
        l = l.next;
      } while (l !== r);
    }
  }
  function po(e, t) {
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
  function Yi(e) {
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
  function Lu(e) {
    var t = e.alternate;
    t !== null && (e.alternate = null, Lu(t)), e.child = null, e.deletions = null, e.sibling = null, e.tag === 5 && (t = e.stateNode, t !== null && (delete t[Vt], delete t[Xr], delete t[fi], delete t[Ud], delete t[Hd])), e.stateNode = null, e.return = null, e.dependencies = null, e.memoizedProps = null, e.memoizedState = null, e.pendingProps = null, e.stateNode = null, e.updateQueue = null;
  }
  function Du(e) {
    return e.tag === 5 || e.tag === 3 || e.tag === 4;
  }
  function Ou(e) {
    e: for (; ; ) {
      for (; e.sibling === null; ) {
        if (e.return === null || Du(e.return)) return null;
        e = e.return;
      }
      for (e.sibling.return = e.return, e = e.sibling; e.tag !== 5 && e.tag !== 6 && e.tag !== 18; ) {
        if (e.flags & 2 || e.child === null || e.tag === 4) continue e;
        e.child.return = e, e = e.child;
      }
      if (!(e.flags & 2)) return e.stateNode;
    }
  }
  function Ki(e, t, n) {
    var r = e.tag;
    if (r === 5 || r === 6) e = e.stateNode, t ? n.nodeType === 8 ? n.parentNode.insertBefore(e, t) : n.insertBefore(e, t) : (n.nodeType === 8 ? (t = n.parentNode, t.insertBefore(e, n)) : (t = n, t.appendChild(e)), n = n._reactRootContainer, n != null || t.onclick !== null || (t.onclick = Vl));
    else if (r !== 4 && (e = e.child, e !== null)) for (Ki(e, t, n), e = e.sibling; e !== null; ) Ki(e, t, n), e = e.sibling;
  }
  function qi(e, t, n) {
    var r = e.tag;
    if (r === 5 || r === 6) e = e.stateNode, t ? n.insertBefore(e, t) : n.appendChild(e);
    else if (r !== 4 && (e = e.child, e !== null)) for (qi(e, t, n), e = e.sibling; e !== null; ) qi(e, t, n), e = e.sibling;
  }
  var Ye = null, Dt = !1;
  function kn(e, t, n) {
    for (n = n.child; n !== null; ) $u(e, t, n), n = n.sibling;
  }
  function $u(e, t, n) {
    if (Ht && typeof Ht.onCommitFiberUnmount == "function") try {
      Ht.onCommitFiberUnmount(Cl, n);
    } catch {
    }
    switch (n.tag) {
      case 5:
        nt || wr(n, t);
      case 6:
        var r = Ye, l = Dt;
        Ye = null, kn(e, t, n), Ye = r, Dt = l, Ye !== null && (Dt ? (e = Ye, n = n.stateNode, e.nodeType === 8 ? e.parentNode.removeChild(n) : e.removeChild(n)) : Ye.removeChild(n.stateNode));
        break;
      case 18:
        Ye !== null && (Dt ? (e = Ye, n = n.stateNode, e.nodeType === 8 ? di(e.parentNode, n) : e.nodeType === 1 && di(e, n), Ir(e)) : di(Ye, n.stateNode));
        break;
      case 4:
        r = Ye, l = Dt, Ye = n.stateNode.containerInfo, Dt = !0, kn(e, t, n), Ye = r, Dt = l;
        break;
      case 0:
      case 11:
      case 14:
      case 15:
        if (!nt && (r = n.updateQueue, r !== null && (r = r.lastEffect, r !== null))) {
          l = r = r.next;
          do {
            var o = l, a = o.destroy;
            o = o.tag, a !== void 0 && ((o & 2) !== 0 || (o & 4) !== 0) && Xi(n, t, a), l = l.next;
          } while (l !== r);
        }
        kn(e, t, n);
        break;
      case 1:
        if (!nt && (wr(n, t), r = n.stateNode, typeof r.componentWillUnmount == "function")) try {
          r.props = n.memoizedProps, r.state = n.memoizedState, r.componentWillUnmount();
        } catch (c) {
          Ie(n, t, c);
        }
        kn(e, t, n);
        break;
      case 21:
        kn(e, t, n);
        break;
      case 22:
        n.mode & 1 ? (nt = (r = nt) || n.memoizedState !== null, kn(e, t, n), nt = r) : kn(e, t, n);
        break;
      default:
        kn(e, t, n);
    }
  }
  function Iu(e) {
    var t = e.updateQueue;
    if (t !== null) {
      e.updateQueue = null;
      var n = e.stateNode;
      n === null && (n = e.stateNode = new lf()), t.forEach(function(r) {
        var l = hf.bind(null, e, r);
        n.has(r) || (n.add(r), r.then(l, l));
      });
    }
  }
  function Ot(e, t) {
    var n = t.deletions;
    if (n !== null) for (var r = 0; r < n.length; r++) {
      var l = n[r];
      try {
        var o = e, a = t, c = a;
        e: for (; c !== null; ) {
          switch (c.tag) {
            case 5:
              Ye = c.stateNode, Dt = !1;
              break e;
            case 3:
              Ye = c.stateNode.containerInfo, Dt = !0;
              break e;
            case 4:
              Ye = c.stateNode.containerInfo, Dt = !0;
              break e;
          }
          c = c.return;
        }
        if (Ye === null) throw Error(u(160));
        $u(o, a, l), Ye = null, Dt = !1;
        var f = l.alternate;
        f !== null && (f.return = null), l.return = null;
      } catch (x) {
        Ie(l, t, x);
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
        if (Ot(t, e), Qt(e), r & 4) {
          try {
            il(3, e, e.return), po(3, e);
          } catch (J) {
            Ie(e, e.return, J);
          }
          try {
            il(5, e, e.return);
          } catch (J) {
            Ie(e, e.return, J);
          }
        }
        break;
      case 1:
        Ot(t, e), Qt(e), r & 512 && n !== null && wr(n, n.return);
        break;
      case 5:
        if (Ot(t, e), Qt(e), r & 512 && n !== null && wr(n, n.return), e.flags & 32) {
          var l = e.stateNode;
          try {
            ln(l, "");
          } catch (J) {
            Ie(e, e.return, J);
          }
        }
        if (r & 4 && (l = e.stateNode, l != null)) {
          var o = e.memoizedProps, a = n !== null ? n.memoizedProps : o, c = e.type, f = e.updateQueue;
          if (e.updateQueue = null, f !== null) try {
            c === "input" && o.type === "radio" && o.name != null && lt(l, o), Kn(c, a);
            var x = Kn(c, o);
            for (a = 0; a < f.length; a += 2) {
              var j = f[a], E = f[a + 1];
              j === "style" ? Be(l, E) : j === "dangerouslySetInnerHTML" ? gl(l, E) : j === "children" ? ln(l, E) : we(l, j, E, x);
            }
            switch (c) {
              case "input":
                Yn(l, o);
                break;
              case "textarea":
                jr(l, o);
                break;
              case "select":
                var C = l._wrapperState.wasMultiple;
                l._wrapperState.wasMultiple = !!o.multiple;
                var Q = o.value;
                Q != null ? ht(l, !!o.multiple, Q, !1) : C !== !!o.multiple && (o.defaultValue != null ? ht(
                  l,
                  !!o.multiple,
                  o.defaultValue,
                  !0
                ) : ht(l, !!o.multiple, o.multiple ? [] : "", !1));
            }
            l[Xr] = o;
          } catch (J) {
            Ie(e, e.return, J);
          }
        }
        break;
      case 6:
        if (Ot(t, e), Qt(e), r & 4) {
          if (e.stateNode === null) throw Error(u(162));
          l = e.stateNode, o = e.memoizedProps;
          try {
            l.nodeValue = o;
          } catch (J) {
            Ie(e, e.return, J);
          }
        }
        break;
      case 3:
        if (Ot(t, e), Qt(e), r & 4 && n !== null && n.memoizedState.isDehydrated) try {
          Ir(t.containerInfo);
        } catch (J) {
          Ie(e, e.return, J);
        }
        break;
      case 4:
        Ot(t, e), Qt(e);
        break;
      case 13:
        Ot(t, e), Qt(e), l = e.child, l.flags & 8192 && (o = l.memoizedState !== null, l.stateNode.isHidden = o, !o || l.alternate !== null && l.alternate.memoizedState !== null || (ta = Ae())), r & 4 && Iu(e);
        break;
      case 22:
        if (j = n !== null && n.memoizedState !== null, e.mode & 1 ? (nt = (x = nt) || j, Ot(t, e), nt = x) : Ot(t, e), Qt(e), r & 8192) {
          if (x = e.memoizedState !== null, (e.stateNode.isHidden = x) && !j && (e.mode & 1) !== 0) for (X = e, j = e.child; j !== null; ) {
            for (E = X = j; X !== null; ) {
              switch (C = X, Q = C.child, C.tag) {
                case 0:
                case 11:
                case 14:
                case 15:
                  il(4, C, C.return);
                  break;
                case 1:
                  wr(C, C.return);
                  var q = C.stateNode;
                  if (typeof q.componentWillUnmount == "function") {
                    r = C, n = C.return;
                    try {
                      t = r, q.props = t.memoizedProps, q.state = t.memoizedState, q.componentWillUnmount();
                    } catch (J) {
                      Ie(r, n, J);
                    }
                  }
                  break;
                case 5:
                  wr(C, C.return);
                  break;
                case 22:
                  if (C.memoizedState !== null) {
                    Hu(E);
                    continue;
                  }
              }
              Q !== null ? (Q.return = C, X = Q) : Hu(E);
            }
            j = j.sibling;
          }
          e: for (j = null, E = e; ; ) {
            if (E.tag === 5) {
              if (j === null) {
                j = E;
                try {
                  l = E.stateNode, x ? (o = l.style, typeof o.setProperty == "function" ? o.setProperty("display", "none", "important") : o.display = "none") : (c = E.stateNode, f = E.memoizedProps.style, a = f != null && f.hasOwnProperty("display") ? f.display : null, c.style.display = Pt("display", a));
                } catch (J) {
                  Ie(e, e.return, J);
                }
              }
            } else if (E.tag === 6) {
              if (j === null) try {
                E.stateNode.nodeValue = x ? "" : E.memoizedProps;
              } catch (J) {
                Ie(e, e.return, J);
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
        Ot(t, e), Qt(e), r & 4 && Iu(e);
        break;
      case 21:
        break;
      default:
        Ot(
          t,
          e
        ), Qt(e);
    }
  }
  function Qt(e) {
    var t = e.flags;
    if (t & 2) {
      try {
        e: {
          for (var n = e.return; n !== null; ) {
            if (Du(n)) {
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
            r.flags & 32 && (ln(l, ""), r.flags &= -33);
            var o = Ou(e);
            qi(e, o, l);
            break;
          case 3:
          case 4:
            var a = r.stateNode.containerInfo, c = Ou(e);
            Ki(e, c, a);
            break;
          default:
            throw Error(u(161));
        }
      } catch (f) {
        Ie(e, e.return, f);
      }
      e.flags &= -3;
    }
    t & 4096 && (e.flags &= -4097);
  }
  function af(e, t, n) {
    X = e, Fu(e);
  }
  function Fu(e, t, n) {
    for (var r = (e.mode & 1) !== 0; X !== null; ) {
      var l = X, o = l.child;
      if (l.tag === 22 && r) {
        var a = l.memoizedState !== null || fo;
        if (!a) {
          var c = l.alternate, f = c !== null && c.memoizedState !== null || nt;
          c = fo;
          var x = nt;
          if (fo = a, (nt = f) && !x) for (X = l; X !== null; ) a = X, f = a.child, a.tag === 22 && a.memoizedState !== null ? Vu(l) : f !== null ? (f.return = a, X = f) : Vu(l);
          for (; o !== null; ) X = o, Fu(o), o = o.sibling;
          X = l, fo = c, nt = x;
        }
        Uu(e);
      } else (l.subtreeFlags & 8772) !== 0 && o !== null ? (o.return = l, X = o) : Uu(e);
    }
  }
  function Uu(e) {
    for (; X !== null; ) {
      var t = X;
      if ((t.flags & 8772) !== 0) {
        var n = t.alternate;
        try {
          if ((t.flags & 8772) !== 0) switch (t.tag) {
            case 0:
            case 11:
            case 15:
              nt || po(5, t);
              break;
            case 1:
              var r = t.stateNode;
              if (t.flags & 4 && !nt) if (n === null) r.componentDidMount();
              else {
                var l = t.elementType === t.type ? n.memoizedProps : Lt(t.type, n.memoizedProps);
                r.componentDidUpdate(l, n.memoizedState, r.__reactInternalSnapshotBeforeUpdate);
              }
              var o = t.updateQueue;
              o !== null && Hs(t, o, r);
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
                Hs(t, a, n);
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
                    E !== null && Ir(E);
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
          nt || t.flags & 512 && Yi(t);
        } catch (C) {
          Ie(t, t.return, C);
        }
      }
      if (t === e) {
        X = null;
        break;
      }
      if (n = t.sibling, n !== null) {
        n.return = t.return, X = n;
        break;
      }
      X = t.return;
    }
  }
  function Hu(e) {
    for (; X !== null; ) {
      var t = X;
      if (t === e) {
        X = null;
        break;
      }
      var n = t.sibling;
      if (n !== null) {
        n.return = t.return, X = n;
        break;
      }
      X = t.return;
    }
  }
  function Vu(e) {
    for (; X !== null; ) {
      var t = X;
      try {
        switch (t.tag) {
          case 0:
          case 11:
          case 15:
            var n = t.return;
            try {
              po(4, t);
            } catch (f) {
              Ie(t, n, f);
            }
            break;
          case 1:
            var r = t.stateNode;
            if (typeof r.componentDidMount == "function") {
              var l = t.return;
              try {
                r.componentDidMount();
              } catch (f) {
                Ie(t, l, f);
              }
            }
            var o = t.return;
            try {
              Yi(t);
            } catch (f) {
              Ie(t, o, f);
            }
            break;
          case 5:
            var a = t.return;
            try {
              Yi(t);
            } catch (f) {
              Ie(t, a, f);
            }
        }
      } catch (f) {
        Ie(t, t.return, f);
      }
      if (t === e) {
        X = null;
        break;
      }
      var c = t.sibling;
      if (c !== null) {
        c.return = t.return, X = c;
        break;
      }
      X = t.return;
    }
  }
  var sf = Math.ceil, mo = U.ReactCurrentDispatcher, Ji = U.ReactCurrentOwner, jt = U.ReactCurrentBatchConfig, ke = 0, Qe = null, Ue = null, Ke = 0, yt = 0, kr = gn(0), Ve = 0, al = null, Hn = 0, ho = 0, ea = 0, sl = null, ft = null, ta = 0, br = 1 / 0, tn = null, go = !1, na = null, bn = null, vo = !1, Sn = null, xo = 0, ul = 0, ra = null, yo = -1, wo = 0;
  function st() {
    return (ke & 6) !== 0 ? Ae() : yo !== -1 ? yo : yo = Ae();
  }
  function Nn(e) {
    return (e.mode & 1) === 0 ? 1 : (ke & 2) !== 0 && Ke !== 0 ? Ke & -Ke : Bd.transition !== null ? (wo === 0 && (wo = Oa()), wo) : (e = je, e !== 0 || (e = window.event, e = e === void 0 ? 16 : Wa(e.type)), e);
  }
  function $t(e, t, n, r) {
    if (50 < ul) throw ul = 0, ra = null, Error(u(185));
    Rr(e, n, r), ((ke & 2) === 0 || e !== Qe) && (e === Qe && ((ke & 2) === 0 && (ho |= n), Ve === 4 && Cn(e, Ke)), pt(e, r), n === 1 && ke === 0 && (t.mode & 1) === 0 && (br = Ae() + 500, Gl && xn()));
  }
  function pt(e, t) {
    var n = e.callbackNode;
    Bc(e, t);
    var r = zl(e, e === Qe ? Ke : 0);
    if (r === 0) n !== null && Ra(n), e.callbackNode = null, e.callbackPriority = 0;
    else if (t = r & -r, e.callbackPriority !== t) {
      if (n != null && Ra(n), t === 1) e.tag === 0 ? Vd(Wu.bind(null, e)) : Ps(Wu.bind(null, e)), Ad(function() {
        (ke & 6) === 0 && xn();
      }), n = null;
      else {
        switch ($a(r)) {
          case 1:
            n = Oo;
            break;
          case 4:
            n = La;
            break;
          case 16:
            n = Nl;
            break;
          case 536870912:
            n = Da;
            break;
          default:
            n = Nl;
        }
        n = Ju(n, Bu.bind(null, e));
      }
      e.callbackPriority = t, e.callbackNode = n;
    }
  }
  function Bu(e, t) {
    if (yo = -1, wo = 0, (ke & 6) !== 0) throw Error(u(327));
    var n = e.callbackNode;
    if (Sr() && e.callbackNode !== n) return null;
    var r = zl(e, e === Qe ? Ke : 0);
    if (r === 0) return null;
    if ((r & 30) !== 0 || (r & e.expiredLanes) !== 0 || t) t = ko(e, r);
    else {
      t = r;
      var l = ke;
      ke |= 2;
      var o = Gu();
      (Qe !== e || Ke !== t) && (tn = null, br = Ae() + 500, Bn(e, t));
      do
        try {
          df();
          break;
        } catch (c) {
          Qu(e, c);
        }
      while (!0);
      ki(), mo.current = o, ke = l, Ue !== null ? t = 0 : (Qe = null, Ke = 0, t = Ve);
    }
    if (t !== 0) {
      if (t === 2 && (l = $o(e), l !== 0 && (r = l, t = la(e, l))), t === 1) throw n = al, Bn(e, 0), Cn(e, r), pt(e, Ae()), n;
      if (t === 6) Cn(e, r);
      else {
        if (l = e.current.alternate, (r & 30) === 0 && !uf(l) && (t = ko(e, r), t === 2 && (o = $o(e), o !== 0 && (r = o, t = la(e, o))), t === 1)) throw n = al, Bn(e, 0), Cn(e, r), pt(e, Ae()), n;
        switch (e.finishedWork = l, e.finishedLanes = r, t) {
          case 0:
          case 1:
            throw Error(u(345));
          case 2:
            Wn(e, ft, tn);
            break;
          case 3:
            if (Cn(e, r), (r & 130023424) === r && (t = ta + 500 - Ae(), 10 < t)) {
              if (zl(e, 0) !== 0) break;
              if (l = e.suspendedLanes, (l & r) !== r) {
                st(), e.pingedLanes |= e.suspendedLanes & l;
                break;
              }
              e.timeoutHandle = ci(Wn.bind(null, e, ft, tn), t);
              break;
            }
            Wn(e, ft, tn);
            break;
          case 4:
            if (Cn(e, r), (r & 4194240) === r) break;
            for (t = e.eventTimes, l = -1; 0 < r; ) {
              var a = 31 - _t(r);
              o = 1 << a, a = t[a], a > l && (l = a), r &= ~o;
            }
            if (r = l, r = Ae() - r, r = (120 > r ? 120 : 480 > r ? 480 : 1080 > r ? 1080 : 1920 > r ? 1920 : 3e3 > r ? 3e3 : 4320 > r ? 4320 : 1960 * sf(r / 1960)) - r, 10 < r) {
              e.timeoutHandle = ci(Wn.bind(null, e, ft, tn), r);
              break;
            }
            Wn(e, ft, tn);
            break;
          case 5:
            Wn(e, ft, tn);
            break;
          default:
            throw Error(u(329));
        }
      }
    }
    return pt(e, Ae()), e.callbackNode === n ? Bu.bind(null, e) : null;
  }
  function la(e, t) {
    var n = sl;
    return e.current.memoizedState.isDehydrated && (Bn(e, t).flags |= 256), e = ko(e, t), e !== 2 && (t = ft, ft = n, t !== null && oa(t)), e;
  }
  function oa(e) {
    ft === null ? ft = e : ft.push.apply(ft, e);
  }
  function uf(e) {
    for (var t = e; ; ) {
      if (t.flags & 16384) {
        var n = t.updateQueue;
        if (n !== null && (n = n.stores, n !== null)) for (var r = 0; r < n.length; r++) {
          var l = n[r], o = l.getSnapshot;
          l = l.value;
          try {
            if (!Mt(o(), l)) return !1;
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
  function Cn(e, t) {
    for (t &= ~ea, t &= ~ho, e.suspendedLanes |= t, e.pingedLanes &= ~t, e = e.expirationTimes; 0 < t; ) {
      var n = 31 - _t(t), r = 1 << n;
      e[n] = -1, t &= ~r;
    }
  }
  function Wu(e) {
    if ((ke & 6) !== 0) throw Error(u(327));
    Sr();
    var t = zl(e, 0);
    if ((t & 1) === 0) return pt(e, Ae()), null;
    var n = ko(e, t);
    if (e.tag !== 0 && n === 2) {
      var r = $o(e);
      r !== 0 && (t = r, n = la(e, r));
    }
    if (n === 1) throw n = al, Bn(e, 0), Cn(e, t), pt(e, Ae()), n;
    if (n === 6) throw Error(u(345));
    return e.finishedWork = e.current.alternate, e.finishedLanes = t, Wn(e, ft, tn), pt(e, Ae()), null;
  }
  function ia(e, t) {
    var n = ke;
    ke |= 1;
    try {
      return e(t);
    } finally {
      ke = n, ke === 0 && (br = Ae() + 500, Gl && xn());
    }
  }
  function Vn(e) {
    Sn !== null && Sn.tag === 0 && (ke & 6) === 0 && Sr();
    var t = ke;
    ke |= 1;
    var n = jt.transition, r = je;
    try {
      if (jt.transition = null, je = 1, e) return e();
    } finally {
      je = r, jt.transition = n, ke = t, (ke & 6) === 0 && xn();
    }
  }
  function aa() {
    yt = kr.current, Me(kr);
  }
  function Bn(e, t) {
    e.finishedWork = null, e.finishedLanes = 0;
    var n = e.timeoutHandle;
    if (n !== -1 && (e.timeoutHandle = -1, Id(n)), Ue !== null) for (n = Ue.return; n !== null; ) {
      var r = n;
      switch (gi(r), r.tag) {
        case 1:
          r = r.type.childContextTypes, r != null && Wl();
          break;
        case 3:
          xr(), Me(ut), Me(Je), Ti();
          break;
        case 5:
          Ei(r);
          break;
        case 4:
          xr();
          break;
        case 13:
          Me(Le);
          break;
        case 19:
          Me(Le);
          break;
        case 10:
          bi(r.type._context);
          break;
        case 22:
        case 23:
          aa();
      }
      n = n.return;
    }
    if (Qe = e, Ue = e = jn(e.current, null), Ke = yt = t, Ve = 0, al = null, ea = ho = Hn = 0, ft = sl = null, An !== null) {
      for (t = 0; t < An.length; t++) if (n = An[t], r = n.interleaved, r !== null) {
        n.interleaved = null;
        var l = r.next, o = n.pending;
        if (o !== null) {
          var a = o.next;
          o.next = l, r.next = a;
        }
        n.pending = r;
      }
      An = null;
    }
    return e;
  }
  function Qu(e, t) {
    do {
      var n = Ue;
      try {
        if (ki(), ro.current = ao, lo) {
          for (var r = De.memoizedState; r !== null; ) {
            var l = r.queue;
            l !== null && (l.pending = null), r = r.next;
          }
          lo = !1;
        }
        if (Un = 0, We = He = De = null, tl = !1, nl = 0, Ji.current = null, n === null || n.return === null) {
          Ve = 1, al = t, Ue = null;
          break;
        }
        e: {
          var o = e, a = n.return, c = n, f = t;
          if (t = Ke, c.flags |= 32768, f !== null && typeof f == "object" && typeof f.then == "function") {
            var x = f, j = c, E = j.tag;
            if ((j.mode & 1) === 0 && (E === 0 || E === 11 || E === 15)) {
              var C = j.alternate;
              C ? (j.updateQueue = C.updateQueue, j.memoizedState = C.memoizedState, j.lanes = C.lanes) : (j.updateQueue = null, j.memoizedState = null);
            }
            var Q = vu(a);
            if (Q !== null) {
              Q.flags &= -257, xu(Q, a, c, o, t), Q.mode & 1 && gu(o, x, t), t = Q, f = x;
              var q = t.updateQueue;
              if (q === null) {
                var J = /* @__PURE__ */ new Set();
                J.add(f), t.updateQueue = J;
              } else q.add(f);
              break e;
            } else {
              if ((t & 1) === 0) {
                gu(o, x, t), sa();
                break e;
              }
              f = Error(u(426));
            }
          } else if (Re && c.mode & 1) {
            var Fe = vu(a);
            if (Fe !== null) {
              (Fe.flags & 65536) === 0 && (Fe.flags |= 256), xu(Fe, a, c, o, t), yi(yr(f, c));
              break e;
            }
          }
          o = f = yr(f, c), Ve !== 4 && (Ve = 2), sl === null ? sl = [o] : sl.push(o), o = a;
          do {
            switch (o.tag) {
              case 3:
                o.flags |= 65536, t &= -t, o.lanes |= t;
                var g = mu(o, f, t);
                Us(o, g);
                break e;
              case 1:
                c = f;
                var m = o.type, v = o.stateNode;
                if ((o.flags & 128) === 0 && (typeof m.getDerivedStateFromError == "function" || v !== null && typeof v.componentDidCatch == "function" && (bn === null || !bn.has(v)))) {
                  o.flags |= 65536, t &= -t, o.lanes |= t;
                  var _ = hu(o, c, t);
                  Us(o, _);
                  break e;
                }
            }
            o = o.return;
          } while (o !== null);
        }
        Xu(n);
      } catch (te) {
        t = te, Ue === n && n !== null && (Ue = n = n.return);
        continue;
      }
      break;
    } while (!0);
  }
  function Gu() {
    var e = mo.current;
    return mo.current = ao, e === null ? ao : e;
  }
  function sa() {
    (Ve === 0 || Ve === 3 || Ve === 2) && (Ve = 4), Qe === null || (Hn & 268435455) === 0 && (ho & 268435455) === 0 || Cn(Qe, Ke);
  }
  function ko(e, t) {
    var n = ke;
    ke |= 2;
    var r = Gu();
    (Qe !== e || Ke !== t) && (tn = null, Bn(e, t));
    do
      try {
        cf();
        break;
      } catch (l) {
        Qu(e, l);
      }
    while (!0);
    if (ki(), ke = n, mo.current = r, Ue !== null) throw Error(u(261));
    return Qe = null, Ke = 0, Ve;
  }
  function cf() {
    for (; Ue !== null; ) Zu(Ue);
  }
  function df() {
    for (; Ue !== null && !Dc(); ) Zu(Ue);
  }
  function Zu(e) {
    var t = qu(e.alternate, e, yt);
    e.memoizedProps = e.pendingProps, t === null ? Xu(e) : Ue = t, Ji.current = null;
  }
  function Xu(e) {
    var t = e;
    do {
      var n = t.alternate;
      if (e = t.return, (t.flags & 32768) === 0) {
        if (n = nf(n, t, yt), n !== null) {
          Ue = n;
          return;
        }
      } else {
        if (n = rf(n, t), n !== null) {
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
    var r = je, l = jt.transition;
    try {
      jt.transition = null, je = 1, ff(e, t, n, r);
    } finally {
      jt.transition = l, je = r;
    }
    return null;
  }
  function ff(e, t, n, r) {
    do
      Sr();
    while (Sn !== null);
    if ((ke & 6) !== 0) throw Error(u(327));
    n = e.finishedWork;
    var l = e.finishedLanes;
    if (n === null) return null;
    if (e.finishedWork = null, e.finishedLanes = 0, n === e.current) throw Error(u(177));
    e.callbackNode = null, e.callbackPriority = 0;
    var o = n.lanes | n.childLanes;
    if (Wc(e, o), e === Qe && (Ue = Qe = null, Ke = 0), (n.subtreeFlags & 2064) === 0 && (n.flags & 2064) === 0 || vo || (vo = !0, Ju(Nl, function() {
      return Sr(), null;
    })), o = (n.flags & 15990) !== 0, (n.subtreeFlags & 15990) !== 0 || o) {
      o = jt.transition, jt.transition = null;
      var a = je;
      je = 1;
      var c = ke;
      ke |= 4, Ji.current = null, of(e, n), Au(n, e), _d(si), _l = !!ai, si = ai = null, e.current = n, af(n), Oc(), ke = c, je = a, jt.transition = o;
    } else e.current = n;
    if (vo && (vo = !1, Sn = e, xo = l), o = e.pendingLanes, o === 0 && (bn = null), Ac(n.stateNode), pt(e, Ae()), t !== null) for (r = e.onRecoverableError, n = 0; n < t.length; n++) l = t[n], r(l.value, { componentStack: l.stack, digest: l.digest });
    if (go) throw go = !1, e = na, na = null, e;
    return (xo & 1) !== 0 && e.tag !== 0 && Sr(), o = e.pendingLanes, (o & 1) !== 0 ? e === ra ? ul++ : (ul = 0, ra = e) : ul = 0, xn(), null;
  }
  function Sr() {
    if (Sn !== null) {
      var e = $a(xo), t = jt.transition, n = je;
      try {
        if (jt.transition = null, je = 16 > e ? 16 : e, Sn === null) var r = !1;
        else {
          if (e = Sn, Sn = null, xo = 0, (ke & 6) !== 0) throw Error(u(331));
          var l = ke;
          for (ke |= 4, X = e.current; X !== null; ) {
            var o = X, a = o.child;
            if ((X.flags & 16) !== 0) {
              var c = o.deletions;
              if (c !== null) {
                for (var f = 0; f < c.length; f++) {
                  var x = c[f];
                  for (X = x; X !== null; ) {
                    var j = X;
                    switch (j.tag) {
                      case 0:
                      case 11:
                      case 15:
                        il(8, j, o);
                    }
                    var E = j.child;
                    if (E !== null) E.return = j, X = E;
                    else for (; X !== null; ) {
                      j = X;
                      var C = j.sibling, Q = j.return;
                      if (Lu(j), j === x) {
                        X = null;
                        break;
                      }
                      if (C !== null) {
                        C.return = Q, X = C;
                        break;
                      }
                      X = Q;
                    }
                  }
                }
                var q = o.alternate;
                if (q !== null) {
                  var J = q.child;
                  if (J !== null) {
                    q.child = null;
                    do {
                      var Fe = J.sibling;
                      J.sibling = null, J = Fe;
                    } while (J !== null);
                  }
                }
                X = o;
              }
            }
            if ((o.subtreeFlags & 2064) !== 0 && a !== null) a.return = o, X = a;
            else e: for (; X !== null; ) {
              if (o = X, (o.flags & 2048) !== 0) switch (o.tag) {
                case 0:
                case 11:
                case 15:
                  il(9, o, o.return);
              }
              var g = o.sibling;
              if (g !== null) {
                g.return = o.return, X = g;
                break e;
              }
              X = o.return;
            }
          }
          var m = e.current;
          for (X = m; X !== null; ) {
            a = X;
            var v = a.child;
            if ((a.subtreeFlags & 2064) !== 0 && v !== null) v.return = a, X = v;
            else e: for (a = m; X !== null; ) {
              if (c = X, (c.flags & 2048) !== 0) try {
                switch (c.tag) {
                  case 0:
                  case 11:
                  case 15:
                    po(9, c);
                }
              } catch (te) {
                Ie(c, c.return, te);
              }
              if (c === a) {
                X = null;
                break e;
              }
              var _ = c.sibling;
              if (_ !== null) {
                _.return = c.return, X = _;
                break e;
              }
              X = c.return;
            }
          }
          if (ke = l, xn(), Ht && typeof Ht.onPostCommitFiberRoot == "function") try {
            Ht.onPostCommitFiberRoot(Cl, e);
          } catch {
          }
          r = !0;
        }
        return r;
      } finally {
        je = n, jt.transition = t;
      }
    }
    return !1;
  }
  function Yu(e, t, n) {
    t = yr(n, t), t = mu(e, t, 1), e = wn(e, t, 1), t = st(), e !== null && (Rr(e, 1, t), pt(e, t));
  }
  function Ie(e, t, n) {
    if (e.tag === 3) Yu(e, e, n);
    else for (; t !== null; ) {
      if (t.tag === 3) {
        Yu(t, e, n);
        break;
      } else if (t.tag === 1) {
        var r = t.stateNode;
        if (typeof t.type.getDerivedStateFromError == "function" || typeof r.componentDidCatch == "function" && (bn === null || !bn.has(r))) {
          e = yr(n, e), e = hu(t, e, 1), t = wn(t, e, 1), e = st(), t !== null && (Rr(t, 1, e), pt(t, e));
          break;
        }
      }
      t = t.return;
    }
  }
  function pf(e, t, n) {
    var r = e.pingCache;
    r !== null && r.delete(t), t = st(), e.pingedLanes |= e.suspendedLanes & n, Qe === e && (Ke & n) === n && (Ve === 4 || Ve === 3 && (Ke & 130023424) === Ke && 500 > Ae() - ta ? Bn(e, 0) : ea |= n), pt(e, t);
  }
  function Ku(e, t) {
    t === 0 && ((e.mode & 1) === 0 ? t = 1 : (t = El, El <<= 1, (El & 130023424) === 0 && (El = 4194304)));
    var n = st();
    e = qt(e, t), e !== null && (Rr(e, t, n), pt(e, n));
  }
  function mf(e) {
    var t = e.memoizedState, n = 0;
    t !== null && (n = t.retryLane), Ku(e, n);
  }
  function hf(e, t) {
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
    r !== null && r.delete(t), Ku(e, n);
  }
  var qu;
  qu = function(e, t, n) {
    if (e !== null) if (e.memoizedProps !== t.pendingProps || ut.current) dt = !0;
    else {
      if ((e.lanes & n) === 0 && (t.flags & 128) === 0) return dt = !1, tf(e, t, n);
      dt = (e.flags & 131072) !== 0;
    }
    else dt = !1, Re && (t.flags & 1048576) !== 0 && _s(t, Xl, t.index);
    switch (t.lanes = 0, t.tag) {
      case 2:
        var r = t.type;
        co(e, t), e = t.pendingProps;
        var l = dr(t, Je.current);
        vr(t, n), l = Mi(null, t, r, e, l, n);
        var o = Ri();
        return t.flags |= 1, typeof l == "object" && l !== null && typeof l.render == "function" && l.$$typeof === void 0 ? (t.tag = 1, t.memoizedState = null, t.updateQueue = null, ct(r) ? (o = !0, Ql(t)) : o = !1, t.memoizedState = l.state !== null && l.state !== void 0 ? l.state : null, Ci(t), l.updater = so, t.stateNode = l, l._reactInternals = t, Ai(t, r, e, n), t = Vi(null, t, r, !0, o, n)) : (t.tag = 0, Re && o && hi(t), at(null, t, l, n), t = t.child), t;
      case 16:
        r = t.elementType;
        e: {
          switch (co(e, t), e = t.pendingProps, l = r._init, r = l(r._payload), t.type = r, l = t.tag = vf(r), e = Lt(r, e), l) {
            case 0:
              t = Hi(null, t, r, e, n);
              break e;
            case 1:
              t = Nu(null, t, r, e, n);
              break e;
            case 11:
              t = yu(null, t, r, e, n);
              break e;
            case 14:
              t = wu(null, t, r, Lt(r.type, e), n);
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
        return r = t.type, l = t.pendingProps, l = t.elementType === r ? l : Lt(r, l), Hi(e, t, r, l, n);
      case 1:
        return r = t.type, l = t.pendingProps, l = t.elementType === r ? l : Lt(r, l), Nu(e, t, r, l, n);
      case 3:
        e: {
          if (Cu(t), e === null) throw Error(u(387));
          r = t.pendingProps, o = t.memoizedState, l = o.element, Fs(e, t), to(t, r, null, n);
          var a = t.memoizedState;
          if (r = a.element, o.isDehydrated) if (o = { element: r, isDehydrated: !1, cache: a.cache, pendingSuspenseBoundaries: a.pendingSuspenseBoundaries, transitions: a.transitions }, t.updateQueue.baseState = o, t.memoizedState = o, t.flags & 256) {
            l = yr(Error(u(423)), t), t = ju(e, t, r, n, l);
            break e;
          } else if (r !== l) {
            l = yr(Error(u(424)), t), t = ju(e, t, r, n, l);
            break e;
          } else for (xt = hn(t.stateNode.containerInfo.firstChild), vt = t, Re = !0, Rt = null, n = Is(t, null, r, n), t.child = n; n; ) n.flags = n.flags & -3 | 4096, n = n.sibling;
          else {
            if (mr(), r === l) {
              t = en(e, t, n);
              break e;
            }
            at(e, t, r, n);
          }
          t = t.child;
        }
        return t;
      case 5:
        return Vs(t), e === null && xi(t), r = t.type, l = t.pendingProps, o = e !== null ? e.memoizedProps : null, a = l.children, ui(r, l) ? a = null : o !== null && ui(r, o) && (t.flags |= 32), Su(e, t), at(e, t, a, n), t.child;
      case 6:
        return e === null && xi(t), null;
      case 13:
        return Eu(e, t, n);
      case 4:
        return ji(t, t.stateNode.containerInfo), r = t.pendingProps, e === null ? t.child = hr(t, null, r, n) : at(e, t, r, n), t.child;
      case 11:
        return r = t.type, l = t.pendingProps, l = t.elementType === r ? l : Lt(r, l), yu(e, t, r, l, n);
      case 7:
        return at(e, t, t.pendingProps, n), t.child;
      case 8:
        return at(e, t, t.pendingProps.children, n), t.child;
      case 12:
        return at(e, t, t.pendingProps.children, n), t.child;
      case 10:
        e: {
          if (r = t.type._context, l = t.pendingProps, o = t.memoizedProps, a = l.value, Te(ql, r._currentValue), r._currentValue = a, o !== null) if (Mt(o.value, a)) {
            if (o.children === l.children && !ut.current) {
              t = en(e, t, n);
              break e;
            }
          } else for (o = t.child, o !== null && (o.return = t); o !== null; ) {
            var c = o.dependencies;
            if (c !== null) {
              a = o.child;
              for (var f = c.firstContext; f !== null; ) {
                if (f.context === r) {
                  if (o.tag === 1) {
                    f = Jt(-1, n & -n), f.tag = 2;
                    var x = o.updateQueue;
                    if (x !== null) {
                      x = x.shared;
                      var j = x.pending;
                      j === null ? f.next = f : (f.next = j.next, j.next = f), x.pending = f;
                    }
                  }
                  o.lanes |= n, f = o.alternate, f !== null && (f.lanes |= n), Si(
                    o.return,
                    n,
                    t
                  ), c.lanes |= n;
                  break;
                }
                f = f.next;
              }
            } else if (o.tag === 10) a = o.type === t.type ? null : o.child;
            else if (o.tag === 18) {
              if (a = o.return, a === null) throw Error(u(341));
              a.lanes |= n, c = a.alternate, c !== null && (c.lanes |= n), Si(a, n, t), a = o.sibling;
            } else a = o.child;
            if (a !== null) a.return = o;
            else for (a = o; a !== null; ) {
              if (a === t) {
                a = null;
                break;
              }
              if (o = a.sibling, o !== null) {
                o.return = a.return, a = o;
                break;
              }
              a = a.return;
            }
            o = a;
          }
          at(e, t, l.children, n), t = t.child;
        }
        return t;
      case 9:
        return l = t.type, r = t.pendingProps.children, vr(t, n), l = Nt(l), r = r(l), t.flags |= 1, at(e, t, r, n), t.child;
      case 14:
        return r = t.type, l = Lt(r, t.pendingProps), l = Lt(r.type, l), wu(e, t, r, l, n);
      case 15:
        return ku(e, t, t.type, t.pendingProps, n);
      case 17:
        return r = t.type, l = t.pendingProps, l = t.elementType === r ? l : Lt(r, l), co(e, t), t.tag = 1, ct(r) ? (e = !0, Ql(t)) : e = !1, vr(t, n), fu(t, r, l), Ai(t, r, l, n), Vi(null, t, r, !0, e, n);
      case 19:
        return Tu(e, t, n);
      case 22:
        return bu(e, t, n);
    }
    throw Error(u(156, t.tag));
  };
  function Ju(e, t) {
    return Ut(e, t);
  }
  function gf(e, t, n, r) {
    this.tag = e, this.key = n, this.sibling = this.child = this.return = this.stateNode = this.type = this.elementType = null, this.index = 0, this.ref = null, this.pendingProps = t, this.dependencies = this.memoizedState = this.updateQueue = this.memoizedProps = null, this.mode = r, this.subtreeFlags = this.flags = 0, this.deletions = null, this.childLanes = this.lanes = 0, this.alternate = null;
  }
  function Et(e, t, n, r) {
    return new gf(e, t, n, r);
  }
  function ua(e) {
    return e = e.prototype, !(!e || !e.isReactComponent);
  }
  function vf(e) {
    if (typeof e == "function") return ua(e) ? 1 : 0;
    if (e != null) {
      if (e = e.$$typeof, e === Ce) return 11;
      if (e === le) return 14;
    }
    return 2;
  }
  function jn(e, t) {
    var n = e.alternate;
    return n === null ? (n = Et(e.tag, t, e.key, e.mode), n.elementType = e.elementType, n.type = e.type, n.stateNode = e.stateNode, n.alternate = e, e.alternate = n) : (n.pendingProps = t, n.type = e.type, n.flags = 0, n.subtreeFlags = 0, n.deletions = null), n.flags = e.flags & 14680064, n.childLanes = e.childLanes, n.lanes = e.lanes, n.child = e.child, n.memoizedProps = e.memoizedProps, n.memoizedState = e.memoizedState, n.updateQueue = e.updateQueue, t = e.dependencies, n.dependencies = t === null ? null : { lanes: t.lanes, firstContext: t.firstContext }, n.sibling = e.sibling, n.index = e.index, n.ref = e.ref, n;
  }
  function bo(e, t, n, r, l, o) {
    var a = 2;
    if (r = e, typeof e == "function") ua(e) && (a = 1);
    else if (typeof e == "string") a = 5;
    else e: switch (e) {
      case P:
        return Qn(n.children, l, o, t);
      case V:
        a = 8, l |= 8;
        break;
      case re:
        return e = Et(12, n, t, l | 2), e.elementType = re, e.lanes = o, e;
      case Se:
        return e = Et(13, n, t, l), e.elementType = Se, e.lanes = o, e;
      case B:
        return e = Et(19, n, t, l), e.elementType = B, e.lanes = o, e;
      case fe:
        return So(n, l, o, t);
      default:
        if (typeof e == "object" && e !== null) switch (e.$$typeof) {
          case T:
            a = 10;
            break e;
          case Ee:
            a = 9;
            break e;
          case Ce:
            a = 11;
            break e;
          case le:
            a = 14;
            break e;
          case ve:
            a = 16, r = null;
            break e;
        }
        throw Error(u(130, e == null ? e : typeof e, ""));
    }
    return t = Et(a, n, t, l), t.elementType = e, t.type = r, t.lanes = o, t;
  }
  function Qn(e, t, n, r) {
    return e = Et(7, e, r, t), e.lanes = n, e;
  }
  function So(e, t, n, r) {
    return e = Et(22, e, r, t), e.elementType = fe, e.lanes = n, e.stateNode = { isHidden: !1 }, e;
  }
  function ca(e, t, n) {
    return e = Et(6, e, null, t), e.lanes = n, e;
  }
  function da(e, t, n) {
    return t = Et(4, e.children !== null ? e.children : [], e.key, t), t.lanes = n, t.stateNode = { containerInfo: e.containerInfo, pendingChildren: null, implementation: e.implementation }, t;
  }
  function xf(e, t, n, r, l) {
    this.tag = t, this.containerInfo = e, this.finishedWork = this.pingCache = this.current = this.pendingChildren = null, this.timeoutHandle = -1, this.callbackNode = this.pendingContext = this.context = null, this.callbackPriority = 0, this.eventTimes = Io(0), this.expirationTimes = Io(-1), this.entangledLanes = this.finishedLanes = this.mutableReadLanes = this.expiredLanes = this.pingedLanes = this.suspendedLanes = this.pendingLanes = 0, this.entanglements = Io(0), this.identifierPrefix = r, this.onRecoverableError = l, this.mutableSourceEagerHydrationData = null;
  }
  function fa(e, t, n, r, l, o, a, c, f) {
    return e = new xf(e, t, n, c, f), t === 1 ? (t = 1, o === !0 && (t |= 8)) : t = 0, o = Et(3, null, null, t), e.current = o, o.stateNode = e, o.memoizedState = { element: r, isDehydrated: n, cache: null, transitions: null, pendingSuspenseBoundaries: null }, Ci(o), e;
  }
  function yf(e, t, n) {
    var r = 3 < arguments.length && arguments[3] !== void 0 ? arguments[3] : null;
    return { $$typeof: L, key: r == null ? null : "" + r, children: e, containerInfo: t, implementation: n };
  }
  function ec(e) {
    if (!e) return vn;
    e = e._reactInternals;
    e: {
      if (p(e) !== e || e.tag !== 1) throw Error(u(170));
      var t = e;
      do {
        switch (t.tag) {
          case 3:
            t = t.stateNode.context;
            break e;
          case 1:
            if (ct(t.type)) {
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
      if (ct(n)) return zs(e, n, t);
    }
    return t;
  }
  function tc(e, t, n, r, l, o, a, c, f) {
    return e = fa(n, r, !0, e, l, o, a, c, f), e.context = ec(null), n = e.current, r = st(), l = Nn(n), o = Jt(r, l), o.callback = t ?? null, wn(n, o, l), e.current.lanes = l, Rr(e, l, r), pt(e, r), e;
  }
  function No(e, t, n, r) {
    var l = t.current, o = st(), a = Nn(l);
    return n = ec(n), t.context === null ? t.context = n : t.pendingContext = n, t = Jt(o, a), t.payload = { element: e }, r = r === void 0 ? null : r, r !== null && (t.callback = r), e = wn(l, t, a), e !== null && ($t(e, l, a, o), eo(e, l, a)), a;
  }
  function Co(e) {
    if (e = e.current, !e.child) return null;
    switch (e.child.tag) {
      case 5:
        return e.child.stateNode;
      default:
        return e.child.stateNode;
    }
  }
  function nc(e, t) {
    if (e = e.memoizedState, e !== null && e.dehydrated !== null) {
      var n = e.retryLane;
      e.retryLane = n !== 0 && n < t ? n : t;
    }
  }
  function pa(e, t) {
    nc(e, t), (e = e.alternate) && nc(e, t);
  }
  function wf() {
    return null;
  }
  var rc = typeof reportError == "function" ? reportError : function(e) {
    console.error(e);
  };
  function ma(e) {
    this._internalRoot = e;
  }
  jo.prototype.render = ma.prototype.render = function(e) {
    var t = this._internalRoot;
    if (t === null) throw Error(u(409));
    No(e, t, null, null);
  }, jo.prototype.unmount = ma.prototype.unmount = function() {
    var e = this._internalRoot;
    if (e !== null) {
      this._internalRoot = null;
      var t = e.containerInfo;
      Vn(function() {
        No(null, e, null, null);
      }), t[Zt] = null;
    }
  };
  function jo(e) {
    this._internalRoot = e;
  }
  jo.prototype.unstable_scheduleHydration = function(e) {
    if (e) {
      var t = Fa();
      e = { blockedOn: null, target: e, priority: t };
      for (var n = 0; n < fn.length && t !== 0 && t < fn[n].priority; n++) ;
      fn.splice(n, 0, e), n === 0 && Va(e);
    }
  };
  function ha(e) {
    return !(!e || e.nodeType !== 1 && e.nodeType !== 9 && e.nodeType !== 11);
  }
  function Eo(e) {
    return !(!e || e.nodeType !== 1 && e.nodeType !== 9 && e.nodeType !== 11 && (e.nodeType !== 8 || e.nodeValue !== " react-mount-point-unstable "));
  }
  function lc() {
  }
  function kf(e, t, n, r, l) {
    if (l) {
      if (typeof r == "function") {
        var o = r;
        r = function() {
          var x = Co(a);
          o.call(x);
        };
      }
      var a = tc(t, r, e, 0, null, !1, !1, "", lc);
      return e._reactRootContainer = a, e[Zt] = a.current, Gr(e.nodeType === 8 ? e.parentNode : e), Vn(), a;
    }
    for (; l = e.lastChild; ) e.removeChild(l);
    if (typeof r == "function") {
      var c = r;
      r = function() {
        var x = Co(f);
        c.call(x);
      };
    }
    var f = fa(e, 0, !1, null, null, !1, !1, "", lc);
    return e._reactRootContainer = f, e[Zt] = f.current, Gr(e.nodeType === 8 ? e.parentNode : e), Vn(function() {
      No(t, f, n, r);
    }), f;
  }
  function zo(e, t, n, r, l) {
    var o = n._reactRootContainer;
    if (o) {
      var a = o;
      if (typeof l == "function") {
        var c = l;
        l = function() {
          var f = Co(a);
          c.call(f);
        };
      }
      No(t, a, e, l);
    } else a = kf(n, t, e, l, r);
    return Co(a);
  }
  Ia = function(e) {
    switch (e.tag) {
      case 3:
        var t = e.stateNode;
        if (t.current.memoizedState.isDehydrated) {
          var n = Mr(t.pendingLanes);
          n !== 0 && (Ao(t, n | 1), pt(t, Ae()), (ke & 6) === 0 && (br = Ae() + 500, xn()));
        }
        break;
      case 13:
        Vn(function() {
          var r = qt(e, 1);
          if (r !== null) {
            var l = st();
            $t(r, e, 1, l);
          }
        }), pa(e, 1);
    }
  }, Fo = function(e) {
    if (e.tag === 13) {
      var t = qt(e, 134217728);
      if (t !== null) {
        var n = st();
        $t(t, e, 134217728, n);
      }
      pa(e, 134217728);
    }
  }, Aa = function(e) {
    if (e.tag === 13) {
      var t = Nn(e), n = qt(e, t);
      if (n !== null) {
        var r = st();
        $t(n, e, t, r);
      }
      pa(e, t);
    }
  }, Fa = function() {
    return je;
  }, Ua = function(e, t) {
    var n = je;
    try {
      return je = e, t();
    } finally {
      je = n;
    }
  }, Pr = function(e, t, n) {
    switch (t) {
      case "input":
        if (Yn(e, n), t = n.name, n.type === "radio" && t != null) {
          for (n = e; n.parentNode; ) n = n.parentNode;
          for (n = n.querySelectorAll("input[name=" + JSON.stringify("" + t) + '][type="radio"]'), t = 0; t < n.length; t++) {
            var r = n[t];
            if (r !== e && r.form === e.form) {
              var l = Bl(r);
              if (!l) throw Error(u(90));
              Cr(r), Yn(r, l);
            }
          }
        }
        break;
      case "textarea":
        jr(e, n);
        break;
      case "select":
        t = n.value, t != null && ht(e, !!n.multiple, t, !1);
    }
  }, wl = ia, kl = Vn;
  var bf = { usingClientEntryPoint: !1, Events: [Yr, ur, Bl, yl, Jn, ia] }, cl = { findFiberByHostInstance: Dn, bundleType: 0, version: "18.3.1", rendererPackageName: "react-dom" }, Sf = { bundleType: cl.bundleType, version: cl.version, rendererPackageName: cl.rendererPackageName, rendererConfig: cl.rendererConfig, overrideHookState: null, overrideHookStateDeletePath: null, overrideHookStateRenamePath: null, overrideProps: null, overridePropsDeletePath: null, overridePropsRenamePath: null, setErrorHandler: null, setSuspenseHandler: null, scheduleUpdate: null, currentDispatcherRef: U.ReactCurrentDispatcher, findHostInstanceByFiber: function(e) {
    return e = Pe(e), e === null ? null : e.stateNode;
  }, findFiberByHostInstance: cl.findFiberByHostInstance || wf, findHostInstancesForRefresh: null, scheduleRefresh: null, scheduleRoot: null, setRefreshHandler: null, getCurrentFiber: null, reconcilerVersion: "18.3.1-next-f1338f8080-20240426" };
  if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u") {
    var To = __REACT_DEVTOOLS_GLOBAL_HOOK__;
    if (!To.isDisabled && To.supportsFiber) try {
      Cl = To.inject(Sf), Ht = To;
    } catch {
    }
  }
  return mt.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED = bf, mt.createPortal = function(e, t) {
    var n = 2 < arguments.length && arguments[2] !== void 0 ? arguments[2] : null;
    if (!ha(t)) throw Error(u(200));
    return yf(e, t, null, n);
  }, mt.createRoot = function(e, t) {
    if (!ha(e)) throw Error(u(299));
    var n = !1, r = "", l = rc;
    return t != null && (t.unstable_strictMode === !0 && (n = !0), t.identifierPrefix !== void 0 && (r = t.identifierPrefix), t.onRecoverableError !== void 0 && (l = t.onRecoverableError)), t = fa(e, 1, !1, null, null, n, !1, r, l), e[Zt] = t.current, Gr(e.nodeType === 8 ? e.parentNode : e), new ma(t);
  }, mt.findDOMNode = function(e) {
    if (e == null) return null;
    if (e.nodeType === 1) return e;
    var t = e._reactInternals;
    if (t === void 0)
      throw typeof e.render == "function" ? Error(u(188)) : (e = Object.keys(e).join(","), Error(u(268, e)));
    return e = Pe(t), e = e === null ? null : e.stateNode, e;
  }, mt.flushSync = function(e) {
    return Vn(e);
  }, mt.hydrate = function(e, t, n) {
    if (!Eo(t)) throw Error(u(200));
    return zo(null, e, t, !0, n);
  }, mt.hydrateRoot = function(e, t, n) {
    if (!ha(e)) throw Error(u(405));
    var r = n != null && n.hydratedSources || null, l = !1, o = "", a = rc;
    if (n != null && (n.unstable_strictMode === !0 && (l = !0), n.identifierPrefix !== void 0 && (o = n.identifierPrefix), n.onRecoverableError !== void 0 && (a = n.onRecoverableError)), t = tc(t, null, e, 1, n ?? null, l, !1, o, a), e[Zt] = t.current, Gr(e), r) for (e = 0; e < r.length; e++) n = r[e], l = n._getVersion, l = l(n._source), t.mutableSourceEagerHydrationData == null ? t.mutableSourceEagerHydrationData = [n, l] : t.mutableSourceEagerHydrationData.push(
      n,
      l
    );
    return new jo(t);
  }, mt.render = function(e, t, n) {
    if (!Eo(t)) throw Error(u(200));
    return zo(null, e, t, !1, n);
  }, mt.unmountComponentAtNode = function(e) {
    if (!Eo(e)) throw Error(u(40));
    return e._reactRootContainer ? (Vn(function() {
      zo(null, null, e, !1, function() {
        e._reactRootContainer = null, e[Zt] = null;
      });
    }), !0) : !1;
  }, mt.unstable_batchedUpdates = ia, mt.unstable_renderSubtreeIntoContainer = function(e, t, n, r) {
    if (!Eo(n)) throw Error(u(200));
    if (e == null || e._reactInternals === void 0) throw Error(u(38));
    return zo(e, t, n, !1, r);
  }, mt.version = "18.3.1-next-f1338f8080-20240426", mt;
}
var fc;
function Rf() {
  if (fc) return xa.exports;
  fc = 1;
  function s() {
    if (!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" || typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"))
      try {
        __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(s);
      } catch (h) {
        console.error(h);
      }
  }
  return s(), xa.exports = Mf(), xa.exports;
}
var pc;
function Lf() {
  if (pc) return Po;
  pc = 1;
  var s = Rf();
  return Po.createRoot = s.createRoot, Po.hydrateRoot = s.hydrateRoot, Po;
}
var Df = Lf();
/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Of = (s) => s.replace(/([a-z0-9])([A-Z])/g, "$1-$2").toLowerCase(), Sc = (...s) => s.filter((h, u, M) => !!h && h.trim() !== "" && M.indexOf(h) === u).join(" ").trim();
/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
var $f = {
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
const If = k.forwardRef(
  ({
    color: s = "currentColor",
    size: h = 24,
    strokeWidth: u = 2,
    absoluteStrokeWidth: M,
    className: N = "",
    children: w,
    iconNode: ne,
    ...Z
  }, z) => k.createElement(
    "svg",
    {
      ref: z,
      ...$f,
      width: h,
      height: h,
      stroke: s,
      strokeWidth: M ? Number(u) * 24 / Number(h) : u,
      className: Sc("lucide", N),
      ...Z
    },
    [
      ...ne.map(([W, Y]) => k.createElement(W, Y)),
      ...Array.isArray(w) ? w : [w]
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
  const u = k.forwardRef(
    ({ className: M, ...N }, w) => k.createElement(If, {
      ref: w,
      iconNode: h,
      className: Sc(`lucide-${Of(s)}`, M),
      ...N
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
const Af = ze("Calendar", [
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
const _a = ze("Camera", [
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
const Ff = ze("Check", [["path", { d: "M20 6 9 17l-5-5", key: "1gmf2c" }]]);
/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const ja = ze("ChevronLeft", [
  ["path", { d: "m15 18-6-6 6-6", key: "1wnfg3" }]
]);
/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Ea = ze("ChevronRight", [
  ["path", { d: "m9 18 6-6-6-6", key: "mthhwq" }]
]);
/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Uf = ze("Clock", [
  ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
  ["polyline", { points: "12 6 12 12 16 14", key: "68esgv" }]
]);
/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Hf = ze("Cpu", [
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
const Vf = ze("Crosshair", [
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
const Mo = ze("Download", [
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
const Bf = ze("HardDrive", [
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
const Ro = ze("History", [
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
const Wf = ze("LayoutGrid", [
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
const Qf = ze("LogOut", [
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
const Gf = ze("Menu", [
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
const Zf = ze("Network", [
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
const Nr = ze("RefreshCw", [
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
const za = ze("Scissors", [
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
const Xf = ze("Settings", [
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
const Nc = ze("Shield", [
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
const Cc = ze("Video", [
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
const Yf = ze("Volume2", [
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
const Kf = ze("VolumeX", [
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
const qf = ze("X", [
  ["path", { d: "M18 6 6 18", key: "1bl5f8" }],
  ["path", { d: "m6 6 12 12", key: "d8bk6v" }]
]);
/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const jc = ze("ZoomIn", [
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
const Ec = ze("ZoomOut", [
  ["circle", { cx: "11", cy: "11", r: "8", key: "4ej97u" }],
  ["line", { x1: "21", x2: "16.65", y1: "21", y2: "16.65", key: "13gj7c" }],
  ["line", { x1: "8", x2: "14", y1: "11", y2: "11", key: "durymu" }]
]);
let hl = null;
function ka(s) {
  hl = s;
}
function fl() {
  return hl !== null;
}
async function ml(s, h) {
  const u = hl == null ? void 0 : hl();
  return u ? u.fetchWithAuth(`/api/life_dvr${s}`, h) : fetch(`api${s}`, {
    credentials: "same-origin",
    ...h
  });
}
async function nn(s, h) {
  const u = await ml(s, {
    ...h,
    headers: {
      "Content-Type": "application/json",
      ...(h == null ? void 0 : h.headers) ?? {}
    }
  });
  if (u.status === 401)
    throw new Error("UNAUTHORIZED");
  const M = await u.text(), N = M ? JSON.parse(M) : {};
  if (!u.ok)
    throw new Error(N.error || `HTTP ${u.status}`);
  return N;
}
async function _o(s, h) {
  return (await nn("/sign", {
    method: "POST",
    body: JSON.stringify({ path: s }),
    signal: h
  })).url;
}
const Ze = {
  me: () => nn("/auth/me"),
  login: (s, h) => nn("/auth/login", {
    method: "POST",
    body: JSON.stringify({ username: s, password: h })
  }),
  logout: () => nn("/auth/logout", { method: "POST" }),
  systemStatus: () => nn("/system/status"),
  channels: () => nn("/channels"),
  playbackDates: (s, h = !1) => nn(
    `/playback/dates?channel=${s}${h ? "&refresh=1" : ""}`
  ),
  playbackFiles: (s, h) => nn(
    `/playback/files?channel=${s}&date=${encodeURIComponent(h)}`
  ),
  settings: () => nn("/settings"),
  async negotiateWebRTC(s, h, u) {
    const M = await ml(`/live/${s}/webrtc`, {
      method: "POST",
      headers: { "Content-Type": "application/sdp" },
      body: h,
      signal: u
    });
    if (M.status === 401)
      throw new Error("UNAUTHORIZED");
    const N = await M.text();
    if (!M.ok)
      throw new Error(N || `WebRTC signaling failed (${M.status})`);
    return N;
  },
  resolveLiveStreamUrl: (s, h) => fl() ? _o(`/api/life_dvr/live/${s}/stream.mp4`, h) : Promise.resolve(`api/live/${s}/stream.mp4`),
  fetchLiveStream: (s, h) => ml(`/live/${s}/stream.mp4`, { signal: h }),
  resolveLiveSnapshotUrl: (s, h) => fl() ? _o(`/api/life_dvr/live/${s}/snapshot`, h) : Promise.resolve(`api/live/${s}/snapshot?t=${Date.now()}`),
  fetchPlaybackStream: (s, h, u, M, N) => fl() ? ml(`/playback/stream/${s}/${h}/${u}/${M}`, { signal: N }) : ml(
    `/playback/stream?channel=${s}&start=${h}&stop=${u}&seek=${M}`,
    { signal: N }
  ),
  resolvePlaybackStreamUrl: (s, h, u, M, N) => fl() ? _o(
    `/api/life_dvr/playback/stream/${s}/${h}/${u}/${M}`,
    N
  ) : Promise.resolve(
    `api/playback/stream?channel=${s}&start=${h}&stop=${u}&seek=${M}`
  ),
  resolvePlaybackDownloadUrl: (s, h, u, M) => fl() ? _o(`/api/life_dvr/playback/download/${s}/${h}/${u}`, M) : Promise.resolve(
    `api/playback/download?channel=${s}&start=${h}&stop=${u}`
  )
};
function Pn(s) {
  return new Date(s * 1e3).toLocaleTimeString("it-IT", {
    timeZone: "UTC",
    hour12: !1
  });
}
function gc(s) {
  return s <= 0 ? "0 MB" : `${(s / (1024 * 1024)).toFixed(1)} MB`;
}
function Jf({ onSuccess: s }) {
  const [h, u] = k.useState("admin"), [M, N] = k.useState(""), [w, ne] = k.useState(""), [Z, z] = k.useState(!1), W = async (Y) => {
    Y.preventDefault(), ne(""), z(!0);
    try {
      const $ = await Ze.login(h.trim(), M);
      s($.user);
    } catch ($) {
      ne($ instanceof Error ? $.message : "Errore di autenticazione");
    } finally {
      z(!1);
    }
  };
  return /* @__PURE__ */ i.jsx("div", { className: "login-wrap", children: /* @__PURE__ */ i.jsxs("form", { className: "card login-card", onSubmit: W, children: [
    /* @__PURE__ */ i.jsxs("div", { className: "brand-area", style: { marginBottom: 4 }, children: [
      /* @__PURE__ */ i.jsx("div", { className: "logo-mark", children: /* @__PURE__ */ i.jsx(Nc, { size: 18 }) }),
      /* @__PURE__ */ i.jsxs("div", { children: [
        /* @__PURE__ */ i.jsx("div", { className: "brand-title", children: "Life DVR" }),
        /* @__PURE__ */ i.jsx("div", { style: { fontSize: 12, color: "var(--muted)" }, children: "Console NVR & Playback" })
      ] })
    ] }),
    /* @__PURE__ */ i.jsxs("div", { className: "field", children: [
      /* @__PURE__ */ i.jsx("label", { htmlFor: "username", children: "Utente" }),
      /* @__PURE__ */ i.jsx(
        "input",
        {
          id: "username",
          className: "input",
          value: h,
          onChange: (Y) => u(Y.target.value),
          autoComplete: "username",
          required: !0
        }
      )
    ] }),
    /* @__PURE__ */ i.jsxs("div", { className: "field", children: [
      /* @__PURE__ */ i.jsx("label", { htmlFor: "password", children: "Password" }),
      /* @__PURE__ */ i.jsx(
        "input",
        {
          id: "password",
          type: "password",
          className: "input",
          value: M,
          onChange: (Y) => N(Y.target.value),
          autoComplete: "current-password",
          required: !0
        }
      )
    ] }),
    w && /* @__PURE__ */ i.jsx("div", { className: "alert-err", style: { padding: "8px 10px", fontSize: 12.5 }, children: w === "UNAUTHORIZED" ? "Credenziali non valide" : w }),
    /* @__PURE__ */ i.jsx("button", { className: "btn solid", type: "submit", disabled: Z, style: { padding: "10px 14px", fontWeight: 600 }, children: Z ? "Accesso..." : "Accedi" })
  ] }) });
}
const zc = "data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7";
function ep() {
  if (typeof window > "u") return null;
  const s = window;
  return s.MediaSource ?? s.ManagedMediaSource ?? null;
}
function tp(s) {
  const h = new DataView(s.buffer, s.byteOffset, s.byteLength);
  let u = 0;
  for (; u + 8 <= s.byteLength; ) {
    const M = h.getUint32(u, !1);
    if (M < 8)
      return [new Uint8Array(s), new Uint8Array(0)];
    if (u + M > s.byteLength)
      break;
    u += M;
  }
  return u === 0 ? [null, new Uint8Array(s)] : [new Uint8Array(s.subarray(0, u)), new Uint8Array(s.subarray(u))];
}
function np(s, h) {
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
async function Tc({
  video: s,
  signal: h,
  isLive: u,
  fetchResponse: M,
  onUnsupported: N,
  onAutoMuted: w,
  onProgress: ne,
  onBufferReady: Z,
  onStreamEnd: z
}) {
  let W = null, Y = null;
  const $ = () => {
    Y && (Y.cancel().catch(() => {
    }), Y = null), s.pause(), s.srcObject = null, s.hasAttribute("src") && (s.removeAttribute("src"), s.load()), W && (URL.revokeObjectURL(W), W = null);
  }, S = ep();
  if (!S)
    return N(), $;
  const ue = await M(h);
  if (ue.status === 401)
    throw new Error("UNAUTHORIZED");
  if (!ue.ok || !ue.body) {
    let P = `HTTP ${ue.status}`;
    try {
      const V = await ue.text();
      V && (P = JSON.parse(V).error || V);
    } catch {
    }
    throw new Error(P);
  }
  const O = [
    ue.headers.get("Content-Type") || "",
    'video/mp4; codecs="avc1.42001F"',
    'video/mp4; codecs="avc1.42E01E"',
    'video/mp4; codecs="avc1.640029"'
  ].filter(Boolean).find((P) => S.isTypeSupported(P));
  if (!O)
    return ue.body.cancel().catch(() => {
    }), N(), $;
  const de = new S();
  if (W = URL.createObjectURL(de), s.src = W, await new Promise((P, V) => {
    const re = () => {
      de.removeEventListener("sourceopen", re), P();
    }, T = () => V(new DOMException("Aborted", "AbortError"));
    if (h.aborted) {
      T();
      return;
    }
    h.addEventListener("abort", T, { once: !0 }), de.addEventListener("sourceopen", re, { once: !0 });
  }), h.aborted || de.readyState !== "open")
    return $;
  const G = de.addSourceBuffer(O);
  Y = ue.body.getReader();
  const we = () => {
    Y == null || Y.cancel().catch(() => {
    });
  };
  h.addEventListener("abort", we, { once: !0 });
  let U = new Uint8Array(0), ye = 0, L = !1;
  try {
    for (; !h.aborted; ) {
      const P = s.paused ? 35 : 25;
      for (; !u && !h.aborted && de.readyState === "open" && G.buffered.length > 0 && G.buffered.end(G.buffered.length - 1) - s.currentTime > P; )
        await new Promise((B) => window.setTimeout(B, 250));
      if (h.aborted || de.readyState !== "open") break;
      const { done: V, value: re } = await Y.read();
      if (V) break;
      if (!re || re.byteLength === 0) continue;
      U = np(U, re);
      const [T, Ee] = tp(U);
      if (U = Ee, !T || T.byteLength === 0) continue;
      if (de.readyState !== "open" || (await Gn(G), h.aborted || de.readyState !== "open")) break;
      const Ce = u ? 2 : 12, Se = u ? 5 : 25;
      if (ye % 20 === 0 && G.buffered.length > 0 && !G.updating) {
        const B = G.buffered.start(0);
        s.currentTime - B > Se && (G.remove(0, s.currentTime - Ce), await Gn(G));
      }
      if (h.aborted || de.readyState !== "open") break;
      try {
        G.appendBuffer(T), await Gn(G);
      } catch (B) {
        if (B instanceof DOMException && B.name === "QuotaExceededError" && G.buffered.length > 0 && s.currentTime - G.buffered.start(0) > 2) {
          if (await Gn(G), G.remove(0, Math.max(G.buffered.start(0), s.currentTime - 2)), await Gn(G), h.aborted || de.readyState !== "open") break;
          G.appendBuffer(T), await Gn(G);
        } else
          throw B;
      }
      if (ye++, Z == null || Z(), ne == null || ne(), u) {
        if (s.paused && G.buffered.length > 0 && vc(s, w), G.buffered.length > 0) {
          const B = G.buffered.end(G.buffered.length - 1), le = G.buffered.start(0);
          B - s.currentTime > 1.2 && (s.currentTime = Math.max(le, B - 0.15));
        }
      } else !L && G.buffered.length > 0 && (L = !0, vc(s, w));
    }
  } finally {
    h.removeEventListener("abort", we);
  }
  if (!h.aborted && de.readyState === "open") {
    await Gn(G);
    const P = G.buffered.length > 0 ? G.buffered.end(G.buffered.length - 1) : 0;
    if (de.readyState === "open")
      try {
        de.endOfStream();
      } catch {
      }
    if (ye === 0)
      throw new Error("Nessun fotogramma ricevuto dallo stream playback");
    z == null || z({ chunksAppended: ye, bufferedEndSec: P });
  }
  return $;
}
const kt = 1, Pc = 4, xc = 0.5;
function Ta(s, h, u) {
  return Math.max(h, Math.min(u, s));
}
function ba(s, h, u) {
  if (h <= 1 || !s) return { x: 0, y: 0 };
  const M = s.clientWidth, N = s.clientHeight, w = Math.max(0, M * (h - 1) / 2), ne = Math.max(0, N * (h - 1) / 2);
  return {
    x: Ta(u.x, -w, w),
    y: Ta(u.y, -ne, ne)
  };
}
function yc(s, h) {
  return Math.hypot(s.clientX - h.clientX, s.clientY - h.clientY);
}
function _c(s) {
  const h = k.useRef(null), [u, M] = k.useState(kt), [N, w] = k.useState({ x: 0, y: 0 }), [ne, Z] = k.useState(!1), z = k.useRef(kt), W = k.useRef({ active: !1, pointerId: -1, startX: 0, startY: 0, origPanX: 0, origPanY: 0, moved: !1 }), Y = k.useRef({ active: !1, startDist: 0, startZoom: kt }), $ = k.useRef(!1), S = k.useCallback((L) => {
    const P = Math.round(Ta(L, kt, Pc) * 100) / 100;
    z.current = P, M(P), w((V) => ba(h.current, P, V));
  }, []), ue = k.useCallback(() => {
    z.current = kt, M(kt), w({ x: 0, y: 0 }), Z(!1), W.current.active = !1, Y.current.active = !1;
  }, []);
  k.useEffect(() => {
    ue();
  }, [s, ue]), k.useEffect(() => {
    const L = h.current;
    if (!L || typeof ResizeObserver > "u") return;
    const P = new ResizeObserver(() => {
      w((V) => ba(L, z.current, V));
    });
    return P.observe(L), () => P.disconnect();
  }, []), k.useEffect(() => {
    const L = h.current;
    if (!L) return;
    const P = (T) => {
      if (T.touches.length === 2) {
        T.preventDefault();
        const Ee = yc(T.touches[0], T.touches[1]);
        Ee > 0 && (Y.current = {
          active: !0,
          startDist: Ee,
          startZoom: z.current
        }, W.current.active = !1, Z(!1), $.current = !0);
      }
    }, V = (T) => {
      if (T.touches.length >= 2) {
        T.preventDefault();
        const Ee = yc(T.touches[0], T.touches[1]);
        if (!Y.current.active) {
          Ee > 0 && (Y.current = {
            active: !0,
            startDist: Ee,
            startZoom: z.current
          });
          return;
        }
        Y.current.startDist > 0 && S(Y.current.startZoom * (Ee / Y.current.startDist));
      }
    }, re = (T) => {
      T.touches.length < 2 && Y.current.active && (Y.current.active = !1, window.setTimeout(() => {
        $.current = !1;
      }, 80));
    };
    return L.addEventListener("touchstart", P, { passive: !1 }), L.addEventListener("touchmove", V, { passive: !1 }), L.addEventListener("touchend", re), L.addEventListener("touchcancel", re), () => {
      L.removeEventListener("touchstart", P), L.removeEventListener("touchmove", V), L.removeEventListener("touchend", re), L.removeEventListener("touchcancel", re);
    };
  }, [S]);
  const ge = k.useCallback(() => {
    S(z.current + xc);
  }, [S]), oe = k.useCallback(() => {
    S(z.current - xc);
  }, [S]), O = k.useCallback(
    (L) => {
      const P = typeof document < "u" && document.fullscreenElement !== null;
      if (z.current <= kt && !L.ctrlKey && !P) return;
      L.preventDefault(), L.stopPropagation();
      const V = L.deltaY < 0 ? 0.25 : -0.25;
      S(z.current + V);
    },
    [S]
  ), de = k.useCallback(
    (L) => {
      var P, V;
      Y.current.active || L.button !== 0 && L.pointerType === "mouse" || z.current > kt && ((V = (P = L.currentTarget).setPointerCapture) == null || V.call(P, L.pointerId), W.current = {
        active: !0,
        pointerId: L.pointerId,
        startX: L.clientX,
        startY: L.clientY,
        origPanX: N.x,
        origPanY: N.y,
        moved: !1
      }, Z(!0));
    },
    [N]
  ), G = k.useCallback((L) => {
    if (!Y.current.active && W.current.active && W.current.pointerId === L.pointerId && z.current > kt) {
      const P = L.clientX - W.current.startX, V = L.clientY - W.current.startY;
      (Math.abs(P) > 4 || Math.abs(V) > 4) && (W.current.moved = !0, $.current = !0);
      const re = ba(h.current, z.current, {
        x: W.current.origPanX + P,
        y: W.current.origPanY + V
      });
      w(re);
    }
  }, []), we = k.useCallback((L) => {
    W.current.active && W.current.pointerId === L.pointerId && (W.current.active = !1, Z(!1)), $.current && window.setTimeout(() => {
      $.current = !1;
    }, 60);
  }, []), U = k.useCallback(() => $.current ? ($.current = !1, !0) : !1, []), ye = u > kt ? {
    transform: `translate3d(${N.x.toFixed(1)}px, ${N.y.toFixed(1)}px, 0) scale(${u})`,
    transformOrigin: "center center"
  } : void 0;
  return {
    viewportRef: h,
    zoom: u,
    isZoomed: u > kt,
    dragging: ne,
    videoStyle: ye,
    zoomIn: ge,
    zoomOut: oe,
    resetZoom: ue,
    consumeDragClick: U,
    bindViewport: {
      onWheel: O,
      onPointerDown: de,
      onPointerMove: G,
      onPointerUp: we,
      onPointerCancel: we
    }
  };
}
function Mc({ zoom: s, onZoomIn: h, onZoomOut: u, onReset: M, compact: N = !1 }) {
  const w = s > kt;
  return /* @__PURE__ */ i.jsxs(
    "div",
    {
      className: `zoom-ctrl ${N ? "compact" : ""}`,
      onClick: (ne) => ne.stopPropagation(),
      onDoubleClick: (ne) => ne.stopPropagation(),
      children: [
        w && /* @__PURE__ */ i.jsxs(i.Fragment, { children: [
          /* @__PURE__ */ i.jsx(
            "button",
            {
              type: "button",
              className: "zoom-btn",
              onClick: u,
              disabled: s <= kt,
              title: "Riduci zoom",
              "aria-label": "Riduci zoom",
              children: /* @__PURE__ */ i.jsx(Ec, { size: N ? 12 : 13 })
            }
          ),
          /* @__PURE__ */ i.jsxs(
            "button",
            {
              type: "button",
              className: "zoom-val mono",
              onClick: M,
              title: "Ripristina zoom 1×",
              children: [
                s.toFixed(1).replace(/\.0$/, ""),
                "×"
              ]
            }
          )
        ] }),
        /* @__PURE__ */ i.jsx(
          "button",
          {
            type: "button",
            className: "zoom-btn",
            onClick: h,
            disabled: s >= Pc,
            title: "Ingrandisci (zoom)",
            "aria-label": "Ingrandisci",
            children: /* @__PURE__ */ i.jsx(jc, { size: N ? 12 : 13 })
          }
        )
      ]
    }
  );
}
function rp(s) {
  if (s === "localhost" || s === "127.0.0.1" || s.endsWith(".local") || /^10\./.test(s) || /^192\.168\./.test(s)) return !0;
  const h = /^172\.(\d+)\./.exec(s);
  return h ? Number(h[1]) >= 16 && Number(h[1]) <= 31 : !1;
}
function lp() {
  return typeof window > "u" || rp(window.location.hostname) ? "webrtc" : "fmp4";
}
function wc(s, h) {
  const u = document.createElement("a");
  u.href = s, u.download = h, document.body.appendChild(u), u.click(), u.remove();
}
function op({
  channel: s,
  encoding: h,
  selected: u = !1,
  featured: M = !1,
  focusTitle: N,
  globalRetryTick: w = 0,
  onSelect: ne,
  onFocus: Z,
  onOpenPlayback: z,
  onStatusChange: W
}) {
  const Y = k.useRef(null), $ = k.useRef(null), S = _c(s.userChannel), [ue, ge] = k.useState(lp), [oe, O] = k.useState("connecting"), [de, G] = k.useState(""), [we, U] = k.useState(""), [ye, L] = k.useState(0), [P, V] = k.useState(null);
  k.useEffect(() => {
    W == null || W(s.userChannel, oe, ue);
  }, [s.userChannel, oe, ue, W]), k.useEffect(() => {
    const B = new AbortController();
    let le = null, ve = null, fe = null, R = null, A = !1;
    const I = () => {
      ve !== null && (window.clearTimeout(ve), ve = null), fe !== null && (window.clearTimeout(fe), fe = null);
    }, d = () => {
      I(), R == null || R(), R = null;
      const D = $.current;
      D && (D.pause(), D.srcObject = null, D.hasAttribute("src") && (D.removeAttribute("src"), D.load())), le && (le.onconnectionstatechange = null, le.ontrack = null, le.close(), le = null);
    }, y = () => {
      A || (d(), ge("fmp4"));
    };
    async function H() {
      var D;
      O("connecting"), G(""), U("");
      try {
        le = new RTCPeerConnection({
          iceServers: [{ urls: "stun:stun.l.google.com:19302" }]
        }), le.addTransceiver("video", { direction: "recvonly" }), fe = window.setTimeout(() => {
          fe = null, A || y();
        }, 2500), le.ontrack = (he) => {
          if (!(A || !$.current))
            if (he.streams && he.streams[0])
              $.current.srcObject = he.streams[0];
            else {
              const Oe = new MediaStream([he.track]);
              $.current.srcObject = Oe;
            }
        }, le.onconnectionstatechange = () => {
          if (!le || A) return;
          const he = le.connectionState;
          if (he === "connected") {
            I();
            return;
          }
          if (he === "failed" || he === "closed") {
            y();
            return;
          }
          he === "disconnected" && ve === null && (ve = window.setTimeout(() => {
            ve = null, !(A || !le) && le.connectionState !== "connected" && (d(), O("error"), G("WebRTC disconnesso"));
          }, 2500));
        };
        const K = await le.createOffer();
        await le.setLocalDescription(K), await ip(le, 350);
        const pe = ((D = le.localDescription) == null ? void 0 : D.sdp) ?? K.sdp ?? "", me = await Ze.negotiateWebRTC(s.userChannel, pe, B.signal);
        if (A || !le) return;
        await le.setRemoteDescription({ type: "answer", sdp: me });
      } catch (K) {
        if (A || B.signal.aborted) return;
        if (K instanceof Error && K.message === "UNAUTHORIZED") {
          d(), O("error"), G("Sessione scaduta");
          return;
        }
        y();
      }
    }
    async function b() {
      O("connecting"), G(""), U("");
      const D = $.current;
      if (D)
        try {
          R = await Tc({
            video: D,
            signal: B.signal,
            isLive: !0,
            fetchResponse: (K) => Ze.fetchLiveStream(s.userChannel, K),
            onUnsupported: () => {
              Ze.resolveLiveStreamUrl(s.userChannel, B.signal).then((K) => {
                A || U(K);
              }).catch(() => {
              });
            }
          });
        } catch (K) {
          if (A || B.signal.aborted) return;
          O("error"), G(K instanceof Error ? K.message : "Errore stream MP4");
        }
    }
    return window.addEventListener("pagehide", d), ue === "webrtc" ? H() : b(), () => {
      A = !0, B.abort(), window.removeEventListener("pagehide", d), d();
    };
  }, [s.userChannel, ue, ye, w]);
  const re = () => {
    const B = Y.current ?? $.current;
    B && (document.fullscreenElement ? document.exitFullscreen() : B.requestFullscreen && B.requestFullscreen());
  }, T = () => {
    U(""), ge((B) => B === "webrtc" ? "fmp4" : "webrtc"), L((B) => B + 1);
  }, Ee = async () => {
    const B = $.current, le = (/* @__PURE__ */ new Date()).toISOString().replace(/[:.]/g, "-").slice(0, 19);
    if (B && B.videoWidth > 0 && B.videoHeight > 0)
      try {
        const ve = document.createElement("canvas");
        ve.width = B.videoWidth, ve.height = B.videoHeight;
        const fe = ve.getContext("2d");
        if (fe) {
          fe.drawImage(B, 0, 0, ve.width, ve.height);
          const R = await new Promise((A) => ve.toBlob(A, "image/png"));
          if (R) {
            const A = URL.createObjectURL(R);
            wc(A, `cam${s.userChannel}_${le}.png`), window.setTimeout(() => URL.revokeObjectURL(A), 4e3);
            return;
          }
        }
      } catch {
      }
    try {
      const ve = await Ze.resolveLiveSnapshotUrl(s.userChannel);
      wc(ve, `cam${s.userChannel}_${le}.jpg`);
    } catch {
    }
  }, Ce = () => {
    const B = $.current;
    if (!B || ue !== "fmp4" || !we || B.buffered.length === 0) return;
    const le = B.buffered.end(B.buffered.length - 1);
    le - B.currentTime > 3.5 && (B.currentTime = Math.max(0, le - 0.4));
  }, Se = [];
  return h != null && h.frameRate && Se.push(`${h.frameRate} fps`), h != null && h.bitrateKbps && Se.push(`${h.bitrateKbps} kbps`), Se.length === 0 && P && Se.push(`${P.w}×${P.h}`), /* @__PURE__ */ i.jsxs(
    "div",
    {
      ref: Y,
      className: `cam-tile ${u ? "selected" : ""} ${M ? "featured" : ""}`,
      onClick: () => {
        S.consumeDragClick() || ne == null || ne();
      },
      onDoubleClick: Z ?? re,
      children: [
        /* @__PURE__ */ i.jsxs("div", { className: "cam-hud-top", onClick: (B) => B.stopPropagation(), children: [
          /* @__PURE__ */ i.jsxs("div", { className: "hud-pill", children: [
            /* @__PURE__ */ i.jsx("span", { className: `dot ${oe === "live" ? "ok" : oe === "connecting" ? "warn" : "err"}` }),
            /* @__PURE__ */ i.jsxs("span", { className: "cam-id mono", children: [
              "CH ",
              s.userChannel
            ] }),
            /* @__PURE__ */ i.jsx("span", { className: "cam-name", children: s.name }),
            /* @__PURE__ */ i.jsx(
              "button",
              {
                type: "button",
                className: `proto-tag ${oe}`,
                onClick: T,
                title: "Cambia trasporto live (WebRTC / HTTPS MP4)",
                children: oe === "live" ? ue === "webrtc" ? "WEBRTC" : "HTTPS MP4" : oe === "connecting" ? ue === "webrtc" ? "WEBRTC…" : "MP4…" : "OFFLINE"
              }
            )
          ] }),
          /* @__PURE__ */ i.jsxs("div", { className: "hud-actions", children: [
            z && /* @__PURE__ */ i.jsx(
              "button",
              {
                type: "button",
                className: "hud-icon",
                title: "Apri playback",
                onClick: z,
                children: /* @__PURE__ */ i.jsx(Ro, { size: 14 })
              }
            ),
            /* @__PURE__ */ i.jsx(
              "button",
              {
                type: "button",
                className: "hud-icon",
                title: "Istantanea",
                onClick: () => void Ee(),
                children: /* @__PURE__ */ i.jsx(_a, { size: 13 })
              }
            ),
            /* @__PURE__ */ i.jsx(
              "button",
              {
                type: "button",
                className: "hud-icon",
                title: "Riconnetti",
                onClick: () => L((B) => B + 1),
                children: /* @__PURE__ */ i.jsx(Nr, { size: 13 })
              }
            ),
            /* @__PURE__ */ i.jsx(
              "button",
              {
                type: "button",
                className: "hud-icon",
                title: N ?? (Z ? "Espandi" : "Schermo intero"),
                onClick: Z ?? re,
                children: /* @__PURE__ */ i.jsx(Ma, { size: 13 })
              }
            )
          ] })
        ] }),
        /* @__PURE__ */ i.jsxs(
          "div",
          {
            ref: S.viewportRef,
            className: `cam-media-wrap ${S.isZoomed ? "zoomed" : ""} ${S.dragging ? "dragging" : ""}`,
            style: { touchAction: S.isZoomed ? "none" : "pan-y" },
            ...S.bindViewport,
            children: [
              /* @__PURE__ */ i.jsx(
                "video",
                {
                  ref: $,
                  src: ue === "fmp4" && we ? we : void 0,
                  poster: zc,
                  autoPlay: !0,
                  playsInline: !0,
                  muted: !0,
                  style: S.videoStyle,
                  onLoadedMetadata: (B) => {
                    const le = B.currentTarget;
                    le.videoWidth > 0 && le.videoHeight > 0 && V({ w: le.videoWidth, h: le.videoHeight });
                  },
                  onLoadedData: () => O("live"),
                  onPlaying: () => O("live"),
                  onTimeUpdate: Ce,
                  onError: (B) => {
                    if (ue !== "fmp4" || !we && !B.currentTarget.src) return;
                    const le = B.currentTarget.error;
                    (le == null ? void 0 : le.code) !== MediaError.MEDIA_ERR_ABORTED && (O("error"), G("Stream MP4 non disponibile"));
                  }
                }
              ),
              /* @__PURE__ */ i.jsx("div", { className: "cam-grad-top" }),
              /* @__PURE__ */ i.jsx("div", { className: "cam-grad-bot" }),
              /* @__PURE__ */ i.jsxs("div", { className: "cam-hud-bot", children: [
                /* @__PURE__ */ i.jsx("div", { children: s.recordMask !== 0 && /* @__PURE__ */ i.jsxs("span", { className: "rec-pill", children: [
                  /* @__PURE__ */ i.jsx("span", { className: "dot err" }),
                  "REC"
                ] }) }),
                /* @__PURE__ */ i.jsxs("div", { className: "cam-hud-bot-right", children: [
                  Se.length > 0 && /* @__PURE__ */ i.jsx("div", { className: "telemetry mono hide-sm", children: Se.join(" · ") }),
                  /* @__PURE__ */ i.jsx(
                    Mc,
                    {
                      compact: !0,
                      zoom: S.zoom,
                      onZoomIn: S.zoomIn,
                      onZoomOut: S.zoomOut,
                      onReset: S.resetZoom
                    }
                  )
                ] })
              ] }),
              oe !== "live" && /* @__PURE__ */ i.jsxs("div", { className: "video-overlay", onClick: (B) => B.stopPropagation(), children: [
                /* @__PURE__ */ i.jsx("span", { children: oe === "connecting" ? ue === "webrtc" ? "Avvio stream WebRTC..." : "Avvio stream HTTPS MP4..." : de || "Stream non disponibile" }),
                oe === "error" && /* @__PURE__ */ i.jsxs("button", { type: "button", className: "btn", onClick: () => L((B) => B + 1), children: [
                  /* @__PURE__ */ i.jsx(Nr, { size: 13 }),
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
function ip(s, h) {
  return s.iceGatheringState === "complete" ? Promise.resolve() : new Promise((u) => {
    const M = window.setTimeout(() => {
      s.removeEventListener("icegatheringstatechange", N), u();
    }, h), N = () => {
      s.iceGatheringState === "complete" && (window.clearTimeout(M), s.removeEventListener("icegatheringstatechange", N), u());
    };
    s.addEventListener("icegatheringstatechange", N);
  });
}
const Rc = "life_dvr_live_layout", ap = ["bento", "focus", "2x2", "2x3", "3x2", "3x3", "1x1"];
function sp() {
  try {
    const s = window.localStorage.getItem(Rc);
    if (s && ap.includes(s)) return s;
  } catch {
  }
  return "bento";
}
function up({
  channels: s,
  channelSettings: h,
  status: u,
  diskOverwrite: M,
  initialFocusChannel: N,
  onClearInitialFocus: w,
  onOpenPlayback: ne
}) {
  var d, y, H;
  const [Z, z] = k.useState(sp), [W, Y] = k.useState(((d = s[0]) == null ? void 0 : d.userChannel) ?? 1), [$, S] = k.useState(((y = s[0]) == null ? void 0 : y.userChannel) ?? 1), [ue, ge] = k.useState(0), [oe, O] = k.useState(0), [de, G] = k.useState({}), we = k.useRef(null);
  k.useEffect(() => {
    try {
      window.localStorage.setItem(Rc, Z);
    } catch {
    }
  }, [Z]), k.useEffect(() => {
    s.length > 0 && (s.some((b) => b.userChannel === W) || Y(s[0].userChannel), s.some((b) => b.userChannel === $) || S(s[0].userChannel));
  }, [s, W, $]), k.useEffect(() => {
    N !== void 0 && (Y(N), S(N), z("1x1"), w == null || w());
  }, [N, w]);
  const U = k.useCallback((b, D, K) => {
    G((pe) => {
      const me = pe[b];
      return me && me.state === D && me.mode === K ? pe : { ...pe, [b]: { state: D, mode: K } };
    });
  }, []), ye = k.useMemo(() => {
    const b = /* @__PURE__ */ new Map();
    for (const D of h ?? [])
      b.set(D.userChannel, D);
    return b;
  }, [h]), L = s.length > 4 ? Math.ceil(s.length / 4) : 1, P = Math.min(ue, Math.max(0, L - 1)), V = s.length <= 4 ? 0 : Math.min(P * 4, Math.max(0, s.length - 4)), re = k.useMemo(() => {
    if (s.length === 0) return [];
    switch (Z) {
      case "1x1":
        return s.filter((b) => b.userChannel === W);
      case "2x2":
        return s.slice(V, V + 4);
      case "focus": {
        const b = s.find((K) => K.userChannel === $) ?? s[0], D = s.filter((K) => K.userChannel !== b.userChannel);
        return [b, ...D];
      }
      default:
        return s;
    }
  }, [s, Z, W, $, V]), T = s.find((b) => b.userChannel === W) ?? s[0] ?? null, Ee = re.filter((b) => {
    var D;
    return ((D = de[b.userChannel]) == null ? void 0 : D.state) === "live";
  }).length, Ce = re.reduce((b, D) => {
    var K, pe;
    return ((K = de[D.userChannel]) == null ? void 0 : K.state) !== "live" ? b : b + (((pe = ye.get(D.userChannel)) == null ? void 0 : pe.bitrateKbps) ?? 0);
  }, 0), Se = s.filter((b) => b.recordMask !== 0).length, B = T ? (H = de[T.userChannel]) == null ? void 0 : H.mode : void 0, le = () => {
    const b = we.current;
    b && (document.fullscreenElement ? document.exitFullscreen() : b.requestFullscreen && b.requestFullscreen());
  }, ve = (b, D) => {
    const K = Z === "focus" && D === 0, pe = Z === "focus" && D > 0;
    let me, he;
    return pe ? (me = () => {
      S(b.userChannel), Y(b.userChannel);
    }, he = "Metti nel riquadro principale") : Z !== "1x1" && (me = () => {
      Y(b.userChannel), S(b.userChannel), z("1x1");
    }, he = "Espandi (1×1)"), /* @__PURE__ */ i.jsx(
      op,
      {
        channel: b,
        encoding: ye.get(b.userChannel),
        selected: (T == null ? void 0 : T.userChannel) === b.userChannel,
        featured: K,
        focusTitle: he,
        globalRetryTick: oe,
        onSelect: () => Y(b.userChannel),
        onFocus: me,
        onOpenPlayback: () => ne(b.userChannel),
        onStatusChange: U
      },
      b.userChannel
    );
  }, fe = re.length >= 4 ? 2 : 1, R = Z === "1x1" || re.length <= 1 ? "cols-1" : Z === "focus" ? "focus-matrix" : Z === "2x2" || Z === "2x3" ? "cols-2" : "cols-3", A = [
    { id: "bento", label: re.length >= 3 ? `2+${re.length - 2}` : "2+N", title: "2 riquadri grandi sopra + gli altri piccoli sotto" },
    { id: "focus", label: re.length >= 2 ? `1+${re.length - 1}` : "1+N", title: "1 riquadro grande principale + gli altri piccoli a lato" }
  ], I = [
    { id: "1x1", label: "1×1", title: "Singola camera grande" },
    { id: "2x2", label: "2×2", title: "Griglia 2×2 (4 camere per pagina)" },
    { id: "2x3", label: "2×3", title: "Griglia uniforme 2 colonne" },
    { id: "3x2", label: "3×2", title: "Griglia uniforme 3 colonne" },
    ...s.length > 6 ? [{ id: "3x3", label: "3×3", title: "Griglia 3×3 (fino a 9 camere)" }] : []
  ];
  return /* @__PURE__ */ i.jsxs("div", { className: "live-stage", ref: we, children: [
    /* @__PURE__ */ i.jsxs("div", { className: "live-toolbar", children: [
      /* @__PURE__ */ i.jsxs("div", { className: "toolbar-left", children: [
        /* @__PURE__ */ i.jsxs("div", { className: "seg-group", title: "Layout misti (riquadri grandi + piccoli)", children: [
          /* @__PURE__ */ i.jsx("span", { className: "seg-prefix hide-sm", children: /* @__PURE__ */ i.jsx(Wf, { size: 12 }) }),
          A.map((b) => /* @__PURE__ */ i.jsx(
            "button",
            {
              type: "button",
              className: `seg-item mono ${Z === b.id ? "active" : ""}`,
              title: b.title,
              onClick: () => z(b.id),
              children: b.label
            },
            b.id
          ))
        ] }),
        /* @__PURE__ */ i.jsx("div", { className: "seg-group", title: "Griglie uniformi X×X", children: I.map((b) => /* @__PURE__ */ i.jsx(
          "button",
          {
            type: "button",
            className: `seg-item mono ${Z === b.id ? "active" : ""}`,
            title: b.title,
            onClick: () => z(b.id),
            children: b.label
          },
          b.id
        )) }),
        Z === "2x2" && s.length > 4 && /* @__PURE__ */ i.jsxs("div", { className: "seg-group mono", title: "Pagina camere 2×2", children: [
          /* @__PURE__ */ i.jsx(
            "button",
            {
              type: "button",
              className: "seg-item",
              style: { padding: "4px 6px" },
              onClick: () => ge((b) => (b - 1 + L) % L),
              title: "Camere precedenti",
              children: /* @__PURE__ */ i.jsx(ja, { size: 13 })
            }
          ),
          /* @__PURE__ */ i.jsxs("span", { style: { fontSize: 11, color: "var(--text-dim)", padding: "0 4px" }, children: [
            "CH ",
            V + 1,
            "–",
            Math.min(s.length, V + 4)
          ] }),
          /* @__PURE__ */ i.jsx(
            "button",
            {
              type: "button",
              className: "seg-item",
              style: { padding: "4px 6px" },
              onClick: () => ge((b) => (b + 1) % L),
              title: "Camere successive",
              children: /* @__PURE__ */ i.jsx(Ea, { size: 13 })
            }
          )
        ] }),
        Z === "1x1" && s.length > 0 && /* @__PURE__ */ i.jsx("div", { className: "seg-group wrap-pills", children: s.map((b) => /* @__PURE__ */ i.jsxs(
          "button",
          {
            type: "button",
            className: `seg-item ${b.userChannel === W ? "active" : ""}`,
            onClick: () => Y(b.userChannel),
            children: [
              "CH ",
              b.userChannel,
              " · ",
              b.name
            ]
          },
          b.userChannel
        )) })
      ] }),
      /* @__PURE__ */ i.jsxs("div", { className: "toolbar-right", children: [
        /* @__PURE__ */ i.jsxs("span", { className: "status-chip mono", children: [
          /* @__PURE__ */ i.jsx(
            "span",
            {
              className: `dot ${Ee === re.length && re.length > 0 ? "ok" : Ee > 0 ? "warn" : "err"}`
            }
          ),
          Ee,
          "/",
          re.length,
          " stream attivi",
          Ce > 0 ? ` · ~${(Ce / 1e3).toFixed(1)} Mbps` : ""
        ] }),
        /* @__PURE__ */ i.jsxs(
          "button",
          {
            type: "button",
            className: "btn",
            onClick: () => O((b) => b + 1),
            title: "Riconnetti tutti gli stream",
            children: [
              /* @__PURE__ */ i.jsx(Nr, { size: 13 }),
              " Riconnetti"
            ]
          }
        ),
        /* @__PURE__ */ i.jsxs(
          "button",
          {
            type: "button",
            className: "btn hide-sm",
            onClick: le,
            title: "Schermo intero",
            children: [
              /* @__PURE__ */ i.jsx(Ma, { size: 13 }),
              " Schermo intero"
            ]
          }
        )
      ] })
    ] }),
    re.length === 0 ? /* @__PURE__ */ i.jsx("div", { className: "card", style: { padding: 20, color: "var(--muted)" }, children: "Nessun canale configurato." }) : Z === "bento" && re.length >= 3 ? /* @__PURE__ */ i.jsxs("div", { className: "bento-live", children: [
      /* @__PURE__ */ i.jsx("div", { className: "row-top", children: re.slice(0, fe).map((b, D) => ve(b, D)) }),
      /* @__PURE__ */ i.jsx(
        "div",
        {
          className: "row-bot",
          style: re.length - fe !== 3 ? { gridTemplateColumns: `repeat(${Math.min(4, re.length - fe)}, minmax(0, 1fr))` } : void 0,
          children: re.slice(fe).map((b, D) => ve(b, fe + D))
        }
      )
    ] }) : /* @__PURE__ */ i.jsx("div", { className: `cam-grid ${R}`, children: re.map(ve) }),
    T && /* @__PURE__ */ i.jsxs("div", { className: "live-footer", children: [
      /* @__PURE__ */ i.jsxs("div", { className: "footer-left", children: [
        /* @__PURE__ */ i.jsxs("span", { children: [
          "Selezione: ",
          /* @__PURE__ */ i.jsxs("strong", { style: { color: "var(--text)" }, children: [
            "CH ",
            T.userChannel,
            " · ",
            T.name
          ] })
        ] }),
        /* @__PURE__ */ i.jsx("span", { className: "sep hide-sm", children: "|" }),
        /* @__PURE__ */ i.jsxs("span", { className: "hide-sm", children: [
          "Trasporto:",
          " ",
          /* @__PURE__ */ i.jsx("span", { className: "mono", style: { color: "var(--text-dim)" }, children: B === "fmp4" ? "HTTPS fMP4" : "go2rtc WebRTC" })
        ] }),
        /* @__PURE__ */ i.jsx("span", { className: "sep hide-md", children: "|" }),
        /* @__PURE__ */ i.jsxs("span", { className: "hide-md", children: [
          "Registrazione attiva su ",
          Se,
          " / ",
          s.length,
          " canali"
        ] })
      ] }),
      /* @__PURE__ */ i.jsxs("div", { className: "footer-right", children: [
        u != null && u.diskTotalMb ? /* @__PURE__ */ i.jsxs("span", { className: "hide-md", children: [
          "Disco",
          " ",
          /* @__PURE__ */ i.jsxs("span", { className: "mono", style: { color: "var(--text-dim)" }, children: [
            u.diskModel ? `${u.diskModel.split(" ")[0]} ` : "",
            (u.diskTotalMb / 1024).toFixed(1),
            " GB"
          ] }),
          M !== void 0 ? ` · ${M ? "Sovrascrittura attiva" : "Sovrascrittura off"}` : ""
        ] }) : null,
        /* @__PURE__ */ i.jsxs(
          "button",
          {
            type: "button",
            className: "btn primary",
            style: { padding: "4px 10px", fontSize: 11.5 },
            onClick: () => ne(T.userChannel),
            children: [
              /* @__PURE__ */ i.jsx(Ro, { size: 13 }),
              " Apri Playback CH ",
              T.userChannel
            ]
          }
        )
      ] })
    ] })
  ] });
}
const cp = [
  { label: "24h", span: 86400 },
  { label: "6h", span: 21600 },
  { label: "2h", span: 7200 },
  { label: "30m", span: 1800 },
  { label: "10m", span: 600 }
];
function Sa(s) {
  return new Date(s * 1e3).toLocaleTimeString("it-IT", {
    timeZone: "UTC",
    hour: "2-digit",
    minute: "2-digit",
    hour12: !1
  });
}
function Tn(s, h, u) {
  return Math.max(h, Math.min(u, s));
}
const dp = k.memo(function({
  date: h,
  files: u,
  activeClip: M,
  currentDvrTs: N,
  clipRange: w,
  onMarkIn: ne,
  onMarkOut: Z,
  onClearRange: z,
  onExportRange: W,
  onSeekTimestamp: Y
}) {
  const $ = k.useMemo(() => {
    const [d, y, H] = h.split("-").map(Number), b = Date.UTC(d, y - 1, H, 0, 0, 0) / 1e3;
    return { start: b, end: b + 86400 };
  }, [h]), [S, ue] = k.useState(86400), [ge, oe] = k.useState($.start), [O, de] = k.useState(null), [G, we] = k.useState(0), [U, ye] = k.useState(800);
  k.useEffect(() => {
    oe($.start);
  }, [$.start]);
  const L = k.useRef(null);
  k.useEffect(() => {
    const d = L.current;
    if (!d || typeof ResizeObserver > "u") return;
    const y = new ResizeObserver((H) => {
      for (const b of H)
        b.contentRect.width > 0 && ye(b.contentRect.width);
    });
    return y.observe(d), () => y.disconnect();
  }, []);
  const P = k.useRef({ active: !1, startX: 0, origViewStart: 0, moved: !1 }), V = Tn(ge, $.start, $.end - S), re = V + S, T = (d, y) => {
    const H = Tn(d, 300, 86400), b = N >= $.start && N <= $.end ? N : V + S / 2, D = Tn(b - H / 2, $.start, $.end - H);
    ue(H), oe(D);
  }, Ee = () => {
    N >= $.start && N <= $.end && oe(Tn(N - S / 2, $.start, $.end - S));
  }, Ce = k.useMemo(() => {
    const d = U < 520;
    let y = d ? 14400 : 7200;
    S <= 600 ? y = d ? 120 : 60 : S <= 1800 ? y = d ? 600 : 300 : S <= 7200 ? y = d ? 1800 : 900 : S <= 21600 && (y = d ? 3600 : 1800);
    const H = Math.ceil(V / y) * y, b = [];
    for (let D = H; D <= re; D += y) {
      const K = (D - V) / S * 100;
      K >= 0 && K <= 96 && b.push({
        ts: D,
        pct: K,
        label: S <= 1800 ? Pn(D) : Sa(D)
      });
    }
    return b;
  }, [V, re, S, U]), Se = (d) => {
    const y = L.current;
    if (!y) return null;
    const H = y.getBoundingClientRect();
    if (H.width <= 0) return null;
    const b = Tn((d - H.left) / H.width, 0, 1);
    return { ts: Math.floor(V + b * S), pct: b * 100, width: H.width };
  }, B = (d) => {
    d.target.closest(".tl-range-pill") || (d.currentTarget.setPointerCapture(d.pointerId), P.current = {
      active: !0,
      startX: d.clientX,
      origViewStart: V,
      moved: !1
    });
  }, le = (d) => {
    const y = Se(d.clientX);
    if (y && (de(y.ts), we(y.pct)), !P.current.active || !L.current) return;
    const H = d.clientX - P.current.startX;
    if (Math.abs(H) > 4 && (P.current.moved = !0), P.current.moved && S < 86400) {
      const b = L.current.getBoundingClientRect().width || 1, D = -H / b * S;
      oe(Tn(P.current.origViewStart + D, $.start, $.end - S));
    }
  }, ve = (d) => {
    d.currentTarget.hasPointerCapture(d.pointerId) && d.currentTarget.releasePointerCapture(d.pointerId);
    const y = P.current.moved;
    if (P.current.active = !1, !y) {
      const H = Se(d.clientX);
      H && Y(H.ts);
    }
  }, fe = k.useMemo(() => O === null ? !1 : u.some((d) => O >= d.startTime && O <= d.stopTime), [u, O]), R = k.useMemo(() => u.some((d) => d.type !== 1), [u]), A = N >= V && N <= re ? (N - V) / S * 100 : null, I = k.useMemo(() => {
    if (!w || w.stop <= w.start || w.stop < V || w.start > re) return null;
    const d = Math.max(0, (w.start - V) / S * 100), y = Math.min(100, (w.stop - V) / S * 100), H = Math.max(0.5, y - d);
    return {
      left: d,
      width: H,
      center: Tn(d + H / 2, 14, 86)
    };
  }, [w, V, re, S]);
  return /* @__PURE__ */ i.jsxs("div", { className: "card timeline-card", children: [
    /* @__PURE__ */ i.jsxs("div", { className: "tl-head", children: [
      /* @__PURE__ */ i.jsxs("div", { className: "tl-head-left", children: [
        /* @__PURE__ */ i.jsx("span", { style: { fontSize: 12, fontWeight: 600 }, children: "Timeline 24h" }),
        /* @__PURE__ */ i.jsx("div", { className: "seg-group mono", style: { padding: 2 }, children: cp.map((d) => /* @__PURE__ */ i.jsx(
          "button",
          {
            type: "button",
            className: `seg-item ${S === d.span ? "active" : ""}`,
            style: { padding: "3px 8px", fontSize: 11 },
            onClick: () => T(d.span),
            children: d.label
          },
          d.label
        )) }),
        /* @__PURE__ */ i.jsx(
          "button",
          {
            type: "button",
            className: "btn icon-only",
            style: { padding: "4px 7px" },
            onClick: () => T(Math.round(S / 2)),
            title: "Avvicina (Zoom in)",
            children: /* @__PURE__ */ i.jsx(jc, { size: 13 })
          }
        ),
        /* @__PURE__ */ i.jsx(
          "button",
          {
            type: "button",
            className: "btn icon-only",
            style: { padding: "4px 7px" },
            onClick: () => T(Math.round(S * 2)),
            title: "Allontana (Zoom out)",
            children: /* @__PURE__ */ i.jsx(Ec, { size: 13 })
          }
        ),
        S < 86400 && /* @__PURE__ */ i.jsxs(
          "button",
          {
            type: "button",
            className: "btn",
            style: { padding: "4px 9px", fontSize: 11 },
            onClick: Ee,
            title: "Centra sul cursore corrente",
            children: [
              /* @__PURE__ */ i.jsx(Vf, { size: 13 }),
              " Playhead"
            ]
          }
        ),
        ne && Z && N > 0 && /* @__PURE__ */ i.jsxs("div", { className: "seg-group mono", style: { padding: 2 }, children: [
          /* @__PURE__ */ i.jsxs(
            "button",
            {
              type: "button",
              className: "seg-item",
              style: { padding: "3px 7px", fontSize: 11 },
              onClick: ne,
              title: "Imposta inizio selezione clip al playhead",
              children: [
                /* @__PURE__ */ i.jsx(za, { size: 11 }),
                " IN"
              ]
            }
          ),
          /* @__PURE__ */ i.jsx(
            "button",
            {
              type: "button",
              className: "seg-item",
              style: { padding: "3px 7px", fontSize: 11 },
              onClick: Z,
              title: "Imposta fine selezione clip al playhead",
              children: "OUT"
            }
          )
        ] })
      ] }),
      /* @__PURE__ */ i.jsx("div", { className: "tl-head-right", children: /* @__PURE__ */ i.jsxs("div", { className: "legend", children: [
        /* @__PURE__ */ i.jsxs("span", { className: "leg-item", children: [
          /* @__PURE__ */ i.jsx("span", { className: "swatch", style: { background: "var(--tl-seg-border)" } }),
          "Continuo"
        ] }),
        R && /* @__PURE__ */ i.jsxs("span", { className: "leg-item", children: [
          /* @__PURE__ */ i.jsx("span", { className: "swatch", style: { background: "var(--warn)" } }),
          "Evento"
        ] }),
        /* @__PURE__ */ i.jsxs("span", { className: "leg-item", children: [
          /* @__PURE__ */ i.jsx("span", { className: "swatch", style: { background: "var(--accent)" } }),
          "Attivo"
        ] }),
        w && /* @__PURE__ */ i.jsxs("span", { className: "leg-item", children: [
          /* @__PURE__ */ i.jsx("span", { className: "swatch", style: { background: "var(--ok)" } }),
          "Selezione clip"
        ] })
      ] }) })
    ] }),
    /* @__PURE__ */ i.jsxs(
      "div",
      {
        ref: L,
        className: "tl-track",
        onPointerDown: B,
        onPointerMove: le,
        onPointerUp: ve,
        onPointerCancel: () => {
          P.current.active = !1;
        },
        onPointerLeave: () => {
          P.current.active || de(null);
        },
        children: [
          /* @__PURE__ */ i.jsx("div", { className: "tl-segs", children: u.map((d) => {
            if (d.stopTime < V || d.startTime > re) return null;
            const y = Math.max(0, (d.startTime - V) / S * 100), H = Math.min(100, (d.stopTime - V) / S * 100), b = Math.max(0.35, H - y), D = (M == null ? void 0 : M.fileName) === d.fileName;
            return /* @__PURE__ */ i.jsx(
              "div",
              {
                className: `tl-seg ${D ? "active" : ""}`,
                style: { left: `${y}%`, width: `${b}%` },
                children: d.type !== 1 && /* @__PURE__ */ i.jsx("div", { className: "tl-motion", style: { left: 0, width: "100%" } })
              },
              d.fileName
            );
          }) }),
          I && w && /* @__PURE__ */ i.jsxs(i.Fragment, { children: [
            /* @__PURE__ */ i.jsx(
              "div",
              {
                className: "tl-range",
                style: { left: `${I.left}%`, width: `${I.width}%` }
              }
            ),
            /* @__PURE__ */ i.jsxs("div", { className: "tl-range-pill mono", style: { left: `${I.center}%` }, children: [
              /* @__PURE__ */ i.jsxs("span", { children: [
                "IN ",
                Sa(w.start),
                " – OUT ",
                Sa(w.stop)
              ] }),
              W && /* @__PURE__ */ i.jsxs(
                "button",
                {
                  type: "button",
                  className: "tl-range-act",
                  onClick: () => W(w.start, Math.min(w.stop, w.start + 1800)),
                  title: "Esporta selezione (max 30 min)",
                  children: [
                    /* @__PURE__ */ i.jsx(Mo, { size: 10 }),
                    " Esporta"
                  ]
                }
              ),
              z && /* @__PURE__ */ i.jsx(
                "button",
                {
                  type: "button",
                  className: "tl-range-act",
                  onClick: z,
                  title: "Annulla selezione",
                  children: /* @__PURE__ */ i.jsx(qf, { size: 10 })
                }
              )
            ] })
          ] }),
          O !== null && /* @__PURE__ */ i.jsxs(i.Fragment, { children: [
            /* @__PURE__ */ i.jsx("div", { className: "tl-hover", style: { left: `${G}%` } }),
            /* @__PURE__ */ i.jsxs(
              "div",
              {
                className: `tl-tooltip mono ${fe ? "has-rec" : ""}`,
                style: { left: `${Tn(G, 9, 91)}%` },
                children: [
                  Pn(O),
                  fe ? " · Reg. attiva" : ""
                ]
              }
            )
          ] }),
          A !== null && /* @__PURE__ */ i.jsx("div", { className: "tl-cursor", style: { left: `${A}%` } }),
          /* @__PURE__ */ i.jsx("div", { className: "tl-ticks", children: Ce.map((d) => /* @__PURE__ */ i.jsx("div", { className: "tl-tick mono", style: { left: `${d.pct}%` }, children: d.label }, d.ts)) })
        ]
      }
    )
  ] });
}), Lc = ["Gen", "Feb", "Mar", "Apr", "Mag", "Giu", "Lug", "Ago", "Set", "Ott", "Nov", "Dic"], fp = [0.5, 1, 2, 4];
function Na() {
  const s = /* @__PURE__ */ new Date(), h = s.getFullYear(), u = String(s.getMonth() + 1).padStart(2, "0"), M = String(s.getDate()).padStart(2, "0");
  return `${h}-${u}-${M}`;
}
function kc(s) {
  const [, h, u] = s.split("-").map(Number);
  return `${u} ${Lc[(h - 1) % 12] ?? String(h).padStart(2, "0")}`;
}
function pl(s) {
  const h = Math.max(0, Math.floor(s)), u = Math.floor(h / 3600), M = Math.floor(h % 3600 / 60), N = h % 60;
  return u > 0 ? `${u}h ${String(M).padStart(2, "0")}m` : `${String(M).padStart(2, "0")}:${String(N).padStart(2, "0")}`;
}
function pp({ channels: s, initialChannel: h }) {
  var bl, Sl;
  const [u, M] = k.useState(h ?? ((bl = s[0]) == null ? void 0 : bl.userChannel) ?? 1), [N, w] = k.useState(Na), [ne, Z] = k.useState(() => {
    const [p, F] = Na().split("-").map(Number);
    return { year: p, monthIdx: F - 1 };
  }), [z, W] = k.useState(null), [Y, $] = k.useState(!1), [S, ue] = k.useState([]), [ge, oe] = k.useState(!1), [O, de] = k.useState(""), [G, we] = k.useState(!0), [U, ye] = k.useState("all"), [L, P] = k.useState(() => /* @__PURE__ */ new Set()), [V, re] = k.useState(null), [T, Ee] = k.useState(null), [Ce, Se] = k.useState(0), [B, le] = k.useState(0), [ve, fe] = k.useState(0), [R, A] = k.useState(0), [I, d] = k.useState(!1), [y, H] = k.useState(!0), [b, D] = k.useState(1), [K, pe] = k.useState(!1), [me, he] = k.useState(!1), [Oe, rt] = k.useState(""), [Cr, _n] = k.useState(null), [Zn, Xn] = k.useState(""), lt = k.useRef(null), Yn = k.useRef(null), zt = k.useRef(null), rn = k.useRef(0), ot = k.useRef(!1), ht = k.useRef(!1), Xe = _c(u), it = () => {
    zt.current !== null && (window.clearTimeout(zt.current), zt.current = null), he(!1);
  }, jr = () => {
    zt.current === null && (zt.current = window.setTimeout(() => {
      zt.current = null, he(!0);
    }, 220));
  };
  k.useEffect(() => () => {
    zt.current !== null && window.clearTimeout(zt.current);
  }, []), k.useEffect(() => {
    h && M(h);
  }, [h]), k.useEffect(() => {
    const [p, F] = N.split("-").map(Number);
    p && F && Z({ year: p, monthIdx: F - 1 });
  }, [N]);
  const Er = async (p = u, F = !1) => {
    $(!0);
    try {
      const ee = await Ze.playbackDates(p, F);
      W(ee), ee.maxDate && w((se) => se > ee.maxDate || !ee.dates.includes(se) ? ee.maxDate : se);
    } catch {
    } finally {
      $(!1);
    }
  };
  k.useEffect(() => {
    W(null), Er(u, !1);
  }, [u]);
  const zr = async (p = u, F = N, ee = !1) => {
    const se = ++rn.current;
    oe(!0), de("");
    try {
      const Pe = await Ze.playbackFiles(p, F);
      if (se !== rn.current) return;
      if (ue(Pe.files), P(/* @__PURE__ */ new Set()), Pe.files.length > 0 && ee) {
        const Ne = Pe.files[Pe.files.length - 1];
        it(), pe(!1), rt(""), A(0), Ee(Ne), Se(Ne.startTime), le((Ut) => Ut + 1), d(!1);
      }
    } catch (Pe) {
      if (se !== rn.current) return;
      de(Pe instanceof Error ? Pe.message : "Errore ricerca registrazioni"), ue([]);
    } finally {
      se === rn.current && oe(!1);
    }
  };
  k.useEffect(() => {
    it(), pe(!1), rt(""), Ee(null), Se(0), fe(0), A(0), ye("all"), re(null), zr(u, N, !0);
  }, [u, N]);
  const It = (z == null ? void 0 : z.maxDate) || Na(), Tt = z == null ? void 0 : z.minDate, gl = (p) => {
    if (p) {
      if (It && p > It) {
        w(It);
        return;
      }
      if (Tt && p < Tt) {
        w(Tt);
        return;
      }
      w(p);
    }
  }, ln = k.useMemo(() => {
    const [p, F, ee] = N.split("-").map(Number), se = Date.UTC(p, F - 1, ee, 0, 0, 0) / 1e3;
    return { start: se, end: se + 86400 };
  }, [N]), qe = (p, F) => {
    const ee = Math.max(p.startTime, Math.min(p.stopTime - 2, Math.floor(F)));
    it(), ot.current = !1, ht.current = !1, pe(!1), rt(""), A(0), Ee(p), Se(ee), le((se) => se + 1), fe(0), _n(null), d(!1);
  }, Tr = (p) => {
    if (S.length === 0) return;
    const F = S.find((ee) => p >= ee.startTime && p <= ee.stopTime) ?? S.reduce(
      (ee, se) => Math.abs(se.startTime - p) < Math.abs(ee.startTime - p) ? se : ee
    );
    qe(F, p);
  }, Pt = T ? Math.max(1, T.stopTime - T.startTime) : 0, Be = T ? Math.min(T.stopTime, Ce + Math.floor(ve)) : 0, vl = T ? Math.max(0, Math.min(Pt, Be - T.startTime)) : 0, on = Cr !== null ? Cr : vl, Kn = T ? T.startTime + on : 0, qn = Pt > 0 ? Math.min(100, Math.max(0, on / Pt * 100)) : 0;
  k.useEffect(() => {
    if (!T) {
      Xn("");
      return;
    }
    const p = lt.current;
    if (!p) return;
    const F = new AbortController();
    let ee = !1, se = null;
    ht.current = !1, Xn("");
    const Pe = () => {
      se == null || se(), se = null, p.pause(), p.srcObject = null, p.hasAttribute("src") && (p.removeAttribute("src"), p.load());
    };
    return window.addEventListener("pagehide", Pe), Tc({
      video: p,
      signal: F.signal,
      isLive: !1,
      fetchResponse: (Ne) => Ze.fetchPlaybackStream(u, T.startTime, T.stopTime, Ce, Ne),
      onUnsupported: () => {
        Ze.resolvePlaybackStreamUrl(u, T.startTime, T.stopTime, Ce, F.signal).then((Ne) => {
          ee || Xn(Ne);
        }).catch((Ne) => {
          ee || F.signal.aborted || (it(), d(!0), rt(Ne instanceof Error ? Ne.message : "Errore avvio playback"));
        });
      },
      onAutoMuted: () => H(!0),
      onBufferReady: () => rt(""),
      onProgress: () => Mn(),
      onStreamEnd: ({ bufferedEndSec: Ne }) => {
        const Ut = T.stopTime - Ce;
        Ut > 20 && Ut - Ne > 12 && (ht.current = !0);
      }
    }).then((Ne) => {
      ee ? Ne() : se = Ne;
    }).catch((Ne) => {
      ee || F.signal.aborted || (it(), d(!0), rt(Ne instanceof Error ? Ne.message : "Impossibile caricare questo punto dal DVR."));
    }), () => {
      ee = !0, F.abort(), window.removeEventListener("pagehide", Pe), Pe();
    };
  }, [u, T, Ce, B]);
  const At = async (p, F) => {
    try {
      const ee = await Ze.resolvePlaybackDownloadUrl(u, p, F), se = document.createElement("a");
      se.href = ee, se.download = "", document.body.appendChild(se), se.click(), se.remove();
    } catch (ee) {
      de(ee instanceof Error ? ee.message : "Errore download clip");
    }
  }, Pr = async () => {
    const p = S.filter((F) => L.has(F.fileName));
    for (let F = 0; F < p.length; F++)
      await At(p[F].startTime, p[F].stopTime), F + 1 < p.length && await new Promise((ee) => window.setTimeout(ee, 250));
  }, an = () => {
    const p = lt.current;
    if (!p || p.videoWidth === 0 || p.videoHeight === 0) return;
    const F = document.createElement("canvas");
    F.width = p.videoWidth, F.height = p.videoHeight;
    const ee = F.getContext("2d");
    ee && (ee.drawImage(p, 0, 0, F.width, F.height), F.toBlob((se) => {
      if (!se) return;
      const Pe = URL.createObjectURL(se), Ne = document.createElement("a");
      Ne.href = Pe, Ne.download = `pb_cam${u}_${N}_${Pn(Kn || Be).replace(/:/g, "")}.png`, document.body.appendChild(Ne), Ne.click(), Ne.remove(), window.setTimeout(() => URL.revokeObjectURL(Pe), 4e3);
    }, "image/png"));
  }, $e = T ? S.findIndex((p) => p.fileName === T.fileName) : -1, xl = ((Sl = s.find((p) => p.userChannel === u)) == null ? void 0 : Sl.name) || `Camera ${u}`, yl = () => {
    if (ht.current) {
      it(), d(!0), rt("Playback interrotto prima della fine (sessione occupata da un altro utente o disconnessione DVR).");
      return;
    }
    if ($e >= 0 && $e + 1 < S.length) {
      const p = S[$e + 1];
      qe(p, p.startTime);
    } else
      d(!0);
  }, Jn = () => {
    const p = lt.current;
    p && (p.paused ? (p.play(), d(!1)) : (p.pause(), d(!0)));
  }, wl = () => {
    const p = lt.current;
    p && (p.muted = !p.muted, H(p.muted));
  }, kl = (p) => {
    D(p), lt.current && (lt.current.playbackRate = p);
  }, _r = () => {
    const p = Yn.current;
    p && (document.fullscreenElement ? document.exitFullscreen() : p.requestFullscreen && p.requestFullscreen());
  }, Mn = () => {
    const p = lt.current;
    if (!p || !T || Pt <= 0 || p.buffered.length === 0) return;
    const F = Ce + p.buffered.end(p.buffered.length - 1), ee = Math.min(100, Math.max(0, (F - T.startTime) / Pt * 100));
    A((se) => Math.abs(ee - se) >= 0.5 ? ee : se);
  }, Gt = k.useMemo(() => {
    let p = 0, F = 0;
    const ee = /* @__PURE__ */ new Set();
    for (const se of S)
      p += Math.max(0, se.stopTime - se.startTime), F += se.size, ee.add(Pn(se.startTime).slice(0, 2));
    return {
      durationLabel: pl(p),
      sizeGb: (F / (1024 * 1024 * 1024)).toFixed(1),
      hours: Array.from(ee).sort()
    };
  }, [S]), Rn = k.useMemo(() => {
    let p = S;
    return U !== "all" && (p = p.filter((F) => Pn(F.startTime).slice(0, 2) === U)), G ? [...p].reverse() : p;
  }, [S, U, G]), Ft = k.useMemo(() => {
    let p = 0, F = 0;
    for (const ee of S)
      L.has(ee.fileName) && (p++, F += ee.size);
    return { count: p, bytes: F };
  }, [S, L]), Lo = (p) => {
    P((F) => {
      const ee = new Set(F);
      return ee.has(p) ? ee.delete(p) : ee.add(p), ee;
    });
  }, sn = k.useMemo(() => new Set((z == null ? void 0 : z.dates) ?? []), [z]), er = k.useMemo(() => {
    const p = (new Date(Date.UTC(ne.year, ne.monthIdx, 1)).getUTCDay() + 6) % 7, F = new Date(Date.UTC(ne.year, ne.monthIdx + 1, 0)).getUTCDate(), ee = [];
    for (let se = 0; se < p; se++) ee.push(null);
    for (let se = 1; se <= F; se++) {
      const Pe = `${ne.year}-${String(ne.monthIdx + 1).padStart(2, "0")}-${String(se).padStart(2, "0")}`, Ne = !!(It && Pe > It || Tt && Pe < Tt);
      ee.push({
        day: se,
        ymd: Pe,
        avail: sn.has(Pe),
        selected: Pe === N,
        disabled: Ne
      });
    }
    return ee;
  }, [ne, sn, N, Tt, It]), Ln = (p) => {
    Z((F) => {
      const ee = new Date(Date.UTC(F.year, F.monthIdx + p, 1));
      return { year: ee.getUTCFullYear(), monthIdx: ee.getUTCMonth() };
    });
  }, tr = T ? Math.max(T.startTime, Be - 60) : 0, Do = T ? Math.min(T.stopTime, tr + 120) : 0;
  return /* @__PURE__ */ i.jsxs("div", { className: "pb-view", children: [
    /* @__PURE__ */ i.jsxs("div", { className: "pb-topbar", children: [
      /* @__PURE__ */ i.jsx("div", { className: "pb-left-filters", children: /* @__PURE__ */ i.jsx("div", { className: "seg-group wrap-pills", children: s.map((p) => /* @__PURE__ */ i.jsxs(
        "button",
        {
          type: "button",
          className: `seg-item ${p.userChannel === u ? "active" : ""}`,
          onClick: () => M(p.userChannel),
          children: [
            "CH ",
            p.userChannel,
            " · ",
            p.name
          ]
        },
        p.userChannel
      )) }) }),
      /* @__PURE__ */ i.jsx("div", { className: "pb-right-filters", children: /* @__PURE__ */ i.jsxs(
        "button",
        {
          type: "button",
          className: "btn",
          disabled: ge || Y,
          onClick: () => {
            Er(u, !0), zr(u, N, !1);
          },
          title: "Ricarica date e registrazioni dal DVR",
          children: [
            /* @__PURE__ */ i.jsx(Nr, { size: 13 }),
            " Aggiorna"
          ]
        }
      ) })
    ] }),
    O && /* @__PURE__ */ i.jsx("div", { className: "card alert-err", children: O }),
    /* @__PURE__ */ i.jsxs("div", { className: "pb-grid", children: [
      /* @__PURE__ */ i.jsxs("div", { className: "pb-main", children: [
        /* @__PURE__ */ i.jsxs("div", { className: "card player-card", ref: Yn, children: [
          T && /* @__PURE__ */ i.jsxs("div", { className: "video-top-hud", onClick: (p) => p.stopPropagation(), children: [
            /* @__PURE__ */ i.jsxs("div", { className: "pb-badge", children: [
              /* @__PURE__ */ i.jsx("span", { className: "dot accent" }),
              /* @__PURE__ */ i.jsxs("strong", { children: [
                "CH ",
                u,
                " · ",
                xl
              ] }),
              /* @__PURE__ */ i.jsx("span", { className: "mono", style: { color: "var(--accent)" }, children: Pn(Kn) }),
              /* @__PURE__ */ i.jsx("span", { className: "hide-sm", style: { color: "var(--muted)" }, children: "·" }),
              /* @__PURE__ */ i.jsxs("span", { className: "mono hide-sm", style: { opacity: 0.85 }, children: [
                "Seg. ",
                $e >= 0 ? $e + 1 : "-",
                "/",
                S.length,
                " (",
                pl(Pt),
                ")"
              ] })
            ] }),
            /* @__PURE__ */ i.jsxs("div", { className: "pb-actions-hud", children: [
              /* @__PURE__ */ i.jsxs(
                "button",
                {
                  type: "button",
                  className: "glass-btn",
                  disabled: !K,
                  onClick: an,
                  title: "Salva istantanea del fotogramma corrente",
                  children: [
                    /* @__PURE__ */ i.jsx(_a, { size: 13 }),
                    " Snapshot"
                  ]
                }
              ),
              /* @__PURE__ */ i.jsxs(
                "button",
                {
                  type: "button",
                  className: "glass-btn",
                  onClick: () => void At(tr, Do),
                  title: "Esporta clip di 2 minuti attorno a questo momento",
                  children: [
                    /* @__PURE__ */ i.jsx(za, { size: 13 }),
                    " Clip 2m"
                  ]
                }
              ),
              /* @__PURE__ */ i.jsxs(
                "button",
                {
                  type: "button",
                  className: "glass-btn accent",
                  onClick: () => void At(T.startTime, T.stopTime),
                  title: "Scarica intero segmento MP4",
                  children: [
                    /* @__PURE__ */ i.jsx(Mo, { size: 13 }),
                    " Segmento MP4"
                  ]
                }
              )
            ] })
          ] }),
          /* @__PURE__ */ i.jsx(
            "div",
            {
              ref: Xe.viewportRef,
              className: `video-stage ${Xe.isZoomed ? "zoomed" : ""} ${Xe.dragging ? "dragging" : ""}`,
              onClick: () => {
                Xe.consumeDragClick() || Jn();
              },
              style: {
                cursor: Xe.isZoomed ? Xe.dragging ? "grabbing" : "grab" : T ? "pointer" : "default",
                touchAction: Xe.isZoomed ? "none" : "pan-y"
              },
              ...Xe.bindViewport,
              children: T ? /* @__PURE__ */ i.jsxs(i.Fragment, { children: [
                /* @__PURE__ */ i.jsx(
                  "video",
                  {
                    ref: lt,
                    src: Zn || void 0,
                    poster: zc,
                    autoPlay: !0,
                    playsInline: !0,
                    muted: y,
                    style: Xe.videoStyle,
                    onLoadedData: () => {
                      pe(!0), it(), Mn(), lt.current && (lt.current.playbackRate = b);
                    },
                    onCanPlay: () => {
                      pe(!0), it(), rt("");
                    },
                    onProgress: Mn,
                    onTimeUpdate: () => {
                      lt.current && fe(lt.current.currentTime), Mn(), it();
                    },
                    onPlaying: () => {
                      pe(!0), it(), rt(""), d(!1);
                    },
                    onPause: () => {
                      it(), d(!0);
                    },
                    onWaiting: () => {
                      Oe || jr();
                    },
                    onStalled: () => {
                      Oe || jr();
                    },
                    onError: (p) => {
                      const F = p.currentTarget.error;
                      (F == null ? void 0 : F.code) !== MediaError.MEDIA_ERR_ABORTED && (!Zn && !p.currentTarget.src || (it(), d(!0), rt("Impossibile caricare questo punto dal DVR.")));
                    },
                    onEnded: yl
                  },
                  `${u}-${T.fileName}-${Ce}-${B}`
                ),
                /* @__PURE__ */ i.jsx("div", { className: "cam-grad-top" }),
                !K && !Oe && /* @__PURE__ */ i.jsx("div", { className: "video-overlay", style: { pointerEvents: "none" }, children: "Connessione stream playback dal DVR..." }),
                K && me && !Oe && /* @__PURE__ */ i.jsx("div", { className: "video-buffer-pill", children: "Buffer DVR..." }),
                Oe && /* @__PURE__ */ i.jsxs("div", { className: "video-overlay", onClick: (p) => p.stopPropagation(), children: [
                  /* @__PURE__ */ i.jsx("span", { children: Oe }),
                  /* @__PURE__ */ i.jsxs(
                    "button",
                    {
                      type: "button",
                      className: "btn solid",
                      onClick: () => qe(
                        T,
                        ht.current ? Math.max(Ce, Be) : Ce
                      ),
                      children: [
                        /* @__PURE__ */ i.jsx(Nr, { size: 13 }),
                        " ",
                        ht.current ? "Riprendi da qui" : "Riprova"
                      ]
                    }
                  )
                ] })
              ] }) : /* @__PURE__ */ i.jsx("div", { className: "video-overlay", children: ge ? "Ricerca registrazioni sul DVR..." : "Nessuna registrazione disponibile per questa data" })
            }
          ),
          T && /* @__PURE__ */ i.jsxs("div", { className: "transport", children: [
            /* @__PURE__ */ i.jsxs("div", { className: "scrub-row", children: [
              /* @__PURE__ */ i.jsx("span", { className: "mono-time mono", children: pl(on) }),
              /* @__PURE__ */ i.jsxs("div", { className: "scrub-visual-wrap", children: [
                /* @__PURE__ */ i.jsxs("div", { className: "scrub-track", children: [
                  /* @__PURE__ */ i.jsx("div", { className: "scrub-buffer", style: { width: `${R}%` } }),
                  /* @__PURE__ */ i.jsx("div", { className: "scrub-fill", style: { width: `${qn}%` } }),
                  /* @__PURE__ */ i.jsx("div", { className: "scrub-thumb", style: { left: `${qn}%` } })
                ] }),
                /* @__PURE__ */ i.jsx(
                  "input",
                  {
                    type: "range",
                    className: "clip-scrubber-overlay",
                    "aria-label": "Posizione nel segmento",
                    min: 0,
                    max: Pt,
                    step: 1,
                    value: on,
                    onPointerDown: () => {
                      ot.current = !0;
                    },
                    onTouchStart: () => {
                      ot.current = !0;
                    },
                    onChange: (p) => _n(Number(p.target.value)),
                    onPointerUp: (p) => {
                      ot.current && (ot.current = !1, qe(T, T.startTime + Number(p.currentTarget.value)));
                    },
                    onPointerCancel: (p) => {
                      ot.current && (ot.current = !1, qe(T, T.startTime + Number(p.currentTarget.value)));
                    },
                    onTouchEnd: (p) => {
                      ot.current && (ot.current = !1, qe(T, T.startTime + Number(p.currentTarget.value)));
                    },
                    onKeyUp: (p) => {
                      (p.key === "ArrowLeft" || p.key === "ArrowRight") && qe(T, T.startTime + Number(p.target.value));
                    }
                  }
                )
              ] }),
              /* @__PURE__ */ i.jsx("span", { className: "mono-time mono", style: { textAlign: "right" }, children: pl(Pt) })
            ] }),
            /* @__PURE__ */ i.jsxs("div", { className: "ctrl-row", children: [
              /* @__PURE__ */ i.jsxs("div", { className: "ctrl-left", children: [
                /* @__PURE__ */ i.jsx(
                  "button",
                  {
                    type: "button",
                    className: "btn icon-only",
                    disabled: $e <= 0,
                    onClick: () => $e > 0 && qe(S[$e - 1], S[$e - 1].startTime),
                    title: "Segmento precedente",
                    children: /* @__PURE__ */ i.jsx(ja, { size: 14 })
                  }
                ),
                /* @__PURE__ */ i.jsx(
                  "button",
                  {
                    type: "button",
                    className: "btn solid",
                    style: { padding: "6px 12px" },
                    onClick: Jn,
                    title: I ? "Riproduci" : "Pausa",
                    children: I ? /* @__PURE__ */ i.jsx(hc, { size: 14, fill: "currentColor" }) : /* @__PURE__ */ i.jsx(mc, { size: 14, fill: "currentColor" })
                  }
                ),
                /* @__PURE__ */ i.jsx(
                  "button",
                  {
                    type: "button",
                    className: "btn icon-only",
                    disabled: $e < 0 || $e >= S.length - 1,
                    onClick: () => $e >= 0 && $e < S.length - 1 && qe(S[$e + 1], S[$e + 1].startTime),
                    title: "Segmento successivo",
                    children: /* @__PURE__ */ i.jsx(Ea, { size: 14 })
                  }
                ),
                /* @__PURE__ */ i.jsx("button", { type: "button", className: "btn icon-only", onClick: wl, title: "Audio", children: y ? /* @__PURE__ */ i.jsx(Kf, { size: 14 }) : /* @__PURE__ */ i.jsx(Yf, { size: 14 }) })
              ] }),
              /* @__PURE__ */ i.jsx("div", { className: "ctrl-center", children: /* @__PURE__ */ i.jsxs("div", { className: "step-strip mono", children: [
                [-300, -60, -15, -5].map((p) => /* @__PURE__ */ i.jsx(
                  "button",
                  {
                    type: "button",
                    className: "step-btn",
                    onClick: () => Tr(Be + p),
                    children: p <= -60 ? `${p / 60}m` : `${p}s`
                  },
                  p
                )),
                /* @__PURE__ */ i.jsx("span", { className: "step-div" }),
                [5, 15, 60, 300].map((p) => /* @__PURE__ */ i.jsxs(
                  "button",
                  {
                    type: "button",
                    className: "step-btn",
                    onClick: () => Tr(Be + p),
                    children: [
                      "+",
                      p >= 60 ? `${p / 60}m` : `${p}s`
                    ]
                  },
                  p
                ))
              ] }) }),
              /* @__PURE__ */ i.jsxs("div", { className: "ctrl-right", children: [
                /* @__PURE__ */ i.jsx("div", { className: "seg-group mono", style: { padding: 2 }, children: fp.map((p) => /* @__PURE__ */ i.jsxs(
                  "button",
                  {
                    type: "button",
                    className: `seg-item ${b === p ? "active" : ""}`,
                    style: { padding: "3px 7px", fontSize: 11 },
                    onClick: () => kl(p),
                    children: [
                      p,
                      "×"
                    ]
                  },
                  p
                )) }),
                /* @__PURE__ */ i.jsx(
                  Mc,
                  {
                    zoom: Xe.zoom,
                    onZoomIn: Xe.zoomIn,
                    onZoomOut: Xe.zoomOut,
                    onReset: Xe.resetZoom
                  }
                ),
                /* @__PURE__ */ i.jsx(
                  "button",
                  {
                    type: "button",
                    className: "btn icon-only",
                    onClick: _r,
                    title: "Schermo intero",
                    children: /* @__PURE__ */ i.jsx(Ma, { size: 13 })
                  }
                )
              ] })
            ] })
          ] })
        ] }),
        /* @__PURE__ */ i.jsx(
          dp,
          {
            date: N,
            files: S,
            activeClip: T,
            currentDvrTs: Be,
            clipRange: V,
            onMarkIn: () => {
              Be && re((p) => ({
                start: Be,
                stop: p && p.stop > Be ? p.stop : Math.min(ln.end, Be + 120)
              }));
            },
            onMarkOut: () => {
              Be && re((p) => ({
                start: p && p.start < Be ? p.start : Math.max(ln.start, Be - 120),
                stop: Be
              }));
            },
            onClearRange: () => re(null),
            onExportRange: (p, F) => void At(p, F),
            onSeekTimestamp: Tr
          }
        )
      ] }),
      /* @__PURE__ */ i.jsxs("aside", { className: "pb-sidebar", children: [
        /* @__PURE__ */ i.jsxs("div", { className: "card cal-card", children: [
          /* @__PURE__ */ i.jsxs("div", { className: "card-hdr", children: [
            /* @__PURE__ */ i.jsxs("span", { className: "card-title", children: [
              /* @__PURE__ */ i.jsx(Af, { size: 14, color: "var(--accent)" }),
              "Giorni disponibili · ",
              Lc[ne.monthIdx],
              " ",
              ne.year
            ] }),
            /* @__PURE__ */ i.jsxs("div", { style: { display: "flex", gap: 4 }, children: [
              /* @__PURE__ */ i.jsx("button", { type: "button", className: "sm-btn", onClick: () => Ln(-1), title: "Mese precedente", children: /* @__PURE__ */ i.jsx(ja, { size: 13 }) }),
              /* @__PURE__ */ i.jsx("button", { type: "button", className: "sm-btn", onClick: () => Ln(1), title: "Mese successivo", children: /* @__PURE__ */ i.jsx(Ea, { size: 13 }) })
            ] })
          ] }),
          /* @__PURE__ */ i.jsxs("div", { className: "cal-grid", children: [
            ["L", "M", "M", "G", "V", "S", "D"].map((p, F) => /* @__PURE__ */ i.jsx("div", { className: "cal-dow", children: p }, F)),
            er.map(
              (p, F) => p === null ? /* @__PURE__ */ i.jsx("div", { className: "cal-day empty" }, `e-${F}`) : /* @__PURE__ */ i.jsx(
                "button",
                {
                  type: "button",
                  disabled: p.disabled,
                  className: `cal-day mono ${p.avail ? "avail" : ""} ${p.selected ? "selected" : ""}`,
                  onClick: () => gl(p.ymd),
                  children: p.day
                },
                p.ymd
              )
            )
          ] }),
          /* @__PURE__ */ i.jsxs("div", { className: "cal-foot", children: [
            /* @__PURE__ */ i.jsxs("span", { children: [
              /* @__PURE__ */ i.jsx("span", { className: "dot ok", style: { marginRight: 5 } }),
              z != null && z.dates.length ? `${z.dates.length} giorni (${kc(z.dates[0])}–${kc(
                z.dates[z.dates.length - 1]
              )})` : Y ? "Scansione giorni..." : "Nessun archivio"
            ] }),
            /* @__PURE__ */ i.jsxs("span", { className: "mono", style: { color: "var(--text-dim)" }, children: [
              S.length,
              " seg · ",
              Gt.sizeGb,
              " GB"
            ] })
          ] })
        ] }),
        /* @__PURE__ */ i.jsxs("div", { className: "card seg-card", children: [
          /* @__PURE__ */ i.jsxs("div", { className: "card-hdr", style: { marginBottom: 0 }, children: [
            /* @__PURE__ */ i.jsxs("span", { className: "card-title", children: [
              "Gestione Segmenti",
              " ",
              /* @__PURE__ */ i.jsxs("span", { className: "mono", style: { color: "var(--muted)", fontWeight: 500 }, children: [
                "(",
                Rn.length,
                ")"
              ] })
            ] }),
            /* @__PURE__ */ i.jsxs("span", { className: "mono", style: { fontSize: 11, color: "var(--muted)" }, children: [
              Gt.durationLabel,
              " oggi"
            ] })
          ] }),
          /* @__PURE__ */ i.jsxs("div", { className: "seg-filters", children: [
            /* @__PURE__ */ i.jsxs(
              "select",
              {
                className: "mini-select",
                value: U,
                onChange: (p) => ye(p.target.value),
                children: [
                  /* @__PURE__ */ i.jsx("option", { value: "all", children: "Tutte le ore" }),
                  Gt.hours.map((p) => /* @__PURE__ */ i.jsxs("option", { value: p, children: [
                    "Ore ",
                    p,
                    ":xx"
                  ] }, p))
                ]
              }
            ),
            /* @__PURE__ */ i.jsx(
              "button",
              {
                type: "button",
                className: "mini-select",
                onClick: () => we((p) => !p),
                style: { cursor: "pointer" },
                children: G ? "Recenti ↓" : "Mattina ↑"
              }
            )
          ] }),
          Ft.count > 0 && /* @__PURE__ */ i.jsxs("div", { className: "seg-bulk-bar", children: [
            /* @__PURE__ */ i.jsxs("span", { children: [
              /* @__PURE__ */ i.jsx("strong", { children: Ft.count }),
              " ",
              Ft.count === 1 ? "segmento" : "segmenti",
              " (",
              gc(Ft.bytes),
              ")"
            ] }),
            /* @__PURE__ */ i.jsxs("div", { style: { display: "flex", alignItems: "center", gap: 8 }, children: [
              /* @__PURE__ */ i.jsxs(
                "button",
                {
                  type: "button",
                  className: "tl-range-act",
                  style: { color: "var(--accent)", fontWeight: 600 },
                  onClick: () => void Pr(),
                  children: [
                    /* @__PURE__ */ i.jsx(Mo, { size: 12 }),
                    " Esporta"
                  ]
                }
              ),
              /* @__PURE__ */ i.jsx(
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
          Rn.length === 0 ? /* @__PURE__ */ i.jsx("p", { style: { color: "var(--muted)", fontSize: 12.5 }, children: ge ? "Caricamento segmenti..." : "Nessuna registrazione trovata per i filtri selezionati." }) : /* @__PURE__ */ i.jsx("div", { className: "seg-list", children: Rn.map((p) => {
            const F = (T == null ? void 0 : T.fileName) === p.fileName, ee = L.has(p.fileName), se = Math.max(1, p.stopTime - p.startTime), Pe = F ? Math.min(100, Math.max(0, vl / se * 100)) : 0;
            return /* @__PURE__ */ i.jsxs("div", { className: `seg-row ${F ? "active" : ""}`, children: [
              /* @__PURE__ */ i.jsx(
                "button",
                {
                  type: "button",
                  className: `chk ${ee ? "checked" : ""}`,
                  onClick: () => Lo(p.fileName),
                  "aria-label": "Seleziona segmento",
                  children: ee && /* @__PURE__ */ i.jsx(Ff, { size: 11, strokeWidth: 3 })
                }
              ),
              /* @__PURE__ */ i.jsxs("div", { className: "seg-info", children: [
                /* @__PURE__ */ i.jsxs("div", { className: "seg-time-line", children: [
                  /* @__PURE__ */ i.jsxs("span", { className: "seg-time mono", children: [
                    Pn(p.startTime),
                    " → ",
                    Pn(p.stopTime)
                  ] }),
                  /* @__PURE__ */ i.jsx("span", { className: "seg-dur mono", children: pl(se) })
                ] }),
                /* @__PURE__ */ i.jsxs("div", { className: "seg-meta", children: [
                  /* @__PURE__ */ i.jsx("span", { className: "mono", children: gc(p.size) }),
                  /* @__PURE__ */ i.jsx("span", { children: "·" }),
                  /* @__PURE__ */ i.jsx("span", { children: p.type === 1 ? "Continuo" : `Evento (${p.type})` })
                ] }),
                F && /* @__PURE__ */ i.jsx("div", { className: "seg-prog", children: /* @__PURE__ */ i.jsx("div", { style: { width: `${Pe}%` } }) })
              ] }),
              /* @__PURE__ */ i.jsxs("div", { className: "seg-btns", children: [
                /* @__PURE__ */ i.jsx(
                  "button",
                  {
                    type: "button",
                    className: "sm-btn play",
                    onClick: () => F ? Jn() : qe(p, p.startTime),
                    title: F && !I ? "Pausa" : "Riproduci",
                    children: F && !I ? /* @__PURE__ */ i.jsx(mc, { size: 12, fill: "currentColor" }) : /* @__PURE__ */ i.jsx(hc, { size: 12, fill: "currentColor" })
                  }
                ),
                /* @__PURE__ */ i.jsx(
                  "button",
                  {
                    type: "button",
                    className: "sm-btn",
                    onClick: () => {
                      const Ne = Math.floor((p.startTime + p.stopTime) / 2), Ut = Math.max(p.startTime, Ne - 60);
                      At(Ut, Math.min(p.stopTime, Ut + 120));
                    },
                    title: "Esporta clip 2 minuti dal segmento",
                    children: /* @__PURE__ */ i.jsx(za, { size: 12 })
                  }
                ),
                /* @__PURE__ */ i.jsx(
                  "button",
                  {
                    type: "button",
                    className: "sm-btn",
                    onClick: () => void At(p.startTime, p.stopTime),
                    title: "Scarica segmento MP4",
                    children: /* @__PURE__ */ i.jsx(Mo, { size: 12 })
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
function bc(s) {
  return s === "2" ? "PAL" : s === "1" ? "NTSC" : s || "-";
}
function mp({
  status: s,
  initialSettings: h = null,
  onSettingsLoaded: u,
  onOpenLive: M,
  onOpenPlayback: N
}) {
  const [w, ne] = k.useState(h), [Z, z] = k.useState(!h), [W, Y] = k.useState(""), [$, S] = k.useState({}), ue = async () => {
    z(!0), Y("");
    try {
      const U = await Ze.settings();
      ne(U), u == null || u(U);
    } catch (U) {
      Y(U instanceof Error ? U.message : "Errore lettura impostazioni");
    } finally {
      z(!1);
    }
  };
  k.useEffect(() => {
    ue();
  }, []), k.useEffect(() => {
    const U = (w == null ? void 0 : w.channels) ?? [];
    if (U.length === 0) return;
    const ye = new AbortController();
    return Promise.all(
      U.map(async (L) => {
        try {
          const P = await Ze.resolveLiveSnapshotUrl(L.userChannel, ye.signal);
          ye.signal.aborted || S((V) => ({ ...V, [L.userChannel]: P }));
        } catch {
        }
      })
    ), () => ye.abort();
  }, [w == null ? void 0 : w.channels]);
  const ge = s != null && s.diskTotalMb ? s.diskTotalMb / 1024 : 0, oe = s != null && s.diskFreeMb ? s.diskFreeMb / 1024 : 0, O = Math.max(0, ge - oe), de = ge > 0 ? Math.min(100, Math.max(0, O / ge * 100)) : 0, G = (w == null ? void 0 : w.channels.length) ?? (s == null ? void 0 : s.channels.length) ?? 0, we = /* @__PURE__ */ new Map();
  for (const U of (s == null ? void 0 : s.channels) ?? [])
    we.set(U.userChannel, U.recordMask);
  return /* @__PURE__ */ i.jsxs("div", { className: "settings-view", children: [
    /* @__PURE__ */ i.jsxs("div", { className: "set-head", children: [
      /* @__PURE__ */ i.jsxs("div", { className: "set-title-wrap", children: [
        /* @__PURE__ */ i.jsxs("div", { className: "set-title-row", children: [
          /* @__PURE__ */ i.jsx("h1", { className: "set-title", children: "Configurazione & Diagnostica DVR" }),
          /* @__PURE__ */ i.jsx("span", { className: "mvp-pill", children: "Sola lettura · Funzioni di modifica in completamento" })
        ] }),
        /* @__PURE__ */ i.jsx("p", { className: "set-sub", children: "Stato hardware DVRIP, archiviazione disco, rete e parametri di codifica dei canali" })
      ] }),
      /* @__PURE__ */ i.jsxs("button", { type: "button", className: "btn", onClick: () => void ue(), disabled: Z, children: [
        /* @__PURE__ */ i.jsx(Nr, { size: 13 }),
        " Aggiorna stato"
      ] })
    ] }),
    W && /* @__PURE__ */ i.jsx("div", { className: "card alert-err", children: W }),
    /* @__PURE__ */ i.jsxs("div", { className: "bento-3", children: [
      /* @__PURE__ */ i.jsxs("section", { className: "card info-card", children: [
        /* @__PURE__ */ i.jsxs("div", { className: "info-hdr", children: [
          /* @__PURE__ */ i.jsxs("span", { className: "info-title", children: [
            /* @__PURE__ */ i.jsx("span", { className: "info-ico", children: /* @__PURE__ */ i.jsx(Hf, { size: 15 }) }),
            "Dispositivo"
          ] }),
          /* @__PURE__ */ i.jsxs("span", { className: s != null && s.connected ? "pill-ok" : "pill-warn", children: [
            /* @__PURE__ */ i.jsx("span", { className: `dot ${s != null && s.connected ? "ok" : "err"}` }),
            s != null && s.connected ? "Connesso" : "Disconnesso"
          ] })
        ] }),
        /* @__PURE__ */ i.jsxs("div", { className: "kv-list", children: [
          /* @__PURE__ */ i.jsx(wt, { k: "Nome DVR", v: (w == null ? void 0 : w.device.dvrName) || (s == null ? void 0 : s.dvrName) || "-", mono: !0 }),
          /* @__PURE__ */ i.jsx(wt, { k: "Board", v: (s == null ? void 0 : s.boardName) || "-", mono: !0 }),
          /* @__PURE__ */ i.jsx(wt, { k: "Firmware", v: (s == null ? void 0 : s.firmware) || "-", mono: !0 }),
          /* @__PURE__ */ i.jsx(wt, { k: "Ora DVR", v: (w == null ? void 0 : w.device.dvrTime) || (s == null ? void 0 : s.dvrTime) || "-", mono: !0 }),
          /* @__PURE__ */ i.jsx(
            wt,
            {
              k: "Canali Analogici",
              v: s != null && s.analogChannels ? `${G} / ${s.analogChannels} attivi` : String(G || "-"),
              mono: !0
            }
          )
        ] })
      ] }),
      /* @__PURE__ */ i.jsxs("section", { className: "card info-card", children: [
        /* @__PURE__ */ i.jsxs("div", { className: "info-hdr", children: [
          /* @__PURE__ */ i.jsxs("span", { className: "info-title", children: [
            /* @__PURE__ */ i.jsx("span", { className: "info-ico", children: /* @__PURE__ */ i.jsx(Bf, { size: 15 }) }),
            "Archiviazione Disco"
          ] }),
          /* @__PURE__ */ i.jsxs("span", { className: w != null && w.device.diskOverwrite ? "pill-ok" : "pill-muted", children: [
            /* @__PURE__ */ i.jsx("span", { className: `dot ${w != null && w.device.diskOverwrite ? "ok" : ""}` }),
            w != null && w.device.diskOverwrite ? "Sovrascrittura Attiva" : "Sovrascrittura Off"
          ] })
        ] }),
        /* @__PURE__ */ i.jsxs("div", { children: [
          /* @__PURE__ */ i.jsxs("div", { className: "disk-hero", children: [
            /* @__PURE__ */ i.jsxs("span", { className: "disk-big mono", children: [
              ge > 0 ? `${oe.toFixed(1)} GB ` : "- ",
              /* @__PURE__ */ i.jsx("span", { style: { fontSize: 12, fontWeight: 400, color: "var(--muted)" }, children: "liberi" })
            ] }),
            /* @__PURE__ */ i.jsx("span", { className: "mono", style: { fontSize: 11.5, color: "var(--text-dim)" }, children: ge > 0 ? `${O.toFixed(1)} / ${ge.toFixed(1)} GB (${de.toFixed(1)}%)` : "-" })
          ] }),
          /* @__PURE__ */ i.jsx("div", { className: "disk-bar", children: /* @__PURE__ */ i.jsx("div", { className: "disk-fill", style: { width: `${de}%` } }) })
        ] }),
        /* @__PURE__ */ i.jsxs("div", { className: "kv-list", children: [
          /* @__PURE__ */ i.jsx(wt, { k: "Modello Disco", v: (s == null ? void 0 : s.diskModel) || "-", mono: !0 }),
          /* @__PURE__ */ i.jsx(wt, { k: "Standard Video", v: bc(w == null ? void 0 : w.device.videoStandard), mono: !0 }),
          /* @__PURE__ */ i.jsx(
            wt,
            {
              k: "Gestione ciclo",
              v: w != null && w.device.diskOverwrite ? "Sovrascrittura automatica" : "Arresto a disco pieno"
            }
          )
        ] })
      ] }),
      /* @__PURE__ */ i.jsxs("section", { className: "card info-card", children: [
        /* @__PURE__ */ i.jsxs("div", { className: "info-hdr", children: [
          /* @__PURE__ */ i.jsxs("span", { className: "info-title", children: [
            /* @__PURE__ */ i.jsx("span", { className: "info-ico", children: /* @__PURE__ */ i.jsx(Zf, { size: 15 }) }),
            "Rete & NTP"
          ] }),
          /* @__PURE__ */ i.jsx("span", { className: w != null && w.ntp.enable ? "pill-ok" : "pill-warn", children: w != null && w.ntp.enable ? w.ntp.server || "NTP Attivo" : "NTP Disabilitato" })
        ] }),
        /* @__PURE__ */ i.jsxs("div", { className: "kv-list", children: [
          /* @__PURE__ */ i.jsx(wt, { k: "Configurazione IP", v: w != null && w.network.dhcpEnable ? "DHCP" : "Statico" }),
          /* @__PURE__ */ i.jsx(wt, { k: "Porta Comandi", v: String((w == null ? void 0 : w.network.cmdPort) ?? "-"), mono: !0 }),
          /* @__PURE__ */ i.jsx(wt, { k: "Porta Media", v: String((w == null ? void 0 : w.network.dataPort) ?? "-"), mono: !0 }),
          /* @__PURE__ */ i.jsx(wt, { k: "Porta HTTP", v: String((w == null ? void 0 : w.network.httpPort) ?? "-"), mono: !0 }),
          /* @__PURE__ */ i.jsx(
            wt,
            {
              k: "Fuso Orario",
              v: w ? `UTC${w.ntp.tzHour >= 0 ? "+" : ""}${w.ntp.tzHour}:${String(
                w.ntp.tzMinute
              ).padStart(2, "0")}` : "-",
              mono: !0
            }
          )
        ] })
      ] })
    ] }),
    w && w.channels.length > 0 && /* @__PURE__ */ i.jsxs("section", { className: "card ch-card", children: [
      /* @__PURE__ */ i.jsxs("div", { className: "info-hdr", children: [
        /* @__PURE__ */ i.jsxs("span", { className: "info-title", children: [
          "Canali e Parametri di Registrazione",
          " ",
          /* @__PURE__ */ i.jsxs("span", { className: "mono", style: { color: "var(--muted)", fontWeight: 500 }, children: [
            "(",
            w.channels.length,
            ")"
          ] })
        ] }),
        /* @__PURE__ */ i.jsxs("span", { className: "hide-sm", style: { fontSize: 11.5, color: "var(--muted)" }, children: [
          "Standard ",
          bc(w.device.videoStandard),
          " · Passthrough WebRTC / fMP4"
        ] })
      ] }),
      /* @__PURE__ */ i.jsx("div", { className: "ch-table-scroll", children: /* @__PURE__ */ i.jsxs("div", { className: "ch-table", children: [
        /* @__PURE__ */ i.jsxs("div", { className: "ch-thead", children: [
          /* @__PURE__ */ i.jsx("span", { children: "Canale" }),
          /* @__PURE__ */ i.jsx("span", { children: "Codifica Stream" }),
          /* @__PURE__ */ i.jsx("span", { children: "Motion" }),
          /* @__PURE__ */ i.jsx("span", { children: "Luminosità / Contrasto" }),
          /* @__PURE__ */ i.jsx("span", { style: { textAlign: "right" }, children: "Stato & Azioni" })
        ] }),
        w.channels.map((U) => {
          const ye = Math.min(100, Math.max(0, U.brightness / 255 * 100)), L = Math.min(100, Math.max(0, U.contrast / 255 * 100)), P = we.get(U.userChannel) ?? 0, V = $[U.userChannel];
          return /* @__PURE__ */ i.jsxs("div", { className: "ch-row", children: [
            /* @__PURE__ */ i.jsxs("div", { className: "ch-ident", children: [
              /* @__PURE__ */ i.jsx("div", { className: "ch-thumb", children: V ? /* @__PURE__ */ i.jsx("img", { src: V, alt: `CH ${U.userChannel}` }) : /* @__PURE__ */ i.jsx("div", { className: "ch-thumb-empty", children: /* @__PURE__ */ i.jsx(_a, { size: 14 }) }) }),
              /* @__PURE__ */ i.jsxs("div", { children: [
                /* @__PURE__ */ i.jsxs("div", { className: "ch-name", children: [
                  /* @__PURE__ */ i.jsxs("span", { className: "mono", style: { color: "var(--accent)" }, children: [
                    "CH ",
                    U.userChannel
                  ] }),
                  " ",
                  "· ",
                  U.name
                ] }),
                /* @__PURE__ */ i.jsxs("div", { className: "ch-sub", children: [
                  "Protocollo ch ",
                  U.protoChannel
                ] })
              ] })
            ] }),
            /* @__PURE__ */ i.jsxs("div", { children: [
              /* @__PURE__ */ i.jsxs("div", { className: "mono", style: { fontSize: 12, color: "var(--text)" }, children: [
                U.frameRate,
                " fps · ",
                U.bitrateKbps,
                " kbps"
              ] }),
              /* @__PURE__ */ i.jsx("div", { style: { fontSize: 11, color: "var(--muted)", marginTop: 2 }, children: "H.264 Stream" })
            ] }),
            /* @__PURE__ */ i.jsx("div", { children: /* @__PURE__ */ i.jsxs("span", { className: U.motionEnable ? "pill-ok" : "pill-muted", children: [
              /* @__PURE__ */ i.jsx(
                "span",
                {
                  className: `dot ${U.motionEnable ? "ok" : ""}`,
                  style: U.motionEnable ? void 0 : { background: "var(--muted)" }
                }
              ),
              U.motionEnable ? "Attivo" : "Spento"
            ] }) }),
            /* @__PURE__ */ i.jsxs("div", { className: "slider-pair", children: [
              /* @__PURE__ */ i.jsxs("div", { className: "slider-line", children: [
                /* @__PURE__ */ i.jsx("span", { style: { width: 26 }, children: "Lum" }),
                /* @__PURE__ */ i.jsx("div", { className: "mini-bar", children: /* @__PURE__ */ i.jsx("div", { style: { width: `${ye}%` } }) }),
                /* @__PURE__ */ i.jsx("span", { className: "mono", style: { color: "var(--text-dim)", minWidth: 26, textAlign: "right" }, children: U.brightness })
              ] }),
              /* @__PURE__ */ i.jsxs("div", { className: "slider-line", children: [
                /* @__PURE__ */ i.jsx("span", { style: { width: 26 }, children: "Con" }),
                /* @__PURE__ */ i.jsx("div", { className: "mini-bar", children: /* @__PURE__ */ i.jsx("div", { style: { width: `${L}%` } }) }),
                /* @__PURE__ */ i.jsx("span", { className: "mono", style: { color: "var(--text-dim)", minWidth: 26, textAlign: "right" }, children: U.contrast })
              ] })
            ] }),
            /* @__PURE__ */ i.jsxs("div", { className: "ch-actions", children: [
              /* @__PURE__ */ i.jsxs("span", { className: P !== 0 ? "pill-ok" : "pill-muted", children: [
                /* @__PURE__ */ i.jsx("span", { className: `dot ${P !== 0 ? "ok" : ""}` }),
                P !== 0 ? "Reg. attiva" : "Reg. spenta"
              ] }),
              M && /* @__PURE__ */ i.jsxs(
                "button",
                {
                  type: "button",
                  className: "btn",
                  style: { padding: "4px 9px", fontSize: 11 },
                  onClick: () => M(U.userChannel),
                  children: [
                    /* @__PURE__ */ i.jsx(Cc, { size: 12 }),
                    " Live"
                  ]
                }
              ),
              N && /* @__PURE__ */ i.jsxs(
                "button",
                {
                  type: "button",
                  className: "btn",
                  style: { padding: "4px 9px", fontSize: 11 },
                  onClick: () => N(U.userChannel),
                  children: [
                    /* @__PURE__ */ i.jsx(Ro, { size: 12 }),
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
function wt({ k: s, v: h, mono: u = !1 }) {
  return /* @__PURE__ */ i.jsxs("div", { className: "kv", children: [
    /* @__PURE__ */ i.jsx("span", { className: "kv-k", children: s }),
    /* @__PURE__ */ i.jsx("span", { className: `kv-v ${u ? "mono" : ""}`, children: h })
  ] });
}
const hp = ["Gen", "Feb", "Mar", "Apr", "Mag", "Giu", "Lug", "Ago", "Set", "Ott", "Nov", "Dic"];
function gp(s) {
  if (!s) return "-- · --:--:--";
  const h = /^(\d{4})-(\d{2})-(\d{2})\s+(\d{2}:\d{2}:\d{2})$/.exec(s.trim());
  if (!h) return s;
  const u = Number(h[2]) - 1, M = hp[u] ?? h[2];
  return `${Number(h[3])} ${M} ${h[1]} · ${h[4]}`;
}
function vp({ haMode: s = !1, haUser: h, haNarrow: u = !1, onToggleMenu: M }) {
  const [N, w] = k.useState(s ? h || "Home Assistant" : null), [ne, Z] = k.useState(!s), [z, W] = k.useState("live"), [Y, $] = k.useState(void 0), [S, ue] = k.useState(void 0), [ge, oe] = k.useState([]), [O, de] = k.useState(null), [G, we] = k.useState(null), U = k.useCallback(async () => {
    try {
      const [P, V] = await Promise.all([Ze.channels(), Ze.systemStatus()]);
      oe(P.channels), de(V), Ze.settings().then(we).catch(() => {
      });
    } catch (P) {
      !s && P instanceof Error && P.message === "UNAUTHORIZED" && w(null);
    }
  }, [s]);
  k.useEffect(() => {
    if (s) {
      w(h || "Home Assistant"), Z(!1);
      return;
    }
    Ze.me().then((P) => w(P.user)).catch(() => w(null)).finally(() => Z(!1));
  }, [s, h]), k.useEffect(() => {
    if (!N) return;
    U();
    const P = window.setInterval(() => {
      Ze.systemStatus().then(de).catch(() => {
      });
    }, 15e3);
    return () => window.clearInterval(P);
  }, [N, U]);
  const ye = async () => {
    await Ze.logout().catch(() => {
    }), w(null);
  }, L = k.useMemo(() => {
    if (!(O != null && O.diskTotalMb)) return null;
    const P = O.diskFreeMb / 1024, V = O.diskTotalMb / 1024, re = P / V < 0.1;
    return {
      label: `${P.toFixed(1)} / ${V.toFixed(1)} GB`,
      lowDisk: re
    };
  }, [O == null ? void 0 : O.diskFreeMb, O == null ? void 0 : O.diskTotalMb]);
  return ne ? /* @__PURE__ */ i.jsx("div", { className: "login-wrap", style: { color: "var(--muted)" }, children: "Caricamento..." }) : !N && !s ? /* @__PURE__ */ i.jsx(Jf, { onSuccess: (P) => w(P) }) : /* @__PURE__ */ i.jsxs("div", { className: "app-shell", children: [
    /* @__PURE__ */ i.jsxs("header", { className: "topbar", children: [
      /* @__PURE__ */ i.jsxs("div", { className: "brand-area", children: [
        s && u && M && /* @__PURE__ */ i.jsx(
          "button",
          {
            type: "button",
            className: "btn icon-only",
            onClick: M,
            title: "Menu Home Assistant",
            children: /* @__PURE__ */ i.jsx(Gf, { size: 16 })
          }
        ),
        /* @__PURE__ */ i.jsx("div", { className: "logo-mark", children: /* @__PURE__ */ i.jsx(Nc, { size: 17 }) }),
        /* @__PURE__ */ i.jsx("span", { className: "brand-title", children: "Life DVR" }),
        /* @__PURE__ */ i.jsxs("span", { className: "status-chip", children: [
          /* @__PURE__ */ i.jsx("span", { className: `dot ${O != null && O.connected ? "ok" : "err"}` }),
          O != null && O.connected ? `${O.dvrName || "DVR"} Online · ${ge.length} ch` : "Riconnessione..."
        ] })
      ] }),
      /* @__PURE__ */ i.jsxs("nav", { className: "nav-pills", "aria-label": "Navigazione principale", children: [
        /* @__PURE__ */ i.jsxs(
          "button",
          {
            type: "button",
            className: `nav-tab ${z === "live" ? "active" : ""}`,
            onClick: () => W("live"),
            children: [
              /* @__PURE__ */ i.jsx(Cc, { size: 15 }),
              " Live"
            ]
          }
        ),
        /* @__PURE__ */ i.jsxs(
          "button",
          {
            type: "button",
            className: `nav-tab ${z === "playback" ? "active" : ""}`,
            onClick: () => W("playback"),
            children: [
              /* @__PURE__ */ i.jsx(Ro, { size: 15 }),
              " Playback"
            ]
          }
        ),
        /* @__PURE__ */ i.jsxs(
          "button",
          {
            type: "button",
            className: `nav-tab ${z === "settings" ? "active" : ""}`,
            onClick: () => W("settings"),
            children: [
              /* @__PURE__ */ i.jsx(Xf, { size: 15 }),
              " Impostazioni"
            ]
          }
        )
      ] }),
      /* @__PURE__ */ i.jsxs("div", { className: "topbar-right", children: [
        (O == null ? void 0 : O.dvrTime) && /* @__PURE__ */ i.jsxs("div", { className: "clock-pill mono hide-sm", title: "Ora corrente DVR", children: [
          /* @__PURE__ */ i.jsx(Uf, { size: 13 }),
          /* @__PURE__ */ i.jsx("span", { children: gp(O.dvrTime) })
        ] }),
        L && /* @__PURE__ */ i.jsxs("div", { className: "status-chip mono hide-md", title: "Spazio disco libero / totale", children: [
          /* @__PURE__ */ i.jsx("span", { className: `dot ${L.lowDisk ? "warn" : "ok"}` }),
          /* @__PURE__ */ i.jsx("span", { children: L.label })
        ] }),
        !s && /* @__PURE__ */ i.jsxs(
          "button",
          {
            type: "button",
            className: "btn ghost",
            onClick: ye,
            title: `Esci (${N})`,
            children: [
              /* @__PURE__ */ i.jsx(Qf, { size: 14 }),
              " Esci"
            ]
          }
        )
      ] })
    ] }),
    /* @__PURE__ */ i.jsxs("main", { className: "main-content", children: [
      z === "live" && /* @__PURE__ */ i.jsx(
        up,
        {
          channels: ge,
          channelSettings: G == null ? void 0 : G.channels,
          status: O,
          diskOverwrite: G == null ? void 0 : G.device.diskOverwrite,
          initialFocusChannel: S,
          onClearInitialFocus: () => ue(void 0),
          onOpenPlayback: (P) => {
            $(P), W("playback");
          }
        }
      ),
      z === "playback" && /* @__PURE__ */ i.jsx(pp, { channels: ge, initialChannel: Y }),
      z === "settings" && /* @__PURE__ */ i.jsx(
        mp,
        {
          status: O,
          initialSettings: G,
          onSettingsLoaded: we,
          onOpenLive: (P) => {
            ue(P), W("live");
          },
          onOpenPlayback: (P) => {
            $(P), W("playback");
          }
        }
      )
    ] })
  ] });
}
const xp = ':host{display:block;width:100%;min-height:100%}:root,:host{--bg: #080a0f;--surface: #0e121a;--surface-2: #141924;--surface-3: #1a2130;--surface-inset: #080a0f;--topbar-bg: rgba(10, 13, 20, .88);--border: rgba(255, 255, 255, .075);--border-strong: rgba(255, 255, 255, .14);--border-subtle: rgba(255, 255, 255, .05);--card-radius: 12px;--text: #f1f5f9;--text-dim: #cbd5e1;--muted: #7e8ca0;--accent: #38bdf8;--accent-strong: #0284c7;--accent-hover: #0369a1;--accent-text: #ffffff;--accent-bg: rgba(56, 189, 248, .13);--accent-bg-hover: rgba(56, 189, 248, .22);--accent-border: rgba(56, 189, 248, .36);--ok: #22c55e;--ok-text: #4ade80;--ok-bg: rgba(34, 197, 94, .13);--warn: #f59e0b;--warn-text: #fbbf24;--warn-bg: rgba(245, 158, 11, .14);--err: #ef4444;--err-text: #fca5a5;--err-bg: rgba(239, 68, 68, .1);--err-border: rgba(239, 68, 68, .45);--bg-glow: radial-gradient(1200px 600px at 50% -120px, rgba(56, 189, 248, .06), transparent 65%);--track-bg: rgba(255, 255, 255, .1);--buffer-bg: rgba(255, 255, 255, .16);--thumb-bg: #ffffff;--hover-cursor: rgba(255, 255, 255, .45);--chk-fg: #080a0f;--cal-muted: #64748b;--cal-selected-fg: #ffffff;--tl-seg-bg: rgba(56, 189, 248, .24);--tl-seg-border: rgba(56, 189, 248, .65);--tl-seg-active-bg: rgba(56, 189, 248, .45);--tl-seg-active-border: #7dd3fc;--hud-bg: rgba(8, 10, 15, .74);--hud-bg-hover: rgba(26, 33, 48, .9);--hud-border: rgba(255, 255, 255, .12);--hud-text: #f1f5f9;--hud-dim: #cbd5e1;--sans: Inter, "Noto Sans", system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;--mono: "JetBrains Mono", "Fira Code", ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace}:host([data-ha-theme="dark"]),.dvr-root[data-ha-theme=dark]{--bg: var(--primary-background-color, #080a0f);--surface: var(--card-background-color, var(--ha-card-background, #0e121a));--surface-2: var(--secondary-background-color, #141924);--surface-3: color-mix(in srgb, var(--surface) 78%, var(--text) 22%);--surface-inset: color-mix(in srgb, var(--bg) 70%, var(--surface));--topbar-bg: color-mix(in srgb, var(--surface) 92%, transparent);--border: var(--divider-color, rgba(255, 255, 255, .085));--border-strong: color-mix(in srgb, var(--text) 22%, transparent);--border-subtle: color-mix(in srgb, var(--border) 60%, transparent);--card-radius: var(--ha-card-border-radius, 12px);--text: var(--primary-text-color, #f1f5f9);--text-dim: color-mix(in srgb, var(--text) 82%, var(--muted));--muted: var(--secondary-text-color, #7e8ca0);--accent: var(--primary-color, #38bdf8);--accent-strong: var(--primary-color, #0284c7);--accent-hover: color-mix(in srgb, var(--accent-strong) 84%, #000);--accent-text: var(--text-primary-color, #ffffff);--accent-bg: color-mix(in srgb, var(--accent) 15%, transparent);--accent-bg-hover: color-mix(in srgb, var(--accent) 24%, transparent);--accent-border: color-mix(in srgb, var(--accent) 42%, transparent);--ok: var(--success-color, #22c55e);--ok-text: color-mix(in srgb, var(--ok) 78%, #ffffff);--ok-bg: color-mix(in srgb, var(--ok) 15%, transparent);--warn: var(--warning-color, #f59e0b);--warn-text: color-mix(in srgb, var(--warn) 78%, #ffffff);--warn-bg: color-mix(in srgb, var(--warn) 15%, transparent);--err: var(--error-color, #ef4444);--err-text: color-mix(in srgb, var(--err) 72%, #ffffff);--err-bg: color-mix(in srgb, var(--err) 12%, transparent);--err-border: color-mix(in srgb, var(--err) 45%, transparent);--bg-glow: radial-gradient(1200px 600px at 50% -120px, color-mix(in srgb, var(--accent) 8%, transparent), transparent 65%);--cal-muted: var(--muted);--tl-seg-bg: color-mix(in srgb, var(--accent) 24%, transparent);--tl-seg-border: color-mix(in srgb, var(--accent) 68%, transparent);--tl-seg-active-bg: color-mix(in srgb, var(--accent) 45%, transparent);--tl-seg-active-border: color-mix(in srgb, var(--accent) 85%, #ffffff);color-scheme:dark}:host([data-ha-theme="light"]),.dvr-root[data-ha-theme=light]{--bg: var(--primary-background-color, #f1f5f9);--surface: var(--card-background-color, var(--ha-card-background, #ffffff));--surface-2: var(--secondary-background-color, #e2e8f0);--surface-3: color-mix(in srgb, var(--surface) 84%, var(--primary-color, #0284c7) 16%);--surface-inset: color-mix(in srgb, var(--secondary-background-color, #e2e8f0) 48%, var(--surface));--topbar-bg: color-mix(in srgb, var(--surface) 94%, transparent);--border: var(--divider-color, rgba(15, 23, 42, .12));--border-strong: color-mix(in srgb, var(--text) 24%, transparent);--border-subtle: color-mix(in srgb, var(--border) 65%, transparent);--card-radius: var(--ha-card-border-radius, 12px);--text: var(--primary-text-color, #0f172a);--text-dim: color-mix(in srgb, var(--text) 85%, var(--bg));--muted: var(--secondary-text-color, #475569);--accent: var(--primary-color, #0284c7);--accent-strong: var(--primary-color, #0284c7);--accent-hover: color-mix(in srgb, var(--accent-strong) 84%, #000);--accent-text: var(--text-primary-color, #ffffff);--accent-bg: color-mix(in srgb, var(--accent) 13%, transparent);--accent-bg-hover: color-mix(in srgb, var(--accent) 21%, transparent);--accent-border: color-mix(in srgb, var(--accent) 44%, transparent);--ok: var(--success-color, #16a34a);--ok-text: color-mix(in srgb, var(--ok) 82%, #000000);--ok-bg: color-mix(in srgb, var(--ok) 14%, transparent);--warn: var(--warning-color, #d97706);--warn-text: color-mix(in srgb, var(--warn) 82%, #000000);--warn-bg: color-mix(in srgb, var(--warn) 14%, transparent);--err: var(--error-color, #dc2626);--err-text: color-mix(in srgb, var(--err) 82%, #000000);--err-bg: color-mix(in srgb, var(--err) 11%, transparent);--err-border: color-mix(in srgb, var(--err) 40%, transparent);--bg-glow: none;--track-bg: color-mix(in srgb, var(--text) 14%, transparent);--buffer-bg: color-mix(in srgb, var(--text) 24%, transparent);--thumb-bg: var(--surface);--hover-cursor: color-mix(in srgb, var(--text) 42%, transparent);--chk-fg: var(--text-primary-color, #ffffff);--cal-muted: color-mix(in srgb, var(--muted) 75%, transparent);--cal-selected-fg: var(--text);--tl-seg-bg: color-mix(in srgb, var(--accent) 22%, transparent);--tl-seg-border: color-mix(in srgb, var(--accent) 78%, transparent);--tl-seg-active-bg: color-mix(in srgb, var(--accent) 42%, transparent);--tl-seg-active-border: var(--accent);color-scheme:light}*,*:before,*:after{box-sizing:border-box}html,body,#root,.dvr-root{margin:0;min-height:100%;background:var(--bg-glow),var(--bg);color:var(--text);font-family:var(--sans);font-size:13px;-webkit-font-smoothing:antialiased}button,input,select{font:inherit;color:inherit}button{background:none;border:0;padding:0}.mono{font-family:var(--mono);font-variant-numeric:tabular-nums}.app-shell{display:flex;flex-direction:column;min-height:100dvh}.topbar{position:sticky;top:0;z-index:30;min-height:54px;flex-shrink:0;display:flex;align-items:center;justify-content:space-between;gap:12px;padding:6px 20px;background:var(--topbar-bg);-webkit-backdrop-filter:blur(12px);backdrop-filter:blur(12px);border-bottom:1px solid var(--border)}.brand-area{display:flex;align-items:center;gap:10px}.logo-mark{width:30px;height:30px;border-radius:9px;background:linear-gradient(135deg,var(--accent-bg),transparent);border:1px solid var(--accent-border);color:var(--accent);display:flex;align-items:center;justify-content:center;flex-shrink:0}.brand-title{font-size:14.5px;font-weight:650;letter-spacing:-.02em;color:var(--text);white-space:nowrap}.status-chip{display:inline-flex;align-items:center;gap:6px;padding:4px 10px;border-radius:999px;background:var(--surface);border:1px solid var(--border);font-size:11.5px;color:var(--text-dim);white-space:nowrap}.dot{width:7px;height:7px;border-radius:50%;display:inline-block;background:var(--muted);flex-shrink:0}.dot.ok{background:var(--ok);box-shadow:0 0 8px #22c55ea6}.dot.warn{background:var(--warn)}.dot.accent{background:var(--accent)}.dot.err{background:var(--err);box-shadow:0 0 6px #ef4444b3}.nav-pills{display:flex;align-items:center;gap:4px;padding:4px;border-radius:11px;background:var(--surface);border:1px solid var(--border)}.nav-tab{display:inline-flex;align-items:center;justify-content:center;gap:7px;padding:6px 15px;border-radius:8px;font-size:12.5px;font-weight:500;color:var(--muted);letter-spacing:-.01em;cursor:pointer;white-space:nowrap;transition:background .15s ease,color .15s ease}.nav-tab:hover{color:var(--text-dim)}.nav-tab.active{background:var(--surface-3);color:var(--text);box-shadow:inset 0 1px 0 var(--border-subtle)}.topbar-right{display:flex;align-items:center;gap:8px}.clock-pill{display:inline-flex;align-items:center;gap:7px;padding:5px 11px;border-radius:8px;background:var(--surface);border:1px solid var(--border);color:var(--text-dim);font-size:11.5px;white-space:nowrap}.btn{display:inline-flex;align-items:center;justify-content:center;gap:6px;padding:6px 11px;border-radius:8px;border:1px solid var(--border);background:var(--surface);color:var(--text-dim);font-size:12px;font-weight:500;white-space:nowrap;cursor:pointer;transition:background .15s ease,border-color .15s ease,color .15s ease}.btn:hover:not(:disabled){background:var(--surface-2);border-color:var(--border-strong);color:var(--text)}.btn.primary{background:var(--accent-bg);border-color:var(--accent-border);color:var(--accent)}.btn.primary:hover:not(:disabled){background:var(--accent-bg-hover)}.btn.solid{background:var(--accent-strong);border-color:var(--accent);color:var(--accent-text)}.btn.solid:hover:not(:disabled){background:var(--accent-hover)}.btn.ghost{background:transparent;border-color:var(--border)}.btn.icon-only{padding:6px 8px}.btn:disabled{opacity:.45;cursor:not-allowed}.seg-group{display:inline-flex;align-items:center;gap:3px;padding:3px;border-radius:9px;background:var(--surface);border:1px solid var(--border)}.seg-group.wrap-pills{display:inline-flex;flex-wrap:wrap;max-width:100%}.seg-group.wrap-pills .seg-item{max-width:100%;overflow:hidden;text-overflow:ellipsis}.seg-prefix{display:inline-flex;align-items:center;padding:0 4px 0 6px;color:var(--muted)}.seg-item{display:inline-flex;align-items:center;gap:5px;padding:5px 10px;border-radius:6px;font-size:12px;font-weight:500;color:var(--muted);white-space:nowrap;cursor:pointer;transition:background .15s ease,color .15s ease}.seg-item:hover{color:var(--text-dim)}.seg-item.active{background:var(--surface-3);color:var(--text)}.card{background:var(--surface);border:1px solid var(--border);border-radius:var(--card-radius)}.alert-err{padding:10px 14px;border-radius:10px;border:1px solid var(--err-border);background:var(--err-bg);color:var(--err-text);font-size:12.5px}.main-content{flex:1;padding:16px 20px 18px;display:flex;flex-direction:column;min-height:0;width:100%;max-width:1720px;margin:0 auto}.login-wrap{min-height:100dvh;display:grid;place-items:center;padding:24px}.login-card{width:100%;max-width:390px;padding:24px;display:flex;flex-direction:column;gap:15px;box-shadow:0 24px 60px #0000008c}.field{display:flex;flex-direction:column;gap:5px}.field label{font-size:11.5px;color:var(--muted);font-weight:500}.input{background:var(--bg);border:1px solid var(--border-strong);border-radius:8px;padding:8px 11px;font-size:13px;color:var(--text)}.input:focus{outline:none;border-color:var(--accent)}.live-stage{flex:1;display:flex;flex-direction:column;gap:12px;min-height:0}.live-stage:fullscreen{background:var(--bg);padding:12px}.live-toolbar{display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:10px;flex-shrink:0}.toolbar-left,.toolbar-right{display:flex;align-items:center;flex-wrap:wrap;gap:8px}.bento-live{display:flex;flex-direction:column;gap:12px}.bento-live .row-top{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:12px}.bento-live .row-bot{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:12px}.cam-grid{display:grid;gap:12px}.cam-grid.cols-1{grid-template-columns:1fr}.cam-grid.cols-2{grid-template-columns:repeat(2,minmax(0,1fr))}.cam-grid.cols-3{grid-template-columns:repeat(3,minmax(0,1fr))}.cam-grid.focus-matrix{grid-template-columns:repeat(4,minmax(0,1fr));grid-auto-flow:dense}.cam-grid.focus-matrix .cam-tile.featured{grid-column:span 2;grid-row:span 2;aspect-ratio:auto;height:100%;min-height:280px}.cam-tile{position:relative;display:flex;flex-direction:column;border-radius:12px;overflow:hidden;background:#04060a;border:1px solid var(--border);aspect-ratio:16 / 9;cursor:pointer;transition:border-color .15s ease,box-shadow .15s ease}.cam-media-wrap{position:relative;flex:1;width:100%;min-height:0;background:#04060a;overflow:hidden}.cam-grid.cols-1 .cam-tile{max-height:76dvh;margin:0 auto;width:100%}.cam-tile.selected{border-color:var(--accent);box-shadow:0 0 0 1px var(--accent-border)}.cam-tile video{width:100%;height:100%;object-fit:contain;display:block;background:#04060a;pointer-events:none;transition:transform .08s ease-out;will-change:transform}.cam-media-wrap.zoomed{cursor:grab}.cam-media-wrap.zoomed.dragging{cursor:grabbing}.cam-media-wrap.dragging video,.video-stage.dragging video{transition:none}.cam-grad-top{position:absolute;inset:0 0 auto 0;height:68px;background:linear-gradient(to bottom,rgba(6,8,13,.72),transparent);pointer-events:none;z-index:2}.cam-grad-bot{position:absolute;inset:auto 0 0 0;height:58px;background:linear-gradient(to top,rgba(6,8,13,.88) 0%,rgba(6,8,13,.42) 55%,transparent 100%);pointer-events:none;z-index:2}.cam-hud-top{position:absolute;top:10px;left:10px;right:10px;z-index:4;display:flex;align-items:center;justify-content:space-between;gap:8px}.hud-pill{display:inline-flex;align-items:center;gap:7px;padding:5px 10px;border-radius:8px;background:var(--hud-bg);-webkit-backdrop-filter:blur(8px);backdrop-filter:blur(8px);border:1px solid var(--hud-border);white-space:nowrap;max-width:calc(100% - 130px);overflow:hidden}.cam-id{font-size:11px;color:#38bdf8;font-weight:600}.cam-name{font-size:12px;font-weight:600;color:var(--hud-text);letter-spacing:.01em;overflow:hidden;text-overflow:ellipsis}.proto-tag{font-size:10px;font-weight:600;letter-spacing:.04em;padding:2px 6px;border-radius:5px;background:#94a3b838;color:var(--hud-dim);cursor:pointer}.proto-tag.live{background:#22c55e38;color:#4ade80}.proto-tag.connecting{background:#f59e0b38;color:#fbbf24}.proto-tag.error{background:#ef44443d;color:#fca5a5}.hud-actions{display:flex;align-items:center;gap:5px;flex-shrink:0}.hud-icon{width:28px;height:28px;border-radius:7px;background:var(--hud-bg);-webkit-backdrop-filter:blur(8px);backdrop-filter:blur(8px);border:1px solid var(--hud-border);color:var(--hud-dim);display:flex;align-items:center;justify-content:center;cursor:pointer}.hud-icon:hover{background:var(--hud-bg-hover);color:var(--hud-text);border-color:#ffffff47}.cam-hud-bot{position:absolute;bottom:9px;left:11px;right:11px;z-index:4;display:flex;align-items:center;justify-content:space-between;gap:8px;font-size:11px;pointer-events:none}.cam-hud-bot-right{display:flex;align-items:center;gap:7px;pointer-events:auto}.zoom-ctrl{display:inline-flex;align-items:center;gap:2px;padding:2px;border-radius:7px;background:var(--bg);border:1px solid var(--border);color:var(--text-dim)}.zoom-btn,.zoom-val{display:inline-flex;align-items:center;justify-content:center;height:22px;min-width:22px;padding:0 5px;border-radius:5px;cursor:pointer;color:inherit}.zoom-val{font-size:11px;font-weight:600;color:var(--accent)}.zoom-btn:hover:not(:disabled),.zoom-val:hover{background:var(--surface-2);color:var(--text)}.zoom-btn:disabled{opacity:.4;cursor:not-allowed}.zoom-ctrl.compact{padding:1px 2px;background:var(--hud-bg);-webkit-backdrop-filter:blur(8px);backdrop-filter:blur(8px);border-color:var(--hud-border);color:var(--hud-dim)}.zoom-ctrl.compact .zoom-btn,.zoom-ctrl.compact .zoom-val{height:20px;min-width:20px;padding:0 4px}.zoom-ctrl.compact .zoom-btn:hover:not(:disabled),.zoom-ctrl.compact .zoom-val:hover{background:var(--hud-bg-hover);color:var(--hud-text)}.zoom-ctrl.compact .zoom-val{color:#38bdf8}.rec-pill{display:inline-flex;align-items:center;gap:5px;padding:2px 7px;border-radius:5px;background:var(--hud-bg);border:1px solid var(--hud-border);font-size:10px;font-weight:600;color:var(--hud-dim);letter-spacing:.04em}.telemetry{font-size:11px;color:var(--hud-text);text-shadow:0 1px 3px rgba(0,0,0,.85)}.video-overlay{position:absolute;top:0;right:0;bottom:0;left:0;z-index:3;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:10px;padding:16px;background:#04060ab8;color:var(--hud-dim);font-size:12.5px;text-align:center}.video-buffer-pill{position:absolute;left:12px;bottom:12px;z-index:5;padding:4px 10px;border-radius:999px;font-size:11.5px;background:#080a0fd1;border:1px solid rgba(56,189,248,.4);color:#38bdf8;pointer-events:none}.live-footer{min-height:38px;flex-shrink:0;display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:10px;padding:6px 14px;border-radius:10px;background:var(--surface);border:1px solid var(--border);font-size:11.5px;color:var(--muted)}.footer-left,.footer-right{display:flex;align-items:center;flex-wrap:wrap;gap:12px}.sep{color:var(--border-strong)}.pb-view{flex:1;display:flex;flex-direction:column;gap:12px;min-height:0}.pb-topbar{display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:10px;flex-shrink:0}.pb-left-filters,.pb-right-filters{display:flex;align-items:center;flex-wrap:wrap;gap:8px;min-width:0;max-width:100%}.pb-grid{display:grid;grid-template-columns:minmax(0,1fr) clamp(320px,28vw,392px);align-items:start;gap:14px}.pb-main{display:flex;flex-direction:column;gap:12px;min-width:0}.player-card{position:relative;display:flex;flex-direction:column;overflow:hidden}.video-stage{position:relative;width:100%;aspect-ratio:16 / 9;max-height:62dvh;background:#04060a;overflow:hidden}.player-card:fullscreen{display:flex;flex-direction:column;background:#04060a}.player-card:fullscreen .video-stage{flex:1;aspect-ratio:auto;max-height:none}.video-stage video{width:100%;height:100%;object-fit:contain;display:block;background:#04060a;pointer-events:none;transition:transform .08s ease-out;will-change:transform}.video-top-hud{position:absolute;top:12px;left:12px;right:12px;z-index:4;display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:8px}.pb-badge{display:inline-flex;align-items:center;gap:8px;padding:6px 12px;border-radius:9px;background:var(--hud-bg);-webkit-backdrop-filter:blur(10px);backdrop-filter:blur(10px);border:1px solid var(--hud-border);color:var(--hud-text);font-size:12px}.pb-actions-hud{display:flex;align-items:center;gap:6px}.glass-btn{display:inline-flex;align-items:center;gap:6px;padding:6px 10px;border-radius:8px;background:var(--hud-bg);-webkit-backdrop-filter:blur(10px);backdrop-filter:blur(10px);border:1px solid var(--hud-border);color:var(--hud-text);font-size:11.5px;font-weight:500;cursor:pointer}.glass-btn:hover:not(:disabled){background:var(--hud-bg-hover);border-color:#ffffff47}.glass-btn.accent{background:#0284c7db;border-color:#38bdf8b3;color:#fff}.glass-btn.accent:hover:not(:disabled){background:#0369a1f2}.glass-btn:disabled{opacity:.45;cursor:not-allowed}.transport{padding:10px 14px 12px;background:var(--surface);border-top:1px solid var(--border);display:flex;flex-direction:column;gap:9px;flex-shrink:0}.scrub-row{display:flex;align-items:center;gap:10px}.mono-time{font-size:11.5px;color:var(--text-dim);min-width:42px}.scrub-visual-wrap{position:relative;flex:1;height:18px;display:flex;align-items:center}.scrub-track{position:relative;width:100%;height:5px;border-radius:999px;background:var(--track-bg)}.scrub-buffer{position:absolute;left:0;top:0;bottom:0;border-radius:999px;background:var(--buffer-bg)}.scrub-fill{position:absolute;left:0;top:0;bottom:0;border-radius:999px;background:var(--accent)}.scrub-thumb{position:absolute;top:50%;transform:translate(-50%,-50%);width:13px;height:13px;border-radius:50%;background:var(--thumb-bg);border:2.5px solid var(--accent);box-shadow:0 0 8px var(--accent-border);pointer-events:none}.clip-scrubber-overlay{position:absolute;top:0;right:0;bottom:0;left:0;width:100%;height:100%;margin:0;opacity:0;cursor:pointer;touch-action:none}.ctrl-row{display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:8px}.ctrl-left,.ctrl-center,.ctrl-right{display:flex;align-items:center;gap:6px}.step-strip{display:inline-flex;align-items:center;flex-wrap:wrap;background:var(--bg);border:1px solid var(--border);border-radius:8px;padding:2px;gap:2px}.step-btn{padding:4px 8px;border-radius:6px;font-size:11px;color:var(--text-dim);cursor:pointer}.step-btn:hover{background:var(--surface-2);color:var(--text)}.step-div{width:1px;height:14px;background:var(--border);margin:0 2px}.timeline-card{padding:12px 14px 13px;display:flex;flex-direction:column;gap:10px;flex-shrink:0}.tl-head{display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:8px}.tl-head-left,.tl-head-right{display:flex;align-items:center;flex-wrap:wrap;gap:7px}.legend{display:inline-flex;align-items:center;gap:12px;font-size:11px;color:var(--muted)}.leg-item{display:inline-flex;align-items:center;gap:5px}.swatch{width:8px;height:8px;border-radius:2px;display:inline-block}.tl-track{position:relative;height:86px;background:var(--surface-inset);border:1px solid var(--border);border-radius:9px;overflow:hidden;cursor:pointer;-webkit-user-select:none;user-select:none;touch-action:none}.tl-segs{position:absolute;left:0;right:0;top:28px;height:34px}.tl-seg{position:absolute;top:0;bottom:0;background:var(--tl-seg-bg);border-top:2px solid var(--tl-seg-border);border-right:1px solid var(--surface);border-radius:2px}.tl-seg.active{background:var(--tl-seg-active-bg);border-top:2px solid var(--tl-seg-active-border)}.tl-motion{position:absolute;bottom:0;height:4px;background:var(--warn);border-radius:1px;opacity:.95}.tl-range{position:absolute;top:25px;bottom:21px;background:var(--ok-bg);border-left:2px solid var(--ok);border-right:2px solid var(--ok);border-top:1px dashed var(--ok);z-index:3;pointer-events:none}.tl-range-pill{position:absolute;top:4px;transform:translate(-50%);padding:2px 8px;border-radius:5px;background:var(--ok);border:1px solid var(--ok);color:#fff;font-size:10px;display:inline-flex;align-items:center;gap:6px;z-index:6;white-space:nowrap}.tl-range-act{display:inline-flex;align-items:center;gap:4px;color:#fff;cursor:pointer}.tl-range-act:hover{text-decoration:underline}.tl-cursor{position:absolute;top:22px;bottom:0;width:2px;background:var(--ok);box-shadow:0 0 8px var(--ok-bg);z-index:5;pointer-events:none}.tl-cursor:before{content:"";position:absolute;top:0;left:-4px;width:10px;height:7px;background:var(--ok);clip-path:polygon(0 0,100% 0,50% 100%)}.tl-hover{position:absolute;top:22px;bottom:20px;width:1px;background:var(--hover-cursor);z-index:4;pointer-events:none}.tl-tooltip{position:absolute;top:4px;transform:translate(-50%);padding:2px 7px;border-radius:5px;background:var(--surface);border:1px solid var(--border-strong);font-size:10px;color:var(--text);z-index:6;white-space:nowrap;pointer-events:none}.tl-tooltip.has-rec{border-color:var(--accent-border);color:var(--accent)}.tl-ticks{position:absolute;left:0;right:0;bottom:0;height:20px;border-top:1px solid var(--border-subtle);pointer-events:none}.tl-tick{position:absolute;bottom:0;height:18px;border-left:1px solid var(--border);padding-left:4px;font-size:10px;color:var(--muted);line-height:18px}.pb-sidebar{display:flex;flex-direction:column;gap:12px;min-height:0}.cal-card{padding:12px 14px;flex-shrink:0}.card-hdr{display:flex;align-items:center;justify-content:space-between;margin-bottom:8px}.card-title{display:inline-flex;align-items:center;gap:7px;font-size:12.5px;font-weight:600;color:var(--text)}.cal-grid{display:grid;grid-template-columns:repeat(7,1fr);gap:4px;text-align:center}.cal-dow{font-size:10.5px;color:var(--muted);padding-bottom:2px;font-weight:500}.cal-day{position:relative;height:26px;border-radius:7px;display:flex;flex-direction:column;align-items:center;justify-content:center;font-size:11.5px;color:var(--cal-muted);cursor:pointer}.cal-day.empty{cursor:default}.cal-day:disabled{opacity:.35;cursor:not-allowed}.cal-day:not(:disabled):not(.empty):hover{background:var(--surface-2);color:var(--text)}.cal-day.avail{background:var(--surface-2);color:var(--text-dim);border:1px solid var(--border)}.cal-day.avail:after{content:"";width:4px;height:4px;border-radius:50%;background:var(--ok);margin-top:1px}.cal-day.selected{background:var(--accent-bg);border:1px solid var(--accent);color:var(--cal-selected-fg);font-weight:650}.cal-day.selected:after{background:var(--accent)}.cal-foot{margin-top:9px;padding-top:8px;border-top:1px solid var(--border);display:flex;align-items:center;justify-content:space-between;font-size:11px;color:var(--muted)}.seg-card{flex:1;padding:12px 14px;display:flex;flex-direction:column;gap:9px;min-height:260px}.seg-filters{display:flex;align-items:center;justify-content:space-between;gap:6px}.mini-select{display:inline-flex;align-items:center;gap:6px;padding:5px 9px;border-radius:7px;background:var(--surface-inset);border:1px solid var(--border);font-size:11.5px;color:var(--text-dim)}.seg-bulk-bar{display:flex;align-items:center;justify-content:space-between;padding:6px 10px;border-radius:8px;background:var(--accent-bg);border:1px solid var(--accent-border);font-size:11.5px;color:var(--accent)}.seg-list{flex:1;display:flex;flex-direction:column;gap:7px;max-height:310px;overflow-y:auto;padding-right:2px}.seg-row{display:flex;align-items:center;gap:9px;padding:8px 10px;border-radius:9px;background:var(--surface-inset);border:1px solid var(--border)}.seg-row.active{border-color:var(--accent-border);background:var(--accent-bg)}.chk{width:15px;height:15px;border-radius:4px;border:1px solid var(--border-strong);display:flex;align-items:center;justify-content:center;flex-shrink:0;color:var(--chk-fg);cursor:pointer}.chk.checked{background:var(--accent);border-color:var(--accent)}.seg-info{flex:1;min-width:0}.seg-time-line{display:flex;align-items:center;justify-content:space-between;gap:6px}.seg-time{font-size:11.5px;font-weight:600;color:var(--text);white-space:nowrap}.seg-dur{font-size:10.5px;padding:1px 6px;border-radius:5px;background:var(--surface-2);color:var(--accent)}.seg-meta{display:flex;align-items:center;gap:8px;margin-top:3px;font-size:11px;color:var(--muted)}.seg-prog{margin-top:6px;height:3px;border-radius:999px;background:var(--surface-3);overflow:hidden}.seg-prog>div{height:100%;background:var(--accent)}.seg-btns{display:flex;align-items:center;gap:4px;flex-shrink:0}.sm-btn{width:26px;height:26px;border-radius:7px;background:var(--surface-2);border:1px solid var(--border);color:var(--text-dim);display:flex;align-items:center;justify-content:center;cursor:pointer}.sm-btn:hover{border-color:var(--border-strong);color:var(--text)}.sm-btn.play{background:var(--accent-strong);border-color:var(--accent);color:var(--accent-text)}.settings-view{display:flex;flex-direction:column;gap:14px}.set-head{display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:10px}.set-title-wrap{display:flex;flex-direction:column;gap:3px}.set-title-row{display:flex;align-items:center;flex-wrap:wrap;gap:10px}.set-title{margin:0;font-size:16px;font-weight:650;letter-spacing:-.02em}.mvp-pill{padding:3px 9px;border-radius:999px;background:var(--surface-2);border:1px solid var(--border);font-size:11px;color:var(--muted)}.set-sub{margin:0;font-size:12px;color:var(--muted)}.bento-3{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:14px}.info-card{padding:16px 18px;display:flex;flex-direction:column;gap:12px}.info-hdr{display:flex;align-items:center;justify-content:space-between;gap:8px}.info-title{display:inline-flex;align-items:center;gap:8px;font-size:13px;font-weight:600;color:var(--text)}.info-ico{width:28px;height:28px;border-radius:8px;background:var(--surface-2);border:1px solid var(--border);color:var(--accent);display:flex;align-items:center;justify-content:center}.kv-list{display:flex;flex-direction:column;gap:8px}.kv{display:flex;align-items:center;justify-content:space-between;gap:12px;padding-bottom:7px;border-bottom:1px solid var(--border-subtle);font-size:12px}.kv:last-child{border-bottom:0;padding-bottom:0}.kv-k{color:var(--muted)}.kv-v{color:var(--text);font-weight:500;text-align:right;overflow-wrap:anywhere}.disk-hero{display:flex;align-items:baseline;justify-content:space-between;margin-bottom:6px}.disk-big{font-size:20px;font-weight:650;color:var(--text);letter-spacing:-.02em}.disk-bar{height:8px;border-radius:999px;background:var(--surface-inset);border:1px solid var(--border);overflow:hidden;margin-bottom:4px}.disk-fill{height:100%;background:linear-gradient(90deg,var(--accent-strong) 0%,var(--accent) 72%,var(--warn) 100%);border-radius:999px}.pill-ok,.pill-muted,.pill-warn{display:inline-flex;align-items:center;gap:5px;padding:2px 8px;border-radius:999px;font-size:11px;font-weight:550;white-space:nowrap}.pill-ok{background:var(--ok-bg);color:var(--ok-text)}.pill-muted{background:var(--surface-2);border:1px solid var(--border);color:var(--muted)}.pill-warn{background:var(--warn-bg);color:var(--warn-text)}.ch-card{padding:16px 18px;display:flex;flex-direction:column;gap:12px}.ch-table-scroll{overflow-x:auto}.ch-table{display:flex;flex-direction:column;gap:8px;min-width:780px}.ch-thead{display:grid;grid-template-columns:240px 185px 115px 220px 1fr;align-items:center;padding:0 12px 6px;border-bottom:1px solid var(--border);font-size:11px;color:var(--muted);text-transform:uppercase;letter-spacing:.04em}.ch-row{display:grid;grid-template-columns:240px 185px 115px 220px 1fr;align-items:center;padding:10px 12px;border-radius:10px;background:var(--surface-inset);border:1px solid var(--border)}.ch-ident{display:flex;align-items:center;gap:12px}.ch-thumb{width:68px;height:38px;border-radius:6px;overflow:hidden;border:1px solid var(--border-strong);background:var(--surface-2);flex-shrink:0}.ch-thumb img{width:100%;height:100%;object-fit:cover;display:block}.ch-thumb-empty{width:100%;height:100%;display:flex;align-items:center;justify-content:center;color:var(--muted)}.ch-name{font-size:12.5px;font-weight:600;color:var(--text)}.ch-sub{font-size:11px;color:var(--muted);margin-top:2px}.slider-pair{display:flex;flex-direction:column;gap:5px;padding-right:14px}.slider-line{display:flex;align-items:center;gap:8px;font-size:11px;color:var(--muted)}.mini-bar{flex:1;height:4px;border-radius:999px;background:var(--surface-3);overflow:hidden}.mini-bar>div{height:100%;background:var(--accent)}.ch-actions{display:flex;align-items:center;justify-content:flex-end;gap:6px}@media(max-width:1140px){.hide-md{display:none}.pb-grid{grid-template-columns:1fr}.bento-3,.cam-grid.focus-matrix{grid-template-columns:repeat(2,minmax(0,1fr))}.cam-grid.focus-matrix .cam-tile.featured{grid-column:span 2;grid-row:span 1;aspect-ratio:16 / 9;height:auto;min-height:220px}}@media(max-width:820px){.hide-sm{display:none}.topbar{flex-wrap:wrap;padding:8px 12px}.nav-pills{order:3;width:100%;justify-content:space-around}.nav-tab{flex:1;padding:6px 8px}.main-content{padding:12px}.bento-live .row-top,.bento-live .row-bot,.cam-grid.cols-2,.cam-grid.cols-3,.cam-grid.focus-matrix,.bento-3{grid-template-columns:1fr;flex:none}.cam-grid.focus-matrix .cam-tile.featured{grid-column:span 1;grid-row:span 1;aspect-ratio:16 / 9;height:auto;min-height:190px}.bento-live .cam-tile,.cam-grid .cam-tile{aspect-ratio:16 / 9;min-height:190px}.video-stage{aspect-ratio:16 / 9;min-height:200px}.pb-left-filters{width:100%}.seg-group.wrap-pills{display:flex;width:100%;flex-wrap:wrap}.seg-group.wrap-pills .seg-item{flex:1 1 auto;justify-content:center;min-width:0}.player-card:not(:fullscreen) .video-top-hud{position:static;background:var(--surface);border-bottom:1px solid var(--border);padding:8px 10px;gap:8px}.player-card:not(:fullscreen) .video-stage .cam-grad-top{display:none}.player-card:not(:fullscreen) .pb-badge{background:transparent;border:0;padding:0;-webkit-backdrop-filter:none;backdrop-filter:none;color:var(--text)}.player-card:not(:fullscreen) .pb-actions-hud{width:100%;flex-wrap:wrap}.player-card:not(:fullscreen) .glass-btn{background:var(--surface-2);border-color:var(--border);color:var(--text);-webkit-backdrop-filter:none;backdrop-filter:none;padding:5px 9px}.player-card:not(:fullscreen) .glass-btn.accent{background:var(--accent-strong);border-color:var(--accent);color:var(--accent-text)}.ctrl-row{justify-content:center}}@media(max-width:640px){.cam-tile:not(:fullscreen){aspect-ratio:auto;min-height:0}.cam-tile:not(:fullscreen) .cam-hud-top{position:static;background:var(--surface);border-bottom:1px solid var(--border);padding:6px 8px}.cam-tile:not(:fullscreen) .cam-media-wrap{flex:none;aspect-ratio:16 / 9}.cam-tile:not(:fullscreen) .cam-grad-top{display:none}.cam-tile:not(:fullscreen) .hud-pill{background:transparent;border:0;padding:0;-webkit-backdrop-filter:none;backdrop-filter:none;max-width:none;flex:1;min-width:0}.cam-tile:not(:fullscreen) .cam-id{color:var(--accent)}.cam-tile:not(:fullscreen) .cam-name{color:var(--text)}.cam-tile:not(:fullscreen) .hud-icon{background:var(--surface-2);border-color:var(--border);color:var(--text-dim);-webkit-backdrop-filter:none;backdrop-filter:none}.cam-tile:not(:fullscreen) .proto-tag{background:var(--surface-2);color:var(--text-dim)}.cam-tile:not(:fullscreen) .proto-tag.live{background:var(--ok-bg);color:var(--ok-text)}.cam-tile:not(:fullscreen) .proto-tag.connecting{background:var(--warn-bg);color:var(--warn-text)}.cam-tile:not(:fullscreen) .proto-tag.error{background:var(--err-bg);color:var(--err-text)}}';
function Ca(s) {
  var h, u;
  return typeof ((h = s == null ? void 0 : s.themes) == null ? void 0 : h.darkMode) == "boolean" ? s.themes.darkMode : typeof window < "u" && !!((u = window.matchMedia) != null && u.call(window, "(prefers-color-scheme: dark)").matches);
}
class yp extends HTMLElement {
  constructor() {
    super();
    zn(this, "_hass", null);
    zn(this, "_narrow", !1);
    zn(this, "_darkMode", !0);
    zn(this, "_themeName", "");
    zn(this, "_userName", "");
    zn(this, "_root", null);
    zn(this, "_mountNode", null);
    const u = this.attachShadow({ mode: "open" }), M = document.createElement("style");
    M.textContent = xp;
    const N = document.createElement("div");
    N.className = "dvr-root";
    const w = Ca(null);
    this._darkMode = w, N.setAttribute("data-ha-theme", w ? "dark" : "light"), u.appendChild(M), u.appendChild(N), this._mountNode = N;
  }
  applyThemeAttr(u) {
    var N;
    const M = u ? "dark" : "light";
    this.setAttribute("data-ha-theme", M), (N = this._mountNode) == null || N.setAttribute("data-ha-theme", M);
  }
  set hass(u) {
    var z, W;
    const M = !this._hass && !!u, N = Ca(u), w = ((z = u == null ? void 0 : u.themes) == null ? void 0 : z.theme) || "", ne = ((W = u == null ? void 0 : u.user) == null ? void 0 : W.name) || "", Z = M || N !== this._darkMode || w !== this._themeName || ne !== this._userName;
    this._hass = u, this._darkMode = N, this._themeName = w, this._userName = ne, this.applyThemeAttr(N), ka(() => this._hass), Z && this.render();
  }
  set narrow(u) {
    const M = !!u;
    this._narrow !== M && (this._narrow = M, this.render());
  }
  set panel(u) {
  }
  connectedCallback() {
    ka(() => this._hass), !this._root && this._mountNode && (this._root = Df.createRoot(this._mountNode)), this.applyThemeAttr(Ca(this._hass)), this.render();
  }
  disconnectedCallback() {
    this._root && (this._root.unmount(), this._root = null), ka(null);
  }
  render() {
    var u;
    !this._root || !this._hass || this._root.render(
      /* @__PURE__ */ i.jsx(k.StrictMode, { children: /* @__PURE__ */ i.jsx(
        vp,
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
customElements.get("life-dvr-panel") || customElements.define("life-dvr-panel", yp);
