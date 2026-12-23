/* @ts-self-types="./menu.d.ts" */

export class IntoUnderlyingByteSource {
    __destroy_into_raw() {
        const ptr = this.__wbg_ptr;
        this.__wbg_ptr = 0;
        IntoUnderlyingByteSourceFinalization.unregister(this);
        return ptr;
    }
    free() {
        const ptr = this.__destroy_into_raw();
        wasm.__wbg_intounderlyingbytesource_free(ptr, 0);
    }
    /**
     * @returns {number}
     */
    get autoAllocateChunkSize() {
        const ret = wasm.intounderlyingbytesource_autoAllocateChunkSize(this.__wbg_ptr);
        return ret >>> 0;
    }
    cancel() {
        const ptr = this.__destroy_into_raw();
        wasm.intounderlyingbytesource_cancel(ptr);
    }
    /**
     * @param {ReadableByteStreamController} controller
     * @returns {Promise<any>}
     */
    pull(controller) {
        const ret = wasm.intounderlyingbytesource_pull(this.__wbg_ptr, addHeapObject(controller));
        return takeObject(ret);
    }
    /**
     * @param {ReadableByteStreamController} controller
     */
    start(controller) {
        wasm.intounderlyingbytesource_start(this.__wbg_ptr, addHeapObject(controller));
    }
    /**
     * @returns {ReadableStreamType}
     */
    get type() {
        const ret = wasm.intounderlyingbytesource_type(this.__wbg_ptr);
        return __wbindgen_enum_ReadableStreamType[ret];
    }
}
if (Symbol.dispose) IntoUnderlyingByteSource.prototype[Symbol.dispose] = IntoUnderlyingByteSource.prototype.free;

export class IntoUnderlyingSink {
    __destroy_into_raw() {
        const ptr = this.__wbg_ptr;
        this.__wbg_ptr = 0;
        IntoUnderlyingSinkFinalization.unregister(this);
        return ptr;
    }
    free() {
        const ptr = this.__destroy_into_raw();
        wasm.__wbg_intounderlyingsink_free(ptr, 0);
    }
    /**
     * @param {any} reason
     * @returns {Promise<any>}
     */
    abort(reason) {
        const ptr = this.__destroy_into_raw();
        const ret = wasm.intounderlyingsink_abort(ptr, addHeapObject(reason));
        return takeObject(ret);
    }
    /**
     * @returns {Promise<any>}
     */
    close() {
        const ptr = this.__destroy_into_raw();
        const ret = wasm.intounderlyingsink_close(ptr);
        return takeObject(ret);
    }
    /**
     * @param {any} chunk
     * @returns {Promise<any>}
     */
    write(chunk) {
        const ret = wasm.intounderlyingsink_write(this.__wbg_ptr, addHeapObject(chunk));
        return takeObject(ret);
    }
}
if (Symbol.dispose) IntoUnderlyingSink.prototype[Symbol.dispose] = IntoUnderlyingSink.prototype.free;

export class IntoUnderlyingSource {
    __destroy_into_raw() {
        const ptr = this.__wbg_ptr;
        this.__wbg_ptr = 0;
        IntoUnderlyingSourceFinalization.unregister(this);
        return ptr;
    }
    free() {
        const ptr = this.__destroy_into_raw();
        wasm.__wbg_intounderlyingsource_free(ptr, 0);
    }
    cancel() {
        const ptr = this.__destroy_into_raw();
        wasm.intounderlyingsource_cancel(ptr);
    }
    /**
     * @param {ReadableStreamDefaultController} controller
     * @returns {Promise<any>}
     */
    pull(controller) {
        const ret = wasm.intounderlyingsource_pull(this.__wbg_ptr, addHeapObject(controller));
        return takeObject(ret);
    }
}
if (Symbol.dispose) IntoUnderlyingSource.prototype[Symbol.dispose] = IntoUnderlyingSource.prototype.free;

/**
 * Verifies the current host and mounts the navigation into `#mt-header`.
 */
export function init() {
    wasm.init();
}

export function start() {
    wasm.start();
}

/**
 * Verifies that the WASM engine is running on an approved MonkeyTactics host.
 * @param {string} host
 * @returns {boolean}
 */
