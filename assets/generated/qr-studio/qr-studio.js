// \0rolldown/runtime.js
var e = (e, t) => () => (t || (e((t = { exports: {} }).exports, t, t.exports), e = null), t.exports), t = /* @__PURE__ */ e(((e) => {
	var t = Symbol.for("react.transitional.element"), n = Symbol.for("react.portal"), r = Symbol.for("react.fragment"), i = Symbol.for("react.strict_mode"), a = Symbol.for("react.profiler"), o = Symbol.for("react.consumer"), s = Symbol.for("react.context"), c = Symbol.for("react.forward_ref"), l = Symbol.for("react.suspense"), u = Symbol.for("react.memo"), d = Symbol.for("react.lazy"), f = Symbol.for("react.activity"), p = Symbol.iterator, m = {
		isMounted: function() {
			return !1;
		},
		enqueueForceUpdate: function() {},
		enqueueReplaceState: function() {},
		enqueueSetState: function() {}
	}, h = Object.assign, g = {};
	function _(e, t, n) {
		this.props = e, this.context = t, this.refs = g, this.updater = n || m;
	}
	_.prototype.isReactComponent = {}, _.prototype.setState = function(e, t) {
		if (typeof e != "object" && typeof e != "function" && e != null) throw Error("takes an object of state variables to update or a function which returns an object of state variables.");
		this.updater.enqueueSetState(this, e, t, "setState");
	}, _.prototype.forceUpdate = function(e) {
		this.updater.enqueueForceUpdate(this, e, "forceUpdate");
	};
	function v() {}
	v.prototype = _.prototype;
	function y(e, t, n) {
		this.props = e, this.context = t, this.refs = g, this.updater = n || m;
	}
	var b = y.prototype = new v();
	b.constructor = y, h(b, _.prototype), b.isPureReactComponent = !0;
	var x = Array.isArray;
	function S() {}
	var C = {
		H: null,
		A: null,
		T: null,
		S: null
	}, ee = Object.prototype.hasOwnProperty;
	function w(e, n, r) {
		var i = r.ref;
		return {
			$$typeof: t,
			type: e,
			key: n,
			ref: i === void 0 ? null : i,
			props: r
		};
	}
	function te(e) {
		return typeof e == "object" && !!e && e.$$typeof === t;
	}
	var T = /\/+/g;
	function ne(e, t) {
		return typeof e == "object" && e && e.key != null ? function(e) {
			var t = {
				"=": "=0",
				":": "=2"
			};
			return "$" + e.replace(/[=:]/g, function(e) {
				return t[e];
			});
		}("" + e.key) : t.toString(36);
	}
	function re(e) {
		switch (e.status) {
			case "fulfilled": return e.value;
			case "rejected": throw e.reason;
			default: switch (typeof e.status == "string" ? e.then(S, S) : (e.status = "pending", e.then(function(t) {
				e.status === "pending" && (e.status = "fulfilled", e.value = t);
			}, function(t) {
				e.status === "pending" && (e.status = "rejected", e.reason = t);
			})), e.status) {
				case "fulfilled": return e.value;
				case "rejected": throw e.reason;
			}
		}
		throw e;
	}
	function ie(e, r, i, a, o) {
		var s = typeof e;
		(s === "undefined" || s === "boolean") && (e = null);
		var c = !1;
		if (e === null) c = !0;
		else switch (s) {
			case "bigint":
			case "string":
			case "number":
				c = !0;
				break;
			case "object": switch (e.$$typeof) {
				case t:
				case n:
					c = !0;
					break;
				case d: return c = e._init, ie(c(e._payload), r, i, a, o);
			}
		}
		if (c) return o = o(e), c = a === "" ? "." + ne(e, 0) : a, x(o) ? (i = "", c != null && (i = c.replace(T, "$&/") + "/"), ie(o, r, i, "", function(e) {
			return e;
		})) : o != null && (te(o) && (o = function(e, t) {
			return w(e.type, t, e.props);
		}(o, i + (o.key == null || e && e.key === o.key ? "" : ("" + o.key).replace(T, "$&/") + "/") + c)), r.push(o)), 1;
		c = 0;
		var l = a === "" ? "." : a + ":";
		if (x(e)) for (var u = 0; u < e.length; u++) a = e[u], s = l + ne(a, u), c += ie(a, r, i, s, o);
		else if (typeof (u = function(e) {
			return typeof e != "object" || !e ? null : typeof (e = p && e[p] || e["@@iterator"]) == "function" ? e : null;
		}(e)) == "function") for (e = u.call(e), u = 0; !(a = e.next()).done;) a = a.value, s = l + ne(a, u++), c += ie(a, r, i, s, o);
		else if (s === "object") {
			if (typeof e.then == "function") return ie(re(e), r, i, a, o);
			throw r = String(e), Error("Objects are not valid as a React child (found: " + (r === "[object Object]" ? "object with keys {" + Object.keys(e).join(", ") + "}" : r) + "). If you meant to render a collection of children, use an array instead.");
		}
		return c;
	}
	function E(e, t, n) {
		if (e == null) return e;
		var r = [], i = 0;
		return ie(e, r, "", "", function(e) {
			return t.call(n, e, i++);
		}), r;
	}
	function ae(e) {
		if (e._status === -1) {
			var t = e._result;
			(t = t()).then(function(t) {
				(e._status === 0 || e._status === -1) && (e._status = 1, e._result = t);
			}, function(t) {
				(e._status === 0 || e._status === -1) && (e._status = 2, e._result = t);
			}), e._status === -1 && (e._status = 0, e._result = t);
		}
		if (e._status === 1) return e._result.default;
		throw e._result;
	}
	var oe = typeof reportError == "function" ? reportError : function(e) {
		if (typeof window == "object" && typeof window.ErrorEvent == "function") {
			var t = new window.ErrorEvent("error", {
				bubbles: !0,
				cancelable: !0,
				message: typeof e == "object" && e && typeof e.message == "string" ? String(e.message) : String(e),
				error: e
			});
			if (!window.dispatchEvent(t)) return;
		} else if (typeof process == "object" && typeof process.emit == "function") {
			process.emit("uncaughtException", e);
			return;
		}
		console.error(e);
	}, se = {
		map: E,
		forEach: function(e, t, n) {
			E(e, function() {
				t.apply(this, arguments);
			}, n);
		},
		count: function(e) {
			var t = 0;
			return E(e, function() {
				t++;
			}), t;
		},
		toArray: function(e) {
			return E(e, function(e) {
				return e;
			}) || [];
		},
		only: function(e) {
			if (!te(e)) throw Error("React.Children.only expected to receive a single React element child.");
			return e;
		}
	};
	e.Activity = f, e.Children = se, e.Component = _, e.Fragment = r, e.Profiler = a, e.PureComponent = y, e.StrictMode = i, e.Suspense = l, e.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = C, e.__COMPILER_RUNTIME = {
		__proto__: null,
		c: function(e) {
			return C.H.useMemoCache(e);
		}
	}, e.cache = function(e) {
		return function() {
			return e.apply(null, arguments);
		};
	}, e.cacheSignal = function() {
		return null;
	}, e.cloneElement = function(e, t, n) {
		if (e == null) throw Error("The argument must be a React element, but you passed " + e + ".");
		var r = h({}, e.props), i = e.key;
		if (t != null) for (a in t.key !== void 0 && (i = "" + t.key), t) !ee.call(t, a) || a === "key" || a === "__self" || a === "__source" || a === "ref" && t.ref === void 0 || (r[a] = t[a]);
		var a = arguments.length - 2;
		if (a === 1) r.children = n;
		else if (1 < a) {
			for (var o = Array(a), s = 0; s < a; s++) o[s] = arguments[s + 2];
			r.children = o;
		}
		return w(e.type, i, r);
	}, e.createContext = function(e) {
		return e = {
			$$typeof: s,
			_currentValue: e,
			_currentValue2: e,
			_threadCount: 0,
			Provider: null,
			Consumer: null
		}, e.Provider = e, e.Consumer = {
			$$typeof: o,
			_context: e
		}, e;
	}, e.createElement = function(e, t, n) {
		var r, i = {}, a = null;
		if (t != null) for (r in t.key !== void 0 && (a = "" + t.key), t) ee.call(t, r) && r !== "key" && r !== "__self" && r !== "__source" && (i[r] = t[r]);
		var o = arguments.length - 2;
		if (o === 1) i.children = n;
		else if (1 < o) {
			for (var s = Array(o), c = 0; c < o; c++) s[c] = arguments[c + 2];
			i.children = s;
		}
		if (e && e.defaultProps) for (r in o = e.defaultProps) i[r] === void 0 && (i[r] = o[r]);
		return w(e, a, i);
	}, e.createRef = function() {
		return { current: null };
	}, e.forwardRef = function(e) {
		return {
			$$typeof: c,
			render: e
		};
	}, e.isValidElement = te, e.lazy = function(e) {
		return {
			$$typeof: d,
			_payload: {
				_status: -1,
				_result: e
			},
			_init: ae
		};
	}, e.memo = function(e, t) {
		return {
			$$typeof: u,
			type: e,
			compare: t === void 0 ? null : t
		};
	}, e.startTransition = function(e) {
		var t = C.T, n = {};
		C.T = n;
		try {
			var r = e(), i = C.S;
			i !== null && i(n, r), typeof r == "object" && r && typeof r.then == "function" && r.then(S, oe);
		} catch (e) {
			oe(e);
		} finally {
			t !== null && n.types !== null && (t.types = n.types), C.T = t;
		}
	}, e.unstable_useCacheRefresh = function() {
		return C.H.useCacheRefresh();
	}, e.use = function(e) {
		return C.H.use(e);
	}, e.useActionState = function(e, t, n) {
		return C.H.useActionState(e, t, n);
	}, e.useCallback = function(e, t) {
		return C.H.useCallback(e, t);
	}, e.useContext = function(e) {
		return C.H.useContext(e);
	}, e.useDebugValue = function() {}, e.useDeferredValue = function(e, t) {
		return C.H.useDeferredValue(e, t);
	}, e.useEffect = function(e, t) {
		return C.H.useEffect(e, t);
	}, e.useEffectEvent = function(e) {
		return C.H.useEffectEvent(e);
	}, e.useId = function() {
		return C.H.useId();
	}, e.useImperativeHandle = function(e, t, n) {
		return C.H.useImperativeHandle(e, t, n);
	}, e.useInsertionEffect = function(e, t) {
		return C.H.useInsertionEffect(e, t);
	}, e.useLayoutEffect = function(e, t) {
		return C.H.useLayoutEffect(e, t);
	}, e.useMemo = function(e, t) {
		return C.H.useMemo(e, t);
	}, e.useOptimistic = function(e, t) {
		return C.H.useOptimistic(e, t);
	}, e.useReducer = function(e, t, n) {
		return C.H.useReducer(e, t, n);
	}, e.useRef = function(e) {
		return C.H.useRef(e);
	}, e.useState = function(e) {
		return C.H.useState(e);
	}, e.useSyncExternalStore = function(e, t, n) {
		return C.H.useSyncExternalStore(e, t, n);
	}, e.useTransition = function() {
		return C.H.useTransition();
	}, e.version = "19.2.8";
})), n = /* @__PURE__ */ e(((e, n) => {
	n.exports = t();
})), r = /* @__PURE__ */ e(((e) => {
	function t(e, t) {
		var n = e.length;
		for (e.push(t); 0 < n;) {
			var r = n - 1 >>> 1, a = e[r];
			if (0 < i(a, t)) e[r] = t, e[n] = a, n = r;
			else break;
		}
	}
	function n(e) {
		return e.length === 0 ? null : e[0];
	}
	function r(e) {
		if (e.length === 0) return null;
		var t = e[0], n = e.pop();
		if (n !== t) {
			e[0] = n;
			for (var r = 0, a = e.length, o = a >>> 1; r < o;) {
				var s = 2 * (r + 1) - 1, c = e[s], l = s + 1, u = e[l];
				if (0 > i(c, n)) l < a && 0 > i(u, c) ? (e[r] = u, e[l] = n, r = l) : (e[r] = c, e[s] = n, r = s);
				else if (l < a && 0 > i(u, n)) e[r] = u, e[l] = n, r = l;
				else break;
			}
		}
		return t;
	}
	function i(e, t) {
		var n = e.sortIndex - t.sortIndex;
		return n === 0 ? e.id - t.id : n;
	}
	if (e.unstable_now = void 0, typeof performance == "object" && typeof performance.now == "function") {
		var a = performance;
		e.unstable_now = function() {
			return a.now();
		};
	} else {
		var o = Date, s = o.now();
		e.unstable_now = function() {
			return o.now() - s;
		};
	}
	var c = [], l = [], u = 1, d = null, f = 3, p = !1, m = !1, h = !1, g = !1, _ = typeof setTimeout == "function" ? setTimeout : null, v = typeof clearTimeout == "function" ? clearTimeout : null, y = typeof setImmediate < "u" ? setImmediate : null;
	function b(e) {
		for (var i = n(l); i !== null;) {
			if (i.callback === null) r(l);
			else if (i.startTime <= e) r(l), i.sortIndex = i.expirationTime, t(c, i);
			else break;
			i = n(l);
		}
	}
	function x(e) {
		if (h = !1, b(e), !m) {
			if (n(c) !== null) m = !0, S || (S = !0, ne());
			else {
				var t = n(l);
				t !== null && E(x, t.startTime - e);
			}
		}
	}
	var S = !1, C = -1, ee = 5, w = -1;
	function te() {
		return g ? !0 : !(e.unstable_now() - w < ee);
	}
	function T() {
		if (g = !1, S) {
			var t = e.unstable_now();
			w = t;
			var i = !0;
			try {
				e: {
					m = !1, h && (h = !1, v(C), C = -1), p = !0;
					var a = f;
					try {
						t: {
							for (b(t), d = n(c); d !== null && !(d.expirationTime > t && te());) {
								var o = d.callback;
								if (typeof o == "function") {
									d.callback = null, f = d.priorityLevel;
									var s = o(d.expirationTime <= t);
									if (t = e.unstable_now(), typeof s == "function") {
										d.callback = s, b(t), i = !0;
										break t;
									}
									d === n(c) && r(c), b(t);
								} else r(c);
								d = n(c);
							}
							if (d !== null) i = !0;
							else {
								var u = n(l);
								u !== null && E(x, u.startTime - t), i = !1;
							}
						}
						break e;
					} finally {
						d = null, f = a, p = !1;
					}
					i = void 0;
				}
			} finally {
				i ? ne() : S = !1;
			}
		}
	}
	var ne;
	if (typeof y == "function") ne = function() {
		y(T);
	};
	else if (typeof MessageChannel < "u") {
		var re = new MessageChannel(), ie = re.port2;
		re.port1.onmessage = T, ne = function() {
			ie.postMessage(null);
		};
	} else ne = function() {
		_(T, 0);
	};
	function E(t, n) {
		C = _(function() {
			t(e.unstable_now());
		}, n);
	}
	e.unstable_IdlePriority = 5, e.unstable_ImmediatePriority = 1, e.unstable_LowPriority = 4, e.unstable_NormalPriority = 3, e.unstable_Profiling = null, e.unstable_UserBlockingPriority = 2, e.unstable_cancelCallback = function(e) {
		e.callback = null;
	}, e.unstable_forceFrameRate = function(e) {
		0 > e || 125 < e ? console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported") : ee = 0 < e ? Math.floor(1e3 / e) : 5;
	}, e.unstable_getCurrentPriorityLevel = function() {
		return f;
	}, e.unstable_next = function(e) {
		switch (f) {
			case 1:
			case 2:
			case 3:
				var t = 3;
				break;
			default: t = f;
		}
		var n = f;
		f = t;
		try {
			return e();
		} finally {
			f = n;
		}
	}, e.unstable_requestPaint = function() {
		g = !0;
	}, e.unstable_runWithPriority = function(e, t) {
		switch (e) {
			case 1:
			case 2:
			case 3:
			case 4:
			case 5: break;
			default: e = 3;
		}
		var n = f;
		f = e;
		try {
			return t();
		} finally {
			f = n;
		}
	}, e.unstable_scheduleCallback = function(r, i, a) {
		var o = e.unstable_now();
		switch (typeof a == "object" && a ? (a = a.delay, a = typeof a == "number" && 0 < a ? o + a : o) : a = o, r) {
			case 1:
				var s = -1;
				break;
			case 2:
				s = 250;
				break;
			case 5:
				s = 0x3fffffff;
				break;
			case 4:
				s = 1e4;
				break;
			default: s = 5e3;
		}
		return s = a + s, r = {
			id: u++,
			callback: i,
			priorityLevel: r,
			startTime: a,
			expirationTime: s,
			sortIndex: -1
		}, a > o ? (r.sortIndex = a, t(l, r), n(c) === null && r === n(l) && (h ? (v(C), C = -1) : h = !0, E(x, a - o))) : (r.sortIndex = s, t(c, r), m || p || (m = !0, S || (S = !0, ne()))), r;
	}, e.unstable_shouldYield = te, e.unstable_wrapCallback = function(e) {
		var t = f;
		return function() {
			var n = f;
			f = t;
			try {
				return e.apply(this, arguments);
			} finally {
				f = n;
			}
		};
	};
})), i = /* @__PURE__ */ e(((e, t) => {
	t.exports = r();
})), a = /* @__PURE__ */ e(((e) => {
	var t = n();
	function r(e) {
		var t = "https://react.dev/errors/" + e;
		if (1 < arguments.length) {
			t += "?args[]=" + encodeURIComponent(arguments[1]);
			for (var n = 2; n < arguments.length; n++) t += "&args[]=" + encodeURIComponent(arguments[n]);
		}
		return "Minified React error #" + e + "; visit " + t + " for the full message or use the non-minified dev environment for full errors and additional helpful warnings.";
	}
	function i() {}
	var a = {
		d: {
			f: i,
			r: function() {
				throw Error(r(522));
			},
			D: i,
			C: i,
			L: i,
			m: i,
			X: i,
			S: i,
			M: i
		},
		p: 0,
		findDOMNode: null
	}, o = Symbol.for("react.portal"), s = t.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;
	function c(e, t) {
		if (e === "font") return "";
		if (typeof t == "string") return t === "use-credentials" ? t : "";
	}
	e.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = a, e.createPortal = function(e, t) {
		var n = 2 < arguments.length && arguments[2] !== void 0 ? arguments[2] : null;
		if (!t || t.nodeType !== 1 && t.nodeType !== 9 && t.nodeType !== 11) throw Error(r(299));
		return function(e, t, n) {
			var r = 3 < arguments.length && arguments[3] !== void 0 ? arguments[3] : null;
			return {
				$$typeof: o,
				key: r == null ? null : "" + r,
				children: e,
				containerInfo: t,
				implementation: n
			};
		}(e, t, null, n);
	}, e.flushSync = function(e) {
		var t = s.T, n = a.p;
		try {
			if (s.T = null, a.p = 2, e) return e();
		} finally {
			s.T = t, a.p = n, a.d.f();
		}
	}, e.preconnect = function(e, t) {
		typeof e == "string" && (t ? (t = t.crossOrigin, t = typeof t == "string" ? t === "use-credentials" ? t : "" : void 0) : t = null, a.d.C(e, t));
	}, e.prefetchDNS = function(e) {
		typeof e == "string" && a.d.D(e);
	}, e.preinit = function(e, t) {
		if (typeof e == "string" && t && typeof t.as == "string") {
			var n = t.as, r = c(n, t.crossOrigin), i = typeof t.integrity == "string" ? t.integrity : void 0, o = typeof t.fetchPriority == "string" ? t.fetchPriority : void 0;
			n === "style" ? a.d.S(e, typeof t.precedence == "string" ? t.precedence : void 0, {
				crossOrigin: r,
				integrity: i,
				fetchPriority: o
			}) : n === "script" && a.d.X(e, {
				crossOrigin: r,
				integrity: i,
				fetchPriority: o,
				nonce: typeof t.nonce == "string" ? t.nonce : void 0
			});
		}
	}, e.preinitModule = function(e, t) {
		if (typeof e == "string") {
			if (typeof t == "object" && t) {
				if (t.as == null || t.as === "script") {
					var n = c(t.as, t.crossOrigin);
					a.d.M(e, {
						crossOrigin: n,
						integrity: typeof t.integrity == "string" ? t.integrity : void 0,
						nonce: typeof t.nonce == "string" ? t.nonce : void 0
					});
				}
			} else t ?? a.d.M(e);
		}
	}, e.preload = function(e, t) {
		if (typeof e == "string" && typeof t == "object" && t && typeof t.as == "string") {
			var n = t.as, r = c(n, t.crossOrigin);
			a.d.L(e, n, {
				crossOrigin: r,
				integrity: typeof t.integrity == "string" ? t.integrity : void 0,
				nonce: typeof t.nonce == "string" ? t.nonce : void 0,
				type: typeof t.type == "string" ? t.type : void 0,
				fetchPriority: typeof t.fetchPriority == "string" ? t.fetchPriority : void 0,
				referrerPolicy: typeof t.referrerPolicy == "string" ? t.referrerPolicy : void 0,
				imageSrcSet: typeof t.imageSrcSet == "string" ? t.imageSrcSet : void 0,
				imageSizes: typeof t.imageSizes == "string" ? t.imageSizes : void 0,
				media: typeof t.media == "string" ? t.media : void 0
			});
		}
	}, e.preloadModule = function(e, t) {
		if (typeof e == "string") {
			if (t) {
				var n = c(t.as, t.crossOrigin);
				a.d.m(e, {
					as: typeof t.as == "string" && t.as !== "script" ? t.as : void 0,
					crossOrigin: n,
					integrity: typeof t.integrity == "string" ? t.integrity : void 0
				});
			} else a.d.m(e);
		}
	}, e.requestFormReset = function(e) {
		a.d.r(e);
	}, e.unstable_batchedUpdates = function(e, t) {
		return e(t);
	}, e.useFormState = function(e, t, n) {
		return s.H.useFormState(e, t, n);
	}, e.useFormStatus = function() {
		return s.H.useHostTransitionStatus();
	}, e.version = "19.2.8";
})), o = /* @__PURE__ */ e(((e, t) => {
	function n() {
		if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u" && typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE == "function") try {
			__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(n);
		} catch (e) {
			console.error(e);
		}
	}
	n(), t.exports = a();
})), s = /* @__PURE__ */ e(((e) => {
	var t = i(), r = n(), a = o();
	function s(e) {
		var t = "https://react.dev/errors/" + e;
		if (1 < arguments.length) {
			t += "?args[]=" + encodeURIComponent(arguments[1]);
			for (var n = 2; n < arguments.length; n++) t += "&args[]=" + encodeURIComponent(arguments[n]);
		}
		return "Minified React error #" + e + "; visit " + t + " for the full message or use the non-minified dev environment for full errors and additional helpful warnings.";
	}
	function c(e) {
		var t = e, n = e;
		if (e.alternate) for (; t.return;) t = t.return;
		else {
			e = t;
			do
				(t = e).flags & 4098 && (n = t.return), e = t.return;
			while (e);
		}
		return t.tag === 3 ? n : null;
	}
	function l(e) {
		if (e.tag === 13) {
			var t = e.memoizedState;
			if (t === null && (e = e.alternate) !== null && (t = e.memoizedState), t !== null) return t.dehydrated;
		}
		return null;
	}
	function u(e) {
		if (e.tag === 31) {
			var t = e.memoizedState;
			if (t === null && (e = e.alternate) !== null && (t = e.memoizedState), t !== null) return t.dehydrated;
		}
		return null;
	}
	function d(e) {
		if (c(e) !== e) throw Error(s(188));
	}
	function f(e) {
		var t = e.alternate;
		if (!t) {
			if ((t = c(e)) === null) throw Error(s(188));
			return t === e ? e : null;
		}
		for (var n = e, r = t;;) {
			var i = n.return;
			if (i === null) break;
			var a = i.alternate;
			if (a === null) {
				if ((r = i.return) !== null) {
					n = r;
					continue;
				}
				break;
			}
			if (i.child === a.child) {
				for (a = i.child; a;) {
					if (a === n) return d(i), e;
					if (a === r) return d(i), t;
					a = a.sibling;
				}
				throw Error(s(188));
			}
			if (n.return !== r.return) n = i, r = a;
			else {
				for (var o = !1, l = i.child; l;) {
					if (l === n) {
						o = !0, n = i, r = a;
						break;
					}
					if (l === r) {
						o = !0, r = i, n = a;
						break;
					}
					l = l.sibling;
				}
				if (!o) {
					for (l = a.child; l;) {
						if (l === n) {
							o = !0, n = a, r = i;
							break;
						}
						if (l === r) {
							o = !0, r = a, n = i;
							break;
						}
						l = l.sibling;
					}
					if (!o) throw Error(s(189));
				}
			}
			if (n.alternate !== r) throw Error(s(190));
		}
		if (n.tag !== 3) throw Error(s(188));
		return n.stateNode.current === n ? e : t;
	}
	function p(e) {
		var t = e.tag;
		if (t === 5 || t === 26 || t === 27 || t === 6) return e;
		for (e = e.child; e !== null;) {
			if ((t = p(e)) !== null) return t;
			e = e.sibling;
		}
		return null;
	}
	var m = Object.assign, h = Symbol.for("react.element"), g = Symbol.for("react.transitional.element"), _ = Symbol.for("react.portal"), v = Symbol.for("react.fragment"), y = Symbol.for("react.strict_mode"), b = Symbol.for("react.profiler"), x = Symbol.for("react.consumer"), S = Symbol.for("react.context"), C = Symbol.for("react.forward_ref"), ee = Symbol.for("react.suspense"), w = Symbol.for("react.suspense_list"), te = Symbol.for("react.memo"), T = Symbol.for("react.lazy"), ne = Symbol.for("react.activity"), re = Symbol.for("react.memo_cache_sentinel"), ie = Symbol.iterator;
	function E(e) {
		return typeof e != "object" || !e ? null : typeof (e = ie && e[ie] || e["@@iterator"]) == "function" ? e : null;
	}
	var ae = Symbol.for("react.client.reference");
	function oe(e) {
		if (e == null) return null;
		if (typeof e == "function") return e.$$typeof === ae ? null : e.displayName || e.name || null;
		if (typeof e == "string") return e;
		switch (e) {
			case v: return "Fragment";
			case b: return "Profiler";
			case y: return "StrictMode";
			case ee: return "Suspense";
			case w: return "SuspenseList";
			case ne: return "Activity";
		}
		if (typeof e == "object") switch (e.$$typeof) {
			case _: return "Portal";
			case S: return e.displayName || "Context";
			case x: return (e._context.displayName || "Context") + ".Consumer";
			case C:
				var t = e.render;
				return e = e.displayName, e ||= (e = t.displayName || t.name || "") === "" ? "ForwardRef" : "ForwardRef(" + e + ")";
			case te: return (t = e.displayName || null) === null ? oe(e.type) || "Memo" : t;
			case T:
				t = e._payload, e = e._init;
				try {
					return oe(e(t));
				} catch {}
		}
		return null;
	}
	var se = Array.isArray, D = r.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE, O = a.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE, ce = {
		pending: !1,
		data: null,
		method: null,
		action: null
	}, le = [], ue = -1;
	function k(e) {
		return { current: e };
	}
	function A(e) {
		0 > ue || (e.current = le[ue], le[ue] = null, ue--);
	}
	function j(e, t) {
		ue++, le[ue] = e.current, e.current = t;
	}
	var de = k(null), fe = k(null), pe = k(null), me = k(null);
	function he(e, t) {
		switch (j(pe, t), j(fe, e), j(de, null), t.nodeType) {
			case 9:
			case 11:
				e = (e = t.documentElement) && (e = e.namespaceURI) ? u4(e) : 0;
				break;
			default: if (e = t.tagName, t = t.namespaceURI) t = u4(t), e = d4(t, e);
			else switch (e) {
				case "svg":
					e = 1;
					break;
				case "math":
					e = 2;
					break;
				default: e = 0;
			}
		}
		A(de), j(de, e);
	}
	function ge() {
		A(de), A(fe), A(pe);
	}
	function _e(e) {
		e.memoizedState !== null && j(me, e);
		var t = de.current, n = d4(t, e.type);
		t !== n && (j(fe, e), j(de, n));
	}
	function ve(e) {
		fe.current === e && (A(de), A(fe)), me.current === e && (A(me), u6._currentValue = ce);
	}
	var ye, be;
	function xe(e) {
		if (ye === void 0) try {
			throw Error();
		} catch (e) {
			var t = e.stack.trim().match(/\n( *(at )?)/);
			ye = t && t[1] || "", be = -1 < e.stack.indexOf("\n    at") ? " (<anonymous>)" : -1 < e.stack.indexOf("@") ? "@unknown:0:0" : "";
		}
		return "\n" + ye + e + be;
	}
	var Se = !1;
	function Ce(e, t) {
		if (!e || Se) return "";
		Se = !0;
		var n = Error.prepareStackTrace;
		Error.prepareStackTrace = void 0;
		try {
			var r = { DetermineComponentFrameRoot: function() {
				try {
					if (t) {
						var n = function() {
							throw Error();
						};
						if (Object.defineProperty(n.prototype, "props", { set: function() {
							throw Error();
						} }), typeof Reflect == "object" && Reflect.construct) {
							try {
								Reflect.construct(n, []);
							} catch (e) {
								var r = e;
							}
							Reflect.construct(e, [], n);
						} else {
							try {
								n.call();
							} catch (e) {
								r = e;
							}
							e.call(n.prototype);
						}
					} else {
						try {
							throw Error();
						} catch (e) {
							r = e;
						}
						(n = e()) && typeof n.catch == "function" && n.catch(function() {});
					}
				} catch (e) {
					if (e && r && typeof e.stack == "string") return [e.stack, r.stack];
				}
				return [null, null];
			} };
			r.DetermineComponentFrameRoot.displayName = "DetermineComponentFrameRoot";
			var i = Object.getOwnPropertyDescriptor(r.DetermineComponentFrameRoot, "name");
			i && i.configurable && Object.defineProperty(r.DetermineComponentFrameRoot, "name", { value: "DetermineComponentFrameRoot" });
			var a = r.DetermineComponentFrameRoot(), o = a[0], s = a[1];
			if (o && s) {
				var c = o.split("\n"), l = s.split("\n");
				for (i = r = 0; r < c.length && !c[r].includes("DetermineComponentFrameRoot");) r++;
				for (; i < l.length && !l[i].includes("DetermineComponentFrameRoot");) i++;
				if (r === c.length || i === l.length) for (r = c.length - 1, i = l.length - 1; 1 <= r && 0 <= i && c[r] !== l[i];) i--;
				for (; 1 <= r && 0 <= i; r--, i--) if (c[r] !== l[i]) {
					if (r !== 1 || i !== 1) do
						if (r--, i--, 0 > i || c[r] !== l[i]) {
							var u = "\n" + c[r].replace(" at new ", " at ");
							return e.displayName && u.includes("<anonymous>") && (u = u.replace("<anonymous>", e.displayName)), u;
						}
					while (1 <= r && 0 <= i);
					break;
				}
			}
		} finally {
			Se = !1, Error.prepareStackTrace = n;
		}
		return (n = e ? e.displayName || e.name : "") ? xe(n) : "";
	}
	function we(e, t) {
		switch (e.tag) {
			case 26:
			case 27:
			case 5: return xe(e.type);
			case 16: return xe("Lazy");
			case 13: return e.child !== t && t !== null ? xe("Suspense Fallback") : xe("Suspense");
			case 19: return xe("SuspenseList");
			case 0:
			case 15: return Ce(e.type, !1);
			case 11: return Ce(e.type.render, !1);
			case 1: return Ce(e.type, !0);
			case 31: return xe("Activity");
			default: return "";
		}
	}
	function Te(e) {
		try {
			var t = "", n = null;
			do
				t += we(e, n), n = e, e = e.return;
			while (e);
			return t;
		} catch (e) {
			return "\nError generating stack: " + e.message + "\n" + e.stack;
		}
	}
	var Ee = Object.prototype.hasOwnProperty, et = t.unstable_scheduleCallback, tt = t.unstable_cancelCallback, nt = t.unstable_shouldYield, rt = t.unstable_requestPaint, it = t.unstable_now, at = t.unstable_getCurrentPriorityLevel, ot = t.unstable_ImmediatePriority, st = t.unstable_UserBlockingPriority, ct = t.unstable_NormalPriority, lt = t.unstable_LowPriority, M = t.unstable_IdlePriority, ut = t.log, dt = t.unstable_setDisableYieldValue, ft = null, N = null;
	function pt(e) {
		if (typeof ut == "function" && dt(e), N && typeof N.setStrictMode == "function") try {
			N.setStrictMode(ft, e);
		} catch {}
	}
	var mt = Math.clz32 ? Math.clz32 : function(e) {
		return (e >>>= 0) == 0 ? 32 : 31 - (ht(e) / P | 0) | 0;
	}, ht = Math.log, P = Math.LN2, gt = 256, _t = 262144, vt = 4194304;
	function yt(e) {
		var t = e & 42;
		if (t !== 0) return t;
		switch (e & -e) {
			case 1: return 1;
			case 2: return 2;
			case 4: return 4;
			case 8: return 8;
			case 16: return 16;
			case 32: return 32;
			case 64: return 64;
			case 128: return 128;
			case 256:
			case 512:
			case 1024:
			case 2048:
			case 4096:
			case 8192:
			case 16384:
			case 32768:
			case 65536:
			case 131072: return e & 261888;
			case 262144:
			case 524288:
			case 1048576:
			case 2097152: return e & 3932160;
			case 4194304:
			case 8388608:
			case 16777216:
			case 33554432: return e & 62914560;
			case 67108864: return 67108864;
			case 0x8000000: return 0x8000000;
			case 268435456: return 268435456;
			case 536870912: return 536870912;
			case 0x40000000: return 0;
			default: return e;
		}
	}
	function bt(e, t, n) {
		var r = e.pendingLanes;
		if (r === 0) return 0;
		var i = 0, a = e.suspendedLanes, o = e.pingedLanes;
		e = e.warmLanes;
		var s = r & 0x7ffffff;
		return s === 0 ? (s = r & ~a) === 0 ? o === 0 ? n || (n = r & ~e) !== 0 && (i = yt(n)) : i = yt(o) : i = yt(s) : (r = s & ~a) === 0 ? (o &= s) === 0 ? n || (n = s & ~e) !== 0 && (i = yt(n)) : i = yt(o) : i = yt(r), i === 0 ? 0 : t !== 0 && t !== i && (t & a) === 0 && (a = i & -i, n = t & -t, a >= n || a === 32 && n & 4194048) ? t : i;
	}
	function xt(e, t) {
		return (e.pendingLanes & ~(e.suspendedLanes & ~e.pingedLanes) & t) === 0;
	}
	function St(e, t) {
		switch (e) {
			case 1:
			case 2:
			case 4:
			case 8:
			case 64: return t + 250;
			case 16:
			case 32:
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
			case 2097152: return t + 5e3;
			default: return -1;
		}
	}
	function Ct() {
		var e = vt;
		return !((vt <<= 1) & 62914560) && (vt = 4194304), e;
	}
	function F(e) {
		for (var t = [], n = 0; 31 > n; n++) t.push(e);
		return t;
	}
	function wt(e, t) {
		e.pendingLanes |= t, t !== 268435456 && (e.suspendedLanes = 0, e.pingedLanes = 0, e.warmLanes = 0);
	}
	function Tt(e, t, n, r, i, a) {
		var o = e.pendingLanes;
		e.pendingLanes = n, e.suspendedLanes = 0, e.pingedLanes = 0, e.warmLanes = 0, e.expiredLanes &= n, e.entangledLanes &= n, e.errorRecoveryDisabledLanes &= n, e.shellSuspendCounter = 0;
		var s = e.entanglements, c = e.expirationTimes, l = e.hiddenUpdates;
		for (n = o & ~n; 0 < n;) {
			var u = 31 - mt(n), d = 1 << u;
			s[u] = 0, c[u] = -1;
			var f = l[u];
			if (f !== null) for (l[u] = null, u = 0; u < f.length; u++) {
				var p = f[u];
				p !== null && (p.lane &= -536870913);
			}
			n &= ~d;
		}
		r !== 0 && Et(e, r, 0), a !== 0 && i === 0 && e.tag !== 0 && (e.suspendedLanes |= a & ~(o & ~t));
	}
	function Et(e, t, n) {
		e.pendingLanes |= t, e.suspendedLanes &= ~t;
		var r = 31 - mt(t);
		e.entangledLanes |= t, e.entanglements[r] = e.entanglements[r] | 0x40000000 | n & 261930;
	}
	function en(e, t) {
		var n = e.entangledLanes |= t;
		for (e = e.entanglements; n;) {
			var r = 31 - mt(n), i = 1 << r;
			i & t | e[r] & t && (e[r] |= t), n &= ~i;
		}
	}
	function tn(e, t) {
		var n = t & -t;
		return ((n = n & 42 ? 1 : nn(n)) & (e.suspendedLanes | t)) === 0 ? n : 0;
	}
	function nn(e) {
		switch (e) {
			case 2:
				e = 1;
				break;
			case 8:
				e = 4;
				break;
			case 32:
				e = 16;
				break;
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
				e = 128;
				break;
			case 268435456:
				e = 0x8000000;
				break;
			default: e = 0;
		}
		return e;
	}
	function rn(e) {
		return e &= -e, 2 < e ? 8 < e ? e & 0x7ffffff ? 32 : 268435456 : 8 : 2;
	}
	function an() {
		var e = O.p;
		return e === 0 ? (e = window.event) === void 0 ? 32 : T6(e.type) : e;
	}
	function on(e, t) {
		var n = O.p;
		try {
			return O.p = e, t();
		} finally {
			O.p = n;
		}
	}
	var sn = Math.random().toString(36).slice(2), cn = "__reactFiber$" + sn, ln = "__reactProps$" + sn, un = "__reactContainer$" + sn, dn = "__reactEvents$" + sn, fn = "__reactListeners$" + sn, pn = "__reactHandles$" + sn, mn = "__reactResources$" + sn, hn = "__reactMarker$" + sn;
	function gn(e) {
		delete e[cn], delete e[ln], delete e[dn], delete e[fn], delete e[pn];
	}
	function _n(e) {
		var t = e[cn];
		if (t) return t;
		for (var n = e.parentNode; n;) {
			if (t = n[un] || n[cn]) {
				if (n = t.alternate, t.child !== null || n !== null && n.child !== null) for (e = a3(e); e !== null;) {
					if (n = e[cn]) return n;
					e = a3(e);
				}
				return t;
			}
			e = n, n = e.parentNode;
		}
		return null;
	}
	function vn(e) {
		if (e = e[cn] || e[un]) {
			var t = e.tag;
			if (t === 5 || t === 6 || t === 13 || t === 31 || t === 26 || t === 27 || t === 3) return e;
		}
		return null;
	}
	function yn(e) {
		var t = e.tag;
		if (t === 5 || t === 26 || t === 27 || t === 6) return e.stateNode;
		throw Error(s(33));
	}
	function bn(e) {
		var t = e[mn];
		return t ||= e[mn] = {
			hoistableStyles: /* @__PURE__ */ new Map(),
			hoistableScripts: /* @__PURE__ */ new Map()
		};
	}
	function I(e) {
		e[hn] = !0;
	}
	var xn = /* @__PURE__ */ new Set(), Sn = {};
	function L(e, t) {
		R(e, t), R(e + "Capture", t);
	}
	function R(e, t) {
		for (Sn[e] = t, e = 0; e < t.length; e++) xn.add(t[e]);
	}
	var Cn = RegExp("^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"), wn = {}, Tn = {};
	function En(e) {
		return Ee.call(Tn, e) ? !0 : Ee.call(wn, e) ? !1 : Cn.test(e) ? Tn[e] = !0 : (wn[e] = !0, !1);
	}
	function er(e, t, n) {
		if (En(t)) {
			if (n === null) e.removeAttribute(t);
			else {
				switch (typeof n) {
					case "undefined":
					case "function":
					case "symbol":
						e.removeAttribute(t);
						return;
					case "boolean":
						var r = t.toLowerCase().slice(0, 5);
						if (r !== "data-" && r !== "aria-") {
							e.removeAttribute(t);
							return;
						}
				}
				e.setAttribute(t, "" + n);
			}
		}
	}
	function tr(e, t, n) {
		if (n === null) e.removeAttribute(t);
		else {
			switch (typeof n) {
				case "undefined":
				case "function":
				case "symbol":
				case "boolean":
					e.removeAttribute(t);
					return;
			}
			e.setAttribute(t, "" + n);
		}
	}
	function nr(e, t, n, r) {
		if (r === null) e.removeAttribute(n);
		else {
			switch (typeof r) {
				case "undefined":
				case "function":
				case "symbol":
				case "boolean":
					e.removeAttribute(n);
					return;
			}
			e.setAttributeNS(t, n, "" + r);
		}
	}
	function rr(e) {
		switch (typeof e) {
			case "bigint":
			case "boolean":
			case "number":
			case "string":
			case "undefined":
			case "object": return e;
			default: return "";
		}
	}
	function ir(e) {
		var t = e.type;
		return (e = e.nodeName) && e.toLowerCase() === "input" && (t === "checkbox" || t === "radio");
	}
	function ar(e, t, n) {
		var r = Object.getOwnPropertyDescriptor(e.constructor.prototype, t);
		if (!e.hasOwnProperty(t) && r !== void 0 && typeof r.get == "function" && typeof r.set == "function") {
			var i = r.get, a = r.set;
			return Object.defineProperty(e, t, {
				configurable: !0,
				get: function() {
					return i.call(this);
				},
				set: function(e) {
					n = "" + e, a.call(this, e);
				}
			}), Object.defineProperty(e, t, { enumerable: r.enumerable }), {
				getValue: function() {
					return n;
				},
				setValue: function(e) {
					n = "" + e;
				},
				stopTracking: function() {
					e._valueTracker = null, delete e[t];
				}
			};
		}
	}
	function or(e) {
		if (!e._valueTracker) {
			var t = ir(e) ? "checked" : "value";
			e._valueTracker = ar(e, t, "" + e[t]);
		}
	}
	function sr(e) {
		if (!e) return !1;
		var t = e._valueTracker;
		if (!t) return !0;
		var n = t.getValue(), r = "";
		return e && (r = ir(e) ? e.checked ? "true" : "false" : e.value), (e = r) !== n && (t.setValue(e), !0);
	}
	function cr(e) {
		if ((e ||= typeof document < "u" ? document : void 0) === void 0) return null;
		try {
			return e.activeElement || e.body;
		} catch {
			return e.body;
		}
	}
	var lr = /[\n"\\]/g;
	function ur(e) {
		return e.replace(lr, function(e) {
			return "\\" + e.charCodeAt(0).toString(16) + " ";
		});
	}
	function dr(e, t, n, r, i, a, o, s) {
		e.name = "", o != null && typeof o != "function" && typeof o != "symbol" && typeof o != "boolean" ? e.type = o : e.removeAttribute("type"), t == null ? o !== "submit" && o !== "reset" || e.removeAttribute("value") : o === "number" ? (t === 0 && e.value === "" || e.value != t) && (e.value = "" + rr(t)) : e.value !== "" + rr(t) && (e.value = "" + rr(t)), t == null ? n == null ? r != null && e.removeAttribute("value") : pr(e, o, rr(n)) : pr(e, o, rr(t)), i == null && a != null && (e.defaultChecked = !!a), i != null && (e.checked = i && typeof i != "function" && typeof i != "symbol"), s != null && typeof s != "function" && typeof s != "symbol" && typeof s != "boolean" ? e.name = "" + rr(s) : e.removeAttribute("name");
	}
	function fr(e, t, n, r, i, a, o, s) {
		if (a != null && typeof a != "function" && typeof a != "symbol" && typeof a != "boolean" && (e.type = a), t != null || n != null) {
			if (!(a !== "submit" && a !== "reset" || t != null)) {
				or(e);
				return;
			}
			n = n == null ? "" : "" + rr(n), t = t == null ? n : "" + rr(t), s || t === e.value || (e.value = t), e.defaultValue = t;
		}
		r ??= i, r = typeof r != "function" && typeof r != "symbol" && !!r, e.checked = s ? e.checked : !!r, e.defaultChecked = !!r, o != null && typeof o != "function" && typeof o != "symbol" && typeof o != "boolean" && (e.name = o), or(e);
	}
	function pr(e, t, n) {
		t === "number" && cr(e.ownerDocument) === e || e.defaultValue === "" + n || (e.defaultValue = "" + n);
	}
	function mr(e, t, n, r) {
		if (e = e.options, t) {
			t = {};
			for (var i = 0; i < n.length; i++) t["$" + n[i]] = !0;
			for (n = 0; n < e.length; n++) i = t.hasOwnProperty("$" + e[n].value), e[n].selected !== i && (e[n].selected = i), i && r && (e[n].defaultSelected = !0);
		} else {
			for (n = "" + rr(n), t = null, i = 0; i < e.length; i++) {
				if (e[i].value === n) {
					e[i].selected = !0, r && (e[i].defaultSelected = !0);
					return;
				}
				t !== null || e[i].disabled || (t = e[i]);
			}
			t !== null && (t.selected = !0);
		}
	}
	function hr(e, t, n) {
		t != null && ((t = "" + rr(t)) !== e.value && (e.value = t), n == null) ? e.defaultValue !== t && (e.defaultValue = t) : e.defaultValue = n == null ? "" : "" + rr(n);
	}
	function gr(e, t, n, r) {
		if (t == null) {
			if (r != null) {
				if (n != null) throw Error(s(92));
				if (se(r)) {
					if (1 < r.length) throw Error(s(93));
					r = r[0];
				}
				n = r;
			}
			t = n ??= "";
		}
		n = rr(t), e.defaultValue = n, (r = e.textContent) === n && r !== "" && r !== null && (e.value = r), or(e);
	}
	function _r(e, t) {
		if (t) {
			var n = e.firstChild;
			if (n && n === e.lastChild && n.nodeType === 3) {
				n.nodeValue = t;
				return;
			}
		}
		e.textContent = t;
	}
	var vr = new Set("animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(" "));
	function yr(e, t, n) {
		var r = t.indexOf("--") === 0;
		n == null || typeof n == "boolean" || n === "" ? r ? e.setProperty(t, "") : t === "float" ? e.cssFloat = "" : e[t] = "" : r ? e.setProperty(t, n) : typeof n != "number" || n === 0 || vr.has(t) ? t === "float" ? e.cssFloat = n : e[t] = ("" + n).trim() : e[t] = n + "px";
	}
	function br(e, t, n) {
		if (t != null && typeof t != "object") throw Error(s(62));
		if (e = e.style, n != null) {
			for (var r in n) !n.hasOwnProperty(r) || t != null && t.hasOwnProperty(r) || (r.indexOf("--") === 0 ? e.setProperty(r, "") : r === "float" ? e.cssFloat = "" : e[r] = "");
			for (var i in t) r = t[i], t.hasOwnProperty(i) && n[i] !== r && yr(e, i, r);
		} else for (var a in t) t.hasOwnProperty(a) && yr(e, a, t[a]);
	}
	function xr(e) {
		if (e.indexOf("-") === -1) return !1;
		switch (e) {
			case "annotation-xml":
			case "color-profile":
			case "font-face":
			case "font-face-src":
			case "font-face-uri":
			case "font-face-format":
			case "font-face-name":
			case "missing-glyph": return !1;
			default: return !0;
		}
	}
	var Sr = /* @__PURE__ */ new Map([
		["acceptCharset", "accept-charset"],
		["htmlFor", "for"],
		["httpEquiv", "http-equiv"],
		["crossOrigin", "crossorigin"],
		["accentHeight", "accent-height"],
		["alignmentBaseline", "alignment-baseline"],
		["arabicForm", "arabic-form"],
		["baselineShift", "baseline-shift"],
		["capHeight", "cap-height"],
		["clipPath", "clip-path"],
		["clipRule", "clip-rule"],
		["colorInterpolation", "color-interpolation"],
		["colorInterpolationFilters", "color-interpolation-filters"],
		["colorProfile", "color-profile"],
		["colorRendering", "color-rendering"],
		["dominantBaseline", "dominant-baseline"],
		["enableBackground", "enable-background"],
		["fillOpacity", "fill-opacity"],
		["fillRule", "fill-rule"],
		["floodColor", "flood-color"],
		["floodOpacity", "flood-opacity"],
		["fontFamily", "font-family"],
		["fontSize", "font-size"],
		["fontSizeAdjust", "font-size-adjust"],
		["fontStretch", "font-stretch"],
		["fontStyle", "font-style"],
		["fontVariant", "font-variant"],
		["fontWeight", "font-weight"],
		["glyphName", "glyph-name"],
		["glyphOrientationHorizontal", "glyph-orientation-horizontal"],
		["glyphOrientationVertical", "glyph-orientation-vertical"],
		["horizAdvX", "horiz-adv-x"],
		["horizOriginX", "horiz-origin-x"],
		["imageRendering", "image-rendering"],
		["letterSpacing", "letter-spacing"],
		["lightingColor", "lighting-color"],
		["markerEnd", "marker-end"],
		["markerMid", "marker-mid"],
		["markerStart", "marker-start"],
		["overlinePosition", "overline-position"],
		["overlineThickness", "overline-thickness"],
		["paintOrder", "paint-order"],
		["panose-1", "panose-1"],
		["pointerEvents", "pointer-events"],
		["renderingIntent", "rendering-intent"],
		["shapeRendering", "shape-rendering"],
		["stopColor", "stop-color"],
		["stopOpacity", "stop-opacity"],
		["strikethroughPosition", "strikethrough-position"],
		["strikethroughThickness", "strikethrough-thickness"],
		["strokeDasharray", "stroke-dasharray"],
		["strokeDashoffset", "stroke-dashoffset"],
		["strokeLinecap", "stroke-linecap"],
		["strokeLinejoin", "stroke-linejoin"],
		["strokeMiterlimit", "stroke-miterlimit"],
		["strokeOpacity", "stroke-opacity"],
		["strokeWidth", "stroke-width"],
		["textAnchor", "text-anchor"],
		["textDecoration", "text-decoration"],
		["textRendering", "text-rendering"],
		["transformOrigin", "transform-origin"],
		["underlinePosition", "underline-position"],
		["underlineThickness", "underline-thickness"],
		["unicodeBidi", "unicode-bidi"],
		["unicodeRange", "unicode-range"],
		["unitsPerEm", "units-per-em"],
		["vAlphabetic", "v-alphabetic"],
		["vHanging", "v-hanging"],
		["vIdeographic", "v-ideographic"],
		["vMathematical", "v-mathematical"],
		["vectorEffect", "vector-effect"],
		["vertAdvY", "vert-adv-y"],
		["vertOriginX", "vert-origin-x"],
		["vertOriginY", "vert-origin-y"],
		["wordSpacing", "word-spacing"],
		["writingMode", "writing-mode"],
		["xmlnsXlink", "xmlns:xlink"],
		["xHeight", "x-height"]
	]), Cr = /^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;
	function wr(e) {
		return Cr.test("" + e) ? "javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')" : e;
	}
	function z() {}
	var Tr = null;
	function Er(e) {
		return (e = e.target || e.srcElement || window).correspondingUseElement && (e = e.correspondingUseElement), e.nodeType === 3 ? e.parentNode : e;
	}
	var ei = null, ti = null;
	function ni(e) {
		var t = vn(e);
		if (t && (e = t.stateNode)) {
			var n = e[ln] || null;
			switch (e = t.stateNode, t.type) {
				case "input":
					if (dr(e, n.value, n.defaultValue, n.defaultValue, n.checked, n.defaultChecked, n.type, n.name), t = n.name, n.type === "radio" && t != null) {
						for (n = e; n.parentNode;) n = n.parentNode;
						for (n = n.querySelectorAll("input[name=\"" + ur("" + t) + "\"][type=\"radio\"]"), t = 0; t < n.length; t++) {
							var r = n[t];
							if (r !== e && r.form === e.form) {
								var i = r[ln] || null;
								if (!i) throw Error(s(90));
								dr(r, i.value, i.defaultValue, i.defaultValue, i.checked, i.defaultChecked, i.type, i.name);
							}
						}
						for (t = 0; t < n.length; t++) (r = n[t]).form === e.form && sr(r);
					}
					break;
				case "textarea":
					hr(e, n.value, n.defaultValue);
					break;
				case "select": (t = n.value) != null && mr(e, !!n.multiple, t, !1);
			}
		}
	}
	var ri = !1;
	function ii(e, t, n) {
		if (ri) return e(t, n);
		ri = !0;
		try {
			return e(t);
		} finally {
			if (ri = !1, (ei !== null || ti !== null) && (vv(), ei && (t = ei, e = ti, ti = ei = null, ni(t), e))) for (t = 0; t < e.length; t++) ni(e[t]);
		}
	}
	function ai(e, t) {
		var n = e.stateNode;
		if (n === null) return null;
		var r = n[ln] || null;
		if (r === null) return null;
		switch (n = r[t], t) {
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
				(r = !r.disabled) || (e = e.type, r = e !== "button" && e !== "input" && e !== "select" && e !== "textarea"), e = !r;
				break;
			default: e = !1;
		}
		if (e) return null;
		if (n && typeof n != "function") throw Error(s(231, t, typeof n));
		return n;
	}
	var oi = typeof window < "u" && window.document !== void 0 && window.document.createElement !== void 0, si = !1;
	if (oi) try {
		var ci = {};
		Object.defineProperty(ci, "passive", { get: function() {
			si = !0;
		} }), window.addEventListener("test", ci, ci), window.removeEventListener("test", ci, ci);
	} catch {
		si = !1;
	}
	var li = null, ui = null, di = null;
	function fi() {
		if (di) return di;
		var e, t = ui, n = t.length, r, i = "value" in li ? li.value : li.textContent, a = i.length;
		for (e = 0; e < n && t[e] === i[e]; e++);
		var o = n - e;
		for (r = 1; r <= o && t[n - r] === i[a - r]; r++);
		return di = i.slice(e, 1 < r ? 1 - r : void 0);
	}
	function pi(e) {
		var t = e.keyCode;
		return "charCode" in e ? (e = e.charCode) === 0 && t === 13 && (e = 13) : e = t, e === 10 && (e = 13), 32 <= e || e === 13 ? e : 0;
	}
	function mi() {
		return !0;
	}
	function hi() {
		return !1;
	}
	function gi(e) {
		function t(t, n, r, i, a) {
			for (var o in this._reactName = t, this._targetInst = r, this.type = n, this.nativeEvent = i, this.target = a, this.currentTarget = null, e) e.hasOwnProperty(o) && (t = e[o], this[o] = t ? t(i) : i[o]);
			return this.isDefaultPrevented = (i.defaultPrevented == null ? !1 === i.returnValue : i.defaultPrevented) ? mi : hi, this.isPropagationStopped = hi, this;
		}
		return m(t.prototype, {
			preventDefault: function() {
				this.defaultPrevented = !0;
				var e = this.nativeEvent;
				e && (e.preventDefault ? e.preventDefault() : typeof e.returnValue != "unknown" && (e.returnValue = !1), this.isDefaultPrevented = mi);
			},
			stopPropagation: function() {
				var e = this.nativeEvent;
				e && (e.stopPropagation ? e.stopPropagation() : typeof e.cancelBubble != "unknown" && (e.cancelBubble = !0), this.isPropagationStopped = mi);
			},
			persist: function() {},
			isPersistent: mi
		}), t;
	}
	var _i = {
		eventPhase: 0,
		bubbles: 0,
		cancelable: 0,
		timeStamp: function(e) {
			return e.timeStamp || Date.now();
		},
		defaultPrevented: 0,
		isTrusted: 0
	}, vi = gi(_i), yi = m({}, _i, {
		view: 0,
		detail: 0
	}), bi = gi(yi), xi, Si, Ci, wi = m({}, yi, {
		screenX: 0,
		screenY: 0,
		clientX: 0,
		clientY: 0,
		pageX: 0,
		pageY: 0,
		ctrlKey: 0,
		shiftKey: 0,
		altKey: 0,
		metaKey: 0,
		getModifierState: ca,
		button: 0,
		buttons: 0,
		relatedTarget: function(e) {
			return e.relatedTarget === void 0 ? e.fromElement === e.srcElement ? e.toElement : e.fromElement : e.relatedTarget;
		},
		movementX: function(e) {
			return "movementX" in e ? e.movementX : (e !== Ci && (Ci && e.type === "mousemove" ? (xi = e.screenX - Ci.screenX, Si = e.screenY - Ci.screenY) : Si = xi = 0, Ci = e), xi);
		},
		movementY: function(e) {
			return "movementY" in e ? e.movementY : Si;
		}
	}), Ti = gi(wi), Ei = gi(m({}, wi, { dataTransfer: 0 })), ea = gi(m({}, yi, { relatedTarget: 0 })), ta = gi(m({}, _i, {
		animationName: 0,
		elapsedTime: 0,
		pseudoElement: 0
	})), na = gi(m({}, _i, { clipboardData: function(e) {
		return "clipboardData" in e ? e.clipboardData : window.clipboardData;
	} })), ra = gi(m({}, _i, { data: 0 })), ia = {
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
	}, aa = {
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
	}, oa = {
		Alt: "altKey",
		Control: "ctrlKey",
		Meta: "metaKey",
		Shift: "shiftKey"
	};
	function sa(e) {
		var t = this.nativeEvent;
		return t.getModifierState ? t.getModifierState(e) : (e = oa[e]) ? !!t[e] : !1;
	}
	function ca() {
		return sa;
	}
	var la = gi(m({}, yi, {
		key: function(e) {
			if (e.key) {
				var t = ia[e.key] || e.key;
				if (t !== "Unidentified") return t;
			}
			return e.type === "keypress" ? (e = pi(e)) === 13 ? "Enter" : String.fromCharCode(e) : e.type === "keydown" || e.type === "keyup" ? aa[e.keyCode] || "Unidentified" : "";
		},
		code: 0,
		location: 0,
		ctrlKey: 0,
		shiftKey: 0,
		altKey: 0,
		metaKey: 0,
		repeat: 0,
		locale: 0,
		getModifierState: ca,
		charCode: function(e) {
			return e.type === "keypress" ? pi(e) : 0;
		},
		keyCode: function(e) {
			return e.type === "keydown" || e.type === "keyup" ? e.keyCode : 0;
		},
		which: function(e) {
			return e.type === "keypress" ? pi(e) : e.type === "keydown" || e.type === "keyup" ? e.keyCode : 0;
		}
	})), ua = gi(m({}, wi, {
		pointerId: 0,
		width: 0,
		height: 0,
		pressure: 0,
		tangentialPressure: 0,
		tiltX: 0,
		tiltY: 0,
		twist: 0,
		pointerType: 0,
		isPrimary: 0
	})), da = gi(m({}, yi, {
		touches: 0,
		targetTouches: 0,
		changedTouches: 0,
		altKey: 0,
		metaKey: 0,
		ctrlKey: 0,
		shiftKey: 0,
		getModifierState: ca
	})), fa = gi(m({}, _i, {
		propertyName: 0,
		elapsedTime: 0,
		pseudoElement: 0
	})), pa = gi(m({}, wi, {
		deltaX: function(e) {
			return "deltaX" in e ? e.deltaX : "wheelDeltaX" in e ? -e.wheelDeltaX : 0;
		},
		deltaY: function(e) {
			return "deltaY" in e ? e.deltaY : "wheelDeltaY" in e ? -e.wheelDeltaY : "wheelDelta" in e ? -e.wheelDelta : 0;
		},
		deltaZ: 0,
		deltaMode: 0
	})), ma = gi(m({}, _i, {
		newState: 0,
		oldState: 0
	})), ha = [
		9,
		13,
		27,
		32
	], ga = oi && "CompositionEvent" in window, _a = null;
	oi && "documentMode" in document && (_a = document.documentMode);
	var va = oi && "TextEvent" in window && !_a, ya = oi && (!ga || _a && 8 < _a && 11 >= _a), ba = " ", xa = !1;
	function Sa(e, t) {
		switch (e) {
			case "keyup": return ha.indexOf(t.keyCode) !== -1;
			case "keydown": return t.keyCode !== 229;
			case "keypress":
			case "mousedown":
			case "focusout": return !0;
			default: return !1;
		}
	}
	function Ca(e) {
		return typeof (e = e.detail) == "object" && "data" in e ? e.data : null;
	}
	var wa = !1;
	function Ta(e, t) {
		switch (e) {
			case "compositionend": return Ca(t);
			case "keypress": return t.which === 32 ? (xa = !0, ba) : null;
			case "textInput": return (e = t.data) === ba && xa ? null : e;
			default: return null;
		}
	}
	function Ea(e, t) {
		if (wa) return e === "compositionend" || !ga && Sa(e, t) ? (e = fi(), di = ui = li = null, wa = !1, e) : null;
		switch (e) {
			case "paste": return null;
			case "keypress":
				if (!(t.ctrlKey || t.altKey || t.metaKey) || t.ctrlKey && t.altKey) {
					if (t.char && 1 < t.char.length) return t.char;
					if (t.which) return String.fromCharCode(t.which);
				}
				return null;
			case "compositionend": return ya && t.locale !== "ko" ? null : t.data;
			default: return null;
		}
	}
	var eo = {
		color: !0,
		date: !0,
		datetime: !0,
		"datetime-local": !0,
		email: !0,
		month: !0,
		number: !0,
		password: !0,
		range: !0,
		search: !0,
		tel: !0,
		text: !0,
		time: !0,
		url: !0,
		week: !0
	};
	function to(e) {
		var t = e && e.nodeName && e.nodeName.toLowerCase();
		return t === "input" ? !!eo[e.type] : t === "textarea";
	}
	function no(e, t, n, r) {
		ei ? ti ? ti.push(r) : ti = [r] : ei = r, t = S2(t, "onChange"), 0 < t.length && (n = new vi("onChange", "change", null, n, r), e.push({
			event: n,
			listeners: t
		}));
	}
	var ro = null, io = null;
	function ao(e) {
		h2(e, 0);
	}
	function oo(e) {
		if (sr(yn(e))) return e;
	}
	function so(e, t) {
		if (e === "change") return t;
	}
	var co = !1;
	if (oi) {
		var lo;
		if (oi) {
			var uo = "oninput" in document;
			if (!uo) {
				var fo = document.createElement("div");
				fo.setAttribute("oninput", "return;"), uo = typeof fo.oninput == "function";
			}
			lo = uo;
		} else lo = !1;
		co = lo && (!document.documentMode || 9 < document.documentMode);
	}
	function po() {
		ro && (ro.detachEvent("onpropertychange", mo), io = ro = null);
	}
	function mo(e) {
		if (e.propertyName === "value" && oo(io)) {
			var t = [];
			no(t, io, e, Er(e)), ii(ao, t);
		}
	}
	function ho(e, t, n) {
		e === "focusin" ? (po(), ro = t, io = n, ro.attachEvent("onpropertychange", mo)) : e === "focusout" && po();
	}
	function go(e) {
		if (e === "selectionchange" || e === "keyup" || e === "keydown") return oo(io);
	}
	function _o(e, t) {
		if (e === "click") return oo(t);
	}
	function vo(e, t) {
		if (e === "input" || e === "change") return oo(t);
	}
	var yo = typeof Object.is == "function" ? Object.is : function(e, t) {
		return e === t && (e !== 0 || 1 / e == 1 / t) || e !== e && t !== t;
	};
	function bo(e, t) {
		if (yo(e, t)) return !0;
		if (typeof e != "object" || !e || typeof t != "object" || !t) return !1;
		var n = Object.keys(e), r = Object.keys(t);
		if (n.length !== r.length) return !1;
		for (r = 0; r < n.length; r++) {
			var i = n[r];
			if (!Ee.call(t, i) || !yo(e[i], t[i])) return !1;
		}
		return !0;
	}
	function xo(e) {
		for (; e && e.firstChild;) e = e.firstChild;
		return e;
	}
	function So(e, t) {
		var n = xo(e);
		e = 0;
		for (var r; n;) {
			if (n.nodeType === 3) {
				if (r = e + n.textContent.length, e <= t && r >= t) return {
					node: n,
					offset: t - e
				};
				e = r;
			}
			e: {
				for (; n;) {
					if (n.nextSibling) {
						n = n.nextSibling;
						break e;
					}
					n = n.parentNode;
				}
				n = void 0;
			}
			n = xo(n);
		}
	}
	function Co(e, t) {
		return e && t ? e === t ? !0 : e && e.nodeType === 3 ? !1 : t && t.nodeType === 3 ? Co(e, t.parentNode) : "contains" in e ? e.contains(t) : e.compareDocumentPosition ? !!(e.compareDocumentPosition(t) & 16) : !1 : !1;
	}
	function wo(e) {
		e = e != null && e.ownerDocument != null && e.ownerDocument.defaultView != null ? e.ownerDocument.defaultView : window;
		for (var t = cr(e.document); t instanceof e.HTMLIFrameElement;) {
			try {
				var n = typeof t.contentWindow.location.href == "string";
			} catch {
				n = !1;
			}
			if (n) e = t.contentWindow;
			else break;
			t = cr(e.document);
		}
		return t;
	}
	function To(e) {
		var t = e && e.nodeName && e.nodeName.toLowerCase();
		return t && (t === "input" && (e.type === "text" || e.type === "search" || e.type === "tel" || e.type === "url" || e.type === "password") || t === "textarea" || e.contentEditable === "true");
	}
	var Eo = oi && "documentMode" in document && 11 >= document.documentMode, es = null, ts = null, ns = null, rs = !1;
	function is(e, t, n) {
		var r = n.window === n ? n.document : n.nodeType === 9 ? n : n.ownerDocument;
		rs || es == null || es !== cr(r) || (r = es, "selectionStart" in r && To(r) ? r = {
			start: r.selectionStart,
			end: r.selectionEnd
		} : (r = (r.ownerDocument && r.ownerDocument.defaultView || window).getSelection(), r = {
			anchorNode: r.anchorNode,
			anchorOffset: r.anchorOffset,
			focusNode: r.focusNode,
			focusOffset: r.focusOffset
		}), ns && bo(ns, r) || (ns = r, r = S2(ts, "onSelect"), 0 < r.length && (t = new vi("onSelect", "select", null, t, n), e.push({
			event: t,
			listeners: r
		}), t.target = es)));
	}
	function as(e, t) {
		var n = {};
		return n[e.toLowerCase()] = t.toLowerCase(), n["Webkit" + e] = "webkit" + t, n["Moz" + e] = "moz" + t, n;
	}
	var os = {
		animationend: as("Animation", "AnimationEnd"),
		animationiteration: as("Animation", "AnimationIteration"),
		animationstart: as("Animation", "AnimationStart"),
		transitionrun: as("Transition", "TransitionRun"),
		transitionstart: as("Transition", "TransitionStart"),
		transitioncancel: as("Transition", "TransitionCancel"),
		transitionend: as("Transition", "TransitionEnd")
	}, ss = {}, cs = {};
	oi && (cs = document.createElement("div").style, "AnimationEvent" in window || (delete os.animationend.animation, delete os.animationiteration.animation, delete os.animationstart.animation), "TransitionEvent" in window || delete os.transitionend.transition);
	function ls(e) {
		if (ss[e]) return ss[e];
		if (!os[e]) return e;
		var t = os[e], n;
		for (n in t) if (t.hasOwnProperty(n) && n in cs) return ss[e] = t[n];
		return e;
	}
	var us = ls("animationend"), ds = ls("animationiteration"), fs = ls("animationstart"), ps = ls("transitionrun"), ms = ls("transitionstart"), hs = ls("transitioncancel"), gs = ls("transitionend"), _s = /* @__PURE__ */ new Map(), vs = "abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");
	vs.push("scrollEnd");
	function ys(e, t) {
		_s.set(e, t), L(t, [e]);
	}
	var bs = typeof reportError == "function" ? reportError : function(e) {
		if (typeof window == "object" && typeof window.ErrorEvent == "function") {
			var t = new window.ErrorEvent("error", {
				bubbles: !0,
				cancelable: !0,
				message: typeof e == "object" && e && typeof e.message == "string" ? String(e.message) : String(e),
				error: e
			});
			if (!window.dispatchEvent(t)) return;
		} else if (typeof process == "object" && typeof process.emit == "function") {
			process.emit("uncaughtException", e);
			return;
		}
		console.error(e);
	}, xs = [], Ss = 0, Cs = 0;
	function ws() {
		for (var e = Ss, t = Cs = Ss = 0; t < e;) {
			var n = xs[t];
			xs[t++] = null;
			var r = xs[t];
			xs[t++] = null;
			var i = xs[t];
			xs[t++] = null;
			var a = xs[t];
			if (xs[t++] = null, r !== null && i !== null) {
				var o = r.pending;
				o === null ? i.next = i : (i.next = o.next, o.next = i), r.pending = i;
			}
			a !== 0 && tc(n, i, a);
		}
	}
	function Ts(e, t, n, r) {
		xs[Ss++] = e, xs[Ss++] = t, xs[Ss++] = n, xs[Ss++] = r, Cs |= r, e.lanes |= r, (e = e.alternate) !== null && (e.lanes |= r);
	}
	function Es(e, t, n, r) {
		return Ts(e, t, n, r), nc(e);
	}
	function ec(e, t) {
		return Ts(e, null, null, t), nc(e);
	}
	function tc(e, t, n) {
		e.lanes |= n;
		var r = e.alternate;
		r !== null && (r.lanes |= n);
		for (var i = !1, a = e.return; a !== null;) a.childLanes |= n, (r = a.alternate) !== null && (r.childLanes |= n), a.tag === 22 && ((e = a.stateNode) === null || e._visibility & 1 || (i = !0)), e = a, a = a.return;
		return e.tag === 3 ? (a = e.stateNode, i && t !== null && (i = 31 - mt(n), e = a.hiddenUpdates, (r = e[i]) === null ? e[i] = [t] : r.push(t), t.lane = n | 536870912), a) : null;
	}
	function nc(e) {
		if (50 < lv) throw lv = 0, uv = null, Error(s(185));
		for (var t = e.return; t !== null;) e = t, t = e.return;
		return e.tag === 3 ? e.stateNode : null;
	}
	var rc = {};
	function ic(e, t, n, r) {
		this.tag = e, this.key = n, this.sibling = this.child = this.return = this.stateNode = this.type = this.elementType = null, this.index = 0, this.refCleanup = this.ref = null, this.pendingProps = t, this.dependencies = this.memoizedState = this.updateQueue = this.memoizedProps = null, this.mode = r, this.subtreeFlags = this.flags = 0, this.deletions = null, this.childLanes = this.lanes = 0, this.alternate = null;
	}
	function ac(e, t, n, r) {
		return new ic(e, t, n, r);
	}
	function oc(e) {
		return !(!(e = e.prototype) || !e.isReactComponent);
	}
	function sc(e, t) {
		var n = e.alternate;
		return n === null ? (n = ac(e.tag, t, e.key, e.mode), n.elementType = e.elementType, n.type = e.type, n.stateNode = e.stateNode, n.alternate = e, e.alternate = n) : (n.pendingProps = t, n.type = e.type, n.flags = 0, n.subtreeFlags = 0, n.deletions = null), n.flags = e.flags & 65011712, n.childLanes = e.childLanes, n.lanes = e.lanes, n.child = e.child, n.memoizedProps = e.memoizedProps, n.memoizedState = e.memoizedState, n.updateQueue = e.updateQueue, t = e.dependencies, n.dependencies = t === null ? null : {
			lanes: t.lanes,
			firstContext: t.firstContext
		}, n.sibling = e.sibling, n.index = e.index, n.ref = e.ref, n.refCleanup = e.refCleanup, n;
	}
	function cc(e, t) {
		e.flags &= 65011714;
		var n = e.alternate;
		return n === null ? (e.childLanes = 0, e.lanes = t, e.child = null, e.subtreeFlags = 0, e.memoizedProps = null, e.memoizedState = null, e.updateQueue = null, e.dependencies = null, e.stateNode = null) : (e.childLanes = n.childLanes, e.lanes = n.lanes, e.child = n.child, e.subtreeFlags = 0, e.deletions = null, e.memoizedProps = n.memoizedProps, e.memoizedState = n.memoizedState, e.updateQueue = n.updateQueue, e.type = n.type, t = n.dependencies, e.dependencies = t === null ? null : {
			lanes: t.lanes,
			firstContext: t.firstContext
		}), e;
	}
	function lc(e, t, n, r, i, a) {
		var o = 0;
		if (r = e, typeof e == "function") oc(e) && (o = 1);
		else if (typeof e == "string") o = t6(e, n, de.current) ? 26 : e === "html" || e === "head" || e === "body" ? 27 : 5;
		else e: switch (e) {
			case ne: return e = ac(31, n, t, i), e.elementType = ne, e.lanes = a, e;
			case v: return uc(n.children, i, a, t);
			case y:
				o = 8, i |= 24;
				break;
			case b: return e = ac(12, n, t, i | 2), e.elementType = b, e.lanes = a, e;
			case ee: return e = ac(13, n, t, i), e.elementType = ee, e.lanes = a, e;
			case w: return e = ac(19, n, t, i), e.elementType = w, e.lanes = a, e;
			default:
				if (typeof e == "object" && e) switch (e.$$typeof) {
					case S:
						o = 10;
						break e;
					case x:
						o = 9;
						break e;
					case C:
						o = 11;
						break e;
					case te:
						o = 14;
						break e;
					case T:
						o = 16, r = null;
						break e;
				}
				o = 29, n = Error(s(130, e === null ? "null" : typeof e, "")), r = null;
		}
		return t = ac(o, n, t, i), t.elementType = e, t.type = r, t.lanes = a, t;
	}
	function uc(e, t, n, r) {
		return e = ac(7, e, r, t), e.lanes = n, e;
	}
	function dc(e, t, n) {
		return e = ac(6, e, null, t), e.lanes = n, e;
	}
	function fc(e) {
		var t = ac(18, null, null, 0);
		return t.stateNode = e, t;
	}
	function pc(e, t, n) {
		return t = ac(4, e.children === null ? [] : e.children, e.key, t), t.lanes = n, t.stateNode = {
			containerInfo: e.containerInfo,
			pendingChildren: null,
			implementation: e.implementation
		}, t;
	}
	var mc = /* @__PURE__ */ new WeakMap();
	function hc(e, t) {
		if (typeof e == "object" && e) {
			var n = mc.get(e);
			return n === void 0 ? (t = {
				value: e,
				source: t,
				stack: Te(t)
			}, mc.set(e, t), t) : n;
		}
		return {
			value: e,
			source: t,
			stack: Te(t)
		};
	}
	var gc = [], _c = 0, vc = null, yc = 0, bc = [], xc = 0, Sc = null, Cc = 1, wc = "";
	function Tc(e, t) {
		gc[_c++] = yc, gc[_c++] = vc, vc = e, yc = t;
	}
	function Ec(e, t, n) {
		bc[xc++] = Cc, bc[xc++] = wc, bc[xc++] = Sc, Sc = e;
		var r = Cc;
		e = wc;
		var i = 32 - mt(r) - 1;
		r &= ~(1 << i), n += 1;
		var a = 32 - mt(t) + i;
		if (30 < a) {
			var o = i - i % 5;
			a = (r & (1 << o) - 1).toString(32), r >>= o, i -= o, Cc = 1 << 32 - mt(t) + i | n << i | r, wc = a + e;
		} else Cc = 1 << a | n << i | r, wc = e;
	}
	function el(e) {
		e.return !== null && (Tc(e, 1), Ec(e, 1, 0));
	}
	function tl(e) {
		for (; e === vc;) vc = gc[--_c], gc[_c] = null, yc = gc[--_c], gc[_c] = null;
		for (; e === Sc;) Sc = bc[--xc], bc[xc] = null, wc = bc[--xc], bc[xc] = null, Cc = bc[--xc], bc[xc] = null;
	}
	function nl(e, t) {
		bc[xc++] = Cc, bc[xc++] = wc, bc[xc++] = Sc, Cc = t.id, wc = t.overflow, Sc = e;
	}
	var rl = null, B = null, V = !1, il = null, al = !1, ol = Error(s(519));
	function sl(e) {
		throw pl(hc(Error(s(418, 1 < arguments.length && arguments[1] !== void 0 && arguments[1] ? "text" : "HTML", "")), e)), ol;
	}
	function cl(e) {
		var t = e.stateNode, n = e.type, r = e.memoizedProps;
		switch (t[cn] = e, t[ln] = r, n) {
			case "dialog":
				Q("cancel", t), Q("close", t);
				break;
			case "iframe":
			case "object":
			case "embed":
				Q("load", t);
				break;
			case "video":
			case "audio":
				for (n = 0; n < p2.length; n++) Q(p2[n], t);
				break;
			case "source":
				Q("error", t);
				break;
			case "img":
			case "image":
			case "link":
				Q("error", t), Q("load", t);
				break;
			case "details":
				Q("toggle", t);
				break;
			case "input":
				Q("invalid", t), fr(t, r.value, r.defaultValue, r.checked, r.defaultChecked, r.type, r.name, !0);
				break;
			case "select":
				Q("invalid", t);
				break;
			case "textarea": Q("invalid", t), gr(t, r.value, r.defaultValue, r.children);
		}
		typeof (n = r.children) != "string" && typeof n != "number" && typeof n != "bigint" || t.textContent === "" + n || !0 === r.suppressHydrationWarning || t4(t.textContent, n) ? (r.popover != null && (Q("beforetoggle", t), Q("toggle", t)), r.onScroll != null && Q("scroll", t), r.onScrollEnd != null && Q("scrollend", t), r.onClick != null && (t.onclick = z), t = !0) : t = !1, t || sl(e, !0);
	}
	function ll(e) {
		for (rl = e.return; rl;) switch (rl.tag) {
			case 5:
			case 31:
			case 13:
				al = !1;
				return;
			case 27:
			case 3:
				al = !0;
				return;
			default: rl = rl.return;
		}
	}
	function ul(e) {
		if (e !== rl) return !1;
		if (!V) return ll(e), V = !0, !1;
		var t = e.tag, n;
		if ((n = t !== 3 && t !== 27) && ((n = t === 5) && (n = e.type, n = n === "form" || n === "button" || f4(e.type, e.memoizedProps)), n = !n), n && B && sl(e), ll(e), t === 13) {
			if (e = e.memoizedState, !(e = e === null ? null : e.dehydrated)) throw Error(s(317));
			B = i3(e);
		} else if (t === 31) {
			if (e = e.memoizedState, !(e = e === null ? null : e.dehydrated)) throw Error(s(317));
			B = i3(e);
		} else t === 27 ? (t = B, y4(e.type) ? (e = r3, r3 = null, B = e) : B = t) : B = rl ? n3(e.stateNode.nextSibling) : null;
		return !0;
	}
	function dl() {
		B = rl = null, V = !1;
	}
	function fl() {
		var e = il;
		return e !== null && (S0 === null ? S0 = e : S0.push.apply(S0, e), il = null), e;
	}
	function pl(e) {
		il === null ? il = [e] : il.push(e);
	}
	var ml = k(null), hl = null, gl = null;
	function _l(e, t, n) {
		j(ml, t._currentValue), t._currentValue = n;
	}
	function vl(e) {
		e._currentValue = ml.current, A(ml);
	}
	function yl(e, t, n) {
		for (; e !== null;) {
			var r = e.alternate;
			if ((e.childLanes & t) === t ? r !== null && (r.childLanes & t) !== t && (r.childLanes |= t) : (e.childLanes |= t, r !== null && (r.childLanes |= t)), e === n) break;
			e = e.return;
		}
	}
	function bl(e, t, n, r) {
		var i = e.child;
		for (i !== null && (i.return = e); i !== null;) {
			var a = i.dependencies;
			if (a !== null) {
				var o = i.child;
				a = a.firstContext;
				e: for (; a !== null;) {
					var c = a;
					a = i;
					for (var l = 0; l < t.length; l++) if (c.context === t[l]) {
						a.lanes |= n, (c = a.alternate) !== null && (c.lanes |= n), yl(a.return, n, e), r || (o = null);
						break e;
					}
					a = c.next;
				}
			} else if (i.tag === 18) {
				if ((o = i.return) === null) throw Error(s(341));
				o.lanes |= n, (a = o.alternate) !== null && (a.lanes |= n), yl(o, n, e), o = null;
			} else o = i.child;
			if (o !== null) o.return = i;
			else for (o = i; o !== null;) {
				if (o === e) {
					o = null;
					break;
				}
				if ((i = o.sibling) !== null) {
					i.return = o.return, o = i;
					break;
				}
				o = o.return;
			}
			i = o;
		}
	}
	function xl(e, t, n, r) {
		e = null;
		for (var i = t, a = !1; i !== null;) {
			if (!a) {
				if (i.flags & 524288) a = !0;
				else if (i.flags & 262144) break;
			}
			if (i.tag === 10) {
				var o = i.alternate;
				if (o === null) throw Error(s(387));
				if ((o = o.memoizedProps) !== null) {
					var c = i.type;
					yo(i.pendingProps.value, o.value) || (e === null ? e = [c] : e.push(c));
				}
			} else if (i === me.current) {
				if ((o = i.alternate) === null) throw Error(s(387));
				o.memoizedState.memoizedState !== i.memoizedState.memoizedState && (e === null ? e = [u6] : e.push(u6));
			}
			i = i.return;
		}
		e !== null && bl(t, e, n, r), t.flags |= 262144;
	}
	function Sl(e) {
		for (e = e.firstContext; e !== null;) {
			if (!yo(e.context._currentValue, e.memoizedValue)) return !0;
			e = e.next;
		}
		return !1;
	}
	function Cl(e) {
		hl = e, gl = null, (e = e.dependencies) !== null && (e.firstContext = null);
	}
	function wl(e) {
		return El(hl, e);
	}
	function Tl(e, t) {
		return hl === null && Cl(e), El(e, t);
	}
	function El(e, t) {
		var n = t._currentValue;
		if (t = {
			context: t,
			memoizedValue: n,
			next: null
		}, gl === null) {
			if (e === null) throw Error(s(308));
			gl = t, e.dependencies = {
				lanes: 0,
				firstContext: t
			}, e.flags |= 524288;
		} else gl = gl.next = t;
		return n;
	}
	var eu = typeof AbortController < "u" ? AbortController : function() {
		var e = [], t = this.signal = {
			aborted: !1,
			addEventListener: function(t, n) {
				e.push(n);
			}
		};
		this.abort = function() {
			t.aborted = !0, e.forEach(function(e) {
				return e();
			});
		};
	}, tu = t.unstable_scheduleCallback, nu = t.unstable_NormalPriority, ru = {
		$$typeof: S,
		Consumer: null,
		Provider: null,
		_currentValue: null,
		_currentValue2: null,
		_threadCount: 0
	};
	function iu() {
		return {
			controller: new eu(),
			data: /* @__PURE__ */ new Map(),
			refCount: 0
		};
	}
	function au(e) {
		e.refCount--, e.refCount === 0 && tu(nu, function() {
			e.controller.abort();
		});
	}
	var ou = null, su = 0, cu = 0, lu = null;
	function uu(e, t) {
		if (ou === null) {
			var n = ou = [];
			su = 0, cu = s2(), lu = {
				status: "pending",
				value: void 0,
				then: function(e) {
					n.push(e);
				}
			};
		}
		return su++, t.then(du, du), t;
	}
	function du() {
		if (--su === 0 && ou !== null) {
			lu !== null && (lu.status = "fulfilled");
			var e = ou;
			ou = null, cu = 0, lu = null;
			for (var t = 0; t < e.length; t++) (0, e[t])();
		}
	}
	function fu(e, t) {
		var n = [], r = {
			status: "pending",
			value: null,
			reason: null,
			then: function(e) {
				n.push(e);
			}
		};
		return e.then(function() {
			r.status = "fulfilled", r.value = t;
			for (var e = 0; e < n.length; e++) (0, n[e])(t);
		}, function(e) {
			for (r.status = "rejected", r.reason = e, e = 0; e < n.length; e++) (0, n[e])(void 0);
		}), r;
	}
	var pu = D.S;
	D.S = function(e, t) {
		T0 = it(), typeof t == "object" && t && typeof t.then == "function" && uu(e, t), pu !== null && pu(e, t);
	};
	var mu = k(null);
	function hu() {
		var e = mu.current;
		return e === null ? q.pooledCache : e;
	}
	function gu(e, t) {
		t === null ? j(mu, mu.current) : j(mu, t.pool);
	}
	function _u() {
		var e = hu();
		return e === null ? null : {
			parent: ru._currentValue,
			pool: e
		};
	}
	var vu = Error(s(460)), yu = Error(s(474)), bu = Error(s(542)), xu = { then: function() {} };
	function Su(e) {
		return (e = e.status) === "fulfilled" || e === "rejected";
	}
	function Cu(e, t, n) {
		switch ((n = e[n]) === void 0 ? e.push(t) : n !== t && (t.then(z, z), t = n), t.status) {
			case "fulfilled": return t.value;
			case "rejected": throw e = t.reason, ed(e), e;
			default:
				if (typeof t.status == "string") t.then(z, z);
				else {
					if ((e = q) !== null && 100 < e.shellSuspendCounter) throw Error(s(482));
					e = t, e.status = "pending", e.then(function(e) {
						if (t.status === "pending") {
							var n = t;
							n.status = "fulfilled", n.value = e;
						}
					}, function(e) {
						if (t.status === "pending") {
							var n = t;
							n.status = "rejected", n.reason = e;
						}
					});
				}
				switch (t.status) {
					case "fulfilled": return t.value;
					case "rejected": throw e = t.reason, ed(e), e;
				}
				throw Tu = t, vu;
		}
	}
	function wu(e) {
		try {
			return (0, e._init)(e._payload);
		} catch (e) {
			throw typeof e == "object" && e && typeof e.then == "function" ? (Tu = e, vu) : e;
		}
	}
	var Tu = null;
	function Eu() {
		if (Tu === null) throw Error(s(459));
		var e = Tu;
		return Tu = null, e;
	}
	function ed(e) {
		if (e === vu || e === bu) throw Error(s(483));
	}
	var td = null, nd = 0;
	function rd(e) {
		var t = nd;
		return nd += 1, td === null && (td = []), Cu(td, e, t);
	}
	function id(e, t) {
		t = t.props.ref, e.ref = t === void 0 ? null : t;
	}
	function ad(e, t) {
		throw t.$$typeof === h ? Error(s(525)) : (e = Object.prototype.toString.call(t), Error(s(31, e === "[object Object]" ? "object with keys {" + Object.keys(t).join(", ") + "}" : e)));
	}
	function od(e) {
		function t(t, n) {
			if (e) {
				var r = t.deletions;
				r === null ? (t.deletions = [n], t.flags |= 16) : r.push(n);
			}
		}
		function n(n, r) {
			if (!e) return null;
			for (; r !== null;) t(n, r), r = r.sibling;
			return null;
		}
		function r(e) {
			for (var t = /* @__PURE__ */ new Map(); e !== null;) e.key === null ? t.set(e.index, e) : t.set(e.key, e), e = e.sibling;
			return t;
		}
		function i(e, t) {
			return e = sc(e, t), e.index = 0, e.sibling = null, e;
		}
		function a(t, n, r) {
			return t.index = r, e ? (r = t.alternate) === null || (r = r.index) < n ? (t.flags |= 67108866, n) : r : (t.flags |= 1048576, n);
		}
		function o(t) {
			return e && t.alternate === null && (t.flags |= 67108866), t;
		}
		function c(e, t, n, r) {
			return t === null || t.tag !== 6 ? (t = dc(n, e.mode, r), t.return = e, t) : (t = i(t, n), t.return = e, t);
		}
		function l(e, t, n, r) {
			var a = n.type;
			return a === v ? d(e, t, n.props.children, r, n.key) : t !== null && (t.elementType === a || typeof a == "object" && a && a.$$typeof === T && wu(a) === t.type) ? (t = i(t, n.props), id(t, n), t.return = e, t) : (t = lc(n.type, n.key, n.props, null, e.mode, r), id(t, n), t.return = e, t);
		}
		function u(e, t, n, r) {
			return t === null || t.tag !== 4 || t.stateNode.containerInfo !== n.containerInfo || t.stateNode.implementation !== n.implementation ? (t = pc(n, e.mode, r), t.return = e, t) : (t = i(t, n.children || []), t.return = e, t);
		}
		function d(e, t, n, r, a) {
			return t === null || t.tag !== 7 ? (t = uc(n, e.mode, r, a), t.return = e, t) : (t = i(t, n), t.return = e, t);
		}
		function f(e, t, n) {
			if (typeof t == "string" && t !== "" || typeof t == "number" || typeof t == "bigint") return t = dc("" + t, e.mode, n), t.return = e, t;
			if (typeof t == "object" && t) {
				switch (t.$$typeof) {
					case g: return n = lc(t.type, t.key, t.props, null, e.mode, n), id(n, t), n.return = e, n;
					case _: return t = pc(t, e.mode, n), t.return = e, t;
					case T: return t = wu(t), f(e, t, n);
				}
				if (se(t) || E(t)) return t = uc(t, e.mode, n, null), t.return = e, t;
				if (typeof t.then == "function") return f(e, rd(t), n);
				if (t.$$typeof === S) return f(e, Tl(e, t), n);
				ad(e, t);
			}
			return null;
		}
		function p(e, t, n, r) {
			var i = t === null ? null : t.key;
			if (typeof n == "string" && n !== "" || typeof n == "number" || typeof n == "bigint") return i === null ? c(e, t, "" + n, r) : null;
			if (typeof n == "object" && n) {
				switch (n.$$typeof) {
					case g: return n.key === i ? l(e, t, n, r) : null;
					case _: return n.key === i ? u(e, t, n, r) : null;
					case T: return n = wu(n), p(e, t, n, r);
				}
				if (se(n) || E(n)) return i === null ? d(e, t, n, r, null) : null;
				if (typeof n.then == "function") return p(e, t, rd(n), r);
				if (n.$$typeof === S) return p(e, t, Tl(e, n), r);
				ad(e, n);
			}
			return null;
		}
		function m(e, t, n, r, i) {
			if (typeof r == "string" && r !== "" || typeof r == "number" || typeof r == "bigint") return e = e.get(n) || null, c(t, e, "" + r, i);
			if (typeof r == "object" && r) {
				switch (r.$$typeof) {
					case g: return e = e.get(r.key === null ? n : r.key) || null, l(t, e, r, i);
					case _: return e = e.get(r.key === null ? n : r.key) || null, u(t, e, r, i);
					case T: return r = wu(r), m(e, t, n, r, i);
				}
				if (se(r) || E(r)) return e = e.get(n) || null, d(t, e, r, i, null);
				if (typeof r.then == "function") return m(e, t, n, rd(r), i);
				if (r.$$typeof === S) return m(e, t, n, Tl(t, r), i);
				ad(t, r);
			}
			return null;
		}
		function h(i, o, s, c) {
			for (var l = null, u = null, d = o, h = o = 0, g = null; d !== null && h < s.length; h++) {
				d.index > h ? (g = d, d = null) : g = d.sibling;
				var _ = p(i, d, s[h], c);
				if (_ === null) {
					d === null && (d = g);
					break;
				}
				e && d && _.alternate === null && t(i, d), o = a(_, o, h), u === null ? l = _ : u.sibling = _, u = _, d = g;
			}
			if (h === s.length) return n(i, d), V && Tc(i, h), l;
			if (d === null) {
				for (; h < s.length; h++) (d = f(i, s[h], c)) !== null && (o = a(d, o, h), u === null ? l = d : u.sibling = d, u = d);
				return V && Tc(i, h), l;
			}
			for (d = r(d); h < s.length; h++) (g = m(d, i, h, s[h], c)) !== null && (e && g.alternate !== null && d.delete(g.key === null ? h : g.key), o = a(g, o, h), u === null ? l = g : u.sibling = g, u = g);
			return e && d.forEach(function(e) {
				return t(i, e);
			}), V && Tc(i, h), l;
		}
		function y(i, o, c, l) {
			if (c == null) throw Error(s(151));
			for (var u = null, d = null, h = o, g = o = 0, _ = null, v = c.next(); h !== null && !v.done; g++, v = c.next()) {
				h.index > g ? (_ = h, h = null) : _ = h.sibling;
				var y = p(i, h, v.value, l);
				if (y === null) {
					h === null && (h = _);
					break;
				}
				e && h && y.alternate === null && t(i, h), o = a(y, o, g), d === null ? u = y : d.sibling = y, d = y, h = _;
			}
			if (v.done) return n(i, h), V && Tc(i, g), u;
			if (h === null) {
				for (; !v.done; g++, v = c.next()) (v = f(i, v.value, l)) !== null && (o = a(v, o, g), d === null ? u = v : d.sibling = v, d = v);
				return V && Tc(i, g), u;
			}
			for (h = r(h); !v.done; g++, v = c.next()) (v = m(h, i, g, v.value, l)) !== null && (e && v.alternate !== null && h.delete(v.key === null ? g : v.key), o = a(v, o, g), d === null ? u = v : d.sibling = v, d = v);
			return e && h.forEach(function(e) {
				return t(i, e);
			}), V && Tc(i, g), u;
		}
		function b(e, r, a, c) {
			if (typeof a == "object" && a && a.type === v && a.key === null && (a = a.props.children), typeof a == "object" && a) {
				switch (a.$$typeof) {
					case g:
						e: {
							for (var l = a.key; r !== null;) {
								if (r.key === l) {
									if ((l = a.type) === v) {
										if (r.tag === 7) {
											n(e, r.sibling), c = i(r, a.props.children), c.return = e, e = c;
											break e;
										}
									} else if (r.elementType === l || typeof l == "object" && l && l.$$typeof === T && wu(l) === r.type) {
										n(e, r.sibling), c = i(r, a.props), id(c, a), c.return = e, e = c;
										break e;
									}
									n(e, r);
									break;
								}
								t(e, r), r = r.sibling;
							}
							a.type === v ? (c = uc(a.props.children, e.mode, c, a.key), c.return = e, e = c) : (c = lc(a.type, a.key, a.props, null, e.mode, c), id(c, a), c.return = e, e = c);
						}
						return o(e);
					case _:
						e: {
							for (l = a.key; r !== null;) {
								if (r.key === l) {
									if (r.tag === 4 && r.stateNode.containerInfo === a.containerInfo && r.stateNode.implementation === a.implementation) {
										n(e, r.sibling), c = i(r, a.children || []), c.return = e, e = c;
										break e;
									}
									n(e, r);
									break;
								}
								t(e, r), r = r.sibling;
							}
							c = pc(a, e.mode, c), c.return = e, e = c;
						}
						return o(e);
					case T: return a = wu(a), b(e, r, a, c);
				}
				if (se(a)) return h(e, r, a, c);
				if (E(a)) {
					if (typeof (l = E(a)) != "function") throw Error(s(150));
					return a = l.call(a), y(e, r, a, c);
				}
				if (typeof a.then == "function") return b(e, r, rd(a), c);
				if (a.$$typeof === S) return b(e, r, Tl(e, a), c);
				ad(e, a);
			}
			return typeof a == "string" && a !== "" || typeof a == "number" || typeof a == "bigint" ? (a = "" + a, r !== null && r.tag === 6 ? (n(e, r.sibling), c = i(r, a), c.return = e, e = c) : (n(e, r), c = dc(a, e.mode, c), c.return = e, e = c), o(e)) : n(e, r);
		}
		return function(e, t, n, r) {
			try {
				nd = 0;
				var i = b(e, t, n, r);
				return td = null, i;
			} catch (t) {
				if (t === vu || t === bu) throw t;
				var a = ac(29, t, null, e.mode);
				return a.lanes = r, a.return = e, a;
			}
		};
	}
	var sd = od(!0), cd = od(!1), ld = !1;
	function ud(e) {
		e.updateQueue = {
			baseState: e.memoizedState,
			firstBaseUpdate: null,
			lastBaseUpdate: null,
			shared: {
				pending: null,
				lanes: 0,
				hiddenCallbacks: null
			},
			callbacks: null
		};
	}
	function dd(e, t) {
		e = e.updateQueue, t.updateQueue === e && (t.updateQueue = {
			baseState: e.baseState,
			firstBaseUpdate: e.firstBaseUpdate,
			lastBaseUpdate: e.lastBaseUpdate,
			shared: e.shared,
			callbacks: null
		});
	}
	function fd(e) {
		return {
			lane: e,
			tag: 0,
			payload: null,
			callback: null,
			next: null
		};
	}
	function pd(e, t, n) {
		var r = e.updateQueue;
		if (r === null) return null;
		if (r = r.shared, K & 2) {
			var i = r.pending;
			return i === null ? t.next = t : (t.next = i.next, i.next = t), r.pending = t, t = nc(e), tc(e, null, n), t;
		}
		return Ts(e, r, t, n), nc(e);
	}
	function md(e, t, n) {
		if ((t = t.updateQueue) !== null && (t = t.shared, n & 4194048)) {
			var r = t.lanes;
			r &= e.pendingLanes, n |= r, t.lanes = n, en(e, n);
		}
	}
	function hd(e, t) {
		var n = e.updateQueue, r = e.alternate;
		if (r !== null && (r = r.updateQueue, n === r)) {
			var i = null, a = null;
			if ((n = n.firstBaseUpdate) !== null) {
				do {
					var o = {
						lane: n.lane,
						tag: n.tag,
						payload: n.payload,
						callback: null,
						next: null
					};
					a === null ? i = a = o : a = a.next = o, n = n.next;
				} while (n !== null);
				a === null ? i = a = t : a = a.next = t;
			} else i = a = t;
			n = {
				baseState: r.baseState,
				firstBaseUpdate: i,
				lastBaseUpdate: a,
				shared: r.shared,
				callbacks: r.callbacks
			}, e.updateQueue = n;
		} else (e = n.lastBaseUpdate) === null ? n.firstBaseUpdate = t : e.next = t, n.lastBaseUpdate = t;
	}
	var gd = !1;
	function _d() {
		if (gd) {
			var e = lu;
			if (e !== null) throw e;
		}
	}
	function vd(e, t, n, r) {
		gd = !1;
		var i = e.updateQueue;
		ld = !1;
		var a = i.firstBaseUpdate, o = i.lastBaseUpdate, s = i.shared.pending;
		if (s !== null) {
			i.shared.pending = null;
			var c = s, l = c.next;
			c.next = null, o === null ? a = l : o.next = l, o = c;
			var u = e.alternate;
			u !== null && (u = u.updateQueue, (s = u.lastBaseUpdate) !== o && (s === null ? u.firstBaseUpdate = l : s.next = l, u.lastBaseUpdate = c));
		}
		if (a !== null) {
			var d = i.baseState;
			o = 0, u = l = c = null, s = a;
			do {
				var f = s.lane & -536870913, p = f !== s.lane;
				if (p ? (Y & f) === f : (r & f) === f) {
					f !== 0 && f === cu && (gd = !0), u !== null && (u = u.next = {
						lane: 0,
						tag: s.tag,
						payload: s.payload,
						callback: null,
						next: null
					});
					e: {
						var h = e, g = s;
						f = t;
						var _ = n;
						switch (g.tag) {
							case 1:
								if (typeof (h = g.payload) == "function") {
									d = h.call(_, d, f);
									break e;
								}
								d = h;
								break e;
							case 3: h.flags = h.flags & -65537 | 128;
							case 0:
								if (h = g.payload, (f = typeof h == "function" ? h.call(_, d, f) : h) == null) break e;
								d = m({}, d, f);
								break e;
							case 2: ld = !0;
						}
					}
					(f = s.callback) !== null && (e.flags |= 64, p && (e.flags |= 8192), (p = i.callbacks) === null ? i.callbacks = [f] : p.push(f));
				} else p = {
					lane: f,
					tag: s.tag,
					payload: s.payload,
					callback: s.callback,
					next: null
				}, u === null ? (l = u = p, c = d) : u = u.next = p, o |= f;
				if ((s = s.next) === null) {
					if ((s = i.shared.pending) === null) break;
					p = s, s = p.next, p.next = null, i.lastBaseUpdate = p, i.shared.pending = null;
				}
			} while (1);
			u === null && (c = d), i.baseState = c, i.firstBaseUpdate = l, i.lastBaseUpdate = u, a === null && (i.shared.lanes = 0), g0 |= o, e.lanes = o, e.memoizedState = d;
		}
	}
	function yd(e, t) {
		if (typeof e != "function") throw Error(s(191, e));
		e.call(t);
	}
	function bd(e, t) {
		var n = e.callbacks;
		if (n !== null) for (e.callbacks = null, e = 0; e < n.length; e++) yd(n[e], t);
	}
	var xd = k(null), Sd = k(0);
	function Cd(e, t) {
		e = m0, j(Sd, e), j(xd, t), m0 = e | t.baseLanes;
	}
	function wd() {
		j(Sd, m0), j(xd, xd.current);
	}
	function Td() {
		m0 = Sd.current, A(xd), A(Sd);
	}
	var Ed = k(null), ef = null;
	function tf(e) {
		var t = e.alternate;
		j(sf, sf.current & 1), j(Ed, e), ef === null && (t === null || xd.current !== null || t.memoizedState !== null) && (ef = e);
	}
	function nf(e) {
		j(sf, sf.current), j(Ed, e), ef === null && (ef = e);
	}
	function rf(e) {
		e.tag === 22 ? (j(sf, sf.current), j(Ed, e), ef === null && (ef = e)) : af(e);
	}
	function af() {
		j(sf, sf.current), j(Ed, Ed.current);
	}
	function of(e) {
		A(Ed), ef === e && (ef = null), A(sf);
	}
	var sf = k(0);
	function cf(e) {
		for (var t = e; t !== null;) {
			if (t.tag === 13) {
				var n = t.memoizedState;
				if (n !== null && ((n = n.dehydrated) === null || E4(n) || e3(n))) return t;
			} else if (t.tag === 19 && (t.memoizedProps.revealOrder === "forwards" || t.memoizedProps.revealOrder === "backwards" || t.memoizedProps.revealOrder === "unstable_legacy-backwards" || t.memoizedProps.revealOrder === "together")) {
				if (t.flags & 128) return t;
			} else if (t.child !== null) {
				t.child.return = t, t = t.child;
				continue;
			}
			if (t === e) break;
			for (; t.sibling === null;) {
				if (t.return === null || t.return === e) return null;
				t = t.return;
			}
			t.sibling.return = t.return, t = t.sibling;
		}
		return null;
	}
	var lf = 0, H = null, U = null, uf = null, df = !1, ff = !1, pf = !1, mf = 0, hf = 0, gf = null, _f = 0;
	function vf() {
		throw Error(s(321));
	}
	function yf(e, t) {
		if (t === null) return !1;
		for (var n = 0; n < t.length && n < e.length; n++) if (!yo(e[n], t[n])) return !1;
		return !0;
	}
	function bf(e, t, n, r, i, a) {
		return lf = a, H = t, t.memoizedState = null, t.updateQueue = null, t.lanes = 0, D.H = e === null || e.memoizedState === null ? uh : dh, pf = !1, a = n(r, i), pf = !1, ff && (a = Sf(t, n, r, i)), xf(e), a;
	}
	function xf(e) {
		D.H = lh;
		var t = U !== null && U.next !== null;
		if (lf = 0, uf = U = H = null, df = !1, hf = 0, gf = null, t) throw Error(s(300));
		e === null || tg || (e = e.dependencies) !== null && Sl(e) && (tg = !0);
	}
	function Sf(e, t, n, r) {
		H = e;
		var i = 0;
		do {
			if (ff && (gf = null), hf = 0, ff = !1, 25 <= i) throw Error(s(301));
			if (i += 1, uf = U = null, e.updateQueue != null) {
				var a = e.updateQueue;
				a.lastEffect = null, a.events = null, a.stores = null, a.memoCache != null && (a.memoCache.index = 0);
			}
			D.H = fh, a = t(n, r);
		} while (ff);
		return a;
	}
	function Cf() {
		var e = D.H, t = e.useState()[0];
		return t = typeof t.then == "function" ? rp(t) : t, e = e.useState()[0], (U === null ? null : U.memoizedState) !== e && (H.flags |= 1024), t;
	}
	function wf() {
		var e = mf !== 0;
		return mf = 0, e;
	}
	function Tf(e, t, n) {
		t.updateQueue = e.updateQueue, t.flags &= -2053, e.lanes &= ~n;
	}
	function Ef(e) {
		if (df) {
			for (e = e.memoizedState; e !== null;) {
				var t = e.queue;
				t !== null && (t.pending = null), e = e.next;
			}
			df = !1;
		}
		lf = 0, uf = U = H = null, ff = !1, hf = mf = 0, gf = null;
	}
	function ep() {
		var e = {
			memoizedState: null,
			baseState: null,
			baseQueue: null,
			queue: null,
			next: null
		};
		return uf === null ? H.memoizedState = uf = e : uf = uf.next = e, uf;
	}
	function tp() {
		if (U === null) {
			var e = H.alternate;
			e = e === null ? null : e.memoizedState;
		} else e = U.next;
		var t = uf === null ? H.memoizedState : uf.next;
		if (t !== null) uf = t, U = e;
		else {
			if (e === null) throw H.alternate === null ? Error(s(467)) : Error(s(310));
			U = e, e = {
				memoizedState: U.memoizedState,
				baseState: U.baseState,
				baseQueue: U.baseQueue,
				queue: U.queue,
				next: null
			}, uf === null ? H.memoizedState = uf = e : uf = uf.next = e;
		}
		return uf;
	}
	function np() {
		return {
			lastEffect: null,
			events: null,
			stores: null,
			memoCache: null
		};
	}
	function rp(e) {
		var t = hf;
		return hf += 1, gf === null && (gf = []), e = Cu(gf, e, t), t = H, (uf === null ? t.memoizedState : uf.next) === null && (t = t.alternate, D.H = t === null || t.memoizedState === null ? uh : dh), e;
	}
	function ip(e) {
		if (typeof e == "object" && e) {
			if (typeof e.then == "function") return rp(e);
			if (e.$$typeof === S) return wl(e);
		}
		throw Error(s(438, String(e)));
	}
	function ap(e) {
		var t = null, n = H.updateQueue;
		if (n !== null && (t = n.memoCache), t == null) {
			var r = H.alternate;
			r !== null && (r = r.updateQueue) !== null && (r = r.memoCache) != null && (t = {
				data: r.data.map(function(e) {
					return e.slice();
				}),
				index: 0
			});
		}
		if (t ??= {
			data: [],
			index: 0
		}, n === null && (n = np(), H.updateQueue = n), n.memoCache = t, (n = t.data[t.index]) === void 0) for (n = t.data[t.index] = Array(e), r = 0; r < e; r++) n[r] = re;
		return t.index++, n;
	}
	function op(e, t) {
		return typeof t == "function" ? t(e) : t;
	}
	function sp(e) {
		return cp(tp(), U, e);
	}
	function cp(e, t, n) {
		var r = e.queue;
		if (r === null) throw Error(s(311));
		r.lastRenderedReducer = n;
		var i = e.baseQueue, a = r.pending;
		if (a !== null) {
			if (i !== null) {
				var o = i.next;
				i.next = a.next, a.next = o;
			}
			t.baseQueue = i = a, r.pending = null;
		}
		if (a = e.baseState, i === null) e.memoizedState = a;
		else {
			t = i.next;
			var c = o = null, l = null, u = t, d = !1;
			do {
				var f = u.lane & -536870913;
				if (f === u.lane ? (lf & f) === f : (Y & f) === f) {
					var p = u.revertLane;
					if (p === 0) l !== null && (l = l.next = {
						lane: 0,
						revertLane: 0,
						gesture: null,
						action: u.action,
						hasEagerState: u.hasEagerState,
						eagerState: u.eagerState,
						next: null
					}), f === cu && (d = !0);
					else if ((lf & p) === p) {
						u = u.next, p === cu && (d = !0);
						continue;
					} else f = {
						lane: 0,
						revertLane: u.revertLane,
						gesture: null,
						action: u.action,
						hasEagerState: u.hasEagerState,
						eagerState: u.eagerState,
						next: null
					}, l === null ? (c = l = f, o = a) : l = l.next = f, H.lanes |= p, g0 |= p;
					f = u.action, pf && n(a, f), a = u.hasEagerState ? u.eagerState : n(a, f);
				} else p = {
					lane: f,
					revertLane: u.revertLane,
					gesture: u.gesture,
					action: u.action,
					hasEagerState: u.hasEagerState,
					eagerState: u.eagerState,
					next: null
				}, l === null ? (c = l = p, o = a) : l = l.next = p, H.lanes |= f, g0 |= f;
				u = u.next;
			} while (u !== null && u !== t);
			if (l === null ? o = a : l.next = c, !yo(a, e.memoizedState) && (tg = !0, d && (n = lu) !== null)) throw n;
			e.memoizedState = a, e.baseState = o, e.baseQueue = l, r.lastRenderedState = a;
		}
		return i === null && (r.lanes = 0), [e.memoizedState, r.dispatch];
	}
	function lp(e) {
		var t = tp(), n = t.queue;
		if (n === null) throw Error(s(311));
		n.lastRenderedReducer = e;
		var r = n.dispatch, i = n.pending, a = t.memoizedState;
		if (i !== null) {
			n.pending = null;
			var o = i = i.next;
			do
				a = e(a, o.action), o = o.next;
			while (o !== i);
			yo(a, t.memoizedState) || (tg = !0), t.memoizedState = a, t.baseQueue === null && (t.baseState = a), n.lastRenderedState = a;
		}
		return [a, r];
	}
	function up(e, t, n) {
		var r = H, i = tp(), a = V;
		if (a) {
			if (n === void 0) throw Error(s(407));
			n = n();
		} else n = t();
		var o = !yo((U || i).memoizedState, n);
		if (o && (i.memoizedState = n, tg = !0), i = i.queue, cm(pp.bind(null, r, i, e), [e]), i.getSnapshot !== t || o || uf !== null && uf.memoizedState.tag & 1) {
			if (r.flags |= 2048, rm(9, { destroy: void 0 }, fp.bind(null, r, i, n, t), null), q === null) throw Error(s(349));
			a || lf & 127 || dp(r, t, n);
		}
		return n;
	}
	function dp(e, t, n) {
		e.flags |= 16384, e = {
			getSnapshot: t,
			value: n
		}, (t = H.updateQueue) === null ? (t = np(), H.updateQueue = t, t.stores = [e]) : (n = t.stores) === null ? t.stores = [e] : n.push(e);
	}
	function fp(e, t, n, r) {
		t.value = n, t.getSnapshot = r, mp(t) && hp(e);
	}
	function pp(e, t, n) {
		return n(function() {
			mp(t) && hp(e);
		});
	}
	function mp(e) {
		var t = e.getSnapshot;
		e = e.value;
		try {
			var n = t();
			return !yo(e, n);
		} catch {
			return !0;
		}
	}
	function hp(e) {
		var t = ec(e, 2);
		t !== null && pv(t, e, 2);
	}
	function gp(e) {
		var t = ep();
		if (typeof e == "function") {
			var n = e;
			if (e = n(), pf) {
				pt(!0);
				try {
					n();
				} finally {
					pt(!1);
				}
			}
		}
		return t.memoizedState = t.baseState = e, t.queue = {
			pending: null,
			lanes: 0,
			dispatch: null,
			lastRenderedReducer: op,
			lastRenderedState: e
		}, t;
	}
	function _p(e, t, n, r) {
		return e.baseState = n, cp(e, U, typeof r == "function" ? r : op);
	}
	function vp(e, t, n, r, i) {
		if (oh(e)) throw Error(s(485));
		if ((e = t.action) !== null) {
			var a = {
				payload: i,
				action: e,
				next: null,
				isTransition: !0,
				status: "pending",
				value: null,
				reason: null,
				listeners: [],
				then: function(e) {
					a.listeners.push(e);
				}
			};
			D.T === null ? a.isTransition = !1 : n(!0), r(a), (n = t.pending) === null ? (a.next = t.pending = a, yp(t, a)) : (a.next = n.next, t.pending = n.next = a);
		}
	}
	function yp(e, t) {
		var n = t.action, r = t.payload, i = e.state;
		if (t.isTransition) {
			var a = D.T, o = {};
			D.T = o;
			try {
				var s = n(i, r), c = D.S;
				c !== null && c(o, s), bp(e, t, s);
			} catch (n) {
				Sp(e, t, n);
			} finally {
				a !== null && o.types !== null && (a.types = o.types), D.T = a;
			}
		} else try {
			a = n(i, r), bp(e, t, a);
		} catch (n) {
			Sp(e, t, n);
		}
	}
	function bp(e, t, n) {
		typeof n == "object" && n && typeof n.then == "function" ? n.then(function(n) {
			xp(e, t, n);
		}, function(n) {
			return Sp(e, t, n);
		}) : xp(e, t, n);
	}
	function xp(e, t, n) {
		t.status = "fulfilled", t.value = n, Cp(t), e.state = n, (t = e.pending) !== null && ((n = t.next) === t ? e.pending = null : (n = n.next, t.next = n, yp(e, n)));
	}
	function Sp(e, t, n) {
		var r = e.pending;
		if (e.pending = null, r !== null) {
			r = r.next;
			do
				t.status = "rejected", t.reason = n, Cp(t), t = t.next;
			while (t !== r);
		}
		e.action = null;
	}
	function Cp(e) {
		e = e.listeners;
		for (var t = 0; t < e.length; t++) (0, e[t])();
	}
	function wp(e, t) {
		return t;
	}
	function Tp(e, t) {
		if (V) {
			var n = q.formState;
			if (n !== null) {
				e: {
					var r = H;
					if (V) {
						if (B) {
							t: {
								for (var i = B, a = al; i.nodeType !== 8;) if (!a || (i = n3(i.nextSibling)) === null) {
									i = null;
									break t;
								}
								a = i.data, i = a === "F!" || a === "F" ? i : null;
							}
							if (i) {
								B = n3(i.nextSibling), r = i.data === "F!";
								break e;
							}
						}
						sl(r);
					}
					r = !1;
				}
				r && (t = n[0]);
			}
		}
		return n = ep(), n.memoizedState = n.baseState = t, r = {
			pending: null,
			lanes: 0,
			dispatch: null,
			lastRenderedReducer: wp,
			lastRenderedState: t
		}, n.queue = r, n = rh.bind(null, H, r), r.dispatch = n, r = gp(!1), a = ah.bind(null, H, !1, r.queue), r = ep(), i = {
			state: t,
			dispatch: null,
			action: e,
			pending: null
		}, r.queue = i, n = vp.bind(null, H, i, a, n), i.dispatch = n, r.memoizedState = e, [
			t,
			n,
			!1
		];
	}
	function Ep(e) {
		return em(tp(), U, e);
	}
	function em(e, t, n) {
		if (t = cp(e, t, wp)[0], e = sp(op)[0], typeof t == "object" && t && typeof t.then == "function") try {
			var r = rp(t);
		} catch (e) {
			throw e === vu ? bu : e;
		}
		else r = t;
		t = tp();
		var i = t.queue, a = i.dispatch;
		return n !== t.memoizedState && (H.flags |= 2048, rm(9, { destroy: void 0 }, tm.bind(null, i, n), null)), [
			r,
			a,
			e
		];
	}
	function tm(e, t) {
		e.action = t;
	}
	function nm(e) {
		var t = tp(), n = U;
		if (n !== null) return em(t, n, e);
		tp(), t = t.memoizedState, n = tp();
		var r = n.queue.dispatch;
		return n.memoizedState = e, [
			t,
			r,
			!1
		];
	}
	function rm(e, t, n, r) {
		return e = {
			tag: e,
			create: n,
			deps: r,
			inst: t,
			next: null
		}, (t = H.updateQueue) === null && (t = np(), H.updateQueue = t), (n = t.lastEffect) === null ? t.lastEffect = e.next = e : (r = n.next, n.next = e, e.next = r, t.lastEffect = e), e;
	}
	function im() {
		return tp().memoizedState;
	}
	function am(e, t, n, r) {
		var i = ep();
		H.flags |= e, i.memoizedState = rm(1 | t, { destroy: void 0 }, n, r === void 0 ? null : r);
	}
	function om(e, t, n, r) {
		var i = tp();
		r = r === void 0 ? null : r;
		var a = i.memoizedState.inst;
		U !== null && r !== null && yf(r, U.memoizedState.deps) ? i.memoizedState = rm(t, a, n, r) : (H.flags |= e, i.memoizedState = rm(1 | t, a, n, r));
	}
	function sm(e, t) {
		am(8390656, 8, e, t);
	}
	function cm(e, t) {
		om(2048, 8, e, t);
	}
	function lm(e) {
		H.flags |= 4;
		var t = H.updateQueue;
		if (t === null) t = np(), H.updateQueue = t, t.events = [e];
		else {
			var n = t.events;
			n === null ? t.events = [e] : n.push(e);
		}
	}
	function um(e) {
		var t = tp().memoizedState;
		return lm({
			ref: t,
			nextImpl: e
		}), function() {
			if (K & 2) throw Error(s(440));
			return t.impl.apply(void 0, arguments);
		};
	}
	function dm(e, t) {
		return om(4, 2, e, t);
	}
	function fm(e, t) {
		return om(4, 4, e, t);
	}
	function pm(e, t) {
		if (typeof t == "function") {
			e = e();
			var n = t(e);
			return function() {
				typeof n == "function" ? n() : t(null);
			};
		}
		if (t != null) return e = e(), t.current = e, function() {
			t.current = null;
		};
	}
	function mm(e, t, n) {
		n = n == null ? null : n.concat([e]), om(4, 4, pm.bind(null, t, e), n);
	}
	function hm() {}
	function gm(e, t) {
		var n = tp();
		t = t === void 0 ? null : t;
		var r = n.memoizedState;
		return t !== null && yf(t, r[1]) ? r[0] : (n.memoizedState = [e, t], e);
	}
	function _m(e, t) {
		var n = tp();
		t = t === void 0 ? null : t;
		var r = n.memoizedState;
		if (t !== null && yf(t, r[1])) return r[0];
		if (r = e(), pf) {
			pt(!0);
			try {
				e();
			} finally {
				pt(!1);
			}
		}
		return n.memoizedState = [r, t], r;
	}
	function vm(e, t, n) {
		return n === void 0 || lf & 0x40000000 && !(Y & 261930) ? e.memoizedState = t : (e.memoizedState = n, e = fv(), H.lanes |= e, g0 |= e, n);
	}
	function ym(e, t, n, r) {
		return yo(n, t) ? n : xd.current === null ? !(lf & 42) || lf & 0x40000000 && !(Y & 261930) ? (tg = !0, e.memoizedState = n) : (e = fv(), H.lanes |= e, g0 |= e, t) : (e = vm(e, n, r), yo(e, t) || (tg = !0), e);
	}
	function bm(e, t, n, r, i) {
		var a = O.p;
		O.p = a !== 0 && 8 > a ? a : 8;
		var o = D.T, s = {};
		D.T = s, ah(e, !1, t, n);
		try {
			var c = i(), l = D.S;
			l !== null && l(s, c), typeof c == "object" && c && typeof c.then == "function" ? ih(e, t, fu(c, r), dv(e)) : ih(e, t, r, dv(e));
		} catch (n) {
			ih(e, t, {
				then: function() {},
				status: "rejected",
				reason: n
			}, dv());
		} finally {
			O.p = a, o !== null && s.types !== null && (o.types = s.types), D.T = o;
		}
	}
	function xm() {}
	function Sm(e, t, n, r) {
		if (e.tag !== 5) throw Error(s(476));
		bm(e, Cm(e).queue, t, ce, n === null ? xm : function() {
			return wm(e), n(r);
		});
	}
	function Cm(e) {
		var t = e.memoizedState;
		if (t !== null) return t;
		t = {
			memoizedState: ce,
			baseState: ce,
			baseQueue: null,
			queue: {
				pending: null,
				lanes: 0,
				dispatch: null,
				lastRenderedReducer: op,
				lastRenderedState: ce
			},
			next: null
		};
		var n = {};
		return t.next = {
			memoizedState: n,
			baseState: n,
			baseQueue: null,
			queue: {
				pending: null,
				lanes: 0,
				dispatch: null,
				lastRenderedReducer: op,
				lastRenderedState: n
			},
			next: null
		}, e.memoizedState = t, (e = e.alternate) !== null && (e.memoizedState = t), t;
	}
	function wm(e) {
		var t = Cm(e);
		t.next === null && (t = e.alternate.memoizedState), ih(e, t.next.queue, {}, dv());
	}
	function Tm() {
		return wl(u6);
	}
	function Em() {
		return tp().memoizedState;
	}
	function eh() {
		return tp().memoizedState;
	}
	function th(e) {
		for (var t = e.return; t !== null;) {
			switch (t.tag) {
				case 24:
				case 3:
					var n = dv();
					e = fd(n);
					var r = pd(t, e, n);
					r !== null && (pv(r, t, n), md(r, t, n)), t = { cache: iu() }, e.payload = t;
					return;
			}
			t = t.return;
		}
	}
	function nh(e, t, n) {
		var r = dv();
		n = {
			lane: r,
			revertLane: 0,
			gesture: null,
			action: n,
			hasEagerState: !1,
			eagerState: null,
			next: null
		}, oh(e) ? sh(t, n) : (n = Es(e, t, n, r)) !== null && (pv(n, e, r), ch(n, t, r));
	}
	function rh(e, t, n) {
		ih(e, t, n, dv());
	}
	function ih(e, t, n, r) {
		var i = {
			lane: r,
			revertLane: 0,
			gesture: null,
			action: n,
			hasEagerState: !1,
			eagerState: null,
			next: null
		};
		if (oh(e)) sh(t, i);
		else {
			var a = e.alternate;
			if (e.lanes === 0 && (a === null || a.lanes === 0) && (a = t.lastRenderedReducer) !== null) try {
				var o = t.lastRenderedState, s = a(o, n);
				if (i.hasEagerState = !0, i.eagerState = s, yo(s, o)) return Ts(e, t, i, 0), q === null && ws(), !1;
			} catch {}
			if ((n = Es(e, t, i, r)) !== null) return pv(n, e, r), ch(n, t, r), !0;
		}
		return !1;
	}
	function ah(e, t, n, r) {
		if (r = {
			lane: 2,
			revertLane: s2(),
			gesture: null,
			action: r,
			hasEagerState: !1,
			eagerState: null,
			next: null
		}, oh(e)) {
			if (t) throw Error(s(479));
		} else (t = Es(e, n, r, 2)) !== null && pv(t, e, 2);
	}
	function oh(e) {
		var t = e.alternate;
		return e === H || t !== null && t === H;
	}
	function sh(e, t) {
		ff = df = !0;
		var n = e.pending;
		n === null ? t.next = t : (t.next = n.next, n.next = t), e.pending = t;
	}
	function ch(e, t, n) {
		if (n & 4194048) {
			var r = t.lanes;
			r &= e.pendingLanes, n |= r, t.lanes = n, en(e, n);
		}
	}
	var lh = {
		readContext: wl,
		use: ip,
		useCallback: vf,
		useContext: vf,
		useEffect: vf,
		useImperativeHandle: vf,
		useLayoutEffect: vf,
		useInsertionEffect: vf,
		useMemo: vf,
		useReducer: vf,
		useRef: vf,
		useState: vf,
		useDebugValue: vf,
		useDeferredValue: vf,
		useTransition: vf,
		useSyncExternalStore: vf,
		useId: vf,
		useHostTransitionStatus: vf,
		useFormState: vf,
		useActionState: vf,
		useOptimistic: vf,
		useMemoCache: vf,
		useCacheRefresh: vf
	};
	lh.useEffectEvent = vf;
	var uh = {
		readContext: wl,
		use: ip,
		useCallback: function(e, t) {
			return ep().memoizedState = [e, t === void 0 ? null : t], e;
		},
		useContext: wl,
		useEffect: sm,
		useImperativeHandle: function(e, t, n) {
			n = n == null ? null : n.concat([e]), am(4194308, 4, pm.bind(null, t, e), n);
		},
		useLayoutEffect: function(e, t) {
			return am(4194308, 4, e, t);
		},
		useInsertionEffect: function(e, t) {
			am(4, 2, e, t);
		},
		useMemo: function(e, t) {
			var n = ep();
			t = t === void 0 ? null : t;
			var r = e();
			if (pf) {
				pt(!0);
				try {
					e();
				} finally {
					pt(!1);
				}
			}
			return n.memoizedState = [r, t], r;
		},
		useReducer: function(e, t, n) {
			var r = ep();
			if (n !== void 0) {
				var i = n(t);
				if (pf) {
					pt(!0);
					try {
						n(t);
					} finally {
						pt(!1);
					}
				}
			} else i = t;
			return r.memoizedState = r.baseState = i, e = {
				pending: null,
				lanes: 0,
				dispatch: null,
				lastRenderedReducer: e,
				lastRenderedState: i
			}, r.queue = e, e = e.dispatch = nh.bind(null, H, e), [r.memoizedState, e];
		},
		useRef: function(e) {
			var t = ep();
			return e = { current: e }, t.memoizedState = e;
		},
		useState: function(e) {
			e = gp(e);
			var t = e.queue, n = rh.bind(null, H, t);
			return t.dispatch = n, [e.memoizedState, n];
		},
		useDebugValue: hm,
		useDeferredValue: function(e, t) {
			return vm(ep(), e, t);
		},
		useTransition: function() {
			var e = gp(!1);
			return e = bm.bind(null, H, e.queue, !0, !1), ep().memoizedState = e, [!1, e];
		},
		useSyncExternalStore: function(e, t, n) {
			var r = H, i = ep();
			if (V) {
				if (n === void 0) throw Error(s(407));
				n = n();
			} else {
				if (n = t(), q === null) throw Error(s(349));
				Y & 127 || dp(r, t, n);
			}
			i.memoizedState = n;
			var a = {
				value: n,
				getSnapshot: t
			};
			return i.queue = a, sm(pp.bind(null, r, a, e), [e]), r.flags |= 2048, rm(9, { destroy: void 0 }, fp.bind(null, r, a, n, t), null), n;
		},
		useId: function() {
			var e = ep(), t = q.identifierPrefix;
			if (V) {
				var n = wc, r = Cc;
				n = (r & ~(1 << 32 - mt(r) - 1)).toString(32) + n, t = "_" + t + "R_" + n, n = mf++, 0 < n && (t += "H" + n.toString(32)), t += "_";
			} else n = _f++, t = "_" + t + "r_" + n.toString(32) + "_";
			return e.memoizedState = t;
		},
		useHostTransitionStatus: Tm,
		useFormState: Tp,
		useActionState: Tp,
		useOptimistic: function(e) {
			var t = ep();
			t.memoizedState = t.baseState = e;
			var n = {
				pending: null,
				lanes: 0,
				dispatch: null,
				lastRenderedReducer: null,
				lastRenderedState: null
			};
			return t.queue = n, t = ah.bind(null, H, !0, n), n.dispatch = t, [e, t];
		},
		useMemoCache: ap,
		useCacheRefresh: function() {
			return ep().memoizedState = th.bind(null, H);
		},
		useEffectEvent: function(e) {
			var t = ep(), n = { impl: e };
			return t.memoizedState = n, function() {
				if (K & 2) throw Error(s(440));
				return n.impl.apply(void 0, arguments);
			};
		}
	}, dh = {
		readContext: wl,
		use: ip,
		useCallback: gm,
		useContext: wl,
		useEffect: cm,
		useImperativeHandle: mm,
		useInsertionEffect: dm,
		useLayoutEffect: fm,
		useMemo: _m,
		useReducer: sp,
		useRef: im,
		useState: function() {
			return sp(op);
		},
		useDebugValue: hm,
		useDeferredValue: function(e, t) {
			return ym(tp(), U.memoizedState, e, t);
		},
		useTransition: function() {
			var e = sp(op)[0], t = tp().memoizedState;
			return [typeof e == "boolean" ? e : rp(e), t];
		},
		useSyncExternalStore: up,
		useId: Em,
		useHostTransitionStatus: Tm,
		useFormState: Ep,
		useActionState: Ep,
		useOptimistic: function(e, t) {
			return _p(tp(), U, e, t);
		},
		useMemoCache: ap,
		useCacheRefresh: eh
	};
	dh.useEffectEvent = um;
	var fh = {
		readContext: wl,
		use: ip,
		useCallback: gm,
		useContext: wl,
		useEffect: cm,
		useImperativeHandle: mm,
		useInsertionEffect: dm,
		useLayoutEffect: fm,
		useMemo: _m,
		useReducer: lp,
		useRef: im,
		useState: function() {
			return lp(op);
		},
		useDebugValue: hm,
		useDeferredValue: function(e, t) {
			var n = tp();
			return U === null ? vm(n, e, t) : ym(n, U.memoizedState, e, t);
		},
		useTransition: function() {
			var e = lp(op)[0], t = tp().memoizedState;
			return [typeof e == "boolean" ? e : rp(e), t];
		},
		useSyncExternalStore: up,
		useId: Em,
		useHostTransitionStatus: Tm,
		useFormState: nm,
		useActionState: nm,
		useOptimistic: function(e, t) {
			var n = tp();
			return U === null ? (n.baseState = e, [e, n.queue.dispatch]) : _p(n, U, e, t);
		},
		useMemoCache: ap,
		useCacheRefresh: eh
	};
	fh.useEffectEvent = um;
	function ph(e, t, n, r) {
		t = e.memoizedState, n = n(r, t), n = n == null ? t : m({}, t, n), e.memoizedState = n, e.lanes === 0 && (e.updateQueue.baseState = n);
	}
	var mh = {
		enqueueSetState: function(e, t, n) {
			e = e._reactInternals;
			var r = dv(), i = fd(r);
			i.payload = t, n != null && (i.callback = n), (t = pd(e, i, r)) !== null && (pv(t, e, r), md(t, e, r));
		},
		enqueueReplaceState: function(e, t, n) {
			e = e._reactInternals;
			var r = dv(), i = fd(r);
			i.tag = 1, i.payload = t, n != null && (i.callback = n), (t = pd(e, i, r)) !== null && (pv(t, e, r), md(t, e, r));
		},
		enqueueForceUpdate: function(e, t) {
			e = e._reactInternals;
			var n = dv(), r = fd(n);
			r.tag = 2, t != null && (r.callback = t), (t = pd(e, r, n)) !== null && (pv(t, e, n), md(t, e, n));
		}
	};
	function hh(e, t, n, r, i, a, o) {
		return typeof (e = e.stateNode).shouldComponentUpdate == "function" ? e.shouldComponentUpdate(r, a, o) : t.prototype && t.prototype.isPureReactComponent ? !bo(n, r) || !bo(i, a) : !0;
	}
	function gh(e, t, n, r) {
		e = t.state, typeof t.componentWillReceiveProps == "function" && t.componentWillReceiveProps(n, r), typeof t.UNSAFE_componentWillReceiveProps == "function" && t.UNSAFE_componentWillReceiveProps(n, r), t.state !== e && mh.enqueueReplaceState(t, t.state, null);
	}
	function _h(e, t) {
		var n = t;
		if ("ref" in t) for (var r in n = {}, t) r !== "ref" && (n[r] = t[r]);
		if (e = e.defaultProps) for (var i in n === t && (n = m({}, n)), e) n[i] === void 0 && (n[i] = e[i]);
		return n;
	}
	function vh(e) {
		bs(e);
	}
	function yh(e) {
		console.error(e);
	}
	function bh(e) {
		bs(e);
	}
	function xh(e, t) {
		try {
			(0, e.onUncaughtError)(t.value, { componentStack: t.stack });
		} catch (e) {
			setTimeout(function() {
				throw e;
			});
		}
	}
	function Sh(e, t, n) {
		try {
			(0, e.onCaughtError)(n.value, {
				componentStack: n.stack,
				errorBoundary: t.tag === 1 ? t.stateNode : null
			});
		} catch (e) {
			setTimeout(function() {
				throw e;
			});
		}
	}
	function Ch(e, t, n) {
		return n = fd(n), n.tag = 3, n.payload = { element: null }, n.callback = function() {
			xh(e, t);
		}, n;
	}
	function wh(e) {
		return e = fd(e), e.tag = 3, e;
	}
	function Th(e, t, n, r) {
		var i = n.type.getDerivedStateFromError;
		if (typeof i == "function") {
			var a = r.value;
			e.payload = function() {
				return i(a);
			}, e.callback = function() {
				Sh(t, n, r);
			};
		}
		var o = n.stateNode;
		o !== null && typeof o.componentDidCatch == "function" && (e.callback = function() {
			Sh(t, n, r), typeof i != "function" && (tv === null ? tv = /* @__PURE__ */ new Set([this]) : tv.add(this));
			var e = r.stack;
			this.componentDidCatch(r.value, { componentStack: e === null ? "" : e });
		});
	}
	function Eh(e, t, n, r, i) {
		if (n.flags |= 32768, typeof r == "object" && r && typeof r.then == "function") {
			if ((t = n.alternate) !== null && xl(t, n, i, !0), (n = Ed.current) !== null) {
				switch (n.tag) {
					case 31:
					case 13: return ef === null ? Tv() : n.alternate === null && h0 === 0 && (h0 = 3), n.flags &= -257, n.flags |= 65536, n.lanes = i, r === xu ? n.flags |= 16384 : ((t = n.updateQueue) === null ? n.updateQueue = /* @__PURE__ */ new Set([r]) : t.add(r), gy(e, r, i)), !1;
					case 22: return n.flags |= 65536, r === xu ? n.flags |= 16384 : ((t = n.updateQueue) === null ? (t = {
						transitions: null,
						markerInstances: null,
						retryQueue: /* @__PURE__ */ new Set([r])
					}, n.updateQueue = t) : (n = t.retryQueue) === null ? t.retryQueue = /* @__PURE__ */ new Set([r]) : n.add(r), gy(e, r, i)), !1;
				}
				throw Error(s(435, n.tag));
			}
			return gy(e, r, i), Tv(), !1;
		}
		if (V) return (t = Ed.current) === null ? (r !== ol && (t = Error(s(423), { cause: r }), pl(hc(t, n))), e = e.current.alternate, e.flags |= 65536, i &= -i, e.lanes |= i, r = hc(r, n), i = Ch(e.stateNode, r, i), hd(e, i), h0 !== 4 && (h0 = 2)) : (!(t.flags & 65536) && (t.flags |= 256), t.flags |= 65536, t.lanes = i, r !== ol && (e = Error(s(422), { cause: r }), pl(hc(e, n)))), !1;
		var a = Error(s(520), { cause: r });
		if (a = hc(a, n), x0 === null ? x0 = [a] : x0.push(a), h0 !== 4 && (h0 = 2), t === null) return !0;
		r = hc(r, n), n = t;
		do {
			switch (n.tag) {
				case 3: return n.flags |= 65536, e = i & -i, n.lanes |= e, e = Ch(n.stateNode, r, e), hd(n, e), !1;
				case 1: if (t = n.type, a = n.stateNode, !(n.flags & 128) && (typeof t.getDerivedStateFromError == "function" || a !== null && typeof a.componentDidCatch == "function" && (tv === null || !tv.has(a)))) return n.flags |= 65536, i &= -i, n.lanes |= i, i = wh(i), Th(i, e, n, r), hd(n, i), !1;
			}
			n = n.return;
		} while (n !== null);
		return !1;
	}
	var eg = Error(s(461)), tg = !1;
	function ng(e, t, n, r) {
		t.child = e === null ? cd(t, null, n, r) : sd(t, e.child, n, r);
	}
	function rg(e, t, n, r, i) {
		n = n.render;
		var a = t.ref;
		if ("ref" in r) {
			var o = {};
			for (var s in r) s !== "ref" && (o[s] = r[s]);
		} else o = r;
		return Cl(t), r = bf(e, t, n, o, a, i), s = wf(), e !== null && !tg ? (Tf(e, t, i), e_(e, t, i)) : (V && s && el(t), t.flags |= 1, ng(e, t, r, i), t.child);
	}
	function ig(e, t, n, r, i) {
		if (e === null) {
			var a = n.type;
			return typeof a == "function" && !oc(a) && a.defaultProps === void 0 && n.compare === null ? (t.tag = 15, t.type = a, ag(e, t, a, r, i)) : (e = lc(n.type, null, r, t, t.mode, i), e.ref = t.ref, e.return = t, t.child = e);
		}
		if (a = e.child, !t_(e, i)) {
			var o = a.memoizedProps;
			if (n = n.compare, n = n === null ? bo : n, n(o, r) && e.ref === t.ref) return e_(e, t, i);
		}
		return t.flags |= 1, e = sc(a, r), e.ref = t.ref, e.return = t, t.child = e;
	}
	function ag(e, t, n, r, i) {
		if (e !== null) {
			var a = e.memoizedProps;
			if (bo(a, r) && e.ref === t.ref) {
				if (tg = !1, t.pendingProps = r = a, t_(e, i)) e.flags & 131072 && (tg = !0);
				else return t.lanes = e.lanes, e_(e, t, i);
			}
		}
		return pg(e, t, n, r, i);
	}
	function og(e, t, n, r) {
		var i = r.children, a = e === null ? null : e.memoizedState;
		if (e === null && t.stateNode === null && (t.stateNode = {
			_visibility: 1,
			_pendingMarkers: null,
			_retryCache: null,
			_transitions: null
		}), r.mode === "hidden") {
			if (t.flags & 128) {
				if (a = a === null ? n : a.baseLanes | n, e !== null) {
					for (r = t.child = e.child, i = 0; r !== null;) i = i | r.lanes | r.childLanes, r = r.sibling;
					r = i & ~a;
				} else r = 0, t.child = null;
				return cg(e, t, a, n, r);
			}
			if (n & 536870912) t.memoizedState = {
				baseLanes: 0,
				cachePool: null
			}, e !== null && gu(t, a === null ? null : a.cachePool), a === null ? wd() : Cd(t, a), rf(t);
			else return r = t.lanes = 536870912, cg(e, t, a === null ? n : a.baseLanes | n, n, r);
		} else a === null ? (e !== null && gu(t, null), wd(), af(t)) : (gu(t, a.cachePool), Cd(t, a), af(t), t.memoizedState = null);
		return ng(e, t, i, n), t.child;
	}
	function sg(e, t) {
		return e !== null && e.tag === 22 || t.stateNode !== null || (t.stateNode = {
			_visibility: 1,
			_pendingMarkers: null,
			_retryCache: null,
			_transitions: null
		}), t.sibling;
	}
	function cg(e, t, n, r, i) {
		var a = hu();
		return a = a === null ? null : {
			parent: ru._currentValue,
			pool: a
		}, t.memoizedState = {
			baseLanes: n,
			cachePool: a
		}, e !== null && gu(t, null), wd(), rf(t), e !== null && xl(e, t, r, !0), t.childLanes = i, null;
	}
	function lg(e, t) {
		return t = Sg({
			mode: t.mode,
			children: t.children
		}, e.mode), t.ref = e.ref, e.child = t, t.return = e, t;
	}
	function ug(e, t, n) {
		return sd(t, e.child, null, n), e = lg(t, t.pendingProps), e.flags |= 2, of(t), t.memoizedState = null, e;
	}
	function dg(e, t, n) {
		var r = t.pendingProps, i = !!(t.flags & 128);
		if (t.flags &= -129, e === null) {
			if (V) {
				if (r.mode === "hidden") return e = lg(t, r), t.lanes = 536870912, sg(null, e);
				if (nf(t), (e = B) ? (e = T4(e, al), (e = e !== null && e.data === "&" ? e : null) !== null && (t.memoizedState = {
					dehydrated: e,
					treeContext: Sc === null ? null : {
						id: Cc,
						overflow: wc
					},
					retryLane: 536870912,
					hydrationErrors: null
				}, n = fc(e), n.return = t, t.child = n, rl = t, B = null)) : e = null, e === null) throw sl(t);
				return t.lanes = 536870912, null;
			}
			return lg(t, r);
		}
		var a = e.memoizedState;
		if (a !== null) {
			var o = a.dehydrated;
			if (nf(t), i) {
				if (t.flags & 256) t.flags &= -257, t = ug(e, t, n);
				else if (t.memoizedState !== null) t.child = e.child, t.flags |= 128, t = null;
				else throw Error(s(558));
			} else if (tg || xl(e, t, n, !1), i = (n & e.childLanes) !== 0, tg || i) {
				if ((r = q) !== null && (o = tn(r, n)) !== 0 && o !== a.retryLane) throw a.retryLane = o, ec(e, o), pv(r, e, o), eg;
				Tv(), t = ug(e, t, n);
			} else e = a.treeContext, B = n3(o.nextSibling), rl = t, V = !0, il = null, al = !1, e !== null && nl(t, e), t = lg(t, r), t.flags |= 4096;
			return t;
		}
		return e = sc(e.child, {
			mode: r.mode,
			children: r.children
		}), e.ref = t.ref, t.child = e, e.return = t, e;
	}
	function fg(e, t) {
		var n = t.ref;
		if (n === null) e !== null && e.ref !== null && (t.flags |= 4194816);
		else {
			if (typeof n != "function" && typeof n != "object") throw Error(s(284));
			(e === null || e.ref !== n) && (t.flags |= 4194816);
		}
	}
	function pg(e, t, n, r, i) {
		return Cl(t), n = bf(e, t, n, r, void 0, i), r = wf(), e !== null && !tg ? (Tf(e, t, i), e_(e, t, i)) : (V && r && el(t), t.flags |= 1, ng(e, t, n, i), t.child);
	}
	function mg(e, t, n, r, i, a) {
		return Cl(t), t.updateQueue = null, n = Sf(t, r, n, i), xf(e), r = wf(), e !== null && !tg ? (Tf(e, t, a), e_(e, t, a)) : (V && r && el(t), t.flags |= 1, ng(e, t, n, a), t.child);
	}
	function hg(e, t, n, r, i) {
		if (Cl(t), t.stateNode === null) {
			var a = rc, o = n.contextType;
			typeof o == "object" && o && (a = wl(o)), a = new n(r, a), t.memoizedState = a.state !== null && a.state !== void 0 ? a.state : null, a.updater = mh, t.stateNode = a, a._reactInternals = t, a = t.stateNode, a.props = r, a.state = t.memoizedState, a.refs = {}, ud(t), o = n.contextType, a.context = typeof o == "object" && o ? wl(o) : rc, a.state = t.memoizedState, typeof (o = n.getDerivedStateFromProps) == "function" && (ph(t, n, o, r), a.state = t.memoizedState), typeof n.getDerivedStateFromProps == "function" || typeof a.getSnapshotBeforeUpdate == "function" || typeof a.UNSAFE_componentWillMount != "function" && typeof a.componentWillMount != "function" || (o = a.state, typeof a.componentWillMount == "function" && a.componentWillMount(), typeof a.UNSAFE_componentWillMount == "function" && a.UNSAFE_componentWillMount(), o !== a.state && mh.enqueueReplaceState(a, a.state, null), vd(t, r, a, i), _d(), a.state = t.memoizedState), typeof a.componentDidMount == "function" && (t.flags |= 4194308), r = !0;
		} else if (e === null) {
			a = t.stateNode;
			var s = t.memoizedProps, c = _h(n, s);
			a.props = c;
			var l = a.context, u = n.contextType;
			o = rc, typeof u == "object" && u && (o = wl(u));
			var d = n.getDerivedStateFromProps;
			u = typeof d == "function" || typeof a.getSnapshotBeforeUpdate == "function", s = t.pendingProps !== s, u || typeof a.UNSAFE_componentWillReceiveProps != "function" && typeof a.componentWillReceiveProps != "function" || (s || l !== o) && gh(t, a, r, o), ld = !1;
			var f = t.memoizedState;
			a.state = f, vd(t, r, a, i), _d(), l = t.memoizedState, s || f !== l || ld ? (typeof d == "function" && (ph(t, n, d, r), l = t.memoizedState), (c = ld || hh(t, n, c, r, f, l, o)) ? (u || typeof a.UNSAFE_componentWillMount != "function" && typeof a.componentWillMount != "function" || (typeof a.componentWillMount == "function" && a.componentWillMount(), typeof a.UNSAFE_componentWillMount == "function" && a.UNSAFE_componentWillMount()), typeof a.componentDidMount == "function" && (t.flags |= 4194308)) : (typeof a.componentDidMount == "function" && (t.flags |= 4194308), t.memoizedProps = r, t.memoizedState = l), a.props = r, a.state = l, a.context = o, r = c) : (typeof a.componentDidMount == "function" && (t.flags |= 4194308), r = !1);
		} else {
			a = t.stateNode, dd(e, t), o = t.memoizedProps, u = _h(n, o), a.props = u, d = t.pendingProps, f = a.context, l = n.contextType, c = rc, typeof l == "object" && l && (c = wl(l)), s = n.getDerivedStateFromProps, (l = typeof s == "function" || typeof a.getSnapshotBeforeUpdate == "function") || typeof a.UNSAFE_componentWillReceiveProps != "function" && typeof a.componentWillReceiveProps != "function" || (o !== d || f !== c) && gh(t, a, r, c), ld = !1, f = t.memoizedState, a.state = f, vd(t, r, a, i), _d();
			var p = t.memoizedState;
			o !== d || f !== p || ld || e !== null && e.dependencies !== null && Sl(e.dependencies) ? (typeof s == "function" && (ph(t, n, s, r), p = t.memoizedState), (u = ld || hh(t, n, u, r, f, p, c) || e !== null && e.dependencies !== null && Sl(e.dependencies)) ? (l || typeof a.UNSAFE_componentWillUpdate != "function" && typeof a.componentWillUpdate != "function" || (typeof a.componentWillUpdate == "function" && a.componentWillUpdate(r, p, c), typeof a.UNSAFE_componentWillUpdate == "function" && a.UNSAFE_componentWillUpdate(r, p, c)), typeof a.componentDidUpdate == "function" && (t.flags |= 4), typeof a.getSnapshotBeforeUpdate == "function" && (t.flags |= 1024)) : (typeof a.componentDidUpdate != "function" || o === e.memoizedProps && f === e.memoizedState || (t.flags |= 4), typeof a.getSnapshotBeforeUpdate != "function" || o === e.memoizedProps && f === e.memoizedState || (t.flags |= 1024), t.memoizedProps = r, t.memoizedState = p), a.props = r, a.state = p, a.context = c, r = u) : (typeof a.componentDidUpdate != "function" || o === e.memoizedProps && f === e.memoizedState || (t.flags |= 4), typeof a.getSnapshotBeforeUpdate != "function" || o === e.memoizedProps && f === e.memoizedState || (t.flags |= 1024), r = !1);
		}
		return a = r, fg(e, t), r = !!(t.flags & 128), a || r ? (a = t.stateNode, n = r && typeof n.getDerivedStateFromError != "function" ? null : a.render(), t.flags |= 1, e !== null && r ? (t.child = sd(t, e.child, null, i), t.child = sd(t, null, n, i)) : ng(e, t, n, i), t.memoizedState = a.state, e = t.child) : e = e_(e, t, i), e;
	}
	function gg(e, t, n, r) {
		return dl(), t.flags |= 256, ng(e, t, n, r), t.child;
	}
	var _g = {
		dehydrated: null,
		treeContext: null,
		retryLane: 0,
		hydrationErrors: null
	};
	function vg(e) {
		return {
			baseLanes: e,
			cachePool: _u()
		};
	}
	function yg(e, t, n) {
		return e = e === null ? 0 : e.childLanes & ~n, t && (e |= y0), e;
	}
	function bg(e, t, n) {
		var r = t.pendingProps, i = !1, a = !!(t.flags & 128), o;
		if ((o = a) || (o = e !== null && e.memoizedState === null ? !1 : !!(sf.current & 2)), o && (i = !0, t.flags &= -129), o = !!(t.flags & 32), t.flags &= -33, e === null) {
			if (V) {
				if (i ? tf(t) : af(t), (e = B) ? (e = T4(e, al), (e = e !== null && e.data !== "&" ? e : null) !== null && (t.memoizedState = {
					dehydrated: e,
					treeContext: Sc === null ? null : {
						id: Cc,
						overflow: wc
					},
					retryLane: 536870912,
					hydrationErrors: null
				}, n = fc(e), n.return = t, t.child = n, rl = t, B = null)) : e = null, e === null) throw sl(t);
				return e3(e) ? t.lanes = 32 : t.lanes = 536870912, null;
			}
			var c = r.children;
			return r = r.fallback, i ? (af(t), i = t.mode, c = Sg({
				mode: "hidden",
				children: c
			}, i), r = uc(r, i, n, null), c.return = t, r.return = t, c.sibling = r, t.child = c, r = t.child, r.memoizedState = vg(n), r.childLanes = yg(e, o, n), t.memoizedState = _g, sg(null, r)) : (tf(t), xg(t, c));
		}
		var l = e.memoizedState;
		if (l !== null && (c = l.dehydrated) !== null) {
			if (a) t.flags & 256 ? (tf(t), t.flags &= -257, t = Cg(e, t, n)) : t.memoizedState === null ? (af(t), c = r.fallback, i = t.mode, r = Sg({
				mode: "visible",
				children: r.children
			}, i), c = uc(c, i, n, null), c.flags |= 2, r.return = t, c.return = t, r.sibling = c, t.child = r, sd(t, e.child, null, n), r = t.child, r.memoizedState = vg(n), r.childLanes = yg(e, o, n), t.memoizedState = _g, t = sg(null, r)) : (af(t), t.child = e.child, t.flags |= 128, t = null);
			else if (tf(t), e3(c)) {
				if (o = c.nextSibling && c.nextSibling.dataset) var u = o.dgst;
				o = u, r = Error(s(419)), r.stack = "", r.digest = o, pl({
					value: r,
					source: null,
					stack: null
				}), t = Cg(e, t, n);
			} else if (tg || xl(e, t, n, !1), o = (n & e.childLanes) !== 0, tg || o) {
				if ((o = q) !== null && (r = tn(o, n)) !== 0 && r !== l.retryLane) throw l.retryLane = r, ec(e, r), pv(o, e, r), eg;
				E4(c) || Tv(), t = Cg(e, t, n);
			} else E4(c) ? (t.flags |= 192, t.child = e.child, t = null) : (e = l.treeContext, B = n3(c.nextSibling), rl = t, V = !0, il = null, al = !1, e !== null && nl(t, e), t = xg(t, r.children), t.flags |= 4096);
			return t;
		}
		return i ? (af(t), c = r.fallback, i = t.mode, l = e.child, u = l.sibling, r = sc(l, {
			mode: "hidden",
			children: r.children
		}), r.subtreeFlags = l.subtreeFlags & 65011712, u === null ? (c = uc(c, i, n, null), c.flags |= 2) : c = sc(u, c), c.return = t, r.return = t, r.sibling = c, t.child = r, sg(null, r), r = t.child, (c = e.child.memoizedState) === null ? c = vg(n) : ((i = c.cachePool) === null ? i = _u() : (l = ru._currentValue, i = i.parent === l ? i : {
			parent: l,
			pool: l
		}), c = {
			baseLanes: c.baseLanes | n,
			cachePool: i
		}), r.memoizedState = c, r.childLanes = yg(e, o, n), t.memoizedState = _g, sg(e.child, r)) : (tf(t), n = e.child, e = n.sibling, n = sc(n, {
			mode: "visible",
			children: r.children
		}), n.return = t, n.sibling = null, e !== null && ((o = t.deletions) === null ? (t.deletions = [e], t.flags |= 16) : o.push(e)), t.child = n, t.memoizedState = null, n);
	}
	function xg(e, t) {
		return t = Sg({
			mode: "visible",
			children: t
		}, e.mode), t.return = e, e.child = t;
	}
	function Sg(e, t) {
		return e = ac(22, e, null, t), e.lanes = 0, e;
	}
	function Cg(e, t, n) {
		return sd(t, e.child, null, n), e = xg(t, t.pendingProps.children), e.flags |= 2, t.memoizedState = null, e;
	}
	function wg(e, t, n) {
		e.lanes |= t;
		var r = e.alternate;
		r !== null && (r.lanes |= t), yl(e.return, t, n);
	}
	function Tg(e, t, n, r, i, a) {
		var o = e.memoizedState;
		o === null ? e.memoizedState = {
			isBackwards: t,
			rendering: null,
			renderingStartTime: 0,
			last: r,
			tail: n,
			tailMode: i,
			treeForkCount: a
		} : (o.isBackwards = t, o.rendering = null, o.renderingStartTime = 0, o.last = r, o.tail = n, o.tailMode = i, o.treeForkCount = a);
	}
	function Eg(e, t, n) {
		var r = t.pendingProps, i = r.revealOrder, a = r.tail;
		r = r.children;
		var o = sf.current, s = !!(o & 2);
		if (s ? (o = o & 1 | 2, t.flags |= 128) : o &= 1, j(sf, o), ng(e, t, r, n), r = V ? yc : 0, !s && e !== null && e.flags & 128) e: for (e = t.child; e !== null;) {
			if (e.tag === 13) e.memoizedState !== null && wg(e, n, t);
			else if (e.tag === 19) wg(e, n, t);
			else if (e.child !== null) {
				e.child.return = e, e = e.child;
				continue;
			}
			if (e === t) break;
			for (; e.sibling === null;) {
				if (e.return === null || e.return === t) break e;
				e = e.return;
			}
			e.sibling.return = e.return, e = e.sibling;
		}
		switch (i) {
			case "forwards":
				for (n = t.child, i = null; n !== null;) (e = n.alternate) !== null && cf(e) === null && (i = n), n = n.sibling;
				(n = i) === null ? (i = t.child, t.child = null) : (i = n.sibling, n.sibling = null), Tg(t, !1, i, n, a, r);
				break;
			case "backwards":
			case "unstable_legacy-backwards":
				for (n = null, i = t.child, t.child = null; i !== null;) {
					if ((e = i.alternate) !== null && cf(e) === null) {
						t.child = i;
						break;
					}
					e = i.sibling, i.sibling = n, n = i, i = e;
				}
				Tg(t, !0, n, null, a, r);
				break;
			case "together":
				Tg(t, !1, null, null, void 0, r);
				break;
			default: t.memoizedState = null;
		}
		return t.child;
	}
	function e_(e, t, n) {
		if (e !== null && (t.dependencies = e.dependencies), g0 |= t.lanes, (n & t.childLanes) === 0) {
			if (e !== null) {
				if (xl(e, t, n, !1), (n & t.childLanes) === 0) return null;
			} else return null;
		}
		if (e !== null && t.child !== e.child) throw Error(s(153));
		if (t.child !== null) {
			for (e = t.child, n = sc(e, e.pendingProps), t.child = n, n.return = t; e.sibling !== null;) e = e.sibling, n = n.sibling = sc(e, e.pendingProps), n.return = t;
			n.sibling = null;
		}
		return t.child;
	}
	function t_(e, t) {
		return (e.lanes & t) !== 0 || !!((e = e.dependencies) !== null && Sl(e));
	}
	function n_(e, t, n) {
		switch (t.tag) {
			case 3:
				he(t, t.stateNode.containerInfo), _l(t, ru, e.memoizedState.cache), dl();
				break;
			case 27:
			case 5:
				_e(t);
				break;
			case 4:
				he(t, t.stateNode.containerInfo);
				break;
			case 10:
				_l(t, t.type, t.memoizedProps.value);
				break;
			case 31:
				if (t.memoizedState !== null) return t.flags |= 128, nf(t), null;
				break;
			case 13:
				var r = t.memoizedState;
				if (r !== null) return r.dehydrated === null ? (n & t.child.childLanes) === 0 ? (tf(t), (e = e_(e, t, n)) === null ? null : e.sibling) : bg(e, t, n) : (tf(t), t.flags |= 128, null);
				tf(t);
				break;
			case 19:
				var i = !!(e.flags & 128);
				if (r = (n & t.childLanes) !== 0, r ||= (xl(e, t, n, !1), (n & t.childLanes) !== 0), i) {
					if (r) return Eg(e, t, n);
					t.flags |= 128;
				}
				if ((i = t.memoizedState) !== null && (i.rendering = null, i.tail = null, i.lastEffect = null), j(sf, sf.current), r) break;
				return null;
			case 22: return t.lanes = 0, og(e, t, n, t.pendingProps);
			case 24: _l(t, ru, e.memoizedState.cache);
		}
		return e_(e, t, n);
	}
	function r_(e, t, n) {
		if (e !== null) {
			if (e.memoizedProps !== t.pendingProps) tg = !0;
			else {
				if (!t_(e, n) && !(t.flags & 128)) return tg = !1, n_(e, t, n);
				tg = !!(e.flags & 131072);
			}
		} else tg = !1, V && t.flags & 1048576 && Ec(t, yc, t.index);
		switch (t.lanes = 0, t.tag) {
			case 16:
				e: {
					var r = t.pendingProps;
					if (e = wu(t.elementType), t.type = e, typeof e == "function") oc(e) ? (r = _h(e, r), t.tag = 1, t = hg(null, t, e, r, n)) : (t.tag = 0, t = pg(null, t, e, r, n));
					else {
						if (e != null) {
							var i = e.$$typeof;
							if (i === C) {
								t.tag = 11, t = rg(null, t, e, r, n);
								break e;
							}
							if (i === te) {
								t.tag = 14, t = ig(null, t, e, r, n);
								break e;
							}
						}
						throw t = oe(e) || e, Error(s(306, t, ""));
					}
				}
				return t;
			case 0: return pg(e, t, t.type, t.pendingProps, n);
			case 1: return r = t.type, i = _h(r, t.pendingProps), hg(e, t, r, i, n);
			case 3:
				e: {
					if (he(t, t.stateNode.containerInfo), e === null) throw Error(s(387));
					r = t.pendingProps;
					var a = t.memoizedState;
					i = a.element, dd(e, t), vd(t, r, null, n);
					var o = t.memoizedState;
					if (r = o.cache, _l(t, ru, r), r !== a.cache && bl(t, [ru], n, !0), _d(), r = o.element, a.isDehydrated) {
						if (a = {
							element: r,
							isDehydrated: !1,
							cache: o.cache
						}, t.updateQueue.baseState = a, t.memoizedState = a, t.flags & 256) {
							t = gg(e, t, r, n);
							break e;
						}
						if (r !== i) {
							i = hc(Error(s(424)), t), pl(i), t = gg(e, t, r, n);
							break e;
						}
						for (e = (e = t.stateNode.containerInfo).nodeType === 9 ? e.body : e.nodeName === "HTML" ? e.ownerDocument.body : e, B = n3(e.firstChild), rl = t, V = !0, il = null, al = !0, n = cd(t, null, r, n), t.child = n; n;) n.flags = n.flags & -3 | 4096, n = n.sibling;
					} else {
						if (dl(), r === i) {
							t = e_(e, t, n);
							break e;
						}
						ng(e, t, r, n);
					}
					t = t.child;
				}
				return t;
			case 26: return fg(e, t), e === null ? (n = m3(t.type, null, t.pendingProps, null)) ? t.memoizedState = n : V || (n = t.type, e = t.pendingProps, r = l4(pe.current).createElement(n), r[cn] = t, r[ln] = e, r4(r, n, e), I(r), t.stateNode = r) : t.memoizedState = m3(t.type, e.memoizedProps, t.pendingProps, e.memoizedState), null;
			case 27: return _e(t), e === null && V && (r = t.stateNode = o3(t.type, t.pendingProps, pe.current), rl = t, al = !0, i = B, y4(t.type) ? (r3 = i, B = n3(r.firstChild)) : B = i), ng(e, t, t.pendingProps.children, n), fg(e, t), e === null && (t.flags |= 4194304), t.child;
			case 5: return e === null && V && ((i = r = B) && ((r = C4(r, t.type, t.pendingProps, al)) === null ? i = !1 : (t.stateNode = r, rl = t, B = n3(r.firstChild), al = !1, i = !0)), i || sl(t)), _e(t), i = t.type, a = t.pendingProps, o = e === null ? null : e.memoizedProps, r = a.children, f4(i, a) ? r = null : o !== null && f4(i, o) && (t.flags |= 32), t.memoizedState !== null && (i = bf(e, t, Cf, null, null, n), u6._currentValue = i), fg(e, t), ng(e, t, r, n), t.child;
			case 6: return e === null && V && ((e = n = B) && ((n = w4(n, t.pendingProps, al)) === null ? e = !1 : (t.stateNode = n, rl = t, B = null, e = !0)), e || sl(t)), null;
			case 13: return bg(e, t, n);
			case 4: return he(t, t.stateNode.containerInfo), r = t.pendingProps, e === null ? t.child = sd(t, null, r, n) : ng(e, t, r, n), t.child;
			case 11: return rg(e, t, t.type, t.pendingProps, n);
			case 7: return ng(e, t, t.pendingProps, n), t.child;
			case 8:
			case 12: return ng(e, t, t.pendingProps.children, n), t.child;
			case 10: return r = t.pendingProps, _l(t, t.type, r.value), ng(e, t, r.children, n), t.child;
			case 9: return i = t.type._context, r = t.pendingProps.children, Cl(t), i = wl(i), r = r(i), t.flags |= 1, ng(e, t, r, n), t.child;
			case 14: return ig(e, t, t.type, t.pendingProps, n);
			case 15: return ag(e, t, t.type, t.pendingProps, n);
			case 19: return Eg(e, t, n);
			case 31: return dg(e, t, n);
			case 22: return og(e, t, n, t.pendingProps);
			case 24: return Cl(t), r = wl(ru), e === null ? ((i = hu()) === null && (i = q, a = iu(), i.pooledCache = a, a.refCount++, a !== null && (i.pooledCacheLanes |= n), i = a), t.memoizedState = {
				parent: r,
				cache: i
			}, ud(t), _l(t, ru, i)) : ((e.lanes & n) !== 0 && (dd(e, t), vd(t, null, null, n), _d()), i = e.memoizedState, a = t.memoizedState, i.parent === r ? (r = a.cache, _l(t, ru, r), r !== i.cache && bl(t, [ru], n, !0)) : (i = {
				parent: r,
				cache: r
			}, t.memoizedState = i, t.lanes === 0 && (t.memoizedState = t.updateQueue.baseState = i), _l(t, ru, r))), ng(e, t, t.pendingProps.children, n), t.child;
			case 29: throw t.pendingProps;
		}
		throw Error(s(156, t.tag));
	}
	function i_(e) {
		e.flags |= 4;
	}
	function a_(e, t, n, r, i) {
		if ((t = !!(e.mode & 32)) && (t = !1), t) {
			if (e.flags |= 16777216, (i & 335544128) === i) {
				if (e.stateNode.complete) e.flags |= 8192;
				else if (Sv()) e.flags |= 8192;
				else throw Tu = xu, yu;
			}
		} else e.flags &= -16777217;
	}
	function o_(e, t) {
		if (t.type !== "stylesheet" || t.state.loading & 4) e.flags &= -16777217;
		else if (e.flags |= 16777216, !n6(t)) {
			if (Sv()) e.flags |= 8192;
			else throw Tu = xu, yu;
		}
	}
	function s_(e, t) {
		t !== null && (e.flags |= 4), e.flags & 16384 && (t = e.tag === 22 ? 536870912 : Ct(), e.lanes |= t, b0 |= t);
	}
	function c_(e, t) {
		if (!V) switch (e.tailMode) {
			case "hidden":
				t = e.tail;
				for (var n = null; t !== null;) t.alternate !== null && (n = t), t = t.sibling;
				n === null ? e.tail = null : n.sibling = null;
				break;
			case "collapsed":
				n = e.tail;
				for (var r = null; n !== null;) n.alternate !== null && (r = n), n = n.sibling;
				r === null ? t || e.tail === null ? e.tail = null : e.tail.sibling = null : r.sibling = null;
		}
	}
	function W(e) {
		var t = e.alternate !== null && e.alternate.child === e.child, n = 0, r = 0;
		if (t) for (var i = e.child; i !== null;) n |= i.lanes | i.childLanes, r |= i.subtreeFlags & 65011712, r |= i.flags & 65011712, i.return = e, i = i.sibling;
		else for (i = e.child; i !== null;) n |= i.lanes | i.childLanes, r |= i.subtreeFlags, r |= i.flags, i.return = e, i = i.sibling;
		return e.subtreeFlags |= r, e.childLanes = n, t;
	}
	function l_(e, t, n) {
		var r = t.pendingProps;
		switch (tl(t), t.tag) {
			case 16:
			case 15:
			case 0:
			case 11:
			case 7:
			case 8:
			case 12:
			case 9:
			case 14:
			case 1: return W(t), null;
			case 3: return n = t.stateNode, r = null, e !== null && (r = e.memoizedState.cache), t.memoizedState.cache !== r && (t.flags |= 2048), vl(ru), ge(), n.pendingContext && (n.context = n.pendingContext, n.pendingContext = null), (e === null || e.child === null) && (ul(t) ? i_(t) : e === null || e.memoizedState.isDehydrated && !(t.flags & 256) || (t.flags |= 1024, fl())), W(t), null;
			case 26:
				var i = t.type, a = t.memoizedState;
				return e === null ? (i_(t), a === null ? (W(t), a_(t, i, null, r, n)) : (W(t), o_(t, a))) : a ? a === e.memoizedState ? (W(t), t.flags &= -16777217) : (i_(t), W(t), o_(t, a)) : ((e = e.memoizedProps) !== r && i_(t), W(t), a_(t, i, e, r, n)), null;
			case 27:
				if (ve(t), n = pe.current, i = t.type, e !== null && t.stateNode != null) e.memoizedProps !== r && i_(t);
				else {
					if (!r) {
						if (t.stateNode === null) throw Error(s(166));
						return W(t), null;
					}
					e = de.current, ul(t) ? cl(t, e) : (e = o3(i, r, n), t.stateNode = e, i_(t));
				}
				return W(t), null;
			case 5:
				if (ve(t), i = t.type, e !== null && t.stateNode != null) e.memoizedProps !== r && i_(t);
				else {
					if (!r) {
						if (t.stateNode === null) throw Error(s(166));
						return W(t), null;
					}
					if (a = de.current, ul(t)) cl(t, a);
					else {
						var o = l4(pe.current);
						switch (a) {
							case 1:
								a = o.createElementNS("http://www.w3.org/2000/svg", i);
								break;
							case 2:
								a = o.createElementNS("http://www.w3.org/1998/Math/MathML", i);
								break;
							default: switch (i) {
								case "svg":
									a = o.createElementNS("http://www.w3.org/2000/svg", i);
									break;
								case "math":
									a = o.createElementNS("http://www.w3.org/1998/Math/MathML", i);
									break;
								case "script":
									a = o.createElement("div"), a.innerHTML = "<script><\/script>", a = a.removeChild(a.firstChild);
									break;
								case "select":
									a = typeof r.is == "string" ? o.createElement("select", { is: r.is }) : o.createElement("select"), r.multiple ? a.multiple = !0 : r.size && (a.size = r.size);
									break;
								default: a = typeof r.is == "string" ? o.createElement(i, { is: r.is }) : o.createElement(i);
							}
						}
						a[cn] = t, a[ln] = r;
						e: for (o = t.child; o !== null;) {
							if (o.tag === 5 || o.tag === 6) a.appendChild(o.stateNode);
							else if (o.tag !== 4 && o.tag !== 27 && o.child !== null) {
								o.child.return = o, o = o.child;
								continue;
							}
							if (o === t) break;
							for (; o.sibling === null;) {
								if (o.return === null || o.return === t) break e;
								o = o.return;
							}
							o.sibling.return = o.return, o = o.sibling;
						}
						switch (t.stateNode = a, r4(a, i, r), i) {
							case "button":
							case "input":
							case "select":
							case "textarea":
								r = !!r.autoFocus;
								break;
							case "img":
								r = !0;
								break;
							default: r = !1;
						}
						r && i_(t);
					}
				}
				return W(t), a_(t, t.type, e === null ? null : e.memoizedProps, t.pendingProps, n), null;
			case 6:
				if (e && t.stateNode != null) e.memoizedProps !== r && i_(t);
				else {
					if (typeof r != "string" && t.stateNode === null) throw Error(s(166));
					if (e = pe.current, ul(t)) {
						if (e = t.stateNode, n = t.memoizedProps, r = null, (i = rl) !== null) switch (i.tag) {
							case 27:
							case 5: r = i.memoizedProps;
						}
						e[cn] = t, (e = !!(e.nodeValue === n || r !== null && !0 === r.suppressHydrationWarning || t4(e.nodeValue, n))) || sl(t, !0);
					} else e = l4(e).createTextNode(r), e[cn] = t, t.stateNode = e;
				}
				return W(t), null;
			case 31:
				if (n = t.memoizedState, e === null || e.memoizedState !== null) {
					if (r = ul(t), n !== null) {
						if (e === null) {
							if (!r) throw Error(s(318));
							if (e = t.memoizedState, !(e = e === null ? null : e.dehydrated)) throw Error(s(557));
							e[cn] = t;
						} else dl(), !(t.flags & 128) && (t.memoizedState = null), t.flags |= 4;
						W(t), e = !1;
					} else n = fl(), e !== null && e.memoizedState !== null && (e.memoizedState.hydrationErrors = n), e = !0;
					if (!e) return t.flags & 256 ? (of(t), t) : (of(t), null);
					if (t.flags & 128) throw Error(s(558));
				}
				return W(t), null;
			case 13:
				if (r = t.memoizedState, e === null || e.memoizedState !== null && e.memoizedState.dehydrated !== null) {
					if (i = ul(t), r !== null && r.dehydrated !== null) {
						if (e === null) {
							if (!i) throw Error(s(318));
							if (i = t.memoizedState, !(i = i === null ? null : i.dehydrated)) throw Error(s(317));
							i[cn] = t;
						} else dl(), !(t.flags & 128) && (t.memoizedState = null), t.flags |= 4;
						W(t), i = !1;
					} else i = fl(), e !== null && e.memoizedState !== null && (e.memoizedState.hydrationErrors = i), i = !0;
					if (!i) return t.flags & 256 ? (of(t), t) : (of(t), null);
				}
				return of(t), t.flags & 128 ? (t.lanes = n, t) : (n = r !== null, e = e !== null && e.memoizedState !== null, n && (r = t.child, i = null, r.alternate !== null && r.alternate.memoizedState !== null && r.alternate.memoizedState.cachePool !== null && (i = r.alternate.memoizedState.cachePool.pool), a = null, r.memoizedState !== null && r.memoizedState.cachePool !== null && (a = r.memoizedState.cachePool.pool), a !== i && (r.flags |= 2048)), n !== e && n && (t.child.flags |= 8192), s_(t, t.updateQueue), W(t), null);
			case 4: return ge(), e === null && v2(t.stateNode.containerInfo), W(t), null;
			case 10: return vl(t.type), W(t), null;
			case 19:
				if (A(sf), (r = t.memoizedState) === null) return W(t), null;
				if (i = !!(t.flags & 128), (a = r.rendering) === null) {
					if (i) c_(r, !1);
					else {
						if (h0 !== 0 || e !== null && e.flags & 128) for (e = t.child; e !== null;) {
							if ((a = cf(e)) !== null) {
								for (t.flags |= 128, c_(r, !1), e = a.updateQueue, t.updateQueue = e, s_(t, e), t.subtreeFlags = 0, e = n, n = t.child; n !== null;) cc(n, e), n = n.sibling;
								return j(sf, sf.current & 1 | 2), V && Tc(t, r.treeForkCount), t.child;
							}
							e = e.sibling;
						}
						r.tail !== null && it() > E0 && (t.flags |= 128, i = !0, c_(r, !1), t.lanes = 4194304);
					}
				} else {
					if (!i) {
						if ((e = cf(a)) !== null) {
							if (t.flags |= 128, i = !0, e = e.updateQueue, t.updateQueue = e, s_(t, e), c_(r, !0), r.tail === null && r.tailMode === "hidden" && !a.alternate && !V) return W(t), null;
						} else 2 * it() - r.renderingStartTime > E0 && n !== 536870912 && (t.flags |= 128, i = !0, c_(r, !1), t.lanes = 4194304);
					}
					r.isBackwards ? (a.sibling = t.child, t.child = a) : ((e = r.last) === null ? t.child = a : e.sibling = a, r.last = a);
				}
				return r.tail === null ? (W(t), null) : (e = r.tail, r.rendering = e, r.tail = e.sibling, r.renderingStartTime = it(), e.sibling = null, n = sf.current, j(sf, i ? n & 1 | 2 : n & 1), V && Tc(t, r.treeForkCount), e);
			case 22:
			case 23: return of(t), Td(), r = t.memoizedState !== null, e === null ? r && (t.flags |= 8192) : e.memoizedState !== null !== r && (t.flags |= 8192), r ? n & 536870912 && !(t.flags & 128) && (W(t), t.subtreeFlags & 6 && (t.flags |= 8192)) : W(t), (n = t.updateQueue) !== null && s_(t, n.retryQueue), n = null, e !== null && e.memoizedState !== null && e.memoizedState.cachePool !== null && (n = e.memoizedState.cachePool.pool), r = null, t.memoizedState !== null && t.memoizedState.cachePool !== null && (r = t.memoizedState.cachePool.pool), r !== n && (t.flags |= 2048), e !== null && A(mu), null;
			case 24: return n = null, e !== null && (n = e.memoizedState.cache), t.memoizedState.cache !== n && (t.flags |= 2048), vl(ru), W(t), null;
			case 25:
			case 30: return null;
		}
		throw Error(s(156, t.tag));
	}
	function u_(e, t) {
		switch (tl(t), t.tag) {
			case 1: return (e = t.flags) & 65536 ? (t.flags = e & -65537 | 128, t) : null;
			case 3: return vl(ru), ge(), (e = t.flags) & 65536 && !(e & 128) ? (t.flags = e & -65537 | 128, t) : null;
			case 26:
			case 27:
			case 5: return ve(t), null;
			case 31:
				if (t.memoizedState !== null) {
					if (of(t), t.alternate === null) throw Error(s(340));
					dl();
				}
				return (e = t.flags) & 65536 ? (t.flags = e & -65537 | 128, t) : null;
			case 13:
				if (of(t), (e = t.memoizedState) !== null && e.dehydrated !== null) {
					if (t.alternate === null) throw Error(s(340));
					dl();
				}
				return (e = t.flags) & 65536 ? (t.flags = e & -65537 | 128, t) : null;
			case 19: return A(sf), null;
			case 4: return ge(), null;
			case 10: return vl(t.type), null;
			case 22:
			case 23: return of(t), Td(), e !== null && A(mu), (e = t.flags) & 65536 ? (t.flags = e & -65537 | 128, t) : null;
			case 24: return vl(ru), null;
			default: return null;
		}
	}
	function d_(e, t) {
		switch (tl(t), t.tag) {
			case 3:
				vl(ru), ge();
				break;
			case 26:
			case 27:
			case 5:
				ve(t);
				break;
			case 4:
				ge();
				break;
			case 31:
				t.memoizedState !== null && of(t);
				break;
			case 13:
				of(t);
				break;
			case 19:
				A(sf);
				break;
			case 10:
				vl(t.type);
				break;
			case 22:
			case 23:
				of(t), Td(), e !== null && A(mu);
				break;
			case 24: vl(ru);
		}
	}
	function f_(e, t) {
		try {
			var n = t.updateQueue, r = n === null ? null : n.lastEffect;
			if (r !== null) {
				var i = r.next;
				n = i;
				do {
					if ((n.tag & e) === e) {
						r = void 0;
						var a = n.create, o = n.inst;
						r = a(), o.destroy = r;
					}
					n = n.next;
				} while (n !== i);
			}
		} catch (e) {
			Z(t, t.return, e);
		}
	}
	function p_(e, t, n) {
		try {
			var r = t.updateQueue, i = r === null ? null : r.lastEffect;
			if (i !== null) {
				var a = i.next;
				r = a;
				do {
					if ((r.tag & e) === e) {
						var o = r.inst, s = o.destroy;
						if (s !== void 0) {
							o.destroy = void 0, i = t;
							var c = n, l = s;
							try {
								l();
							} catch (e) {
								Z(i, c, e);
							}
						}
					}
					r = r.next;
				} while (r !== a);
			}
		} catch (e) {
			Z(t, t.return, e);
		}
	}
	function m_(e) {
		var t = e.updateQueue;
		if (t !== null) {
			var n = e.stateNode;
			try {
				bd(t, n);
			} catch (t) {
				Z(e, e.return, t);
			}
		}
	}
	function h_(e, t, n) {
		n.props = _h(e.type, e.memoizedProps), n.state = e.memoizedState;
		try {
			n.componentWillUnmount();
		} catch (n) {
			Z(e, t, n);
		}
	}
	function g_(e, t) {
		try {
			var n = e.ref;
			if (n !== null) {
				switch (e.tag) {
					case 26:
					case 27:
					case 5:
						var r = e.stateNode;
						break;
					default: r = e.stateNode;
				}
				typeof n == "function" ? e.refCleanup = n(r) : n.current = r;
			}
		} catch (n) {
			Z(e, t, n);
		}
	}
	function __(e, t) {
		var n = e.ref, r = e.refCleanup;
		if (n !== null) {
			if (typeof r == "function") try {
				r();
			} catch (n) {
				Z(e, t, n);
			} finally {
				e.refCleanup = null, (e = e.alternate) != null && (e.refCleanup = null);
			}
			else if (typeof n == "function") try {
				n(null);
			} catch (n) {
				Z(e, t, n);
			}
			else n.current = null;
		}
	}
	function v_(e) {
		var t = e.type, n = e.memoizedProps, r = e.stateNode;
		try {
			switch (t) {
				case "button":
				case "input":
				case "select":
				case "textarea":
					n.autoFocus && r.focus();
					break;
				case "img": n.src ? r.src = n.src : n.srcSet && (r.srcset = n.srcSet);
			}
		} catch (t) {
			Z(e, e.return, t);
		}
	}
	function y_(e, t, n) {
		try {
			var r = e.stateNode;
			i4(r, e.type, n, t), r[ln] = t;
		} catch (t) {
			Z(e, e.return, t);
		}
	}
	function b_(e) {
		return e.tag === 5 || e.tag === 3 || e.tag === 26 || e.tag === 27 && y4(e.type) || e.tag === 4;
	}
	function x_(e) {
		e: for (;;) {
			for (; e.sibling === null;) {
				if (e.return === null || b_(e.return)) return null;
				e = e.return;
			}
			for (e.sibling.return = e.return, e = e.sibling; e.tag !== 5 && e.tag !== 6 && e.tag !== 18;) {
				if (e.tag === 27 && y4(e.type) || e.flags & 2 || e.child === null || e.tag === 4) continue e;
				e.child.return = e, e = e.child;
			}
			if (!(e.flags & 2)) return e.stateNode;
		}
	}
	function S_(e, t, n) {
		var r = e.tag;
		if (r === 5 || r === 6) e = e.stateNode, t ? (n.nodeType === 9 ? n.body : n.nodeName === "HTML" ? n.ownerDocument.body : n).insertBefore(e, t) : ((t = n.nodeType === 9 ? n.body : n.nodeName === "HTML" ? n.ownerDocument.body : n).appendChild(e), (n = n._reactRootContainer) != null || t.onclick !== null || (t.onclick = z));
		else if (r !== 4 && (r === 27 && y4(e.type) && (n = e.stateNode, t = null), (e = e.child) !== null)) for (S_(e, t, n), e = e.sibling; e !== null;) S_(e, t, n), e = e.sibling;
	}
	function C_(e, t, n) {
		var r = e.tag;
		if (r === 5 || r === 6) e = e.stateNode, t ? n.insertBefore(e, t) : n.appendChild(e);
		else if (r !== 4 && (r === 27 && y4(e.type) && (n = e.stateNode), (e = e.child) !== null)) for (C_(e, t, n), e = e.sibling; e !== null;) C_(e, t, n), e = e.sibling;
	}
	function w_(e) {
		var t = e.stateNode, n = e.memoizedProps;
		try {
			for (var r = e.type, i = t.attributes; i.length;) t.removeAttributeNode(i[0]);
			r4(t, r, n), t[cn] = e, t[ln] = n;
		} catch (t) {
			Z(e, e.return, t);
		}
	}
	var T_ = !1, E_ = !1, e1 = !1, t1 = typeof WeakSet == "function" ? WeakSet : Set, n1 = null;
	function r1(e, t) {
		if (e = e.containerInfo, s4 = v6, e = wo(e), To(e)) {
			if ("selectionStart" in e) var n = {
				start: e.selectionStart,
				end: e.selectionEnd
			};
			else e: {
				n = (n = e.ownerDocument) && n.defaultView || window;
				var r = n.getSelection && n.getSelection();
				if (r && r.rangeCount !== 0) {
					n = r.anchorNode;
					var i = r.anchorOffset, a = r.focusNode;
					r = r.focusOffset;
					try {
						n.nodeType, a.nodeType;
					} catch {
						n = null;
						break e;
					}
					var o = 0, c = -1, l = -1, u = 0, d = 0, f = e, p = null;
					t: for (;;) {
						for (var m; f !== n || i !== 0 && f.nodeType !== 3 || (c = o + i), f !== a || r !== 0 && f.nodeType !== 3 || (l = o + r), f.nodeType === 3 && (o += f.nodeValue.length), (m = f.firstChild) !== null;) p = f, f = m;
						for (;;) {
							if (f === e) break t;
							if (p === n && ++u === i && (c = o), p === a && ++d === r && (l = o), (m = f.nextSibling) !== null) break;
							f = p, p = f.parentNode;
						}
						f = m;
					}
					n = c === -1 || l === -1 ? null : {
						start: c,
						end: l
					};
				} else n = null;
			}
			n ||= {
				start: 0,
				end: 0
			};
		} else n = null;
		for (c4 = {
			focusedElem: e,
			selectionRange: n
		}, v6 = !1, n1 = t; n1 !== null;) if (t = n1, e = t.child, t.subtreeFlags & 1028 && e !== null) e.return = t, n1 = e;
		else for (; n1 !== null;) {
			switch (t = n1, a = t.alternate, e = t.flags, t.tag) {
				case 0:
					if (e & 4 && (e = t.updateQueue, (e = e === null ? null : e.events) !== null)) for (n = 0; n < e.length; n++) i = e[n], i.ref.impl = i.nextImpl;
					break;
				case 11:
				case 15: break;
				case 1:
					if (e & 1024 && a !== null) {
						e = void 0, n = t, i = a.memoizedProps, a = a.memoizedState, r = n.stateNode;
						try {
							var h = _h(n.type, i);
							e = r.getSnapshotBeforeUpdate(h, a), r.__reactInternalSnapshotBeforeUpdate = e;
						} catch (e) {
							Z(n, n.return, e);
						}
					}
					break;
				case 3:
					if (e & 1024) {
						if (e = t.stateNode.containerInfo, (n = e.nodeType) === 9) S4(e);
						else if (n === 1) switch (e.nodeName) {
							case "HEAD":
							case "HTML":
							case "BODY":
								S4(e);
								break;
							default: e.textContent = "";
						}
					}
					break;
				case 5:
				case 26:
				case 27:
				case 6:
				case 4:
				case 17: break;
				default: if (e & 1024) throw Error(s(163));
			}
			if ((e = t.sibling) !== null) {
				e.return = t.return, n1 = e;
				break;
			}
			n1 = t.return;
		}
	}
	function i1(e, t, n) {
		var r = n.flags;
		switch (n.tag) {
			case 0:
			case 11:
			case 15:
				v1(e, n), r & 4 && f_(5, n);
				break;
			case 1:
				if (v1(e, n), r & 4) {
					if (e = n.stateNode, t === null) try {
						e.componentDidMount();
					} catch (e) {
						Z(n, n.return, e);
					}
					else {
						var i = _h(n.type, t.memoizedProps);
						t = t.memoizedState;
						try {
							e.componentDidUpdate(i, t, e.__reactInternalSnapshotBeforeUpdate);
						} catch (e) {
							Z(n, n.return, e);
						}
					}
				}
				r & 64 && m_(n), r & 512 && g_(n, n.return);
				break;
			case 3:
				if (v1(e, n), r & 64 && (e = n.updateQueue) !== null) {
					if (t = null, n.child !== null) switch (n.child.tag) {
						case 27:
						case 5:
						case 1: t = n.child.stateNode;
					}
					try {
						bd(e, t);
					} catch (e) {
						Z(n, n.return, e);
					}
				}
				break;
			case 27: t === null && r & 4 && w_(n);
			case 26:
			case 5:
				v1(e, n), t === null && r & 4 && v_(n), r & 512 && g_(n, n.return);
				break;
			case 12:
				v1(e, n);
				break;
			case 31:
				v1(e, n), r & 4 && l1(e, n);
				break;
			case 13:
				v1(e, n), r & 4 && u1(e, n), r & 64 && (e = n.memoizedState) !== null && (e = e.dehydrated) !== null && (n = yy.bind(null, n), t3(e, n));
				break;
			case 22:
				if (!(r = n.memoizedState !== null || T_)) {
					t = t !== null && t.memoizedState !== null || E_, i = T_;
					var a = E_;
					T_ = r, (E_ = t) && !a ? b1(e, n, !!(n.subtreeFlags & 8772)) : v1(e, n), T_ = i, E_ = a;
				}
				break;
			case 30: break;
			default: v1(e, n);
		}
	}
	function a1(e) {
		var t = e.alternate;
		t !== null && (e.alternate = null, a1(t)), e.child = null, e.deletions = null, e.sibling = null, e.tag === 5 && (t = e.stateNode) !== null && gn(t), e.stateNode = null, e.return = null, e.dependencies = null, e.memoizedProps = null, e.memoizedState = null, e.pendingProps = null, e.stateNode = null, e.updateQueue = null;
	}
	var G = null, o1 = !1;
	function s1(e, t, n) {
		for (n = n.child; n !== null;) c1(e, t, n), n = n.sibling;
	}
	function c1(e, t, n) {
		if (N && typeof N.onCommitFiberUnmount == "function") try {
			N.onCommitFiberUnmount(ft, n);
		} catch {}
		switch (n.tag) {
			case 26:
				E_ || __(n, t), s1(e, t, n), n.memoizedState ? n.memoizedState.count-- : n.stateNode && (n = n.stateNode).parentNode.removeChild(n);
				break;
			case 27:
				E_ || __(n, t);
				var r = G, i = o1;
				y4(n.type) && (G = n.stateNode, o1 = !1), s1(e, t, n), s3(n.stateNode), G = r, o1 = i;
				break;
			case 5: E_ || __(n, t);
			case 6:
				if (r = G, i = o1, G = null, s1(e, t, n), G = r, o1 = i, G !== null) {
					if (o1) try {
						(G.nodeType === 9 ? G.body : G.nodeName === "HTML" ? G.ownerDocument.body : G).removeChild(n.stateNode);
					} catch (e) {
						Z(n, t, e);
					}
					else try {
						G.removeChild(n.stateNode);
					} catch (e) {
						Z(n, t, e);
					}
				}
				break;
			case 18:
				G !== null && (o1 ? (e = G, b4(e.nodeType === 9 ? e.body : e.nodeName === "HTML" ? e.ownerDocument.body : e, n.stateNode), _b(e)) : b4(G, n.stateNode));
				break;
			case 4:
				r = G, i = o1, G = n.stateNode.containerInfo, o1 = !0, s1(e, t, n), G = r, o1 = i;
				break;
			case 0:
			case 11:
			case 14:
			case 15:
				p_(2, n, t), E_ || p_(4, n, t), s1(e, t, n);
				break;
			case 1:
				E_ || (__(n, t), typeof (r = n.stateNode).componentWillUnmount == "function" && h_(n, t, r)), s1(e, t, n);
				break;
			case 21:
				s1(e, t, n);
				break;
			case 22:
				E_ = (r = E_) || n.memoizedState !== null, s1(e, t, n), E_ = r;
				break;
			default: s1(e, t, n);
		}
	}
	function l1(e, t) {
		if (t.memoizedState === null && (e = t.alternate) !== null && (e = e.memoizedState) !== null) {
			e = e.dehydrated;
			try {
				_b(e);
			} catch (e) {
				Z(t, t.return, e);
			}
		}
	}
	function u1(e, t) {
		if (t.memoizedState === null && (e = t.alternate) !== null && (e = e.memoizedState) !== null && (e = e.dehydrated) !== null) try {
			_b(e);
		} catch (e) {
			Z(t, t.return, e);
		}
	}
	function d1(e) {
		switch (e.tag) {
			case 31:
			case 13:
			case 19:
				var t = e.stateNode;
				return t === null && (t = e.stateNode = new t1()), t;
			case 22: return e = e.stateNode, (t = e._retryCache) === null && (t = e._retryCache = new t1()), t;
			default: throw Error(s(435, e.tag));
		}
	}
	function f1(e, t) {
		var n = d1(e);
		t.forEach(function(t) {
			if (!n.has(t)) {
				n.add(t);
				var r = by.bind(null, e, t);
				t.then(r, r);
			}
		});
	}
	function p1(e, t) {
		var n = t.deletions;
		if (n !== null) for (var r = 0; r < n.length; r++) {
			var i = n[r], a = e, o = t, c = o;
			e: for (; c !== null;) {
				switch (c.tag) {
					case 27:
						if (y4(c.type)) {
							G = c.stateNode, o1 = !1;
							break e;
						}
						break;
					case 5:
						G = c.stateNode, o1 = !1;
						break e;
					case 3:
					case 4:
						G = c.stateNode.containerInfo, o1 = !0;
						break e;
				}
				c = c.return;
			}
			if (G === null) throw Error(s(160));
			c1(a, o, i), G = null, o1 = !1, (a = i.alternate) !== null && (a.return = null), i.return = null;
		}
		if (t.subtreeFlags & 13886) for (t = t.child; t !== null;) h1(t, e), t = t.sibling;
	}
	var m1 = null;
	function h1(e, t) {
		var n = e.alternate, r = e.flags;
		switch (e.tag) {
			case 0:
			case 11:
			case 14:
			case 15:
				p1(t, e), g1(e), r & 4 && (p_(3, e, e.return), f_(3, e), p_(5, e, e.return));
				break;
			case 1:
				p1(t, e), g1(e), r & 512 && (E_ || n === null || __(n, n.return)), r & 64 && T_ && (e = e.updateQueue) !== null && (r = e.callbacks) !== null && (n = e.shared.hiddenCallbacks, e.shared.hiddenCallbacks = n === null ? r : n.concat(r));
				break;
			case 26:
				var i = m1;
				if (p1(t, e), g1(e), r & 512 && (E_ || n === null || __(n, n.return)), r & 4) {
					var a = n === null ? null : n.memoizedState;
					if (r = e.memoizedState, n === null) {
						if (r === null) {
							if (e.stateNode === null) {
								e: {
									r = e.type, n = e.memoizedProps, i = i.ownerDocument || i;
									t: switch (r) {
										case "title":
											(!(a = i.getElementsByTagName("title")[0]) || a[hn] || a[cn] || a.namespaceURI === "http://www.w3.org/2000/svg" || a.hasAttribute("itemprop")) && (a = i.createElement(r), i.head.insertBefore(a, i.querySelector("head > title"))), r4(a, r, n), a[cn] = e, I(a), r = a;
											break e;
										case "link":
											var o = E3("link", "href", i).get(r + (n.href || ""));
											if (o) {
												for (var c = 0; c < o.length; c++) if ((a = o[c]).getAttribute("href") === (n.href == null || n.href === "" ? null : n.href) && a.getAttribute("rel") === (n.rel == null ? null : n.rel) && a.getAttribute("title") === (n.title == null ? null : n.title) && a.getAttribute("crossorigin") === (n.crossOrigin == null ? null : n.crossOrigin)) {
													o.splice(c, 1);
													break t;
												}
											}
											a = i.createElement(r), r4(a, r, n), i.head.appendChild(a);
											break;
										case "meta":
											if (o = E3("meta", "content", i).get(r + (n.content || ""))) {
												for (c = 0; c < o.length; c++) if ((a = o[c]).getAttribute("content") === (n.content == null ? null : "" + n.content) && a.getAttribute("name") === (n.name == null ? null : n.name) && a.getAttribute("property") === (n.property == null ? null : n.property) && a.getAttribute("http-equiv") === (n.httpEquiv == null ? null : n.httpEquiv) && a.getAttribute("charset") === (n.charSet == null ? null : n.charSet)) {
													o.splice(c, 1);
													break t;
												}
											}
											a = i.createElement(r), r4(a, r, n), i.head.appendChild(a);
											break;
										default: throw Error(s(468, r));
									}
									a[cn] = e, I(a), r = a;
								}
								e.stateNode = r;
							} else e6(i, e.type, e.stateNode);
						} else e.stateNode = x3(i, r, e.memoizedProps);
					} else a === r ? r === null && e.stateNode !== null && y_(e, e.memoizedProps, n.memoizedProps) : (a === null ? n.stateNode !== null && (n = n.stateNode).parentNode.removeChild(n) : a.count--, r === null ? e6(i, e.type, e.stateNode) : x3(i, r, e.memoizedProps));
				}
				break;
			case 27:
				p1(t, e), g1(e), r & 512 && (E_ || n === null || __(n, n.return)), n !== null && r & 4 && y_(e, e.memoizedProps, n.memoizedProps);
				break;
			case 5:
				if (p1(t, e), g1(e), r & 512 && (E_ || n === null || __(n, n.return)), e.flags & 32) {
					i = e.stateNode;
					try {
						_r(i, "");
					} catch (t) {
						Z(e, e.return, t);
					}
				}
				r & 4 && e.stateNode != null && (i = e.memoizedProps, y_(e, i, n === null ? i : n.memoizedProps)), r & 1024 && (e1 = !0);
				break;
			case 6:
				if (p1(t, e), g1(e), r & 4) {
					if (e.stateNode === null) throw Error(s(162));
					r = e.memoizedProps, n = e.stateNode;
					try {
						n.nodeValue = r;
					} catch (t) {
						Z(e, e.return, t);
					}
				}
				break;
			case 3:
				if (T3 = null, i = m1, m1 = u3(t.containerInfo), p1(t, e), m1 = i, g1(e), r & 4 && n !== null && n.memoizedState.isDehydrated) try {
					_b(t.containerInfo);
				} catch (t) {
					Z(e, e.return, t);
				}
				e1 && (e1 = !1, _1(e));
				break;
			case 4:
				r = m1, m1 = u3(e.stateNode.containerInfo), p1(t, e), g1(e), m1 = r;
				break;
			case 12:
				p1(t, e), g1(e);
				break;
			case 31:
				p1(t, e), g1(e), r & 4 && (r = e.updateQueue) !== null && (e.updateQueue = null, f1(e, r));
				break;
			case 13:
				p1(t, e), g1(e), e.child.flags & 8192 && e.memoizedState !== null != (n !== null && n.memoizedState !== null) && (w0 = it()), r & 4 && (r = e.updateQueue) !== null && (e.updateQueue = null, f1(e, r));
				break;
			case 22:
				i = e.memoizedState !== null;
				var l = n !== null && n.memoizedState !== null, u = T_, d = E_;
				if (T_ = u || i, E_ = d || l, p1(t, e), E_ = d, T_ = u, g1(e), r & 8192) e: for (t = e.stateNode, t._visibility = i ? t._visibility & -2 : t._visibility | 1, i && (n === null || l || T_ || E_ || y1(e)), n = null, t = e;;) {
					if (t.tag === 5 || t.tag === 26) {
						if (n === null) {
							l = n = t;
							try {
								if (a = l.stateNode, i) typeof (o = a.style).setProperty == "function" ? o.setProperty("display", "none", "important") : o.display = "none";
								else {
									c = l.stateNode;
									var f = l.memoizedProps.style, p = f != null && f.hasOwnProperty("display") ? f.display : null;
									c.style.display = p == null || typeof p == "boolean" ? "" : ("" + p).trim();
								}
							} catch (e) {
								Z(l, l.return, e);
							}
						}
					} else if (t.tag === 6) {
						if (n === null) {
							l = t;
							try {
								l.stateNode.nodeValue = i ? "" : l.memoizedProps;
							} catch (e) {
								Z(l, l.return, e);
							}
						}
					} else if (t.tag === 18) {
						if (n === null) {
							l = t;
							try {
								var m = l.stateNode;
								i ? x4(m, !0) : x4(l.stateNode, !1);
							} catch (e) {
								Z(l, l.return, e);
							}
						}
					} else if ((t.tag !== 22 && t.tag !== 23 || t.memoizedState === null || t === e) && t.child !== null) {
						t.child.return = t, t = t.child;
						continue;
					}
					if (t === e) break;
					for (; t.sibling === null;) {
						if (t.return === null || t.return === e) break e;
						n === t && (n = null), t = t.return;
					}
					n === t && (n = null), t.sibling.return = t.return, t = t.sibling;
				}
				r & 4 && (r = e.updateQueue) !== null && (n = r.retryQueue) !== null && (r.retryQueue = null, f1(e, n));
				break;
			case 19:
				p1(t, e), g1(e), r & 4 && (r = e.updateQueue) !== null && (e.updateQueue = null, f1(e, r));
				break;
			case 30:
			case 21: break;
			default: p1(t, e), g1(e);
		}
	}
	function g1(e) {
		var t = e.flags;
		if (t & 2) {
			try {
				for (var n, r = e.return; r !== null;) {
					if (b_(r)) {
						n = r;
						break;
					}
					r = r.return;
				}
				if (n == null) throw Error(s(160));
				switch (n.tag) {
					case 27:
						var i = n.stateNode;
						C_(e, x_(e), i);
						break;
					case 5:
						var a = n.stateNode;
						n.flags & 32 && (_r(a, ""), n.flags &= -33), C_(e, x_(e), a);
						break;
					case 3:
					case 4:
						var o = n.stateNode.containerInfo;
						S_(e, x_(e), o);
						break;
					default: throw Error(s(161));
				}
			} catch (t) {
				Z(e, e.return, t);
			}
			e.flags &= -3;
		}
		t & 4096 && (e.flags &= -4097);
	}
	function _1(e) {
		if (e.subtreeFlags & 1024) for (e = e.child; e !== null;) {
			var t = e;
			_1(t), t.tag === 5 && t.flags & 1024 && t.stateNode.reset(), e = e.sibling;
		}
	}
	function v1(e, t) {
		if (t.subtreeFlags & 8772) for (t = t.child; t !== null;) i1(e, t.alternate, t), t = t.sibling;
	}
	function y1(e) {
		for (e = e.child; e !== null;) {
			var t = e;
			switch (t.tag) {
				case 0:
				case 11:
				case 14:
				case 15:
					p_(4, t, t.return), y1(t);
					break;
				case 1:
					__(t, t.return);
					var n = t.stateNode;
					typeof n.componentWillUnmount == "function" && h_(t, t.return, n), y1(t);
					break;
				case 27: s3(t.stateNode);
				case 26:
				case 5:
					__(t, t.return), y1(t);
					break;
				case 22:
					t.memoizedState === null && y1(t);
					break;
				default: y1(t);
			}
			e = e.sibling;
		}
	}
	function b1(e, t, n) {
		for (n &&= !!(t.subtreeFlags & 8772), t = t.child; t !== null;) {
			var r = t.alternate, i = e, a = t, o = a.flags;
			switch (a.tag) {
				case 0:
				case 11:
				case 15:
					b1(i, a, n), f_(4, a);
					break;
				case 1:
					if (b1(i, a, n), r = a, typeof (i = r.stateNode).componentDidMount == "function") try {
						i.componentDidMount();
					} catch (e) {
						Z(r, r.return, e);
					}
					if (r = a, (i = r.updateQueue) !== null) {
						var s = r.stateNode;
						try {
							var c = i.shared.hiddenCallbacks;
							if (c !== null) for (i.shared.hiddenCallbacks = null, i = 0; i < c.length; i++) yd(c[i], s);
						} catch (e) {
							Z(r, r.return, e);
						}
					}
					n && o & 64 && m_(a), g_(a, a.return);
					break;
				case 27: w_(a);
				case 26:
				case 5:
					b1(i, a, n), n && r === null && o & 4 && v_(a), g_(a, a.return);
					break;
				case 12:
					b1(i, a, n);
					break;
				case 31:
					b1(i, a, n), n && o & 4 && l1(i, a);
					break;
				case 13:
					b1(i, a, n), n && o & 4 && u1(i, a);
					break;
				case 22:
					a.memoizedState === null && b1(i, a, n), g_(a, a.return);
					break;
				case 30: break;
				default: b1(i, a, n);
			}
			t = t.sibling;
		}
	}
	function x1(e, t) {
		var n = null;
		e !== null && e.memoizedState !== null && e.memoizedState.cachePool !== null && (n = e.memoizedState.cachePool.pool), e = null, t.memoizedState !== null && t.memoizedState.cachePool !== null && (e = t.memoizedState.cachePool.pool), e !== n && (e != null && e.refCount++, n != null && au(n));
	}
	function S1(e, t) {
		e = null, t.alternate !== null && (e = t.alternate.memoizedState.cache), (t = t.memoizedState.cache) !== e && (t.refCount++, e != null && au(e));
	}
	function C1(e, t, n, r) {
		if (t.subtreeFlags & 10256) for (t = t.child; t !== null;) w1(e, t, n, r), t = t.sibling;
	}
	function w1(e, t, n, r) {
		var i = t.flags;
		switch (t.tag) {
			case 0:
			case 11:
			case 15:
				C1(e, t, n, r), i & 2048 && f_(9, t);
				break;
			case 1:
				C1(e, t, n, r);
				break;
			case 3:
				C1(e, t, n, r), i & 2048 && (e = null, t.alternate !== null && (e = t.alternate.memoizedState.cache), (t = t.memoizedState.cache) !== e && (t.refCount++, e != null && au(e)));
				break;
			case 12:
				if (i & 2048) {
					C1(e, t, n, r), e = t.stateNode;
					try {
						var a = t.memoizedProps, o = a.id, s = a.onPostCommit;
						typeof s == "function" && s(o, t.alternate === null ? "mount" : "update", e.passiveEffectDuration, -0);
					} catch (e) {
						Z(t, t.return, e);
					}
				} else C1(e, t, n, r);
				break;
			case 31:
			case 13:
				C1(e, t, n, r);
				break;
			case 23: break;
			case 22:
				a = t.stateNode, o = t.alternate, t.memoizedState === null ? a._visibility & 2 ? C1(e, t, n, r) : (a._visibility |= 2, T1(e, t, n, r, !!(t.subtreeFlags & 10256) || !1)) : a._visibility & 2 ? C1(e, t, n, r) : E1(e, t), i & 2048 && x1(o, t);
				break;
			case 24:
				C1(e, t, n, r), i & 2048 && S1(t.alternate, t);
				break;
			default: C1(e, t, n, r);
		}
	}
	function T1(e, t, n, r, i) {
		for (i &&= !!(t.subtreeFlags & 10256) || !1, t = t.child; t !== null;) {
			var a = e, o = t, s = n, c = r, l = o.flags;
			switch (o.tag) {
				case 0:
				case 11:
				case 15:
					T1(a, o, s, c, i), f_(8, o);
					break;
				case 23: break;
				case 22:
					var u = o.stateNode;
					o.memoizedState === null ? (u._visibility |= 2, T1(a, o, s, c, i)) : u._visibility & 2 ? T1(a, o, s, c, i) : E1(a, o), i && l & 2048 && x1(o.alternate, o);
					break;
				case 24:
					T1(a, o, s, c, i), i && l & 2048 && S1(o.alternate, o);
					break;
				default: T1(a, o, s, c, i);
			}
			t = t.sibling;
		}
	}
	function E1(e, t) {
		if (t.subtreeFlags & 10256) for (t = t.child; t !== null;) {
			var n = e, r = t, i = r.flags;
			switch (r.tag) {
				case 22:
					E1(n, r), i & 2048 && x1(r.alternate, r);
					break;
				case 24:
					E1(n, r), i & 2048 && S1(r.alternate, r);
					break;
				default: E1(n, r);
			}
			t = t.sibling;
		}
	}
	var e0 = 8192;
	function t0(e, t, n) {
		if (e.subtreeFlags & e0) for (e = e.child; e !== null;) n0(e, t, n), e = e.sibling;
	}
	function n0(e, t, n) {
		switch (e.tag) {
			case 26:
				t0(e, t, n), e.flags & e0 && e.memoizedState !== null && r6(n, m1, e.memoizedState, e.memoizedProps);
				break;
			case 5:
				t0(e, t, n);
				break;
			case 3:
			case 4:
				var r = m1;
				m1 = u3(e.stateNode.containerInfo), t0(e, t, n), m1 = r;
				break;
			case 22:
				e.memoizedState === null && ((r = e.alternate) !== null && r.memoizedState !== null ? (r = e0, e0 = 16777216, t0(e, t, n), e0 = r) : t0(e, t, n));
				break;
			default: t0(e, t, n);
		}
	}
	function r0(e) {
		var t = e.alternate;
		if (t !== null && (e = t.child) !== null) {
			t.child = null;
			do
				t = e.sibling, e.sibling = null, e = t;
			while (e !== null);
		}
	}
	function i0(e) {
		var t = e.deletions;
		if (e.flags & 16) {
			if (t !== null) for (var n = 0; n < t.length; n++) {
				var r = t[n];
				n1 = r, s0(r, e);
			}
			r0(e);
		}
		if (e.subtreeFlags & 10256) for (e = e.child; e !== null;) a0(e), e = e.sibling;
	}
	function a0(e) {
		switch (e.tag) {
			case 0:
			case 11:
			case 15:
				i0(e), e.flags & 2048 && p_(9, e, e.return);
				break;
			case 3:
			case 12:
				i0(e);
				break;
			case 22:
				var t = e.stateNode;
				e.memoizedState !== null && t._visibility & 2 && (e.return === null || e.return.tag !== 13) ? (t._visibility &= -3, o0(e)) : i0(e);
				break;
			default: i0(e);
		}
	}
	function o0(e) {
		var t = e.deletions;
		if (e.flags & 16) {
			if (t !== null) for (var n = 0; n < t.length; n++) {
				var r = t[n];
				n1 = r, s0(r, e);
			}
			r0(e);
		}
		for (e = e.child; e !== null;) {
			switch ((t = e).tag) {
				case 0:
				case 11:
				case 15:
					p_(8, t, t.return), o0(t);
					break;
				case 22:
					(n = t.stateNode)._visibility & 2 && (n._visibility &= -3, o0(t));
					break;
				default: o0(t);
			}
			e = e.sibling;
		}
	}
	function s0(e, t) {
		for (; n1 !== null;) {
			var n = n1;
			switch (n.tag) {
				case 0:
				case 11:
				case 15:
					p_(8, n, t);
					break;
				case 23:
				case 22:
					if (n.memoizedState !== null && n.memoizedState.cachePool !== null) {
						var r = n.memoizedState.cachePool.pool;
						r != null && r.refCount++;
					}
					break;
				case 24: au(n.memoizedState.cache);
			}
			if ((r = n.child) !== null) r.return = n, n1 = r;
			else for (n = e; n1 !== null;) {
				r = n1;
				var i = r.sibling, a = r.return;
				if (a1(r), r === n) {
					n1 = null;
					break;
				}
				if (i !== null) {
					i.return = a, n1 = i;
					break;
				}
				n1 = a;
			}
		}
	}
	var c0 = {
		getCacheForType: function(e) {
			var t = wl(ru), n = t.data.get(e);
			return n === void 0 && (n = e(), t.data.set(e, n)), n;
		},
		cacheSignal: function() {
			return wl(ru).controller.signal;
		}
	}, l0 = typeof WeakMap == "function" ? WeakMap : Map, K = 0, q = null, J = null, Y = 0, X = 0, u0 = null, d0 = !1, f0 = !1, p0 = !1, m0 = 0, h0 = 0, g0 = 0, _0 = 0, v0 = 0, y0 = 0, b0 = 0, x0 = null, S0 = null, C0 = !1, w0 = 0, T0 = 0, E0 = 1e400, ev = null, tv = null, nv = 0, rv = null, iv = null, av = 0, ov = 0, sv = null, cv = null, lv = 0, uv = null;
	function dv() {
		return K & 2 && Y !== 0 ? Y & -Y : D.T === null ? an() : s2();
	}
	function fv() {
		if (y0 === 0) {
			if (!(Y & 536870912) || V) {
				var e = _t;
				!((_t <<= 1) & 3932160) && (_t = 262144), y0 = e;
			} else y0 = 536870912;
		}
		return (e = Ed.current) !== null && (e.flags |= 32), y0;
	}
	function pv(e, t, n) {
		(e === q && (X === 2 || X === 9) || e.cancelPendingCommit !== null) && (bv(e, 0), _v(e, Y, y0, !1)), wt(e, n), K & 2 && e === q || (e === q && (!(K & 2) && (_0 |= n), h0 === 4 && _v(e, Y, y0, !1)), e2(e));
	}
	function mv(e, t, n) {
		if (K & 6) throw Error(s(327));
		var r = !n && !(t & 127) && (t & e.expiredLanes) === 0 || xt(e, t), i = r ? ty(e, t) : Ev(e, t, !0), a = r;
		do {
			if (i === 0) {
				f0 && !r && _v(e, t, 0, !1);
				break;
			}
			if (n = e.current.alternate, a && !gv(n)) i = Ev(e, t, !1), a = !1;
			else {
				if (i === 2) {
					if (a = t, e.errorRecoveryDisabledLanes & a) var o = 0;
					else o = e.pendingLanes & -536870913, o = o === 0 ? o & 536870912 ? 536870912 : 0 : o;
					if (o !== 0) {
						t = o;
						e: {
							var c = e;
							i = x0;
							var l = c.current.memoizedState.isDehydrated;
							if (l && (bv(c, o).flags |= 256), (o = Ev(c, o, !1)) !== 2) {
								if (p0 && !l) {
									c.errorRecoveryDisabledLanes |= a, _0 |= a, i = 4;
									break e;
								}
								a = S0, S0 = i, a !== null && (S0 === null ? S0 = a : S0.push.apply(S0, a));
							}
							i = o;
						}
						if (a = !1, i !== 2) continue;
					}
				}
				if (i === 1) {
					bv(e, 0), _v(e, t, 0, !0);
					break;
				}
				e: {
					switch (r = e, a = i) {
						case 0:
						case 1: throw Error(s(345));
						case 4: if ((t & 4194048) !== t) break;
						case 6:
							_v(r, t, y0, !d0);
							break e;
						case 2:
							S0 = null;
							break;
						case 3:
						case 5: break;
						default: throw Error(s(329));
					}
					if ((t & 62914560) === t && (i = w0 + 300 - it(), 10 < i)) {
						if (_v(r, t, y0, !d0), bt(r, 0, !0) !== 0) break e;
						av = t, r.timeoutHandle = m4(hv.bind(null, r, n, S0, ev, C0, t, y0, _0, b0, d0, a, "Throttled", -0, 0), i);
						break e;
					}
					hv(r, n, S0, ev, C0, t, y0, _0, b0, d0, a, null, -0, 0);
				}
				break;
			}
		} while (1);
		e2(e);
	}
	function hv(e, t, n, r, i, a, o, s, c, l, u, d, f, p) {
		if (e.timeoutHandle = -1, (d = t.subtreeFlags) & 8192 || (d & 16785408) == 16785408) {
			d = {
				stylesheets: null,
				count: 0,
				imgCount: 0,
				imgBytes: 0,
				suspenseyImages: [],
				waitingForImages: !0,
				waitingForViewTransition: !1,
				unsuspend: z
			}, n0(t, a, d);
			var m = (a & 62914560) === a ? w0 - it() : (a & 4194048) === a ? T0 - it() : 0;
			if ((m = a6(d, m)) !== null) {
				av = a, e.cancelPendingCommit = m(cy.bind(null, e, t, a, n, r, i, o, s, c, u, d, null, f, p)), _v(e, a, o, !l);
				return;
			}
		}
		cy(e, t, a, n, r, i, o, s, c);
	}
	function gv(e) {
		for (var t = e;;) {
			var n = t.tag;
			if ((n === 0 || n === 11 || n === 15) && t.flags & 16384 && (n = t.updateQueue) !== null && (n = n.stores) !== null) for (var r = 0; r < n.length; r++) {
				var i = n[r], a = i.getSnapshot;
				i = i.value;
				try {
					if (!yo(a(), i)) return !1;
				} catch {
					return !1;
				}
			}
			if (n = t.child, t.subtreeFlags & 16384 && n !== null) n.return = t, t = n;
			else {
				if (t === e) break;
				for (; t.sibling === null;) {
					if (t.return === null || t.return === e) return !0;
					t = t.return;
				}
				t.sibling.return = t.return, t = t.sibling;
			}
		}
		return !0;
	}
	function _v(e, t, n, r) {
		t &= ~v0, t &= ~_0, e.suspendedLanes |= t, e.pingedLanes &= ~t, r && (e.warmLanes |= t), r = e.expirationTimes;
		for (var i = t; 0 < i;) {
			var a = 31 - mt(i), o = 1 << a;
			r[a] = -1, i &= ~o;
		}
		n !== 0 && Et(e, n, t);
	}
	function vv() {
		return K & 6 ? !0 : (t2(0, !1), !1);
	}
	function yv() {
		if (J !== null) {
			if (X === 0) var e = J.return;
			else e = J, gl = hl = null, Ef(e), td = null, nd = 0, e = J;
			for (; e !== null;) d_(e.alternate, e), e = e.return;
			J = null;
		}
	}
	function bv(e, t) {
		var n = e.timeoutHandle;
		n !== -1 && (e.timeoutHandle = -1, h4(n)), (n = e.cancelPendingCommit) !== null && (e.cancelPendingCommit = null, n()), av = 0, yv(), q = e, J = n = sc(e.current, null), Y = t, X = 0, u0 = null, d0 = !1, f0 = xt(e, t), p0 = !1, b0 = y0 = v0 = _0 = g0 = h0 = 0, S0 = x0 = null, C0 = !1, t & 8 && (t |= t & 32);
		var r = e.entangledLanes;
		if (r !== 0) for (e = e.entanglements, r &= t; 0 < r;) {
			var i = 31 - mt(r), a = 1 << i;
			t |= e[i], r &= ~a;
		}
		return m0 = t, ws(), n;
	}
	function xv(e, t) {
		H = null, D.H = lh, t === vu || t === bu ? (t = Eu(), X = 3) : t === yu ? (t = Eu(), X = 4) : X = t === eg ? 8 : typeof t == "object" && t && typeof t.then == "function" ? 6 : 1, u0 = t, J === null && (h0 = 1, xh(e, hc(t, e.current)));
	}
	function Sv() {
		var e = Ed.current;
		return e === null ? !0 : (Y & 4194048) === Y ? ef === null : (Y & 62914560) === Y || Y & 536870912 ? e === ef : !1;
	}
	function Cv() {
		var e = D.H;
		return D.H = lh, e === null ? lh : e;
	}
	function wv() {
		var e = D.A;
		return D.A = c0, e;
	}
	function Tv() {
		h0 = 4, d0 || (Y & 4194048) !== Y && Ed.current !== null || (f0 = !0), !(g0 & 0x7ffffff) && !(_0 & 0x7ffffff) || q === null || _v(q, Y, y0, !1);
	}
	function Ev(e, t, n) {
		var r = K;
		K |= 2;
		var i = Cv(), a = wv();
		(q !== e || Y !== t) && (ev = null, bv(e, t)), t = !1;
		var o = h0;
		e: do
			try {
				if (X !== 0 && J !== null) {
					var s = J, c = u0;
					switch (X) {
						case 8:
							yv(), o = 6;
							break e;
						case 3:
						case 2:
						case 9:
						case 6:
							Ed.current === null && (t = !0);
							var l = X;
							if (X = 0, u0 = null, ay(e, s, c, l), n && f0) {
								o = 0;
								break e;
							}
							break;
						default: l = X, X = 0, u0 = null, ay(e, s, c, l);
					}
				}
				ey(), o = h0;
				break;
			} catch (t) {
				xv(e, t);
			}
		while (1);
		return t && e.shellSuspendCounter++, gl = hl = null, K = r, D.H = i, D.A = a, J === null && (q = null, Y = 0, ws()), o;
	}
	function ey() {
		for (; J !== null;) ry(J);
	}
	function ty(e, t) {
		var n = K;
		K |= 2;
		var r = Cv(), i = wv();
		q !== e || Y !== t ? (ev = null, E0 = it() + 500, bv(e, t)) : f0 = xt(e, t);
		e: do
			try {
				if (X !== 0 && J !== null) {
					t = J;
					var a = u0;
					t: switch (X) {
						case 1:
							X = 0, u0 = null, ay(e, t, a, 1);
							break;
						case 2:
						case 9:
							if (Su(a)) {
								X = 0, u0 = null, iy(t);
								break;
							}
							t = function() {
								X !== 2 && X !== 9 || q !== e || (X = 7), e2(e);
							}, a.then(t, t);
							break e;
						case 3:
							X = 7;
							break e;
						case 4:
							X = 5;
							break e;
						case 7:
							Su(a) ? (X = 0, u0 = null, iy(t)) : (X = 0, u0 = null, ay(e, t, a, 7));
							break;
						case 5:
							var o = null;
							switch (J.tag) {
								case 26: o = J.memoizedState;
								case 5:
								case 27:
									var c = J;
									if (o ? n6(o) : c.stateNode.complete) {
										X = 0, u0 = null;
										var l = c.sibling;
										if (l !== null) J = l;
										else {
											var u = c.return;
											u === null ? J = null : (J = u, oy(u));
										}
										break t;
									}
							}
							X = 0, u0 = null, ay(e, t, a, 5);
							break;
						case 6:
							X = 0, u0 = null, ay(e, t, a, 6);
							break;
						case 8:
							yv(), h0 = 6;
							break e;
						default: throw Error(s(462));
					}
				}
				ny();
				break;
			} catch (t) {
				xv(e, t);
			}
		while (1);
		return gl = hl = null, D.H = r, D.A = i, K = n, J === null ? (q = null, Y = 0, ws(), h0) : 0;
	}
	function ny() {
		for (; J !== null && !nt();) ry(J);
	}
	function ry(e) {
		var t = r_(e.alternate, e, m0);
		e.memoizedProps = e.pendingProps, t === null ? oy(e) : J = t;
	}
	function iy(e) {
		var t = e, n = t.alternate;
		switch (t.tag) {
			case 15:
			case 0:
				t = mg(n, t, t.pendingProps, t.type, void 0, Y);
				break;
			case 11:
				t = mg(n, t, t.pendingProps, t.type.render, t.ref, Y);
				break;
			case 5: Ef(t);
			default: d_(n, t), t = J = cc(t, m0), t = r_(n, t, m0);
		}
		e.memoizedProps = e.pendingProps, t === null ? oy(e) : J = t;
	}
	function ay(e, t, n, r) {
		gl = hl = null, Ef(t), td = null, nd = 0;
		var i = t.return;
		try {
			if (Eh(e, i, t, n, Y)) {
				h0 = 1, xh(e, hc(n, e.current)), J = null;
				return;
			}
		} catch (t) {
			if (i !== null) throw J = i, t;
			h0 = 1, xh(e, hc(n, e.current)), J = null;
			return;
		}
		t.flags & 32768 ? (V || r === 1 ? e = !0 : f0 || Y & 536870912 ? e = !1 : (d0 = e = !0, (r === 2 || r === 9 || r === 3 || r === 6) && (r = Ed.current) !== null && r.tag === 13 && (r.flags |= 16384)), sy(t, e)) : oy(t);
	}
	function oy(e) {
		var t = e;
		do {
			if (t.flags & 32768) {
				sy(t, d0);
				return;
			}
			e = t.return;
			var n = l_(t.alternate, t, m0);
			if (n !== null) {
				J = n;
				return;
			}
			if ((t = t.sibling) !== null) {
				J = t;
				return;
			}
			J = t = e;
		} while (t !== null);
		h0 === 0 && (h0 = 5);
	}
	function sy(e, t) {
		do {
			var n = u_(e.alternate, e);
			if (n !== null) {
				n.flags &= 32767, J = n;
				return;
			}
			if ((n = e.return) !== null && (n.flags |= 32768, n.subtreeFlags = 0, n.deletions = null), !t && (e = e.sibling) !== null) {
				J = e;
				return;
			}
			J = e = n;
		} while (e !== null);
		h0 = 6, J = null;
	}
	function cy(e, t, n, r, i, a, o, c, l) {
		e.cancelPendingCommit = null;
		do
			py();
		while (nv !== 0);
		if (K & 6) throw Error(s(327));
		if (t !== null) {
			if (t === e.current) throw Error(s(177));
			if (a = t.lanes | t.childLanes, a |= Cs, Tt(e, n, a, o, c, l), e === q && (J = q = null, Y = 0), iv = t, rv = e, av = n, ov = a, sv = i, cv = r, t.subtreeFlags & 10256 || t.flags & 10256 ? (e.callbackNode = null, e.callbackPriority = 0, function(e, t) {
				return et(e, t);
			}(ct, function() {
				return my(), null;
			})) : (e.callbackNode = null, e.callbackPriority = 0), r = !!(t.flags & 13878), t.subtreeFlags & 13878 || r) {
				r = D.T, D.T = null, i = O.p, O.p = 2, o = K, K |= 4;
				try {
					r1(e, t, n);
				} finally {
					K = o, O.p = i, D.T = r;
				}
			}
			nv = 1, ly(), uy(), dy();
		}
	}
	function ly() {
		if (nv === 1) {
			nv = 0;
			var e = rv, t = iv, n = !!(t.flags & 13878);
			if (t.subtreeFlags & 13878 || n) {
				n = D.T, D.T = null;
				var r = O.p;
				O.p = 2;
				var i = K;
				K |= 4;
				try {
					h1(t, e);
					var a = c4, o = wo(e.containerInfo), s = a.focusedElem, c = a.selectionRange;
					if (o !== s && s && s.ownerDocument && Co(s.ownerDocument.documentElement, s)) {
						if (c !== null && To(s)) {
							var l = c.start, u = c.end;
							if (u === void 0 && (u = l), "selectionStart" in s) s.selectionStart = l, s.selectionEnd = Math.min(u, s.value.length);
							else {
								var d = s.ownerDocument || document, f = d && d.defaultView || window;
								if (f.getSelection) {
									var p = f.getSelection(), m = s.textContent.length, h = Math.min(c.start, m), g = c.end === void 0 ? h : Math.min(c.end, m);
									!p.extend && h > g && (o = g, g = h, h = o);
									var _ = So(s, h), v = So(s, g);
									if (_ && v && (p.rangeCount !== 1 || p.anchorNode !== _.node || p.anchorOffset !== _.offset || p.focusNode !== v.node || p.focusOffset !== v.offset)) {
										var y = d.createRange();
										y.setStart(_.node, _.offset), p.removeAllRanges(), h > g ? (p.addRange(y), p.extend(v.node, v.offset)) : (y.setEnd(v.node, v.offset), p.addRange(y));
									}
								}
							}
						}
						for (d = [], p = s; p = p.parentNode;) p.nodeType === 1 && d.push({
							element: p,
							left: p.scrollLeft,
							top: p.scrollTop
						});
						for (typeof s.focus == "function" && s.focus(), s = 0; s < d.length; s++) {
							var b = d[s];
							b.element.scrollLeft = b.left, b.element.scrollTop = b.top;
						}
					}
					v6 = !!s4, c4 = s4 = null;
				} finally {
					K = i, O.p = r, D.T = n;
				}
			}
			e.current = t, nv = 2;
		}
	}
	function uy() {
		if (nv === 2) {
			nv = 0;
			var e = rv, t = iv, n = !!(t.flags & 8772);
			if (t.subtreeFlags & 8772 || n) {
				n = D.T, D.T = null;
				var r = O.p;
				O.p = 2;
				var i = K;
				K |= 4;
				try {
					i1(e, t.alternate, t);
				} finally {
					K = i, O.p = r, D.T = n;
				}
			}
			nv = 3;
		}
	}
	function dy() {
		if (nv === 4 || nv === 3) {
			nv = 0, rt();
			var e = rv, t = iv, n = av, r = cv;
			t.subtreeFlags & 10256 || t.flags & 10256 ? nv = 5 : (nv = 0, iv = rv = null, fy(e, e.pendingLanes));
			var i = e.pendingLanes;
			if (i === 0 && (tv = null), rn(n), t = t.stateNode, N && typeof N.onCommitFiberRoot == "function") try {
				N.onCommitFiberRoot(ft, t, void 0, (t.current.flags & 128) == 128);
			} catch {}
			if (r !== null) {
				t = D.T, i = O.p, O.p = 2, D.T = null;
				try {
					for (var a = e.onRecoverableError, o = 0; o < r.length; o++) {
						var s = r[o];
						a(s.value, { componentStack: s.stack });
					}
				} finally {
					D.T = t, O.p = i;
				}
			}
			av & 3 && py(), e2(e), i = e.pendingLanes, n & 261930 && i & 42 ? e === uv ? lv++ : (lv = 0, uv = e) : lv = 0, t2(0, !1);
		}
	}
	function fy(e, t) {
		(e.pooledCacheLanes &= t) === 0 && (t = e.pooledCache) != null && (e.pooledCache = null, au(t));
	}
	function py() {
		return ly(), uy(), dy(), my();
	}
	function my() {
		if (nv !== 5) return !1;
		var e = rv, t = ov;
		ov = 0;
		var n = rn(av), r = D.T, i = O.p;
		try {
			O.p = 32 > n ? 32 : n, D.T = null, n = sv, sv = null;
			var a = rv, o = av;
			if (nv = 0, iv = rv = null, av = 0, K & 6) throw Error(s(331));
			var c = K;
			if (K |= 4, a0(a.current), w1(a, a.current, o, n), K = c, t2(0, !1), N && typeof N.onPostCommitFiberRoot == "function") try {
				N.onPostCommitFiberRoot(ft, a);
			} catch {}
			return !0;
		} finally {
			O.p = i, D.T = r, fy(e, t);
		}
	}
	function hy(e, t, n) {
		t = hc(n, t), t = Ch(e.stateNode, t, 2), (e = pd(e, t, 2)) !== null && (wt(e, 2), e2(e));
	}
	function Z(e, t, n) {
		if (e.tag === 3) hy(e, e, n);
		else for (; t !== null;) {
			if (t.tag === 3) {
				hy(t, e, n);
				break;
			}
			if (t.tag === 1) {
				var r = t.stateNode;
				if (typeof t.type.getDerivedStateFromError == "function" || typeof r.componentDidCatch == "function" && (tv === null || !tv.has(r))) {
					e = hc(n, e), n = wh(2), (r = pd(t, n, 2)) !== null && (Th(n, r, t, e), wt(r, 2), e2(r));
					break;
				}
			}
			t = t.return;
		}
	}
	function gy(e, t, n) {
		var r = e.pingCache;
		if (r === null) {
			r = e.pingCache = new l0();
			var i = /* @__PURE__ */ new Set();
			r.set(t, i);
		} else (i = r.get(t)) === void 0 && (i = /* @__PURE__ */ new Set(), r.set(t, i));
		i.has(n) || (p0 = !0, i.add(n), e = _y.bind(null, e, t, n), t.then(e, e));
	}
	function _y(e, t, n) {
		var r = e.pingCache;
		r !== null && r.delete(t), e.pingedLanes |= e.suspendedLanes & n, e.warmLanes &= ~n, q === e && (Y & n) === n && (h0 === 4 || h0 === 3 && (Y & 62914560) === Y && 300 > it() - w0 ? !(K & 2) && bv(e, 0) : v0 |= n, b0 === Y && (b0 = 0)), e2(e);
	}
	function vy(e, t) {
		t === 0 && (t = Ct()), (e = ec(e, t)) !== null && (wt(e, t), e2(e));
	}
	function yy(e) {
		var t = e.memoizedState, n = 0;
		t !== null && (n = t.retryLane), vy(e, n);
	}
	function by(e, t) {
		var n = 0;
		switch (e.tag) {
			case 31:
			case 13:
				var r = e.stateNode, i = e.memoizedState;
				i !== null && (n = i.retryLane);
				break;
			case 19:
				r = e.stateNode;
				break;
			case 22:
				r = e.stateNode._retryCache;
				break;
			default: throw Error(s(314));
		}
		r !== null && r.delete(t), vy(e, n);
	}
	var xy = null, Sy = null, Cy = !1, wy = !1, Ty = !1, Ey = 0;
	function e2(e) {
		e !== Sy && e.next === null && (Sy === null ? xy = Sy = e : Sy = Sy.next = e), wy = !0, Cy || (Cy = !0, _4(function() {
			K & 6 ? et(ot, n2) : r2();
		}));
	}
	function t2(e, t) {
		if (!Ty && wy) {
			Ty = !0;
			do
				for (var n = !1, r = xy; r !== null;) {
					if (!t) {
						if (e !== 0) {
							var i = r.pendingLanes;
							if (i === 0) var a = 0;
							else {
								var o = r.suspendedLanes, s = r.pingedLanes;
								a = (1 << 31 - mt(42 | e) + 1) - 1, a &= i & ~(o & ~s), a = a & 0xc000095 ? a & 0xc000095 | 1 : a ? a | 2 : 0;
							}
							a !== 0 && (n = !0, o2(r, a));
						} else a = Y, !((a = bt(r, r === q ? a : 0, r.cancelPendingCommit !== null || r.timeoutHandle !== -1)) & 3) || xt(r, a) || (n = !0, o2(r, a));
					}
					r = r.next;
				}
			while (n);
			Ty = !1;
		}
	}
	function n2() {
		r2();
	}
	function r2() {
		wy = Cy = !1;
		var e = 0;
		Ey !== 0 && function() {
			var e = window.event;
			return e && e.type === "popstate" ? e !== p4 && (p4 = e, !0) : (p4 = null, !1);
		}() && (e = Ey);
		for (var t = it(), n = null, r = xy; r !== null;) {
			var i = r.next, a = i2(r, t);
			a === 0 ? (r.next = null, n === null ? xy = i : n.next = i, i === null && (Sy = n)) : (n = r, (e !== 0 || a & 3) && (wy = !0)), r = i;
		}
		nv !== 0 && nv !== 5 || t2(e, !1), Ey !== 0 && (Ey = 0);
	}
	function i2(e, t) {
		for (var n = e.suspendedLanes, r = e.pingedLanes, i = e.expirationTimes, a = e.pendingLanes & -62914561; 0 < a;) {
			var o = 31 - mt(a), s = 1 << o, c = i[o];
			c === -1 ? ((s & n) === 0 || (s & r) !== 0) && (i[o] = St(s, t)) : c <= t && (e.expiredLanes |= s), a &= ~s;
		}
		if (t = q, n = Y, n = bt(e, e === t ? n : 0, e.cancelPendingCommit !== null || e.timeoutHandle !== -1), r = e.callbackNode, n === 0 || e === t && (X === 2 || X === 9) || e.cancelPendingCommit !== null) return r !== null && r !== null && tt(r), e.callbackNode = null, e.callbackPriority = 0;
		if (!(n & 3) || xt(e, n)) {
			if ((t = n & -n) === e.callbackPriority) return t;
			switch (r !== null && tt(r), rn(n)) {
				case 2:
				case 8:
					n = st;
					break;
				case 32:
					n = ct;
					break;
				case 268435456:
					n = M;
					break;
				default: n = ct;
			}
			return r = a2.bind(null, e), n = et(n, r), e.callbackPriority = t, e.callbackNode = n, t;
		}
		return r !== null && r !== null && tt(r), e.callbackPriority = 2, e.callbackNode = null, 2;
	}
	function a2(e, t) {
		if (nv !== 0 && nv !== 5) return e.callbackNode = null, e.callbackPriority = 0, null;
		var n = e.callbackNode;
		if (py() && e.callbackNode !== n) return null;
		var r = Y;
		return (r = bt(e, e === q ? r : 0, e.cancelPendingCommit !== null || e.timeoutHandle !== -1)) === 0 ? null : (mv(e, r, t), i2(e, it()), e.callbackNode != null && e.callbackNode === n ? a2.bind(null, e) : null);
	}
	function o2(e, t) {
		if (py()) return null;
		mv(e, t, !0);
	}
	function s2() {
		if (Ey === 0) {
			var e = cu;
			e === 0 && (e = gt, !((gt <<= 1) & 261888) && (gt = 256)), Ey = e;
		}
		return Ey;
	}
	function c2(e) {
		return e == null || typeof e == "symbol" || typeof e == "boolean" ? null : typeof e == "function" ? e : wr("" + e);
	}
	function l2(e, t) {
		var n = t.ownerDocument.createElement("input");
		return n.name = t.name, n.value = t.value, e.id && n.setAttribute("form", e.id), t.parentNode.insertBefore(n, t), e = new FormData(e), n.parentNode.removeChild(n), e;
	}
	function u2(e, t, n, r, i) {
		if (t === "submit" && n && n.stateNode === i) {
			var a = c2((i[ln] || null).action), o = r.submitter;
			o && (t = (t = o[ln] || null) ? c2(t.formAction) : o.getAttribute("formAction")) !== null && (a = t, o = null);
			var s = new vi("action", "action", null, r, i);
			e.push({
				event: s,
				listeners: [{
					instance: null,
					listener: function() {
						if (r.defaultPrevented) {
							if (Ey !== 0) {
								var e = o ? l2(i, o) : new FormData(i);
								Sm(n, {
									pending: !0,
									data: e,
									method: i.method,
									action: a
								}, null, e);
							}
						} else typeof a == "function" && (s.preventDefault(), e = o ? l2(i, o) : new FormData(i), Sm(n, {
							pending: !0,
							data: e,
							method: i.method,
							action: a
						}, a, e));
					},
					currentTarget: i
				}]
			});
		}
	}
	for (var d2 = 0; d2 < vs.length; d2++) {
		var f2 = vs[d2];
		ys(f2.toLowerCase(), "on" + (f2[0].toUpperCase() + f2.slice(1)));
	}
	ys(us, "onAnimationEnd"), ys(ds, "onAnimationIteration"), ys(fs, "onAnimationStart"), ys("dblclick", "onDoubleClick"), ys("focusin", "onFocus"), ys("focusout", "onBlur"), ys(ps, "onTransitionRun"), ys(ms, "onTransitionStart"), ys(hs, "onTransitionCancel"), ys(gs, "onTransitionEnd"), R("onMouseEnter", ["mouseout", "mouseover"]), R("onMouseLeave", ["mouseout", "mouseover"]), R("onPointerEnter", ["pointerout", "pointerover"]), R("onPointerLeave", ["pointerout", "pointerover"]), L("onChange", "change click focusin focusout input keydown keyup selectionchange".split(" ")), L("onSelect", "focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")), L("onBeforeInput", [
		"compositionend",
		"keypress",
		"textInput",
		"paste"
	]), L("onCompositionEnd", "compositionend focusout keydown keypress keyup mousedown".split(" ")), L("onCompositionStart", "compositionstart focusout keydown keypress keyup mousedown".split(" ")), L("onCompositionUpdate", "compositionupdate focusout keydown keypress keyup mousedown".split(" "));
	var p2 = "abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "), m2 = new Set("beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(p2));
	function h2(e, t) {
		t = !!(t & 4);
		for (var n = 0; n < e.length; n++) {
			var r = e[n], i = r.event;
			r = r.listeners;
			e: {
				var a = void 0;
				if (t) for (var o = r.length - 1; 0 <= o; o--) {
					var s = r[o], c = s.instance, l = s.currentTarget;
					if (s = s.listener, c !== a && i.isPropagationStopped()) break e;
					a = s, i.currentTarget = l;
					try {
						a(i);
					} catch (e) {
						bs(e);
					}
					i.currentTarget = null, a = c;
				}
				else for (o = 0; o < r.length; o++) {
					if (s = r[o], c = s.instance, l = s.currentTarget, s = s.listener, c !== a && i.isPropagationStopped()) break e;
					a = s, i.currentTarget = l;
					try {
						a(i);
					} catch (e) {
						bs(e);
					}
					i.currentTarget = null, a = c;
				}
			}
		}
	}
	function Q(e, t) {
		var n = t[dn];
		n === void 0 && (n = t[dn] = /* @__PURE__ */ new Set());
		var r = e + "__bubble";
		n.has(r) || (y2(t, e, 2, !1), n.add(r));
	}
	function g2(e, t, n) {
		var r = 0;
		t && (r |= 4), y2(n, e, r, t);
	}
	var _2 = "_reactListening" + Math.random().toString(36).slice(2);
	function v2(e) {
		if (!e[_2]) {
			e[_2] = !0, xn.forEach(function(t) {
				t !== "selectionchange" && (m2.has(t) || g2(t, !1, e), g2(t, !0, e));
			});
			var t = e.nodeType === 9 ? e : e.ownerDocument;
			t === null || t[_2] || (t[_2] = !0, g2("selectionchange", !1, t));
		}
	}
	function y2(e, t, n, r) {
		switch (T6(t)) {
			case 2:
				var i = y6;
				break;
			case 8:
				i = b6;
				break;
			default: i = x6;
		}
		n = i.bind(null, t, n, e), i = void 0, !si || t !== "touchstart" && t !== "touchmove" && t !== "wheel" || (i = !0), r ? i === void 0 ? e.addEventListener(t, n, !0) : e.addEventListener(t, n, {
			capture: !0,
			passive: i
		}) : i === void 0 ? e.addEventListener(t, n, !1) : e.addEventListener(t, n, { passive: i });
	}
	function b2(e, t, n, r, i) {
		var a = r;
		if (!(t & 1) && !(t & 2) && r !== null) e: for (;;) {
			if (r === null) return;
			var o = r.tag;
			if (o === 3 || o === 4) {
				var s = r.stateNode.containerInfo;
				if (s === i) break;
				if (o === 4) for (o = r.return; o !== null;) {
					var l = o.tag;
					if ((l === 3 || l === 4) && o.stateNode.containerInfo === i) return;
					o = o.return;
				}
				for (; s !== null;) {
					if ((o = _n(s)) === null) return;
					if ((l = o.tag) === 5 || l === 6 || l === 26 || l === 27) {
						r = a = o;
						continue e;
					}
					s = s.parentNode;
				}
			}
			r = r.return;
		}
		ii(function() {
			var r = a, i = Er(n), o = [];
			e: {
				var s = _s.get(e);
				if (s !== void 0) {
					var l = vi, u = e;
					switch (e) {
						case "keypress": if (pi(n) === 0) break e;
						case "keydown":
						case "keyup":
							l = la;
							break;
						case "focusin":
							u = "focus", l = ea;
							break;
						case "focusout":
							u = "blur", l = ea;
							break;
						case "beforeblur":
						case "afterblur":
							l = ea;
							break;
						case "click": if (n.button === 2) break e;
						case "auxclick":
						case "dblclick":
						case "mousedown":
						case "mousemove":
						case "mouseup":
						case "mouseout":
						case "mouseover":
						case "contextmenu":
							l = Ti;
							break;
						case "drag":
						case "dragend":
						case "dragenter":
						case "dragexit":
						case "dragleave":
						case "dragover":
						case "dragstart":
						case "drop":
							l = Ei;
							break;
						case "touchcancel":
						case "touchend":
						case "touchmove":
						case "touchstart":
							l = da;
							break;
						case us:
						case ds:
						case fs:
							l = ta;
							break;
						case gs:
							l = fa;
							break;
						case "scroll":
						case "scrollend":
							l = bi;
							break;
						case "wheel":
							l = pa;
							break;
						case "copy":
						case "cut":
						case "paste":
							l = na;
							break;
						case "gotpointercapture":
						case "lostpointercapture":
						case "pointercancel":
						case "pointerdown":
						case "pointermove":
						case "pointerout":
						case "pointerover":
						case "pointerup":
							l = ua;
							break;
						case "toggle":
						case "beforetoggle": l = ma;
					}
					var d = !!(t & 4), f = !d && (e === "scroll" || e === "scrollend"), p = d ? s === null ? null : s + "Capture" : s;
					d = [];
					for (var m = r, h; m !== null;) {
						var g = m;
						if (h = g.stateNode, (g = g.tag) !== 5 && g !== 26 && g !== 27 || h === null || p === null || (g = ai(m, p)) != null && d.push(x2(m, g, h)), f) break;
						m = m.return;
					}
					0 < d.length && (s = new l(s, u, null, n, i), o.push({
						event: s,
						listeners: d
					}));
				}
			}
			if (!(t & 7)) {
				e: {
					if (s = e === "mouseover" || e === "pointerover", l = e === "mouseout" || e === "pointerout", s && n !== Tr && (u = n.relatedTarget || n.fromElement) && (_n(u) || u[un])) break e;
					if ((l || s) && (s = i.window === i ? i : (s = i.ownerDocument) ? s.defaultView || s.parentWindow : window, l ? (u = n.relatedTarget || n.toElement, l = r, (u = u ? _n(u) : null) !== null && (f = c(u), d = u.tag, u !== f || d !== 5 && d !== 27 && d !== 6) && (u = null)) : (l = null, u = r), l !== u)) {
						if (d = Ti, g = "onMouseLeave", p = "onMouseEnter", m = "mouse", (e === "pointerout" || e === "pointerover") && (d = ua, g = "onPointerLeave", p = "onPointerEnter", m = "pointer"), f = l == null ? s : yn(l), h = u == null ? s : yn(u), s = new d(g, m + "leave", l, n, i), s.target = f, s.relatedTarget = h, g = null, _n(i) === r && (d = new d(p, m + "enter", u, n, i), d.target = h, d.relatedTarget = f, g = d), f = g, l && u) t: {
							for (d = C2, p = l, m = u, h = 0, g = p; g; g = d(g)) h++;
							g = 0;
							for (var _ = m; _; _ = d(_)) g++;
							for (; 0 < h - g;) p = d(p), h--;
							for (; 0 < g - h;) m = d(m), g--;
							for (; h--;) {
								if (p === m || m !== null && p === m.alternate) {
									d = p;
									break t;
								}
								p = d(p), m = d(m);
							}
							d = null;
						}
						else d = null;
						l !== null && w2(o, s, l, d, !1), u !== null && f !== null && w2(o, f, u, d, !0);
					}
				}
				e: {
					if (s = r ? yn(r) : window, (l = s.nodeName && s.nodeName.toLowerCase()) === "select" || l === "input" && s.type === "file") var v = so;
					else if (to(s)) {
						if (co) v = vo;
						else {
							v = go;
							var y = ho;
						}
					} else !(l = s.nodeName) || l.toLowerCase() !== "input" || s.type !== "checkbox" && s.type !== "radio" ? r && xr(r.elementType) && (v = so) : v = _o;
					if (v &&= v(e, r)) {
						no(o, v, n, i);
						break e;
					}
					y && y(e, s, r), e === "focusout" && r && s.type === "number" && r.memoizedProps.value != null && pr(s, "number", s.value);
				}
				switch (y = r ? yn(r) : window, e) {
					case "focusin":
						(to(y) || y.contentEditable === "true") && (es = y, ts = r, ns = null);
						break;
					case "focusout":
						ns = ts = es = null;
						break;
					case "mousedown":
						rs = !0;
						break;
					case "contextmenu":
					case "mouseup":
					case "dragend":
						rs = !1, is(o, n, i);
						break;
					case "selectionchange": if (Eo) break;
					case "keydown":
					case "keyup": is(o, n, i);
				}
				var b;
				if (ga) e: {
					switch (e) {
						case "compositionstart":
							var x = "onCompositionStart";
							break e;
						case "compositionend":
							x = "onCompositionEnd";
							break e;
						case "compositionupdate":
							x = "onCompositionUpdate";
							break e;
					}
					x = void 0;
				}
				else wa ? Sa(e, n) && (x = "onCompositionEnd") : e === "keydown" && n.keyCode === 229 && (x = "onCompositionStart");
				x && (ya && n.locale !== "ko" && (wa || x !== "onCompositionStart" ? x === "onCompositionEnd" && wa && (b = fi()) : (li = i, ui = "value" in li ? li.value : li.textContent, wa = !0)), y = S2(r, x), 0 < y.length && (x = new ra(x, e, null, n, i), o.push({
					event: x,
					listeners: y
				}), (b || (b = Ca(n)) !== null) && (x.data = b))), (b = va ? Ta(e, n) : Ea(e, n)) && (x = S2(r, "onBeforeInput"), 0 < x.length && (y = new ra("onBeforeInput", "beforeinput", null, n, i), o.push({
					event: y,
					listeners: x
				}), y.data = b)), u2(o, e, r, n, i);
			}
			h2(o, t);
		});
	}
	function x2(e, t, n) {
		return {
			instance: e,
			listener: t,
			currentTarget: n
		};
	}
	function S2(e, t) {
		for (var n = t + "Capture", r = []; e !== null;) {
			var i = e, a = i.stateNode;
			if ((i = i.tag) !== 5 && i !== 26 && i !== 27 || a === null || ((i = ai(e, n)) != null && r.unshift(x2(e, i, a)), (i = ai(e, t)) != null && r.push(x2(e, i, a))), e.tag === 3) return r;
			e = e.return;
		}
		return [];
	}
	function C2(e) {
		if (e === null) return null;
		do
			e = e.return;
		while (e && e.tag !== 5 && e.tag !== 27);
		return e || null;
	}
	function w2(e, t, n, r, i) {
		for (var a = t._reactName, o = []; n !== null && n !== r;) {
			var s = n, c = s.alternate, l = s.stateNode;
			if (s = s.tag, c !== null && c === r) break;
			s !== 5 && s !== 26 && s !== 27 || l === null || (c = l, i ? (l = ai(n, a)) != null && o.unshift(x2(n, l, c)) : i || (l = ai(n, a)) != null && o.push(x2(n, l, c))), n = n.return;
		}
		o.length !== 0 && e.push({
			event: t,
			listeners: o
		});
	}
	var T2 = /\r\n?/g, E2 = /\u0000|\uFFFD/g;
	function e4(e) {
		return (typeof e == "string" ? e : "" + e).replace(T2, "\n").replace(E2, "");
	}
	function t4(e, t) {
		return t = e4(t), e4(e) === t;
	}
	function $(e, t, n, r, i, a) {
		switch (n) {
			case "children":
				typeof r == "string" ? t === "body" || t === "textarea" && r === "" || _r(e, r) : (typeof r == "number" || typeof r == "bigint") && t !== "body" && _r(e, "" + r);
				break;
			case "className":
				tr(e, "class", r);
				break;
			case "tabIndex":
				tr(e, "tabindex", r);
				break;
			case "dir":
			case "role":
			case "viewBox":
			case "width":
			case "height":
				tr(e, n, r);
				break;
			case "style":
				br(e, r, a);
				break;
			case "data": if (t !== "object") {
				tr(e, "data", r);
				break;
			}
			case "src":
			case "href":
				if (r === "" && (t !== "a" || n !== "href") || r == null || typeof r == "function" || typeof r == "symbol" || typeof r == "boolean") {
					e.removeAttribute(n);
					break;
				}
				r = wr("" + r), e.setAttribute(n, r);
				break;
			case "action":
			case "formAction":
				if (typeof r == "function") {
					e.setAttribute(n, "javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')");
					break;
				}
				if (typeof a == "function" && (n === "formAction" ? (t !== "input" && $(e, t, "name", i.name, i, null), $(e, t, "formEncType", i.formEncType, i, null), $(e, t, "formMethod", i.formMethod, i, null), $(e, t, "formTarget", i.formTarget, i, null)) : ($(e, t, "encType", i.encType, i, null), $(e, t, "method", i.method, i, null), $(e, t, "target", i.target, i, null))), r == null || typeof r == "symbol" || typeof r == "boolean") {
					e.removeAttribute(n);
					break;
				}
				r = wr("" + r), e.setAttribute(n, r);
				break;
			case "onClick":
				r != null && (e.onclick = z);
				break;
			case "onScroll":
				r != null && Q("scroll", e);
				break;
			case "onScrollEnd":
				r != null && Q("scrollend", e);
				break;
			case "dangerouslySetInnerHTML":
				if (r != null) {
					if (typeof r != "object" || !("__html" in r)) throw Error(s(61));
					if ((n = r.__html) != null) {
						if (i.children != null) throw Error(s(60));
						e.innerHTML = n;
					}
				}
				break;
			case "multiple":
				e.multiple = r && typeof r != "function" && typeof r != "symbol";
				break;
			case "muted":
				e.muted = r && typeof r != "function" && typeof r != "symbol";
				break;
			case "suppressContentEditableWarning":
			case "suppressHydrationWarning":
			case "defaultValue":
			case "defaultChecked":
			case "innerHTML":
			case "ref":
			case "autoFocus": break;
			case "xlinkHref":
				if (r == null || typeof r == "function" || typeof r == "boolean" || typeof r == "symbol") {
					e.removeAttribute("xlink:href");
					break;
				}
				n = wr("" + r), e.setAttributeNS("http://www.w3.org/1999/xlink", "xlink:href", n);
				break;
			case "contentEditable":
			case "spellCheck":
			case "draggable":
			case "value":
			case "autoReverse":
			case "externalResourcesRequired":
			case "focusable":
			case "preserveAlpha":
				r != null && typeof r != "function" && typeof r != "symbol" ? e.setAttribute(n, "" + r) : e.removeAttribute(n);
				break;
			case "inert":
			case "allowFullScreen":
			case "async":
			case "autoPlay":
			case "controls":
			case "default":
			case "defer":
			case "disabled":
			case "disablePictureInPicture":
			case "disableRemotePlayback":
			case "formNoValidate":
			case "hidden":
			case "loop":
			case "noModule":
			case "noValidate":
			case "open":
			case "playsInline":
			case "readOnly":
			case "required":
			case "reversed":
			case "scoped":
			case "seamless":
			case "itemScope":
				r && typeof r != "function" && typeof r != "symbol" ? e.setAttribute(n, "") : e.removeAttribute(n);
				break;
			case "capture":
			case "download":
				!0 === r ? e.setAttribute(n, "") : !1 !== r && r != null && typeof r != "function" && typeof r != "symbol" ? e.setAttribute(n, r) : e.removeAttribute(n);
				break;
			case "cols":
			case "rows":
			case "size":
			case "span":
				r != null && typeof r != "function" && typeof r != "symbol" && !isNaN(r) && 1 <= r ? e.setAttribute(n, r) : e.removeAttribute(n);
				break;
			case "rowSpan":
			case "start":
				r == null || typeof r == "function" || typeof r == "symbol" || isNaN(r) ? e.removeAttribute(n) : e.setAttribute(n, r);
				break;
			case "popover":
				Q("beforetoggle", e), Q("toggle", e), er(e, "popover", r);
				break;
			case "xlinkActuate":
				nr(e, "http://www.w3.org/1999/xlink", "xlink:actuate", r);
				break;
			case "xlinkArcrole":
				nr(e, "http://www.w3.org/1999/xlink", "xlink:arcrole", r);
				break;
			case "xlinkRole":
				nr(e, "http://www.w3.org/1999/xlink", "xlink:role", r);
				break;
			case "xlinkShow":
				nr(e, "http://www.w3.org/1999/xlink", "xlink:show", r);
				break;
			case "xlinkTitle":
				nr(e, "http://www.w3.org/1999/xlink", "xlink:title", r);
				break;
			case "xlinkType":
				nr(e, "http://www.w3.org/1999/xlink", "xlink:type", r);
				break;
			case "xmlBase":
				nr(e, "http://www.w3.org/XML/1998/namespace", "xml:base", r);
				break;
			case "xmlLang":
				nr(e, "http://www.w3.org/XML/1998/namespace", "xml:lang", r);
				break;
			case "xmlSpace":
				nr(e, "http://www.w3.org/XML/1998/namespace", "xml:space", r);
				break;
			case "is":
				er(e, "is", r);
				break;
			case "innerText":
			case "textContent": break;
			default: (!(2 < n.length) || n[0] !== "o" && n[0] !== "O" || n[1] !== "n" && n[1] !== "N") && (n = Sr.get(n) || n, er(e, n, r));
		}
	}
	function n4(e, t, n, r, i, a) {
		switch (n) {
			case "style":
				br(e, r, a);
				break;
			case "dangerouslySetInnerHTML":
				if (r != null) {
					if (typeof r != "object" || !("__html" in r)) throw Error(s(61));
					if ((n = r.__html) != null) {
						if (i.children != null) throw Error(s(60));
						e.innerHTML = n;
					}
				}
				break;
			case "children":
				typeof r == "string" ? _r(e, r) : (typeof r == "number" || typeof r == "bigint") && _r(e, "" + r);
				break;
			case "onScroll":
				r != null && Q("scroll", e);
				break;
			case "onScrollEnd":
				r != null && Q("scrollend", e);
				break;
			case "onClick":
				r != null && (e.onclick = z);
				break;
			case "suppressContentEditableWarning":
			case "suppressHydrationWarning":
			case "innerHTML":
			case "ref":
			case "innerText":
			case "textContent": break;
			default: if (!Sn.hasOwnProperty(n)) e: {
				if (n[0] === "o" && n[1] === "n" && (i = n.endsWith("Capture"), t = n.slice(2, i ? n.length - 7 : void 0), a = e[ln] || null, typeof (a = a == null ? null : a[n]) == "function" && e.removeEventListener(t, a, i), typeof r == "function")) {
					typeof a != "function" && a !== null && (n in e ? e[n] = null : e.hasAttribute(n) && e.removeAttribute(n)), e.addEventListener(t, r, i);
					break e;
				}
				n in e ? e[n] = r : !0 === r ? e.setAttribute(n, "") : er(e, n, r);
			}
		}
	}
	function r4(e, t, n) {
		switch (t) {
			case "div":
			case "span":
			case "svg":
			case "path":
			case "a":
			case "g":
			case "p":
			case "li": break;
			case "img":
				Q("error", e), Q("load", e);
				var r = !1, i = !1, a;
				for (a in n) if (n.hasOwnProperty(a)) {
					var o = n[a];
					if (o != null) switch (a) {
						case "src":
							r = !0;
							break;
						case "srcSet":
							i = !0;
							break;
						case "children":
						case "dangerouslySetInnerHTML": throw Error(s(137, t));
						default: $(e, t, a, o, n, null);
					}
				}
				i && $(e, t, "srcSet", n.srcSet, n, null), r && $(e, t, "src", n.src, n, null);
				return;
			case "input":
				Q("invalid", e);
				var c = a = o = i = null, l = null, u = null;
				for (r in n) if (n.hasOwnProperty(r)) {
					var d = n[r];
					if (d != null) switch (r) {
						case "name":
							i = d;
							break;
						case "type":
							o = d;
							break;
						case "checked":
							l = d;
							break;
						case "defaultChecked":
							u = d;
							break;
						case "value":
							a = d;
							break;
						case "defaultValue":
							c = d;
							break;
						case "children":
						case "dangerouslySetInnerHTML":
							if (d != null) throw Error(s(137, t));
							break;
						default: $(e, t, r, d, n, null);
					}
				}
				fr(e, a, c, l, u, o, i, !1);
				return;
			case "select":
				for (i in Q("invalid", e), r = o = a = null, n) if (n.hasOwnProperty(i) && (c = n[i]) != null) switch (i) {
					case "value":
						a = c;
						break;
					case "defaultValue":
						o = c;
						break;
					case "multiple": r = c;
					default: $(e, t, i, c, n, null);
				}
				t = a, n = o, e.multiple = !!r, t == null ? n != null && mr(e, !!r, n, !0) : mr(e, !!r, t, !1);
				return;
			case "textarea":
				for (o in Q("invalid", e), a = i = r = null, n) if (n.hasOwnProperty(o) && (c = n[o]) != null) switch (o) {
					case "value":
						r = c;
						break;
					case "defaultValue":
						i = c;
						break;
					case "children":
						a = c;
						break;
					case "dangerouslySetInnerHTML":
						if (c != null) throw Error(s(91));
						break;
					default: $(e, t, o, c, n, null);
				}
				gr(e, r, i, a);
				return;
			case "option":
				for (l in n) n.hasOwnProperty(l) && (r = n[l]) != null && (l === "selected" ? e.selected = r && typeof r != "function" && typeof r != "symbol" : $(e, t, l, r, n, null));
				return;
			case "dialog":
				Q("beforetoggle", e), Q("toggle", e), Q("cancel", e), Q("close", e);
				break;
			case "iframe":
			case "object":
				Q("load", e);
				break;
			case "video":
			case "audio":
				for (r = 0; r < p2.length; r++) Q(p2[r], e);
				break;
			case "image":
				Q("error", e), Q("load", e);
				break;
			case "details":
				Q("toggle", e);
				break;
			case "embed":
			case "source":
			case "link": Q("error", e), Q("load", e);
			case "area":
			case "base":
			case "br":
			case "col":
			case "hr":
			case "keygen":
			case "meta":
			case "param":
			case "track":
			case "wbr":
			case "menuitem":
				for (u in n) if (n.hasOwnProperty(u) && (r = n[u]) != null) switch (u) {
					case "children":
					case "dangerouslySetInnerHTML": throw Error(s(137, t));
					default: $(e, t, u, r, n, null);
				}
				return;
			default: if (xr(t)) {
				for (d in n) n.hasOwnProperty(d) && (r = n[d]) !== void 0 && n4(e, t, d, r, n, void 0);
				return;
			}
		}
		for (c in n) n.hasOwnProperty(c) && (r = n[c]) != null && $(e, t, c, r, n, null);
	}
	function i4(e, t, n, r) {
		switch (t) {
			case "div":
			case "span":
			case "svg":
			case "path":
			case "a":
			case "g":
			case "p":
			case "li": break;
			case "input":
				var i = null, a = null, o = null, c = null, l = null, u = null, d = null;
				for (m in n) {
					var f = n[m];
					if (n.hasOwnProperty(m) && f != null) switch (m) {
						case "checked":
						case "value": break;
						case "defaultValue": l = f;
						default: r.hasOwnProperty(m) || $(e, t, m, null, r, f);
					}
				}
				for (var p in r) {
					var m = r[p];
					if (f = n[p], r.hasOwnProperty(p) && (m != null || f != null)) switch (p) {
						case "type":
							a = m;
							break;
						case "name":
							i = m;
							break;
						case "checked":
							u = m;
							break;
						case "defaultChecked":
							d = m;
							break;
						case "value":
							o = m;
							break;
						case "defaultValue":
							c = m;
							break;
						case "children":
						case "dangerouslySetInnerHTML":
							if (m != null) throw Error(s(137, t));
							break;
						default: m !== f && $(e, t, p, m, r, f);
					}
				}
				dr(e, o, c, l, u, d, a, i);
				return;
			case "select":
				for (a in m = o = c = p = null, n) if (l = n[a], n.hasOwnProperty(a) && l != null) switch (a) {
					case "value": break;
					case "multiple": m = l;
					default: r.hasOwnProperty(a) || $(e, t, a, null, r, l);
				}
				for (i in r) if (a = r[i], l = n[i], r.hasOwnProperty(i) && (a != null || l != null)) switch (i) {
					case "value":
						p = a;
						break;
					case "defaultValue":
						c = a;
						break;
					case "multiple": o = a;
					default: a !== l && $(e, t, i, a, r, l);
				}
				t = c, n = o, r = m, p == null ? !!r != !!n && (t == null ? mr(e, !!n, n ? [] : "", !1) : mr(e, !!n, t, !0)) : mr(e, !!n, p, !1);
				return;
			case "textarea":
				for (c in m = p = null, n) if (i = n[c], n.hasOwnProperty(c) && i != null && !r.hasOwnProperty(c)) switch (c) {
					case "value":
					case "children": break;
					default: $(e, t, c, null, r, i);
				}
				for (o in r) if (i = r[o], a = n[o], r.hasOwnProperty(o) && (i != null || a != null)) switch (o) {
					case "value":
						p = i;
						break;
					case "defaultValue":
						m = i;
						break;
					case "children": break;
					case "dangerouslySetInnerHTML":
						if (i != null) throw Error(s(91));
						break;
					default: i !== a && $(e, t, o, i, r, a);
				}
				hr(e, p, m);
				return;
			case "option":
				for (var h in n) p = n[h], n.hasOwnProperty(h) && p != null && !r.hasOwnProperty(h) && (h === "selected" ? e.selected = !1 : $(e, t, h, null, r, p));
				for (l in r) p = r[l], m = n[l], r.hasOwnProperty(l) && p !== m && (p != null || m != null) && (l === "selected" ? e.selected = p && typeof p != "function" && typeof p != "symbol" : $(e, t, l, p, r, m));
				return;
			case "img":
			case "link":
			case "area":
			case "base":
			case "br":
			case "col":
			case "embed":
			case "hr":
			case "keygen":
			case "meta":
			case "param":
			case "source":
			case "track":
			case "wbr":
			case "menuitem":
				for (var g in n) p = n[g], n.hasOwnProperty(g) && p != null && !r.hasOwnProperty(g) && $(e, t, g, null, r, p);
				for (u in r) if (p = r[u], m = n[u], r.hasOwnProperty(u) && p !== m && (p != null || m != null)) switch (u) {
					case "children":
					case "dangerouslySetInnerHTML":
						if (p != null) throw Error(s(137, t));
						break;
					default: $(e, t, u, p, r, m);
				}
				return;
			default: if (xr(t)) {
				for (var _ in n) p = n[_], n.hasOwnProperty(_) && p !== void 0 && !r.hasOwnProperty(_) && n4(e, t, _, void 0, r, p);
				for (d in r) p = r[d], m = n[d], !r.hasOwnProperty(d) || p === m || p === void 0 && m === void 0 || n4(e, t, d, p, r, m);
				return;
			}
		}
		for (var v in n) p = n[v], n.hasOwnProperty(v) && p != null && !r.hasOwnProperty(v) && $(e, t, v, null, r, p);
		for (f in r) p = r[f], m = n[f], !r.hasOwnProperty(f) || p === m || p == null && m == null || $(e, t, f, p, r, m);
	}
	function a4(e) {
		switch (e) {
			case "css":
			case "script":
			case "font":
			case "img":
			case "image":
			case "input":
			case "link": return !0;
			default: return !1;
		}
	}
	function o4() {
		if (typeof performance.getEntriesByType == "function") {
			for (var e = 0, t = 0, n = performance.getEntriesByType("resource"), r = 0; r < n.length; r++) {
				var i = n[r], a = i.transferSize, o = i.initiatorType, s = i.duration;
				if (a && s && a4(o)) {
					for (o = 0, s = i.responseEnd, r += 1; r < n.length; r++) {
						var c = n[r], l = c.startTime;
						if (l > s) break;
						var u = c.transferSize, d = c.initiatorType;
						u && a4(d) && (c = c.responseEnd, o += u * (c < s ? 1 : (s - l) / (c - l)));
					}
					if (--r, t += 8 * (a + o) / (i.duration / 1e3), e++, 10 < e) break;
				}
			}
			if (0 < e) return t / e / 1e6;
		}
		return navigator.connection && typeof (e = navigator.connection.downlink) == "number" ? e : 5;
	}
	var s4 = null, c4 = null;
	function l4(e) {
		return e.nodeType === 9 ? e : e.ownerDocument;
	}
	function u4(e) {
		switch (e) {
			case "http://www.w3.org/2000/svg": return 1;
			case "http://www.w3.org/1998/Math/MathML": return 2;
			default: return 0;
		}
	}
	function d4(e, t) {
		if (e === 0) switch (t) {
			case "svg": return 1;
			case "math": return 2;
			default: return 0;
		}
		return e === 1 && t === "foreignObject" ? 0 : e;
	}
	function f4(e, t) {
		return e === "textarea" || e === "noscript" || typeof t.children == "string" || typeof t.children == "number" || typeof t.children == "bigint" || typeof t.dangerouslySetInnerHTML == "object" && t.dangerouslySetInnerHTML !== null && t.dangerouslySetInnerHTML.__html != null;
	}
	var p4 = null, m4 = typeof setTimeout == "function" ? setTimeout : void 0, h4 = typeof clearTimeout == "function" ? clearTimeout : void 0, g4 = typeof Promise == "function" ? Promise : void 0, _4 = typeof queueMicrotask == "function" ? queueMicrotask : g4 === void 0 ? m4 : function(e) {
		return g4.resolve(null).then(e).catch(v4);
	};
	function v4(e) {
		setTimeout(function() {
			throw e;
		});
	}
	function y4(e) {
		return e === "head";
	}
	function b4(e, t) {
		var n = t, r = 0;
		do {
			var i = n.nextSibling;
			if (e.removeChild(n), i && i.nodeType === 8) {
				if ((n = i.data) === "/$" || n === "/&") {
					if (r === 0) {
						e.removeChild(i), _b(t);
						return;
					}
					r--;
				} else if (n === "$" || n === "$?" || n === "$~" || n === "$!" || n === "&") r++;
				else if (n === "html") s3(e.ownerDocument.documentElement);
				else if (n === "head") {
					n = e.ownerDocument.head, s3(n);
					for (var a = n.firstChild; a;) {
						var o = a.nextSibling, s = a.nodeName;
						a[hn] || s === "SCRIPT" || s === "STYLE" || s === "LINK" && a.rel.toLowerCase() === "stylesheet" || n.removeChild(a), a = o;
					}
				} else n === "body" && s3(e.ownerDocument.body);
			}
			n = i;
		} while (n);
		_b(t);
	}
	function x4(e, t) {
		var n = e;
		e = 0;
		do {
			var r = n.nextSibling;
			if (n.nodeType === 1 ? t ? (n._stashedDisplay = n.style.display, n.style.display = "none") : (n.style.display = n._stashedDisplay || "", n.getAttribute("style") === "" && n.removeAttribute("style")) : n.nodeType === 3 && (t ? (n._stashedText = n.nodeValue, n.nodeValue = "") : n.nodeValue = n._stashedText || ""), r && r.nodeType === 8) {
				if ((n = r.data) === "/$") {
					if (e === 0) break;
					e--;
				} else n !== "$" && n !== "$?" && n !== "$~" && n !== "$!" || e++;
			}
			n = r;
		} while (n);
	}
	function S4(e) {
		var t = e.firstChild;
		for (t && t.nodeType === 10 && (t = t.nextSibling); t;) {
			var n = t;
			switch (t = t.nextSibling, n.nodeName) {
				case "HTML":
				case "HEAD":
				case "BODY":
					S4(n), gn(n);
					continue;
				case "SCRIPT":
				case "STYLE": continue;
				case "LINK": if (n.rel.toLowerCase() === "stylesheet") continue;
			}
			e.removeChild(n);
		}
	}
	function C4(e, t, n, r) {
		for (; e.nodeType === 1;) {
			var i = n;
			if (e.nodeName.toLowerCase() !== t.toLowerCase()) {
				if (!r && (e.nodeName !== "INPUT" || e.type !== "hidden")) break;
			} else if (!r) {
				if (t === "input" && e.type === "hidden") {
					var a = i.name == null ? null : "" + i.name;
					if (i.type === "hidden" && e.getAttribute("name") === a) return e;
				} else return e;
			} else if (!e[hn]) switch (t) {
				case "meta":
					if (!e.hasAttribute("itemprop")) break;
					return e;
				case "link":
					if ((a = e.getAttribute("rel")) === "stylesheet" && e.hasAttribute("data-precedence") || a !== i.rel || e.getAttribute("href") !== (i.href == null || i.href === "" ? null : i.href) || e.getAttribute("crossorigin") !== (i.crossOrigin == null ? null : i.crossOrigin) || e.getAttribute("title") !== (i.title == null ? null : i.title)) break;
					return e;
				case "style":
					if (e.hasAttribute("data-precedence")) break;
					return e;
				case "script":
					if (((a = e.getAttribute("src")) !== (i.src == null ? null : i.src) || e.getAttribute("type") !== (i.type == null ? null : i.type) || e.getAttribute("crossorigin") !== (i.crossOrigin == null ? null : i.crossOrigin)) && a && e.hasAttribute("async") && !e.hasAttribute("itemprop")) break;
					return e;
				default: return e;
			}
			if ((e = n3(e.nextSibling)) === null) break;
		}
		return null;
	}
	function w4(e, t, n) {
		if (t === "") return null;
		for (; e.nodeType !== 3;) if ((e.nodeType !== 1 || e.nodeName !== "INPUT" || e.type !== "hidden") && !n || (e = n3(e.nextSibling)) === null) return null;
		return e;
	}
	function T4(e, t) {
		for (; e.nodeType !== 8;) if ((e.nodeType !== 1 || e.nodeName !== "INPUT" || e.type !== "hidden") && !t || (e = n3(e.nextSibling)) === null) return null;
		return e;
	}
	function E4(e) {
		return e.data === "$?" || e.data === "$~";
	}
	function e3(e) {
		return e.data === "$!" || e.data === "$?" && e.ownerDocument.readyState !== "loading";
	}
	function t3(e, t) {
		var n = e.ownerDocument;
		if (e.data === "$~") e._reactRetry = t;
		else if (e.data !== "$?" || n.readyState !== "loading") t();
		else {
			var r = function() {
				t(), n.removeEventListener("DOMContentLoaded", r);
			};
			n.addEventListener("DOMContentLoaded", r), e._reactRetry = r;
		}
	}
	function n3(e) {
		for (; e != null; e = e.nextSibling) {
			var t = e.nodeType;
			if (t === 1 || t === 3) break;
			if (t === 8) {
				if ((t = e.data) === "$" || t === "$!" || t === "$?" || t === "$~" || t === "&" || t === "F!" || t === "F") break;
				if (t === "/$" || t === "/&") return null;
			}
		}
		return e;
	}
	var r3 = null;
	function i3(e) {
		e = e.nextSibling;
		for (var t = 0; e;) {
			if (e.nodeType === 8) {
				var n = e.data;
				if (n === "/$" || n === "/&") {
					if (t === 0) return n3(e.nextSibling);
					t--;
				} else n !== "$" && n !== "$!" && n !== "$?" && n !== "$~" && n !== "&" || t++;
			}
			e = e.nextSibling;
		}
		return null;
	}
	function a3(e) {
		e = e.previousSibling;
		for (var t = 0; e;) {
			if (e.nodeType === 8) {
				var n = e.data;
				if (n === "$" || n === "$!" || n === "$?" || n === "$~" || n === "&") {
					if (t === 0) return e;
					t--;
				} else n !== "/$" && n !== "/&" || t++;
			}
			e = e.previousSibling;
		}
		return null;
	}
	function o3(e, t, n) {
		switch (t = l4(n), e) {
			case "html":
				if (!(e = t.documentElement)) throw Error(s(452));
				return e;
			case "head":
				if (!(e = t.head)) throw Error(s(453));
				return e;
			case "body":
				if (!(e = t.body)) throw Error(s(454));
				return e;
			default: throw Error(s(451));
		}
	}
	function s3(e) {
		for (var t = e.attributes; t.length;) e.removeAttributeNode(t[0]);
		gn(e);
	}
	var c3 = /* @__PURE__ */ new Map(), l3 = /* @__PURE__ */ new Set();
	function u3(e) {
		return typeof e.getRootNode == "function" ? e.getRootNode() : e.nodeType === 9 ? e : e.ownerDocument;
	}
	var d3 = O.d;
	O.d = {
		f: function() {
			var e = d3.f(), t = vv();
			return e || t;
		},
		r: function(e) {
			var t = vn(e);
			t !== null && t.tag === 5 && t.type === "form" ? wm(t) : d3.r(e);
		},
		D: function(e) {
			d3.D(e), p3("dns-prefetch", e, null);
		},
		C: function(e, t) {
			d3.C(e, t), p3("preconnect", e, t);
		},
		L: function(e, t, n) {
			d3.L(e, t, n);
			var r = f3;
			if (r && e && t) {
				var i = "link[rel=\"preload\"][as=\"" + ur(t) + "\"]";
				t === "image" && n && n.imageSrcSet ? (i += "[imagesrcset=\"" + ur(n.imageSrcSet) + "\"]", typeof n.imageSizes == "string" && (i += "[imagesizes=\"" + ur(n.imageSizes) + "\"]")) : i += "[href=\"" + ur(e) + "\"]";
				var a = i;
				switch (t) {
					case "style":
						a = h3(e);
						break;
					case "script": a = y3(e);
				}
				c3.has(a) || (e = m({
					rel: "preload",
					href: t === "image" && n && n.imageSrcSet ? void 0 : e,
					as: t
				}, n), c3.set(a, e), r.querySelector(i) !== null || t === "style" && r.querySelector(g3(a)) || t === "script" && r.querySelector(b3(a)) || (t = r.createElement("link"), r4(t, "link", e), I(t), r.head.appendChild(t)));
			}
		},
		m: function(e, t) {
			d3.m(e, t);
			var n = f3;
			if (n && e) {
				var r = t && typeof t.as == "string" ? t.as : "script", i = "link[rel=\"modulepreload\"][as=\"" + ur(r) + "\"][href=\"" + ur(e) + "\"]", a = i;
				switch (r) {
					case "audioworklet":
					case "paintworklet":
					case "serviceworker":
					case "sharedworker":
					case "worker":
					case "script": a = y3(e);
				}
				if (!c3.has(a) && (e = m({
					rel: "modulepreload",
					href: e
				}, t), c3.set(a, e), n.querySelector(i) === null)) {
					switch (r) {
						case "audioworklet":
						case "paintworklet":
						case "serviceworker":
						case "sharedworker":
						case "worker":
						case "script": if (n.querySelector(b3(a))) return;
					}
					r = n.createElement("link"), r4(r, "link", e), I(r), n.head.appendChild(r);
				}
			}
		},
		X: function(e, t) {
			d3.X(e, t);
			var n = f3;
			if (n && e) {
				var r = bn(n).hoistableScripts, i = y3(e), a = r.get(i);
				a || ((a = n.querySelector(b3(i))) || (e = m({
					src: e,
					async: !0
				}, t), (t = c3.get(i)) && w3(e, t), a = n.createElement("script"), I(a), r4(a, "link", e), n.head.appendChild(a)), a = {
					type: "script",
					instance: a,
					count: 1,
					state: null
				}, r.set(i, a));
			}
		},
		S: function(e, t, n) {
			d3.S(e, t, n);
			var r = f3;
			if (r && e) {
				var i = bn(r).hoistableStyles, a = h3(e);
				t ||= "default";
				var o = i.get(a);
				if (!o) {
					var s = {
						loading: 0,
						preload: null
					};
					if (o = r.querySelector(g3(a))) s.loading = 5;
					else {
						e = m({
							rel: "stylesheet",
							href: e,
							"data-precedence": t
						}, n), (n = c3.get(a)) && C3(e, n);
						var c = o = r.createElement("link");
						I(c), r4(c, "link", e), c._p = new Promise(function(e, t) {
							c.onload = e, c.onerror = t;
						}), c.addEventListener("load", function() {
							s.loading |= 1;
						}), c.addEventListener("error", function() {
							s.loading |= 2;
						}), s.loading |= 4, S3(o, t, r);
					}
					o = {
						type: "stylesheet",
						instance: o,
						count: 1,
						state: s
					}, i.set(a, o);
				}
			}
		},
		M: function(e, t) {
			d3.M(e, t);
			var n = f3;
			if (n && e) {
				var r = bn(n).hoistableScripts, i = y3(e), a = r.get(i);
				a || ((a = n.querySelector(b3(i))) || (e = m({
					src: e,
					async: !0,
					type: "module"
				}, t), (t = c3.get(i)) && w3(e, t), a = n.createElement("script"), I(a), r4(a, "link", e), n.head.appendChild(a)), a = {
					type: "script",
					instance: a,
					count: 1,
					state: null
				}, r.set(i, a));
			}
		}
	};
	var f3 = typeof document > "u" ? null : document;
	function p3(e, t, n) {
		var r = f3;
		if (r && typeof t == "string" && t) {
			var i = ur(t);
			i = "link[rel=\"" + e + "\"][href=\"" + i + "\"]", typeof n == "string" && (i += "[crossorigin=\"" + n + "\"]"), l3.has(i) || (l3.add(i), e = {
				rel: e,
				crossOrigin: n,
				href: t
			}, r.querySelector(i) === null && (t = r.createElement("link"), r4(t, "link", e), I(t), r.head.appendChild(t)));
		}
	}
	function m3(e, t, n, r) {
		var i = (i = pe.current) ? u3(i) : null;
		if (!i) throw Error(s(446));
		switch (e) {
			case "meta":
			case "title": return null;
			case "style": return typeof n.precedence == "string" && typeof n.href == "string" ? (t = h3(n.href), n = bn(i).hoistableStyles, (r = n.get(t)) || (r = {
				type: "style",
				instance: null,
				count: 0,
				state: null
			}, n.set(t, r)), r) : {
				type: "void",
				instance: null,
				count: 0,
				state: null
			};
			case "link":
				if (n.rel === "stylesheet" && typeof n.href == "string" && typeof n.precedence == "string") {
					e = h3(n.href);
					var a = bn(i).hoistableStyles, o = a.get(e);
					if (o || (i = i.ownerDocument || i, o = {
						type: "stylesheet",
						instance: null,
						count: 0,
						state: {
							loading: 0,
							preload: null
						}
					}, a.set(e, o), (a = i.querySelector(g3(e))) && !a._p && (o.instance = a, o.state.loading = 5), c3.has(e) || (n = {
						rel: "preload",
						as: "style",
						href: n.href,
						crossOrigin: n.crossOrigin,
						integrity: n.integrity,
						media: n.media,
						hrefLang: n.hrefLang,
						referrerPolicy: n.referrerPolicy
					}, c3.set(e, n), a || v3(i, e, n, o.state))), t && r === null) throw Error(s(528, ""));
					return o;
				}
				if (t && r !== null) throw Error(s(529, ""));
				return null;
			case "script": return t = n.async, typeof (n = n.src) == "string" && t && typeof t != "function" && typeof t != "symbol" ? (t = y3(n), n = bn(i).hoistableScripts, (r = n.get(t)) || (r = {
				type: "script",
				instance: null,
				count: 0,
				state: null
			}, n.set(t, r)), r) : {
				type: "void",
				instance: null,
				count: 0,
				state: null
			};
			default: throw Error(s(444, e));
		}
	}
	function h3(e) {
		return "href=\"" + ur(e) + "\"";
	}
	function g3(e) {
		return "link[rel=\"stylesheet\"][" + e + "]";
	}
	function _3(e) {
		return m({}, e, {
			"data-precedence": e.precedence,
			precedence: null
		});
	}
	function v3(e, t, n, r) {
		e.querySelector("link[rel=\"preload\"][as=\"style\"][" + t + "]") ? r.loading = 1 : (t = e.createElement("link"), r.preload = t, t.addEventListener("load", function() {
			return r.loading |= 1;
		}), t.addEventListener("error", function() {
			return r.loading |= 2;
		}), r4(t, "link", n), I(t), e.head.appendChild(t));
	}
	function y3(e) {
		return "[src=\"" + ur(e) + "\"]";
	}
	function b3(e) {
		return "script[async]" + e;
	}
	function x3(e, t, n) {
		if (t.count++, t.instance === null) switch (t.type) {
			case "style":
				var r = e.querySelector("style[data-href~=\"" + ur(n.href) + "\"]");
				if (r) return t.instance = r, I(r), r;
				var i = m({}, n, {
					"data-href": n.href,
					"data-precedence": n.precedence,
					href: null,
					precedence: null
				});
				return r = (e.ownerDocument || e).createElement("style"), I(r), r4(r, "style", i), S3(r, n.precedence, e), t.instance = r;
			case "stylesheet":
				i = h3(n.href);
				var a = e.querySelector(g3(i));
				if (a) return t.state.loading |= 4, t.instance = a, I(a), a;
				r = _3(n), (i = c3.get(i)) && C3(r, i), a = (e.ownerDocument || e).createElement("link"), I(a);
				var o = a;
				return o._p = new Promise(function(e, t) {
					o.onload = e, o.onerror = t;
				}), r4(a, "link", r), t.state.loading |= 4, S3(a, n.precedence, e), t.instance = a;
			case "script": return a = y3(n.src), (i = e.querySelector(b3(a))) ? (t.instance = i, I(i), i) : (r = n, (i = c3.get(a)) && (r = m({}, n), w3(r, i)), e = e.ownerDocument || e, i = e.createElement("script"), I(i), r4(i, "link", r), e.head.appendChild(i), t.instance = i);
			case "void": return null;
			default: throw Error(s(443, t.type));
		}
		else t.type === "stylesheet" && !(t.state.loading & 4) && (r = t.instance, t.state.loading |= 4, S3(r, n.precedence, e));
		return t.instance;
	}
	function S3(e, t, n) {
		for (var r = n.querySelectorAll("link[rel=\"stylesheet\"][data-precedence],style[data-precedence]"), i = r.length ? r[r.length - 1] : null, a = i, o = 0; o < r.length; o++) {
			var s = r[o];
			if (s.dataset.precedence === t) a = s;
			else if (a !== i) break;
		}
		a ? a.parentNode.insertBefore(e, a.nextSibling) : (t = n.nodeType === 9 ? n.head : n).insertBefore(e, t.firstChild);
	}
	function C3(e, t) {
		e.crossOrigin ??= t.crossOrigin, e.referrerPolicy ??= t.referrerPolicy, e.title ??= t.title;
	}
	function w3(e, t) {
		e.crossOrigin ??= t.crossOrigin, e.referrerPolicy ??= t.referrerPolicy, e.integrity ??= t.integrity;
	}
	var T3 = null;
	function E3(e, t, n) {
		if (T3 === null) {
			var r = /* @__PURE__ */ new Map(), i = T3 = /* @__PURE__ */ new Map();
			i.set(n, r);
		} else i = T3, (r = i.get(n)) || (r = /* @__PURE__ */ new Map(), i.set(n, r));
		if (r.has(e)) return r;
		for (r.set(e, null), n = n.getElementsByTagName(e), i = 0; i < n.length; i++) {
			var a = n[i];
			if (!(a[hn] || a[cn] || e === "link" && a.getAttribute("rel") === "stylesheet") && a.namespaceURI !== "http://www.w3.org/2000/svg") {
				var o = a.getAttribute(t) || "";
				o = e + o;
				var s = r.get(o);
				s ? s.push(a) : r.set(o, [a]);
			}
		}
		return r;
	}
	function e6(e, t, n) {
		(e = e.ownerDocument || e).head.insertBefore(n, t === "title" ? e.querySelector("head > title") : null);
	}
	function t6(e, t, n) {
		if (n === 1 || t.itemProp != null) return !1;
		switch (e) {
			case "meta":
			case "title": return !0;
			case "style":
				if (typeof t.precedence != "string" || typeof t.href != "string" || t.href === "") break;
				return !0;
			case "link":
				if (typeof t.rel != "string" || typeof t.href != "string" || t.href === "" || t.onLoad || t.onError) break;
				return t.rel !== "stylesheet" || (e = t.disabled, typeof t.precedence == "string" && e == null);
			case "script": if (t.async && typeof t.async != "function" && typeof t.async != "symbol" && !t.onLoad && !t.onError && t.src && typeof t.src == "string") return !0;
		}
		return !1;
	}
	function n6(e) {
		return !(e.type === "stylesheet" && !(e.state.loading & 3));
	}
	function r6(e, t, n, r) {
		if (n.type === "stylesheet" && (typeof r.media != "string" || !1 !== matchMedia(r.media).matches) && !(n.state.loading & 4)) {
			if (n.instance === null) {
				var i = h3(r.href), a = t.querySelector(g3(i));
				if (a) {
					typeof (t = a._p) == "object" && t && typeof t.then == "function" && (e.count++, e = o6.bind(e), t.then(e, e)), n.state.loading |= 4, n.instance = a, I(a);
					return;
				}
				a = t.ownerDocument || t, r = _3(r), (i = c3.get(i)) && C3(r, i), a = a.createElement("link"), I(a);
				var o = a;
				o._p = new Promise(function(e, t) {
					o.onload = e, o.onerror = t;
				}), r4(a, "link", r), n.instance = a;
			}
			e.stylesheets === null && (e.stylesheets = /* @__PURE__ */ new Map()), e.stylesheets.set(n, t), (t = n.state.preload) && !(n.state.loading & 3) && (e.count++, n = o6.bind(e), t.addEventListener("load", n), t.addEventListener("error", n));
		}
	}
	var i6 = 0;
	function a6(e, t) {
		return e.stylesheets && e.count === 0 && c6(e, e.stylesheets), 0 < e.count || 0 < e.imgCount ? function(n) {
			var r = setTimeout(function() {
				if (e.stylesheets && c6(e, e.stylesheets), e.unsuspend) {
					var t = e.unsuspend;
					e.unsuspend = null, t();
				}
			}, 6e4 + t);
			0 < e.imgBytes && i6 === 0 && (i6 = 62500 * o4());
			var i = setTimeout(function() {
				if (e.waitingForImages = !1, e.count === 0 && (e.stylesheets && c6(e, e.stylesheets), e.unsuspend)) {
					var t = e.unsuspend;
					e.unsuspend = null, t();
				}
			}, (e.imgBytes > i6 ? 50 : 800) + t);
			return e.unsuspend = n, function() {
				e.unsuspend = null, clearTimeout(r), clearTimeout(i);
			};
		} : null;
	}
	function o6() {
		if (this.count--, this.count === 0 && (this.imgCount === 0 || !this.waitingForImages)) {
			if (this.stylesheets) c6(this, this.stylesheets);
			else if (this.unsuspend) {
				var e = this.unsuspend;
				this.unsuspend = null, e();
			}
		}
	}
	var s6 = null;
	function c6(e, t) {
		e.stylesheets = null, e.unsuspend !== null && (e.count++, s6 = /* @__PURE__ */ new Map(), t.forEach(l6, e), s6 = null, o6.call(e));
	}
	function l6(e, t) {
		if (!(t.state.loading & 4)) {
			var n = s6.get(e);
			if (n) var r = n.get(null);
			else {
				n = /* @__PURE__ */ new Map(), s6.set(e, n);
				for (var i = e.querySelectorAll("link[data-precedence],style[data-precedence]"), a = 0; a < i.length; a++) {
					var o = i[a];
					(o.nodeName === "LINK" || o.getAttribute("media") !== "not all") && (n.set(o.dataset.precedence, o), r = o);
				}
				r && n.set(null, r);
			}
			i = t.instance, o = i.getAttribute("data-precedence"), (a = n.get(o) || r) === r && n.set(null, i), n.set(o, i), this.count++, r = o6.bind(this), i.addEventListener("load", r), i.addEventListener("error", r), a ? a.parentNode.insertBefore(i, a.nextSibling) : (e = e.nodeType === 9 ? e.head : e).insertBefore(i, e.firstChild), t.state.loading |= 4;
		}
	}
	var u6 = {
		$$typeof: S,
		Provider: null,
		Consumer: null,
		_currentValue: ce,
		_currentValue2: ce,
		_threadCount: 0
	};
	function d6(e, t, n, r, i, a, o, s, c) {
		this.tag = 1, this.containerInfo = e, this.pingCache = this.current = this.pendingChildren = null, this.timeoutHandle = -1, this.callbackNode = this.next = this.pendingContext = this.context = this.cancelPendingCommit = null, this.callbackPriority = 0, this.expirationTimes = F(-1), this.entangledLanes = this.shellSuspendCounter = this.errorRecoveryDisabledLanes = this.expiredLanes = this.warmLanes = this.pingedLanes = this.suspendedLanes = this.pendingLanes = 0, this.entanglements = F(0), this.hiddenUpdates = F(null), this.identifierPrefix = r, this.onUncaughtError = i, this.onCaughtError = a, this.onRecoverableError = o, this.pooledCache = null, this.pooledCacheLanes = 0, this.formState = c, this.incompleteTransitions = /* @__PURE__ */ new Map();
	}
	function f6(e, t, n, r, i, a, o, s, c, l, u, d) {
		return e = new d6(e, t, n, o, c, l, u, d, s), t = 1, !0 === a && (t |= 24), a = ac(3, null, null, t), e.current = a, a.stateNode = e, t = iu(), t.refCount++, e.pooledCache = t, t.refCount++, a.memoizedState = {
			element: r,
			isDehydrated: n,
			cache: t
		}, ud(a), e;
	}
	function p6(e, t, n, r, i, a) {
		i = function(e) {
			return e ? e = rc : rc;
		}(i), r.context === null ? r.context = i : r.pendingContext = i, r = fd(t), r.payload = { element: n }, (a = a === void 0 ? null : a) !== null && (r.callback = a), (n = pd(e, r, t)) !== null && (pv(n, e, t), md(n, e, t));
	}
	function m6(e, t) {
		if ((e = e.memoizedState) !== null && e.dehydrated !== null) {
			var n = e.retryLane;
			e.retryLane = n !== 0 && n < t ? n : t;
		}
	}
	function h6(e, t) {
		m6(e, t), (e = e.alternate) && m6(e, t);
	}
	function g6(e) {
		if (e.tag === 13 || e.tag === 31) {
			var t = ec(e, 67108864);
			t !== null && pv(t, e, 67108864), h6(e, 67108864);
		}
	}
	function _6(e) {
		if (e.tag === 13 || e.tag === 31) {
			var t = dv();
			t = nn(t);
			var n = ec(e, t);
			n !== null && pv(n, e, t), h6(e, t);
		}
	}
	var v6 = !0;
	function y6(e, t, n, r) {
		var i = D.T;
		D.T = null;
		var a = O.p;
		try {
			O.p = 2, x6(e, t, n, r);
		} finally {
			O.p = a, D.T = i;
		}
	}
	function b6(e, t, n, r) {
		var i = D.T;
		D.T = null;
		var a = O.p;
		try {
			O.p = 8, x6(e, t, n, r);
		} finally {
			O.p = a, D.T = i;
		}
	}
	function x6(e, t, n, r) {
		if (v6) {
			var i = S6(r);
			if (i === null) b2(e, t, r, C6, n), sb(e, r);
			else if (lb(i, e, t, n, r)) r.stopPropagation();
			else if (sb(e, r), t & 4 && -1 < ob.indexOf(e)) {
				for (; i !== null;) {
					var a = vn(i);
					if (a !== null) switch (a.tag) {
						case 3:
							if ((a = a.stateNode).current.memoizedState.isDehydrated) {
								var o = yt(a.pendingLanes);
								if (o !== 0) {
									var s = a;
									for (s.pendingLanes |= 2, s.entangledLanes |= 2; o;) {
										var c = 1 << 31 - mt(o);
										s.entanglements[1] |= c, o &= ~c;
									}
									e2(a), !(K & 6) && (E0 = it() + 500, t2(0, !1));
								}
							}
							break;
						case 31:
						case 13: (s = ec(a, 2)) !== null && pv(s, a, 2), vv(), h6(a, 2);
					}
					if ((a = S6(r)) === null && b2(e, t, r, C6, n), a === i) break;
					i = a;
				}
				i !== null && r.stopPropagation();
			} else b2(e, t, r, null, n);
		}
	}
	function S6(e) {
		return e = Er(e), w6(e);
	}
	var C6 = null;
	function w6(e) {
		if (C6 = null, (e = _n(e)) !== null) {
			var t = c(e);
			if (t === null) e = null;
			else {
				var n = t.tag;
				if (n === 13) {
					if ((e = l(t)) !== null) return e;
					e = null;
				} else if (n === 31) {
					if ((e = u(t)) !== null) return e;
					e = null;
				} else if (n === 3) {
					if (t.stateNode.current.memoizedState.isDehydrated) return t.tag === 3 ? t.stateNode.containerInfo : null;
					e = null;
				} else t !== e && (e = null);
			}
		}
		return C6 = e, null;
	}
	function T6(e) {
		switch (e) {
			case "beforetoggle":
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
			case "toggle":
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
			case "selectstart": return 2;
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
			case "touchmove":
			case "wheel":
			case "mouseenter":
			case "mouseleave":
			case "pointerenter":
			case "pointerleave": return 8;
			case "message": switch (at()) {
				case ot: return 2;
				case st: return 8;
				case ct:
				case lt: return 32;
				case M: return 268435456;
				default: return 32;
			}
			default: return 32;
		}
	}
	var E6 = !1, eb = null, tb = null, nb = null, rb = /* @__PURE__ */ new Map(), ib = /* @__PURE__ */ new Map(), ab = [], ob = "mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(" ");
	function sb(e, t) {
		switch (e) {
			case "focusin":
			case "focusout":
				eb = null;
				break;
			case "dragenter":
			case "dragleave":
				tb = null;
				break;
			case "mouseover":
			case "mouseout":
				nb = null;
				break;
			case "pointerover":
			case "pointerout":
				rb.delete(t.pointerId);
				break;
			case "gotpointercapture":
			case "lostpointercapture": ib.delete(t.pointerId);
		}
	}
	function cb(e, t, n, r, i, a) {
		return e === null || e.nativeEvent !== a ? (e = {
			blockedOn: t,
			domEventName: n,
			eventSystemFlags: r,
			nativeEvent: a,
			targetContainers: [i]
		}, t !== null && (t = vn(t)) !== null && g6(t), e) : (e.eventSystemFlags |= r, t = e.targetContainers, i !== null && t.indexOf(i) === -1 && t.push(i), e);
	}
	function lb(e, t, n, r, i) {
		switch (t) {
			case "focusin": return eb = cb(eb, e, t, n, r, i), !0;
			case "dragenter": return tb = cb(tb, e, t, n, r, i), !0;
			case "mouseover": return nb = cb(nb, e, t, n, r, i), !0;
			case "pointerover":
				var a = i.pointerId;
				return rb.set(a, cb(rb.get(a) || null, e, t, n, r, i)), !0;
			case "gotpointercapture": return a = i.pointerId, ib.set(a, cb(ib.get(a) || null, e, t, n, r, i)), !0;
		}
		return !1;
	}
	function ub(e) {
		var t = _n(e.target);
		if (t !== null) {
			var n = c(t);
			if (n !== null) {
				if ((t = n.tag) === 13) {
					if ((t = l(n)) !== null) {
						e.blockedOn = t, on(e.priority, function() {
							_6(n);
						});
						return;
					}
				} else if (t === 31) {
					if ((t = u(n)) !== null) {
						e.blockedOn = t, on(e.priority, function() {
							_6(n);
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
	function db(e) {
		if (e.blockedOn !== null) return !1;
		for (var t = e.targetContainers; 0 < t.length;) {
			var n = S6(e.nativeEvent);
			if (n === null) {
				n = e.nativeEvent;
				var r = new n.constructor(n.type, n);
				Tr = r, n.target.dispatchEvent(r), Tr = null;
			} else return (t = vn(n)) !== null && g6(t), e.blockedOn = n, !1;
			t.shift();
		}
		return !0;
	}
	function fb(e, t, n) {
		db(e) && n.delete(t);
	}
	function pb() {
		E6 = !1, eb !== null && db(eb) && (eb = null), tb !== null && db(tb) && (tb = null), nb !== null && db(nb) && (nb = null), rb.forEach(fb), ib.forEach(fb);
	}
	function mb(e, n) {
		e.blockedOn === n && (e.blockedOn = null, E6 || (E6 = !0, t.unstable_scheduleCallback(t.unstable_NormalPriority, pb)));
	}
	var hb = null;
	function gb(e) {
		hb !== e && (hb = e, t.unstable_scheduleCallback(t.unstable_NormalPriority, function() {
			hb === e && (hb = null);
			for (var t = 0; t < e.length; t += 3) {
				var n = e[t], r = e[t + 1], i = e[t + 2];
				if (typeof r != "function") {
					if (w6(r || n) === null) continue;
					break;
				}
				var a = vn(n);
				a !== null && (e.splice(t, 3), t -= 3, Sm(a, {
					pending: !0,
					data: i,
					method: n.method,
					action: r
				}, r, i));
			}
		}));
	}
	function _b(e) {
		function t(t) {
			return mb(t, e);
		}
		eb !== null && mb(eb, e), tb !== null && mb(tb, e), nb !== null && mb(nb, e), rb.forEach(t), ib.forEach(t);
		for (var n = 0; n < ab.length; n++) {
			var r = ab[n];
			r.blockedOn === e && (r.blockedOn = null);
		}
		for (; 0 < ab.length && (n = ab[0]).blockedOn === null;) ub(n), n.blockedOn === null && ab.shift();
		if ((n = (e.ownerDocument || e).$$reactFormReplay) != null) for (r = 0; r < n.length; r += 3) {
			var i = n[r], a = n[r + 1], o = i[ln] || null;
			if (typeof a == "function") o || gb(n);
			else if (o) {
				var s = null;
				if (a && a.hasAttribute("formAction")) {
					if (i = a, o = a[ln] || null) s = o.formAction;
					else if (w6(i) !== null) continue;
				} else s = o.action;
				typeof s == "function" ? n[r + 1] = s : (n.splice(r, 3), r -= 3), gb(n);
			}
		}
	}
	function vb() {
		function e(e) {
			e.canIntercept && e.info === "react-transition" && e.intercept({
				handler: function() {
					return new Promise(function(e) {
						return i = e;
					});
				},
				focusReset: "manual",
				scroll: "manual"
			});
		}
		function t() {
			i !== null && (i(), i = null), r || setTimeout(n, 20);
		}
		function n() {
			if (!r && !navigation.transition) {
				var e = navigation.currentEntry;
				e && e.url != null && navigation.navigate(e.url, {
					state: e.getState(),
					info: "react-transition",
					history: "replace"
				});
			}
		}
		if (typeof navigation == "object") {
			var r = !1, i = null;
			return navigation.addEventListener("navigate", e), navigation.addEventListener("navigatesuccess", t), navigation.addEventListener("navigateerror", t), setTimeout(n, 100), function() {
				r = !0, navigation.removeEventListener("navigate", e), navigation.removeEventListener("navigatesuccess", t), navigation.removeEventListener("navigateerror", t), i !== null && (i(), i = null);
			};
		}
	}
	function yb(e) {
		this._internalRoot = e;
	}
	bb.prototype.render = yb.prototype.render = function(e) {
		var t = this._internalRoot;
		if (t === null) throw Error(s(409));
		p6(t.current, dv(), e, t, null, null);
	}, bb.prototype.unmount = yb.prototype.unmount = function() {
		var e = this._internalRoot;
		if (e !== null) {
			this._internalRoot = null;
			var t = e.containerInfo;
			p6(e.current, 2, null, e, null, null), vv(), t[un] = null;
		}
	};
	function bb(e) {
		this._internalRoot = e;
	}
	bb.prototype.unstable_scheduleHydration = function(e) {
		if (e) {
			var t = an();
			e = {
				blockedOn: null,
				target: e,
				priority: t
			};
			for (var n = 0; n < ab.length && t !== 0 && t < ab[n].priority; n++);
			ab.splice(n, 0, e), n === 0 && ub(e);
		}
	};
	var xb = r.version;
	if (xb !== "19.2.8") throw Error(s(527, xb, "19.2.8"));
	O.findDOMNode = function(e) {
		var t = e._reactInternals;
		if (t === void 0) throw typeof e.render == "function" ? Error(s(188)) : (e = Object.keys(e).join(","), Error(s(268, e)));
		return e = f(t), e = e === null ? null : p(e), e = e === null ? null : e.stateNode;
	};
	var Sb = {
		bundleType: 0,
		version: "19.2.8",
		rendererPackageName: "react-dom",
		currentDispatcherRef: D,
		reconcilerVersion: "19.2.8"
	};
	if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u") {
		var Cb = __REACT_DEVTOOLS_GLOBAL_HOOK__;
		if (!Cb.isDisabled && Cb.supportsFiber) try {
			ft = Cb.inject(Sb), N = Cb;
		} catch {}
	}
	e.createRoot = function(e, t) {
		if (!e || e.nodeType !== 1 && e.nodeType !== 9 && e.nodeType !== 11) throw Error(s(299));
		var n = !1, r = "", i = vh, a = yh, o = bh;
		return t != null && (!0 === t.unstable_strictMode && (n = !0), t.identifierPrefix !== void 0 && (r = t.identifierPrefix), t.onUncaughtError !== void 0 && (i = t.onUncaughtError), t.onCaughtError !== void 0 && (a = t.onCaughtError), t.onRecoverableError !== void 0 && (o = t.onRecoverableError)), t = f6(e, 1, !1, null, null, n, r, null, i, a, o, vb), e[un] = t.current, v2(e), new yb(t);
	};
})), c = /* @__PURE__ */ e(((e, t) => {
	function n() {
		if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u" && typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE == "function") try {
			__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(n);
		} catch (e) {
			console.error(e);
		}
	}
	n(), t.exports = s();
})), l = n(), u = c();
function d(e, t) {
	let n = e.normalize("NFC").replace(/[. ]+$/g, "") || "qrcode";
	/^(con|prn|aux|nul|com[1-9]|lpt[1-9])(?:\.|$)/i.test(n) && (n = `qr-${n}`);
	let r = n, i = 2;
	for (; t.has(r.toLowerCase());) r = `${n}-${i++}`;
	return t.add(r.toLowerCase()), r;
}
// apps/qr-studio/src/utils/riskHeatmap.ts
function f(e, t) {
	let n = e.moduleCount, r = [], i = v(n, t), a = g(n), o = t.artistic || t.moduleScale < .7 ? "critical" : t.moduleScale < .9 || t.noise || t.texture || t.glow || t.patternPreset === "tech" ? "caution" : "low";
	for (let t = 0; t < n; t += 1) for (let s = 0; s < n; s += 1) {
		let c = e.modules[t * n + s] === 1;
		i && s >= i.start && s < i.end && t >= i.start && t < i.end ? r.push({
			x: s,
			y: t,
			risk: i.risk,
			reason: "Logo coverage"
		}) : m(s, t, n) ? r.push({
			x: s,
			y: t,
			risk: "critical",
			reason: "Finder pattern"
		}) : _(s, t, n, a) ? r.push({
			x: s,
			y: t,
			risk: "critical",
			reason: "Alignment pattern"
		}) : h(s, t, n) ? r.push({
			x: s,
			y: t,
			risk: "caution",
			reason: "Timing or format data"
		}) : c && r.push({
			x: s,
			y: t,
			risk: o,
			reason: o === "low" ? "Data module" : "Styled data module"
		});
	}
	return r;
}
function p(e, t, n) {
	if (t.angle === 0) return e;
	let r = new Map(e.map((e) => [`${e.x}-${e.y}`, e]));
	for (let e = 0; e < n; e += 1) for (let i = 0; i < n; i += 1) {
		let a = t.moduleRisks[e * n + i];
		if (a === "low") continue;
		let o = `${i}-${e}`, s = r.get(o);
		s ? (b(a) > b(s.risk) && (s.risk = a), s.reason = `${s.reason}; ${y(a).toLowerCase()}`) : r.set(o, {
			x: i,
			y: e,
			risk: a,
			reason: y(a)
		});
	}
	return [...r.values()].sort((e, t) => e.y - t.y || e.x - t.x);
}
function m(e, t, n) {
	return e < 7 && t < 7 || e >= n - 7 && t < 7 || e < 7 && t >= n - 7;
}
function h(e, t, n) {
	let r = e === 6 && t >= 8 && t < n - 8 || t === 6 && e >= 8 && e < n - 8, i = e === 8 && (t < 9 || t >= n - 8) || t === 8 && (e < 9 || e >= n - 8);
	return r || i;
}
function g(e) {
	let t = Math.round((e - 17) / 4);
	if (t <= 1) return [];
	let n = Math.floor(t / 7) + 2, r = t === 32 ? 26 : Math.ceil((t * 4 + n * 2 + 1) / (n * 2 - 2)) * 2, i = [6];
	for (let t = n - 2; t >= 0; --t) i.push(e - 7 - t * r);
	return i;
}
function _(e, t, n, r) {
	return r.some((i) => r.some((r) => i === 6 && r === 6 || i === 6 && r === n - 7 || i === n - 7 && r === 6 ? !1 : Math.abs(e - i) <= 2 && Math.abs(t - r) <= 2));
}
function v(e, t) {
	if (!t.logoDataUrl) return null;
	let n = t.logoSafeMode ? .2 : .3, r = Math.max(3, Math.round(e * Math.min(n, Math.max(.08, t.logoSize)))), i = Math.floor((e - r) / 2);
	return {
		start: i,
		end: i + r,
		risk: !t.logoSafeMode || t.logoSize > .2 ? "critical" : "caution"
	};
}
function y(e) {
	return e === "critical" ? "Critical camera-perspective compression" : "Camera-perspective compression";
}
function b(e) {
	return e === "critical" ? 2 : +(e === "caution");
}
var x = [
	"Segoe UI",
	"Georgia",
	"Courier New",
	"Trebuchet MS",
	"Impact"
], S = [
	"regular",
	"medium",
	"semibold",
	"bold"
], C = [
	"circle",
	"rounded-square",
	"squircle",
	"capsule"
];
function ee(e) {
	let t = [], n = (typeof e.text == "string" ? e.text : "").toUpperCase(), r = [...n].filter((e) => /^[A-Z0-9 ._-]$/.test(e)).join("").replace(/\s+/g, " ").trimStart();
	r !== n && t.push("Only A-Z, 0-9, spaces, period, dash, and underscore are allowed.");
	let i = r.slice(0, 12);
	r.length > 12 && t.push("Text was limited to 12 characters."), i.length > 8 && t.push("Long text may reduce clarity.");
	let a = ie(e.fontSize, 24), o = E(a, 10, 128);
	o !== a && t.push("Font size was limited to 10–128px.");
	let s = ie(e.padding, .15), c = E(s, .1, .2);
	c !== s && t.push("Padding was limited to 10%–20%.");
	let l = re(e.backgroundColor) ? e.backgroundColor : "#000000", u = x.includes(e.fontFamily) ? e.fontFamily : "Segoe UI", d = S.includes(e.fontWeight) ? e.fontWeight : "bold", f = C.includes(e.backgroundShape) ? e.backgroundShape : "rounded-square", p = e.autoContrast !== !1, m = re(e.color) ? e.color : T(l);
	return {
		settings: {
			text: i,
			fontFamily: u,
			fontWeight: d,
			fontSize: o,
			color: p ? T(l) : m,
			backgroundShape: f,
			backgroundColor: l,
			padding: c,
			autoContrast: p,
			centered: !0
		},
		warnings: [...new Set(t)]
	};
}
function w(e) {
	var t;
	let n = ee(e);
	if (typeof document > "u") return {
		...n,
		dataUrl: ""
	};
	let r = document.createElement("canvas");
	r.width = 512, r.height = 512;
	let i = r.getContext("2d");
	if (!i) return {
		...n,
		dataUrl: ""
	};
	i.scale(2, 2), ne(i, n.settings.backgroundShape, n.settings.backgroundColor);
	let a = 256 * (1 - n.settings.padding * 2), o = (t = n.settings.fontFamily) === "Georgia" ? "Georgia, serif" : t === "Courier New" ? "\"Courier New\", monospace" : t === "Trebuchet MS" ? "\"Trebuchet MS\", sans-serif" : t === "Impact" ? "Impact, Haettenschweiler, sans-serif" : "\"Segoe UI\", sans-serif", s = function(e) {
		return {
			regular: 400,
			medium: 500,
			semibold: 600,
			bold: 700
		}[e];
	}(n.settings.fontWeight), c = n.settings.fontSize;
	i.font = `${s} ${c}px ${o}`;
	let l = i.measureText(n.settings.text || " ").width;
	return l > a && (c = Math.max(10, c * a / l)), c < n.settings.fontSize && n.warnings.push("Font size was reduced so the text stays inside the safe logo zone."), i.font = `${s} ${c}px ${o}`, i.fillStyle = n.settings.color, i.textAlign = "center", i.textBaseline = "middle", i.fillText(n.settings.text, 128, 128, a), {
		...n,
		warnings: [...new Set(n.warnings)],
		dataUrl: r.toDataURL("image/png")
	};
}
function te(e) {
	return e === "rounded-square" ? "rounded" : e;
}
function T(e) {
	let t = e.replace("#", ""), n = Number.parseInt(t.slice(0, 2), 16) || 0, r = Number.parseInt(t.slice(2, 4), 16) || 0, i = Number.parseInt(t.slice(4, 6), 16) || 0;
	return (n * 299 + r * 587 + i * 114) / 1e3 >= 145 ? "#000000" : "#FFFFFF";
}
function ne(e, t, n) {
	if (e.fillStyle = n, e.beginPath(), t === "circle") e.arc(128, 128, 128, 0, Math.PI * 2);
	else if (t === "capsule") {
		let t = 143.36;
		e.roundRect(0, 56.31999999999999, 256, t, t / 2);
	} else {
		let n = t === "squircle" ? 97.28 : 51.2;
		e.roundRect(0, 0, 256, 256, n);
	}
	e.fill();
}
function re(e) {
	return typeof e == "string" && /^#[0-9A-F]{6}$/i.test(e);
}
function ie(e, t) {
	return typeof e == "number" && Number.isFinite(e) ? e : t;
}
function E(e, t, n) {
	return Math.min(n, Math.max(t, e));
}
// apps/qr-studio/src/utils/frame.ts
var ae = [
	"rectangle",
	"rounded-rectangle",
	"squircle",
	"capsule",
	"circle",
	"outline",
	"thick-border",
	"glow",
	"shadow",
	"gradient-border",
	"pattern-border",
	"arrow-left",
	"arrow-right",
	"arrow-down",
	"camera",
	"phone",
	"tap-icon"
], oe = [
	"Segoe UI",
	"Georgia",
	"Courier New",
	"Trebuchet MS",
	"Impact"
], se = [
	"regular",
	"medium",
	"semibold",
	"bold"
], D = [
	"none",
	"dots",
	"stripes",
	"waves",
	"mesh",
	"grid"
], O = [
	"linear",
	"radial",
	"conic"
], ce = [
	"top-bottom",
	"left-right",
	"diagonal"
], le = [
	{
		id: "scan-me",
		label: "SCAN ME",
		patch: {
			text: "SCAN ME",
			style: "rounded-rectangle",
			color: "#111827"
		}
	},
	{
		id: "open",
		label: "OPEN",
		patch: {
			text: "OPEN",
			style: "outline",
			color: "#166534"
		}
	},
	{
		id: "menu",
		label: "MENU",
		patch: {
			text: "MENU",
			style: "capsule",
			color: "#7c2d12"
		}
	},
	{
		id: "wifi",
		label: "WIFI",
		patch: {
			text: "WIFI",
			style: "gradient-border",
			gradient: {
				enabled: !0,
				type: "linear",
				direction: "left-right",
				stops: ["#2563eb", "#06b6d4"]
			}
		}
	},
	{
		id: "pay",
		label: "PAY",
		patch: {
			text: "PAY",
			style: "thick-border",
			color: "#166534"
		}
	},
	{
		id: "join",
		label: "JOIN",
		patch: {
			text: "JOIN",
			style: "arrow-right",
			color: "#7c3aed"
		}
	}
];
function ue(e) {
	let t = [], n = (typeof e.text == "string" ? e.text : "").toUpperCase(), r = [...n].filter((e) => /^[A-Z0-9 ._-]$/.test(e)).join("").replace(/\s+/g, " ").trimStart();
	r !== n && t.push("Frame text allows only A-Z, 0-9, spaces, period, dash, and underscore.");
	let i = r.slice(0, 12);
	r.length > 12 && t.push("Frame text was limited to 12 characters."), i.length > 8 && t.push("Long frame text may reduce clarity.");
	let a = j(e.color) ? e.color : "#000000", o = (e.gradient?.stops ?? []).filter(j).slice(0, 6);
	for (; o.length < 2;) o.push(o.length ? a : "#16a34a");
	let s = {
		enabled: !!e.gradient?.enabled,
		type: pe(O, e.gradient?.type) ? e.gradient.type : "linear",
		direction: pe(ce, e.gradient?.direction) ? e.gradient.direction : "top-bottom",
		stops: o
	}, c = s.enabled ? function(e) {
		return [...e].sort((e, t) => A(e) - A(t))[0] ?? "#000000";
	}(s.stops) : a, l = e.autoContrast !== !1, u = j(e.textColor) ? e.textColor : T(c), d = l ? T(c) : u, f = de(e.thickness, .08), p = de(e.padding, .12), m = de(e.cornerRadius, .25), h = de(e.textSize, 18), g = de(e.patternOpacity, .2), _ = fe(f, .02, .15), v = fe(p, .06, .12), y = fe(m, 0, .5), b = fe(h, 10, 40), x = fe(g, .1, .4);
	return _ !== f && t.push("Frame thickness was limited to 2%-15%."), v !== p && t.push("Frame padding was limited to 6%-12%."), y !== m && t.push("Frame corner radius was limited to 50%."), b !== h && t.push("Frame text size was limited to 10-40px."), x !== g && t.push("Pattern opacity was limited to 10%-40%."), {
		settings: {
			enabled: !!e.enabled,
			style: ae.includes(e.style) ? e.style : "rounded-rectangle",
			thickness: _,
			color: a,
			gradient: s,
			cornerRadius: y,
			padding: v,
			text: i,
			textFont: oe.includes(e.textFont ?? "") ? e.textFont : "Segoe UI",
			textWeight: pe(se, e.textWeight) ? e.textWeight : "bold",
			textColor: d,
			textSize: b,
			autoContrast: l,
			pattern: pe(D, e.pattern) ? e.pattern : "none",
			patternOpacity: x,
			preset: typeof e.preset == "string" ? e.preset : null
		},
		warnings: [...new Set(t)]
	};
}
function k(e, t) {
	if (!t.enabled) return 0;
	let n = fe(Math.round(e * t.padding), 2, 8), r = e * t.thickness, i = t.text ? fe(t.textSize / 10, 1, 4) : 0, a = t.text || function(e) {
		return [
			"arrow-left",
			"arrow-right",
			"arrow-down",
			"camera",
			"phone",
			"tap-icon"
		].includes(e);
	}(t.style) ? Math.max(r * 2.5, i / .4) : r;
	return Math.ceil(n + Math.max(r / 2, a / 2) + 1);
}
function A(e) {
	let t = e.slice(1);
	return Number.parseInt(t.slice(0, 2), 16) * 299 + Number.parseInt(t.slice(2, 4), 16) * 587 + Number.parseInt(t.slice(4, 6), 16) * 114;
}
function j(e) {
	return typeof e == "string" && /^#[0-9A-F]{6}$/i.test(e);
}
function de(e, t) {
	return typeof e == "number" && Number.isFinite(e) ? e : t;
}
function fe(e, t, n) {
	return Math.min(n, Math.max(t, e));
}
function pe(e, t) {
	return typeof t == "string" && e.includes(t);
}
// apps/qr-studio/src/utils/previewDiagnostics.ts
var me = 2.05;
function he(e, t, n, r = 900 / me) {
	let i = Math.round(-n * 18) / 100, a = Math.round(r * me * 100) / 100;
	return `translate(${e.x}px, ${e.y}px) perspective(${a}px) rotateX(${i}deg) rotateY(${n}deg) scale(${t})`;
}
function ge(e, t) {
	let n = nt(t, 0, 55), r = e.moduleCount, i = 1 / r, a = [], o = [];
	for (let e = 0; e < r; e += 1) for (let t = 0; t < r; t += 1) {
		let s = [
			_e(t / r, e / r, n),
			_e((t + 1) / r, e / r, n),
			_e((t + 1) / r, (e + 1) / r, n),
			_e(t / r, (e + 1) / r, n)
		], c = [
			Te(s[0], s[1]),
			Te(s[1], s[2]),
			Te(s[2], s[3]),
			Te(s[3], s[0])
		].map((e) => e / i), l = Math.min(...c), u = Ee(s) / (i * i);
		a.push({
			minimumScale: l,
			areaScale: u
		}), o.push(l < .52 || u < .42 ? "critical" : l < .76 || u < .68 ? "caution" : "low");
	}
	let s = a.map((e) => e.minimumScale).sort((e, t) => e - t), c = a.map((e) => e.areaScale).sort((e, t) => e - t), l = s[0] ?? 1, u = et(s, .1), d = et(c, .1), f = n === 0 ? 0 : Math.round(Math.max(0, 1 - u) * 38 + Math.max(0, .76 - l) * 38 + Math.max(0, .72 - d) * 22), p = nt(e.reliabilityScore - f, 0, 100), m = [];
	return n >= 18 && m.push("Move the camera closer to square-on so the far-side modules remain large enough to resolve."), o.includes("critical") ? m.push("The simulated camera angle critically compresses modules along the far edge.") : o.includes("caution") && m.push("Perspective compression is reducing module separation along the far edge."), {
		angle: n,
		score: p,
		label: p >= 85 ? "Excellent" : p >= 70 ? "Good" : p >= 50 ? "Fair" : "At risk",
		penalty: f,
		minimumScale: l,
		tenthPercentileScale: u,
		moduleRisks: o,
		suggestions: m
	};
}
function _e(e, t, n) {
	let r = tt(nt(n, 0, 55)), i = tt(-nt(n, 0, 55) * .18), a = e - .5, o = t - .5, s = a * Math.cos(r), c = -a * Math.sin(r), l = o * Math.cos(i) - c * Math.sin(i), u = me / (me - (o * Math.sin(i) + c * Math.cos(i)));
	return {
		x: s * u + .5,
		y: l * u + .5
	};
}
var ve = {
	medium: .15,
	quartile: .25,
	high: .3
};
function ye(e) {
	let t = e.moduleCount, n = t + 8, r = [];
	for (let n = 0; n < t; n += 1) for (let i = 0; i < t; i += 1) e.modules[n * t + i] === 1 && r.push(`M${i + 4} ${n + 4}h1v1h-1z`);
	return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${n} ${n}" role="img" aria-label="Raw unstyled QR code"><rect width="${n}" height="${n}" fill="#fff"/><path d="${r.join("")}" fill="#000" shape-rendering="crispEdges"/></svg>`;
}
function be(e) {
	let t = [];
	return e.transparent && t.push("The transparent background can reveal artwork behind the quiet zone."), e.gradientType !== "none" && e.gradientTarget === "quiet-zone" && t.push("A gradient is applied inside the quiet zone."), (e.noise || e.texture) && t.push("Texture or noise can add marks inside the quiet zone."), e.artistic && t.push("Artistic masking can reduce quiet-zone separation."), (e.glow || e.dropShadow) && t.push("Glow or shadow may spill into the quiet zone."), {
		violated: t.length > 0,
		reasons: t
	};
}
function xe(e, t) {
	let n = e.moduleCount, r = Se(n), i = Ce(n, r), a = Math.round(i.length * ve[t]), o = Math.max(0, i.length - a), s = new Set(i.slice(o).map(({ x: e, y: t }) => `${e}-${t}`)), c = [];
	for (let e = 0; e < n; e += 1) for (let t = 0; t < n; t += 1) {
		let i = e * n + t;
		c.push({
			x: t,
			y: e,
			kind: r[i] ? "function" : s.has(`${t}-${e}`) ? "correction" : "data"
		});
	}
	return c;
}
function Se(e) {
	let t = Array(e * e).fill(!1), n = (n, r) => {
		n >= 0 && r >= 0 && n < e && r < e && (t[r * e + n] = !0);
	}, r = (e, t, r, i) => {
		for (let a = t; a < t + i; a += 1) for (let t = e; t < e + r; t += 1) n(t, a);
	};
	r(0, 0, 9, 9), r(e - 8, 0, 8, 9), r(0, e - 8, 9, 8);
	for (let t = 0; t < e; t += 1) n(6, t), n(t, 6);
	for (let t of we(e)) for (let n of we(e)) n <= 8 && t <= 8 || n >= e - 8 && t <= 8 || n <= 8 && t >= e - 8 || r(n - 2, t - 2, 5, 5);
	for (let e = 0; e <= 8; e += 1) n(8, e), n(e, 8);
	for (let t = e - 8; t < e; t += 1) n(t, 8);
	for (let t = e - 7; t < e; t += 1) n(8, t);
	return n(8, e - 8), Math.round((e - 17) / 4) >= 7 && (r(e - 11, 0, 3, 6), r(0, e - 11, 6, 3)), t;
}
function Ce(e, t) {
	let n = [], r = !0;
	for (let i = e - 1; i > 0; i -= 2) {
		i === 6 && --i;
		for (let a = 0; a < e; a += 1) {
			let o = r ? e - 1 - a : a;
			for (let r = 0; r < 2; r += 1) {
				let a = i - r;
				t[o * e + a] || n.push({
					x: a,
					y: o
				});
			}
		}
		r = !r;
	}
	return n;
}
function we(e) {
	let t = Math.round((e - 17) / 4);
	if (t <= 1) return [];
	let n = Math.floor(t / 7) + 2, r = t === 32 ? 26 : Math.ceil((t * 4 + n * 2 + 1) / (n * 2 - 2)) * 2, i = [6];
	for (let t = n - 2; t >= 0; --t) i.push(e - 7 - t * r);
	return i;
}
function Te(e, t) {
	return Math.hypot(t.x - e.x, t.y - e.y);
}
function Ee(e) {
	let t = 0;
	for (let n = 0; n < e.length; n += 1) {
		let r = e[n], i = e[(n + 1) % e.length];
		t += r.x * i.y - i.x * r.y;
	}
	return Math.abs(t) / 2;
}
function et(e, t) {
	return e.length ? e[Math.min(e.length - 1, Math.max(0, Math.floor(e.length * t)))] : 1;
}
function tt(e) {
	return e * Math.PI / 180;
}
function nt(e, t, n) {
	return Math.min(n, Math.max(t, e));
}
// apps/qr-studio/src/utils/previewPan.ts
var rt = .55, it = 3.4, at = .15;
function ot(e, t) {
	return ct(Math.round((e + at * t) * 100) / 100, rt, it);
}
function st(e, t) {
	if (t.zoom <= 1) return {
		x: 0,
		y: 0
	};
	let n = Math.max(24, (t.frameWidth * t.zoom - t.stageWidth) / 2 + 24), r = Math.max(24, (t.frameHeight * t.zoom - t.stageHeight) / 2 + 24);
	return {
		x: ct(e.x, -n, n),
		y: ct(e.y, -r, r)
	};
}
function ct(e, t, n) {
	return Math.min(n, Math.max(t, e));
}
// node_modules/react/cjs/react-jsx-runtime.production.js
var lt = /* @__PURE__ */ e(((e) => {
	var t = Symbol.for("react.transitional.element");
	function n(e, n, r) {
		var i = null;
		if (r !== void 0 && (i = "" + r), n.key !== void 0 && (i = "" + n.key), "key" in n) for (var a in r = {}, n) a !== "key" && (r[a] = n[a]);
		else r = n;
		return n = r.ref, {
			$$typeof: t,
			type: e,
			key: i,
			ref: n === void 0 ? null : n,
			props: r
		};
	}
	e.Fragment = Symbol.for("react.fragment"), e.jsx = n, e.jsxs = n;
})), M = (/* @__PURE__ */ e(((e, t) => {
	t.exports = lt();
})))();
function ut(e) {
	let [t, n] = l.useState(!1), [r, i] = l.useState(!1), [a, o] = l.useState(!1), [s, c] = l.useState("styled"), [u, d] = l.useState(0), [m, h] = l.useState(900 / 2.05), [g, _] = l.useState({
		x: 0,
		y: 0
	}), [v, y] = l.useState(!1), b = l.useRef(null), x = l.useRef(null), S = l.useRef({
		pointerX: 0,
		pointerY: 0,
		panX: 0,
		panY: 0
	}), C = l.useRef({
		pointerId: -1,
		startedAt: 0,
		startX: 0,
		startY: 0,
		moved: !1
	}), ee = l.useRef({
		occurredAt: 0,
		x: 0,
		y: 0
	}), w = l.useRef(e.zoom), te = l.useRef(e.result?.svg), T = l.useRef(e.onZoomChange), ne = e.result?.moduleCount ?? 21, re = ne + 8, ie = s === "styled" ? k(ne, e.style.frame) : 0, E = re + ie * 2, ae = l.useMemo(() => e.result ? ge(e.result, u) : null, [e.result, u]), oe = l.useMemo(() => {
		if (!e.result) return [];
		let t = f(e.result, e.style);
		return ae ? p(t, ae, e.result.moduleCount) : t;
	}, [
		e.result,
		e.style,
		ae
	]), se = l.useMemo(() => e.result ? ye(e.result) : "", [e.result]), D = l.useMemo(() => e.result ? xe(e.result, e.errorCorrection) : [], [e.result, e.errorCorrection]), O = l.useMemo(() => be(e.style), [e.style]), ce = s === "raw" ? se : e.result?.svg ?? "", le = e.errorCorrection === "high" ? "H · about 30% recovery" : e.errorCorrection === "quartile" ? "Q · about 25% recovery" : "M · about 15% recovery", ue = ae?.score ?? 0, A = ue >= 85 ? "excellent" : ue >= 70 ? "good" : ue >= 50 ? "warning" : "risk", j = e.zoom > 1 && !!e.result?.svg;
	te.current = e.result?.svg, T.current = e.onZoomChange;
	let de = (t) => {
		let n = b.current, r = x.current;
		return !n || !r ? e.zoom <= 1 ? {
			x: 0,
			y: 0
		} : t : st(t, {
			zoom: e.zoom,
			stageWidth: n.clientWidth,
			stageHeight: n.clientHeight,
			frameWidth: r.offsetWidth,
			frameHeight: r.offsetHeight
		});
	};
	return l.useEffect(() => {
		w.current = e.zoom, _((e) => de(e)), e.zoom <= 1 && y(!1);
	}, [e.zoom, e.result?.svg]), l.useEffect(() => {
		let e = b.current;
		if (!e) return;
		let t = (e) => {
			if (!te.current || e.deltaY === 0) return;
			e.preventDefault();
			let t = ot(w.current, e.deltaY < 0 ? 1 : -1);
			t !== w.current && (w.current = t, T.current(t));
		};
		return e.addEventListener("wheel", t, { passive: !1 }), () => e.removeEventListener("wheel", t);
	}, []), l.useEffect(() => {
		let e = x.current;
		if (!e || typeof ResizeObserver > "u") return;
		let t = () => h(e.offsetWidth || 900 / 2.05);
		t();
		let n = new ResizeObserver(t);
		return n.observe(e), () => n.disconnect();
	}, [e.result?.svg]), /* @__PURE__ */ M.jsxs("section", {
		className: `qr-preview-pane simulation-${e.simulation}`,
		"aria-label": "Live QR preview",
		children: [
			/* @__PURE__ */ M.jsxs("header", {
				className: "qr-preview-toolbar",
				children: [/* @__PURE__ */ M.jsxs("div", { children: [/* @__PURE__ */ M.jsx("strong", { children: "Live preview" }), /* @__PURE__ */ M.jsx("span", { children: e.engineStatus })] }), /* @__PURE__ */ M.jsxs("div", {
					className: "qr-preview-controls",
					children: [
						/* @__PURE__ */ M.jsx("button", {
							type: "button",
							"aria-label": "Zoom out",
							disabled: e.zoom <= rt,
							onClick: () => e.onZoomChange(ot(e.zoom, -1)),
							children: "−"
						}),
						/* @__PURE__ */ M.jsxs("output", { children: [Math.round(e.zoom * 100), "%"] }),
						/* @__PURE__ */ M.jsx("button", {
							type: "button",
							"aria-label": "Zoom in",
							disabled: e.zoom >= it,
							onClick: () => e.onZoomChange(ot(e.zoom, 1)),
							children: "+"
						}),
						/* @__PURE__ */ M.jsx("button", {
							type: "button",
							className: e.showGrid ? "active" : "",
							"aria-pressed": e.showGrid,
							title: "Overlay QR module boundaries",
							onClick: () => e.onGridChange(!e.showGrid),
							children: "Grid"
						}),
						/* @__PURE__ */ M.jsx("button", {
							type: "button",
							onClick: () => e.onSimulationChange(e.simulation === "light" ? "dark" : "light"),
							children: e.simulation === "light" ? "Dark scene" : "Light scene"
						})
					]
				})]
			}),
			/* @__PURE__ */ M.jsx("div", {
				ref: b,
				className: `qr-preview-stage ${e.style.transparent ? "is-transparent" : ""} ${e.showGrid ? "show-grid" : ""} ${j ? "pannable" : ""} ${v ? "dragging" : ""}`,
				title: j ? "Use the mouse wheel to zoom. Click and drag to pan. Double-click to zoom all the way out." : "Use the mouse wheel to zoom. Double-click to zoom all the way in.",
				onPointerDown: (t) => {
					e.result?.svg && t.button === 0 && (t.preventDefault(), C.current = {
						pointerId: t.pointerId,
						startedAt: t.timeStamp,
						startX: t.clientX,
						startY: t.clientY,
						moved: !1
					}, j && (t.currentTarget.setPointerCapture(t.pointerId), S.current = {
						pointerX: t.clientX,
						pointerY: t.clientY,
						panX: g.x,
						panY: g.y
					}, y(!0)));
				},
				onPointerMove: (e) => {
					C.current.pointerId === e.pointerId && (Math.hypot(e.clientX - C.current.startX, e.clientY - C.current.startY) <= 4 || (C.current.moved = !0, j && (e.preventDefault(), _(de({
						x: S.current.panX + e.clientX - S.current.pointerX,
						y: S.current.panY + e.clientY - S.current.pointerY
					})))));
				},
				onPointerUp: (t) => {
					if (C.current.pointerId !== t.pointerId) return;
					t.currentTarget.hasPointerCapture(t.pointerId) && t.currentTarget.releasePointerCapture(t.pointerId), y(!1);
					let n = C.current;
					if (C.current.pointerId = -1, n.moved || t.timeStamp - n.startedAt > 500) {
						ee.current.occurredAt = 0;
						return;
					}
					let r = ee.current, i = Math.hypot(t.clientX - r.x, t.clientY - r.y);
					r.occurredAt && t.timeStamp - r.occurredAt <= 450 && i <= 28 ? (ee.current.occurredAt = 0, _({
						x: 0,
						y: 0
					}), e.onZoomChange(e.zoom >= 3.4 ? rt : it)) : ee.current = {
						occurredAt: t.timeStamp,
						x: t.clientX,
						y: t.clientY
					};
				},
				onPointerCancel: (e) => {
					e.currentTarget.hasPointerCapture(e.pointerId) && e.currentTarget.releasePointerCapture(e.pointerId), C.current.pointerId = -1, ee.current.occurredAt = 0, y(!1);
				},
				children: e.result?.svg ? /* @__PURE__ */ M.jsxs("div", {
					ref: x,
					className: "qr-svg-frame",
					style: {
						transform: he(g, e.zoom, u, m),
						"--qr-grid-count": re,
						"--qr-module-count": e.result.moduleCount,
						"--qr-grid-inset": `${ie * 100 / E}%`,
						"--qr-quiet-inset": `${(ie + 4) * 100 / E}%`,
						"--qr-quiet-size": `${400 / re}%`
					},
					children: [
						/* @__PURE__ */ M.jsx("div", {
							className: "qr-svg-content",
							dangerouslySetInnerHTML: { __html: ce }
						}),
						e.showGrid && /* @__PURE__ */ M.jsx("div", {
							className: "qr-module-grid",
							"aria-hidden": "true"
						}),
						t && /* @__PURE__ */ M.jsx("div", {
							className: "qr-risk-heatmap",
							"aria-hidden": "true",
							children: oe.map((e) => /* @__PURE__ */ M.jsx("i", {
								className: e.risk,
								style: {
									gridColumn: e.x + 1,
									gridRow: e.y + 1
								},
								title: e.reason
							}, `${e.x}-${e.y}`))
						}),
						r && /* @__PURE__ */ M.jsx("div", {
							className: `qr-quiet-zone-overlay ${O.violated ? "violation" : "safe"}`,
							"aria-hidden": "true",
							children: /* @__PURE__ */ M.jsx("span", { children: O.violated ? "Potential violation" : "Clear 4-module margin" })
						}),
						a && /* @__PURE__ */ M.jsx("div", {
							className: "qr-error-correction-overlay",
							"aria-hidden": "true",
							children: D.map((e) => /* @__PURE__ */ M.jsx("i", {
								className: e.kind,
								style: {
									gridColumn: e.x + 1,
									gridRow: e.y + 1
								}
							}, `${e.x}-${e.y}`))
						})
					]
				}) : /* @__PURE__ */ M.jsxs("div", {
					className: "qr-preview-empty",
					children: [
						/* @__PURE__ */ M.jsx("div", {
							className: "qr-empty-mark",
							children: "QR"
						}),
						/* @__PURE__ */ M.jsx("strong", { children: "Build your code" }),
						/* @__PURE__ */ M.jsx("p", { children: "Complete the Content tab to start the live preview." })
					]
				})
			}),
			j && /* @__PURE__ */ M.jsx("p", {
				className: "qr-pan-hint",
				children: "Use the mouse wheel to zoom. Click and drag the preview to move around."
			}),
			t && e.result && /* @__PURE__ */ M.jsxs("div", {
				className: "qr-heatmap-legend",
				role: "status",
				children: [
					/* @__PURE__ */ M.jsx("strong", { children: "Risk heatmap" }),
					/* @__PURE__ */ M.jsxs("span", { children: [/* @__PURE__ */ M.jsx("i", { className: "critical" }), "Critical scan structures"] }),
					/* @__PURE__ */ M.jsxs("span", { children: [/* @__PURE__ */ M.jsx("i", { className: "caution" }), "Caution / logo coverage"] }),
					/* @__PURE__ */ M.jsxs("span", { children: [/* @__PURE__ */ M.jsx("i", { className: "low" }), "Normal data modules"] })
				]
			}),
			r && e.result && /* @__PURE__ */ M.jsxs("div", {
				className: `qr-diagnostic-message ${O.violated ? "violation" : "safe"}`,
				role: "status",
				children: [/* @__PURE__ */ M.jsx("strong", { children: O.violated ? "Quiet-zone warning" : "Quiet zone is clear" }), /* @__PURE__ */ M.jsx("span", { children: O.violated ? O.reasons.join(" ") : "The required four-module margin is clear in the current design." })]
			}),
			a && e.result && /* @__PURE__ */ M.jsxs("div", {
				className: "qr-heatmap-legend qr-correction-legend",
				role: "status",
				children: [
					/* @__PURE__ */ M.jsx("strong", { children: le }),
					/* @__PURE__ */ M.jsxs("span", { children: [/* @__PURE__ */ M.jsx("i", { className: "function" }), "Function patterns"] }),
					/* @__PURE__ */ M.jsxs("span", { children: [/* @__PURE__ */ M.jsx("i", { className: "data" }), "Payload data"] }),
					/* @__PURE__ */ M.jsxs("span", { children: [/* @__PURE__ */ M.jsx("i", { className: "correction" }), "Recovery parity"] })
				]
			}),
			/* @__PURE__ */ M.jsxs("div", {
				className: "qr-reliability-card",
				children: [
					/* @__PURE__ */ M.jsxs("div", {
						className: "qr-reliability-heading",
						children: [/* @__PURE__ */ M.jsxs("span", { children: ["Scan reliability", u > 0 ? " · camera-adjusted" : ""] }), /* @__PURE__ */ M.jsxs("strong", {
							className: A,
							children: [
								ae?.label ?? "Waiting",
								" · ",
								ue,
								"%"
							]
						})]
					}),
					/* @__PURE__ */ M.jsx("div", {
						className: "qr-score-track",
						children: /* @__PURE__ */ M.jsx("i", {
							className: A,
							style: { width: `${ue}%` }
						})
					}),
					ae && u > 0 && /* @__PURE__ */ M.jsxs("p", {
						className: "qr-perspective-result",
						children: [
							ae.penalty,
							" point camera-perspective penalty · weakest modules retain ",
							Math.round(ae.minimumScale * 100),
							"% of their flat edge size."
						]
					}),
					[...e.result?.suggestions ?? [], ...ae?.suggestions ?? []].length ? /* @__PURE__ */ M.jsx("ul", { children: [...e.result?.suggestions ?? [], ...ae?.suggestions ?? []].map((e) => /* @__PURE__ */ M.jsx("li", { children: e }, e)) }) : null
				]
			}),
			/* @__PURE__ */ M.jsxs("div", {
				className: "qr-preview-download",
				children: [/* @__PURE__ */ M.jsxs("div", { children: [/* @__PURE__ */ M.jsx("strong", { children: "Make it yours. Take it anywhere." }), /* @__PURE__ */ M.jsx("span", { children: "PNG, SVG or PDF · Export settings on the left" })] }), /* @__PURE__ */ M.jsxs("button", {
					type: "button",
					disabled: !e.result,
					onClick: e.onDownload,
					children: ["Download QR code ", /* @__PURE__ */ M.jsx("span", {
						"aria-hidden": "true",
						children: "↗"
					})]
				})]
			}),
			/* @__PURE__ */ M.jsxs("details", {
				className: "qr-inspection",
				children: [/* @__PURE__ */ M.jsxs("summary", { children: ["Inspect scan reliability ", /* @__PURE__ */ M.jsx("span", { children: "Overlays & camera checks" })] }), /* @__PURE__ */ M.jsxs("div", {
					className: "qr-preview-analysis-controls",
					"aria-label": "Preview inspection controls",
					children: [
						/* @__PURE__ */ M.jsxs("div", {
							className: "qr-preview-mode",
							role: "group",
							"aria-label": "QR rendering mode",
							children: [/* @__PURE__ */ M.jsx("button", {
								type: "button",
								className: s === "raw" ? "active" : "",
								"aria-pressed": s === "raw",
								disabled: !e.result,
								onClick: () => c("raw"),
								children: "Raw"
							}), /* @__PURE__ */ M.jsx("button", {
								type: "button",
								className: s === "styled" ? "active" : "",
								"aria-pressed": s === "styled",
								disabled: !e.result,
								onClick: () => c("styled"),
								children: "Styled"
							})]
						}),
						/* @__PURE__ */ M.jsxs("label", {
							className: "qr-perspective-control",
							children: [/* @__PURE__ */ M.jsxs("span", { children: ["Camera perspective ", /* @__PURE__ */ M.jsxs("output", { children: [u, "°"] })] }), /* @__PURE__ */ M.jsx("input", {
								type: "range",
								min: "0",
								max: "55",
								step: "1",
								value: u,
								"aria-label": "Camera perspective distortion",
								disabled: !e.result,
								onInput: (e) => d(Number(e.currentTarget.value))
							})]
						}),
						/* @__PURE__ */ M.jsx("button", {
							type: "button",
							className: `${r ? "active" : ""} ${r && O.violated ? "violation" : ""}`,
							"aria-pressed": r,
							disabled: !e.result,
							onClick: () => i(!r),
							children: "Quiet zone"
						}),
						/* @__PURE__ */ M.jsx("button", {
							type: "button",
							className: a ? "active correction-active" : "",
							"aria-pressed": a,
							disabled: !e.result,
							onClick: () => {
								o(!a), a || n(!1);
							},
							children: "Error correction"
						}),
						/* @__PURE__ */ M.jsx("button", {
							type: "button",
							className: t ? "active heatmap-active" : "",
							"aria-pressed": t,
							disabled: !e.result,
							title: "Show scan-sensitive and risky QR areas",
							onClick: () => {
								n(!t), t || o(!1);
							},
							children: "Heatmap"
						})
					]
				})]
			})
		]
	});
}
// apps/qr-studio/src/components/BatchProgressDialog.tsx
function dt({ progress: e }) {
	let t = l.useRef(null), n = Math.round(e.current / Math.max(e.total, 1) * 100);
	return l.useEffect(() => {
		let e = t.current;
		return e && !e.open && e.showModal(), () => {
			e?.open && e.close();
		};
	}, []), /* @__PURE__ */ M.jsxs("dialog", {
		ref: t,
		className: "qr-progress-dialog",
		role: "alertdialog",
		"aria-modal": "true",
		"aria-labelledby": "qr-progress-dialog-title",
		"aria-describedby": "qr-progress-dialog-detail",
		onCancel: (e) => e.preventDefault(),
		children: [
			/* @__PURE__ */ M.jsx("div", {
				className: "qr-progress-spinner",
				"aria-hidden": "true"
			}),
			/* @__PURE__ */ M.jsx("h2", {
				id: "qr-progress-dialog-title",
				children: e.label
			}),
			/* @__PURE__ */ M.jsxs("div", {
				className: "qr-progress-summary",
				children: [/* @__PURE__ */ M.jsx("span", { children: "Batch export in progress" }), /* @__PURE__ */ M.jsxs("strong", { children: [n, "%"] })]
			}),
			/* @__PURE__ */ M.jsx("progress", {
				value: e.current,
				max: e.total,
				"aria-label": `Batch export ${n}% complete`
			}),
			/* @__PURE__ */ M.jsx("p", {
				id: "qr-progress-dialog-detail",
				children: e.detail
			}),
			/* @__PURE__ */ M.jsx("small", { children: "Please keep this page open. The download will start automatically when the ZIP is ready." })
		]
	});
}
// apps/qr-studio/src/components/CsvErrorDialog.tsx
function ft({ message: e, onClose: t }) {
	let n = l.useRef(null);
	return l.useEffect(() => {
		let e = n.current;
		return e && !e.open && e.showModal(), () => {
			e?.open && e.close();
		};
	}, []), /* @__PURE__ */ M.jsxs("dialog", {
		ref: n,
		className: "qr-csv-dialog",
		role: "alertdialog",
		"aria-modal": "true",
		"aria-labelledby": "qr-csv-dialog-title",
		"aria-describedby": "qr-csv-dialog-message",
		onCancel: (e) => {
			e.preventDefault(), t();
		},
		children: [
			/* @__PURE__ */ M.jsx("div", {
				className: "qr-csv-dialog-icon",
				"aria-hidden": "true",
				children: "!"
			}),
			/* @__PURE__ */ M.jsx("h2", {
				id: "qr-csv-dialog-title",
				children: "CSV file could not be loaded"
			}),
			/* @__PURE__ */ M.jsx("p", {
				id: "qr-csv-dialog-message",
				children: e
			}),
			/* @__PURE__ */ M.jsx("p", {
				className: "qr-csv-dialog-help",
				children: "Check that the file:"
			}),
			/* @__PURE__ */ M.jsxs("ul", { children: [
				/* @__PURE__ */ M.jsxs("li", { children: [
					"Is a CSV file with ",
					/* @__PURE__ */ M.jsx("code", { children: "name,data" }),
					" columns"
				] }),
				/* @__PURE__ */ M.jsx("li", { children: "Has one QR value per row" }),
				/* @__PURE__ */ M.jsx("li", { children: "Contains no more than 250 data rows" })
			] }),
			/* @__PURE__ */ M.jsx("button", {
				type: "button",
				className: "qr-primary-action",
				autoFocus: !0,
				onClick: t,
				children: "Close"
			})
		]
	});
}
// apps/qr-studio/src/utils/privateInput.ts
var N = {
	spellCheck: !1,
	autoCorrect: "off",
	autoCapitalize: "off",
	autoComplete: "off",
	writingsuggestions: "false",
	"data-gramm": "false",
	"data-gramm_editor": "false",
	"data-enable-grammarly": "false"
}, pt = [
	["url", "URL"],
	["text", "Text"],
	["wifi", "Wi-Fi"],
	["vcard", "vCard"],
	["email", "Email"],
	["sms", "SMS"],
	["geo", "Geo"],
	["calendar", "Calendar"],
	["totp", "TOTP"],
	["crypto", "Crypto"],
	["social", "Social"]
];
function mt({ qrType: e, values: t, error: n, onTypeChange: r, onValueChange: i }) {
	let [a, o] = l.useState("");
	return /* @__PURE__ */ M.jsxs("div", {
		className: "qr-panel-content",
		children: [
			/* @__PURE__ */ M.jsxs("label", {
				className: "qr-field",
				children: [/* @__PURE__ */ M.jsx("span", { children: "QR type" }), /* @__PURE__ */ M.jsx("select", {
					value: e,
					onChange: (e) => r(e.target.value),
					children: pt.map(([e, t]) => /* @__PURE__ */ M.jsx("option", {
						value: e,
						children: t
					}, e))
				})]
			}),
			/* @__PURE__ */ M.jsx("div", {
				className: "qr-dynamic-form",
				children: ht(e, t, (e) => String(t[e] ?? ""), (e) => (t) => {
					i(e, t.currentTarget.type === "checkbox" ? t.currentTarget.checked : t.currentTarget.value);
				}, (e) => {
					let t = e.target.files?.[0];
					if (o(""), !t) return i("contactPhoto", "");
					if (t.size > 1e3 || ![
						"image/png",
						"image/jpeg",
						"image/webp"
					].includes(t.type)) return o("Choose a PNG, JPEG, or WebP under 1 KB. QR codes have very limited photo capacity."), e.target.value = "", i("contactPhoto", "");
					i("contactPhoto", "");
					let n = new FileReader();
					n.onload = () => i("contactPhoto", String(n.result)), n.onerror = () => o("Unable to read this photo. Try another file."), n.readAsDataURL(t);
				})
			}),
			e === "vcard" && a && /* @__PURE__ */ M.jsx("div", {
				className: "qr-inline-error",
				role: "alert",
				children: a
			}),
			n && /* @__PURE__ */ M.jsx("div", {
				className: "qr-inline-error",
				role: "alert",
				children: n
			})
		]
	});
}
function ht(e, t, n, r, i) {
	switch (e) {
		case "url": return /* @__PURE__ */ M.jsx(P, {
			label: "Destination URL",
			children: /* @__PURE__ */ M.jsx("input", {
				...N,
				type: "url",
				value: n("url"),
				onChange: r("url"),
				placeholder: "https://example.com"
			})
		});
		case "text": return /* @__PURE__ */ M.jsx(P, {
			label: "Plain text",
			children: /* @__PURE__ */ M.jsx("textarea", {
				...N,
				rows: 7,
				value: n("text"),
				onChange: r("text"),
				placeholder: "Enter text to encode"
			})
		});
		case "wifi": return /* @__PURE__ */ M.jsxs(M.Fragment, { children: [
			/* @__PURE__ */ M.jsx(P, {
				label: "Network name (SSID)",
				children: /* @__PURE__ */ M.jsx("input", {
					...N,
					value: n("wifiSsid"),
					onChange: r("wifiSsid"),
					placeholder: "Guest Wi-Fi"
				})
			}),
			n("wifiEncryption") !== "NONE" && /* @__PURE__ */ M.jsx(P, {
				label: "Password",
				children: /* @__PURE__ */ M.jsx("input", {
					...N,
					type: "password",
					value: n("wifiPassword"),
					onChange: r("wifiPassword")
				})
			}),
			/* @__PURE__ */ M.jsxs("div", {
				className: "qr-field-row",
				children: [/* @__PURE__ */ M.jsx(P, {
					label: "Encryption",
					children: /* @__PURE__ */ M.jsxs("select", {
						value: n("wifiEncryption"),
						onChange: r("wifiEncryption"),
						children: [
							/* @__PURE__ */ M.jsx("option", {
								value: "WPA",
								children: "WPA / WPA2 Personal"
							}),
							/* @__PURE__ */ M.jsx("option", { children: "WEP" }),
							/* @__PURE__ */ M.jsx("option", {
								value: "NONE",
								children: "Open"
							})
						]
					})
				}), /* @__PURE__ */ M.jsxs("label", {
					className: "qr-check",
					children: [/* @__PURE__ */ M.jsx("input", {
						type: "checkbox",
						checked: !!t.wifiHidden,
						onChange: r("wifiHidden")
					}), " Hidden network"]
				})]
			})
		] });
		case "vcard": return /* @__PURE__ */ M.jsxs(M.Fragment, { children: [
			/* @__PURE__ */ M.jsxs("div", {
				className: "qr-field-row",
				children: [/* @__PURE__ */ M.jsx(P, {
					label: "Full name",
					children: /* @__PURE__ */ M.jsx("input", {
						...N,
						value: n("contactName"),
						onChange: r("contactName")
					})
				}), /* @__PURE__ */ M.jsx(P, {
					label: "Company",
					children: /* @__PURE__ */ M.jsx("input", {
						...N,
						value: n("contactCompany"),
						onChange: r("contactCompany")
					})
				})]
			}),
			/* @__PURE__ */ M.jsxs("div", {
				className: "qr-field-row",
				children: [/* @__PURE__ */ M.jsx(P, {
					label: "Phone",
					children: /* @__PURE__ */ M.jsx("input", {
						...N,
						type: "tel",
						value: n("contactPhone"),
						onChange: r("contactPhone")
					})
				}), /* @__PURE__ */ M.jsx(P, {
					label: "Email",
					children: /* @__PURE__ */ M.jsx("input", {
						...N,
						type: "email",
						value: n("contactEmail"),
						onChange: r("contactEmail")
					})
				})]
			}),
			/* @__PURE__ */ M.jsx(P, {
				label: "Address",
				children: /* @__PURE__ */ M.jsx("input", {
					...N,
					value: n("contactAddress"),
					onChange: r("contactAddress")
				})
			}),
			/* @__PURE__ */ M.jsx(P, {
				label: "Website",
				children: /* @__PURE__ */ M.jsx("input", {
					...N,
					type: "url",
					value: n("contactWebsite"),
					onChange: r("contactWebsite")
				})
			}),
			/* @__PURE__ */ M.jsxs(P, {
				label: "Embedded photo",
				children: [/* @__PURE__ */ M.jsx("input", {
					type: "file",
					accept: "image/png,image/jpeg,image/webp",
					onChange: i
				}), /* @__PURE__ */ M.jsx("small", { children: "Optional; under 1 KB. Even a small photo may exceed QR capacity with other contact details." })]
			})
		] });
		case "email": return /* @__PURE__ */ M.jsxs(M.Fragment, { children: [
			/* @__PURE__ */ M.jsx(P, {
				label: "Recipient",
				children: /* @__PURE__ */ M.jsx("input", {
					...N,
					type: "email",
					value: n("emailAddress"),
					onChange: r("emailAddress")
				})
			}),
			/* @__PURE__ */ M.jsx(P, {
				label: "Subject",
				children: /* @__PURE__ */ M.jsx("input", {
					...N,
					value: n("emailSubject"),
					onChange: r("emailSubject")
				})
			}),
			/* @__PURE__ */ M.jsx(P, {
				label: "Message",
				children: /* @__PURE__ */ M.jsx("textarea", {
					...N,
					rows: 5,
					value: n("emailBody"),
					onChange: r("emailBody")
				})
			})
		] });
		case "sms": return /* @__PURE__ */ M.jsxs(M.Fragment, { children: [/* @__PURE__ */ M.jsx(P, {
			label: "Phone number",
			children: /* @__PURE__ */ M.jsx("input", {
				...N,
				type: "tel",
				value: n("smsPhone"),
				onChange: r("smsPhone")
			})
		}), /* @__PURE__ */ M.jsx(P, {
			label: "Message",
			children: /* @__PURE__ */ M.jsx("textarea", {
				...N,
				rows: 5,
				value: n("smsMessage"),
				onChange: r("smsMessage")
			})
		})] });
		case "geo": return /* @__PURE__ */ M.jsxs("div", {
			className: "qr-field-row",
			children: [/* @__PURE__ */ M.jsx(P, {
				label: "Latitude",
				children: /* @__PURE__ */ M.jsx("input", {
					type: "number",
					min: "-90",
					max: "90",
					step: "any",
					value: n("latitude"),
					onChange: r("latitude"),
					placeholder: "44.9537"
				})
			}), /* @__PURE__ */ M.jsx(P, {
				label: "Longitude",
				children: /* @__PURE__ */ M.jsx("input", {
					type: "number",
					min: "-180",
					max: "180",
					step: "any",
					value: n("longitude"),
					onChange: r("longitude"),
					placeholder: "-93.0900"
				})
			})]
		});
		case "calendar": return /* @__PURE__ */ M.jsxs(M.Fragment, { children: [
			/* @__PURE__ */ M.jsx("p", {
				className: "qr-content-help",
				children: "Times are saved without a time zone and use the local time of the calendar importing the code."
			}),
			/* @__PURE__ */ M.jsx(P, {
				label: "Event title",
				children: /* @__PURE__ */ M.jsx("input", {
					...N,
					value: n("eventTitle"),
					onChange: r("eventTitle")
				})
			}),
			/* @__PURE__ */ M.jsxs("div", {
				className: "qr-field-row",
				children: [/* @__PURE__ */ M.jsx(P, {
					label: "Starts",
					children: /* @__PURE__ */ M.jsx("input", {
						type: "datetime-local",
						value: n("eventStart"),
						onChange: r("eventStart"),
						onInput: r("eventStart")
					})
				}), /* @__PURE__ */ M.jsx(P, {
					label: "Ends",
					children: /* @__PURE__ */ M.jsx("input", {
						type: "datetime-local",
						value: n("eventEnd"),
						onChange: r("eventEnd"),
						onInput: r("eventEnd")
					})
				})]
			}),
			/* @__PURE__ */ M.jsx(P, {
				label: "Location",
				children: /* @__PURE__ */ M.jsx("input", {
					...N,
					value: n("eventLocation"),
					onChange: r("eventLocation")
				})
			}),
			/* @__PURE__ */ M.jsx(P, {
				label: "Description",
				children: /* @__PURE__ */ M.jsx("textarea", {
					...N,
					rows: 4,
					value: n("eventDescription"),
					onChange: r("eventDescription")
				})
			})
		] });
		case "totp": return /* @__PURE__ */ M.jsxs(M.Fragment, { children: [
			/* @__PURE__ */ M.jsx("div", {
				className: "qr-security-note",
				children: "TOTP secrets are sensitive. Processing stays inside this browser."
			}),
			/* @__PURE__ */ M.jsxs("div", {
				className: "qr-field-row",
				children: [/* @__PURE__ */ M.jsx(P, {
					label: "Issuer",
					children: /* @__PURE__ */ M.jsx("input", {
						...N,
						value: n("totpIssuer"),
						onChange: r("totpIssuer"),
						placeholder: "MonkeyTactics"
					})
				}), /* @__PURE__ */ M.jsx(P, {
					label: "Account",
					children: /* @__PURE__ */ M.jsx("input", {
						...N,
						value: n("totpAccount"),
						onChange: r("totpAccount"),
						placeholder: "name@example.com"
					})
				})]
			}),
			/* @__PURE__ */ M.jsx(P, {
				label: "Base32 secret",
				children: /* @__PURE__ */ M.jsx("input", {
					...N,
					type: "password",
					value: n("totpSecret"),
					onChange: r("totpSecret")
				})
			}),
			/* @__PURE__ */ M.jsxs("div", {
				className: "qr-field-row",
				children: [
					/* @__PURE__ */ M.jsx(P, {
						label: "Algorithm",
						children: /* @__PURE__ */ M.jsxs("select", {
							value: n("totpAlgorithm"),
							onChange: r("totpAlgorithm"),
							children: [
								/* @__PURE__ */ M.jsx("option", { children: "SHA1" }),
								/* @__PURE__ */ M.jsx("option", { children: "SHA256" }),
								/* @__PURE__ */ M.jsx("option", { children: "SHA512" })
							]
						})
					}),
					/* @__PURE__ */ M.jsx(P, {
						label: "Digits",
						children: /* @__PURE__ */ M.jsxs("select", {
							value: n("totpDigits"),
							onChange: r("totpDigits"),
							children: [/* @__PURE__ */ M.jsx("option", { children: "6" }), /* @__PURE__ */ M.jsx("option", { children: "8" })]
						})
					}),
					/* @__PURE__ */ M.jsx(P, {
						label: "Period",
						children: /* @__PURE__ */ M.jsxs("select", {
							value: n("totpPeriod"),
							onChange: r("totpPeriod"),
							children: [/* @__PURE__ */ M.jsx("option", { children: "30" }), /* @__PURE__ */ M.jsx("option", { children: "60" })]
						})
					})
				]
			})
		] });
		case "crypto": return /* @__PURE__ */ M.jsxs(M.Fragment, { children: [
			/* @__PURE__ */ M.jsx(P, {
				label: "Network",
				children: /* @__PURE__ */ M.jsxs("select", {
					value: n("cryptoNetwork"),
					onChange: r("cryptoNetwork"),
					children: [
						/* @__PURE__ */ M.jsx("option", {
							value: "bitcoin",
							children: "Bitcoin"
						}),
						/* @__PURE__ */ M.jsx("option", {
							value: "ethereum",
							children: "Ethereum"
						}),
						/* @__PURE__ */ M.jsx("option", {
							value: "solana",
							children: "Solana"
						}),
						/* @__PURE__ */ M.jsx("option", {
							value: "litecoin",
							children: "Litecoin"
						})
					]
				})
			}),
			/* @__PURE__ */ M.jsx("p", {
				className: "qr-content-help",
				children: "Use a native-coin address for the selected network. Address ownership and checksums are not verified."
			}),
			/* @__PURE__ */ M.jsx(P, {
				label: "Wallet address",
				children: /* @__PURE__ */ M.jsx("input", {
					...N,
					value: n("cryptoAddress"),
					onChange: r("cryptoAddress")
				})
			}),
			/* @__PURE__ */ M.jsxs("div", {
				className: "qr-field-row",
				children: [/* @__PURE__ */ M.jsx(P, {
					label: `Amount (${{
						bitcoin: "BTC",
						ethereum: "ETH",
						solana: "SOL",
						litecoin: "LTC"
					}[n("cryptoNetwork")] ?? "BTC"}, optional)`,
					children: /* @__PURE__ */ M.jsx("input", {
						...N,
						inputMode: "decimal",
						value: n("cryptoAmount"),
						onChange: r("cryptoAmount")
					})
				}), n("cryptoNetwork") !== "ethereum" && /* @__PURE__ */ M.jsx(P, {
					label: "Label (optional)",
					children: /* @__PURE__ */ M.jsx("input", {
						...N,
						value: n("cryptoLabel"),
						onChange: r("cryptoLabel")
					})
				})]
			})
		] });
		case "social": return /* @__PURE__ */ M.jsxs(M.Fragment, { children: [/* @__PURE__ */ M.jsx(P, {
			label: "Platform",
			children: /* @__PURE__ */ M.jsxs("select", {
				value: n("socialPlatform"),
				onChange: r("socialPlatform"),
				children: [
					/* @__PURE__ */ M.jsx("option", {
						value: "whatsapp",
						children: "WhatsApp"
					}),
					/* @__PURE__ */ M.jsx("option", {
						value: "telegram",
						children: "Telegram"
					}),
					/* @__PURE__ */ M.jsx("option", {
						value: "messenger",
						children: "Messenger"
					}),
					/* @__PURE__ */ M.jsx("option", {
						value: "instagram",
						children: "Instagram"
					}),
					/* @__PURE__ */ M.jsx("option", {
						value: "x",
						children: "X"
					}),
					/* @__PURE__ */ M.jsx("option", {
						value: "linkedin",
						children: "LinkedIn"
					})
				]
			})
		}), /* @__PURE__ */ M.jsx(P, {
			label: n("socialPlatform") === "whatsapp" ? "Phone with country code" : "Username",
			children: /* @__PURE__ */ M.jsx("input", {
				...N,
				value: n("socialIdentity"),
				onChange: r("socialIdentity")
			})
		})] });
	}
}
function P({ label: e, children: t }) {
	return /* @__PURE__ */ M.jsxs("label", {
		className: "qr-field",
		children: [/* @__PURE__ */ M.jsx("span", { children: e }), t]
	});
}
// apps/qr-studio/src/components/SidebarExport.tsx
var gt = (e) => /[",\r\n]/.test(e) ? `"${e.replace(/"/g, "\"\"")}"` : e, _t = [
	[
		"name",
		"data",
		"text_logo",
		"frame_text",
		"frame_color",
		"frame_style"
	],
	[
		"url-homepage",
		"https://monkeytactics.com",
		"HOME",
		"SCAN ME",
		"#111827",
		"rounded-rectangle"
	],
	["plain-text", "Welcome to MonkeyTactics QR Code Generator"],
	["wifi-guest", "WIFI:T:WPA;S:MonkeyTactics Guest;P:ExamplePassword123;H:false;;"],
	["vcard-contact", "BEGIN:VCARD\r\nVERSION:4.0\r\nFN:Jane Doe\r\nORG:MonkeyTactics\r\nTEL;TYPE=cell;VALUE=uri:tel:+15551234567\r\nEMAIL:jane@example.com\r\nADR;TYPE=work:;;123 Main Street;Minneapolis;MN;55401;USA\r\nURL:https://monkeytactics.com\r\nEND:VCARD"],
	["email-prefilled", "mailto:hello@example.com?subject=Hello&body=Thanks%20for%20connecting"],
	["sms-prefilled", "sms:+15551234567?body=Hello%20from%20MonkeyTactics"],
	["phone-call", "tel:+15551234567"],
	["geo-location", "geo:44.9537,-93.0900"],
	["calendar-event", "BEGIN:VCALENDAR\r\nVERSION:2.0\r\nPRODID:-//MonkeyTactics//QR Code Generator//EN\r\nBEGIN:VEVENT\r\nSUMMARY:MonkeyTactics Demo\r\nDTSTART:20260810T140000\r\nDTEND:20260810T150000\r\nLOCATION:123 Main Street, Minneapolis\r\nDESCRIPTION:QR Code Generator demonstration\r\nEND:VEVENT\r\nEND:VCALENDAR"],
	["totp-authenticator", "otpauth://totp/MonkeyTactics:demo@example.com?secret=JBSWY3DPEHPK3PXP&issuer=MonkeyTactics&algorithm=SHA1&digits=6&period=30"],
	["crypto-bitcoin", "bitcoin:bc1qexampleaddress?amount=0.001&label=MonkeyTactics"],
	["social-whatsapp", "https://wa.me/15551234567"],
	["social-telegram", "https://t.me/monkeytactics"],
	["social-messenger", "https://m.me/monkeytactics"],
	["social-instagram", "https://instagram.com/monkeytactics"],
	["social-x", "https://x.com/monkeytactics"],
	["social-linkedin", "https://linkedin.com/in/monkeytactics"]
].map((e) => e.map(gt).join(",")).join("\r\n"), vt = `data:text/csv;charset=utf-8,${encodeURIComponent(_t)}`;
function yt(e) {
	return /* @__PURE__ */ M.jsxs("div", {
		className: "qr-panel-content qr-export-panel",
		children: [
			/* @__PURE__ */ M.jsxs("section", {
				className: "qr-style-section",
				children: [
					/* @__PURE__ */ M.jsx("h3", { children: "Export format" }),
					/* @__PURE__ */ M.jsx("div", {
						className: "qr-export-formats",
						role: "group",
						"aria-label": "Export format",
						children: [
							"png",
							"svg",
							"pdf"
						].map((t) => /* @__PURE__ */ M.jsxs("button", {
							type: "button",
							disabled: e.isExporting,
							className: e.format === t ? "active" : "",
							"aria-pressed": e.format === t,
							onClick: () => e.onFormatChange(t),
							children: [/* @__PURE__ */ M.jsx("strong", { children: t.toUpperCase() }), /* @__PURE__ */ M.jsx("small", { children: t === "png" ? "Raster image" : t === "svg" ? "Scalable vector" : "Print-ready" })]
						}, t))
					}),
					(e.format === "png" || e.batchFileName && e.batchMode === "mixed") && /* @__PURE__ */ M.jsxs("label", {
						className: "qr-field",
						children: [/* @__PURE__ */ M.jsx("span", { children: "PNG resolution" }), /* @__PURE__ */ M.jsxs("select", {
							disabled: e.isExporting,
							value: e.dpi,
							onChange: (t) => e.onDpiChange(Number(t.target.value)),
							children: [
								/* @__PURE__ */ M.jsx("option", {
									value: 72,
									children: "72 DPI · web"
								}),
								/* @__PURE__ */ M.jsx("option", {
									value: 300,
									children: "300 DPI · print"
								}),
								/* @__PURE__ */ M.jsx("option", {
									value: 600,
									children: "600 DPI · high detail"
								}),
								/* @__PURE__ */ M.jsx("option", {
									value: 1200,
									children: "1200 DPI · production"
								})
							]
						})]
					}),
					e.format === "pdf" && /* @__PURE__ */ M.jsxs("div", {
						className: "qr-pdf-options",
						children: [
							/* @__PURE__ */ M.jsxs("label", {
								className: "qr-field",
								children: [/* @__PURE__ */ M.jsx("span", { children: "PDF layout" }), /* @__PURE__ */ M.jsxs("select", {
									disabled: e.isExporting,
									value: e.pdfLayout,
									onChange: (t) => e.onPdfLayoutChange(t.target.value),
									children: [
										/* @__PURE__ */ M.jsx("option", {
											value: "standard",
											children: "Standard · one QR per file"
										}),
										/* @__PURE__ */ M.jsx("option", {
											value: "labels",
											children: "Label sheet · Avery templates"
										}),
										/* @__PURE__ */ M.jsx("option", {
											value: "poster",
											children: "Poster · multiple QR codes per page"
										}),
										/* @__PURE__ */ M.jsx("option", {
											value: "business-cards",
											children: "Business cards · 10 per sheet"
										})
									]
								})]
							}),
							e.pdfLayout === "labels" && /* @__PURE__ */ M.jsxs("label", {
								className: "qr-field",
								children: [/* @__PURE__ */ M.jsx("span", { children: "Avery template" }), /* @__PURE__ */ M.jsxs("select", {
									disabled: e.isExporting,
									value: e.averyTemplate,
									onChange: (t) => e.onAveryTemplateChange(t.target.value),
									children: [
										/* @__PURE__ */ M.jsx("option", {
											value: "5160",
											children: "5160 / 8160 · 30 labels"
										}),
										/* @__PURE__ */ M.jsx("option", {
											value: "5163",
											children: "5163 / 8163 · 10 labels"
										}),
										/* @__PURE__ */ M.jsx("option", {
											value: "5164",
											children: "5164 / 8164 · 6 labels"
										})
									]
								})]
							}),
							e.pdfLayout === "poster" && /* @__PURE__ */ M.jsxs("label", {
								className: "qr-field",
								children: [/* @__PURE__ */ M.jsx("span", { children: "QR codes per page" }), /* @__PURE__ */ M.jsxs("select", {
									disabled: e.isExporting,
									value: e.posterGrid,
									onChange: (t) => e.onPosterGridChange(t.target.value),
									children: [
										/* @__PURE__ */ M.jsx("option", {
											value: "2x2",
											children: "2 × 2 · 4 per page"
										}),
										/* @__PURE__ */ M.jsx("option", {
											value: "3x3",
											children: "3 × 3 · 9 per page"
										}),
										/* @__PURE__ */ M.jsx("option", {
											value: "4x4",
											children: "4 × 4 · 16 per page"
										})
									]
								})]
							}),
							e.pdfLayout === "business-cards" && /* @__PURE__ */ M.jsx("p", {
								className: "qr-help",
								children: "Letter-size sheet compatible with Avery 5371 / 8371 business cards."
							})
						]
					}),
					/* @__PURE__ */ M.jsxs("label", {
						className: "qr-switch",
						children: [
							/* @__PURE__ */ M.jsx("input", {
								type: "checkbox",
								disabled: e.isExporting,
								checked: e.transparent,
								onChange: (t) => e.onTransparentChange(t.target.checked)
							}),
							/* @__PURE__ */ M.jsx("span", { "aria-hidden": "true" }),
							"Transparent background"
						]
					})
				]
			}),
			/* @__PURE__ */ M.jsxs("section", {
				className: "qr-style-section",
				children: [
					/* @__PURE__ */ M.jsx("h3", { children: "Optional batch CSV" }),
					/* @__PURE__ */ M.jsxs("p", {
						className: "qr-help",
						children: [
							"Upload a CSV with ",
							/* @__PURE__ */ M.jsx("code", { children: "name,data" }),
							" columns to switch Export into batch mode. Optional ",
							/* @__PURE__ */ M.jsx("code", { children: "text_logo" }),
							", ",
							/* @__PURE__ */ M.jsx("code", { children: "frame_text" }),
							", ",
							/* @__PURE__ */ M.jsx("code", { children: "frame_color" }),
							", and ",
							/* @__PURE__ */ M.jsx("code", { children: "frame_style" }),
							" columns can override styling per row. Data is encoded exactly as supplied; use complete URLs or preformatted Wi-Fi, contact, and other payloads. The file stays in this browser so you can change styling before exporting. Batch files can contain up to 250 QR codes. ",
							/* @__PURE__ */ M.jsx("a", {
								className: "qr-template-link",
								download: "qr-batch-template.csv",
								href: vt,
								children: "Download CSV template"
							})
						]
					}),
					e.batchFileName ? /* @__PURE__ */ M.jsxs("div", {
						className: "qr-selected-upload",
						"aria-live": "polite",
						children: [/* @__PURE__ */ M.jsx("button", {
							type: "button",
							disabled: e.isExporting,
							onClick: e.onBatchCsvRemove,
							children: "Remove file"
						}), /* @__PURE__ */ M.jsxs("p", { children: [
							"Selected: ",
							/* @__PURE__ */ M.jsx("strong", { children: e.batchFileName }),
							" · ",
							e.batchCount,
							" QR ",
							e.batchCount === 1 ? "code" : "codes"
						] })]
					}) : /* @__PURE__ */ M.jsxs("label", {
						className: "qr-field",
						children: [/* @__PURE__ */ M.jsx("span", { children: "Choose CSV file" }), /* @__PURE__ */ M.jsx("input", {
							type: "file",
							disabled: e.isExporting,
							accept: ".csv,text/csv",
							onChange: (t) => {
								let n = t.target.files?.[0];
								n && e.onBatchCsvChange(n), t.target.value = "";
							}
						})]
					}),
					e.batchAnalysis && /* @__PURE__ */ M.jsx(xt, { analysis: e.batchAnalysis }),
					e.batchFileName && /* @__PURE__ */ M.jsxs("div", {
						className: "qr-batch-package-options",
						children: [
							/* @__PURE__ */ M.jsxs("label", {
								className: "qr-field",
								children: [/* @__PURE__ */ M.jsx("span", { children: "Batch output" }), /* @__PURE__ */ M.jsxs("select", {
									disabled: e.isExporting,
									value: e.batchMode,
									onChange: (t) => e.onBatchModeChange(t.target.value),
									children: [
										/* @__PURE__ */ M.jsxs("option", {
											value: "selected",
											children: [
												"Selected format files (",
												e.format.toUpperCase(),
												")"
											]
										}),
										/* @__PURE__ */ M.jsx("option", {
											value: "pdf-booklet",
											children: "PDF booklet · one QR per page"
										}),
										/* @__PURE__ */ M.jsx("option", {
											value: "svg-set",
											children: "SVG set"
										}),
										/* @__PURE__ */ M.jsx("option", {
											value: "mixed",
											children: "Mixed formats · PNG + SVG"
										})
									]
								})]
							}),
							/* @__PURE__ */ M.jsxs("label", {
								className: "qr-field",
								children: [
									/* @__PURE__ */ M.jsx("span", { children: "Filename pattern" }),
									/* @__PURE__ */ M.jsx("input", {
										...N,
										disabled: e.isExporting,
										value: e.filenamePattern,
										onChange: (t) => e.onFilenamePatternChange(t.target.value),
										placeholder: "{name}"
									}),
									/* @__PURE__ */ M.jsxs("small", { children: [
										"Available tokens: ",
										/* @__PURE__ */ M.jsx("code", { children: "{index}" }),
										", ",
										/* @__PURE__ */ M.jsx("code", { children: "{name}" }),
										", ",
										/* @__PURE__ */ M.jsx("code", { children: "{type}" }),
										", and ",
										/* @__PURE__ */ M.jsx("code", { children: "{data_hash}" }),
										"."
									] })
								]
							}),
							/* @__PURE__ */ M.jsx("h4", { children: "Package metadata" }),
							/* @__PURE__ */ M.jsx(bt, {
								label: "Include manifest.json",
								checked: e.includeManifest,
								disabled: e.isExporting,
								onChange: e.onIncludeManifestChange
							}),
							/* @__PURE__ */ M.jsx(bt, {
								label: "Include final QR list CSV",
								checked: e.includeFinalCsv,
								disabled: e.isExporting,
								onChange: e.onIncludeFinalCsvChange
							}),
							/* @__PURE__ */ M.jsx(bt, {
								label: "Include thumbnail contact sheet PDF",
								checked: e.includeContactSheet,
								disabled: e.isExporting,
								onChange: e.onIncludeContactSheetChange
							}),
							/* @__PURE__ */ M.jsx("p", {
								className: "qr-help",
								children: "The manifest records source data, styling, reliability score, and every generated filename."
							})
						]
					})
				]
			}),
			/* @__PURE__ */ M.jsxs("section", {
				className: "qr-style-section qr-export-final",
				children: [/* @__PURE__ */ M.jsx("button", {
					type: "button",
					className: "qr-primary-action",
					disabled: e.isExporting,
					onClick: e.onExport,
					children: e.isExporting ? "Exporting…" : e.batchFileName ? `Export Batch (${e.batchCount})` : "Export"
				}), e.exportStatus && /* @__PURE__ */ M.jsx("p", {
					className: "qr-batch-status",
					role: "status",
					children: e.exportStatus
				})]
			})
		]
	});
}
function bt({ label: e, checked: t, disabled: n, onChange: r }) {
	return /* @__PURE__ */ M.jsxs("label", {
		className: "qr-switch",
		children: [
			/* @__PURE__ */ M.jsx("input", {
				type: "checkbox",
				disabled: n,
				checked: t,
				onChange: (e) => r(e.target.checked)
			}),
			/* @__PURE__ */ M.jsx("span", { "aria-hidden": "true" }),
			e
		]
	});
}
function xt({ analysis: e }) {
	let t = e.items.slice(0, 8), n = e.emptyRowsRemoved + e.duplicateRowsRemoved, r = e.items.some((e) => e.textLogo), i = e.items.some((e) => e.frameText || e.frameColor || e.frameStyle);
	return /* @__PURE__ */ M.jsxs("div", {
		className: "qr-csv-preview",
		children: [
			/* @__PURE__ */ M.jsxs("div", {
				className: "qr-csv-preview-heading",
				children: [/* @__PURE__ */ M.jsx("strong", { children: "Cleaned CSV preview" }), /* @__PURE__ */ M.jsxs("span", { children: [
					e.items.length,
					" valid ",
					e.items.length === 1 ? "row" : "rows"
				] })]
			}),
			n > 0 && /* @__PURE__ */ M.jsxs("p", {
				className: "qr-csv-cleanup",
				role: "status",
				children: [
					"Removed ",
					e.duplicateRowsRemoved,
					" duplicate ",
					e.duplicateRowsRemoved === 1 ? "row" : "rows",
					" and ",
					e.emptyRowsRemoved,
					" empty ",
					e.emptyRowsRemoved === 1 ? "row" : "rows",
					"."
				]
			}),
			e.ignoredColumns.length > 0 && /* @__PURE__ */ M.jsxs("p", {
				className: "qr-csv-columns",
				children: [
					"Ignored extra ",
					e.ignoredColumns.length === 1 ? "column" : "columns",
					": ",
					e.ignoredColumns.join(", ")
				]
			}),
			e.textLogoWarnings.length > 0 && /* @__PURE__ */ M.jsxs("div", {
				className: "qr-csv-text-logo-warnings",
				role: "status",
				children: [
					/* @__PURE__ */ M.jsx("strong", { children: "Text logo adjustments" }),
					e.textLogoWarnings.slice(0, 4).map((e) => /* @__PURE__ */ M.jsxs("p", { children: [
						"Row ",
						e.row,
						" (",
						e.name,
						"): ",
						e.messages.join(" ")
					] }, `${e.row}-${e.name}`)),
					e.textLogoWarnings.length > 4 && /* @__PURE__ */ M.jsxs("p", { children: [
						"+ ",
						e.textLogoWarnings.length - 4,
						" more adjusted rows"
					] })
				]
			}),
			e.frameWarnings.length > 0 && /* @__PURE__ */ M.jsxs("div", {
				className: "qr-csv-text-logo-warnings",
				role: "status",
				children: [
					/* @__PURE__ */ M.jsx("strong", { children: "Frame adjustments" }),
					e.frameWarnings.slice(0, 4).map((e) => /* @__PURE__ */ M.jsxs("p", { children: [
						"Row ",
						e.row,
						" (",
						e.name,
						"): ",
						e.messages.join(" ")
					] }, `${e.row}-${e.name}`)),
					e.frameWarnings.length > 4 && /* @__PURE__ */ M.jsxs("p", { children: [
						"+ ",
						e.frameWarnings.length - 4,
						" more adjusted rows"
					] })
				]
			}),
			/* @__PURE__ */ M.jsx("div", {
				className: "qr-csv-table-wrap",
				children: /* @__PURE__ */ M.jsxs("table", { children: [
					/* @__PURE__ */ M.jsxs("caption", { children: [
						"First ",
						t.length,
						" of ",
						e.items.length,
						" cleaned QR rows"
					] }),
					/* @__PURE__ */ M.jsx("thead", { children: /* @__PURE__ */ M.jsxs("tr", { children: [
						/* @__PURE__ */ M.jsx("th", {
							scope: "col",
							children: "#"
						}),
						/* @__PURE__ */ M.jsx("th", {
							scope: "col",
							children: "Name"
						}),
						/* @__PURE__ */ M.jsx("th", {
							scope: "col",
							children: "Data"
						}),
						r && /* @__PURE__ */ M.jsx("th", {
							scope: "col",
							children: "Text logo"
						}),
						i && /* @__PURE__ */ M.jsxs(M.Fragment, { children: [
							/* @__PURE__ */ M.jsx("th", {
								scope: "col",
								children: "Frame text"
							}),
							/* @__PURE__ */ M.jsx("th", {
								scope: "col",
								children: "Frame color"
							}),
							/* @__PURE__ */ M.jsx("th", {
								scope: "col",
								children: "Frame style"
							})
						] })
					] }) }),
					/* @__PURE__ */ M.jsx("tbody", { children: t.map((e, t) => /* @__PURE__ */ M.jsxs("tr", { children: [
						/* @__PURE__ */ M.jsx("td", { children: t + 1 }),
						/* @__PURE__ */ M.jsx("td", { children: e.name }),
						/* @__PURE__ */ M.jsx("td", {
							title: e.data,
							children: e.data
						}),
						r && /* @__PURE__ */ M.jsx("td", { children: e.textLogo || "—" }),
						i && /* @__PURE__ */ M.jsxs(M.Fragment, { children: [
							/* @__PURE__ */ M.jsx("td", { children: e.frameText || "—" }),
							/* @__PURE__ */ M.jsx("td", { children: e.frameColor || "—" }),
							/* @__PURE__ */ M.jsx("td", { children: e.frameStyle || "—" })
						] })
					] }, `${e.name}-${t}`)) })
				] })
			}),
			e.items.length > t.length && /* @__PURE__ */ M.jsxs("p", {
				className: "qr-csv-more",
				children: [
					"+ ",
					e.items.length - t.length,
					" more rows included in export"
				]
			})
		]
	});
}
// apps/qr-studio/src/components/SidebarProjects.tsx
function St(e) {
	let t = (t) => {
		let n = t.target.files?.[0];
		n && e.onImport(n), t.target.value = "";
	};
	return /* @__PURE__ */ M.jsxs("div", {
		className: "qr-panel-content qr-projects-panel",
		children: [
			/* @__PURE__ */ M.jsxs("section", {
				className: "qr-style-section",
				children: [
					/* @__PURE__ */ M.jsx("h3", { children: "Current project" }),
					/* @__PURE__ */ M.jsx("p", {
						className: "qr-help",
						children: "Save every content, styling, batch, and export setting together. Projects stay in this browser unless you export a JSON copy."
					}),
					/* @__PURE__ */ M.jsxs("label", {
						className: "qr-field",
						children: [/* @__PURE__ */ M.jsx("span", { children: "Project name" }), /* @__PURE__ */ M.jsx("input", {
							...N,
							value: e.name,
							onChange: (t) => e.onNameChange(t.target.value),
							placeholder: "Spring campaign",
							required: !0
						})]
					}),
					/* @__PURE__ */ M.jsxs("label", {
						className: "qr-field",
						children: [/* @__PURE__ */ M.jsx("span", { children: "Description" }), /* @__PURE__ */ M.jsx("textarea", {
							...N,
							rows: 2,
							value: e.description,
							onChange: (t) => e.onDescriptionChange(t.target.value),
							placeholder: "What this QR project is for"
						})]
					}),
					/* @__PURE__ */ M.jsxs("label", {
						className: "qr-field",
						children: [
							/* @__PURE__ */ M.jsx("span", { children: "Tags" }),
							/* @__PURE__ */ M.jsx("input", {
								...N,
								value: e.tags,
								onChange: (t) => e.onTagsChange(t.target.value),
								placeholder: "campaign, print, spring-2026"
							}),
							/* @__PURE__ */ M.jsx("small", { children: "Separate tags with commas." })
						]
					}),
					/* @__PURE__ */ M.jsxs("label", {
						className: "qr-field",
						children: [/* @__PURE__ */ M.jsx("span", { children: "Notes" }), /* @__PURE__ */ M.jsx("textarea", {
							...N,
							rows: 2,
							value: e.notes,
							onChange: (t) => e.onNotesChange(t.target.value),
							placeholder: "Production notes or reminders"
						})]
					}),
					/* @__PURE__ */ M.jsxs("div", {
						className: "qr-project-actions",
						children: [
							/* @__PURE__ */ M.jsx("button", {
								type: "button",
								onClick: e.onNew,
								children: "New Project"
							}),
							/* @__PURE__ */ M.jsx("button", {
								type: "button",
								className: "primary",
								onClick: e.onSave,
								children: "Save Project"
							}),
							/* @__PURE__ */ M.jsx("button", {
								type: "button",
								onClick: e.onSaveAs,
								children: "Save As…"
							}),
							/* @__PURE__ */ M.jsx("button", {
								type: "button",
								disabled: !e.selectedProjectId,
								onClick: () => e.onLoad(),
								children: "Load Project"
							})
						]
					}),
					e.status && /* @__PURE__ */ M.jsx("p", {
						className: "qr-project-status",
						role: "status",
						children: e.status
					})
				]
			}),
			/* @__PURE__ */ M.jsxs("section", {
				className: "qr-style-section",
				children: [/* @__PURE__ */ M.jsx("h3", { children: "Project JSON" }), /* @__PURE__ */ M.jsxs("div", {
					className: "qr-project-json-actions",
					children: [/* @__PURE__ */ M.jsx("button", {
						type: "button",
						disabled: !e.selectedProjectId && !e.name.trim(),
						onClick: e.onExport,
						children: "Export Project as JSON"
					}), /* @__PURE__ */ M.jsxs("label", {
						className: "qr-project-import",
						children: ["Import Project from JSON", /* @__PURE__ */ M.jsx("input", {
							type: "file",
							accept: ".json,application/json",
							onChange: t
						})]
					})]
				})]
			}),
			/* @__PURE__ */ M.jsxs("section", {
				className: "qr-style-section",
				children: [/* @__PURE__ */ M.jsxs("div", {
					className: "qr-project-list-heading",
					children: [/* @__PURE__ */ M.jsx("h3", { children: "Saved projects" }), /* @__PURE__ */ M.jsx("span", { children: e.projects.length })]
				}), e.projects.length === 0 ? /* @__PURE__ */ M.jsx("p", {
					className: "qr-project-empty",
					children: "No projects saved yet."
				}) : /* @__PURE__ */ M.jsx("div", {
					className: "qr-project-list",
					children: e.projects.map((t) => {
						let n = e.selectedProjectId === t.id;
						return /* @__PURE__ */ M.jsxs("article", {
							className: `qr-project-card${n ? " selected" : ""}`,
							children: [/* @__PURE__ */ M.jsxs("button", {
								type: "button",
								className: "qr-project-select",
								"aria-pressed": n,
								onClick: () => e.onSelect(t.id),
								children: [
									/* @__PURE__ */ M.jsx("strong", { children: t.name }),
									t.description && /* @__PURE__ */ M.jsx("span", { children: t.description }),
									/* @__PURE__ */ M.jsxs("small", { children: [
										t.qrType.toUpperCase(),
										" · Updated ",
										Ct(t.updatedAt)
									] }),
									/* @__PURE__ */ M.jsxs("small", { children: ["Created ", Ct(t.createdAt)] }),
									t.meta.tags.length > 0 && /* @__PURE__ */ M.jsx("span", {
										className: "qr-project-tags",
										children: t.meta.tags.map((e) => /* @__PURE__ */ M.jsx("em", { children: e }, e))
									})
								]
							}), /* @__PURE__ */ M.jsxs("div", {
								className: "qr-project-card-actions",
								children: [
									/* @__PURE__ */ M.jsx("button", {
										type: "button",
										onClick: () => e.onLoad(t.id),
										children: "Load"
									}),
									/* @__PURE__ */ M.jsx("button", {
										type: "button",
										onClick: () => e.onDuplicate(t.id),
										children: "Duplicate"
									}),
									/* @__PURE__ */ M.jsx("button", {
										type: "button",
										className: "danger",
										onClick: () => e.onDelete(t.id),
										children: "Delete"
									})
								]
							})]
						}, t.id);
					})
				})]
			})
		]
	});
}
function Ct(e) {
	let t = new Date(e);
	return Number.isNaN(t.valueOf()) ? e : t.toLocaleString([], {
		dateStyle: "medium",
		timeStyle: "short"
	});
}
// apps/qr-studio/src/utils/presetLogos.ts
var F = "fill=\"none\" stroke=\"#111827\" stroke-width=\"18\" stroke-linecap=\"round\" stroke-linejoin=\"round\"", wt = [
	{
		id: "email",
		label: "Email",
		category: "Communication",
		recommendedFor: ["email"],
		artwork: `<rect x="34" y="58" width="188" height="140" rx="18" ${F}/><path d="m42 72 86 70 86-70" ${F}/>`
	},
	{
		id: "sms",
		label: "SMS",
		category: "Communication",
		recommendedFor: ["sms"],
		artwork: `<path d="M40 55h176v120H105l-48 35 12-35H40z" ${F}/><path d="M82 112h92M82 142h58" ${F}/>`
	},
	{
		id: "phone",
		label: "Phone",
		category: "Communication",
		recommendedFor: [],
		artwork: `<path d="M76 37 48 63c3 74 70 141 144 144l27-28-45-41-26 23c-29-12-52-35-64-64l23-25z" ${F}/>`
	},
	{
		id: "wifi",
		label: "Wi-Fi",
		category: "Networking",
		recommendedFor: ["wifi"],
		artwork: `<path d="M37 91c52-45 130-45 182 0M69 128c34-29 84-29 118 0M102 164c15-13 37-13 52 0" ${F}/><circle cx="128" cy="201" r="11" fill="#22c55e"/>`
	},
	{
		id: "contact",
		label: "Contact",
		category: "Identity",
		recommendedFor: ["vcard"],
		artwork: `<circle cx="128" cy="83" r="42" ${F}/><path d="M49 211c7-48 35-75 79-75s72 27 79 75" ${F}/>`
	},
	{
		id: "calendar",
		label: "Calendar",
		category: "Identity",
		recommendedFor: ["calendar"],
		artwork: `<rect x="42" y="53" width="172" height="166" rx="18" ${F}/><path d="M42 99h172M82 37v32M174 37v32" ${F}/><path d="m91 157 24 23 51-55" ${F}/>`
	},
	{
		id: "location",
		label: "Location",
		category: "Identity",
		recommendedFor: ["geo"],
		artwork: `<path d="M128 226s70-66 70-125a70 70 0 1 0-140 0c0 59 70 125 70 125Z" ${F}/><circle cx="128" cy="101" r="25" ${F}/>`
	},
	{
		id: "link",
		label: "Link",
		category: "Web",
		recommendedFor: ["url"],
		artwork: `<path d="M105 151 84 172a42 42 0 0 1-59-59l40-40a42 42 0 0 1 59 0" ${F}/><path d="m151 105 21-21a42 42 0 0 1 59 59l-40 40a42 42 0 0 1-59 0M91 165l74-74" ${F}/>`
	},
	{
		id: "text",
		label: "Text",
		category: "Web",
		recommendedFor: ["text"],
		artwork: `<rect x="49" y="35" width="158" height="186" rx="16" ${F}/><path d="M82 82h92M82 121h92M82 160h67" ${F}/>`
	},
	{
		id: "social",
		label: "Social",
		category: "Web",
		recommendedFor: ["social"],
		artwork: `<circle cx="77" cy="128" r="25" ${F}/><circle cx="184" cy="70" r="25" ${F}/><circle cx="184" cy="186" r="25" ${F}/><path d="m99 116 61-34M99 141l61 33" ${F}/>`
	},
	{
		id: "crypto",
		label: "Crypto",
		category: "Business",
		recommendedFor: ["crypto"],
		artwork: `<circle cx="128" cy="128" r="94" ${F}/><path d="M104 72h37c40 0 40 49 0 49h-37zm0 49h43c43 0 43 57 0 57h-43zM124 53v19M151 53v19M124 178v22M151 178v22" ${F}/>`
	}
];
function Tt(e) {
	let t = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256">${e.artwork}</svg>`;
	return `data:image/svg+xml,${encodeURIComponent(t)}`;
}
async function Et(e) {
	let t = wt.find((t) => t.id === e);
	if (!t) throw Error("Unknown preset logo");
	let n = new Image();
	n.src = Tt(t), await n.decode();
	let r = document.createElement("canvas");
	r.width = 512, r.height = 512;
	let i = r.getContext("2d");
	if (!i) throw Error("Logo rendering is unavailable in this browser");
	return i.drawImage(n, 0, 0, r.width, r.height), r.toDataURL("image/png");
}
// apps/qr-studio/src/components/SidebarStyling.tsx
var en = [
	{
		name: "Midnight",
		foreground: "#0f172a",
		background: "#ffffff",
		gradientStart: "#0f172a",
		gradientEnd: "#334155",
		gradientColors: ["#0f172a", "#334155"]
	},
	{
		name: "Monkey",
		foreground: "#15803d",
		background: "#f0fdf4",
		gradientStart: "#22c55e",
		gradientEnd: "#0f766e",
		gradientColors: ["#22c55e", "#0f766e"]
	},
	{
		name: "Electric",
		foreground: "#312e81",
		background: "#eef2ff",
		gradientStart: "#7c3aed",
		gradientEnd: "#2563eb",
		gradientColors: ["#7c3aed", "#2563eb"]
	},
	{
		name: "Sunset",
		foreground: "#7c2d12",
		background: "#fff7ed",
		gradientStart: "#f97316",
		gradientEnd: "#db2777",
		gradientColors: ["#f97316", "#db2777"]
	}
], tn = [
	{
		name: "Sunset",
		colors: [
			"#facc15",
			"#f97316",
			"#dc2626",
			"#7e22ce"
		]
	},
	{
		name: "Ocean",
		colors: [
			"#14b8a6",
			"#0284c7",
			"#1e3a8a"
		]
	},
	{
		name: "Neon",
		colors: [
			"#ec4899",
			"#8b5cf6",
			"#06b6d4"
		]
	}
];
function nn({ style: e, qrType: t, logoFileName: n, logoSource: r, selectedLogoPreset: i, onChange: a, onLogoFileNameChange: o, onLogoSourceChange: s, onLogoPresetChange: c }) {
	let [u, d] = l.useState("colors"), [f, p] = l.useState([]), [m, h] = l.useState([]), g = e.gradientColors?.length >= 2 ? e.gradientColors : [e.gradientStart, e.gradientEnd], _ = (e, t) => {
		let n = g.map((n, r) => r === e ? t : n);
		a({
			gradientColors: n,
			gradientStart: n[0],
			gradientEnd: n[n.length - 1]
		});
	}, v = (e) => a({
		gradientColors: e,
		gradientStart: e[0],
		gradientEnd: e[e.length - 1]
	}), y = async (t) => {
		if (t === "logo-match" && e.logoDataUrl) try {
			let n = [await cn(e.logoDataUrl), ...g.slice(1)];
			a({
				gradientType: t,
				gradientColors: n,
				gradientStart: n[0],
				gradientEnd: n[n.length - 1]
			});
			return;
		} catch {}
		a({ gradientType: t });
	}, b = (e) => {
		let t = e.target.files?.[0];
		if (!t) return o(""), a({ logoDataUrl: "" });
		if (t.size > 2e6) return;
		o(t.name), c(""), s("upload");
		let n = new FileReader();
		n.onload = () => a({
			logoMode: "upload",
			logoDataUrl: String(n.result)
		}), n.onerror = () => {
			o(""), a({ logoDataUrl: "" });
		}, n.readAsDataURL(t);
	}, x = async (e) => {
		if (!wt.find((t) => t.id === e)) return;
		let t = await Et(e);
		o(""), c(e), s("preset"), a({
			logoMode: "preset",
			logoDataUrl: t
		});
	}, S = (e = "none") => {
		o(""), c(""), s(e), a({
			logoMode: e,
			logoDataUrl: ""
		});
	}, C = () => {
		o(""), c(""), s("text"), w({});
	}, w = (t) => {
		let n = ee({
			...e.textLogo,
			...t
		});
		p(n.warnings), a({
			logoMode: "text",
			textLogo: n.settings,
			logoSize: .2,
			logoPadding: n.settings.padding,
			logoBackgroundShape: te(n.settings.backgroundShape),
			logoAutoContrast: n.settings.autoContrast,
			logoWhiteBorder: !1,
			logoSafeMode: !0,
			logoAutoEcc: !0
		});
	}, T = (t) => {
		let n = ue({
			...e.frame,
			...t
		});
		h(n.warnings), a({ frame: n.settings });
	}, ne = (t) => T({ gradient: {
		...e.frame.gradient,
		...t
	} });
	return /* @__PURE__ */ M.jsxs("div", {
		className: "qr-panel-content qr-style-sections",
		children: [
			/* @__PURE__ */ M.jsxs("div", {
				className: "qr-preset-heading",
				children: [/* @__PURE__ */ M.jsx("strong", { children: "Start with a look" }), /* @__PURE__ */ M.jsx("span", { children: "Then fine-tune every detail." })]
			}),
			/* @__PURE__ */ M.jsx("div", {
				className: "qr-look-presets",
				"aria-label": "Design presets",
				children: [
					{
						name: "Classic",
						shape: "square",
						color: "#17251c"
					},
					{
						name: "Rounded",
						shape: "rounded",
						color: "#17251c"
					},
					{
						name: "Forest",
						shape: "rounded",
						color: "#166534"
					}
				].map((e) => /* @__PURE__ */ M.jsxs("button", {
					type: "button",
					onClick: () => a({
						moduleShape: e.shape,
						moduleScale: 1,
						eyeShape: e.shape,
						foreground: e.color,
						eyeOuterColor: e.color,
						eyeInnerColor: e.color,
						background: "#ffffff",
						gradientType: "none",
						eyeGradientMode: "none",
						patternPreset: "classic",
						artistic: !1
					}),
					children: [/* @__PURE__ */ M.jsxs("svg", {
						viewBox: "0 0 29 29",
						"aria-hidden": "true",
						style: { color: e.color },
						children: [
							/* @__PURE__ */ M.jsx("rect", {
								width: "29",
								height: "29",
								rx: "2",
								fill: "white"
							}),
							[
								[3, 3],
								[19, 3],
								[3, 19]
							].map(([t, n]) => /* @__PURE__ */ M.jsxs("g", { children: [
								/* @__PURE__ */ M.jsx("rect", {
									x: t,
									y: n,
									width: "7",
									height: "7",
									rx: e.shape === "rounded" ? 2 : 0,
									fill: "currentColor"
								}),
								/* @__PURE__ */ M.jsx("rect", {
									x: t + 1,
									y: n + 1,
									width: "5",
									height: "5",
									rx: "1",
									fill: "white"
								}),
								/* @__PURE__ */ M.jsx("rect", {
									x: t + 2,
									y: n + 2,
									width: "3",
									height: "3",
									fill: "currentColor"
								})
							] }, `${t}-${n}`)),
							Array.from({ length: 121 }, (t, n) => {
								let r = 3 + n % 11 * 2, i = 3 + Math.floor(n / 11) * 2;
								return r < 11 && (i < 11 || i > 17) || r > 17 && i < 11 || (n * 7 + Math.floor(n / 11)) % 5 < 2 ? null : /* @__PURE__ */ M.jsx("rect", {
									x: r,
									y: i,
									width: "1.8",
									height: "1.8",
									rx: e.shape === "rounded" ? .6 : 0,
									fill: "currentColor"
								}, n);
							})
						]
					}), /* @__PURE__ */ M.jsx("strong", { children: e.name })]
				}, e.name))
			}),
			/* @__PURE__ */ M.jsx("div", {
				className: "qr-style-subtabs",
				role: "tablist",
				"aria-label": "Styling controls",
				children: [
					["colors", "Colors"],
					["dots", "QR Dots"],
					["eyes", "Corner Squares (Eyes)"],
					["logo", "Logo"],
					["frames", "Frames"],
					["effects", "Effects"]
				].map(([e, t]) => /* @__PURE__ */ M.jsx("button", {
					type: "button",
					role: "tab",
					"aria-selected": u === e,
					className: u === e ? "active" : "",
					onClick: () => d(e),
					children: t
				}, e))
			}),
			/* @__PURE__ */ M.jsxs("div", {
				className: "qr-style-subpanel",
				role: "tabpanel",
				children: [
					u === "colors" && /* @__PURE__ */ M.jsx(M.Fragment, { children: /* @__PURE__ */ M.jsxs(rn, {
						title: "Colors",
						children: [
							/* @__PURE__ */ M.jsxs("div", {
								className: "qr-field-row",
								children: [/* @__PURE__ */ M.jsx(an, {
									label: "Foreground",
									value: e.foreground,
									onChange: (e) => a({ foreground: e })
								}), /* @__PURE__ */ M.jsx(an, {
									label: "Background",
									value: e.background,
									onChange: (e) => a({ background: e })
								})]
							}),
							/* @__PURE__ */ M.jsxs("label", {
								className: "qr-field",
								children: [/* @__PURE__ */ M.jsx("span", { children: "Gradient mode" }), /* @__PURE__ */ M.jsxs("select", {
									value: e.gradientType,
									onChange: (e) => void y(e.target.value),
									children: [
										/* @__PURE__ */ M.jsx("option", {
											value: "none",
											children: "None"
										}),
										/* @__PURE__ */ M.jsx("option", {
											className: "qr-option-heading",
											disabled: !0,
											children: "— Linear —"
										}),
										/* @__PURE__ */ M.jsx("option", {
											value: "linear-lr",
											children: "Left → Right"
										}),
										/* @__PURE__ */ M.jsx("option", {
											value: "linear-rl",
											children: "Right → Left"
										}),
										/* @__PURE__ */ M.jsx("option", {
											value: "linear-tb",
											children: "Top → Bottom"
										}),
										/* @__PURE__ */ M.jsx("option", {
											value: "linear-bt",
											children: "Bottom → Top"
										}),
										/* @__PURE__ */ M.jsx("option", {
											value: "diagonal-down",
											children: "Diagonal ↘"
										}),
										/* @__PURE__ */ M.jsx("option", {
											value: "diagonal-up",
											children: "Diagonal ↗"
										}),
										/* @__PURE__ */ M.jsx("option", {
											className: "qr-option-heading",
											disabled: !0,
											children: "— Radial —"
										}),
										/* @__PURE__ */ M.jsx("option", {
											value: "radial-center",
											children: "Centered radial"
										}),
										/* @__PURE__ */ M.jsx("option", {
											value: "radial-offset",
											children: "Offset radial"
										}),
										/* @__PURE__ */ M.jsx("option", {
											value: "radial-ellipse",
											children: "Elliptical radial"
										}),
										/* @__PURE__ */ M.jsx("option", {
											value: "spotlight",
											children: "Soft spotlight"
										}),
										/* @__PURE__ */ M.jsx("option", {
											className: "qr-option-heading",
											disabled: !0,
											children: "— Angular —"
										}),
										/* @__PURE__ */ M.jsx("option", {
											value: "conic",
											children: "Conic sweep"
										}),
										/* @__PURE__ */ M.jsx("option", {
											value: "pie",
											children: "Pie-slice gradient"
										}),
										/* @__PURE__ */ M.jsx("option", {
											value: "spiral",
											children: "Spiral gradient"
										}),
										/* @__PURE__ */ M.jsx("option", {
											className: "qr-option-heading",
											disabled: !0,
											children: "— QR module —"
										}),
										/* @__PURE__ */ M.jsx("option", {
											value: "module-horizontal",
											children: "Horizontal module gradient"
										}),
										/* @__PURE__ */ M.jsx("option", {
											value: "module-vertical",
											children: "Vertical module gradient"
										}),
										/* @__PURE__ */ M.jsx("option", {
											value: "module-radial",
											children: "Radial module gradient"
										}),
										/* @__PURE__ */ M.jsx("option", {
											className: "qr-option-heading",
											disabled: !0,
											children: "— Logo-aware —"
										}),
										/* @__PURE__ */ M.jsx("option", {
											value: "logo-toward",
											children: "Gradient toward logo"
										}),
										/* @__PURE__ */ M.jsx("option", {
											value: "logo-away",
											children: "Gradient away from logo"
										}),
										/* @__PURE__ */ M.jsx("option", {
											value: "logo-match",
											children: "Logo color-matched"
										}),
										/* @__PURE__ */ M.jsx("option", {
											value: "auto-contrast",
											children: "Auto-contrast gradient"
										})
									]
								})]
							}),
							e.gradientType !== "none" && /* @__PURE__ */ M.jsxs(M.Fragment, { children: [
								/* @__PURE__ */ M.jsx("div", {
									className: "qr-gradient-stops",
									children: g.map((e, t) => /* @__PURE__ */ M.jsx(an, {
										label: `Stop ${t + 1}`,
										value: e,
										onChange: (e) => _(t, e)
									}, t))
								}),
								/* @__PURE__ */ M.jsxs("div", {
									className: "qr-gradient-actions",
									children: [/* @__PURE__ */ M.jsx("button", {
										type: "button",
										disabled: g.length >= 6,
										onClick: () => v([...g, g[g.length - 1]]),
										children: "+ Add stop"
									}), /* @__PURE__ */ M.jsx("button", {
										type: "button",
										disabled: g.length <= 2,
										onClick: () => v(g.slice(0, -1)),
										children: "− Remove stop"
									})]
								}),
								/* @__PURE__ */ M.jsx("div", {
									className: "qr-gradient-presets",
									children: tn.map((e) => /* @__PURE__ */ M.jsx("button", {
										type: "button",
										onClick: () => v(e.colors),
										style: { background: `linear-gradient(90deg,${e.colors.join(",")})` },
										children: /* @__PURE__ */ M.jsx("span", { children: e.name })
									}, e.name))
								}),
								/* @__PURE__ */ M.jsxs("div", {
									className: "qr-field-row",
									children: [/* @__PURE__ */ M.jsxs("label", {
										className: "qr-field",
										children: [/* @__PURE__ */ M.jsx("span", { children: "Apply gradient to" }), /* @__PURE__ */ M.jsxs("select", {
											value: e.gradientTarget,
											onChange: (e) => a({ gradientTarget: e.target.value }),
											children: [
												/* @__PURE__ */ M.jsx("option", {
													value: "data",
													children: "Data modules"
												}),
												/* @__PURE__ */ M.jsx("option", {
													value: "eyes",
													children: "Finder eyes region"
												}),
												/* @__PURE__ */ M.jsx("option", {
													value: "data-eyes",
													children: "Data + eyes"
												}),
												/* @__PURE__ */ M.jsx("option", {
													value: "quiet-zone",
													children: "Quiet zone"
												})
											]
										})]
									}), /* @__PURE__ */ M.jsxs("label", {
										className: "qr-field",
										children: [/* @__PURE__ */ M.jsx("span", { children: "Blend / texture" }), /* @__PURE__ */ M.jsxs("select", {
											value: e.gradientPattern,
											onChange: (e) => a({ gradientPattern: e.target.value }),
											children: [
												/* @__PURE__ */ M.jsx("option", {
													value: "none",
													children: "None"
												}),
												/* @__PURE__ */ M.jsx("option", {
													className: "qr-option-heading",
													disabled: !0,
													children: "— Noise —"
												}),
												/* @__PURE__ */ M.jsx("option", {
													value: "perlin",
													children: "Perlin noise"
												}),
												/* @__PURE__ */ M.jsx("option", {
													value: "fractal",
													children: "Fractal noise"
												}),
												/* @__PURE__ */ M.jsx("option", {
													value: "grain",
													children: "Grainy"
												}),
												/* @__PURE__ */ M.jsx("option", {
													value: "speckle",
													children: "Soft speckle"
												}),
												/* @__PURE__ */ M.jsx("option", {
													className: "qr-option-heading",
													disabled: !0,
													children: "— Patterns —"
												}),
												/* @__PURE__ */ M.jsx("option", {
													value: "stripes",
													children: "Stripes"
												}),
												/* @__PURE__ */ M.jsx("option", {
													value: "dots",
													children: "Dots"
												}),
												/* @__PURE__ */ M.jsx("option", {
													value: "mesh",
													children: "Mesh"
												}),
												/* @__PURE__ */ M.jsx("option", {
													value: "waves",
													children: "Waves"
												})
											]
										})]
									})]
								}),
								/* @__PURE__ */ M.jsxs("label", {
									className: "qr-field",
									children: [/* @__PURE__ */ M.jsx("span", { children: "Eye-specific gradient" }), /* @__PURE__ */ M.jsxs("select", {
										value: e.eyeGradientMode,
										onChange: (e) => a({ eyeGradientMode: e.target.value }),
										children: [
											/* @__PURE__ */ M.jsx("option", {
												value: "none",
												children: "Use eye colors"
											}),
											/* @__PURE__ */ M.jsx("option", {
												value: "whole",
												children: "Eye-only gradient"
											}),
											/* @__PURE__ */ M.jsx("option", {
												value: "ring",
												children: "Eye ring gradient"
											}),
											/* @__PURE__ */ M.jsx("option", {
												value: "pupil",
												children: "Eye pupil gradient"
											}),
											/* @__PURE__ */ M.jsx("option", {
												value: "dual",
												children: "Dual-tone eyes"
											})
										]
									})]
								})
							] }),
							/* @__PURE__ */ M.jsx("div", {
								className: "qr-theme-grid",
								children: en.map((e) => /* @__PURE__ */ M.jsxs("button", {
									type: "button",
									onClick: () => a(e),
									children: [/* @__PURE__ */ M.jsx("i", { style: { background: `linear-gradient(135deg, ${e.gradientStart}, ${e.gradientEnd})` } }), e.name]
								}, e.name))
							})
						]
					}) }),
					u === "dots" && /* @__PURE__ */ M.jsx(M.Fragment, { children: /* @__PURE__ */ M.jsxs(rn, {
						title: "Modules (QR dots)",
						children: [
							/* @__PURE__ */ M.jsxs("label", {
								className: "qr-field",
								children: [/* @__PURE__ */ M.jsx("span", { children: "Shape" }), /* @__PURE__ */ M.jsxs("select", {
									value: e.moduleShape,
									onChange: (e) => a({ moduleShape: e.target.value }),
									children: [
										/* @__PURE__ */ M.jsx("option", {
											value: "square",
											children: "Square"
										}),
										/* @__PURE__ */ M.jsx("option", {
											value: "rounded",
											children: "Rounded"
										}),
										/* @__PURE__ */ M.jsx("option", {
											value: "circle",
											children: "Circle"
										}),
										/* @__PURE__ */ M.jsx("option", {
											value: "hexagon",
											children: "Hexagon"
										}),
										/* @__PURE__ */ M.jsx("option", {
											value: "diamond",
											children: "Diamond"
										}),
										/* @__PURE__ */ M.jsx("option", {
											value: "soft-diamond",
											children: "Soft Diamond"
										}),
										/* @__PURE__ */ M.jsx("option", {
											value: "capsule",
											children: "Capsule"
										}),
										/* @__PURE__ */ M.jsx("option", {
											value: "squircle",
											children: "Squircle"
										}),
										/* @__PURE__ */ M.jsx("option", {
											value: "octagon",
											children: "Octagon"
										}),
										/* @__PURE__ */ M.jsx("option", {
											value: "teardrop",
											children: "Teardrop"
										}),
										/* @__PURE__ */ M.jsx("option", {
											value: "triangle-up",
											children: "Triangle (up)"
										}),
										/* @__PURE__ */ M.jsx("option", {
											value: "triangle-down",
											children: "Triangle (down)"
										}),
										/* @__PURE__ */ M.jsx("option", {
											value: "star-four",
											children: "Star (4-point)"
										}),
										/* @__PURE__ */ M.jsx("option", {
											value: "concentric",
											children: "Concentric circle"
										})
									]
								})]
							}),
							/* @__PURE__ */ M.jsx(sn, {
								label: "Module size",
								value: e.moduleScale,
								min: .5,
								max: 1,
								step: .02,
								output: `${Math.round(e.moduleScale * 100)}%`,
								onChange: (e) => a({ moduleScale: e })
							}),
							/* @__PURE__ */ M.jsxs("label", {
								className: "qr-field",
								children: [/* @__PURE__ */ M.jsx("span", { children: "Pattern preset" }), /* @__PURE__ */ M.jsxs("select", {
									value: e.patternPreset,
									onChange: (e) => a({
										patternPreset: e.target.value,
										artistic: e.target.value === "artistic"
									}),
									children: [
										/* @__PURE__ */ M.jsx("option", {
											value: "classic",
											children: "Classic grid"
										}),
										/* @__PURE__ */ M.jsx("option", {
											value: "soft",
											children: "Soft dots"
										}),
										/* @__PURE__ */ M.jsx("option", {
											value: "tech",
											children: "Tech matrix"
										}),
										/* @__PURE__ */ M.jsx("option", {
											value: "artistic",
											children: "Artistic mask"
										})
									]
								})]
							})
						]
					}) }),
					u === "eyes" && /* @__PURE__ */ M.jsx(M.Fragment, { children: /* @__PURE__ */ M.jsxs(rn, {
						title: "Eyes (corner squares)",
						children: [
							/* @__PURE__ */ M.jsxs("label", {
								className: "qr-field",
								children: [/* @__PURE__ */ M.jsx("span", { children: "Eye shape" }), /* @__PURE__ */ M.jsxs("select", {
									value: e.eyeShape,
									onChange: (e) => a({ eyeShape: e.target.value }),
									children: [
										/* @__PURE__ */ M.jsx("option", {
											value: "square",
											children: "Square"
										}),
										/* @__PURE__ */ M.jsx("option", {
											value: "rounded",
											children: "Rounded"
										}),
										/* @__PURE__ */ M.jsx("option", {
											value: "circle",
											children: "Circle"
										}),
										/* @__PURE__ */ M.jsx("option", {
											value: "leaf",
											children: "Leaf"
										}),
										/* @__PURE__ */ M.jsx("option", {
											value: "hexagon",
											children: "Hexagon"
										}),
										/* @__PURE__ */ M.jsx("option", {
											value: "diamond",
											children: "Diamond"
										}),
										/* @__PURE__ */ M.jsx("option", {
											value: "capsule",
											children: "Capsule"
										}),
										/* @__PURE__ */ M.jsx("option", {
											value: "teardrop",
											children: "Teardrop"
										}),
										/* @__PURE__ */ M.jsx("option", {
											value: "star-four",
											children: "Star (4-point)"
										}),
										/* @__PURE__ */ M.jsx("option", {
											value: "triangle-up",
											children: "Triangle (up)"
										}),
										/* @__PURE__ */ M.jsx("option", {
											value: "triangle-down",
											children: "Triangle (down)"
										}),
										/* @__PURE__ */ M.jsx("option", {
											value: "honeycomb",
											children: "Honeycomb"
										}),
										/* @__PURE__ */ M.jsx("option", {
											value: "pebble",
											children: "Pebble / blob"
										}),
										/* @__PURE__ */ M.jsx("option", {
											value: "concentric",
											children: "Concentric circle"
										}),
										/* @__PURE__ */ M.jsx("option", {
											value: "heart",
											children: "Heart"
										})
									]
								})]
							}),
							/* @__PURE__ */ M.jsxs("div", {
								className: "qr-field-row",
								children: [/* @__PURE__ */ M.jsx(an, {
									label: "Outer",
									value: e.eyeOuterColor,
									onChange: (e) => a({ eyeOuterColor: e })
								}), /* @__PURE__ */ M.jsx(an, {
									label: "Inner",
									value: e.eyeInnerColor,
									onChange: (e) => a({ eyeInnerColor: e })
								})]
							}),
							/* @__PURE__ */ M.jsxs("div", {
								className: "qr-eye-presets",
								children: [
									/* @__PURE__ */ M.jsx("button", {
										type: "button",
										onClick: () => a({
											eyeShape: "square",
											eyeOuterColor: e.foreground,
											eyeInnerColor: e.foreground
										}),
										children: "Classic"
									}),
									/* @__PURE__ */ M.jsx("button", {
										type: "button",
										onClick: () => a({
											eyeShape: "rounded",
											eyeOuterColor: e.gradientStart,
											eyeInnerColor: e.gradientEnd
										}),
										children: "Duo"
									}),
									/* @__PURE__ */ M.jsx("button", {
										type: "button",
										onClick: () => a({ eyeShape: "circle" }),
										children: "Orbit"
									})
								]
							})
						]
					}) }),
					u === "logo" && /* @__PURE__ */ M.jsx(M.Fragment, { children: /* @__PURE__ */ M.jsxs(rn, {
						title: "Logo",
						children: [
							/* @__PURE__ */ M.jsxs("div", {
								className: "qr-logo-source",
								role: "group",
								"aria-label": "Logo source",
								children: [
									/* @__PURE__ */ M.jsx("button", {
										type: "button",
										className: r === "none" ? "active" : "",
										onClick: () => S("none"),
										children: "None"
									}),
									/* @__PURE__ */ M.jsx("button", {
										type: "button",
										className: r === "upload" ? "active" : "",
										onClick: () => {
											r !== "upload" && S("upload");
										},
										children: "Upload custom"
									}),
									/* @__PURE__ */ M.jsx("button", {
										type: "button",
										className: r === "preset" ? "active" : "",
										onClick: () => {
											r !== "preset" && S("preset");
										},
										children: "Preset icons"
									}),
									/* @__PURE__ */ M.jsx("button", {
										type: "button",
										className: r === "text" ? "active" : "",
										onClick: C,
										children: "Text logo"
									})
								]
							}),
							r === "upload" && /* @__PURE__ */ M.jsxs(M.Fragment, { children: [/* @__PURE__ */ M.jsxs("label", {
								className: "qr-field qr-logo-upload",
								children: [/* @__PURE__ */ M.jsx("span", { children: "Choose logo" }), /* @__PURE__ */ M.jsx("input", {
									type: "file",
									accept: "image/png,image/jpeg,image/webp",
									onChange: b
								})]
							}), n && /* @__PURE__ */ M.jsxs("p", {
								className: "qr-selected-file",
								"aria-live": "polite",
								children: ["Selected: ", /* @__PURE__ */ M.jsx("strong", { children: n })]
							})] }),
							r === "preset" && /* @__PURE__ */ M.jsx("div", {
								className: "qr-preset-logo-grid",
								"aria-label": "Preset icons",
								children: wt.map((e) => /* @__PURE__ */ M.jsxs("button", {
									type: "button",
									className: i === e.id ? "active" : "",
									"aria-pressed": i === e.id,
									onClick: () => void x(e.id),
									title: `${e.category}: ${e.label}`,
									children: [
										/* @__PURE__ */ M.jsx("img", {
											src: Tt(e),
											alt: ""
										}),
										/* @__PURE__ */ M.jsx("span", { children: e.label }),
										e.recommendedFor.includes(t) && /* @__PURE__ */ M.jsx("small", { children: "Recommended" })
									]
								}, e.id))
							}),
							r === "text" && /* @__PURE__ */ M.jsxs("div", {
								className: "qr-text-logo-options",
								children: [
									/* @__PURE__ */ M.jsxs("label", {
										className: "qr-field",
										children: [
											/* @__PURE__ */ M.jsx("span", { children: "Text" }),
											/* @__PURE__ */ M.jsx("input", {
												...N,
												value: e.textLogo.text,
												maxLength: 12,
												inputMode: "text",
												autoCapitalize: "characters",
												onChange: (e) => w({ text: e.target.value }),
												placeholder: "MENU"
											}),
											/* @__PURE__ */ M.jsxs("small", { children: [e.textLogo.text.length, "/12 characters · A-Z, 0-9, spaces, period, dash, underscore"] })
										]
									}),
									/* @__PURE__ */ M.jsxs("div", {
										className: "qr-field-row",
										children: [/* @__PURE__ */ M.jsxs("label", {
											className: "qr-field",
											children: [/* @__PURE__ */ M.jsx("span", { children: "Font family" }), /* @__PURE__ */ M.jsxs("select", {
												value: e.textLogo.fontFamily,
												onChange: (e) => w({ fontFamily: e.target.value }),
												children: [
													/* @__PURE__ */ M.jsx("option", { children: "Segoe UI" }),
													/* @__PURE__ */ M.jsx("option", { children: "Georgia" }),
													/* @__PURE__ */ M.jsx("option", { children: "Courier New" }),
													/* @__PURE__ */ M.jsx("option", { children: "Trebuchet MS" }),
													/* @__PURE__ */ M.jsx("option", { children: "Impact" })
												]
											})]
										}), /* @__PURE__ */ M.jsxs("label", {
											className: "qr-field",
											children: [/* @__PURE__ */ M.jsx("span", { children: "Font weight" }), /* @__PURE__ */ M.jsxs("select", {
												value: e.textLogo.fontWeight,
												onChange: (e) => w({ fontWeight: e.target.value }),
												children: [
													/* @__PURE__ */ M.jsx("option", {
														value: "regular",
														children: "Regular"
													}),
													/* @__PURE__ */ M.jsx("option", {
														value: "medium",
														children: "Medium"
													}),
													/* @__PURE__ */ M.jsx("option", {
														value: "semibold",
														children: "Semibold"
													}),
													/* @__PURE__ */ M.jsx("option", {
														value: "bold",
														children: "Bold"
													})
												]
											})]
										})]
									}),
									/* @__PURE__ */ M.jsx(sn, {
										label: "Font size",
										value: e.textLogo.fontSize,
										min: 10,
										max: 128,
										step: 1,
										output: `${e.textLogo.fontSize}px`,
										onChange: (e) => w({ fontSize: e })
									}),
									/* @__PURE__ */ M.jsxs("div", {
										className: "qr-field-row",
										children: [/* @__PURE__ */ M.jsx(an, {
											label: "Text color",
											value: e.textLogo.color,
											onChange: (e) => w({
												color: e,
												autoContrast: !1
											})
										}), /* @__PURE__ */ M.jsx(an, {
											label: "Background",
											value: e.textLogo.backgroundColor,
											onChange: (e) => w({ backgroundColor: e })
										})]
									}),
									/* @__PURE__ */ M.jsxs("label", {
										className: "qr-field",
										children: [/* @__PURE__ */ M.jsx("span", { children: "Background shape" }), /* @__PURE__ */ M.jsxs("select", {
											value: e.textLogo.backgroundShape,
											onChange: (e) => w({ backgroundShape: e.target.value }),
											children: [
												/* @__PURE__ */ M.jsx("option", {
													value: "circle",
													children: "Circle"
												}),
												/* @__PURE__ */ M.jsx("option", {
													value: "rounded-square",
													children: "Rounded square"
												}),
												/* @__PURE__ */ M.jsx("option", {
													value: "squircle",
													children: "Squircle"
												}),
												/* @__PURE__ */ M.jsx("option", {
													value: "capsule",
													children: "Capsule"
												})
											]
										})]
									}),
									/* @__PURE__ */ M.jsx(sn, {
										label: "Background padding",
										value: e.textLogo.padding,
										min: .1,
										max: .2,
										step: .01,
										output: `${Math.round(e.textLogo.padding * 100)}%`,
										onChange: (e) => w({ padding: e })
									}),
									/* @__PURE__ */ M.jsx(on, {
										label: "Auto contrast",
										checked: e.textLogo.autoContrast,
										onChange: (e) => w({ autoContrast: e })
									}),
									/* @__PURE__ */ M.jsx("p", {
										className: "qr-help",
										children: "Auto contrast defaults to on. Choosing a text color turns it off; turn it back on to automatically use black or white. Text remains centered in a protected logo zone, and error correction is boosted to Q."
									}),
									(f.length > 0 || e.textLogo.text.length > 8) && /* @__PURE__ */ M.jsx("div", {
										className: "qr-text-logo-warning",
										role: "status",
										children: [.../* @__PURE__ */ new Set([...f, ...e.textLogo.text.length > 8 ? ["Long text may reduce clarity."] : []])].map((e) => /* @__PURE__ */ M.jsx("p", { children: e }, e))
									})
								]
							}),
							r !== "text" && e.logoDataUrl && /* @__PURE__ */ M.jsx("button", {
								type: "button",
								className: "qr-quiet-button qr-remove-logo",
								onClick: () => S(r),
								children: "Remove logo"
							}),
							r !== "text" && !e.logoDataUrl && /* @__PURE__ */ M.jsx("p", {
								className: "qr-logo-prompt",
								children: "Choose a preset icon, upload a logo, or select Text logo to enable logo settings."
							}),
							r !== "text" && /* @__PURE__ */ M.jsxs("fieldset", {
								className: "qr-logo-options",
								disabled: !e.logoDataUrl,
								"aria-label": "Logo settings",
								children: [
									/* @__PURE__ */ M.jsx(sn, {
										label: "Logo size",
										value: e.logoSize,
										min: .08,
										max: .3,
										step: .01,
										output: `${Math.round(e.logoSize * 100)}%`,
										onChange: (e) => a({ logoSize: e })
									}),
									/* @__PURE__ */ M.jsx(sn, {
										label: "Logo padding",
										value: e.logoPadding,
										min: 0,
										max: .25,
										step: .01,
										output: `${Math.round(e.logoPadding * 100)}%`,
										onChange: (e) => a({ logoPadding: e })
									}),
									/* @__PURE__ */ M.jsxs("label", {
										className: "qr-field",
										children: [/* @__PURE__ */ M.jsx("span", { children: "Logo background shape" }), /* @__PURE__ */ M.jsxs("select", {
											value: e.logoBackgroundShape,
											onChange: (e) => a({ logoBackgroundShape: e.target.value }),
											children: [
												/* @__PURE__ */ M.jsx("option", {
													value: "square",
													children: "Square"
												}),
												/* @__PURE__ */ M.jsx("option", {
													value: "rounded",
													children: "Rounded square"
												}),
												/* @__PURE__ */ M.jsx("option", {
													value: "squircle",
													children: "Squircle"
												}),
												/* @__PURE__ */ M.jsx("option", {
													value: "circle",
													children: "Circle"
												})
											]
										})]
									}),
									/* @__PURE__ */ M.jsx(on, {
										label: "Auto contrast",
										checked: e.logoAutoContrast,
										onChange: (e) => a({ logoAutoContrast: e })
									}),
									/* @__PURE__ */ M.jsx(on, {
										label: "White safety border",
										checked: e.logoWhiteBorder,
										onChange: (e) => a({ logoWhiteBorder: e })
									}),
									/* @__PURE__ */ M.jsx(on, {
										label: "Safe mode (protect ECC)",
										checked: e.logoSafeMode,
										onChange: (e) => a({ logoSafeMode: e })
									}),
									/* @__PURE__ */ M.jsx(on, {
										label: "Auto-adjust error correction",
										checked: e.logoAutoEcc,
										onChange: (e) => a({ logoAutoEcc: e })
									}),
									/* @__PURE__ */ M.jsx("p", {
										className: "qr-help",
										children: "The white safety border clears one extra module around the logo. Auto contrast only controls the backdrop directly beneath it."
									})
								]
							})
						]
					}) }),
					u === "frames" && /* @__PURE__ */ M.jsx(M.Fragment, { children: /* @__PURE__ */ M.jsxs(rn, {
						title: "Frames",
						children: [/* @__PURE__ */ M.jsx(on, {
							label: "Enable frame",
							checked: e.frame.enabled,
							onChange: (e) => T({ enabled: e })
						}), e.frame.enabled && /* @__PURE__ */ M.jsxs("div", {
							className: "qr-frame-options",
							children: [
								/* @__PURE__ */ M.jsx("div", {
									className: "qr-frame-presets",
									"aria-label": "Frame presets",
									children: le.map((t) => /* @__PURE__ */ M.jsx("button", {
										type: "button",
										className: e.frame.preset === t.id ? "active" : "",
										onClick: () => T({
											...t.patch,
											preset: t.id
										}),
										children: t.label
									}, t.id))
								}),
								/* @__PURE__ */ M.jsxs("label", {
									className: "qr-field",
									children: [/* @__PURE__ */ M.jsx("span", { children: "Frame style" }), /* @__PURE__ */ M.jsxs("select", {
										value: e.frame.style,
										onChange: (e) => T({
											style: e.target.value,
											preset: null
										}),
										children: [
											/* @__PURE__ */ M.jsx("option", {
												className: "qr-option-heading",
												disabled: !0,
												children: "Basic frames"
											}),
											/* @__PURE__ */ M.jsx("option", {
												value: "rectangle",
												children: "Rectangle"
											}),
											/* @__PURE__ */ M.jsx("option", {
												value: "rounded-rectangle",
												children: "Rounded rectangle"
											}),
											/* @__PURE__ */ M.jsx("option", {
												value: "squircle",
												children: "Squircle"
											}),
											/* @__PURE__ */ M.jsx("option", {
												value: "capsule",
												children: "Capsule"
											}),
											/* @__PURE__ */ M.jsx("option", {
												value: "circle",
												children: "Circle"
											}),
											/* @__PURE__ */ M.jsx("option", {
												className: "qr-option-heading",
												disabled: !0,
												children: "Decorative frames"
											}),
											/* @__PURE__ */ M.jsx("option", {
												value: "outline",
												children: "Outline"
											}),
											/* @__PURE__ */ M.jsx("option", {
												value: "thick-border",
												children: "Thick border"
											}),
											/* @__PURE__ */ M.jsx("option", {
												value: "glow",
												children: "Glow"
											}),
											/* @__PURE__ */ M.jsx("option", {
												value: "shadow",
												children: "Shadow"
											}),
											/* @__PURE__ */ M.jsx("option", {
												value: "gradient-border",
												children: "Gradient border"
											}),
											/* @__PURE__ */ M.jsx("option", {
												value: "pattern-border",
												children: "Pattern border"
											}),
											/* @__PURE__ */ M.jsx("option", {
												className: "qr-option-heading",
												disabled: !0,
												children: "Icon frames"
											}),
											/* @__PURE__ */ M.jsx("option", {
												value: "arrow-left",
												children: "Arrow left"
											}),
											/* @__PURE__ */ M.jsx("option", {
												value: "arrow-right",
												children: "Arrow right"
											}),
											/* @__PURE__ */ M.jsx("option", {
												value: "arrow-down",
												children: "Arrow down"
											}),
											/* @__PURE__ */ M.jsx("option", {
												value: "camera",
												children: "Camera"
											}),
											/* @__PURE__ */ M.jsx("option", {
												value: "phone",
												children: "Phone"
											}),
											/* @__PURE__ */ M.jsx("option", {
												value: "tap-icon",
												children: "Tap icon"
											})
										]
									})]
								}),
								/* @__PURE__ */ M.jsx(sn, {
									label: "Thickness",
									value: e.frame.thickness,
									min: .02,
									max: .15,
									step: .01,
									output: `${Math.round(e.frame.thickness * 100)}%`,
									onChange: (e) => T({
										thickness: e,
										preset: null
									})
								}),
								/* @__PURE__ */ M.jsx(sn, {
									label: "QR separation",
									value: e.frame.padding,
									min: .06,
									max: .12,
									step: .01,
									output: `${Math.round(e.frame.padding * 100)}%`,
									onChange: (e) => T({
										padding: e,
										preset: null
									})
								}),
								/* @__PURE__ */ M.jsx(sn, {
									label: "Corner radius",
									value: e.frame.cornerRadius,
									min: 0,
									max: .5,
									step: .01,
									output: `${Math.round(e.frame.cornerRadius * 100)}%`,
									onChange: (e) => T({
										cornerRadius: e,
										preset: null
									})
								}),
								/* @__PURE__ */ M.jsx(an, {
									label: "Frame color (solid)",
									value: e.frame.color,
									onChange: (t) => T({
										color: t,
										gradient: {
											...e.frame.gradient,
											enabled: !1
										},
										style: e.frame.style === "gradient-border" ? "rounded-rectangle" : e.frame.style,
										preset: null
									})
								}),
								/* @__PURE__ */ M.jsx(on, {
									label: "Gradient border",
									checked: e.frame.gradient.enabled,
									onChange: (e) => ne({ enabled: e })
								}),
								e.frame.gradient.enabled && /* @__PURE__ */ M.jsxs(M.Fragment, { children: [
									/* @__PURE__ */ M.jsxs("div", {
										className: "qr-field-row",
										children: [/* @__PURE__ */ M.jsxs("label", {
											className: "qr-field",
											children: [/* @__PURE__ */ M.jsx("span", { children: "Gradient type" }), /* @__PURE__ */ M.jsxs("select", {
												value: e.frame.gradient.type,
												onChange: (e) => ne({ type: e.target.value }),
												children: [
													/* @__PURE__ */ M.jsx("option", {
														value: "linear",
														children: "Linear"
													}),
													/* @__PURE__ */ M.jsx("option", {
														value: "radial",
														children: "Radial"
													}),
													/* @__PURE__ */ M.jsx("option", {
														value: "conic",
														children: "Conic"
													})
												]
											})]
										}), /* @__PURE__ */ M.jsxs("label", {
											className: "qr-field",
											children: [/* @__PURE__ */ M.jsx("span", { children: "Direction" }), /* @__PURE__ */ M.jsxs("select", {
												value: e.frame.gradient.direction,
												onChange: (e) => ne({ direction: e.target.value }),
												children: [
													/* @__PURE__ */ M.jsx("option", {
														value: "top-bottom",
														children: "Top → bottom"
													}),
													/* @__PURE__ */ M.jsx("option", {
														value: "left-right",
														children: "Left → right"
													}),
													/* @__PURE__ */ M.jsx("option", {
														value: "diagonal",
														children: "Diagonal"
													})
												]
											})]
										})]
									}),
									/* @__PURE__ */ M.jsx("div", {
										className: "qr-gradient-stops",
										children: e.frame.gradient.stops.map((t, n) => /* @__PURE__ */ M.jsx(an, {
											label: `Stop ${n + 1}`,
											value: t,
											onChange: (t) => ne({ stops: e.frame.gradient.stops.map((e, r) => r === n ? t : e) })
										}, n))
									}),
									/* @__PURE__ */ M.jsxs("div", {
										className: "qr-gradient-actions",
										children: [/* @__PURE__ */ M.jsx("button", {
											type: "button",
											disabled: e.frame.gradient.stops.length >= 6,
											onClick: () => ne({ stops: [...e.frame.gradient.stops, e.frame.gradient.stops.at(-1) || e.frame.color] }),
											children: "+ Add stop"
										}), /* @__PURE__ */ M.jsx("button", {
											type: "button",
											disabled: e.frame.gradient.stops.length <= 2,
											onClick: () => ne({ stops: e.frame.gradient.stops.slice(0, -1) }),
											children: "− Remove stop"
										})]
									})
								] }),
								/* @__PURE__ */ M.jsxs("label", {
									className: "qr-field",
									children: [/* @__PURE__ */ M.jsx("span", { children: "Border pattern" }), /* @__PURE__ */ M.jsxs("select", {
										value: e.frame.pattern,
										onChange: (t) => T({
											pattern: t.target.value,
											style: t.target.value === "none" ? e.frame.style : "pattern-border",
											preset: null
										}),
										children: [
											/* @__PURE__ */ M.jsx("option", {
												value: "none",
												children: "None"
											}),
											/* @__PURE__ */ M.jsx("option", {
												value: "dots",
												children: "Dots"
											}),
											/* @__PURE__ */ M.jsx("option", {
												value: "stripes",
												children: "Stripes"
											}),
											/* @__PURE__ */ M.jsx("option", {
												value: "waves",
												children: "Waves"
											}),
											/* @__PURE__ */ M.jsx("option", {
												value: "mesh",
												children: "Mesh"
											}),
											/* @__PURE__ */ M.jsx("option", {
												value: "grid",
												children: "Grid"
											})
										]
									})]
								}),
								e.frame.pattern !== "none" && /* @__PURE__ */ M.jsx(sn, {
									label: "Pattern opacity",
									value: e.frame.patternOpacity,
									min: .1,
									max: .4,
									step: .01,
									output: `${Math.round(e.frame.patternOpacity * 100)}%`,
									onChange: (e) => T({ patternOpacity: e })
								}),
								/* @__PURE__ */ M.jsxs("label", {
									className: "qr-field",
									children: [
										/* @__PURE__ */ M.jsx("span", { children: "Frame text" }),
										/* @__PURE__ */ M.jsx("input", {
											...N,
											value: e.frame.text,
											maxLength: 12,
											autoCapitalize: "characters",
											onChange: (e) => T({
												text: e.target.value,
												preset: null
											}),
											placeholder: "SCAN ME"
										}),
										/* @__PURE__ */ M.jsxs("small", { children: [e.frame.text.length, "/12 characters · A-Z, 0-9, spaces, period, dash, underscore"] })
									]
								}),
								/* @__PURE__ */ M.jsxs("div", {
									className: "qr-field-row",
									children: [/* @__PURE__ */ M.jsxs("label", {
										className: "qr-field",
										children: [/* @__PURE__ */ M.jsx("span", { children: "Text font" }), /* @__PURE__ */ M.jsxs("select", {
											value: e.frame.textFont,
											onChange: (e) => T({
												textFont: e.target.value,
												preset: null
											}),
											children: [
												/* @__PURE__ */ M.jsx("option", { children: "Segoe UI" }),
												/* @__PURE__ */ M.jsx("option", { children: "Georgia" }),
												/* @__PURE__ */ M.jsx("option", { children: "Courier New" }),
												/* @__PURE__ */ M.jsx("option", { children: "Trebuchet MS" }),
												/* @__PURE__ */ M.jsx("option", { children: "Impact" })
											]
										})]
									}), /* @__PURE__ */ M.jsxs("label", {
										className: "qr-field",
										children: [/* @__PURE__ */ M.jsx("span", { children: "Text weight" }), /* @__PURE__ */ M.jsxs("select", {
											value: e.frame.textWeight,
											onChange: (e) => T({
												textWeight: e.target.value,
												preset: null
											}),
											children: [
												/* @__PURE__ */ M.jsx("option", {
													value: "regular",
													children: "Regular"
												}),
												/* @__PURE__ */ M.jsx("option", {
													value: "medium",
													children: "Medium"
												}),
												/* @__PURE__ */ M.jsx("option", {
													value: "semibold",
													children: "Semibold"
												}),
												/* @__PURE__ */ M.jsx("option", {
													value: "bold",
													children: "Bold"
												})
											]
										})]
									})]
								}),
								/* @__PURE__ */ M.jsx(sn, {
									label: "Text size",
									value: e.frame.textSize,
									min: 10,
									max: 40,
									step: 1,
									output: `${e.frame.textSize}px`,
									onChange: (e) => T({
										textSize: e,
										preset: null
									})
								}),
								/* @__PURE__ */ M.jsx(an, {
									label: "Text color",
									value: e.frame.textColor,
									onChange: (e) => T({
										textColor: e,
										autoContrast: !1,
										preset: null
									})
								}),
								/* @__PURE__ */ M.jsx(on, {
									label: "Auto contrast",
									checked: e.frame.autoContrast,
									onChange: (e) => T({
										autoContrast: e,
										preset: null
									})
								}),
								/* @__PURE__ */ M.jsx("p", {
									className: "qr-help",
									children: "Frames are centered outside the QR quiet zone. Error correction is automatically boosted to Q."
								}),
								m.length > 0 && /* @__PURE__ */ M.jsx("div", {
									className: "qr-text-logo-warning",
									role: "status",
									children: m.map((e) => /* @__PURE__ */ M.jsx("p", { children: e }, e))
								})
							]
						})]
					}) }),
					u === "effects" && /* @__PURE__ */ M.jsx(M.Fragment, { children: /* @__PURE__ */ M.jsx(rn, {
						title: "Effects",
						children: /* @__PURE__ */ M.jsxs("div", {
							className: "qr-toggle-grid",
							children: [
								/* @__PURE__ */ M.jsx(on, {
									label: "Drop shadow",
									checked: e.dropShadow,
									onChange: (e) => a({ dropShadow: e })
								}),
								/* @__PURE__ */ M.jsx(on, {
									label: "Glow",
									checked: e.glow,
									onChange: (e) => a({ glow: e })
								}),
								/* @__PURE__ */ M.jsx(on, {
									label: "Noise",
									checked: e.noise,
									onChange: (e) => a({ noise: e })
								}),
								/* @__PURE__ */ M.jsx(on, {
									label: "Texture overlay",
									checked: e.texture,
									onChange: (e) => a({ texture: e })
								}),
								/* @__PURE__ */ M.jsx(on, {
									label: "Artistic QR mode",
									checked: e.artistic,
									onChange: (e) => a({ artistic: e })
								})
							]
						})
					}) })
				]
			})
		]
	});
}
function rn({ title: e, children: t }) {
	return /* @__PURE__ */ M.jsxs("section", {
		className: "qr-style-section",
		children: [/* @__PURE__ */ M.jsx("h3", { children: e }), t]
	});
}
function an({ label: e, value: t, disabled: n = !1, onChange: r }) {
	return /* @__PURE__ */ M.jsxs("label", {
		className: "qr-color-field",
		children: [/* @__PURE__ */ M.jsx("span", { children: e }), /* @__PURE__ */ M.jsxs("div", { children: [/* @__PURE__ */ M.jsx("input", {
			type: "color",
			value: t,
			disabled: n,
			onChange: (e) => r(e.target.value)
		}), /* @__PURE__ */ M.jsx("code", { children: t })] })]
	});
}
function on({ label: e, checked: t, onChange: n }) {
	return /* @__PURE__ */ M.jsxs("label", {
		className: "qr-switch",
		children: [
			/* @__PURE__ */ M.jsx("input", {
				type: "checkbox",
				checked: t,
				onChange: (e) => n(e.target.checked)
			}),
			/* @__PURE__ */ M.jsx("span", { "aria-hidden": "true" }),
			e
		]
	});
}
function sn({ label: e, value: t, min: n, max: r, step: i, output: a, onChange: o }) {
	return /* @__PURE__ */ M.jsxs("label", {
		className: "qr-range",
		children: [/* @__PURE__ */ M.jsxs("span", { children: [e, /* @__PURE__ */ M.jsx("output", { children: a })] }), /* @__PURE__ */ M.jsx("input", {
			type: "range",
			value: t,
			min: n,
			max: r,
			step: i,
			onChange: (e) => o(Number(e.target.value))
		})]
	});
}
async function cn(e) {
	let t = new Image();
	t.src = e, await t.decode();
	let n = document.createElement("canvas");
	n.width = 32, n.height = 32;
	let r = n.getContext("2d", { willReadFrequently: !0 });
	if (!r) throw Error("Logo color sampling is unavailable");
	r.drawImage(t, 0, 0, 32, 32);
	let i = r.getImageData(0, 0, 32, 32).data, a = 0, o = 0, s = 0, c = 0;
	for (let e = 0; e < i.length; e += 4) {
		let t = i[e + 3] / 255;
		t < .1 || i[e] > 245 && i[e + 1] > 245 && i[e + 2] > 245 || (a += i[e] * t, o += i[e + 1] * t, s += i[e + 2] * t, c += t);
	}
	if (!c) throw Error("Logo has no visible color");
	return `#${[
		a,
		o,
		s
	].map((e) => Math.round(e / c).toString(16).padStart(2, "0")).join("")}`;
}
// apps/qr-studio/src/utils/batchCsvStorage.ts
var ln = "monkeytactics.qrStudio.batchCsv.v1";
function un(e = localStorage) {
	try {
		let t = JSON.parse(e.getItem("monkeytactics.qrStudio.batchCsv.v1") ?? "null");
		return !t || typeof t.fileName != "string" || typeof t.contents != "string" ? null : {
			fileName: t.fileName,
			contents: t.contents
		};
	} catch {
		return null;
	}
}
function dn(e, t = localStorage) {
	t.setItem(ln, JSON.stringify(e));
}
function fn(e = localStorage) {
	e.removeItem(ln);
}
// apps/qr-studio/src/utils/batchZip.ts
async function pn(e, t) {
	let n = new TextEncoder(), r = [], i = [], a = 0;
	for (let o = 0; o < e.length; o += 1) {
		let s = e[o], c = n.encode(s.name), l = await hn(s.bytes), u = new Uint8Array(30 + c.length + s.bytes.length), d = new DataView(u.buffer);
		d.setUint32(0, 67324752, !0), d.setUint16(4, 20, !0), d.setUint16(6, 2048, !0), d.setUint16(8, 0, !0), d.setUint32(14, l, !0), d.setUint32(18, s.bytes.length, !0), d.setUint32(22, s.bytes.length, !0), d.setUint16(26, c.length, !0), u.set(c, 30), u.set(s.bytes, 30 + c.length), r.push(u);
		let f = new Uint8Array(46 + c.length), p = new DataView(f.buffer);
		p.setUint32(0, 33639248, !0), p.setUint16(4, 20, !0), p.setUint16(6, 20, !0), p.setUint16(8, 2048, !0), p.setUint32(16, l, !0), p.setUint32(20, s.bytes.length, !0), p.setUint32(24, s.bytes.length, !0), p.setUint16(28, c.length, !0), p.setUint32(42, a, !0), f.set(c, 46), i.push(f), a += u.length, t?.(o + 1, e.length), await gn();
	}
	let o = i.reduce((e, t) => e + t.length, 0), s = /* @__PURE__ */ new Uint8Array(22), c = new DataView(s.buffer);
	return c.setUint32(0, 0x6054b50, !0), c.setUint16(8, e.length, !0), c.setUint16(10, e.length, !0), c.setUint32(12, o, !0), c.setUint32(16, a, !0), await gn(), mn([
		...r,
		...i,
		s
	]);
}
function mn(e) {
	let t = new Uint8Array(e.reduce((e, t) => e + t.length, 0)), n = 0;
	for (let r of e) t.set(r, n), n += r.length;
	return t;
}
async function hn(e) {
	let t = 0xffffffff;
	for (let n = 0; n < e.length; n += 1) {
		t ^= e[n];
		for (let e = 0; e < 8; e += 1) t = t >>> 1 ^ 0xedb88320 & -(t & 1);
		n > 0 && n % 262144 == 0 && await gn();
	}
	return (t ^ 0xffffffff) >>> 0;
}
function gn() {
	return new Promise((e) => setTimeout(e, 0));
}
// apps/qr-studio/src/utils/csvBatch.ts
function _n(e) {
	return vn(e).items;
}
function vn(e) {
	let t = yn(e.replace(/^\uFEFF/, ""));
	if (!t.length) throw Error("CSV file is empty. Add name,data headers and at least one row.");
	let n = t[0].map((e) => e.trim().toLowerCase()), r = n.filter((e, t) => e && n.indexOf(e) !== t);
	if (r.length) throw Error(`CSV contains duplicate column headers: ${[...new Set(r)].join(", ")}.`);
	let i = n.indexOf("name"), a = n.indexOf("data"), o = n.indexOf("text_logo"), s = n.indexOf("frame_text"), c = n.indexOf("frame_color"), l = n.indexOf("frame_style"), u = [i < 0 ? "name" : "", a < 0 ? "data" : ""].filter(Boolean);
	if (u.length) throw Error(`CSV must include ${u.join(" and ")} ${u.length === 1 ? "column" : "columns"}. Required headers are name,data.`);
	let d = /* @__PURE__ */ new Set([
		"name",
		"data",
		"text_logo",
		"frame_text",
		"frame_color",
		"frame_style"
	]), f = n.filter((e) => e && !d.has(e)), p = [], m = [], h = [], g = /* @__PURE__ */ new Set(), _ = 0, v = 0;
	if (t.slice(1).forEach((e, t) => {
		if (e.length > n.length) throw Error(`CSV row ${t + 2} has more values than headers. Quote data containing commas.`);
		let r = e[i]?.trim() || `qrcode-${t + 1}`, u = e[a] ?? "";
		if (!u.trim()) {
			_ += 1;
			return;
		}
		let d = o >= 0 ? e[o]?.trim() ?? "" : "", f;
		if (d) {
			let e = ee({ text: d });
			f = e.settings.text || void 0, (e.warnings.length || !f) && m.push({
				row: t + 2,
				name: r,
				messages: [...e.warnings, ...f ? [] : ["The text logo override was ignored because no valid characters remained."]]
			});
		}
		let y = s >= 0 ? e[s]?.trim() ?? "" : "", b = c >= 0 ? e[c]?.trim() ?? "" : "", x = l >= 0 ? e[l]?.trim().toLowerCase() ?? "" : "", S, C, w, te = [];
		if (y) {
			let e = ue({ text: y });
			S = e.settings.text || void 0, te.push(...e.warnings), S || te.push("The frame text override was ignored because no valid characters remained.");
		}
		b && (/^#[0-9A-F]{6}$/i.test(b) ? C = b.toUpperCase() : te.push("Frame color must use six-digit hex notation, such as #000000; the override was ignored.")), x && (ae.includes(x) ? w = x : te.push(`Unknown frame style “${x}”; the override was ignored.`)), te.length && h.push({
			row: t + 2,
			name: r,
			messages: [...new Set(te)]
		});
		let T = `${r.toLocaleLowerCase()} ${u} ${f ?? ""} ${S ?? ""} ${C ?? ""} ${w ?? ""}`;
		g.has(T) ? v += 1 : (g.add(T), p.push({
			name: r,
			data: u,
			...f ? { textLogo: f } : {},
			...S ? { frameText: S } : {},
			...C ? { frameColor: C } : {},
			...w ? { frameStyle: w } : {}
		}));
	}), p.length > 250) throw Error("Batch CSV files are limited to 250 QR codes after cleanup.");
	return {
		items: p,
		originalDataRows: t.length - 1,
		emptyRowsRemoved: _,
		duplicateRowsRemoved: v,
		ignoredColumns: f,
		textLogoWarnings: m,
		frameWarnings: h
	};
}
function yn(e) {
	let t = [], n = [], r = "", i = !1, a = !1;
	for (let o = 0; o < e.length; o += 1) {
		let s = e[o];
		if (s === "\"" && i && e[o + 1] === "\"") r += "\"", o += 1;
		else if (s === "\"") {
			if (!i && (r.length || a)) throw Error("CSV contains a quote inside an unquoted value.");
			a = i, i = !i;
		} else if (s === "," && !i) n.push(r), r = "", a = !1;
		else if ((s === "\n" || s === "\r") && !i) s === "\r" && e[o + 1] === "\n" && (o += 1), n.push(r), t.push(n), n = [], r = "", a = !1;
		else {
			if (a && !i) throw Error("CSV contains characters after a closing quote. Add a comma or line break.");
			r += s;
		}
	}
	if (i) throw Error("CSV contains an unclosed quoted value.");
	return n.push(r), (n.length > 1 || n.some((e) => e.length)) && t.push(n), t;
}
// apps/qr-studio/src/utils/domainCheck.ts
function bn(e, t = window.location.hostname) {
	return e.verifyDomain(t);
}
// apps/qr-studio/src/utils/errorCorrection.ts
function I(e) {
	return e.logoMode !== "text" && e.logoDataUrl && e.logoAutoEcc ? "high" : e.logoMode === "text" && e.textLogo.text || e.frame.enabled ? "quartile" : "medium";
}
// apps/qr-studio/src/utils/payloadBuilders.ts
var xn = (e, t) => String(e[t] ?? ""), Sn = (e) => e.toString().replace(/\+/g, "%20"), L = (e, t) => String(e[t] ?? "").trim(), R = (e, t) => {
	if (!e) throw Error(t);
	return e;
}, Cn = (e) => {
	if (!/^\+?[0-9().\s-]+$/.test(e.trim())) throw Error("Enter a valid phone number");
	let t = `${e.trim().startsWith("+") ? "+" : ""}${e.replace(/\D/g, "")}`;
	if (t.replace(/\D/g, "").length < 3) throw Error("Enter a valid phone number");
	return t;
}, wn = (e) => {
	if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(e)) throw Error("Enter a valid email address");
	return e;
}, Tn = (e) => {
	try {
		let t = new URL(e);
		if (!/^https?:$/.test(t.protocol)) throw Error();
		return t.href;
	} catch {
		throw Error("Enter a complete URL beginning with http:// or https://");
	}
};
function En(e, t) {
	switch (e) {
		case "url": return Tn(R(L(t, "url"), "URL is required"));
		case "text": return R(L(t, "text"), "Text is required"), xn(t, "text");
		case "wifi": return er(t);
		case "vcard": return tr(t);
		case "email": return nr(t);
		case "sms": return rr(t);
		case "geo": return ir(t);
		case "calendar": return ar(t);
		case "totp": return or(t);
		case "crypto": return sr(t);
		case "social": return cr(t);
	}
}
function er(e) {
	let t = (e) => e.replace(/\\/g, "\\\\").replace(/([;,:"])/g, "\\$1"), n = R(xn(e, "wifiSsid"), "Wi-Fi network name is required"), r = L(e, "wifiEncryption") || "WPA";
	if (![
		"WPA",
		"WEP",
		"NONE"
	].includes(r)) throw Error("Choose a supported Wi-Fi encryption type");
	let i = r === "NONE" ? "" : R(xn(e, "wifiPassword"), "Wi-Fi password is required for a secured network");
	return `WIFI:T:${r === "NONE" ? "nopass" : r};S:${t(n)};P:${t(i)};H:${!!e.wifiHidden};;`;
}
function tr(e) {
	let t = (e) => e.replace(/\\/g, "\\\\").replace(/\r?\n/g, "\\n").replace(/([;,])/g, "\\$1"), n = R(L(e, "contactName"), "Contact name is required"), r = L(e, "contactWebsite"), i = L(e, "contactEmail");
	return [
		"BEGIN:VCARD",
		"VERSION:4.0",
		`FN:${t(n)}`,
		L(e, "contactCompany") && `ORG:${t(L(e, "contactCompany"))}`,
		L(e, "contactPhone") && `TEL;TYPE=cell;VALUE=uri:tel:${Cn(L(e, "contactPhone"))}`,
		i && `EMAIL:${wn(i)}`,
		L(e, "contactAddress") && `ADR;TYPE=home:;;${t(L(e, "contactAddress"))};;;;`,
		r && `URL:${Tn(r)}`,
		L(e, "contactPhoto") && `PHOTO:${L(e, "contactPhoto")}`,
		"END:VCARD"
	].filter(Boolean).join("\r\n");
}
function nr(e) {
	let t = wn(R(L(e, "emailAddress"), "Recipient email is required")), n = new URLSearchParams();
	return L(e, "emailSubject") && n.set("subject", L(e, "emailSubject")), L(e, "emailBody") && n.set("body", xn(e, "emailBody").replace(/\r\n|\r|\n/g, "\r\n")), `mailto:${t}${n.size ? `?${Sn(n)}` : ""}`;
}
function rr(e) {
	let t = Cn(R(L(e, "smsPhone"), "SMS phone number is required")), n = xn(e, "smsMessage");
	return `sms:${t}${n ? `?body=${encodeURIComponent(n)}` : ""}`;
}
function ir(e) {
	let t = Number(R(L(e, "latitude"), "Latitude is required")), n = Number(R(L(e, "longitude"), "Longitude is required"));
	if (!Number.isFinite(t) || t < -90 || t > 90) throw Error("Latitude must be between -90 and 90");
	if (!Number.isFinite(n) || n < -180 || n > 180) throw Error("Longitude must be between -180 and 180");
	return `geo:${t},${n}`;
}
function ar(e) {
	let t = (e) => e.replace(/\\/g, "\\\\").replace(/\r?\n/g, "\\n").replace(/([;,])/g, "\\$1"), n = R(L(e, "eventTitle"), "Event title is required"), r = R(L(e, "eventStart"), "Event start is required"), i = R(L(e, "eventEnd"), "Event end is required"), a = (e) => {
		if (!/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}(:\d{2})?$/.test(e)) return !1;
		let t = /* @__PURE__ */ new Date(e + "Z");
		return Number.isFinite(t.getTime()) && t.toISOString().slice(0, e.length) === e;
	};
	if (!a(r) || !a(i)) throw Error("Enter valid event start and end dates");
	if (/* @__PURE__ */ new Date(i + "Z") <= /* @__PURE__ */ new Date(r + "Z")) throw Error("Event end must be after its start");
	let o = (e) => e.replace(/[-:]/g, "") + (e.length === 16 ? "00" : "");
	return [
		"BEGIN:VCALENDAR",
		"VERSION:2.0",
		"PRODID:-//MonkeyTactics//QR Code Generator//EN",
		"BEGIN:VEVENT",
		`UID:${crypto.randomUUID()}@monkeytactics.com`,
		`DTSTAMP:${(/* @__PURE__ */ new Date()).toISOString().replace(/[-:]/g, "").replace(/\.\d{3}Z$/, "Z")}`,
		`SUMMARY:${t(n)}`,
		`DTSTART:${o(r)}`,
		`DTEND:${o(i)}`,
		L(e, "eventLocation") && `LOCATION:${t(L(e, "eventLocation"))}`,
		L(e, "eventDescription") && `DESCRIPTION:${t(L(e, "eventDescription"))}`,
		"END:VEVENT",
		"END:VCALENDAR"
	].filter(Boolean).join("\r\n");
}
function or(e) {
	let t = R(L(e, "totpSecret").replace(/[\s-]/g, "").toUpperCase().replace(/=+$/, ""), "TOTP secret is required");
	if (!/^[A-Z2-7]+$/.test(t) || ![
		0,
		2,
		4,
		5,
		7
	].includes(t.length % 8)) throw Error("TOTP secret must use Base32 characters A-Z and 2-7");
	let n = R(L(e, "totpAccount"), "Account name is required"), r = L(e, "totpIssuer");
	if (n.includes(":") || r.includes(":")) throw Error("Issuer and account must not contain colons");
	let i = L(e, "totpAlgorithm") || "SHA1", a = L(e, "totpDigits") || "6", o = L(e, "totpPeriod") || "30";
	if (![
		"SHA1",
		"SHA256",
		"SHA512"
	].includes(i)) throw Error("Choose a supported TOTP algorithm");
	if (!["6", "8"].includes(a)) throw Error("TOTP digits must be 6 or 8");
	if (!["30", "60"].includes(o)) throw Error("TOTP period must be 30 or 60 seconds");
	let s = new URLSearchParams({ secret: t });
	return r && s.set("issuer", r), s.set("algorithm", i), s.set("digits", a), s.set("period", o), `otpauth://totp/${encodeURIComponent(r ? `${r}:${n}` : n)}?${s.toString()}`;
}
function sr(e) {
	let t = L(e, "cryptoNetwork") || "bitcoin", n = R(L(e, "cryptoAddress"), "Wallet address is required");
	if (![
		"bitcoin",
		"ethereum",
		"solana",
		"litecoin"
	].includes(t)) throw Error("Choose a supported network");
	if (!/^[a-zA-Z0-9]+$/.test(n)) throw Error("Enter a wallet address without spaces or URI parameters");
	if (t === "ethereum" && !/^0x[0-9a-fA-F]{40}$/.test(n)) throw Error("Ethereum address must be 0x followed by 40 hexadecimal characters");
	let r = L(e, "cryptoAmount"), i = t === "ethereum" ? 18 : t === "solana" ? 9 : 8;
	if (r && (!/^\d+(\.\d+)?$/.test(r) || (r.split(".")[1]?.length ?? 0) > i)) throw Error(`Enter a non-negative amount with at most ${i} decimal places`);
	let a = new URLSearchParams();
	if (r) {
		if (t === "ethereum") {
			let [e, t = ""] = r.split(".");
			a.set("value", (BigInt(e) * 10n ** 18n + BigInt(t.padEnd(18, "0"))).toString());
		} else a.set("amount", r);
	}
	return t !== "ethereum" && L(e, "cryptoLabel") && a.set("label", L(e, "cryptoLabel")), `${t}:${n}${a.size ? `?${Sn(a)}` : ""}`;
}
function cr(e) {
	let t = L(e, "socialPlatform") || "whatsapp", n = R(L(e, "socialIdentity").replace(/^@/, ""), "Phone number or username is required");
	if (t === "whatsapp") {
		let e = Cn(n).replace(/^\+/, "");
		if (!/^[1-9]\d{6,14}$/.test(e)) throw Error("Enter a WhatsApp phone number including its country code (7–15 digits)");
		return `https://wa.me/${e}`;
	}
	if (!/^[a-zA-Z0-9_.-]+$/.test(n)) throw Error("Username contains unsupported characters");
	if (t === "telegram") return `https://t.me/${n}`;
	if (t === "messenger") return `https://m.me/${n}`;
	if (t === "instagram") return `https://instagram.com/${n}`;
	if (t === "x") return `https://x.com/${n}`;
	if (t === "linkedin") return `https://linkedin.com/in/${n}`;
	throw Error("Choose a supported social profile");
}
var lr = {
	url: "https://monkeytactics.com",
	text: "",
	wifiEncryption: "WPA",
	wifiHidden: !1,
	totpAlgorithm: "SHA1",
	totpDigits: "6",
	totpPeriod: "30",
	cryptoNetwork: "bitcoin",
	socialPlatform: "whatsapp"
}, ur = 612, dr = 792, fr = 612;
function pr(e, t) {
	if (!e.length) throw Error("No QR PDFs were available for layout export.");
	let n = vr(t), r = e.map(yr), i = n.columns * n.rows, a = [];
	for (let e = 0; e < r.length; e += i) {
		let t = r.slice(e, e + i), o = (ur - n.marginX * 2 - n.gapX * (n.columns - 1)) / n.columns, s = (dr - n.marginY * 2 - n.gapY * (n.rows - 1)) / n.rows, c = "";
		t.forEach((e, t) => {
			let r = t % n.columns, i = Math.floor(t / n.columns), a = n.marginX + r * (o + n.gapX), l = dr - n.marginY - (i + 1) * s - i * n.gapY, u = Math.min(o, s), d = u / fr, f = a + (o - u) / 2, p = l + (s - u) / 2;
			c += `q ${xr(d)} 0 0 ${xr(d)} ${xr(f)} ${xr(p)} cm
${e.content}
Q
`;
		}), a.push(c);
	}
	return br(a, r.find((e) => e.logo)?.logo ?? null);
}
function mr(e, t) {
	return gr(e, t, 1, 1, 500, 16);
}
function hr(e, t) {
	return gr(e, t, 3, 4, 130, 8);
}
function gr(e, t, n, r, i, a) {
	if (!e.length) throw Error("No QR PDFs were available for this PDF export.");
	let o = e.map(yr), s = [], c = 552 / n, l = 724 / r, u = n * r;
	for (let e = 0; e < o.length; e += u) {
		let r = "";
		o.slice(e, e + u).forEach((o, s) => {
			let u = s % n, d = Math.floor(s / n), f = 30 + u * c, p = 758 - d * l, m = Math.min(i, c - 12, l - a - 22), h = f + (c - m) / 2, g = p - m - a - 12, _ = m / fr, v = Sr((t[e + s] ?? `QR ${e + s + 1}`).slice(0, n === 1 ? 72 : 28));
			r += `q ${xr(_)} 0 0 ${xr(_)} ${xr(h)} ${xr(g)} cm
${o.content}
Q
`, r += `BT /F1 ${a} Tf ${xr(f + 6)} ${xr(g - a - 3)} Td (${v}) Tj ET
`;
		}), s.push(r);
	}
	return br(s, o.find((e) => e.logo)?.logo ?? null);
}
function _r(e) {
	return e.layout === "labels" ? `monkeytactics-qr-avery-${e.averyTemplate}.pdf` : e.layout === "poster" ? `monkeytactics-qr-poster-${e.posterGrid}.pdf` : "monkeytactics-qr-business-cards.pdf";
}
function vr(e) {
	if (e.layout === "labels") return e.averyTemplate === "5160" ? {
		columns: 3,
		rows: 10,
		marginX: 13.5,
		marginY: 36,
		gapX: 9,
		gapY: 0
	} : e.averyTemplate === "5163" ? {
		columns: 2,
		rows: 5,
		marginX: 18,
		marginY: 36,
		gapX: 0,
		gapY: 0
	} : {
		columns: 2,
		rows: 3,
		marginX: 18,
		marginY: 36,
		gapX: 0,
		gapY: 0
	};
	if (e.layout === "business-cards") return {
		columns: 2,
		rows: 5,
		marginX: 54,
		marginY: 36,
		gapX: 0,
		gapY: 0
	};
	let t = Number(e.posterGrid[0]);
	return {
		columns: t,
		rows: t,
		marginX: 36,
		marginY: 36,
		gapX: 18,
		gapY: 18
	};
}
function yr(e) {
	let t = new TextDecoder("latin1").decode(e), n = t.match(/4 0 obj\s*<<[\s\S]*?>>\s*stream\r?\n([\s\S]*?)endstream/)?.[1]?.trim();
	if (!n) throw Error("A generated QR PDF could not be added to the selected layout.");
	return {
		content: n,
		logo: t.includes("/Logo 5 0 R") ? t.match(/5 0 obj\s*([\s\S]*?)\s*endobj/)?.[1]?.trim() ?? null : null
	};
}
function br(e, t) {
	let n = e.map((e, t) => 3 + t * 2), r = 3 + e.length * 2, i = t ? r++ : null, a = r++, o = r, s = `${i ? `/XObject << /Logo ${i} 0 R >>` : ""} /Font << /F1 ${a} 0 R >>`, c = ["<< /Type /Catalog /Pages 2 0 R >>", `<< /Type /Pages /Kids [${n.map((e) => `${e} 0 R`).join(" ")}] /Count ${e.length} >>`];
	e.forEach((e, t) => {
		let r = n[t];
		c.push(`<< /Type /Page /Parent 2 0 R /MediaBox [0 0 ${ur} ${dr}] /Contents ${r + 1} 0 R /Resources << ${s} >> >>`), c.push(`<< /Length ${new TextEncoder().encode(e).length} >>
stream
${e}endstream`);
	}), t && c.push(t), c.push("<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>"), c.push("<< /Producer (MonkeyTactics QR Code Generator) >>");
	let l = new TextEncoder(), u = [l.encode("%PDF-1.4\n%MTQR\n")], d = [], f = u[0].length;
	c.forEach((e, t) => {
		d.push(f);
		let n = l.encode(`${t + 1} 0 obj
${e}
endobj
`);
		u.push(n), f += n.length;
	});
	let p = f, m = `xref
0 ${c.length + 1}
0000000000 65535 f \n`;
	return d.forEach((e) => {
		m += `${String(e).padStart(10, "0")} 00000 n \n`;
	}), m += `trailer
<< /Size ${c.length + 1} /Root 1 0 R /Info ${o} 0 R >>
startxref
${p}
%%EOF`, u.push(l.encode(m)), function(e) {
		let t = new Uint8Array(e.reduce((e, t) => e + t.length, 0)), n = 0;
		return e.forEach((e) => {
			t.set(e, n), n += e.length;
		}), t;
	}(u);
}
function xr(e) {
	return Number(e.toFixed(5));
}
function Sr(e) {
	return e.replace(/[^\x20-\x7e]/g, "?").replace(/([\\()])/g, "\\$1");
}
// apps/qr-studio/src/utils/wasmEngine.ts
var Cr = class {
	wasm;
	constructor(e) {
		this.wasm = e;
	}
	verifyDomain(e) {
		return this.wasm.verify_domain(e);
	}
	generate(e, t, n = "medium") {
		let r = this.wasm.generate_qr({
			data: e,
			style: t,
			ecc: n
		});
		if (r.error) throw Error(r.error);
		return r;
	}
	style(e) {
		let t = this.wasm.style_qr(e);
		if (t.error) throw Error(t.error);
		return t;
	}
	exportPng(e) {
		return this.wasm.export_png(e);
	}
	exportSvg() {
		return this.wasm.export_svg();
	}
	exportPdf() {
		return this.wasm.export_pdf();
	}
	batch(e, t, n = "medium") {
		let r = this.wasm.batch_generate({
			items: e,
			style: t,
			ecc: n
		});
		if (r.error) throw Error(r.error);
		return r.items ?? [];
	}
}, wr = null, z = {
	foreground: "#111827",
	background: "#ffffff",
	gradientType: "none",
	gradientStart: "#16a34a",
	gradientEnd: "#0f766e",
	gradientColors: ["#22c55e", "#0f766e"],
	gradientPattern: "none",
	gradientTarget: "data",
	eyeGradientMode: "none",
	moduleShape: "square",
	moduleScale: 1,
	patternPreset: "classic",
	eyeShape: "square",
	eyeOuterColor: "#111827",
	eyeInnerColor: "#111827",
	logoMode: "none",
	logoDataUrl: "",
	logoSize: .18,
	logoPadding: .12,
	logoBackgroundShape: "rounded",
	logoAutoContrast: !0,
	logoWhiteBorder: !0,
	logoSafeMode: !0,
	logoAutoEcc: !0,
	textLogo: {
		text: "MENU",
		fontFamily: "Segoe UI",
		fontWeight: "bold",
		fontSize: 24,
		color: "#FFFFFF",
		backgroundShape: "rounded-square",
		backgroundColor: "#000000",
		padding: .15,
		autoContrast: !0,
		centered: !0
	},
	frame: {
		enabled: !1,
		style: "rounded-rectangle",
		thickness: .08,
		color: "#000000",
		gradient: {
			enabled: !1,
			type: "linear",
			direction: "top-bottom",
			stops: ["#111827", "#16a34a"]
		},
		cornerRadius: .25,
		padding: .12,
		text: "SCAN ME",
		textFont: "Segoe UI",
		textWeight: "bold",
		textColor: "#FFFFFF",
		textSize: 18,
		autoContrast: !0,
		pattern: "none",
		patternOpacity: .2,
		preset: null
	},
	dropShadow: !1,
	glow: !1,
	noise: !1,
	texture: !1,
	artistic: !1,
	transparent: !1
}, Tr = "mt_qr_projects";
function Er(e) {
	let t = (/* @__PURE__ */ new Date()).toISOString(), n = e.style.gradientColors.length >= 2 ? e.style.gradientColors : [e.style.gradientStart, e.style.gradientEnd];
	return {
		schemaVersion: 1,
		id: e.id || oi(),
		name: e.name.trim(),
		description: e.description.trim(),
		createdAt: e.createdAt || t,
		updatedAt: t,
		qrType: e.qrType,
		content: {
			single: { ...e.values },
			batch: {
				enabled: e.batch.enabled,
				sourceType: "csv",
				csvData: e.batch.csvData,
				fileName: e.batch.fileName,
				mapping: {}
			}
		},
		styling: {
			foregroundColor: e.style.foreground,
			backgroundColor: e.style.background,
			gradient: {
				enabled: e.style.gradientType !== "none",
				type: e.style.gradientType,
				direction: e.style.gradientType,
				stops: n.map((e, t) => ({
					position: n.length === 1 ? 0 : t / (n.length - 1),
					color: e
				})),
				pattern: e.style.gradientPattern,
				target: e.style.gradientTarget
			},
			dots: {
				shape: e.style.moduleShape,
				size: e.style.moduleScale,
				pattern: e.style.patternPreset
			},
			eyes: {
				shapeOuter: e.style.eyeShape,
				shapeInner: e.style.eyeShape,
				useCustomColors: !0,
				outerColor: e.style.eyeOuterColor,
				innerColor: e.style.eyeInnerColor,
				gradientMode: e.style.eyeGradientMode
			},
			logo: {
				mode: e.logoSource,
				preset: e.logoPreset,
				uploadId: e.logoSource === "upload" ? "embedded-upload" : null,
				dataUrl: e.style.logoDataUrl,
				size: e.style.logoSize,
				padding: e.logoSource === "text" ? e.style.textLogo.padding : e.style.logoPadding,
				backgroundShape: e.logoSource === "text" ? e.style.textLogo.backgroundShape : e.style.logoBackgroundShape,
				autoContrast: e.logoSource === "text" ? e.style.textLogo.autoContrast : e.style.logoAutoContrast,
				text: e.style.textLogo.text,
				fontFamily: e.style.textLogo.fontFamily,
				fontWeight: e.style.textLogo.fontWeight,
				fontSize: e.style.textLogo.fontSize,
				color: e.style.textLogo.color,
				backgroundColor: e.style.textLogo.backgroundColor,
				centered: !0
			},
			frame: ue(e.style.frame).settings,
			quietZone: {
				size: 4,
				color: e.style.background
			},
			errorCorrection: e.logoSource === "text" ? "Q" : e.style.logoDataUrl && e.style.logoAutoEcc ? "H" : "M",
			raw: {
				...e.style,
				gradientColors: [...e.style.gradientColors]
			}
		},
		export: {
			format: e.exportFormat,
			dpi: e.dpi,
			batchZip: !0,
			batchMode: e.batchMode,
			filenamePattern: e.filenamePattern,
			transparent: e.style.transparent,
			includeManifest: e.includeManifest,
			includeFinalCsv: e.includeFinalCsv,
			includeContactSheet: e.includeContactSheet,
			pdfLayout: {
				enabled: e.pdfLayout !== "standard",
				mode: e.pdfLayout,
				averyTemplate: e.averyTemplate,
				posterGrid: e.posterGrid
			}
		},
		meta: {
			reliabilityScore: e.reliabilityScore,
			notes: e.notes.trim(),
			tags: e.tags.map((e) => e.trim()).filter(Boolean)
		}
	};
}
function ei(e) {
	let t = e.styling.raw ?? {}, n = e.styling.gradient?.stops?.map((e) => e.color).filter(Boolean) ?? [], r = [
		"none",
		"upload",
		"preset",
		"text"
	].includes(e.styling.logo?.mode) ? e.styling.logo.mode : "none", i = ee({
		...t.textLogo,
		text: e.styling.logo?.text ?? t.textLogo?.text,
		fontFamily: e.styling.logo?.fontFamily ?? t.textLogo?.fontFamily,
		fontWeight: e.styling.logo?.fontWeight ?? t.textLogo?.fontWeight,
		fontSize: e.styling.logo?.fontSize ?? t.textLogo?.fontSize,
		color: e.styling.logo?.color ?? t.textLogo?.color,
		backgroundShape: e.styling.logo?.backgroundShape ?? t.textLogo?.backgroundShape,
		backgroundColor: e.styling.logo?.backgroundColor ?? t.textLogo?.backgroundColor,
		padding: e.styling.logo?.padding ?? t.textLogo?.padding,
		autoContrast: e.styling.logo?.autoContrast ?? t.textLogo?.autoContrast ?? !0,
		centered: !0
	}).settings, a = {
		...z,
		...t,
		foreground: e.styling.foregroundColor || t.foreground || z.foreground,
		background: e.styling.backgroundColor || t.background || z.background,
		gradientType: e.styling.gradient?.enabled ? e.styling.gradient.type : "none",
		gradientColors: n.length >= 2 ? n : t.gradientColors ?? z.gradientColors,
		moduleShape: e.styling.dots?.shape || z.moduleShape,
		moduleScale: e.styling.dots?.size ?? z.moduleScale,
		eyeShape: e.styling.eyes?.shapeOuter || z.eyeShape,
		eyeOuterColor: e.styling.eyes?.outerColor || z.eyeOuterColor,
		eyeInnerColor: e.styling.eyes?.innerColor || z.eyeInnerColor,
		logoMode: r,
		logoDataUrl: e.styling.logo?.dataUrl || "",
		logoSize: e.styling.logo?.size ?? z.logoSize,
		logoPadding: r === "text" ? i.padding : e.styling.logo?.padding ?? z.logoPadding,
		logoBackgroundShape: r === "text" ? te(i.backgroundShape) : e.styling.logo?.backgroundShape || z.logoBackgroundShape,
		logoAutoContrast: r === "text" ? i.autoContrast : e.styling.logo?.autoContrast ?? z.logoAutoContrast,
		textLogo: i,
		frame: ue(e.styling.frame ?? t.frame ?? z.frame).settings,
		transparent: e.export.transparent ?? t.transparent ?? !1
	};
	return a.gradientStart = a.gradientColors[0] ?? a.gradientStart, a.gradientEnd = a.gradientColors[a.gradientColors.length - 1] ?? a.gradientEnd, {
		qrType: e.qrType,
		values: { ...e.content.single },
		style: a,
		batch: {
			enabled: e.content.batch?.enabled ?? !1,
			fileName: e.content.batch?.fileName || "project-batch.csv",
			csvData: e.content.batch?.csvData || ""
		},
		logoSource: r,
		logoPreset: e.styling.logo?.preset ?? "",
		exportFormat: e.export.format ?? "png",
		dpi: e.export.dpi ?? 300,
		batchMode: e.export.batchMode ?? "selected",
		filenamePattern: e.export.filenamePattern || "{name}",
		includeManifest: e.export.includeManifest ?? !0,
		includeFinalCsv: e.export.includeFinalCsv ?? !1,
		includeContactSheet: e.export.includeContactSheet ?? !1,
		pdfLayout: e.export.pdfLayout?.mode ?? "standard",
		averyTemplate: e.export.pdfLayout?.averyTemplate ?? "5160",
		posterGrid: e.export.pdfLayout?.posterGrid ?? "2x2"
	};
}
function ti(e = localStorage) {
	try {
		let t = JSON.parse(e.getItem("mt_qr_projects") ?? "[]");
		return Array.isArray(t) ? t.filter(si) : [];
	} catch {
		return [];
	}
}
function ni(e, t = localStorage) {
	t.setItem(Tr, JSON.stringify(e));
}
function ri(e, t = localStorage) {
	let n = ti(t), r = n.findIndex((t) => t.id === e.id);
	return r >= 0 ? n[r] = e : n.unshift(e), ni(n, t), n;
}
function ii(e, t = localStorage) {
	let n = ti(t).filter((t) => t.id !== e);
	return ni(n, t), n;
}
function ai(e) {
	if (!si(e)) throw Error("This file is not a valid MonkeyTactics QR project.");
	return e;
}
function oi() {
	return globalThis.crypto?.randomUUID?.() ?? `qr-${Date.now()}-${Math.random().toString(36).slice(2, 9)}`;
}
function si(e) {
	if (!e || typeof e != "object") return !1;
	let t = e, n = [
		"url",
		"text",
		"wifi",
		"vcard",
		"email",
		"sms",
		"geo",
		"calendar",
		"totp",
		"crypto",
		"social"
	], r = t.content, i = t.styling, a = t.export, o = t.meta;
	return typeof t.id == "string" && t.id.length > 0 && typeof t.name == "string" && t.name.trim().length > 0 && typeof t.createdAt == "string" && typeof t.updatedAt == "string" && n.includes(t.qrType) && !!r && ci(r.single) && ci(r.batch) && !!i && typeof i.foregroundColor == "string" && typeof i.backgroundColor == "string" && ci(i.gradient) && ci(i.dots) && ci(i.eyes) && ci(i.logo) && !!a && [
		"png",
		"svg",
		"pdf"
	].includes(a.format) && typeof a.dpi == "number" && !!o && typeof o.reliabilityScore == "number" && typeof o.notes == "string" && Array.isArray(o.tags) && o.tags.every((e) => typeof e == "string");
}
function ci(e) {
	return !!e && typeof e == "object" && !Array.isArray(e);
}
function li(e, t) {
	return e.trim().replace(/[<>:"/\\|?*\u0000-\u001f]/g, "-").replace(/[. ]+$/g, "").slice(0, 100) || `qrcode-${t + 1}`;
}
function ui(e, t, n, r) {
	return li((n.trim() || "{name}").replaceAll("{index}", String(t + 1).padStart(3, "0")).replaceAll("{name}", e.name).replaceAll("{type}", r).replaceAll("{data_hash}", di(e.data)).replace(/\.(png|svg|pdf)$/i, ""), t);
}
function di(e) {
	let t = 0x811c9dc5;
	for (let n = 0; n < e.length; n += 1) t ^= e.charCodeAt(n), t = Math.imul(t, 16777619);
	return (t >>> 0).toString(16).padStart(8, "0");
}
function fi(e) {
	return /[",\r\n]/.test(e) ? `"${e.replace(/"/g, "\"\"")}"` : e;
}
function pi() {
	return new Promise((e) => requestAnimationFrame(() => setTimeout(e, 0)));
}
function mi(e, t) {
	return e.text === t.text && e.fontFamily === t.fontFamily && e.fontWeight === t.fontWeight && e.fontSize === t.fontSize && e.color === t.color && e.backgroundShape === t.backgroundShape && e.backgroundColor === t.backgroundColor && e.padding === t.padding && e.autoContrast === t.autoContrast && e.centered === t.centered;
}
// apps/qr-studio/src/main.tsx
var hi = document.getElementById("qr-studio-root");
hi && u.createRoot(hi).render(/* @__PURE__ */ M.jsx(l.StrictMode, { children: /* @__PURE__ */ M.jsx(
	// apps/qr-studio/src/components/QrStudio.tsx
	function() {
		let e = l.useRef(null), t = l.useRef(!1), n = l.useRef("medium"), [r, i] = l.useState("content"), [a, o] = l.useState("url"), [s, c] = l.useState(lr), [u, f] = l.useState(z), [p, m] = l.useState(""), [h, g] = l.useState("none"), [_, v] = l.useState(""), [y, b] = l.useState(null), [x, S] = l.useState(""), [C, ee] = l.useState("Loading QR engine…"), [T, ne] = l.useState(!1), [re, ie] = l.useState(300), [E, ae] = l.useState("png"), [oe, se] = l.useState("standard"), [D, O] = l.useState("5160"), [ce, le] = l.useState("2x2"), [k, A] = l.useState("selected"), [j, de] = l.useState(!0), [fe, pe] = l.useState(!1), [me, he] = l.useState(!1), [ge, _e] = l.useState("{name}"), [ve, ye] = l.useState(() => un()), [be, xe] = l.useState(""), [Se, Ce] = l.useState(""), [we, Te] = l.useState(null), [Ee, et] = l.useState(!1), [tt, nt] = l.useState(1), [rt, it] = l.useState(!1), [at, ot] = l.useState("dark"), [st, ct] = l.useState(() => ti()), [lt, N] = l.useState(""), [pt, ht] = l.useState(""), [P, gt] = l.useState(""), [_t, vt] = l.useState(""), [bt, xt] = l.useState(""), [Ct, F] = l.useState("");
		l.useEffect(() => {
			let t = !1;
			return (wr ||= (async () => {
				let e = new URL("/assets/wasm/qr-code-generator/qr_engine.js?v=20260806-60", window.location.origin).href, t = new URL("/assets/wasm/qr-code-generator/qr_engine_bg.wasm?v=20260806-60", window.location.origin), n = await import(
					/* @vite-ignore */
					e
);
				return await n.default({ module_or_path: t }), new Cr(n);
			})()).then((n) => {
				if (t) return;
				e.current = n;
				let r = bn(n);
				ne(r), ee(r ? "QR engine ready" : "Domain verification failed"), r || S("This QR engine is not authorized on the current domain.");
			}).catch((e) => {
				ee("QR engine unavailable"), S(e instanceof Error ? e.message : "Unable to load the QR engine");
			}), () => {
				t = !0;
			};
		}, []);
		let wt = l.useMemo(() => {
			try {
				return {
					data: En(a, s),
					error: ""
				};
			} catch (e) {
				return {
					data: "",
					error: e instanceof Error ? e.message : "Unable to generate this QR code"
				};
			}
		}, [a, s]), Tt = wt.data, Et = l.useMemo(() => {
			if (!ve) return null;
			try {
				return vn(ve.contents);
			} catch {
				return null;
			}
		}, [ve]), en = Et?.items.length ?? 0;
		l.useEffect(() => {
			if (h !== "text") return;
			let e = w(u.textLogo);
			f((t) => {
				let n = e.settings;
				return t.logoMode === "text" && t.logoDataUrl === e.dataUrl && t.logoPadding === n.padding && t.logoBackgroundShape === te(n.backgroundShape) && mi(t.textLogo, n) ? t : {
					...t,
					logoMode: "text",
					logoDataUrl: e.dataUrl,
					logoSize: .2,
					logoPadding: n.padding,
					logoBackgroundShape: te(n.backgroundShape),
					logoAutoContrast: n.autoContrast,
					logoWhiteBorder: !1,
					logoSafeMode: !0,
					logoAutoEcc: !0,
					textLogo: n
				};
			});
		}, [h, u.textLogo]), l.useEffect(() => {
			if (!T || !e.current) return;
			if (b(null), t.current = !1, !Tt) {
				S(wt.error);
				return;
			}
			let r = window.setTimeout(() => {
				try {
					let r = e.current.generate(Tt, u, I(u));
					n.current = I(u), t.current = !0, b(r), S("");
				} catch (e) {
					b(null), t.current = !1, S(e instanceof Error ? e.message : "Unable to generate this QR code");
				}
			}, 160);
			return () => window.clearTimeout(r);
		}, [
			Tt,
			wt.error,
			T
		]), l.useEffect(() => {
			if (!T || !e.current || !t.current) return;
			let r = window.setTimeout(() => {
				try {
					let t = I(u);
					t !== n.current && Tt ? (b(e.current.generate(Tt, u, t)), n.current = t) : b(e.current.style(u));
				} catch (e) {
					S(e instanceof Error ? e.message : "Unable to style this QR code");
				}
			}, 80);
			return () => window.clearTimeout(r);
		}, [
			u,
			T,
			Tt
		]);
		let tn = (e) => f((t) => ({
			...t,
			...e
		})), rn = (e, t) => c((n) => ({
			...n,
			[e]: t
		})), an = (e, t, n) => {
			let r = new Blob([typeof e == "string" ? e : e.slice().buffer], { type: t }), i = URL.createObjectURL(r), a = document.createElement("a");
			a.href = i, a.download = n, a.click(), window.setTimeout(() => URL.revokeObjectURL(i), 1e3);
		}, on = () => {
			if (!e.current || !T) throw Error("The QR engine is not ready");
			if (wt.error || !Tt) throw Error(wt.error || "Enter valid content before exporting");
			let r = Tt, i = e.current.generate(r, u, I(u));
			return n.current = I(u), t.current = !0, b(i), S(""), e.current;
		}, sn = async (e) => {
			xe("Reading CSV…");
			try {
				let t = await e.text(), n = vn(t);
				if (!n.items.length) throw Error("No usable data rows were found after removing empty and duplicate rows.");
				if (n.items.length > 250) throw Error("Batch CSV files are limited to 250 QR codes after cleanup.");
				let r = {
					fileName: e.name,
					contents: t
				};
				dn(r), ye(r), xe("");
			} catch (e) {
				let t = e instanceof Error ? e.message : "Unable to read this CSV file.";
				xe(""), Ce(t);
			}
		}, cn = () => {
			fn(), ye(null), xe("");
		}, ln = (e) => Er({
			id: e?.id,
			createdAt: e?.createdAt,
			name: e?.name ?? pt,
			description: P,
			qrType: a,
			values: s,
			style: u,
			batch: {
				enabled: !!ve,
				fileName: ve?.fileName ?? "",
				csvData: ve?.contents ?? ""
			},
			logoSource: h,
			logoPreset: _,
			exportFormat: E,
			dpi: re,
			batchMode: k,
			filenamePattern: ge,
			includeManifest: j,
			includeFinalCsv: fe,
			includeContactSheet: me,
			pdfLayout: oe,
			averyTemplate: D,
			posterGrid: ce,
			reliabilityScore: y?.reliabilityScore ?? 0,
			notes: bt,
			tags: _t.split(",")
		}), mn = (e) => {
			let t = ei(e);
			if (o(t.qrType), c(t.values), f(t.style), g(t.logoSource), v(t.logoPreset), m(t.logoSource === "upload" && t.style.logoDataUrl ? e.styling.logo.uploadId || "Embedded project logo" : ""), ae(t.exportFormat), ie(t.dpi), A(t.batchMode), _e(t.filenamePattern), de(t.includeManifest), pe(t.includeFinalCsv), he(t.includeContactSheet), se(t.pdfLayout), O(t.averyTemplate), le(t.posterGrid), t.batch.enabled && t.batch.csvData) {
				let e = {
					fileName: t.batch.fileName || "project-batch.csv",
					contents: t.batch.csvData
				};
				dn(e), ye(e);
			} else fn(), ye(null);
			N(e.id), ht(e.name), gt(e.description || ""), vt((e.meta.tags || []).join(", ")), xt(e.meta.notes || ""), F(`Loaded “${e.name}”.`), i("content");
		}, hn = (e) => {
			let t = st.find((t) => t.id === e);
			t && (N(e), ht(t.name), gt(t.description || ""), vt((t.meta.tags || []).join(", ")), xt(t.meta.notes || ""), F(""));
		}, gn = () => {
			N(""), ht(""), gt(""), vt(""), xt(""), F("New project ready. Add a name when you save it."), o("url"), c({ ...lr }), f({
				...z,
				gradientColors: [...z.gradientColors]
			}), m(""), g("none"), v(""), fn(), ye(null), ae("png"), ie(300), A("selected"), _e("{name}"), de(!0), pe(!1), he(!1), se("standard"), O("5160"), le("2x2");
		}, yn = () => {
			let e = st.find((e) => e.id === lt), t = pt.trim() || window.prompt("Project name", e?.name || "")?.trim();
			if (!t) return;
			let n = ln({
				id: e?.id,
				name: t,
				createdAt: e?.createdAt
			});
			ct(ri(n)), N(n.id), ht(n.name), F("Project saved.");
		}, xn = () => {
			let e = window.prompt("Save project as", pt ? `${pt} Copy` : "New QR Project")?.trim();
			if (!e) return;
			let t = ln({ name: e });
			ct(ri(t)), N(t.id), ht(t.name), F("Project saved as a new copy.");
		}, Sn = (e = lt) => {
			let t = st.find((t) => t.id === e);
			t && mn(t);
		}, L = (e) => {
			let t = st.find((t) => t.id === e);
			t && window.confirm(`Delete “${t.name}”? This cannot be undone.`) && (ct(ii(e)), lt === e && (N(""), ht(""), gt(""), vt(""), xt("")), F("Project deleted."));
		}, R = (e) => {
			let t = st.find((t) => t.id === e);
			if (!t) return;
			let n = (/* @__PURE__ */ new Date()).toISOString(), r = {
				...structuredClone(t),
				id: oi(),
				name: `${t.name} Copy`,
				createdAt: n,
				updatedAt: n
			};
			ct(ri(r)), Cn(r);
		}, Cn = (e) => {
			N(e.id), ht(e.name), gt(e.description || ""), vt((e.meta.tags || []).join(", ")), xt(e.meta.notes || ""), F("Project duplicated.");
		};
		return !T && C !== "Loading QR engine…" ? /* @__PURE__ */ M.jsxs("div", {
			className: "qr-engine-blocked",
			children: [/* @__PURE__ */ M.jsx("strong", { children: "QR Code Generator unavailable" }), /* @__PURE__ */ M.jsx("p", { children: x || C })]
		}) : /* @__PURE__ */ M.jsxs("div", {
			className: "qr-studio-shell",
			children: [
				/* @__PURE__ */ M.jsxs("div", {
					className: "qr-workspace-toolbar",
					children: [/* @__PURE__ */ M.jsxs("div", { children: [
						/* @__PURE__ */ M.jsx("span", { className: "qr-workspace-dot" }),
						"QR Code Generator ",
						/* @__PURE__ */ M.jsx("span", {
							className: "qr-workspace-caption",
							children: "Your ideas, ready to scan"
						})
					] }), /* @__PURE__ */ M.jsx("button", {
						type: "button",
						"aria-expanded": r === "projects",
						"aria-controls": "qr-panel-projects",
						onClick: () => i(r === "projects" ? "content" : "projects"),
						children: "Saved projects"
					})]
				}),
				/* @__PURE__ */ M.jsxs("aside", {
					className: "qr-sidebar",
					children: [
						/* @__PURE__ */ M.jsx("div", {
							className: "qr-tablist",
							role: "tablist",
							"aria-label": "QR Code Generator settings",
							children: [
								"content",
								"styling",
								"export"
							].map((e, t) => /* @__PURE__ */ M.jsxs("button", {
								id: `qr-tab-${e}`,
								type: "button",
								role: "tab",
								"aria-controls": `qr-panel-${e}`,
								"aria-selected": r === e,
								className: r === e ? "active" : "",
								onClick: () => i(e),
								children: [/* @__PURE__ */ M.jsxs("span", {
									className: "qr-step-number",
									children: ["0", t + 1]
								}), {
									content: "Content",
									styling: "Design",
									export: "Download",
									projects: "Projects"
								}[e]]
							}, e))
						}),
						/* @__PURE__ */ M.jsx("div", {
							id: "qr-panel-projects",
							role: "region",
							"aria-label": "Saved projects",
							hidden: r !== "projects",
							children: /* @__PURE__ */ M.jsx(St, {
								projects: st,
								selectedProjectId: lt,
								name: pt,
								description: P,
								tags: _t,
								notes: bt,
								status: Ct,
								onSelect: hn,
								onNameChange: ht,
								onDescriptionChange: gt,
								onTagsChange: vt,
								onNotesChange: xt,
								onNew: gn,
								onSave: yn,
								onSaveAs: xn,
								onLoad: Sn,
								onDelete: L,
								onDuplicate: R,
								onExport: () => {
									let e = st.find((e) => e.id === lt), t = pt.trim() || e?.name;
									if (!t) return;
									let n = ln({
										id: e?.id,
										name: t,
										createdAt: e?.createdAt
									});
									an(JSON.stringify(n, null, 2), "application/json", `${li(n.name, 0)}.qr-project.json`), F("Project JSON exported.");
								},
								onImport: async (e) => {
									try {
										let t = ai(JSON.parse(await e.text())), n = ei(t), r = st.some((e) => e.id === t.id) ? oi() : t.id, i = Er({
											...n,
											id: r,
											name: t.name,
											description: t.description || "",
											createdAt: t.createdAt,
											reliabilityScore: t.meta.reliabilityScore ?? 0,
											notes: t.meta.notes || "",
											tags: t.meta.tags || []
										});
										ct(ri(i)), mn(i), F(`Imported and loaded “${i.name}”.`);
									} catch (e) {
										F(e instanceof Error ? e.message : "Unable to import this project JSON.");
									}
								}
							})
						}),
						/* @__PURE__ */ M.jsx("div", {
							id: "qr-panel-content",
							role: "tabpanel",
							"aria-labelledby": "qr-tab-content",
							hidden: r !== "content",
							children: /* @__PURE__ */ M.jsx(mt, {
								qrType: a,
								values: s,
								error: x,
								onTypeChange: o,
								onValueChange: rn
							})
						}),
						/* @__PURE__ */ M.jsx("div", {
							id: "qr-panel-styling",
							role: "tabpanel",
							"aria-labelledby": "qr-tab-styling",
							hidden: r !== "styling",
							children: /* @__PURE__ */ M.jsx(nn, {
								style: u,
								qrType: a,
								logoFileName: p,
								logoSource: h,
								selectedLogoPreset: _,
								onChange: tn,
								onLogoFileNameChange: m,
								onLogoSourceChange: g,
								onLogoPresetChange: v
							})
						}),
						/* @__PURE__ */ M.jsx("div", {
							id: "qr-panel-export",
							role: "tabpanel",
							"aria-labelledby": "qr-tab-export",
							hidden: r !== "export",
							children: /* @__PURE__ */ M.jsx(yt, {
								dpi: re,
								transparent: u.transparent,
								format: E,
								batchFileName: ve?.fileName ?? "",
								batchCount: en,
								batchAnalysis: Et,
								exportStatus: be,
								isExporting: Ee,
								pdfLayout: oe,
								averyTemplate: D,
								posterGrid: ce,
								batchMode: k,
								filenamePattern: ge,
								includeManifest: j,
								includeFinalCsv: fe,
								includeContactSheet: me,
								onDpiChange: ie,
								onTransparentChange: (e) => tn({ transparent: e }),
								onFormatChange: ae,
								onPdfLayoutChange: se,
								onAveryTemplateChange: O,
								onPosterGridChange: le,
								onBatchModeChange: A,
								onFilenamePatternChange: _e,
								onIncludeManifestChange: de,
								onIncludeFinalCsvChange: pe,
								onIncludeContactSheetChange: he,
								onBatchCsvChange: sn,
								onBatchCsvRemove: cn,
								onExport: async () => {
									if (!Ee) {
										et(!0), Te(null);
										try {
											if (!e.current || !T) throw Error("The QR engine is not ready");
											let t = e.current;
											if (!ve) {
												let e = on();
												if (E === "png") an(e.exportPng(re), "image/png", `monkeytactics-qr-${re}dpi.png`);
												else if (E === "svg") an(e.exportSvg(), "image/svg+xml", "monkeytactics-qr.svg");
												else {
													let t = e.exportPdf();
													if (oe === "standard") an(t, "application/pdf", "monkeytactics-qr.pdf");
													else {
														let e = {
															layout: oe,
															averyTemplate: D,
															posterGrid: ce
														};
														an(pr([t], e), "application/pdf", _r(e));
													}
												}
												xe(`Single ${E.toUpperCase()} exported.`);
												return;
											}
											let n = _n(ve.contents);
											if (!n.length) throw Error("The stored CSV has no data rows.");
											if (n.length > 250) throw Error("Batch CSV files are limited to 250 QR codes.");
											xe(`Creating ${n.length} ${E.toUpperCase()} files…`);
											let r = new TextEncoder(), i = [], o = [], s = [], c = /* @__PURE__ */ new Set([
												"thumbnail-contact-sheet",
												"monkeytactics-qr-batch-booklet",
												"manifest",
												"final-qr-list"
											]), l = /* @__PURE__ */ new Map(), f = k === "pdf-booklet" || me || k === "selected" && E === "pdf";
											for (let e = 0; e < n.length; e += 1) {
												let p = n[e];
												Te({
													current: e + 1,
													total: n.length,
													label: `Processing QR ${e + 1} of ${n.length}`,
													detail: p.name
												}), await pi();
												let m = u, h;
												if (p.textLogo) {
													let e = l.get(p.textLogo);
													if (e) m = e;
													else {
														let e = w({
															...u.textLogo,
															text: p.textLogo
														});
														m = {
															...u,
															logoMode: "text",
															logoDataUrl: e.dataUrl,
															logoPadding: e.settings.padding,
															logoBackgroundShape: te(e.settings.backgroundShape),
															textLogo: e.settings
														}, l.set(p.textLogo, m);
													}
												}
												(p.frameText || p.frameColor || p.frameStyle) && (m = {
													...m,
													frame: ue({
														...m.frame,
														enabled: !0,
														...p.frameText ? { text: p.frameText } : {},
														...p.frameColor ? {
															color: p.frameColor,
															gradient: {
																...m.frame.gradient,
																enabled: !1
															}
														} : {},
														...p.frameStyle ? { style: p.frameStyle } : {},
														preset: null
													}).settings
												});
												try {
													h = t.generate(p.data, m, I(m));
												} catch (t) {
													throw Error(`Batch item ${e + 1} (${p.name}): ${t instanceof Error ? t.message : "QR generation failed"}`);
												}
												let g = d(ui(p, e, ge, a), c), _ = [];
												if (k === "selected" && E !== "pdf") {
													let e = `${g}.${E}`;
													i.push({
														name: e,
														bytes: E === "png" ? t.exportPng(re) : r.encode(t.exportSvg())
													}), _.push(e);
												} else if (k === "svg-set") {
													let e = `svg/${g}.svg`;
													i.push({
														name: e,
														bytes: r.encode(t.exportSvg())
													}), _.push(e);
												} else if (k === "mixed") {
													let e = `png/${g}.png`, n = `svg/${g}.svg`;
													i.push({
														name: e,
														bytes: t.exportPng(re)
													}), i.push({
														name: n,
														bytes: r.encode(t.exportSvg())
													}), _.push(e, n);
												}
												if (f && o.push(t.exportPdf()), k === "selected" && E === "pdf" && oe === "standard") {
													let e = `${g}.pdf`;
													i.push({
														name: e,
														bytes: o[o.length - 1]
													}), _.push(e);
												}
												s.push({
													name: p.name,
													data: p.data,
													...m.logoMode === "text" ? { textLogo: m.textLogo.text } : {},
													...m.frame.enabled ? {
														frameText: m.frame.text,
														frameColor: m.frame.color,
														frameStyle: m.frame.style
													} : {},
													filenames: _,
													reliabilityScore: h.reliabilityScore,
													reliabilityLabel: h.reliabilityLabel
												});
											}
											if (k === "selected" && E === "pdf" && oe !== "standard") {
												let e = {
													layout: oe,
													averyTemplate: D,
													posterGrid: ce
												};
												Te({
													current: n.length,
													total: n.length,
													label: "Building PDF layout",
													detail: `Arranging ${n.length} QR codes on printable pages`
												}), await pi();
												let t = _r(e);
												i.push({
													name: t,
													bytes: pr(o, e)
												}), s.forEach((e) => e.filenames.push(t));
											}
											if (k === "pdf-booklet") {
												Te({
													current: n.length,
													total: n.length,
													label: "Building PDF booklet",
													detail: `Creating ${n.length} labeled booklet pages`
												}), await pi();
												let e = "monkeytactics-qr-batch-booklet.pdf";
												i.push({
													name: e,
													bytes: mr(o, n.map((e) => e.name))
												}), s.forEach((t) => t.filenames.push(e));
											}
											me && (Te({
												current: n.length,
												total: n.length,
												label: "Building contact sheet",
												detail: `Creating thumbnails for ${n.length} QR codes`
											}), await pi(), i.push({
												name: "thumbnail-contact-sheet.pdf",
												bytes: hr(o, n.map((e) => e.name))
											}));
											let p = i.map((e) => e.name);
											if (fe) {
												let e = [[
													"name",
													"data",
													"text_logo",
													"frame_text",
													"frame_color",
													"frame_style",
													"filenames",
													"reliability_score",
													"reliability_label"
												], ...s.map((e) => [
													e.name,
													e.data,
													e.textLogo ?? "",
													e.frameText ?? "",
													e.frameColor ?? "",
													e.frameStyle ?? "",
													e.filenames.join(" | "),
													String(e.reliabilityScore),
													e.reliabilityLabel
												])].map((e) => e.map(fi).join(",")).join("\r\n");
												i.push({
													name: "final-qr-list.csv",
													bytes: r.encode(e)
												}), p.push("final-qr-list.csv");
											}
											if (j) {
												let e = {
													schemaVersion: 1,
													createdAt: (/* @__PURE__ */ new Date()).toISOString(),
													sourceFile: ve.fileName,
													qrCount: n.length,
													outputMode: k,
													selectedFormat: E,
													dpi: E === "png" || k === "mixed" ? re : void 0,
													styling: {
														...u,
														logoDataUrl: u.logoDataUrl ? "[embedded logo]" : ""
													},
													packageFiles: [...p, "manifest.json"],
													items: s
												};
												i.push({
													name: "manifest.json",
													bytes: r.encode(JSON.stringify(e, null, 2))
												});
											}
											Te({
												current: n.length,
												total: n.length,
												label: "Packaging ZIP",
												detail: `Adding ${i.length} files to the download`
											}), await pi();
											let m = await pn(i, (e, t) => {
												Te({
													current: e,
													total: t,
													label: "Packaging ZIP",
													detail: `Added ${e} of ${t} files`
												});
											});
											an(m, "application/zip", `monkeytactics-qr-batch-${k}-${Date.now()}.zip`), xe(`${n.length} QR codes exported with ${i.length} packaged files.`);
										} catch (e) {
											xe(e instanceof Error ? e.message : "Export failed");
										} finally {
											if (ve && e.current && Tt) try {
												b(e.current.generate(Tt, u, I(u)));
											} catch {}
											Te(null), et(!1);
										}
									}
								}
							})
						})
					]
				}),
				/* @__PURE__ */ M.jsx(ut, {
					result: y,
					style: u,
					zoom: tt,
					showGrid: rt,
					simulation: at,
					errorCorrection: I(u),
					engineStatus: C,
					onZoomChange: nt,
					onGridChange: it,
					onSimulationChange: ot,
					onDownload: () => {
						i("export"), requestAnimationFrame(() => {
							document.getElementById("qr-tab-export")?.focus();
						});
					}
				}),
				we && /* @__PURE__ */ M.jsx(dt, { progress: we }),
				Se && /* @__PURE__ */ M.jsx(ft, {
					message: Se,
					onClose: () => Ce("")
				})
			]
		});
	},
	{}
) }));