export function verify_domain(host) {
    const ptr0 = passStringToWasm0(host, wasm.__wbindgen_export, wasm.__wbindgen_export2);
    const len0 = WASM_VECTOR_LEN;
    const ret = wasm.verify_domain(ptr0, len0);
    return ret !== 0;
}
function __wbg_get_imports() {
    const import0 = {
        __proto__: null,
        __wbg___wbindgen_debug_string_c25d447a39f5578f: function(arg0, arg1) {
            const ret = debugString(getObject(arg1));
            const ptr1 = passStringToWasm0(ret, wasm.__wbindgen_export, wasm.__wbindgen_export2);
            const len1 = WASM_VECTOR_LEN;
            getDataViewMemory0().setInt32(arg0 + 4 * 1, len1, true);
            getDataViewMemory0().setInt32(arg0 + 4 * 0, ptr1, true);
        },
        __wbg___wbindgen_is_falsy_a6dfe792ff282f10: function(arg0) {
            const ret = !getObject(arg0);
            return ret;
        },
        __wbg___wbindgen_is_function_1ff95bcc5517c252: function(arg0) {
            const ret = typeof(getObject(arg0)) === 'function';
            return ret;
        },
        __wbg___wbindgen_is_null_ea9085d691f535d3: function(arg0) {
            const ret = getObject(arg0) === null;
            return ret;
        },
        __wbg___wbindgen_is_undefined_c05833b95a3cf397: function(arg0) {
            const ret = getObject(arg0) === undefined;
            return ret;
        },
        __wbg___wbindgen_rethrow_4915403b40f010b4: function(arg0) {
            throw takeObject(arg0);
        },
        __wbg___wbindgen_string_get_b0ca35b86a603356: function(arg0, arg1) {
            const obj = getObject(arg1);
            const ret = typeof(obj) === 'string' ? obj : undefined;
            var ptr1 = isLikeNone(ret) ? 0 : passStringToWasm0(ret, wasm.__wbindgen_export, wasm.__wbindgen_export2);
            var len1 = WASM_VECTOR_LEN;
            getDataViewMemory0().setInt32(arg0 + 4 * 1, len1, true);
            getDataViewMemory0().setInt32(arg0 + 4 * 0, ptr1, true);
        },
        __wbg___wbindgen_throw_344f42d3211c4765: function(arg0, arg1) {
            var v0 = getCachedStringFromWasm0(arg0, arg1);
            throw new Error(v0);
        },
        __wbg__wbg_cb_unref_fffb441def202758: function(arg0) {
            getObject(arg0)._wbg_cb_unref();
        },
        __wbg_activeElement_4bc99dc1a7094c27: function(arg0) {
            const ret = getObject(arg0).activeElement;
            return isLikeNone(ret) ? 0 : addHeapObject(ret);
        },
        __wbg_addEventListener_520e749bbae24529: function() { return handleError(function (arg0, arg1, arg2, arg3, arg4) {
            var v0 = getCachedStringFromWasm0(arg1, arg2);
            getObject(arg0).addEventListener(v0, getObject(arg3), getObject(arg4));
        }, arguments); },
        __wbg_addEventListener_d85450ee1320c989: function() { return handleError(function (arg0, arg1, arg2, arg3) {
            var v0 = getCachedStringFromWasm0(arg1, arg2);
            getObject(arg0).addEventListener(v0, getObject(arg3));
        }, arguments); },
        __wbg_add_38cee25662852903: function() { return handleError(function (arg0, arg1, arg2) {
            var v0 = getCachedStringFromWasm0(arg1, arg2);
            getObject(arg0).add(v0);
        }, arguments); },
        __wbg_altKey_50f830d1793a2eea: function(arg0) {
            const ret = getObject(arg0).altKey;
            return ret;
        },
        __wbg_appendChild_f553e8704c4f14a6: function() { return handleError(function (arg0, arg1) {
            const ret = getObject(arg0).appendChild(getObject(arg1));
            return addHeapObject(ret);
        }, arguments); },
        __wbg_append_37a014fb104c3d9a: function() { return handleError(function (arg0, arg1) {
            getObject(arg0).append(getObject(arg1));
        }, arguments); },
        __wbg_append_6c3c5a4e89d0c763: function() { return handleError(function (arg0, arg1) {
            getObject(arg0).append(getObject(arg1));
        }, arguments); },
        __wbg_before_d0b01e57cd8d2b88: function() { return handleError(function (arg0, arg1) {
            getObject(arg0).before(getObject(arg1));
        }, arguments); },
        __wbg_buffer_54b87055582c8a81: function(arg0) {
            const ret = getObject(arg0).buffer;
            return addHeapObject(ret);
        },
        __wbg_byobRequest_06b654bb15590436: function(arg0) {
            const ret = getObject(arg0).byobRequest;
            return isLikeNone(ret) ? 0 : addHeapObject(ret);
        },
        __wbg_byteLength_41862ca4020b9c43: function(arg0) {
            const ret = getObject(arg0).byteLength;
            return ret;
        },
        __wbg_byteOffset_d42e18c4441f628b: function(arg0) {
            const ret = getObject(arg0).byteOffset;
            return ret;
        },
        __wbg_call_a6e5c5dce5018821: function() { return handleError(function (arg0, arg1, arg2) {
            const ret = getObject(arg0).call(getObject(arg1), getObject(arg2));
            return addHeapObject(ret);
        }, arguments); },
        __wbg_cancelBubble_5b5f51787bb379dc: function(arg0) {
            const ret = getObject(arg0).cancelBubble;
            return ret;
        },
        __wbg_childNodes_c4fcb612cf4b6de1: function(arg0) {
            const ret = getObject(arg0).childNodes;
            return addHeapObject(ret);
        },
        __wbg_classList_8c12288eeff7eadb: function(arg0) {
            const ret = getObject(arg0).classList;
            return addHeapObject(ret);
        },
        __wbg_cloneNode_cec725abcb361e80: function() { return handleError(function (arg0) {
            const ret = getObject(arg0).cloneNode();
            return addHeapObject(ret);
        }, arguments); },
        __wbg_close_249a23304523681b: function() { return handleError(function (arg0) {
            getObject(arg0).close();
        }, arguments); },
        __wbg_close_72d318d9c16e83ef: function() { return handleError(function (arg0) {
            getObject(arg0).close();
        }, arguments); },
        __wbg_closest_d889c758da4bb13b: function() { return handleError(function (arg0, arg1, arg2) {
            var v0 = getCachedStringFromWasm0(arg1, arg2);
            const ret = getObject(arg0).closest(v0);
            return isLikeNone(ret) ? 0 : addHeapObject(ret);
        }, arguments); },
        __wbg_code_89c999e407c79eef: function(arg0, arg1) {
            const ret = getObject(arg1).code;
            const ptr1 = passStringToWasm0(ret, wasm.__wbindgen_export, wasm.__wbindgen_export2);
            const len1 = WASM_VECTOR_LEN;
            getDataViewMemory0().setInt32(arg0 + 4 * 1, len1, true);
            getDataViewMemory0().setInt32(arg0 + 4 * 0, ptr1, true);
        },
        __wbg_composedPath_3d7ca98a55bce60f: function(arg0) {
            const ret = getObject(arg0).composedPath();
            return addHeapObject(ret);
        },
        __wbg_createComment_003419d0740789d4: function(arg0, arg1, arg2) {
            var v0 = getCachedStringFromWasm0(arg1, arg2);
            const ret = getObject(arg0).createComment(v0);
            return addHeapObject(ret);
        },
        __wbg_createDocumentFragment_ce446e0179ac5610: function(arg0) {
            const ret = getObject(arg0).createDocumentFragment();
            return addHeapObject(ret);
        },
        __wbg_createElement_fcbc0805de826d62: function() { return handleError(function (arg0, arg1, arg2) {
            var v0 = getCachedStringFromWasm0(arg1, arg2);
            const ret = getObject(arg0).createElement(v0);
            return addHeapObject(ret);
        }, arguments); },
        __wbg_createTextNode_4dad5b18435dda7c: function(arg0, arg1, arg2) {
            var v0 = getCachedStringFromWasm0(arg1, arg2);
            const ret = getObject(arg0).createTextNode(v0);
            return addHeapObject(ret);
        },
        __wbg_ctrlKey_2e52816fa7160097: function(arg0) {
            const ret = getObject(arg0).ctrlKey;
            return ret;
        },
        __wbg_defaultPrevented_996f88f12d6fe393: function(arg0) {
            const ret = getObject(arg0).defaultPrevented;
            return ret;
        },
        __wbg_deleteContents_de3af436bd8932a0: function() { return handleError(function (arg0) {
            getObject(arg0).deleteContents();
        }, arguments); },
        __wbg_dispatchEvent_ca78eaf3d469bc25: function() { return handleError(function (arg0, arg1) {
            const ret = getObject(arg0).dispatchEvent(getObject(arg1));
            return ret;
        }, arguments); },
        __wbg_document_179650d6cb13c263: function(arg0) {
            const ret = getObject(arg0).document;
            return isLikeNone(ret) ? 0 : addHeapObject(ret);
        },
        __wbg_enqueue_6d83b4c6281bafd6: function() { return handleError(function (arg0, arg1) {
            getObject(arg0).enqueue(getObject(arg1));
        }, arguments); },
        __wbg_error_744744ff0c9861e6: function(arg0) {
            console.error(getObject(arg0));
        },
        __wbg_fetch_8d9b732df7467c44: function(arg0) {
            const ret = fetch(getObject(arg0));
            return addHeapObject(ret);
        },
        __wbg_focus_2f77051f98540625: function() { return handleError(function (arg0) {
            getObject(arg0).focus();
        }, arguments); },
        __wbg_getAttribute_5a601ba4718b922a: function(arg0, arg1, arg2, arg3) {
            var v0 = getCachedStringFromWasm0(arg2, arg3);
            const ret = getObject(arg1).getAttribute(v0);
            var ptr2 = isLikeNone(ret) ? 0 : passStringToWasm0(ret, wasm.__wbindgen_export, wasm.__wbindgen_export2);
            var len2 = WASM_VECTOR_LEN;
            getDataViewMemory0().setInt32(arg0 + 4 * 1, len2, true);
            getDataViewMemory0().setInt32(arg0 + 4 * 0, ptr2, true);
        },
        __wbg_getElementById_1cbd8f06dbe8eb8e: function(arg0, arg1, arg2) {
            var v0 = getCachedStringFromWasm0(arg1, arg2);
            const ret = getObject(arg0).getElementById(v0);
            return isLikeNone(ret) ? 0 : addHeapObject(ret);
        },
        __wbg_getItem_b96269ddc16cf24a: function() { return handleError(function (arg0, arg1, arg2, arg3) {
            var v0 = getCachedStringFromWasm0(arg2, arg3);
            const ret = getObject(arg1).getItem(v0);
            var ptr2 = isLikeNone(ret) ? 0 : passStringToWasm0(ret, wasm.__wbindgen_export, wasm.__wbindgen_export2);
            var len2 = WASM_VECTOR_LEN;
            getDataViewMemory0().setInt32(arg0 + 4 * 1, len2, true);
            getDataViewMemory0().setInt32(arg0 + 4 * 0, ptr2, true);
        }, arguments); },
        __wbg_get_507a50627bffa49b: function(arg0, arg1) {
            const ret = getObject(arg0)[arg1 >>> 0];
            return addHeapObject(ret);
        },
        __wbg_get_78f252d074a84d0b: function() { return handleError(function (arg0, arg1) {
            const ret = Reflect.get(getObject(arg0), getObject(arg1));
            return addHeapObject(ret);
        }, arguments); },
        __wbg_host_18450e7fb2bf2108: function(arg0) {
            const ret = getObject(arg0).host;
            return addHeapObject(ret);
        },
        __wbg_hostname_6a4adb791d7e7242: function() { return handleError(function (arg0, arg1) {
            const ret = getObject(arg1).hostname;
            const ptr1 = passStringToWasm0(ret, wasm.__wbindgen_export, wasm.__wbindgen_export2);
            const len1 = WASM_VECTOR_LEN;
            getDataViewMemory0().setInt32(arg0 + 4 * 1, len1, true);
            getDataViewMemory0().setInt32(arg0 + 4 * 0, ptr1, true);
        }, arguments); },
        __wbg_instanceof_Error_1fdac9f13a8181ba: function(arg0) {
            let result;
            try {
                result = getObject(arg0) instanceof Error;
            } catch (_) {
                result = false;
            }
            const ret = result;
            return ret;
        },
        __wbg_instanceof_HtmlElement_4493a09212d3586f: function(arg0) {
            let result;
            try {
                result = getObject(arg0) instanceof HTMLElement;
            } catch (_) {
                result = false;
            }
            const ret = result;
            return ret;
        },
        __wbg_instanceof_Response_c8b64b2256f01bec: function(arg0) {
            let result;
            try {
                result = getObject(arg0) instanceof Response;
            } catch (_) {
                result = false;
            }
            const ret = result;
            return ret;
        },
        __wbg_instanceof_ShadowRoot_8ab3038bc5e14d84: function(arg0) {
            let result;
            try {
                result = getObject(arg0) instanceof ShadowRoot;
            } catch (_) {
                result = false;
            }
            const ret = result;
            return ret;
        },
        __wbg_instanceof_Window_05ba1ee4f6781663: function(arg0) {
            let result;
            try {
                result = getObject(arg0) instanceof Window;
            } catch (_) {
                result = false;
            }
            const ret = result;
            return ret;
        },
        __wbg_isComposing_919a0fdf6ac030c9: function(arg0) {
            const ret = getObject(arg0).isComposing;
            return ret;
        },
        __wbg_is_7b9d0b289033c7de: function(arg0, arg1) {
            const ret = Object.is(getObject(arg0), getObject(arg1));
            return ret;
        },
        __wbg_keyCode_f9ab89c2dd6c3770: function(arg0) {
            const ret = getObject(arg0).keyCode;
            return ret;
        },
        __wbg_key_803dca86cdcfa8dd: function(arg0, arg1) {
            const ret = getObject(arg1).key;
            const ptr1 = passStringToWasm0(ret, wasm.__wbindgen_export, wasm.__wbindgen_export2);
            const len1 = WASM_VECTOR_LEN;
            getDataViewMemory0().setInt32(arg0 + 4 * 1, len1, true);
            getDataViewMemory0().setInt32(arg0 + 4 * 0, ptr1, true);
        },
        __wbg_length_1f0964f4a5e2c6d8: function(arg0) {
            const ret = getObject(arg0).length;
            return ret;
        },
        __wbg_length_f013b2ebf7dcf709: function(arg0) {
            const ret = getObject(arg0).length;
            return ret;
        },
        __wbg_localStorage_5bf6ce3f8e51412a: function() { return handleError(function (arg0) {
            const ret = getObject(arg0).localStorage;
            return isLikeNone(ret) ? 0 : addHeapObject(ret);
        }, arguments); },
        __wbg_location_c9a2271428996698: function(arg0) {
            const ret = getObject(arg0).location;
            return addHeapObject(ret);
        },
        __wbg_message_8326fb1d549bebc5: function(arg0) {
            const ret = getObject(arg0).message;
            return addHeapObject(ret);
        },
        __wbg_metaKey_d961c7572a9f84f5: function(arg0) {
            const ret = getObject(arg0).metaKey;
            return ret;
        },
        __wbg_name_b0b4809690944614: function(arg0) {
            const ret = getObject(arg0).name;
            return addHeapObject(ret);
        },
        __wbg_new_08cb2fa678b17a48: function() { return handleError(function (arg0, arg1) {
            var v0 = getCachedStringFromWasm0(arg0, arg1);
            const ret = new URL(v0);
            return addHeapObject(ret);
        }, arguments); },
        __wbg_new_0d809930cd1354c6: function() { return handleError(function () {
            const ret = new Headers();
            return addHeapObject(ret);
        }, arguments); },
        __wbg_new_b667d279fd5aa943: function(arg0, arg1) {
            var v0 = getCachedStringFromWasm0(arg0, arg1);
            const ret = new Error(v0);
            return addHeapObject(ret);
        },
        __wbg_new_c37d5116642e416a: function() { return handleError(function (arg0, arg1) {
            var v0 = getCachedStringFromWasm0(arg0, arg1);
            const ret = new Event(v0);
            return addHeapObject(ret);
        }, arguments); },
        __wbg_new_da52cf8fe3429cb2: function() {
            const ret = new Object();
            return addHeapObject(ret);
        },
        __wbg_new_dbb9af69676922f0: function() { return handleError(function () {
            const ret = new Range();
            return addHeapObject(ret);
        }, arguments); },
        __wbg_new_f0787df90791d9ba: function() { return handleError(function () {
            const ret = new URLSearchParams();
            return addHeapObject(ret);
        }, arguments); },
        __wbg_new_typed_1824d93f294193e5: function(arg0, arg1) {
            try {
                var state0 = {a: arg0, b: arg1};
                var cb0 = (arg0, arg1) => {
                    const a = state0.a;
                    state0.a = 0;
                    try {
                        return __wasm_bindgen_func_elem_871(a, state0.b, arg0, arg1);
                    } finally {
                        state0.a = a;
                    }
                };
                const ret = new Promise(cb0);
                return addHeapObject(ret);
            } finally {
                state0.a = 0;
            }
        },
        __wbg_new_with_byte_offset_and_length_54c7724ee3ec7d82: function(arg0, arg1, arg2) {
            const ret = new Uint8Array(getObject(arg0), arg1 >>> 0, arg2 >>> 0);
            return addHeapObject(ret);
        },
        __wbg_new_with_str_54bc0f9c32770e1e: function() { return handleError(function (arg0, arg1) {
            var v0 = getCachedStringFromWasm0(arg0, arg1);
            const ret = new Request(v0);
            return addHeapObject(ret);
        }, arguments); },
        __wbg_new_with_str_and_init_d95cbe11ce28e65e: function() { return handleError(function (arg0, arg1, arg2) {
            var v0 = getCachedStringFromWasm0(arg0, arg1);
            const ret = new Request(v0, getObject(arg2));
            return addHeapObject(ret);
        }, arguments); },
        __wbg_nextSibling_0e94ccfa3c22fa3c: function(arg0) {
            const ret = getObject(arg0).nextSibling;
            return isLikeNone(ret) ? 0 : addHeapObject(ret);
        },
        __wbg_ok_acc5e3fb89668864: function(arg0) {
            const ret = getObject(arg0).ok;
            return ret;
        },
        __wbg_parentNode_fecbbdea2a930547: function(arg0) {
            const ret = getObject(arg0).parentNode;
            return isLikeNone(ret) ? 0 : addHeapObject(ret);
        },
        __wbg_preventDefault_b64888c857500682: function(arg0) {
            getObject(arg0).preventDefault();
        },
        __wbg_previousSibling_94004dcaacd11fda: function(arg0) {
            const ret = getObject(arg0).previousSibling;
            return isLikeNone(ret) ? 0 : addHeapObject(ret);
        },
        __wbg_querySelector_fd7d157ebe17cd16: function() { return handleError(function (arg0, arg1, arg2) {
            var v0 = getCachedStringFromWasm0(arg1, arg2);
            const ret = getObject(arg0).querySelector(v0);
            return isLikeNone(ret) ? 0 : addHeapObject(ret);
        }, arguments); },
        __wbg_queueMicrotask_0ab5b2d2393e99b9: function(arg0) {
            const ret = getObject(arg0).queueMicrotask;
            return addHeapObject(ret);
        },
        __wbg_queueMicrotask_6a09b7bc46549209: function(arg0) {
            queueMicrotask(getObject(arg0));
        },
        __wbg_removeAttribute_1e7d2c409776d836: function() { return handleError(function (arg0, arg1, arg2) {
            var v0 = getCachedStringFromWasm0(arg1, arg2);
            getObject(arg0).removeAttribute(v0);
        }, arguments); },
        __wbg_removeEventListener_a3f23c70077bdcc1: function() { return handleError(function (arg0, arg1, arg2, arg3) {
            var v0 = getCachedStringFromWasm0(arg1, arg2);
            getObject(arg0).removeEventListener(v0, getObject(arg3));
        }, arguments); },
        __wbg_removeItem_78e03a38da96e0ae: function() { return handleError(function (arg0, arg1, arg2) {
            var v0 = getCachedStringFromWasm0(arg1, arg2);
            getObject(arg0).removeItem(v0);
        }, arguments); },
        __wbg_remove_281d6b5594fade8f: function() { return handleError(function (arg0, arg1, arg2) {
            var v0 = getCachedStringFromWasm0(arg1, arg2);
            getObject(arg0).remove(v0);
        }, arguments); },
        __wbg_remove_ce1b54059317fe8a: function(arg0) {
            getObject(arg0).remove();
        },
        __wbg_resolve_2191a4dfe481c25b: function(arg0) {
            const ret = Promise.resolve(getObject(arg0));
            return addHeapObject(ret);
        },
        __wbg_respond_510e32df8aeb6817: function() { return handleError(function (arg0, arg1) {
            getObject(arg0).respond(arg1 >>> 0);
        }, arguments); },
        __wbg_search_c905fb82fd20bc6b: function(arg0, arg1) {
            const ret = getObject(arg1).search;
            const ptr1 = passStringToWasm0(ret, wasm.__wbindgen_export, wasm.__wbindgen_export2);
            const len1 = WASM_VECTOR_LEN;
            getDataViewMemory0().setInt32(arg0 + 4 * 1, len1, true);
            getDataViewMemory0().setInt32(arg0 + 4 * 0, ptr1, true);
        },
        __wbg_setAttribute_71039043be82d098: function() { return handleError(function (arg0, arg1, arg2, arg3, arg4) {
            var v0 = getCachedStringFromWasm0(arg1, arg2);
            var v1 = getCachedStringFromWasm0(arg3, arg4);
            getObject(arg0).setAttribute(v0, v1);
        }, arguments); },
        __wbg_setEndBefore_24854a7eea2cc22a: function() { return handleError(function (arg0, arg1) {
            getObject(arg0).setEndBefore(getObject(arg1));
        }, arguments); },
        __wbg_setItem_364a11cf21db9039: function() { return handleError(function (arg0, arg1, arg2, arg3, arg4) {
            var v0 = getCachedStringFromWasm0(arg1, arg2);
            var v1 = getCachedStringFromWasm0(arg3, arg4);
            getObject(arg0).setItem(v0, v1);
        }, arguments); },
        __wbg_setStartBefore_0119d0e97a5c88b0: function() { return handleError(function (arg0, arg1) {
            getObject(arg0).setStartBefore(getObject(arg1));
        }, arguments); },
        __wbg_set_4d7dd76f3dae2926: function(arg0, arg1, arg2) {
            getObject(arg0).set(getArrayU8FromWasm0(arg1, arg2));
        },
        __wbg_set_8535240470bf2500: function() { return handleError(function (arg0, arg1, arg2) {
            const ret = Reflect.set(getObject(arg0), getObject(arg1), getObject(arg2));
            return ret;
        }, arguments); },
        __wbg_set_data_432d97a82587ad29: function(arg0, arg1, arg2) {
            var v0 = getCachedStringFromWasm0(arg1, arg2);
            getObject(arg0).data = v0;
        },
        __wbg_set_headers_9c61d123c3ee1f10: function(arg0, arg1) {
            getObject(arg0).headers = getObject(arg1);
        },
        __wbg_set_href_960e4284e5cae151: function() { return handleError(function (arg0, arg1, arg2) {
            var v0 = getCachedStringFromWasm0(arg1, arg2);
            getObject(arg0).href = v0;
        }, arguments); },
        __wbg_set_innerHTML_f78a45a07f97e136: function(arg0, arg1, arg2) {
            var v0 = getCachedStringFromWasm0(arg1, arg2);
            getObject(arg0).innerHTML = v0;
        },
        __wbg_set_method_5532d59b92d76467: function(arg0, arg1, arg2) {
            var v0 = getCachedStringFromWasm0(arg1, arg2);
            getObject(arg0).method = v0;
        },
        __wbg_set_search_f9700de567764208: function(arg0, arg1, arg2) {
            var v0 = getCachedStringFromWasm0(arg1, arg2);
            getObject(arg0).search = v0;
        },
        __wbg_set_textContent_54dcad83ae15772d: function(arg0, arg1, arg2) {
            var v0 = getCachedStringFromWasm0(arg1, arg2);
            getObject(arg0).textContent = v0;
        },
        __wbg_static_accessor_GLOBAL_4ef717fb391d88b7: function() {
            const ret = typeof global === 'undefined' ? null : global;
            return isLikeNone(ret) ? 0 : addHeapObject(ret);
        },
        __wbg_static_accessor_GLOBAL_THIS_8d1badc68b5a74f4: function() {
            const ret = typeof globalThis === 'undefined' ? null : globalThis;
            return isLikeNone(ret) ? 0 : addHeapObject(ret);
        },
        __wbg_static_accessor_SELF_146583524fe1469b: function() {
            const ret = typeof self === 'undefined' ? null : self;
            return isLikeNone(ret) ? 0 : addHeapObject(ret);
        },
        __wbg_static_accessor_WINDOW_f2829a2234d7819e: function() {
            const ret = typeof window === 'undefined' ? null : window;
            return isLikeNone(ret) ? 0 : addHeapObject(ret);
        },
        __wbg_tagName_d99c8072027f3c98: function(arg0, arg1) {
            const ret = getObject(arg1).tagName;
            const ptr1 = passStringToWasm0(ret, wasm.__wbindgen_export, wasm.__wbindgen_export2);
            const len1 = WASM_VECTOR_LEN;
            getDataViewMemory0().setInt32(arg0 + 4 * 1, len1, true);
            getDataViewMemory0().setInt32(arg0 + 4 * 0, ptr1, true);
        },
        __wbg_target_e759594a8d965ed7: function(arg0) {
            const ret = getObject(arg0).target;
            return isLikeNone(ret) ? 0 : addHeapObject(ret);
        },
        __wbg_text_d3a29f7525a132c3: function() { return handleError(function (arg0) {
            const ret = getObject(arg0).text();
            return addHeapObject(ret);
        }, arguments); },
        __wbg_then_16d107c451e9905d: function(arg0, arg1, arg2) {
            const ret = getObject(arg0).then(getObject(arg1), getObject(arg2));
            return addHeapObject(ret);
        },
        __wbg_then_6ec10ae38b3e92f7: function(arg0, arg1) {
            const ret = getObject(arg0).then(getObject(arg1));
            return addHeapObject(ret);
        },
        __wbg_toString_b201c2690bbe445a: function(arg0) {
            const ret = getObject(arg0).toString();
            return addHeapObject(ret);
        },
        __wbg_toString_bac9199ff382784d: function(arg0) {
            const ret = getObject(arg0).toString();
            return addHeapObject(ret);
        },
        __wbg_url_f6cd241d61f89b82: function(arg0, arg1) {
            const ret = getObject(arg1).url;
            const ptr1 = passStringToWasm0(ret, wasm.__wbindgen_export, wasm.__wbindgen_export2);
            const len1 = WASM_VECTOR_LEN;
            getDataViewMemory0().setInt32(arg0 + 4 * 1, len1, true);
            getDataViewMemory0().setInt32(arg0 + 4 * 0, ptr1, true);
        },
        __wbg_value_1f687dfa7d6c3d08: function(arg0, arg1) {
            const ret = getObject(arg1).value;
            const ptr1 = passStringToWasm0(ret, wasm.__wbindgen_export, wasm.__wbindgen_export2);
            const len1 = WASM_VECTOR_LEN;
            getDataViewMemory0().setInt32(arg0 + 4 * 1, len1, true);
            getDataViewMemory0().setInt32(arg0 + 4 * 0, ptr1, true);
        },
        __wbg_view_21f1d4a4f175dfa9: function(arg0) {
            const ret = getObject(arg0).view;
            return isLikeNone(ret) ? 0 : addHeapObject(ret);
        },
        __wbg_warn_b1370d804fa3e259: function(arg0) {
            console.warn(getObject(arg0));
        },
        __wbindgen_cast_0000000000000001: function(arg0, arg1) {
            // Cast intrinsic for `Closure(Closure { owned: true, function: Function { arguments: [Externref], shim_idx: 52, ret: Result(Unit), inner_ret: Some(Result(Unit)) }, mutable: true }) -> Externref`.
            const ret = makeMutClosure(arg0, arg1, __wasm_bindgen_func_elem_804);
            return addHeapObject(ret);
        },
        __wbindgen_cast_0000000000000002: function(arg0, arg1) {
            // Cast intrinsic for `Closure(Closure { owned: true, function: Function { arguments: [NamedExternref("Event")], shim_idx: 9, ret: Unit, inner_ret: Some(Unit) }, mutable: true }) -> Externref`.
            const ret = makeMutClosure(arg0, arg1, __wasm_bindgen_func_elem_400);
            return addHeapObject(ret);
        },
        __wbindgen_cast_0000000000000003: function(arg0, arg1) {
            // Cast intrinsic for `Closure(Closure { owned: true, function: Function { arguments: [NamedExternref("FocusEvent")], shim_idx: 9, ret: Unit, inner_ret: Some(Unit) }, mutable: true }) -> Externref`.
            const ret = makeMutClosure(arg0, arg1, __wasm_bindgen_func_elem_400_2);
            return addHeapObject(ret);
        },
        __wbindgen_cast_0000000000000004: function(arg0, arg1) {
            // Cast intrinsic for `Closure(Closure { owned: true, function: Function { arguments: [NamedExternref("MouseEvent")], shim_idx: 9, ret: Unit, inner_ret: Some(Unit) }, mutable: true }) -> Externref`.
            const ret = makeMutClosure(arg0, arg1, __wasm_bindgen_func_elem_400_3);
            return addHeapObject(ret);
        },
        __wbindgen_cast_0000000000000005: function(arg0, arg1) {
            // Cast intrinsic for `Closure(Closure { owned: true, function: Function { arguments: [], shim_idx: 20, ret: Unit, inner_ret: Some(Unit) }, mutable: true }) -> Externref`.
            const ret = makeMutClosure(arg0, arg1, __wasm_bindgen_func_elem_791);
            return addHeapObject(ret);
        },
        __wbindgen_cast_0000000000000006: function(arg0, arg1) {
            var v0 = getCachedStringFromWasm0(arg0, arg1);
            // Cast intrinsic for `Ref(CachedString) -> Externref`.
            const ret = v0;
            return addHeapObject(ret);
        },
        __wbindgen_object_clone_ref: function(arg0) {
            const ret = getObject(arg0);
            return addHeapObject(ret);
        },
        __wbindgen_object_drop_ref: function(arg0) {
            takeObject(arg0);
        },
    };
    return {
        __proto__: null,
        "./menu_bg.js": import0,
    };
}

function __wasm_bindgen_func_elem_791(arg0, arg1) {
    wasm.__wasm_bindgen_func_elem_791(arg0, arg1);
}

function __wasm_bindgen_func_elem_400(arg0, arg1, arg2) {
    wasm.__wasm_bindgen_func_elem_400(arg0, arg1, addHeapObject(arg2));
}

function __wasm_bindgen_func_elem_400_2(arg0, arg1, arg2) {
    wasm.__wasm_bindgen_func_elem_400_2(arg0, arg1, addHeapObject(arg2));
}

function __wasm_bindgen_func_elem_400_3(arg0, arg1, arg2) {
    wasm.__wasm_bindgen_func_elem_400_3(arg0, arg1, addHeapObject(arg2));
}

function __wasm_bindgen_func_elem_804(arg0, arg1, arg2) {
    try {
        const retptr = wasm.__wbindgen_add_to_stack_pointer(-16);
        wasm.__wasm_bindgen_func_elem_804(retptr, arg0, arg1, addHeapObject(arg2));
        var r0 = getDataViewMemory0().getInt32(retptr + 4 * 0, true);
        var r1 = getDataViewMemory0().getInt32(retptr + 4 * 1, true);
        if (r1) {
            throw takeObject(r0);
        }
    } finally {
        wasm.__wbindgen_add_to_stack_pointer(16);
    }
}

function __wasm_bindgen_func_elem_871(arg0, arg1, arg2, arg3) {
    wasm.__wasm_bindgen_func_elem_871(arg0, arg1, addHeapObject(arg2), addHeapObject(arg3));
}


const __wbindgen_enum_ReadableStreamType = ["bytes"];
const IntoUnderlyingByteSourceFinalization = (typeof FinalizationRegistry === 'undefined')
    ? { register: () => {}, unregister: () => {} }
    : new FinalizationRegistry(ptr => wasm.__wbg_intounderlyingbytesource_free(ptr, 1));
const IntoUnderlyingSinkFinalization = (typeof FinalizationRegistry === 'undefined')
    ? { register: () => {}, unregister: () => {} }
    : new FinalizationRegistry(ptr => wasm.__wbg_intounderlyingsink_free(ptr, 1));
const IntoUnderlyingSourceFinalization = (typeof FinalizationRegistry === 'undefined')
    ? { register: () => {}, unregister: () => {} }
    : new FinalizationRegistry(ptr => wasm.__wbg_intounderlyingsource_free(ptr, 1));

function addHeapObject(obj) {
    if (heap_next === heap.length) heap.push(heap.length + 1);
    const idx = heap_next;
    heap_next = heap[idx];

    heap[idx] = obj;
    return idx;
}

const CLOSURE_DTORS = (typeof FinalizationRegistry === 'undefined')
    ? { register: () => {}, unregister: () => {} }
    : new FinalizationRegistry(state => wasm.__wbindgen_export4(state.a, state.b));

function debugString(val) {
    // primitive types
    const type = typeof val;
    if (type == 'number' || type == 'boolean' || val == null) {
        return  `${val}`;
    }
    if (type == 'string') {
        return `"${val}"`;
    }
    if (type == 'symbol') {
        const description = val.description;
        if (description == null) {
            return 'Symbol';
        } else {
            return `Symbol(${description})`;
        }
    }
    if (type == 'function') {
        const name = val.name;
        if (typeof name == 'string' && name.length > 0) {
            return `Function(${name})`;
        } else {
            return 'Function';
        }
    }
    // objects
    if (Array.isArray(val)) {
        const length = val.length;
        let debug = '[';
        if (length > 0) {
            debug += debugString(val[0]);
        }
        for(let i = 1; i < length; i++) {
            debug += ', ' + debugString(val[i]);
        }
        debug += ']';
        return debug;
    }
    // Test for built-in
    const builtInMatches = /\[object ([^\]]+)\]/.exec(toString.call(val));
    let className;
    if (builtInMatches && builtInMatches.length > 1) {
        className = builtInMatches[1];
    } else {
        // Failed to match the standard '[object ClassName]'
        return toString.call(val);
    }
    if (className == 'Object') {
        // we're a user defined class or Object
        // JSON.stringify avoids problems with cycles, and is generally much
        // easier than looping through ownProperties of `val`.
        try {
            return 'Object(' + JSON.stringify(val) + ')';
        } catch (_) {
            return 'Object';
        }
    }
    // errors
    if (val instanceof Error) {
        return `${val.name}: ${val.message}\n${val.stack}`;
    }
    // TODO we could test for more things here, like `Set`s and `Map`s.
    return className;
}

function dropObject(idx) {
    if (idx < 1028) return;
    heap[idx] = heap_next;
    heap_next = idx;
}

function getArrayU8FromWasm0(ptr, len) {
    ptr = ptr >>> 0;
    return getUint8ArrayMemory0().subarray(ptr / 1, ptr / 1 + len);
}

function getCachedStringFromWasm0(ptr, len) {
    if (ptr === 0) {
        return getObject(len);
    } else {
        return getStringFromWasm0(ptr, len);
    }
}

let cachedDataViewMemory0 = null;
function getDataViewMemory0() {
    if (cachedDataViewMemory0 === null || cachedDataViewMemory0.buffer.detached === true || (cachedDataViewMemory0.buffer.detached === undefined && cachedDataViewMemory0.buffer !== wasm.memory.buffer)) {
        cachedDataViewMemory0 = new DataView(wasm.memory.buffer);
    }
    return cachedDataViewMemory0;
}

function getStringFromWasm0(ptr, len) {
    return decodeText(ptr >>> 0, len);
}

let cachedUint8ArrayMemory0 = null;
function getUint8ArrayMemory0() {
    if (cachedUint8ArrayMemory0 === null || cachedUint8ArrayMemory0.byteLength === 0) {
        cachedUint8ArrayMemory0 = new Uint8Array(wasm.memory.buffer);
    }
    return cachedUint8ArrayMemory0;
}

function getObject(idx) { return heap[idx]; }

function handleError(f, args) {
    try {
        return f.apply(this, args);
    } catch (e) {
        wasm.__wbindgen_export3(addHeapObject(e));
    }
}

let heap = new Array(1024).fill(undefined);
heap.push(undefined, null, true, false);

let heap_next = heap.length;

function isLikeNone(x) {
    return x === undefined || x === null;
}

function makeMutClosure(arg0, arg1, f) {
    const state = { a: arg0, b: arg1, cnt: 1 };
    const real = (...args) => {

        // First up with a closure we increment the internal reference
        // count. This ensures that the Rust closure environment won't
        // be deallocated while we're invoking it.
        state.cnt++;
        const a = state.a;
        state.a = 0;
        try {
            return f(a, state.b, ...args);
        } finally {
            state.a = a;
            real._wbg_cb_unref();
        }
    };
    real._wbg_cb_unref = () => {
        if (--state.cnt === 0) {
            wasm.__wbindgen_export4(state.a, state.b);
            state.a = 0;
            CLOSURE_DTORS.unregister(state);
        }
    };
    CLOSURE_DTORS.register(real, state, state);
    return real;
}

function passStringToWasm0(arg, malloc, realloc) {
    if (realloc === undefined) {
        const buf = cachedTextEncoder.encode(arg);
        const ptr = malloc(buf.length, 1) >>> 0;
        getUint8ArrayMemory0().subarray(ptr, ptr + buf.length).set(buf);
        WASM_VECTOR_LEN = buf.length;
        return ptr;
    }

    let len = arg.length;
    let ptr = malloc(len, 1) >>> 0;

    const mem = getUint8ArrayMemory0();

    let offset = 0;

    for (; offset < len; offset++) {
        const code = arg.charCodeAt(offset);
        if (code > 0x7F) break;
        mem[ptr + offset] = code;
    }
    if (offset !== len) {
        if (offset !== 0) {
            arg = arg.slice(offset);
        }
        ptr = realloc(ptr, len, len = offset + arg.length * 3, 1) >>> 0;
        const view = getUint8ArrayMemory0().subarray(ptr + offset, ptr + len);
        const ret = cachedTextEncoder.encodeInto(arg, view);

        offset += ret.written;
        ptr = realloc(ptr, len, offset, 1) >>> 0;
    }

    WASM_VECTOR_LEN = offset;
    return ptr;
}

function takeObject(idx) {
    const ret = getObject(idx);
    dropObject(idx);
    return ret;
}

let cachedTextDecoder = new TextDecoder('utf-8', { ignoreBOM: true, fatal: true });
cachedTextDecoder.decode();
const MAX_SAFARI_DECODE_BYTES = 2146435072;
let numBytesDecoded = 0;
function decodeText(ptr, len) {
    numBytesDecoded += len;
    if (numBytesDecoded >= MAX_SAFARI_DECODE_BYTES) {
        cachedTextDecoder = new TextDecoder('utf-8', { ignoreBOM: true, fatal: true });
        cachedTextDecoder.decode();
        numBytesDecoded = len;
    }
    return cachedTextDecoder.decode(getUint8ArrayMemory0().subarray(ptr, ptr + len));
}

const cachedTextEncoder = new TextEncoder();

if (!('encodeInto' in cachedTextEncoder)) {
    cachedTextEncoder.encodeInto = function (arg, view) {
        const buf = cachedTextEncoder.encode(arg);
        view.set(buf);
        return {
            read: arg.length,
            written: buf.length
        };
    };
}

let WASM_VECTOR_LEN = 0;

let wasmModule, wasmInstance, wasm;
function __wbg_finalize_init(instance, module) {
    wasmInstance = instance;
    wasm = instance.exports;
    wasmModule = module;
    cachedDataViewMemory0 = null;
    cachedUint8ArrayMemory0 = null;
    wasm.__wbindgen_start();
    return wasm;
}

async function __wbg_load(module, imports) {
    if (typeof Response === 'function' && module instanceof Response) {
        if (typeof WebAssembly.instantiateStreaming === 'function') {
            try {
                return await WebAssembly.instantiateStreaming(module, imports);
            } catch (e) {
                const validResponse = module.ok && expectedResponseType(module.type);

                if (validResponse && module.headers.get('Content-Type') !== 'application/wasm') {
                    console.warn("`WebAssembly.instantiateStreaming` failed because your server does not serve Wasm with `application/wasm` MIME type. Falling back to `WebAssembly.instantiate` which is slower. Original error:\n", e);

                } else { throw e; }
            }
        }

        const bytes = await module.arrayBuffer();
        return await WebAssembly.instantiate(bytes, imports);
    } else {
        const instance = await WebAssembly.instantiate(module, imports);

        if (instance instanceof WebAssembly.Instance) {
            return { instance, module };
        } else {
            return instance;
        }
    }

    function expectedResponseType(type) {
        switch (type) {
            case 'basic': case 'cors': case 'default': return true;
        }
        return false;
    }
}

function initSync(module) {
    if (wasm !== undefined) return wasm;


    if (module !== undefined) {
        if (Object.getPrototypeOf(module) === Object.prototype) {
            ({module} = module)
        } else {
            console.warn('using deprecated parameters for `initSync()`; pass a single object instead')
        }
    }

    const imports = __wbg_get_imports();
    if (!(module instanceof WebAssembly.Module)) {
        module = new WebAssembly.Module(module);
    }
    const instance = new WebAssembly.Instance(module, imports);
    return __wbg_finalize_init(instance, module);
}

async function __wbg_init(module_or_path) {
    if (wasm !== undefined) return wasm;


    if (module_or_path !== undefined) {
        if (Object.getPrototypeOf(module_or_path) === Object.prototype) {
            ({module_or_path} = module_or_path)
        } else {
            console.warn('using deprecated parameters for the initialization function; pass a single object instead')
        }
    }

    if (module_or_path === undefined) {
        module_or_path = new URL('menu_bg.wasm', import.meta.url);
    }
    const imports = __wbg_get_imports();

    if (typeof module_or_path === 'string' || (typeof Request === 'function' && module_or_path instanceof Request) || (typeof URL === 'function' && module_or_path instanceof URL)) {
        module_or_path = fetch(module_or_path);
    }

    const { instance, module } = await __wbg_load(await module_or_path, imports);

    return __wbg_finalize_init(instance, module);
}

export { initSync, __wbg_init as default };

// Keep every menu artifact on the same deployment version as the module URL.
const menuAssetVersion = new URL(import.meta.url).search;
const menuAssetUrl = (name) => {
  const url = new URL(name, import.meta.url);
  url.search = menuAssetVersion;
  return url;
};

// Load the navigation stylesheet and auto-start.
if (typeof document !== "undefined" && !document.getElementById("mt-header-styles")) {
  const stylesheet = document.createElement("link");
  stylesheet.id = "mt-header-styles";
  stylesheet.rel = "stylesheet";
  stylesheet.href = menuAssetUrl("menu.css").href;
  document.head.appendChild(stylesheet);
}
__wbg_init({ module_or_path: menuAssetUrl("menu_bg.wasm") }).then(enhanceMenu).catch((error) => {
  console.error("Failed to initialize the MonkeyTactics navigation.", error);
});

const menuArtwork = "<svg width=\"0\" height=\"0\" aria-hidden=\"true\" style=\"position:absolute\" xmlns=\"http://www.w3.org/2000/svg\">\r\n<defs>\r\n<symbol id=\"mt-face\" viewBox=\"106 45 268 246\" stroke-linecap=\"round\" fill=\"none\">\r\n\r\n      <g fill=\"#43dd80\" stroke=\"#0b3040\" stroke-width=\"5\">\r\n        <circle cx=\"151\" cy=\"173\" r=\"36\"/><circle cx=\"329\" cy=\"173\" r=\"36\"/>\r\n      </g>\r\n      <path d=\"M157 191a19 19 0 1 1 0-36m166 36a19 19 0 1 0 0-36\" stroke=\"#137e60\" stroke-width=\"12\"/>\r\n      <path d=\"M151 167Q151 103 211 88Q207 75 192 72Q223 65 241 81Q254 59 279 65L265 84Q331 99 329 171C329 237 292 277 240 277S151 236 151 167\" fill=\"#43dd80\" stroke=\"#0b3040\" stroke-width=\"5\"/>\r\n      <path d=\"M177 130Q197 107 238 116\" stroke=\"#abff91\" stroke-width=\"6\" opacity=\".6\"/>\r\n      <path d=\"M240 146C190 96 151 163 189 201C167 233 205 265 240 265S313 233 291 201C329 163 290 96 240 146\" fill=\"#ffedb5\"/>\r\n      <g stroke=\"#115844\" stroke-width=\"6\"><path d=\"M192 158q12-11 25-4m46 0q13-7 25 4\"/></g>\r\n      <g class=\"mt-eyes\">\r\n        <g class=\"mt-glance\">\r\n          <g fill=\"#112b36\"><ellipse cx=\"209\" cy=\"180\" rx=\"12\" ry=\"16\"/><ellipse cx=\"271\" cy=\"180\" rx=\"12\" ry=\"16\"/></g>\r\n          <g fill=\"white\"><circle cx=\"205\" cy=\"174\" r=\"4.5\"/><circle cx=\"267\" cy=\"174\" r=\"4.5\"/></g>\r\n        </g>\r\n      </g>\r\n      <path d=\"M232 201l3 2m10 0 3-2\" stroke=\"#24503b\" stroke-width=\"6\"/>\r\n      <path class=\"mt-smile\" d=\"M215 221Q240 246 265 221\" stroke=\"#193949\" stroke-width=\"6\"/>\r\n      <path d=\"M192 207l7 1m82 0 7-1\" stroke=\"#fb9778\" stroke-width=\"8\" opacity=\".6\"/>\r\n    \r\n</symbol>\r\n<symbol id=\"mt-apps\" viewBox=\"0 0 64 64\"><rect x=\"5\" y=\"5\" width=\"24\" height=\"24\" rx=\"7\" fill=\"#66e9d0\"/><rect x=\"35\" y=\"5\" width=\"24\" height=\"24\" rx=\"7\" fill=\"#ffc865\"/><rect x=\"5\" y=\"35\" width=\"24\" height=\"24\" rx=\"7\" fill=\"#86bcff\"/><rect x=\"35\" y=\"35\" width=\"24\" height=\"24\" rx=\"7\" fill=\"#c4afff\"/></symbol>\r\n<symbol id=\"mt-batch\" viewBox=\"0 0 64 64\"><path d=\"M4 42l28 15 28-15\" fill=\"none\" stroke=\"#88baff\" stroke-width=\"7\"/><path d=\"M4 30l28 15 28-15\" fill=\"none\" stroke=\"#4bdac0\" stroke-width=\"7\"/><path d=\"M4 18L32 3l28 15-28 15z\" fill=\"#fccc71\"/></symbol>\r\n<symbol id=\"mt-guide\" viewBox=\"0 0 64 64\"><path d=\"M4 10q16-4 28 6 12-10 28-6v42q-16-4-28 6-12-10-28-6z\" fill=\"#76e7ce\"/><path d=\"M32 17v39\" stroke=\"#087984\" stroke-width=\"4\"/></symbol>\r\n<symbol id=\"mt-finance\" viewBox=\"0 0 64 64\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><g transform=\"rotate(-9 32 32)\"><rect x=\"6\" y=\"15\" width=\"46\" height=\"35\" rx=\"7\" fill=\"#78adc9\"/><path d=\"M12 23L42 5l8 16\" fill=\"#59e5c5\"/><rect x=\"6\" y=\"20\" width=\"50\" height=\"34\" rx=\"7\" fill=\"#26729b\"/><path d=\"M9 26h43\" stroke=\"#a1dffa\" stroke-width=\"3\"/><rect x=\"36\" y=\"31\" width=\"23\" height=\"14\" rx=\"5\" fill=\"#67f1d4\"/><circle cx=\"43\" cy=\"38\" r=\"3\" fill=\"#164159\"/></g><use href=\"#h-coin\" x=\"36\" y=\"1\" width=\"26\" height=\"26\"/></symbol>\r\n<symbol id=\"mt-health\" viewBox=\"0 0 64 64\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M32 56C-20 24 15 -6 32 15C49 -6 84 24 32 56\" fill=\"#ee6070\"/><path d=\"M32 51C-16 19 16 -4 32 16C48 -4 80 19 32 51\" fill=\"#ff8986\"/><path d=\"M4 32h17l6-12 8 22 6-14 3 4h16\" stroke=\"#fff5d3\" stroke-width=\"4\"/></symbol>\r\n<symbol id=\"mt-construction\" viewBox=\"0 0 64 64\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><g transform=\"rotate(-10 32 32)\"><rect x=\"6\" y=\"6\" width=\"44\" height=\"49\" rx=\"4\" fill=\"#3892c9\"/><path d=\"M12 12h31v35H12zM12 28h31M24 28V12M30 47V28\" stroke=\"#b2e8fc\" stroke-width=\"2\"/></g><use href=\"#h-hat\" x=\"14\" y=\"15\" width=\"51\" height=\"51\"/></symbol>\r\n<symbol id=\"mt-words\" viewBox=\"0 0 64 64\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><g transform=\"rotate(-14 22 30)\"><rect x=\"4\" y=\"8\" width=\"36\" height=\"40\" rx=\"6\" fill=\"#32948d\"/><rect x=\"4\" y=\"5\" width=\"36\" height=\"39\" rx=\"6\" fill=\"#75efd1\"/><text x=\"12\" y=\"35\" font-size=\"27\" fill=\"#12324b\">A</text></g><g transform=\"rotate(10 43 37)\"><rect x=\"26\" y=\"21\" width=\"34\" height=\"38\" rx=\"6\" fill=\"#cb823c\"/><rect x=\"26\" y=\"18\" width=\"34\" height=\"38\" rx=\"6\" fill=\"#ffda83\"/><text x=\"33\" y=\"47\" font-size=\"26\" fill=\"#443023\">Z</text></g></symbol>\r\n<symbol id=\"mt-productivity\" viewBox=\"0 0 64 64\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x=\"8\" y=\"7\" width=\"43\" height=\"53\" rx=\"6\" fill=\"#72a2ce\"/><rect x=\"10\" y=\"7\" width=\"39\" height=\"49\" rx=\"5\" fill=\"#e3f3ff\"/><rect x=\"19\" y=\"2\" width=\"21\" height=\"10\" rx=\"4\" fill=\"#4ddfc4\"/><path d=\"M17 23l4 4 6-8m-10 19 4 4 6-8\" stroke=\"#128e92\" stroke-width=\"3\"/><path d=\"M32 24h10M32 39h8\" stroke=\"#84afd6\" stroke-width=\"3\"/><path d=\"M36 56l2-10L55 20l8 6-17 26Z\" fill=\"#ffbf4b\"/><path d=\"M36 56l2-10 8 6\" fill=\"#334d6f\"/></symbol>\r\n<symbol id=\"mt-utilities\" viewBox=\"0 0 64 64\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x=\"7\" y=\"15\" width=\"50\" height=\"40\" rx=\"7\" fill=\"#e08a30\"/><path d=\"M22 16v-6h20v6\" stroke=\"#89c5f0\" stroke-width=\"6\"/><rect x=\"5\" y=\"16\" width=\"54\" height=\"21\" rx=\"6\" fill=\"#ffcb63\"/><path d=\"M7 36h50\" stroke=\"#633d2b\" stroke-width=\"3\"/><rect x=\"26\" y=\"29\" width=\"12\" height=\"14\" rx=\"3\" fill=\"#e7f5ff\"/><path d=\"M30 35h4\" stroke=\"#38526b\" stroke-width=\"3\"/></symbol>\r\n<symbol id=\"mt-qr\" viewBox=\"0 0 64 64\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x=\"6\" y=\"6\" width=\"52\" height=\"52\" rx=\"7\" fill=\"#e5f8ff\"/><path d=\"M14 14h12v12H14zM38 14h12v12H38zM14 38h12v12H14zM35 36h7v7h8v8m-14-4v4M32 14v7m0 8v3H16\" stroke=\"#143457\" stroke-width=\"4\"/><path d=\"M2 33h60\" stroke=\"#2adec0\" stroke-width=\"4\"/></symbol>\r\n<symbol id=\"mt-labs\" viewBox=\"0 0 64 64\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M24 7v17L8 50q-5 8 5 8h38q10 0 5-8L40 24V7\" stroke=\"#d6edff\" stroke-width=\"5\"/><path d=\"M21 35q5-5 11 0t11 0l11 18q1 3-3 3H13q-4 0-3-3Z\" fill=\"#a588ff\"/><path d=\"M20 6h24\" stroke=\"#6be8d6\" stroke-width=\"6\"/><circle cx=\"34\" cy=\"24\" r=\"4\" fill=\"#ffd16c\"/><circle cx=\"26\" cy=\"44\" r=\"4\" fill=\"#e2dcff\"/><circle cx=\"40\" cy=\"49\" r=\"3\" fill=\"#74eed6\"/></symbol>\r\n<symbol id=\"mt-password\" viewBox=\"0 0 64 64\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M32 3Q44 12 57 12Q59 49 32 61Q5 49 7 12Q20 12 32 3\" fill=\"#279aa4\"/><path d=\"M32 9Q42 16 51 17Q51 44 32 54Q13 44 13 17Q22 16 32 9\" fill=\"#65f6d6\"/><path d=\"M32 9v45Q13 44 13 17Q22 16 32 9\" fill=\"#39cab1\"/><path d=\"M21 31l8 8 15-17\" stroke=\"#133654\" stroke-width=\"6\"/></symbol>\r\n<symbol id=\"mt-house\" viewBox=\"0 0 64 64\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M11 29L32 9l21 20v27H11\" fill=\"#d2eaff\"/><path d=\"M8 29L32 8l24 21\" stroke=\"#4ae2c5\" stroke-width=\"7\"/><rect x=\"19\" y=\"34\" width=\"13\" height=\"22\" rx=\"2\" fill=\"#25678b\"/><use href=\"#h-coin\" x=\"34\" y=\"34\" width=\"29\" height=\"29\"/></symbol>\r\n<symbol id=\"mt-chart\" viewBox=\"0 0 64 64\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x=\"6\" y=\"40\" width=\"10\" height=\"18\" rx=\"2\" fill=\"#568acf\"/><rect x=\"20\" y=\"30\" width=\"10\" height=\"28\" rx=\"2\" fill=\"#26b9b5\"/><rect x=\"34\" y=\"33\" width=\"10\" height=\"25\" rx=\"2\" fill=\"#63ecd6\"/><rect x=\"48\" y=\"21\" width=\"10\" height=\"37\" rx=\"2\" fill=\"#ffce69\"/><path d=\"M6 31l18-14 13 6L55 6H43m12 0v10\" stroke=\"#d2f5ff\" stroke-width=\"4\"/></symbol>\r\n<symbol id=\"mt-clock\" viewBox=\"0 0 64 64\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx=\"32\" cy=\"32\" r=\"28\" fill=\"#319aaa\"/><circle cx=\"32\" cy=\"32\" r=\"23\" fill=\"#e1f4fc\"/><path d=\"M32 14v18l12 8\" stroke=\"#12345a\" stroke-width=\"5\"/><circle cx=\"32\" cy=\"32\" r=\"4\" fill=\"#ffc047\"/></symbol>\r\n<symbol id=\"mt-calculator\" viewBox=\"0 0 64 64\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><g transform=\"rotate(-9 32 32)\"><rect x=\"9\" y=\"4\" width=\"46\" height=\"57\" rx=\"8\" fill=\"#3783ac\"/><rect x=\"10\" y=\"2\" width=\"44\" height=\"55\" rx=\"7\" fill=\"#9dcbf5\"/><rect x=\"16\" y=\"9\" width=\"32\" height=\"12\" rx=\"2\" fill=\"#154262\"/><path d=\"M34 15h9\" stroke=\"#70f9db\" stroke-width=\"3\"/><path d=\"M20 30h1m10 0h1m10 0h1M20 39h1m10 0h1M20 48h1m10 0h1\" stroke=\"#255375\" stroke-width=\"6\"/><rect x=\"39\" y=\"36\" width=\"8\" height=\"15\" rx=\"3\" fill=\"#ee9a35\"/></g></symbol>\r\n<symbol id=\"mt-knight\" viewBox=\"0 0 64 64\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M17 48Q16 37 34 26L16 35L7 28L22 9L23 3L32 8Q59 9 49 48Z\" fill=\"#ffda87\"/><path d=\"M31 8Q58 9 49 48H39Q52 21 31 8\" fill=\"#d99836\"/><circle cx=\"24\" cy=\"18\" r=\"2.4\" fill=\"#533917\"/><path d=\"M15 48h36M11 56h44\" stroke=\"#ffc34d\" stroke-width=\"6\"/></symbol>\r\n<symbol id=\"mt-convert\" viewBox=\"0 0 64 64\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M6 21h50L44 9\" stroke=\"#71eed3\" stroke-width=\"7\"/><path d=\"M58 43H8l12 12\" stroke=\"#ffce6c\" stroke-width=\"7\"/></symbol>\r\n<symbol id=\"mt-tiles\" viewBox=\"0 0 64 64\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x=\"4\" y=\"5\" width=\"26\" height=\"26\" rx=\"5\" fill=\"#58daa1\"/><rect x=\"34\" y=\"5\" width=\"26\" height=\"26\" rx=\"5\" fill=\"#ffcf62\"/><rect x=\"4\" y=\"35\" width=\"26\" height=\"25\" rx=\"5\" fill=\"#86a5cd\"/><rect x=\"34\" y=\"35\" width=\"26\" height=\"25\" rx=\"5\" fill=\"#58daa1\"/><path d=\"M41 47l5 5 8-10\" stroke=\"#123655\" stroke-width=\"4\"/></symbol>\r\n</defs></svg>";
// Rust owns the directory, search ranking and saved state. This adapter manages
// browser-specific interactions with the native modal, pointer and keyboard.
function enhanceMenu() {
  const root = document.querySelector("#mt-header");
  const dialog = root?.querySelector("#mt-mobile-drawer");
  if (!dialog) return;
  const trigger = root.querySelector(".mt-hamburger");
  const close = dialog.querySelector(".mt-drawer-heading button");
  const slot = dialog.querySelector(".mt-slot");
  const box = document.querySelector(".mt-search");
  const input = box.querySelector("input");
  const originalPlaceholder = () => box.closest("#home-search") ? "What would you like to do?" : "Search tools, apps and guides";
  const mobile = matchMedia("(max-width: 819px)");
  const favoritesKey = "monkeytactics.menu-favorites";
  const refresh = () => window.dispatchEvent(new Event("mt-refresh"));
  const pins = () => {
    try { return JSON.parse(localStorage.getItem(favoritesKey))?.tool_ids || []; }
    catch { return []; }
  };
  const message = dialog.querySelector(".mt-message");
  let timer;
  function notify(text, smile = false) {
    clearTimeout(timer);
    message.textContent = text;
    dialog.classList.toggle("mt-happy", smile);
    timer = setTimeout(() => {
      message.textContent = "";
      dialog.classList.remove("mt-happy");
    }, 2300);
  }

  root.insertAdjacentHTML("afterbegin", menuArtwork);
  function graphic(name) {
    const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
    svg.classList.add("mt-graphic");
    svg.setAttribute("aria-hidden", "true");
    const use = document.createElementNS(svg.namespaceURI, "use");
    use.setAttribute("href", "#mt-" + name);
    svg.append(use);
    return svg;
  }
  for (const holder of root.querySelectorAll(".mt-brand-logo,.mt-peek")) {
    const svg = graphic("face");
    const face = root.querySelector("#mt-face");
    svg.setAttribute("viewBox", face.getAttribute("viewBox"));
    svg.setAttribute("fill", "none");
    svg.setAttribute("stroke-linecap", "round");
    svg.replaceChildren(...Array.from(face.children, child => child.cloneNode(true)));
    holder.append(svg);
  }
  const logos = {snip:"snipsecure.png", dupe:"dupeharbor.png", commander:"monkey-commander.svg"};
  function icon(name) {
    if (!Object.hasOwn(logos, name)) return graphic(name);
    const image = new Image(32, 32);
    image.alt = "";
    image.className = "mt-graphic";
    image.src = "/assets/images/" + logos[name];
    return image;
  }
  const lifetimeDays = 30;
  const releases = {
    "crossword-solver": ["Updated", "2026-12-23"],
    "loan-mortgage-calculator": ["Updated", "2026-12-23"],
    "calorie-calculator": ["Updated", "2026-12-23"],
    "password-generator": ["Updated", "2026-12-21"],
    "commander": ["New", "2026-12-09"]
  };
  function badge(link, id) {
    if (!Object.hasOwn(releases, id)) return;
    const [label, date] = releases[id];
    const age = (Date.now() - Date.parse(date)) / 86400000;
    if (age < 0 || age >= lifetimeDays) return;
    const pill = document.createElement("span");
    pill.className = "mt-badge";
    pill.textContent = label;
    link.append(pill);
  }

  // Both surfaces use the same release calendar and expiry.
  for (const item of document.querySelectorAll("#toolsDirectory [data-release]")) {
    badge(item, item.dataset.release);
  }
  window.dispatchEvent(new Event("mt-badges-ready"));
  const directory = new Map();
  const groups = dialog.querySelector(".mt-groups");
  function decorate() {
    for (const item of dialog.querySelectorAll("[data-icon]:not(.mt-decorated)")) {
      item.classList.add("mt-decorated");
      item.prepend(icon(item.dataset.icon));
      if (item.matches("a")) badge(item.querySelector("strong"), item.dataset.icon);
    }
    for (const row of groups.querySelectorAll(".mt-tool-row:not([data-ready])")) {
      row.dataset.ready = "1";
      const summary = row.closest("details").querySelector("summary");
      const link = row.querySelector("a");
      directory.set(row.dataset.tool, {icon:summary.dataset.icon, label:Array.from(summary.childNodes).find(node => node.nodeType === Node.TEXT_NODE)?.textContent || "Tool"});
      if (link.pathname === location.pathname.replace(/\.html$/, "") && summary.dataset.icon !== "batch") {
        row.closest("details").open = true;
        link.setAttribute("aria-current", "page");
      }
      badge(link, row.dataset.tool);
    }
    for (const row of dialog.querySelectorAll(".mt-favorites-list .mt-tool-row:not([draggable])")) {
      row.draggable = true;
      const name = row.querySelector("a").textContent;
      const handle = document.createElement("button");
      handle.className = "mt-grip";
      handle.type = "button";
      handle.title = "Move " + name + " with arrow keys, drag, or tap to move up";
      handle.setAttribute("aria-label", handle.title);
      handle.textContent = "⠿";
      row.prepend(handle);
    }
  }
  new MutationObserver(decorate).observe(dialog, {childList:true, subtree:true});
  decorate();

  function highlight(span, term) {
    const label = span.textContent;
    const start = label.toLowerCase().indexOf(term);
    if (!term || start < 0) {
      if (span.children.length) span.textContent = label;
      return;
    }
    const mark = document.createElement("mark");
    mark.textContent = label.slice(start, start + term.length);
    span.replaceChildren(label.slice(0,start), mark, label.slice(start + term.length));
  }
  function renderOptions() {
    const query = input.value.trim().toLowerCase();
    if (query) message.textContent = "";
    for (const option of box.querySelectorAll('[role="option"]')) {
      if (option.dataset.query === query) continue;
      option.dataset.query = query;
      const id = option.id.slice("mt-search-option-".length);
      const group = directory.get(id);
      const caption = option.querySelector("small");
      if (group && caption.textContent === "Tool") caption.textContent = group.label;
      if (!option.querySelector(".mt-graphic")) {
        option.prepend(icon(group?.icon || (id.startsWith("app-") ? id.slice(4) : "guide")));
      }
      highlight(option.querySelector("span"), query);
    }
    const active = box.querySelector(".active");
    if (active) {
      const list = active.parentElement;
      const offset = active.getBoundingClientRect().top - list.getBoundingClientRect().top;
      if (offset < 0) list.scrollTop += offset;
      else if (offset + active.offsetHeight > list.clientHeight) list.scrollTop += offset + active.offsetHeight - list.clientHeight;
    }
  }
  new MutationObserver(renderOptions).observe(box, {childList:true,subtree:true});
  input.addEventListener("input", () => queueMicrotask(renderOptions));
  box.querySelector("kbd").textContent = /Mac|iPhone|iPad/.test(navigator.platform) ? "⌘ K" : "Ctrl K";

  let savedScroll = 0;
  let anchor;
  let returnFocus;
  let command = false;
  function syncModal() {
    if (trigger.getAttribute("aria-expanded") === "true" && !dialog.open) {
      message.textContent = "";
      refresh();
      returnFocus = document.activeElement;
      anchor = document.createComment("search");
      box.before(anchor);
      slot.append(box);
      input.placeholder = originalPlaceholder();
      dialog.showModal();
      dialog.scrollTop = command ? 0 : savedScroll;
      (command ? input : close).focus({preventScroll:true});
      if (command) input.select();
      command = false;
    } else if (trigger.getAttribute("aria-expanded") === "false" && dialog.open) {
      savedScroll = dialog.scrollTop;
      input.value = "";
      input.dispatchEvent(new Event("input", {bubbles:true}));
      anchor.replaceWith(box);
      input.placeholder = originalPlaceholder();
      message.textContent = "";
      dialog.close();
      (returnFocus?.isConnected && returnFocus !== document.body ? returnFocus : trigger).focus({preventScroll:true});
    }
  }
  new MutationObserver(syncModal).observe(trigger, {attributes:true,attributeFilter:["aria-expanded"]});
  dialog.addEventListener("cancel", event => { event.preventDefault(); close.click(); });
  dialog.addEventListener("click", event => {
    if (event.target === dialog) {
      const b = dialog.getBoundingClientRect();
      if (event.clientX < b.left || event.clientX > b.right || event.clientY < b.top || event.clientY > b.bottom) close.click();
    }
    if (event.target.closest("a")) setTimeout(() => close.click(), 0);
  });
  document.addEventListener("keydown", event => {
    if ((event.ctrlKey || event.metaKey) && !event.altKey && event.key.toLowerCase() === "k" && root.getClientRects().length) {
      event.preventDefault();
      if (dialog.open) { input.focus(); input.select(); }
      else { command = true; trigger.click(); }
    }
    if (!dialog.open || event.key !== "Tab") return;
    const targets = [...dialog.querySelectorAll("button:not([disabled]),input,summary,a[href]:not([tabindex='-1'])")]
      .filter(el => el.getClientRects().length);
    const first = targets[0], last = targets.at(-1);
    if (event.shiftKey && event.target === first || !event.shiftKey && event.target === last) {
      event.preventDefault();
      (event.shiftKey ? last : first).focus();
    }
  });
  let touch;
  dialog.addEventListener("touchstart", event => {
    touch = mobile.matches && event.touches.length === 1 && !event.target.closest("input,.mt-grip") ? event.touches[0] : null;
  }, {passive:true});
  dialog.addEventListener("touchend", event => {
    const end = event.changedTouches[0];
    if (touch && end.clientX - touch.clientX > 85 && Math.abs(end.clientY - touch.clientY) < 50) close.click();
    touch = null;
  }, {passive:true});

  const favoriteRow = target => target.closest(".mt-favorites-list .mt-tool-row");
  function move(id, to) {
    const ids = pins();
    const from = ids.indexOf(id);
    if (from < 0 || to < 0 || to >= ids.length || from === to) return;
    ids.splice(from, 1);
    ids.splice(to, 0, id);
    try {
      localStorage.setItem(favoritesKey, JSON.stringify({version:1, tool_ids:ids}));
    } catch { notify("This browser couldn't save the new order."); return; }
    refresh();
    queueMicrotask(() => dialog.querySelectorAll(".mt-grip")[to]?.focus());
    notify("Moved to position " + (to + 1) + " of " + ids.length);
  }
  dialog.addEventListener("keydown", event => {
    if (!event.target.matches(".mt-grip")) return;
    const id = favoriteRow(event.target).dataset.tool;
    const ids = pins();
    const i = ids.indexOf(id);
    const positions = {ArrowLeft:i-1, ArrowRight:i+1, ArrowUp:i-1, ArrowDown:i+1, Home:0, End:ids.length-1};
    if (Object.hasOwn(positions,event.key)) {
      event.preventDefault();
      move(id, positions[event.key]);
    }
  });
  // Touch dragging starts on the grip so the rest of the card can scroll.
  let touchDrag;
  dialog.addEventListener("pointerdown", event => {
    if (event.pointerType !== "touch" || !event.target.matches(".mt-grip")) return;
    touchDrag = {id:favoriteRow(event.target).dataset.tool, x:event.clientX, y:event.clientY};
    event.target.setPointerCapture(event.pointerId);
  });
  dialog.addEventListener("pointermove", event => {
    if (!touchDrag || Math.hypot(event.clientX-touchDrag.x, event.clientY-touchDrag.y) < 8) return;
    const target = document.elementFromPoint(event.clientX,event.clientY);
    const row = target && favoriteRow(target);
    touchDrag.moving = true;
    dialog.querySelector(".mt-drop")?.classList.remove("mt-drop");
    row?.classList.add("mt-drop");
  });
  dialog.addEventListener("pointercancel", () => {
    touchDrag = null;
    dialog.querySelector(".mt-drop")?.classList.remove("mt-drop");
  });
  dialog.addEventListener("pointerup", () => {
    if (touchDrag?.moving) {
      const row = dialog.querySelector(".mt-drop");
      row?.classList.remove("mt-drop");
      if (row) move(touchDrag.id, pins().indexOf(row.dataset.tool));
    }
    setTimeout(() => { touchDrag = null; }, 0);
  });
  let dragged;
  dialog.addEventListener("dragstart", event => {
    const row = favoriteRow(event.target);
    if (!row) return;
    dragged = row.dataset.tool;
    event.dataTransfer.setData("text/plain", dragged);
    event.dataTransfer.effectAllowed = "move";
  });
  dialog.addEventListener("dragover", event => {
    const row = favoriteRow(event.target);
    if (!dragged || !row) return;
    event.preventDefault();
    row.classList.add("mt-drop");
  });
  dialog.addEventListener("dragleave", event => favoriteRow(event.target)?.classList.remove("mt-drop"));
  dialog.addEventListener("dragend", () => {
    dragged = null;
    dialog.querySelectorAll(".mt-drop").forEach(row => row.classList.remove("mt-drop"));
  });
  dialog.addEventListener("drop", event => {
    const row = favoriteRow(event.target);
    if (!dragged || !row) return;
    event.preventDefault();
    move(dragged, pins().indexOf(row.dataset.tool));
    dragged = null;
  });
  dialog.addEventListener("click", event => {
    if (event.target.closest(".mt-grip")) {
      if (touchDrag?.moving) return;
      const id = favoriteRow(event.target).dataset.tool;
      const ids = pins();
      move(id, (ids.indexOf(id) + ids.length - 1) % ids.length);
    }
    if (event.target.closest(".mt-clear")) {
      setTimeout(() => {
        close.focus({preventScroll:true});
        notify(dialog.querySelector(".mt-recent") ? "History couldn't be cleared." : "History cleared.");
        refresh();
      }, 0);
    }
    const star = event.target.closest(".mt-favorite-toggle");
    if (!star || !dialog.open) return;
    const row = star.closest(".mt-tool-row");
    const id = row.dataset.tool;
    const adding = star.getAttribute("aria-pressed") !== "true";
    const index = [...dialog.querySelectorAll(".mt-favorites-list .mt-favorite-toggle")].indexOf(star);
    if (adding && pins().length >= 12) {
      event.stopPropagation();
      notify("12 favorites saved. Remove one to add another.");
      return;
    }
    setTimeout(() => {
      const saved = pins().includes(id) === adding;
      if (!saved) refresh();
      notify(!saved ? "Enable browser storage to save favorites." :
        adding ? "Added to favorites" : "Removed from favorites", adding && saved);
      if (index >= 0) {
        const buttons = dialog.querySelectorAll(".mt-favorites-list .mt-favorite-toggle");
        (buttons[index] || buttons[index-1] || close).focus({preventScroll:true});
      }
    }, 0);
  }, true);
}
