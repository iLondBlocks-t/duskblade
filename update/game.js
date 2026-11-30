(function(){var A=Array.prototype;if(!A.at)Object.defineProperty(A,'at',{value:function(i){i=Math.trunc(i)||0;if(i<0)i+=this.length;return this[i]},writable:true,configurable:true});
if(!String.prototype.at)Object.defineProperty(String.prototype,'at',{value:function(i){i=Math.trunc(i)||0;if(i<0)i+=this.length;return this.charAt(i)},writable:true,configurable:true});
if(!A.flat)Object.defineProperty(A,'flat',{value:function(d){d=d===undefined?1:d;return d<1?A.slice.call(this):A.reduce.call(this,function(a,v){return a.concat(Array.isArray(v)&&d>1?v.flat(d-1):v)},[])},writable:true,configurable:true});
if(!String.prototype.replaceAll)String.prototype.replaceAll=function(a,b){return typeof a==='string'?this.split(a).join(b):this.replace(a,b)};
if(!Object.fromEntries)Object.fromEntries=function(it){var o={};for(var e of it)o[e[0]]=e[1];return o};
if(!Object.entries)Object.entries=function(o){return Object.keys(o).map(function(k){return [k,o[k]]})};
if(!Object.values)Object.values=function(o){return Object.keys(o).map(function(k){return o[k]})};
if(!String.prototype.padStart)String.prototype.padStart=function(n,s){s=s===undefined?' ':String(s);var t=String(this);while(t.length<n)t=s+t;return t.slice(t.length-Math.max(n,t.length))};
if(!window.globalThis)window.globalThis=window;
if(!window.requestIdleCallback)window.requestIdleCallback=function(f){return setTimeout(f,1)};
window.addEventListener('error',function(e){var d=document.getElementById('dskerr');if(!d){d=document.createElement('pre');d.id='dskerr';d.style.cssText='position:fixed;left:0;top:0;right:0;z-index:99999;background:#300;color:#fff;font:11px monospace;margin:0;padding:4px;white-space:pre-wrap;max-height:30%;overflow:auto';document.body&&document.body.appendChild(d)}if(d)d.textContent+=(e.message||'')+' @'+(e.lineno||'')+'\n'});})();
var __defProp = Object.defineProperty;
var __defProps = Object.defineProperties;
var __getOwnPropDescs = Object.getOwnPropertyDescriptors;
var __getOwnPropSymbols = Object.getOwnPropertySymbols;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __propIsEnum = Object.prototype.propertyIsEnumerable;
var __pow = Math.pow;
var __defNormalProp = (obj, key, value) => key in obj ? __defProp(obj, key, { enumerable: true, configurable: true, writable: true, value }) : obj[key] = value;
var __spreadValues = (a, b) => {
  for (var prop in b || (b = {}))
    if (__hasOwnProp.call(b, prop))
      __defNormalProp(a, prop, b[prop]);
  if (__getOwnPropSymbols)
    for (var prop of __getOwnPropSymbols(b)) {
      if (__propIsEnum.call(b, prop))
        __defNormalProp(a, prop, b[prop]);
    }
  return a;
};
var __spreadProps = (a, b) => __defProps(a, __getOwnPropDescs(b));
var __async = (__this, __arguments, generator) => {
  return new Promise((resolve, reject) => {
    var fulfilled = (value) => {
      try {
        step(generator.next(value));
      } catch (e) {
        reject(e);
      }
    };
    var rejected = (value) => {
      try {
        step(generator.throw(value));
      } catch (e) {
        reject(e);
      }
    };
    var step = (x) => x.done ? resolve(x.value) : Promise.resolve(x.value).then(fulfilled, rejected);
    step((generator = generator.apply(__this, __arguments)).next());
  });
};
var _a2, _b, _c2, _d2, _e, _f2;
var Cu = 0, $l = 1, Iu = 2;
var kr = 1, Pu = 2, Hs = 3, Fn = 0, Dt = 1, jt = 2, $i = 0, Gs = 1, bi = 2, jl = 3, Ql = 4, Lu = 5;
var ji = 100, Nu = 101, Du = 102, Uu = 103, Fu = 104, Ou = 200, Bu = 201, ku = 202, zu = 203, ec = 204, tc = 205, Hu = 206, Gu = 207, Vu = 208, Wu = 209, Xu = 210, qu = 211, Yu = 212, Ku = 213, Zu = 214, Da = 0, Ua = 1, Fa = 2, Ts = 3, Oa = 4, Ba = 5, ka = 6, za = 7, nc = 0, Ju = 1, $u = 2, On = 0, ic = 1, sc = 2, rc = 3, ac = 4, oc = 5, lc = 6, cc = 7, Gl = "attached", ju = "detached", hc = 300, Qi = 301, Vs = 302, ro = 303, ao = 304, Nn = 1e3, dn = 1001, As = 1002, pt = 1003, oo = 1004;
var es = 1005;
var St = 1006, Ws = 1007;
var pn = 1008;
var Qt = 1009, uc = 1010, dc = 1011, Xs = 1012, lo = 1013, An = 1014, an = 1015, En = 1016, co = 1017, ho = 1018, ts = 1020, fc = 35902, pc = 35899, mc = 1021, gc = 1022, mn = 1023, Qn = 1026, ci = 1027, uo = 1028, fo = 1029, Ti = 1030, po = 1031;
var mo = 1033, zr = 33776, Hr = 33777, Gr = 33778, Vr = 33779, go = 35840, _o = 35841, xo = 35842, vo = 35843, yo = 36196, Mo = 37492, So = 37496, bo = 37488, To = 37489, Wr = 37490, Ao = 37491, Eo = 37808, wo = 37809, Ro = 37810, Co = 37811, Io = 37812, Po = 37813, Lo = 37814, No = 37815, Do = 37816, Uo = 37817, Fo = 37818, Oo = 37819, Bo = 37820, ko = 37821, zo = 36492, Ho = 36494, Go = 36495, Vo = 36283, Wo = 36284, Xr = 36285, Xo = 36286, qo = 2200, Yo = 2201, Qu = 2202, ki = 2300, zi = 2301, La = 2302, Vl = 2303, Fi = 2400, Oi = 2401, pr = 2402, Ko = 2500, ed = 2501, _c = 0, qr = 1, qs = 2, td = 3200;
var Zo = 0, nd = 1, wn = "", dt = "srgb", qt = "srgb-linear", mr = "linear", je = "srgb";
var Na = 7680;
var id = 519, sd = 512, rd = 513, ad = 514, xc = 515, od = 516, ld = 517, vc = 518, yc = 519, Mc = 35044;
var Sc = "300 es", fn = 2e3, Es = 2001;
function zf(i13) {
  for (let e = i13.length - 1; e >= 0; --e) if (i13[e] >= 65535) return true;
  return false;
}
function Hf(i13) {
  return ArrayBuffer.isView(i13) && !(i13 instanceof DataView);
}
function ws(i13) {
  return document.createElementNS("http://www.w3.org/1999/xhtml", i13);
}
function cd() {
  let i13 = ws("canvas");
  return i13.style.display = "block", i13;
}
var Hh = {}, Rs = null;
function gr(...i13) {
  let e = "THREE." + i13.shift();
  Rs ? Rs("log", e, ...i13) : console.log(e, ...i13);
}
function hd(i13) {
  let e = i13[0];
  if (typeof e == "string" && e.startsWith("TSL:")) {
    let t = i13[1];
    t && t.isStackTrace ? i13[0] += " " + t.getLocation() : i13[1] = 'Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.';
  }
  return i13;
}
function Te(...i13) {
  i13 = hd(i13);
  let e = "THREE." + i13.shift();
  if (Rs) Rs("warn", e, ...i13);
  else {
    let t = i13[0];
    t && t.isStackTrace ? console.warn(t.getError(e)) : console.warn(e, ...i13);
  }
}
function Le(...i13) {
  i13 = hd(i13);
  let e = "THREE." + i13.shift();
  if (Rs) Rs("error", e, ...i13);
  else {
    let t = i13[0];
    t && t.isStackTrace ? console.error(t.getError(e)) : console.error(e, ...i13);
  }
}
function Bi(...i13) {
  let e = i13.join(" ");
  e in Hh || (Hh[e] = true, Te(...i13));
}
function ud(i13, e, t) {
  return new Promise(function(n, s) {
    function r() {
      switch (i13.clientWaitSync(e, i13.SYNC_FLUSH_COMMANDS_BIT, 0)) {
        case i13.WAIT_FAILED:
          s();
          break;
        case i13.TIMEOUT_EXPIRED:
          setTimeout(r, t);
          break;
        default:
          n();
      }
    }
    setTimeout(r, t);
  });
}
var dd = { [Da]: Da, [Fa]: ka, [Oa]: Oa, [Ts]: Ba, [Ua]: Ua, [ka]: Fa, [za]: za, [Ba]: Ts }, Tn = class {
  addEventListener(e, t) {
    this._listeners === void 0 && (this._listeners = {});
    let n = this._listeners;
    n[e] === void 0 && (n[e] = []), n[e].indexOf(t) === -1 && n[e].push(t);
  }
  hasEventListener(e, t) {
    let n = this._listeners;
    return n === void 0 ? false : n[e] !== void 0 && n[e].indexOf(t) !== -1;
  }
  removeEventListener(e, t) {
    let n = this._listeners;
    if (n === void 0) return;
    let s = n[e];
    if (s !== void 0) {
      let r = s.indexOf(t);
      r !== -1 && s.splice(r, 1);
    }
  }
  dispatchEvent(e) {
    let t = this._listeners;
    if (t === void 0) return;
    let n = t[e.type];
    if (n !== void 0) {
      e.target = this;
      let s = n.slice(0);
      for (let r = 0, a = s.length; r < a; r++) s[r].call(this, e);
      e.target = null;
    }
  }
}, Ot = ["00", "01", "02", "03", "04", "05", "06", "07", "08", "09", "0a", "0b", "0c", "0d", "0e", "0f", "10", "11", "12", "13", "14", "15", "16", "17", "18", "19", "1a", "1b", "1c", "1d", "1e", "1f", "20", "21", "22", "23", "24", "25", "26", "27", "28", "29", "2a", "2b", "2c", "2d", "2e", "2f", "30", "31", "32", "33", "34", "35", "36", "37", "38", "39", "3a", "3b", "3c", "3d", "3e", "3f", "40", "41", "42", "43", "44", "45", "46", "47", "48", "49", "4a", "4b", "4c", "4d", "4e", "4f", "50", "51", "52", "53", "54", "55", "56", "57", "58", "59", "5a", "5b", "5c", "5d", "5e", "5f", "60", "61", "62", "63", "64", "65", "66", "67", "68", "69", "6a", "6b", "6c", "6d", "6e", "6f", "70", "71", "72", "73", "74", "75", "76", "77", "78", "79", "7a", "7b", "7c", "7d", "7e", "7f", "80", "81", "82", "83", "84", "85", "86", "87", "88", "89", "8a", "8b", "8c", "8d", "8e", "8f", "90", "91", "92", "93", "94", "95", "96", "97", "98", "99", "9a", "9b", "9c", "9d", "9e", "9f", "a0", "a1", "a2", "a3", "a4", "a5", "a6", "a7", "a8", "a9", "aa", "ab", "ac", "ad", "ae", "af", "b0", "b1", "b2", "b3", "b4", "b5", "b6", "b7", "b8", "b9", "ba", "bb", "bc", "bd", "be", "bf", "c0", "c1", "c2", "c3", "c4", "c5", "c6", "c7", "c8", "c9", "ca", "cb", "cc", "cd", "ce", "cf", "d0", "d1", "d2", "d3", "d4", "d5", "d6", "d7", "d8", "d9", "da", "db", "dc", "dd", "de", "df", "e0", "e1", "e2", "e3", "e4", "e5", "e6", "e7", "e8", "e9", "ea", "eb", "ec", "ed", "ee", "ef", "f0", "f1", "f2", "f3", "f4", "f5", "f6", "f7", "f8", "f9", "fa", "fb", "fc", "fd", "fe", "ff"], Gh = 1234567, dr = Math.PI / 180, Hi = 180 / Math.PI;
function Bn() {
  let i13 = Math.random() * 4294967295 | 0, e = Math.random() * 4294967295 | 0, t = Math.random() * 4294967295 | 0, n = Math.random() * 4294967295 | 0;
  return (Ot[i13 & 255] + Ot[i13 >> 8 & 255] + Ot[i13 >> 16 & 255] + Ot[i13 >> 24 & 255] + "-" + Ot[e & 255] + Ot[e >> 8 & 255] + "-" + Ot[e >> 16 & 15 | 64] + Ot[e >> 24 & 255] + "-" + Ot[t & 63 | 128] + Ot[t >> 8 & 255] + "-" + Ot[t >> 16 & 255] + Ot[t >> 24 & 255] + Ot[n & 255] + Ot[n >> 8 & 255] + Ot[n >> 16 & 255] + Ot[n >> 24 & 255]).toLowerCase();
}
function Xe(i13, e, t) {
  return Math.max(e, Math.min(t, i13));
}
function bc(i13, e) {
  return (i13 % e + e) % e;
}
function Gf(i13, e, t, n, s) {
  return n + (i13 - e) * (s - n) / (t - e);
}
function Vf(i13, e, t) {
  return i13 !== e ? (t - i13) / (e - i13) : 0;
}
function fr(i13, e, t) {
  return (1 - t) * i13 + t * e;
}
function Wf(i13, e, t, n) {
  return fr(i13, e, 1 - Math.exp(-t * n));
}
function Xf(i13, e = 1) {
  return e - Math.abs(bc(i13, e * 2) - e);
}
function qf(i13, e, t) {
  return i13 <= e ? 0 : i13 >= t ? 1 : (i13 = (i13 - e) / (t - e), i13 * i13 * (3 - 2 * i13));
}
function Yf(i13, e, t) {
  return i13 <= e ? 0 : i13 >= t ? 1 : (i13 = (i13 - e) / (t - e), i13 * i13 * i13 * (i13 * (i13 * 6 - 15) + 10));
}
function Kf(i13, e) {
  return i13 + Math.floor(Math.random() * (e - i13 + 1));
}
function Zf(i13, e) {
  return i13 + Math.random() * (e - i13);
}
function Jf(i13) {
  return i13 * (0.5 - Math.random());
}
function $f(i13) {
  i13 !== void 0 && (Gh = i13);
  let e = Gh += 1831565813;
  return e = Math.imul(e ^ e >>> 15, e | 1), e ^= e + Math.imul(e ^ e >>> 7, e | 61), ((e ^ e >>> 14) >>> 0) / 4294967296;
}
function jf(i13) {
  return i13 * dr;
}
function Qf(i13) {
  return i13 * Hi;
}
function ep(i13) {
  return i13 > 0 && Number.isInteger(i13) && __pow(2, Math.round(Math.log2(i13))) === i13;
}
function tp(i13) {
  return Math.pow(2, Math.ceil(Math.log(i13) / Math.LN2));
}
function Tc(i13) {
  return Math.pow(2, Math.floor(Math.log(i13) / Math.LN2));
}
function np(i13, e, t, n, s) {
  let r = Math.cos, a = Math.sin, o = r(t / 2), l = a(t / 2), c = r((e + n) / 2), h = a((e + n) / 2), u = r((e - n) / 2), d = a((e - n) / 2), f = r((n - e) / 2), g = a((n - e) / 2);
  switch (s) {
    case "XYX":
      i13.set(o * h, l * u, l * d, o * c);
      break;
    case "YZY":
      i13.set(l * d, o * h, l * u, o * c);
      break;
    case "ZXZ":
      i13.set(l * u, l * d, o * h, o * c);
      break;
    case "XZX":
      i13.set(o * h, l * g, l * f, o * c);
      break;
    case "YXY":
      i13.set(l * f, o * h, l * g, o * c);
      break;
    case "ZYZ":
      i13.set(l * g, l * f, o * h, o * c);
      break;
    default:
      Te("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: " + s);
  }
}
function Jo(i13) {
  switch (i13.constructor) {
    case Uint32Array:
      return 4294967295;
    case Uint16Array:
      return 65535;
    case Uint8Array:
    case Uint8ClampedArray:
      return 255;
    case Int32Array:
      return 2147483647;
    case Int16Array:
      return 32767;
    case Int8Array:
      return 127;
    default:
      return;
  }
}
function Ac(i13, e) {
  if (e.constructor === Float32Array) return i13;
  let t = Jo(e);
  if (t === void 0) throw new Error("THREE.MathUtils: Invalid component type.");
  return Math.max(i13 / t, -1);
}
function Ec(i13, e) {
  if (e.constructor === Float32Array) return i13;
  let t = Jo(e);
  if (t === void 0) throw new Error("THREE.MathUtils: Invalid component type.");
  return Math.round(i13 * t);
}
var $o = { DEG2RAD: dr, RAD2DEG: Hi, generateUUID: Bn, clamp: Xe, euclideanModulo: bc, mapLinear: Gf, inverseLerp: Vf, lerp: fr, damp: Wf, pingpong: Xf, smoothstep: qf, smootherstep: Yf, randInt: Kf, randFloat: Zf, randFloatSpread: Jf, seededRandom: $f, degToRad: jf, radToDeg: Qf, isPowerOfTwo: ep, ceilPowerOfTwo: tp, floorPowerOfTwo: Tc, setQuaternionFromProperEuler: np, normalize: Ec, denormalize: Ac }, De = (_a2 = class {
  constructor(e = 0, t = 0) {
    this.x = e, this.y = t;
  }
  get width() {
    return this.x;
  }
  set width(e) {
    this.x = e;
  }
  get height() {
    return this.y;
  }
  set height(e) {
    this.y = e;
  }
  set(e, t) {
    return this.x = e, this.y = t, this;
  }
  setScalar(e) {
    return this.x = e, this.y = e, this;
  }
  setX(e) {
    return this.x = e, this;
  }
  setY(e) {
    return this.y = e, this;
  }
  setComponent(e, t) {
    switch (e) {
      case 0:
        this.x = t;
        break;
      case 1:
        this.y = t;
        break;
      default:
        throw new Error("THREE.Vector2: index is out of range: " + e);
    }
    return this;
  }
  getComponent(e) {
    switch (e) {
      case 0:
        return this.x;
      case 1:
        return this.y;
      default:
        throw new Error("THREE.Vector2: index is out of range: " + e);
    }
  }
  clone() {
    return new this.constructor(this.x, this.y);
  }
  copy(e) {
    return this.x = e.x, this.y = e.y, this;
  }
  add(e) {
    return this.x += e.x, this.y += e.y, this;
  }
  addScalar(e) {
    return this.x += e, this.y += e, this;
  }
  addVectors(e, t) {
    return this.x = e.x + t.x, this.y = e.y + t.y, this;
  }
  addScaledVector(e, t) {
    return this.x += e.x * t, this.y += e.y * t, this;
  }
  sub(e) {
    return this.x -= e.x, this.y -= e.y, this;
  }
  subScalar(e) {
    return this.x -= e, this.y -= e, this;
  }
  subVectors(e, t) {
    return this.x = e.x - t.x, this.y = e.y - t.y, this;
  }
  multiply(e) {
    return this.x *= e.x, this.y *= e.y, this;
  }
  multiplyScalar(e) {
    return this.x *= e, this.y *= e, this;
  }
  divide(e) {
    return this.x /= e.x, this.y /= e.y, this;
  }
  divideScalar(e) {
    return this.multiplyScalar(1 / e);
  }
  applyMatrix3(e) {
    let t = this.x, n = this.y, s = e.elements;
    return this.x = s[0] * t + s[3] * n + s[6], this.y = s[1] * t + s[4] * n + s[7], this;
  }
  min(e) {
    return this.x = Math.min(this.x, e.x), this.y = Math.min(this.y, e.y), this;
  }
  max(e) {
    return this.x = Math.max(this.x, e.x), this.y = Math.max(this.y, e.y), this;
  }
  clamp(e, t) {
    return this.x = Xe(this.x, e.x, t.x), this.y = Xe(this.y, e.y, t.y), this;
  }
  clampScalar(e, t) {
    return this.x = Xe(this.x, e, t), this.y = Xe(this.y, e, t), this;
  }
  clampLength(e, t) {
    let n = this.length();
    return this.divideScalar(n || 1).multiplyScalar(Xe(n, e, t));
  }
  floor() {
    return this.x = Math.floor(this.x), this.y = Math.floor(this.y), this;
  }
  ceil() {
    return this.x = Math.ceil(this.x), this.y = Math.ceil(this.y), this;
  }
  round() {
    return this.x = Math.round(this.x), this.y = Math.round(this.y), this;
  }
  roundToZero() {
    return this.x = Math.trunc(this.x), this.y = Math.trunc(this.y), this;
  }
  negate() {
    return this.x = -this.x, this.y = -this.y, this;
  }
  dot(e) {
    return this.x * e.x + this.y * e.y;
  }
  cross(e) {
    return this.x * e.y - this.y * e.x;
  }
  lengthSq() {
    return this.x * this.x + this.y * this.y;
  }
  length() {
    return Math.sqrt(this.x * this.x + this.y * this.y);
  }
  manhattanLength() {
    return Math.abs(this.x) + Math.abs(this.y);
  }
  normalize() {
    return this.divideScalar(this.length() || 1);
  }
  angle() {
    return Math.atan2(-this.y, -this.x) + Math.PI;
  }
  angleTo(e) {
    let t = Math.sqrt(this.lengthSq() * e.lengthSq());
    if (t === 0) return Math.PI / 2;
    let n = this.dot(e) / t;
    return Math.acos(Xe(n, -1, 1));
  }
  distanceTo(e) {
    return Math.sqrt(this.distanceToSquared(e));
  }
  distanceToSquared(e) {
    let t = this.x - e.x, n = this.y - e.y;
    return t * t + n * n;
  }
  manhattanDistanceTo(e) {
    return Math.abs(this.x - e.x) + Math.abs(this.y - e.y);
  }
  setLength(e) {
    return this.normalize().multiplyScalar(e);
  }
  lerp(e, t) {
    return this.x += (e.x - this.x) * t, this.y += (e.y - this.y) * t, this;
  }
  lerpVectors(e, t, n) {
    return this.x = e.x + (t.x - e.x) * n, this.y = e.y + (t.y - e.y) * n, this;
  }
  equals(e) {
    return e.x === this.x && e.y === this.y;
  }
  fromArray(e, t = 0) {
    return this.x = e[t], this.y = e[t + 1], this;
  }
  toArray(e = [], t = 0) {
    return e[t] = this.x, e[t + 1] = this.y, e;
  }
  fromBufferAttribute(e, t) {
    return this.x = e.getX(t), this.y = e.getY(t), this;
  }
  rotateAround(e, t) {
    let n = Math.cos(t), s = Math.sin(t), r = this.x - e.x, a = this.y - e.y;
    return this.x = r * n - a * s + e.x, this.y = r * s + a * n + e.y, this;
  }
  random() {
    return this.x = Math.random(), this.y = Math.random(), this;
  }
  *[Symbol.iterator]() {
    yield this.x, yield this.y;
  }
}, _a2.prototype.isVector2 = true, _a2), zt = class {
  constructor(e = 0, t = 0, n = 0, s = 1) {
    this.isQuaternion = true, this._x = e, this._y = t, this._z = n, this._w = s;
  }
  static slerpFlat(e, t, n, s, r, a, o) {
    let l = n[s + 0], c = n[s + 1], h = n[s + 2], u = n[s + 3], d = r[a + 0], f = r[a + 1], g = r[a + 2], y = r[a + 3];
    if (u !== y || l !== d || c !== f || h !== g) {
      let m = l * d + c * f + h * g + u * y;
      m < 0 && (d = -d, f = -f, g = -g, y = -y, m = -m);
      let p = 1 - o;
      if (m < 0.9995) {
        let M = Math.acos(m), E = Math.sin(M);
        p = Math.sin(p * M) / E, o = Math.sin(o * M) / E, l = l * p + d * o, c = c * p + f * o, h = h * p + g * o, u = u * p + y * o;
      } else {
        l = l * p + d * o, c = c * p + f * o, h = h * p + g * o, u = u * p + y * o;
        let M = 1 / Math.sqrt(l * l + c * c + h * h + u * u);
        l *= M, c *= M, h *= M, u *= M;
      }
    }
    e[t] = l, e[t + 1] = c, e[t + 2] = h, e[t + 3] = u;
  }
  static multiplyQuaternionsFlat(e, t, n, s, r, a) {
    let o = n[s], l = n[s + 1], c = n[s + 2], h = n[s + 3], u = r[a], d = r[a + 1], f = r[a + 2], g = r[a + 3];
    return e[t] = o * g + h * u + l * f - c * d, e[t + 1] = l * g + h * d + c * u - o * f, e[t + 2] = c * g + h * f + o * d - l * u, e[t + 3] = h * g - o * u - l * d - c * f, e;
  }
  get x() {
    return this._x;
  }
  set x(e) {
    this._x = e, this._onChangeCallback();
  }
  get y() {
    return this._y;
  }
  set y(e) {
    this._y = e, this._onChangeCallback();
  }
  get z() {
    return this._z;
  }
  set z(e) {
    this._z = e, this._onChangeCallback();
  }
  get w() {
    return this._w;
  }
  set w(e) {
    this._w = e, this._onChangeCallback();
  }
  set(e, t, n, s) {
    return this._x = e, this._y = t, this._z = n, this._w = s, this._onChangeCallback(), this;
  }
  clone() {
    return new this.constructor(this._x, this._y, this._z, this._w);
  }
  copy(e) {
    return this._x = e.x, this._y = e.y, this._z = e.z, this._w = e.w, this._onChangeCallback(), this;
  }
  setFromEuler(e, t = true) {
    let n = e._x, s = e._y, r = e._z, a = e._order, o = Math.cos, l = Math.sin, c = o(n / 2), h = o(s / 2), u = o(r / 2), d = l(n / 2), f = l(s / 2), g = l(r / 2);
    switch (a) {
      case "XYZ":
        this._x = d * h * u + c * f * g, this._y = c * f * u - d * h * g, this._z = c * h * g + d * f * u, this._w = c * h * u - d * f * g;
        break;
      case "YXZ":
        this._x = d * h * u + c * f * g, this._y = c * f * u - d * h * g, this._z = c * h * g - d * f * u, this._w = c * h * u + d * f * g;
        break;
      case "ZXY":
        this._x = d * h * u - c * f * g, this._y = c * f * u + d * h * g, this._z = c * h * g + d * f * u, this._w = c * h * u - d * f * g;
        break;
      case "ZYX":
        this._x = d * h * u - c * f * g, this._y = c * f * u + d * h * g, this._z = c * h * g - d * f * u, this._w = c * h * u + d * f * g;
        break;
      case "YZX":
        this._x = d * h * u + c * f * g, this._y = c * f * u + d * h * g, this._z = c * h * g - d * f * u, this._w = c * h * u - d * f * g;
        break;
      case "XZY":
        this._x = d * h * u - c * f * g, this._y = c * f * u - d * h * g, this._z = c * h * g + d * f * u, this._w = c * h * u + d * f * g;
        break;
      default:
        Te("Quaternion: .setFromEuler() encountered an unknown order: " + a);
    }
    return t === true && this._onChangeCallback(), this;
  }
  setFromAxisAngle(e, t) {
    let n = t / 2, s = Math.sin(n);
    return this._x = e.x * s, this._y = e.y * s, this._z = e.z * s, this._w = Math.cos(n), this._onChangeCallback(), this;
  }
  setFromRotationMatrix(e) {
    let t = e.elements, n = t[0], s = t[4], r = t[8], a = t[1], o = t[5], l = t[9], c = t[2], h = t[6], u = t[10], d = n + o + u;
    if (d > 0) {
      let f = 0.5 / Math.sqrt(d + 1);
      this._w = 0.25 / f, this._x = (h - l) * f, this._y = (r - c) * f, this._z = (a - s) * f;
    } else if (n > o && n > u) {
      let f = 2 * Math.sqrt(1 + n - o - u);
      this._w = (h - l) / f, this._x = 0.25 * f, this._y = (s + a) / f, this._z = (r + c) / f;
    } else if (o > u) {
      let f = 2 * Math.sqrt(1 + o - n - u);
      this._w = (r - c) / f, this._x = (s + a) / f, this._y = 0.25 * f, this._z = (l + h) / f;
    } else {
      let f = 2 * Math.sqrt(1 + u - n - o);
      this._w = (a - s) / f, this._x = (r + c) / f, this._y = (l + h) / f, this._z = 0.25 * f;
    }
    return this._onChangeCallback(), this;
  }
  setFromUnitVectors(e, t) {
    let n = e.dot(t) + 1;
    return n < 1e-8 ? (n = 0, Math.abs(e.x) > Math.abs(e.z) ? (this._x = -e.y, this._y = e.x, this._z = 0, this._w = n) : (this._x = 0, this._y = -e.z, this._z = e.y, this._w = n)) : (this._x = e.y * t.z - e.z * t.y, this._y = e.z * t.x - e.x * t.z, this._z = e.x * t.y - e.y * t.x, this._w = n), this.normalize();
  }
  angleTo(e) {
    return 2 * Math.acos(Math.abs(Xe(this.dot(e), -1, 1)));
  }
  rotateTowards(e, t) {
    let n = this.angleTo(e);
    if (n === 0) return this;
    let s = Math.min(1, t / n);
    return this.slerp(e, s), this;
  }
  identity() {
    return this.set(0, 0, 0, 1);
  }
  invert() {
    return this.conjugate();
  }
  conjugate() {
    return this._x *= -1, this._y *= -1, this._z *= -1, this._onChangeCallback(), this;
  }
  dot(e) {
    return this._x * e._x + this._y * e._y + this._z * e._z + this._w * e._w;
  }
  lengthSq() {
    return this._x * this._x + this._y * this._y + this._z * this._z + this._w * this._w;
  }
  length() {
    return Math.sqrt(this._x * this._x + this._y * this._y + this._z * this._z + this._w * this._w);
  }
  normalize() {
    let e = this.length();
    return e === 0 ? (this._x = 0, this._y = 0, this._z = 0, this._w = 1) : (e = 1 / e, this._x = this._x * e, this._y = this._y * e, this._z = this._z * e, this._w = this._w * e), this._onChangeCallback(), this;
  }
  multiply(e) {
    return this.multiplyQuaternions(this, e);
  }
  premultiply(e) {
    return this.multiplyQuaternions(e, this);
  }
  multiplyQuaternions(e, t) {
    let n = e._x, s = e._y, r = e._z, a = e._w, o = t._x, l = t._y, c = t._z, h = t._w;
    return this._x = n * h + a * o + s * c - r * l, this._y = s * h + a * l + r * o - n * c, this._z = r * h + a * c + n * l - s * o, this._w = a * h - n * o - s * l - r * c, this._onChangeCallback(), this;
  }
  slerp(e, t) {
    let n = e._x, s = e._y, r = e._z, a = e._w, o = this.dot(e);
    o < 0 && (n = -n, s = -s, r = -r, a = -a, o = -o);
    let l = 1 - t;
    if (o < 0.9995) {
      let c = Math.acos(o), h = Math.sin(c);
      l = Math.sin(l * c) / h, t = Math.sin(t * c) / h, this._x = this._x * l + n * t, this._y = this._y * l + s * t, this._z = this._z * l + r * t, this._w = this._w * l + a * t, this._onChangeCallback();
    } else this._x = this._x * l + n * t, this._y = this._y * l + s * t, this._z = this._z * l + r * t, this._w = this._w * l + a * t, this.normalize();
    return this;
  }
  slerpQuaternions(e, t, n) {
    return this.copy(e).slerp(t, n);
  }
  random() {
    let e = 2 * Math.PI * Math.random(), t = 2 * Math.PI * Math.random(), n = Math.random(), s = Math.sqrt(1 - n), r = Math.sqrt(n);
    return this.set(s * Math.sin(e), s * Math.cos(e), r * Math.sin(t), r * Math.cos(t));
  }
  equals(e) {
    return e._x === this._x && e._y === this._y && e._z === this._z && e._w === this._w;
  }
  fromArray(e, t = 0) {
    return this._x = e[t], this._y = e[t + 1], this._z = e[t + 2], this._w = e[t + 3], this._onChangeCallback(), this;
  }
  toArray(e = [], t = 0) {
    return e[t] = this._x, e[t + 1] = this._y, e[t + 2] = this._z, e[t + 3] = this._w, e;
  }
  fromBufferAttribute(e, t) {
    return this._x = e.getX(t), this._y = e.getY(t), this._z = e.getZ(t), this._w = e.getW(t), this._onChangeCallback(), this;
  }
  toJSON() {
    return this.toArray();
  }
  _onChange(e) {
    return this._onChangeCallback = e, this;
  }
  _onChangeCallback() {
  }
  *[Symbol.iterator]() {
    yield this._x, yield this._y, yield this._z, yield this._w;
  }
}, N = (_b = class {
  constructor(e = 0, t = 0, n = 0) {
    this.x = e, this.y = t, this.z = n;
  }
  set(e, t, n) {
    return n === void 0 && (n = this.z), this.x = e, this.y = t, this.z = n, this;
  }
  setScalar(e) {
    return this.x = e, this.y = e, this.z = e, this;
  }
  setX(e) {
    return this.x = e, this;
  }
  setY(e) {
    return this.y = e, this;
  }
  setZ(e) {
    return this.z = e, this;
  }
  setComponent(e, t) {
    switch (e) {
      case 0:
        this.x = t;
        break;
      case 1:
        this.y = t;
        break;
      case 2:
        this.z = t;
        break;
      default:
        throw new Error("THREE.Vector3: index is out of range: " + e);
    }
    return this;
  }
  getComponent(e) {
    switch (e) {
      case 0:
        return this.x;
      case 1:
        return this.y;
      case 2:
        return this.z;
      default:
        throw new Error("THREE.Vector3: index is out of range: " + e);
    }
  }
  clone() {
    return new this.constructor(this.x, this.y, this.z);
  }
  copy(e) {
    return this.x = e.x, this.y = e.y, this.z = e.z, this;
  }
  add(e) {
    return this.x += e.x, this.y += e.y, this.z += e.z, this;
  }
  addScalar(e) {
    return this.x += e, this.y += e, this.z += e, this;
  }
  addVectors(e, t) {
    return this.x = e.x + t.x, this.y = e.y + t.y, this.z = e.z + t.z, this;
  }
  addScaledVector(e, t) {
    return this.x += e.x * t, this.y += e.y * t, this.z += e.z * t, this;
  }
  sub(e) {
    return this.x -= e.x, this.y -= e.y, this.z -= e.z, this;
  }
  subScalar(e) {
    return this.x -= e, this.y -= e, this.z -= e, this;
  }
  subVectors(e, t) {
    return this.x = e.x - t.x, this.y = e.y - t.y, this.z = e.z - t.z, this;
  }
  multiply(e) {
    return this.x *= e.x, this.y *= e.y, this.z *= e.z, this;
  }
  multiplyScalar(e) {
    return this.x *= e, this.y *= e, this.z *= e, this;
  }
  multiplyVectors(e, t) {
    return this.x = e.x * t.x, this.y = e.y * t.y, this.z = e.z * t.z, this;
  }
  applyEuler(e) {
    return this.applyQuaternion(Vh.setFromEuler(e));
  }
  applyAxisAngle(e, t) {
    return this.applyQuaternion(Vh.setFromAxisAngle(e, t));
  }
  applyMatrix3(e) {
    let t = this.x, n = this.y, s = this.z, r = e.elements;
    return this.x = r[0] * t + r[3] * n + r[6] * s, this.y = r[1] * t + r[4] * n + r[7] * s, this.z = r[2] * t + r[5] * n + r[8] * s, this;
  }
  applyNormalMatrix(e) {
    return this.applyMatrix3(e).normalize();
  }
  applyMatrix4(e) {
    let t = this.x, n = this.y, s = this.z, r = e.elements, a = 1 / (r[3] * t + r[7] * n + r[11] * s + r[15]);
    return this.x = (r[0] * t + r[4] * n + r[8] * s + r[12]) * a, this.y = (r[1] * t + r[5] * n + r[9] * s + r[13]) * a, this.z = (r[2] * t + r[6] * n + r[10] * s + r[14]) * a, this;
  }
  applyQuaternion(e) {
    let t = this.x, n = this.y, s = this.z, r = e.x, a = e.y, o = e.z, l = e.w, c = 2 * (a * s - o * n), h = 2 * (o * t - r * s), u = 2 * (r * n - a * t);
    return this.x = t + l * c + a * u - o * h, this.y = n + l * h + o * c - r * u, this.z = s + l * u + r * h - a * c, this;
  }
  project(e) {
    return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix);
  }
  unproject(e) {
    return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld);
  }
  transformDirection(e) {
    let t = this.x, n = this.y, s = this.z, r = e.elements;
    return this.x = r[0] * t + r[4] * n + r[8] * s, this.y = r[1] * t + r[5] * n + r[9] * s, this.z = r[2] * t + r[6] * n + r[10] * s, this.normalize();
  }
  divide(e) {
    return this.x /= e.x, this.y /= e.y, this.z /= e.z, this;
  }
  divideScalar(e) {
    return this.multiplyScalar(1 / e);
  }
  min(e) {
    return this.x = Math.min(this.x, e.x), this.y = Math.min(this.y, e.y), this.z = Math.min(this.z, e.z), this;
  }
  max(e) {
    return this.x = Math.max(this.x, e.x), this.y = Math.max(this.y, e.y), this.z = Math.max(this.z, e.z), this;
  }
  clamp(e, t) {
    return this.x = Xe(this.x, e.x, t.x), this.y = Xe(this.y, e.y, t.y), this.z = Xe(this.z, e.z, t.z), this;
  }
  clampScalar(e, t) {
    return this.x = Xe(this.x, e, t), this.y = Xe(this.y, e, t), this.z = Xe(this.z, e, t), this;
  }
  clampLength(e, t) {
    let n = this.length();
    return this.divideScalar(n || 1).multiplyScalar(Xe(n, e, t));
  }
  floor() {
    return this.x = Math.floor(this.x), this.y = Math.floor(this.y), this.z = Math.floor(this.z), this;
  }
  ceil() {
    return this.x = Math.ceil(this.x), this.y = Math.ceil(this.y), this.z = Math.ceil(this.z), this;
  }
  round() {
    return this.x = Math.round(this.x), this.y = Math.round(this.y), this.z = Math.round(this.z), this;
  }
  roundToZero() {
    return this.x = Math.trunc(this.x), this.y = Math.trunc(this.y), this.z = Math.trunc(this.z), this;
  }
  negate() {
    return this.x = -this.x, this.y = -this.y, this.z = -this.z, this;
  }
  dot(e) {
    return this.x * e.x + this.y * e.y + this.z * e.z;
  }
  lengthSq() {
    return this.x * this.x + this.y * this.y + this.z * this.z;
  }
  length() {
    return Math.sqrt(this.x * this.x + this.y * this.y + this.z * this.z);
  }
  manhattanLength() {
    return Math.abs(this.x) + Math.abs(this.y) + Math.abs(this.z);
  }
  normalize() {
    return this.divideScalar(this.length() || 1);
  }
  setLength(e) {
    return this.normalize().multiplyScalar(e);
  }
  lerp(e, t) {
    return this.x += (e.x - this.x) * t, this.y += (e.y - this.y) * t, this.z += (e.z - this.z) * t, this;
  }
  lerpVectors(e, t, n) {
    return this.x = e.x + (t.x - e.x) * n, this.y = e.y + (t.y - e.y) * n, this.z = e.z + (t.z - e.z) * n, this;
  }
  cross(e) {
    return this.crossVectors(this, e);
  }
  crossVectors(e, t) {
    let n = e.x, s = e.y, r = e.z, a = t.x, o = t.y, l = t.z;
    return this.x = s * l - r * o, this.y = r * a - n * l, this.z = n * o - s * a, this;
  }
  projectOnVector(e) {
    let t = e.lengthSq();
    if (t === 0) return this.set(0, 0, 0);
    let n = e.dot(this) / t;
    return this.copy(e).multiplyScalar(n);
  }
  projectOnPlane(e) {
    return _l.copy(this).projectOnVector(e), this.sub(_l);
  }
  reflect(e) {
    return this.sub(_l.copy(e).multiplyScalar(2 * this.dot(e)));
  }
  angleTo(e) {
    let t = Math.sqrt(this.lengthSq() * e.lengthSq());
    if (t === 0) return Math.PI / 2;
    let n = this.dot(e) / t;
    return Math.acos(Xe(n, -1, 1));
  }
  distanceTo(e) {
    return Math.sqrt(this.distanceToSquared(e));
  }
  distanceToSquared(e) {
    let t = this.x - e.x, n = this.y - e.y, s = this.z - e.z;
    return t * t + n * n + s * s;
  }
  manhattanDistanceTo(e) {
    return Math.abs(this.x - e.x) + Math.abs(this.y - e.y) + Math.abs(this.z - e.z);
  }
  setFromSpherical(e) {
    return this.setFromSphericalCoords(e.radius, e.phi, e.theta);
  }
  setFromSphericalCoords(e, t, n) {
    let s = Math.sin(t) * e;
    return this.x = s * Math.sin(n), this.y = Math.cos(t) * e, this.z = s * Math.cos(n), this;
  }
  setFromCylindrical(e) {
    return this.setFromCylindricalCoords(e.radius, e.theta, e.y);
  }
  setFromCylindricalCoords(e, t, n) {
    return this.x = e * Math.sin(t), this.y = n, this.z = e * Math.cos(t), this;
  }
  setFromMatrixPosition(e) {
    let t = e.elements;
    return this.x = t[12], this.y = t[13], this.z = t[14], this;
  }
  setFromMatrixScale(e) {
    let t = this.setFromMatrixColumn(e, 0).length(), n = this.setFromMatrixColumn(e, 1).length(), s = this.setFromMatrixColumn(e, 2).length();
    return this.x = t, this.y = n, this.z = s, this;
  }
  setFromMatrixColumn(e, t) {
    return this.fromArray(e.elements, t * 4);
  }
  setFromMatrix3Column(e, t) {
    return this.fromArray(e.elements, t * 3);
  }
  setFromEuler(e) {
    return this.x = e._x, this.y = e._y, this.z = e._z, this;
  }
  setFromColor(e) {
    return this.x = e.r, this.y = e.g, this.z = e.b, this;
  }
  equals(e) {
    return e.x === this.x && e.y === this.y && e.z === this.z;
  }
  fromArray(e, t = 0) {
    return this.x = e[t], this.y = e[t + 1], this.z = e[t + 2], this;
  }
  toArray(e = [], t = 0) {
    return e[t] = this.x, e[t + 1] = this.y, e[t + 2] = this.z, e;
  }
  fromBufferAttribute(e, t) {
    return this.x = e.getX(t), this.y = e.getY(t), this.z = e.getZ(t), this;
  }
  random() {
    return this.x = Math.random(), this.y = Math.random(), this.z = Math.random(), this;
  }
  randomDirection() {
    let e = Math.random() * Math.PI * 2, t = Math.random() * 2 - 1, n = Math.sqrt(1 - t * t);
    return this.x = n * Math.cos(e), this.y = t, this.z = n * Math.sin(e), this;
  }
  *[Symbol.iterator]() {
    yield this.x, yield this.y, yield this.z;
  }
}, _b.prototype.isVector3 = true, _b), _l = new N(), Vh = new zt(), Ue = (_c2 = class {
  constructor(e, t, n, s, r, a, o, l, c) {
    this.elements = [1, 0, 0, 0, 1, 0, 0, 0, 1], e !== void 0 && this.set(e, t, n, s, r, a, o, l, c);
  }
  set(e, t, n, s, r, a, o, l, c) {
    let h = this.elements;
    return h[0] = e, h[1] = s, h[2] = o, h[3] = t, h[4] = r, h[5] = l, h[6] = n, h[7] = a, h[8] = c, this;
  }
  identity() {
    return this.set(1, 0, 0, 0, 1, 0, 0, 0, 1), this;
  }
  copy(e) {
    let t = this.elements, n = e.elements;
    return t[0] = n[0], t[1] = n[1], t[2] = n[2], t[3] = n[3], t[4] = n[4], t[5] = n[5], t[6] = n[6], t[7] = n[7], t[8] = n[8], this;
  }
  extractBasis(e, t, n) {
    return e.setFromMatrix3Column(this, 0), t.setFromMatrix3Column(this, 1), n.setFromMatrix3Column(this, 2), this;
  }
  setFromMatrix4(e) {
    let t = e.elements;
    return this.set(t[0], t[4], t[8], t[1], t[5], t[9], t[2], t[6], t[10]), this;
  }
  multiply(e) {
    return this.multiplyMatrices(this, e);
  }
  premultiply(e) {
    return this.multiplyMatrices(e, this);
  }
  multiplyMatrices(e, t) {
    let n = e.elements, s = t.elements, r = this.elements, a = n[0], o = n[3], l = n[6], c = n[1], h = n[4], u = n[7], d = n[2], f = n[5], g = n[8], y = s[0], m = s[3], p = s[6], M = s[1], E = s[4], S = s[7], w = s[2], A = s[5], _ = s[8];
    return r[0] = a * y + o * M + l * w, r[3] = a * m + o * E + l * A, r[6] = a * p + o * S + l * _, r[1] = c * y + h * M + u * w, r[4] = c * m + h * E + u * A, r[7] = c * p + h * S + u * _, r[2] = d * y + f * M + g * w, r[5] = d * m + f * E + g * A, r[8] = d * p + f * S + g * _, this;
  }
  multiplyScalar(e) {
    let t = this.elements;
    return t[0] *= e, t[3] *= e, t[6] *= e, t[1] *= e, t[4] *= e, t[7] *= e, t[2] *= e, t[5] *= e, t[8] *= e, this;
  }
  determinant() {
    let e = this.elements, t = e[0], n = e[1], s = e[2], r = e[3], a = e[4], o = e[5], l = e[6], c = e[7], h = e[8];
    return t * a * h - t * o * c - n * r * h + n * o * l + s * r * c - s * a * l;
  }
  invert() {
    let e = this.elements, t = e[0], n = e[1], s = e[2], r = e[3], a = e[4], o = e[5], l = e[6], c = e[7], h = e[8], u = h * a - o * c, d = o * l - h * r, f = c * r - a * l, g = t * u + n * d + s * f;
    if (g === 0) return this.set(0, 0, 0, 0, 0, 0, 0, 0, 0);
    let y = 1 / g;
    return e[0] = u * y, e[1] = (s * c - h * n) * y, e[2] = (o * n - s * a) * y, e[3] = d * y, e[4] = (h * t - s * l) * y, e[5] = (s * r - o * t) * y, e[6] = f * y, e[7] = (n * l - c * t) * y, e[8] = (a * t - n * r) * y, this;
  }
  transpose() {
    let e, t = this.elements;
    return e = t[1], t[1] = t[3], t[3] = e, e = t[2], t[2] = t[6], t[6] = e, e = t[5], t[5] = t[7], t[7] = e, this;
  }
  getNormalMatrix(e) {
    return this.setFromMatrix4(e).invert().transpose();
  }
  transposeIntoArray(e) {
    let t = this.elements;
    return e[0] = t[0], e[1] = t[3], e[2] = t[6], e[3] = t[1], e[4] = t[4], e[5] = t[7], e[6] = t[2], e[7] = t[5], e[8] = t[8], this;
  }
  setUvTransform(e, t, n, s, r, a, o) {
    let l = Math.cos(r), c = Math.sin(r);
    return this.set(n * l, n * c, -n * (l * a + c * o) + a + e, -s * c, s * l, -s * (-c * a + l * o) + o + t, 0, 0, 1), this;
  }
  scale(e, t) {
    return Bi("Matrix3: .scale() is deprecated. Use .makeScale() instead."), this.premultiply(xl.makeScale(e, t)), this;
  }
  rotate(e) {
    return Bi("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."), this.premultiply(xl.makeRotation(-e)), this;
  }
  translate(e, t) {
    return Bi("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."), this.premultiply(xl.makeTranslation(e, t)), this;
  }
  makeTranslation(e, t) {
    return e.isVector2 ? this.set(1, 0, e.x, 0, 1, e.y, 0, 0, 1) : this.set(1, 0, e, 0, 1, t, 0, 0, 1), this;
  }
  makeRotation(e) {
    let t = Math.cos(e), n = Math.sin(e);
    return this.set(t, -n, 0, n, t, 0, 0, 0, 1), this;
  }
  makeScale(e, t) {
    return this.set(e, 0, 0, 0, t, 0, 0, 0, 1), this;
  }
  equals(e) {
    let t = this.elements, n = e.elements;
    for (let s = 0; s < 9; s++) if (t[s] !== n[s]) return false;
    return true;
  }
  fromArray(e, t = 0) {
    for (let n = 0; n < 9; n++) this.elements[n] = e[n + t];
    return this;
  }
  toArray(e = [], t = 0) {
    let n = this.elements;
    return e[t] = n[0], e[t + 1] = n[1], e[t + 2] = n[2], e[t + 3] = n[3], e[t + 4] = n[4], e[t + 5] = n[5], e[t + 6] = n[6], e[t + 7] = n[7], e[t + 8] = n[8], e;
  }
  clone() {
    return new this.constructor().fromArray(this.elements);
  }
}, _c2.prototype.isMatrix3 = true, _c2), xl = new Ue(), Wh = new Ue().set(0.4123908, 0.3575843, 0.1804808, 0.212639, 0.7151687, 0.0721923, 0.0193308, 0.1191948, 0.9505322), Xh = new Ue().set(3.2409699, -1.5373832, -0.4986108, -0.9692436, 1.8759675, 0.0415551, 0.0556301, -0.203977, 1.0569715);
function ip() {
  let i13 = { enabled: true, workingColorSpace: qt, spaces: {}, convert: function(s, r, a) {
    return this.enabled === false || r === a || !r || !a || (this.spaces[r].transfer === je && (s.r = jn(s.r), s.g = jn(s.g), s.b = jn(s.b)), this.spaces[r].primaries !== this.spaces[a].primaries && (s.applyMatrix3(this.spaces[r].toXYZ), s.applyMatrix3(this.spaces[a].fromXYZ)), this.spaces[a].transfer === je && (s.r = bs(s.r), s.g = bs(s.g), s.b = bs(s.b))), s;
  }, workingToColorSpace: function(s, r) {
    return this.convert(s, this.workingColorSpace, r);
  }, colorSpaceToWorking: function(s, r) {
    return this.convert(s, r, this.workingColorSpace);
  }, getPrimaries: function(s) {
    return this.spaces[s].primaries;
  }, getTransfer: function(s) {
    return s === wn ? mr : this.spaces[s].transfer;
  }, getToneMappingMode: function(s) {
    return this.spaces[s].outputColorSpaceConfig.toneMappingMode || "standard";
  }, getLuminanceCoefficients: function(s, r = this.workingColorSpace) {
    return s.fromArray(this.spaces[r].luminanceCoefficients);
  }, define: function(s) {
    Object.assign(this.spaces, s);
  }, _getMatrix: function(s, r, a) {
    return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ);
  }, _getDrawingBufferColorSpace: function(s) {
    return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace;
  }, _getUnpackColorSpace: function(s = this.workingColorSpace) {
    return this.spaces[s].workingColorSpaceConfig.unpackColorSpace;
  } }, e = [0.64, 0.33, 0.3, 0.6, 0.15, 0.06], t = [0.2126, 0.7152, 0.0722], n = [0.3127, 0.329];
  return i13.define({ [qt]: { primaries: e, whitePoint: n, transfer: mr, toXYZ: Wh, fromXYZ: Xh, luminanceCoefficients: t, workingColorSpaceConfig: { unpackColorSpace: dt }, outputColorSpaceConfig: { drawingBufferColorSpace: dt } }, [dt]: { primaries: e, whitePoint: n, transfer: je, toXYZ: Wh, fromXYZ: Xh, luminanceCoefficients: t, outputColorSpaceConfig: { drawingBufferColorSpace: dt } } }), i13;
}
var Ve = ip();
function jn(i13) {
  return i13 < 0.04045 ? i13 * 0.0773993808 : Math.pow(i13 * 0.9478672986 + 0.0521327014, 2.4);
}
function bs(i13) {
  return i13 < 31308e-7 ? i13 * 12.92 : 1.055 * Math.pow(i13, 0.41666) - 0.055;
}
var rs, Ha = class {
  static getDataURL(e, t = "image/png") {
    if (/^data:/i.test(e.src) || typeof HTMLCanvasElement > "u") return e.src;
    let n;
    if (e instanceof HTMLCanvasElement) n = e;
    else {
      rs === void 0 && (rs = ws("canvas")), rs.width = e.width, rs.height = e.height;
      let s = rs.getContext("2d");
      e instanceof ImageData ? s.putImageData(e, 0, 0) : s.drawImage(e, 0, 0, e.width, e.height), n = rs;
    }
    return n.toDataURL(t);
  }
  static sRGBToLinear(e) {
    if (typeof HTMLImageElement < "u" && e instanceof HTMLImageElement || typeof HTMLCanvasElement < "u" && e instanceof HTMLCanvasElement || typeof ImageBitmap < "u" && e instanceof ImageBitmap) {
      let t = ws("canvas");
      t.width = e.width, t.height = e.height;
      let n = t.getContext("2d");
      n.drawImage(e, 0, 0, e.width, e.height);
      let s = n.getImageData(0, 0, e.width, e.height), r = s.data;
      for (let a = 0; a < r.length; a++) r[a] = jn(r[a] / 255) * 255;
      return n.putImageData(s, 0, 0), t;
    } else if (e.data) {
      let t = e.data.slice(0);
      for (let n = 0; n < t.length; n++) t instanceof Uint8Array || t instanceof Uint8ClampedArray ? t[n] = Math.floor(jn(t[n] / 255) * 255) : t[n] = jn(t[n]);
      return { data: t, width: e.width, height: e.height };
    } else return Te("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."), e;
  }
}, sp = 0, Cs = class {
  constructor(e = null) {
    this.isTextureSource = true, Object.defineProperty(this, "id", { value: sp++ }), this.uuid = Bn(), this.data = e, this.dataReady = true, this.version = 0;
  }
  getSize(e) {
    let t = this.data;
    return typeof HTMLVideoElement < "u" && t instanceof HTMLVideoElement ? e.set(t.videoWidth, t.videoHeight, 0) : typeof VideoFrame < "u" && t instanceof VideoFrame ? e.set(t.displayWidth, t.displayHeight, 0) : t !== null ? e.set(t.width || 0, t.height || 0, t.depth || 0) : e.set(0, 0, 0), e;
  }
  set needsUpdate(e) {
    e === true && this.version++;
  }
  toJSON(e) {
    let t = e === void 0 || typeof e == "string";
    if (!t && e.images[this.uuid] !== void 0) return e.images[this.uuid];
    let n = { uuid: this.uuid, url: "" }, s = this.data;
    if (s !== null) {
      let r;
      if (Array.isArray(s)) {
        r = [];
        for (let a = 0, o = s.length; a < o; a++) s[a].isDataTexture ? r.push(vl(s[a].image)) : r.push(vl(s[a]));
      } else r = vl(s);
      n.url = r;
    }
    return t || (e.images[this.uuid] = n), n;
  }
};
function vl(i13) {
  return typeof HTMLImageElement < "u" && i13 instanceof HTMLImageElement || typeof HTMLCanvasElement < "u" && i13 instanceof HTMLCanvasElement || typeof ImageBitmap < "u" && i13 instanceof ImageBitmap ? Ha.getDataURL(i13) : i13.data ? { data: Array.from(i13.data), width: i13.width, height: i13.height, type: i13.data.constructor.name } : (Te("Texture: Unable to serialize Texture."), {});
}
var rp = 0, yl = new N(), bt = class i extends Tn {
  constructor(e = i.DEFAULT_IMAGE, t = i.DEFAULT_MAPPING, n = dn, s = dn, r = St, a = pn, o = mn, l = Qt, c = i.DEFAULT_ANISOTROPY, h = wn) {
    super(), this.isTexture = true, Object.defineProperty(this, "id", { value: rp++ }), this.uuid = Bn(), this.name = "", this.source = new Cs(e), this.mipmaps = [], this.mapping = t, this.channel = 0, this.wrapS = n, this.wrapT = s, this.magFilter = r, this.minFilter = a, this.anisotropy = c, this.format = o, this.internalFormat = null, this.type = l, this.offset = new De(0, 0), this.repeat = new De(1, 1), this.center = new De(0, 0), this.rotation = 0, this.matrixAutoUpdate = true, this.matrix = new Ue(), this.generateMipmaps = true, this.mipmapsAutoUpdate = true, this.premultiplyAlpha = false, this.flipY = true, this.unpackAlignment = 4, this.colorSpace = h, this.userData = {}, this.updateRanges = [], this.version = 0, this.onUpdate = null, this.renderTarget = null, this.isRenderTargetTexture = false, this.isArrayTexture = !!(e && e.depth && e.depth > 1), this.pmremVersion = 0, this.isPMREMTexture = false, this.normalized = false;
  }
  get width() {
    return this.source.getSize(yl).x;
  }
  get height() {
    return this.source.getSize(yl).y;
  }
  get depth() {
    return this.source.getSize(yl).z;
  }
  get image() {
    return this.source.data;
  }
  set image(e) {
    this.source.data = e;
  }
  updateMatrix() {
    this.matrix.setUvTransform(this.offset.x, this.offset.y, this.repeat.x, this.repeat.y, this.rotation, this.center.x, this.center.y);
  }
  addUpdateRange(e, t) {
    this.updateRanges.push({ start: e, count: t });
  }
  clearUpdateRanges() {
    this.updateRanges.length = 0;
  }
  clone() {
    return new this.constructor().copy(this);
  }
  copy(e) {
    return this.name = e.name, this.source = e.source, this.mipmaps = e.mipmaps.slice(0), this.mapping = e.mapping, this.channel = e.channel, this.wrapS = e.wrapS, this.wrapT = e.wrapT, this.magFilter = e.magFilter, this.minFilter = e.minFilter, this.anisotropy = e.anisotropy, this.format = e.format, this.internalFormat = e.internalFormat, this.type = e.type, this.normalized = e.normalized, this.offset.copy(e.offset), this.repeat.copy(e.repeat), this.center.copy(e.center), this.rotation = e.rotation, this.matrixAutoUpdate = e.matrixAutoUpdate, this.matrix.copy(e.matrix), this.generateMipmaps = e.generateMipmaps, this.mipmapsAutoUpdate = e.mipmapsAutoUpdate, this.premultiplyAlpha = e.premultiplyAlpha, this.flipY = e.flipY, this.unpackAlignment = e.unpackAlignment, this.colorSpace = e.colorSpace, this.renderTarget = e.renderTarget, this.isRenderTargetTexture = e.isRenderTargetTexture, this.isPMREMTexture = e.isPMREMTexture, this.isArrayTexture = e.isArrayTexture, this.userData = JSON.parse(JSON.stringify(e.userData)), this.needsUpdate = true, this;
  }
  setValues(e) {
    for (let t in e) {
      let n = e[t];
      if (n === void 0) {
        Te(`Texture.setValues(): parameter '${t}' has value of undefined.`);
        continue;
      }
      let s = this[t];
      if (s === void 0) {
        Te(`Texture.setValues(): property '${t}' does not exist.`);
        continue;
      }
      s && n && s.isVector2 && n.isVector2 || s && n && s.isVector3 && n.isVector3 || s && n && s.isMatrix3 && n.isMatrix3 ? s.copy(n) : this[t] = n;
    }
  }
  toJSON(e) {
    let t = e === void 0 || typeof e == "string";
    if (!t && e.textures[this.uuid] !== void 0) return e.textures[this.uuid];
    let n = { metadata: { version: 4.7, type: "Texture", generator: "Texture.toJSON" }, uuid: this.uuid, name: this.name, image: this.source.toJSON(e).uuid, mapping: this.mapping, channel: this.channel, repeat: [this.repeat.x, this.repeat.y], offset: [this.offset.x, this.offset.y], center: [this.center.x, this.center.y], rotation: this.rotation, wrap: [this.wrapS, this.wrapT], format: this.format, internalFormat: this.internalFormat, type: this.type, normalized: this.normalized, colorSpace: this.colorSpace, minFilter: this.minFilter, magFilter: this.magFilter, anisotropy: this.anisotropy, flipY: this.flipY, generateMipmaps: this.generateMipmaps, mipmapsAutoUpdate: this.mipmapsAutoUpdate, premultiplyAlpha: this.premultiplyAlpha, unpackAlignment: this.unpackAlignment };
    return Object.keys(this.userData).length > 0 && (n.userData = this.userData), t || (e.textures[this.uuid] = n), n;
  }
  dispose() {
    this.dispatchEvent({ type: "dispose" });
  }
  transformUv(e) {
    if (this.mapping !== hc) return e;
    if (e.applyMatrix3(this.matrix), e.x < 0 || e.x > 1) switch (this.wrapS) {
      case Nn:
        e.x = e.x - Math.floor(e.x);
        break;
      case dn:
        e.x = e.x < 0 ? 0 : 1;
        break;
      case As:
        Math.abs(Math.floor(e.x) % 2) === 1 ? e.x = Math.ceil(e.x) - e.x : e.x = e.x - Math.floor(e.x);
        break;
    }
    if (e.y < 0 || e.y > 1) switch (this.wrapT) {
      case Nn:
        e.y = e.y - Math.floor(e.y);
        break;
      case dn:
        e.y = e.y < 0 ? 0 : 1;
        break;
      case As:
        Math.abs(Math.floor(e.y) % 2) === 1 ? e.y = Math.ceil(e.y) - e.y : e.y = e.y - Math.floor(e.y);
        break;
    }
    return this.flipY && (e.y = 1 - e.y), e;
  }
  set needsUpdate(e) {
    e === true && (this.version++, this.source.needsUpdate = true);
  }
  set needsPMREMUpdate(e) {
    e === true && this.pmremVersion++;
  }
};
bt.DEFAULT_IMAGE = null;
bt.DEFAULT_MAPPING = hc;
bt.DEFAULT_ANISOTROPY = 1;
var tt = (_d2 = class {
  constructor(e = 0, t = 0, n = 0, s = 1) {
    this.x = e, this.y = t, this.z = n, this.w = s;
  }
  get width() {
    return this.z;
  }
  set width(e) {
    this.z = e;
  }
  get height() {
    return this.w;
  }
  set height(e) {
    this.w = e;
  }
  set(e, t, n, s) {
    return this.x = e, this.y = t, this.z = n, this.w = s, this;
  }
  setScalar(e) {
    return this.x = e, this.y = e, this.z = e, this.w = e, this;
  }
  setX(e) {
    return this.x = e, this;
  }
  setY(e) {
    return this.y = e, this;
  }
  setZ(e) {
    return this.z = e, this;
  }
  setW(e) {
    return this.w = e, this;
  }
  setComponent(e, t) {
    switch (e) {
      case 0:
        this.x = t;
        break;
      case 1:
        this.y = t;
        break;
      case 2:
        this.z = t;
        break;
      case 3:
        this.w = t;
        break;
      default:
        throw new Error("THREE.Vector4: index is out of range: " + e);
    }
    return this;
  }
  getComponent(e) {
    switch (e) {
      case 0:
        return this.x;
      case 1:
        return this.y;
      case 2:
        return this.z;
      case 3:
        return this.w;
      default:
        throw new Error("THREE.Vector4: index is out of range: " + e);
    }
  }
  clone() {
    return new this.constructor(this.x, this.y, this.z, this.w);
  }
  copy(e) {
    return this.x = e.x, this.y = e.y, this.z = e.z, this.w = e.w !== void 0 ? e.w : 1, this;
  }
  add(e) {
    return this.x += e.x, this.y += e.y, this.z += e.z, this.w += e.w, this;
  }
  addScalar(e) {
    return this.x += e, this.y += e, this.z += e, this.w += e, this;
  }
  addVectors(e, t) {
    return this.x = e.x + t.x, this.y = e.y + t.y, this.z = e.z + t.z, this.w = e.w + t.w, this;
  }
  addScaledVector(e, t) {
    return this.x += e.x * t, this.y += e.y * t, this.z += e.z * t, this.w += e.w * t, this;
  }
  sub(e) {
    return this.x -= e.x, this.y -= e.y, this.z -= e.z, this.w -= e.w, this;
  }
  subScalar(e) {
    return this.x -= e, this.y -= e, this.z -= e, this.w -= e, this;
  }
  subVectors(e, t) {
    return this.x = e.x - t.x, this.y = e.y - t.y, this.z = e.z - t.z, this.w = e.w - t.w, this;
  }
  multiply(e) {
    return this.x *= e.x, this.y *= e.y, this.z *= e.z, this.w *= e.w, this;
  }
  multiplyScalar(e) {
    return this.x *= e, this.y *= e, this.z *= e, this.w *= e, this;
  }
  applyMatrix4(e) {
    let t = this.x, n = this.y, s = this.z, r = this.w, a = e.elements;
    return this.x = a[0] * t + a[4] * n + a[8] * s + a[12] * r, this.y = a[1] * t + a[5] * n + a[9] * s + a[13] * r, this.z = a[2] * t + a[6] * n + a[10] * s + a[14] * r, this.w = a[3] * t + a[7] * n + a[11] * s + a[15] * r, this;
  }
  divide(e) {
    return this.x /= e.x, this.y /= e.y, this.z /= e.z, this.w /= e.w, this;
  }
  divideScalar(e) {
    return this.multiplyScalar(1 / e);
  }
  setAxisAngleFromQuaternion(e) {
    this.w = 2 * Math.acos(e.w);
    let t = Math.sqrt(1 - e.w * e.w);
    return t < 1e-4 ? (this.x = 1, this.y = 0, this.z = 0) : (this.x = e.x / t, this.y = e.y / t, this.z = e.z / t), this;
  }
  setAxisAngleFromRotationMatrix(e) {
    let t, n, s, r, l = e.elements, c = l[0], h = l[4], u = l[8], d = l[1], f = l[5], g = l[9], y = l[2], m = l[6], p = l[10];
    if (Math.abs(h - d) < 0.01 && Math.abs(u - y) < 0.01 && Math.abs(g - m) < 0.01) {
      if (Math.abs(h + d) < 0.1 && Math.abs(u + y) < 0.1 && Math.abs(g + m) < 0.1 && Math.abs(c + f + p - 3) < 0.1) return this.set(1, 0, 0, 0), this;
      t = Math.PI;
      let E = (c + 1) / 2, S = (f + 1) / 2, w = (p + 1) / 2, A = (h + d) / 4, _ = (u + y) / 4, b = (g + m) / 4;
      return E > S && E > w ? E < 0.01 ? (n = 0, s = 0.707106781, r = 0.707106781) : (n = Math.sqrt(E), s = A / n, r = _ / n) : S > w ? S < 0.01 ? (n = 0.707106781, s = 0, r = 0.707106781) : (s = Math.sqrt(S), n = A / s, r = b / s) : w < 0.01 ? (n = 0.707106781, s = 0.707106781, r = 0) : (r = Math.sqrt(w), n = _ / r, s = b / r), this.set(n, s, r, t), this;
    }
    let M = Math.sqrt((m - g) * (m - g) + (u - y) * (u - y) + (d - h) * (d - h));
    return Math.abs(M) < 1e-3 && (M = 1), this.x = (m - g) / M, this.y = (u - y) / M, this.z = (d - h) / M, this.w = Math.acos((c + f + p - 1) / 2), this;
  }
  setFromMatrixPosition(e) {
    let t = e.elements;
    return this.x = t[12], this.y = t[13], this.z = t[14], this.w = t[15], this;
  }
  min(e) {
    return this.x = Math.min(this.x, e.x), this.y = Math.min(this.y, e.y), this.z = Math.min(this.z, e.z), this.w = Math.min(this.w, e.w), this;
  }
  max(e) {
    return this.x = Math.max(this.x, e.x), this.y = Math.max(this.y, e.y), this.z = Math.max(this.z, e.z), this.w = Math.max(this.w, e.w), this;
  }
  clamp(e, t) {
    return this.x = Xe(this.x, e.x, t.x), this.y = Xe(this.y, e.y, t.y), this.z = Xe(this.z, e.z, t.z), this.w = Xe(this.w, e.w, t.w), this;
  }
  clampScalar(e, t) {
    return this.x = Xe(this.x, e, t), this.y = Xe(this.y, e, t), this.z = Xe(this.z, e, t), this.w = Xe(this.w, e, t), this;
  }
  clampLength(e, t) {
    let n = this.length();
    return this.divideScalar(n || 1).multiplyScalar(Xe(n, e, t));
  }
  floor() {
    return this.x = Math.floor(this.x), this.y = Math.floor(this.y), this.z = Math.floor(this.z), this.w = Math.floor(this.w), this;
  }
  ceil() {
    return this.x = Math.ceil(this.x), this.y = Math.ceil(this.y), this.z = Math.ceil(this.z), this.w = Math.ceil(this.w), this;
  }
  round() {
    return this.x = Math.round(this.x), this.y = Math.round(this.y), this.z = Math.round(this.z), this.w = Math.round(this.w), this;
  }
  roundToZero() {
    return this.x = Math.trunc(this.x), this.y = Math.trunc(this.y), this.z = Math.trunc(this.z), this.w = Math.trunc(this.w), this;
  }
  negate() {
    return this.x = -this.x, this.y = -this.y, this.z = -this.z, this.w = -this.w, this;
  }
  dot(e) {
    return this.x * e.x + this.y * e.y + this.z * e.z + this.w * e.w;
  }
  lengthSq() {
    return this.x * this.x + this.y * this.y + this.z * this.z + this.w * this.w;
  }
  length() {
    return Math.sqrt(this.x * this.x + this.y * this.y + this.z * this.z + this.w * this.w);
  }
  manhattanLength() {
    return Math.abs(this.x) + Math.abs(this.y) + Math.abs(this.z) + Math.abs(this.w);
  }
  normalize() {
    return this.divideScalar(this.length() || 1);
  }
  setLength(e) {
    return this.normalize().multiplyScalar(e);
  }
  lerp(e, t) {
    return this.x += (e.x - this.x) * t, this.y += (e.y - this.y) * t, this.z += (e.z - this.z) * t, this.w += (e.w - this.w) * t, this;
  }
  lerpVectors(e, t, n) {
    return this.x = e.x + (t.x - e.x) * n, this.y = e.y + (t.y - e.y) * n, this.z = e.z + (t.z - e.z) * n, this.w = e.w + (t.w - e.w) * n, this;
  }
  equals(e) {
    return e.x === this.x && e.y === this.y && e.z === this.z && e.w === this.w;
  }
  fromArray(e, t = 0) {
    return this.x = e[t], this.y = e[t + 1], this.z = e[t + 2], this.w = e[t + 3], this;
  }
  toArray(e = [], t = 0) {
    return e[t] = this.x, e[t + 1] = this.y, e[t + 2] = this.z, e[t + 3] = this.w, e;
  }
  fromBufferAttribute(e, t) {
    return this.x = e.getX(t), this.y = e.getY(t), this.z = e.getZ(t), this.w = e.getW(t), this;
  }
  random() {
    return this.x = Math.random(), this.y = Math.random(), this.z = Math.random(), this.w = Math.random(), this;
  }
  *[Symbol.iterator]() {
    yield this.x, yield this.y, yield this.z, yield this.w;
  }
}, _d2.prototype.isVector4 = true, _d2), Ga = class extends Tn {
  constructor(e = 1, t = 1, n = {}) {
    super(), n = Object.assign({ generateMipmaps: false, internalFormat: null, minFilter: St, depthBuffer: true, stencilBuffer: false, resolveColorBuffer: true, resolveDepthBuffer: true, resolveStencilBuffer: true, storeMultisampledColorBuffer: true, storeMultisampledDepthBuffer: true, storeMultisampledStencilBuffer: true, depthTexture: null, samples: 0, count: 1, depth: 1, multiview: false, useArrayDepthTexture: false }, n), this.isRenderTarget = true, this.width = e, this.height = t, this.depth = n.depth, this.scissor = new tt(0, 0, e, t), this.scissorTest = false, this.viewport = new tt(0, 0, e, t), this.textures = [];
    let s = n.count;
    for (let r = 0; r < s; r++) this.textures[r] = new bt({ width: e, height: t, depth: n.depth }), this.textures[r].isRenderTargetTexture = true, this.textures[r].renderTarget = this;
    this._setTextureOptions(n), this.depthBuffer = n.depthBuffer, this.stencilBuffer = n.stencilBuffer, this.resolveColorBuffer = n.resolveColorBuffer, this.resolveDepthBuffer = n.resolveDepthBuffer, this.resolveStencilBuffer = n.resolveStencilBuffer, this.storeMultisampledColorBuffer = n.storeMultisampledColorBuffer, this.storeMultisampledDepthBuffer = n.storeMultisampledDepthBuffer, this.storeMultisampledStencilBuffer = n.storeMultisampledStencilBuffer, this._depthTexture = null, this.depthTexture = n.depthTexture, this.samples = n.samples, this.multiview = n.multiview, this.useArrayDepthTexture = n.useArrayDepthTexture;
  }
  _setTextureOptions(e = {}) {
    let t = { minFilter: St, generateMipmaps: false, flipY: false, internalFormat: null };
    e.mapping !== void 0 && (t.mapping = e.mapping), e.wrapS !== void 0 && (t.wrapS = e.wrapS), e.wrapT !== void 0 && (t.wrapT = e.wrapT), e.wrapR !== void 0 && (t.wrapR = e.wrapR), e.magFilter !== void 0 && (t.magFilter = e.magFilter), e.minFilter !== void 0 && (t.minFilter = e.minFilter), e.format !== void 0 && (t.format = e.format), e.type !== void 0 && (t.type = e.type), e.anisotropy !== void 0 && (t.anisotropy = e.anisotropy), e.colorSpace !== void 0 && (t.colorSpace = e.colorSpace), e.flipY !== void 0 && (t.flipY = e.flipY), e.generateMipmaps !== void 0 && (t.generateMipmaps = e.generateMipmaps), e.mipmapsAutoUpdate !== void 0 && (t.mipmapsAutoUpdate = e.mipmapsAutoUpdate), e.internalFormat !== void 0 && (t.internalFormat = e.internalFormat);
    for (let n = 0; n < this.textures.length; n++) this.textures[n].setValues(t);
  }
  get texture() {
    return this.textures[0];
  }
  set texture(e) {
    this.textures[0] = e;
  }
  set depthTexture(e) {
    this._depthTexture !== null && this._depthTexture.renderTarget === this && (this._depthTexture.renderTarget = null), e !== null && e.renderTarget === null && (e.renderTarget = this), this._depthTexture = e;
  }
  get depthTexture() {
    return this._depthTexture;
  }
  setSize(e, t, n = 1) {
    if (this.width !== e || this.height !== t || this.depth !== n) {
      this.width = e, this.height = t, this.depth = n;
      for (let s = 0, r = this.textures.length; s < r; s++) this.textures[s].image.width = e, this.textures[s].image.height = t, this.textures[s].image.depth = n, this.textures[s].isData3DTexture !== true && (this.textures[s].isArrayTexture = this.textures[s].image.depth > 1);
      this.dispose();
    }
    this.viewport.set(0, 0, e, t), this.scissor.set(0, 0, e, t);
  }
  clone() {
    return new this.constructor().copy(this);
  }
  copy(e) {
    this.width = e.width, this.height = e.height, this.depth = e.depth, this.scissor.copy(e.scissor), this.scissorTest = e.scissorTest, this.viewport.copy(e.viewport), this.textures.length = 0;
    for (let t = 0, n = e.textures.length; t < n; t++) {
      this.textures[t] = e.textures[t].clone(), this.textures[t].isRenderTargetTexture = true, this.textures[t].renderTarget = this;
      let s = Object.assign({}, e.textures[t].image);
      this.textures[t].source = new Cs(s);
    }
    if (this.depthBuffer = e.depthBuffer, this.stencilBuffer = e.stencilBuffer, this.resolveColorBuffer = e.resolveColorBuffer, this.resolveDepthBuffer = e.resolveDepthBuffer, this.resolveStencilBuffer = e.resolveStencilBuffer, this.storeMultisampledColorBuffer = e.storeMultisampledColorBuffer, this.storeMultisampledDepthBuffer = e.storeMultisampledDepthBuffer, this.storeMultisampledStencilBuffer = e.storeMultisampledStencilBuffer, e.depthTexture !== null) if (e.depthTexture.renderTarget === e) {
      let t = e.depthTexture.clone();
      t.renderTarget = null, this.depthTexture = t;
    } else this.depthTexture = e.depthTexture;
    else this.depthTexture = null;
    return this.samples = e.samples, this.multiview = e.multiview, this.useArrayDepthTexture = e.useArrayDepthTexture, this;
  }
  dispose() {
    this.dispatchEvent({ type: "dispose" });
  }
}, nn = class extends Ga {
  constructor(e = 1, t = 1, n = {}) {
    super(e, t, n), this.isWebGLRenderTarget = true;
  }
}, _r = class extends bt {
  constructor(e = null, t = 1, n = 1, s = 1) {
    super(null), this.isDataArrayTexture = true, this.image = { data: e, width: t, height: n, depth: s }, this.magFilter = pt, this.minFilter = pt, this.wrapR = dn, this.generateMipmaps = false, this.flipY = false, this.unpackAlignment = 1, this.layerUpdates = /* @__PURE__ */ new Set();
  }
  copy(e) {
    return super.copy(e), this.wrapR = e.wrapR, this;
  }
  addLayerUpdate(e) {
    this.layerUpdates.add(e);
  }
  clearLayerUpdates() {
    this.layerUpdates.clear();
  }
};
var Va = class extends bt {
  constructor(e = null, t = 1, n = 1, s = 1) {
    super(null), this.isData3DTexture = true, this.image = { data: e, width: t, height: n, depth: s }, this.magFilter = pt, this.minFilter = pt, this.wrapR = dn, this.generateMipmaps = false, this.flipY = false, this.unpackAlignment = 1;
  }
  copy(e) {
    return super.copy(e), this.wrapR = e.wrapR, this;
  }
};
var Ne = (_e = class {
  constructor(e, t, n, s, r, a, o, l, c, h, u, d, f, g, y, m) {
    this.elements = [1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1], e !== void 0 && this.set(e, t, n, s, r, a, o, l, c, h, u, d, f, g, y, m);
  }
  set(e, t, n, s, r, a, o, l, c, h, u, d, f, g, y, m) {
    let p = this.elements;
    return p[0] = e, p[4] = t, p[8] = n, p[12] = s, p[1] = r, p[5] = a, p[9] = o, p[13] = l, p[2] = c, p[6] = h, p[10] = u, p[14] = d, p[3] = f, p[7] = g, p[11] = y, p[15] = m, this;
  }
  identity() {
    return this.set(1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1), this;
  }
  clone() {
    return new _e().fromArray(this.elements);
  }
  copy(e) {
    let t = this.elements, n = e.elements;
    return t[0] = n[0], t[1] = n[1], t[2] = n[2], t[3] = n[3], t[4] = n[4], t[5] = n[5], t[6] = n[6], t[7] = n[7], t[8] = n[8], t[9] = n[9], t[10] = n[10], t[11] = n[11], t[12] = n[12], t[13] = n[13], t[14] = n[14], t[15] = n[15], this;
  }
  copyPosition(e) {
    let t = this.elements, n = e.elements;
    return t[12] = n[12], t[13] = n[13], t[14] = n[14], this;
  }
  setFromMatrix3(e) {
    let t = e.elements;
    return this.set(t[0], t[3], t[6], 0, t[1], t[4], t[7], 0, t[2], t[5], t[8], 0, 0, 0, 0, 1), this;
  }
  extractBasis(e, t, n) {
    return this.determinantAffine() === 0 ? (e.set(1, 0, 0), t.set(0, 1, 0), n.set(0, 0, 1), this) : (e.setFromMatrixColumn(this, 0), t.setFromMatrixColumn(this, 1), n.setFromMatrixColumn(this, 2), this);
  }
  makeBasis(e, t, n) {
    return this.set(e.x, t.x, n.x, 0, e.y, t.y, n.y, 0, e.z, t.z, n.z, 0, 0, 0, 0, 1), this;
  }
  extractRotation(e) {
    if (e.determinantAffine() === 0) return this.identity();
    let t = this.elements, n = e.elements, s = 1 / as.setFromMatrixColumn(e, 0).length(), r = 1 / as.setFromMatrixColumn(e, 1).length(), a = 1 / as.setFromMatrixColumn(e, 2).length();
    return t[0] = n[0] * s, t[1] = n[1] * s, t[2] = n[2] * s, t[3] = 0, t[4] = n[4] * r, t[5] = n[5] * r, t[6] = n[6] * r, t[7] = 0, t[8] = n[8] * a, t[9] = n[9] * a, t[10] = n[10] * a, t[11] = 0, t[12] = 0, t[13] = 0, t[14] = 0, t[15] = 1, this;
  }
  makeRotationFromEuler(e) {
    let t = this.elements, n = e.x, s = e.y, r = e.z, a = Math.cos(n), o = Math.sin(n), l = Math.cos(s), c = Math.sin(s), h = Math.cos(r), u = Math.sin(r);
    if (e.order === "XYZ") {
      let d = a * h, f = a * u, g = o * h, y = o * u;
      t[0] = l * h, t[4] = -l * u, t[8] = c, t[1] = f + g * c, t[5] = d - y * c, t[9] = -o * l, t[2] = y - d * c, t[6] = g + f * c, t[10] = a * l;
    } else if (e.order === "YXZ") {
      let d = l * h, f = l * u, g = c * h, y = c * u;
      t[0] = d + y * o, t[4] = g * o - f, t[8] = a * c, t[1] = a * u, t[5] = a * h, t[9] = -o, t[2] = f * o - g, t[6] = y + d * o, t[10] = a * l;
    } else if (e.order === "ZXY") {
      let d = l * h, f = l * u, g = c * h, y = c * u;
      t[0] = d - y * o, t[4] = -a * u, t[8] = g + f * o, t[1] = f + g * o, t[5] = a * h, t[9] = y - d * o, t[2] = -a * c, t[6] = o, t[10] = a * l;
    } else if (e.order === "ZYX") {
      let d = a * h, f = a * u, g = o * h, y = o * u;
      t[0] = l * h, t[4] = g * c - f, t[8] = d * c + y, t[1] = l * u, t[5] = y * c + d, t[9] = f * c - g, t[2] = -c, t[6] = o * l, t[10] = a * l;
    } else if (e.order === "YZX") {
      let d = a * l, f = a * c, g = o * l, y = o * c;
      t[0] = l * h, t[4] = y - d * u, t[8] = g * u + f, t[1] = u, t[5] = a * h, t[9] = -o * h, t[2] = -c * h, t[6] = f * u + g, t[10] = d - y * u;
    } else if (e.order === "XZY") {
      let d = a * l, f = a * c, g = o * l, y = o * c;
      t[0] = l * h, t[4] = -u, t[8] = c * h, t[1] = d * u + y, t[5] = a * h, t[9] = f * u - g, t[2] = g * u - f, t[6] = o * h, t[10] = y * u + d;
    }
    return t[3] = 0, t[7] = 0, t[11] = 0, t[12] = 0, t[13] = 0, t[14] = 0, t[15] = 1, this;
  }
  makeRotationFromQuaternion(e) {
    return this.compose(ap, e, op);
  }
  lookAt(e, t, n) {
    let s = this.elements;
    return en.subVectors(e, t), en.lengthSq() === 0 && (en.z = 1), en.normalize(), fi.crossVectors(n, en), fi.lengthSq() === 0 && (Math.abs(n.z) === 1 ? en.x += 1e-4 : en.z += 1e-4, en.normalize(), fi.crossVectors(n, en)), fi.normalize(), sa.crossVectors(en, fi), s[0] = fi.x, s[4] = sa.x, s[8] = en.x, s[1] = fi.y, s[5] = sa.y, s[9] = en.y, s[2] = fi.z, s[6] = sa.z, s[10] = en.z, this;
  }
  multiply(e) {
    return this.multiplyMatrices(this, e);
  }
  premultiply(e) {
    return this.multiplyMatrices(e, this);
  }
  multiplyMatrices(e, t) {
    let n = e.elements, s = t.elements, r = this.elements, a = n[0], o = n[4], l = n[8], c = n[12], h = n[1], u = n[5], d = n[9], f = n[13], g = n[2], y = n[6], m = n[10], p = n[14], M = n[3], E = n[7], S = n[11], w = n[15], A = s[0], _ = s[4], b = s[8], O = s[12], P = s[1], D = s[5], H = s[9], Y = s[13], I = s[2], X = s[6], $ = s[10], G = s[14], ne = s[3], W = s[7], Q = s[11], ee = s[15];
    return r[0] = a * A + o * P + l * I + c * ne, r[4] = a * _ + o * D + l * X + c * W, r[8] = a * b + o * H + l * $ + c * Q, r[12] = a * O + o * Y + l * G + c * ee, r[1] = h * A + u * P + d * I + f * ne, r[5] = h * _ + u * D + d * X + f * W, r[9] = h * b + u * H + d * $ + f * Q, r[13] = h * O + u * Y + d * G + f * ee, r[2] = g * A + y * P + m * I + p * ne, r[6] = g * _ + y * D + m * X + p * W, r[10] = g * b + y * H + m * $ + p * Q, r[14] = g * O + y * Y + m * G + p * ee, r[3] = M * A + E * P + S * I + w * ne, r[7] = M * _ + E * D + S * X + w * W, r[11] = M * b + E * H + S * $ + w * Q, r[15] = M * O + E * Y + S * G + w * ee, this;
  }
  multiplyScalar(e) {
    let t = this.elements;
    return t[0] *= e, t[4] *= e, t[8] *= e, t[12] *= e, t[1] *= e, t[5] *= e, t[9] *= e, t[13] *= e, t[2] *= e, t[6] *= e, t[10] *= e, t[14] *= e, t[3] *= e, t[7] *= e, t[11] *= e, t[15] *= e, this;
  }
  determinant() {
    let e = this.elements, t = e[0], n = e[4], s = e[8], r = e[12], a = e[1], o = e[5], l = e[9], c = e[13], h = e[2], u = e[6], d = e[10], f = e[14], g = e[3], y = e[7], m = e[11], p = e[15], M = l * f - c * d, E = o * f - c * u, S = o * d - l * u, w = a * f - c * h, A = a * d - l * h, _ = a * u - o * h;
    return t * (y * M - m * E + p * S) - n * (g * M - m * w + p * A) + s * (g * E - y * w + p * _) - r * (g * S - y * A + m * _);
  }
  determinantAffine() {
    let e = this.elements, t = e[0], n = e[4], s = e[8], r = e[1], a = e[5], o = e[9], l = e[2], c = e[6], h = e[10];
    return t * (a * h - o * c) - n * (r * h - o * l) + s * (r * c - a * l);
  }
  transpose() {
    let e = this.elements, t;
    return t = e[1], e[1] = e[4], e[4] = t, t = e[2], e[2] = e[8], e[8] = t, t = e[6], e[6] = e[9], e[9] = t, t = e[3], e[3] = e[12], e[12] = t, t = e[7], e[7] = e[13], e[13] = t, t = e[11], e[11] = e[14], e[14] = t, this;
  }
  setPosition(e, t, n) {
    let s = this.elements;
    return e.isVector3 ? (s[12] = e.x, s[13] = e.y, s[14] = e.z) : (s[12] = e, s[13] = t, s[14] = n), this;
  }
  invert() {
    let e = this.elements, t = e[0], n = e[1], s = e[2], r = e[3], a = e[4], o = e[5], l = e[6], c = e[7], h = e[8], u = e[9], d = e[10], f = e[11], g = e[12], y = e[13], m = e[14], p = e[15], M = t * o - n * a, E = t * l - s * a, S = t * c - r * a, w = n * l - s * o, A = n * c - r * o, _ = s * c - r * l, b = h * y - u * g, O = h * m - d * g, P = h * p - f * g, D = u * m - d * y, H = u * p - f * y, Y = d * p - f * m, I = M * Y - E * H + S * D + w * P - A * O + _ * b;
    if (I === 0) return this.set(0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0);
    let X = 1 / I;
    return e[0] = (o * Y - l * H + c * D) * X, e[1] = (s * H - n * Y - r * D) * X, e[2] = (y * _ - m * A + p * w) * X, e[3] = (d * A - u * _ - f * w) * X, e[4] = (l * P - a * Y - c * O) * X, e[5] = (t * Y - s * P + r * O) * X, e[6] = (m * S - g * _ - p * E) * X, e[7] = (h * _ - d * S + f * E) * X, e[8] = (a * H - o * P + c * b) * X, e[9] = (n * P - t * H - r * b) * X, e[10] = (g * A - y * S + p * M) * X, e[11] = (u * S - h * A - f * M) * X, e[12] = (o * O - a * D - l * b) * X, e[13] = (t * D - n * O + s * b) * X, e[14] = (y * E - g * w - m * M) * X, e[15] = (h * w - u * E + d * M) * X, this;
  }
  scale(e) {
    let t = this.elements, n = e.x, s = e.y, r = e.z;
    return t[0] *= n, t[4] *= s, t[8] *= r, t[1] *= n, t[5] *= s, t[9] *= r, t[2] *= n, t[6] *= s, t[10] *= r, t[3] *= n, t[7] *= s, t[11] *= r, this;
  }
  getMaxScaleOnAxis() {
    let e = this.elements, t = e[0] * e[0] + e[1] * e[1] + e[2] * e[2], n = e[4] * e[4] + e[5] * e[5] + e[6] * e[6], s = e[8] * e[8] + e[9] * e[9] + e[10] * e[10];
    return Math.sqrt(Math.max(t, n, s));
  }
  makeTranslation(e, t, n) {
    return e.isVector3 ? this.set(1, 0, 0, e.x, 0, 1, 0, e.y, 0, 0, 1, e.z, 0, 0, 0, 1) : this.set(1, 0, 0, e, 0, 1, 0, t, 0, 0, 1, n, 0, 0, 0, 1), this;
  }
  makeRotationX(e) {
    let t = Math.cos(e), n = Math.sin(e);
    return this.set(1, 0, 0, 0, 0, t, -n, 0, 0, n, t, 0, 0, 0, 0, 1), this;
  }
  makeRotationY(e) {
    let t = Math.cos(e), n = Math.sin(e);
    return this.set(t, 0, n, 0, 0, 1, 0, 0, -n, 0, t, 0, 0, 0, 0, 1), this;
  }
  makeRotationZ(e) {
    let t = Math.cos(e), n = Math.sin(e);
    return this.set(t, -n, 0, 0, n, t, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1), this;
  }
  makeRotationAxis(e, t) {
    let n = Math.cos(t), s = Math.sin(t), r = 1 - n, a = e.x, o = e.y, l = e.z, c = r * a, h = r * o;
    return this.set(c * a + n, c * o - s * l, c * l + s * o, 0, c * o + s * l, h * o + n, h * l - s * a, 0, c * l - s * o, h * l + s * a, r * l * l + n, 0, 0, 0, 0, 1), this;
  }
  makeScale(e, t, n) {
    return this.set(e, 0, 0, 0, 0, t, 0, 0, 0, 0, n, 0, 0, 0, 0, 1), this;
  }
  makeShear(e, t, n, s, r, a) {
    return this.set(1, n, r, 0, e, 1, a, 0, t, s, 1, 0, 0, 0, 0, 1), this;
  }
  compose(e, t, n) {
    let s = this.elements, r = t._x, a = t._y, o = t._z, l = t._w, c = r + r, h = a + a, u = o + o, d = r * c, f = r * h, g = r * u, y = a * h, m = a * u, p = o * u, M = l * c, E = l * h, S = l * u, w = n.x, A = n.y, _ = n.z;
    return s[0] = (1 - (y + p)) * w, s[1] = (f + S) * w, s[2] = (g - E) * w, s[3] = 0, s[4] = (f - S) * A, s[5] = (1 - (d + p)) * A, s[6] = (m + M) * A, s[7] = 0, s[8] = (g + E) * _, s[9] = (m - M) * _, s[10] = (1 - (d + y)) * _, s[11] = 0, s[12] = e.x, s[13] = e.y, s[14] = e.z, s[15] = 1, this;
  }
  decompose(e, t, n) {
    let s = this.elements;
    e.x = s[12], e.y = s[13], e.z = s[14];
    let r = this.determinantAffine();
    if (r === 0) return n.set(1, 1, 1), t.identity(), this;
    let a = as.set(s[0], s[1], s[2]).length(), o = as.set(s[4], s[5], s[6]).length(), l = as.set(s[8], s[9], s[10]).length();
    r < 0 && (a = -a), yn.copy(this);
    let c = 1 / a, h = 1 / o, u = 1 / l;
    return yn.elements[0] *= c, yn.elements[1] *= c, yn.elements[2] *= c, yn.elements[4] *= h, yn.elements[5] *= h, yn.elements[6] *= h, yn.elements[8] *= u, yn.elements[9] *= u, yn.elements[10] *= u, t.setFromRotationMatrix(yn), n.x = a, n.y = o, n.z = l, this;
  }
  makePerspective(e, t, n, s, r, a, o = fn, l = false) {
    let c = this.elements, h = 2 * r / (t - e), u = 2 * r / (n - s), d = (t + e) / (t - e), f = (n + s) / (n - s), g, y;
    if (l) g = r / (a - r), y = a * r / (a - r);
    else if (o === fn) g = -(a + r) / (a - r), y = -2 * a * r / (a - r);
    else if (o === Es) g = -a / (a - r), y = -a * r / (a - r);
    else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: " + o);
    return c[0] = h, c[4] = 0, c[8] = d, c[12] = 0, c[1] = 0, c[5] = u, c[9] = f, c[13] = 0, c[2] = 0, c[6] = 0, c[10] = g, c[14] = y, c[3] = 0, c[7] = 0, c[11] = -1, c[15] = 0, this;
  }
  makeOrthographic(e, t, n, s, r, a, o = fn, l = false) {
    let c = this.elements, h = 2 / (t - e), u = 2 / (n - s), d = -(t + e) / (t - e), f = -(n + s) / (n - s), g, y;
    if (l) g = 1 / (a - r), y = a / (a - r);
    else if (o === fn) g = -2 / (a - r), y = -(a + r) / (a - r);
    else if (o === Es) g = -1 / (a - r), y = -r / (a - r);
    else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: " + o);
    return c[0] = h, c[4] = 0, c[8] = 0, c[12] = d, c[1] = 0, c[5] = u, c[9] = 0, c[13] = f, c[2] = 0, c[6] = 0, c[10] = g, c[14] = y, c[3] = 0, c[7] = 0, c[11] = 0, c[15] = 1, this;
  }
  equals(e) {
    let t = this.elements, n = e.elements;
    for (let s = 0; s < 16; s++) if (t[s] !== n[s]) return false;
    return true;
  }
  fromArray(e, t = 0) {
    for (let n = 0; n < 16; n++) this.elements[n] = e[n + t];
    return this;
  }
  toArray(e = [], t = 0) {
    let n = this.elements;
    return e[t] = n[0], e[t + 1] = n[1], e[t + 2] = n[2], e[t + 3] = n[3], e[t + 4] = n[4], e[t + 5] = n[5], e[t + 6] = n[6], e[t + 7] = n[7], e[t + 8] = n[8], e[t + 9] = n[9], e[t + 10] = n[10], e[t + 11] = n[11], e[t + 12] = n[12], e[t + 13] = n[13], e[t + 14] = n[14], e[t + 15] = n[15], e;
  }
}, _e.prototype.isMatrix4 = true, _e), as = new N(), yn = new Ne(), ap = new N(0, 0, 0), op = new N(1, 1, 1), fi = new N(), sa = new N(), en = new N(), qh = new Ne(), Yh = new zt(), ei = class i2 {
  constructor(e = 0, t = 0, n = 0, s = i2.DEFAULT_ORDER) {
    this.isEuler = true, this._x = e, this._y = t, this._z = n, this._order = s;
  }
  get x() {
    return this._x;
  }
  set x(e) {
    this._x = e, this._onChangeCallback();
  }
  get y() {
    return this._y;
  }
  set y(e) {
    this._y = e, this._onChangeCallback();
  }
  get z() {
    return this._z;
  }
  set z(e) {
    this._z = e, this._onChangeCallback();
  }
  get order() {
    return this._order;
  }
  set order(e) {
    this._order = e, this._onChangeCallback();
  }
  set(e, t, n, s = this._order) {
    return this._x = e, this._y = t, this._z = n, this._order = s, this._onChangeCallback(), this;
  }
  clone() {
    return new this.constructor(this._x, this._y, this._z, this._order);
  }
  copy(e) {
    return this._x = e._x, this._y = e._y, this._z = e._z, this._order = e._order, this._onChangeCallback(), this;
  }
  setFromRotationMatrix(e, t = this._order, n = true) {
    let s = e.elements, r = s[0], a = s[4], o = s[8], l = s[1], c = s[5], h = s[9], u = s[2], d = s[6], f = s[10];
    switch (t) {
      case "XYZ":
        this._y = Math.asin(Xe(o, -1, 1)), Math.abs(o) < 0.9999999 ? (this._x = Math.atan2(-h, f), this._z = Math.atan2(-a, r)) : (this._x = Math.atan2(d, c), this._z = 0);
        break;
      case "YXZ":
        this._x = Math.asin(-Xe(h, -1, 1)), Math.abs(h) < 0.9999999 ? (this._y = Math.atan2(o, f), this._z = Math.atan2(l, c)) : (this._y = Math.atan2(-u, r), this._z = 0);
        break;
      case "ZXY":
        this._x = Math.asin(Xe(d, -1, 1)), Math.abs(d) < 0.9999999 ? (this._y = Math.atan2(-u, f), this._z = Math.atan2(-a, c)) : (this._y = 0, this._z = Math.atan2(l, r));
        break;
      case "ZYX":
        this._y = Math.asin(-Xe(u, -1, 1)), Math.abs(u) < 0.9999999 ? (this._x = Math.atan2(d, f), this._z = Math.atan2(l, r)) : (this._x = 0, this._z = Math.atan2(-a, c));
        break;
      case "YZX":
        this._z = Math.asin(Xe(l, -1, 1)), Math.abs(l) < 0.9999999 ? (this._x = Math.atan2(-h, c), this._y = Math.atan2(-u, r)) : (this._x = 0, this._y = Math.atan2(o, f));
        break;
      case "XZY":
        this._z = Math.asin(-Xe(a, -1, 1)), Math.abs(a) < 0.9999999 ? (this._x = Math.atan2(d, c), this._y = Math.atan2(o, r)) : (this._x = Math.atan2(-h, f), this._y = 0);
        break;
      default:
        Te("Euler: .setFromRotationMatrix() encountered an unknown order: " + t);
    }
    return this._order = t, n === true && this._onChangeCallback(), this;
  }
  setFromQuaternion(e, t, n) {
    return qh.makeRotationFromQuaternion(e), this.setFromRotationMatrix(qh, t, n);
  }
  setFromVector3(e, t = this._order) {
    return this.set(e.x, e.y, e.z, t);
  }
  reorder(e) {
    return Yh.setFromEuler(this), this.setFromQuaternion(Yh, e);
  }
  equals(e) {
    return e._x === this._x && e._y === this._y && e._z === this._z && e._order === this._order;
  }
  fromArray(e) {
    return this._x = e[0], this._y = e[1], this._z = e[2], e[3] !== void 0 && (this._order = e[3]), this._onChangeCallback(), this;
  }
  toArray(e = [], t = 0) {
    return e[t] = this._x, e[t + 1] = this._y, e[t + 2] = this._z, e[t + 3] = this._order, e;
  }
  _onChange(e) {
    return this._onChangeCallback = e, this;
  }
  _onChangeCallback() {
  }
  *[Symbol.iterator]() {
    yield this._x, yield this._y, yield this._z, yield this._order;
  }
};
ei.DEFAULT_ORDER = "XYZ";
var xr = class {
  constructor() {
    this.mask = 1;
  }
  set(e) {
    this.mask = (1 << e | 0) >>> 0;
  }
  enable(e) {
    this.mask |= 1 << e | 0;
  }
  enableAll() {
    this.mask = -1;
  }
  toggle(e) {
    this.mask ^= 1 << e | 0;
  }
  disable(e) {
    this.mask &= ~(1 << e | 0);
  }
  disableAll() {
    this.mask = 0;
  }
  test(e) {
    return (this.mask & e.mask) !== 0;
  }
  isEnabled(e) {
    return (this.mask & (1 << e | 0)) !== 0;
  }
}, lp = 0, Kh = new N(), os = new zt(), Xn = new Ne(), ra = new N(), er = new N(), cp = new N(), hp = new zt(), Zh = new N(1, 0, 0), Jh = new N(0, 1, 0), $h = new N(0, 0, 1), jh = { type: "added" }, up = { type: "removed" }, ls = { type: "childadded", child: null }, Ml = { type: "childremoved", child: null }, lt = class i3 extends Tn {
  constructor() {
    super(), this.isObject3D = true, Object.defineProperty(this, "id", { value: lp++ }), this.uuid = Bn(), this.name = "", this.type = "Object3D", this.parent = null, this.children = [], this.up = i3.DEFAULT_UP.clone();
    let e = new N(), t = new ei(), n = new zt(), s = new N(1, 1, 1);
    function r() {
      n.setFromEuler(t, false);
    }
    function a() {
      t.setFromQuaternion(n, void 0, false);
    }
    t._onChange(r), n._onChange(a), Object.defineProperties(this, { position: { configurable: true, enumerable: true, value: e }, rotation: { configurable: true, enumerable: true, value: t }, quaternion: { configurable: true, enumerable: true, value: n }, scale: { configurable: true, enumerable: true, value: s }, modelViewMatrix: { value: new Ne() }, normalMatrix: { value: new Ue() } }), this.matrix = new Ne(), this.matrixWorld = new Ne(), this.matrixAutoUpdate = i3.DEFAULT_MATRIX_AUTO_UPDATE, this.matrixWorldAutoUpdate = i3.DEFAULT_MATRIX_WORLD_AUTO_UPDATE, this.matrixWorldNeedsUpdate = false, this.layers = new xr(), this.visible = true, this.castShadow = false, this.receiveShadow = false, this.frustumCulled = true, this.renderOrder = 0, this.animations = [], this.customDepthMaterial = void 0, this.customDistanceMaterial = void 0, this.static = false, this.userData = {}, this.pivot = null;
  }
  onBeforeShadow() {
  }
  onAfterShadow() {
  }
  onBeforeRender() {
  }
  onAfterRender() {
  }
  applyMatrix4(e) {
    this.matrixAutoUpdate && this.updateMatrix(), this.matrix.premultiply(e), this.matrix.decompose(this.position, this.quaternion, this.scale), this.pivot !== null && this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot);
  }
  applyQuaternion(e) {
    return this.quaternion.premultiply(e), this;
  }
  setRotationFromAxisAngle(e, t) {
    this.quaternion.setFromAxisAngle(e, t);
  }
  setRotationFromEuler(e) {
    this.quaternion.setFromEuler(e, true);
  }
  setRotationFromMatrix(e) {
    this.quaternion.setFromRotationMatrix(e);
  }
  setRotationFromQuaternion(e) {
    this.quaternion.copy(e);
  }
  rotateOnAxis(e, t) {
    return os.setFromAxisAngle(e, t), this.quaternion.multiply(os), this;
  }
  rotateOnWorldAxis(e, t) {
    return os.setFromAxisAngle(e, t), this.quaternion.premultiply(os), this;
  }
  rotateX(e) {
    return this.rotateOnAxis(Zh, e);
  }
  rotateY(e) {
    return this.rotateOnAxis(Jh, e);
  }
  rotateZ(e) {
    return this.rotateOnAxis($h, e);
  }
  translateOnAxis(e, t) {
    return Kh.copy(e).applyQuaternion(this.quaternion), this.position.add(Kh.multiplyScalar(t)), this;
  }
  translateX(e) {
    return this.translateOnAxis(Zh, e);
  }
  translateY(e) {
    return this.translateOnAxis(Jh, e);
  }
  translateZ(e) {
    return this.translateOnAxis($h, e);
  }
  localToWorld(e) {
    return this.updateWorldMatrix(true, false), e.applyMatrix4(this.matrixWorld);
  }
  worldToLocal(e) {
    return this.updateWorldMatrix(true, false), e.applyMatrix4(Xn.copy(this.matrixWorld).invert());
  }
  lookAt(e, t, n) {
    e.isVector3 ? ra.copy(e) : ra.set(e, t, n);
    let s = this.parent;
    this.updateWorldMatrix(true, false), er.setFromMatrixPosition(this.matrixWorld), this.isCamera || this.isLight ? Xn.lookAt(er, ra, this.up) : Xn.lookAt(ra, er, this.up), this.quaternion.setFromRotationMatrix(Xn), s && (Xn.extractRotation(s.matrixWorld), os.setFromRotationMatrix(Xn), this.quaternion.premultiply(os.invert()));
  }
  add(e) {
    if (arguments.length > 1) {
      for (let t = 0; t < arguments.length; t++) this.add(arguments[t]);
      return this;
    }
    return e === this ? (Le("Object3D.add: object can't be added as a child of itself.", e), this) : (e && e.isObject3D ? (e.removeFromParent(), e.parent = this, this.children.push(e), e.dispatchEvent(jh), ls.child = e, this.dispatchEvent(ls), ls.child = null) : Le("Object3D.add: object not an instance of THREE.Object3D.", e), this);
  }
  remove(e) {
    if (arguments.length > 1) {
      for (let n = 0; n < arguments.length; n++) this.remove(arguments[n]);
      return this;
    }
    let t = this.children.indexOf(e);
    return t !== -1 && (e.parent = null, this.children.splice(t, 1), e.dispatchEvent(up), Ml.child = e, this.dispatchEvent(Ml), Ml.child = null), this;
  }
  removeFromParent() {
    let e = this.parent;
    return e !== null && e.remove(this), this;
  }
  clear() {
    return this.remove(...this.children);
  }
  attach(e) {
    return this.updateWorldMatrix(true, false), Xn.copy(this.matrixWorld).invert(), e.parent !== null && (e.parent.updateWorldMatrix(true, false), Xn.multiply(e.parent.matrixWorld)), e.applyMatrix4(Xn), e.removeFromParent(), e.parent = this, this.children.push(e), e.updateWorldMatrix(false, true), e.dispatchEvent(jh), ls.child = e, this.dispatchEvent(ls), ls.child = null, this;
  }
  getObjectById(e) {
    return this.getObjectByProperty("id", e);
  }
  getObjectByName(e) {
    return this.getObjectByProperty("name", e);
  }
  getObjectByProperty(e, t) {
    if (this[e] === t) return this;
    for (let n = 0, s = this.children.length; n < s; n++) {
      let a = this.children[n].getObjectByProperty(e, t);
      if (a !== void 0) return a;
    }
  }
  getObjectsByProperty(e, t, n = []) {
    this[e] === t && n.push(this);
    let s = this.children;
    for (let r = 0, a = s.length; r < a; r++) s[r].getObjectsByProperty(e, t, n);
    return n;
  }
  getWorldPosition(e) {
    return this.updateWorldMatrix(true, false), e.setFromMatrixPosition(this.matrixWorld);
  }
  getWorldQuaternion(e) {
    return this.updateWorldMatrix(true, false), this.matrixWorld.decompose(er, e, cp), e;
  }
  getWorldScale(e) {
    return this.updateWorldMatrix(true, false), this.matrixWorld.decompose(er, hp, e), e;
  }
  getWorldDirection(e) {
    this.updateWorldMatrix(true, false);
    let t = this.matrixWorld.elements;
    return e.set(t[8], t[9], t[10]).normalize();
  }
  raycast() {
  }
  intersectsFrustum() {
    return true;
  }
  traverse(e) {
    e(this);
    let t = this.children;
    for (let n = 0, s = t.length; n < s; n++) t[n].traverse(e);
  }
  traverseVisible(e) {
    if (this.visible === false) return;
    e(this);
    let t = this.children;
    for (let n = 0, s = t.length; n < s; n++) t[n].traverseVisible(e);
  }
  traverseAncestors(e) {
    let t = this.parent;
    t !== null && (e(t), t.traverseAncestors(e));
  }
  updateMatrix() {
    this.matrix.compose(this.position, this.quaternion, this.scale);
    let e = this.pivot;
    if (e !== null) {
      let t = e.x, n = e.y, s = e.z, r = this.matrix.elements;
      r[12] += t - r[0] * t - r[4] * n - r[8] * s, r[13] += n - r[1] * t - r[5] * n - r[9] * s, r[14] += s - r[2] * t - r[6] * n - r[10] * s;
    }
    this.matrixWorldNeedsUpdate = true;
  }
  updateMatrixWorld(e) {
    this.matrixAutoUpdate && this.updateMatrix(), (this.matrixWorldNeedsUpdate || e) && (this.matrixWorldAutoUpdate === true && (this.parent === null ? this.matrixWorld.copy(this.matrix) : this.matrixWorld.multiplyMatrices(this.parent.matrixWorld, this.matrix)), this.matrixWorldNeedsUpdate = false, e = true);
    let t = this.children;
    for (let n = 0, s = t.length; n < s; n++) t[n].updateMatrixWorld(e);
  }
  updateWorldMatrix(e, t, n = false) {
    let s = this.parent;
    if (e === true && s !== null && s.updateWorldMatrix(true, false), this.matrixAutoUpdate && this.updateMatrix(), (this.matrixWorldNeedsUpdate || n) && (this.matrixWorldAutoUpdate === true && (this.parent === null ? this.matrixWorld.copy(this.matrix) : this.matrixWorld.multiplyMatrices(this.parent.matrixWorld, this.matrix)), this.matrixWorldNeedsUpdate = false, n = true), t === true) {
      let r = this.children;
      for (let a = 0, o = r.length; a < o; a++) r[a].updateWorldMatrix(false, true, n);
    }
  }
  toJSON(e) {
    let t = e === void 0 || typeof e == "string", n = {};
    t && (e = { geometries: {}, materials: {}, textures: {}, images: {}, shapes: {}, skeletons: {}, animations: {}, nodes: {} }, n.metadata = { version: 4.7, type: "Object", generator: "Object3D.toJSON" });
    let s = {};
    s.uuid = this.uuid, s.type = this.type, s.name = this.name, s.castShadow = this.castShadow, s.receiveShadow = this.receiveShadow, s.visible = this.visible, s.frustumCulled = this.frustumCulled, s.renderOrder = this.renderOrder, s.static = this.static, s.matrixAutoUpdate = this.matrixAutoUpdate, Object.keys(this.userData).length > 0 && (s.userData = this.userData), s.layers = this.layers.mask, s.matrix = this.matrix.toArray(), s.up = this.up.toArray(), this.pivot !== null && (s.pivot = this.pivot.toArray()), this.morphTargetDictionary !== void 0 && (s.morphTargetDictionary = Object.assign({}, this.morphTargetDictionary)), this.morphTargetInfluences !== void 0 && (s.morphTargetInfluences = this.morphTargetInfluences.slice()), this.isInstancedMesh && (s.type = "InstancedMesh", s.count = this.count, s.instanceMatrix = this.instanceMatrix.toJSON(), this.instanceColor !== null && (s.instanceColor = this.instanceColor.toJSON())), this.isBatchedMesh && (s.type = "BatchedMesh", s.perObjectFrustumCulled = this.perObjectFrustumCulled, s.sortObjects = this.sortObjects, s.drawRanges = this._drawRanges, s.reservedRanges = this._reservedRanges, s.geometryInfo = this._geometryInfo.map((o) => __spreadProps(__spreadValues({}, o), { boundingBox: o.boundingBox ? o.boundingBox.toJSON() : void 0, boundingSphere: o.boundingSphere ? o.boundingSphere.toJSON() : void 0 })), s.instanceInfo = this._instanceInfo.map((o) => __spreadValues({}, o)), s.availableInstanceIds = this._availableInstanceIds.slice(), s.availableGeometryIds = this._availableGeometryIds.slice(), s.nextIndexStart = this._nextIndexStart, s.nextVertexStart = this._nextVertexStart, s.geometryCount = this._geometryCount, s.maxInstanceCount = this._maxInstanceCount, s.maxVertexCount = this._maxVertexCount, s.maxIndexCount = this._maxIndexCount, s.geometryInitialized = this._geometryInitialized, s.matricesTexture = this._matricesTexture.toJSON(e), s.indirectTexture = this._indirectTexture.toJSON(e), this._colorsTexture !== null && (s.colorsTexture = this._colorsTexture.toJSON(e)), this.boundingSphere !== null && (s.boundingSphere = this.boundingSphere.toJSON()), this.boundingBox !== null && (s.boundingBox = this.boundingBox.toJSON()));
    function r(o, l) {
      return o[l.uuid] === void 0 && (o[l.uuid] = l.toJSON(e)), l.uuid;
    }
    if (this.isScene) this.background && (this.background.isColor ? s.background = this.background.toJSON() : this.background.isTexture && (s.background = this.background.toJSON(e).uuid)), this.environment && this.environment.isTexture && this.environment.isRenderTargetTexture !== true && (s.environment = this.environment.toJSON(e).uuid);
    else if (this.isMesh || this.isLine || this.isPoints) {
      s.geometry = r(e.geometries, this.geometry);
      let o = this.geometry.parameters;
      if (o !== void 0 && o.shapes !== void 0) {
        let l = o.shapes;
        if (Array.isArray(l)) for (let c = 0, h = l.length; c < h; c++) {
          let u = l[c];
          r(e.shapes, u);
        }
        else r(e.shapes, l);
      }
    }
    if (this.isSkinnedMesh && (s.bindMode = this.bindMode, s.bindMatrix = this.bindMatrix.toArray(), this.skeleton !== void 0 && (r(e.skeletons, this.skeleton), s.skeleton = this.skeleton.uuid)), this.material !== void 0) if (Array.isArray(this.material)) {
      let o = [];
      for (let l = 0, c = this.material.length; l < c; l++) o.push(r(e.materials, this.material[l]));
      s.material = o;
    } else s.material = r(e.materials, this.material);
    if (this.children.length > 0) {
      s.children = [];
      for (let o = 0; o < this.children.length; o++) s.children.push(this.children[o].toJSON(e).object);
    }
    if (this.animations.length > 0) {
      s.animations = [];
      for (let o = 0; o < this.animations.length; o++) {
        let l = this.animations[o];
        s.animations.push(r(e.animations, l));
      }
    }
    if (t) {
      let o = a(e.geometries), l = a(e.materials), c = a(e.textures), h = a(e.images), u = a(e.shapes), d = a(e.skeletons), f = a(e.animations), g = a(e.nodes);
      o.length > 0 && (n.geometries = o), l.length > 0 && (n.materials = l), c.length > 0 && (n.textures = c), h.length > 0 && (n.images = h), u.length > 0 && (n.shapes = u), d.length > 0 && (n.skeletons = d), f.length > 0 && (n.animations = f), g.length > 0 && (n.nodes = g);
    }
    return n.object = s, n;
    function a(o) {
      let l = [];
      for (let c in o) {
        let h = o[c];
        delete h.metadata, l.push(h);
      }
      return l;
    }
  }
  clone(e) {
    return new this.constructor().copy(this, e);
  }
  copy(e, t = true) {
    if (this.name = e.name, this.up.copy(e.up), this.position.copy(e.position), this.rotation.order = e.rotation.order, this.quaternion.copy(e.quaternion), this.scale.copy(e.scale), this.pivot = e.pivot !== null ? e.pivot.clone() : null, this.matrix.copy(e.matrix), this.matrixWorld.copy(e.matrixWorld), this.matrixAutoUpdate = e.matrixAutoUpdate, this.matrixWorldAutoUpdate = e.matrixWorldAutoUpdate, this.matrixWorldNeedsUpdate = e.matrixWorldNeedsUpdate, this.layers.mask = e.layers.mask, this.visible = e.visible, this.castShadow = e.castShadow, this.receiveShadow = e.receiveShadow, this.frustumCulled = e.frustumCulled, this.renderOrder = e.renderOrder, this.static = e.static, this.animations = e.animations.slice(), this.userData = JSON.parse(JSON.stringify(e.userData)), t === true) for (let n = 0; n < e.children.length; n++) {
      let s = e.children[n];
      this.add(s.clone());
    }
    return this;
  }
  dispose() {
    this.dispatchEvent({ type: "dispose" });
  }
};
lt.DEFAULT_UP = new N(0, 1, 0);
lt.DEFAULT_MATRIX_AUTO_UPDATE = true;
lt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE = true;
var kt = class extends lt {
  constructor() {
    super(), this.isGroup = true, this.type = "Group";
  }
}, dp = { type: "move" }, Is = class {
  constructor() {
    this._targetRay = null, this._grip = null, this._hand = null;
  }
  getHandSpace() {
    return this._hand === null && (this._hand = new kt(), this._hand.matrixAutoUpdate = false, this._hand.visible = false, this._hand.joints = {}, this._hand.inputState = { pinching: false }), this._hand;
  }
  getTargetRaySpace() {
    return this._targetRay === null && (this._targetRay = new kt(), this._targetRay.matrixAutoUpdate = false, this._targetRay.visible = false, this._targetRay.hasLinearVelocity = false, this._targetRay.linearVelocity = new N(), this._targetRay.hasAngularVelocity = false, this._targetRay.angularVelocity = new N()), this._targetRay;
  }
  getGripSpace() {
    return this._grip === null && (this._grip = new kt(), this._grip.matrixAutoUpdate = false, this._grip.visible = false, this._grip.hasLinearVelocity = false, this._grip.linearVelocity = new N(), this._grip.hasAngularVelocity = false, this._grip.angularVelocity = new N(), this._grip.eventsEnabled = false), this._grip;
  }
  dispatchEvent(e) {
    return this._targetRay !== null && this._targetRay.dispatchEvent(e), this._grip !== null && this._grip.dispatchEvent(e), this._hand !== null && this._hand.dispatchEvent(e), this;
  }
  connect(e) {
    if (e && e.hand) {
      let t = this._hand;
      if (t) for (let n of e.hand.values()) this._getHandJoint(t, n);
    }
    return this.dispatchEvent({ type: "connected", data: e }), this;
  }
  disconnect(e) {
    return this.dispatchEvent({ type: "disconnected", data: e }), this._targetRay !== null && (this._targetRay.visible = false), this._grip !== null && (this._grip.visible = false), this._hand !== null && (this._hand.visible = false), this;
  }
  update(e, t, n) {
    let s = null, r = null, a = null, o = this._targetRay, l = this._grip, c = this._hand;
    if (e && t.session.visibilityState !== "visible-blurred") {
      if (c && e.hand) {
        a = true;
        for (let y of e.hand.values()) {
          let m = t.getJointPose(y, n), p = this._getHandJoint(c, y);
          m !== null && (p.matrix.fromArray(m.transform.matrix), p.matrix.decompose(p.position, p.quaternion, p.scale), p.matrixWorldNeedsUpdate = true, p.jointRadius = m.radius), p.visible = m !== null;
        }
        let h = c.joints["index-finger-tip"], u = c.joints["thumb-tip"], d = h.position.distanceTo(u.position), f = 0.02, g = 5e-3;
        c.inputState.pinching && d > f + g ? (c.inputState.pinching = false, this.dispatchEvent({ type: "pinchend", handedness: e.handedness, target: this })) : !c.inputState.pinching && d <= f - g && (c.inputState.pinching = true, this.dispatchEvent({ type: "pinchstart", handedness: e.handedness, target: this }));
      } else l !== null && e.gripSpace && (r = t.getPose(e.gripSpace, n), r !== null && (l.matrix.fromArray(r.transform.matrix), l.matrix.decompose(l.position, l.quaternion, l.scale), l.matrixWorldNeedsUpdate = true, r.linearVelocity ? (l.hasLinearVelocity = true, l.linearVelocity.copy(r.linearVelocity)) : l.hasLinearVelocity = false, r.angularVelocity ? (l.hasAngularVelocity = true, l.angularVelocity.copy(r.angularVelocity)) : l.hasAngularVelocity = false, l.eventsEnabled && l.dispatchEvent({ type: "gripUpdated", data: e, target: this })));
      o !== null && (s = t.getPose(e.targetRaySpace, n), s === null && r !== null && (s = r), s !== null && (o.matrix.fromArray(s.transform.matrix), o.matrix.decompose(o.position, o.quaternion, o.scale), o.matrixWorldNeedsUpdate = true, s.linearVelocity ? (o.hasLinearVelocity = true, o.linearVelocity.copy(s.linearVelocity)) : o.hasLinearVelocity = false, s.angularVelocity ? (o.hasAngularVelocity = true, o.angularVelocity.copy(s.angularVelocity)) : o.hasAngularVelocity = false, this.dispatchEvent(dp)));
    }
    return o !== null && (o.visible = s !== null), l !== null && (l.visible = r !== null), c !== null && (c.visible = a !== null), this;
  }
  _getHandJoint(e, t) {
    if (e.joints[t.jointName] === void 0) {
      let n = new kt();
      n.matrixAutoUpdate = false, n.visible = false, e.joints[t.jointName] = n, e.add(n);
    }
    return e.joints[t.jointName];
  }
}, fd = { aliceblue: 15792383, antiquewhite: 16444375, aqua: 65535, aquamarine: 8388564, azure: 15794175, beige: 16119260, bisque: 16770244, black: 0, blanchedalmond: 16772045, blue: 255, blueviolet: 9055202, brown: 10824234, burlywood: 14596231, cadetblue: 6266528, chartreuse: 8388352, chocolate: 13789470, coral: 16744272, cornflowerblue: 6591981, cornsilk: 16775388, crimson: 14423100, cyan: 65535, darkblue: 139, darkcyan: 35723, darkgoldenrod: 12092939, darkgray: 11119017, darkgreen: 25600, darkgrey: 11119017, darkkhaki: 12433259, darkmagenta: 9109643, darkolivegreen: 5597999, darkorange: 16747520, darkorchid: 10040012, darkred: 9109504, darksalmon: 15308410, darkseagreen: 9419919, darkslateblue: 4734347, darkslategray: 3100495, darkslategrey: 3100495, darkturquoise: 52945, darkviolet: 9699539, deeppink: 16716947, deepskyblue: 49151, dimgray: 6908265, dimgrey: 6908265, dodgerblue: 2003199, firebrick: 11674146, floralwhite: 16775920, forestgreen: 2263842, fuchsia: 16711935, gainsboro: 14474460, ghostwhite: 16316671, gold: 16766720, goldenrod: 14329120, gray: 8421504, green: 32768, greenyellow: 11403055, grey: 8421504, honeydew: 15794160, hotpink: 16738740, indianred: 13458524, indigo: 4915330, ivory: 16777200, khaki: 15787660, lavender: 15132410, lavenderblush: 16773365, lawngreen: 8190976, lemonchiffon: 16775885, lightblue: 11393254, lightcoral: 15761536, lightcyan: 14745599, lightgoldenrodyellow: 16448210, lightgray: 13882323, lightgreen: 9498256, lightgrey: 13882323, lightpink: 16758465, lightsalmon: 16752762, lightseagreen: 2142890, lightskyblue: 8900346, lightslategray: 7833753, lightslategrey: 7833753, lightsteelblue: 11584734, lightyellow: 16777184, lime: 65280, limegreen: 3329330, linen: 16445670, magenta: 16711935, maroon: 8388608, mediumaquamarine: 6737322, mediumblue: 205, mediumorchid: 12211667, mediumpurple: 9662683, mediumseagreen: 3978097, mediumslateblue: 8087790, mediumspringgreen: 64154, mediumturquoise: 4772300, mediumvioletred: 13047173, midnightblue: 1644912, mintcream: 16121850, mistyrose: 16770273, moccasin: 16770229, navajowhite: 16768685, navy: 128, oldlace: 16643558, olive: 8421376, olivedrab: 7048739, orange: 16753920, orangered: 16729344, orchid: 14315734, palegoldenrod: 15657130, palegreen: 10025880, paleturquoise: 11529966, palevioletred: 14381203, papayawhip: 16773077, peachpuff: 16767673, peru: 13468991, pink: 16761035, plum: 14524637, powderblue: 11591910, purple: 8388736, rebeccapurple: 6697881, red: 16711680, rosybrown: 12357519, royalblue: 4286945, saddlebrown: 9127187, salmon: 16416882, sandybrown: 16032864, seagreen: 3050327, seashell: 16774638, sienna: 10506797, silver: 12632256, skyblue: 8900331, slateblue: 6970061, slategray: 7372944, slategrey: 7372944, snow: 16775930, springgreen: 65407, steelblue: 4620980, tan: 13808780, teal: 32896, thistle: 14204888, tomato: 16737095, turquoise: 4251856, violet: 15631086, wheat: 16113331, white: 16777215, whitesmoke: 16119285, yellow: 16776960, yellowgreen: 10145074 }, pi = { h: 0, s: 0, l: 0 }, aa = { h: 0, s: 0, l: 0 };
function Sl(i13, e, t) {
  return t < 0 && (t += 1), t > 1 && (t -= 1), t < 1 / 6 ? i13 + (e - i13) * 6 * t : t < 1 / 2 ? e : t < 2 / 3 ? i13 + (e - i13) * 6 * (2 / 3 - t) : i13;
}
var we = class {
  constructor(e, t, n) {
    return this.isColor = true, this.r = 1, this.g = 1, this.b = 1, this.set(e, t, n);
  }
  set(e, t, n) {
    if (t === void 0 && n === void 0) {
      let s = e;
      s && s.isColor ? this.copy(s) : typeof s == "number" ? this.setHex(s) : typeof s == "string" && this.setStyle(s);
    } else this.setRGB(e, t, n);
    return this;
  }
  setScalar(e) {
    return this.r = e, this.g = e, this.b = e, this;
  }
  setHex(e, t = dt) {
    return e = Math.floor(e), this.r = (e >> 16 & 255) / 255, this.g = (e >> 8 & 255) / 255, this.b = (e & 255) / 255, Ve.colorSpaceToWorking(this, t), this;
  }
  setRGB(e, t, n, s = Ve.workingColorSpace) {
    return this.r = e, this.g = t, this.b = n, Ve.colorSpaceToWorking(this, s), this;
  }
  setHSL(e, t, n, s = Ve.workingColorSpace) {
    if (e = bc(e, 1), t = Xe(t, 0, 1), n = Xe(n, 0, 1), t === 0) this.r = this.g = this.b = n;
    else {
      let r = n <= 0.5 ? n * (1 + t) : n + t - n * t, a = 2 * n - r;
      this.r = Sl(a, r, e + 1 / 3), this.g = Sl(a, r, e), this.b = Sl(a, r, e - 1 / 3);
    }
    return Ve.colorSpaceToWorking(this, s), this;
  }
  setStyle(e, t = dt) {
    function n(r) {
      r !== void 0 && parseFloat(r) < 1 && Te("Color: Alpha component of " + e + " will be ignored.");
    }
    let s;
    if (s = /^(\w+)\(([^\)]*)\)/.exec(e)) {
      let r, a = s[1], o = s[2];
      switch (a) {
        case "rgb":
        case "rgba":
          if (r = /^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o)) return n(r[4]), this.setRGB(Math.min(255, parseInt(r[1], 10)) / 255, Math.min(255, parseInt(r[2], 10)) / 255, Math.min(255, parseInt(r[3], 10)) / 255, t);
          if (r = /^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o)) return n(r[4]), this.setRGB(Math.min(100, parseFloat(r[1])) / 100, Math.min(100, parseFloat(r[2])) / 100, Math.min(100, parseFloat(r[3])) / 100, t);
          break;
        case "hsl":
        case "hsla":
          if (r = /^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o)) return n(r[4]), this.setHSL(parseFloat(r[1]) / 360, parseFloat(r[2]) / 100, parseFloat(r[3]) / 100, t);
          break;
        default:
          Te("Color: Unknown color model " + e);
      }
    } else if (s = /^\#([A-Fa-f\d]+)$/.exec(e)) {
      let r = s[1], a = r.length;
      if (a === 3) return this.setRGB(parseInt(r.charAt(0), 16) / 15, parseInt(r.charAt(1), 16) / 15, parseInt(r.charAt(2), 16) / 15, t);
      if (a === 6) return this.setHex(parseInt(r, 16), t);
      Te("Color: Invalid hex color " + e);
    } else if (e && e.length > 0) return this.setColorName(e, t);
    return this;
  }
  setColorName(e, t = dt) {
    let n = fd[e.toLowerCase()];
    return n !== void 0 ? this.setHex(n, t) : Te("Color: Unknown color " + e), this;
  }
  clone() {
    return new this.constructor(this.r, this.g, this.b);
  }
  copy(e) {
    return this.r = e.r, this.g = e.g, this.b = e.b, this;
  }
  copySRGBToLinear(e) {
    return this.r = jn(e.r), this.g = jn(e.g), this.b = jn(e.b), this;
  }
  copyLinearToSRGB(e) {
    return this.r = bs(e.r), this.g = bs(e.g), this.b = bs(e.b), this;
  }
  convertSRGBToLinear() {
    return this.copySRGBToLinear(this), this;
  }
  convertLinearToSRGB() {
    return this.copyLinearToSRGB(this), this;
  }
  getHex(e = dt) {
    return Ve.workingToColorSpace(Bt.copy(this), e), Math.round(Xe(Bt.r * 255, 0, 255)) * 65536 + Math.round(Xe(Bt.g * 255, 0, 255)) * 256 + Math.round(Xe(Bt.b * 255, 0, 255));
  }
  getHexString(e = dt) {
    return ("000000" + this.getHex(e).toString(16)).slice(-6);
  }
  getHSL(e, t = Ve.workingColorSpace) {
    Ve.workingToColorSpace(Bt.copy(this), t);
    let n = Bt.r, s = Bt.g, r = Bt.b, a = Math.max(n, s, r), o = Math.min(n, s, r), l, c, h = (o + a) / 2;
    if (o === a) l = 0, c = 0;
    else {
      let u = a - o;
      switch (c = h <= 0.5 ? u / (a + o) : u / (2 - a - o), a) {
        case n:
          l = (s - r) / u + (s < r ? 6 : 0);
          break;
        case s:
          l = (r - n) / u + 2;
          break;
        case r:
          l = (n - s) / u + 4;
          break;
      }
      l /= 6;
    }
    return e.h = l, e.s = c, e.l = h, e;
  }
  getRGB(e, t = Ve.workingColorSpace) {
    return Ve.workingToColorSpace(Bt.copy(this), t), e.r = Bt.r, e.g = Bt.g, e.b = Bt.b, e;
  }
  getStyle(e = dt) {
    Ve.workingToColorSpace(Bt.copy(this), e);
    let t = Bt.r, n = Bt.g, s = Bt.b;
    return e !== dt ? `color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})` : `rgb(${Math.round(t * 255)},${Math.round(n * 255)},${Math.round(s * 255)})`;
  }
  offsetHSL(e, t, n) {
    return this.getHSL(pi), this.setHSL(pi.h + e, pi.s + t, pi.l + n);
  }
  add(e) {
    return this.r += e.r, this.g += e.g, this.b += e.b, this;
  }
  addColors(e, t) {
    return this.r = e.r + t.r, this.g = e.g + t.g, this.b = e.b + t.b, this;
  }
  addScalar(e) {
    return this.r += e, this.g += e, this.b += e, this;
  }
  sub(e) {
    return this.r = Math.max(0, this.r - e.r), this.g = Math.max(0, this.g - e.g), this.b = Math.max(0, this.b - e.b), this;
  }
  multiply(e) {
    return this.r *= e.r, this.g *= e.g, this.b *= e.b, this;
  }
  multiplyScalar(e) {
    return this.r *= e, this.g *= e, this.b *= e, this;
  }
  lerp(e, t) {
    return this.r += (e.r - this.r) * t, this.g += (e.g - this.g) * t, this.b += (e.b - this.b) * t, this;
  }
  lerpColors(e, t, n) {
    return this.r = e.r + (t.r - e.r) * n, this.g = e.g + (t.g - e.g) * n, this.b = e.b + (t.b - e.b) * n, this;
  }
  lerpHSL(e, t) {
    this.getHSL(pi), e.getHSL(aa);
    let n = fr(pi.h, aa.h, t), s = fr(pi.s, aa.s, t), r = fr(pi.l, aa.l, t);
    return this.setHSL(n, s, r), this;
  }
  setFromVector3(e) {
    return this.r = e.x, this.g = e.y, this.b = e.z, this;
  }
  applyMatrix3(e) {
    let t = this.r, n = this.g, s = this.b, r = e.elements;
    return this.r = r[0] * t + r[3] * n + r[6] * s, this.g = r[1] * t + r[4] * n + r[7] * s, this.b = r[2] * t + r[5] * n + r[8] * s, this;
  }
  equals(e) {
    return e.r === this.r && e.g === this.g && e.b === this.b;
  }
  fromArray(e, t = 0) {
    return this.r = e[t], this.g = e[t + 1], this.b = e[t + 2], this;
  }
  toArray(e = [], t = 0) {
    return e[t] = this.r, e[t + 1] = this.g, e[t + 2] = this.b, e;
  }
  fromBufferAttribute(e, t) {
    return this.r = e.getX(t), this.g = e.getY(t), this.b = e.getZ(t), this;
  }
  toJSON() {
    return this.getHex();
  }
  *[Symbol.iterator]() {
    yield this.r, yield this.g, yield this.b;
  }
}, Bt = new we();
we.NAMES = fd;
var vr = class extends lt {
  constructor() {
    super(), this.isScene = true, this.type = "Scene", this.background = null, this.environment = null, this.fog = null, this.backgroundBlurriness = 0, this.backgroundIntensity = 1, this.backgroundRotation = new ei(), this.environmentIntensity = 1, this.environmentRotation = new ei(), this.overrideMaterial = null, typeof __THREE_DEVTOOLS__ < "u" && __THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe", { detail: this }));
  }
  copy(e, t) {
    return super.copy(e, t), this.background = e.background !== null ? e.background.clone() : null, this.environment = e.environment !== null ? e.environment.clone() : null, this.fog = e.fog !== null ? e.fog.clone() : null, this.backgroundBlurriness = e.backgroundBlurriness, this.backgroundIntensity = e.backgroundIntensity, this.backgroundRotation.copy(e.backgroundRotation), this.environmentIntensity = e.environmentIntensity, this.environmentRotation.copy(e.environmentRotation), this.overrideMaterial = e.overrideMaterial !== null ? e.overrideMaterial.clone() : null, this.matrixAutoUpdate = e.matrixAutoUpdate, this;
  }
  toJSON(e) {
    let t = super.toJSON(e);
    return this.fog !== null && (t.object.fog = this.fog.toJSON()), t.object.backgroundBlurriness = this.backgroundBlurriness, t.object.backgroundIntensity = this.backgroundIntensity, t.object.backgroundRotation = this.backgroundRotation.toArray(), t.object.environmentIntensity = this.environmentIntensity, t.object.environmentRotation = this.environmentRotation.toArray(), t;
  }
}, Mn = new N(), qn = new N(), bl = new N(), Yn = new N(), cs = new N(), hs = new N(), Qh = new N(), Tl = new N(), Al = new N(), El = new N(), wl = new tt(), Rl = new tt(), Cl = new tt(), $n = class i4 {
  constructor(e = new N(), t = new N(), n = new N()) {
    this.a = e, this.b = t, this.c = n;
  }
  static getNormal(e, t, n, s) {
    s.subVectors(n, t), Mn.subVectors(e, t), s.cross(Mn);
    let r = s.lengthSq();
    return r > 0 ? s.multiplyScalar(1 / Math.sqrt(r)) : s.set(0, 0, 0);
  }
  static getBarycoord(e, t, n, s, r) {
    Mn.subVectors(s, t), qn.subVectors(n, t), bl.subVectors(e, t);
    let a = Mn.dot(Mn), o = Mn.dot(qn), l = Mn.dot(bl), c = qn.dot(qn), h = qn.dot(bl), u = a * c - o * o;
    if (u === 0) return r.set(0, 0, 0), null;
    let d = 1 / u, f = (c * l - o * h) * d, g = (a * h - o * l) * d;
    return r.set(1 - f - g, g, f);
  }
  static containsPoint(e, t, n, s) {
    return this.getBarycoord(e, t, n, s, Yn) === null ? false : Yn.x >= 0 && Yn.y >= 0 && Yn.x + Yn.y <= 1;
  }
  static getInterpolation(e, t, n, s, r, a, o, l) {
    return this.getBarycoord(e, t, n, s, Yn) === null ? (l.x = 0, l.y = 0, "z" in l && (l.z = 0), "w" in l && (l.w = 0), null) : (l.setScalar(0), l.addScaledVector(r, Yn.x), l.addScaledVector(a, Yn.y), l.addScaledVector(o, Yn.z), l);
  }
  static getInterpolatedAttribute(e, t, n, s, r, a) {
    return wl.setScalar(0), Rl.setScalar(0), Cl.setScalar(0), wl.fromBufferAttribute(e, t), Rl.fromBufferAttribute(e, n), Cl.fromBufferAttribute(e, s), a.setScalar(0), a.addScaledVector(wl, r.x), a.addScaledVector(Rl, r.y), a.addScaledVector(Cl, r.z), a;
  }
  static isFrontFacing(e, t, n, s) {
    return Mn.subVectors(n, t), qn.subVectors(e, t), Mn.cross(qn).dot(s) < 0;
  }
  set(e, t, n) {
    return this.a.copy(e), this.b.copy(t), this.c.copy(n), this;
  }
  setFromPointsAndIndices(e, t, n, s) {
    return this.a.copy(e[t]), this.b.copy(e[n]), this.c.copy(e[s]), this;
  }
  setFromAttributeAndIndices(e, t, n, s) {
    return this.a.fromBufferAttribute(e, t), this.b.fromBufferAttribute(e, n), this.c.fromBufferAttribute(e, s), this;
  }
  clone() {
    return new this.constructor().copy(this);
  }
  copy(e) {
    return this.a.copy(e.a), this.b.copy(e.b), this.c.copy(e.c), this;
  }
  getArea() {
    return Mn.subVectors(this.c, this.b), qn.subVectors(this.a, this.b), Mn.cross(qn).length() * 0.5;
  }
  getMidpoint(e) {
    return e.addVectors(this.a, this.b).add(this.c).multiplyScalar(1 / 3);
  }
  getNormal(e) {
    return i4.getNormal(this.a, this.b, this.c, e);
  }
  getPlane(e) {
    return e.setFromCoplanarPoints(this.a, this.b, this.c);
  }
  getBarycoord(e, t) {
    return i4.getBarycoord(e, this.a, this.b, this.c, t);
  }
  getInterpolation(e, t, n, s, r) {
    return i4.getInterpolation(e, this.a, this.b, this.c, t, n, s, r);
  }
  containsPoint(e) {
    return i4.containsPoint(e, this.a, this.b, this.c);
  }
  isFrontFacing(e) {
    return i4.isFrontFacing(this.a, this.b, this.c, e);
  }
  intersectsBox(e) {
    return e.intersectsTriangle(this);
  }
  closestPointToPoint(e, t) {
    let n = this.a, s = this.b, r = this.c, a, o;
    cs.subVectors(s, n), hs.subVectors(r, n), Tl.subVectors(e, n);
    let l = cs.dot(Tl), c = hs.dot(Tl);
    if (l <= 0 && c <= 0) return t.copy(n);
    Al.subVectors(e, s);
    let h = cs.dot(Al), u = hs.dot(Al);
    if (h >= 0 && u <= h) return t.copy(s);
    let d = l * u - h * c;
    if (d <= 0 && l >= 0 && h <= 0 && l - h > 0) return a = l / (l - h), t.copy(n).addScaledVector(cs, a);
    El.subVectors(e, r);
    let f = cs.dot(El), g = hs.dot(El);
    if (g >= 0 && f <= g) return t.copy(r);
    let y = f * c - l * g;
    if (y <= 0 && c >= 0 && g <= 0) return o = c / (c - g), t.copy(n).addScaledVector(hs, o);
    let m = h * g - f * u;
    if (m <= 0 && u - h >= 0 && f - g >= 0) return Qh.subVectors(r, s), o = (u - h) / (u - h + (f - g)), t.copy(s).addScaledVector(Qh, o);
    let p = 1 / (m + y + d);
    return a = y * p, o = d * p, t.copy(n).addScaledVector(cs, a).addScaledVector(hs, o);
  }
  equals(e) {
    return e.a.equals(this.a) && e.b.equals(this.b) && e.c.equals(this.c);
  }
}, sn = class {
  constructor(e = new N(1 / 0, 1 / 0, 1 / 0), t = new N(-1 / 0, -1 / 0, -1 / 0)) {
    this.isBox3 = true, this.min = e, this.max = t;
  }
  set(e, t) {
    return this.min.copy(e), this.max.copy(t), this;
  }
  setFromArray(e) {
    this.makeEmpty();
    for (let t = 0, n = e.length; t < n; t += 3) this.expandByPoint(Sn.fromArray(e, t));
    return this;
  }
  setFromBufferAttribute(e) {
    this.makeEmpty();
    for (let t = 0, n = e.count; t < n; t++) this.expandByPoint(Sn.fromBufferAttribute(e, t));
    return this;
  }
  setFromPoints(e) {
    this.makeEmpty();
    for (let t = 0, n = e.length; t < n; t++) this.expandByPoint(e[t]);
    return this;
  }
  setFromCenterAndSize(e, t) {
    let n = Sn.copy(t).multiplyScalar(0.5);
    return this.min.copy(e).sub(n), this.max.copy(e).add(n), this;
  }
  setFromObject(e, t = false) {
    return this.makeEmpty(), this.expandByObject(e, t);
  }
  clone() {
    return new this.constructor().copy(this);
  }
  copy(e) {
    return this.min.copy(e.min), this.max.copy(e.max), this;
  }
  makeEmpty() {
    return this.min.x = this.min.y = this.min.z = 1 / 0, this.max.x = this.max.y = this.max.z = -1 / 0, this;
  }
  isEmpty() {
    return this.max.x < this.min.x || this.max.y < this.min.y || this.max.z < this.min.z;
  }
  getCenter(e) {
    return this.isEmpty() ? e.set(0, 0, 0) : e.addVectors(this.min, this.max).multiplyScalar(0.5);
  }
  getSize(e) {
    return this.isEmpty() ? e.set(0, 0, 0) : e.subVectors(this.max, this.min);
  }
  expandByPoint(e) {
    return this.min.min(e), this.max.max(e), this;
  }
  expandByVector(e) {
    return this.min.sub(e), this.max.add(e), this;
  }
  expandByScalar(e) {
    return this.min.addScalar(-e), this.max.addScalar(e), this;
  }
  expandByObject(e, t = false) {
    e.updateWorldMatrix(false, false);
    let n = e.geometry;
    if (n !== void 0) {
      let r = n.getAttribute("position");
      if (t === true && r !== void 0 && e.isInstancedMesh !== true && e.isBatchedMesh !== true) for (let a = 0, o = r.count; a < o; a++) e.isMesh === true ? e.getVertexPosition(a, Sn) : Sn.fromBufferAttribute(r, a), Sn.applyMatrix4(e.matrixWorld), this.expandByPoint(Sn);
      else e.boundingBox !== void 0 ? (e.boundingBox === null && e.computeBoundingBox(), oa.copy(e.boundingBox)) : (n.boundingBox === null && n.computeBoundingBox(), oa.copy(n.boundingBox)), oa.applyMatrix4(e.matrixWorld), this.union(oa);
    }
    let s = e.children;
    for (let r = 0, a = s.length; r < a; r++) this.expandByObject(s[r], t);
    return this;
  }
  containsPoint(e) {
    return e.x >= this.min.x && e.x <= this.max.x && e.y >= this.min.y && e.y <= this.max.y && e.z >= this.min.z && e.z <= this.max.z;
  }
  containsBox(e) {
    return this.min.x <= e.min.x && e.max.x <= this.max.x && this.min.y <= e.min.y && e.max.y <= this.max.y && this.min.z <= e.min.z && e.max.z <= this.max.z;
  }
  getParameter(e, t) {
    return t.set((e.x - this.min.x) / (this.max.x - this.min.x), (e.y - this.min.y) / (this.max.y - this.min.y), (e.z - this.min.z) / (this.max.z - this.min.z));
  }
  intersectsBox(e) {
    return e.max.x >= this.min.x && e.min.x <= this.max.x && e.max.y >= this.min.y && e.min.y <= this.max.y && e.max.z >= this.min.z && e.min.z <= this.max.z;
  }
  intersectsSphere(e) {
    return this.clampPoint(e.center, Sn), Sn.distanceToSquared(e.center) <= e.radius * e.radius;
  }
  intersectsPlane(e) {
    let t, n;
    return e.normal.x > 0 ? (t = e.normal.x * this.min.x, n = e.normal.x * this.max.x) : (t = e.normal.x * this.max.x, n = e.normal.x * this.min.x), e.normal.y > 0 ? (t += e.normal.y * this.min.y, n += e.normal.y * this.max.y) : (t += e.normal.y * this.max.y, n += e.normal.y * this.min.y), e.normal.z > 0 ? (t += e.normal.z * this.min.z, n += e.normal.z * this.max.z) : (t += e.normal.z * this.max.z, n += e.normal.z * this.min.z), t <= -e.constant && n >= -e.constant;
  }
  intersectsTriangle(e) {
    if (this.isEmpty()) return false;
    this.getCenter(tr), la.subVectors(this.max, tr), us.subVectors(e.a, tr), ds.subVectors(e.b, tr), fs.subVectors(e.c, tr), mi.subVectors(ds, us), gi.subVectors(fs, ds), Li.subVectors(us, fs);
    let t = [0, -mi.z, mi.y, 0, -gi.z, gi.y, 0, -Li.z, Li.y, mi.z, 0, -mi.x, gi.z, 0, -gi.x, Li.z, 0, -Li.x, -mi.y, mi.x, 0, -gi.y, gi.x, 0, -Li.y, Li.x, 0];
    return !Il(t, us, ds, fs, la) || (t = [1, 0, 0, 0, 1, 0, 0, 0, 1], !Il(t, us, ds, fs, la)) ? false : (ca.crossVectors(mi, gi), t = [ca.x, ca.y, ca.z], Il(t, us, ds, fs, la));
  }
  clampPoint(e, t) {
    return t.copy(e).clamp(this.min, this.max);
  }
  distanceToPoint(e) {
    return this.clampPoint(e, Sn).distanceTo(e);
  }
  getBoundingSphere(e) {
    return this.isEmpty() ? e.makeEmpty() : (this.getCenter(e.center), e.radius = this.getSize(Sn).length() * 0.5), e;
  }
  intersect(e) {
    return this.min.max(e.min), this.max.min(e.max), this.isEmpty() && this.makeEmpty(), this;
  }
  union(e) {
    return this.min.min(e.min), this.max.max(e.max), this;
  }
  applyMatrix4(e) {
    return this.isEmpty() ? this : (Kn[0].set(this.min.x, this.min.y, this.min.z).applyMatrix4(e), Kn[1].set(this.min.x, this.min.y, this.max.z).applyMatrix4(e), Kn[2].set(this.min.x, this.max.y, this.min.z).applyMatrix4(e), Kn[3].set(this.min.x, this.max.y, this.max.z).applyMatrix4(e), Kn[4].set(this.max.x, this.min.y, this.min.z).applyMatrix4(e), Kn[5].set(this.max.x, this.min.y, this.max.z).applyMatrix4(e), Kn[6].set(this.max.x, this.max.y, this.min.z).applyMatrix4(e), Kn[7].set(this.max.x, this.max.y, this.max.z).applyMatrix4(e), this.setFromPoints(Kn), this);
  }
  translate(e) {
    return this.min.add(e), this.max.add(e), this;
  }
  equals(e) {
    return e.min.equals(this.min) && e.max.equals(this.max);
  }
  toJSON() {
    return { min: this.min.toArray(), max: this.max.toArray() };
  }
  fromJSON(e) {
    return this.min.fromArray(e.min), this.max.fromArray(e.max), this;
  }
}, Kn = [new N(), new N(), new N(), new N(), new N(), new N(), new N(), new N()], Sn = new N(), oa = new sn(), us = new N(), ds = new N(), fs = new N(), mi = new N(), gi = new N(), Li = new N(), tr = new N(), la = new N(), ca = new N(), Ni = new N();
function Il(i13, e, t, n, s) {
  for (let r = 0, a = i13.length - 3; r <= a; r += 3) {
    Ni.fromArray(i13, r);
    let o = s.x * Math.abs(Ni.x) + s.y * Math.abs(Ni.y) + s.z * Math.abs(Ni.z), l = e.dot(Ni), c = t.dot(Ni), h = n.dot(Ni);
    if (Math.max(-Math.max(l, c, h), Math.min(l, c, h)) > o) return false;
  }
  return true;
}
var _t = new N(), ha = new De(), fp = 0, xt = class extends Tn {
  constructor(e, t, n = false) {
    if (super(), Array.isArray(e)) throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");
    this.isBufferAttribute = true, Object.defineProperty(this, "id", { value: fp++ }), this.name = "", this.array = e, this.itemSize = t, this.count = e !== void 0 ? e.length / t : 0, this.normalized = n, this.usage = Mc, this.updateRanges = [], this.gpuType = an, this.version = 0, this._normalizationScale = e !== void 0 ? Jo(e) : void 0;
  }
  onUploadCallback() {
  }
  set needsUpdate(e) {
    e === true && this.version++;
  }
  setUsage(e) {
    return this.usage = e, this;
  }
  addUpdateRange(e, t) {
    this.updateRanges.push({ start: e, count: t });
  }
  clearUpdateRanges() {
    this.updateRanges.length = 0;
  }
  copy(e) {
    return this.name = e.name, this.array = new e.array.constructor(e.array), this.itemSize = e.itemSize, this.count = e.count, this.normalized = e.normalized, this.usage = e.usage, this.gpuType = e.gpuType, this._normalizationScale = e._normalizationScale, this;
  }
  copyAt(e, t, n) {
    e *= this.itemSize, n *= t.itemSize;
    for (let s = 0, r = this.itemSize; s < r; s++) this.array[e + s] = t.array[n + s];
    return this;
  }
  copyArray(e) {
    return this.array.set(e), this;
  }
  applyMatrix3(e) {
    if (this.itemSize === 2) for (let t = 0, n = this.count; t < n; t++) ha.fromBufferAttribute(this, t), ha.applyMatrix3(e), this.setXY(t, ha.x, ha.y);
    else if (this.itemSize === 3) for (let t = 0, n = this.count; t < n; t++) _t.fromBufferAttribute(this, t), _t.applyMatrix3(e), this.setXYZ(t, _t.x, _t.y, _t.z);
    return this;
  }
  applyMatrix4(e) {
    for (let t = 0, n = this.count; t < n; t++) _t.fromBufferAttribute(this, t), _t.applyMatrix4(e), this.setXYZ(t, _t.x, _t.y, _t.z);
    return this;
  }
  applyNormalMatrix(e) {
    for (let t = 0, n = this.count; t < n; t++) _t.fromBufferAttribute(this, t), _t.applyNormalMatrix(e), this.setXYZ(t, _t.x, _t.y, _t.z);
    return this;
  }
  transformDirection(e) {
    for (let t = 0, n = this.count; t < n; t++) _t.fromBufferAttribute(this, t), _t.transformDirection(e), this.setXYZ(t, _t.x, _t.y, _t.z);
    return this;
  }
  set(e, t = 0) {
    return this.array.set(e, t), this;
  }
  getComponent(e, t) {
    let n = this.array[e * this.itemSize + t];
    return this.normalized && (n = this._denormalize(n)), n;
  }
  setComponent(e, t, n) {
    return this.normalized && (n = this._normalize(n)), this.array[e * this.itemSize + t] = n, this;
  }
  getX(e) {
    let t = this.array[e * this.itemSize];
    return this.normalized && (t = this._denormalize(t)), t;
  }
  setX(e, t) {
    return this.normalized && (t = this._normalize(t)), this.array[e * this.itemSize] = t, this;
  }
  getY(e) {
    let t = this.array[e * this.itemSize + 1];
    return this.normalized && (t = this._denormalize(t)), t;
  }
  setY(e, t) {
    return this.normalized && (t = this._normalize(t)), this.array[e * this.itemSize + 1] = t, this;
  }
  getZ(e) {
    let t = this.array[e * this.itemSize + 2];
    return this.normalized && (t = this._denormalize(t)), t;
  }
  setZ(e, t) {
    return this.normalized && (t = this._normalize(t)), this.array[e * this.itemSize + 2] = t, this;
  }
  getW(e) {
    let t = this.array[e * this.itemSize + 3];
    return this.normalized && (t = this._denormalize(t)), t;
  }
  setW(e, t) {
    return this.normalized && (t = this._normalize(t)), this.array[e * this.itemSize + 3] = t, this;
  }
  setXY(e, t, n) {
    return e *= this.itemSize, this.normalized && (t = this._normalize(t), n = this._normalize(n)), this.array[e + 0] = t, this.array[e + 1] = n, this;
  }
  setXYZ(e, t, n, s) {
    return e *= this.itemSize, this.normalized && (t = this._normalize(t), n = this._normalize(n), s = this._normalize(s)), this.array[e + 0] = t, this.array[e + 1] = n, this.array[e + 2] = s, this;
  }
  setXYZW(e, t, n, s, r) {
    return e *= this.itemSize, this.normalized && (t = this._normalize(t), n = this._normalize(n), s = this._normalize(s), r = this._normalize(r)), this.array[e + 0] = t, this.array[e + 1] = n, this.array[e + 2] = s, this.array[e + 3] = r, this;
  }
  onUpload(e) {
    return this.onUploadCallback = e, this;
  }
  clone() {
    return new this.constructor(this.array, this.itemSize).copy(this);
  }
  toJSON() {
    let e = { itemSize: this.itemSize, type: this.array.constructor.name, array: Array.from(this.array), normalized: this.normalized };
    return e.name = this.name, e.usage = this.usage, e.gpuType = this.gpuType, e;
  }
  dispose() {
    this.dispatchEvent({ type: "dispose" });
  }
  _denormalize(e) {
    let t = this._normalizationScale;
    return t !== void 0 ? Math.max(e / t, -1) : Ac(e, this.array);
  }
  _normalize(e) {
    let t = this._normalizationScale;
    return t !== void 0 ? Math.round(e * t) : Ec(e, this.array);
  }
};
var yr = class extends xt {
  constructor(e, t, n) {
    super(new Uint16Array(e), t, n);
  }
};
var Mr = class extends xt {
  constructor(e, t, n) {
    super(new Uint32Array(e), t, n);
  }
};
var Xt = class extends xt {
  constructor(e, t, n) {
    super(new Float32Array(e), t, n);
  }
}, pp = new sn(), nr = new N(), Pl = new N(), Jt = class {
  constructor(e = new N(), t = -1) {
    this.isSphere = true, this.center = e, this.radius = t;
  }
  set(e, t) {
    return this.center.copy(e), this.radius = t, this;
  }
  setFromPoints(e, t) {
    let n = this.center;
    t !== void 0 ? n.copy(t) : pp.setFromPoints(e).getCenter(n);
    let s = 0;
    for (let r = 0, a = e.length; r < a; r++) s = Math.max(s, n.distanceToSquared(e[r]));
    return this.radius = Math.sqrt(s), this;
  }
  copy(e) {
    return this.center.copy(e.center), this.radius = e.radius, this;
  }
  isEmpty() {
    return this.radius < 0;
  }
  makeEmpty() {
    return this.center.set(0, 0, 0), this.radius = -1, this;
  }
  containsPoint(e) {
    return e.distanceToSquared(this.center) <= this.radius * this.radius;
  }
  distanceToPoint(e) {
    return e.distanceTo(this.center) - this.radius;
  }
  intersectsSphere(e) {
    let t = this.radius + e.radius;
    return e.center.distanceToSquared(this.center) <= t * t;
  }
  intersectsBox(e) {
    return e.intersectsSphere(this);
  }
  intersectsPlane(e) {
    return Math.abs(e.distanceToPoint(this.center)) <= this.radius;
  }
  clampPoint(e, t) {
    let n = this.center.distanceToSquared(e);
    return t.copy(e), n > this.radius * this.radius && (t.sub(this.center).normalize(), t.multiplyScalar(this.radius).add(this.center)), t;
  }
  getBoundingBox(e) {
    return this.isEmpty() ? (e.makeEmpty(), e) : (e.set(this.center, this.center), e.expandByScalar(this.radius), e);
  }
  applyMatrix4(e) {
    return this.center.applyMatrix4(e), this.radius = this.radius * e.getMaxScaleOnAxis(), this;
  }
  translate(e) {
    return this.center.add(e), this;
  }
  expandByPoint(e) {
    if (this.isEmpty()) return this.center.copy(e), this.radius = 0, this;
    nr.subVectors(e, this.center);
    let t = nr.lengthSq();
    if (t > this.radius * this.radius) {
      let n = Math.sqrt(t), s = (n - this.radius) * 0.5;
      this.center.addScaledVector(nr, s / n), this.radius += s;
    }
    return this;
  }
  union(e) {
    return e.isEmpty() ? this : this.isEmpty() ? (this.copy(e), this) : (this.center.equals(e.center) === true ? this.radius = Math.max(this.radius, e.radius) : (Pl.subVectors(e.center, this.center).setLength(e.radius), this.expandByPoint(nr.copy(e.center).add(Pl)), this.expandByPoint(nr.copy(e.center).sub(Pl))), this);
  }
  equals(e) {
    return e.center.equals(this.center) && e.radius === this.radius;
  }
  clone() {
    return new this.constructor().copy(this);
  }
  toJSON() {
    return { radius: this.radius, center: this.center.toArray() };
  }
  fromJSON(e) {
    return this.radius = e.radius, this.center.fromArray(e.center), this;
  }
}, mp = 0, un = new Ne(), Ll = new lt(), ps = new N(), tn = new sn(), ir = new sn(), Ct = new N(), Nt = class i5 extends Tn {
  constructor() {
    super(), this.isBufferGeometry = true, Object.defineProperty(this, "id", { value: mp++ }), this.uuid = Bn(), this.name = "", this.type = "BufferGeometry", this.index = null, this.indirect = null, this.indirectOffset = 0, this.attributes = {}, this.morphAttributes = {}, this.morphTargetsRelative = false, this.groups = [], this.boundingBox = null, this.boundingSphere = null, this.drawRange = { start: 0, count: 1 / 0 }, this.userData = {}, this._transformed = false;
  }
  getIndex() {
    return this.index;
  }
  setIndex(e) {
    return Array.isArray(e) ? this.index = new (zf(e) ? Mr : yr)(e, 1) : this.index = e, this;
  }
  setIndirect(e, t = 0) {
    return this.indirect = e, this.indirectOffset = t, this;
  }
  getIndirect() {
    return this.indirect;
  }
  getAttribute(e) {
    return this.attributes[e];
  }
  setAttribute(e, t) {
    return this.attributes[e] = t, this;
  }
  deleteAttribute(e) {
    return delete this.attributes[e], this;
  }
  hasAttribute(e) {
    return this.attributes[e] !== void 0;
  }
  addGroup(e, t, n = 0) {
    this.groups.push({ start: e, count: t, materialIndex: n });
  }
  clearGroups() {
    this.groups = [];
  }
  setDrawRange(e, t) {
    this.drawRange.start = e, this.drawRange.count = t;
  }
  applyMatrix4(e) {
    let t = this.attributes.position;
    t !== void 0 && (t.applyMatrix4(e), t.needsUpdate = true);
    let n = this.attributes.normal;
    if (n !== void 0) {
      let r = new Ue().getNormalMatrix(e);
      n.applyNormalMatrix(r), n.needsUpdate = true;
    }
    let s = this.attributes.tangent;
    return s !== void 0 && (s.transformDirection(e), s.needsUpdate = true), this.boundingBox !== null && this.computeBoundingBox(), this.boundingSphere !== null && this.computeBoundingSphere(), this._transformed = true, this;
  }
  applyQuaternion(e) {
    return un.makeRotationFromQuaternion(e), this.applyMatrix4(un), this;
  }
  rotateX(e) {
    return un.makeRotationX(e), this.applyMatrix4(un), this;
  }
  rotateY(e) {
    return un.makeRotationY(e), this.applyMatrix4(un), this;
  }
  rotateZ(e) {
    return un.makeRotationZ(e), this.applyMatrix4(un), this;
  }
  translate(e, t, n) {
    return un.makeTranslation(e, t, n), this.applyMatrix4(un), this;
  }
  scale(e, t, n) {
    return un.makeScale(e, t, n), this.applyMatrix4(un), this;
  }
  lookAt(e) {
    return Ll.lookAt(e), Ll.updateMatrix(), this.applyMatrix4(Ll.matrix), this;
  }
  center() {
    return this.computeBoundingBox(), this.boundingBox.getCenter(ps).negate(), this.translate(ps.x, ps.y, ps.z), this;
  }
  setFromPoints(e) {
    let t = this.getAttribute("position");
    if (t === void 0) {
      let n = [];
      for (let s = 0, r = e.length; s < r; s++) {
        let a = e[s];
        n.push(a.x, a.y, a.z || 0);
      }
      this.setAttribute("position", new Xt(n, 3));
    } else {
      let n = Math.min(e.length, t.count);
      for (let s = 0; s < n; s++) {
        let r = e[s];
        t.setXYZ(s, r.x, r.y, r.z || 0);
      }
      e.length > t.count && Te("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."), t.needsUpdate = true;
    }
    return this;
  }
  computeBoundingBox() {
    this.boundingBox === null && (this.boundingBox = new sn());
    let e = this.attributes.position, t = this.morphAttributes.position;
    if (e && e.isGLBufferAttribute) {
      Le("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.", this), this.boundingBox.set(new N(-1 / 0, -1 / 0, -1 / 0), new N(1 / 0, 1 / 0, 1 / 0));
      return;
    }
    if (e !== void 0) {
      if (this.boundingBox.setFromBufferAttribute(e), t) for (let n = 0, s = t.length; n < s; n++) {
        let r = t[n];
        tn.setFromBufferAttribute(r), this.morphTargetsRelative ? (Ct.addVectors(this.boundingBox.min, tn.min), this.boundingBox.expandByPoint(Ct), Ct.addVectors(this.boundingBox.max, tn.max), this.boundingBox.expandByPoint(Ct)) : (this.boundingBox.expandByPoint(tn.min), this.boundingBox.expandByPoint(tn.max));
      }
    } else this.boundingBox.makeEmpty();
    (isNaN(this.boundingBox.min.x) || isNaN(this.boundingBox.min.y) || isNaN(this.boundingBox.min.z)) && Le('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.', this);
  }
  computeBoundingSphere() {
    this.boundingSphere === null && (this.boundingSphere = new Jt());
    let e = this.attributes.position, t = this.morphAttributes.position;
    if (e && e.isGLBufferAttribute) {
      Le("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.", this), this.boundingSphere.set(new N(), 1 / 0);
      return;
    }
    if (e) {
      let n = this.boundingSphere.center;
      if (tn.setFromBufferAttribute(e), t) for (let r = 0, a = t.length; r < a; r++) {
        let o = t[r];
        ir.setFromBufferAttribute(o), this.morphTargetsRelative ? (Ct.addVectors(tn.min, ir.min), tn.expandByPoint(Ct), Ct.addVectors(tn.max, ir.max), tn.expandByPoint(Ct)) : (tn.expandByPoint(ir.min), tn.expandByPoint(ir.max));
      }
      tn.getCenter(n);
      let s = 0;
      for (let r = 0, a = e.count; r < a; r++) Ct.fromBufferAttribute(e, r), s = Math.max(s, n.distanceToSquared(Ct));
      if (t) for (let r = 0, a = t.length; r < a; r++) {
        let o = t[r], l = this.morphTargetsRelative;
        for (let c = 0, h = o.count; c < h; c++) Ct.fromBufferAttribute(o, c), l && (ps.fromBufferAttribute(e, c), Ct.add(ps)), s = Math.max(s, n.distanceToSquared(Ct));
      }
      this.boundingSphere.radius = Math.sqrt(s), isNaN(this.boundingSphere.radius) && Le('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.', this);
    }
  }
  computeTangents() {
    let e = this.index, t = this.attributes;
    if (e === null || t.position === void 0 || t.normal === void 0 || t.uv === void 0) {
      Le("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");
      return;
    }
    let n = t.position, s = t.normal, r = t.uv, a = this.getAttribute("tangent");
    (a === void 0 || a.count !== n.count) && (a = new xt(new Float32Array(4 * n.count), 4), this.setAttribute("tangent", a));
    let o = [], l = [], c = new Uint8Array(n.count);
    for (let O = 0; O < n.count; O++) o[O] = new N(), l[O] = new N();
    let h = new N(), u = new N(), d = new N(), f = new De(), g = new De(), y = new De(), m = new N(), p = new N();
    function M(O, P, D) {
      c[O] = c[P] = c[D] = 1, h.fromBufferAttribute(n, O), u.fromBufferAttribute(n, P), d.fromBufferAttribute(n, D), f.fromBufferAttribute(r, O), g.fromBufferAttribute(r, P), y.fromBufferAttribute(r, D), u.sub(h), d.sub(h), g.sub(f), y.sub(f);
      let H = 1 / (g.x * y.y - y.x * g.y);
      isFinite(H) && (m.copy(u).multiplyScalar(y.y).addScaledVector(d, -g.y).multiplyScalar(H), p.copy(d).multiplyScalar(g.x).addScaledVector(u, -y.x).multiplyScalar(H), o[O].add(m), o[P].add(m), o[D].add(m), l[O].add(p), l[P].add(p), l[D].add(p));
    }
    let E = this.groups;
    E.length === 0 && (E = [{ start: 0, count: e.count }]);
    for (let O = 0, P = E.length; O < P; ++O) {
      let D = E[O], H = D.start, Y = D.count;
      for (let I = H, X = H + Y; I < X; I += 3) M(e.getX(I + 0), e.getX(I + 1), e.getX(I + 2));
    }
    let S = new N(), w = new N(), A = new N(), _ = new N();
    function b(O) {
      A.fromBufferAttribute(s, O), _.copy(A);
      let P = o[O];
      S.copy(P), S.sub(A.multiplyScalar(A.dot(P))).normalize(), w.crossVectors(_, P);
      let H = w.dot(l[O]) < 0 ? -1 : 1;
      a.setXYZW(O, S.x, S.y, S.z, H);
    }
    for (let O = 0, P = n.count; O < P; ++O) c[O] && b(O);
    this._transformed = true;
  }
  computeVertexNormals() {
    let e = this.index, t = this.getAttribute("position");
    if (t !== void 0) {
      let n = this.getAttribute("normal");
      if (n === void 0 || n.count !== t.count) n = new xt(new Float32Array(t.count * 3), 3), this.setAttribute("normal", n);
      else for (let d = 0, f = n.count; d < f; d++) n.setXYZ(d, 0, 0, 0);
      let s = new N(), r = new N(), a = new N(), o = new N(), l = new N(), c = new N(), h = new N(), u = new N();
      if (e) for (let d = 0, f = e.count; d < f; d += 3) {
        let g = e.getX(d + 0), y = e.getX(d + 1), m = e.getX(d + 2);
        s.fromBufferAttribute(t, g), r.fromBufferAttribute(t, y), a.fromBufferAttribute(t, m), h.subVectors(a, r), u.subVectors(s, r), h.cross(u), o.fromBufferAttribute(n, g), l.fromBufferAttribute(n, y), c.fromBufferAttribute(n, m), o.add(h), l.add(h), c.add(h), n.setXYZ(g, o.x, o.y, o.z), n.setXYZ(y, l.x, l.y, l.z), n.setXYZ(m, c.x, c.y, c.z);
      }
      else for (let d = 0, f = t.count; d < f; d += 3) s.fromBufferAttribute(t, d + 0), r.fromBufferAttribute(t, d + 1), a.fromBufferAttribute(t, d + 2), h.subVectors(a, r), u.subVectors(s, r), h.cross(u), n.setXYZ(d + 0, h.x, h.y, h.z), n.setXYZ(d + 1, h.x, h.y, h.z), n.setXYZ(d + 2, h.x, h.y, h.z);
      this.normalizeNormals(), n.needsUpdate = true;
    }
  }
  normalizeNormals() {
    let e = this.attributes.normal;
    for (let t = 0, n = e.count; t < n; t++) Ct.fromBufferAttribute(e, t), Ct.normalize(), e.setXYZ(t, Ct.x, Ct.y, Ct.z);
  }
  toNonIndexed() {
    function e(o, l) {
      let c = o.array, h = o.itemSize, u = o.normalized, d = new c.constructor(l.length * h), f = 0, g = 0;
      for (let y = 0, m = l.length; y < m; y++) {
        o.isInterleavedBufferAttribute ? f = l[y] * o.data.stride + o.offset : f = l[y] * h;
        for (let p = 0; p < h; p++) d[g++] = c[f++];
      }
      return new xt(d, h, u);
    }
    if (this.index === null) return Te("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."), this;
    let t = new i5(), n = this.index.array, s = this.attributes;
    for (let o in s) {
      let l = s[o], c = e(l, n);
      t.setAttribute(o, c);
    }
    let r = this.morphAttributes;
    for (let o in r) {
      let l = [], c = r[o];
      for (let h = 0, u = c.length; h < u; h++) {
        let d = c[h], f = e(d, n);
        l.push(f);
      }
      t.morphAttributes[o] = l;
    }
    t.morphTargetsRelative = this.morphTargetsRelative;
    let a = this.groups;
    for (let o = 0, l = a.length; o < l; o++) {
      let c = a[o];
      t.addGroup(c.start, c.count, c.materialIndex);
    }
    return t;
  }
  toJSON() {
    let e = { metadata: { version: 4.7, type: "BufferGeometry", generator: "BufferGeometry.toJSON" } };
    if (e.uuid = this.uuid, e.type = this.parameters !== void 0 && this._transformed === true ? "BufferGeometry" : this.type, e.name = this.name, Object.keys(this.userData).length > 0 && (e.userData = this.userData), this.parameters !== void 0 && this._transformed !== true) {
      let l = this.parameters;
      for (let c in l) l[c] !== void 0 && (e[c] = l[c]);
      return e;
    }
    e.data = { attributes: {} };
    let t = this.index;
    t !== null && (e.data.index = { type: t.array.constructor.name, array: Array.prototype.slice.call(t.array) });
    let n = this.attributes;
    for (let l in n) {
      let c = n[l];
      e.data.attributes[l] = c.toJSON(e.data);
    }
    let s = {}, r = false;
    for (let l in this.morphAttributes) {
      let c = this.morphAttributes[l], h = [];
      for (let u = 0, d = c.length; u < d; u++) {
        let f = c[u];
        h.push(f.toJSON(e.data));
      }
      h.length > 0 && (s[l] = h, r = true);
    }
    r && (e.data.morphAttributes = s, e.data.morphTargetsRelative = this.morphTargetsRelative);
    let a = this.groups;
    a.length > 0 && (e.data.groups = JSON.parse(JSON.stringify(a)));
    let o = this.boundingSphere;
    return o !== null && (e.data.boundingSphere = o.toJSON()), e;
  }
  clone() {
    return new this.constructor().copy(this);
  }
  copy(e) {
    this.index = null, this.attributes = {}, this.morphAttributes = {}, this.groups = [], this.boundingBox = null, this.boundingSphere = null;
    let t = {};
    this.name = e.name;
    let n = e.index;
    n !== null && this.setIndex(n.clone());
    let s = e.attributes;
    for (let c in s) {
      let h = s[c];
      this.setAttribute(c, h.clone(t));
    }
    let r = e.morphAttributes;
    for (let c in r) {
      let h = [], u = r[c];
      for (let d = 0, f = u.length; d < f; d++) h.push(u[d].clone(t));
      this.morphAttributes[c] = h;
    }
    this.morphTargetsRelative = e.morphTargetsRelative;
    let a = e.groups;
    for (let c = 0, h = a.length; c < h; c++) {
      let u = a[c];
      this.addGroup(u.start, u.count, u.materialIndex);
    }
    let o = e.boundingBox;
    o !== null && (this.boundingBox = o.clone());
    let l = e.boundingSphere;
    return l !== null && (this.boundingSphere = l.clone()), this.drawRange.start = e.drawRange.start, this.drawRange.count = e.drawRange.count, this.userData = e.userData, this._transformed = e._transformed, this;
  }
  dispose() {
    this.dispatchEvent({ type: "dispose" });
  }
}, Gi = class {
  constructor(e, t) {
    this.isInterleavedBuffer = true, this.array = e, this.stride = t, this.count = e !== void 0 ? e.length / t : 0, this.usage = Mc, this.updateRanges = [], this.version = 0, this.uuid = Bn();
  }
  onUploadCallback() {
  }
  set needsUpdate(e) {
    e === true && this.version++;
  }
  setUsage(e) {
    return this.usage = e, this;
  }
  addUpdateRange(e, t) {
    this.updateRanges.push({ start: e, count: t });
  }
  clearUpdateRanges() {
    this.updateRanges.length = 0;
  }
  copy(e) {
    return this.array = new e.array.constructor(e.array), this.count = e.count, this.stride = e.stride, this.usage = e.usage, this;
  }
  copyAt(e, t, n) {
    e *= this.stride, n *= t.stride;
    for (let s = 0, r = this.stride; s < r; s++) this.array[e + s] = t.array[n + s];
    return this;
  }
  set(e, t = 0) {
    return this.array.set(e, t), this;
  }
  clone(e) {
    e.arrayBuffers === void 0 && (e.arrayBuffers = {});
    let t = eu(this.array);
    e.arrayBuffers[t] === void 0 && (e.arrayBuffers[t] = this.array.slice(0).buffer);
    let n = new this.array.constructor(e.arrayBuffers[t]), s = new this.constructor(n, this.stride);
    return s.setUsage(this.usage), s;
  }
  onUpload(e) {
    return this.onUploadCallback = e, this;
  }
  toJSON(e) {
    e.arrayBuffers === void 0 && (e.arrayBuffers = {});
    let t = eu(this.array);
    e.arrayBuffers[t] === void 0 && (e.arrayBuffers[t] = Array.from(new Uint32Array(this.array.slice(0).buffer)));
    let n = { uuid: this.uuid, buffer: t, type: this.array.constructor.name, stride: this.stride };
    return n.usage = this.usage, n;
  }
};
function eu(i13) {
  return i13.buffer._uuid === void 0 && (i13.buffer._uuid = Bn()), i13.byteOffset === 0 && i13.byteLength === i13.buffer.byteLength ? i13.buffer._uuid : i13.buffer._uuid + ":" + i13.byteOffset + ":" + i13.byteLength;
}
var Wt = new N(), vi = class i6 {
  constructor(e, t, n, s = false) {
    this.isInterleavedBufferAttribute = true, this.name = "", this.data = e, this.itemSize = t, this.offset = n, this.normalized = s, this._normalizationScale = e !== void 0 ? Jo(e.array) : void 0;
  }
  get count() {
    return this.data.count;
  }
  get array() {
    return this.data.array;
  }
  set needsUpdate(e) {
    this.data.needsUpdate = e;
  }
  applyMatrix4(e) {
    for (let t = 0, n = this.data.count; t < n; t++) Wt.fromBufferAttribute(this, t), Wt.applyMatrix4(e), this.setXYZ(t, Wt.x, Wt.y, Wt.z);
    return this;
  }
  applyNormalMatrix(e) {
    for (let t = 0, n = this.count; t < n; t++) Wt.fromBufferAttribute(this, t), Wt.applyNormalMatrix(e), this.setXYZ(t, Wt.x, Wt.y, Wt.z);
    return this;
  }
  transformDirection(e) {
    for (let t = 0, n = this.count; t < n; t++) Wt.fromBufferAttribute(this, t), Wt.transformDirection(e), this.setXYZ(t, Wt.x, Wt.y, Wt.z);
    return this;
  }
  getComponent(e, t) {
    let n = this.array[e * this.data.stride + this.offset + t];
    return this.normalized && (n = this._denormalize(n)), n;
  }
  setComponent(e, t, n) {
    return this.normalized && (n = this._normalize(n)), this.data.array[e * this.data.stride + this.offset + t] = n, this;
  }
  setX(e, t) {
    return this.normalized && (t = this._normalize(t)), this.data.array[e * this.data.stride + this.offset] = t, this;
  }
  setY(e, t) {
    return this.normalized && (t = this._normalize(t)), this.data.array[e * this.data.stride + this.offset + 1] = t, this;
  }
  setZ(e, t) {
    return this.normalized && (t = this._normalize(t)), this.data.array[e * this.data.stride + this.offset + 2] = t, this;
  }
  setW(e, t) {
    return this.normalized && (t = this._normalize(t)), this.data.array[e * this.data.stride + this.offset + 3] = t, this;
  }
  getX(e) {
    let t = this.data.array[e * this.data.stride + this.offset];
    return this.normalized && (t = this._denormalize(t)), t;
  }
  getY(e) {
    let t = this.data.array[e * this.data.stride + this.offset + 1];
    return this.normalized && (t = this._denormalize(t)), t;
  }
  getZ(e) {
    let t = this.data.array[e * this.data.stride + this.offset + 2];
    return this.normalized && (t = this._denormalize(t)), t;
  }
  getW(e) {
    let t = this.data.array[e * this.data.stride + this.offset + 3];
    return this.normalized && (t = this._denormalize(t)), t;
  }
  setXY(e, t, n) {
    return e = e * this.data.stride + this.offset, this.normalized && (t = this._normalize(t), n = this._normalize(n)), this.data.array[e + 0] = t, this.data.array[e + 1] = n, this;
  }
  setXYZ(e, t, n, s) {
    return e = e * this.data.stride + this.offset, this.normalized && (t = this._normalize(t), n = this._normalize(n), s = this._normalize(s)), this.data.array[e + 0] = t, this.data.array[e + 1] = n, this.data.array[e + 2] = s, this;
  }
  setXYZW(e, t, n, s, r) {
    return e = e * this.data.stride + this.offset, this.normalized && (t = this._normalize(t), n = this._normalize(n), s = this._normalize(s), r = this._normalize(r)), this.data.array[e + 0] = t, this.data.array[e + 1] = n, this.data.array[e + 2] = s, this.data.array[e + 3] = r, this;
  }
  clone(e) {
    if (e === void 0) {
      gr("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");
      let t = [];
      for (let n = 0; n < this.count; n++) {
        let s = n * this.data.stride + this.offset;
        for (let r = 0; r < this.itemSize; r++) t.push(this.data.array[s + r]);
      }
      return new xt(new this.array.constructor(t), this.itemSize, this.normalized);
    } else return e.interleavedBuffers === void 0 && (e.interleavedBuffers = {}), e.interleavedBuffers[this.data.uuid] === void 0 && (e.interleavedBuffers[this.data.uuid] = this.data.clone(e)), new i6(e.interleavedBuffers[this.data.uuid], this.itemSize, this.offset, this.normalized);
  }
  toJSON(e) {
    if (e === void 0) {
      gr("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");
      let t = [];
      for (let n = 0; n < this.count; n++) {
        let s = n * this.data.stride + this.offset;
        for (let r = 0; r < this.itemSize; r++) t.push(this.data.array[s + r]);
      }
      return { itemSize: this.itemSize, type: this.array.constructor.name, array: t, normalized: this.normalized };
    } else return e.interleavedBuffers === void 0 && (e.interleavedBuffers = {}), e.interleavedBuffers[this.data.uuid] === void 0 && (e.interleavedBuffers[this.data.uuid] = this.data.toJSON(e)), { isInterleavedBufferAttribute: true, itemSize: this.itemSize, data: this.data.uuid, offset: this.offset, normalized: this.normalized };
  }
  _denormalize(e) {
    let t = this._normalizationScale;
    return t !== void 0 ? Math.max(e / t, -1) : Ac(e, this.data.array);
  }
  _normalize(e) {
    let t = this._normalizationScale;
    return t !== void 0 ? Math.round(e * t) : Ec(e, this.data.array);
  }
}, Nl = new N(), gp = new N(), _p = new Ue(), bn = class {
  constructor(e = new N(1, 0, 0), t = 0) {
    this.isPlane = true, this.normal = e, this.constant = t;
  }
  set(e, t) {
    return this.normal.copy(e), this.constant = t, this;
  }
  setComponents(e, t, n, s) {
    return this.normal.set(e, t, n), this.constant = s, this;
  }
  setFromNormalAndCoplanarPoint(e, t) {
    return this.normal.copy(e), this.constant = -t.dot(this.normal), this;
  }
  setFromCoplanarPoints(e, t, n) {
    let s = Nl.subVectors(n, t).cross(gp.subVectors(e, t)).normalize();
    return this.setFromNormalAndCoplanarPoint(s, e), this;
  }
  copy(e) {
    return this.normal.copy(e.normal), this.constant = e.constant, this;
  }
  normalize() {
    let e = 1 / this.normal.length();
    return this.normal.multiplyScalar(e), this.constant *= e, this;
  }
  negate() {
    return this.constant *= -1, this.normal.negate(), this;
  }
  distanceToPoint(e) {
    return this.normal.dot(e) + this.constant;
  }
  distanceToSphere(e) {
    return this.distanceToPoint(e.center) - e.radius;
  }
  projectPoint(e, t) {
    return t.copy(e).addScaledVector(this.normal, -this.distanceToPoint(e));
  }
  intersectLine(e, t, n = true) {
    let s = e.delta(Nl), r = this.normal.dot(s);
    if (r === 0) return this.distanceToPoint(e.start) === 0 ? t.copy(e.start) : null;
    let a = -(e.start.dot(this.normal) + this.constant) / r;
    return n === true && (a < 0 || a > 1) ? null : t.copy(e.start).addScaledVector(s, a);
  }
  intersectsLine(e) {
    let t = this.distanceToPoint(e.start), n = this.distanceToPoint(e.end);
    return t < 0 && n > 0 || n < 0 && t > 0;
  }
  intersectsBox(e) {
    return e.intersectsPlane(this);
  }
  intersectsSphere(e) {
    return e.intersectsPlane(this);
  }
  coplanarPoint(e) {
    return e.copy(this.normal).multiplyScalar(-this.constant);
  }
  applyMatrix4(e, t) {
    let n = t || _p.getNormalMatrix(e), s = this.coplanarPoint(Nl).applyMatrix4(e), r = this.normal.applyMatrix3(n).normalize();
    return this.constant = -s.dot(r), this;
  }
  translate(e) {
    return this.constant -= e.dot(this.normal), this;
  }
  equals(e) {
    return e.normal.equals(this.normal) && e.constant === this.constant;
  }
  clone() {
    return new this.constructor().copy(this);
  }
  toJSON() {
    return { normal: this.normal.toArray(), constant: this.constant };
  }
  fromJSON(e) {
    return this.normal.fromArray(e.normal), this.constant = e.constant, this;
  }
}, xp = 0, Yt = class extends Tn {
  constructor() {
    super(), this.isMaterial = true, Object.defineProperty(this, "id", { value: xp++ }), this.uuid = Bn(), this.name = "", this.type = "Material", this.blending = Gs, this.side = Fn, this.vertexColors = false, this.opacity = 1, this.transparent = false, this.alphaHash = false, this.blendSrc = ec, this.blendDst = tc, this.blendEquation = ji, this.blendSrcAlpha = null, this.blendDstAlpha = null, this.blendEquationAlpha = null, this.blendColor = new we(0, 0, 0), this.blendAlpha = 0, this.depthFunc = Ts, this.depthTest = true, this.depthWrite = true, this.stencilWriteMask = 255, this.stencilFunc = id, this.stencilRef = 0, this.stencilFuncMask = 255, this.stencilFail = Na, this.stencilZFail = Na, this.stencilZPass = Na, this.stencilWrite = false, this.clippingPlanes = null, this.clipIntersection = false, this.clipShadows = false, this.shadowSide = null, this.colorWrite = true, this.precision = null, this.polygonOffset = false, this.polygonOffsetFactor = 0, this.polygonOffsetUnits = 0, this.dithering = false, this.alphaToCoverage = false, this.premultipliedAlpha = false, this.forceSinglePass = false, this.allowOverride = true, this.visible = true, this.toneMapped = true, this.userData = {}, this.version = 0, this._alphaTest = 0;
  }
  get alphaTest() {
    return this._alphaTest;
  }
  set alphaTest(e) {
    this._alphaTest > 0 != e > 0 && this.version++, this._alphaTest = e;
  }
  onBeforeRender() {
  }
  onBeforeCompile() {
  }
  customProgramCacheKey() {
    return this.onBeforeCompile.toString();
  }
  setValues(e) {
    if (e !== void 0) for (let t in e) {
      let n = e[t];
      if (n === void 0) {
        Te(`Material: parameter '${t}' has value of undefined.`);
        continue;
      }
      let s = this[t];
      if (s === void 0) {
        Te(`Material: '${t}' is not a property of THREE.${this.type}.`);
        continue;
      }
      s && s.isColor ? s.set(n) : s && s.isVector2 && n && n.isVector2 || s && s.isEuler && n && n.isEuler || s && s.isVector3 && n && n.isVector3 ? s.copy(n) : this[t] = n;
    }
  }
  toJSON(e) {
    let t = e === void 0 || typeof e == "string";
    t && (e = { textures: {}, images: {} });
    let n = { metadata: { version: 4.7, type: "Material", generator: "Material.toJSON" } };
    n.uuid = this.uuid, n.type = this.type, n.blending = this.blending, n.side = this.side, n.shadowSide = this.shadowSide, n.vertexColors = this.vertexColors, n.opacity = this.opacity, n.transparent = this.transparent, n.blendSrc = this.blendSrc, n.blendDst = this.blendDst, n.blendEquation = this.blendEquation, n.blendSrcAlpha = this.blendSrcAlpha, n.blendDstAlpha = this.blendDstAlpha, n.blendEquationAlpha = this.blendEquationAlpha, n.blendColor = this.blendColor.getHex(), n.blendAlpha = this.blendAlpha, n.depthFunc = this.depthFunc, n.depthTest = this.depthTest, n.depthWrite = this.depthWrite, n.colorWrite = this.colorWrite, n.clipIntersection = this.clipIntersection, n.clipShadows = this.clipShadows, n.stencilWriteMask = this.stencilWriteMask, n.stencilFunc = this.stencilFunc, n.stencilRef = this.stencilRef, n.stencilFuncMask = this.stencilFuncMask, n.stencilFail = this.stencilFail, n.stencilZFail = this.stencilZFail, n.stencilZPass = this.stencilZPass, n.stencilWrite = this.stencilWrite, n.polygonOffset = this.polygonOffset, n.polygonOffsetFactor = this.polygonOffsetFactor, n.polygonOffsetUnits = this.polygonOffsetUnits, n.dithering = this.dithering, n.alphaTest = this.alphaTest, n.alphaHash = this.alphaHash, n.alphaToCoverage = this.alphaToCoverage, n.premultipliedAlpha = this.premultipliedAlpha, n.forceSinglePass = this.forceSinglePass, n.allowOverride = this.allowOverride, n.visible = this.visible, n.toneMapped = this.toneMapped, n.name = this.name, this.color && this.color.isColor && (n.color = this.color.getHex()), this.roughness !== void 0 && (n.roughness = this.roughness), this.metalness !== void 0 && (n.metalness = this.metalness), this.sheen !== void 0 && (n.sheen = this.sheen), this.sheenColor && this.sheenColor.isColor && (n.sheenColor = this.sheenColor.getHex()), this.sheenRoughness !== void 0 && (n.sheenRoughness = this.sheenRoughness), this.emissive && this.emissive.isColor && (n.emissive = this.emissive.getHex()), this.emissiveIntensity !== void 0 && (n.emissiveIntensity = this.emissiveIntensity), this.specular && this.specular.isColor && (n.specular = this.specular.getHex()), this.specularIntensity !== void 0 && (n.specularIntensity = this.specularIntensity), this.specularColor && this.specularColor.isColor && (n.specularColor = this.specularColor.getHex()), this.shininess !== void 0 && (n.shininess = this.shininess), this.clearcoat !== void 0 && (n.clearcoat = this.clearcoat), this.clearcoatRoughness !== void 0 && (n.clearcoatRoughness = this.clearcoatRoughness), this.diffuseRoughness !== void 0 && (n.diffuseRoughness = this.diffuseRoughness), this.diffuseRoughnessMap && this.diffuseRoughnessMap.isTexture && (n.diffuseRoughnessMap = this.diffuseRoughnessMap.toJSON(e).uuid), this.clearcoatMap && this.clearcoatMap.isTexture && (n.clearcoatMap = this.clearcoatMap.toJSON(e).uuid), this.clearcoatRoughnessMap && this.clearcoatRoughnessMap.isTexture && (n.clearcoatRoughnessMap = this.clearcoatRoughnessMap.toJSON(e).uuid), this.clearcoatNormalMap && this.clearcoatNormalMap.isTexture && (n.clearcoatNormalMap = this.clearcoatNormalMap.toJSON(e).uuid, n.clearcoatNormalScale = this.clearcoatNormalScale.toArray()), this.sheenColorMap && this.sheenColorMap.isTexture && (n.sheenColorMap = this.sheenColorMap.toJSON(e).uuid), this.sheenRoughnessMap && this.sheenRoughnessMap.isTexture && (n.sheenRoughnessMap = this.sheenRoughnessMap.toJSON(e).uuid), this.dispersion !== void 0 && (n.dispersion = this.dispersion), this.retroreflectivity !== void 0 && (n.retroreflectivity = this.retroreflectivity), this.iridescence !== void 0 && (n.iridescence = this.iridescence), this.iridescenceIOR !== void 0 && (n.iridescenceIOR = this.iridescenceIOR), this.iridescenceThicknessMinimum !== void 0 && (n.iridescenceThicknessMinimum = this.iridescenceThicknessMinimum), this.iridescenceThicknessMaximum !== void 0 && (n.iridescenceThicknessMaximum = this.iridescenceThicknessMaximum), this.iridescenceMap && this.iridescenceMap.isTexture && (n.iridescenceMap = this.iridescenceMap.toJSON(e).uuid), this.iridescenceThicknessMap && this.iridescenceThicknessMap.isTexture && (n.iridescenceThicknessMap = this.iridescenceThicknessMap.toJSON(e).uuid), this.anisotropy !== void 0 && (n.anisotropy = this.anisotropy), this.anisotropyRotation !== void 0 && (n.anisotropyRotation = this.anisotropyRotation), this.anisotropyMap && this.anisotropyMap.isTexture && (n.anisotropyMap = this.anisotropyMap.toJSON(e).uuid), this.map && this.map.isTexture && (n.map = this.map.toJSON(e).uuid), this.matcap && this.matcap.isTexture && (n.matcap = this.matcap.toJSON(e).uuid), this.alphaMap && this.alphaMap.isTexture && (n.alphaMap = this.alphaMap.toJSON(e).uuid), this.lightMap && this.lightMap.isTexture && (n.lightMap = this.lightMap.toJSON(e).uuid, n.lightMapIntensity = this.lightMapIntensity), this.aoMap && this.aoMap.isTexture && (n.aoMap = this.aoMap.toJSON(e).uuid, n.aoMapIntensity = this.aoMapIntensity), this.bumpMap && this.bumpMap.isTexture && (n.bumpMap = this.bumpMap.toJSON(e).uuid, n.bumpScale = this.bumpScale), this.normalMap && this.normalMap.isTexture && (n.normalMap = this.normalMap.toJSON(e).uuid, n.normalMapType = this.normalMapType, n.normalScale = this.normalScale.toArray()), this.displacementMap && this.displacementMap.isTexture && (n.displacementMap = this.displacementMap.toJSON(e).uuid, n.displacementScale = this.displacementScale, n.displacementBias = this.displacementBias), this.roughnessMap && this.roughnessMap.isTexture && (n.roughnessMap = this.roughnessMap.toJSON(e).uuid), this.metalnessMap && this.metalnessMap.isTexture && (n.metalnessMap = this.metalnessMap.toJSON(e).uuid), this.emissiveMap && this.emissiveMap.isTexture && (n.emissiveMap = this.emissiveMap.toJSON(e).uuid), this.specularMap && this.specularMap.isTexture && (n.specularMap = this.specularMap.toJSON(e).uuid), this.specularIntensityMap && this.specularIntensityMap.isTexture && (n.specularIntensityMap = this.specularIntensityMap.toJSON(e).uuid), this.specularColorMap && this.specularColorMap.isTexture && (n.specularColorMap = this.specularColorMap.toJSON(e).uuid), this.envMap && this.envMap.isTexture && (n.envMap = this.envMap.toJSON(e).uuid, this.combine !== void 0 && (n.combine = this.combine)), this.envMapRotation !== void 0 && (n.envMapRotation = this.envMapRotation.toArray()), this.envMapIntensity !== void 0 && (n.envMapIntensity = this.envMapIntensity), this.reflectivity !== void 0 && (n.reflectivity = this.reflectivity), this.refractionRatio !== void 0 && (n.refractionRatio = this.refractionRatio), this.gradientMap && this.gradientMap.isTexture && (n.gradientMap = this.gradientMap.toJSON(e).uuid), this.transmission !== void 0 && (n.transmission = this.transmission), this.transmissionMap && this.transmissionMap.isTexture && (n.transmissionMap = this.transmissionMap.toJSON(e).uuid), this.thickness !== void 0 && (n.thickness = this.thickness), this.thicknessMap && this.thicknessMap.isTexture && (n.thicknessMap = this.thicknessMap.toJSON(e).uuid), this.attenuationDistance !== void 0 && (n.attenuationDistance = this.attenuationDistance), this.attenuationColor !== void 0 && (n.attenuationColor = this.attenuationColor.getHex()), this.size !== void 0 && (n.size = this.size), this.sizeAttenuation !== void 0 && (n.sizeAttenuation = this.sizeAttenuation), Array.isArray(this.clippingPlanes) && this.clippingPlanes.length > 0 && (n.clippingPlanes = this.clippingPlanes.map((r) => r.toJSON())), this.rotation !== void 0 && (n.rotation = this.rotation), this.depthPacking !== void 0 && (n.depthPacking = this.depthPacking), this.linewidth !== void 0 && (n.linewidth = this.linewidth), this.linecap !== void 0 && (n.linecap = this.linecap), this.linejoin !== void 0 && (n.linejoin = this.linejoin), this.dashSize !== void 0 && (n.dashSize = this.dashSize), this.gapSize !== void 0 && (n.gapSize = this.gapSize), this.scale !== void 0 && (n.scale = this.scale), this.wireframe !== void 0 && (n.wireframe = this.wireframe), this.wireframeLinewidth !== void 0 && (n.wireframeLinewidth = this.wireframeLinewidth), this.wireframeLinecap !== void 0 && (n.wireframeLinecap = this.wireframeLinecap), this.wireframeLinejoin !== void 0 && (n.wireframeLinejoin = this.wireframeLinejoin), this.flatShading !== void 0 && (n.flatShading = this.flatShading), this.fog !== void 0 && (n.fog = this.fog), Object.keys(this.userData).length > 0 && (n.userData = this.userData);
    function s(r) {
      let a = [];
      for (let o in r) {
        let l = r[o];
        delete l.metadata, a.push(l);
      }
      return a;
    }
    if (t) {
      let r = s(e.textures), a = s(e.images);
      r.length > 0 && (n.textures = r), a.length > 0 && (n.images = a);
    }
    return n;
  }
  fromJSON(e, t) {
    if (e.uuid !== void 0 && (this.uuid = e.uuid), e.name !== void 0 && (this.name = e.name), e.color !== void 0 && this.color !== void 0 && this.color.setHex(e.color), e.roughness !== void 0 && (this.roughness = e.roughness), e.metalness !== void 0 && (this.metalness = e.metalness), e.sheen !== void 0 && (this.sheen = e.sheen), e.sheenColor !== void 0 && (this.sheenColor = new we().setHex(e.sheenColor)), e.sheenRoughness !== void 0 && (this.sheenRoughness = e.sheenRoughness), e.emissive !== void 0 && this.emissive !== void 0 && this.emissive.setHex(e.emissive), e.specular !== void 0 && this.specular !== void 0 && this.specular.setHex(e.specular), e.specularIntensity !== void 0 && (this.specularIntensity = e.specularIntensity), e.specularColor !== void 0 && this.specularColor !== void 0 && this.specularColor.setHex(e.specularColor), e.shininess !== void 0 && (this.shininess = e.shininess), e.clearcoat !== void 0 && (this.clearcoat = e.clearcoat), e.clearcoatRoughness !== void 0 && (this.clearcoatRoughness = e.clearcoatRoughness), e.diffuseRoughness !== void 0 && (this.diffuseRoughness = e.diffuseRoughness), e.dispersion !== void 0 && (this.dispersion = e.dispersion), e.retroreflectivity !== void 0 && (this.retroreflectivity = e.retroreflectivity), e.iridescence !== void 0 && (this.iridescence = e.iridescence), e.iridescenceIOR !== void 0 && (this.iridescenceIOR = e.iridescenceIOR), e.iridescenceThicknessMinimum !== void 0 && (this.iridescenceThicknessMinimum = e.iridescenceThicknessMinimum), e.iridescenceThicknessMaximum !== void 0 && (this.iridescenceThicknessMaximum = e.iridescenceThicknessMaximum), e.iridescenceThicknessRange !== void 0 && (this.iridescenceThicknessMinimum = e.iridescenceThicknessRange[0], this.iridescenceThicknessMaximum = e.iridescenceThicknessRange[1]), e.transmission !== void 0 && (this.transmission = e.transmission), e.thickness !== void 0 && (this.thickness = e.thickness), e.attenuationDistance !== void 0 && (this.attenuationDistance = e.attenuationDistance), e.attenuationColor !== void 0 && this.attenuationColor !== void 0 && this.attenuationColor.setHex(e.attenuationColor), e.anisotropy !== void 0 && (this.anisotropy = e.anisotropy), e.anisotropyRotation !== void 0 && (this.anisotropyRotation = e.anisotropyRotation), e.fog !== void 0 && (this.fog = e.fog), e.flatShading !== void 0 && (this.flatShading = e.flatShading), e.blending !== void 0 && (this.blending = e.blending), e.combine !== void 0 && (this.combine = e.combine), e.side !== void 0 && (this.side = e.side), e.shadowSide !== void 0 && (this.shadowSide = e.shadowSide), e.opacity !== void 0 && (this.opacity = e.opacity), e.transparent !== void 0 && (this.transparent = e.transparent), e.alphaTest !== void 0 && (this.alphaTest = e.alphaTest), e.alphaHash !== void 0 && (this.alphaHash = e.alphaHash), e.depthFunc !== void 0 && (this.depthFunc = e.depthFunc), e.depthTest !== void 0 && (this.depthTest = e.depthTest), e.depthWrite !== void 0 && (this.depthWrite = e.depthWrite), e.colorWrite !== void 0 && (this.colorWrite = e.colorWrite), e.clippingPlanes !== void 0 && (this.clippingPlanes = e.clippingPlanes.map((n) => new bn().fromJSON(n))), e.clipIntersection !== void 0 && (this.clipIntersection = e.clipIntersection), e.clipShadows !== void 0 && (this.clipShadows = e.clipShadows), e.depthPacking !== void 0 && (this.depthPacking = e.depthPacking), e.blendSrc !== void 0 && (this.blendSrc = e.blendSrc), e.blendDst !== void 0 && (this.blendDst = e.blendDst), e.blendEquation !== void 0 && (this.blendEquation = e.blendEquation), e.blendSrcAlpha !== void 0 && (this.blendSrcAlpha = e.blendSrcAlpha), e.blendDstAlpha !== void 0 && (this.blendDstAlpha = e.blendDstAlpha), e.blendEquationAlpha !== void 0 && (this.blendEquationAlpha = e.blendEquationAlpha), e.blendColor !== void 0 && this.blendColor !== void 0 && this.blendColor.setHex(e.blendColor), e.blendAlpha !== void 0 && (this.blendAlpha = e.blendAlpha), e.stencilWriteMask !== void 0 && (this.stencilWriteMask = e.stencilWriteMask), e.stencilFunc !== void 0 && (this.stencilFunc = e.stencilFunc), e.stencilRef !== void 0 && (this.stencilRef = e.stencilRef), e.stencilFuncMask !== void 0 && (this.stencilFuncMask = e.stencilFuncMask), e.stencilFail !== void 0 && (this.stencilFail = e.stencilFail), e.stencilZFail !== void 0 && (this.stencilZFail = e.stencilZFail), e.stencilZPass !== void 0 && (this.stencilZPass = e.stencilZPass), e.stencilWrite !== void 0 && (this.stencilWrite = e.stencilWrite), e.wireframe !== void 0 && (this.wireframe = e.wireframe), e.wireframeLinewidth !== void 0 && (this.wireframeLinewidth = e.wireframeLinewidth), e.wireframeLinecap !== void 0 && (this.wireframeLinecap = e.wireframeLinecap), e.wireframeLinejoin !== void 0 && (this.wireframeLinejoin = e.wireframeLinejoin), e.rotation !== void 0 && (this.rotation = e.rotation), e.linewidth !== void 0 && (this.linewidth = e.linewidth), e.linecap !== void 0 && (this.linecap = e.linecap), e.linejoin !== void 0 && (this.linejoin = e.linejoin), e.dashSize !== void 0 && (this.dashSize = e.dashSize), e.gapSize !== void 0 && (this.gapSize = e.gapSize), e.scale !== void 0 && (this.scale = e.scale), e.polygonOffset !== void 0 && (this.polygonOffset = e.polygonOffset), e.polygonOffsetFactor !== void 0 && (this.polygonOffsetFactor = e.polygonOffsetFactor), e.polygonOffsetUnits !== void 0 && (this.polygonOffsetUnits = e.polygonOffsetUnits), e.dithering !== void 0 && (this.dithering = e.dithering), e.alphaToCoverage !== void 0 && (this.alphaToCoverage = e.alphaToCoverage), e.premultipliedAlpha !== void 0 && (this.premultipliedAlpha = e.premultipliedAlpha), e.forceSinglePass !== void 0 && (this.forceSinglePass = e.forceSinglePass), e.allowOverride !== void 0 && (this.allowOverride = e.allowOverride), e.visible !== void 0 && (this.visible = e.visible), e.toneMapped !== void 0 && (this.toneMapped = e.toneMapped), e.userData !== void 0 && (this.userData = e.userData), e.vertexColors !== void 0 && (typeof e.vertexColors == "number" ? this.vertexColors = e.vertexColors > 0 : this.vertexColors = e.vertexColors), e.size !== void 0 && (this.size = e.size), e.sizeAttenuation !== void 0 && (this.sizeAttenuation = e.sizeAttenuation), e.map !== void 0 && (this.map = t[e.map] || null), e.matcap !== void 0 && (this.matcap = t[e.matcap] || null), e.alphaMap !== void 0 && (this.alphaMap = t[e.alphaMap] || null), e.bumpMap !== void 0 && (this.bumpMap = t[e.bumpMap] || null), e.bumpScale !== void 0 && (this.bumpScale = e.bumpScale), e.normalMap !== void 0 && (this.normalMap = t[e.normalMap] || null), e.normalMapType !== void 0 && (this.normalMapType = e.normalMapType), e.normalScale !== void 0) {
      let n = e.normalScale;
      Array.isArray(n) === false && (n = [n, n]), this.normalScale = new De().fromArray(n);
    }
    return e.displacementMap !== void 0 && (this.displacementMap = t[e.displacementMap] || null), e.displacementScale !== void 0 && (this.displacementScale = e.displacementScale), e.displacementBias !== void 0 && (this.displacementBias = e.displacementBias), e.roughnessMap !== void 0 && (this.roughnessMap = t[e.roughnessMap] || null), e.metalnessMap !== void 0 && (this.metalnessMap = t[e.metalnessMap] || null), e.emissiveMap !== void 0 && (this.emissiveMap = t[e.emissiveMap] || null), e.emissiveIntensity !== void 0 && (this.emissiveIntensity = e.emissiveIntensity), e.specularMap !== void 0 && (this.specularMap = t[e.specularMap] || null), e.specularIntensityMap !== void 0 && (this.specularIntensityMap = t[e.specularIntensityMap] || null), e.specularColorMap !== void 0 && (this.specularColorMap = t[e.specularColorMap] || null), e.envMap !== void 0 && (this.envMap = t[e.envMap] || null), e.envMapRotation !== void 0 && this.envMapRotation.fromArray(e.envMapRotation), e.envMapIntensity !== void 0 && (this.envMapIntensity = e.envMapIntensity), e.reflectivity !== void 0 && (this.reflectivity = e.reflectivity), e.refractionRatio !== void 0 && (this.refractionRatio = e.refractionRatio), e.lightMap !== void 0 && (this.lightMap = t[e.lightMap] || null), e.lightMapIntensity !== void 0 && (this.lightMapIntensity = e.lightMapIntensity), e.aoMap !== void 0 && (this.aoMap = t[e.aoMap] || null), e.aoMapIntensity !== void 0 && (this.aoMapIntensity = e.aoMapIntensity), e.gradientMap !== void 0 && (this.gradientMap = t[e.gradientMap] || null), e.clearcoatMap !== void 0 && (this.clearcoatMap = t[e.clearcoatMap] || null), e.clearcoatRoughnessMap !== void 0 && (this.clearcoatRoughnessMap = t[e.clearcoatRoughnessMap] || null), e.clearcoatNormalMap !== void 0 && (this.clearcoatNormalMap = t[e.clearcoatNormalMap] || null), e.clearcoatNormalScale !== void 0 && (this.clearcoatNormalScale = new De().fromArray(e.clearcoatNormalScale)), e.diffuseRoughnessMap !== void 0 && (this.diffuseRoughnessMap = t[e.diffuseRoughnessMap] || null), e.iridescenceMap !== void 0 && (this.iridescenceMap = t[e.iridescenceMap] || null), e.iridescenceThicknessMap !== void 0 && (this.iridescenceThicknessMap = t[e.iridescenceThicknessMap] || null), e.transmissionMap !== void 0 && (this.transmissionMap = t[e.transmissionMap] || null), e.thicknessMap !== void 0 && (this.thicknessMap = t[e.thicknessMap] || null), e.anisotropyMap !== void 0 && (this.anisotropyMap = t[e.anisotropyMap] || null), e.sheenColorMap !== void 0 && (this.sheenColorMap = t[e.sheenColorMap] || null), e.sheenRoughnessMap !== void 0 && (this.sheenRoughnessMap = t[e.sheenRoughnessMap] || null), this;
  }
  clone() {
    return new this.constructor().copy(this);
  }
  copy(e) {
    this.name = e.name, this.blending = e.blending, this.side = e.side, this.vertexColors = e.vertexColors, this.opacity = e.opacity, this.transparent = e.transparent, this.blendSrc = e.blendSrc, this.blendDst = e.blendDst, this.blendEquation = e.blendEquation, this.blendSrcAlpha = e.blendSrcAlpha, this.blendDstAlpha = e.blendDstAlpha, this.blendEquationAlpha = e.blendEquationAlpha, this.blendColor.copy(e.blendColor), this.blendAlpha = e.blendAlpha, this.depthFunc = e.depthFunc, this.depthTest = e.depthTest, this.depthWrite = e.depthWrite, this.stencilWriteMask = e.stencilWriteMask, this.stencilFunc = e.stencilFunc, this.stencilRef = e.stencilRef, this.stencilFuncMask = e.stencilFuncMask, this.stencilFail = e.stencilFail, this.stencilZFail = e.stencilZFail, this.stencilZPass = e.stencilZPass, this.stencilWrite = e.stencilWrite;
    let t = e.clippingPlanes, n = null;
    if (t !== null) {
      let s = t.length;
      n = new Array(s);
      for (let r = 0; r !== s; ++r) n[r] = t[r].clone();
    }
    return this.clippingPlanes = n, this.clipIntersection = e.clipIntersection, this.clipShadows = e.clipShadows, this.shadowSide = e.shadowSide, this.colorWrite = e.colorWrite, this.precision = e.precision, this.polygonOffset = e.polygonOffset, this.polygonOffsetFactor = e.polygonOffsetFactor, this.polygonOffsetUnits = e.polygonOffsetUnits, this.dithering = e.dithering, this.alphaTest = e.alphaTest, this.alphaHash = e.alphaHash, this.alphaToCoverage = e.alphaToCoverage, this.premultipliedAlpha = e.premultipliedAlpha, this.forceSinglePass = e.forceSinglePass, this.allowOverride = e.allowOverride, this.visible = e.visible, this.toneMapped = e.toneMapped, this.userData = JSON.parse(JSON.stringify(e.userData)), this;
  }
  dispose() {
    this.dispatchEvent({ type: "dispose" });
  }
  set needsUpdate(e) {
    e === true && this.version++;
  }
}, yi = class extends Yt {
  constructor(e) {
    super(), this.isSpriteMaterial = true, this.type = "SpriteMaterial", this.color = new we(16777215), this.map = null, this.alphaMap = null, this.rotation = 0, this.sizeAttenuation = true, this.transparent = true, this.fog = true, this.setValues(e);
  }
  copy(e) {
    return super.copy(e), this.color.copy(e.color), this.map = e.map, this.alphaMap = e.alphaMap, this.rotation = e.rotation, this.sizeAttenuation = e.sizeAttenuation, this.fog = e.fog, this;
  }
}, ms, sr = new N(), gs = new N(), _s = new N(), xs = new De(), rr = new De(), pd = new Ne(), ua = new N(), ar = new N(), da = new N(), tu = new De(), Dl = new De(), nu = new De(), Vi = class extends lt {
  constructor(e = new yi()) {
    if (super(), this.isSprite = true, this.type = "Sprite", ms === void 0) {
      ms = new Nt();
      let t = new Float32Array([-0.5, -0.5, 0, 0, 0, 0.5, -0.5, 0, 1, 0, 0.5, 0.5, 0, 1, 1, -0.5, 0.5, 0, 0, 1]), n = new Gi(t, 5);
      ms.setIndex([0, 1, 2, 0, 2, 3]), ms.setAttribute("position", new vi(n, 3, 0, false)), ms.setAttribute("uv", new vi(n, 2, 3, false));
    }
    this.geometry = ms, this.material = e, this.center = new De(0.5, 0.5), this.count = 1;
  }
  intersectsFrustum(e) {
    return e.intersectsSprite(this);
  }
  raycast(e, t) {
    e.camera === null && Le('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'), gs.setFromMatrixScale(this.matrixWorld), pd.copy(e.camera.matrixWorld), this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse, this.matrixWorld), _s.setFromMatrixPosition(this.modelViewMatrix), e.camera.isPerspectiveCamera && this.material.sizeAttenuation === false && gs.multiplyScalar(-_s.z);
    let n = this.material.rotation, s, r;
    n !== 0 && (r = Math.cos(n), s = Math.sin(n));
    let a = this.center;
    fa(ua.set(-0.5, -0.5, 0), _s, a, gs, s, r), fa(ar.set(0.5, -0.5, 0), _s, a, gs, s, r), fa(da.set(0.5, 0.5, 0), _s, a, gs, s, r), tu.set(0, 0), Dl.set(1, 0), nu.set(1, 1);
    let o = e.ray.intersectTriangle(ua, ar, da, false, sr);
    if (o === null && (fa(ar.set(-0.5, 0.5, 0), _s, a, gs, s, r), Dl.set(0, 1), o = e.ray.intersectTriangle(ua, da, ar, false, sr), o === null)) return;
    let l = e.ray.origin.distanceTo(sr);
    l < e.near || l > e.far || t.push({ distance: l, point: sr.clone(), uv: $n.getInterpolation(sr, ua, ar, da, tu, Dl, nu, new De()), face: null, object: this });
  }
  copy(e, t) {
    return super.copy(e, t), e.center !== void 0 && this.center.copy(e.center), this.material = e.material, this;
  }
  toJSON(e) {
    let t = super.toJSON(e);
    return t.object.center = this.center.toArray(), t;
  }
};
function fa(i13, e, t, n, s, r) {
  xs.subVectors(i13, t).addScalar(0.5).multiply(n), s !== void 0 ? (rr.x = r * xs.x - s * xs.y, rr.y = s * xs.x + r * xs.y) : rr.copy(xs), i13.copy(e), i13.x += rr.x, i13.y += rr.y, i13.applyMatrix4(pd);
}
var Zn = new N(), Ul = new N(), pa = new N(), ma = new N(), Wi = class {
  constructor(e = new N(), t = new N(0, 0, -1)) {
    this.origin = e, this.direction = t;
  }
  set(e, t) {
    return this.origin.copy(e), this.direction.copy(t), this;
  }
  copy(e) {
    return this.origin.copy(e.origin), this.direction.copy(e.direction), this;
  }
  at(e, t) {
    return t.copy(this.origin).addScaledVector(this.direction, e);
  }
  lookAt(e) {
    return this.direction.copy(e).sub(this.origin).normalize(), this;
  }
  recast(e) {
    return this.origin.copy(this.at(e, Zn)), this;
  }
  closestPointToPoint(e, t) {
    t.subVectors(e, this.origin);
    let n = t.dot(this.direction);
    return n < 0 ? t.copy(this.origin) : t.copy(this.origin).addScaledVector(this.direction, n);
  }
  distanceToPoint(e) {
    return Math.sqrt(this.distanceSqToPoint(e));
  }
  distanceSqToPoint(e) {
    let t = Zn.subVectors(e, this.origin).dot(this.direction);
    return t < 0 ? this.origin.distanceToSquared(e) : (Zn.copy(this.origin).addScaledVector(this.direction, t), Zn.distanceToSquared(e));
  }
  distanceSqToSegment(e, t, n, s) {
    Ul.copy(e).add(t).multiplyScalar(0.5), pa.copy(t).sub(e).normalize(), ma.copy(this.origin).sub(Ul);
    let r = e.distanceTo(t) * 0.5, a = -this.direction.dot(pa), o = ma.dot(this.direction), l = -ma.dot(pa), c = ma.lengthSq(), h = Math.abs(1 - a * a), u, d, f, g;
    if (h > 0) if (u = a * l - o, d = a * o - l, g = r * h, u >= 0) if (d >= -g) if (d <= g) {
      let y = 1 / h;
      u *= y, d *= y, f = u * (u + a * d + 2 * o) + d * (a * u + d + 2 * l) + c;
    } else d = r, u = Math.max(0, -(a * d + o)), f = -u * u + d * (d + 2 * l) + c;
    else d = -r, u = Math.max(0, -(a * d + o)), f = -u * u + d * (d + 2 * l) + c;
    else d <= -g ? (u = Math.max(0, -(-a * r + o)), d = u > 0 ? -r : Math.min(Math.max(-r, -l), r), f = -u * u + d * (d + 2 * l) + c) : d <= g ? (u = 0, d = Math.min(Math.max(-r, -l), r), f = d * (d + 2 * l) + c) : (u = Math.max(0, -(a * r + o)), d = u > 0 ? r : Math.min(Math.max(-r, -l), r), f = -u * u + d * (d + 2 * l) + c);
    else d = a > 0 ? -r : r, u = Math.max(0, -(a * d + o)), f = -u * u + d * (d + 2 * l) + c;
    return n && n.copy(this.origin).addScaledVector(this.direction, u), s && s.copy(Ul).addScaledVector(pa, d), f;
  }
  intersectSphere(e, t) {
    if (e.radius < 0) return null;
    Zn.subVectors(e.center, this.origin);
    let n = Zn.dot(this.direction), s = Zn.dot(Zn) - n * n, r = e.radius * e.radius;
    if (s > r) return null;
    let a = Math.sqrt(r - s), o = n - a, l = n + a;
    return l < 0 ? null : o < 0 ? this.at(l, t) : this.at(o, t);
  }
  intersectsSphere(e) {
    return e.radius < 0 ? false : this.distanceSqToPoint(e.center) <= e.radius * e.radius;
  }
  distanceToPlane(e) {
    let t = e.normal.dot(this.direction);
    if (t === 0) return e.distanceToPoint(this.origin) === 0 ? 0 : null;
    let n = -(this.origin.dot(e.normal) + e.constant) / t;
    return n >= 0 ? n : null;
  }
  intersectPlane(e, t) {
    let n = this.distanceToPlane(e);
    return n === null ? null : this.at(n, t);
  }
  intersectsPlane(e) {
    let t = e.distanceToPoint(this.origin);
    return t === 0 || e.normal.dot(this.direction) * t < 0;
  }
  intersectBox(e, t) {
    let n, s, r, a, o, l, c = 1 / this.direction.x, h = 1 / this.direction.y, u = 1 / this.direction.z, d = this.origin;
    return c >= 0 ? (n = (e.min.x - d.x) * c, s = (e.max.x - d.x) * c) : (n = (e.max.x - d.x) * c, s = (e.min.x - d.x) * c), h >= 0 ? (r = (e.min.y - d.y) * h, a = (e.max.y - d.y) * h) : (r = (e.max.y - d.y) * h, a = (e.min.y - d.y) * h), n > a || r > s || ((r > n || isNaN(n)) && (n = r), (a < s || isNaN(s)) && (s = a), u >= 0 ? (o = (e.min.z - d.z) * u, l = (e.max.z - d.z) * u) : (o = (e.max.z - d.z) * u, l = (e.min.z - d.z) * u), n > l || o > s) || ((o > n || n !== n) && (n = o), (l < s || s !== s) && (s = l), s < 0) ? null : this.at(n >= 0 ? n : s, t);
  }
  intersectsBox(e) {
    return this.intersectBox(e, Zn) !== null;
  }
  intersectTriangle(e, t, n, s, r) {
    let a = this.origin, o = this.direction, l = o.x, c = o.y, h = o.z, u = e.x - a.x, d = e.y - a.y, f = e.z - a.z, g = t.x - a.x, y = t.y - a.y, m = t.z - a.z, p = n.x - a.x, M = n.y - a.y, E = n.z - a.z, S = Math.abs(l), w = Math.abs(c), A = Math.abs(h), _, b, O, P, D, H, Y, I, X, $, G, ne;
    if (S >= w && S >= A ? (O = l, H = u, X = g, ne = p, l >= 0 ? (_ = c, b = h, P = d, D = f, Y = y, I = m, $ = M, G = E) : (_ = h, b = c, P = f, D = d, Y = m, I = y, $ = E, G = M)) : w >= A ? (O = c, H = d, X = y, ne = M, c >= 0 ? (_ = h, b = l, P = f, D = u, Y = m, I = g, $ = E, G = p) : (_ = l, b = h, P = u, D = f, Y = g, I = m, $ = p, G = E)) : (O = h, H = f, X = m, ne = E, h >= 0 ? (_ = l, b = c, P = u, D = d, Y = g, I = y, $ = p, G = M) : (_ = c, b = l, P = d, D = u, Y = y, I = g, $ = M, G = p)), O === 0) return null;
    let W = _ / O, Q = b / O, ee = 1 / O, Se = P - W * H, Oe = D - Q * H, Z = Y - W * X, me = I - Q * X, ve = $ - W * ne, Re = G - Q * ne, ge = ve * me - Re * Z, ke = Se * Re - Oe * ve, mt = Z * Oe - me * Se;
    if (s) {
      if (ge < 0 || ke < 0 || mt < 0) return null;
    } else if ((ge < 0 || ke < 0 || mt < 0) && (ge > 0 || ke > 0 || mt > 0)) return null;
    let Pe = ge + ke + mt;
    if (Pe === 0) return null;
    let Qe = ee * (ge * H + ke * X + mt * ne);
    return (Pe > 0 ? Qe < 0 : Qe > 0) ? null : this.at(Qe / Pe, r);
  }
  applyMatrix4(e) {
    return this.origin.applyMatrix4(e), this.direction.transformDirection(e), this;
  }
  equals(e) {
    return e.origin.equals(this.origin) && e.direction.equals(this.direction);
  }
  clone() {
    return new this.constructor().copy(this);
  }
}, Ht = class extends Yt {
  constructor(e) {
    super(), this.isMeshBasicMaterial = true, this.type = "MeshBasicMaterial", this.color = new we(16777215), this.map = null, this.lightMap = null, this.lightMapIntensity = 1, this.aoMap = null, this.aoMapIntensity = 1, this.specularMap = null, this.alphaMap = null, this.envMap = null, this.envMapRotation = new ei(), this.combine = nc, this.reflectivity = 1, this.refractionRatio = 0.98, this.wireframe = false, this.wireframeLinewidth = 1, this.wireframeLinecap = "round", this.wireframeLinejoin = "round", this.fog = true, this.setValues(e);
  }
  copy(e) {
    return super.copy(e), this.color.copy(e.color), this.map = e.map, this.lightMap = e.lightMap, this.lightMapIntensity = e.lightMapIntensity, this.aoMap = e.aoMap, this.aoMapIntensity = e.aoMapIntensity, this.specularMap = e.specularMap, this.alphaMap = e.alphaMap, this.envMap = e.envMap, this.envMapRotation.copy(e.envMapRotation), this.combine = e.combine, this.reflectivity = e.reflectivity, this.refractionRatio = e.refractionRatio, this.wireframe = e.wireframe, this.wireframeLinewidth = e.wireframeLinewidth, this.wireframeLinecap = e.wireframeLinecap, this.wireframeLinejoin = e.wireframeLinejoin, this.fog = e.fog, this;
  }
}, iu = new Ne(), Di = new Wi(), ga = new Jt(), su = new N(), _a = new N(), xa = new N(), va = new N(), Fl = new N(), ya = new N(), ru = new N(), Ma = new N(), ft = class extends lt {
  constructor(e = new Nt(), t = new Ht()) {
    super(), this.isMesh = true, this.type = "Mesh", this.geometry = e, this.material = t, this.morphTargetDictionary = void 0, this.morphTargetInfluences = void 0, this.count = 1, this.updateMorphTargets();
  }
  copy(e, t) {
    return super.copy(e, t), e.morphTargetInfluences !== void 0 ? this.morphTargetInfluences = e.morphTargetInfluences.slice() : this.morphTargetInfluences = void 0, e.morphTargetDictionary !== void 0 ? this.morphTargetDictionary = Object.assign({}, e.morphTargetDictionary) : this.morphTargetDictionary = void 0, this.material = Array.isArray(e.material) ? e.material.slice() : e.material, this.geometry = e.geometry, this;
  }
  updateMorphTargets() {
    let t = this.geometry.morphAttributes, n = Object.keys(t);
    if (n.length > 0) {
      let s = t[n[0]];
      if (s !== void 0) {
        this.morphTargetInfluences = [], this.morphTargetDictionary = {};
        for (let r = 0, a = s.length; r < a; r++) {
          let o = s[r].name || String(r);
          this.morphTargetInfluences.push(0), this.morphTargetDictionary[o] = r;
        }
      }
    }
  }
  getVertexPosition(e, t) {
    let n = this.geometry, s = n.attributes.position, r = n.morphAttributes.position, a = n.morphTargetsRelative;
    t.fromBufferAttribute(s, e);
    let o = this.morphTargetInfluences;
    if (r && o) {
      ya.set(0, 0, 0);
      for (let l = 0, c = r.length; l < c; l++) {
        let h = o[l], u = r[l];
        h !== 0 && (Fl.fromBufferAttribute(u, e), a ? ya.addScaledVector(Fl, h) : ya.addScaledVector(Fl.sub(t), h));
      }
      t.add(ya);
    }
    return t;
  }
  intersectsFrustum(e) {
    return e.intersectsObject(this);
  }
  raycast(e, t) {
    let n = this.geometry, s = this.material, r = this.matrixWorld;
    s !== void 0 && (n.boundingSphere === null && n.computeBoundingSphere(), ga.copy(n.boundingSphere), ga.applyMatrix4(r), Di.copy(e.ray).recast(e.near), !(ga.containsPoint(Di.origin) === false && (Di.intersectSphere(ga, su) === null || Di.origin.distanceToSquared(su) > __pow(e.far - e.near, 2))) && (iu.copy(r).invert(), Di.copy(e.ray).applyMatrix4(iu), !(n.boundingBox !== null && Di.intersectsBox(n.boundingBox) === false) && this._computeIntersections(e, t, Di)));
  }
  _computeIntersections(e, t, n) {
    let s, r = this.geometry, a = this.material, o = r.index, l = r.attributes.position, c = r.attributes.uv, h = r.attributes.uv1, u = r.attributes.normal, d = r.groups, f = r.drawRange;
    if (o !== null) if (Array.isArray(a)) for (let g = 0, y = d.length; g < y; g++) {
      let m = d[g], p = a[m.materialIndex], M = Math.max(m.start, f.start), E = Math.min(o.count, Math.min(m.start + m.count, f.start + f.count));
      for (let S = M, w = E; S < w; S += 3) {
        let A = o.getX(S), _ = o.getX(S + 1), b = o.getX(S + 2);
        s = Sa(this, p, e, n, c, h, u, A, _, b), s && (s.faceIndex = Math.floor(S / 3), s.face.materialIndex = m.materialIndex, t.push(s));
      }
    }
    else {
      let g = Math.max(0, f.start), y = Math.min(o.count, f.start + f.count);
      for (let m = g, p = y; m < p; m += 3) {
        let M = o.getX(m), E = o.getX(m + 1), S = o.getX(m + 2);
        s = Sa(this, a, e, n, c, h, u, M, E, S), s && (s.faceIndex = Math.floor(m / 3), t.push(s));
      }
    }
    else if (l !== void 0) if (Array.isArray(a)) for (let g = 0, y = d.length; g < y; g++) {
      let m = d[g], p = a[m.materialIndex], M = Math.max(m.start, f.start), E = Math.min(l.count, Math.min(m.start + m.count, f.start + f.count));
      for (let S = M, w = E; S < w; S += 3) {
        let A = S, _ = S + 1, b = S + 2;
        s = Sa(this, p, e, n, c, h, u, A, _, b), s && (s.faceIndex = Math.floor(S / 3), s.face.materialIndex = m.materialIndex, t.push(s));
      }
    }
    else {
      let g = Math.max(0, f.start), y = Math.min(l.count, f.start + f.count);
      for (let m = g, p = y; m < p; m += 3) {
        let M = m, E = m + 1, S = m + 2;
        s = Sa(this, a, e, n, c, h, u, M, E, S), s && (s.faceIndex = Math.floor(m / 3), t.push(s));
      }
    }
  }
};
function vp(i13, e, t, n, s, r, a, o) {
  let l;
  if (e.side === Dt ? l = n.intersectTriangle(a, r, s, true, o) : l = n.intersectTriangle(s, r, a, e.side === Fn, o), l === null) return null;
  Ma.copy(o), Ma.applyMatrix4(i13.matrixWorld);
  let c = t.ray.origin.distanceTo(Ma);
  return c < t.near || c > t.far ? null : { distance: c, point: Ma.clone(), object: i13 };
}
function Sa(i13, e, t, n, s, r, a, o, l, c) {
  i13.getVertexPosition(o, _a), i13.getVertexPosition(l, xa), i13.getVertexPosition(c, va);
  let h = vp(i13, e, t, n, _a, xa, va, ru);
  if (h) {
    let u = new N();
    $n.getBarycoord(ru, _a, xa, va, u), s && (h.uv = $n.getInterpolatedAttribute(s, o, l, c, u, new De())), r && (h.uv1 = $n.getInterpolatedAttribute(r, o, l, c, u, new De())), a && (h.normal = $n.getInterpolatedAttribute(a, o, l, c, u, new N()), h.normal.dot(n.direction) > 0 && h.normal.multiplyScalar(-1));
    let d = { a: o, b: l, c, normal: new N(), materialIndex: 0 };
    $n.getNormal(_a, xa, va, d.normal), h.face = d, h.barycoord = u;
  }
  return h;
}
var or = new tt(), au = new tt(), ou = new tt(), yp = new tt(), lu = new Ne(), ba = new N(), Ol = new Jt(), cu = new Ne(), Bl = new Wi(), Xi = class extends ft {
  constructor(e, t) {
    super(e, t), this.isSkinnedMesh = true, this.type = "SkinnedMesh", this.bindMode = Gl, this.bindMatrix = new Ne(), this.bindMatrixInverse = new Ne(), this.boundingBox = null, this.boundingSphere = null;
  }
  computeBoundingBox() {
    let e = this.geometry;
    this.boundingBox === null && (this.boundingBox = new sn()), this.boundingBox.makeEmpty();
    let t = e.getAttribute("position");
    for (let n = 0; n < t.count; n++) this.getVertexPosition(n, ba), this.boundingBox.expandByPoint(ba);
  }
  computeBoundingSphere() {
    let e = this.geometry;
    this.boundingSphere === null && (this.boundingSphere = new Jt()), this.boundingSphere.makeEmpty();
    let t = e.getAttribute("position");
    for (let n = 0; n < t.count; n++) this.getVertexPosition(n, ba), this.boundingSphere.expandByPoint(ba);
  }
  copy(e, t) {
    return super.copy(e, t), this.bindMode = e.bindMode, this.bindMatrix.copy(e.bindMatrix), this.bindMatrixInverse.copy(e.bindMatrixInverse), this.skeleton = e.skeleton, this.boundingBox = e.boundingBox !== null ? e.boundingBox.clone() : null, this.boundingSphere = e.boundingSphere !== null ? e.boundingSphere.clone() : null, this;
  }
  raycast(e, t) {
    let n = this.material, s = this.matrixWorld;
    n !== void 0 && (this.boundingSphere === null && this.computeBoundingSphere(), Ol.copy(this.boundingSphere), Ol.applyMatrix4(s), e.ray.intersectsSphere(Ol) !== false && (cu.copy(s).invert(), Bl.copy(e.ray).applyMatrix4(cu), !(this.boundingBox !== null && Bl.intersectsBox(this.boundingBox) === false) && this._computeIntersections(e, t, Bl)));
  }
  getVertexPosition(e, t) {
    return super.getVertexPosition(e, t), this.applyBoneTransform(e, t), t;
  }
  bind(e, t) {
    this.skeleton = e, t === void 0 && (this.updateMatrixWorld(true), this.skeleton.calculateInverses(), t = this.matrixWorld), this.bindMatrix.copy(t), this.bindMatrixInverse.copy(t).invert();
  }
  pose() {
    this.skeleton.pose();
  }
  normalizeSkinWeights() {
    let e = new tt(), t = this.geometry.attributes.skinWeight;
    for (let n = 0, s = t.count; n < s; n++) {
      e.fromBufferAttribute(t, n);
      let r = 1 / e.manhattanLength();
      r !== 1 / 0 ? e.multiplyScalar(r) : e.set(1, 0, 0, 0), t.setXYZW(n, e.x, e.y, e.z, e.w);
    }
  }
  updateMatrixWorld(e) {
    super.updateMatrixWorld(e), this.bindMode === Gl ? this.bindMatrixInverse.copy(this.matrixWorld).invert() : this.bindMode === ju ? this.bindMatrixInverse.copy(this.bindMatrix).invert() : Te("SkinnedMesh: Unrecognized bindMode: " + this.bindMode);
  }
  applyBoneTransform(e, t) {
    let n = this.skeleton, s = this.geometry;
    au.fromBufferAttribute(s.attributes.skinIndex, e), ou.fromBufferAttribute(s.attributes.skinWeight, e), t.isVector4 ? (or.copy(t), t.set(0, 0, 0, 0)) : (or.set(t.x, t.y, t.z, 1), t.set(0, 0, 0)), or.applyMatrix4(this.bindMatrix);
    for (let r = 0; r < 4; r++) {
      let a = ou.getComponent(r);
      if (a !== 0) {
        let o = au.getComponent(r);
        lu.multiplyMatrices(n.bones[o].matrixWorld, n.boneInverses[o]), t.addScaledVector(yp.copy(or).applyMatrix4(lu), a);
      }
    }
    return t.isVector4 && (t.w = or.w), t.applyMatrix4(this.bindMatrixInverse);
  }
}, Ps = class extends lt {
  constructor() {
    super(), this.isBone = true, this.type = "Bone";
  }
}, Ls = class extends bt {
  constructor(e = null, t = 1, n = 1, s, r, a, o, l, c = pt, h = pt, u, d) {
    super(null, a, o, l, c, h, s, r, u, d), this.isDataTexture = true, this.image = { data: e, width: t, height: n }, this.generateMipmaps = false, this.flipY = false, this.unpackAlignment = 1;
  }
}, hu = new Ne(), Mp = new Ne(), Sr = class i7 {
  constructor(e = [], t = []) {
    this.uuid = Bn(), this.bones = e.slice(0), this.boneInverses = t, this.boneMatrices = null, this.previousBoneMatrices = null, this.boneTexture = null, this.previousBoneTexture = null, this.init();
  }
  init() {
    let e = this.bones, t = this.boneInverses;
    if (this.boneMatrices = new Float32Array(e.length * 16), t.length === 0) this.calculateInverses();
    else if (e.length !== t.length) {
      Te("Skeleton: Number of inverse bone matrices does not match amount of bones."), this.boneInverses = [];
      for (let n = 0, s = this.bones.length; n < s; n++) this.boneInverses.push(new Ne());
    }
  }
  calculateInverses() {
    this.boneInverses.length = 0;
    for (let e = 0, t = this.bones.length; e < t; e++) {
      let n = new Ne();
      this.bones[e] && n.copy(this.bones[e].matrixWorld).invert(), this.boneInverses.push(n);
    }
  }
  pose() {
    for (let e = 0, t = this.bones.length; e < t; e++) {
      let n = this.bones[e];
      n && n.matrixWorld.copy(this.boneInverses[e]).invert();
    }
    for (let e = 0, t = this.bones.length; e < t; e++) {
      let n = this.bones[e];
      n && (n.parent && n.parent.isBone ? (n.matrix.copy(n.parent.matrixWorld).invert(), n.matrix.multiply(n.matrixWorld)) : n.matrix.copy(n.matrixWorld), n.matrix.decompose(n.position, n.quaternion, n.scale));
    }
  }
  update() {
    let e = this.bones, t = this.boneInverses, n = this.boneMatrices, s = this.boneTexture;
    for (let r = 0, a = e.length; r < a; r++) {
      let o = e[r] ? e[r].matrixWorld : Mp;
      hu.multiplyMatrices(o, t[r]), hu.toArray(n, r * 16);
    }
    s !== null && (s.needsUpdate = true);
  }
  clone() {
    return new i7(this.bones, this.boneInverses);
  }
  computeBoneTexture() {
    let e = Math.sqrt(this.bones.length * 4);
    e = Math.ceil(e / 4) * 4, e = Math.max(e, 4);
    let t = new Float32Array(e * e * 4);
    t.set(this.boneMatrices);
    let n = new Ls(t, e, e, mn, an);
    return n.needsUpdate = true, this.boneMatrices = t, this.boneTexture = n, this;
  }
  getBoneByName(e) {
    for (let t = 0, n = this.bones.length; t < n; t++) {
      let s = this.bones[t];
      if (s.name === e) return s;
    }
  }
  dispose() {
    this.boneTexture !== null && (this.boneTexture.dispose(), this.boneTexture = null), this.previousBoneTexture !== null && (this.previousBoneTexture.dispose(), this.previousBoneTexture = null);
  }
  fromJSON(e, t) {
    this.uuid = e.uuid;
    for (let n = 0, s = e.bones.length; n < s; n++) {
      let r = e.bones[n], a = t[r];
      a === void 0 && (Te("Skeleton: No bone found with UUID:", r), a = new Ps()), this.bones.push(a), this.boneInverses.push(new Ne().fromArray(e.boneInverses[n]));
    }
    return this.init(), this;
  }
  toJSON() {
    let e = { metadata: { version: 4.7, type: "Skeleton", generator: "Skeleton.toJSON" }, bones: [], boneInverses: [] };
    e.uuid = this.uuid;
    let t = this.bones, n = this.boneInverses;
    for (let s = 0, r = t.length; s < r; s++) {
      let a = t[s];
      e.bones.push(a.uuid);
      let o = n[s];
      e.boneInverses.push(o.toArray());
    }
    return e;
  }
}, ti = class extends xt {
  constructor(e, t, n, s = 1) {
    super(e, t, n), this.isInstancedBufferAttribute = true, this.meshPerAttribute = s;
  }
  copy(e) {
    return super.copy(e), this.meshPerAttribute = e.meshPerAttribute, this;
  }
  toJSON() {
    let e = super.toJSON();
    return e.meshPerAttribute = this.meshPerAttribute, e.isInstancedBufferAttribute = true, e;
  }
}, vs = new Ne(), uu = new Ne(), Ta = [], du = new sn(), Sp = new Ne(), lr = new ft(), cr = new Jt(), br = class extends ft {
  constructor(e, t, n) {
    super(e, t), this.isInstancedMesh = true, this.instanceMatrix = new ti(new Float32Array(n * 16), 16), this.instanceColor = null, this.morphTexture = null, this.count = n, this.boundingBox = null, this.boundingSphere = null;
    for (let s = 0; s < n; s++) this.setMatrixAt(s, Sp);
  }
  computeBoundingBox() {
    let e = this.geometry, t = this.count;
    this.boundingBox === null && (this.boundingBox = new sn()), e.boundingBox === null && e.computeBoundingBox(), this.boundingBox.makeEmpty();
    for (let n = 0; n < t; n++) this.getMatrixAt(n, vs), du.copy(e.boundingBox).applyMatrix4(vs), this.boundingBox.union(du);
  }
  computeBoundingSphere() {
    let e = this.geometry, t = this.count;
    this.boundingSphere === null && (this.boundingSphere = new Jt()), e.boundingSphere === null && e.computeBoundingSphere(), this.boundingSphere.makeEmpty();
    for (let n = 0; n < t; n++) this.getMatrixAt(n, vs), cr.copy(e.boundingSphere).applyMatrix4(vs), this.boundingSphere.union(cr);
  }
  copy(e, t) {
    return super.copy(e, t), this.instanceMatrix.copy(e.instanceMatrix), this.morphTexture = e.morphTexture !== null ? e.morphTexture.clone() : null, this.instanceColor = e.instanceColor !== null ? e.instanceColor.clone() : null, this.count = e.count, this.boundingBox = e.boundingBox !== null ? e.boundingBox.clone() : null, this.boundingSphere = e.boundingSphere !== null ? e.boundingSphere.clone() : null, this;
  }
  getColorAt(e, t) {
    return this.instanceColor === null ? t.setRGB(1, 1, 1) : t.fromArray(this.instanceColor.array, e * 3);
  }
  getMatrixAt(e, t) {
    return t.fromArray(this.instanceMatrix.array, e * 16);
  }
  getMorphAt(e, t) {
    let n = t.morphTargetInfluences, s = this.morphTexture.source.data.data, r = n.length + 1, a = e * r + 1;
    for (let o = 0; o < n.length; o++) n[o] = s[a + o];
  }
  raycast(e, t) {
    let n = this.matrixWorld, s = this.count;
    if (lr.geometry = this.geometry, lr.material = this.material, lr.material !== void 0 && (this.boundingSphere === null && this.computeBoundingSphere(), cr.copy(this.boundingSphere), cr.applyMatrix4(n), e.ray.intersectsSphere(cr) !== false)) for (let r = 0; r < s; r++) {
      this.getMatrixAt(r, vs), uu.multiplyMatrices(n, vs), lr.matrixWorld = uu, lr.raycast(e, Ta);
      for (let a = 0, o = Ta.length; a < o; a++) {
        let l = Ta[a];
        l.instanceId = r, l.object = this, t.push(l);
      }
      Ta.length = 0;
    }
  }
  setColorAt(e, t) {
    return this.instanceColor === null && (this.instanceColor = new ti(new Float32Array(this.instanceMatrix.count * 3).fill(1), 3)), t.toArray(this.instanceColor.array, e * 3), this;
  }
  setMatrixAt(e, t) {
    return t.toArray(this.instanceMatrix.array, e * 16), this;
  }
  setMorphAt(e, t) {
    let n = t.morphTargetInfluences, s = n.length + 1;
    this.morphTexture === null && (this.morphTexture = new Ls(new Float32Array(s * this.count), s, this.count, uo, an));
    let r = this.morphTexture.source.data.data, a = 0;
    for (let c = 0; c < n.length; c++) a += n[c];
    let o = this.geometry.morphTargetsRelative ? 1 : 1 - a, l = s * e;
    return r[l] = o, r.set(n, l + 1), this;
  }
  updateMorphTargets() {
  }
  dispose() {
    super.dispose(), this.instanceMatrix.dispose(), this.instanceColor !== null && this.instanceColor.dispose(), this.morphTexture !== null && (this.morphTexture.dispose(), this.morphTexture = null);
  }
}, Ui = new Jt(), bp = new De(0.5, 0.5), Aa = new N(), Mi = class {
  constructor(e = new bn(), t = new bn(), n = new bn(), s = new bn(), r = new bn(), a = new bn()) {
    this.planes = [e, t, n, s, r, a];
  }
  set(e, t, n, s, r, a) {
    let o = this.planes;
    return o[0].copy(e), o[1].copy(t), o[2].copy(n), o[3].copy(s), o[4].copy(r), o[5].copy(a), this;
  }
  copy(e) {
    let t = this.planes;
    for (let n = 0; n < 6; n++) t[n].copy(e.planes[n]);
    return this;
  }
  setFromProjectionMatrix(e, t = fn, n = false) {
    let s = this.planes, r = e.elements, a = r[0], o = r[1], l = r[2], c = r[3], h = r[4], u = r[5], d = r[6], f = r[7], g = r[8], y = r[9], m = r[10], p = r[11], M = r[12], E = r[13], S = r[14], w = r[15];
    if (s[0].setComponents(c - a, f - h, p - g, w - M).normalize(), s[1].setComponents(c + a, f + h, p + g, w + M).normalize(), s[2].setComponents(c + o, f + u, p + y, w + E).normalize(), s[3].setComponents(c - o, f - u, p - y, w - E).normalize(), n) s[4].setComponents(l, d, m, S).normalize(), s[5].setComponents(c - l, f - d, p - m, w - S).normalize();
    else if (s[4].setComponents(c - l, f - d, p - m, w - S).normalize(), t === fn) s[5].setComponents(c + l, f + d, p + m, w + S).normalize();
    else if (t === Es) s[5].setComponents(l, d, m, S).normalize();
    else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: " + t);
    return this;
  }
  intersectsObject(e) {
    if (e.boundingSphere !== void 0) e.boundingSphere === null && e.computeBoundingSphere(), Ui.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);
    else {
      let t = e.geometry;
      t.boundingSphere === null && t.computeBoundingSphere(), Ui.copy(t.boundingSphere).applyMatrix4(e.matrixWorld);
    }
    return this.intersectsSphere(Ui);
  }
  intersectsSprite(e) {
    Ui.center.set(0, 0, 0);
    let t = bp.distanceTo(e.center);
    return Ui.radius = 0.7071067811865476 + t, Ui.applyMatrix4(e.matrixWorld), this.intersectsSphere(Ui);
  }
  intersectsSphere(e) {
    let t = this.planes, n = e.center, s = -e.radius;
    for (let r = 0; r < 6; r++) if (t[r].distanceToPoint(n) < s) return false;
    return true;
  }
  intersectsBox(e) {
    let t = this.planes;
    for (let n = 0; n < 6; n++) {
      let s = t[n];
      if (Aa.x = s.normal.x > 0 ? e.max.x : e.min.x, Aa.y = s.normal.y > 0 ? e.max.y : e.min.y, Aa.z = s.normal.z > 0 ? e.max.z : e.min.z, s.distanceToPoint(Aa) < 0) return false;
    }
    return true;
  }
  containsPoint(e) {
    let t = this.planes;
    for (let n = 0; n < 6; n++) if (t[n].distanceToPoint(e) < 0) return false;
    return true;
  }
  clone() {
    return new this.constructor().copy(this);
  }
}, fu = new Ne(), Wa = class i8 {
  constructor() {
    this.coordinateSystem = fn, this._frustums = [], this._count = 0;
  }
  setFromArrayCamera(e) {
    let t = e.cameras, n = this._frustums;
    for (let s = 0; s < t.length; s++) {
      let r = t[s];
      fu.multiplyMatrices(r.projectionMatrix, r.matrixWorldInverse), n[s] === void 0 && (n[s] = new Mi()), n[s].setFromProjectionMatrix(fu, r.coordinateSystem, r.reversedDepth);
    }
    return this._count = t.length, this;
  }
  getFrustum(e) {
    return this._frustums[e];
  }
  intersectsObject(e) {
    let t = this._frustums;
    for (let n = 0; n < this._count; n++) if (t[n].intersectsObject(e)) return true;
    return false;
  }
  intersectsSprite(e) {
    let t = this._frustums;
    for (let n = 0; n < this._count; n++) if (t[n].intersectsSprite(e)) return true;
    return false;
  }
  intersectsSphere(e) {
    let t = this._frustums;
    for (let n = 0; n < this._count; n++) if (t[n].intersectsSphere(e)) return true;
    return false;
  }
  intersectsBox(e) {
    let t = this._frustums;
    for (let n = 0; n < this._count; n++) if (t[n].intersectsBox(e)) return true;
    return false;
  }
  containsPoint(e) {
    let t = this._frustums;
    for (let n = 0; n < this._count; n++) if (t[n].containsPoint(e)) return true;
    return false;
  }
  copy(e) {
    this.coordinateSystem = e.coordinateSystem;
    let t = this._frustums, n = e._frustums;
    for (let s = 0; s < e._count; s++) t[s] === void 0 && (t[s] = new Mi()), t[s].copy(n[s]);
    return this._count = e._count, this;
  }
  clone() {
    return new i8().copy(this);
  }
};
var Ns = class extends Yt {
  constructor(e) {
    super(), this.isLineBasicMaterial = true, this.type = "LineBasicMaterial", this.color = new we(16777215), this.map = null, this.linewidth = 1, this.linecap = "round", this.linejoin = "round", this.fog = true, this.setValues(e);
  }
  copy(e) {
    return super.copy(e), this.color.copy(e.color), this.map = e.map, this.linewidth = e.linewidth, this.linecap = e.linecap, this.linejoin = e.linejoin, this.fog = e.fog, this;
  }
}, Xa = new N(), qa = new N(), pu = new Ne(), hr = new Wi(), Ea = new Jt(), kl = new N(), mu = new N(), qi = class extends lt {
  constructor(e = new Nt(), t = new Ns()) {
    super(), this.isLine = true, this.type = "Line", this.geometry = e, this.material = t, this.morphTargetDictionary = void 0, this.morphTargetInfluences = void 0, this.updateMorphTargets();
  }
  copy(e, t) {
    return super.copy(e, t), e.morphTargetInfluences !== void 0 ? this.morphTargetInfluences = e.morphTargetInfluences.slice() : this.morphTargetInfluences = void 0, e.morphTargetDictionary !== void 0 ? this.morphTargetDictionary = Object.assign({}, e.morphTargetDictionary) : this.morphTargetDictionary = void 0, this.material = Array.isArray(e.material) ? e.material.slice() : e.material, this.geometry = e.geometry, this;
  }
  computeLineDistances() {
    let e = this.geometry;
    if (e.index === null) {
      let t = e.attributes.position, n = [0];
      for (let s = 1, r = t.count; s < r; s++) Xa.fromBufferAttribute(t, s - 1), qa.fromBufferAttribute(t, s), n[s] = n[s - 1], n[s] += Xa.distanceTo(qa);
      e.setAttribute("lineDistance", new Xt(n, 1));
    } else Te("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");
    return this;
  }
  intersectsFrustum(e) {
    return e.intersectsObject(this);
  }
  raycast(e, t) {
    let n = this.geometry, s = this.matrixWorld, r = e.params.Line.threshold, a = n.drawRange;
    if (n.boundingSphere === null && n.computeBoundingSphere(), Ea.copy(n.boundingSphere), Ea.applyMatrix4(s), Ea.radius += r, e.ray.intersectsSphere(Ea) === false) return;
    pu.copy(s).invert(), hr.copy(e.ray).applyMatrix4(pu);
    let o = r / ((this.scale.x + this.scale.y + this.scale.z) / 3), l = o * o, c = this.isLineSegments ? 2 : 1, h = n.index, d = n.attributes.position;
    if (h !== null) {
      let f = Math.max(0, a.start), g = Math.min(h.count, a.start + a.count);
      for (let y = f, m = g - 1; y < m; y += c) {
        let p = h.getX(y), M = h.getX(y + 1), E = wa(this, e, hr, l, p, M, y);
        E && t.push(E);
      }
      if (this.isLineLoop) {
        let y = h.getX(g - 1), m = h.getX(f), p = wa(this, e, hr, l, y, m, g - 1);
        p && t.push(p);
      }
    } else {
      let f = Math.max(0, a.start), g = Math.min(d.count, a.start + a.count);
      for (let y = f, m = g - 1; y < m; y += c) {
        let p = wa(this, e, hr, l, y, y + 1, y);
        p && t.push(p);
      }
      if (this.isLineLoop) {
        let y = wa(this, e, hr, l, g - 1, f, g - 1);
        y && t.push(y);
      }
    }
  }
  updateMorphTargets() {
    let t = this.geometry.morphAttributes, n = Object.keys(t);
    if (n.length > 0) {
      let s = t[n[0]];
      if (s !== void 0) {
        this.morphTargetInfluences = [], this.morphTargetDictionary = {};
        for (let r = 0, a = s.length; r < a; r++) {
          let o = s[r].name || String(r);
          this.morphTargetInfluences.push(0), this.morphTargetDictionary[o] = r;
        }
      }
    }
  }
};
function wa(i13, e, t, n, s, r, a) {
  let o = i13.geometry.attributes.position;
  if (Xa.fromBufferAttribute(o, s), qa.fromBufferAttribute(o, r), t.distanceSqToSegment(Xa, qa, kl, mu) > n) return;
  kl.applyMatrix4(i13.matrixWorld);
  let c = e.ray.origin.distanceTo(kl);
  if (!(c < e.near || c > e.far)) return { distance: c, point: mu.clone().applyMatrix4(i13.matrixWorld), index: a, face: null, faceIndex: null, barycoord: null, object: i13 };
}
var gu = new N(), _u = new N(), Tr = class extends qi {
  constructor(e, t) {
    super(e, t), this.isLineSegments = true, this.type = "LineSegments";
  }
  computeLineDistances() {
    let e = this.geometry;
    if (e.index === null) {
      let t = e.attributes.position, n = [];
      for (let s = 0, r = t.count; s < r; s += 2) gu.fromBufferAttribute(t, s), _u.fromBufferAttribute(t, s + 1), n[s] = s === 0 ? 0 : n[s - 1], n[s + 1] = n[s] + gu.distanceTo(_u);
      e.setAttribute("lineDistance", new Xt(n, 1));
    } else Te("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");
    return this;
  }
}, Ar = class extends qi {
  constructor(e, t) {
    super(e, t), this.isLineLoop = true, this.type = "LineLoop";
  }
}, Ds = class extends Yt {
  constructor(e) {
    super(), this.isPointsMaterial = true, this.type = "PointsMaterial", this.color = new we(16777215), this.map = null, this.alphaMap = null, this.size = 1, this.sizeAttenuation = true, this.fog = true, this.setValues(e);
  }
  copy(e) {
    return super.copy(e), this.color.copy(e.color), this.map = e.map, this.alphaMap = e.alphaMap, this.size = e.size, this.sizeAttenuation = e.sizeAttenuation, this.fog = e.fog, this;
  }
}, xu = new Ne(), Wl = new Wi(), Ra = new Jt(), Ca = new N(), Er = class extends lt {
  constructor(e = new Nt(), t = new Ds()) {
    super(), this.isPoints = true, this.type = "Points", this.geometry = e, this.material = t, this.morphTargetDictionary = void 0, this.morphTargetInfluences = void 0, this.updateMorphTargets();
  }
  copy(e, t) {
    return super.copy(e, t), e.morphTargetInfluences !== void 0 ? this.morphTargetInfluences = e.morphTargetInfluences.slice() : this.morphTargetInfluences = void 0, e.morphTargetDictionary !== void 0 ? this.morphTargetDictionary = Object.assign({}, e.morphTargetDictionary) : this.morphTargetDictionary = void 0, this.material = Array.isArray(e.material) ? e.material.slice() : e.material, this.geometry = e.geometry, this;
  }
  intersectsFrustum(e) {
    return e.intersectsObject(this);
  }
  raycast(e, t) {
    let n = this.geometry, s = this.matrixWorld, r = e.params.Points.threshold, a = n.drawRange;
    if (n.boundingSphere === null && n.computeBoundingSphere(), Ra.copy(n.boundingSphere), Ra.applyMatrix4(s), Ra.radius += r, e.ray.intersectsSphere(Ra) === false) return;
    xu.copy(s).invert(), Wl.copy(e.ray).applyMatrix4(xu);
    let o = r / ((this.scale.x + this.scale.y + this.scale.z) / 3), l = o * o, c = n.index, u = n.attributes.position;
    if (c !== null) {
      let d = Math.max(0, a.start), f = Math.min(c.count, a.start + a.count);
      for (let g = d, y = f; g < y; g++) {
        let m = c.getX(g);
        Ca.fromBufferAttribute(u, m), vu(Ca, m, l, s, e, t, this);
      }
    } else {
      let d = Math.max(0, a.start), f = Math.min(u.count, a.start + a.count);
      for (let g = d, y = f; g < y; g++) Ca.fromBufferAttribute(u, g), vu(Ca, g, l, s, e, t, this);
    }
  }
  updateMorphTargets() {
    let t = this.geometry.morphAttributes, n = Object.keys(t);
    if (n.length > 0) {
      let s = t[n[0]];
      if (s !== void 0) {
        this.morphTargetInfluences = [], this.morphTargetDictionary = {};
        for (let r = 0, a = s.length; r < a; r++) {
          let o = s[r].name || String(r);
          this.morphTargetInfluences.push(0), this.morphTargetDictionary[o] = r;
        }
      }
    }
  }
};
function vu(i13, e, t, n, s, r, a) {
  let o = Wl.distanceSqToPoint(i13);
  if (o < t) {
    let l = new N();
    Wl.closestPointToPoint(i13, l), l.applyMatrix4(n);
    let c = s.ray.origin.distanceTo(l);
    if (c < s.near || c > s.far) return;
    r.push({ distance: c, distanceToRay: Math.sqrt(o), point: l, index: e, face: null, faceIndex: null, barycoord: null, object: a });
  }
}
var wr = class extends bt {
  constructor(e = [], t = Qi, n, s, r, a, o, l, c, h) {
    super(e, t, n, s, r, a, o, l, c, h), this.isCubeTexture = true, this.flipY = false;
  }
  get images() {
    return this.image;
  }
  set images(e) {
    this.image = e;
  }
}, Rr = class extends bt {
  constructor(e, t, n, s, r, a, o, l, c) {
    super(e, t, n, s, r, a, o, l, c), this.isCanvasTexture = true, this.needsUpdate = true;
  }
};
var ni = class extends bt {
  constructor(e, t, n = An, s, r, a, o = pt, l = pt, c, h = Qn, u = 1) {
    if (h !== Qn && h !== ci) throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");
    let d = { width: e, height: t, depth: u };
    super(d, s, r, a, o, l, h, n, c), this.isDepthTexture = true, this.flipY = false, this.generateMipmaps = false, this.compareFunction = null;
  }
  copy(e) {
    return super.copy(e), this.source = new Cs(Object.assign({}, e.image)), this.compareFunction = e.compareFunction, this;
  }
  toJSON(e) {
    let t = super.toJSON(e);
    return t.compareFunction = this.compareFunction, t;
  }
}, Cr = class extends ni {
  constructor(e, t = An, n = Qi, s, r, a = pt, o = pt, l, c = Qn) {
    let h = { width: e, height: e, depth: 1 }, u = [h, h, h, h, h, h];
    super(e, e, t, n, s, r, a, o, l, c), this.image = u, this.isCubeDepthTexture = true, this.isCubeTexture = true;
  }
  get images() {
    return this.image;
  }
  set images(e) {
    this.image = e;
  }
}, Ir = class extends bt {
  constructor(e = null) {
    super(), this.sourceTexture = e, this.isExternalTexture = true;
  }
  copy(e) {
    return super.copy(e), this.sourceTexture = e.sourceTexture, this;
  }
}, Us = class i9 extends Nt {
  constructor(e = 1, t = 1, n = 1, s = 1, r = 1, a = 1) {
    super(), this.type = "BoxGeometry", this.parameters = { width: e, height: t, depth: n, widthSegments: s, heightSegments: r, depthSegments: a };
    let o = this;
    s = Math.floor(s), r = Math.floor(r), a = Math.floor(a);
    let l = [], c = [], h = [], u = [], d = 0, f = 0;
    g("z", "y", "x", -1, -1, n, t, e, a, r, 0), g("z", "y", "x", 1, -1, n, t, -e, a, r, 1), g("x", "z", "y", 1, 1, e, n, t, s, a, 2), g("x", "z", "y", 1, -1, e, n, -t, s, a, 3), g("x", "y", "z", 1, -1, e, t, n, s, r, 4), g("x", "y", "z", -1, -1, e, t, -n, s, r, 5), this.setIndex(l), this.setAttribute("position", new Xt(c, 3)), this.setAttribute("normal", new Xt(h, 3)), this.setAttribute("uv", new Xt(u, 2));
    function g(y, m, p, M, E, S, w, A, _, b, O) {
      let P = S / _, D = w / b, H = S / 2, Y = w / 2, I = A / 2, X = _ + 1, $ = b + 1, G = 0, ne = 0, W = new N();
      for (let Q = 0; Q < $; Q++) {
        let ee = Q * D - Y;
        for (let Se = 0; Se < X; Se++) {
          let Oe = Se * P - H;
          W[y] = Oe * M, W[m] = ee * E, W[p] = I, c.push(W.x, W.y, W.z), W[y] = 0, W[m] = 0, W[p] = A > 0 ? 1 : -1, h.push(W.x, W.y, W.z), u.push(Se / _), u.push(1 - Q / b), G += 1;
        }
      }
      for (let Q = 0; Q < b; Q++) for (let ee = 0; ee < _; ee++) {
        let Se = d + ee + X * Q, Oe = d + ee + X * (Q + 1), Z = d + (ee + 1) + X * (Q + 1), me = d + (ee + 1) + X * Q;
        l.push(Se, Oe, me), l.push(Oe, Z, me), ne += 6;
      }
      o.addGroup(f, ne, O), f += ne, d += G;
    }
  }
  copy(e) {
    return super.copy(e), this.parameters = Object.assign({}, e.parameters), this;
  }
  static fromJSON(e) {
    return new i9(e.width, e.height, e.depth, e.widthSegments, e.heightSegments, e.depthSegments);
  }
};
var ii = class i10 extends Nt {
  constructor(e = 1, t = 1, n = 1, s = 1) {
    super(), this.type = "PlaneGeometry", this.parameters = { width: e, height: t, widthSegments: n, heightSegments: s };
    let r = e / 2, a = t / 2, o = Math.floor(n), l = Math.floor(s), c = o + 1, h = l + 1, u = e / o, d = t / l, f = [], g = [], y = [], m = [];
    for (let p = 0; p < h; p++) {
      let M = p * d - a;
      for (let E = 0; E < c; E++) {
        let S = E * u - r;
        g.push(S, -M, 0), y.push(0, 0, 1), m.push(E / o), m.push(1 - p / l);
      }
    }
    for (let p = 0; p < l; p++) for (let M = 0; M < o; M++) {
      let E = M + c * p, S = M + c * (p + 1), w = M + 1 + c * (p + 1), A = M + 1 + c * p;
      f.push(E, S, A), f.push(S, w, A);
    }
    this.setIndex(f), this.setAttribute("position", new Xt(g, 3)), this.setAttribute("normal", new Xt(y, 3)), this.setAttribute("uv", new Xt(m, 2));
  }
  copy(e) {
    return super.copy(e), this.parameters = Object.assign({}, e.parameters), this;
  }
  static fromJSON(e) {
    return new i10(e.width, e.height, e.widthSegments, e.heightSegments);
  }
};
function ns(i13) {
  let e = {};
  for (let t in i13) {
    e[t] = {};
    for (let n in i13[t]) {
      let s = i13[t][n];
      if (yu(s)) s.isRenderTargetTexture ? (Te("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."), e[t][n] = null) : e[t][n] = s.clone();
      else if (Array.isArray(s)) if (yu(s[0])) {
        let r = [];
        for (let a = 0, o = s.length; a < o; a++) r[a] = s[a].clone();
        e[t][n] = r;
      } else e[t][n] = s.slice();
      else e[t][n] = s;
    }
  }
  return e;
}
function Gt(i13) {
  let e = {};
  for (let t = 0; t < i13.length; t++) {
    let n = ns(i13[t]);
    for (let s in n) e[s] = n[s];
  }
  return e;
}
function yu(i13) {
  return i13 && (i13.isColor || i13.isMatrix3 || i13.isMatrix4 || i13.isVector2 || i13.isVector3 || i13.isVector4 || i13.isTexture || i13.isQuaternion);
}
function Tp(i13) {
  let e = [];
  for (let t = 0; t < i13.length; t++) e.push(i13[t].clone());
  return e;
}
function wc(i13) {
  let e = i13.getRenderTarget();
  return e === null ? i13.outputColorSpace : e.isXRRenderTarget === true ? e.texture.colorSpace : Ve.workingColorSpace;
}
var md = { clone: ns, merge: Gt }, Ap = `void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`, Ep = `void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`, rn = class extends Yt {
  constructor(e) {
    super(), this.isShaderMaterial = true, this.type = "ShaderMaterial", this.defines = {}, this.uniforms = {}, this.uniformsGroups = [], this.vertexShader = Ap, this.fragmentShader = Ep, this.linewidth = 1, this.wireframe = false, this.wireframeLinewidth = 1, this.fog = false, this.lights = false, this.clipping = false, this.forceSinglePass = true, this.extensions = { clipCullDistance: false, multiDraw: false }, this.defaultAttributeValues = { color: [1, 1, 1], uv: [0, 0], uv1: [0, 0] }, this.index0AttributeName = void 0, this.uniformsNeedUpdate = false, this.glslVersion = null, e !== void 0 && this.setValues(e);
  }
  copy(e) {
    return super.copy(e), this.fragmentShader = e.fragmentShader, this.vertexShader = e.vertexShader, this.uniforms = ns(e.uniforms), this.uniformsGroups = Tp(e.uniformsGroups), this.defines = Object.assign({}, e.defines), this.wireframe = e.wireframe, this.wireframeLinewidth = e.wireframeLinewidth, this.fog = e.fog, this.lights = e.lights, this.clipping = e.clipping, this.extensions = Object.assign({}, e.extensions), this.glslVersion = e.glslVersion, this.defaultAttributeValues = Object.assign({}, e.defaultAttributeValues), this.index0AttributeName = e.index0AttributeName, this.uniformsNeedUpdate = e.uniformsNeedUpdate, this;
  }
  toJSON(e) {
    let t = super.toJSON(e);
    t.glslVersion = this.glslVersion, t.uniforms = {};
    for (let s in this.uniforms) {
      let a = this.uniforms[s].value;
      a && a.isTexture ? t.uniforms[s] = { type: "t", value: a.toJSON(e).uuid } : a && a.isColor ? t.uniforms[s] = { type: "c", value: a.getHex() } : a && a.isVector2 ? t.uniforms[s] = { type: "v2", value: a.toArray() } : a && a.isVector3 ? t.uniforms[s] = { type: "v3", value: a.toArray() } : a && a.isVector4 ? t.uniforms[s] = { type: "v4", value: a.toArray() } : a && a.isMatrix3 ? t.uniforms[s] = { type: "m3", value: a.toArray() } : a && a.isMatrix4 ? t.uniforms[s] = { type: "m4", value: a.toArray() } : t.uniforms[s] = { value: a };
    }
    Object.keys(this.defines).length > 0 && (t.defines = this.defines), t.vertexShader = this.vertexShader, t.fragmentShader = this.fragmentShader, t.lights = this.lights, t.clipping = this.clipping;
    let n = {};
    for (let s in this.extensions) this.extensions[s] === true && (n[s] = true);
    return Object.keys(n).length > 0 && (t.extensions = n), t;
  }
  fromJSON(e, t) {
    if (super.fromJSON(e, t), e.uniforms !== void 0) for (let n in e.uniforms) {
      let s = e.uniforms[n];
      switch (this.uniforms[n] = {}, s.type) {
        case "t":
          this.uniforms[n].value = t[s.value] || null;
          break;
        case "c":
          this.uniforms[n].value = new we().setHex(s.value);
          break;
        case "v2":
          this.uniforms[n].value = new De().fromArray(s.value);
          break;
        case "v3":
          this.uniforms[n].value = new N().fromArray(s.value);
          break;
        case "v4":
          this.uniforms[n].value = new tt().fromArray(s.value);
          break;
        case "m3":
          this.uniforms[n].value = new Ue().fromArray(s.value);
          break;
        case "m4":
          this.uniforms[n].value = new Ne().fromArray(s.value);
          break;
        default:
          this.uniforms[n].value = s.value;
      }
    }
    if (e.defines !== void 0 && (this.defines = e.defines), e.vertexShader !== void 0 && (this.vertexShader = e.vertexShader), e.fragmentShader !== void 0 && (this.fragmentShader = e.fragmentShader), e.glslVersion !== void 0 && (this.glslVersion = e.glslVersion), e.extensions !== void 0) for (let n in e.extensions) this.extensions[n] = e.extensions[n];
    return e.lights !== void 0 && (this.lights = e.lights), e.clipping !== void 0 && (this.clipping = e.clipping), this;
  }
}, Ya = class extends rn {
  constructor(e) {
    super(e), this.isRawShaderMaterial = true, this.type = "RawShaderMaterial";
  }
}, Yi = class extends Yt {
  constructor(e) {
    super(), this.isMeshStandardMaterial = true, this.type = "MeshStandardMaterial", this.defines = { STANDARD: "" }, this.color = new we(16777215), this.roughness = 1, this.metalness = 0, this.map = null, this.lightMap = null, this.lightMapIntensity = 1, this.aoMap = null, this.aoMapIntensity = 1, this.emissive = new we(0), this.emissiveIntensity = 1, this.emissiveMap = null, this.bumpMap = null, this.bumpScale = 1, this.normalMap = null, this.normalMapType = Zo, this.normalScale = new De(1, 1), this.displacementMap = null, this.displacementScale = 1, this.displacementBias = 0, this.roughnessMap = null, this.metalnessMap = null, this.alphaMap = null, this.envMap = null, this.envMapRotation = new ei(), this.envMapIntensity = 1, this.wireframe = false, this.wireframeLinewidth = 1, this.wireframeLinecap = "round", this.wireframeLinejoin = "round", this.flatShading = false, this.fog = true, this.setValues(e);
  }
  copy(e) {
    return super.copy(e), this.defines = { STANDARD: "" }, this.color.copy(e.color), this.roughness = e.roughness, this.metalness = e.metalness, this.map = e.map, this.lightMap = e.lightMap, this.lightMapIntensity = e.lightMapIntensity, this.aoMap = e.aoMap, this.aoMapIntensity = e.aoMapIntensity, this.emissive.copy(e.emissive), this.emissiveMap = e.emissiveMap, this.emissiveIntensity = e.emissiveIntensity, this.bumpMap = e.bumpMap, this.bumpScale = e.bumpScale, this.normalMap = e.normalMap, this.normalMapType = e.normalMapType, this.normalScale.copy(e.normalScale), this.displacementMap = e.displacementMap, this.displacementScale = e.displacementScale, this.displacementBias = e.displacementBias, this.roughnessMap = e.roughnessMap, this.metalnessMap = e.metalnessMap, this.alphaMap = e.alphaMap, this.envMap = e.envMap, this.envMapRotation.copy(e.envMapRotation), this.envMapIntensity = e.envMapIntensity, this.wireframe = e.wireframe, this.wireframeLinewidth = e.wireframeLinewidth, this.wireframeLinecap = e.wireframeLinecap, this.wireframeLinejoin = e.wireframeLinejoin, this.flatShading = e.flatShading, this.fog = e.fog, this;
  }
}, Kt = class extends Yi {
  constructor(e) {
    super(), this.isMeshPhysicalMaterial = true, this.defines = { STANDARD: "", PHYSICAL: "" }, this.type = "MeshPhysicalMaterial", this.anisotropyRotation = 0, this.anisotropyMap = null, this.clearcoatMap = null, this.clearcoatRoughness = 0, this.clearcoatRoughnessMap = null, this.clearcoatNormalScale = new De(1, 1), this.clearcoatNormalMap = null, this.diffuseRoughnessMap = null, this.ior = 1.5, Object.defineProperty(this, "reflectivity", { get: function() {
      return Xe(2.5 * (this.ior - 1) / (this.ior + 1), 0, 1);
    }, set: function(t) {
      this.ior = (1 + 0.4 * t) / (1 - 0.4 * t);
    } }), this.iridescenceMap = null, this.iridescenceIOR = 1.3, this.iridescenceThicknessMinimum = 100, this.iridescenceThicknessMaximum = 400, this.iridescenceThicknessMap = null, this.sheenColor = new we(0), this.sheenColorMap = null, this.sheenRoughness = 1, this.sheenRoughnessMap = null, this.transmissionMap = null, this.thickness = 0, this.thicknessMap = null, this.attenuationDistance = 1 / 0, this.attenuationColor = new we(1, 1, 1), this.specularIntensity = 1, this.specularIntensityMap = null, this.specularColor = new we(1, 1, 1), this.specularColorMap = null, this._anisotropy = 0, this._clearcoat = 0, this._diffuseRoughness = 0, this._dispersion = 0, this._iridescence = 0, this._retroreflectivity = 0, this._sheen = 0, this._transmission = 0, this.setValues(e);
  }
  get anisotropy() {
    return this._anisotropy;
  }
  set anisotropy(e) {
    this._anisotropy > 0 != e > 0 && this.version++, this._anisotropy = e;
  }
  get clearcoat() {
    return this._clearcoat;
  }
  set clearcoat(e) {
    this._clearcoat > 0 != e > 0 && this.version++, this._clearcoat = e;
  }
  get diffuseRoughness() {
    return this._diffuseRoughness;
  }
  set diffuseRoughness(e) {
    this._diffuseRoughness > 0 != e > 0 && this.version++, this._diffuseRoughness = e;
  }
  get iridescence() {
    return this._iridescence;
  }
  set iridescence(e) {
    this._iridescence > 0 != e > 0 && this.version++, this._iridescence = e;
  }
  get dispersion() {
    return this._dispersion;
  }
  set dispersion(e) {
    this._dispersion > 0 != e > 0 && this.version++, this._dispersion = e;
  }
  get retroreflectivity() {
    return this._retroreflectivity;
  }
  set retroreflectivity(e) {
    this._retroreflectivity > 0 != e > 0 && this.version++, this._retroreflectivity = e;
  }
  get sheen() {
    return this._sheen;
  }
  set sheen(e) {
    this._sheen > 0 != e > 0 && this.version++, this._sheen = e;
  }
  get transmission() {
    return this._transmission;
  }
  set transmission(e) {
    this._transmission > 0 != e > 0 && this.version++, this._transmission = e;
  }
  get iridescenceThicknessRange() {
    return Bi('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'), [this.iridescenceThicknessMinimum, this.iridescenceThicknessMaximum];
  }
  set iridescenceThicknessRange(e) {
    Bi('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'), this.iridescenceThicknessMinimum = e[0], this.iridescenceThicknessMaximum = e[1];
  }
  copy(e) {
    return super.copy(e), this.defines = { STANDARD: "", PHYSICAL: "" }, this.anisotropy = e.anisotropy, this.anisotropyRotation = e.anisotropyRotation, this.anisotropyMap = e.anisotropyMap, this.clearcoat = e.clearcoat, this.clearcoatMap = e.clearcoatMap, this.clearcoatRoughness = e.clearcoatRoughness, this.clearcoatRoughnessMap = e.clearcoatRoughnessMap, this.clearcoatNormalMap = e.clearcoatNormalMap, this.clearcoatNormalScale.copy(e.clearcoatNormalScale), this.diffuseRoughness = e.diffuseRoughness, this.diffuseRoughnessMap = e.diffuseRoughnessMap, this.dispersion = e.dispersion, this.ior = e.ior, this.iridescence = e.iridescence, this.iridescenceMap = e.iridescenceMap, this.iridescenceIOR = e.iridescenceIOR, this.iridescenceThicknessMinimum = e.iridescenceThicknessMinimum, this.iridescenceThicknessMaximum = e.iridescenceThicknessMaximum, this.iridescenceThicknessMap = e.iridescenceThicknessMap, this.retroreflectivity = e.retroreflectivity, this.sheen = e.sheen, this.sheenColor.copy(e.sheenColor), this.sheenColorMap = e.sheenColorMap, this.sheenRoughness = e.sheenRoughness, this.sheenRoughnessMap = e.sheenRoughnessMap, this.transmission = e.transmission, this.transmissionMap = e.transmissionMap, this.thickness = e.thickness, this.thicknessMap = e.thicknessMap, this.attenuationDistance = e.attenuationDistance, this.attenuationColor.copy(e.attenuationColor), this.specularIntensity = e.specularIntensity, this.specularIntensityMap = e.specularIntensityMap, this.specularColor.copy(e.specularColor), this.specularColorMap = e.specularColorMap, this;
  }
};
var Ka = class extends Yt {
  constructor(e) {
    super(), this.isMeshDepthMaterial = true, this.type = "MeshDepthMaterial", this.depthPacking = td, this.map = null, this.alphaMap = null, this.displacementMap = null, this.displacementScale = 1, this.displacementBias = 0, this.wireframe = false, this.wireframeLinewidth = 1, this.setValues(e);
  }
  copy(e) {
    return super.copy(e), this.depthPacking = e.depthPacking, this.map = e.map, this.alphaMap = e.alphaMap, this.displacementMap = e.displacementMap, this.displacementScale = e.displacementScale, this.displacementBias = e.displacementBias, this.wireframe = e.wireframe, this.wireframeLinewidth = e.wireframeLinewidth, this;
  }
}, Za = class extends Yt {
  constructor(e) {
    super(), this.isMeshDistanceMaterial = true, this.type = "MeshDistanceMaterial", this.map = null, this.alphaMap = null, this.displacementMap = null, this.displacementScale = 1, this.displacementBias = 0, this.setValues(e);
  }
  copy(e) {
    return super.copy(e), this.map = e.map, this.alphaMap = e.alphaMap, this.displacementMap = e.displacementMap, this.displacementScale = e.displacementScale, this.displacementBias = e.displacementBias, this;
  }
};
function xi(i13, e) {
  return !i13 || i13.constructor === e ? i13 : typeof e.BYTES_PER_ELEMENT == "number" ? new e(i13) : Array.prototype.slice.call(i13);
}
function ur(i13) {
  return i13 !== void 0 && i13.inTangents !== void 0 && i13.outTangents !== void 0;
}
function wp(i13) {
  function e(s, r) {
    return i13[s] - i13[r];
  }
  let t = i13.length, n = new Array(t);
  for (let s = 0; s !== t; ++s) n[s] = s;
  return n.sort(e), n;
}
function Mu(i13, e, t) {
  let n = i13.length, s = new i13.constructor(n);
  for (let r = 0, a = 0; a !== n; ++r) {
    let o = t[r] * e;
    for (let l = 0; l !== e; ++l) s[a++] = i13[o + l];
  }
  return s;
}
function Rp(i13, e, t, n) {
  let s = 1, r = i13[0];
  for (; r !== void 0 && r[n] === void 0; ) r = i13[s++];
  if (r === void 0) return;
  let a = r[n];
  if (a !== void 0) if (Array.isArray(a)) do
    a = r[n], a !== void 0 && (e.push(r.time), t.push(...a)), r = i13[s++];
  while (r !== void 0);
  else if (a.toArray !== void 0) do
    a = r[n], a !== void 0 && (e.push(r.time), a.toArray(t, t.length)), r = i13[s++];
  while (r !== void 0);
  else do
    a = r[n], a !== void 0 && (e.push(r.time), t.push(a)), r = i13[s++];
  while (r !== void 0);
}
var Dn = class {
  constructor(e, t, n, s) {
    this.parameterPositions = e, this._cachedIndex = 0, this.resultBuffer = s !== void 0 ? s : new t.constructor(n), this.sampleValues = t, this.valueSize = n, this.settings = null, this.DefaultSettings_ = {};
  }
  evaluate(e) {
    let t = this.parameterPositions, n = this._cachedIndex, s = t[n], r = t[n - 1];
    e: {
      t: {
        let a;
        n: {
          i: if (!(e < s)) {
            for (let o = n + 2; ; ) {
              if (s === void 0) {
                if (e < r) break i;
                return n = t.length, this._cachedIndex = n, this.copySampleValue_(n - 1);
              }
              if (n === o) break;
              if (r = s, s = t[++n], e < s) break t;
            }
            a = t.length;
            break n;
          }
          if (!(e >= r)) {
            let o = t[1];
            e < o && (n = 2, r = o);
            for (let l = n - 2; ; ) {
              if (r === void 0) return this._cachedIndex = 0, this.copySampleValue_(0);
              if (n === l) break;
              if (s = r, r = t[--n - 1], e >= r) break t;
            }
            a = n, n = 0;
            break n;
          }
          break e;
        }
        for (; n < a; ) {
          let o = n + a >>> 1;
          e < t[o] ? a = o : n = o + 1;
        }
        if (s = t[n], r = t[n - 1], r === void 0) return this._cachedIndex = 0, this.copySampleValue_(0);
        if (s === void 0) return n = t.length, this._cachedIndex = n, this.copySampleValue_(n - 1);
      }
      this._cachedIndex = n, this.intervalChanged_(n, r, s);
    }
    return this.interpolate_(n, r, e, s);
  }
  getSettings_() {
    return this.settings || this.DefaultSettings_;
  }
  copySampleValue_(e) {
    let t = this.resultBuffer, n = this.sampleValues, s = this.valueSize, r = e * s;
    for (let a = 0; a !== s; ++a) t[a] = n[r + a];
    return t;
  }
  interpolate_() {
    throw new Error("THREE.Interpolant: Call to abstract method.");
  }
  intervalChanged_() {
  }
}, Ja = class extends Dn {
  constructor(e, t, n, s) {
    super(e, t, n, s), this._weightPrev = -0, this._offsetPrev = -0, this._weightNext = -0, this._offsetNext = -0, this.DefaultSettings_ = { endingStart: Fi, endingEnd: Fi };
  }
  intervalChanged_(e, t, n) {
    let s = this.parameterPositions, r = e - 2, a = e + 1, o = s[r], l = s[a];
    if (o === void 0) switch (this.getSettings_().endingStart) {
      case Oi:
        r = e, o = 2 * t - n;
        break;
      case pr:
        r = s.length - 2, o = t + s[r] - s[r + 1];
        break;
      default:
        r = e, o = n;
    }
    if (l === void 0) switch (this.getSettings_().endingEnd) {
      case Oi:
        a = e, l = 2 * n - t;
        break;
      case pr:
        a = 1, l = n + s[1] - s[0];
        break;
      default:
        a = e - 1, l = t;
    }
    let c = (n - t) * 0.5, h = this.valueSize;
    this._weightPrev = c / (t - o), this._weightNext = c / (l - n), this._offsetPrev = r * h, this._offsetNext = a * h;
  }
  interpolate_(e, t, n, s) {
    let r = this.resultBuffer, a = this.sampleValues, o = this.valueSize, l = e * o, c = l - o, h = this._offsetPrev, u = this._offsetNext, d = this._weightPrev, f = this._weightNext, g = (n - t) / (s - t), y = g * g, m = y * g, p = -d * m + 2 * d * y - d * g, M = (1 + d) * m + (-1.5 - 2 * d) * y + (-0.5 + d) * g + 1, E = (-1 - f) * m + (1.5 + f) * y + 0.5 * g, S = f * m - f * y;
    for (let w = 0; w !== o; ++w) r[w] = p * a[h + w] + M * a[c + w] + E * a[l + w] + S * a[u + w];
    return r;
  }
}, Pr = class extends Dn {
  constructor(e, t, n, s) {
    super(e, t, n, s);
  }
  interpolate_(e, t, n, s) {
    let r = this.resultBuffer, a = this.sampleValues, o = this.valueSize, l = e * o, c = l - o, h = (n - t) / (s - t), u = 1 - h;
    for (let d = 0; d !== o; ++d) r[d] = a[c + d] * u + a[l + d] * h;
    return r;
  }
}, $a = class extends Dn {
  constructor(e, t, n, s) {
    super(e, t, n, s);
  }
  interpolate_(e) {
    return this.copySampleValue_(e - 1);
  }
}, ja = class extends Dn {
  interpolate_(e, t, n, s) {
    let r = this.resultBuffer, a = this.sampleValues, o = this.valueSize, l = e * o, c = l - o, h = this.inTangents, u = this.outTangents;
    if (!h || !u) {
      let g = (n - t) / (s - t), y = 1 - g;
      for (let m = 0; m !== o; ++m) r[m] = a[c + m] * y + a[l + m] * g;
      return r;
    }
    let d = o * 2, f = e - 1;
    for (let g = 0; g !== o; ++g) {
      let y = a[c + g], m = a[l + g], p = f * d + g * 2, M = u[p], E = u[p + 1], S = e * d + g * 2, w = h[S], A = h[S + 1], _ = Ip(n, t, M, w, s);
      r[g] = gd(_, y, E, A, m);
    }
    return r;
  }
};
function gd(i13, e, t, n, s) {
  let r = 1 - i13;
  return r * r * r * e + 3 * r * r * i13 * t + 3 * r * i13 * i13 * n + i13 * i13 * i13 * s;
}
function Cp(i13, e, t, n, s) {
  let r = 1 - i13;
  return 3 * r * r * (t - e) + 6 * r * i13 * (n - t) + 3 * i13 * i13 * (s - n);
}
function Ip(i13, e, t, n, s) {
  let r = (i13 - e) / (s - e);
  for (let a = 0; a < 8; a++) {
    let o = gd(r, e, t, n, s) - i13;
    if (Math.abs(o) < 1e-10) break;
    let l = Cp(r, e, t, n, s);
    if (Math.abs(l) < 1e-10) break;
    r = Math.max(0, Math.min(1, r - o / l));
  }
  return r;
}
var $t = class {
  constructor(e, t, n, s) {
    if (e === void 0) throw new Error("THREE.KeyframeTrack: track name is undefined");
    if (t === void 0 || t.length === 0) throw new Error("THREE.KeyframeTrack: no keyframes in track named " + e);
    this.name = e, this.times = xi(t, this.TimeBufferType), this.values = xi(n, this.ValueBufferType), this.setInterpolation(s || this.DefaultInterpolation);
  }
  static toJSON(e) {
    let t = e.constructor, n;
    if (t.toJSON !== this.toJSON) n = t.toJSON(e);
    else {
      n = { name: e.name, times: xi(e.times, Array), values: xi(e.values, Array) };
      let s = e.getInterpolation();
      s !== e.DefaultInterpolation && (n.interpolation = s), ur(e.settings) && (n.settings = { inTangents: xi(e.settings.inTangents, Array), outTangents: xi(e.settings.outTangents, Array) });
    }
    return n.type = e.ValueTypeName, n;
  }
  InterpolantFactoryMethodDiscrete(e) {
    return new $a(this.times, this.values, this.getValueSize(), e);
  }
  InterpolantFactoryMethodLinear(e) {
    return new Pr(this.times, this.values, this.getValueSize(), e);
  }
  InterpolantFactoryMethodSmooth(e) {
    return new Ja(this.times, this.values, this.getValueSize(), e);
  }
  InterpolantFactoryMethodBezier(e) {
    let t = new ja(this.times, this.values, this.getValueSize(), e);
    return this.settings && (t.inTangents = this.settings.inTangents, t.outTangents = this.settings.outTangents), t;
  }
  setInterpolation(e) {
    let t;
    switch (e) {
      case ki:
        t = this.InterpolantFactoryMethodDiscrete;
        break;
      case zi:
        t = this.InterpolantFactoryMethodLinear;
        break;
      case La:
        t = this.InterpolantFactoryMethodSmooth;
        break;
      case Vl:
        t = this.InterpolantFactoryMethodBezier;
        break;
    }
    if (t === void 0) {
      let n = "unsupported interpolation for " + this.ValueTypeName + " keyframe track named " + this.name;
      if (this.createInterpolant === void 0) if (e !== this.DefaultInterpolation) this.setInterpolation(this.DefaultInterpolation);
      else throw new Error(n);
      return Te("KeyframeTrack:", n), this;
    }
    return this.createInterpolant = t, this;
  }
  getInterpolation() {
    switch (this.createInterpolant) {
      case this.InterpolantFactoryMethodDiscrete:
        return ki;
      case this.InterpolantFactoryMethodLinear:
        return zi;
      case this.InterpolantFactoryMethodSmooth:
        return La;
      case this.InterpolantFactoryMethodBezier:
        return Vl;
    }
  }
  getValueSize() {
    return this.values.length / this.times.length;
  }
  shift(e) {
    if (e !== 0) {
      let t = this.times;
      for (let n = 0, s = t.length; n !== s; ++n) t[n] += e;
      ur(this.settings) && (Su(this.settings.inTangents, e), Su(this.settings.outTangents, e));
    }
    return this;
  }
  scale(e) {
    if (e !== 1) {
      let t = this.times;
      for (let n = 0, s = t.length; n !== s; ++n) t[n] *= e;
      ur(this.settings) && (bu(this.settings.inTangents, e), bu(this.settings.outTangents, e));
    }
    return this;
  }
  trim(e, t) {
    let n = this.times, s = n.length, r = 0, a = s - 1;
    for (; r !== s && n[r] < e; ) ++r;
    for (; a !== -1 && n[a] > t; ) --a;
    if (++a, r !== 0 || a !== s) {
      r >= a && (a = Math.max(a, 1), r = a - 1);
      let o = this.getValueSize();
      this.times = n.slice(r, a), this.values = this.values.slice(r * o, a * o);
    }
    return this;
  }
  validate() {
    let e = true, t = this.getValueSize();
    t - Math.floor(t) !== 0 && (Le("KeyframeTrack: Invalid value size in track.", this), e = false);
    let n = this.times, s = this.values, r = n.length;
    r === 0 && (Le("KeyframeTrack: Track is empty.", this), e = false);
    let a = null;
    for (let o = 0; o !== r; o++) {
      let l = n[o];
      if (typeof l == "number" && isNaN(l)) {
        Le("KeyframeTrack: Time is not a valid number.", this, o, l), e = false;
        break;
      }
      if (a !== null && a > l) {
        Le("KeyframeTrack: Out of order keys.", this, o, l, a), e = false;
        break;
      }
      a = l;
    }
    if (s !== void 0 && Hf(s)) for (let o = 0, l = s.length; o !== l; ++o) {
      let c = s[o];
      if (isNaN(c)) {
        Le("KeyframeTrack: Value is not a valid number.", this, o, c), e = false;
        break;
      }
    }
    return e;
  }
  optimize() {
    let e = this.times.slice(), t = this.values.slice(), n = this.getValueSize(), s = this.getInterpolation() === La, r = e.length - 1, a = 1;
    for (let o = 1; o < r; ++o) {
      let l = false, c = e[o], h = e[o + 1];
      if (c !== h && (o !== 1 || c !== e[0])) if (s) l = true;
      else {
        let u = o * n, d = u - n, f = u + n;
        for (let g = 0; g !== n; ++g) {
          let y = t[u + g];
          if (y !== t[d + g] || y !== t[f + g]) {
            l = true;
            break;
          }
        }
      }
      if (l) {
        if (o !== a) {
          e[a] = e[o];
          let u = o * n, d = a * n;
          for (let f = 0; f !== n; ++f) t[d + f] = t[u + f];
        }
        ++a;
      }
    }
    if (r > 0) {
      e[a] = e[r];
      for (let o = r * n, l = a * n, c = 0; c !== n; ++c) t[l + c] = t[o + c];
      ++a;
    }
    return a !== e.length ? (this.times = e.slice(0, a), this.values = t.slice(0, a * n)) : (this.times = e, this.values = t), this;
  }
  clone() {
    let e = this.times.slice(), t = this.values.slice(), n = this.constructor, s = new n(this.name, e, t);
    return s.createInterpolant = this.createInterpolant, ur(this.settings) && (s.settings = { inTangents: this.settings.inTangents.slice(), outTangents: this.settings.outTangents.slice() }), s;
  }
};
function Su(i13, e) {
  for (let t = 0, n = i13.length; t !== n; t += 2) i13[t] += e;
}
function bu(i13, e) {
  for (let t = 0, n = i13.length; t !== n; t += 2) i13[t] *= e;
}
$t.prototype.ValueTypeName = "";
$t.prototype.TimeBufferType = Float32Array;
$t.prototype.ValueBufferType = Float32Array;
$t.prototype.DefaultInterpolation = zi;
var si = class extends $t {
  constructor(e, t, n) {
    super(e, t, n);
  }
};
si.prototype.ValueTypeName = "bool";
si.prototype.ValueBufferType = Array;
si.prototype.DefaultInterpolation = ki;
si.prototype.InterpolantFactoryMethodLinear = void 0;
si.prototype.InterpolantFactoryMethodSmooth = void 0;
var Lr = class extends $t {
  constructor(e, t, n, s) {
    super(e, t, n, s);
  }
};
Lr.prototype.ValueTypeName = "color";
var ri = class extends $t {
  constructor(e, t, n, s) {
    super(e, t, n, s);
  }
};
ri.prototype.ValueTypeName = "number";
var Qa = class extends Dn {
  constructor(e, t, n, s) {
    super(e, t, n, s);
  }
  interpolate_(e, t, n, s) {
    let r = this.resultBuffer, a = this.sampleValues, o = this.valueSize, l = (n - t) / (s - t), c = e * o;
    for (let h = c + o; c !== h; c += 4) zt.slerpFlat(r, 0, a, c - o, a, c, l);
    return r;
  }
}, ai = class extends $t {
  constructor(e, t, n, s) {
    super(e, t, n, s);
  }
  InterpolantFactoryMethodLinear(e) {
    return new Qa(this.times, this.values, this.getValueSize(), e);
  }
};
ai.prototype.ValueTypeName = "quaternion";
ai.prototype.InterpolantFactoryMethodSmooth = void 0;
var oi = class extends $t {
  constructor(e, t, n) {
    super(e, t, n);
  }
};
oi.prototype.ValueTypeName = "string";
oi.prototype.ValueBufferType = Array;
oi.prototype.DefaultInterpolation = ki;
oi.prototype.InterpolantFactoryMethodLinear = void 0;
oi.prototype.InterpolantFactoryMethodSmooth = void 0;
var Si = class extends $t {
  constructor(e, t, n, s) {
    super(e, t, n, s);
  }
};
Si.prototype.ValueTypeName = "vector";
var Ki = class {
  constructor(e = "", t = -1, n = [], s = Ko) {
    this.name = e, this.tracks = n, this.duration = t, this.blendMode = s, this.uuid = Bn(), this.userData = {}, this.duration < 0 && this.resetDuration();
  }
  static parse(e) {
    let t = [], n = e.tracks, s = 1 / (e.fps || 1);
    for (let a = 0, o = n.length; a !== o; ++a) t.push(Lp(n[a]).scale(s));
    let r = new this(e.name, e.duration, t, e.blendMode);
    return r.uuid = e.uuid, r.userData = JSON.parse(e.userData || "{}"), r;
  }
  static toJSON(e) {
    let t = [], n = e.tracks, s = { name: e.name, duration: e.duration, tracks: t, uuid: e.uuid, blendMode: e.blendMode, userData: JSON.stringify(e.userData) };
    for (let r = 0, a = n.length; r !== a; ++r) t.push($t.toJSON(n[r]));
    return s;
  }
  static CreateFromMorphTargetSequence(e, t, n, s) {
    let r = t.length, a = [];
    for (let o = 0; o < r; o++) {
      let l = [], c = [];
      l.push((o + r - 1) % r, o, (o + 1) % r), c.push(0, 1, 0);
      let h = wp(l);
      l = Mu(l, 1, h), c = Mu(c, 1, h), !s && l[0] === 0 && (l.push(r), c.push(c[0])), a.push(new ri(".morphTargetInfluences[" + t[o].name + "]", l, c).scale(1 / n));
    }
    return new this(e, -1, a);
  }
  static findByName(e, t) {
    let n = e;
    if (!Array.isArray(e)) {
      let s = e;
      n = s.geometry && s.geometry.animations || s.animations;
    }
    for (let s = 0; s < n.length; s++) if (n[s].name === t) return n[s];
    return null;
  }
  static CreateClipsFromMorphTargetSequences(e, t, n) {
    let s = {}, r = /^([\w-]*?)([\d]+)$/;
    for (let o = 0, l = e.length; o < l; o++) {
      let c = e[o], h = c.name.match(r);
      if (h && h.length > 1) {
        let u = h[1], d = s[u];
        d || (s[u] = d = []), d.push(c);
      }
    }
    let a = [];
    for (let o in s) a.push(this.CreateFromMorphTargetSequence(o, s[o], t, n));
    return a;
  }
  resetDuration() {
    let e = this.tracks, t = 0;
    for (let n = 0, s = e.length; n !== s; ++n) {
      let r = this.tracks[n];
      t = Math.max(t, r.times[r.times.length - 1]);
    }
    return this.duration = t, this;
  }
  trim() {
    for (let e = 0; e < this.tracks.length; e++) this.tracks[e].trim(0, this.duration);
    return this;
  }
  validate() {
    let e = true;
    for (let t = 0; t < this.tracks.length; t++) e = e && this.tracks[t].validate();
    return e;
  }
  optimize() {
    for (let e = 0; e < this.tracks.length; e++) this.tracks[e].optimize();
    return this;
  }
  clone() {
    let e = [];
    for (let n = 0; n < this.tracks.length; n++) e.push(this.tracks[n].clone());
    let t = new this.constructor(this.name, this.duration, e, this.blendMode);
    return t.userData = JSON.parse(JSON.stringify(this.userData)), t;
  }
  toJSON() {
    return this.constructor.toJSON(this);
  }
};
function Pp(i13) {
  switch (i13.toLowerCase()) {
    case "scalar":
    case "double":
    case "float":
    case "number":
    case "integer":
      return ri;
    case "vector":
    case "vector2":
    case "vector3":
    case "vector4":
      return Si;
    case "color":
      return Lr;
    case "quaternion":
      return ai;
    case "bool":
    case "boolean":
      return si;
    case "string":
      return oi;
  }
  throw new Error("THREE.KeyframeTrack: Unsupported typeName: " + i13);
}
function Lp(i13) {
  if (i13.type === void 0) throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");
  let e = Pp(i13.type);
  if (i13.times === void 0) {
    let n = [], s = [];
    Rp(i13.keys, n, s, "value"), i13.times = n, i13.values = s;
  }
  let t;
  return e.parse !== void 0 ? t = e.parse(i13) : t = new e(i13.name, i13.times, i13.values, i13.interpolation), ur(i13.settings) && (t.settings = { inTangents: xi(i13.settings.inTangents, Float32Array), outTangents: xi(i13.settings.outTangents, Float32Array) }), t;
}
var Ln = { enabled: false, files: {}, add: function(i13, e) {
  this.enabled !== false && (Tu(i13) || (this.files[i13] = e));
}, get: function(i13) {
  if (this.enabled !== false && !Tu(i13)) return this.files[i13];
}, remove: function(i13) {
  delete this.files[i13];
}, clear: function() {
  this.files = {};
} };
function Tu(i13) {
  try {
    let e = i13.slice(i13.indexOf(":") + 1);
    return new URL(e).protocol === "blob:";
  } catch (e) {
    return false;
  }
}
var eo = class {
  constructor(e, t, n) {
    let s = this, r = false, a = 0, o = 0, l, c = [];
    this.onStart = void 0, this.onLoad = e, this.onProgress = t, this.onError = n, this._abortController = null, this.itemStart = function(h) {
      o++, r === false && s.onStart !== void 0 && s.onStart(h, a, o), r = true;
    }, this.itemEnd = function(h) {
      a++, s.onProgress !== void 0 && s.onProgress(h, a, o), a === o && (r = false, s.onLoad !== void 0 && s.onLoad());
    }, this.itemError = function(h) {
      s.onError !== void 0 && s.onError(h);
    }, this.resolveURL = function(h) {
      return h = h.normalize("NFC"), l ? l(h) : h;
    }, this.setURLModifier = function(h) {
      return l = h, this;
    }, this.addHandler = function(h, u) {
      return c.push(h, u), this;
    }, this.removeHandler = function(h) {
      let u = c.indexOf(h);
      return u !== -1 && c.splice(u, 2), this;
    }, this.getHandler = function(h) {
      for (let u = 0, d = c.length; u < d; u += 2) {
        let f = c[u], g = c[u + 1];
        if (f.global && (f.lastIndex = 0), f.test(h)) return g;
      }
      return null;
    }, this.abort = function() {
      return this.abortController.abort(), this._abortController = null, this;
    };
  }
  get abortController() {
    return this._abortController || (this._abortController = new AbortController()), this._abortController;
  }
}, _d = new eo(), Un = class {
  constructor(e) {
    this.manager = e !== void 0 ? e : _d, this.crossOrigin = "anonymous", this.withCredentials = false, this.path = "", this.resourcePath = "", this.requestHeader = {}, this.priority = "auto", this.cache = "default", typeof __THREE_DEVTOOLS__ < "u" && __THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe", { detail: this }));
  }
  load() {
  }
  loadAsync(e, t) {
    let n = this;
    return new Promise(function(s, r) {
      n.load(e, s, t, r);
    });
  }
  parse() {
  }
  setCrossOrigin(e) {
    return this.crossOrigin = e, this;
  }
  setWithCredentials(e) {
    return this.withCredentials = e, this;
  }
  setPath(e) {
    return this.path = e, this;
  }
  setResourcePath(e) {
    return this.resourcePath = e, this;
  }
  setRequestHeader(e) {
    return this.requestHeader = e, this;
  }
  setPriority(e) {
    return this.priority = e, this;
  }
  setCache(e) {
    return this.cache = e, this;
  }
  abort() {
    return this;
  }
};
Un.DEFAULT_MATERIAL_NAME = "__DEFAULT";
var Jn = {}, Xl = class extends Error {
  constructor(e, t) {
    super(e), this.response = t;
  }
}, Fs = class extends Un {
  constructor(e) {
    super(e), this.mimeType = "", this.responseType = "", this._abortController = new AbortController();
  }
  load(e, t, n, s) {
    e === void 0 && (e = ""), this.path !== void 0 && (e = this.path + e), e = this.manager.resolveURL(e);
    let r = Ln.get(`file:${e}`);
    if (r !== void 0) {
      this.manager.itemStart(e), setTimeout(() => {
        t && t(r), this.manager.itemEnd(e);
      }, 0);
      return;
    }
    if (Jn[e] !== void 0) {
      Jn[e].push({ onLoad: t, onProgress: n, onError: s });
      return;
    }
    Jn[e] = [], Jn[e].push({ onLoad: t, onProgress: n, onError: s });
    let a = new Request(e, { headers: new Headers(this.requestHeader), credentials: this.withCredentials ? "include" : "same-origin", priority: this.priority, cache: this.cache, signal: typeof AbortSignal.any == "function" ? AbortSignal.any([this._abortController.signal, this.manager.abortController.signal]) : this._abortController.signal }), o = this.mimeType, l = this.responseType;
    fetch(a).then((c) => {
      if (c.status === 200 || c.status === 0) {
        if (c.status === 0 && Te("FileLoader: HTTP Status 0 received."), typeof ReadableStream > "u" || c.body === void 0 || c.body.getReader === void 0) return c;
        let h = Jn[e], u = c.body.getReader(), d = c.headers.get("X-File-Size") || c.headers.get("Content-Length"), f = d ? parseInt(d) : 0, g = f !== 0, y = 0, m = new ReadableStream({ start(p) {
          M();
          function M() {
            u.read().then(({ done: E, value: S }) => {
              if (E) p.close();
              else {
                y += S.byteLength;
                let w = new ProgressEvent("progress", { lengthComputable: g, loaded: y, total: f });
                for (let A = 0, _ = h.length; A < _; A++) {
                  let b = h[A];
                  b.onProgress && b.onProgress(w);
                }
                p.enqueue(S), M();
              }
            }, (E) => {
              p.error(E);
            });
          }
        } });
        return new Response(m);
      } else throw new Xl(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`, c);
    }).then((c) => {
      switch (l) {
        case "arraybuffer":
          return c.arrayBuffer();
        case "blob":
          return c.blob();
        case "document":
          return c.text().then((h) => new DOMParser().parseFromString(h, o));
        case "json":
          return c.json();
        default:
          if (o === "") return c.text();
          {
            let u = /charset="?([^;"\s]*)"?/i.exec(o), d = u && u[1] ? u[1].toLowerCase() : void 0, f = new TextDecoder(d);
            return c.arrayBuffer().then((g) => f.decode(g));
          }
      }
    }).then((c) => {
      Ln.add(`file:${e}`, c);
      let h = Jn[e];
      delete Jn[e];
      for (let u = 0, d = h.length; u < d; u++) {
        let f = h[u];
        f.onLoad && f.onLoad(c);
      }
    }).catch((c) => {
      let h = Jn[e];
      if (h === void 0) throw this.manager.itemError(e), c;
      delete Jn[e];
      for (let u = 0, d = h.length; u < d; u++) {
        let f = h[u];
        f.onError && f.onError(c);
      }
      this.manager.itemError(e);
    }).finally(() => {
      this.manager.itemEnd(e);
    }), this.manager.itemStart(e);
  }
  setResponseType(e) {
    return this.responseType = e, this;
  }
  setMimeType(e) {
    return this.mimeType = e, this;
  }
  abort() {
    return this._abortController.abort(), this._abortController = new AbortController(), this;
  }
};
var ys = /* @__PURE__ */ new WeakMap(), to = class extends Un {
  constructor(e) {
    super(e);
  }
  load(e, t, n, s) {
    this.path !== void 0 && (e = this.path + e), e = this.manager.resolveURL(e);
    let r = this, a = Ln.get(`image:${e}`);
    if (a !== void 0) {
      if (a.complete === true) r.manager.itemStart(e), setTimeout(function() {
        t && t(a), r.manager.itemEnd(e);
      }, 0);
      else {
        let u = ys.get(a);
        u === void 0 && (u = [], ys.set(a, u)), u.push({ onLoad: t, onError: s });
      }
      return a;
    }
    let o = ws("img");
    function l() {
      h(), t && t(this);
      let u = ys.get(this) || [];
      for (let d = 0; d < u.length; d++) {
        let f = u[d];
        f.onLoad && f.onLoad(this);
      }
      ys.delete(this), r.manager.itemEnd(e);
    }
    function c(u) {
      h(), s && s(u), Ln.remove(`image:${e}`);
      let d = ys.get(this) || [];
      for (let f = 0; f < d.length; f++) {
        let g = d[f];
        g.onError && g.onError(u);
      }
      ys.delete(this), r.manager.itemError(e), r.manager.itemEnd(e);
    }
    function h() {
      o.removeEventListener("load", l, false), o.removeEventListener("error", c, false);
    }
    return o.addEventListener("load", l, false), o.addEventListener("error", c, false), e.slice(0, 5) !== "data:" && this.crossOrigin !== void 0 && (o.crossOrigin = this.crossOrigin), Ln.add(`image:${e}`, o), r.manager.itemStart(e), o.fetchPriority = this.priority, o.src = e, o;
  }
};
var Zi = class extends Un {
  constructor(e) {
    super(e);
  }
  load(e, t, n, s) {
    let r = new bt(), a = new to(this.manager);
    return a.setPriority(this.priority), a.setCache(this.cache), a.setCrossOrigin(this.crossOrigin), a.setPath(this.path), a.load(e, function(o) {
      r.image = o, r.needsUpdate = true, t !== void 0 && t(r);
    }, n, s), r;
  }
}, Os = class extends lt {
  static registerNode(e) {
    this.prototype._lightNode = e;
  }
  constructor(e, t = 1) {
    super(), this.isLight = true, this.type = "Light", this.color = new we(e), this.intensity = t;
  }
  copy(e, t) {
    return super.copy(e, t), this.color.copy(e.color), this.intensity = e.intensity, this;
  }
  toJSON(e) {
    let t = super.toJSON(e);
    return t.object.color = this.color.getHex(), t.object.intensity = this.intensity, t;
  }
};
var zl = new Ne(), Au = new N(), Eu = new N(), Bs = class {
  constructor(e) {
    this.camera = e, this.intensity = 1, this.bias = 0, this.biasNode = null, this.normalBias = 0, this.radius = 1, this.blurSamples = 8, this.mapSize = new De(512, 512), this.mapType = Qt, this.map = null, this.mapPass = null, this.matrix = new Ne(), this.autoUpdate = true, this.needsUpdate = false, this._frustum = new Mi(), this._frameExtents = new De(1, 1), this._viewportCount = 1, this._viewports = [new tt(0, 0, 1, 1)];
  }
  getViewportCount() {
    return this._viewportCount;
  }
  getCamera() {
    return this.camera;
  }
  getFrustum() {
    return this._frustum;
  }
  updateMatrices(e) {
    let t = this.camera;
    Au.setFromMatrixPosition(e.matrixWorld), t.position.copy(Au), Eu.setFromMatrixPosition(e.target.matrixWorld), t.lookAt(Eu), t.updateMatrixWorld(), this._updateMatrix(t, this.matrix, this._frustum);
  }
  _updateMatrix(e, t, n, s) {
    zl.multiplyMatrices(e.projectionMatrix, e.matrixWorldInverse), n.setFromProjectionMatrix(zl, e.coordinateSystem, e.reversedDepth);
    let r = this._frameExtents, a = s ? s.z / r.x : 1, o = s ? s.w / r.y : 1, l = s ? s.x / r.x : 0, c = s ? s.y / r.y : 0;
    e.coordinateSystem === Es || e.reversedDepth ? t.set(0.5 * a, 0, 0, 0.5 * a + l, 0, 0.5 * o, 0, 0.5 * o + c, 0, 0, 1, 0, 0, 0, 0, 1) : t.set(0.5 * a, 0, 0, 0.5 * a + l, 0, 0.5 * o, 0, 0.5 * o + c, 0, 0, 0.5, 0.5, 0, 0, 0, 1), t.multiply(zl);
  }
  getViewport(e) {
    return this._viewports[e];
  }
  getFrameExtents() {
    return this._frameExtents;
  }
  dispose() {
    this.map && this.map.dispose(), this.mapPass && this.mapPass.dispose();
  }
  copy(e) {
    return this.camera = e.camera.clone(), this.intensity = e.intensity, this.bias = e.bias, this.radius = e.radius, this.autoUpdate = e.autoUpdate, this.needsUpdate = e.needsUpdate, this.normalBias = e.normalBias, this.blurSamples = e.blurSamples, this.mapSize.copy(e.mapSize), this.mapType = e.mapType, this.biasNode = e.biasNode, this;
  }
  clone() {
    return new this.constructor().copy(this);
  }
  toJSON() {
    let e = {};
    return e.intensity = this.intensity, e.bias = this.bias, e.normalBias = this.normalBias, e.radius = this.radius, e.blurSamples = this.blurSamples, e.mapSize = this.mapSize.toArray(), e.mapType = this.mapType, e.camera = this.camera.toJSON(false).object, delete e.camera.matrix, e;
  }
}, Ia = new N(), Pa = new zt(), Pn = new N(), Nr = class extends lt {
  constructor() {
    super(), this.isCamera = true, this.type = "Camera", this.matrixWorldInverse = new Ne(), this.projectionMatrix = new Ne(), this.projectionMatrixInverse = new Ne(), this.coordinateSystem = fn, this._reversedDepth = false;
  }
  get reversedDepth() {
    return this._reversedDepth;
  }
  copy(e, t) {
    return super.copy(e, t), this.matrixWorldInverse.copy(e.matrixWorldInverse), this.projectionMatrix.copy(e.projectionMatrix), this.projectionMatrixInverse.copy(e.projectionMatrixInverse), this.coordinateSystem = e.coordinateSystem, this;
  }
  getWorldDirection(e) {
    return super.getWorldDirection(e).negate();
  }
  updateMatrixWorld(e) {
    super.updateMatrixWorld(e), this.matrixWorld.decompose(Ia, Pa, Pn), Pn.x === 1 && Pn.y === 1 && Pn.z === 1 ? this.matrixWorldInverse.copy(this.matrixWorld).invert() : this.matrixWorldInverse.compose(Ia, Pa, Pn.set(1, 1, 1)).invert();
  }
  updateWorldMatrix(e, t, n = false) {
    super.updateWorldMatrix(e, t, n), this.matrixWorld.decompose(Ia, Pa, Pn), Pn.x === 1 && Pn.y === 1 && Pn.z === 1 ? this.matrixWorldInverse.copy(this.matrixWorld).invert() : this.matrixWorldInverse.compose(Ia, Pa, Pn.set(1, 1, 1)).invert();
  }
  clone() {
    return new this.constructor().copy(this);
  }
}, _i = new N(), wu = new De(), Ru = new De(), Mt = class extends Nr {
  constructor(e = 50, t = 1, n = 0.1, s = 2e3) {
    super(), this.isPerspectiveCamera = true, this.type = "PerspectiveCamera", this.fov = e, this.zoom = 1, this.near = n, this.far = s, this.focus = 10, this.aspect = t, this.view = null, this.filmGauge = 35, this.filmOffset = 0, this.updateProjectionMatrix();
  }
  copy(e, t) {
    return super.copy(e, t), this.fov = e.fov, this.zoom = e.zoom, this.near = e.near, this.far = e.far, this.focus = e.focus, this.aspect = e.aspect, this.view = e.view === null ? null : Object.assign({}, e.view), this.filmGauge = e.filmGauge, this.filmOffset = e.filmOffset, this;
  }
  setFocalLength(e) {
    let t = 0.5 * this.getFilmHeight() / e;
    this.fov = Hi * 2 * Math.atan(t), this.updateProjectionMatrix();
  }
  getFocalLength() {
    let e = Math.tan(dr * 0.5 * this.fov);
    return 0.5 * this.getFilmHeight() / e;
  }
  getEffectiveFOV() {
    return Hi * 2 * Math.atan(Math.tan(dr * 0.5 * this.fov) / this.zoom);
  }
  getFilmWidth() {
    return this.filmGauge * Math.min(this.aspect, 1);
  }
  getFilmHeight() {
    return this.filmGauge / Math.max(this.aspect, 1);
  }
  getViewBounds(e, t, n) {
    _i.set(-1, -1, 0.5).applyMatrix4(this.projectionMatrixInverse), t.set(_i.x, _i.y).multiplyScalar(-e / _i.z), _i.set(1, 1, 0.5).applyMatrix4(this.projectionMatrixInverse), n.set(_i.x, _i.y).multiplyScalar(-e / _i.z);
  }
  getViewSize(e, t) {
    return this.getViewBounds(e, wu, Ru), t.subVectors(Ru, wu);
  }
  setViewOffset(e, t, n, s, r, a) {
    this.aspect = e / t, this.view === null && (this.view = { enabled: true, fullWidth: 1, fullHeight: 1, offsetX: 0, offsetY: 0, width: 1, height: 1 }), this.view.enabled = true, this.view.fullWidth = e, this.view.fullHeight = t, this.view.offsetX = n, this.view.offsetY = s, this.view.width = r, this.view.height = a, this.updateProjectionMatrix();
  }
  clearViewOffset() {
    this.view !== null && (this.view.enabled = false), this.updateProjectionMatrix();
  }
  updateProjectionMatrix() {
    let e = this.near, t = e * Math.tan(dr * 0.5 * this.fov) / this.zoom, n = 2 * t, s = this.aspect * n, r = -0.5 * s, a = this.view;
    if (this.view !== null && this.view.enabled) {
      let l = a.fullWidth, c = a.fullHeight;
      r += a.offsetX * s / l, t -= a.offsetY * n / c, s *= a.width / l, n *= a.height / c;
    }
    let o = this.filmOffset;
    o !== 0 && (r += e * o / this.getFilmWidth()), this.projectionMatrix.makePerspective(r, r + s, t, t - n, e, this.far, this.coordinateSystem, this.reversedDepth), this.projectionMatrixInverse.copy(this.projectionMatrix).invert();
  }
  toJSON(e) {
    let t = super.toJSON(e);
    return t.object.fov = this.fov, t.object.zoom = this.zoom, t.object.near = this.near, t.object.far = this.far, t.object.focus = this.focus, t.object.aspect = this.aspect, this.view !== null && (t.object.view = Object.assign({}, this.view)), t.object.filmGauge = this.filmGauge, t.object.filmOffset = this.filmOffset, t;
  }
}, ql = class extends Bs {
  constructor() {
    super(new Mt(50, 1, 0.5, 500)), this.isSpotLightShadow = true, this.focus = 1, this.aspect = 1;
  }
  updateMatrices(e) {
    let t = this.camera, n = Hi * 2 * e.angle * this.focus, s = this.mapSize.width / this.mapSize.height * this.aspect, r = e.distance || t.far;
    (n !== t.fov || s !== t.aspect || r !== t.far) && (t.fov = n, t.aspect = s, t.far = r, t.updateProjectionMatrix()), super.updateMatrices(e);
  }
  copy(e) {
    return super.copy(e), this.focus = e.focus, this.aspect = e.aspect, this;
  }
  toJSON() {
    let e = super.toJSON();
    return e.focus = this.focus, e.aspect = this.aspect, e;
  }
}, Dr = class extends Os {
  constructor(e, t, n = 0, s = Math.PI / 3, r = 0, a = 2) {
    super(e, t), this.isSpotLight = true, this.type = "SpotLight", this.position.copy(lt.DEFAULT_UP), this.updateMatrix(), this.target = new lt(), this.distance = n, this.angle = s, this.penumbra = r, this.decay = a, this.map = null, this.shadow = new ql();
  }
  get power() {
    return this.intensity * Math.PI;
  }
  set power(e) {
    this.intensity = e / Math.PI;
  }
  dispose() {
    super.dispose(), this.shadow.dispose();
  }
  copy(e, t) {
    return super.copy(e, t), this.distance = e.distance, this.angle = e.angle, this.penumbra = e.penumbra, this.decay = e.decay, this.target = e.target.clone(), this.map = e.map, this.shadow = e.shadow.clone(), this;
  }
  toJSON(e) {
    let t = super.toJSON(e);
    return t.object.distance = this.distance, t.object.angle = this.angle, t.object.decay = this.decay, t.object.penumbra = this.penumbra, t.object.target = this.target.uuid, this.map && this.map.isTexture && (t.object.map = this.map.toJSON(e).uuid), t.object.shadow = this.shadow.toJSON(), t;
  }
}, Yl = class extends Bs {
  constructor() {
    super(new Mt(90, 1, 0.5, 500)), this.isPointLightShadow = true;
  }
}, Ur = class extends Os {
  constructor(e, t, n = 0, s = 2) {
    super(e, t), this.isPointLight = true, this.type = "PointLight", this.distance = n, this.decay = s, this.shadow = new Yl();
  }
  get power() {
    return this.intensity * 4 * Math.PI;
  }
  set power(e) {
    this.intensity = e / (4 * Math.PI);
  }
  dispose() {
    super.dispose(), this.shadow.dispose();
  }
  copy(e, t) {
    return super.copy(e, t), this.distance = e.distance, this.decay = e.decay, this.shadow = e.shadow.clone(), this;
  }
  toJSON(e) {
    let t = super.toJSON(e);
    return t.object.distance = this.distance, t.object.decay = this.decay, t.object.shadow = this.shadow.toJSON(), t;
  }
}, Ji = class extends Nr {
  constructor(e = -1, t = 1, n = 1, s = -1, r = 0.1, a = 2e3) {
    super(), this.isOrthographicCamera = true, this.type = "OrthographicCamera", this.zoom = 1, this.view = null, this.left = e, this.right = t, this.top = n, this.bottom = s, this.near = r, this.far = a, this.updateProjectionMatrix();
  }
  copy(e, t) {
    return super.copy(e, t), this.left = e.left, this.right = e.right, this.top = e.top, this.bottom = e.bottom, this.near = e.near, this.far = e.far, this.zoom = e.zoom, this.view = e.view === null ? null : Object.assign({}, e.view), this;
  }
  setViewOffset(e, t, n, s, r, a) {
    this.view === null && (this.view = { enabled: true, fullWidth: 1, fullHeight: 1, offsetX: 0, offsetY: 0, width: 1, height: 1 }), this.view.enabled = true, this.view.fullWidth = e, this.view.fullHeight = t, this.view.offsetX = n, this.view.offsetY = s, this.view.width = r, this.view.height = a, this.updateProjectionMatrix();
  }
  clearViewOffset() {
    this.view !== null && (this.view.enabled = false), this.updateProjectionMatrix();
  }
  updateProjectionMatrix() {
    let e = (this.right - this.left) / (2 * this.zoom), t = (this.top - this.bottom) / (2 * this.zoom), n = (this.right + this.left) / 2, s = (this.top + this.bottom) / 2, r = n - e, a = n + e, o = s + t, l = s - t;
    if (this.view !== null && this.view.enabled) {
      let c = (this.right - this.left) / this.view.fullWidth / this.zoom, h = (this.top - this.bottom) / this.view.fullHeight / this.zoom;
      r += c * this.view.offsetX, a = r + c * this.view.width, o -= h * this.view.offsetY, l = o - h * this.view.height;
    }
    this.projectionMatrix.makeOrthographic(r, a, o, l, this.near, this.far, this.coordinateSystem, this.reversedDepth), this.projectionMatrixInverse.copy(this.projectionMatrix).invert();
  }
  toJSON(e) {
    let t = super.toJSON(e);
    return t.object.zoom = this.zoom, t.object.left = this.left, t.object.right = this.right, t.object.top = this.top, t.object.bottom = this.bottom, t.object.near = this.near, t.object.far = this.far, this.view !== null && (t.object.view = Object.assign({}, this.view)), t;
  }
}, Kl = class extends Bs {
  constructor() {
    super(new Ji(-5, 5, 5, -5, 0.5, 500)), this.isDirectionalLightShadow = true;
  }
}, Fr = class extends Os {
  constructor(e, t) {
    super(e, t), this.isDirectionalLight = true, this.type = "DirectionalLight", this.position.copy(lt.DEFAULT_UP), this.updateMatrix(), this.target = new lt(), this.shadow = new Kl();
  }
  dispose() {
    super.dispose(), this.shadow.dispose();
  }
  copy(e) {
    return super.copy(e), this.target = e.target.clone(), this.shadow = e.shadow.clone(), this;
  }
  toJSON(e) {
    let t = super.toJSON(e);
    return t.object.shadow = this.shadow.toJSON(), t.object.target = this.target.uuid, t;
  }
};
var li = class {
  static extractUrlBase(e) {
    let t = e.lastIndexOf("/");
    return t === -1 ? "./" : e.slice(0, t + 1);
  }
  static resolveURL(e, t) {
    return typeof e != "string" || e === "" ? "" : (/^https?:\/\//i.test(t) && /^\//.test(e) && (t = t.replace(/(^https?:\/\/[^\/]+).*/i, "$1")), /^(https?:)?\/\//i.test(e) || /^data:.*,.*$/i.test(e) || /^blob:.*$/i.test(e) ? e : t + e);
  }
};
var Hl = /* @__PURE__ */ new WeakMap(), Or = class extends Un {
  constructor(e) {
    super(e), this.isImageBitmapLoader = true, typeof createImageBitmap > "u" && Te("ImageBitmapLoader: createImageBitmap() not supported."), typeof fetch > "u" && Te("ImageBitmapLoader: fetch() not supported."), this.options = { premultiplyAlpha: "none" }, this._abortController = new AbortController();
  }
  setOptions(e) {
    return this.options = e, this;
  }
  load(e, t, n, s) {
    e === void 0 && (e = ""), this.path !== void 0 && (e = this.path + e), e = this.manager.resolveURL(e);
    let r = this, a = Ln.get(`image-bitmap:${e}`);
    if (a !== void 0) {
      if (r.manager.itemStart(e), a.then) {
        a.then((c) => {
          Hl.has(a) === true ? (s && s(Hl.get(a)), r.manager.itemError(e), r.manager.itemEnd(e)) : (t && t(c), r.manager.itemEnd(e));
        });
        return;
      }
      setTimeout(function() {
        t && t(a), r.manager.itemEnd(e);
      }, 0);
      return;
    }
    let o = {};
    o.credentials = this.withCredentials || this.crossOrigin !== "anonymous" ? "include" : "same-origin", o.headers = this.requestHeader, o.priority = this.priority, o.cache = this.cache, o.signal = typeof AbortSignal.any == "function" ? AbortSignal.any([this._abortController.signal, this.manager.abortController.signal]) : this._abortController.signal;
    let l = fetch(e, o).then(function(c) {
      return c.blob();
    }).then(function(c) {
      return createImageBitmap(c, Object.assign({}, r.options, { colorSpaceConversion: "none" }));
    }).then(function(c) {
      return Ln.add(`image-bitmap:${e}`, c), t && t(c), r.manager.itemEnd(e), c;
    }).catch(function(c) {
      s && s(c), Hl.set(l, c), Ln.remove(`image-bitmap:${e}`), r.manager.itemError(e), r.manager.itemEnd(e);
    });
    Ln.add(`image-bitmap:${e}`, l), r.manager.itemStart(e);
  }
  abort() {
    return this._abortController.abort(), this._abortController = new AbortController(), this;
  }
};
var Ms = -90, Ss = 1, ks = class extends lt {
  constructor(e, t, n) {
    super(), this.type = "CubeCamera", this.renderTarget = n, this.coordinateSystem = null, this.activeMipmapLevel = 0;
    let s = new Mt(Ms, Ss, e, t);
    s.layers = this.layers, this.add(s);
    let r = new Mt(Ms, Ss, e, t);
    r.layers = this.layers, this.add(r);
    let a = new Mt(Ms, Ss, e, t);
    a.layers = this.layers, this.add(a);
    let o = new Mt(Ms, Ss, e, t);
    o.layers = this.layers, this.add(o);
    let l = new Mt(Ms, Ss, e, t);
    l.layers = this.layers, this.add(l);
    let c = new Mt(Ms, Ss, e, t);
    c.layers = this.layers, this.add(c);
  }
  updateCoordinateSystem() {
    let e = this.coordinateSystem, t = this.children.concat(), [n, s, r, a, o, l] = t;
    for (let c of t) this.remove(c);
    if (e === fn) n.up.set(0, 1, 0), n.lookAt(1, 0, 0), s.up.set(0, 1, 0), s.lookAt(-1, 0, 0), r.up.set(0, 0, -1), r.lookAt(0, 1, 0), a.up.set(0, 0, 1), a.lookAt(0, -1, 0), o.up.set(0, 1, 0), o.lookAt(0, 0, 1), l.up.set(0, 1, 0), l.lookAt(0, 0, -1);
    else if (e === Es) n.up.set(0, -1, 0), n.lookAt(-1, 0, 0), s.up.set(0, -1, 0), s.lookAt(1, 0, 0), r.up.set(0, 0, 1), r.lookAt(0, 1, 0), a.up.set(0, 0, -1), a.lookAt(0, -1, 0), o.up.set(0, -1, 0), o.lookAt(0, 0, 1), l.up.set(0, -1, 0), l.lookAt(0, 0, -1);
    else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: " + e);
    for (let c of t) this.add(c), c.updateMatrixWorld();
  }
  update(e, t) {
    this.parent === null && this.updateMatrixWorld();
    let { renderTarget: n, activeMipmapLevel: s } = this;
    this.coordinateSystem !== e.coordinateSystem && (this.coordinateSystem = e.coordinateSystem, this.updateCoordinateSystem());
    let [r, a, o, l, c, h] = this.children, u = e.getRenderTarget(), d = e.getActiveCubeFace(), f = e.getActiveMipmapLevel(), g = e.xr.enabled;
    e.xr.enabled = false;
    let y = n.texture.mipmapsAutoUpdate;
    n.texture.mipmapsAutoUpdate = false;
    let m = false;
    e.isWebGLRenderer === true ? m = e.state.buffers.depth.getReversed() : m = e.reversedDepthBuffer, e.setRenderTarget(n, 0, s), m && e.autoClear === false && e.clearDepth(), e.render(t, r), e.setRenderTarget(n, 1, s), m && e.autoClear === false && e.clearDepth(), e.render(t, a), e.setRenderTarget(n, 2, s), m && e.autoClear === false && e.clearDepth(), e.render(t, o), e.setRenderTarget(n, 3, s), m && e.autoClear === false && e.clearDepth(), e.render(t, l), e.setRenderTarget(n, 4, s), m && e.autoClear === false && e.clearDepth(), e.render(t, c), n.texture.mipmapsAutoUpdate = y, e.setRenderTarget(n, 5, s), m && e.autoClear === false && e.clearDepth(), e.render(t, h), e.setRenderTarget(u, d, f), e.xr.enabled = g, n.texture.needsPMREMUpdate = true;
  }
}, no = class extends Mt {
  constructor(e = []) {
    super(), this.isArrayCamera = true, this.isMultiViewCamera = false, this.cameras = e, this.perCameraFrustumCulled = false;
  }
};
var io = class {
  constructor(e, t, n) {
    this.binding = e, this.valueSize = n;
    let s, r, a;
    switch (t) {
      case "quaternion":
        s = this._slerp, r = this._slerpAdditive, a = this._setAdditiveIdentityQuaternion, this.buffer = new Float64Array(n * 6), this._workIndex = 5;
        break;
      case "string":
      case "bool":
        s = this._select, r = this._select, a = this._setAdditiveIdentityOther, this.buffer = new Array(n * 5);
        break;
      default:
        s = this._lerp, r = this._lerpAdditive, a = this._setAdditiveIdentityNumeric, this.buffer = new Float64Array(n * 5);
    }
    this._mixBufferRegion = s, this._mixBufferRegionAdditive = r, this._setIdentity = a, this._origIndex = 3, this._addIndex = 4, this.cumulativeWeight = 0, this.cumulativeWeightAdditive = 0, this.useCount = 0, this.referenceCount = 0;
  }
  accumulate(e, t) {
    let n = this.buffer, s = this.valueSize, r = e * s + s, a = this.cumulativeWeight;
    if (a === 0) {
      for (let o = 0; o !== s; ++o) n[r + o] = n[o];
      a = t;
    } else {
      a += t;
      let o = t / a;
      this._mixBufferRegion(n, r, 0, o, s);
    }
    this.cumulativeWeight = a;
  }
  accumulateAdditive(e) {
    let t = this.buffer, n = this.valueSize, s = n * this._addIndex;
    this.cumulativeWeightAdditive === 0 && this._setIdentity(), this._mixBufferRegionAdditive(t, s, 0, e, n), this.cumulativeWeightAdditive += e;
  }
  apply(e) {
    let t = this.valueSize, n = this.buffer, s = e * t + t, r = this.cumulativeWeight, a = this.cumulativeWeightAdditive, o = this.binding;
    if (this.cumulativeWeight = 0, this.cumulativeWeightAdditive = 0, r < 1) {
      let l = t * this._origIndex;
      this._mixBufferRegion(n, s, l, 1 - r, t);
    }
    a > 0 && this._mixBufferRegionAdditive(n, s, this._addIndex * t, 1, t);
    for (let l = t, c = t + t; l !== c; ++l) if (n[l] !== n[l + t]) {
      o.setValue(n, s);
      break;
    }
  }
  saveOriginalState() {
    let e = this.binding, t = this.buffer, n = this.valueSize, s = n * this._origIndex;
    e.getValue(t, s);
    for (let r = n, a = s; r !== a; ++r) t[r] = t[s + r % n];
    this._setIdentity(), this.cumulativeWeight = 0, this.cumulativeWeightAdditive = 0;
  }
  restoreOriginalState() {
    let e = this.valueSize * 3;
    this.binding.setValue(this.buffer, e);
  }
  _setAdditiveIdentityNumeric() {
    let e = this._addIndex * this.valueSize, t = e + this.valueSize;
    for (let n = e; n < t; n++) this.buffer[n] = 0;
  }
  _setAdditiveIdentityQuaternion() {
    this._setAdditiveIdentityNumeric(), this.buffer[this._addIndex * this.valueSize + 3] = 1;
  }
  _setAdditiveIdentityOther() {
    let e = this._origIndex * this.valueSize, t = this._addIndex * this.valueSize;
    for (let n = 0; n < this.valueSize; n++) this.buffer[t + n] = this.buffer[e + n];
  }
  _select(e, t, n, s, r) {
    if (s >= 0.5) for (let a = 0; a !== r; ++a) e[t + a] = e[n + a];
  }
  _slerp(e, t, n, s) {
    zt.slerpFlat(e, t, e, t, e, n, s);
  }
  _slerpAdditive(e, t, n, s, r) {
    let a = this._workIndex * r;
    zt.multiplyQuaternionsFlat(e, a, e, t, e, n), zt.slerpFlat(e, t, e, t, e, a, s);
  }
  _lerp(e, t, n, s, r) {
    let a = 1 - s;
    for (let o = 0; o !== r; ++o) {
      let l = t + o;
      e[l] = e[l] * a + e[n + o] * s;
    }
  }
  _lerpAdditive(e, t, n, s, r) {
    for (let a = 0; a !== r; ++a) {
      let o = t + a;
      e[o] = e[o] + e[n + a] * s;
    }
  }
}, Rc = "\\[\\]\\.:\\/", Np = new RegExp("[" + Rc + "]", "g"), Cc = "[^" + Rc + "]", Dp = "[^" + Rc.replace("\\.", "") + "]", Up = /((?:WC+[\/:])*)/.source.replace("WC", Cc), Fp = /(WCOD+)?/.source.replace("WCOD", Dp), Op = /(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC", Cc), Bp = /\.(WC+)(?:\[(.+)\])?/.source.replace("WC", Cc), kp = new RegExp("^" + Up + Fp + Op + Bp + "$"), zp = ["material", "materials", "bones", "map"], Zl = class {
  constructor(e, t, n) {
    let s = n || nt.parseTrackName(t);
    this._targetGroup = e, this._bindings = e.subscribe_(t, s);
  }
  getValue(e, t) {
    this.bind();
    let n = this._targetGroup.nCachedObjects_, s = this._bindings[n];
    s !== void 0 && s.getValue(e, t);
  }
  setValue(e, t) {
    let n = this._bindings;
    for (let s = this._targetGroup.nCachedObjects_, r = n.length; s !== r; ++s) n[s].setValue(e, t);
  }
  bind() {
    let e = this._bindings;
    for (let t = this._targetGroup.nCachedObjects_, n = e.length; t !== n; ++t) e[t].bind();
  }
  unbind() {
    let e = this._bindings;
    for (let t = this._targetGroup.nCachedObjects_, n = e.length; t !== n; ++t) e[t].unbind();
  }
}, nt = class i11 {
  constructor(e, t, n) {
    this.path = t, this.parsedPath = n || i11.parseTrackName(t), this.node = i11.findNode(e, this.parsedPath.nodeName), this.rootNode = e, this.getValue = this._getValue_unbound, this.setValue = this._setValue_unbound;
  }
  static create(e, t, n) {
    return e && e.isAnimationObjectGroup ? new i11.Composite(e, t, n) : new i11(e, t, n);
  }
  static sanitizeNodeName(e) {
    return e.replace(/\s/g, "_").replace(Np, "");
  }
  static parseTrackName(e) {
    let t = kp.exec(e);
    if (t === null) throw new Error("THREE.PropertyBinding: Cannot parse trackName: " + e);
    let n = { nodeName: t[2], objectName: t[3], objectIndex: t[4], propertyName: t[5], propertyIndex: t[6] }, s = n.nodeName && n.nodeName.lastIndexOf(".");
    if (s !== void 0 && s !== -1) {
      let r = n.nodeName.substring(s + 1);
      zp.indexOf(r) !== -1 && (n.nodeName = n.nodeName.substring(0, s), n.objectName = r);
    }
    if (n.propertyName === null || n.propertyName.length === 0) throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: " + e);
    return n;
  }
  static findNode(e, t) {
    if (t === void 0 || t === "" || t === "." || t === -1 || t === e.name || t === e.uuid) return e;
    if (e.skeleton) {
      let n = e.skeleton.getBoneByName(t);
      if (n !== void 0) return n;
    }
    if (e.children) {
      let n = function(r) {
        for (let a = 0; a < r.length; a++) {
          let o = r[a];
          if (o.name === t || o.uuid === t) return o;
          let l = n(o.children);
          if (l) return l;
        }
        return null;
      }, s = n(e.children);
      if (s) return s;
    }
    return null;
  }
  _getValue_unavailable() {
  }
  _setValue_unavailable() {
  }
  _getValue_direct(e, t) {
    e[t] = this.targetObject[this.propertyName];
  }
  _getValue_array(e, t) {
    let n = this.resolvedProperty;
    for (let s = 0, r = n.length; s !== r; ++s) e[t++] = n[s];
  }
  _getValue_arrayElement(e, t) {
    e[t] = this.resolvedProperty[this.propertyIndex];
  }
  _getValue_toArray(e, t) {
    this.resolvedProperty.toArray(e, t);
  }
  _setValue_direct(e, t) {
    this.targetObject[this.propertyName] = e[t];
  }
  _setValue_direct_setNeedsUpdate(e, t) {
    this.targetObject[this.propertyName] = e[t], this.targetObject.needsUpdate = true;
  }
  _setValue_direct_setMatrixWorldNeedsUpdate(e, t) {
    this.targetObject[this.propertyName] = e[t], this.targetObject.matrixWorldNeedsUpdate = true;
  }
  _setValue_array(e, t) {
    let n = this.resolvedProperty;
    for (let s = 0, r = n.length; s !== r; ++s) n[s] = e[t++];
  }
  _setValue_array_setNeedsUpdate(e, t) {
    let n = this.resolvedProperty;
    for (let s = 0, r = n.length; s !== r; ++s) n[s] = e[t++];
    this.targetObject.needsUpdate = true;
  }
  _setValue_array_setMatrixWorldNeedsUpdate(e, t) {
    let n = this.resolvedProperty;
    for (let s = 0, r = n.length; s !== r; ++s) n[s] = e[t++];
    this.targetObject.matrixWorldNeedsUpdate = true;
  }
  _setValue_arrayElement(e, t) {
    this.resolvedProperty[this.propertyIndex] = e[t];
  }
  _setValue_arrayElement_setNeedsUpdate(e, t) {
    this.resolvedProperty[this.propertyIndex] = e[t], this.targetObject.needsUpdate = true;
  }
  _setValue_arrayElement_setMatrixWorldNeedsUpdate(e, t) {
    this.resolvedProperty[this.propertyIndex] = e[t], this.targetObject.matrixWorldNeedsUpdate = true;
  }
  _setValue_fromArray(e, t) {
    this.resolvedProperty.fromArray(e, t);
  }
  _setValue_fromArray_setNeedsUpdate(e, t) {
    this.resolvedProperty.fromArray(e, t), this.targetObject.needsUpdate = true;
  }
  _setValue_fromArray_setMatrixWorldNeedsUpdate(e, t) {
    this.resolvedProperty.fromArray(e, t), this.targetObject.matrixWorldNeedsUpdate = true;
  }
  _getValue_unbound(e, t) {
    this.bind(), this.getValue(e, t);
  }
  _setValue_unbound(e, t) {
    this.bind(), this.setValue(e, t);
  }
  bind() {
    let e = this.node, t = this.parsedPath, n = t.objectName, s = t.propertyName, r = t.propertyIndex;
    if (e || (e = i11.findNode(this.rootNode, t.nodeName), this.node = e), this.getValue = this._getValue_unavailable, this.setValue = this._setValue_unavailable, !e) {
      Te("PropertyBinding: No target node found for track: " + this.path + ".");
      return;
    }
    if (n) {
      let c = t.objectIndex;
      switch (n) {
        case "materials":
          if (!e.material) {
            Le("PropertyBinding: Can not bind to material as node does not have a material.", this);
            return;
          }
          if (!e.material.materials) {
            Le("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.", this);
            return;
          }
          e = e.material.materials;
          break;
        case "bones":
          if (!e.skeleton) {
            Le("PropertyBinding: Can not bind to bones as node does not have a skeleton.", this);
            return;
          }
          e = e.skeleton.bones;
          for (let h = 0; h < e.length; h++) if (e[h].name === c) {
            c = h;
            break;
          }
          break;
        case "map":
          if ("map" in e) {
            e = e.map;
            break;
          }
          if (!e.material) {
            Le("PropertyBinding: Can not bind to material as node does not have a material.", this);
            return;
          }
          if (!e.material.map) {
            Le("PropertyBinding: Can not bind to material.map as node.material does not have a map.", this);
            return;
          }
          e = e.material.map;
          break;
        default:
          if (e[n] === void 0) {
            Le("PropertyBinding: Can not bind to objectName of node undefined.", this);
            return;
          }
          e = e[n];
      }
      if (c !== void 0) {
        if (e[c] === void 0) {
          Le("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.", this, e);
          return;
        }
        e = e[c];
      }
    }
    let a = e[s];
    if (a === void 0) {
      let c = t.nodeName;
      Le("PropertyBinding: Trying to update property for track: " + c + "." + s + " but it wasn't found.", e);
      return;
    }
    let o = this.Versioning.None;
    this.targetObject = e, e.isMaterial === true ? o = this.Versioning.NeedsUpdate : e.isObject3D === true && (o = this.Versioning.MatrixWorldNeedsUpdate);
    let l = this.BindingType.Direct;
    if (r !== void 0) {
      if (s === "morphTargetInfluences") {
        if (!e.geometry) {
          Le("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.", this);
          return;
        }
        if (!e.geometry.morphAttributes) {
          Le("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.", this);
          return;
        }
        e.morphTargetDictionary[r] !== void 0 && (r = e.morphTargetDictionary[r]);
      }
      l = this.BindingType.ArrayElement, this.resolvedProperty = a, this.propertyIndex = r;
    } else a.fromArray !== void 0 && a.toArray !== void 0 ? (l = this.BindingType.HasFromToArray, this.resolvedProperty = a) : Array.isArray(a) ? (l = this.BindingType.EntireArray, this.resolvedProperty = a) : this.propertyName = s;
    this.getValue = this.GetterByBindingType[l], this.setValue = this.SetterByBindingTypeAndVersioning[l][o];
  }
  unbind() {
    this.node = null, this.getValue = this._getValue_unbound, this.setValue = this._setValue_unbound;
  }
};
nt.Composite = Zl;
nt.prototype.BindingType = { Direct: 0, EntireArray: 1, ArrayElement: 2, HasFromToArray: 3 };
nt.prototype.Versioning = { None: 0, NeedsUpdate: 1, MatrixWorldNeedsUpdate: 2 };
nt.prototype.GetterByBindingType = [nt.prototype._getValue_direct, nt.prototype._getValue_array, nt.prototype._getValue_arrayElement, nt.prototype._getValue_toArray];
nt.prototype.SetterByBindingTypeAndVersioning = [[nt.prototype._setValue_direct, nt.prototype._setValue_direct_setNeedsUpdate, nt.prototype._setValue_direct_setMatrixWorldNeedsUpdate], [nt.prototype._setValue_array, nt.prototype._setValue_array_setNeedsUpdate, nt.prototype._setValue_array_setMatrixWorldNeedsUpdate], [nt.prototype._setValue_arrayElement, nt.prototype._setValue_arrayElement_setNeedsUpdate, nt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate], [nt.prototype._setValue_fromArray, nt.prototype._setValue_fromArray_setNeedsUpdate, nt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];
var so = class {
  constructor(e, t, n = null, s = t.blendMode) {
    this._mixer = e, this._clip = t, this._localRoot = n, this.blendMode = s;
    let r = t.tracks, a = r.length, o = new Array(a), l = { endingStart: Fi, endingEnd: Fi };
    for (let c = 0; c !== a; ++c) {
      let h = r[c].createInterpolant(null);
      o[c] = h, h.settings = l;
    }
    this._interpolantSettings = l, this._interpolants = o, this._propertyBindings = new Array(a), this._cacheIndex = null, this._byClipCacheIndex = null, this._timeScaleInterpolant = null, this._restoreTimeScale = null, this._weightInterpolant = null, this.loop = Yo, this._loopCount = -1, this._startTime = null, this.time = 0, this.timeScale = 1, this._effectiveTimeScale = 1, this.weight = 1, this._effectiveWeight = 1, this.repetitions = 1 / 0, this.paused = false, this.enabled = true, this.clampWhenFinished = false, this.zeroSlopeAtStart = true, this.zeroSlopeAtEnd = true;
  }
  play() {
    return this._mixer._activateAction(this), this;
  }
  stop() {
    return this._mixer._deactivateAction(this), this.reset();
  }
  reset() {
    return this.paused = false, this.enabled = true, this.time = 0, this._loopCount = -1, this._startTime = null, this.stopFading().stopWarping();
  }
  isRunning() {
    return this.enabled && !this.paused && this.timeScale !== 0 && this._startTime === null && this._mixer._isActiveAction(this);
  }
  isScheduled() {
    return this._mixer._isActiveAction(this);
  }
  startAt(e) {
    return this._startTime = e, this;
  }
  setLoop(e, t) {
    return this.loop = e, this.repetitions = t, this;
  }
  setEffectiveWeight(e) {
    return this.weight = e, this._effectiveWeight = this.enabled ? e : 0, this.stopFading();
  }
  getEffectiveWeight() {
    return this._effectiveWeight;
  }
  fadeIn(e) {
    return this._scheduleFading(e, 0, 1);
  }
  fadeOut(e) {
    return this._scheduleFading(e, 1, 0);
  }
  crossFadeFrom(e, t, n = false) {
    if (e.fadeOut(t), this.fadeIn(t), n === true) {
      let s = this._clip.duration, r = e._clip.duration, a = r / s, o = s / r;
      e._restoreTimeScale = e.timeScale, this._restoreTimeScale = this.timeScale, e.warp(1, a, t), this.warp(o, 1, t);
    }
    return this;
  }
  crossFadeTo(e, t, n = false) {
    return e.crossFadeFrom(this, t, n);
  }
  stopFading() {
    let e = this._weightInterpolant;
    return e !== null && (this._weightInterpolant = null, this._mixer._takeBackControlInterpolant(e)), this;
  }
  setEffectiveTimeScale(e) {
    return this.timeScale = e, this._effectiveTimeScale = this.paused ? 0 : e, this.stopWarping();
  }
  getEffectiveTimeScale() {
    return this._effectiveTimeScale;
  }
  setDuration(e) {
    return this.timeScale = this._clip.duration / e, this.stopWarping();
  }
  syncWith(e) {
    return this.time = e.time, this.timeScale = e.timeScale, this.stopWarping();
  }
  halt(e) {
    return this.warp(this._effectiveTimeScale, 0, e);
  }
  warp(e, t, n) {
    let s = this._mixer, r = s.time, a = this.timeScale, o = this._timeScaleInterpolant;
    o === null && (o = s._lendControlInterpolant(), this._timeScaleInterpolant = o);
    let l = o.parameterPositions, c = o.sampleValues;
    return l[0] = r, l[1] = r + n, c[0] = e / a, c[1] = t / a, this;
  }
  stopWarping() {
    let e = this._timeScaleInterpolant;
    return e !== null && (this._timeScaleInterpolant = null, this._mixer._takeBackControlInterpolant(e)), this._restoreTimeScale = null, this;
  }
  getMixer() {
    return this._mixer;
  }
  getClip() {
    return this._clip;
  }
  getRoot() {
    return this._localRoot || this._mixer._root;
  }
  _update(e, t, n, s) {
    if (!this.enabled) {
      this._updateWeight(e);
      return;
    }
    let r = this._startTime;
    if (r !== null) {
      let l = (e - r) * n;
      l < 0 || n === 0 ? t = 0 : (this._startTime = null, t = n * l);
    }
    t *= this._updateTimeScale(e);
    let a = this._updateTime(t), o = this._updateWeight(e);
    if (o > 0) {
      let l = this._interpolants, c = this._propertyBindings;
      switch (this.blendMode) {
        case ed:
          for (let h = 0, u = l.length; h !== u; ++h) l[h].evaluate(a), c[h].accumulateAdditive(o);
          break;
        case Ko:
        default:
          for (let h = 0, u = l.length; h !== u; ++h) l[h].evaluate(a), c[h].accumulate(s, o);
      }
    }
  }
  _updateWeight(e) {
    let t = 0;
    if (this.enabled) {
      t = this.weight;
      let n = this._weightInterpolant;
      if (n !== null) {
        let s = n.evaluate(e)[0];
        t *= s, e > n.parameterPositions[1] && (this.stopFading(), s === 0 && (this.enabled = false));
      }
    }
    return this._effectiveWeight = t, t;
  }
  _updateTimeScale(e) {
    let t = 0;
    if (!this.paused) {
      t = this.timeScale;
      let n = this._timeScaleInterpolant;
      if (n !== null) {
        let s = n.evaluate(e)[0];
        t *= s, e > n.parameterPositions[1] && (t === 0 ? this.paused = true : (this._restoreTimeScale !== null && (t = this._restoreTimeScale), this.timeScale = t), this.stopWarping());
      }
    }
    return this._effectiveTimeScale = t, t;
  }
  _updateTime(e) {
    let t = this._clip.duration, n = this.loop, s = this.time + e, r = this._loopCount, a = n === Qu;
    if (e === 0) return r === -1 ? s : a && (r & 1) === 1 ? t - s : s;
    if (n === qo) {
      r === -1 && (this._loopCount = 0, this._setEndings(true, true, false));
      e: {
        if (s >= t) s = t;
        else if (s < 0) s = 0;
        else {
          this.time = s;
          break e;
        }
        this.clampWhenFinished ? this.paused = true : this.enabled = false, this.time = s, this._mixer.dispatchEvent({ type: "finished", action: this, direction: e < 0 ? -1 : 1 });
      }
    } else {
      if (r === -1 && (e >= 0 ? (r = 0, this._setEndings(true, this.repetitions === 0, a)) : this._setEndings(this.repetitions === 0, true, a)), s >= t || s < 0) {
        let o = Math.floor(s / t);
        s -= t * o, r += Math.abs(o);
        let l = this.repetitions - r;
        if (l <= 0) this.clampWhenFinished ? this.paused = true : this.enabled = false, s = e > 0 ? t : 0, this.time = s, this._mixer.dispatchEvent({ type: "finished", action: this, direction: e > 0 ? 1 : -1 });
        else {
          if (l === 1) {
            let c = e < 0;
            this._setEndings(c, !c, a);
          } else this._setEndings(false, false, a);
          this._loopCount = r, this.time = s, this._mixer.dispatchEvent({ type: "loop", action: this, loopDelta: o });
        }
      } else this._loopCount = r, this.time = s;
      if (a && (r & 1) === 1) return t - s;
    }
    return s;
  }
  _setEndings(e, t, n) {
    let s = this._interpolantSettings;
    n ? (s.endingStart = Oi, s.endingEnd = Oi) : (e ? s.endingStart = this.zeroSlopeAtStart ? Oi : Fi : s.endingStart = pr, t ? s.endingEnd = this.zeroSlopeAtEnd ? Oi : Fi : s.endingEnd = pr);
  }
  _scheduleFading(e, t, n) {
    let s = this._mixer, r = s.time, a = this._weightInterpolant;
    a === null && (a = s._lendControlInterpolant(), this._weightInterpolant = a);
    let o = a.parameterPositions, l = a.sampleValues;
    return o[0] = r, l[0] = t, o[1] = r + e, l[1] = n, this;
  }
}, Hp = new Float32Array(1), zs = class extends Tn {
  constructor(e) {
    super(), this._root = e, this._initMemoryManager(), this._accuIndex = 0, this.time = 0, this.timeScale = 1, typeof __THREE_DEVTOOLS__ < "u" && __THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe", { detail: this }));
  }
  _bindAction(e, t) {
    let n = e._localRoot || this._root, s = e._clip.tracks, r = s.length, a = e._propertyBindings, o = e._interpolants, l = n.uuid, c = this._bindingsByRootAndName, h = c[l];
    h === void 0 && (h = {}, c[l] = h);
    for (let u = 0; u !== r; ++u) {
      let d = s[u], f = d.name, g = h[f];
      if (g !== void 0) ++g.referenceCount, a[u] = g;
      else {
        if (g = a[u], g !== void 0) {
          g._cacheIndex === null && (++g.referenceCount, this._addInactiveBinding(g, l, f));
          continue;
        }
        let y = t && t._propertyBindings[u].binding.parsedPath;
        g = new io(nt.create(n, f, y), d.ValueTypeName, d.getValueSize()), ++g.referenceCount, this._addInactiveBinding(g, l, f), a[u] = g;
      }
      o[u].resultBuffer = g.buffer;
    }
  }
  _activateAction(e) {
    if (!this._isActiveAction(e)) {
      if (e._cacheIndex === null) {
        let n = (e._localRoot || this._root).uuid, s = e._clip.uuid, r = this._actionsByClip[s];
        this._bindAction(e, r && r.knownActions[0]), this._addInactiveAction(e, s, n);
      }
      let t = e._propertyBindings;
      for (let n = 0, s = t.length; n !== s; ++n) {
        let r = t[n];
        r.useCount++ === 0 && (this._lendBinding(r), r.saveOriginalState());
      }
      this._lendAction(e);
    }
  }
  _deactivateAction(e) {
    if (this._isActiveAction(e)) {
      let t = e._propertyBindings;
      for (let n = 0, s = t.length; n !== s; ++n) {
        let r = t[n];
        --r.useCount === 0 && (r.restoreOriginalState(), this._takeBackBinding(r));
      }
      this._takeBackAction(e);
    }
  }
  _initMemoryManager() {
    this._actions = [], this._nActiveActions = 0, this._actionsByClip = {}, this._bindings = [], this._nActiveBindings = 0, this._bindingsByRootAndName = {}, this._controlInterpolants = [], this._nActiveControlInterpolants = 0;
    let e = this;
    this.stats = { actions: { get total() {
      return e._actions.length;
    }, get inUse() {
      return e._nActiveActions;
    } }, bindings: { get total() {
      return e._bindings.length;
    }, get inUse() {
      return e._nActiveBindings;
    } }, controlInterpolants: { get total() {
      return e._controlInterpolants.length;
    }, get inUse() {
      return e._nActiveControlInterpolants;
    } } };
  }
  _isActiveAction(e) {
    let t = e._cacheIndex;
    return t !== null && t < this._nActiveActions;
  }
  _addInactiveAction(e, t, n) {
    let s = this._actions, r = this._actionsByClip, a = r[t];
    if (a === void 0) a = { knownActions: [e], actionByRoot: {} }, e._byClipCacheIndex = 0, r[t] = a;
    else {
      let o = a.knownActions;
      e._byClipCacheIndex = o.length, o.push(e);
    }
    e._cacheIndex = s.length, s.push(e), a.actionByRoot[n] = e;
  }
  _removeInactiveAction(e) {
    let t = this._actions, n = t[t.length - 1], s = e._cacheIndex;
    n._cacheIndex = s, t[s] = n, t.pop(), e._cacheIndex = null;
    let r = e._clip.uuid, a = this._actionsByClip, o = a[r], l = o.knownActions, c = l[l.length - 1], h = e._byClipCacheIndex;
    c._byClipCacheIndex = h, l[h] = c, l.pop(), e._byClipCacheIndex = null;
    let u = o.actionByRoot, d = (e._localRoot || this._root).uuid;
    delete u[d], l.length === 0 && delete a[r], this._removeInactiveBindingsForAction(e);
  }
  _removeInactiveBindingsForAction(e) {
    let t = e._propertyBindings;
    for (let n = 0, s = t.length; n !== s; ++n) {
      let r = t[n];
      --r.referenceCount === 0 && this._removeInactiveBinding(r);
    }
  }
  _lendAction(e) {
    let t = this._actions, n = e._cacheIndex, s = this._nActiveActions++, r = t[s];
    e._cacheIndex = s, t[s] = e, r._cacheIndex = n, t[n] = r;
  }
  _takeBackAction(e) {
    let t = this._actions, n = e._cacheIndex, s = --this._nActiveActions, r = t[s];
    e._cacheIndex = s, t[s] = e, r._cacheIndex = n, t[n] = r;
  }
  _addInactiveBinding(e, t, n) {
    let s = this._bindingsByRootAndName, r = this._bindings, a = s[t];
    a === void 0 && (a = {}, s[t] = a), a[n] = e, e._cacheIndex = r.length, r.push(e);
  }
  _removeInactiveBinding(e) {
    let t = this._bindings, n = e.binding, s = n.rootNode.uuid, r = n.path, a = this._bindingsByRootAndName, o = a[s], l = t[t.length - 1], c = e._cacheIndex;
    l._cacheIndex = c, t[c] = l, t.pop(), delete o[r], Object.keys(o).length === 0 && delete a[s];
  }
  _lendBinding(e) {
    let t = this._bindings, n = e._cacheIndex, s = this._nActiveBindings++, r = t[s];
    e._cacheIndex = s, t[s] = e, r._cacheIndex = n, t[n] = r;
  }
  _takeBackBinding(e) {
    let t = this._bindings, n = e._cacheIndex, s = --this._nActiveBindings, r = t[s];
    e._cacheIndex = s, t[s] = e, r._cacheIndex = n, t[n] = r;
  }
  _lendControlInterpolant() {
    let e = this._controlInterpolants, t = this._nActiveControlInterpolants++, n = e[t];
    return n === void 0 && (n = new Pr(new Float32Array(2), new Float32Array(2), 1, Hp), n.__cacheIndex = t, e[t] = n), n;
  }
  _takeBackControlInterpolant(e) {
    let t = this._controlInterpolants, n = e.__cacheIndex, s = --this._nActiveControlInterpolants, r = t[s];
    e.__cacheIndex = s, t[s] = e, r.__cacheIndex = n, t[n] = r;
  }
  clipAction(e, t, n) {
    let s = t || this._root, r = s.uuid, a = typeof e == "string" ? Ki.findByName(s, e) : e, o = a !== null ? a.uuid : e, l = this._actionsByClip[o], c = null;
    if (n === void 0 && (a !== null ? n = a.blendMode : n = Ko), l !== void 0) {
      let u = l.actionByRoot[r];
      if (u !== void 0 && u.blendMode === n) return u;
      c = l.knownActions[0], a === null && (a = c._clip);
    }
    if (a === null) return null;
    let h = new so(this, a, t, n);
    return this._bindAction(h, c), this._addInactiveAction(h, o, r), h;
  }
  existingAction(e, t) {
    let n = t || this._root, s = n.uuid, r = typeof e == "string" ? Ki.findByName(n, e) : e, a = r ? r.uuid : e, o = this._actionsByClip[a];
    return o !== void 0 && o.actionByRoot[s] || null;
  }
  stopAllAction() {
    let e = this._actions, t = this._nActiveActions;
    for (let n = t - 1; n >= 0; --n) e[n].stop();
    return this;
  }
  update(e) {
    e *= this.timeScale;
    let t = this._actions, n = this._nActiveActions, s = this.time += e, r = Math.sign(e), a = this._accuIndex ^= 1;
    for (let c = 0; c !== n; ++c) t[c]._update(s, e, r, a);
    let o = this._bindings, l = this._nActiveBindings;
    for (let c = 0; c !== l; ++c) o[c].apply(a);
    return this;
  }
  setTime(e) {
    this.time = 0;
    for (let t = 0; t < this._actions.length; t++) this._actions[t].time = 0;
    return this.update(e);
  }
  getRoot() {
    return this._root;
  }
  uncacheClip(e) {
    let t = this._actions, n = e.uuid, s = this._actionsByClip, r = s[n];
    if (r !== void 0) {
      let a = r.knownActions;
      for (let o = 0, l = a.length; o !== l; ++o) {
        let c = a[o];
        this._deactivateAction(c);
        let h = c._cacheIndex, u = t[t.length - 1];
        c._cacheIndex = null, c._byClipCacheIndex = null, u._cacheIndex = h, t[h] = u, t.pop(), this._removeInactiveBindingsForAction(c);
      }
      delete s[n];
    }
  }
  uncacheRoot(e) {
    let t = e.uuid, n = this._actionsByClip;
    for (let a in n) {
      let o = n[a].actionByRoot, l = o[t];
      l !== void 0 && (this._deactivateAction(l), this._removeInactiveAction(l));
    }
    let s = this._bindingsByRootAndName, r = s[t];
    if (r !== void 0) for (let a in r) {
      let o = r[a];
      o.restoreOriginalState(), this._removeInactiveBinding(o);
    }
  }
  uncacheAction(e, t) {
    let n = this.existingAction(e, t);
    n !== null && (this._deactivateAction(n), this._removeInactiveAction(n));
  }
};
var Br = class {
  constructor(e = true) {
    this.autoStart = e, this.startTime = 0, this.oldTime = 0, this.elapsedTime = 0, this.running = false, Te("Clock: This module has been deprecated. Please use THREE.Timer instead.");
  }
  start() {
    this.startTime = performance.now(), this.oldTime = this.startTime, this.elapsedTime = 0, this.running = true;
  }
  stop() {
    this.getElapsedTime(), this.running = false, this.autoStart = false;
  }
  getElapsedTime() {
    return this.getDelta(), this.elapsedTime;
  }
  getDelta() {
    let e = 0;
    if (this.autoStart && !this.running) return this.start(), 0;
    if (this.running) {
      let t = performance.now();
      e = (t - this.oldTime) / 1e3, this.oldTime = t, this.elapsedTime += e;
    }
    return e;
  }
};
var Jl = (_f2 = class {
  constructor(e, t, n, s) {
    this.elements = [1, 0, 0, 1], e !== void 0 && this.set(e, t, n, s);
  }
  identity() {
    return this.set(1, 0, 0, 1), this;
  }
  fromArray(e, t = 0) {
    for (let n = 0; n < 4; n++) this.elements[n] = e[n + t];
    return this;
  }
  set(e, t, n, s) {
    let r = this.elements;
    return r[0] = e, r[2] = t, r[1] = n, r[3] = s, this;
  }
}, _f2.prototype.isMatrix2 = true, _f2);
function Ic(i13, e, t, n) {
  let s = Gp(n);
  switch (t) {
    case mc:
      return i13 * e;
    case uo:
      return i13 * e / s.components * s.byteLength;
    case fo:
      return i13 * e / s.components * s.byteLength;
    case Ti:
      return i13 * e * 2 / s.components * s.byteLength;
    case po:
      return i13 * e * 2 / s.components * s.byteLength;
    case gc:
      return i13 * e * 3 / s.components * s.byteLength;
    case mn:
      return i13 * e * 4 / s.components * s.byteLength;
    case mo:
      return i13 * e * 4 / s.components * s.byteLength;
    case zr:
    case Hr:
      return Math.floor((i13 + 3) / 4) * Math.floor((e + 3) / 4) * 8;
    case Gr:
    case Vr:
      return Math.floor((i13 + 3) / 4) * Math.floor((e + 3) / 4) * 16;
    case _o:
    case vo:
      return Math.max(i13, 16) * Math.max(e, 8) / 4;
    case go:
    case xo:
      return Math.max(i13, 8) * Math.max(e, 8) / 2;
    case yo:
    case Mo:
    case bo:
    case To:
      return Math.floor((i13 + 3) / 4) * Math.floor((e + 3) / 4) * 8;
    case So:
    case Wr:
    case Ao:
      return Math.floor((i13 + 3) / 4) * Math.floor((e + 3) / 4) * 16;
    case Eo:
      return Math.floor((i13 + 3) / 4) * Math.floor((e + 3) / 4) * 16;
    case wo:
      return Math.floor((i13 + 4) / 5) * Math.floor((e + 3) / 4) * 16;
    case Ro:
      return Math.floor((i13 + 4) / 5) * Math.floor((e + 4) / 5) * 16;
    case Co:
      return Math.floor((i13 + 5) / 6) * Math.floor((e + 4) / 5) * 16;
    case Io:
      return Math.floor((i13 + 5) / 6) * Math.floor((e + 5) / 6) * 16;
    case Po:
      return Math.floor((i13 + 7) / 8) * Math.floor((e + 4) / 5) * 16;
    case Lo:
      return Math.floor((i13 + 7) / 8) * Math.floor((e + 5) / 6) * 16;
    case No:
      return Math.floor((i13 + 7) / 8) * Math.floor((e + 7) / 8) * 16;
    case Do:
      return Math.floor((i13 + 9) / 10) * Math.floor((e + 4) / 5) * 16;
    case Uo:
      return Math.floor((i13 + 9) / 10) * Math.floor((e + 5) / 6) * 16;
    case Fo:
      return Math.floor((i13 + 9) / 10) * Math.floor((e + 7) / 8) * 16;
    case Oo:
      return Math.floor((i13 + 9) / 10) * Math.floor((e + 9) / 10) * 16;
    case Bo:
      return Math.floor((i13 + 11) / 12) * Math.floor((e + 9) / 10) * 16;
    case ko:
      return Math.floor((i13 + 11) / 12) * Math.floor((e + 11) / 12) * 16;
    case zo:
    case Ho:
    case Go:
      return Math.ceil(i13 / 4) * Math.ceil(e / 4) * 16;
    case Vo:
    case Wo:
      return Math.ceil(i13 / 4) * Math.ceil(e / 4) * 8;
    case Xr:
    case Xo:
      return Math.ceil(i13 / 4) * Math.ceil(e / 4) * 16;
  }
  throw new Error(`Unable to determine texture byte length for ${t} format.`);
}
function Gp(i13) {
  switch (i13) {
    case Qt:
    case uc:
      return { byteLength: 1, components: 1 };
    case Xs:
    case dc:
    case En:
      return { byteLength: 2, components: 1 };
    case co:
    case ho:
      return { byteLength: 2, components: 4 };
    case An:
    case lo:
    case an:
      return { byteLength: 4, components: 1 };
    case fc:
    case pc:
      return { byteLength: 4, components: 3 };
  }
  throw new Error(`THREE.TextureUtils: Unknown texture type ${i13}.`);
}
typeof __THREE_DEVTOOLS__ < "u" && __THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register", { detail: { revision: "187" } }));
typeof window < "u" && (window.__THREE__ ? Te("WARNING: Multiple instances of Three.js being imported.") : window.__THREE__ = "187");
function kd() {
  let i13 = null, e = false, t = null, n = null;
  function s(r, a) {
    n = i13.requestAnimationFrame(s), t(r, a);
  }
  return { start: function() {
    e !== true && t !== null && i13 !== null && (n = i13.requestAnimationFrame(s), e = true);
  }, stop: function() {
    i13 !== null && i13.cancelAnimationFrame(n), e = false;
  }, setAnimationLoop: function(r) {
    t = r;
  }, setContext: function(r) {
    i13 = r;
  } };
}
function Wp(i13) {
  let e = /* @__PURE__ */ new WeakMap();
  function t(o, l) {
    let c = o.array, h = o.usage, u = c.byteLength, d = i13.createBuffer();
    i13.bindBuffer(l, d), i13.bufferData(l, c, h), o.onUploadCallback();
    let f;
    if (c instanceof Float32Array) f = i13.FLOAT;
    else if (typeof Float16Array < "u" && c instanceof Float16Array) f = i13.HALF_FLOAT;
    else if (c instanceof Uint16Array) o.isFloat16BufferAttribute ? f = i13.HALF_FLOAT : f = i13.UNSIGNED_SHORT;
    else if (c instanceof Int16Array) f = i13.SHORT;
    else if (c instanceof Uint32Array) f = i13.UNSIGNED_INT;
    else if (c instanceof Int32Array) f = i13.INT;
    else if (c instanceof Int8Array) f = i13.BYTE;
    else if (c instanceof Uint8Array) f = i13.UNSIGNED_BYTE;
    else if (c instanceof Uint8ClampedArray) f = i13.UNSIGNED_BYTE;
    else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: " + c);
    return { buffer: d, type: f, bytesPerElement: c.BYTES_PER_ELEMENT, version: o.version, size: u };
  }
  function n(o, l, c) {
    let h = l.array, u = l.updateRanges;
    if (i13.bindBuffer(c, o), u.length === 0) i13.bufferSubData(c, 0, h);
    else {
      u.sort((f, g) => f.start - g.start);
      let d = 0;
      for (let f = 1; f < u.length; f++) {
        let g = u[d], y = u[f];
        y.start <= g.start + g.count + 1 ? g.count = Math.max(g.count, y.start + y.count - g.start) : (++d, u[d] = y);
      }
      u.length = d + 1;
      for (let f = 0, g = u.length; f < g; f++) {
        let y = u[f];
        i13.bufferSubData(c, y.start * h.BYTES_PER_ELEMENT, h, y.start, y.count);
      }
      l.clearUpdateRanges();
    }
    l.onUploadCallback();
  }
  function s(o) {
    return o.isInterleavedBufferAttribute && (o = o.data), e.get(o);
  }
  function r(o) {
    o.isInterleavedBufferAttribute && (o = o.data);
    let l = e.get(o);
    l && (i13.deleteBuffer(l.buffer), e.delete(o));
  }
  function a(o, l) {
    if (o.isInterleavedBufferAttribute && (o = o.data), o.isGLBufferAttribute) {
      let h = e.get(o);
      (!h || h.version < o.version) && e.set(o, { buffer: o.buffer, type: o.type, bytesPerElement: o.elementSize, version: o.version });
      return;
    }
    let c = e.get(o);
    if (c === void 0) e.set(o, t(o, l));
    else if (c.version < o.version) {
      if (c.size !== o.array.byteLength) throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");
      n(c.buffer, o, l), c.version = o.version;
    }
  }
  return { get: s, remove: r, update: a };
}
var Xp = `#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`, qp = `#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`, Yp = `#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`, Kp = `#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`, Zp = `#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`, Jp = `#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`, $p = `#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`, jp = `#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`, Qp = `#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`, em = `#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`, tm = `vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`, nm = `vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`, im = `float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`, sm = `#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`, rm = `#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`, am = `#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`, om = `#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`, lm = `#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`, cm = `#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`, hm = `#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`, um = `#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`, dm = `#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`, fm = `#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`, pm = `#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`, mm = `vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
#endif`, gm = `#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`, _m = `#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`, xm = `#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`, vm = `#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`, ym = "gl_FragColor = linearToOutputTexel( gl_FragColor );", Mm = `vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`, Sm = `#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`, bm = `#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`, Tm = `#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`, Am = `#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`, Em = `#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`, wm = `#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`, Rm = `#ifdef USE_FOG
	varying float vFogDepth;
#endif`, Cm = `#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`, Im = `#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`, Pm = `#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`, Lm = `#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`, Nm = `LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`, Dm = `varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`, Um = `uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif
#include <lightprobes_pars_fragment>`, Fm = `#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					vec3 bentNormal = cross( bitangent, viewDir );
					bentNormal = normalize( cross( bentNormal, bitangent ) );
					bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
					return getIBLRetroRadiance( viewDir, bentNormal, roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`, Om = `ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`, Bm = `varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`, km = `BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`, zm = `varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`, Hm = `PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`, Gm = `uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		return 0.5 / max( gv + gl, EPSILON );
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = max( material.clearcoatRoughness, 0.045 );
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = texture2D( ltc_1, uvClearcoat );
			vec4 t2Clearcoat = texture2D( ltc_2, uvClearcoat );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
 
 		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness ) * RECIPROCAL_PI;
 	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuse = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness ) * ( 1.0 - totalScatteringDielectric );
	#else
		vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
	#endif
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	vec3 indirectSpecular = radiance * singleScattering;
	indirectSpecular += multiScattering * cosineWeightedIrradiance;
	vec3 indirectDiffuse = diffuse * cosineWeightedIrradiance;
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
		indirectDiffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
	reflectedLight.indirectDiffuse += indirectDiffuse;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`, Vm = `
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = texture2D( dfgLUT, vec2( material.roughness, dotNVms ) ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`, Wm = `#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			iblIrradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`, Xm = `#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`, qm = `#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5;
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = texture( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ) );
	vec4 s1 = texture( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ) );
	vec4 s2 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s3 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s4 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s5 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s6 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ) );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`, Ym = `#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`, Km = `#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`, Zm = `#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`, Jm = `#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`, $m = `#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`, jm = `#ifdef USE_MAP
	uniform sampler2D map;
#endif`, Qm = `#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`, eg = `#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`, tg = `float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`, ng = `#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`, ig = `#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`, sg = `#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`, rg = `#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`, ag = `#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`, og = `#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`, lg = `float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#ifdef DOUBLE_SIDED
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`, cg = `#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`, hg = `#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`, ug = `#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`, dg = `#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`, fg = `#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`, pg = `#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`, mg = `#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`, gg = `#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`, _g = `#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`, xg = `#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`, vg = `vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`, yg = `#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`, Mg = `vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`, Sg = `#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`, bg = `#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`, Tg = `float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`, Ag = `#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`, Eg = `#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = texture2D( shadowMap, shadowCoord.xy ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = texture2D( shadowMap, shadowCoord.xy ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureCube( shadowMap, bd3D ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`, wg = `#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`, Rg = `#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`, Cg = `float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`, Ig = `#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`, Pg = `#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`, Lg = `#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`, Ng = `#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`, Dg = `float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`, Ug = `#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`, Fg = `#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`, Og = `#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`, Bg = `#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`, kg = `#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`, zg = `#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`, Hg = `#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`, Gg = `#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`, Vg = `#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`, Wg = `varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`, Xg = `uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`, qg = `varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`, Yg = `uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`, Kg = `varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`, Zg = `uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`, Jg = `#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`, $g = `#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`, jg = `#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`, Qg = `#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`, e0 = `varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`, t0 = `uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`, n0 = `uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`, i0 = `uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`, s0 = `#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`, r0 = `uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`, a0 = `#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`, o0 = `#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`, l0 = `#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`, c0 = `#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`, h0 = `#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`, u0 = `#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`, d0 = `#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`, f0 = `#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`, p0 = `#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`, m0 = `#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
 	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`, g0 = `#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`, _0 = `#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`, x0 = `uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`, v0 = `uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`, y0 = `#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`, M0 = `uniform vec3 color;
uniform float opacity;
#include <common>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`, S0 = `uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`, b0 = `uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`, Ge = { alphahash_fragment: Xp, alphahash_pars_fragment: qp, alphamap_fragment: Yp, alphamap_pars_fragment: Kp, alphatest_fragment: Zp, alphatest_pars_fragment: Jp, aomap_fragment: $p, aomap_pars_fragment: jp, batching_pars_vertex: Qp, batching_vertex: em, begin_vertex: tm, beginnormal_vertex: nm, bsdfs: im, iridescence_fragment: sm, bumpmap_pars_fragment: rm, clipping_planes_fragment: am, clipping_planes_pars_fragment: om, clipping_planes_pars_vertex: lm, clipping_planes_vertex: cm, color_fragment: hm, color_pars_fragment: um, color_pars_vertex: dm, color_vertex: fm, common: pm, defaultnormal_vertex: mm, displacementmap_pars_vertex: gm, displacementmap_vertex: _m, emissivemap_fragment: xm, emissivemap_pars_fragment: vm, colorspace_fragment: ym, colorspace_pars_fragment: Mm, envmap_fragment: Sm, envmap_common_pars_fragment: bm, envmap_pars_fragment: Tm, envmap_pars_vertex: Am, envmap_physical_pars_fragment: Fm, envmap_vertex: Em, fog_vertex: wm, fog_pars_vertex: Rm, fog_fragment: Cm, fog_pars_fragment: Im, gradientmap_pars_fragment: Pm, lightmap_pars_fragment: Lm, lights_lambert_fragment: Nm, lights_lambert_pars_fragment: Dm, lights_pars_begin: Um, lights_toon_fragment: Om, lights_toon_pars_fragment: Bm, lights_phong_fragment: km, lights_phong_pars_fragment: zm, lights_physical_fragment: Hm, lights_physical_pars_fragment: Gm, lights_fragment_begin: Vm, lights_fragment_maps: Wm, lights_fragment_end: Xm, lightprobes_pars_fragment: qm, logdepthbuf_fragment: Ym, logdepthbuf_pars_fragment: Km, logdepthbuf_pars_vertex: Zm, logdepthbuf_vertex: Jm, map_fragment: $m, map_pars_fragment: jm, map_particle_fragment: Qm, map_particle_pars_fragment: eg, metalnessmap_fragment: tg, metalnessmap_pars_fragment: ng, morphinstance_vertex: ig, morphcolor_vertex: sg, morphnormal_vertex: rg, morphtarget_pars_vertex: ag, morphtarget_vertex: og, normal_fragment_begin: lg, normal_fragment_maps: cg, normal_pars_fragment: hg, normal_pars_vertex: ug, normal_vertex: dg, normalmap_pars_fragment: fg, clearcoat_normal_fragment_begin: pg, clearcoat_normal_fragment_maps: mg, clearcoat_pars_fragment: gg, iridescence_pars_fragment: _g, opaque_fragment: xg, packing: vg, premultiplied_alpha_fragment: yg, project_vertex: Mg, dithering_fragment: Sg, dithering_pars_fragment: bg, roughnessmap_fragment: Tg, roughnessmap_pars_fragment: Ag, shadowmap_pars_fragment: Eg, shadowmap_pars_vertex: wg, shadowmap_vertex: Rg, shadowmask_pars_fragment: Cg, skinbase_vertex: Ig, skinning_pars_vertex: Pg, skinning_vertex: Lg, skinnormal_vertex: Ng, specularmap_fragment: Dg, specularmap_pars_fragment: Ug, tonemapping_fragment: Fg, tonemapping_pars_fragment: Og, transmission_fragment: Bg, transmission_pars_fragment: kg, uv_pars_fragment: zg, uv_pars_vertex: Hg, uv_vertex: Gg, worldpos_vertex: Vg, background_vert: Wg, background_frag: Xg, backgroundCube_vert: qg, backgroundCube_frag: Yg, cube_vert: Kg, cube_frag: Zg, depth_vert: Jg, depth_frag: $g, distance_vert: jg, distance_frag: Qg, equirect_vert: e0, equirect_frag: t0, linedashed_vert: n0, linedashed_frag: i0, meshbasic_vert: s0, meshbasic_frag: r0, meshlambert_vert: a0, meshlambert_frag: o0, meshmatcap_vert: l0, meshmatcap_frag: c0, meshnormal_vert: h0, meshnormal_frag: u0, meshphong_vert: d0, meshphong_frag: f0, meshphysical_vert: p0, meshphysical_frag: m0, meshtoon_vert: g0, meshtoon_frag: _0, points_vert: x0, points_frag: v0, shadow_vert: y0, shadow_frag: M0, sprite_vert: S0, sprite_frag: b0 }, pe = { common: { diffuse: { value: new we(16777215) }, opacity: { value: 1 }, map: { value: null }, mapTransform: { value: new Ue() }, alphaMap: { value: null }, alphaMapTransform: { value: new Ue() }, alphaTest: { value: 0 } }, specularmap: { specularMap: { value: null }, specularMapTransform: { value: new Ue() } }, envmap: { envMap: { value: null }, envMapRotation: { value: new Ue() }, reflectivity: { value: 1 }, ior: { value: 1.5 }, refractionRatio: { value: 0.98 }, dfgLUT: { value: null } }, aomap: { aoMap: { value: null }, aoMapIntensity: { value: 1 }, aoMapTransform: { value: new Ue() } }, lightmap: { lightMap: { value: null }, lightMapIntensity: { value: 1 }, lightMapTransform: { value: new Ue() } }, bumpmap: { bumpMap: { value: null }, bumpMapTransform: { value: new Ue() }, bumpScale: { value: 1 } }, normalmap: { normalMap: { value: null }, normalMapTransform: { value: new Ue() }, normalScale: { value: new De(1, 1) } }, displacementmap: { displacementMap: { value: null }, displacementMapTransform: { value: new Ue() }, displacementScale: { value: 1 }, displacementBias: { value: 0 } }, emissivemap: { emissiveMap: { value: null }, emissiveMapTransform: { value: new Ue() } }, metalnessmap: { metalnessMap: { value: null }, metalnessMapTransform: { value: new Ue() } }, roughnessmap: { roughnessMap: { value: null }, roughnessMapTransform: { value: new Ue() } }, gradientmap: { gradientMap: { value: null } }, fog: { fogDensity: { value: 25e-5 }, fogNear: { value: 1 }, fogFar: { value: 2e3 }, fogColor: { value: new we(16777215) } }, lights: { ambientLightColor: { value: [] }, lightProbe: { value: [] }, sunLights: { value: [], properties: { direction: {}, color: {} } }, sunLightShadows: { value: [], properties: { shadowIntensity: 1, shadowBias: {}, shadowNormalBias: {}, shadowRadius: {}, shadowMapSize: {} } }, sunShadowMatrix: { value: [] }, sunShadowCascade: { value: [] }, directionalLights: { value: [], properties: { direction: {}, color: {} } }, directionalLightShadows: { value: [], properties: { shadowIntensity: 1, shadowBias: {}, shadowNormalBias: {}, shadowRadius: {}, shadowMapSize: {} } }, directionalShadowMatrix: { value: [] }, spotLights: { value: [], properties: { color: {}, position: {}, direction: {}, distance: {}, coneCos: {}, penumbraCos: {}, decay: {} } }, spotLightShadows: { value: [], properties: { shadowIntensity: 1, shadowBias: {}, shadowNormalBias: {}, shadowRadius: {}, shadowMapSize: {} } }, spotLightMap: { value: [] }, spotLightMatrix: { value: [] }, pointLights: { value: [], properties: { color: {}, position: {}, decay: {}, distance: {} } }, pointLightShadows: { value: [], properties: { shadowIntensity: 1, shadowBias: {}, shadowNormalBias: {}, shadowRadius: {}, shadowMapSize: {}, shadowCameraNear: {}, shadowCameraFar: {} } }, pointShadowMatrix: { value: [] }, hemisphereLights: { value: [], properties: { direction: {}, skyColor: {}, groundColor: {} } }, rectAreaLights: { value: [], properties: { color: {}, position: {}, width: {}, height: {} } }, ltc_1: { value: null }, ltc_2: { value: null }, probesSH: { value: [] }, probesMin: { value: [] }, probesMax: { value: [] }, probesResolution: { value: [] } }, points: { diffuse: { value: new we(16777215) }, opacity: { value: 1 }, size: { value: 1 }, scale: { value: 1 }, map: { value: null }, alphaMap: { value: null }, alphaMapTransform: { value: new Ue() }, alphaTest: { value: 0 }, uvTransform: { value: new Ue() } }, sprite: { diffuse: { value: new we(16777215) }, opacity: { value: 1 }, center: { value: new De(0.5, 0.5) }, rotation: { value: 0 }, map: { value: null }, mapTransform: { value: new Ue() }, alphaMap: { value: null }, alphaMapTransform: { value: new Ue() }, alphaTest: { value: 0 } } }, zn = { basic: { uniforms: Gt([pe.common, pe.specularmap, pe.envmap, pe.aomap, pe.lightmap, pe.fog]), vertexShader: Ge.meshbasic_vert, fragmentShader: Ge.meshbasic_frag }, lambert: { uniforms: Gt([pe.common, pe.specularmap, pe.envmap, pe.aomap, pe.lightmap, pe.emissivemap, pe.bumpmap, pe.normalmap, pe.displacementmap, pe.fog, pe.lights, { emissive: { value: new we(0) }, envMapIntensity: { value: 1 } }]), vertexShader: Ge.meshlambert_vert, fragmentShader: Ge.meshlambert_frag }, phong: { uniforms: Gt([pe.common, pe.specularmap, pe.envmap, pe.aomap, pe.lightmap, pe.emissivemap, pe.bumpmap, pe.normalmap, pe.displacementmap, pe.fog, pe.lights, { emissive: { value: new we(0) }, specular: { value: new we(1118481) }, shininess: { value: 30 }, envMapIntensity: { value: 1 } }]), vertexShader: Ge.meshphong_vert, fragmentShader: Ge.meshphong_frag }, standard: { uniforms: Gt([pe.common, pe.envmap, pe.aomap, pe.lightmap, pe.emissivemap, pe.bumpmap, pe.normalmap, pe.displacementmap, pe.roughnessmap, pe.metalnessmap, pe.fog, pe.lights, { emissive: { value: new we(0) }, roughness: { value: 1 }, metalness: { value: 0 }, envMapIntensity: { value: 1 } }]), vertexShader: Ge.meshphysical_vert, fragmentShader: Ge.meshphysical_frag }, toon: { uniforms: Gt([pe.common, pe.aomap, pe.lightmap, pe.emissivemap, pe.bumpmap, pe.normalmap, pe.displacementmap, pe.gradientmap, pe.fog, pe.lights, { emissive: { value: new we(0) } }]), vertexShader: Ge.meshtoon_vert, fragmentShader: Ge.meshtoon_frag }, matcap: { uniforms: Gt([pe.common, pe.bumpmap, pe.normalmap, pe.displacementmap, pe.fog, { matcap: { value: null } }]), vertexShader: Ge.meshmatcap_vert, fragmentShader: Ge.meshmatcap_frag }, points: { uniforms: Gt([pe.points, pe.fog]), vertexShader: Ge.points_vert, fragmentShader: Ge.points_frag }, dashed: { uniforms: Gt([pe.common, pe.fog, { scale: { value: 1 }, dashSize: { value: 1 }, totalSize: { value: 2 } }]), vertexShader: Ge.linedashed_vert, fragmentShader: Ge.linedashed_frag }, depth: { uniforms: Gt([pe.common, pe.displacementmap]), vertexShader: Ge.depth_vert, fragmentShader: Ge.depth_frag }, normal: { uniforms: Gt([pe.common, pe.bumpmap, pe.normalmap, pe.displacementmap, { opacity: { value: 1 } }]), vertexShader: Ge.meshnormal_vert, fragmentShader: Ge.meshnormal_frag }, sprite: { uniforms: Gt([pe.sprite, pe.fog]), vertexShader: Ge.sprite_vert, fragmentShader: Ge.sprite_frag }, background: { uniforms: { uvTransform: { value: new Ue() }, t2D: { value: null }, backgroundIntensity: { value: 1 } }, vertexShader: Ge.background_vert, fragmentShader: Ge.background_frag }, backgroundCube: { uniforms: { envMap: { value: null }, backgroundBlurriness: { value: 0 }, backgroundIntensity: { value: 1 }, backgroundRotation: { value: new Ue() } }, vertexShader: Ge.backgroundCube_vert, fragmentShader: Ge.backgroundCube_frag }, cube: { uniforms: { tCube: { value: null }, tFlip: { value: -1 }, opacity: { value: 1 } }, vertexShader: Ge.cube_vert, fragmentShader: Ge.cube_frag }, equirect: { uniforms: { tEquirect: { value: null } }, vertexShader: Ge.equirect_vert, fragmentShader: Ge.equirect_frag }, distance: { uniforms: Gt([pe.common, pe.displacementmap, { referencePosition: { value: new N() }, nearDistance: { value: 1 }, farDistance: { value: 1e3 } }]), vertexShader: Ge.distance_vert, fragmentShader: Ge.distance_frag }, shadow: { uniforms: Gt([pe.lights, pe.fog, { color: { value: new we(0) }, opacity: { value: 1 } }]), vertexShader: Ge.shadow_vert, fragmentShader: Ge.shadow_frag } };
zn.physical = { uniforms: Gt([zn.standard.uniforms, { clearcoat: { value: 0 }, clearcoatMap: { value: null }, clearcoatMapTransform: { value: new Ue() }, clearcoatNormalMap: { value: null }, clearcoatNormalMapTransform: { value: new Ue() }, clearcoatNormalScale: { value: new De(1, 1) }, clearcoatRoughness: { value: 0 }, clearcoatRoughnessMap: { value: null }, clearcoatRoughnessMapTransform: { value: new Ue() }, diffuseRoughness: { value: 0 }, diffuseRoughnessMap: { value: null }, diffuseRoughnessMapTransform: { value: new Ue() }, dispersion: { value: 0 }, retroreflectivity: { value: 0 }, iridescence: { value: 0 }, iridescenceMap: { value: null }, iridescenceMapTransform: { value: new Ue() }, iridescenceIOR: { value: 1.3 }, iridescenceThicknessMinimum: { value: 100 }, iridescenceThicknessMaximum: { value: 400 }, iridescenceThicknessMap: { value: null }, iridescenceThicknessMapTransform: { value: new Ue() }, sheen: { value: 0 }, sheenColor: { value: new we(0) }, sheenColorMap: { value: null }, sheenColorMapTransform: { value: new Ue() }, sheenRoughness: { value: 1 }, sheenRoughnessMap: { value: null }, sheenRoughnessMapTransform: { value: new Ue() }, transmission: { value: 0 }, transmissionMap: { value: null }, transmissionMapTransform: { value: new Ue() }, transmissionSamplerSize: { value: new De() }, transmissionSamplerMap: { value: null }, thickness: { value: 0 }, thicknessMap: { value: null }, thicknessMapTransform: { value: new Ue() }, attenuationDistance: { value: 0 }, attenuationColor: { value: new we(0) }, specularColor: { value: new we(1, 1, 1) }, specularColorMap: { value: null }, specularColorMapTransform: { value: new Ue() }, specularIntensity: { value: 1 }, specularIntensityMap: { value: null }, specularIntensityMapTransform: { value: new Ue() }, anisotropyVector: { value: new De() }, anisotropyMap: { value: null }, anisotropyMapTransform: { value: new Ue() } }]), vertexShader: Ge.meshphysical_vert, fragmentShader: Ge.meshphysical_frag };
var jo = { r: 0, b: 0, g: 0 }, T0 = new Ne(), zd = new Ue();
zd.set(-1, 0, 0, 0, 1, 0, 0, 0, 1);
function A0(i13, e, t, n, s, r) {
  let a = new we(0), o = s === true ? 0 : 1, l, c, h = null, u = 0, d = null;
  function f(M) {
    let E = M.isScene === true ? M.background : null;
    if (E && E.isTexture) {
      let S = M.backgroundBlurriness > 0;
      E = e.get(E, S);
    }
    return E;
  }
  function g(M) {
    let E = false, S = f(M);
    S === null ? m(a, o) : S && S.isColor && (m(S, 1), E = true);
    let w = i13.xr.getEnvironmentBlendMode();
    w === "additive" ? t.buffers.color.setClear(0, 0, 0, 1, r) : w === "alpha-blend" && t.buffers.color.setClear(0, 0, 0, 0, r), (i13.autoClear || E) && (t.buffers.depth.setTest(true), t.buffers.depth.setMask(true), t.buffers.color.setMask(true), i13.clear(i13.autoClearColor, i13.autoClearDepth, i13.autoClearStencil));
  }
  function y(M, E) {
    let S = f(E);
    S && S.isCubeTexture ? (c === void 0 && (c = new ft(new Us(1, 1, 1), new rn({ name: "BackgroundCubeMaterial", uniforms: ns(zn.backgroundCube.uniforms), vertexShader: zn.backgroundCube.vertexShader, fragmentShader: zn.backgroundCube.fragmentShader, side: Dt, depthTest: false, depthWrite: false, fog: false, allowOverride: false })), c.geometry.deleteAttribute("normal"), c.geometry.deleteAttribute("uv"), c.onBeforeRender = function(w, A, _) {
      this.matrixWorld.copyPosition(_.matrixWorld);
    }, Object.defineProperty(c.material, "envMap", { get: function() {
      return this.uniforms.envMap.value;
    } }), n.update(c)), c.material.uniforms.envMap.value = S, c.material.uniforms.backgroundBlurriness.value = E.backgroundBlurriness, c.material.uniforms.backgroundIntensity.value = E.backgroundIntensity, c.material.uniforms.backgroundRotation.value.setFromMatrix4(T0.makeRotationFromEuler(E.backgroundRotation)).transpose(), S.isRenderTargetTexture === false && c.material.uniforms.backgroundRotation.value.premultiply(zd), c.material.toneMapped = Ve.getTransfer(S.colorSpace) !== je, (h !== S || u !== S.version || d !== i13.toneMapping) && (c.material.needsUpdate = true, h = S, u = S.version, d = i13.toneMapping), c.layers.enableAll(), M.unshift(c, c.geometry, c.material, 0, 0, null)) : S && S.isTexture && (l === void 0 && (l = new ft(new ii(2, 2), new rn({ name: "BackgroundMaterial", uniforms: ns(zn.background.uniforms), vertexShader: zn.background.vertexShader, fragmentShader: zn.background.fragmentShader, side: Fn, depthTest: false, depthWrite: false, fog: false, allowOverride: false })), l.geometry.deleteAttribute("normal"), Object.defineProperty(l.material, "map", { get: function() {
      return this.uniforms.t2D.value;
    } }), n.update(l)), l.material.uniforms.t2D.value = S, l.material.uniforms.backgroundIntensity.value = E.backgroundIntensity, l.material.toneMapped = Ve.getTransfer(S.colorSpace) !== je, S.matrixAutoUpdate === true && S.updateMatrix(), l.material.uniforms.uvTransform.value.copy(S.matrix), (h !== S || u !== S.version || d !== i13.toneMapping) && (l.material.needsUpdate = true, h = S, u = S.version, d = i13.toneMapping), l.layers.enableAll(), M.unshift(l, l.geometry, l.material, 0, 0, null));
  }
  function m(M, E) {
    M.getRGB(jo, wc(i13)), t.buffers.color.setClear(jo.r, jo.g, jo.b, E, r);
  }
  function p() {
    c !== void 0 && (c.geometry.dispose(), c.material.dispose(), c = void 0), l !== void 0 && (l.geometry.dispose(), l.material.dispose(), l = void 0);
  }
  return { getClearColor: function() {
    return a;
  }, setClearColor: function(M, E = 1) {
    a.set(M), o = E, m(a, o);
  }, getClearAlpha: function() {
    return o;
  }, setClearAlpha: function(M) {
    o = M, m(a, o);
  }, render: g, addToRenderList: y, dispose: p };
}
function E0(i13, e) {
  let t = i13.getParameter(i13.MAX_VERTEX_ATTRIBS), n = {}, s = d(null), r = s, a = false;
  function o(D, H, Y, I, X) {
    let $ = false, G = u(D, I, Y, H);
    r !== G && (r = G, c(r.object)), $ = f(D, I, Y, X), $ && g(D, I, Y, X), X !== null && e.update(X, i13.ELEMENT_ARRAY_BUFFER), ($ || a) && (a = false, S(D, H, Y, I), X !== null && i13.bindBuffer(i13.ELEMENT_ARRAY_BUFFER, e.get(X).buffer));
  }
  function l() {
    return i13.createVertexArray();
  }
  function c(D) {
    return i13.bindVertexArray(D);
  }
  function h(D) {
    return i13.deleteVertexArray(D);
  }
  function u(D, H, Y, I) {
    let X = I.wireframe === true, $ = n[H.id];
    $ === void 0 && ($ = {}, n[H.id] = $);
    let G = D.isInstancedMesh === true ? D.id : 0, ne = $[G];
    ne === void 0 && (ne = {}, $[G] = ne);
    let W = ne[Y.id];
    W === void 0 && (W = {}, ne[Y.id] = W);
    let Q = W[X];
    return Q === void 0 && (Q = d(l()), W[X] = Q), Q;
  }
  function d(D) {
    let H = [], Y = [], I = [];
    for (let X = 0; X < t; X++) H[X] = 0, Y[X] = 0, I[X] = 0;
    return { geometry: null, program: null, wireframe: false, newAttributes: H, enabledAttributes: Y, attributeDivisors: I, object: D, attributes: {}, index: null };
  }
  function f(D, H, Y, I) {
    let X = r.attributes, $ = H.attributes, G = 0, ne = Y.getAttributes();
    for (let W in ne) if (ne[W].location >= 0) {
      let ee = X[W], Se = $[W];
      if (Se === void 0 && (W === "instanceMatrix" && D.instanceMatrix && (Se = D.instanceMatrix), W === "instanceColor" && D.instanceColor && (Se = D.instanceColor)), ee === void 0 || ee.attribute !== Se || Se && ee.data !== Se.data) return true;
      G++;
    }
    return r.attributesNum !== G || r.index !== I;
  }
  function g(D, H, Y, I) {
    let X = {}, $ = H.attributes, G = 0, ne = Y.getAttributes();
    for (let W in ne) if (ne[W].location >= 0) {
      let ee = $[W];
      ee === void 0 && (W === "instanceMatrix" && D.instanceMatrix && (ee = D.instanceMatrix), W === "instanceColor" && D.instanceColor && (ee = D.instanceColor));
      let Se = {};
      Se.attribute = ee, ee && ee.data && (Se.data = ee.data), X[W] = Se, G++;
    }
    r.attributes = X, r.attributesNum = G, r.index = I;
  }
  function y() {
    let D = r.newAttributes;
    for (let H = 0, Y = D.length; H < Y; H++) D[H] = 0;
  }
  function m(D) {
    p(D, 0);
  }
  function p(D, H) {
    let Y = r.newAttributes, I = r.enabledAttributes, X = r.attributeDivisors;
    Y[D] = 1, I[D] === 0 && (i13.enableVertexAttribArray(D), I[D] = 1), X[D] !== H && (i13.vertexAttribDivisor(D, H), X[D] = H);
  }
  function M() {
    let D = r.newAttributes, H = r.enabledAttributes;
    for (let Y = 0, I = H.length; Y < I; Y++) H[Y] !== D[Y] && (i13.disableVertexAttribArray(Y), H[Y] = 0);
  }
  function E(D, H, Y, I, X, $, G) {
    G === true ? i13.vertexAttribIPointer(D, H, Y, X, $) : i13.vertexAttribPointer(D, H, Y, I, X, $);
  }
  function S(D, H, Y, I) {
    y();
    let X = I.attributes, $ = Y.getAttributes(), G = H.defaultAttributeValues;
    for (let ne in $) {
      let W = $[ne];
      if (W.location >= 0) {
        let Q = X[ne];
        if (Q === void 0 && (ne === "instanceMatrix" && D.instanceMatrix && (Q = D.instanceMatrix), ne === "instanceColor" && D.instanceColor && (Q = D.instanceColor)), Q !== void 0) {
          let ee = Q.normalized, Se = Q.itemSize, Oe = e.get(Q);
          if (Oe === void 0) continue;
          let Z = Oe.buffer, me = Oe.type, ve = Oe.bytesPerElement, Re = me === i13.INT || me === i13.UNSIGNED_INT || Q.gpuType === lo;
          if (Q.isInterleavedBufferAttribute) {
            let ge = Q.data, ke = ge.isInterleavedBuffer === true ? ge.stride : ge.itemSize, mt = Q.offset;
            if (ge.isInstancedInterleavedBuffer || ge.isInstancedBufferAttribute) {
              for (let Pe = 0; Pe < W.locationSize; Pe++) p(W.location + Pe, ge.meshPerAttribute);
              D.isInstancedMesh !== true && I._maxInstanceCount === void 0 && (I._maxInstanceCount = ge.meshPerAttribute * ge.count);
            } else for (let Pe = 0; Pe < W.locationSize; Pe++) m(W.location + Pe);
            i13.bindBuffer(i13.ARRAY_BUFFER, Z);
            for (let Pe = 0; Pe < W.locationSize; Pe++) E(W.location + Pe, Se / W.locationSize, me, ee, ke * ve, (mt + Se / W.locationSize * Pe) * ve, Re);
          } else {
            if (Q.isInstancedBufferAttribute) {
              for (let ge = 0; ge < W.locationSize; ge++) p(W.location + ge, Q.meshPerAttribute);
              D.isInstancedMesh !== true && I._maxInstanceCount === void 0 && (I._maxInstanceCount = Q.meshPerAttribute * Q.count);
            } else for (let ge = 0; ge < W.locationSize; ge++) m(W.location + ge);
            i13.bindBuffer(i13.ARRAY_BUFFER, Z);
            for (let ge = 0; ge < W.locationSize; ge++) E(W.location + ge, Se / W.locationSize, me, ee, Se * ve, Se / W.locationSize * ge * ve, Re);
          }
        } else if (G !== void 0) {
          let ee = G[ne];
          if (ee !== void 0) switch (ee.length) {
            case 2:
              i13.vertexAttrib2fv(W.location, ee);
              break;
            case 3:
              i13.vertexAttrib3fv(W.location, ee);
              break;
            case 4:
              i13.vertexAttrib4fv(W.location, ee);
              break;
            default:
              i13.vertexAttrib1fv(W.location, ee);
          }
        }
      }
    }
    M();
  }
  function w() {
    O();
    for (let D in n) {
      let H = n[D];
      for (let Y in H) {
        let I = H[Y];
        for (let X in I) {
          let $ = I[X];
          for (let G in $) h($[G].object), delete $[G];
          delete I[X];
        }
      }
      delete n[D];
    }
  }
  function A(D) {
    if (n[D.id] === void 0) return;
    let H = n[D.id];
    for (let Y in H) {
      let I = H[Y];
      for (let X in I) {
        let $ = I[X];
        for (let G in $) h($[G].object), delete $[G];
        delete I[X];
      }
    }
    delete n[D.id];
  }
  function _(D) {
    for (let H in n) {
      let Y = n[H];
      for (let I in Y) {
        let X = Y[I];
        if (X[D.id] === void 0) continue;
        let $ = X[D.id];
        for (let G in $) h($[G].object), delete $[G];
        delete X[D.id];
      }
    }
  }
  function b(D) {
    for (let H in n) {
      let Y = n[H], I = D.isInstancedMesh === true ? D.id : 0, X = Y[I];
      if (X !== void 0) {
        for (let $ in X) {
          let G = X[$];
          for (let ne in G) h(G[ne].object), delete G[ne];
          delete X[$];
        }
        delete Y[I], Object.keys(Y).length === 0 && delete n[H];
      }
    }
  }
  function O() {
    P(), a = true, r !== s && (r = s, c(r.object));
  }
  function P() {
    s.geometry = null, s.program = null, s.wireframe = false;
  }
  return { setup: o, reset: O, resetDefaultState: P, dispose: w, releaseStatesOfGeometry: A, releaseStatesOfObject: b, releaseStatesOfProgram: _, initAttributes: y, enableAttribute: m, disableUnusedAttributes: M };
}
function w0(i13, e, t) {
  let n;
  function s(l) {
    n = l;
  }
  function r(l, c) {
    i13.drawArrays(n, l, c), t.update(c, n, 1);
  }
  function a(l, c, h) {
    h !== 0 && (i13.drawArraysInstanced(n, l, c, h), t.update(c, n, h));
  }
  function o(l, c, h) {
    if (h === 0) return;
    e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n, l, 0, c, 0, h);
    let d = 0;
    for (let f = 0; f < h; f++) d += c[f];
    t.update(d, n, 1);
  }
  this.setMode = s, this.render = r, this.renderInstances = a, this.renderMultiDraw = o;
}
function R0(i13, e, t, n) {
  let s;
  function r() {
    if (s !== void 0) return s;
    if (e.has("EXT_texture_filter_anisotropic") === true) {
      let _ = e.get("EXT_texture_filter_anisotropic");
      s = i13.getParameter(_.MAX_TEXTURE_MAX_ANISOTROPY_EXT);
    } else s = 0;
    return s;
  }
  function a(_) {
    return !(_ !== mn && n.convert(_) !== i13.getParameter(i13.IMPLEMENTATION_COLOR_READ_FORMAT));
  }
  function o(_) {
    let b = _ === En && (e.has("EXT_color_buffer_half_float") || e.has("EXT_color_buffer_float"));
    return !(_ !== Qt && _ !== an && !b && n.convert(_) !== i13.getParameter(i13.IMPLEMENTATION_COLOR_READ_TYPE));
  }
  function l(_) {
    if (_ === "highp") {
      if (i13.getShaderPrecisionFormat(i13.VERTEX_SHADER, i13.HIGH_FLOAT).precision > 0 && i13.getShaderPrecisionFormat(i13.FRAGMENT_SHADER, i13.HIGH_FLOAT).precision > 0) return "highp";
      _ = "mediump";
    }
    return _ === "mediump" && i13.getShaderPrecisionFormat(i13.VERTEX_SHADER, i13.MEDIUM_FLOAT).precision > 0 && i13.getShaderPrecisionFormat(i13.FRAGMENT_SHADER, i13.MEDIUM_FLOAT).precision > 0 ? "mediump" : "lowp";
  }
  let c = t.precision !== void 0 ? t.precision : "highp", h = l(c);
  h !== c && (Te("WebGLRenderer:", c, "not supported, using", h, "instead."), c = h);
  let u = t.reversedDepthBuffer === true && e.has("EXT_clip_control"), d = t.logarithmicDepthBuffer === true && u === false;
  t.reversedDepthBuffer === true && u === false && Te("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."), t.logarithmicDepthBuffer === true && u === true && Te("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");
  let f = i13.getParameter(i13.MAX_TEXTURE_IMAGE_UNITS), g = i13.getParameter(i13.MAX_VERTEX_TEXTURE_IMAGE_UNITS), y = i13.getParameter(i13.MAX_TEXTURE_SIZE), m = i13.getParameter(i13.MAX_CUBE_MAP_TEXTURE_SIZE), p = i13.getParameter(i13.MAX_VERTEX_ATTRIBS), M = i13.getParameter(i13.MAX_VERTEX_UNIFORM_VECTORS), E = i13.getParameter(i13.MAX_VARYING_VECTORS), S = i13.getParameter(i13.MAX_FRAGMENT_UNIFORM_VECTORS), w = i13.getParameter(i13.MAX_SAMPLES), A = i13.getParameter(i13.SAMPLES);
  return { isWebGL2: true, getMaxAnisotropy: r, getMaxPrecision: l, textureFormatReadable: a, textureTypeReadable: o, precision: c, logarithmicDepthBuffer: d, reversedDepthBuffer: u, maxTextures: f, maxVertexTextures: g, maxTextureSize: y, maxCubemapSize: m, maxAttributes: p, maxVertexUniforms: M, maxVaryings: E, maxFragmentUniforms: S, maxSamples: w, samples: A };
}
function C0(i13) {
  let e = this, t = null, n = 0, s = false, r = false, a = new bn(), o = new Ue(), l = { value: null, needsUpdate: false };
  this.uniform = l, this.numPlanes = 0, this.numIntersection = 0, this.init = function(u, d) {
    let f = u.length !== 0 || d || n !== 0 || s;
    return s = d, n = u.length, f;
  }, this.beginShadows = function() {
    r = true, h(null);
  }, this.endShadows = function() {
    r = false;
  }, this.setGlobalState = function(u, d) {
    t = h(u, d, 0);
  }, this.setState = function(u, d, f) {
    let g = u.clippingPlanes, y = u.clipIntersection, m = u.clipShadows, p = i13.get(u);
    if (!s || g === null || g.length === 0 || r && !m) r ? h(null) : c();
    else {
      let M = r ? 0 : n, E = M * 4, S = p.clippingState || null;
      l.value = S, S = h(g, d, E, f);
      for (let w = 0; w !== E; ++w) S[w] = t[w];
      p.clippingState = S, this.numIntersection = y ? this.numPlanes : 0, this.numPlanes += M;
    }
  };
  function c() {
    l.value !== t && (l.value = t, l.needsUpdate = n > 0), e.numPlanes = n, e.numIntersection = 0;
  }
  function h(u, d, f, g) {
    let y = u !== null ? u.length : 0, m = null;
    if (y !== 0) {
      if (m = l.value, g !== true || m === null) {
        let p = f + y * 4, M = d.matrixWorldInverse;
        o.getNormalMatrix(M), (m === null || m.length < p) && (m = new Float32Array(p));
        for (let E = 0, S = f; E !== y; ++E, S += 4) a.copy(u[E]).applyMatrix4(M, o), a.normal.toArray(m, S), m[S + 3] = a.constant;
      }
      l.value = m, l.needsUpdate = true;
    }
    return e.numPlanes = y, e.numIntersection = 0, m;
  }
}
var Zr = class extends nn {
  constructor(e = 1, t = {}) {
    super(e, e, t), this.isWebGLCubeRenderTarget = true;
    let n = { width: e, height: e, depth: 1 }, s = [n, n, n, n, n, n];
    this.texture = new wr(s), this._setTextureOptions(t), this.texture.isRenderTargetTexture = true;
  }
  fromEquirectangularTexture(e, t) {
    this.texture.type = t.type, this.texture.colorSpace = t.colorSpace, this.texture.generateMipmaps = t.generateMipmaps, this.texture.minFilter = t.minFilter, this.texture.magFilter = t.magFilter;
    let n = { uniforms: { tEquirect: { value: null } }, vertexShader: `

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`, fragmentShader: `

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			` }, s = new Us(5, 5, 5), r = new rn({ name: "CubemapFromEquirect", uniforms: ns(n.uniforms), vertexShader: n.vertexShader, fragmentShader: n.fragmentShader, side: Dt, blending: $i });
    r.uniforms.tEquirect.value = t;
    let a = new ft(s, r), o = t.minFilter;
    return t.minFilter === pn && (t.minFilter = St), new ks(1, 10, this).update(e, a), t.minFilter = o, a.geometry.dispose(), a.material.dispose(), this;
  }
  clear(e, t = true, n = true, s = true) {
    let r = e.getRenderTarget();
    for (let a = 0; a < 6; a++) e.setRenderTarget(this, a), e.clear(t, n, s);
    e.setRenderTarget(r);
  }
}, xd = 256, I0 = 3, P0 = 20, Hd = 256, Gd = 16, L0 = 3, N0 = new N(), D0 = new we(), el = class i12 {
  constructor(e) {
    this._renderer = e, this._cubeSize = 0, this._sourceTarget = null, this._cubeCamera = new ks(1, 10, null), this._boxMesh = new ft(new Us(5, 5, 5), null), this._cubemapMaterial = null, this._equirectMaterial = null, this._blurMaterial = null, this._ggxMaterial = null, this._integrationMaterial = null;
  }
  fromScene(e, t = 0, n = 0.1, s = 100, r = {}) {
    let { size: a = 256, position: o = N0 } = r, l = this._renderer;
    this._setSize(a);
    let c = this._allocateTarget(), h = this._getSourceTarget(true);
    t > 0 && (h.texture.mipmapsAutoUpdate = false);
    let u = l.autoClear, d = l.autoClearColor, f = l.autoClearDepth, g = l.autoClearStencil, y = e.background;
    l.autoClear = true, l.autoClearColor = true, l.autoClearDepth = true, l.autoClearStencil = true, y === null && (e.background = l.getClearColor(D0));
    let m = new ks(n, s, h);
    return m.position.copy(o), m.update(l, e), l.autoClear = u, l.autoClearColor = d, l.autoClearDepth = f, l.autoClearStencil = g, e.background = y, t > 0 && (h.texture.mipmapsAutoUpdate = true, this._blur(c, t)), this._applyPMREM(c), c;
  }
  fromEquirectangular(e, t = null) {
    return this._fromTexture(e, t);
  }
  fromCubemap(e, t = null) {
    return this._fromTexture(e, t);
  }
  compileCubemapShader() {
    this._cubemapMaterial === null && (this._cubemapMaterial = Md(), this._compileMaterial(this._cubemapMaterial));
  }
  compileEquirectangularShader() {
    this._equirectMaterial === null && (this._equirectMaterial = yd(), this._compileMaterial(this._equirectMaterial));
  }
  dispose() {
    this._sourceTarget !== null && this._sourceTarget.dispose(), this._cubemapMaterial !== null && this._cubemapMaterial.dispose(), this._equirectMaterial !== null && this._equirectMaterial.dispose(), this._blurMaterial !== null && this._blurMaterial.dispose(), this._ggxMaterial !== null && this._ggxMaterial.dispose(), this._integrationMaterial !== null && this._integrationMaterial.dispose(), this._boxMesh.geometry.dispose();
  }
  static lodToRoughness(e, t) {
    return t > 0 ? 1 - Math.sqrt(1 - e / t) : 0;
  }
  _setSize(e) {
    this._cubeSize = Math.max(xd, Tc(e));
  }
  _fromTexture(e, t) {
    e.mapping === Qi || e.mapping === Vs ? this._setSize(e.image.length === 0 ? xd : e.image[0].width || e.image[0].image.width) : this._setSize(e.image.width / 4);
    let n = t || this._allocateTarget();
    return this._textureToCubemap(e), this._applyPMREM(n), n;
  }
  _allocateTarget() {
    let e = this._cubeSize, t = vd(e, false, false), n = Math.log2(e) - I0;
    for (let s = 0; s <= n; s++) t.texture.mipmaps.push({ width: e >> s, height: e >> s });
    return t.texture.name = "PMREM", t.texture.isPMREMTexture = true, t;
  }
  _getSourceTarget(e = false) {
    let t = this._cubeSize, n = this._sourceTarget;
    return (n === null || n.width !== t || e && n.depthBuffer === false) && (n !== null && n.dispose(), this._sourceTarget = vd(t, true, e)), this._sourceTarget;
  }
  _compileMaterial(e) {
    this._boxMesh.material = e, this._renderer.compile(this._boxMesh, this._cubeCamera.children[0]);
  }
  _renderCube(e, t, n) {
    let s = this._boxMesh, r = this._cubeCamera;
    s.material = n, r.renderTarget = e, r.activeMipmapLevel = t;
    let a = e.width >> t;
    e.viewport.set(0, 0, a, a), r.update(this._renderer, s), e.viewport.set(0, 0, e.width, e.height);
  }
  _textureToCubemap(e) {
    let t;
    e.mapping === Qi || e.mapping === Vs ? (this._cubemapMaterial === null && (this._cubemapMaterial = Md()), t = this._cubemapMaterial, t.uniforms.flipEnvMap.value = e.isRenderTargetTexture === false ? -1 : 1) : (this._equirectMaterial === null && (this._equirectMaterial = yd()), t = this._equirectMaterial), t.uniforms.envMap.value = e, this._renderCube(this._getSourceTarget(), 0, t);
  }
  _applyPMREM(e) {
    this._ggxMaterial === null && (this._ggxMaterial = U0(), this._integrationMaterial = F0());
    let t = this._cubeSize, n = e.texture.mipmaps.length - 1, s = this._ggxMaterial.uniforms;
    s.envMap.value = this._sourceTarget.texture;
    let r = this._integrationMaterial.uniforms;
    r.envMap.value = this._sourceTarget.texture, r.sourceLod.value = Math.log2(t / Gd);
    for (let a = 0; a <= n; a++) {
      let o = i12.lodToRoughness(a, n);
      if (a > n - L0) r.roughness.value = o, this._renderCube(e, a, this._integrationMaterial);
      else {
        let l = o > 0 ? Math.log2(t) + 0.5 * Math.log2(6 / (Hd * Math.pow(o, 4))) + 0.5 : 0;
        s.roughness.value = o, s.lodBias.value = l, this._renderCube(e, a, this._ggxMaterial);
      }
    }
  }
  _blur(e, t) {
    this._blurMaterial === null && (this._blurMaterial = O0());
    let n = this._blurMaterial, s = n.uniforms, r = this._sourceTarget;
    s.sigma.value = Math.min(t, Math.PI) / Math.SQRT2, s.envMap.value = r.texture, this._renderCube(e, 0, n), s.envMap.value = e.texture, this._renderCube(r, 0, n);
  }
};
function vd(i13, e, t) {
  return new Zr(i13, { minFilter: pn, generateMipmaps: e, type: En, colorSpace: qt, depthBuffer: t });
}
function Jr(i13, e, t) {
  return new rn({ name: i13, uniforms: e, vertexShader: Ge.cube_vert, fragmentShader: t, side: Dt, blending: $i, depthTest: false, depthWrite: false });
}
function U0() {
  return Jr("PMREMGGXConvolution", { envMap: { value: null }, roughness: { value: 0 }, lodBias: { value: 0 } }, `

		#define GGX_SAMPLES ${Hd}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`);
}
function F0() {
  return Jr("PMREMGGXIntegration", { envMap: { value: null }, roughness: { value: 0 }, sourceLod: { value: 0 }, sourceSize: { value: Gd } }, `

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`);
}
function O0() {
  return Jr("PMREMSphericalGaussianBlur", { envMap: { value: null }, sigma: { value: 0 } }, `

		#define SAMPLES ${P0}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`);
}
function yd() {
  return Jr("PMREMEquirectangularToCubemap", { envMap: { value: null } }, `

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`);
}
function Md() {
  return Jr("PMREMCubemapToCubemap", { envMap: { value: null }, flipEnvMap: { value: -1 } }, `

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`);
}
function B0(i13) {
  let e = /* @__PURE__ */ new WeakMap(), t = /* @__PURE__ */ new WeakMap(), n = null;
  function s(d, f = false) {
    return d == null ? null : f ? a(d) : r(d);
  }
  function r(d) {
    if (d && d.isTexture) {
      let f = d.mapping;
      if (f === ro || f === ao) if (e.has(d)) {
        let g = e.get(d).texture;
        return o(g, d.mapping);
      } else {
        let g = d.image;
        if (g && g.height > 0) {
          let y = new Zr(g.height);
          return y.fromEquirectangularTexture(i13, d), e.set(d, y), d.addEventListener("dispose", c), o(y.texture, d.mapping);
        } else return null;
      }
    }
    return d;
  }
  function a(d) {
    if (d && d.isTexture && d.isPMREMTexture !== true) {
      let f = d.mapping, g = f === ro || f === ao, y = f === Qi || f === Vs;
      if (g || y) {
        let m = t.get(d), p = m !== void 0 ? m.texture.pmremVersion : 0;
        if (d.isRenderTargetTexture && d.pmremVersion !== p) return n === null && (n = new el(i13)), m = g ? n.fromEquirectangular(d, m) : n.fromCubemap(d, m), m.texture.pmremVersion = d.pmremVersion, t.set(d, m), m.texture;
        if (m !== void 0) return m.texture;
        {
          let M = d.image;
          return g && M && M.height > 0 || y && M && l(M) ? (n === null && (n = new el(i13)), m = g ? n.fromEquirectangular(d) : n.fromCubemap(d), m.texture.pmremVersion = d.pmremVersion, t.set(d, m), d.addEventListener("dispose", h), m.texture) : null;
        }
      }
    }
    return d;
  }
  function o(d, f) {
    return f === ro ? d.mapping = Qi : f === ao && (d.mapping = Vs), d;
  }
  function l(d) {
    let f = 0, g = 6;
    for (let y = 0; y < g; y++) d[y] !== void 0 && f++;
    return f === g;
  }
  function c(d) {
    let f = d.target;
    f.removeEventListener("dispose", c);
    let g = e.get(f);
    g !== void 0 && (e.delete(f), g.dispose());
  }
  function h(d) {
    let f = d.target;
    f.removeEventListener("dispose", h);
    let g = t.get(f);
    g !== void 0 && (t.delete(f), g.dispose());
  }
  function u() {
    e = /* @__PURE__ */ new WeakMap(), t = /* @__PURE__ */ new WeakMap(), n !== null && (n.dispose(), n = null);
  }
  return { get: s, dispose: u };
}
function k0(i13) {
  let e = {};
  function t(n) {
    if (e[n] !== void 0) return e[n];
    let s = i13.getExtension(n);
    return e[n] = s, s;
  }
  return { has: function(n) {
    return t(n) !== null;
  }, init: function() {
    t("EXT_color_buffer_float"), t("WEBGL_clip_cull_distance"), t("OES_texture_float_linear"), t("EXT_color_buffer_half_float"), t("WEBGL_multisampled_render_to_texture"), t("WEBGL_render_shared_exponent");
  }, get: function(n) {
    let s = t(n);
    return s === null && Bi("WebGLRenderer: " + n + " extension not supported."), s;
  } };
}
function z0(i13, e, t, n) {
  let s = {}, r = /* @__PURE__ */ new WeakMap(), a = new FinalizationRegistry((g) => delete s[g]);
  function o(g) {
    l(g.target);
  }
  function l(g) {
    g.index !== null && e.remove(g.index);
    for (let m in g.attributes) e.remove(g.attributes[m]);
    g.removeEventListener("dispose", o), delete s[g.id], a.unregister(g);
    let y = r.get(g);
    y && (e.remove(y), r.delete(g)), n.releaseStatesOfGeometry(g), g.isInstancedBufferGeometry === true && delete g._maxInstanceCount, t.memory.geometries--;
  }
  function c(g, y) {
    return s[y.id] !== void 0 || (y.addEventListener("dispose", o), s[y.id] = new WeakRef(y), a.register(y, y.id, y), t.memory.geometries++), y;
  }
  function h(g) {
    let y = g.attributes;
    for (let m in y) e.update(y[m], i13.ARRAY_BUFFER);
  }
  function u(g) {
    let y = g.index, m = g.attributes.position, p = 0;
    if (m === void 0) return;
    let M = y !== null ? y.array.length : m.array.length / 3 - 1, E = m.count >= 65535 ? Mr : yr, S = new E(Math.ceil(M / 3) * 6, 1), w = S.array;
    if (y !== null) {
      let _ = y.array;
      p = y.version;
      for (let b = 0, O = 0; b < M; b += 3) {
        let P = _[b + 0], D = _[b + 1], H = _[b + 2];
        w[O++] = P, w[O++] = D, w[O++] = D, w[O++] = H, w[O++] = H, w[O++] = P;
      }
    } else {
      p = m.version;
      for (let _ = 0, b = 0; _ < M; _ += 3) {
        let O = _ + 0, P = _ + 1, D = _ + 2;
        w[b++] = O, w[b++] = P, w[b++] = P, w[b++] = D, w[b++] = D, w[b++] = O;
      }
    }
    S.version = p;
    let A = r.get(g);
    A && e.remove(A), r.set(g, S);
  }
  function d(g) {
    let y = r.get(g);
    if (y) {
      let m = g.index;
      m !== null && y.version < m.version && u(g);
    } else u(g);
    return r.get(g);
  }
  function f() {
    for (let g in s) {
      let y = s[g].deref();
      y !== void 0 && l(y);
    }
  }
  return { get: c, update: h, getWireframeAttribute: d, dispose: f };
}
function H0(i13, e, t) {
  let n;
  function s(u) {
    n = u;
  }
  let r, a;
  function o(u) {
    r = u.type, a = u.bytesPerElement;
  }
  function l(u, d) {
    i13.drawElements(n, d, r, u * a), t.update(d, n, 1);
  }
  function c(u, d, f) {
    f !== 0 && (i13.drawElementsInstanced(n, d, r, u * a, f), t.update(d, n, f));
  }
  function h(u, d, f) {
    if (f === 0) return;
    e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n, d, 0, r, u, 0, f);
    let y = 0;
    for (let m = 0; m < f; m++) y += d[m];
    t.update(y, n, 1);
  }
  this.setMode = s, this.setIndex = o, this.render = l, this.renderInstances = c, this.renderMultiDraw = h;
}
function G0(i13) {
  let e = { geometries: 0, textures: 0 }, t = { frame: 0, calls: 0, triangles: 0, points: 0, lines: 0 };
  function n(r, a, o) {
    switch (t.calls++, a) {
      case i13.TRIANGLES:
        t.triangles += o * (r / 3);
        break;
      case i13.LINES:
        t.lines += o * (r / 2);
        break;
      case i13.LINE_STRIP:
        t.lines += o * (r - 1);
        break;
      case i13.LINE_LOOP:
        t.lines += o * r;
        break;
      case i13.POINTS:
        t.points += o * r;
        break;
      default:
        Le("WebGLInfo: Unknown draw mode:", a);
        break;
    }
  }
  function s() {
    t.calls = 0, t.triangles = 0, t.points = 0, t.lines = 0;
  }
  return { memory: e, render: t, programs: null, autoReset: true, reset: s, update: n };
}
function V0(i13, e, t) {
  let n = /* @__PURE__ */ new WeakMap(), s = new tt();
  function r(a, o, l) {
    let c = a.morphTargetInfluences, h = o.morphAttributes.position || o.morphAttributes.normal || o.morphAttributes.color, u = h !== void 0 ? h.length : 0, d = n.get(o);
    if (d === void 0 || d.count !== u) {
      let O = function() {
        _.dispose(), n.delete(o), o.removeEventListener("dispose", O);
      };
      d !== void 0 && d.texture.dispose();
      let f = o.morphAttributes.position !== void 0, g = o.morphAttributes.normal !== void 0, y = o.morphAttributes.color !== void 0, m = o.morphAttributes.position || [], p = o.morphAttributes.normal || [], M = o.morphAttributes.color || [], E = 0;
      f === true && (E = 1), g === true && (E = 2), y === true && (E = 3);
      let S = o.attributes.position.count * E, w = 1;
      S > e.maxTextureSize && (w = Math.ceil(S / e.maxTextureSize), S = e.maxTextureSize);
      let A = new Float32Array(S * w * 4 * u), _ = new _r(A, S, w, u);
      _.type = an, _.needsUpdate = true;
      let b = E * 4;
      for (let P = 0; P < u; P++) {
        let D = m[P], H = p[P], Y = M[P], I = S * w * 4 * P;
        for (let X = 0; X < D.count; X++) {
          let $ = X * b;
          f === true && (s.fromBufferAttribute(D, X), A[I + $ + 0] = s.x, A[I + $ + 1] = s.y, A[I + $ + 2] = s.z, A[I + $ + 3] = 0), g === true && (s.fromBufferAttribute(H, X), A[I + $ + 4] = s.x, A[I + $ + 5] = s.y, A[I + $ + 6] = s.z, A[I + $ + 7] = 0), y === true && (s.fromBufferAttribute(Y, X), A[I + $ + 8] = s.x, A[I + $ + 9] = s.y, A[I + $ + 10] = s.z, A[I + $ + 11] = Y.itemSize === 4 ? s.w : 1);
        }
      }
      d = { count: u, texture: _, size: new De(S, w) }, n.set(o, d), o.addEventListener("dispose", O);
    }
    if (a.isInstancedMesh === true && a.morphTexture !== null) l.getUniforms().setValue(i13, "morphTexture", a.morphTexture, t);
    else {
      let f = 0;
      for (let y = 0; y < c.length; y++) f += c[y];
      let g = o.morphTargetsRelative ? 1 : 1 - f;
      l.getUniforms().setValue(i13, "morphTargetBaseInfluence", g), l.getUniforms().setValue(i13, "morphTargetInfluences", c);
    }
    l.getUniforms().setValue(i13, "morphTargetsTexture", d.texture, t), l.getUniforms().setValue(i13, "morphTargetsTextureSize", d.size);
  }
  return { update: r };
}
function W0(i13, e, t, n, s) {
  let r = /* @__PURE__ */ new WeakMap();
  function a(c) {
    let h = s.render.frame, u = c.geometry, d = e.get(c, u);
    if (r.get(d) !== h && (e.update(d), r.set(d, h)), c.isInstancedMesh && (c.hasEventListener("dispose", l) === false && c.addEventListener("dispose", l), r.get(c) !== h && (t.update(c.instanceMatrix, i13.ARRAY_BUFFER), c.instanceColor !== null && t.update(c.instanceColor, i13.ARRAY_BUFFER), r.set(c, h))), c.isSkinnedMesh) {
      let f = c.skeleton;
      r.get(f) !== h && (f.update(), r.set(f, h));
    }
    return d;
  }
  function o() {
    r = /* @__PURE__ */ new WeakMap();
  }
  function l(c) {
    let h = c.target;
    h.removeEventListener("dispose", l), n.releaseStatesOfObject(h), t.remove(h.instanceMatrix), h.instanceColor !== null && t.remove(h.instanceColor);
  }
  return { update: a, dispose: o };
}
var X0 = { [ic]: "LINEAR_TONE_MAPPING", [sc]: "REINHARD_TONE_MAPPING", [rc]: "CINEON_TONE_MAPPING", [ac]: "ACES_FILMIC_TONE_MAPPING", [lc]: "AGX_TONE_MAPPING", [cc]: "NEUTRAL_TONE_MAPPING", [oc]: "CUSTOM_TONE_MAPPING" };
function q0(i13, e, t, n, s, r) {
  let a = new nn(e, t, { type: i13, depthBuffer: s, stencilBuffer: r, samples: n ? 4 : 0, storeMultisampledDepthBuffer: false, storeMultisampledStencilBuffer: false, resolveDepthBuffer: false, resolveStencilBuffer: false }), o = null, l = null, c = null, h = new Nt();
  h.setAttribute("position", new Xt([-1, 3, 0, -1, -1, 0, 3, -1, 0], 3)), h.setAttribute("uv", new Xt([0, 2, 0, 0, 2, 0], 2));
  let u = new Ya({ uniforms: { tDiffuse: { value: null } }, vertexShader: `
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`, fragmentShader: `
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`, depthTest: false, depthWrite: false }), d = new ft(h, u), f = new Ji(-1, 1, 1, -1, 0, 1), g = null, y = null, m = false, p, M = null, E = [], S = false;
  this.setSize = function(w, A) {
    a.setSize(w, A), o !== null && o.setSize(w, A), l !== null && l.setSize(w, A);
    for (let _ = 0; _ < E.length; _++) {
      let b = E[_];
      b.setSize && b.setSize(w, A);
    }
  }, this.setEffects = function(w) {
    E = w, S = E.length > 0 && E[0].isRenderPass === true;
    let A = a.width, _ = a.height;
    E.length > 0 && o === null && (o = new nn(A, _, { type: En, depthBuffer: false, stencilBuffer: false }), l = new nn(A, _, { type: En, depthBuffer: false, stencilBuffer: false }));
    let b = s === true && E.some((O) => O.needsDepthTexture === true);
    b !== (a.depthTexture !== null) && (b === true && c === null && (c = new ni(A, _), r === true && (c.format = ci, c.type = ts)), a.dispose(), a.depthTexture = b ? c : null, a.resolveDepthBuffer = b, a.storeMultisampledDepthBuffer = b);
    for (let O = 0; O < E.length; O++) {
      let P = E[O];
      P.setSize && P.setSize(A, _), b && P.needsDepthTexture === true && P.setDepthTexture && P.setDepthTexture(c);
    }
  }, this.begin = function(w, A) {
    if (m || w.toneMapping === On && E.length === 0) return false;
    if (M = A, A !== null) {
      let _ = A.width, b = A.height;
      (a.width !== _ || a.height !== b) && this.setSize(_, b);
    }
    return S === false && w.setRenderTarget(a), p = w.toneMapping, w.toneMapping = On, true;
  }, this.hasRenderPass = function() {
    return S;
  }, this.end = function(w, A) {
    w.toneMapping = p, m = true;
    let _ = a, b = o;
    for (let O = 0; O < E.length; O++) {
      let P = E[O];
      P.enabled !== false && (P.render(w, b, _, A), P.needsSwap !== false && (_ = b, b = b === o ? l : o));
    }
    if (g !== w.outputColorSpace || y !== w.toneMapping) {
      g = w.outputColorSpace, y = w.toneMapping, u.defines = {}, Ve.getTransfer(g) === je && (u.defines.SRGB_TRANSFER = "");
      let O = X0[y];
      O && (u.defines[O] = ""), u.needsUpdate = true;
    }
    u.uniforms.tDiffuse.value = _.texture, w.setRenderTarget(M), w.render(d, f), M = null, m = false;
  }, this.isCompositing = function() {
    return m;
  }, this.dispose = function() {
    a.dispose(), o !== null && o.dispose(), l !== null && l.dispose(), h.dispose(), u.dispose();
  };
}
var Vd = new bt(), Wd = new ni(1, 1), Xd = new Cr(1), qd = new _r(), Yd = new Va(), Kd = new wr(), Sd = [], bd = [], Td = new Float32Array(16), Ad = new Float32Array(9), Ed = new Float32Array(4);
function Ks(i13, e, t) {
  let n = i13[0];
  if (n <= 0 || n > 0) return i13;
  let s = e * t, r = Sd[s];
  if (r === void 0 && (r = new Float32Array(s), Sd[s] = r), e !== 0) {
    n.toArray(r, 0);
    for (let a = 1, o = 0; a !== e; ++a) o += t, i13[a].toArray(r, o);
  }
  return r;
}
function Tt(i13, e) {
  if (i13.length !== e.length) return false;
  for (let t = 0, n = i13.length; t < n; t++) if (i13[t] !== e[t]) return false;
  return true;
}
function At(i13, e) {
  for (let t = 0, n = e.length; t < n; t++) i13[t] = e[t];
}
function nl(i13, e) {
  let t = bd[e];
  t === void 0 && (t = new Int32Array(e), bd[e] = t);
  for (let n = 0; n !== e; ++n) t[n] = i13.allocateTextureUnit();
  return t;
}
function Y0(i13, e) {
  let t = this.cache;
  t[0] !== e && (i13.uniform1f(this.addr, e), t[0] = e);
}
function K0(i13, e) {
  let t = this.cache;
  if (e.x !== void 0) (t[0] !== e.x || t[1] !== e.y) && (i13.uniform2f(this.addr, e.x, e.y), t[0] = e.x, t[1] = e.y);
  else {
    if (Tt(t, e)) return;
    i13.uniform2fv(this.addr, e), At(t, e);
  }
}
function Z0(i13, e) {
  let t = this.cache;
  if (e.x !== void 0) (t[0] !== e.x || t[1] !== e.y || t[2] !== e.z) && (i13.uniform3f(this.addr, e.x, e.y, e.z), t[0] = e.x, t[1] = e.y, t[2] = e.z);
  else if (e.r !== void 0) (t[0] !== e.r || t[1] !== e.g || t[2] !== e.b) && (i13.uniform3f(this.addr, e.r, e.g, e.b), t[0] = e.r, t[1] = e.g, t[2] = e.b);
  else {
    if (Tt(t, e)) return;
    i13.uniform3fv(this.addr, e), At(t, e);
  }
}
function J0(i13, e) {
  let t = this.cache;
  if (e.x !== void 0) (t[0] !== e.x || t[1] !== e.y || t[2] !== e.z || t[3] !== e.w) && (i13.uniform4f(this.addr, e.x, e.y, e.z, e.w), t[0] = e.x, t[1] = e.y, t[2] = e.z, t[3] = e.w);
  else {
    if (Tt(t, e)) return;
    i13.uniform4fv(this.addr, e), At(t, e);
  }
}
function $0(i13, e) {
  let t = this.cache, n = e.elements;
  if (n === void 0) {
    if (Tt(t, e)) return;
    i13.uniformMatrix2fv(this.addr, false, e), At(t, e);
  } else {
    if (Tt(t, n)) return;
    Ed.set(n), i13.uniformMatrix2fv(this.addr, false, Ed), At(t, n);
  }
}
function j0(i13, e) {
  let t = this.cache, n = e.elements;
  if (n === void 0) {
    if (Tt(t, e)) return;
    i13.uniformMatrix3fv(this.addr, false, e), At(t, e);
  } else {
    if (Tt(t, n)) return;
    Ad.set(n), i13.uniformMatrix3fv(this.addr, false, Ad), At(t, n);
  }
}
function Q0(i13, e) {
  let t = this.cache, n = e.elements;
  if (n === void 0) {
    if (Tt(t, e)) return;
    i13.uniformMatrix4fv(this.addr, false, e), At(t, e);
  } else {
    if (Tt(t, n)) return;
    Td.set(n), i13.uniformMatrix4fv(this.addr, false, Td), At(t, n);
  }
}
function e_(i13, e) {
  let t = this.cache;
  t[0] !== e && (i13.uniform1i(this.addr, e), t[0] = e);
}
function t_(i13, e) {
  let t = this.cache;
  if (e.x !== void 0) (t[0] !== e.x || t[1] !== e.y) && (i13.uniform2i(this.addr, e.x, e.y), t[0] = e.x, t[1] = e.y);
  else {
    if (Tt(t, e)) return;
    i13.uniform2iv(this.addr, e), At(t, e);
  }
}
function n_(i13, e) {
  let t = this.cache;
  if (e.x !== void 0) (t[0] !== e.x || t[1] !== e.y || t[2] !== e.z) && (i13.uniform3i(this.addr, e.x, e.y, e.z), t[0] = e.x, t[1] = e.y, t[2] = e.z);
  else {
    if (Tt(t, e)) return;
    i13.uniform3iv(this.addr, e), At(t, e);
  }
}
function i_(i13, e) {
  let t = this.cache;
  if (e.x !== void 0) (t[0] !== e.x || t[1] !== e.y || t[2] !== e.z || t[3] !== e.w) && (i13.uniform4i(this.addr, e.x, e.y, e.z, e.w), t[0] = e.x, t[1] = e.y, t[2] = e.z, t[3] = e.w);
  else {
    if (Tt(t, e)) return;
    i13.uniform4iv(this.addr, e), At(t, e);
  }
}
function s_(i13, e) {
  let t = this.cache;
  t[0] !== e && (i13.uniform1ui(this.addr, e), t[0] = e);
}
function r_(i13, e) {
  let t = this.cache;
  if (e.x !== void 0) (t[0] !== e.x || t[1] !== e.y) && (i13.uniform2ui(this.addr, e.x, e.y), t[0] = e.x, t[1] = e.y);
  else {
    if (Tt(t, e)) return;
    i13.uniform2uiv(this.addr, e), At(t, e);
  }
}
function a_(i13, e) {
  let t = this.cache;
  if (e.x !== void 0) (t[0] !== e.x || t[1] !== e.y || t[2] !== e.z) && (i13.uniform3ui(this.addr, e.x, e.y, e.z), t[0] = e.x, t[1] = e.y, t[2] = e.z);
  else {
    if (Tt(t, e)) return;
    i13.uniform3uiv(this.addr, e), At(t, e);
  }
}
function o_(i13, e) {
  let t = this.cache;
  if (e.x !== void 0) (t[0] !== e.x || t[1] !== e.y || t[2] !== e.z || t[3] !== e.w) && (i13.uniform4ui(this.addr, e.x, e.y, e.z, e.w), t[0] = e.x, t[1] = e.y, t[2] = e.z, t[3] = e.w);
  else {
    if (Tt(t, e)) return;
    i13.uniform4uiv(this.addr, e), At(t, e);
  }
}
function il(i13) {
  return i13.version === 0 && (i13.compareFunction = yc, i13.needsUpdate = true), i13;
}
function l_(i13, e, t) {
  let n = this.cache, s = t.allocateTextureUnit();
  n[0] !== s && (i13.uniform1i(this.addr, s), n[0] = s);
  let r;
  this.type === i13.SAMPLER_2D_SHADOW ? r = il(Wd) : r = Vd, t.setTexture2D(e || r, s);
}
function c_(i13, e, t) {
  let n = this.cache, s = t.allocateTextureUnit();
  n[0] !== s && (i13.uniform1i(this.addr, s), n[0] = s), t.setTexture3D(e || Yd, s);
}
function h_(i13, e, t) {
  let n = this.cache, s = t.allocateTextureUnit();
  n[0] !== s && (i13.uniform1i(this.addr, s), n[0] = s);
  let r;
  this.type === i13.SAMPLER_CUBE_SHADOW ? r = il(Xd) : r = Kd, t.setTextureCube(e || r, s);
}
function u_(i13, e, t) {
  let n = this.cache, s = t.allocateTextureUnit();
  n[0] !== s && (i13.uniform1i(this.addr, s), n[0] = s), t.setTexture2DArray(e || qd, s);
}
function d_(i13) {
  switch (i13) {
    case 5126:
      return Y0;
    case 35664:
      return K0;
    case 35665:
      return Z0;
    case 35666:
      return J0;
    case 35674:
      return $0;
    case 35675:
      return j0;
    case 35676:
      return Q0;
    case 5124:
    case 35670:
      return e_;
    case 35667:
    case 35671:
      return t_;
    case 35668:
    case 35672:
      return n_;
    case 35669:
    case 35673:
      return i_;
    case 5125:
      return s_;
    case 36294:
      return r_;
    case 36295:
      return a_;
    case 36296:
      return o_;
    case 35678:
    case 36198:
    case 36298:
    case 36306:
    case 35682:
      return l_;
    case 35679:
    case 36299:
    case 36307:
      return c_;
    case 35680:
    case 36300:
    case 36308:
    case 36293:
      return h_;
    case 36289:
    case 36303:
    case 36311:
    case 36292:
      return u_;
  }
}
function f_(i13, e) {
  i13.uniform1fv(this.addr, e);
}
function p_(i13, e) {
  let t = Ks(e, this.size, 2);
  i13.uniform2fv(this.addr, t);
}
function m_(i13, e) {
  let t = Ks(e, this.size, 3);
  i13.uniform3fv(this.addr, t);
}
function g_(i13, e) {
  let t = Ks(e, this.size, 4);
  i13.uniform4fv(this.addr, t);
}
function __(i13, e) {
  let t = Ks(e, this.size, 4);
  i13.uniformMatrix2fv(this.addr, false, t);
}
function x_(i13, e) {
  let t = Ks(e, this.size, 9);
  i13.uniformMatrix3fv(this.addr, false, t);
}
function v_(i13, e) {
  let t = Ks(e, this.size, 16);
  i13.uniformMatrix4fv(this.addr, false, t);
}
function y_(i13, e) {
  i13.uniform1iv(this.addr, e);
}
function M_(i13, e) {
  i13.uniform2iv(this.addr, e);
}
function S_(i13, e) {
  i13.uniform3iv(this.addr, e);
}
function b_(i13, e) {
  i13.uniform4iv(this.addr, e);
}
function T_(i13, e) {
  i13.uniform1uiv(this.addr, e);
}
function A_(i13, e) {
  i13.uniform2uiv(this.addr, e);
}
function E_(i13, e) {
  i13.uniform3uiv(this.addr, e);
}
function w_(i13, e) {
  i13.uniform4uiv(this.addr, e);
}
function R_(i13, e, t) {
  let n = this.cache, s = e.length, r = nl(t, s);
  Tt(n, r) || (i13.uniform1iv(this.addr, r), At(n, r));
  let a;
  this.type === i13.SAMPLER_2D_SHADOW ? a = il(Wd) : a = Vd;
  for (let o = 0; o !== s; ++o) t.setTexture2D(e[o] || a, r[o]);
}
function C_(i13, e, t) {
  let n = this.cache, s = e.length, r = nl(t, s);
  Tt(n, r) || (i13.uniform1iv(this.addr, r), At(n, r));
  for (let a = 0; a !== s; ++a) t.setTexture3D(e[a] || Yd, r[a]);
}
function I_(i13, e, t) {
  let n = this.cache, s = e.length, r = nl(t, s);
  Tt(n, r) || (i13.uniform1iv(this.addr, r), At(n, r));
  let a;
  this.type === i13.SAMPLER_CUBE_SHADOW ? a = il(Xd) : a = Kd;
  for (let o = 0; o !== s; ++o) t.setTextureCube(e[o] || a, r[o]);
}
function P_(i13, e, t) {
  let n = this.cache, s = e.length, r = nl(t, s);
  Tt(n, r) || (i13.uniform1iv(this.addr, r), At(n, r));
  for (let a = 0; a !== s; ++a) t.setTexture2DArray(e[a] || qd, r[a]);
}
function L_(i13) {
  switch (i13) {
    case 5126:
      return f_;
    case 35664:
      return p_;
    case 35665:
      return m_;
    case 35666:
      return g_;
    case 35674:
      return __;
    case 35675:
      return x_;
    case 35676:
      return v_;
    case 5124:
    case 35670:
      return y_;
    case 35667:
    case 35671:
      return M_;
    case 35668:
    case 35672:
      return S_;
    case 35669:
    case 35673:
      return b_;
    case 5125:
      return T_;
    case 36294:
      return A_;
    case 36295:
      return E_;
    case 36296:
      return w_;
    case 35678:
    case 36198:
    case 36298:
    case 36306:
    case 35682:
      return R_;
    case 35679:
    case 36299:
    case 36307:
      return C_;
    case 35680:
    case 36300:
    case 36308:
    case 36293:
      return I_;
    case 36289:
    case 36303:
    case 36311:
    case 36292:
      return P_;
  }
}
var Nc = class {
  constructor(e, t, n) {
    this.id = e, this.addr = n, this.cache = [], this.type = t.type, this.setValue = d_(t.type);
  }
}, Dc = class {
  constructor(e, t, n) {
    this.id = e, this.addr = n, this.cache = [], this.type = t.type, this.size = t.size, this.setValue = L_(t.type);
  }
}, Uc = class {
  constructor(e) {
    this.id = e, this.seq = [], this.map = {};
  }
  setValue(e, t, n) {
    let s = this.seq;
    for (let r = 0, a = s.length; r !== a; ++r) {
      let o = s[r];
      o.setValue(e, t[o.id], n);
    }
  }
}, Pc = /(\w+)(\])?(\[|\.)?/g;
function wd(i13, e) {
  i13.seq.push(e), i13.map[e.id] = e;
}
function N_(i13, e, t) {
  let n = i13.name, s = n.length;
  for (Pc.lastIndex = 0; ; ) {
    let r = Pc.exec(n), a = Pc.lastIndex, o = r[1], l = r[2] === "]", c = r[3];
    if (l && (o = o | 0), c === void 0 || c === "[" && a + 2 === s) {
      wd(t, c === void 0 ? new Nc(o, i13, e) : new Dc(o, i13, e));
      break;
    } else {
      let u = t.map[o];
      u === void 0 && (u = new Uc(o), wd(t, u)), t = u;
    }
  }
}
var Ys = class {
  constructor(e, t) {
    this.seq = [], this.map = {};
    let n = e.getProgramParameter(t, e.ACTIVE_UNIFORMS);
    for (let a = 0; a < n; ++a) {
      let o = e.getActiveUniform(t, a), l = e.getUniformLocation(t, o.name);
      N_(o, l, this);
    }
    let s = [], r = [];
    for (let a of this.seq) a.type === e.SAMPLER_2D_SHADOW || a.type === e.SAMPLER_CUBE_SHADOW || a.type === e.SAMPLER_2D_ARRAY_SHADOW ? s.push(a) : r.push(a);
    s.length > 0 && (this.seq = s.concat(r));
  }
  setValue(e, t, n, s) {
    let r = this.map[t];
    r !== void 0 && r.setValue(e, n, s);
  }
  setOptional(e, t, n) {
    let s = t[n];
    s !== void 0 && this.setValue(e, n, s);
  }
  static upload(e, t, n, s) {
    for (let r = 0, a = t.length; r !== a; ++r) {
      let o = t[r], l = n[o.id];
      l.needsUpdate !== false && o.setValue(e, l.value, s);
    }
  }
  static seqWithValue(e, t) {
    let n = [];
    for (let s = 0, r = e.length; s !== r; ++s) {
      let a = e[s];
      a.id in t && n.push(a);
    }
    return n;
  }
};
function Rd(i13, e, t) {
  let n = i13.createShader(e);
  return i13.shaderSource(n, t), i13.compileShader(n), n;
}
var D_ = 37297, U_ = 0;
function F_(i13, e) {
  let t = i13.split(`
`), n = [], s = Math.max(e - 6, 0), r = Math.min(e + 6, t.length);
  for (let a = s; a < r; a++) {
    let o = a + 1;
    n.push(`${o === e ? ">" : " "} ${o}: ${t[a]}`);
  }
  return n.join(`
`);
}
var Cd = new Ue();
function O_(i13) {
  Ve._getMatrix(Cd, Ve.workingColorSpace, i13);
  let e = `mat3( ${Cd.elements.map((t) => t.toFixed(4))} )`;
  switch (Ve.getTransfer(i13)) {
    case mr:
      return [e, "LinearTransferOETF"];
    case je:
      return [e, "sRGBTransferOETF"];
    default:
      return Te("WebGLProgram: Unsupported color space: ", i13), [e, "LinearTransferOETF"];
  }
}
function Id(i13, e, t) {
  let n = i13.getShaderParameter(e, i13.COMPILE_STATUS), r = (i13.getShaderInfoLog(e) || "").trim();
  if (n && r === "") return "";
  let a = /ERROR: 0:(\d+)/.exec(r);
  if (a) {
    let o = parseInt(a[1]);
    return t.toUpperCase() + `

` + r + `

` + F_(i13.getShaderSource(e), o);
  } else return r;
}
function B_(i13, e) {
  let t = O_(e);
  return [`vec4 ${i13}( vec4 value ) {`, `	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`, "}"].join(`
`);
}
var k_ = { [ic]: "Linear", [sc]: "Reinhard", [rc]: "Cineon", [ac]: "ACESFilmic", [lc]: "AgX", [cc]: "Neutral", [oc]: "Custom" };
function z_(i13, e) {
  let t = k_[e];
  return t === void 0 ? (Te("WebGLProgram: Unsupported toneMapping:", e), "vec3 " + i13 + "( vec3 color ) { return LinearToneMapping( color ); }") : "vec3 " + i13 + "( vec3 color ) { return " + t + "ToneMapping( color ); }";
}
var Qo = new N();
function H_() {
  Ve.getLuminanceCoefficients(Qo);
  let i13 = Qo.x.toFixed(4), e = Qo.y.toFixed(4), t = Qo.z.toFixed(4);
  return ["float luminance( const in vec3 rgb ) {", `	const vec3 weights = vec3( ${i13}, ${e}, ${t} );`, "	return dot( weights, rgb );", "}"].join(`
`);
}
function G_(i13) {
  return [i13.extensionClipCullDistance ? "#extension GL_ANGLE_clip_cull_distance : require" : "", i13.extensionMultiDraw ? "#extension GL_ANGLE_multi_draw : require" : ""].filter(Kr).join(`
`);
}
function V_(i13) {
  let e = [];
  for (let t in i13) {
    let n = i13[t];
    n !== false && e.push("#define " + t + " " + n);
  }
  return e.join(`
`);
}
function W_(i13, e) {
  let t = {}, n = i13.getProgramParameter(e, i13.ACTIVE_ATTRIBUTES);
  for (let s = 0; s < n; s++) {
    let r = i13.getActiveAttrib(e, s), a = r.name, o = 1;
    r.type === i13.FLOAT_MAT2 && (o = 2), r.type === i13.FLOAT_MAT3 && (o = 3), r.type === i13.FLOAT_MAT4 && (o = 4), t[a] = { type: r.type, location: i13.getAttribLocation(e, a), locationSize: o };
  }
  return t;
}
function Kr(i13) {
  return i13 !== "";
}
function Pd(i13, e) {
  let t = e.numSpotLightShadows + e.numSpotLightMaps - e.numSpotLightShadowsWithMaps;
  return i13.replace(/NUM_SUN_LIGHTS/g, e.numSunLights).replace(/NUM_DIR_LIGHTS/g, e.numDirLights).replace(/NUM_SPOT_LIGHTS/g, e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g, e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g, t).replace(/NUM_RECT_AREA_LIGHTS/g, e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g, e.numPointLights).replace(/NUM_HEMI_LIGHTS/g, e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g, e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g, e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g, e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g, e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g, e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g, e.numLightProbeGrids);
}
function Ld(i13, e) {
  return i13.replace(/NUM_CLIPPING_PLANES/g, e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g, e.numClippingPlanes - e.numClipIntersection);
}
var X_ = /^[ \t]*#include +<([\w\d./]+)>/gm;
function Fc(i13) {
  return i13.replace(X_, q_);
}
function q_(i13, e) {
  let t = Ge[e];
  if (t === void 0) throw new Error("THREE.WebGLProgram: Can not resolve #include <" + e + ">");
  return Fc(t);
}
var Y_ = /#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;
function Nd(i13) {
  return i13.replace(Y_, K_);
}
function K_(i13, e, t, n) {
  let s = "";
  for (let r = parseInt(e); r < parseInt(t); r++) s += n.replace(/\[\s*i\s*\]/g, "[ " + r + " ]").replace(/UNROLLED_LOOP_INDEX/g, r);
  return s;
}
function Dd(i13) {
  let e = `precision ${i13.precision} float;
	precision ${i13.precision} int;
	precision ${i13.precision} sampler2D;
	precision ${i13.precision} samplerCube;
	precision ${i13.precision} sampler3D;
	precision ${i13.precision} sampler2DArray;
	precision ${i13.precision} sampler2DShadow;
	precision ${i13.precision} samplerCubeShadow;
	precision ${i13.precision} sampler2DArrayShadow;
	precision ${i13.precision} isampler2D;
	precision ${i13.precision} isampler3D;
	precision ${i13.precision} isamplerCube;
	precision ${i13.precision} isampler2DArray;
	precision ${i13.precision} usampler2D;
	precision ${i13.precision} usampler3D;
	precision ${i13.precision} usamplerCube;
	precision ${i13.precision} usampler2DArray;
	`;
  return i13.precision === "highp" ? e += `
#define HIGH_PRECISION` : i13.precision === "mediump" ? e += `
#define MEDIUM_PRECISION` : i13.precision === "lowp" && (e += `
#define LOW_PRECISION`), e;
}
var Z_ = { [kr]: "SHADOWMAP_TYPE_PCF", [Hs]: "SHADOWMAP_TYPE_VSM" };
function J_(i13) {
  return Z_[i13.shadowMapType] || "SHADOWMAP_TYPE_BASIC";
}
var $_ = { [Vs]: "ENVMAP_MODE_REFRACTION" };
function j_(i13) {
  return i13.envMap === false ? "ENVMAP_MODE_REFLECTION" : $_[i13.envMapMode] || "ENVMAP_MODE_REFLECTION";
}
var Q_ = { [nc]: "ENVMAP_BLENDING_MULTIPLY", [Ju]: "ENVMAP_BLENDING_MIX", [$u]: "ENVMAP_BLENDING_ADD" };
function ex(i13) {
  return i13.envMap === false ? "ENVMAP_BLENDING_NONE" : Q_[i13.combine] || "ENVMAP_BLENDING_NONE";
}
function tx(i13, e, t, n) {
  let s = i13.getContext(), r = t.defines, a = t.vertexShader, o = t.fragmentShader, l = J_(t), c = t.envMapPMREM === true ? "ENVMAP_TYPE_PMREM" : "ENVMAP_TYPE_CUBE", h = j_(t), u = ex(t), d = G_(t), f = V_(r), g = s.createProgram(), y, m, p = t.glslVersion ? "#version " + t.glslVersion + `
` : "";
  t.isRawShaderMaterial ? (y = ["#define SHADER_TYPE " + t.shaderType, "#define SHADER_NAME " + t.shaderName, f].filter(Kr).join(`
`), y.length > 0 && (y += `
`), m = ["#define SHADER_TYPE " + t.shaderType, "#define SHADER_NAME " + t.shaderName, f].filter(Kr).join(`
`), m.length > 0 && (m += `
`)) : (y = [Dd(t), "#define SHADER_TYPE " + t.shaderType, "#define SHADER_NAME " + t.shaderName, f, t.extensionClipCullDistance ? "#define USE_CLIP_DISTANCE" : "", t.batching ? "#define USE_BATCHING" : "", t.batchingColor ? "#define USE_BATCHING_COLOR" : "", t.instancing ? "#define USE_INSTANCING" : "", t.instancingColor ? "#define USE_INSTANCING_COLOR" : "", t.instancingMorph ? "#define USE_INSTANCING_MORPH" : "", t.useFog && t.fog ? "#define USE_FOG" : "", t.useFog && t.fogExp2 ? "#define FOG_EXP2" : "", t.map ? "#define USE_MAP" : "", t.envMap ? "#define USE_ENVMAP" : "", t.envMap ? "#define " + h : "", t.lightMap ? "#define USE_LIGHTMAP" : "", t.aoMap ? "#define USE_AOMAP" : "", t.bumpMap ? "#define USE_BUMPMAP" : "", t.normalMap ? "#define USE_NORMALMAP" : "", t.normalMapObjectSpace ? "#define USE_NORMALMAP_OBJECTSPACE" : "", t.normalMapTangentSpace ? "#define USE_NORMALMAP_TANGENTSPACE" : "", t.displacementMap ? "#define USE_DISPLACEMENTMAP" : "", t.emissiveMap ? "#define USE_EMISSIVEMAP" : "", t.anisotropy ? "#define USE_ANISOTROPY" : "", t.anisotropyMap ? "#define USE_ANISOTROPYMAP" : "", t.clearcoatMap ? "#define USE_CLEARCOATMAP" : "", t.clearcoatRoughnessMap ? "#define USE_CLEARCOAT_ROUGHNESSMAP" : "", t.clearcoatNormalMap ? "#define USE_CLEARCOAT_NORMALMAP" : "", t.diffuseRoughnessMap ? "#define USE_DIFFUSE_ROUGHNESSMAP" : "", t.iridescenceMap ? "#define USE_IRIDESCENCEMAP" : "", t.iridescenceThicknessMap ? "#define USE_IRIDESCENCE_THICKNESSMAP" : "", t.specularMap ? "#define USE_SPECULARMAP" : "", t.specularColorMap ? "#define USE_SPECULAR_COLORMAP" : "", t.specularIntensityMap ? "#define USE_SPECULAR_INTENSITYMAP" : "", t.roughnessMap ? "#define USE_ROUGHNESSMAP" : "", t.metalnessMap ? "#define USE_METALNESSMAP" : "", t.alphaMap ? "#define USE_ALPHAMAP" : "", t.alphaHash ? "#define USE_ALPHAHASH" : "", t.transmission ? "#define USE_TRANSMISSION" : "", t.transmissionMap ? "#define USE_TRANSMISSIONMAP" : "", t.thicknessMap ? "#define USE_THICKNESSMAP" : "", t.sheenColorMap ? "#define USE_SHEEN_COLORMAP" : "", t.sheenRoughnessMap ? "#define USE_SHEEN_ROUGHNESSMAP" : "", t.mapUv ? "#define MAP_UV " + t.mapUv : "", t.alphaMapUv ? "#define ALPHAMAP_UV " + t.alphaMapUv : "", t.lightMapUv ? "#define LIGHTMAP_UV " + t.lightMapUv : "", t.aoMapUv ? "#define AOMAP_UV " + t.aoMapUv : "", t.emissiveMapUv ? "#define EMISSIVEMAP_UV " + t.emissiveMapUv : "", t.bumpMapUv ? "#define BUMPMAP_UV " + t.bumpMapUv : "", t.normalMapUv ? "#define NORMALMAP_UV " + t.normalMapUv : "", t.displacementMapUv ? "#define DISPLACEMENTMAP_UV " + t.displacementMapUv : "", t.metalnessMapUv ? "#define METALNESSMAP_UV " + t.metalnessMapUv : "", t.roughnessMapUv ? "#define ROUGHNESSMAP_UV " + t.roughnessMapUv : "", t.anisotropyMapUv ? "#define ANISOTROPYMAP_UV " + t.anisotropyMapUv : "", t.clearcoatMapUv ? "#define CLEARCOATMAP_UV " + t.clearcoatMapUv : "", t.clearcoatNormalMapUv ? "#define CLEARCOAT_NORMALMAP_UV " + t.clearcoatNormalMapUv : "", t.clearcoatRoughnessMapUv ? "#define CLEARCOAT_ROUGHNESSMAP_UV " + t.clearcoatRoughnessMapUv : "", t.diffuseRoughnessMapUv ? "#define DIFFUSE_ROUGHNESSMAP_UV " + t.diffuseRoughnessMapUv : "", t.iridescenceMapUv ? "#define IRIDESCENCEMAP_UV " + t.iridescenceMapUv : "", t.iridescenceThicknessMapUv ? "#define IRIDESCENCE_THICKNESSMAP_UV " + t.iridescenceThicknessMapUv : "", t.sheenColorMapUv ? "#define SHEEN_COLORMAP_UV " + t.sheenColorMapUv : "", t.sheenRoughnessMapUv ? "#define SHEEN_ROUGHNESSMAP_UV " + t.sheenRoughnessMapUv : "", t.specularMapUv ? "#define SPECULARMAP_UV " + t.specularMapUv : "", t.specularColorMapUv ? "#define SPECULAR_COLORMAP_UV " + t.specularColorMapUv : "", t.specularIntensityMapUv ? "#define SPECULAR_INTENSITYMAP_UV " + t.specularIntensityMapUv : "", t.transmissionMapUv ? "#define TRANSMISSIONMAP_UV " + t.transmissionMapUv : "", t.thicknessMapUv ? "#define THICKNESSMAP_UV " + t.thicknessMapUv : "", t.vertexTangents && t.flatShading === false ? "#define USE_TANGENT" : "", t.vertexNormals ? "#define HAS_NORMAL" : "", t.vertexColors ? "#define USE_COLOR" : "", t.vertexAlphas ? "#define USE_COLOR_ALPHA" : "", t.vertexUv1s ? "#define USE_UV1" : "", t.vertexUv2s ? "#define USE_UV2" : "", t.vertexUv3s ? "#define USE_UV3" : "", t.pointsUvs ? "#define USE_POINTS_UV" : "", t.flatShading ? "#define FLAT_SHADED" : "", t.skinning ? "#define USE_SKINNING" : "", t.morphTargets ? "#define USE_MORPHTARGETS" : "", t.morphNormals && t.flatShading === false ? "#define USE_MORPHNORMALS" : "", t.morphColors ? "#define USE_MORPHCOLORS" : "", t.morphTargetsCount > 0 ? "#define MORPHTARGETS_TEXTURE_STRIDE " + t.morphTextureStride : "", t.morphTargetsCount > 0 ? "#define MORPHTARGETS_COUNT " + t.morphTargetsCount : "", t.doubleSided ? "#define DOUBLE_SIDED" : "", t.flipSided ? "#define FLIP_SIDED" : "", t.shadowMapEnabled ? "#define USE_SHADOWMAP" : "", t.shadowMapEnabled ? "#define " + l : "", t.sizeAttenuation ? "#define USE_SIZEATTENUATION" : "", t.numLightProbes > 0 ? "#define USE_LIGHT_PROBES" : "", t.logarithmicDepthBuffer ? "#define USE_LOGARITHMIC_DEPTH_BUFFER" : "", t.reversedDepthBuffer ? "#define USE_REVERSED_DEPTH_BUFFER" : "", "uniform mat4 modelMatrix;", "uniform mat4 modelViewMatrix;", "uniform mat4 projectionMatrix;", "uniform mat4 viewMatrix;", "uniform mat3 normalMatrix;", "uniform vec3 cameraPosition;", "uniform bool isOrthographic;", "#ifdef USE_INSTANCING", "	attribute mat4 instanceMatrix;", "#endif", "#ifdef USE_INSTANCING_COLOR", "	attribute vec3 instanceColor;", "#endif", "#ifdef USE_INSTANCING_MORPH", "	uniform sampler2D morphTexture;", "#endif", "attribute vec3 position;", "attribute vec3 normal;", "attribute vec2 uv;", "#ifdef USE_UV1", "	attribute vec2 uv1;", "#endif", "#ifdef USE_UV2", "	attribute vec2 uv2;", "#endif", "#ifdef USE_UV3", "	attribute vec2 uv3;", "#endif", "#ifdef USE_TANGENT", "	attribute vec4 tangent;", "#endif", "#if defined( USE_COLOR_ALPHA )", "	attribute vec4 color;", "#elif defined( USE_COLOR )", "	attribute vec3 color;", "#endif", "#ifdef USE_SKINNING", "	attribute vec4 skinIndex;", "	attribute vec4 skinWeight;", "#endif", `
`].filter(Kr).join(`
`), m = [Dd(t), "#define SHADER_TYPE " + t.shaderType, "#define SHADER_NAME " + t.shaderName, f, t.useFog && t.fog ? "#define USE_FOG" : "", t.useFog && t.fogExp2 ? "#define FOG_EXP2" : "", t.alphaToCoverage ? "#define ALPHA_TO_COVERAGE" : "", t.map ? "#define USE_MAP" : "", t.matcap ? "#define USE_MATCAP" : "", t.envMap ? "#define USE_ENVMAP" : "", t.envMap ? "#define " + c : "", t.envMap ? "#define " + h : "", t.envMap ? "#define " + u : "", t.envMapPMREM ? "#define ENVMAP_MAX_LOD " + t.envMapMaxLod + ".0" : "", t.envMapPMREM ? "#define ENVMAP_SIZE " + t.envMapSize + ".0" : "", t.lightMap ? "#define USE_LIGHTMAP" : "", t.aoMap ? "#define USE_AOMAP" : "", t.bumpMap ? "#define USE_BUMPMAP" : "", t.normalMap ? "#define USE_NORMALMAP" : "", t.normalMapObjectSpace ? "#define USE_NORMALMAP_OBJECTSPACE" : "", t.normalMapTangentSpace ? "#define USE_NORMALMAP_TANGENTSPACE" : "", t.packedNormalMap ? "#define USE_PACKED_NORMALMAP" : "", t.emissiveMap ? "#define USE_EMISSIVEMAP" : "", t.anisotropy ? "#define USE_ANISOTROPY" : "", t.anisotropyMap ? "#define USE_ANISOTROPYMAP" : "", t.clearcoat ? "#define USE_CLEARCOAT" : "", t.clearcoatMap ? "#define USE_CLEARCOATMAP" : "", t.clearcoatRoughnessMap ? "#define USE_CLEARCOAT_ROUGHNESSMAP" : "", t.clearcoatNormalMap ? "#define USE_CLEARCOAT_NORMALMAP" : "", t.diffuseRoughness ? "#define USE_DIFFUSE_ROUGHNESS" : "", t.diffuseRoughnessMap ? "#define USE_DIFFUSE_ROUGHNESSMAP" : "", t.dispersion ? "#define USE_DISPERSION" : "", t.retroreflection ? "#define USE_RETROREFLECTION" : "", t.iridescence ? "#define USE_IRIDESCENCE" : "", t.iridescenceMap ? "#define USE_IRIDESCENCEMAP" : "", t.iridescenceThicknessMap ? "#define USE_IRIDESCENCE_THICKNESSMAP" : "", t.specularMap ? "#define USE_SPECULARMAP" : "", t.specularColorMap ? "#define USE_SPECULAR_COLORMAP" : "", t.specularIntensityMap ? "#define USE_SPECULAR_INTENSITYMAP" : "", t.roughnessMap ? "#define USE_ROUGHNESSMAP" : "", t.metalnessMap ? "#define USE_METALNESSMAP" : "", t.alphaMap ? "#define USE_ALPHAMAP" : "", t.alphaTest ? "#define USE_ALPHATEST" : "", t.alphaHash ? "#define USE_ALPHAHASH" : "", t.sheen ? "#define USE_SHEEN" : "", t.sheenColorMap ? "#define USE_SHEEN_COLORMAP" : "", t.sheenRoughnessMap ? "#define USE_SHEEN_ROUGHNESSMAP" : "", t.transmission ? "#define USE_TRANSMISSION" : "", t.transmissionMap ? "#define USE_TRANSMISSIONMAP" : "", t.thicknessMap ? "#define USE_THICKNESSMAP" : "", t.vertexTangents && t.flatShading === false ? "#define USE_TANGENT" : "", t.vertexColors || t.instancingColor ? "#define USE_COLOR" : "", t.vertexAlphas || t.batchingColor ? "#define USE_COLOR_ALPHA" : "", t.vertexUv1s ? "#define USE_UV1" : "", t.vertexUv2s ? "#define USE_UV2" : "", t.vertexUv3s ? "#define USE_UV3" : "", t.pointsUvs ? "#define USE_POINTS_UV" : "", t.gradientMap ? "#define USE_GRADIENTMAP" : "", t.flatShading ? "#define FLAT_SHADED" : "", t.doubleSided ? "#define DOUBLE_SIDED" : "", t.flipSided ? "#define FLIP_SIDED" : "", t.shadowMapEnabled ? "#define USE_SHADOWMAP" : "", t.shadowMapEnabled ? "#define " + l : "", t.premultipliedAlpha ? "#define PREMULTIPLIED_ALPHA" : "", t.numLightProbes > 0 ? "#define USE_LIGHT_PROBES" : "", t.decodeVideoTexture ? "#define DECODE_VIDEO_TEXTURE" : "", t.decodeVideoTextureEmissive ? "#define DECODE_VIDEO_TEXTURE_EMISSIVE" : "", t.logarithmicDepthBuffer ? "#define USE_LOGARITHMIC_DEPTH_BUFFER" : "", t.reversedDepthBuffer ? "#define USE_REVERSED_DEPTH_BUFFER" : "", "uniform mat4 viewMatrix;", "uniform vec3 cameraPosition;", "uniform bool isOrthographic;", t.toneMapping !== On ? "#define TONE_MAPPING" : "", t.toneMapping !== On ? Ge.tonemapping_pars_fragment : "", t.toneMapping !== On ? z_("toneMapping", t.toneMapping) : "", t.dithering ? "#define DITHERING" : "", t.opaque ? "#define OPAQUE" : "", Ge.colorspace_pars_fragment, B_("linearToOutputTexel", t.outputColorSpace), H_(), t.useDepthPacking ? "#define DEPTH_PACKING " + t.depthPacking : "", `
`].filter(Kr).join(`
`)), a = Fc(a), a = Pd(a, t), a = Ld(a, t), o = Fc(o), o = Pd(o, t), o = Ld(o, t), a = Nd(a), o = Nd(o), t.isRawShaderMaterial !== true && (p = `#version 300 es
`, y = [d, "#define attribute in", "#define varying out", "#define texture2D texture"].join(`
`) + `
` + y, m = ["#define varying in", t.glslVersion === Sc ? "" : "layout(location = 0) out highp vec4 pc_fragColor;", t.glslVersion === Sc ? "" : "#define gl_FragColor pc_fragColor", "#define gl_FragDepthEXT gl_FragDepth", "#define texture2D texture", "#define textureCube texture", "#define texture2DProj textureProj", "#define texture2DLodEXT textureLod", "#define texture2DProjLodEXT textureProjLod", "#define textureCubeLodEXT textureLod", "#define texture2DGradEXT textureGrad", "#define texture2DProjGradEXT textureProjGrad", "#define textureCubeGradEXT textureGrad"].join(`
`) + `
` + m);
  let M = p + y + a, E = p + m + o, S = Rd(s, s.VERTEX_SHADER, M), w = Rd(s, s.FRAGMENT_SHADER, E);
  s.attachShader(g, S), s.attachShader(g, w), t.index0AttributeName !== void 0 ? s.bindAttribLocation(g, 0, t.index0AttributeName) : t.hasPositionAttribute === true && s.bindAttribLocation(g, 0, "position"), s.linkProgram(g);
  function A(P) {
    if (i13.debug.checkShaderErrors) {
      let D = s.getProgramInfoLog(g) || "", H = s.getShaderInfoLog(S) || "", Y = s.getShaderInfoLog(w) || "", I = D.trim(), X = H.trim(), $ = Y.trim(), G = true, ne = true;
      if (s.getProgramParameter(g, s.LINK_STATUS) === false) if (G = false, typeof i13.debug.onShaderError == "function") i13.debug.onShaderError(s, g, S, w);
      else {
        let W = Id(s, S, "vertex"), Q = Id(s, w, "fragment");
        Le("WebGLProgram: Shader Error " + s.getError() + " - VALIDATE_STATUS " + s.getProgramParameter(g, s.VALIDATE_STATUS) + `

Material Name: ` + P.name + `
Material Type: ` + P.type + `

Program Info Log: ` + I + `
` + W + `
` + Q);
      }
      else I !== "" ? Te("WebGLProgram: Program Info Log:", I) : (X === "" || $ === "") && (ne = false);
      ne && (P.diagnostics = { runnable: G, programLog: I, vertexShader: { log: X, prefix: y }, fragmentShader: { log: $, prefix: m } });
    }
    s.deleteShader(S), s.deleteShader(w), _ = new Ys(s, g), b = W_(s, g);
  }
  let _;
  this.getUniforms = function() {
    return _ === void 0 && A(this), _;
  };
  let b;
  this.getAttributes = function() {
    return b === void 0 && A(this), b;
  };
  let O = t.rendererExtensionParallelShaderCompile === false;
  return this.isReady = function() {
    return O === false && (O = s.getProgramParameter(g, D_)), O;
  }, this.destroy = function() {
    n.releaseStatesOfProgram(this), s.deleteProgram(g), this.program = void 0;
  }, this.type = t.shaderType, this.name = t.shaderName, this.id = U_++, this.cacheKey = e, this.usedTimes = 1, this.program = g, this.vertexShader = S, this.fragmentShader = w, this;
}
var nx = 0, Oc = class {
  constructor() {
    this.shaderCache = /* @__PURE__ */ new Map(), this.materialCache = /* @__PURE__ */ new Map();
  }
  update(e, t, n) {
    let s = this._getShaderCacheForMaterial(e);
    return s.has(t) === false && (s.add(t), t.usedTimes++), s.has(n) === false && (s.add(n), n.usedTimes++), this;
  }
  remove(e) {
    let t = this.materialCache.get(e);
    for (let n of t) n.usedTimes--, n.usedTimes === 0 && this.shaderCache.delete(n.code);
    return this.materialCache.delete(e), this;
  }
  getVertexShaderStage(e) {
    return this._getShaderStage(e.vertexShader);
  }
  getFragmentShaderStage(e) {
    return this._getShaderStage(e.fragmentShader);
  }
  dispose() {
    this.shaderCache.clear(), this.materialCache.clear();
  }
  _getShaderCacheForMaterial(e) {
    let t = this.materialCache, n = t.get(e);
    return n === void 0 && (n = /* @__PURE__ */ new Set(), t.set(e, n)), n;
  }
  _getShaderStage(e) {
    let t = this.shaderCache, n = t.get(e);
    return n === void 0 && (n = new Bc(e), t.set(e, n)), n;
  }
}, Bc = class {
  constructor(e) {
    this.id = nx++, this.code = e, this.usedTimes = 0;
  }
};
function ix(i13) {
  return i13 === Ti || i13 === Wr || i13 === Xr;
}
function sx(i13, e, t, n, s, r) {
  let a = new xr(), o = new Oc(), l = /* @__PURE__ */ new Set(), c = [], h = /* @__PURE__ */ new Map(), u = n.logarithmicDepthBuffer, d = { MeshDepthMaterial: "depth", MeshDistanceMaterial: "distance", MeshNormalMaterial: "normal", MeshBasicMaterial: "basic", MeshLambertMaterial: "lambert", MeshPhongMaterial: "phong", MeshToonMaterial: "toon", MeshStandardMaterial: "physical", MeshPhysicalMaterial: "physical", MeshMatcapMaterial: "matcap", LineBasicMaterial: "basic", LineDashedMaterial: "dashed", PointsMaterial: "points", ShadowMaterial: "shadow", SpriteMaterial: "sprite" };
  function f(_) {
    return l.add(_), _ === 0 ? "uv" : `uv${_}`;
  }
  function g(_, b, O, P, D, H) {
    let Y = P.fog, I = D.geometry, X = _.isMeshStandardMaterial || _.isMeshLambertMaterial || _.isMeshPhongMaterial ? P.environment : null, $ = _.isMeshStandardMaterial || _.isMeshLambertMaterial && !_.envMap || _.isMeshPhongMaterial && !_.envMap, G = e.get(_.envMap || X, $), ne = d[_.type], W = n.precision;
    _.precision !== null && (W = n.getMaxPrecision(_.precision), W !== _.precision && Te("WebGLProgram.getParameters:", _.precision, "not supported, using", W, "instead."));
    let Q = I.morphAttributes.position || I.morphAttributes.normal || I.morphAttributes.color, ee = Q !== void 0 ? Q.length : 0, Se = 0;
    I.morphAttributes.position !== void 0 && (Se = 1), I.morphAttributes.normal !== void 0 && (Se = 2), I.morphAttributes.color !== void 0 && (Se = 3);
    let Oe, Z, me, ve;
    if (ne) {
      let fe = zn[ne];
      Oe = fe.vertexShader, Z = fe.fragmentShader;
    } else {
      Oe = _.vertexShader, Z = _.fragmentShader;
      let fe = o.getVertexShaderStage(_), et = o.getFragmentShaderStage(_);
      o.update(_, fe, et), me = fe.id, ve = et.id;
    }
    let Re = i13.getRenderTarget(), ge = i13.state.buffers.depth.getReversed(), ke = D.isInstancedMesh === true, mt = D.isBatchedMesh === true, Pe = !!_.map, Qe = !!_.matcap, it = !!G, qe = it && G.isPMREMTexture === true, Pt = !!_.aoMap, vt = !!_.lightMap, Zt = !!_.bumpMap && _.wireframe === false, ct = !!_.normalMap, In = !!_.displacementMap, Et = !!_.emissiveMap, on = !!_.metalnessMap, ln = !!_.roughnessMap, cn = _.anisotropy > 0, L = _.clearcoat > 0, hn = _.diffuseRoughness > 0, at = _.dispersion > 0, ot = _.retroreflectivity > 0, de = _.iridescence > 0, yt = _.sheen > 0, Ce = _.transmission > 0, Fe = cn && !!_.anisotropyMap, T = L && !!_.clearcoatMap, x = L && !!_.clearcoatNormalMap, F = L && !!_.clearcoatRoughnessMap, te = hn && !!_.diffuseRoughnessMap, j = de && !!_.iridescenceMap, re = de && !!_.iridescenceThicknessMap, he = yt && !!_.sheenColorMap, q = yt && !!_.sheenRoughnessMap, K = !!_.specularMap, oe = !!_.specularColorMap, R = !!_.specularIntensityMap, J = Ce && !!_.transmissionMap, V = Ce && !!_.thicknessMap, le = !!_.gradientMap, se = !!_.alphaMap, ae = _.alphaTest > 0, Ae = !!_.alphaHash, He = !!_.extensions, ie = On;
    _.toneMapped && (Re === null || Re.isXRRenderTarget === true) && (ie = i13.toneMapping);
    let Ee = qe ? G.isCompressedCubeTexture ? G.image[0].mipmaps : G.mipmaps : null, ze = { shaderID: ne, shaderType: _.type, shaderName: _.name, vertexShader: Oe, fragmentShader: Z, defines: _.defines, customVertexShaderID: me, customFragmentShaderID: ve, isRawShaderMaterial: _.isRawShaderMaterial === true, glslVersion: _.glslVersion, precision: W, batching: mt, batchingColor: mt && D._colorsTexture !== null, instancing: ke, instancingColor: ke && D.instanceColor !== null, instancingMorph: ke && D.morphTexture !== null, outputColorSpace: Re === null ? i13.outputColorSpace : Re.isXRRenderTarget === true ? Re.texture.colorSpace : Ve.workingColorSpace, alphaToCoverage: !!_.alphaToCoverage, map: Pe, matcap: Qe, envMap: it, envMapMode: it && G.mapping, envMapPMREM: qe, envMapMaxLod: qe ? Ee.length - 1 : null, envMapSize: qe ? Ee[0].width : null, aoMap: Pt, lightMap: vt, bumpMap: Zt, normalMap: ct, displacementMap: In, emissiveMap: Et, normalMapObjectSpace: ct && _.normalMapType === nd, normalMapTangentSpace: ct && _.normalMapType === Zo, packedNormalMap: ct && _.normalMapType === Zo && ix(_.normalMap.format), metalnessMap: on, roughnessMap: ln, anisotropy: cn, anisotropyMap: Fe, clearcoat: L, clearcoatMap: T, clearcoatNormalMap: x, clearcoatRoughnessMap: F, diffuseRoughness: hn, diffuseRoughnessMap: te, dispersion: at, retroreflection: ot, iridescence: de, iridescenceMap: j, iridescenceThicknessMap: re, sheen: yt, sheenColorMap: he, sheenRoughnessMap: q, specularMap: K, specularColorMap: oe, specularIntensityMap: R, transmission: Ce, transmissionMap: J, thicknessMap: V, gradientMap: le, opaque: _.transparent === false && _.blending === Gs && _.alphaToCoverage === false, alphaMap: se, alphaTest: ae, alphaHash: Ae, combine: _.combine, mapUv: Pe && f(_.map.channel), aoMapUv: Pt && f(_.aoMap.channel), lightMapUv: vt && f(_.lightMap.channel), bumpMapUv: Zt && f(_.bumpMap.channel), normalMapUv: ct && f(_.normalMap.channel), displacementMapUv: In && f(_.displacementMap.channel), emissiveMapUv: Et && f(_.emissiveMap.channel), metalnessMapUv: on && f(_.metalnessMap.channel), roughnessMapUv: ln && f(_.roughnessMap.channel), anisotropyMapUv: Fe && f(_.anisotropyMap.channel), clearcoatMapUv: T && f(_.clearcoatMap.channel), clearcoatNormalMapUv: x && f(_.clearcoatNormalMap.channel), clearcoatRoughnessMapUv: F && f(_.clearcoatRoughnessMap.channel), diffuseRoughnessMapUv: te && f(_.diffuseRoughnessMap.channel), iridescenceMapUv: j && f(_.iridescenceMap.channel), iridescenceThicknessMapUv: re && f(_.iridescenceThicknessMap.channel), sheenColorMapUv: he && f(_.sheenColorMap.channel), sheenRoughnessMapUv: q && f(_.sheenRoughnessMap.channel), specularMapUv: K && f(_.specularMap.channel), specularColorMapUv: oe && f(_.specularColorMap.channel), specularIntensityMapUv: R && f(_.specularIntensityMap.channel), transmissionMapUv: J && f(_.transmissionMap.channel), thicknessMapUv: V && f(_.thicknessMap.channel), alphaMapUv: se && f(_.alphaMap.channel), vertexTangents: !!I.attributes.tangent && (ct || cn), vertexNormals: !!I.attributes.normal, vertexColors: _.vertexColors, vertexAlphas: _.vertexColors === true && !!I.attributes.color && I.attributes.color.itemSize === 4, pointsUvs: D.isPoints === true && !!I.attributes.uv && (Pe || se), fog: !!Y, useFog: _.fog === true, fogExp2: !!Y && Y.isFogExp2, flatShading: _.wireframe === false && (_.flatShading === true || I.attributes.normal === void 0 && ct === false && (_.isMeshLambertMaterial || _.isMeshPhongMaterial || _.isMeshStandardMaterial || _.isMeshPhysicalMaterial)), sizeAttenuation: _.sizeAttenuation === true, logarithmicDepthBuffer: u, reversedDepthBuffer: ge, skinning: D.isSkinnedMesh === true, hasPositionAttribute: I.attributes.position !== void 0, morphTargets: I.morphAttributes.position !== void 0, morphNormals: I.morphAttributes.normal !== void 0, morphColors: I.morphAttributes.color !== void 0, morphTargetsCount: ee, morphTextureStride: Se, numSunLights: b.sun.length, numDirLights: b.directional.length, numPointLights: b.point.length, numSpotLights: b.spot.length, numSpotLightMaps: b.spotLightMap.length, numRectAreaLights: b.rectArea.length, numHemiLights: b.hemi.length, numSunLightShadows: b.sunShadowMap.length, numDirLightShadows: b.directionalShadowMap.length, numPointLightShadows: b.pointShadowMap.length, numSpotLightShadows: b.spotShadowMap.length, numSpotLightShadowsWithMaps: b.numSpotLightShadowsWithMaps, numLightProbes: b.numLightProbes, numLightProbeGrids: H.filter((fe) => fe.texture !== null).length, numClippingPlanes: r.numPlanes, numClipIntersection: r.numIntersection, dithering: _.dithering, shadowMapEnabled: i13.shadowMap.enabled && O.length > 0, shadowMapType: i13.shadowMap.type, toneMapping: ie, decodeVideoTexture: Pe && _.map.isVideoTexture === true && Ve.getTransfer(_.map.colorSpace) === je, decodeVideoTextureEmissive: Et && _.emissiveMap.isVideoTexture === true && Ve.getTransfer(_.emissiveMap.colorSpace) === je, premultipliedAlpha: _.premultipliedAlpha, doubleSided: _.side === jt, flipSided: _.side === Dt, useDepthPacking: _.depthPacking >= 0, depthPacking: _.depthPacking || 0, index0AttributeName: _.index0AttributeName, extensionClipCullDistance: He && _.extensions.clipCullDistance === true && t.has("WEBGL_clip_cull_distance"), extensionMultiDraw: (He && _.extensions.multiDraw === true || mt) && t.has("WEBGL_multi_draw"), rendererExtensionParallelShaderCompile: t.has("KHR_parallel_shader_compile"), customProgramCacheKey: _.customProgramCacheKey() };
    return ze.vertexUv1s = l.has(1), ze.vertexUv2s = l.has(2), ze.vertexUv3s = l.has(3), l.clear(), ze;
  }
  function y(_) {
    let b = [];
    if (_.shaderID ? b.push(_.shaderID) : (b.push(_.customVertexShaderID), b.push(_.customFragmentShaderID)), _.defines !== void 0) for (let O in _.defines) b.push(O), b.push(_.defines[O]);
    return _.isRawShaderMaterial === false && (m(b, _), p(b, _), b.push(i13.outputColorSpace)), b.push(_.customProgramCacheKey), b.join();
  }
  function m(_, b) {
    _.push(b.precision), _.push(b.outputColorSpace), _.push(b.envMapMode), _.push(b.envMapPMREM), _.push(b.envMapMaxLod), _.push(b.envMapSize), _.push(b.mapUv), _.push(b.alphaMapUv), _.push(b.lightMapUv), _.push(b.aoMapUv), _.push(b.bumpMapUv), _.push(b.normalMapUv), _.push(b.displacementMapUv), _.push(b.emissiveMapUv), _.push(b.metalnessMapUv), _.push(b.roughnessMapUv), _.push(b.anisotropyMapUv), _.push(b.clearcoatMapUv), _.push(b.clearcoatNormalMapUv), _.push(b.clearcoatRoughnessMapUv), _.push(b.diffuseRoughnessMapUv), _.push(b.iridescenceMapUv), _.push(b.iridescenceThicknessMapUv), _.push(b.sheenColorMapUv), _.push(b.sheenRoughnessMapUv), _.push(b.specularMapUv), _.push(b.specularColorMapUv), _.push(b.specularIntensityMapUv), _.push(b.transmissionMapUv), _.push(b.thicknessMapUv), _.push(b.combine), _.push(b.fogExp2), _.push(b.sizeAttenuation), _.push(b.morphTargetsCount), _.push(b.numSunLights), _.push(b.numDirLights), _.push(b.numPointLights), _.push(b.numSpotLights), _.push(b.numSpotLightMaps), _.push(b.numHemiLights), _.push(b.numRectAreaLights), _.push(b.numSunLightShadows), _.push(b.numDirLightShadows), _.push(b.numPointLightShadows), _.push(b.numSpotLightShadows), _.push(b.numSpotLightShadowsWithMaps), _.push(b.numLightProbes), _.push(b.numLightProbeGrids), _.push(b.shadowMapType), _.push(b.toneMapping), _.push(b.numClippingPlanes), _.push(b.numClipIntersection), _.push(b.depthPacking);
  }
  function p(_, b) {
    a.disableAll(), b.instancing && a.enable(0), b.instancingColor && a.enable(1), b.instancingMorph && a.enable(2), b.matcap && a.enable(3), b.envMap && a.enable(4), b.normalMapObjectSpace && a.enable(5), b.normalMapTangentSpace && a.enable(6), b.clearcoat && a.enable(7), b.iridescence && a.enable(8), b.alphaTest && a.enable(9), b.vertexColors && a.enable(10), b.vertexAlphas && a.enable(11), b.vertexUv1s && a.enable(12), b.vertexUv2s && a.enable(13), b.vertexUv3s && a.enable(14), b.vertexTangents && a.enable(15), b.anisotropy && a.enable(16), b.alphaHash && a.enable(17), b.batching && a.enable(18), b.dispersion && a.enable(19), b.retroreflection && a.enable(24), b.diffuseRoughness && a.enable(25), b.batchingColor && a.enable(20), b.gradientMap && a.enable(21), b.packedNormalMap && a.enable(22), b.vertexNormals && a.enable(23), _.push(a.mask), a.disableAll(), b.fog && a.enable(0), b.useFog && a.enable(1), b.flatShading && a.enable(2), b.logarithmicDepthBuffer && a.enable(3), b.reversedDepthBuffer && a.enable(4), b.skinning && a.enable(5), b.morphTargets && a.enable(6), b.morphNormals && a.enable(7), b.morphColors && a.enable(8), b.premultipliedAlpha && a.enable(9), b.shadowMapEnabled && a.enable(10), b.doubleSided && a.enable(11), b.flipSided && a.enable(12), b.useDepthPacking && a.enable(13), b.dithering && a.enable(14), b.transmission && a.enable(15), b.sheen && a.enable(16), b.opaque && a.enable(17), b.pointsUvs && a.enable(18), b.decodeVideoTexture && a.enable(19), b.decodeVideoTextureEmissive && a.enable(20), b.alphaToCoverage && a.enable(21), b.numLightProbeGrids > 0 && a.enable(22), b.hasPositionAttribute && a.enable(23), _.push(a.mask);
  }
  function M(_) {
    let b = d[_.type], O;
    if (b) {
      let P = zn[b];
      O = md.clone(P.uniforms);
    } else O = _.uniforms;
    return O;
  }
  function E(_, b) {
    let O = h.get(b);
    return O !== void 0 ? ++O.usedTimes : (O = new tx(i13, b, _, s), c.push(O), h.set(b, O)), O;
  }
  function S(_) {
    if (--_.usedTimes === 0) {
      let b = c.indexOf(_);
      c[b] = c[c.length - 1], c.pop(), h.delete(_.cacheKey), _.destroy();
    }
  }
  function w(_) {
    o.remove(_);
  }
  function A() {
    o.dispose();
  }
  return { getParameters: g, getProgramCacheKey: y, getUniforms: M, acquireProgram: E, releaseProgram: S, releaseShaderCache: w, programs: c, dispose: A };
}
function rx() {
  let i13 = /* @__PURE__ */ new WeakMap();
  function e(a) {
    return i13.has(a);
  }
  function t(a) {
    let o = i13.get(a);
    return o === void 0 && (o = {}, i13.set(a, o)), o;
  }
  function n(a) {
    i13.delete(a);
  }
  function s(a, o, l) {
    i13.get(a)[o] = l;
  }
  function r() {
    i13 = /* @__PURE__ */ new WeakMap();
  }
  return { has: e, get: t, remove: n, update: s, dispose: r };
}
function ax(i13, e) {
  return i13.groupOrder !== e.groupOrder ? i13.groupOrder - e.groupOrder : i13.renderOrder !== e.renderOrder ? i13.renderOrder - e.renderOrder : i13.material.id !== e.material.id ? i13.material.id - e.material.id : i13.materialVariant !== e.materialVariant ? i13.materialVariant - e.materialVariant : i13.z !== e.z ? i13.z - e.z : i13.id - e.id;
}
function Ud(i13, e) {
  return i13.groupOrder !== e.groupOrder ? i13.groupOrder - e.groupOrder : i13.renderOrder !== e.renderOrder ? i13.renderOrder - e.renderOrder : i13.z !== e.z ? e.z - i13.z : i13.id - e.id;
}
function Fd() {
  let i13 = [], e = 0, t = [], n = [], s = [];
  function r() {
    e = 0, t.length = 0, n.length = 0, s.length = 0;
  }
  function a(d) {
    let f = 0;
    return d.isInstancedMesh && (f += 2), d.isSkinnedMesh && (f += 1), f;
  }
  function o(d, f, g, y, m, p) {
    let M = i13[e];
    return M === void 0 ? (M = { id: d.id, object: d, geometry: f, material: g, materialVariant: a(d), groupOrder: y, renderOrder: d.renderOrder, z: m, group: p }, i13[e] = M) : (M.id = d.id, M.object = d, M.geometry = f, M.material = g, M.materialVariant = a(d), M.groupOrder = y, M.renderOrder = d.renderOrder, M.z = m, M.group = p), e++, M;
  }
  function l(d, f, g, y, m, p, M) {
    M.reversedDepth === true && (m = -m);
    let E = o(d, f, g, y, m, p);
    g.transmission > 0 ? n.push(E) : g.transparent === true ? s.push(E) : t.push(E);
  }
  function c(d, f, g, y, m, p) {
    let M = o(d, f, g, y, m, p);
    g.transmission > 0 ? n.unshift(M) : g.transparent === true ? s.unshift(M) : t.unshift(M);
  }
  function h(d, f) {
    t.length > 1 && t.sort(d || ax), n.length > 1 && n.sort(f || Ud), s.length > 1 && s.sort(f || Ud);
  }
  function u() {
    for (let d = e, f = i13.length; d < f; d++) {
      let g = i13[d];
      if (g.id === null) break;
      g.id = null, g.object = null, g.geometry = null, g.material = null, g.group = null;
    }
  }
  return { opaque: t, transmissive: n, transparent: s, init: r, push: l, unshift: c, finish: u, sort: h };
}
function ox() {
  let i13 = /* @__PURE__ */ new WeakMap();
  function e(n, s) {
    let r = i13.get(n), a;
    return r === void 0 ? (a = new Fd(), i13.set(n, [a])) : s >= r.length ? (a = new Fd(), r.push(a)) : a = r[s], a;
  }
  function t() {
    i13 = /* @__PURE__ */ new WeakMap();
  }
  return { get: e, dispose: t };
}
function lx() {
  let i13 = {};
  return { get: function(e) {
    if (i13[e.id] !== void 0) return i13[e.id];
    let t;
    switch (e.type) {
      case "SunLight":
      case "DirectionalLight":
        t = { direction: new N(), color: new we() };
        break;
      case "SpotLight":
        t = { position: new N(), direction: new N(), color: new we(), distance: 0, coneCos: 0, penumbraCos: 0, decay: 0 };
        break;
      case "PointLight":
        t = { position: new N(), color: new we(), distance: 0, decay: 0 };
        break;
      case "HemisphereLight":
        t = { direction: new N(), skyColor: new we(), groundColor: new we() };
        break;
      case "RectAreaLight":
        t = { color: new we(), position: new N(), halfWidth: new N(), halfHeight: new N() };
        break;
    }
    return i13[e.id] = t, t;
  } };
}
function cx() {
  let i13 = {};
  return { get: function(e) {
    if (i13[e.id] !== void 0) return i13[e.id];
    let t;
    switch (e.type) {
      case "SunLight":
      case "DirectionalLight":
        t = { shadowIntensity: 1, shadowBias: 0, shadowNormalBias: 0, shadowRadius: 1, shadowMapSize: new De() };
        break;
      case "SpotLight":
        t = { shadowIntensity: 1, shadowBias: 0, shadowNormalBias: 0, shadowRadius: 1, shadowMapSize: new De() };
        break;
      case "PointLight":
        t = { shadowIntensity: 1, shadowBias: 0, shadowNormalBias: 0, shadowRadius: 1, shadowMapSize: new De(), shadowCameraNear: 1, shadowCameraFar: 1e3 };
        break;
    }
    return i13[e.id] = t, t;
  } };
}
var hx = 0;
function ux(i13, e) {
  return (e.castShadow ? 2 : 0) - (i13.castShadow ? 2 : 0) + (e.map ? 1 : 0) - (i13.map ? 1 : 0);
}
function dx(i13) {
  let e = new lx(), t = cx(), n = { version: 0, hash: { sunLength: -1, directionalLength: -1, pointLength: -1, spotLength: -1, rectAreaLength: -1, hemiLength: -1, numSunShadows: -1, numDirectionalShadows: -1, numPointShadows: -1, numSpotShadows: -1, numSpotMaps: -1, numLightProbes: -1 }, ambient: [0, 0, 0], probe: [], sun: [], sunShadow: [], sunShadowMap: [], sunShadowMatrix: [], sunShadowCascade: [], directional: [], directionalShadow: [], directionalShadowMap: [], directionalShadowMatrix: [], spot: [], spotLightMap: [], spotShadow: [], spotShadowMap: [], spotLightMatrix: [], rectArea: [], rectAreaLTC1: null, rectAreaLTC2: null, point: [], pointShadow: [], pointShadowMap: [], pointShadowMatrix: [], hemi: [], numSpotLightShadowsWithMaps: 0, numLightProbes: 0 };
  for (let c = 0; c < 9; c++) n.probe.push(new N());
  let s = new N(), r = new Ne(), a = new Ne();
  function o(c) {
    let h = 0, u = 0, d = 0;
    for (let H = 0; H < 9; H++) n.probe[H].set(0, 0, 0);
    let f = 0, g = 0, y = 0, m = 0, p = 0, M = 0, E = 0, S = 0, w = 0, A = 0, _ = 0, b = 0, O = 0, P = 0;
    c.sort(ux);
    for (let H = 0, Y = c.length; H < Y; H++) {
      let I = c[H], X = I.color, $ = I.intensity, G = I.distance, ne = null;
      if (I.shadow && I.shadow.map && (I.shadow.map.texture.format === Ti ? ne = I.shadow.map.texture : ne = I.shadow.map.depthTexture || I.shadow.map.texture), I.isAmbientLight) h += X.r * $, u += X.g * $, d += X.b * $;
      else if (I.isLightProbe) {
        for (let W = 0; W < 9; W++) n.probe[W].addScaledVector(I.sh.coefficients[W], $);
        P++;
      } else if (I.isSunLight) {
        let W = e.get(I);
        if (W.color.copy(I.color).multiplyScalar(I.intensity), I.castShadow) {
          let Q = I.shadow, ee = t.get(I);
          ee.shadowIntensity = Q.intensity, ee.shadowBias = Q.bias, ee.shadowNormalBias = Q.normalBias, ee.shadowRadius = Q.radius, ee.shadowMapSize.copy(Q.mapSize).multiply(Q.getFrameExtents()), n.sunShadow[g] = ee, n.sunShadowMap[g] = ne;
          let Se = Q.getViewportCount();
          for (let Oe = 0; Oe < Se; Oe++) n.sunShadowMatrix[y + Oe] = Q.getMatrix(Oe), n.sunShadowCascade[y + Oe] = Q._cascadeData[Oe];
          y += Se, g++;
        }
        n.sun[f] = W, f++;
      } else if (I.isDirectionalLight) {
        let W = e.get(I);
        if (W.color.copy(I.color).multiplyScalar(I.intensity), I.castShadow) {
          let Q = I.shadow, ee = t.get(I);
          ee.shadowIntensity = Q.intensity, ee.shadowBias = Q.bias, ee.shadowNormalBias = Q.normalBias, ee.shadowRadius = Q.radius, ee.shadowMapSize = Q.mapSize, n.directionalShadow[m] = ee, n.directionalShadowMap[m] = ne, n.directionalShadowMatrix[m] = I.shadow.matrix, w++;
        }
        n.directional[m] = W, m++;
      } else if (I.isSpotLight) {
        let W = e.get(I);
        W.position.setFromMatrixPosition(I.matrixWorld), W.color.copy(X).multiplyScalar($), W.distance = G, W.coneCos = Math.cos(I.angle), W.penumbraCos = Math.cos(I.angle * (1 - I.penumbra)), W.decay = I.decay, n.spot[M] = W;
        let Q = I.shadow;
        if (I.map && (n.spotLightMap[b] = I.map, b++, Q.updateMatrices(I), I.castShadow && O++), n.spotLightMatrix[M] = Q.matrix, I.castShadow) {
          let ee = t.get(I);
          ee.shadowIntensity = Q.intensity, ee.shadowBias = Q.bias, ee.shadowNormalBias = Q.normalBias, ee.shadowRadius = Q.radius, ee.shadowMapSize = Q.mapSize, n.spotShadow[M] = ee, n.spotShadowMap[M] = ne, _++;
        }
        M++;
      } else if (I.isRectAreaLight) {
        let W = e.get(I);
        W.color.copy(X).multiplyScalar($), W.halfWidth.set(I.width * 0.5, 0, 0), W.halfHeight.set(0, I.height * 0.5, 0), n.rectArea[E] = W, E++;
      } else if (I.isPointLight) {
        let W = e.get(I);
        if (W.color.copy(I.color).multiplyScalar(I.intensity), W.distance = I.distance, W.decay = I.decay, I.castShadow) {
          let Q = I.shadow, ee = t.get(I);
          ee.shadowIntensity = Q.intensity, ee.shadowBias = Q.bias, ee.shadowNormalBias = Q.normalBias, ee.shadowRadius = Q.radius, ee.shadowMapSize = Q.mapSize, ee.shadowCameraNear = Q.camera.near, ee.shadowCameraFar = Q.camera.far, n.pointShadow[p] = ee, n.pointShadowMap[p] = ne, n.pointShadowMatrix[p] = I.shadow.matrix, A++;
        }
        n.point[p] = W, p++;
      } else if (I.isHemisphereLight) {
        let W = e.get(I);
        W.skyColor.copy(I.color).multiplyScalar($), W.groundColor.copy(I.groundColor).multiplyScalar($), n.hemi[S] = W, S++;
      }
    }
    E > 0 && (i13.has("OES_texture_float_linear") === true ? (n.rectAreaLTC1 = pe.LTC_FLOAT_1, n.rectAreaLTC2 = pe.LTC_FLOAT_2) : (n.rectAreaLTC1 = pe.LTC_HALF_1, n.rectAreaLTC2 = pe.LTC_HALF_2)), n.ambient[0] = h, n.ambient[1] = u, n.ambient[2] = d;
    let D = n.hash;
    (D.sunLength !== f || D.directionalLength !== m || D.pointLength !== p || D.spotLength !== M || D.rectAreaLength !== E || D.hemiLength !== S || D.numSunShadows !== g || D.numDirectionalShadows !== w || D.numPointShadows !== A || D.numSpotShadows !== _ || D.numSpotMaps !== b || D.numLightProbes !== P) && (n.sun.length = f, n.directional.length = m, n.spot.length = M, n.rectArea.length = E, n.point.length = p, n.hemi.length = S, n.sunShadow.length = g, n.sunShadowMap.length = g, n.sunShadowMatrix.length = y, n.sunShadowCascade.length = y, n.directionalShadow.length = w, n.directionalShadowMap.length = w, n.directionalShadowMatrix.length = w, n.pointShadow.length = A, n.pointShadowMap.length = A, n.pointShadowMatrix.length = A, n.spotShadow.length = _, n.spotShadowMap.length = _, n.spotLightMatrix.length = _ + b - O, n.spotLightMap.length = b, n.numSpotLightShadowsWithMaps = O, n.numLightProbes = P, D.sunLength = f, D.directionalLength = m, D.pointLength = p, D.spotLength = M, D.rectAreaLength = E, D.hemiLength = S, D.numSunShadows = g, D.numDirectionalShadows = w, D.numPointShadows = A, D.numSpotShadows = _, D.numSpotMaps = b, D.numLightProbes = P, n.version = hx++);
  }
  function l(c, h) {
    let u = 0, d = 0, f = 0, g = 0, y = 0, m = 0, p = h.matrixWorldInverse;
    for (let M = 0, E = c.length; M < E; M++) {
      let S = c[M];
      if (S.isSunLight) {
        let w = n.sun[u];
        w.direction.setFromMatrixPosition(S.matrixWorld), w.direction.transformDirection(p), u++;
      } else if (S.isDirectionalLight) {
        let w = n.directional[d];
        w.direction.setFromMatrixPosition(S.matrixWorld), s.setFromMatrixPosition(S.target.matrixWorld), w.direction.sub(s), w.direction.transformDirection(p), d++;
      } else if (S.isSpotLight) {
        let w = n.spot[g];
        w.position.setFromMatrixPosition(S.matrixWorld), w.position.applyMatrix4(p), w.direction.setFromMatrixPosition(S.matrixWorld), s.setFromMatrixPosition(S.target.matrixWorld), w.direction.sub(s), w.direction.transformDirection(p), g++;
      } else if (S.isRectAreaLight) {
        let w = n.rectArea[y];
        w.position.setFromMatrixPosition(S.matrixWorld), w.position.applyMatrix4(p), a.identity(), r.copy(S.matrixWorld), r.premultiply(p), a.extractRotation(r), w.halfWidth.set(S.width * 0.5, 0, 0), w.halfHeight.set(0, S.height * 0.5, 0), w.halfWidth.applyMatrix4(a), w.halfHeight.applyMatrix4(a), y++;
      } else if (S.isPointLight) {
        let w = n.point[f];
        w.position.setFromMatrixPosition(S.matrixWorld), w.position.applyMatrix4(p), f++;
      } else if (S.isHemisphereLight) {
        let w = n.hemi[m];
        w.direction.setFromMatrixPosition(S.matrixWorld), w.direction.transformDirection(p), m++;
      }
    }
  }
  return { setup: o, setupView: l, state: n };
}
function Od(i13) {
  let e = new dx(i13), t = [], n = [], s = [];
  function r(u) {
    h.camera = u, t.length = 0, n.length = 0, s.length = 0;
  }
  function a(u) {
    u.isLightProbeGrid ? s.push(u) : t.push(u);
  }
  function o(u) {
    n.push(u);
  }
  function l() {
    e.setup(t), s.sort((u, d) => u.priority - d.priority || u.id - d.id);
  }
  function c(u) {
    e.setupView(t, u);
  }
  let h = { lightsArray: t, shadowsArray: n, lightProbeGridArray: s, camera: null, lights: e, transmissionRenderTarget: {}, textureUnits: 0 };
  return { init: r, state: h, setupLights: l, setupLightsView: c, pushLight: a, pushShadow: o };
}
function fx(i13) {
  let e = /* @__PURE__ */ new WeakMap();
  function t(s, r = 0) {
    let a = e.get(s), o;
    return a === void 0 ? (o = new Od(i13), e.set(s, [o])) : r >= a.length ? (o = new Od(i13), a.push(o)) : o = a[r], o;
  }
  function n() {
    e = /* @__PURE__ */ new WeakMap();
  }
  return { get: t, dispose: n };
}
var px = `void main() {
	gl_Position = vec4( position, 1.0 );
}`, mx = `uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`, gx = [new N(1, 0, 0), new N(-1, 0, 0), new N(0, 1, 0), new N(0, -1, 0), new N(0, 0, 1), new N(0, 0, -1)], _x = [new N(0, -1, 0), new N(0, -1, 0), new N(0, 0, 1), new N(0, 0, -1), new N(0, -1, 0), new N(0, -1, 0)], Bd = new Ne(), Yr = new N(), Lc = new N();
function xx(i13, e, t) {
  let n = new Mi(), s = new De(), r = new De(), a = new tt(), o = new Ka(), l = new Za(), c = {}, h = t.maxTextureSize, u = { [Fn]: Dt, [Dt]: Fn, [jt]: jt }, d = new rn({ defines: { VSM_SAMPLES: 8 }, uniforms: { shadow_pass: { value: null }, resolution: { value: new De() }, radius: { value: 4 } }, vertexShader: px, fragmentShader: mx }), f = d.clone();
  f.defines.HORIZONTAL_PASS = 1;
  let g = new Nt();
  g.setAttribute("position", new xt(new Float32Array([-1, -1, 0.5, 3, -1, 0.5, -1, 3, 0.5]), 3));
  let y = new ft(g, d), m = this;
  this.enabled = false, this.autoUpdate = true, this.needsUpdate = false, this.type = kr;
  let p = this.type;
  this.render = function(A, _, b) {
    if (m.enabled === false || m.autoUpdate === false && m.needsUpdate === false || A.length === 0) return;
    this.type === Pu && (Te("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."), this.type = kr);
    let O = i13.getRenderTarget(), P = i13.getActiveCubeFace(), D = i13.getActiveMipmapLevel(), H = i13.state;
    H.setBlending($i), H.buffers.depth.getReversed() === true ? H.buffers.color.setClear(0, 0, 0, 0) : H.buffers.color.setClear(1, 1, 1, 1), H.buffers.depth.setTest(true), H.setScissorTest(false);
    let Y = p !== this.type;
    Y && _.traverse(function(I) {
      I.material && (Array.isArray(I.material) ? I.material.forEach((X) => X.needsUpdate = true) : I.material.needsUpdate = true);
    });
    for (let I = 0, X = A.length; I < X; I++) {
      let $ = A[I], G = $.shadow;
      if (G === void 0) {
        Te("WebGLShadowMap:", $, "has no shadow.");
        continue;
      }
      if (G.autoUpdate === false && G.needsUpdate === false) continue;
      s.copy(G.mapSize);
      let ne = G.getFrameExtents();
      s.multiply(ne), r.copy(G.mapSize), (s.x > h || s.y > h) && (s.x > h && (r.x = Math.floor(h / ne.x), s.x = r.x * ne.x, G.mapSize.x = r.x), s.y > h && (r.y = Math.floor(h / ne.y), s.y = r.y * ne.y, G.mapSize.y = r.y));
      let W = i13.state.buffers.depth.getReversed();
      if (G.camera._reversedDepth = W, G.map === null || Y === true) {
        if (G.map !== null && (G.map.depthTexture !== null && (G.map.depthTexture.dispose(), G.map.depthTexture = null), G.map.dispose()), this.type === Hs) {
          if ($.isPointLight) {
            Te("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");
            continue;
          }
          G.map = new nn(s.x, s.y, { format: Ti, type: En, minFilter: St, magFilter: St, generateMipmaps: false }), G.map.texture.name = $.name + ".shadowMap", G.map.depthTexture = new ni(s.x, s.y, an), G.map.depthTexture.name = $.name + ".shadowMapDepth", G.map.depthTexture.format = Qn, G.map.depthTexture.compareFunction = null, G.map.depthTexture.minFilter = pt, G.map.depthTexture.magFilter = pt;
        } else $.isPointLight ? (G.map = new Zr(s.x), G.map.depthTexture = new Cr(s.x, An)) : (G.map = new nn(s.x, s.y), G.map.depthTexture = new ni(s.x, s.y, An)), G.map.depthTexture.name = $.name + ".shadowMap", G.map.depthTexture.format = Qn, this.type === kr ? (G.map.depthTexture.compareFunction = W ? vc : xc, G.map.depthTexture.minFilter = St, G.map.depthTexture.magFilter = St) : (G.map.depthTexture.compareFunction = null, G.map.depthTexture.minFilter = pt, G.map.depthTexture.magFilter = pt);
        G.camera.updateProjectionMatrix();
      }
      G.map.isWebGLCubeRenderTarget !== true && (G.map.width !== s.x || G.map.height !== s.y) && G.map.setSize(s.x, s.y);
      let Q = G.map.isWebGLCubeRenderTarget ? 6 : G.getViewportCount();
      $.isPointLight !== true && G.updateMatrices($, b);
      let ee = (G.camera.layers.mask & 4294967294) !== 0 ? G.camera.layers : b.layers;
      for (let Se = 0; Se < Q; Se++) {
        let Oe = G.getCamera(Se);
        if ($.isPointLight) {
          let Z = G.camera, me = G.matrix, ve = $.distance || Z.far;
          ve !== Z.far && (Z.far = ve, Z.updateProjectionMatrix()), Yr.setFromMatrixPosition($.matrixWorld), Z.position.copy(Yr), Lc.copy(Z.position), Lc.add(gx[Se]), Z.up.copy(_x[Se]), Z.lookAt(Lc), Z.updateMatrixWorld(), me.makeTranslation(-Yr.x, -Yr.y, -Yr.z), Bd.multiplyMatrices(Z.projectionMatrix, Z.matrixWorldInverse), G._frustum.setFromProjectionMatrix(Bd, Z.coordinateSystem, Z.reversedDepth);
        }
        if (G.map.isWebGLCubeRenderTarget) i13.setRenderTarget(G.map, Se), i13.clear();
        else {
          Se === 0 && (i13.setRenderTarget(G.map), i13.clear());
          let Z = G.getViewport(Se);
          a.set(r.x * Z.x, r.y * Z.y, r.x * Z.z, r.y * Z.w), H.viewport(a);
        }
        n = G.getFrustum(Se), S(_, b, Oe, $, ee, this.type);
      }
      G.isPointLightShadow !== true && this.type === Hs && M(G, b), G.needsUpdate = false;
    }
    p = this.type, m.needsUpdate = false, i13.setRenderTarget(O, P, D);
  };
  function M(A, _) {
    let b = e.update(y);
    d.defines.VSM_SAMPLES !== A.blurSamples && (d.defines.VSM_SAMPLES = A.blurSamples, f.defines.VSM_SAMPLES = A.blurSamples, d.needsUpdate = true, f.needsUpdate = true), A.mapPass === null ? A.mapPass = new nn(s.x, s.y, { format: Ti, type: En }) : (A.mapPass.width !== A.map.width || A.mapPass.height !== A.map.height) && A.mapPass.setSize(A.map.width, A.map.height), d.uniforms.shadow_pass.value = A.map.depthTexture, d.uniforms.resolution.value.set(A.map.width, A.map.height), d.uniforms.radius.value = A.radius, i13.setRenderTarget(A.mapPass), i13.clear(), i13.renderBufferDirect(_, null, b, d, y, null), f.uniforms.shadow_pass.value = A.mapPass.texture, f.uniforms.resolution.value.set(A.map.width, A.map.height), f.uniforms.radius.value = A.radius, i13.setRenderTarget(A.map), i13.clear(), i13.renderBufferDirect(_, null, b, f, y, null);
  }
  function E(A, _, b, O) {
    let P = null, D = b.isPointLight === true ? A.customDistanceMaterial : A.customDepthMaterial;
    if (D !== void 0) P = D;
    else if (P = b.isPointLight === true ? l : o, i13.localClippingEnabled && _.clipShadows === true && Array.isArray(_.clippingPlanes) && _.clippingPlanes.length !== 0 || _.displacementMap && _.displacementScale !== 0 || _.alphaMap && _.alphaTest > 0 || _.map && _.alphaTest > 0 || _.alphaToCoverage === true) {
      let H = P.uuid, Y = _.uuid, I = c[H];
      I === void 0 && (I = {}, c[H] = I);
      let X = I[Y];
      X === void 0 && (X = P.clone(), I[Y] = X, _.addEventListener("dispose", w)), P = X;
    }
    if (P.visible = _.visible, P.wireframe = _.wireframe, O === Hs ? P.side = _.shadowSide !== null ? _.shadowSide : _.side : P.side = _.shadowSide !== null ? _.shadowSide : u[_.side], P.alphaMap = _.alphaMap, P.alphaTest = _.alphaToCoverage === true ? 0.5 : _.alphaTest, P.map = _.map, P.clipShadows = _.clipShadows, P.clippingPlanes = _.clippingPlanes, P.clipIntersection = _.clipIntersection, P.displacementMap = _.displacementMap, P.displacementScale = _.displacementScale, P.displacementBias = _.displacementBias, P.wireframeLinewidth = _.wireframeLinewidth, P.linewidth = _.linewidth, b.isPointLight === true && P.isMeshDistanceMaterial === true) {
      let H = i13.properties.get(P);
      H.light = b;
    }
    return P;
  }
  function S(A, _, b, O, P, D) {
    if (A.visible === false) return;
    if (A.layers.test(P) && (A.isMesh || A.isLine || A.isPoints) && (A.castShadow || A.receiveShadow && D === Hs) && (!A.frustumCulled || A.intersectsFrustum(n))) {
      A.modelViewMatrix.multiplyMatrices(b.matrixWorldInverse, A.matrixWorld);
      let I = e.update(A), X = A.material;
      if (Array.isArray(X)) {
        let $ = I.groups;
        for (let G = 0, ne = $.length; G < ne; G++) {
          let W = $[G], Q = X[W.materialIndex];
          if (Q && Q.visible) {
            let ee = E(A, Q, O, D);
            A.onBeforeShadow(i13, A, _, b, I, ee, W), i13.renderBufferDirect(b, null, I, ee, A, W), A.onAfterShadow(i13, A, _, b, I, ee, W);
          }
        }
      } else if (X.visible) {
        let $ = E(A, X, O, D);
        A.onBeforeShadow(i13, A, _, b, I, $, null), i13.renderBufferDirect(b, null, I, $, A, null), A.onAfterShadow(i13, A, _, b, I, $, null);
      }
    }
    let Y = A.children;
    for (let I = 0, X = Y.length; I < X; I++) S(Y[I], _, b, O, P, D);
  }
  function w(A) {
    A.target.removeEventListener("dispose", w);
    for (let b in c) {
      let O = c[b], P = A.target.uuid;
      P in O && (O[P].dispose(), delete O[P]);
    }
  }
}
function vx(i13, e) {
  function t() {
    let R = false, J = new tt(), V = null, le = new tt(0, 0, 0, 0);
    return { setMask: function(se) {
      V !== se && !R && (i13.colorMask(se, se, se, se), V = se);
    }, setLocked: function(se) {
      R = se;
    }, setClear: function(se, ae, Ae, He, ie) {
      ie === true && (se *= He, ae *= He, Ae *= He), J.set(se, ae, Ae, He), le.equals(J) === false && (i13.clearColor(se, ae, Ae, He), le.copy(J));
    }, reset: function() {
      R = false, V = null, le.set(-1, 0, 0, 0);
    } };
  }
  function n() {
    let R = false, J = false, V = null, le = null, se = null;
    return { setReversed: function(ae) {
      if (J !== ae) {
        let Ae = e.get("EXT_clip_control");
        ae ? Ae.clipControlEXT(Ae.LOWER_LEFT_EXT, Ae.ZERO_TO_ONE_EXT) : Ae.clipControlEXT(Ae.LOWER_LEFT_EXT, Ae.NEGATIVE_ONE_TO_ONE_EXT), J = ae;
        let He = se;
        se = null, this.setClear(He);
      }
    }, getReversed: function() {
      return J;
    }, setTest: function(ae) {
      ae ? ge(i13.DEPTH_TEST) : ke(i13.DEPTH_TEST);
    }, setMask: function(ae) {
      V !== ae && !R && (i13.depthMask(ae), V = ae);
    }, setFunc: function(ae) {
      if (J && (ae = dd[ae]), le !== ae) {
        switch (ae) {
          case Da:
            i13.depthFunc(i13.NEVER);
            break;
          case Ua:
            i13.depthFunc(i13.ALWAYS);
            break;
          case Fa:
            i13.depthFunc(i13.LESS);
            break;
          case Ts:
            i13.depthFunc(i13.LEQUAL);
            break;
          case Oa:
            i13.depthFunc(i13.EQUAL);
            break;
          case Ba:
            i13.depthFunc(i13.GEQUAL);
            break;
          case ka:
            i13.depthFunc(i13.GREATER);
            break;
          case za:
            i13.depthFunc(i13.NOTEQUAL);
            break;
          default:
            i13.depthFunc(i13.LEQUAL);
        }
        le = ae;
      }
    }, setLocked: function(ae) {
      R = ae;
    }, setClear: function(ae) {
      se !== ae && (se = ae, J && (ae = 1 - ae), i13.clearDepth(ae));
    }, reset: function() {
      R = false, V = null, le = null, se = null, J = false;
    } };
  }
  function s() {
    let R = false, J = null, V = null, le = null, se = null, ae = null, Ae = null, He = null, ie = null;
    return { setTest: function(Ee) {
      R || (Ee ? ge(i13.STENCIL_TEST) : ke(i13.STENCIL_TEST));
    }, setMask: function(Ee) {
      J !== Ee && !R && (i13.stencilMask(Ee), J = Ee);
    }, setFunc: function(Ee, ze, fe) {
      (V !== Ee || le !== ze || se !== fe) && (i13.stencilFunc(Ee, ze, fe), V = Ee, le = ze, se = fe);
    }, setOp: function(Ee, ze, fe) {
      (ae !== Ee || Ae !== ze || He !== fe) && (i13.stencilOp(Ee, ze, fe), ae = Ee, Ae = ze, He = fe);
    }, setLocked: function(Ee) {
      R = Ee;
    }, setClear: function(Ee) {
      ie !== Ee && (i13.clearStencil(Ee), ie = Ee);
    }, reset: function() {
      R = false, J = null, V = null, le = null, se = null, ae = null, Ae = null, He = null, ie = null;
    } };
  }
  let r = new t(), a = new n(), o = new s(), l = {}, c = /* @__PURE__ */ new WeakMap(), h = {}, u = {}, d = {}, f = /* @__PURE__ */ new WeakMap(), g = [], y = null, m = false, p = null, M = null, E = null, S = null, w = null, A = null, _ = null, b = new we(0, 0, 0), O = 0, P = false, D = null, H = null, Y = null, I = null, X = null, $ = i13.getParameter(i13.MAX_COMBINED_TEXTURE_IMAGE_UNITS), G = false, ne = 0, W = i13.getParameter(i13.VERSION);
  W.indexOf("WebGL") !== -1 ? (ne = parseFloat(/^WebGL (\d)/.exec(W)[1]), G = ne >= 1) : W.indexOf("OpenGL ES") !== -1 && (ne = parseFloat(/^OpenGL ES (\d)/.exec(W)[1]), G = ne >= 2);
  let Q = null, ee = {}, Se = i13.getParameter(i13.SCISSOR_BOX), Oe = i13.getParameter(i13.VIEWPORT), Z = new tt().fromArray(Se), me = new tt().fromArray(Oe);
  function ve(R, J, V, le) {
    let se = new Uint8Array(4), ae = i13.createTexture();
    i13.bindTexture(R, ae), i13.texParameteri(R, i13.TEXTURE_MIN_FILTER, i13.NEAREST), i13.texParameteri(R, i13.TEXTURE_MAG_FILTER, i13.NEAREST);
    for (let Ae = 0; Ae < V; Ae++) R === i13.TEXTURE_3D || R === i13.TEXTURE_2D_ARRAY ? i13.texImage3D(J, 0, i13.RGBA, 1, 1, le, 0, i13.RGBA, i13.UNSIGNED_BYTE, se) : i13.texImage2D(J + Ae, 0, i13.RGBA, 1, 1, 0, i13.RGBA, i13.UNSIGNED_BYTE, se);
    return ae;
  }
  let Re = {};
  Re[i13.TEXTURE_2D] = ve(i13.TEXTURE_2D, i13.TEXTURE_2D, 1), Re[i13.TEXTURE_CUBE_MAP] = ve(i13.TEXTURE_CUBE_MAP, i13.TEXTURE_CUBE_MAP_POSITIVE_X, 6), Re[i13.TEXTURE_2D_ARRAY] = ve(i13.TEXTURE_2D_ARRAY, i13.TEXTURE_2D_ARRAY, 1, 1), Re[i13.TEXTURE_3D] = ve(i13.TEXTURE_3D, i13.TEXTURE_3D, 1, 1), r.setClear(0, 0, 0, 1), a.setClear(1), o.setClear(0), ge(i13.DEPTH_TEST), a.setFunc(Ts), Zt(false), ct($l), ge(i13.CULL_FACE), Pt($i);
  function ge(R) {
    h[R] !== true && (i13.enable(R), h[R] = true);
  }
  function ke(R) {
    h[R] !== false && (i13.disable(R), h[R] = false);
  }
  function mt(R, J) {
    return d[R] !== J ? (i13.bindFramebuffer(R, J), d[R] = J, R === i13.DRAW_FRAMEBUFFER && (d[i13.FRAMEBUFFER] = J), R === i13.FRAMEBUFFER && (d[i13.DRAW_FRAMEBUFFER] = J), true) : false;
  }
  function Pe(R, J) {
    let V = g, le = false;
    if (R) {
      V = f.get(J), V === void 0 && (V = [], f.set(J, V));
      let se = R.textures;
      if (V.length !== se.length || V[0] !== i13.COLOR_ATTACHMENT0) {
        for (let ae = 0, Ae = se.length; ae < Ae; ae++) V[ae] = i13.COLOR_ATTACHMENT0 + ae;
        V.length = se.length, le = true;
      }
    } else V[0] !== i13.BACK && (V[0] = i13.BACK, le = true);
    le && i13.drawBuffers(V);
  }
  function Qe(R) {
    return y !== R ? (i13.useProgram(R), y = R, true) : false;
  }
  let it = { [ji]: i13.FUNC_ADD, [Nu]: i13.FUNC_SUBTRACT, [Du]: i13.FUNC_REVERSE_SUBTRACT };
  it[Uu] = i13.MIN, it[Fu] = i13.MAX;
  let qe = { [Ou]: i13.ZERO, [Bu]: i13.ONE, [ku]: i13.SRC_COLOR, [ec]: i13.SRC_ALPHA, [Xu]: i13.SRC_ALPHA_SATURATE, [Vu]: i13.DST_COLOR, [Hu]: i13.DST_ALPHA, [zu]: i13.ONE_MINUS_SRC_COLOR, [tc]: i13.ONE_MINUS_SRC_ALPHA, [Wu]: i13.ONE_MINUS_DST_COLOR, [Gu]: i13.ONE_MINUS_DST_ALPHA, [qu]: i13.CONSTANT_COLOR, [Yu]: i13.ONE_MINUS_CONSTANT_COLOR, [Ku]: i13.CONSTANT_ALPHA, [Zu]: i13.ONE_MINUS_CONSTANT_ALPHA };
  function Pt(R, J, V, le, se, ae, Ae, He, ie, Ee) {
    if (R === $i) {
      m === true && (ke(i13.BLEND), m = false);
      return;
    }
    if (m === false && (ge(i13.BLEND), m = true), R !== Lu) {
      if (R !== p || Ee !== P) {
        if ((M !== ji || w !== ji) && (i13.blendEquation(i13.FUNC_ADD), M = ji, w = ji), Ee) switch (R) {
          case Gs:
            i13.blendFuncSeparate(i13.ONE, i13.ONE_MINUS_SRC_ALPHA, i13.ONE, i13.ONE_MINUS_SRC_ALPHA);
            break;
          case bi:
            i13.blendFunc(i13.ONE, i13.ONE);
            break;
          case jl:
            i13.blendFuncSeparate(i13.ZERO, i13.ONE_MINUS_SRC_COLOR, i13.ZERO, i13.ONE);
            break;
          case Ql:
            i13.blendFuncSeparate(i13.DST_COLOR, i13.ONE_MINUS_SRC_ALPHA, i13.ZERO, i13.ONE);
            break;
          default:
            Le("WebGLState: Invalid blending: ", R);
            break;
        }
        else switch (R) {
          case Gs:
            i13.blendFuncSeparate(i13.SRC_ALPHA, i13.ONE_MINUS_SRC_ALPHA, i13.ONE, i13.ONE_MINUS_SRC_ALPHA);
            break;
          case bi:
            i13.blendFuncSeparate(i13.SRC_ALPHA, i13.ONE, i13.ONE, i13.ONE);
            break;
          case jl:
            Le("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");
            break;
          case Ql:
            Le("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");
            break;
          default:
            Le("WebGLState: Invalid blending: ", R);
            break;
        }
        E = null, S = null, A = null, _ = null, b.set(0, 0, 0), O = 0, p = R, P = Ee;
      }
      return;
    }
    se = se || J, ae = ae || V, Ae = Ae || le, (J !== M || se !== w) && (i13.blendEquationSeparate(it[J], it[se]), M = J, w = se), (V !== E || le !== S || ae !== A || Ae !== _) && (i13.blendFuncSeparate(qe[V], qe[le], qe[ae], qe[Ae]), E = V, S = le, A = ae, _ = Ae), (He.equals(b) === false || ie !== O) && (i13.blendColor(He.r, He.g, He.b, ie), b.copy(He), O = ie), p = R, P = false;
  }
  function vt(R, J) {
    R.side === jt ? ke(i13.CULL_FACE) : ge(i13.CULL_FACE);
    let V = R.side === Dt;
    J && (V = !V), Zt(V), R.blending === Gs && R.transparent === false ? Pt($i) : Pt(R.blending, R.blendEquation, R.blendSrc, R.blendDst, R.blendEquationAlpha, R.blendSrcAlpha, R.blendDstAlpha, R.blendColor, R.blendAlpha, R.premultipliedAlpha), a.setFunc(R.depthFunc), a.setTest(R.depthTest), a.setMask(R.depthWrite), r.setMask(R.colorWrite);
    let le = R.stencilWrite;
    o.setTest(le), le && (o.setMask(R.stencilWriteMask), o.setFunc(R.stencilFunc, R.stencilRef, R.stencilFuncMask), o.setOp(R.stencilFail, R.stencilZFail, R.stencilZPass)), Et(R.polygonOffset, R.polygonOffsetFactor, R.polygonOffsetUnits), R.alphaToCoverage === true ? ge(i13.SAMPLE_ALPHA_TO_COVERAGE) : ke(i13.SAMPLE_ALPHA_TO_COVERAGE);
  }
  function Zt(R) {
    D !== R && (R ? i13.frontFace(i13.CW) : i13.frontFace(i13.CCW), D = R);
  }
  function ct(R) {
    R !== Cu ? (ge(i13.CULL_FACE), R !== H && (R === $l ? i13.cullFace(i13.BACK) : R === Iu ? i13.cullFace(i13.FRONT) : i13.cullFace(i13.FRONT_AND_BACK))) : ke(i13.CULL_FACE), H = R;
  }
  function In(R) {
    R !== Y && (G && i13.lineWidth(R), Y = R);
  }
  function Et(R, J, V) {
    R ? (ge(i13.POLYGON_OFFSET_FILL), (I !== J || X !== V) && (I = J, X = V, a.getReversed() && (J = -J, V = -V), i13.polygonOffset(J, V))) : ke(i13.POLYGON_OFFSET_FILL);
  }
  function on(R) {
    R ? ge(i13.SCISSOR_TEST) : ke(i13.SCISSOR_TEST);
  }
  function ln(R) {
    R === void 0 && (R = i13.TEXTURE0 + $ - 1), Q !== R && (i13.activeTexture(R), Q = R);
  }
  function cn(R, J, V) {
    V === void 0 && (Q === null ? V = i13.TEXTURE0 + $ - 1 : V = Q);
    let le = ee[V];
    le === void 0 && (le = { type: void 0, texture: void 0 }, ee[V] = le), (le.type !== R || le.texture !== J) && (Q !== V && (i13.activeTexture(V), Q = V), i13.bindTexture(R, J || Re[R]), le.type = R, le.texture = J);
  }
  function L() {
    let R = ee[Q];
    R !== void 0 && R.type !== void 0 && (i13.bindTexture(R.type, null), R.type = void 0, R.texture = void 0);
  }
  function hn() {
    try {
      i13.compressedTexImage2D(...arguments);
    } catch (R) {
      Le("WebGLState:", R);
    }
  }
  function at() {
    try {
      i13.compressedTexImage3D(...arguments);
    } catch (R) {
      Le("WebGLState:", R);
    }
  }
  function ot() {
    try {
      i13.texSubImage2D(...arguments);
    } catch (R) {
      Le("WebGLState:", R);
    }
  }
  function de() {
    try {
      i13.texSubImage3D(...arguments);
    } catch (R) {
      Le("WebGLState:", R);
    }
  }
  function yt() {
    try {
      i13.compressedTexSubImage2D(...arguments);
    } catch (R) {
      Le("WebGLState:", R);
    }
  }
  function Ce() {
    try {
      i13.compressedTexSubImage3D(...arguments);
    } catch (R) {
      Le("WebGLState:", R);
    }
  }
  function Fe() {
    try {
      i13.texStorage2D(...arguments);
    } catch (R) {
      Le("WebGLState:", R);
    }
  }
  function T() {
    try {
      i13.texStorage3D(...arguments);
    } catch (R) {
      Le("WebGLState:", R);
    }
  }
  function x() {
    try {
      i13.texImage2D(...arguments);
    } catch (R) {
      Le("WebGLState:", R);
    }
  }
  function F() {
    try {
      i13.texImage3D(...arguments);
    } catch (R) {
      Le("WebGLState:", R);
    }
  }
  function te(R) {
    return u[R] !== void 0 ? u[R] : i13.getParameter(R);
  }
  function j(R, J) {
    u[R] !== J && (i13.pixelStorei(R, J), u[R] = J);
  }
  function re(R) {
    Z.equals(R) === false && (i13.scissor(R.x, R.y, R.z, R.w), Z.copy(R));
  }
  function he(R) {
    me.equals(R) === false && (i13.viewport(R.x, R.y, R.z, R.w), me.copy(R));
  }
  function q(R, J) {
    let V = c.get(J);
    V === void 0 && (V = /* @__PURE__ */ new WeakMap(), c.set(J, V));
    let le = V.get(R);
    le === void 0 && (le = i13.getUniformBlockIndex(J, R.name), i13.uniformBlockBinding(J, le, le), V.set(R, le));
  }
  function K(R, J, V) {
    let se = c.get(J).get(R);
    l[se] !== V && (i13.bindBufferBase(i13.UNIFORM_BUFFER, se, V), l[se] = V);
  }
  function oe() {
    i13.disable(i13.BLEND), i13.disable(i13.CULL_FACE), i13.disable(i13.DEPTH_TEST), i13.disable(i13.POLYGON_OFFSET_FILL), i13.disable(i13.SCISSOR_TEST), i13.disable(i13.STENCIL_TEST), i13.disable(i13.SAMPLE_ALPHA_TO_COVERAGE), i13.blendEquation(i13.FUNC_ADD), i13.blendFunc(i13.ONE, i13.ZERO), i13.blendFuncSeparate(i13.ONE, i13.ZERO, i13.ONE, i13.ZERO), i13.blendColor(0, 0, 0, 0), i13.colorMask(true, true, true, true), i13.clearColor(0, 0, 0, 0), i13.depthMask(true), i13.depthFunc(i13.LESS), a.setReversed(false), i13.clearDepth(1), i13.stencilMask(4294967295), i13.stencilFunc(i13.ALWAYS, 0, 4294967295), i13.stencilOp(i13.KEEP, i13.KEEP, i13.KEEP), i13.clearStencil(0), i13.cullFace(i13.BACK), i13.frontFace(i13.CCW), i13.polygonOffset(0, 0), i13.activeTexture(i13.TEXTURE0), i13.bindFramebuffer(i13.FRAMEBUFFER, null), i13.bindFramebuffer(i13.DRAW_FRAMEBUFFER, null), i13.bindFramebuffer(i13.READ_FRAMEBUFFER, null), i13.useProgram(null), i13.lineWidth(1), i13.scissor(0, 0, i13.canvas.width, i13.canvas.height), i13.viewport(0, 0, i13.canvas.width, i13.canvas.height), i13.pixelStorei(i13.PACK_ALIGNMENT, 4), i13.pixelStorei(i13.UNPACK_ALIGNMENT, 4), i13.pixelStorei(i13.UNPACK_FLIP_Y_WEBGL, false), i13.pixelStorei(i13.UNPACK_PREMULTIPLY_ALPHA_WEBGL, false), i13.pixelStorei(i13.UNPACK_COLORSPACE_CONVERSION_WEBGL, i13.BROWSER_DEFAULT_WEBGL), i13.pixelStorei(i13.PACK_ROW_LENGTH, 0), i13.pixelStorei(i13.PACK_SKIP_PIXELS, 0), i13.pixelStorei(i13.PACK_SKIP_ROWS, 0), i13.pixelStorei(i13.UNPACK_ROW_LENGTH, 0), i13.pixelStorei(i13.UNPACK_IMAGE_HEIGHT, 0), i13.pixelStorei(i13.UNPACK_SKIP_PIXELS, 0), i13.pixelStorei(i13.UNPACK_SKIP_ROWS, 0), i13.pixelStorei(i13.UNPACK_SKIP_IMAGES, 0), h = {}, u = {}, Q = null, ee = {}, d = {}, l = {}, f = /* @__PURE__ */ new WeakMap(), g = [], y = null, m = false, p = null, M = null, E = null, S = null, w = null, A = null, _ = null, b = new we(0, 0, 0), O = 0, P = false, D = null, H = null, Y = null, I = null, X = null, Z.set(0, 0, i13.canvas.width, i13.canvas.height), me.set(0, 0, i13.canvas.width, i13.canvas.height), r.reset(), a.reset(), o.reset();
  }
  return { buffers: { color: r, depth: a, stencil: o }, enable: ge, disable: ke, bindFramebuffer: mt, drawBuffers: Pe, useProgram: Qe, setBlending: Pt, setMaterial: vt, setFlipSided: Zt, setCullFace: ct, setLineWidth: In, setPolygonOffset: Et, setScissorTest: on, activeTexture: ln, bindTexture: cn, unbindTexture: L, compressedTexImage2D: hn, compressedTexImage3D: at, texImage2D: x, texImage3D: F, pixelStorei: j, getParameter: te, updateUBOMapping: q, uniformBlockBinding: K, texStorage2D: Fe, texStorage3D: T, texSubImage2D: ot, texSubImage3D: de, compressedTexSubImage2D: yt, compressedTexSubImage3D: Ce, scissor: re, viewport: he, reset: oe };
}
function yx(i13, e, t, n, s, r, a) {
  let o = e.has("WEBGL_multisampled_render_to_texture") ? e.get("WEBGL_multisampled_render_to_texture") : null, l = typeof navigator > "u" ? false : /OculusBrowser/g.test(navigator.userAgent), c = new De(), h = /* @__PURE__ */ new WeakMap(), u = /* @__PURE__ */ new Set(), d, f = /* @__PURE__ */ new WeakMap(), g = /* @__PURE__ */ new Set(), y = new FinalizationRegistry((T) => g.delete(T)), m = false;
  try {
    m = typeof OffscreenCanvas < "u" && new OffscreenCanvas(1, 1).getContext("2d") !== null;
  } catch (e2) {
  }
  function p(T, x) {
    return m ? new OffscreenCanvas(T, x) : ws("canvas");
  }
  function M(T, x, F) {
    let te = 1, j = Fe(T);
    if ((j.width > F || j.height > F) && (te = F / Math.max(j.width, j.height)), te < 1) if (typeof HTMLImageElement < "u" && T instanceof HTMLImageElement || typeof HTMLCanvasElement < "u" && T instanceof HTMLCanvasElement || typeof ImageBitmap < "u" && T instanceof ImageBitmap || typeof VideoFrame < "u" && T instanceof VideoFrame) {
      let re = Math.floor(te * j.width), he = Math.floor(te * j.height);
      d === void 0 && (d = p(re, he));
      let q = x ? p(re, he) : d;
      return q.width = re, q.height = he, q.getContext("2d").drawImage(T, 0, 0, re, he), Te("WebGLRenderer: Texture has been resized from (" + j.width + "x" + j.height + ") to (" + re + "x" + he + ")."), q;
    } else return "data" in T && Te("WebGLRenderer: Image in DataTexture is too big (" + j.width + "x" + j.height + ")."), T;
    return T;
  }
  function E(T) {
    return T.generateMipmaps;
  }
  function S(T) {
    i13.generateMipmap(T);
  }
  function w(T) {
    return T.isWebGLCubeRenderTarget ? i13.TEXTURE_CUBE_MAP : T.isWebGL3DRenderTarget ? i13.TEXTURE_3D : T.isWebGLArrayRenderTarget || T.isCompressedArrayTexture ? i13.TEXTURE_2D_ARRAY : i13.TEXTURE_2D;
  }
  function A(T, x, F, te, j, re = false) {
    if (T !== null) {
      if (i13[T] !== void 0) return i13[T];
      Te("WebGLRenderer: Attempt to use non-existing WebGL internal format '" + T + "'");
    }
    let he;
    te && (he = e.get("EXT_texture_norm16"), he || Te("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));
    let q = x;
    if (x === i13.RED && (F === i13.FLOAT && (q = i13.R32F), F === i13.HALF_FLOAT && (q = i13.R16F), F === i13.UNSIGNED_BYTE && (q = i13.R8), F === i13.UNSIGNED_SHORT && he && (q = he.R16_EXT), F === i13.SHORT && he && (q = he.R16_SNORM_EXT)), x === i13.RED_INTEGER && (F === i13.UNSIGNED_BYTE && (q = i13.R8UI), F === i13.UNSIGNED_SHORT && (q = i13.R16UI), F === i13.UNSIGNED_INT && (q = i13.R32UI), F === i13.BYTE && (q = i13.R8I), F === i13.SHORT && (q = i13.R16I), F === i13.INT && (q = i13.R32I)), x === i13.RG && (F === i13.FLOAT && (q = i13.RG32F), F === i13.HALF_FLOAT && (q = i13.RG16F), F === i13.UNSIGNED_BYTE && (q = i13.RG8), F === i13.UNSIGNED_SHORT && he && (q = he.RG16_EXT), F === i13.SHORT && he && (q = he.RG16_SNORM_EXT)), x === i13.RG_INTEGER && (F === i13.UNSIGNED_BYTE && (q = i13.RG8UI), F === i13.UNSIGNED_SHORT && (q = i13.RG16UI), F === i13.UNSIGNED_INT && (q = i13.RG32UI), F === i13.BYTE && (q = i13.RG8I), F === i13.SHORT && (q = i13.RG16I), F === i13.INT && (q = i13.RG32I)), x === i13.RGB_INTEGER && (F === i13.UNSIGNED_BYTE && (q = i13.RGB8UI), F === i13.UNSIGNED_SHORT && (q = i13.RGB16UI), F === i13.UNSIGNED_INT && (q = i13.RGB32UI), F === i13.BYTE && (q = i13.RGB8I), F === i13.SHORT && (q = i13.RGB16I), F === i13.INT && (q = i13.RGB32I)), x === i13.RGBA_INTEGER && (F === i13.UNSIGNED_BYTE && (q = i13.RGBA8UI), F === i13.UNSIGNED_SHORT && (q = i13.RGBA16UI), F === i13.UNSIGNED_INT && (q = i13.RGBA32UI), F === i13.BYTE && (q = i13.RGBA8I), F === i13.SHORT && (q = i13.RGBA16I), F === i13.INT && (q = i13.RGBA32I)), x === i13.RGB && (F === i13.UNSIGNED_SHORT && he && (q = he.RGB16_EXT), F === i13.SHORT && he && (q = he.RGB16_SNORM_EXT), F === i13.UNSIGNED_INT_5_9_9_9_REV && (q = i13.RGB9_E5), F === i13.UNSIGNED_INT_10F_11F_11F_REV && (q = i13.R11F_G11F_B10F)), x === i13.RGBA) {
      let K = re ? mr : Ve.getTransfer(j);
      F === i13.FLOAT && (q = i13.RGBA32F), F === i13.HALF_FLOAT && (q = i13.RGBA16F), F === i13.UNSIGNED_BYTE && (q = K === je ? i13.SRGB8_ALPHA8 : i13.RGBA8), F === i13.UNSIGNED_SHORT && he && (q = he.RGBA16_EXT), F === i13.SHORT && he && (q = he.RGBA16_SNORM_EXT), F === i13.UNSIGNED_SHORT_4_4_4_4 && (q = i13.RGBA4), F === i13.UNSIGNED_SHORT_5_5_5_1 && (q = i13.RGB5_A1);
    }
    return (q === i13.R16F || q === i13.R32F || q === i13.RG16F || q === i13.RG32F || q === i13.RGBA16F || q === i13.RGBA32F) && e.get("EXT_color_buffer_float"), q;
  }
  function _(T, x) {
    let F;
    return T ? x === null || x === An || x === ts ? F = i13.DEPTH24_STENCIL8 : x === an ? F = i13.DEPTH32F_STENCIL8 : x === Xs && (F = i13.DEPTH24_STENCIL8, Te("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")) : x === null || x === An || x === ts ? F = i13.DEPTH_COMPONENT24 : x === an ? F = i13.DEPTH_COMPONENT32F : x === Xs && (F = i13.DEPTH_COMPONENT16), F;
  }
  function b(T, x) {
    return E(T) === true || T.isFramebufferTexture && T.minFilter !== pt && T.minFilter !== St ? Math.log2(Math.max(x.width, x.height)) + 1 : T.mipmaps.length > 0 ? T.mipmaps.length : T.isCompressedTexture && Array.isArray(T.image) ? x.mipmaps.length : 1;
  }
  function O(T) {
    let x = new WeakRef(T);
    n.get(T).__ref = x, g.add(x), y.register(T, x, x);
  }
  function P(T) {
    let x = n.get(T).__ref;
    x !== void 0 && (g.delete(x), y.unregister(x));
  }
  function D(T) {
    Y(T.target);
  }
  function H(T) {
    I(T.target);
  }
  function Y(T) {
    T.removeEventListener("dispose", D), P(T), $(T), T.isVideoTexture && h.delete(T), T.isHTMLTexture && u.delete(T);
  }
  function I(T) {
    T.removeEventListener("dispose", H), P(T), ne(T);
  }
  function X() {
    for (let T of g) {
      let x = T.deref();
      x !== void 0 && (x.isRenderTarget === true ? I(x) : Y(x));
    }
    g.clear(), u.clear();
  }
  function $(T) {
    let x = n.get(T);
    if (x.__webglInit === void 0) return;
    let F = T.source, te = f.get(F);
    if (te) {
      let j = te[x.__cacheKey];
      j.usedTimes--, j.usedTimes === 0 && G(T), Object.keys(te).length === 0 && f.delete(F);
    }
    n.remove(T);
  }
  function G(T) {
    let x = n.get(T);
    i13.deleteTexture(x.__webglTexture);
    let F = T.source, te = f.get(F);
    delete te[x.__cacheKey], a.memory.textures--;
  }
  function ne(T) {
    let x = n.get(T);
    x.__depthDisposeCallback && x.__depthDisposeCallback();
    let F = T.depthTexture;
    if (F && F.renderTarget === T && Y(F), T.isWebGLCubeRenderTarget) for (let j = 0; j < 6; j++) {
      if (Array.isArray(x.__webglFramebuffer[j])) for (let re = 0; re < x.__webglFramebuffer[j].length; re++) i13.deleteFramebuffer(x.__webglFramebuffer[j][re]);
      else i13.deleteFramebuffer(x.__webglFramebuffer[j]);
      x.__webglDepthbuffer && i13.deleteRenderbuffer(x.__webglDepthbuffer[j]);
    }
    else {
      if (Array.isArray(x.__webglFramebuffer)) for (let j = 0; j < x.__webglFramebuffer.length; j++) i13.deleteFramebuffer(x.__webglFramebuffer[j]);
      else i13.deleteFramebuffer(x.__webglFramebuffer);
      if (x.__webglDepthbuffer && i13.deleteRenderbuffer(x.__webglDepthbuffer), x.__webglMultisampledFramebuffer && i13.deleteFramebuffer(x.__webglMultisampledFramebuffer), x.__webglColorRenderbuffer) for (let j = 0; j < x.__webglColorRenderbuffer.length; j++) x.__webglColorRenderbuffer[j] && i13.deleteRenderbuffer(x.__webglColorRenderbuffer[j]);
      x.__webglDepthRenderbuffer && i13.deleteRenderbuffer(x.__webglDepthRenderbuffer);
    }
    let te = T.textures;
    for (let j = 0, re = te.length; j < re; j++) {
      let he = n.get(te[j]);
      he.__webglTexture && (i13.deleteTexture(he.__webglTexture), a.memory.textures--), n.remove(te[j]);
    }
    n.remove(T);
  }
  let W = 0;
  function Q() {
    W = 0;
  }
  function ee() {
    return W;
  }
  function Se(T) {
    W = T;
  }
  function Oe() {
    let T = W;
    return T >= s.maxTextures && Te("WebGLTextures: Trying to use " + (T + 1) + " texture units while this GPU supports only " + s.maxTextures), W += 1, T;
  }
  function Z(T) {
    let x = [];
    return x.push(T.wrapS), x.push(T.wrapT), x.push(T.wrapR || 0), x.push(T.magFilter), x.push(T.minFilter), x.push(T.anisotropy), x.push(T.internalFormat), x.push(T.format), x.push(T.type), x.push(T.generateMipmaps), x.push(T.mipmapsAutoUpdate), x.push(T.premultiplyAlpha), x.push(T.flipY), x.push(T.unpackAlignment), x.push(T.colorSpace), x.join();
  }
  function me(T, x) {
    let F = n.get(T);
    if (T.isVideoTexture && yt(T), T.isRenderTargetTexture === false && T.isExternalTexture !== true && T.version > 0 && F.__version !== T.version) {
      let te = T.image;
      if (te === null) Te("WebGLRenderer: Texture marked for update but no image data found.");
      else if (te.complete === false) Te("WebGLRenderer: Texture marked for update but image is incomplete");
      else {
        vt(F, T, x);
        return;
      }
    } else T.isExternalTexture && (F.__webglTexture = T.sourceTexture ? T.sourceTexture : null);
    t.bindTexture(i13.TEXTURE_2D, F.__webglTexture, i13.TEXTURE0 + x);
  }
  function ve(T, x) {
    let F = n.get(T);
    if (T.isRenderTargetTexture === false && T.version > 0 && F.__version !== T.version) {
      vt(F, T, x);
      return;
    } else T.isExternalTexture && (F.__webglTexture = T.sourceTexture ? T.sourceTexture : null);
    t.bindTexture(i13.TEXTURE_2D_ARRAY, F.__webglTexture, i13.TEXTURE0 + x);
  }
  function Re(T, x) {
    let F = n.get(T);
    if (T.isRenderTargetTexture === false && T.version > 0 && F.__version !== T.version) {
      vt(F, T, x);
      return;
    }
    t.bindTexture(i13.TEXTURE_3D, F.__webglTexture, i13.TEXTURE0 + x);
  }
  function ge(T, x) {
    let F = n.get(T);
    if (T.version > 0 && F.__version !== T.version) {
      Zt(F, T, x);
      return;
    }
    t.bindTexture(i13.TEXTURE_CUBE_MAP, F.__webglTexture, i13.TEXTURE0 + x);
  }
  let ke = { [Nn]: i13.REPEAT, [dn]: i13.CLAMP_TO_EDGE, [As]: i13.MIRRORED_REPEAT }, mt = { [pt]: i13.NEAREST, [oo]: i13.NEAREST_MIPMAP_NEAREST, [es]: i13.NEAREST_MIPMAP_LINEAR, [St]: i13.LINEAR, [Ws]: i13.LINEAR_MIPMAP_NEAREST, [pn]: i13.LINEAR_MIPMAP_LINEAR }, Pe = { [sd]: i13.NEVER, [yc]: i13.ALWAYS, [rd]: i13.LESS, [xc]: i13.LEQUAL, [ad]: i13.EQUAL, [vc]: i13.GEQUAL, [od]: i13.GREATER, [ld]: i13.NOTEQUAL };
  function Qe(T, x) {
    if (x.type === an && e.has("OES_texture_float_linear") === false && (x.magFilter === St || x.magFilter === Ws || x.magFilter === es || x.magFilter === pn || x.minFilter === St || x.minFilter === Ws || x.minFilter === es || x.minFilter === pn) && Te("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."), i13.texParameteri(T, i13.TEXTURE_WRAP_S, ke[x.wrapS]), i13.texParameteri(T, i13.TEXTURE_WRAP_T, ke[x.wrapT]), (T === i13.TEXTURE_3D || T === i13.TEXTURE_2D_ARRAY) && i13.texParameteri(T, i13.TEXTURE_WRAP_R, ke[x.wrapR]), i13.texParameteri(T, i13.TEXTURE_MAG_FILTER, mt[x.magFilter]), i13.texParameteri(T, i13.TEXTURE_MIN_FILTER, mt[x.minFilter]), x.compareFunction && (i13.texParameteri(T, i13.TEXTURE_COMPARE_MODE, i13.COMPARE_REF_TO_TEXTURE), i13.texParameteri(T, i13.TEXTURE_COMPARE_FUNC, Pe[x.compareFunction])), e.has("EXT_texture_filter_anisotropic") === true) {
      if (x.magFilter === pt || x.minFilter !== es && x.minFilter !== pn || x.type === an && e.has("OES_texture_float_linear") === false) return;
      if (x.anisotropy > 1 || n.get(x).__currentAnisotropy) {
        let F = e.get("EXT_texture_filter_anisotropic");
        i13.texParameterf(T, F.TEXTURE_MAX_ANISOTROPY_EXT, Math.min(x.anisotropy, s.getMaxAnisotropy())), n.get(x).__currentAnisotropy = x.anisotropy;
      }
    }
  }
  function it(T, x) {
    let F = false;
    T.__webglInit === void 0 && (T.__webglInit = true, x.addEventListener("dispose", D), O(x));
    let te = x.source, j = f.get(te);
    j === void 0 && (j = {}, f.set(te, j));
    let re = Z(x);
    if (re !== T.__cacheKey) {
      j[re] === void 0 && (j[re] = { texture: i13.createTexture(), usedTimes: 0 }, a.memory.textures++, F = true), j[re].usedTimes++;
      let he = j[T.__cacheKey];
      he !== void 0 && (j[T.__cacheKey].usedTimes--, he.usedTimes === 0 && G(x)), T.__cacheKey = re, T.__webglTexture = j[re].texture;
    }
    return F;
  }
  function qe(T, x, F) {
    return Math.floor(Math.floor(T / F) / x);
  }
  function Pt(T, x, F, te) {
    let re = T.updateRanges;
    if (re.length === 0) t.texSubImage2D(i13.TEXTURE_2D, 0, 0, 0, x.width, x.height, F, te, x.data);
    else {
      re.sort((R, J) => R.start - J.start);
      let he = 0;
      for (let R = 1; R < re.length; R++) {
        let J = re[he], V = re[R], le = J.start + J.count, se = qe(V.start, x.width, 4), ae = qe(J.start, x.width, 4);
        V.start <= le + 1 && se === ae && qe(V.start + V.count - 1, x.width, 4) === se ? J.count = Math.max(J.count, V.start + V.count - J.start) : (++he, re[he] = V);
      }
      re.length = he + 1;
      let q = t.getParameter(i13.UNPACK_ROW_LENGTH), K = t.getParameter(i13.UNPACK_SKIP_PIXELS), oe = t.getParameter(i13.UNPACK_SKIP_ROWS);
      t.pixelStorei(i13.UNPACK_ROW_LENGTH, x.width);
      for (let R = 0, J = re.length; R < J; R++) {
        let V = re[R], le = Math.floor(V.start / 4), se = Math.ceil(V.count / 4), ae = le % x.width, Ae = Math.floor(le / x.width), He = se, ie = 1;
        t.pixelStorei(i13.UNPACK_SKIP_PIXELS, ae), t.pixelStorei(i13.UNPACK_SKIP_ROWS, Ae), t.texSubImage2D(i13.TEXTURE_2D, 0, ae, Ae, He, ie, F, te, x.data);
      }
      T.clearUpdateRanges(), t.pixelStorei(i13.UNPACK_ROW_LENGTH, q), t.pixelStorei(i13.UNPACK_SKIP_PIXELS, K), t.pixelStorei(i13.UNPACK_SKIP_ROWS, oe);
    }
  }
  function vt(T, x, F) {
    let te = i13.TEXTURE_2D;
    (x.isDataArrayTexture || x.isCompressedArrayTexture) && (te = i13.TEXTURE_2D_ARRAY), x.isData3DTexture && (te = i13.TEXTURE_3D);
    let j = it(T, x), re = x.source;
    t.bindTexture(te, T.__webglTexture, i13.TEXTURE0 + F);
    let he = n.get(re);
    if (re.version !== he.__version || j === true) {
      if (t.activeTexture(i13.TEXTURE0 + F), (typeof ImageBitmap < "u" && x.image instanceof ImageBitmap) === false) {
        let ie = Ve.getPrimaries(Ve.workingColorSpace), Ee = x.colorSpace === wn ? null : Ve.getPrimaries(x.colorSpace), ze = x.colorSpace === wn || ie === Ee ? i13.NONE : i13.BROWSER_DEFAULT_WEBGL;
        t.pixelStorei(i13.UNPACK_FLIP_Y_WEBGL, x.flipY), t.pixelStorei(i13.UNPACK_PREMULTIPLY_ALPHA_WEBGL, x.premultiplyAlpha), t.pixelStorei(i13.UNPACK_COLORSPACE_CONVERSION_WEBGL, ze);
      }
      t.pixelStorei(i13.UNPACK_ALIGNMENT, x.unpackAlignment);
      let K = M(x.image, false, s.maxTextureSize);
      K = Ce(x, K);
      let oe = r.convert(x.format, x.colorSpace), R = r.convert(x.type), J = A(x.internalFormat, oe, R, x.normalized, x.colorSpace, x.isVideoTexture);
      Qe(te, x);
      let V, le = x.mipmaps, se = x.isVideoTexture !== true, ae = he.__version === void 0 || j === true, Ae = re.dataReady, He = b(x, K);
      if (x.isDepthTexture) J = _(x.format === ci, x.type), ae && (se ? t.texStorage2D(i13.TEXTURE_2D, 1, J, K.width, K.height) : t.texImage2D(i13.TEXTURE_2D, 0, J, K.width, K.height, 0, oe, R, null));
      else if (x.isDataTexture) if (le.length > 0) {
        se && ae && t.texStorage2D(i13.TEXTURE_2D, He, J, le[0].width, le[0].height);
        for (let ie = 0, Ee = le.length; ie < Ee; ie++) V = le[ie], se ? Ae && t.texSubImage2D(i13.TEXTURE_2D, ie, 0, 0, V.width, V.height, oe, R, V.data) : t.texImage2D(i13.TEXTURE_2D, ie, J, V.width, V.height, 0, oe, R, V.data);
        x.generateMipmaps = false;
      } else se ? (ae && t.texStorage2D(i13.TEXTURE_2D, He, J, K.width, K.height), Ae && Pt(x, K, oe, R)) : t.texImage2D(i13.TEXTURE_2D, 0, J, K.width, K.height, 0, oe, R, K.data);
      else if (x.isCompressedTexture) if (x.isCompressedArrayTexture) {
        se && ae && t.texStorage3D(i13.TEXTURE_2D_ARRAY, He, J, le[0].width, le[0].height, K.depth);
        for (let ie = 0, Ee = le.length; ie < Ee; ie++) if (V = le[ie], x.format !== mn) if (oe !== null) if (se) {
          if (Ae) if (x.layerUpdates.size > 0) {
            let ze = Ic(V.width, V.height, x.format, x.type);
            for (let fe of x.layerUpdates) {
              let et = V.data.subarray(fe * ze / V.data.BYTES_PER_ELEMENT, (fe + 1) * ze / V.data.BYTES_PER_ELEMENT);
              t.compressedTexSubImage3D(i13.TEXTURE_2D_ARRAY, ie, 0, 0, fe, V.width, V.height, 1, oe, et);
            }
          } else t.compressedTexSubImage3D(i13.TEXTURE_2D_ARRAY, ie, 0, 0, 0, V.width, V.height, K.depth, oe, V.data);
        } else t.compressedTexImage3D(i13.TEXTURE_2D_ARRAY, ie, J, V.width, V.height, K.depth, 0, V.data, 0, 0);
        else Te("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");
        else se ? Ae && t.texSubImage3D(i13.TEXTURE_2D_ARRAY, ie, 0, 0, 0, V.width, V.height, K.depth, oe, R, V.data) : t.texImage3D(i13.TEXTURE_2D_ARRAY, ie, J, V.width, V.height, K.depth, 0, oe, R, V.data);
        x.layerUpdates.size > 0 && x.clearLayerUpdates();
      } else {
        se && ae && t.texStorage2D(i13.TEXTURE_2D, He, J, le[0].width, le[0].height);
        for (let ie = 0, Ee = le.length; ie < Ee; ie++) V = le[ie], x.format !== mn ? oe !== null ? se ? Ae && t.compressedTexSubImage2D(i13.TEXTURE_2D, ie, 0, 0, V.width, V.height, oe, V.data) : t.compressedTexImage2D(i13.TEXTURE_2D, ie, J, V.width, V.height, 0, V.data) : Te("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()") : se ? Ae && t.texSubImage2D(i13.TEXTURE_2D, ie, 0, 0, V.width, V.height, oe, R, V.data) : t.texImage2D(i13.TEXTURE_2D, ie, J, V.width, V.height, 0, oe, R, V.data);
      }
      else if (x.isDataArrayTexture) if (se) {
        if (ae && t.texStorage3D(i13.TEXTURE_2D_ARRAY, He, J, K.width, K.height, K.depth), Ae) if (x.layerUpdates.size > 0) {
          let ie = Ic(K.width, K.height, x.format, x.type);
          for (let Ee of x.layerUpdates) {
            let ze = K.data.subarray(Ee * ie / K.data.BYTES_PER_ELEMENT, (Ee + 1) * ie / K.data.BYTES_PER_ELEMENT);
            t.texSubImage3D(i13.TEXTURE_2D_ARRAY, 0, 0, 0, Ee, K.width, K.height, 1, oe, R, ze);
          }
          x.clearLayerUpdates();
        } else t.texSubImage3D(i13.TEXTURE_2D_ARRAY, 0, 0, 0, 0, K.width, K.height, K.depth, oe, R, K.data);
      } else t.texImage3D(i13.TEXTURE_2D_ARRAY, 0, J, K.width, K.height, K.depth, 0, oe, R, K.data);
      else if (x.isData3DTexture) se ? (ae && t.texStorage3D(i13.TEXTURE_3D, He, J, K.width, K.height, K.depth), Ae && t.texSubImage3D(i13.TEXTURE_3D, 0, 0, 0, 0, K.width, K.height, K.depth, oe, R, K.data)) : t.texImage3D(i13.TEXTURE_3D, 0, J, K.width, K.height, K.depth, 0, oe, R, K.data);
      else if (x.isFramebufferTexture) {
        if (ae) if (se) t.texStorage2D(i13.TEXTURE_2D, He, J, K.width, K.height);
        else {
          let ie = K.width, Ee = K.height;
          for (let ze = 0; ze < He; ze++) t.texImage2D(i13.TEXTURE_2D, ze, J, ie, Ee, 0, oe, R, null), ie >>= 1, Ee >>= 1;
        }
      } else if (x.isHTMLTexture) {
        if ("texElementImage2D" in i13) {
          let ie = i13.canvas;
          if (ie.hasAttribute("layoutsubtree") || ie.setAttribute("layoutsubtree", "true"), K.parentNode !== ie) {
            ie.appendChild(K), u.add(x), ie.onpaint = (Ee) => {
              let ze = Ee.changedElements;
              for (let fe of u) ze.includes(fe.image) && (fe.needsUpdate = true);
            }, ie.requestPaint();
            return;
          }
          if (i13.texElementImage2D.length === 3) i13.texElementImage2D(i13.TEXTURE_2D, i13.RGBA8, K);
          else {
            let ze = i13.RGBA, fe = i13.RGBA, et = i13.UNSIGNED_BYTE;
            i13.texElementImage2D(i13.TEXTURE_2D, 0, ze, fe, et, K);
          }
          i13.texParameteri(i13.TEXTURE_2D, i13.TEXTURE_MIN_FILTER, i13.LINEAR), i13.texParameteri(i13.TEXTURE_2D, i13.TEXTURE_WRAP_S, i13.CLAMP_TO_EDGE), i13.texParameteri(i13.TEXTURE_2D, i13.TEXTURE_WRAP_T, i13.CLAMP_TO_EDGE);
        }
      } else if (le.length > 0) {
        if (se && ae) {
          let ie = Fe(le[0]);
          t.texStorage2D(i13.TEXTURE_2D, He, J, ie.width, ie.height);
        }
        for (let ie = 0, Ee = le.length; ie < Ee; ie++) V = le[ie], se ? Ae && t.texSubImage2D(i13.TEXTURE_2D, ie, 0, 0, oe, R, V) : t.texImage2D(i13.TEXTURE_2D, ie, J, oe, R, V);
        x.generateMipmaps = false;
      } else if (se) {
        if (ae) {
          let ie = Fe(K);
          t.texStorage2D(i13.TEXTURE_2D, He, J, ie.width, ie.height);
        }
        Ae && t.texSubImage2D(i13.TEXTURE_2D, 0, 0, 0, oe, R, K);
      } else t.texImage2D(i13.TEXTURE_2D, 0, J, oe, R, K);
      E(x) && x.mipmapsAutoUpdate === true && S(te), he.__version = re.version, x.onUpdate && x.onUpdate(x);
    }
    T.__version = x.version;
  }
  function Zt(T, x, F) {
    if (x.image.length !== 6) return;
    let te = it(T, x), j = x.source;
    t.bindTexture(i13.TEXTURE_CUBE_MAP, T.__webglTexture, i13.TEXTURE0 + F);
    let re = n.get(j);
    if (j.version !== re.__version || te === true) {
      t.activeTexture(i13.TEXTURE0 + F);
      let he = Ve.getPrimaries(Ve.workingColorSpace), q = x.colorSpace === wn ? null : Ve.getPrimaries(x.colorSpace), K = x.colorSpace === wn || he === q ? i13.NONE : i13.BROWSER_DEFAULT_WEBGL;
      t.pixelStorei(i13.UNPACK_FLIP_Y_WEBGL, x.flipY), t.pixelStorei(i13.UNPACK_PREMULTIPLY_ALPHA_WEBGL, x.premultiplyAlpha), t.pixelStorei(i13.UNPACK_ALIGNMENT, x.unpackAlignment), t.pixelStorei(i13.UNPACK_COLORSPACE_CONVERSION_WEBGL, K);
      let oe = x.isCompressedTexture || x.image[0].isCompressedTexture, R = x.image[0] && x.image[0].isDataTexture, J = [];
      for (let fe = 0; fe < 6; fe++) !oe && !R ? J[fe] = M(x.image[fe], true, s.maxCubemapSize) : J[fe] = R ? x.image[fe].image : x.image[fe], J[fe] = Ce(x, J[fe]);
      let V = J[0], le = r.convert(x.format, x.colorSpace), se = r.convert(x.type), ae = A(x.internalFormat, le, se, x.normalized, x.colorSpace), Ae = x.isVideoTexture !== true, He = re.__version === void 0 || te === true, ie = j.dataReady, Ee = b(x, V);
      Qe(i13.TEXTURE_CUBE_MAP, x);
      let ze;
      if (x.isDepthTexture) {
        if (ae = _(x.format === ci, x.type), He) if (Ae) t.texStorage2D(i13.TEXTURE_CUBE_MAP, 1, ae, V.width, V.height);
        else for (let fe = 0; fe < 6; fe++) t.texImage2D(i13.TEXTURE_CUBE_MAP_POSITIVE_X + fe, 0, ae, V.width, V.height, 0, le, se, null);
      } else if (oe) {
        Ae && He && t.texStorage2D(i13.TEXTURE_CUBE_MAP, Ee, ae, V.width, V.height);
        for (let fe = 0; fe < 6; fe++) {
          ze = J[fe].mipmaps;
          for (let et = 0; et < ze.length; et++) {
            let wt = ze[et];
            x.format !== mn ? le !== null ? Ae ? ie && t.compressedTexSubImage2D(i13.TEXTURE_CUBE_MAP_POSITIVE_X + fe, et, 0, 0, wt.width, wt.height, le, wt.data) : t.compressedTexImage2D(i13.TEXTURE_CUBE_MAP_POSITIVE_X + fe, et, ae, wt.width, wt.height, 0, wt.data) : Te("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()") : Ae ? ie && t.texSubImage2D(i13.TEXTURE_CUBE_MAP_POSITIVE_X + fe, et, 0, 0, wt.width, wt.height, le, se, wt.data) : t.texImage2D(i13.TEXTURE_CUBE_MAP_POSITIVE_X + fe, et, ae, wt.width, wt.height, 0, le, se, wt.data);
          }
        }
      } else {
        if (ze = x.mipmaps, Ae && He) {
          ze.length > 0 && Ee++;
          let fe = Fe(J[0]);
          t.texStorage2D(i13.TEXTURE_CUBE_MAP, Ee, ae, fe.width, fe.height);
        }
        for (let fe = 0; fe < 6; fe++) if (R) {
          Ae ? ie && t.texSubImage2D(i13.TEXTURE_CUBE_MAP_POSITIVE_X + fe, 0, 0, 0, J[fe].width, J[fe].height, le, se, J[fe].data) : t.texImage2D(i13.TEXTURE_CUBE_MAP_POSITIVE_X + fe, 0, ae, J[fe].width, J[fe].height, 0, le, se, J[fe].data);
          for (let et = 0; et < ze.length; et++) {
            let ui = ze[et].image[fe].image;
            Ae ? ie && t.texSubImage2D(i13.TEXTURE_CUBE_MAP_POSITIVE_X + fe, et + 1, 0, 0, ui.width, ui.height, le, se, ui.data) : t.texImage2D(i13.TEXTURE_CUBE_MAP_POSITIVE_X + fe, et + 1, ae, ui.width, ui.height, 0, le, se, ui.data);
          }
        } else {
          Ae ? ie && t.texSubImage2D(i13.TEXTURE_CUBE_MAP_POSITIVE_X + fe, 0, 0, 0, le, se, J[fe]) : t.texImage2D(i13.TEXTURE_CUBE_MAP_POSITIVE_X + fe, 0, ae, le, se, J[fe]);
          for (let et = 0; et < ze.length; et++) {
            let wt = ze[et];
            Ae ? ie && t.texSubImage2D(i13.TEXTURE_CUBE_MAP_POSITIVE_X + fe, et + 1, 0, 0, le, se, wt.image[fe]) : t.texImage2D(i13.TEXTURE_CUBE_MAP_POSITIVE_X + fe, et + 1, ae, le, se, wt.image[fe]);
          }
        }
      }
      E(x) && x.mipmapsAutoUpdate === true && S(i13.TEXTURE_CUBE_MAP), re.__version = j.version, x.onUpdate && x.onUpdate(x);
    }
    T.__version = x.version;
  }
  function ct(T, x, F, te, j, re) {
    let he = r.convert(F.format, F.colorSpace), q = r.convert(F.type), K = A(F.internalFormat, he, q, F.normalized, F.colorSpace), oe = n.get(x), R = n.get(F);
    if (R.__renderTarget = x, !oe.__hasExternalTextures) {
      let J = Math.max(1, x.width >> re), V = Math.max(1, x.height >> re);
      j === i13.TEXTURE_3D || j === i13.TEXTURE_2D_ARRAY ? t.texImage3D(j, re, K, J, V, x.depth, 0, he, q, null) : t.texImage2D(j, re, K, J, V, 0, he, q, null);
    }
    t.bindFramebuffer(i13.FRAMEBUFFER, T), de(x) ? o.framebufferTexture2DMultisampleEXT(i13.FRAMEBUFFER, te, j, R.__webglTexture, 0, ot(x)) : (j === i13.TEXTURE_2D || j >= i13.TEXTURE_CUBE_MAP_POSITIVE_X && j <= i13.TEXTURE_CUBE_MAP_NEGATIVE_Z) && i13.framebufferTexture2D(i13.FRAMEBUFFER, te, j, R.__webglTexture, re), t.bindFramebuffer(i13.FRAMEBUFFER, null);
  }
  function In(T, x, F) {
    if (i13.bindRenderbuffer(i13.RENDERBUFFER, T), x.depthBuffer) {
      let te = x.depthTexture, j = te && te.isDepthTexture ? te.type : null, re = _(x.stencilBuffer, j), he = x.stencilBuffer ? i13.DEPTH_STENCIL_ATTACHMENT : i13.DEPTH_ATTACHMENT;
      de(x) ? o.renderbufferStorageMultisampleEXT(i13.RENDERBUFFER, ot(x), re, x.width, x.height) : F ? i13.renderbufferStorageMultisample(i13.RENDERBUFFER, ot(x), re, x.width, x.height) : i13.renderbufferStorage(i13.RENDERBUFFER, re, x.width, x.height), i13.framebufferRenderbuffer(i13.FRAMEBUFFER, he, i13.RENDERBUFFER, T);
    } else {
      let te = x.textures;
      for (let j = 0; j < te.length; j++) {
        let re = te[j], he = r.convert(re.format, re.colorSpace), q = r.convert(re.type), K = A(re.internalFormat, he, q, re.normalized, re.colorSpace);
        de(x) ? o.renderbufferStorageMultisampleEXT(i13.RENDERBUFFER, ot(x), K, x.width, x.height) : F ? i13.renderbufferStorageMultisample(i13.RENDERBUFFER, ot(x), K, x.width, x.height) : i13.renderbufferStorage(i13.RENDERBUFFER, K, x.width, x.height);
      }
    }
    i13.bindRenderbuffer(i13.RENDERBUFFER, null);
  }
  function Et(T, x, F) {
    let te = x.isWebGLCubeRenderTarget === true;
    if (t.bindFramebuffer(i13.FRAMEBUFFER, T), !(x.depthTexture && x.depthTexture.isDepthTexture)) throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");
    let j = n.get(x.depthTexture);
    j.__renderTarget = x;
    let re = te ? x.depthTexture.image[0] : x.depthTexture.image;
    (!j.__webglTexture || re.width !== x.width || re.height !== x.height) && (re.width = x.width, re.height = x.height, x.depthTexture.needsUpdate = true), te ? ge(x.depthTexture, 0) : me(x.depthTexture, 0);
    let he = j.__webglTexture, q = ot(x), K = te ? i13.TEXTURE_CUBE_MAP_POSITIVE_X + F : i13.TEXTURE_2D, oe = x.depthTexture.format === ci ? i13.DEPTH_STENCIL_ATTACHMENT : i13.DEPTH_ATTACHMENT;
    if (x.depthTexture.format === Qn) de(x) ? o.framebufferTexture2DMultisampleEXT(i13.FRAMEBUFFER, oe, K, he, 0, q) : i13.framebufferTexture2D(i13.FRAMEBUFFER, oe, K, he, 0);
    else if (x.depthTexture.format === ci) de(x) ? o.framebufferTexture2DMultisampleEXT(i13.FRAMEBUFFER, oe, K, he, 0, q) : i13.framebufferTexture2D(i13.FRAMEBUFFER, oe, K, he, 0);
    else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.");
  }
  function on(T) {
    let x = n.get(T), F = T.isWebGLCubeRenderTarget === true;
    if (x.__boundDepthTexture !== T.depthTexture) {
      let te = T.depthTexture;
      if (x.__depthDisposeCallback && x.__depthDisposeCallback(), te) {
        let j = () => {
          delete x.__boundDepthTexture, delete x.__depthDisposeCallback, te.removeEventListener("dispose", j);
        };
        te.addEventListener("dispose", j), x.__depthDisposeCallback = j;
      }
      x.__boundDepthTexture = te;
    }
    if (T.depthTexture && !x.__autoAllocateDepthBuffer) if (F) for (let te = 0; te < 6; te++) Et(x.__webglFramebuffer[te], T, te);
    else T.texture.mipmaps.length > 0 ? Et(x.__webglFramebuffer[0], T, 0) : Et(x.__webglFramebuffer, T, 0);
    else if (F) {
      x.__webglDepthbuffer = [];
      for (let te = 0; te < 6; te++) if (t.bindFramebuffer(i13.FRAMEBUFFER, x.__webglFramebuffer[te]), x.__webglDepthbuffer[te] === void 0) x.__webglDepthbuffer[te] = i13.createRenderbuffer(), In(x.__webglDepthbuffer[te], T, false);
      else {
        let j = T.stencilBuffer ? i13.DEPTH_STENCIL_ATTACHMENT : i13.DEPTH_ATTACHMENT, re = x.__webglDepthbuffer[te];
        i13.bindRenderbuffer(i13.RENDERBUFFER, re), i13.framebufferRenderbuffer(i13.FRAMEBUFFER, j, i13.RENDERBUFFER, re);
      }
    } else if (T.texture.mipmaps.length > 0 ? t.bindFramebuffer(i13.FRAMEBUFFER, x.__webglFramebuffer[0]) : t.bindFramebuffer(i13.FRAMEBUFFER, x.__webglFramebuffer), x.__webglDepthbuffer === void 0) x.__webglDepthbuffer = i13.createRenderbuffer(), In(x.__webglDepthbuffer, T, false);
    else {
      let j = T.stencilBuffer ? i13.DEPTH_STENCIL_ATTACHMENT : i13.DEPTH_ATTACHMENT, re = x.__webglDepthbuffer;
      i13.bindRenderbuffer(i13.RENDERBUFFER, re), i13.framebufferRenderbuffer(i13.FRAMEBUFFER, j, i13.RENDERBUFFER, re);
    }
    t.bindFramebuffer(i13.FRAMEBUFFER, null);
  }
  function ln(T, x, F) {
    let te = n.get(T);
    x !== void 0 && ct(te.__webglFramebuffer, T, T.texture, i13.COLOR_ATTACHMENT0, i13.TEXTURE_2D, 0), F !== void 0 && on(T);
  }
  function cn(T) {
    let x = T.texture, F = n.get(T), te = n.get(x);
    T.addEventListener("dispose", H), O(T);
    let j = T.textures, re = T.isWebGLCubeRenderTarget === true, he = j.length > 1;
    if (he || (te.__webglTexture === void 0 && (te.__webglTexture = i13.createTexture()), te.__version = x.version, a.memory.textures++), re) {
      F.__webglFramebuffer = [];
      for (let q = 0; q < 6; q++) if (x.mipmaps.length > 0) {
        F.__webglFramebuffer[q] = [];
        for (let K = 0; K < x.mipmaps.length; K++) F.__webglFramebuffer[q][K] = i13.createFramebuffer();
      } else F.__webglFramebuffer[q] = i13.createFramebuffer();
    } else {
      if (x.mipmaps.length > 0) {
        F.__webglFramebuffer = [];
        for (let q = 0; q < x.mipmaps.length; q++) F.__webglFramebuffer[q] = i13.createFramebuffer();
      } else F.__webglFramebuffer = i13.createFramebuffer();
      if (he) for (let q = 0, K = j.length; q < K; q++) {
        let oe = n.get(j[q]);
        oe.__webglTexture === void 0 && (oe.__webglTexture = i13.createTexture(), a.memory.textures++);
      }
      if (T.samples > 0 && de(T) === false) {
        F.__webglMultisampledFramebuffer = i13.createFramebuffer(), F.__webglColorRenderbuffer = [], t.bindFramebuffer(i13.FRAMEBUFFER, F.__webglMultisampledFramebuffer);
        for (let q = 0; q < j.length; q++) {
          let K = j[q];
          F.__webglColorRenderbuffer[q] = i13.createRenderbuffer(), i13.bindRenderbuffer(i13.RENDERBUFFER, F.__webglColorRenderbuffer[q]);
          let oe = r.convert(K.format, K.colorSpace), R = r.convert(K.type), J = A(K.internalFormat, oe, R, K.normalized, K.colorSpace, T.isXRRenderTarget === true), V = ot(T);
          i13.renderbufferStorageMultisample(i13.RENDERBUFFER, V, J, T.width, T.height), i13.framebufferRenderbuffer(i13.FRAMEBUFFER, i13.COLOR_ATTACHMENT0 + q, i13.RENDERBUFFER, F.__webglColorRenderbuffer[q]);
        }
        i13.bindRenderbuffer(i13.RENDERBUFFER, null), T.depthBuffer && (F.__webglDepthRenderbuffer = i13.createRenderbuffer(), In(F.__webglDepthRenderbuffer, T, true)), t.bindFramebuffer(i13.FRAMEBUFFER, null);
      }
    }
    if (re) {
      t.bindTexture(i13.TEXTURE_CUBE_MAP, te.__webglTexture), Qe(i13.TEXTURE_CUBE_MAP, x);
      for (let q = 0; q < 6; q++) if (x.mipmaps.length > 0) for (let K = 0; K < x.mipmaps.length; K++) ct(F.__webglFramebuffer[q][K], T, x, i13.COLOR_ATTACHMENT0, i13.TEXTURE_CUBE_MAP_POSITIVE_X + q, K);
      else ct(F.__webglFramebuffer[q], T, x, i13.COLOR_ATTACHMENT0, i13.TEXTURE_CUBE_MAP_POSITIVE_X + q, 0);
      E(x) ? S(i13.TEXTURE_CUBE_MAP) : x.mipmaps.length > 0 && i13.texParameteri(i13.TEXTURE_CUBE_MAP, i13.TEXTURE_MAX_LEVEL, x.mipmaps.length - 1), t.unbindTexture();
    } else if (he) {
      for (let q = 0, K = j.length; q < K; q++) {
        let oe = j[q], R = n.get(oe), J = i13.TEXTURE_2D;
        (T.isWebGL3DRenderTarget || T.isWebGLArrayRenderTarget) && (J = T.isWebGL3DRenderTarget ? i13.TEXTURE_3D : i13.TEXTURE_2D_ARRAY), t.bindTexture(J, R.__webglTexture), Qe(J, oe), ct(F.__webglFramebuffer, T, oe, i13.COLOR_ATTACHMENT0 + q, J, 0), E(oe) && S(J);
      }
      t.unbindTexture();
    } else {
      let q = i13.TEXTURE_2D;
      if ((T.isWebGL3DRenderTarget || T.isWebGLArrayRenderTarget) && (q = T.isWebGL3DRenderTarget ? i13.TEXTURE_3D : i13.TEXTURE_2D_ARRAY), t.bindTexture(q, te.__webglTexture), Qe(q, x), x.mipmaps.length > 0) for (let K = 0; K < x.mipmaps.length; K++) ct(F.__webglFramebuffer[K], T, x, i13.COLOR_ATTACHMENT0, q, K);
      else ct(F.__webglFramebuffer, T, x, i13.COLOR_ATTACHMENT0, q, 0);
      E(x) ? S(q) : x.mipmaps.length > 0 && i13.texParameteri(q, i13.TEXTURE_MAX_LEVEL, x.mipmaps.length - 1), t.unbindTexture();
    }
    T.depthBuffer && on(T);
  }
  function L(T) {
    let x = T.textures;
    for (let F = 0, te = x.length; F < te; F++) {
      let j = x[F];
      if (E(j) && j.mipmapsAutoUpdate === true) {
        let re = w(T), he = n.get(j).__webglTexture;
        t.bindTexture(re, he), S(re), t.unbindTexture();
      }
    }
  }
  let hn = [];
  function at(T) {
    if (T.samples > 0) {
      if (de(T) === false) {
        let x = T.textures, F = T.width, te = T.height, j = i13.COLOR_BUFFER_BIT, re = T.stencilBuffer ? i13.DEPTH_STENCIL_ATTACHMENT : i13.DEPTH_ATTACHMENT, he = n.get(T), q = x.length > 1;
        if (q) for (let oe = 0; oe < x.length; oe++) t.bindFramebuffer(i13.FRAMEBUFFER, he.__webglMultisampledFramebuffer), i13.framebufferRenderbuffer(i13.FRAMEBUFFER, i13.COLOR_ATTACHMENT0 + oe, i13.RENDERBUFFER, null), t.bindFramebuffer(i13.FRAMEBUFFER, he.__webglFramebuffer), i13.framebufferTexture2D(i13.DRAW_FRAMEBUFFER, i13.COLOR_ATTACHMENT0 + oe, i13.TEXTURE_2D, null, 0);
        t.bindFramebuffer(i13.READ_FRAMEBUFFER, he.__webglMultisampledFramebuffer), T.texture.mipmaps.length > 0 ? t.bindFramebuffer(i13.DRAW_FRAMEBUFFER, he.__webglFramebuffer[0]) : t.bindFramebuffer(i13.DRAW_FRAMEBUFFER, he.__webglFramebuffer);
        for (let oe = 0; oe < x.length; oe++) {
          if (T.resolveDepthBuffer && (T.depthBuffer && (j |= i13.DEPTH_BUFFER_BIT), T.stencilBuffer && T.resolveStencilBuffer && (j |= i13.STENCIL_BUFFER_BIT)), q) {
            i13.framebufferRenderbuffer(i13.READ_FRAMEBUFFER, i13.COLOR_ATTACHMENT0, i13.RENDERBUFFER, he.__webglColorRenderbuffer[oe]);
            let R = n.get(x[oe]).__webglTexture;
            i13.framebufferTexture2D(i13.DRAW_FRAMEBUFFER, i13.COLOR_ATTACHMENT0, i13.TEXTURE_2D, R, 0);
          }
          i13.blitFramebuffer(0, 0, F, te, 0, 0, F, te, j, i13.NEAREST), l === true && (hn.length = 0, hn.push(i13.COLOR_ATTACHMENT0 + oe), T.depthBuffer && T.storeMultisampledDepthBuffer === false && hn.push(re), i13.invalidateFramebuffer(i13.READ_FRAMEBUFFER, hn));
        }
        if (t.bindFramebuffer(i13.READ_FRAMEBUFFER, null), t.bindFramebuffer(i13.DRAW_FRAMEBUFFER, null), q) for (let oe = 0; oe < x.length; oe++) {
          t.bindFramebuffer(i13.FRAMEBUFFER, he.__webglMultisampledFramebuffer), i13.framebufferRenderbuffer(i13.FRAMEBUFFER, i13.COLOR_ATTACHMENT0 + oe, i13.RENDERBUFFER, he.__webglColorRenderbuffer[oe]);
          let R = n.get(x[oe]).__webglTexture;
          t.bindFramebuffer(i13.FRAMEBUFFER, he.__webglFramebuffer), i13.framebufferTexture2D(i13.DRAW_FRAMEBUFFER, i13.COLOR_ATTACHMENT0 + oe, i13.TEXTURE_2D, R, 0);
        }
        t.bindFramebuffer(i13.DRAW_FRAMEBUFFER, he.__webglMultisampledFramebuffer);
      } else if (T.depthBuffer && T.storeMultisampledDepthBuffer === false && l) {
        let x = T.stencilBuffer ? i13.DEPTH_STENCIL_ATTACHMENT : i13.DEPTH_ATTACHMENT;
        i13.invalidateFramebuffer(i13.DRAW_FRAMEBUFFER, [x]);
      }
    }
  }
  function ot(T) {
    return Math.min(s.maxSamples, T.samples);
  }
  function de(T) {
    let x = n.get(T);
    return T.samples > 0 && e.has("WEBGL_multisampled_render_to_texture") === true && x.__useRenderToTexture !== false;
  }
  function yt(T) {
    let x = a.render.frame;
    h.get(T) !== x && (h.set(T, x), T.update());
  }
  function Ce(T, x) {
    let F = T.colorSpace, te = T.format, j = T.type;
    return T.isCompressedTexture === true || T.isVideoTexture === true || F !== qt && F !== wn && (Ve.getTransfer(F) === je ? (te !== mn || j !== Qt) && Te("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.") : Le("WebGLTextures: Unsupported texture color space:", F)), x;
  }
  function Fe(T) {
    return typeof HTMLImageElement < "u" && T instanceof HTMLImageElement ? (c.width = T.naturalWidth || T.width, c.height = T.naturalHeight || T.height) : typeof VideoFrame < "u" && T instanceof VideoFrame ? (c.width = T.displayWidth, c.height = T.displayHeight) : (c.width = T.width, c.height = T.height), c;
  }
  this.allocateTextureUnit = Oe, this.resetTextureUnits = Q, this.getTextureUnits = ee, this.setTextureUnits = Se, this.setTexture2D = me, this.setTexture2DArray = ve, this.setTexture3D = Re, this.setTextureCube = ge, this.rebindTextures = ln, this.setupRenderTarget = cn, this.updateRenderTargetMipmap = L, this.updateMultisampleRenderTarget = at, this.setupDepthRenderbuffer = on, this.setupFrameBufferTexture = ct, this.useMultisampledRTT = de, this.dispose = X;
}
function Mx(i13, e) {
  function t(n, s = wn) {
    let r, a = Ve.getTransfer(s);
    if (n === Qt) return i13.UNSIGNED_BYTE;
    if (n === co) return i13.UNSIGNED_SHORT_4_4_4_4;
    if (n === ho) return i13.UNSIGNED_SHORT_5_5_5_1;
    if (n === fc) return i13.UNSIGNED_INT_5_9_9_9_REV;
    if (n === pc) return i13.UNSIGNED_INT_10F_11F_11F_REV;
    if (n === uc) return i13.BYTE;
    if (n === dc) return i13.SHORT;
    if (n === Xs) return i13.UNSIGNED_SHORT;
    if (n === lo) return i13.INT;
    if (n === An) return i13.UNSIGNED_INT;
    if (n === an) return i13.FLOAT;
    if (n === En) return i13.HALF_FLOAT;
    if (n === mc) return i13.ALPHA;
    if (n === gc) return i13.RGB;
    if (n === mn) return i13.RGBA;
    if (n === Qn) return i13.DEPTH_COMPONENT;
    if (n === ci) return i13.DEPTH_STENCIL;
    if (n === uo) return i13.RED;
    if (n === fo) return i13.RED_INTEGER;
    if (n === Ti) return i13.RG;
    if (n === po) return i13.RG_INTEGER;
    if (n === mo) return i13.RGBA_INTEGER;
    if (n === zr || n === Hr || n === Gr || n === Vr) if (a === je) if (r = e.get("WEBGL_compressed_texture_s3tc_srgb"), r !== null) {
      if (n === zr) return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;
      if (n === Hr) return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;
      if (n === Gr) return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;
      if (n === Vr) return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT;
    } else return null;
    else if (r = e.get("WEBGL_compressed_texture_s3tc"), r !== null) {
      if (n === zr) return r.COMPRESSED_RGB_S3TC_DXT1_EXT;
      if (n === Hr) return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;
      if (n === Gr) return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;
      if (n === Vr) return r.COMPRESSED_RGBA_S3TC_DXT5_EXT;
    } else return null;
    if (n === go || n === _o || n === xo || n === vo) if (r = e.get("WEBGL_compressed_texture_pvrtc"), r !== null) {
      if (n === go) return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;
      if (n === _o) return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;
      if (n === xo) return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;
      if (n === vo) return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG;
    } else return null;
    if (n === yo || n === Mo || n === So || n === bo || n === To || n === Wr || n === Ao) if (r = e.get("WEBGL_compressed_texture_etc"), r !== null) {
      if (n === yo || n === Mo) return a === je ? r.COMPRESSED_SRGB8_ETC2 : r.COMPRESSED_RGB8_ETC2;
      if (n === So) return a === je ? r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC : r.COMPRESSED_RGBA8_ETC2_EAC;
      if (n === bo) return r.COMPRESSED_R11_EAC;
      if (n === To) return r.COMPRESSED_SIGNED_R11_EAC;
      if (n === Wr) return r.COMPRESSED_RG11_EAC;
      if (n === Ao) return r.COMPRESSED_SIGNED_RG11_EAC;
    } else return null;
    if (n === Eo || n === wo || n === Ro || n === Co || n === Io || n === Po || n === Lo || n === No || n === Do || n === Uo || n === Fo || n === Oo || n === Bo || n === ko) if (r = e.get("WEBGL_compressed_texture_astc"), r !== null) {
      if (n === Eo) return a === je ? r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR : r.COMPRESSED_RGBA_ASTC_4x4_KHR;
      if (n === wo) return a === je ? r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR : r.COMPRESSED_RGBA_ASTC_5x4_KHR;
      if (n === Ro) return a === je ? r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR : r.COMPRESSED_RGBA_ASTC_5x5_KHR;
      if (n === Co) return a === je ? r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR : r.COMPRESSED_RGBA_ASTC_6x5_KHR;
      if (n === Io) return a === je ? r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR : r.COMPRESSED_RGBA_ASTC_6x6_KHR;
      if (n === Po) return a === je ? r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR : r.COMPRESSED_RGBA_ASTC_8x5_KHR;
      if (n === Lo) return a === je ? r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR : r.COMPRESSED_RGBA_ASTC_8x6_KHR;
      if (n === No) return a === je ? r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR : r.COMPRESSED_RGBA_ASTC_8x8_KHR;
      if (n === Do) return a === je ? r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR : r.COMPRESSED_RGBA_ASTC_10x5_KHR;
      if (n === Uo) return a === je ? r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR : r.COMPRESSED_RGBA_ASTC_10x6_KHR;
      if (n === Fo) return a === je ? r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR : r.COMPRESSED_RGBA_ASTC_10x8_KHR;
      if (n === Oo) return a === je ? r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR : r.COMPRESSED_RGBA_ASTC_10x10_KHR;
      if (n === Bo) return a === je ? r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR : r.COMPRESSED_RGBA_ASTC_12x10_KHR;
      if (n === ko) return a === je ? r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR : r.COMPRESSED_RGBA_ASTC_12x12_KHR;
    } else return null;
    if (n === zo || n === Ho || n === Go) if (r = e.get("EXT_texture_compression_bptc"), r !== null) {
      if (n === zo) return a === je ? r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT : r.COMPRESSED_RGBA_BPTC_UNORM_EXT;
      if (n === Ho) return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;
      if (n === Go) return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT;
    } else return null;
    if (n === Vo || n === Wo || n === Xr || n === Xo) if (r = e.get("EXT_texture_compression_rgtc"), r !== null) {
      if (n === Vo) return r.COMPRESSED_RED_RGTC1_EXT;
      if (n === Wo) return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;
      if (n === Xr) return r.COMPRESSED_RED_GREEN_RGTC2_EXT;
      if (n === Xo) return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT;
    } else return null;
    return n === ts ? i13.UNSIGNED_INT_24_8 : i13[n] !== void 0 ? i13[n] : null;
  }
  return { convert: t };
}
var Sx = `
void main() {

	gl_Position = vec4( position, 1.0 );

}`, bx = `
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`, kc = class {
  constructor() {
    this.texture = null, this.mesh = null, this.depthNear = 0, this.depthFar = 0;
  }
  init(e, t) {
    if (this.texture === null) {
      let n = new Ir(e.texture);
      (e.depthNear !== t.depthNear || e.depthFar !== t.depthFar) && (this.depthNear = e.depthNear, this.depthFar = e.depthFar), this.texture = n;
    }
  }
  getMesh(e) {
    if (this.texture !== null && this.mesh === null) {
      let t = e.cameras[0].viewport, n = new rn({ vertexShader: Sx, fragmentShader: bx, uniforms: { depthColor: { value: this.texture }, depthWidth: { value: t.z }, depthHeight: { value: t.w } } });
      this.mesh = new ft(new ii(20, 20), n);
    }
    return this.mesh;
  }
  reset() {
    this.texture = null, this.mesh = null;
  }
  getDepthTexture() {
    return this.texture;
  }
}, zc = class extends Tn {
  constructor(e, t) {
    super();
    let n = this, s = null, r = 1, a = null, o = "local-floor", l = 1, c = null, h = null, u = null, d = null, f = null, g = null, y = typeof XRWebGLBinding < "u", m = new kc(), p = {}, M = t.getContextAttributes(), E = null, S = null, w = [], A = [], _ = new De(), b = null, O = null, P = new Mt();
    P.viewport = new tt();
    let D = new Mt();
    D.viewport = new tt();
    let H = [P, D], Y = new no(), I = null, X = null;
    this.cameraAutoUpdate = true, this.enabled = false, this.isPresenting = false, this.getController = function(Z) {
      let me = w[Z];
      return me === void 0 && (me = new Is(), w[Z] = me), me.getTargetRaySpace();
    }, this.getControllerGrip = function(Z) {
      let me = w[Z];
      return me === void 0 && (me = new Is(), w[Z] = me), me.getGripSpace();
    }, this.getHand = function(Z) {
      let me = w[Z];
      return me === void 0 && (me = new Is(), w[Z] = me), me.getHandSpace();
    };
    function $(Z) {
      let me = A.indexOf(Z.inputSource);
      if (me === -1) return;
      let ve = w[me];
      ve !== void 0 && (ve.update(Z.inputSource, Z.frame, c || a), ve.dispatchEvent({ type: Z.type, data: Z.inputSource }));
    }
    function G() {
      s.removeEventListener("select", $), s.removeEventListener("selectstart", $), s.removeEventListener("selectend", $), s.removeEventListener("squeeze", $), s.removeEventListener("squeezestart", $), s.removeEventListener("squeezeend", $), s.removeEventListener("end", G), s.removeEventListener("inputsourceschange", ne);
      for (let Z = 0; Z < w.length; Z++) {
        let me = A[Z];
        me !== null && (A[Z] = null, w[Z].disconnect(me));
      }
      I = null, X = null, m.reset();
      for (let Z in p) delete p[Z];
      if (e.setRenderTarget(E), f = null, d = null, u = null, s = null, S = null, Oe.stop(), n.isPresenting = false, e.setPixelRatio(b), e.setSize(_.width, _.height, false), O !== null) {
        let Z = O.camera;
        Z.fov = O.fov, Z.zoom = O.zoom, Z.updateProjectionMatrix(), O = null;
      }
      n.dispatchEvent({ type: "sessionend" });
    }
    this.setFramebufferScaleFactor = function(Z) {
      r = Z, n.isPresenting === true && Te("WebXRManager: Cannot change framebuffer scale while presenting.");
    }, this.setReferenceSpaceType = function(Z) {
      o = Z, n.isPresenting === true && Te("WebXRManager: Cannot change reference space type while presenting.");
    }, this.getReferenceSpace = function() {
      return c || a;
    }, this.setReferenceSpace = function(Z) {
      c = Z;
    }, this.getBaseLayer = function() {
      return d !== null ? d : f;
    }, this.getBinding = function() {
      return u === null && y && (u = new XRWebGLBinding(s, t)), u;
    }, this.getFrame = function() {
      return g;
    }, this.getSession = function() {
      return s;
    }, this.setSession = function(Z) {
      return __async(this, null, function* () {
        if (s = Z, s !== null) {
          if (E = e.getRenderTarget(), s.addEventListener("select", $), s.addEventListener("selectstart", $), s.addEventListener("selectend", $), s.addEventListener("squeeze", $), s.addEventListener("squeezestart", $), s.addEventListener("squeezeend", $), s.addEventListener("end", G), s.addEventListener("inputsourceschange", ne), M.xrCompatible !== true && (yield t.makeXRCompatible()), b = e.getPixelRatio(), e.getSize(_), y && "createProjectionLayer" in XRWebGLBinding.prototype) {
            let ve = null, Re = null, ge = null;
            M.depth && (ge = M.stencil ? t.DEPTH24_STENCIL8 : t.DEPTH_COMPONENT24, ve = M.stencil ? ci : Qn, Re = M.stencil ? ts : An);
            let ke = { colorFormat: t.RGBA8, depthFormat: ge, scaleFactor: r };
            u = this.getBinding(), d = u.createProjectionLayer(ke), s.updateRenderState({ layers: [d] }), e.setPixelRatio(1), e.setSize(d.textureWidth, d.textureHeight, false), S = new nn(d.textureWidth, d.textureHeight, { format: mn, type: Qt, depthTexture: new ni(d.textureWidth, d.textureHeight, Re, void 0, void 0, void 0, void 0, void 0, void 0, ve), stencilBuffer: M.stencil, colorSpace: e.outputColorSpace, samples: M.antialias ? 4 : 0, resolveDepthBuffer: d.ignoreDepthValues === false, resolveStencilBuffer: d.ignoreDepthValues === false, storeMultisampledDepthBuffer: d.ignoreDepthValues === false, storeMultisampledStencilBuffer: d.ignoreDepthValues === false });
          } else {
            let ve = { antialias: M.antialias, alpha: true, depth: M.depth, stencil: M.stencil, framebufferScaleFactor: r };
            f = new XRWebGLLayer(s, t, ve), s.updateRenderState({ baseLayer: f }), e.setPixelRatio(1), e.setSize(f.framebufferWidth, f.framebufferHeight, false), S = new nn(f.framebufferWidth, f.framebufferHeight, { format: mn, type: Qt, colorSpace: e.outputColorSpace, stencilBuffer: M.stencil, resolveDepthBuffer: f.ignoreDepthValues === false, resolveStencilBuffer: f.ignoreDepthValues === false, storeMultisampledDepthBuffer: f.ignoreDepthValues === false, storeMultisampledStencilBuffer: f.ignoreDepthValues === false });
          }
          S.isXRRenderTarget = true, this.setFoveation(l), c = null, a = yield s.requestReferenceSpace(o), Oe.setContext(s), Oe.start(), n.isPresenting = true, n.dispatchEvent({ type: "sessionstart" });
        }
      });
    }, this.getEnvironmentBlendMode = function() {
      if (s !== null) return s.environmentBlendMode;
    }, this.getDepthTexture = function() {
      return m.getDepthTexture();
    };
    function ne(Z) {
      for (let me = 0; me < Z.removed.length; me++) {
        let ve = Z.removed[me], Re = A.indexOf(ve);
        Re >= 0 && (A[Re] = null, w[Re].disconnect(ve));
      }
      for (let me = 0; me < Z.added.length; me++) {
        let ve = Z.added[me], Re = A.indexOf(ve);
        if (Re === -1) {
          for (let ke = 0; ke < w.length; ke++) if (ke >= A.length) {
            A.push(ve), Re = ke;
            break;
          } else if (A[ke] === null) {
            A[ke] = ve, Re = ke;
            break;
          }
          if (Re === -1) break;
        }
        let ge = w[Re];
        ge && ge.connect(ve);
      }
    }
    function W(Z, me) {
      me === null ? Z.matrixWorld.copy(Z.matrix) : Z.matrixWorld.multiplyMatrices(me.matrixWorld, Z.matrix), Z.matrixWorldInverse.copy(Z.matrixWorld).invert();
    }
    this.updateCamera = function(Z) {
      if (s === null) return;
      let me = Z.near, ve = Z.far;
      m.texture !== null && (m.depthNear > 0 && (me = m.depthNear), m.depthFar > 0 && (ve = m.depthFar)), Y.near = D.near = P.near = me, Y.far = D.far = P.far = ve, (I !== Y.near || X !== Y.far) && (s.updateRenderState({ depthNear: Y.near, depthFar: Y.far }), I = Y.near, X = Y.far), Y.layers.mask = Z.layers.mask | 6, P.layers.mask = Y.layers.mask & -5, D.layers.mask = Y.layers.mask & -3;
      let Re = Z.parent, ge = Y.cameras;
      W(Y, Re);
      for (let ke = 0; ke < ge.length; ke++) W(ge[ke], Re);
      Y.projectionMatrix.copy(P.projectionMatrix), Y.projectionMatrixInverse.copy(P.projectionMatrixInverse), O === null && Z.isPerspectiveCamera && (O = { camera: Z, fov: Z.fov, zoom: Z.zoom }), Q(Z, Y, Re);
    };
    function Q(Z, me, ve) {
      ve === null ? Z.matrix.copy(me.matrixWorld) : (Z.matrix.copy(ve.matrixWorld), Z.matrix.invert(), Z.matrix.multiply(me.matrixWorld)), Z.matrix.decompose(Z.position, Z.quaternion, Z.scale), Z.updateMatrixWorld(true), Z.projectionMatrix.copy(me.projectionMatrix), Z.projectionMatrixInverse.copy(me.projectionMatrixInverse), Z.isPerspectiveCamera && (Z.fov = Hi * 2 * Math.atan(1 / Z.projectionMatrix.elements[5]), Z.zoom = 1);
    }
    this.getCamera = function() {
      return Y;
    }, this.getFoveation = function() {
      if (!(d === null && f === null)) return l;
    }, this.setFoveation = function(Z) {
      l = Z, d !== null && (d.fixedFoveation = Z), f !== null && f.fixedFoveation !== void 0 && (f.fixedFoveation = Z);
    }, this.hasDepthSensing = function() {
      return m.texture !== null;
    }, this.getDepthSensingMesh = function() {
      return m.getMesh(Y);
    }, this.getCameraTexture = function(Z) {
      return p[Z];
    };
    let ee = null;
    function Se(Z, me) {
      if (h = me.getViewerPose(c || a), g = me, h !== null) {
        let ve = h.views;
        f !== null && (e.setRenderTargetFramebuffer(S, f.framebuffer), e.setRenderTarget(S));
        let Re = false;
        ve.length !== Y.cameras.length && (Y.cameras.length = 0, Re = true);
        for (let Pe = 0; Pe < ve.length; Pe++) {
          let Qe = ve[Pe], it = null;
          if (f !== null) it = f.getViewport(Qe);
          else {
            let Pt = u.getViewSubImage(d, Qe);
            it = Pt.viewport, Pe === 0 && (e.setRenderTargetTextures(S, Pt.colorTexture, Pt.depthStencilTexture), e.setRenderTarget(S));
          }
          let qe = H[Pe];
          qe === void 0 && (qe = new Mt(), qe.layers.enable(Pe), qe.viewport = new tt(), H[Pe] = qe), qe.matrix.fromArray(Qe.transform.matrix), qe.matrix.decompose(qe.position, qe.quaternion, qe.scale), qe.projectionMatrix.fromArray(Qe.projectionMatrix), qe.projectionMatrixInverse.copy(qe.projectionMatrix).invert(), qe.viewport.set(it.x, it.y, it.width, it.height), Pe === 0 && (Y.matrix.copy(qe.matrix), Y.matrix.decompose(Y.position, Y.quaternion, Y.scale)), Re === true && Y.cameras.push(qe);
        }
        let ge = s.enabledFeatures;
        if (ge && ge.includes("depth-sensing") && s.depthUsage == "gpu-optimized" && y) {
          u = n.getBinding();
          let Pe = u.getDepthInformation(ve[0]);
          Pe && Pe.isValid && Pe.texture && m.init(Pe, s.renderState);
        }
        if (ge && ge.includes("camera-access") && y) {
          e.state.unbindTexture(), u = n.getBinding();
          for (let Pe = 0; Pe < ve.length; Pe++) {
            let Qe = ve[Pe].camera;
            if (Qe) {
              let it = p[Qe];
              it || (it = new Ir(), p[Qe] = it);
              let qe = u.getCameraImage(Qe);
              it.sourceTexture = qe;
            }
          }
        }
      }
      for (let ve = 0; ve < w.length; ve++) {
        let Re = A[ve], ge = w[ve];
        Re !== null && ge !== void 0 && ge.update(Re, me, c || a);
      }
      ee && ee(Z, me), me.detectedPlanes && n.dispatchEvent({ type: "planesdetected", data: me }), g = null;
    }
    let Oe = new kd();
    Oe.setAnimationLoop(Se), this.setAnimationLoop = function(Z) {
      ee = Z;
    }, this.dispose = function() {
    };
  }
}, Tx = new Ne(), Zd = new Ue();
Zd.set(-1, 0, 0, 0, 1, 0, 0, 0, 1);
function Ax(i13, e) {
  function t(m, p) {
    m.matrixAutoUpdate === true && m.updateMatrix(), p.value.copy(m.matrix);
  }
  function n(m, p) {
    p.color.getRGB(m.fogColor.value, wc(i13)), p.isFog ? (m.fogNear.value = p.near, m.fogFar.value = p.far) : p.isFogExp2 && (m.fogDensity.value = p.density);
  }
  function s(m, p, M, E, S) {
    p.isNodeMaterial ? p.uniformsNeedUpdate = false : p.isMeshBasicMaterial ? r(m, p) : p.isMeshLambertMaterial ? (r(m, p), p.envMap && (m.envMapIntensity.value = p.envMapIntensity)) : p.isMeshToonMaterial ? (r(m, p), u(m, p)) : p.isMeshPhongMaterial ? (r(m, p), h(m, p), p.envMap && (m.envMapIntensity.value = p.envMapIntensity)) : p.isMeshStandardMaterial ? (r(m, p), d(m, p), p.isMeshPhysicalMaterial && f(m, p, S)) : p.isMeshMatcapMaterial ? (r(m, p), g(m, p)) : p.isMeshDepthMaterial ? r(m, p) : p.isMeshDistanceMaterial ? (r(m, p), y(m, p)) : p.isMeshNormalMaterial ? r(m, p) : p.isLineBasicMaterial ? (a(m, p), p.isLineDashedMaterial && o(m, p)) : p.isPointsMaterial ? l(m, p, M, E) : p.isSpriteMaterial ? c(m, p) : p.isShadowMaterial ? (m.color.value.copy(p.color), m.opacity.value = p.opacity) : p.isShaderMaterial && (p.uniformsNeedUpdate = false);
  }
  function r(m, p) {
    m.opacity.value = p.opacity, p.color && m.diffuse.value.copy(p.color), p.emissive && m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity), p.map && (m.map.value = p.map, t(p.map, m.mapTransform)), p.alphaMap && (m.alphaMap.value = p.alphaMap, t(p.alphaMap, m.alphaMapTransform)), p.bumpMap && (m.bumpMap.value = p.bumpMap, t(p.bumpMap, m.bumpMapTransform), m.bumpScale.value = p.bumpScale, p.side === Dt && (m.bumpScale.value *= -1)), p.normalMap && (m.normalMap.value = p.normalMap, t(p.normalMap, m.normalMapTransform), m.normalScale.value.copy(p.normalScale), p.side === Dt && m.normalScale.value.negate()), p.displacementMap && (m.displacementMap.value = p.displacementMap, t(p.displacementMap, m.displacementMapTransform), m.displacementScale.value = p.displacementScale, m.displacementBias.value = p.displacementBias), p.emissiveMap && (m.emissiveMap.value = p.emissiveMap, t(p.emissiveMap, m.emissiveMapTransform)), p.specularMap && (m.specularMap.value = p.specularMap, t(p.specularMap, m.specularMapTransform)), p.alphaTest > 0 && (m.alphaTest.value = p.alphaTest);
    let M = e.get(p), E = M.envMap, S = M.envMapRotation;
    E && (m.envMap.value = E, m.envMapRotation.value.setFromMatrix4(Tx.makeRotationFromEuler(S)).transpose(), E.isCubeTexture && E.isRenderTargetTexture === false && m.envMapRotation.value.premultiply(Zd), m.reflectivity.value = p.reflectivity, m.ior.value = p.ior, m.refractionRatio.value = p.refractionRatio), p.lightMap && (m.lightMap.value = p.lightMap, m.lightMapIntensity.value = p.lightMapIntensity, t(p.lightMap, m.lightMapTransform)), p.aoMap && (m.aoMap.value = p.aoMap, m.aoMapIntensity.value = p.aoMapIntensity, t(p.aoMap, m.aoMapTransform));
  }
  function a(m, p) {
    m.diffuse.value.copy(p.color), m.opacity.value = p.opacity, p.map && (m.map.value = p.map, t(p.map, m.mapTransform));
  }
  function o(m, p) {
    m.dashSize.value = p.dashSize, m.totalSize.value = p.dashSize + p.gapSize, m.scale.value = p.scale;
  }
  function l(m, p, M, E) {
    m.diffuse.value.copy(p.color), m.opacity.value = p.opacity, m.size.value = p.size * M, m.scale.value = E * 0.5, p.map && (m.map.value = p.map, t(p.map, m.uvTransform)), p.alphaMap && (m.alphaMap.value = p.alphaMap, t(p.alphaMap, m.alphaMapTransform)), p.alphaTest > 0 && (m.alphaTest.value = p.alphaTest);
  }
  function c(m, p) {
    m.diffuse.value.copy(p.color), m.opacity.value = p.opacity, m.rotation.value = p.rotation, p.map && (m.map.value = p.map, t(p.map, m.mapTransform)), p.alphaMap && (m.alphaMap.value = p.alphaMap, t(p.alphaMap, m.alphaMapTransform)), p.alphaTest > 0 && (m.alphaTest.value = p.alphaTest);
  }
  function h(m, p) {
    m.specular.value.copy(p.specular), m.shininess.value = Math.max(p.shininess, 1e-4);
  }
  function u(m, p) {
    p.gradientMap && (m.gradientMap.value = p.gradientMap);
  }
  function d(m, p) {
    m.metalness.value = p.metalness, p.metalnessMap && (m.metalnessMap.value = p.metalnessMap, t(p.metalnessMap, m.metalnessMapTransform)), m.roughness.value = p.roughness, p.roughnessMap && (m.roughnessMap.value = p.roughnessMap, t(p.roughnessMap, m.roughnessMapTransform)), p.envMap && (m.envMapIntensity.value = p.envMapIntensity);
  }
  function f(m, p, M) {
    m.ior.value = p.ior, p.diffuseRoughness > 0 && (m.diffuseRoughness.value = p.diffuseRoughness, p.diffuseRoughnessMap && (m.diffuseRoughnessMap.value = p.diffuseRoughnessMap, t(p.diffuseRoughnessMap, m.diffuseRoughnessMapTransform))), p.sheen > 0 && (m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen), m.sheenRoughness.value = p.sheenRoughness, p.sheenColorMap && (m.sheenColorMap.value = p.sheenColorMap, t(p.sheenColorMap, m.sheenColorMapTransform)), p.sheenRoughnessMap && (m.sheenRoughnessMap.value = p.sheenRoughnessMap, t(p.sheenRoughnessMap, m.sheenRoughnessMapTransform))), p.clearcoat > 0 && (m.clearcoat.value = p.clearcoat, m.clearcoatRoughness.value = p.clearcoatRoughness, p.clearcoatMap && (m.clearcoatMap.value = p.clearcoatMap, t(p.clearcoatMap, m.clearcoatMapTransform)), p.clearcoatRoughnessMap && (m.clearcoatRoughnessMap.value = p.clearcoatRoughnessMap, t(p.clearcoatRoughnessMap, m.clearcoatRoughnessMapTransform)), p.clearcoatNormalMap && (m.clearcoatNormalMap.value = p.clearcoatNormalMap, t(p.clearcoatNormalMap, m.clearcoatNormalMapTransform), m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale), p.side === Dt && m.clearcoatNormalScale.value.negate())), p.dispersion > 0 && (m.dispersion.value = p.dispersion), p.retroreflectivity > 0 && (m.retroreflectivity.value = p.retroreflectivity), p.iridescence > 0 && (m.iridescence.value = p.iridescence, m.iridescenceIOR.value = p.iridescenceIOR, m.iridescenceThicknessMinimum.value = p.iridescenceThicknessMinimum, m.iridescenceThicknessMaximum.value = p.iridescenceThicknessMaximum, p.iridescenceMap && (m.iridescenceMap.value = p.iridescenceMap, t(p.iridescenceMap, m.iridescenceMapTransform)), p.iridescenceThicknessMap && (m.iridescenceThicknessMap.value = p.iridescenceThicknessMap, t(p.iridescenceThicknessMap, m.iridescenceThicknessMapTransform))), p.transmission > 0 && (m.transmission.value = p.transmission, m.transmissionSamplerMap.value = M.texture, m.transmissionSamplerSize.value.set(M.width, M.height), p.transmissionMap && (m.transmissionMap.value = p.transmissionMap, t(p.transmissionMap, m.transmissionMapTransform)), m.thickness.value = p.thickness, p.thicknessMap && (m.thicknessMap.value = p.thicknessMap, t(p.thicknessMap, m.thicknessMapTransform)), m.attenuationDistance.value = p.attenuationDistance, m.attenuationColor.value.copy(p.attenuationColor)), p.anisotropy > 0 && (m.anisotropyVector.value.set(p.anisotropy * Math.cos(p.anisotropyRotation), p.anisotropy * Math.sin(p.anisotropyRotation)), p.anisotropyMap && (m.anisotropyMap.value = p.anisotropyMap, t(p.anisotropyMap, m.anisotropyMapTransform))), m.specularIntensity.value = p.specularIntensity, m.specularColor.value.copy(p.specularColor), p.specularColorMap && (m.specularColorMap.value = p.specularColorMap, t(p.specularColorMap, m.specularColorMapTransform)), p.specularIntensityMap && (m.specularIntensityMap.value = p.specularIntensityMap, t(p.specularIntensityMap, m.specularIntensityMapTransform));
  }
  function g(m, p) {
    p.matcap && (m.matcap.value = p.matcap);
  }
  function y(m, p) {
    let M = e.get(p).light;
    m.referencePosition.value.setFromMatrixPosition(M.matrixWorld), m.nearDistance.value = M.shadow.camera.near, m.farDistance.value = M.shadow.camera.far;
  }
  return { refreshFogUniforms: n, refreshMaterialUniforms: s };
}
function Ex(i13, e, t, n) {
  let s = {}, r = {};
  function a(M, E) {
    let S = E.program;
    n.uniformBlockBinding(M, S, s[M.id]);
  }
  function o(M, E) {
    let S = s[M.id];
    S === void 0 && (g(M), S = l(M), s[M.id] = S, M.addEventListener("dispose", m));
    let w = E.program;
    n.updateUBOMapping(M, w);
    let A = e.render.frame;
    r[M.id] !== A && (c(M), r[M.id] = A);
  }
  function l(M) {
    let E = i13.createBuffer(), S = M.__size, w = M.usage;
    return i13.bindBuffer(i13.UNIFORM_BUFFER, E), i13.bufferData(i13.UNIFORM_BUFFER, S, w), i13.bindBuffer(i13.UNIFORM_BUFFER, null), E;
  }
  function c(M) {
    let E = s[M.id], S = M.uniforms, w = M.__cache;
    i13.bindBuffer(i13.UNIFORM_BUFFER, E);
    for (let A = 0, _ = S.length; A < _; A++) {
      let b = S[A];
      if (Array.isArray(b)) for (let O = 0, P = b.length; O < P; O++) h(b[O], A, O, w);
      else h(b, A, 0, w);
    }
    i13.bindBuffer(i13.UNIFORM_BUFFER, null);
  }
  function h(M, E, S, w) {
    if (d(M, E, S, w) === true) {
      let A = M.__offset, _ = M.value;
      if (Array.isArray(_)) {
        let b = 0;
        for (let O = 0; O < _.length; O++) {
          let P = _[O], D = y(P, true);
          u(P, M.__data, b), b += D.storage / Float32Array.BYTES_PER_ELEMENT;
        }
      } else u(_, M.__data, 0);
      i13.bufferSubData(i13.UNIFORM_BUFFER, A, M.__data);
    }
  }
  function u(M, E, S) {
    typeof M == "number" || typeof M == "boolean" ? E[S] = M : M.isMatrix3 ? (E[S] = M.elements[0], E[S + 1] = M.elements[1], E[S + 2] = M.elements[2], E[S + 3] = 0, E[S + 4] = M.elements[3], E[S + 5] = M.elements[4], E[S + 6] = M.elements[5], E[S + 7] = 0, E[S + 8] = M.elements[6], E[S + 9] = M.elements[7], E[S + 10] = M.elements[8], E[S + 11] = 0) : ArrayBuffer.isView(M) ? E.set(M.subarray(0, E.length - S), S) : M.toArray(E, S);
  }
  function d(M, E, S, w) {
    let A = M.value, _ = E + "_" + S;
    if (Array.isArray(A)) {
      w[_] === void 0 && (w[_] = []);
      let b = w[_], O = false;
      for (let P = 0; P < A.length; P++) f(A[P], b, P) === true && (O = true);
      return O;
    }
    return f(A, w, _);
  }
  function f(M, E, S) {
    if (E[S] === void 0) return typeof M == "number" || typeof M == "boolean" ? E[S] = M : ArrayBuffer.isView(M) ? E[S] = M.slice() : E[S] = M.clone(), true;
    {
      let w = E[S];
      if (typeof M == "number" || typeof M == "boolean") {
        if (w !== M) return E[S] = M, true;
      } else {
        if (ArrayBuffer.isView(M)) return true;
        if (w.equals(M) === false) return w.copy(M), true;
      }
    }
    return false;
  }
  function g(M) {
    let E = M.uniforms, S = 0, w = 16;
    for (let _ = 0, b = E.length; _ < b; _++) {
      let O = Array.isArray(E[_]) ? E[_] : [E[_]];
      for (let P = 0, D = O.length; P < D; P++) {
        let H = O[P], Y = Array.isArray(H.value) ? H.value : [H.value], I = Array.isArray(E[_]) || Array.isArray(H.value), X = S;
        for (let G = 0, ne = Y.length; G < ne; G++) {
          let W = Y[G], Q = y(W, I), ee = S % w, Se = ee % Q.boundary, Oe = ee + Se;
          S += Se, Oe !== 0 && w - Oe < Q.storage && (S += w - Oe), G === 0 && (X = S), S += Q.storage;
        }
        let $ = H.type === "int" ? Int32Array : H.type === "uint" ? Uint32Array : Float32Array;
        H.__data = new $((S - X) / Float32Array.BYTES_PER_ELEMENT), H.__offset = X;
      }
    }
    let A = S % w;
    return A > 0 && (S += w - A), M.__size = S, M.__cache = {}, this;
  }
  function y(M, E) {
    let S = { boundary: 0, storage: 0 };
    return typeof M == "number" || typeof M == "boolean" ? (S.boundary = 4, S.storage = 4) : M.isVector2 ? (S.boundary = 8, S.storage = 8) : M.isVector3 || M.isColor ? (S.boundary = 16, S.storage = 12) : M.isVector4 ? (S.boundary = 16, S.storage = 16) : M.isMatrix3 ? (S.boundary = 16, S.storage = 48) : M.isMatrix4 ? (S.boundary = 16, S.storage = 64) : M.isTexture ? Te("WebGLRenderer: Texture samplers can not be part of an uniforms group.") : ArrayBuffer.isView(M) ? (S.boundary = 16, S.storage = M.byteLength) : Te("WebGLRenderer: Unsupported uniform value type.", M), E === true && (S.boundary = 16, S.storage = Math.ceil(S.storage / 16) * 16), S;
  }
  function m(M) {
    let E = M.target;
    E.removeEventListener("dispose", m), i13.deleteBuffer(s[E.id]), delete s[E.id], delete r[E.id];
  }
  function p() {
    for (let M in s) i13.deleteBuffer(s[M]);
    s = {}, r = {};
  }
  return { bind: a, update: o, dispose: p };
}
var wx = new Uint16Array([12469, 15057, 12620, 14925, 13266, 14620, 13807, 14376, 14323, 13990, 14545, 13625, 14713, 13328, 14840, 12882, 14931, 12528, 14996, 12233, 15039, 11829, 15066, 11525, 15080, 11295, 15085, 10976, 15082, 10705, 15073, 10495, 13880, 14564, 13898, 14542, 13977, 14430, 14158, 14124, 14393, 13732, 14556, 13410, 14702, 12996, 14814, 12596, 14891, 12291, 14937, 11834, 14957, 11489, 14958, 11194, 14943, 10803, 14921, 10506, 14893, 10278, 14858, 9960, 14484, 14039, 14487, 14025, 14499, 13941, 14524, 13740, 14574, 13468, 14654, 13106, 14743, 12678, 14818, 12344, 14867, 11893, 14889, 11509, 14893, 11180, 14881, 10751, 14852, 10428, 14812, 10128, 14765, 9754, 14712, 9466, 14764, 13480, 14764, 13475, 14766, 13440, 14766, 13347, 14769, 13070, 14786, 12713, 14816, 12387, 14844, 11957, 14860, 11549, 14868, 11215, 14855, 10751, 14825, 10403, 14782, 10044, 14729, 9651, 14666, 9352, 14599, 9029, 14967, 12835, 14966, 12831, 14963, 12804, 14954, 12723, 14936, 12564, 14917, 12347, 14900, 11958, 14886, 11569, 14878, 11247, 14859, 10765, 14828, 10401, 14784, 10011, 14727, 9600, 14660, 9289, 14586, 8893, 14508, 8533, 15111, 12234, 15110, 12234, 15104, 12216, 15092, 12156, 15067, 12010, 15028, 11776, 14981, 11500, 14942, 11205, 14902, 10752, 14861, 10393, 14812, 9991, 14752, 9570, 14682, 9252, 14603, 8808, 14519, 8445, 14431, 8145, 15209, 11449, 15208, 11451, 15202, 11451, 15190, 11438, 15163, 11384, 15117, 11274, 15055, 10979, 14994, 10648, 14932, 10343, 14871, 9936, 14803, 9532, 14729, 9218, 14645, 8742, 14556, 8381, 14461, 8020, 14365, 7603, 15273, 10603, 15272, 10607, 15267, 10619, 15256, 10631, 15231, 10614, 15182, 10535, 15118, 10389, 15042, 10167, 14963, 9787, 14883, 9447, 14800, 9115, 14710, 8665, 14615, 8318, 14514, 7911, 14411, 7507, 14279, 7198, 15314, 9675, 15313, 9683, 15309, 9712, 15298, 9759, 15277, 9797, 15229, 9773, 15166, 9668, 15084, 9487, 14995, 9274, 14898, 8910, 14800, 8539, 14697, 8234, 14590, 7790, 14479, 7409, 14367, 7067, 14178, 6621, 15337, 8619, 15337, 8631, 15333, 8677, 15325, 8769, 15305, 8871, 15264, 8940, 15202, 8909, 15119, 8775, 15022, 8565, 14916, 8328, 14804, 8009, 14688, 7614, 14569, 7287, 14448, 6888, 14321, 6483, 14088, 6171, 15350, 7402, 15350, 7419, 15347, 7480, 15340, 7613, 15322, 7804, 15287, 7973, 15229, 8057, 15148, 8012, 15046, 7846, 14933, 7611, 14810, 7357, 14682, 7069, 14552, 6656, 14421, 6316, 14251, 5948, 14007, 5528, 15356, 5942, 15356, 5977, 15353, 6119, 15348, 6294, 15332, 6551, 15302, 6824, 15249, 7044, 15171, 7122, 15070, 7050, 14949, 6861, 14818, 6611, 14679, 6349, 14538, 6067, 14398, 5651, 14189, 5311, 13935, 4958, 15359, 4123, 15359, 4153, 15356, 4296, 15353, 4646, 15338, 5160, 15311, 5508, 15263, 5829, 15188, 6042, 15088, 6094, 14966, 6001, 14826, 5796, 14678, 5543, 14527, 5287, 14377, 4985, 14133, 4586, 13869, 4257, 15360, 1563, 15360, 1642, 15358, 2076, 15354, 2636, 15341, 3350, 15317, 4019, 15273, 4429, 15203, 4732, 15105, 4911, 14981, 4932, 14836, 4818, 14679, 4621, 14517, 4386, 14359, 4156, 14083, 3795, 13808, 3437, 15360, 122, 15360, 137, 15358, 285, 15355, 636, 15344, 1274, 15322, 2177, 15281, 2765, 15215, 3223, 15120, 3451, 14995, 3569, 14846, 3567, 14681, 3466, 14511, 3305, 14344, 3121, 14037, 2800, 13753, 2467, 15360, 0, 15360, 1, 15359, 21, 15355, 89, 15346, 253, 15325, 479, 15287, 796, 15225, 1148, 15133, 1492, 15008, 1749, 14856, 1882, 14685, 1886, 14506, 1783, 14324, 1608, 13996, 1398, 13702, 1183]), kn = null;
function Rx() {
  return kn === null && (kn = new Ls(wx, 16, 16, Ti, En), kn.name = "DFG_LUT", kn.minFilter = St, kn.magFilter = St, kn.wrapS = dn, kn.wrapT = dn, kn.generateMipmaps = false, kn.needsUpdate = true), kn;
}
var tl = class {
  constructor(e = {}) {
    let { canvas: t = cd(), context: n = null, depth: s = true, stencil: r = false, alpha: a = false, antialias: o = false, premultipliedAlpha: l = true, preserveDrawingBuffer: c = false, powerPreference: h = "default", failIfMajorPerformanceCaveat: u = false, reversedDepthBuffer: d = false, outputBufferType: f = Qt } = e;
    this.isWebGLRenderer = true;
    let g;
    if (n !== null) {
      if (typeof WebGLRenderingContext < "u" && n instanceof WebGLRenderingContext) throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");
      g = n.getContextAttributes().alpha;
    } else g = a;
    let y = f, m = /* @__PURE__ */ new Set([mo, po, fo]), p = /* @__PURE__ */ new Set([Qt, An, Xs, ts, co, ho]), M = new Uint32Array(4), E = new Int32Array(4), S = { textures: [], min: [], max: [], resolution: [] }, w = null, A = null, _ = [], b = [], O = null;
    this.domElement = t, this.debug = { checkShaderErrors: true, diagnostics: { keywords: false }, onShaderError: null }, this.autoClear = true, this.autoClearColor = true, this.autoClearDepth = true, this.autoClearStencil = true, this.sortObjects = true, this.clippingPlanes = [], this.localClippingEnabled = false, this.toneMapping = On, this.toneMappingExposure = 1, this.transmissionResolutionScale = 1;
    let P = this, D = false, H = null, Y = null, I = null, X = null;
    this._outputColorSpace = dt;
    let $ = 0, G = 0, ne = null, W = -1, Q = null, ee = new tt(), Se = new tt(), Oe = null, Z = new we(0), me = 0, ve = t.width, Re = t.height, ge = 1, ke = null, mt = null, Pe = new tt(0, 0, ve, Re), Qe = new tt(0, 0, ve, Re), it = false, qe = new Mi(), Pt = new Wa(), vt = false, Zt = false, ct = new Ne(), In = new N(), Et = new tt(), on = { background: null, fog: null, environment: null, overrideMaterial: null, isScene: true }, ln = false;
    function cn() {
      return ne === null ? ge : 1;
    }
    let L = n;
    function hn(v, C) {
      return t.getContext(v, C);
    }
    let at, ot, de, yt, Ce, Fe, T, x, F, te, j, re, he, q, K, oe, R, J, V, le, se, ae, Ae;
    try {
      let v = { alpha: true, depth: s, stencil: r, antialias: o, premultipliedAlpha: l, preserveDrawingBuffer: c, powerPreference: h, failIfMajorPerformanceCaveat: u };
      if ("setAttribute" in t && t.setAttribute("data-engine", `three.js r${"187"}`), t.addEventListener("webglcontextlost", Ee, false), t.addEventListener("webglcontextrestored", ze, false), t.addEventListener("webglcontextcreationerror", fe, false), L === null) {
        let C = "webgl2";
        if (L = hn(C, v), L === null) throw hn(C) ? new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes.") : new Error("THREE.WebGLRenderer: Error creating WebGL context.");
      }
      He();
    } catch (v) {
      throw t.removeEventListener("webglcontextlost", Ee, false), t.removeEventListener("webglcontextrestored", ze, false), t.removeEventListener("webglcontextcreationerror", fe, false), Le("WebGLRenderer: " + v.message), v;
    }
    function He() {
      at = new k0(L), at.init(), se = new Mx(L, at), ot = new R0(L, at, e, se), de = new vx(L, at), ot.reversedDepthBuffer && d && de.buffers.depth.setReversed(true), Y = L.createFramebuffer(), I = L.createFramebuffer(), X = L.createFramebuffer(), yt = new G0(L), Ce = new rx(), Fe = new yx(L, at, de, Ce, ot, se, yt), T = new B0(P), x = new Wp(L), ae = new E0(L, x), F = new z0(L, x, yt, ae), te = new W0(L, F, x, ae, yt), J = new V0(L, ot, Fe), K = new C0(Ce), j = new sx(P, T, at, ot, ae, K), re = new Ax(P, Ce), he = new ox(), q = new fx(at), R = new A0(P, T, de, te, g, l), oe = new xx(P, te, ot), Ae = new Ex(L, yt, ot, de), V = new w0(L, at, yt), le = new H0(L, at, yt), yt.programs = j.programs, P.capabilities = ot, P.extensions = at, P.properties = Ce, P.renderLists = he, P.shadowMap = oe, P.state = de, P.info = yt;
    }
    y !== Qt && (O = new q0(y, t.width, t.height, o, s, r));
    let ie = new zc(P, L);
    this.xr = ie, this.getContext = function() {
      return L;
    }, this.getContextAttributes = function() {
      return L.getContextAttributes();
    }, this.forceContextLoss = function() {
      let v = at.get("WEBGL_lose_context");
      v && v.loseContext();
    }, this.forceContextRestore = function() {
      let v = at.get("WEBGL_lose_context");
      v && v.restoreContext();
    }, this.getPixelRatio = function() {
      return ge;
    }, this.setPixelRatio = function(v) {
      v !== void 0 && (ge = v, this.setSize(ve, Re, false));
    }, this.getSize = function(v) {
      return v.set(ve, Re);
    }, this.setSize = function(v, C, z = true) {
      if (ie.isPresenting) {
        Te("WebGLRenderer: Can't change size while VR device is presenting.");
        return;
      }
      ve = v, Re = C, t.width = Math.floor(v * ge), t.height = Math.floor(C * ge), z === true && (t.style.width = v + "px", t.style.height = C + "px"), O !== null && O.setSize(t.width, t.height), this.setViewport(0, 0, v, C);
    }, this.getDrawingBufferSize = function(v) {
      return v.set(ve * ge, Re * ge).floor();
    }, this.setDrawingBufferSize = function(v, C, z) {
      ve = v, Re = C, ge = z, t.width = Math.floor(v * z), t.height = Math.floor(C * z), this.setViewport(0, 0, v, C);
    }, this.setEffects = function(v) {
      if (y === Qt) {
        Le("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");
        return;
      }
      if (v) {
        for (let C = 0; C < v.length; C++) if (v[C].isOutputPass === true) {
          Te("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");
          break;
        }
      }
      O.setEffects(v || []);
    }, this.getCurrentViewport = function(v) {
      return v.copy(ee);
    }, this.getViewport = function(v) {
      return v.copy(Pe);
    }, this.setViewport = function(v, C, z, U) {
      v.isVector4 ? Pe.set(v.x, v.y, v.z, v.w) : Pe.set(v, C, z, U), de.viewport(ee.copy(Pe).multiplyScalar(cn()).round());
    }, this.getScissor = function(v) {
      return v.copy(Qe);
    }, this.setScissor = function(v, C, z, U) {
      v.isVector4 ? Qe.set(v.x, v.y, v.z, v.w) : Qe.set(v, C, z, U), de.scissor(Se.copy(Qe).multiplyScalar(cn()).round());
    }, this.getScissorTest = function() {
      return it;
    }, this.setScissorTest = function(v) {
      de.setScissorTest(it = v);
    }, this.setOpaqueSort = function(v) {
      ke = v;
    }, this.setTransparentSort = function(v) {
      mt = v;
    }, this.getClearColor = function(v) {
      return v.copy(R.getClearColor());
    }, this.setClearColor = function() {
      R.setClearColor(...arguments);
    }, this.getClearAlpha = function() {
      return R.getClearAlpha();
    }, this.setClearAlpha = function() {
      R.setClearAlpha(...arguments);
    }, this.clear = function(v = true, C = true, z = true) {
      let U = 0;
      if (v) {
        let B = false;
        if (ne !== null) {
          let ue = ne.texture.format;
          B = m.has(ue);
        }
        if (B) {
          let ue = ne.texture.type, xe = p.has(ue), ce = R.getClearColor(), _e2 = R.getClearAlpha(), be = ce.r, Be = ce.g, Ye = ce.b;
          xe ? (M[0] = be, M[1] = Be, M[2] = Ye, M[3] = _e2, L.clearBufferuiv(L.COLOR, 0, M)) : (E[0] = be, E[1] = Be, E[2] = Ye, E[3] = _e2, L.clearBufferiv(L.COLOR, 0, E));
        } else U |= L.COLOR_BUFFER_BIT;
      }
      C && (U |= L.DEPTH_BUFFER_BIT, this.state.buffers.depth.setMask(true)), z && (U |= L.STENCIL_BUFFER_BIT, this.state.buffers.stencil.setMask(4294967295)), U !== 0 && L.clear(U);
    }, this.clearColor = function() {
      this.clear(true, false, false);
    }, this.clearDepth = function() {
      this.clear(false, true, false);
    }, this.clearStencil = function() {
      this.clear(false, false, true);
    }, this.setNodesHandler = function(v) {
      v.setRenderer(this), H = v;
    }, this.dispose = function() {
      t.removeEventListener("webglcontextlost", Ee, false), t.removeEventListener("webglcontextrestored", ze, false), t.removeEventListener("webglcontextcreationerror", fe, false), R.dispose(), he.dispose(), q.dispose(), Fe.dispose(), Ce.dispose(), T.dispose(), te.dispose(), F.dispose(), ae.dispose(), Ae.dispose(), j.dispose(), ie.dispose(), ie.removeEventListener("sessionstart", Ph), ie.removeEventListener("sessionend", Lh), Ci.stop();
    };
    function Ee(v) {
      v.preventDefault(), gr("WebGLRenderer: Context Lost."), D = true;
    }
    function ze() {
      gr("WebGLRenderer: Context Restored."), D = false;
      let v = yt.autoReset, C = oe.enabled, z = oe.autoUpdate, U = oe.needsUpdate, B = oe.type;
      He(), yt.autoReset = v, oe.enabled = C, oe.autoUpdate = z, oe.needsUpdate = U, oe.type = B;
    }
    function fe(v) {
      Le("WebGLRenderer: A WebGL context could not be created. Reason: ", v.statusMessage);
    }
    function et(v) {
      let C = v.target;
      C.removeEventListener("dispose", et), wt(C);
    }
    function wt(v) {
      ui(v), Ce.remove(v);
    }
    function ui(v) {
      let C = Ce.get(v).programs;
      C !== void 0 && (C.forEach(function(z) {
        j.releaseProgram(z);
      }), v.isShaderMaterial && j.releaseShaderCache(v));
    }
    this.renderBufferDirect = function(v, C, z, U, B, ue) {
      C === null && (C = on);
      let xe = B.isMesh && B.matrixWorld.determinantAffine() < 0, ce = Of(v, C, z, U, B);
      de.setMaterial(U, xe);
      let _e2 = z.index, be = 1;
      if (U.wireframe === true) {
        if (_e2 = F.getWireframeAttribute(z), _e2 === void 0) return;
        be = 2;
      }
      let Be = z.drawRange, Ye = z.attributes.position, ye = Be.start * be, Ke = (Be.start + Be.count) * be;
      ue !== null && (ye = Math.max(ye, ue.start * be), Ke = Math.min(Ke, (ue.start + ue.count) * be)), _e2 !== null ? (ye = Math.max(ye, 0), Ke = Math.min(Ke, _e2.count)) : Ye != null && (ye = Math.max(ye, 0), Ke = Math.min(Ke, Ye.count));
      let gt = Ke - ye;
      if (gt < 0 || gt === 1 / 0) return;
      ae.setup(B, U, ce, z, _e2);
      let rt, st = V;
      if (_e2 !== null && (rt = x.get(_e2), st = le, st.setIndex(rt)), B.isMesh) U.wireframe === true ? (de.setLineWidth(U.wireframeLinewidth * cn()), st.setMode(L.LINES)) : st.setMode(L.TRIANGLES);
      else if (B.isLine) {
        let Ut = U.linewidth;
        Ut === void 0 && (Ut = 1), de.setLineWidth(Ut * cn()), B.isLineSegments ? st.setMode(L.LINES) : B.isLineLoop ? st.setMode(L.LINE_LOOP) : st.setMode(L.LINE_STRIP);
      } else B.isPoints ? st.setMode(L.POINTS) : B.isSprite && st.setMode(L.TRIANGLES);
      if (B.isBatchedMesh) if (at.get("WEBGL_multi_draw")) st.renderMultiDraw(B._multiDrawStarts, B._multiDrawCounts, B._multiDrawCount);
      else {
        let Ut = B._multiDrawStarts, Me = B._multiDrawCounts, Vt = B._multiDrawCount, $e = _e2 ? x.get(_e2).bytesPerElement : 1, Ii = Ce.get(U).currentProgram.getUniforms();
        for (let Ft = 0; Ft < Vt; Ft++) Ii.setValue(L, "_gl_DrawID", Ft), st.render(Ut[Ft] / $e, Me[Ft]);
      }
      else if (B.isInstancedMesh) st.renderInstances(ye, gt, B.count);
      else if (z.isInstancedBufferGeometry) {
        let Ut = z._maxInstanceCount !== void 0 ? z._maxInstanceCount : 1 / 0, Me = Math.min(z.instanceCount, Ut);
        st.renderInstances(ye, gt, Me);
      } else st.render(ye, gt);
    };
    function Ih(v, C, z, U) {
      H !== null && v.isNodeMaterial && H.setObject(U, v), vt === true && K.setState(v, z, false), v.transparent === true && v.side === jt && v.forceSinglePass === false ? (v.side = Dt, v.needsUpdate = true, Qs(v, C, U), v.side = Fn, v.needsUpdate = true, Qs(v, C, U), v.side = jt) : Qs(v, C, U);
    }
    this.compile = function(v, C, z = null) {
      z === null && (z = v), H !== null && H.renderStart(v, C, z), A = q.get(z), A.init(C), b.push(A), z.traverseVisible(function(B) {
        B.isLight && B.layers.test(C.layers) && (A.pushLight(B), B.castShadow && A.pushShadow(B));
      }), v !== z && v.traverseVisible(function(B) {
        B.isLight && B.layers.test(C.layers) && (A.pushLight(B), B.castShadow && A.pushShadow(B));
      }), A.setupLights(), H !== null && H.updateLights(A.state.lightsArray), Zt = this.localClippingEnabled, vt = K.init(this.clippingPlanes, Zt), vt === true && K.setGlobalState(this.clippingPlanes, C), H !== null && oe.render(A.state.shadowsArray, z, C);
      let U = /* @__PURE__ */ new Set();
      return v.traverse(function(B) {
        if (!(B.isMesh || B.isPoints || B.isLine || B.isSprite)) return;
        let ue = B.material;
        if (ue) if (Array.isArray(ue)) for (let xe = 0; xe < ue.length; xe++) {
          let ce = ue[xe];
          Ih(ce, z, C, B), U.add(ce);
        }
        else Ih(ue, z, C, B), U.add(ue);
      }), A = b.pop(), H !== null && H.renderEnd(), U;
    }, this.compileAsync = function(v, C, z = null) {
      let U = this.compile(v, C, z);
      return new Promise((B) => {
        function ue() {
          if (U.forEach(function(xe) {
            let _e2 = Ce.get(xe).currentProgram;
            (_e2 === void 0 || _e2.isReady()) && U.delete(xe);
          }), U.size === 0) {
            B(v);
            return;
          }
          setTimeout(ue, 10);
        }
        at.get("KHR_parallel_shader_compile") !== null ? ue() : setTimeout(ue, 10);
      });
    };
    let ml = null;
    function Uf(v) {
      ml && ml(v);
    }
    function Ph() {
      Ci.stop();
    }
    function Lh() {
      Ci.start();
    }
    let Ci = new kd();
    Ci.setAnimationLoop(Uf), typeof self < "u" && Ci.setContext(self), this.setAnimationLoop = function(v) {
      ml = v, ie.setAnimationLoop(v), v === null ? Ci.stop() : Ci.start();
    }, ie.addEventListener("sessionstart", Ph), ie.addEventListener("sessionend", Lh), this.render = function(v, C) {
      if (C !== void 0 && C.isCamera !== true) {
        Le("WebGLRenderer.render: camera is not an instance of THREE.Camera.");
        return;
      }
      if (D === true) return;
      H !== null && H.renderStart(v, C);
      let z = ie.enabled === true && ie.isPresenting === true, U = O !== null && (ne === null || z) && O.begin(P, ne);
      if (v.matrixWorldAutoUpdate === true && v.updateMatrixWorld(), C.parent === null && C.matrixWorldAutoUpdate === true && C.updateMatrixWorld(), ie.enabled === true && ie.isPresenting === true && (O === null || O.isCompositing() === false) && (ie.cameraAutoUpdate === true && ie.updateCamera(C), C = ie.getCamera()), v.isScene === true && v.onBeforeRender(P, v, C, ne), A = q.get(v, b.length), A.init(C), A.state.textureUnits = Fe.getTextureUnits(), b.push(A), ct.multiplyMatrices(C.projectionMatrix, C.matrixWorldInverse), C.isArrayCamera ? Pt.setFromArrayCamera(C) : qe.setFromProjectionMatrix(ct, fn, C.reversedDepth), Zt = this.localClippingEnabled, vt = K.init(this.clippingPlanes, Zt), w = he.get(v, _.length), w.init(), _.push(w), this.info.render.frame++, ie.enabled === true && ie.isPresenting === true) {
        let xe = P.xr.getDepthSensingMesh();
        xe !== null && gl(xe, C, -1 / 0, P.sortObjects);
      }
      gl(v, C, 0, P.sortObjects), w.finish(), H !== null && H.updateLights(A.state.lightsArray), P.sortObjects === true && w.sort(ke, mt), ln = ie.enabled === false || ie.isPresenting === false || ie.hasDepthSensing() === false, ln && R.addToRenderList(w, v), this.info.autoReset === true && this.info.reset(), vt === true && K.beginShadows();
      let B = A.state.shadowsArray;
      if (oe.render(B, v, C), vt === true && K.endShadows(), (U && O.hasRenderPass()) === false) {
        let xe = w.opaque, ce = w.transmissive;
        if (A.setupLights(), C.isArrayCamera) {
          let _e2 = C.cameras;
          if (ce.length > 0) for (let be = 0, Be = _e2.length; be < Be; be++) {
            let Ye = _e2[be];
            Dh(xe, ce, v, Ye);
          }
          ln && R.render(v);
          for (let be = 0, Be = _e2.length; be < Be; be++) {
            let Ye = _e2[be];
            Nh(w, v, Ye, Ye.viewport);
          }
        } else ce.length > 0 && Dh(xe, ce, v, C), ln && R.render(v), Nh(w, v, C);
      }
      ne !== null && G === 0 && (Fe.updateMultisampleRenderTarget(ne), Fe.updateRenderTargetMipmap(ne)), U && O.end(P), v.isScene === true && v.onAfterRender(P, v, C), ae.resetDefaultState(), W = -1, Q = null, b.pop(), b.length > 0 ? (A = b[b.length - 1], Fe.setTextureUnits(A.state.textureUnits), vt === true && K.setGlobalState(P.clippingPlanes, A.state.camera)) : A = null, _.pop(), _.length > 0 ? w = _[_.length - 1] : w = null, H !== null && H.renderEnd();
    };
    function gl(v, C, z, U) {
      if (v.visible === false) return;
      if (v.layers.test(C.layers)) {
        if (v.isGroup) z = v.renderOrder;
        else if (v.isLOD) v.autoUpdate === true && v.update(C);
        else if (v.isLight) A.pushLight(v), v.castShadow && A.pushShadow(v);
        else if (v.isSprite) {
          let xe = C.isArrayCamera ? Pt : qe;
          if (!v.frustumCulled || v.intersectsFrustum(xe)) {
            U && Et.setFromMatrixPosition(v.matrixWorld).applyMatrix4(ct);
            let ce = te.update(v), _e2 = v.material;
            _e2.visible && w.push(v, ce, _e2, z, Et.z, null, C);
          }
        } else if (v.isMesh || v.isLine || v.isPoints) {
          let xe = C.isArrayCamera ? Pt : qe;
          if (!v.frustumCulled || v.intersectsFrustum(xe)) {
            let ce = te.update(v), _e2 = v.material;
            if (U && (v.boundingSphere !== void 0 ? (v.boundingSphere === null && v.computeBoundingSphere(), Et.copy(v.boundingSphere.center)) : (ce.boundingSphere === null && ce.computeBoundingSphere(), Et.copy(ce.boundingSphere.center)), Et.applyMatrix4(v.matrixWorld).applyMatrix4(ct)), Array.isArray(_e2)) {
              let be = ce.groups;
              for (let Be = 0, Ye = be.length; Be < Ye; Be++) {
                let ye = be[Be], Ke = _e2[ye.materialIndex];
                Ke && Ke.visible && w.push(v, ce, Ke, z, Et.z, ye, C);
              }
            } else _e2.visible && w.push(v, ce, _e2, z, Et.z, null, C);
          }
        }
      }
      let ue = v.children;
      for (let xe = 0, ce = ue.length; xe < ce; xe++) gl(ue[xe], C, z, U);
    }
    function Nh(v, C, z, U) {
      let { opaque: B, transmissive: ue, transparent: xe } = v;
      A.setupLightsView(z), vt === true && K.setGlobalState(P.clippingPlanes, z), U && de.viewport(ee.copy(U)), B.length > 0 && na(B, C, z), ue.length > 0 && na(ue, C, z), xe.length > 0 && na(xe, C, z), de.buffers.depth.setTest(true), de.buffers.depth.setMask(true), de.buffers.color.setMask(true), de.setPolygonOffset(false);
    }
    function Dh(v, C, z, U) {
      if ((z.isScene === true ? z.overrideMaterial : null) !== null) return;
      if (A.state.transmissionRenderTarget[U.id] === void 0) {
        let ye = at.has("EXT_color_buffer_half_float") || at.has("EXT_color_buffer_float");
        A.state.transmissionRenderTarget[U.id] = new nn(1, 1, { generateMipmaps: true, type: ye ? En : Qt, minFilter: pn, samples: Math.max(4, ot.samples), stencilBuffer: r, resolveDepthBuffer: false, resolveStencilBuffer: false, storeMultisampledDepthBuffer: false, storeMultisampledStencilBuffer: false, colorSpace: Ve.workingColorSpace });
      }
      let ue = A.state.transmissionRenderTarget[U.id], xe = U.viewport || ee;
      ue.setSize(xe.z * P.transmissionResolutionScale, xe.w * P.transmissionResolutionScale);
      let ce = P.getRenderTarget(), _e2 = P.getActiveCubeFace(), be = P.getActiveMipmapLevel();
      P.setRenderTarget(ue), P.getClearColor(Z), me = P.getClearAlpha(), me < 1 && P.setClearColor(16777215, 0.5), P.clear(), ln && R.render(z);
      let Be = P.toneMapping;
      P.toneMapping = On;
      let Ye = U.viewport;
      if (U.viewport !== void 0 && (U.viewport = void 0), A.setupLightsView(U), vt === true && K.setGlobalState(P.clippingPlanes, U), na(v, z, U), Fe.updateMultisampleRenderTarget(ue), Fe.updateRenderTargetMipmap(ue), at.has("WEBGL_multisampled_render_to_texture") === false) {
        let ye = false;
        for (let Ke = 0, gt = C.length; Ke < gt; Ke++) {
          let rt = C[Ke], { object: st, geometry: Ut, material: Me, group: Vt } = rt;
          if (Me.side === jt && st.layers.test(U.layers)) {
            let $e = Me.side;
            Me.side = Dt, Me.needsUpdate = true, Uh(st, z, U, Ut, Me, Vt), Me.side = $e, Me.needsUpdate = true, ye = true;
          }
        }
        ye === true && (Fe.updateMultisampleRenderTarget(ue), Fe.updateRenderTargetMipmap(ue));
      }
      P.setRenderTarget(ce, _e2, be), P.setClearColor(Z, me), Ye !== void 0 && (U.viewport = Ye), P.toneMapping = Be;
    }
    function na(v, C, z) {
      let U = C.isScene === true ? C.overrideMaterial : null;
      for (let B = 0, ue = v.length; B < ue; B++) {
        let xe = v[B], { object: ce, geometry: _e2, group: be } = xe, Be = xe.material;
        Be.allowOverride === true && U !== null && (Be = U), ce.layers.test(z.layers) && Uh(ce, C, z, _e2, Be, be);
      }
    }
    function Uh(v, C, z, U, B, ue) {
      H !== null && B.isNodeMaterial && H.setObject(v, B), v.onBeforeRender(P, C, z, U, B, ue), v.modelViewMatrix.multiplyMatrices(z.matrixWorldInverse, v.matrixWorld), v.normalMatrix.getNormalMatrix(v.modelViewMatrix), B.onBeforeRender(P, C, z, U, v, ue), B.transparent === true && B.side === jt && B.forceSinglePass === false ? (B.side = Dt, B.needsUpdate = true, P.renderBufferDirect(z, C, U, B, v, ue), B.side = Fn, B.needsUpdate = true, P.renderBufferDirect(z, C, U, B, v, ue), B.side = jt) : P.renderBufferDirect(z, C, U, B, v, ue), v.onAfterRender(P, C, z, U, B, ue);
    }
    function Fh(v) {
      let C = 0;
      for (let z of v) z.texture !== null && C++;
      return C;
    }
    function Qs(v, C, z) {
      C.isScene !== true && (C = on);
      let U = Ce.get(v), B = A.state.lights, ue = A.state.shadowsArray, xe = B.state.version, ce = j.getParameters(v, B.state, ue, C, z, A.state.lightProbeGridArray), _e2 = j.getProgramCacheKey(ce), be = U.programs;
      U.environment = v.isMeshStandardMaterial || v.isMeshLambertMaterial || v.isMeshPhongMaterial ? C.environment : null, U.fog = C.fog;
      let Be = v.isMeshStandardMaterial || v.isMeshLambertMaterial && !v.envMap || v.isMeshPhongMaterial && !v.envMap;
      U.envMap = T.get(v.envMap || U.environment, Be), U.envMapRotation = U.environment !== null && v.envMap === null ? C.environmentRotation : v.envMapRotation, be === void 0 && (v.addEventListener("dispose", et), be = /* @__PURE__ */ new Map(), U.programs = be, U.programVariants = /* @__PURE__ */ new Map());
      let Ye = be.get(_e2);
      if (Ye !== void 0) {
        if (U.currentProgram === Ye && U.lightsStateVersion === xe) return Bh(v, ce), Ye;
      } else ce.uniforms = j.getUniforms(v), H !== null && v.isNodeMaterial && H.build(v, z, ce), v.onBeforeCompile(ce, P), Ye = j.acquireProgram(ce, _e2), be.set(_e2, Ye), U.uniforms = ce.uniforms;
      let ye = U.uniforms;
      return (!v.isShaderMaterial && !v.isRawShaderMaterial || v.clipping === true) && (ye.clippingPlanes = K.uniform), Bh(v, ce), U.needsLights = kf(v), U.lightsStateVersion = xe, U.needsLights && (ye.ambientLightColor.value = B.state.ambient, ye.lightProbe.value = B.state.probe, ye.sunLights.value = B.state.sun, ye.sunLightShadows.value = B.state.sunShadow, ye.directionalLights.value = B.state.directional, ye.directionalLightShadows.value = B.state.directionalShadow, ye.spotLights.value = B.state.spot, ye.spotLightShadows.value = B.state.spotShadow, ye.rectAreaLights.value = B.state.rectArea, ye.ltc_1.value = B.state.rectAreaLTC1, ye.ltc_2.value = B.state.rectAreaLTC2, ye.pointLights.value = B.state.point, ye.pointLightShadows.value = B.state.pointShadow, ye.hemisphereLights.value = B.state.hemi, ye.sunShadowMatrix.value = B.state.sunShadowMatrix, ye.sunShadowCascade.value = B.state.sunShadowCascade, ye.directionalShadowMatrix.value = B.state.directionalShadowMatrix, ye.spotLightMatrix.value = B.state.spotLightMatrix, ye.spotLightMap.value = B.state.spotLightMap, ye.pointShadowMatrix.value = B.state.pointShadowMatrix), U.numLightProbeGrids = Fh(A.state.lightProbeGridArray), U.currentProgram = Ye, U.uniformsList = null, Ye;
    }
    function Ff(v, C, z, U, B) {
      let ue = Ce.get(v), xe = ue.currentProgram.id + "," + U + "," + B, ce = ue.programVariants.get(xe);
      return ce === void 0 ? (ce = Qs(v, C, z), ue.programVariants.set(xe, ce)) : (ue.currentProgram = ce, ue.uniformsList = null, ue.outputColorSpace = U, ue.toneMapping = B), ce;
    }
    function Oh(v) {
      if (v.uniformsList === null) {
        let C = v.currentProgram.getUniforms();
        v.uniformsList = Ys.seqWithValue(C.seq, v.uniforms);
      }
      return v.uniformsList;
    }
    function Bh(v, C) {
      let z = Ce.get(v);
      z.outputColorSpace = C.outputColorSpace, z.batching = C.batching, z.batchingColor = C.batchingColor, z.instancing = C.instancing, z.instancingColor = C.instancingColor, z.instancingMorph = C.instancingMorph, z.skinning = C.skinning, z.morphTargets = C.morphTargets, z.morphNormals = C.morphNormals, z.morphColors = C.morphColors, z.morphTargetsCount = C.morphTargetsCount, z.numClippingPlanes = C.numClippingPlanes, z.numIntersection = C.numClipIntersection, z.vertexAlphas = C.vertexAlphas, z.vertexTangents = C.vertexTangents, z.toneMapping = C.toneMapping;
    }
    function Of(v, C, z, U, B) {
      C.isScene !== true && (C = on), Fe.resetTextureUnits();
      let ue = C.fog, xe = U.isMeshStandardMaterial || U.isMeshLambertMaterial || U.isMeshPhongMaterial ? C.environment : null, ce = ne === null ? P.outputColorSpace : ne.isXRRenderTarget === true ? ne.texture.colorSpace : Ve.workingColorSpace, _e2 = U.isMeshStandardMaterial || U.isMeshLambertMaterial && !U.envMap || U.isMeshPhongMaterial && !U.envMap, be = T.get(U.envMap || xe, _e2), Be = U.vertexColors === true && !!z.attributes.color && z.attributes.color.itemSize === 4, Ye = !!z.attributes.tangent && (!!U.normalMap || U.anisotropy > 0), ye = !!z.morphAttributes.position, Ke = !!z.morphAttributes.normal, gt = !!z.morphAttributes.color, rt = On;
      U.toneMapped && (ne === null || ne.isXRRenderTarget === true) && (rt = P.toneMapping);
      let st = z.morphAttributes.position || z.morphAttributes.normal || z.morphAttributes.color, Ut = st !== void 0 ? st.length : 0, Me = Ce.get(U), Vt = A.state.lights;
      if (vt === true && (Zt === true || v !== Q)) {
        let ht = v === Q && U.id === W;
        K.setState(U, v, ht);
      }
      let $e = false, Ii = false;
      U.version === Me.__version ? Me.needsLights && Me.lightsStateVersion !== Vt.state.version || B.isBatchedMesh && Me.batching === false || !B.isBatchedMesh && Me.batching === true || B.isBatchedMesh && Me.batchingColor === true && B._colorsTexture === null || B.isBatchedMesh && Me.batchingColor === false && B._colorsTexture !== null || B.isInstancedMesh && Me.instancing === false || !B.isInstancedMesh && Me.instancing === true || B.isSkinnedMesh && Me.skinning === false || !B.isSkinnedMesh && Me.skinning === true || B.isInstancedMesh && Me.instancingColor === true && B.instanceColor === null || B.isInstancedMesh && Me.instancingColor === false && B.instanceColor !== null || B.isInstancedMesh && Me.instancingMorph === true && B.morphTexture === null || B.isInstancedMesh && Me.instancingMorph === false && B.morphTexture !== null || Me.envMap !== be || U.fog === true && Me.fog !== ue || Me.numClippingPlanes !== void 0 && (Me.numClippingPlanes !== K.numPlanes || Me.numIntersection !== K.numIntersection) || Me.vertexAlphas !== Be || Me.vertexTangents !== Ye || Me.morphTargets !== ye || Me.morphNormals !== Ke || Me.morphColors !== gt || Me.morphTargetsCount !== Ut || Me.numLightProbeGrids !== Fh(A.state.lightProbeGridArray) ? $e = true : (Me.outputColorSpace !== ce || Me.toneMapping !== rt) && (Ii = true) : ($e = true, Me.__version = U.version);
      let Ft = Me.currentProgram;
      ($e === true || Ii === true) && (Ft = Ii === true ? Ff(U, C, B, ce, rt) : Qs(U, C, B), H && U.isNodeMaterial && H.onUpdateProgram(U, Ft, Me));
      let ia = false, di = false, Pi = false, Ze = Ft.getUniforms(), Lt = Me.uniforms;
      if (de.useProgram(Ft.program) && (ia = true, di = true, Pi = true), U.id !== W && (W = U.id, di = true), ia || Q !== v) {
        de.buffers.depth.getReversed() && v.reversedDepth !== true && (v._reversedDepth = true, v.updateProjectionMatrix()), Ze.setValue(L, "projectionMatrix", v.projectionMatrix), Ze.setValue(L, "viewMatrix", v.matrixWorldInverse);
        let Rt = Ze.map.cameraPosition;
        Rt !== void 0 && Rt.setValue(L, In.setFromMatrixPosition(v.matrixWorld)), ot.logarithmicDepthBuffer && Ze.setValue(L, "logDepthBufFC", 2 / (Math.log(v.far + 1) / Math.LN2)), (U.isMeshPhongMaterial || U.isMeshToonMaterial || U.isMeshLambertMaterial || U.isMeshBasicMaterial || U.isMeshStandardMaterial || U.isShaderMaterial) && Ze.setValue(L, "isOrthographic", v.isOrthographicCamera === true), Q !== v && (Q = v, di = true, Pi = true);
      }
      if (Me.needsLights && (Vt.state.sunShadowMap.length > 0 && Ze.setValue(L, "sunShadowMap", Vt.state.sunShadowMap, Fe), Vt.state.directionalShadowMap.length > 0 && Ze.setValue(L, "directionalShadowMap", Vt.state.directionalShadowMap, Fe), Vt.state.spotShadowMap.length > 0 && Ze.setValue(L, "spotShadowMap", Vt.state.spotShadowMap, Fe), Vt.state.pointShadowMap.length > 0 && Ze.setValue(L, "pointShadowMap", Vt.state.pointShadowMap, Fe)), B.isSkinnedMesh) {
        Ze.setOptional(L, B, "bindMatrix"), Ze.setOptional(L, B, "bindMatrixInverse");
        let ht = B.skeleton;
        ht && (ht.boneTexture === null && ht.computeBoneTexture(), Ze.setValue(L, "boneTexture", ht.boneTexture, Fe));
      }
      B.isBatchedMesh && (Ze.setOptional(L, B, "batchingTexture"), Ze.setValue(L, "batchingTexture", B._matricesTexture, Fe), Ze.setOptional(L, B, "batchingIdTexture"), Ze.setValue(L, "batchingIdTexture", B._indirectTexture, Fe), Ze.setOptional(L, B, "batchingColorTexture"), B._colorsTexture !== null && Ze.setValue(L, "batchingColorTexture", B._colorsTexture, Fe));
      let vn = z.morphAttributes;
      if ((vn.position !== void 0 || vn.normal !== void 0 || vn.color !== void 0) && J.update(B, z, Ft), (di || Me.receiveShadow !== B.receiveShadow) && (Me.receiveShadow = B.receiveShadow, Ze.setValue(L, "receiveShadow", B.receiveShadow)), (U.isMeshStandardMaterial || U.isMeshLambertMaterial || U.isMeshPhongMaterial) && U.envMap === null && C.environment !== null && (Lt.envMapIntensity.value = C.environmentIntensity), Lt.dfgLUT !== void 0 && (Lt.dfgLUT.value = Rx()), di) {
        if (Ze.setValue(L, "toneMappingExposure", P.toneMappingExposure), Me.needsLights && Bf(Lt, Pi), ue && U.fog === true && re.refreshFogUniforms(Lt, ue), re.refreshMaterialUniforms(Lt, U, ge, Re, A.state.transmissionRenderTarget[v.id]), Me.needsLights && Me.numLightProbeGrids > 0) {
          let ht = S, Rt = 0;
          for (let Wn of A.state.lightProbeGridArray) Wn.texture !== null && (ht.textures[Rt] = Wn.texture, ht.min[Rt] = Wn.boundingBox.min, ht.max[Rt] = Wn.boundingBox.max, ht.resolution[Rt] = Wn.resolution, Rt++);
          for (let Wn in ht) ht[Wn].length = Rt;
          Lt.probesSH.value = ht.textures, Lt.probesMin.value = ht.min, Lt.probesMax.value = ht.max, Lt.probesResolution.value = ht.resolution;
        }
        Ys.upload(L, Oh(Me), Lt, Fe);
      }
      if (U.isShaderMaterial && U.uniformsNeedUpdate === true && (Ys.upload(L, Oh(Me), Lt, Fe), U.uniformsNeedUpdate = false), U.isSpriteMaterial && Ze.setValue(L, "center", B.center), Ze.setValue(L, "modelViewMatrix", B.modelViewMatrix), Ze.setValue(L, "normalMatrix", B.normalMatrix), Ze.setValue(L, "modelMatrix", B.matrixWorld), U.uniformsGroups !== void 0) {
        let ht = U.uniformsGroups;
        for (let Rt = 0, Wn = ht.length; Rt < Wn; Rt++) {
          let zh = ht[Rt];
          Ae.update(zh, Ft), Ae.bind(zh, Ft);
        }
      }
      return Ft;
    }
    function Bf(v, C) {
      v.ambientLightColor.needsUpdate = C, v.lightProbe.needsUpdate = C, v.sunLights.needsUpdate = C, v.sunLightShadows.needsUpdate = C, v.directionalLights.needsUpdate = C, v.directionalLightShadows.needsUpdate = C, v.pointLights.needsUpdate = C, v.pointLightShadows.needsUpdate = C, v.spotLights.needsUpdate = C, v.spotLightShadows.needsUpdate = C, v.rectAreaLights.needsUpdate = C, v.hemisphereLights.needsUpdate = C;
    }
    function kf(v) {
      return v.isMeshLambertMaterial || v.isMeshToonMaterial || v.isMeshPhongMaterial || v.isMeshStandardMaterial || v.isShadowMaterial || v.isShaderMaterial && v.lights === true;
    }
    this.getActiveCubeFace = function() {
      return $;
    }, this.getActiveMipmapLevel = function() {
      return G;
    }, this.getRenderTarget = function() {
      return ne;
    }, this.setRenderTargetTextures = function(v, C, z) {
      let U = Ce.get(v);
      U.__autoAllocateDepthBuffer = v.resolveDepthBuffer === false, U.__autoAllocateDepthBuffer === false && (U.__useRenderToTexture = false), Ce.get(v.texture).__webglTexture = C, Ce.get(v.depthTexture).__webglTexture = U.__autoAllocateDepthBuffer ? void 0 : z, U.__hasExternalTextures = true;
    }, this.setRenderTargetFramebuffer = function(v, C) {
      let z = Ce.get(v);
      z.__webglFramebuffer = C, z.__useDefaultFramebuffer = C === void 0;
    }, this.setRenderTarget = function(v, C = 0, z = 0) {
      ne = v, $ = C, G = z;
      let U = null, B = false, ue = false;
      if (v) {
        let ce = Ce.get(v);
        if (ce.__useDefaultFramebuffer !== void 0) {
          de.bindFramebuffer(L.FRAMEBUFFER, ce.__webglFramebuffer), ee.copy(v.viewport), Se.copy(v.scissor), Oe = v.scissorTest, de.viewport(ee), de.scissor(Se), de.setScissorTest(Oe), W = -1;
          return;
        } else if (ce.__webglFramebuffer === void 0) Fe.setupRenderTarget(v);
        else if (ce.__hasExternalTextures) Fe.rebindTextures(v, Ce.get(v.texture).__webglTexture, Ce.get(v.depthTexture).__webglTexture);
        else if (v.depthBuffer) {
          let Be = v.depthTexture;
          if (ce.__boundDepthTexture !== Be) {
            if (Be !== null && Ce.has(Be) && (v.width !== Be.image.width || v.height !== Be.image.height)) throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");
            Fe.setupDepthRenderbuffer(v);
          }
        }
        let _e2 = v.texture;
        (_e2.isData3DTexture || _e2.isDataArrayTexture || _e2.isCompressedArrayTexture) && (ue = true);
        let be = Ce.get(v).__webglFramebuffer;
        v.isWebGLCubeRenderTarget ? (Array.isArray(be[C]) ? U = be[C][z] : U = be[C], B = true) : v.samples > 0 && Fe.useMultisampledRTT(v) === false ? U = Ce.get(v).__webglMultisampledFramebuffer : Array.isArray(be) ? U = be[z] : U = be, ee.copy(v.viewport), Se.copy(v.scissor), Oe = v.scissorTest;
      } else ee.copy(Pe).multiplyScalar(ge).floor(), Se.copy(Qe).multiplyScalar(ge).floor(), Oe = it;
      if (z !== 0 && (U = Y), de.bindFramebuffer(L.FRAMEBUFFER, U) && de.drawBuffers(v, U), de.viewport(ee), de.scissor(Se), de.setScissorTest(Oe), B) {
        let ce = Ce.get(v.texture);
        L.framebufferTexture2D(L.FRAMEBUFFER, L.COLOR_ATTACHMENT0, L.TEXTURE_CUBE_MAP_POSITIVE_X + C, ce.__webglTexture, z);
      } else if (ue) {
        let ce = C;
        for (let _e2 = 0; _e2 < v.textures.length; _e2++) {
          let be = Ce.get(v.textures[_e2]);
          L.framebufferTextureLayer(L.FRAMEBUFFER, L.COLOR_ATTACHMENT0 + _e2, be.__webglTexture, z, ce);
        }
      } else if (v !== null && z !== 0) {
        let ce = Ce.get(v.texture);
        L.framebufferTexture2D(L.FRAMEBUFFER, L.COLOR_ATTACHMENT0, L.TEXTURE_2D, ce.__webglTexture, z);
      }
      W = -1;
    };
    function kh(v) {
      let C = Ce.get(v);
      return (C.__readFormat !== v.format || C.__readType !== v.type) && (C.__readFormat = v.format, C.__readType = v.type, C.__formatReadable = ot.textureFormatReadable(v.format), C.__typeReadable = ot.textureTypeReadable(v.type)), C;
    }
    this.readRenderTargetPixels = function(v, C, z, U, B, ue, xe, ce = 0) {
      if (!(v && v.isWebGLRenderTarget)) {
        Le("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");
        return;
      }
      let _e2 = Ce.get(v).__webglFramebuffer;
      if (v.isWebGLCubeRenderTarget && xe !== void 0 && (_e2 = _e2[xe], Array.isArray(_e2) && (_e2 = _e2[0])), _e2) {
        de.bindFramebuffer(L.FRAMEBUFFER, _e2);
        try {
          let be = v.textures[ce], Be = be.format, Ye = be.type;
          v.textures.length > 1 && L.readBuffer(L.COLOR_ATTACHMENT0 + ce);
          let ye = kh(be);
          if (ye.__formatReadable === false) {
            Le("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");
            return;
          }
          if (ye.__typeReadable === false) {
            Le("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");
            return;
          }
          C >= 0 && C <= v.width - U && z >= 0 && z <= v.height - B && L.readPixels(C, z, U, B, se.convert(Be), se.convert(Ye), ue);
        } finally {
          let be = ne !== null ? Ce.get(ne).__webglFramebuffer : null;
          de.bindFramebuffer(L.FRAMEBUFFER, be);
        }
      }
    }, this.readRenderTargetPixelsAsync = function(v, C, z, U, B, ue, xe, ce = 0) {
      return __async(this, null, function* () {
        if (!(v && v.isWebGLRenderTarget)) throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");
        let _e2 = Ce.get(v).__webglFramebuffer;
        if (v.isWebGLCubeRenderTarget && xe !== void 0 && (_e2 = _e2[xe], Array.isArray(_e2) && (_e2 = _e2[0])), _e2) if (C >= 0 && C <= v.width - U && z >= 0 && z <= v.height - B) {
          de.bindFramebuffer(L.FRAMEBUFFER, _e2);
          let be = v.textures[ce], Be = be.format, Ye = be.type;
          v.textures.length > 1 && L.readBuffer(L.COLOR_ATTACHMENT0 + ce);
          let ye = kh(be);
          if (ye.__formatReadable === false) throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");
          if (ye.__typeReadable === false) throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");
          let Ke = L.createBuffer();
          L.bindBuffer(L.PIXEL_PACK_BUFFER, Ke), L.bufferData(L.PIXEL_PACK_BUFFER, ue.byteLength, L.STREAM_READ), L.readPixels(C, z, U, B, se.convert(Be), se.convert(Ye), 0), L.bindBuffer(L.PIXEL_PACK_BUFFER, null);
          let gt = ne !== null ? Ce.get(ne).__webglFramebuffer : null;
          de.bindFramebuffer(L.FRAMEBUFFER, gt);
          let rt = L.fenceSync(L.SYNC_GPU_COMMANDS_COMPLETE, 0);
          return L.flush(), yield ud(L, rt, 4), L.bindBuffer(L.PIXEL_PACK_BUFFER, Ke), L.getBufferSubData(L.PIXEL_PACK_BUFFER, 0, ue), L.bindBuffer(L.PIXEL_PACK_BUFFER, null), L.deleteBuffer(Ke), L.deleteSync(rt), ue;
        } else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.");
      });
    }, this.copyFramebufferToTexture = function(v, C = null, z = 0) {
      let U = Math.pow(2, -z), B = Math.floor(v.image.width * U), ue = Math.floor(v.image.height * U), xe = C !== null ? C.x : 0, ce = C !== null ? C.y : 0;
      Fe.setTexture2D(v, 0), L.copyTexSubImage2D(L.TEXTURE_2D, z, 0, 0, xe, ce, B, ue), de.unbindTexture();
    }, this.copyTextureToTexture = function(v, C, z = null, U = null, B = 0, ue = 0) {
      let xe, ce, _e2, be, Be, Ye, ye, Ke, gt, rt = v.isCompressedTexture ? v.mipmaps[ue] : v.image;
      if (z !== null) xe = z.max.x - z.min.x, ce = z.max.y - z.min.y, _e2 = z.isBox3 ? z.max.z - z.min.z : 1, be = z.min.x, Be = z.min.y, Ye = z.isBox3 ? z.min.z : 0;
      else {
        let Ze = Math.pow(2, -B);
        xe = Math.floor(rt.width * Ze), ce = Math.floor(rt.height * Ze), v.isDataArrayTexture ? _e2 = rt.depth : v.isData3DTexture ? _e2 = Math.floor(rt.depth * Ze) : _e2 = 1, be = 0, Be = 0, Ye = 0;
      }
      U !== null ? (ye = U.x, Ke = U.y, gt = U.z) : (ye = 0, Ke = 0, gt = 0);
      let st = se.convert(C.format), Ut = se.convert(C.type), Me;
      C.isData3DTexture ? (Fe.setTexture3D(C, 0), Me = L.TEXTURE_3D) : C.isDataArrayTexture || C.isCompressedArrayTexture ? (Fe.setTexture2DArray(C, 0), Me = L.TEXTURE_2D_ARRAY) : (Fe.setTexture2D(C, 0), Me = L.TEXTURE_2D), de.activeTexture(L.TEXTURE0), de.pixelStorei(L.UNPACK_FLIP_Y_WEBGL, C.flipY), de.pixelStorei(L.UNPACK_PREMULTIPLY_ALPHA_WEBGL, C.premultiplyAlpha), de.pixelStorei(L.UNPACK_ALIGNMENT, C.unpackAlignment);
      let Vt = de.getParameter(L.UNPACK_ROW_LENGTH), $e = de.getParameter(L.UNPACK_IMAGE_HEIGHT), Ii = de.getParameter(L.UNPACK_SKIP_PIXELS), Ft = de.getParameter(L.UNPACK_SKIP_ROWS), ia = de.getParameter(L.UNPACK_SKIP_IMAGES);
      de.pixelStorei(L.UNPACK_ROW_LENGTH, rt.width), de.pixelStorei(L.UNPACK_IMAGE_HEIGHT, rt.height), de.pixelStorei(L.UNPACK_SKIP_PIXELS, be), de.pixelStorei(L.UNPACK_SKIP_ROWS, Be), de.pixelStorei(L.UNPACK_SKIP_IMAGES, Ye);
      let di = v.isDataArrayTexture || v.isData3DTexture, Pi = C.isDataArrayTexture || C.isData3DTexture;
      if (v.isDepthTexture) {
        let Ze = Ce.get(v), Lt = Ce.get(C), vn = Ce.get(Ze.__renderTarget), ht = Ce.get(Lt.__renderTarget);
        de.bindFramebuffer(L.READ_FRAMEBUFFER, vn.__webglFramebuffer), de.bindFramebuffer(L.DRAW_FRAMEBUFFER, ht.__webglFramebuffer);
        for (let Rt = 0; Rt < _e2; Rt++) di && (L.framebufferTextureLayer(L.READ_FRAMEBUFFER, L.COLOR_ATTACHMENT0, Ce.get(v).__webglTexture, B, Ye + Rt), L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER, L.COLOR_ATTACHMENT0, Ce.get(C).__webglTexture, ue, gt + Rt)), L.blitFramebuffer(be, Be, be + xe, Be + ce, ye, Ke, ye + xe, Ke + ce, L.DEPTH_BUFFER_BIT, L.NEAREST);
        de.bindFramebuffer(L.READ_FRAMEBUFFER, null), de.bindFramebuffer(L.DRAW_FRAMEBUFFER, null);
      } else if (B !== 0 || v.isRenderTargetTexture || Ce.has(v)) {
        let Ze = Ce.get(v), Lt = Ce.get(C);
        de.bindFramebuffer(L.READ_FRAMEBUFFER, I), de.bindFramebuffer(L.DRAW_FRAMEBUFFER, X);
        for (let vn = 0; vn < _e2; vn++) di ? L.framebufferTextureLayer(L.READ_FRAMEBUFFER, L.COLOR_ATTACHMENT0, Ze.__webglTexture, B, Ye + vn) : L.framebufferTexture2D(L.READ_FRAMEBUFFER, L.COLOR_ATTACHMENT0, L.TEXTURE_2D, Ze.__webglTexture, B), Pi ? L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER, L.COLOR_ATTACHMENT0, Lt.__webglTexture, ue, gt + vn) : L.framebufferTexture2D(L.DRAW_FRAMEBUFFER, L.COLOR_ATTACHMENT0, L.TEXTURE_2D, Lt.__webglTexture, ue), B !== 0 ? L.blitFramebuffer(be, Be, be + xe, Be + ce, ye, Ke, ye + xe, Ke + ce, L.COLOR_BUFFER_BIT, L.NEAREST) : Pi ? L.copyTexSubImage3D(Me, ue, ye, Ke, gt + vn, be, Be, xe, ce) : L.copyTexSubImage2D(Me, ue, ye, Ke, be, Be, xe, ce);
        de.bindFramebuffer(L.READ_FRAMEBUFFER, null), de.bindFramebuffer(L.DRAW_FRAMEBUFFER, null);
      } else Pi ? v.isDataTexture || v.isData3DTexture ? L.texSubImage3D(Me, ue, ye, Ke, gt, xe, ce, _e2, st, Ut, rt.data) : C.isCompressedArrayTexture ? L.compressedTexSubImage3D(Me, ue, ye, Ke, gt, xe, ce, _e2, st, rt.data) : L.texSubImage3D(Me, ue, ye, Ke, gt, xe, ce, _e2, st, Ut, rt) : v.isDataTexture ? L.texSubImage2D(L.TEXTURE_2D, ue, ye, Ke, xe, ce, st, Ut, rt.data) : v.isCompressedTexture ? L.compressedTexSubImage2D(L.TEXTURE_2D, ue, ye, Ke, rt.width, rt.height, st, rt.data) : L.texSubImage2D(L.TEXTURE_2D, ue, ye, Ke, xe, ce, st, Ut, rt);
      de.pixelStorei(L.UNPACK_ROW_LENGTH, Vt), de.pixelStorei(L.UNPACK_IMAGE_HEIGHT, $e), de.pixelStorei(L.UNPACK_SKIP_PIXELS, Ii), de.pixelStorei(L.UNPACK_SKIP_ROWS, Ft), de.pixelStorei(L.UNPACK_SKIP_IMAGES, ia), ue === 0 && C.generateMipmaps === true && C.mipmapsAutoUpdate === true && L.generateMipmap(Me), de.unbindTexture();
    }, this.initRenderTarget = function(v) {
      Ce.get(v).__webglFramebuffer === void 0 && Fe.setupRenderTarget(v);
    }, this.initTexture = function(v) {
      v.isCubeTexture ? Fe.setTextureCube(v, 0) : v.isData3DTexture ? Fe.setTexture3D(v, 0) : v.isDataArrayTexture || v.isCompressedArrayTexture ? Fe.setTexture2DArray(v, 0) : Fe.setTexture2D(v, 0), de.unbindTexture();
    }, this.resetState = function() {
      $ = 0, G = 0, ne = null, de.reset(), ae.reset();
    }, typeof __THREE_DEVTOOLS__ < "u" && __THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe", { detail: this }));
  }
  get coordinateSystem() {
    return fn;
  }
  get outputColorSpace() {
    return this._outputColorSpace;
  }
  set outputColorSpace(e) {
    this._outputColorSpace = e;
    let t = this.getContext();
    t.drawingBufferColorSpace = Ve._getDrawingBufferColorSpace(e), t.unpackColorSpace = Ve._getUnpackColorSpace();
  }
};
function Hc(i13, e) {
  if (e === _c) return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."), i13;
  if (e === qs || e === qr) {
    let t = i13.getIndex();
    if (t === null) {
      let r = [], a = i13.getAttribute("position");
      if (a !== void 0) {
        for (let o = 0; o < a.count; o++) r.push(o);
        i13.setIndex(r), t = i13.getIndex();
      } else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."), i13;
    }
    let n = t.count - 2, s = [];
    if (e === qs) for (let r = 1; r <= n; r++) s.push(t.getX(0)), s.push(t.getX(r)), s.push(t.getX(r + 1));
    else for (let r = 0; r < n; r++) r % 2 === 0 ? (s.push(t.getX(r)), s.push(t.getX(r + 1)), s.push(t.getX(r + 2))) : (s.push(t.getX(r + 2)), s.push(t.getX(r + 1)), s.push(t.getX(r)));
    return s.length / 3 !== n && console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles."), i13.setIndex(s), i13.clearGroups(), i13;
  } else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:", e), i13;
}
function $r(i13) {
  let e = /* @__PURE__ */ new Map(), t = /* @__PURE__ */ new Map(), n = i13.clone();
  return Jd(i13, n, function(s, r) {
    e.set(r, s), t.set(s, r);
  }), n.traverse(function(s) {
    if (!s.isSkinnedMesh) return;
    let r = s, a = e.get(s), o = a.skeleton.bones;
    r.skeleton = a.skeleton.clone(), r.bindMatrix.copy(a.bindMatrix), r.skeleton.bones = o.map(function(l) {
      return t.get(l);
    }), r.bind(r.skeleton, r.bindMatrix);
  }), n;
}
function Jd(i13, e, t) {
  t(i13, e);
  for (let n = 0; n < i13.children.length; n++) Jd(i13.children[n], e.children[n], t);
}
var sl = class extends Un {
  constructor(e) {
    super(e), this.dracoLoader = null, this.ktx2Loader = null, this.meshoptDecoder = null, this.pluginCallbacks = [], this.register(function(t) {
      return new Kc(t);
    }), this.register(function(t) {
      return new Zc(t);
    }), this.register(function(t) {
      return new Jc(t);
    }), this.register(function(t) {
      return new rh(t);
    }), this.register(function(t) {
      return new ah(t);
    }), this.register(function(t) {
      return new oh(t);
    }), this.register(function(t) {
      return new jc(t);
    }), this.register(function(t) {
      return new Qc(t);
    }), this.register(function(t) {
      return new eh(t);
    }), this.register(function(t) {
      return new th(t);
    }), this.register(function(t) {
      return new Yc(t);
    }), this.register(function(t) {
      return new nh(t);
    }), this.register(function(t) {
      return new $c(t);
    }), this.register(function(t) {
      return new sh(t);
    }), this.register(function(t) {
      return new ih(t);
    }), this.register(function(t) {
      return new Xc(t);
    }), this.register(function(t) {
      return new rl(t, We.EXT_MESHOPT_COMPRESSION);
    }), this.register(function(t) {
      return new rl(t, We.KHR_MESHOPT_COMPRESSION);
    }), this.register(function(t) {
      return new lh(t);
    });
  }
  load(e, t, n, s) {
    let r = this, a;
    if (this.resourcePath !== "") a = this.resourcePath;
    else if (this.path !== "") {
      let c = li.extractUrlBase(e);
      a = li.resolveURL(c, this.path);
    } else a = li.extractUrlBase(e);
    this.manager.itemStart(e);
    let o = function(c) {
      s ? s(c) : console.error(c), r.manager.itemError(e), r.manager.itemEnd(e);
    }, l = new Fs(this.manager);
    l.setPriority(this.priority), l.setCache(this.cache), l.setPath(this.path), l.setResponseType("arraybuffer"), l.setRequestHeader(this.requestHeader), l.setWithCredentials(this.withCredentials), l.load(e, function(c) {
      try {
        r.parse(c, a, function(h) {
          t(h), r.manager.itemEnd(e);
        }, o);
      } catch (h) {
        o(h);
      }
    }, n, o);
  }
  setDRACOLoader(e) {
    return this.dracoLoader = e, this;
  }
  setKTX2Loader(e) {
    return this.ktx2Loader = e, this;
  }
  setMeshoptDecoder(e) {
    return this.meshoptDecoder = e, this;
  }
  register(e) {
    return this.pluginCallbacks.indexOf(e) === -1 && this.pluginCallbacks.push(e), this;
  }
  unregister(e) {
    return this.pluginCallbacks.indexOf(e) !== -1 && this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e), 1), this;
  }
  parse(e, t, n, s) {
    let r, a = {}, o = {}, l = new TextDecoder();
    if (typeof e == "string") r = JSON.parse(e);
    else if (e instanceof ArrayBuffer) if (l.decode(new Uint8Array(e, 0, 4)) === tf) {
      try {
        a[We.KHR_BINARY_GLTF] = new ch(e);
      } catch (u) {
        s && s(u);
        return;
      }
      r = JSON.parse(a[We.KHR_BINARY_GLTF].content);
    } else r = JSON.parse(l.decode(e));
    else r = e;
    if (r.asset === void 0 || r.asset.version[0] < 2) {
      s && s(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));
      return;
    }
    let c = new gh(r, { path: t || this.resourcePath || "", crossOrigin: this.crossOrigin, priority: this.priority, cache: this.cache, withCredentials: this.withCredentials, requestHeader: this.requestHeader, manager: this.manager, ktx2Loader: this.ktx2Loader, meshoptDecoder: this.meshoptDecoder });
    c.fileLoader.setRequestHeader(this.requestHeader);
    for (let h = 0; h < this.pluginCallbacks.length; h++) {
      let u = this.pluginCallbacks[h](c);
      u.name || console.error("THREE.GLTFLoader: Invalid plugin found: missing name"), o[u.name] = u, a[u.name] = true;
    }
    if (r.extensionsUsed) for (let h = 0; h < r.extensionsUsed.length; ++h) {
      let u = r.extensionsUsed[h], d = r.extensionsRequired || [];
      switch (u) {
        case We.KHR_MATERIALS_UNLIT:
          a[u] = new qc();
          break;
        case We.KHR_DRACO_MESH_COMPRESSION:
          a[u] = new hh(r, this.dracoLoader);
          break;
        case We.KHR_TEXTURE_TRANSFORM:
          a[u] = new uh();
          break;
        case We.KHR_MESH_QUANTIZATION:
          a[u] = new dh();
          break;
        default:
          d.indexOf(u) >= 0 && o[u] === void 0 && console.warn('THREE.GLTFLoader: Unknown extension "' + u + '".');
      }
    }
    c.setExtensions(a), c.setPlugins(o), c.parse(n, s);
  }
  parseAsync(e, t) {
    let n = this;
    return new Promise(function(s, r) {
      n.parse(e, t, s, r);
    });
  }
};
function Px() {
  let i13 = {};
  return { get: function(e) {
    return i13[e];
  }, add: function(e, t) {
    i13[e] = t;
  }, remove: function(e) {
    delete i13[e];
  }, removeAll: function() {
    i13 = {};
  } };
}
function ut(i13, e, t) {
  let n = i13.json.materials[e];
  return n.extensions && n.extensions[t] ? n.extensions[t] : null;
}
var We = { KHR_BINARY_GLTF: "KHR_binary_glTF", KHR_DRACO_MESH_COMPRESSION: "KHR_draco_mesh_compression", KHR_LIGHTS_PUNCTUAL: "KHR_lights_punctual", KHR_MATERIALS_CLEARCOAT: "KHR_materials_clearcoat", KHR_MATERIALS_DIFFUSE_ROUGHNESS: "KHR_materials_diffuse_roughness", KHR_MATERIALS_DISPERSION: "KHR_materials_dispersion", KHR_MATERIALS_IOR: "KHR_materials_ior", KHR_MATERIALS_SHEEN: "KHR_materials_sheen", KHR_MATERIALS_SPECULAR: "KHR_materials_specular", KHR_MATERIALS_TRANSMISSION: "KHR_materials_transmission", KHR_MATERIALS_IRIDESCENCE: "KHR_materials_iridescence", KHR_MATERIALS_ANISOTROPY: "KHR_materials_anisotropy", KHR_MATERIALS_UNLIT: "KHR_materials_unlit", KHR_MATERIALS_VOLUME: "KHR_materials_volume", KHR_TEXTURE_BASISU: "KHR_texture_basisu", KHR_TEXTURE_TRANSFORM: "KHR_texture_transform", KHR_MESH_QUANTIZATION: "KHR_mesh_quantization", KHR_MATERIALS_EMISSIVE_STRENGTH: "KHR_materials_emissive_strength", EXT_MATERIALS_BUMP: "EXT_materials_bump", EXT_TEXTURE_WEBP: "EXT_texture_webp", EXT_TEXTURE_AVIF: "EXT_texture_avif", EXT_MESHOPT_COMPRESSION: "EXT_meshopt_compression", KHR_MESHOPT_COMPRESSION: "KHR_meshopt_compression", EXT_MESH_GPU_INSTANCING: "EXT_mesh_gpu_instancing" }, Xc = class {
  constructor(e) {
    this.parser = e, this.name = We.KHR_LIGHTS_PUNCTUAL, this.cache = { refs: {}, uses: {} };
  }
  _markDefs() {
    let e = this.parser, t = this.parser.json.nodes || [];
    for (let n = 0, s = t.length; n < s; n++) {
      let r = t[n];
      r.extensions && r.extensions[this.name] && r.extensions[this.name].light !== void 0 && e._addNodeRef(this.cache, r.extensions[this.name].light);
    }
  }
  _loadLight(e) {
    let t = this.parser, n = "light:" + e, s = t.cache.get(n);
    if (s) return s;
    let r = t.json, l = ((r.extensions && r.extensions[this.name] || {}).lights || [])[e], c, h = new we(16777215);
    l.color !== void 0 && h.setRGB(l.color[0], l.color[1], l.color[2], qt);
    let u = l.range !== void 0 ? l.range : 0;
    switch (l.type) {
      case "directional":
        c = new Fr(h), c.target.position.set(0, 0, -1), c.add(c.target);
        break;
      case "point":
        c = new Ur(h), c.distance = u;
        break;
      case "spot":
        c = new Dr(h), c.distance = u, l.spot = l.spot || {}, l.spot.innerConeAngle = l.spot.innerConeAngle !== void 0 ? l.spot.innerConeAngle : 0, l.spot.outerConeAngle = l.spot.outerConeAngle !== void 0 ? l.spot.outerConeAngle : Math.PI / 4, c.angle = l.spot.outerConeAngle, c.penumbra = 1 - l.spot.innerConeAngle / l.spot.outerConeAngle, c.target.position.set(0, 0, -1), c.add(c.target);
        break;
      default:
        throw new Error("THREE.GLTFLoader: Unexpected light type: " + l.type);
    }
    return c.position.set(0, 0, 0), Hn(c, l), l.intensity !== void 0 && (c.intensity = l.intensity), c.name = t.createUniqueName(l.name || "light_" + e), s = Promise.resolve(c), t.cache.add(n, s), s;
  }
  getDependency(e, t) {
    if (e === "light") return this._loadLight(t);
  }
  createNodeAttachment(e) {
    let t = this, n = this.parser, r = n.json.nodes[e], o = (r.extensions && r.extensions[this.name] || {}).light;
    return o === void 0 ? null : this._loadLight(o).then(function(l) {
      return n._getNodeRef(t.cache, o, l);
    });
  }
}, qc = class {
  constructor() {
    this.name = We.KHR_MATERIALS_UNLIT;
  }
  getMaterialType() {
    return Ht;
  }
  extendParams(e, t, n) {
    let s = [];
    e.color = new we(1, 1, 1), e.opacity = 1;
    let r = t.pbrMetallicRoughness;
    if (r) {
      if (Array.isArray(r.baseColorFactor)) {
        let a = r.baseColorFactor;
        e.color.setRGB(a[0], a[1], a[2], qt), e.opacity = a[3];
      }
      r.baseColorTexture !== void 0 && s.push(n.assignTexture(e, "map", r.baseColorTexture, dt));
    }
    return Promise.all(s);
  }
}, Yc = class {
  constructor(e) {
    this.parser = e, this.name = We.KHR_MATERIALS_EMISSIVE_STRENGTH;
  }
  extendMaterialParams(e, t) {
    let n = ut(this.parser, e, this.name);
    return n === null || n.emissiveStrength !== void 0 && (t.emissiveIntensity = n.emissiveStrength), Promise.resolve();
  }
}, Kc = class {
  constructor(e) {
    this.parser = e, this.name = We.KHR_MATERIALS_CLEARCOAT;
  }
  getMaterialType(e) {
    return ut(this.parser, e, this.name) !== null ? Kt : null;
  }
  extendMaterialParams(e, t) {
    let n = ut(this.parser, e, this.name);
    if (n === null) return Promise.resolve();
    let s = [];
    if (n.clearcoatFactor !== void 0 && (t.clearcoat = n.clearcoatFactor), n.clearcoatTexture !== void 0 && s.push(this.parser.assignTexture(t, "clearcoatMap", n.clearcoatTexture)), n.clearcoatRoughnessFactor !== void 0 && (t.clearcoatRoughness = n.clearcoatRoughnessFactor), n.clearcoatRoughnessTexture !== void 0 && s.push(this.parser.assignTexture(t, "clearcoatRoughnessMap", n.clearcoatRoughnessTexture)), n.clearcoatNormalTexture !== void 0 && (s.push(this.parser.assignTexture(t, "clearcoatNormalMap", n.clearcoatNormalTexture)), n.clearcoatNormalTexture.scale !== void 0)) {
      let r = n.clearcoatNormalTexture.scale;
      t.clearcoatNormalScale = new De(r, r);
    }
    return Promise.all(s);
  }
}, Zc = class {
  constructor(e) {
    this.parser = e, this.name = We.KHR_MATERIALS_DIFFUSE_ROUGHNESS;
  }
  getMaterialType(e) {
    return ut(this.parser, e, this.name) !== null ? Kt : null;
  }
  extendMaterialParams(e, t) {
    let n = ut(this.parser, e, this.name);
    if (n === null) return Promise.resolve();
    let s = [];
    return t.diffuseRoughness = n.diffuseRoughnessFactor !== void 0 ? n.diffuseRoughnessFactor : 0, n.diffuseRoughnessTexture !== void 0 && s.push(this.parser.assignTexture(t, "diffuseRoughnessMap", n.diffuseRoughnessTexture)), Promise.all(s);
  }
}, Jc = class {
  constructor(e) {
    this.parser = e, this.name = We.KHR_MATERIALS_DISPERSION;
  }
  getMaterialType(e) {
    return ut(this.parser, e, this.name) !== null ? Kt : null;
  }
  extendMaterialParams(e, t) {
    let n = ut(this.parser, e, this.name);
    return n === null || (t.dispersion = n.dispersion !== void 0 ? n.dispersion : 0), Promise.resolve();
  }
}, $c = class {
  constructor(e) {
    this.parser = e, this.name = We.KHR_MATERIALS_IRIDESCENCE;
  }
  getMaterialType(e) {
    return ut(this.parser, e, this.name) !== null ? Kt : null;
  }
  extendMaterialParams(e, t) {
    let n = ut(this.parser, e, this.name);
    if (n === null) return Promise.resolve();
    let s = [];
    return n.iridescenceFactor !== void 0 && (t.iridescence = n.iridescenceFactor), n.iridescenceTexture !== void 0 && s.push(this.parser.assignTexture(t, "iridescenceMap", n.iridescenceTexture)), n.iridescenceIor !== void 0 && (t.iridescenceIOR = n.iridescenceIor), n.iridescenceThicknessMinimum !== void 0 && (t.iridescenceThicknessMinimum = n.iridescenceThicknessMinimum), n.iridescenceThicknessMaximum !== void 0 && (t.iridescenceThicknessMaximum = n.iridescenceThicknessMaximum), n.iridescenceThicknessTexture !== void 0 && s.push(this.parser.assignTexture(t, "iridescenceThicknessMap", n.iridescenceThicknessTexture)), Promise.all(s);
  }
}, jc = class {
  constructor(e) {
    this.parser = e, this.name = We.KHR_MATERIALS_SHEEN;
  }
  getMaterialType(e) {
    return ut(this.parser, e, this.name) !== null ? Kt : null;
  }
  extendMaterialParams(e, t) {
    let n = ut(this.parser, e, this.name);
    if (n === null) return Promise.resolve();
    let s = [];
    if (t.sheenColor = new we(0, 0, 0), t.sheenRoughness = 0, t.sheen = 1, n.sheenColorFactor !== void 0) {
      let r = n.sheenColorFactor;
      t.sheenColor.setRGB(r[0], r[1], r[2], qt);
    }
    return n.sheenRoughnessFactor !== void 0 && (t.sheenRoughness = n.sheenRoughnessFactor), n.sheenColorTexture !== void 0 && s.push(this.parser.assignTexture(t, "sheenColorMap", n.sheenColorTexture, dt)), n.sheenRoughnessTexture !== void 0 && s.push(this.parser.assignTexture(t, "sheenRoughnessMap", n.sheenRoughnessTexture)), Promise.all(s);
  }
}, Qc = class {
  constructor(e) {
    this.parser = e, this.name = We.KHR_MATERIALS_TRANSMISSION;
  }
  getMaterialType(e) {
    return ut(this.parser, e, this.name) !== null ? Kt : null;
  }
  extendMaterialParams(e, t) {
    let n = ut(this.parser, e, this.name);
    if (n === null) return Promise.resolve();
    let s = [];
    return n.transmissionFactor !== void 0 && (t.transmission = n.transmissionFactor), n.transmissionTexture !== void 0 && s.push(this.parser.assignTexture(t, "transmissionMap", n.transmissionTexture)), Promise.all(s);
  }
}, eh = class {
  constructor(e) {
    this.parser = e, this.name = We.KHR_MATERIALS_VOLUME;
  }
  getMaterialType(e) {
    return ut(this.parser, e, this.name) !== null ? Kt : null;
  }
  extendMaterialParams(e, t) {
    let n = ut(this.parser, e, this.name);
    if (n === null) return Promise.resolve();
    let s = [];
    t.thickness = n.thicknessFactor !== void 0 ? n.thicknessFactor : 0, n.thicknessTexture !== void 0 && s.push(this.parser.assignTexture(t, "thicknessMap", n.thicknessTexture)), t.attenuationDistance = n.attenuationDistance || 1 / 0;
    let r = n.attenuationColor || [1, 1, 1];
    return t.attenuationColor = new we().setRGB(r[0], r[1], r[2], qt), Promise.all(s);
  }
}, th = class {
  constructor(e) {
    this.parser = e, this.name = We.KHR_MATERIALS_IOR;
  }
  getMaterialType(e) {
    return ut(this.parser, e, this.name) !== null ? Kt : null;
  }
  extendMaterialParams(e, t) {
    let n = ut(this.parser, e, this.name);
    return n === null || (t.ior = n.ior !== void 0 ? n.ior : 1.5, t.ior === 0 && (t.ior = 1e3)), Promise.resolve();
  }
}, nh = class {
  constructor(e) {
    this.parser = e, this.name = We.KHR_MATERIALS_SPECULAR;
  }
  getMaterialType(e) {
    return ut(this.parser, e, this.name) !== null ? Kt : null;
  }
  extendMaterialParams(e, t) {
    let n = ut(this.parser, e, this.name);
    if (n === null) return Promise.resolve();
    let s = [];
    t.specularIntensity = n.specularFactor !== void 0 ? n.specularFactor : 1, n.specularTexture !== void 0 && s.push(this.parser.assignTexture(t, "specularIntensityMap", n.specularTexture));
    let r = n.specularColorFactor || [1, 1, 1];
    return t.specularColor = new we().setRGB(r[0], r[1], r[2], qt), n.specularColorTexture !== void 0 && s.push(this.parser.assignTexture(t, "specularColorMap", n.specularColorTexture, dt)), Promise.all(s);
  }
}, ih = class {
  constructor(e) {
    this.parser = e, this.name = We.EXT_MATERIALS_BUMP;
  }
  getMaterialType(e) {
    return ut(this.parser, e, this.name) !== null ? Kt : null;
  }
  extendMaterialParams(e, t) {
    let n = ut(this.parser, e, this.name);
    if (n === null) return Promise.resolve();
    let s = [];
    return t.bumpScale = n.bumpFactor !== void 0 ? n.bumpFactor : 1, n.bumpTexture !== void 0 && s.push(this.parser.assignTexture(t, "bumpMap", n.bumpTexture)), Promise.all(s);
  }
}, sh = class {
  constructor(e) {
    this.parser = e, this.name = We.KHR_MATERIALS_ANISOTROPY;
  }
  getMaterialType(e) {
    return ut(this.parser, e, this.name) !== null ? Kt : null;
  }
  extendMaterialParams(e, t) {
    let n = ut(this.parser, e, this.name);
    if (n === null) return Promise.resolve();
    let s = [];
    return n.anisotropyStrength !== void 0 && (t.anisotropy = n.anisotropyStrength), n.anisotropyRotation !== void 0 && (t.anisotropyRotation = n.anisotropyRotation), n.anisotropyTexture !== void 0 && s.push(this.parser.assignTexture(t, "anisotropyMap", n.anisotropyTexture)), Promise.all(s);
  }
}, rh = class {
  constructor(e) {
    this.parser = e, this.name = We.KHR_TEXTURE_BASISU;
  }
  loadTexture(e) {
    let t = this.parser, n = t.json, s = n.textures[e];
    if (!s.extensions || !s.extensions[this.name]) return null;
    let r = s.extensions[this.name], a = t.options.ktx2Loader;
    if (!a) {
      if (n.extensionsRequired && n.extensionsRequired.indexOf(this.name) >= 0) throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");
      return null;
    }
    return t.loadTextureImage(e, r.source, a);
  }
}, ah = class {
  constructor(e) {
    this.parser = e, this.name = We.EXT_TEXTURE_WEBP;
  }
  loadTexture(e) {
    let t = this.name, n = this.parser, s = n.json, r = s.textures[e];
    if (!r.extensions || !r.extensions[t]) return null;
    let a = r.extensions[t], o = s.images[a.source], l = n.textureLoader;
    if (o.uri) {
      let c = n.options.manager.getHandler(o.uri);
      c !== null && (l = c);
    }
    return n.loadTextureImage(e, a.source, l);
  }
}, oh = class {
  constructor(e) {
    this.parser = e, this.name = We.EXT_TEXTURE_AVIF;
  }
  loadTexture(e) {
    let t = this.name, n = this.parser, s = n.json, r = s.textures[e];
    if (!r.extensions || !r.extensions[t]) return null;
    let a = r.extensions[t], o = s.images[a.source], l = n.textureLoader;
    if (o.uri) {
      let c = n.options.manager.getHandler(o.uri);
      c !== null && (l = c);
    }
    return n.loadTextureImage(e, a.source, l);
  }
}, rl = class {
  constructor(e, t) {
    this.name = t, this.parser = e;
  }
  loadBufferView(e) {
    let t = this.parser.json, n = t.bufferViews[e];
    if (n.extensions && n.extensions[this.name]) {
      let s = n.extensions[this.name], r = this.parser.getDependency("buffer", s.buffer), a = this.parser.options.meshoptDecoder;
      if (!a || !a.supported) {
        if (t.extensionsRequired && t.extensionsRequired.indexOf(this.name) >= 0) throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");
        return null;
      }
      return r.then(function(o) {
        let l = s.byteOffset || 0, c = s.byteLength || 0, h = s.count, u = s.byteStride, d = new Uint8Array(o, l, c);
        return a.decodeGltfBufferAsync ? a.decodeGltfBufferAsync(h, u, d, s.mode, s.filter).then(function(f) {
          return f.buffer;
        }) : a.ready.then(function() {
          let f = new ArrayBuffer(h * u);
          return a.decodeGltfBuffer(new Uint8Array(f), h, u, d, s.mode, s.filter), f;
        });
      });
    } else return null;
  }
}, lh = class {
  constructor(e) {
    this.name = We.EXT_MESH_GPU_INSTANCING, this.parser = e;
  }
  createNodeMesh(e) {
    let t = this.parser.json, n = t.nodes[e];
    if (!n.extensions || !n.extensions[this.name] || n.mesh === void 0) return null;
    let s = t.meshes[n.mesh];
    for (let c of s.primitives) if (c.mode !== gn.TRIANGLES && c.mode !== gn.TRIANGLE_STRIP && c.mode !== gn.TRIANGLE_FAN && c.mode !== void 0) return null;
    let a = n.extensions[this.name].attributes, o = [], l = {};
    for (let c in a) o.push(this.parser.getDependency("accessor", a[c]).then((h) => (l[c] = h, l[c])));
    return o.length < 1 ? null : (o.push(this.parser.createNodeMesh(e)), Promise.all(o).then((c) => {
      let h = c.pop(), u = h.isGroup ? h.children : [h], d = c[0].count, f = [];
      for (let g of u) {
        let y = new Ne(), m = new N(), p = new zt(), M = new N(1, 1, 1), E = new br(g.geometry, g.material, d);
        for (let w = 0; w < d; w++) l.TRANSLATION && m.fromBufferAttribute(l.TRANSLATION, w), l.ROTATION && p.fromBufferAttribute(l.ROTATION, w), l.SCALE && M.fromBufferAttribute(l.SCALE, w), E.setMatrixAt(w, y.compose(m, p, M));
        let S = null;
        for (let w in l) if (w === "_COLOR_0") {
          let A = l[w];
          E.instanceColor = new ti(A.array, A.itemSize, A.normalized);
        } else if (w !== "TRANSLATION" && w !== "ROTATION" && w !== "SCALE") {
          if (S === null) {
            let _ = E.geometry;
            S = new Nt(), S.name = _.name;
            for (let b in _.attributes) S.setAttribute(b, _.attributes[b]);
            for (let b in _.morphAttributes) S.morphAttributes[b] = _.morphAttributes[b];
            _.index !== null && S.setIndex(_.index), S.morphTargetsRelative = _.morphTargetsRelative;
            for (let b of _.groups) S.addGroup(b.start, b.count, b.materialIndex);
            _.boundingBox !== null && (S.boundingBox = _.boundingBox.clone()), _.boundingSphere !== null && (S.boundingSphere = _.boundingSphere.clone()), S.drawRange.start = _.drawRange.start, S.drawRange.count = _.drawRange.count, S.userData = Object.assign({}, _.userData), E.geometry = S;
          }
          let A = l[w];
          S.setAttribute(w, new ti(A.array, A.itemSize, A.normalized));
        }
        lt.prototype.copy.call(E, g), this.parser.assignFinalMaterial(E), f.push(E);
      }
      return h.isGroup ? (h.clear(), h.add(...f), h) : f[0];
    }));
  }
}, tf = "glTF", jr = 12, $d = { JSON: 1313821514, BIN: 5130562 }, ch = class {
  constructor(e) {
    this.name = We.KHR_BINARY_GLTF, this.content = null, this.body = null;
    let t = new DataView(e, 0, jr), n = new TextDecoder();
    if (this.header = { magic: n.decode(new Uint8Array(e.slice(0, 4))), version: t.getUint32(4, true), length: t.getUint32(8, true) }, this.header.magic !== tf) throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");
    if (this.header.version < 2) throw new Error("THREE.GLTFLoader: Legacy binary file detected.");
    let s = this.header.length - jr, r = new DataView(e, jr), a = 0;
    for (; a < s; ) {
      let o = r.getUint32(a, true);
      a += 4;
      let l = r.getUint32(a, true);
      if (a += 4, l === $d.JSON) {
        let c = new Uint8Array(e, jr + a, o);
        this.content = n.decode(c);
      } else if (l === $d.BIN) {
        let c = jr + a;
        this.body = e.slice(c, c + o);
      }
      a += o;
    }
    if (this.content === null) throw new Error("THREE.GLTFLoader: JSON content not found.");
  }
}, hh = class {
  constructor(e, t) {
    if (!t) throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");
    this.name = We.KHR_DRACO_MESH_COMPRESSION, this.json = e, this.dracoLoader = t, this.dracoLoader.preload();
  }
  decodePrimitive(e, t) {
    let n = this.json, s = this.dracoLoader, r = e.extensions[this.name].bufferView, a = e.extensions[this.name].attributes, o = {}, l = {}, c = {};
    for (let h in a) {
      let u = ph[h] || h.toLowerCase();
      o[u] = a[h];
    }
    for (let h in e.attributes) {
      let u = ph[h] || h.toLowerCase();
      if (a[h] !== void 0) {
        let d = n.accessors[e.attributes[h]], f = Zs[d.componentType];
        c[u] = f.name, l[u] = d.normalized === true;
      }
    }
    return t.getDependency("bufferView", r).then(function(h) {
      return new Promise(function(u, d) {
        s.decodeDracoFile(h, function(f) {
          for (let g in f.attributes) {
            let y = f.attributes[g], m = l[g];
            m !== void 0 && (y.normalized = m);
          }
          u(f);
        }, o, c, qt, d);
      });
    });
  }
}, uh = class {
  constructor() {
    this.name = We.KHR_TEXTURE_TRANSFORM;
  }
  extendTexture(e, t) {
    if ((t.texCoord === void 0 || t.texCoord === e.channel) && t.offset === void 0 && t.rotation === void 0 && t.scale === void 0) return e;
    if (e = e.clone(), t.texCoord !== void 0 && (e.channel = t.texCoord), t.offset !== void 0 && e.offset.fromArray(t.offset), t.rotation !== void 0 && (e.rotation = t.rotation), t.scale !== void 0 && e.repeat.fromArray(t.scale), t.rotation !== void 0) {
      let n = Math.cos(e.rotation), s = Math.sin(e.rotation);
      e.matrix.set(e.repeat.x * n, e.repeat.y * s, e.offset.x, -e.repeat.x * s, e.repeat.y * n, e.offset.y, 0, 0, 1), e.matrixAutoUpdate = false;
    }
    return e.needsUpdate = true, e;
  }
}, dh = class {
  constructor() {
    this.name = We.KHR_MESH_QUANTIZATION;
  }
}, al = class extends Dn {
  constructor(e, t, n, s) {
    super(e, t, n, s);
  }
  copySampleValue_(e) {
    let t = this.resultBuffer, n = this.sampleValues, s = this.valueSize, r = e * s * 3 + s;
    for (let a = 0; a !== s; a++) t[a] = n[r + a];
    return t;
  }
  interpolate_(e, t, n, s) {
    let r = this.resultBuffer, a = this.sampleValues, o = this.valueSize, l = o * 2, c = o * 3, h = s - t, u = (n - t) / h, d = u * u, f = d * u, g = e * c, y = g - c, m = -2 * f + 3 * d, p = f - d, M = 1 - m, E = p - d + u;
    for (let S = 0; S !== o; S++) {
      let w = a[y + S + o], A = a[y + S + l] * h, _ = a[g + S + o], b = a[g + S] * h;
      r[S] = M * w + E * A + m * _ + p * b;
    }
    return r;
  }
}, Lx = new zt(), fh = class extends al {
  interpolate_(e, t, n, s) {
    let r = super.interpolate_(e, t, n, s);
    return Lx.fromArray(r).normalize().toArray(r), r;
  }
}, gn = { FLOAT: 5126, FLOAT_MAT3: 35675, FLOAT_MAT4: 35676, FLOAT_VEC2: 35664, FLOAT_VEC3: 35665, FLOAT_VEC4: 35666, LINEAR: 9729, REPEAT: 10497, SAMPLER_2D: 35678, POINTS: 0, LINES: 1, LINE_LOOP: 2, LINE_STRIP: 3, TRIANGLES: 4, TRIANGLE_STRIP: 5, TRIANGLE_FAN: 6, UNSIGNED_BYTE: 5121, UNSIGNED_SHORT: 5123 }, Zs = { 5120: Int8Array, 5121: Uint8Array, 5122: Int16Array, 5123: Uint16Array, 5125: Uint32Array, 5126: Float32Array }, jd = { 9728: pt, 9729: St, 9984: oo, 9985: Ws, 9986: es, 9987: pn }, Qd = { 33071: dn, 33648: As, 10497: Nn }, Gc = { SCALAR: 1, VEC2: 2, VEC3: 3, VEC4: 4, MAT2: 4, MAT3: 9, MAT4: 16 }, ph = { POSITION: "position", NORMAL: "normal", TANGENT: "tangent", TEXCOORD_0: "uv", TEXCOORD_1: "uv1", TEXCOORD_2: "uv2", TEXCOORD_3: "uv3", COLOR_0: "color", WEIGHTS_0: "skinWeight", JOINTS_0: "skinIndex" }, Ai = { scale: "scale", translation: "position", rotation: "quaternion", weights: "morphTargetInfluences" }, Nx = { CUBICSPLINE: void 0, LINEAR: zi, STEP: ki }, Vc = { OPAQUE: "OPAQUE", MASK: "MASK", BLEND: "BLEND" };
function Dx(i13) {
  return i13.DefaultMaterial === void 0 && (i13.DefaultMaterial = new Yi({ color: 16777215, emissive: 0, metalness: 1, roughness: 1, transparent: false, depthTest: true, side: Fn })), i13.DefaultMaterial;
}
function is(i13, e, t) {
  for (let n in t.extensions) i13[n] === void 0 && (e.userData.gltfExtensions = e.userData.gltfExtensions || {}, e.userData.gltfExtensions[n] = t.extensions[n]);
}
function Hn(i13, e) {
  e.extras !== void 0 && (typeof e.extras == "object" ? Object.assign(i13.userData, e.extras) : console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, " + e.extras));
}
function Ux(i13, e, t) {
  let n = false, s = false, r = false;
  for (let c = 0, h = e.length; c < h; c++) {
    let u = e[c];
    if (u.POSITION !== void 0 && (n = true), u.NORMAL !== void 0 && (s = true), u.COLOR_0 !== void 0 && (r = true), n && s && r) break;
  }
  if (!n && !s && !r) return Promise.resolve(i13);
  let a = [], o = [], l = [];
  for (let c = 0, h = e.length; c < h; c++) {
    let u = e[c];
    if (n) {
      let d = u.POSITION !== void 0 ? t.getDependency("accessor", u.POSITION) : i13.attributes.position;
      a.push(d);
    }
    if (s) {
      let d = u.NORMAL !== void 0 ? t.getDependency("accessor", u.NORMAL) : i13.attributes.normal;
      o.push(d);
    }
    if (r) {
      let d = u.COLOR_0 !== void 0 ? t.getDependency("accessor", u.COLOR_0) : i13.attributes.color;
      l.push(d);
    }
  }
  return Promise.all([Promise.all(a), Promise.all(o), Promise.all(l)]).then(function(c) {
    let h = c[0], u = c[1], d = c[2];
    return n && (i13.morphAttributes.position = h), s && (i13.morphAttributes.normal = u), r && (i13.morphAttributes.color = d), i13.morphTargetsRelative = true, i13;
  });
}
function Fx(i13, e) {
  if (i13.updateMorphTargets(), e.weights !== void 0) for (let t = 0, n = e.weights.length; t < n; t++) i13.morphTargetInfluences[t] = e.weights[t];
  if (e.extras && Array.isArray(e.extras.targetNames)) {
    let t = e.extras.targetNames;
    if (i13.morphTargetInfluences.length === t.length) {
      i13.morphTargetDictionary = {};
      for (let n = 0, s = t.length; n < s; n++) i13.morphTargetDictionary[t[n]] = n;
    } else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.");
  }
}
function Ox(i13) {
  let e, t = i13.extensions && i13.extensions[We.KHR_DRACO_MESH_COMPRESSION];
  if (t ? e = "draco:" + t.bufferView + ":" + t.indices + ":" + Wc(t.attributes) : e = i13.indices + ":" + Wc(i13.attributes) + ":" + i13.mode, i13.targets !== void 0) for (let n = 0, s = i13.targets.length; n < s; n++) e += ":" + Wc(i13.targets[n]);
  return e;
}
function Wc(i13) {
  let e = "", t = Object.keys(i13).sort();
  for (let n = 0, s = t.length; n < s; n++) e += t[n] + ":" + i13[t[n]] + ";";
  return e;
}
function mh(i13) {
  switch (i13) {
    case Int8Array:
      return 1 / 127;
    case Uint8Array:
      return 1 / 255;
    case Int16Array:
      return 1 / 32767;
    case Uint16Array:
      return 1 / 65535;
    default:
      throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.");
  }
}
function Bx(i13) {
  return i13.search(/\.jpe?g($|\?)/i) > 0 || i13.search(/^data\:image\/jpeg/) === 0 ? "image/jpeg" : i13.search(/\.webp($|\?)/i) > 0 || i13.search(/^data\:image\/webp/) === 0 ? "image/webp" : i13.search(/\.ktx2($|\?)/i) > 0 || i13.search(/^data\:image\/ktx2/) === 0 ? "image/ktx2" : "image/png";
}
var kx = new Ne(), gh = class {
  constructor(e = {}, t = {}) {
    this.json = e, this.extensions = {}, this.plugins = {}, this.options = t, this.cache = new Px(), this.associations = /* @__PURE__ */ new Map(), this.primitiveCache = {}, this.nodeCache = {}, this.meshCache = { refs: {}, uses: {} }, this.cameraCache = { refs: {}, uses: {} }, this.lightCache = { refs: {}, uses: {} }, this.sourceCache = {}, this.textureCache = {}, this.nodeNamesUsed = {};
    let n = false, s = -1, r = false, a = -1;
    if (typeof navigator < "u" && typeof navigator.userAgent < "u") {
      let o = navigator.userAgent;
      n = /^((?!chrome|android).)*safari/i.test(o) === true;
      let l = o.match(/Version\/(\d+)/);
      s = n && l ? parseInt(l[1], 10) : -1, r = o.indexOf("Firefox") > -1, a = r ? o.match(/Firefox\/([0-9]+)\./)[1] : -1;
    }
    typeof createImageBitmap > "u" || n && s < 17 || r && a < 98 ? (this.textureLoader = new Zi(this.options.manager), this.textureLoader.setPriority(this.options.priority), this.textureLoader.setCache(this.options.cache)) : (this.textureLoader = new Or(this.options.manager), this.textureLoader.setPriority(this.options.priority), this.textureLoader.setCache(this.options.cache)), this.textureLoader.setCrossOrigin(this.options.crossOrigin), this.textureLoader.setWithCredentials(this.options.withCredentials), this.textureLoader.setRequestHeader(this.options.requestHeader), this.fileLoader = new Fs(this.options.manager), this.fileLoader.setPriority(this.options.priority), this.fileLoader.setCache(this.options.cache), this.fileLoader.setResponseType("arraybuffer"), (this.options.withCredentials || this.options.crossOrigin === "use-credentials") && this.fileLoader.setWithCredentials(true);
  }
  setExtensions(e) {
    this.extensions = e;
  }
  setPlugins(e) {
    this.plugins = e;
  }
  parse(e, t) {
    let n = this, s = this.json, r = this.extensions;
    this.cache.removeAll(), this.nodeCache = {}, this._invokeAll(function(a) {
      return a._markDefs && a._markDefs();
    }), Promise.all(this._invokeAll(function(a) {
      return a.beforeRoot && a.beforeRoot();
    })).then(function() {
      return Promise.all([n.getDependencies("scene"), n.getDependencies("animation"), n.getDependencies("camera")]);
    }).then(function(a) {
      let o = { scene: a[0][s.scene || 0], scenes: a[0], animations: a[1], cameras: a[2], asset: s.asset, parser: n, userData: {} };
      return is(r, o, s), Hn(o, s), Promise.all(n._invokeAll(function(l) {
        return l.afterRoot && l.afterRoot(o);
      })).then(function() {
        for (let l of o.scenes) l.updateMatrixWorld();
        e(o);
      });
    }).catch(t);
  }
  _markDefs() {
    let e = this.json.nodes || [], t = this.json.skins || [], n = this.json.meshes || [];
    for (let s = 0, r = t.length; s < r; s++) {
      let a = t[s].joints;
      for (let o = 0, l = a.length; o < l; o++) e[a[o]].isBone = true;
    }
    for (let s = 0, r = e.length; s < r; s++) {
      let a = e[s];
      a.mesh !== void 0 && (this._addNodeRef(this.meshCache, a.mesh), a.skin !== void 0 && (n[a.mesh].isSkinnedMesh = true)), a.camera !== void 0 && this._addNodeRef(this.cameraCache, a.camera);
    }
  }
  _addNodeRef(e, t) {
    t !== void 0 && (e.refs[t] === void 0 && (e.refs[t] = e.uses[t] = 0), e.refs[t]++);
  }
  _getNodeRef(e, t, n) {
    if (e.refs[t] <= 1) return n;
    let s = n.clone(), r = (a, o) => {
      let l = this.associations.get(a);
      l != null && this.associations.set(o, l);
      for (let [c, h] of a.children.entries()) r(h, o.children[c]);
    };
    return r(n, s), s.name += "_instance_" + e.uses[t]++, s;
  }
  _invokeOne(e) {
    let t = Object.values(this.plugins);
    t.push(this);
    for (let n = 0; n < t.length; n++) {
      let s = e(t[n]);
      if (s) return s;
    }
    return null;
  }
  _invokeAll(e) {
    let t = Object.values(this.plugins);
    t.unshift(this);
    let n = [];
    for (let s = 0; s < t.length; s++) {
      let r = e(t[s]);
      r && n.push(r);
    }
    return n;
  }
  getDependency(e, t) {
    let n = e + ":" + t, s = this.cache.get(n);
    if (!s) {
      switch (e) {
        case "scene":
          s = this.loadScene(t);
          break;
        case "node":
          s = this._invokeOne(function(r) {
            return r.loadNode && r.loadNode(t);
          });
          break;
        case "mesh":
          s = this._invokeOne(function(r) {
            return r.loadMesh && r.loadMesh(t);
          });
          break;
        case "accessor":
          s = this.loadAccessor(t);
          break;
        case "bufferView":
          s = this._invokeOne(function(r) {
            return r.loadBufferView && r.loadBufferView(t);
          });
          break;
        case "buffer":
          s = this.loadBuffer(t);
          break;
        case "material":
          s = this._invokeOne(function(r) {
            return r.loadMaterial && r.loadMaterial(t);
          });
          break;
        case "texture":
          s = this._invokeOne(function(r) {
            return r.loadTexture && r.loadTexture(t);
          });
          break;
        case "skin":
          s = this.loadSkin(t);
          break;
        case "animation":
          s = this._invokeOne(function(r) {
            return r.loadAnimation && r.loadAnimation(t);
          });
          break;
        case "camera":
          s = this.loadCamera(t);
          break;
        default:
          if (s = this._invokeOne(function(r) {
            return r != this && r.getDependency && r.getDependency(e, t);
          }), !s) throw new Error("Unknown type: " + e);
          break;
      }
      this.cache.add(n, s);
    }
    return s;
  }
  getDependencies(e) {
    let t = this.cache.get(e);
    if (!t) {
      let n = this, s = this.json[e + (e === "mesh" ? "es" : "s")] || [];
      t = Promise.all(s.map(function(r, a) {
        return n.getDependency(e, a);
      })), this.cache.add(e, t);
    }
    return t;
  }
  loadBuffer(e) {
    let t = this.json.buffers[e], n = this.fileLoader;
    if (t.type && t.type !== "arraybuffer") throw new Error("THREE.GLTFLoader: " + t.type + " buffer type is not supported.");
    if (t.uri === void 0 && e === 0) return Promise.resolve(this.extensions[We.KHR_BINARY_GLTF].body);
    let s = this.options;
    return new Promise(function(r, a) {
      n.load(li.resolveURL(t.uri, s.path), r, void 0, function() {
        a(new Error('THREE.GLTFLoader: Failed to load buffer "' + t.uri + '".'));
      });
    });
  }
  loadBufferView(e) {
    let t = this.json.bufferViews[e];
    return this.getDependency("buffer", t.buffer).then(function(n) {
      let s = t.byteLength || 0, r = t.byteOffset || 0;
      return n.slice(r, r + s);
    });
  }
  loadAccessor(e) {
    let t = this, n = this.json, s = this.json.accessors[e];
    if (s.bufferView === void 0 && s.sparse === void 0) {
      let a = Gc[s.type], o = Zs[s.componentType], l = s.normalized === true, c = new o(s.count * a);
      return Promise.resolve(new xt(c, a, l));
    }
    let r = [];
    return s.bufferView !== void 0 ? r.push(this.getDependency("bufferView", s.bufferView)) : r.push(null), s.sparse !== void 0 && (r.push(this.getDependency("bufferView", s.sparse.indices.bufferView)), r.push(this.getDependency("bufferView", s.sparse.values.bufferView))), Promise.all(r).then(function(a) {
      let o = a[0], l = Gc[s.type], c = Zs[s.componentType], h = c.BYTES_PER_ELEMENT, u = h * l, d = s.byteOffset || 0, f = s.bufferView !== void 0 ? n.bufferViews[s.bufferView].byteStride : void 0, g = s.normalized === true, y, m;
      if (f && f !== u) {
        let p = Math.floor(d / f), M = "InterleavedBuffer:" + s.bufferView + ":" + s.componentType + ":" + p + ":" + s.count, E = t.cache.get(M);
        E || (y = new c(o, p * f, s.count * f / h), E = new Gi(y, f / h), t.cache.add(M, E)), m = new vi(E, l, d % f / h, g);
      } else o === null ? y = new c(s.count * l) : y = new c(o, d, s.count * l), m = new xt(y, l, g);
      if (s.sparse !== void 0) {
        let p = Gc.SCALAR, M = Zs[s.sparse.indices.componentType], E = s.sparse.indices.byteOffset || 0, S = s.sparse.values.byteOffset || 0, w = new M(a[1], E, s.sparse.count * p), A = new c(a[2], S, s.sparse.count * l);
        o !== null && (m = new xt(m.array.slice(), m.itemSize, m.normalized)), m.normalized = false;
        for (let _ = 0, b = w.length; _ < b; _++) {
          let O = w[_];
          if (m.setX(O, A[_ * l]), l >= 2 && m.setY(O, A[_ * l + 1]), l >= 3 && m.setZ(O, A[_ * l + 2]), l >= 4 && m.setW(O, A[_ * l + 3]), l >= 5) throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.");
        }
        m.normalized = g;
      }
      return m;
    });
  }
  loadTexture(e) {
    let t = this.json, n = this.options, r = t.textures[e].source, a = t.images[r], o = this.textureLoader;
    if (a.uri) {
      let l = n.manager.getHandler(a.uri);
      l !== null && (o = l);
    }
    return this.loadTextureImage(e, r, o);
  }
  loadTextureImage(e, t, n) {
    let s = this, r = this.json, a = r.textures[e], o = r.images[t], l = (o.uri || o.bufferView) + ":" + a.sampler;
    if (this.textureCache[l]) return this.textureCache[l];
    let c = this.loadImageSource(t, n).then(function(h) {
      h.flipY = false, h.name = a.name || o.name || "", h.name === "" && typeof o.uri == "string" && o.uri.startsWith("data:image/") === false && (h.name = o.uri);
      let d = (r.samplers || {})[a.sampler] || {};
      return h.magFilter = jd[d.magFilter] || St, h.minFilter = jd[d.minFilter] || pn, h.wrapS = Qd[d.wrapS] || Nn, h.wrapT = Qd[d.wrapT] || Nn, h.generateMipmaps = !h.isCompressedTexture && h.minFilter !== pt && h.minFilter !== St, s.associations.set(h, { textures: e }), h;
    }).catch(function() {
      return null;
    });
    return this.textureCache[l] = c, c;
  }
  loadImageSource(e, t) {
    let n = this, s = this.json, r = this.options;
    if (this.sourceCache[e] !== void 0) return this.sourceCache[e].then((d) => d.clone());
    let a = s.images[e], o = self.URL || self.webkitURL, l = a.uri || "", c = false, h;
    if (t.isKTX2Loader === true && a.bufferView !== void 0) h = n.getDependency("bufferView", a.bufferView).then(function(d) {
      return new Promise(function(f, g) {
        t.parse(d, f, g);
      });
    });
    else {
      if (a.bufferView !== void 0) l = n.getDependency("bufferView", a.bufferView).then(function(d) {
        c = true;
        let f = new Blob([d], { type: a.mimeType });
        return l = o.createObjectURL(f), l;
      });
      else if (a.uri === void 0) throw new Error("THREE.GLTFLoader: Image " + e + " is missing URI and bufferView");
      h = Promise.resolve(l).then(function(d) {
        return new Promise(function(f, g) {
          let y = f;
          t.isImageBitmapLoader === true && (y = function(m) {
            let p = new bt(m);
            p.needsUpdate = true, f(p);
          }), t.load(li.resolveURL(d, r.path), y, void 0, g);
        });
      });
    }
    let u = h.then(function(d) {
      return c === true && o.revokeObjectURL(l), Hn(d, a), d.userData.mimeType = a.mimeType || Bx(a.uri), d;
    }).catch(function(d) {
      throw console.error("THREE.GLTFLoader: Couldn't load texture", l), d;
    });
    return this.sourceCache[e] = u, u;
  }
  assignTexture(e, t, n, s) {
    let r = this;
    return this.getDependency("texture", n.index).then(function(a) {
      if (!a) return null;
      if (n.texCoord !== void 0 && n.texCoord > 0 && (a = a.clone(), a.channel = n.texCoord), r.extensions[We.KHR_TEXTURE_TRANSFORM]) {
        let o = n.extensions !== void 0 ? n.extensions[We.KHR_TEXTURE_TRANSFORM] : void 0;
        if (o) {
          let l = r.associations.get(a);
          a = r.extensions[We.KHR_TEXTURE_TRANSFORM].extendTexture(a, o), r.associations.set(a, l);
        }
      }
      return s !== void 0 && (a.colorSpace = s), e[t] = a, a;
    });
  }
  assignFinalMaterial(e) {
    let t = e.geometry, n = e.material, s = t.attributes.tangent === void 0, r = t.attributes.color !== void 0, a = t.attributes.normal === void 0;
    if (e.isPoints) {
      let o = "PointsMaterial:" + n.uuid, l = this.cache.get(o);
      l || (l = new Ds(), Yt.prototype.copy.call(l, n), l.color.copy(n.color), l.map = n.map, l.sizeAttenuation = false, this.cache.add(o, l)), n = l;
    } else if (e.isLine) {
      let o = "LineBasicMaterial:" + n.uuid, l = this.cache.get(o);
      l || (l = new Ns(), Yt.prototype.copy.call(l, n), l.color.copy(n.color), l.map = n.map, this.cache.add(o, l)), n = l;
    }
    if (s || r || a) {
      let o = "ClonedMaterial:" + n.uuid + ":";
      s && (o += "derivative-tangents:"), r && (o += "vertex-colors:"), a && (o += "flat-shading:");
      let l = this.cache.get(o);
      l || (l = n.clone(), r && (l.vertexColors = true), a && (l.flatShading = true), s && (l.normalScale && (l.normalScale.y *= -1), l.clearcoatNormalScale && (l.clearcoatNormalScale.y *= -1)), this.cache.add(o, l), this.associations.set(l, this.associations.get(n))), n = l;
    }
    e.material = n;
  }
  getMaterialType() {
    return Yi;
  }
  loadMaterial(e) {
    let t = this, n = this.json, s = this.extensions, r = n.materials[e], a, o = {}, l = r.extensions || {}, c = [];
    if (l[We.KHR_MATERIALS_UNLIT]) {
      let u = s[We.KHR_MATERIALS_UNLIT];
      a = u.getMaterialType(), c.push(u.extendParams(o, r, t));
    } else {
      let u = r.pbrMetallicRoughness || {};
      if (o.color = new we(1, 1, 1), o.opacity = 1, Array.isArray(u.baseColorFactor)) {
        let d = u.baseColorFactor;
        o.color.setRGB(d[0], d[1], d[2], qt), o.opacity = d[3];
      }
      u.baseColorTexture !== void 0 && c.push(t.assignTexture(o, "map", u.baseColorTexture, dt)), o.metalness = u.metallicFactor !== void 0 ? u.metallicFactor : 1, o.roughness = u.roughnessFactor !== void 0 ? u.roughnessFactor : 1, u.metallicRoughnessTexture !== void 0 && (c.push(t.assignTexture(o, "metalnessMap", u.metallicRoughnessTexture)), c.push(t.assignTexture(o, "roughnessMap", u.metallicRoughnessTexture))), a = this._invokeOne(function(d) {
        return d.getMaterialType && d.getMaterialType(e);
      }), c.push(Promise.all(this._invokeAll(function(d) {
        return d.extendMaterialParams && d.extendMaterialParams(e, o);
      })));
    }
    r.doubleSided === true && (o.side = jt);
    let h = r.alphaMode || Vc.OPAQUE;
    if (h === Vc.BLEND ? (o.transparent = true, o.depthWrite = false) : (o.transparent = false, h === Vc.MASK && (o.alphaTest = r.alphaCutoff !== void 0 ? r.alphaCutoff : 0.5)), r.normalTexture !== void 0 && a !== Ht && (c.push(t.assignTexture(o, "normalMap", r.normalTexture)), o.normalScale = new De(1, 1), r.normalTexture.scale !== void 0)) {
      let u = r.normalTexture.scale;
      o.normalScale.set(u, u);
    }
    if (r.occlusionTexture !== void 0 && a !== Ht && (c.push(t.assignTexture(o, "aoMap", r.occlusionTexture)), r.occlusionTexture.strength !== void 0 && (o.aoMapIntensity = r.occlusionTexture.strength)), r.emissiveFactor !== void 0 && a !== Ht) {
      let u = r.emissiveFactor;
      o.emissive = new we().setRGB(u[0], u[1], u[2], qt);
    }
    return r.emissiveTexture !== void 0 && a !== Ht && c.push(t.assignTexture(o, "emissiveMap", r.emissiveTexture, dt)), Promise.all(c).then(function() {
      let u = new a(o);
      return r.name && (u.name = r.name), Hn(u, r), t.associations.set(u, { materials: e }), r.extensions && is(s, u, r), u;
    });
  }
  createUniqueName(e) {
    let t = nt.sanitizeNodeName(e || "");
    return t in this.nodeNamesUsed ? t + "_" + ++this.nodeNamesUsed[t] : (this.nodeNamesUsed[t] = 0, t);
  }
  loadGeometries(e) {
    let t = this, n = this.extensions, s = this.primitiveCache;
    function r(o) {
      return n[We.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(o, t).then(function(l) {
        return ef(l, o, t);
      });
    }
    let a = [];
    for (let o = 0, l = e.length; o < l; o++) {
      let c = e[o], h = Ox(c), u = s[h];
      if (u) a.push(u.promise);
      else {
        let d;
        c.extensions && c.extensions[We.KHR_DRACO_MESH_COMPRESSION] ? d = r(c) : d = ef(new Nt(), c, t), c.mode === gn.TRIANGLE_STRIP ? d = d.then((f) => Hc(f, qr)) : c.mode === gn.TRIANGLE_FAN && (d = d.then((f) => Hc(f, qs))), s[h] = { primitive: c, promise: d }, a.push(d);
      }
    }
    return Promise.all(a);
  }
  loadMesh(e) {
    let t = this, n = this.json, s = this.extensions, r = n.meshes[e], a = r.primitives, o = [];
    for (let l = 0, c = a.length; l < c; l++) {
      let h = a[l].material === void 0 ? Dx(this.cache) : this.getDependency("material", a[l].material);
      o.push(h);
    }
    return o.push(t.loadGeometries(a)), Promise.all(o).then(function(l) {
      return __async(this, null, function* () {
        let c = l.slice(0, l.length - 1), h = l[l.length - 1], u = [];
        for (let f = 0, g = h.length; f < g; f++) {
          let y = h[f], m = a[f], p, M = c[f];
          if (m.mode === gn.TRIANGLES || m.mode === gn.TRIANGLE_STRIP || m.mode === gn.TRIANGLE_FAN || m.mode === void 0) {
            let E = r.isSkinnedMesh === true, S = y.hasAttribute("skinIndex") && y.hasAttribute("skinWeight");
            E && S === false && console.warn("THREE.GLTFLoader: Missing skinIndex or skinWeight attributes. Skinning disabled."), p = E && S ? new Xi(y, M) : new ft(y, M), p.isSkinnedMesh === true && p.normalizeSkinWeights();
          } else if (m.mode === gn.LINES) p = new Tr(y, M);
          else if (m.mode === gn.LINE_STRIP) p = new qi(y, M);
          else if (m.mode === gn.LINE_LOOP) p = new Ar(y, M);
          else if (m.mode === gn.POINTS) p = new Er(y, M);
          else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: " + m.mode);
          Object.keys(p.geometry.morphAttributes).length > 0 && Fx(p, r), p.name = t.createUniqueName(r.name || "mesh_" + e), Hn(p, r), m.extensions && is(s, p, m), t.assignFinalMaterial(p), u.push(p);
        }
        for (let f = 0, g = u.length; f < g; f++) t.associations.set(u[f], { meshes: e, primitives: f });
        if (u.length === 1) return r.extensions && is(s, u[0], r), u[0];
        let d = new kt();
        r.extensions && is(s, d, r), t.associations.set(d, { meshes: e });
        for (let f = 0, g = u.length; f < g; f++) d.add(u[f]);
        return d;
      });
    });
  }
  loadCamera(e) {
    let t, n = this.json.cameras[e], s = n[n.type];
    if (!s) {
      console.warn("THREE.GLTFLoader: Missing camera parameters.");
      return;
    }
    return n.type === "perspective" ? t = new Mt($o.radToDeg(s.yfov), s.aspectRatio || 1, s.znear || 1, s.zfar || 2e6) : n.type === "orthographic" && (t = new Ji(-s.xmag, s.xmag, s.ymag, -s.ymag, s.znear, s.zfar)), n.name && (t.name = this.createUniqueName(n.name)), Hn(t, n), Promise.resolve(t);
  }
  loadSkin(e) {
    let t = this.json.skins[e], n = [];
    for (let s = 0, r = t.joints.length; s < r; s++) n.push(this._loadNodeShallow(t.joints[s]));
    return t.inverseBindMatrices !== void 0 ? n.push(this.getDependency("accessor", t.inverseBindMatrices)) : n.push(null), Promise.all(n).then(function(s) {
      let r = s.pop(), a = s, o = [], l = [];
      for (let c = 0, h = a.length; c < h; c++) {
        let u = a[c];
        if (u) {
          o.push(u);
          let d = new Ne();
          r !== null && d.fromArray(r.array, c * 16), l.push(d);
        } else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.', t.joints[c]);
      }
      return new Sr(o, l);
    });
  }
  loadAnimation(e) {
    let t = this.json, n = this, s = t.animations[e], r = s.name ? s.name : "animation_" + e, a = [], o = [], l = [], c = [], h = [];
    for (let u = 0, d = s.channels.length; u < d; u++) {
      let f = s.channels[u], g = s.samplers[f.sampler], y = f.target, m = y.node, p = s.parameters !== void 0 ? s.parameters[g.input] : g.input, M = s.parameters !== void 0 ? s.parameters[g.output] : g.output;
      y.node !== void 0 && (a.push(this.getDependency("node", m)), o.push(this.getDependency("accessor", p)), l.push(this.getDependency("accessor", M)), c.push(g), h.push(y));
    }
    return Promise.all([Promise.all(a), Promise.all(o), Promise.all(l), Promise.all(c), Promise.all(h)]).then(function(u) {
      let d = u[0], f = u[1], g = u[2], y = u[3], m = u[4], p = [];
      for (let E = 0, S = d.length; E < S; E++) {
        let w = d[E], A = f[E], _ = g[E], b = y[E], O = m[E];
        if (w === void 0) continue;
        w.updateMatrix && w.updateMatrix();
        let P = n._createAnimationTracks(w, A, _, b, O);
        if (P) for (let D = 0; D < P.length; D++) p.push(P[D]);
      }
      let M = new Ki(r, void 0, p);
      return Hn(M, s), M;
    });
  }
  createNodeMesh(e) {
    let t = this.json, n = this, s = t.nodes[e];
    return s.mesh === void 0 ? null : n.getDependency("mesh", s.mesh).then(function(r) {
      let a = n._getNodeRef(n.meshCache, s.mesh, r);
      return s.weights !== void 0 && a.traverse(function(o) {
        if (o.isMesh) for (let l = 0, c = s.weights.length; l < c; l++) o.morphTargetInfluences[l] = s.weights[l];
      }), a;
    });
  }
  loadNode(e) {
    let t = this.json, n = this, s = t.nodes[e], r = n._loadNodeShallow(e), a = [], o = s.children || [];
    for (let c = 0, h = o.length; c < h; c++) a.push(n.getDependency("node", o[c]));
    let l = s.skin === void 0 ? Promise.resolve(null) : n.getDependency("skin", s.skin);
    return Promise.all([r, Promise.all(a), l]).then(function(c) {
      let h = c[0], u = c[1], d = c[2];
      d !== null && h.traverse(function(f) {
        f.isSkinnedMesh && f.bind(d, kx);
      });
      for (let f = 0, g = u.length; f < g; f++) h.add(u[f]);
      if (h.userData.pivot !== void 0 && u.length > 0) {
        let f = h.userData.pivot, g = u[0];
        h.pivot = new N().fromArray(f), h.position.x -= f[0], h.position.y -= f[1], h.position.z -= f[2], g.position.set(0, 0, 0), delete h.userData.pivot;
      }
      return h;
    });
  }
  _loadNodeShallow(e) {
    let t = this.json, n = this.extensions, s = this;
    if (this.nodeCache[e] !== void 0) return this.nodeCache[e];
    let r = t.nodes[e], a = r.name ? s.createUniqueName(r.name) : "", o = [], l = s._invokeOne(function(c) {
      return c.createNodeMesh && c.createNodeMesh(e);
    });
    return l && o.push(l), r.camera !== void 0 && o.push(s.getDependency("camera", r.camera).then(function(c) {
      return s._getNodeRef(s.cameraCache, r.camera, c);
    })), s._invokeAll(function(c) {
      return c.createNodeAttachment && c.createNodeAttachment(e);
    }).forEach(function(c) {
      o.push(c);
    }), this.nodeCache[e] = Promise.all(o).then(function(c) {
      let h;
      if (r.isBone === true ? h = new Ps() : c.length > 1 ? h = new kt() : c.length === 1 ? h = c[0] : h = new lt(), h !== c[0]) for (let u = 0, d = c.length; u < d; u++) h.add(c[u]);
      if (r.name && (h.userData.name = r.name, h.name = a), Hn(h, r), r.extensions && is(n, h, r), r.matrix !== void 0) {
        let u = new Ne();
        u.fromArray(r.matrix), h.applyMatrix4(u);
      } else r.translation !== void 0 && h.position.fromArray(r.translation), r.rotation !== void 0 && h.quaternion.fromArray(r.rotation), r.scale !== void 0 && h.scale.fromArray(r.scale);
      if (!s.associations.has(h)) s.associations.set(h, {});
      else if (r.mesh !== void 0 && s.meshCache.refs[r.mesh] > 1) {
        let u = s.associations.get(h);
        s.associations.set(h, __spreadValues({}, u));
      }
      return s.associations.get(h).nodes = e, h;
    }), this.nodeCache[e];
  }
  loadScene(e) {
    let t = this.extensions, n = this.json.scenes[e], s = this, r = new kt();
    n.name && (r.name = s.createUniqueName(n.name)), Hn(r, n), n.extensions && is(t, r, n);
    let a = n.nodes || [], o = [];
    for (let l = 0, c = a.length; l < c; l++) o.push(s.getDependency("node", a[l]));
    return Promise.all(o).then(function(l) {
      for (let h = 0, u = l.length; h < u; h++) {
        let d = l[h];
        d.parent !== null ? r.add($r(d)) : r.add(d);
      }
      let c = (h) => {
        let u = /* @__PURE__ */ new Map();
        for (let [d, f] of s.associations) (d instanceof Yt || d instanceof bt) && u.set(d, f);
        return h.traverse((d) => {
          let f = s.associations.get(d);
          f != null && u.set(d, f);
        }), u;
      };
      return s.associations = c(r), r;
    });
  }
  _createAnimationTracks(e, t, n, s, r) {
    let a = [], o = e.name ? e.name : e.uuid, l = [];
    function c(f) {
      f.morphTargetInfluences && l.push(f.name ? f.name : f.uuid);
    }
    Ai[r.path] === Ai.weights ? (c(e), e.isGroup && e.children.forEach(c)) : l.push(o);
    let h;
    switch (Ai[r.path]) {
      case Ai.weights:
        h = ri;
        break;
      case Ai.rotation:
        h = ai;
        break;
      case Ai.translation:
      case Ai.scale:
        h = Si;
        break;
      default:
        n.itemSize === 1 ? h = ri : h = Si;
        break;
    }
    let u = s.interpolation !== void 0 ? Nx[s.interpolation] : zi, d = this._getArrayFromAccessor(n);
    for (let f = 0, g = l.length; f < g; f++) {
      let y = new h(l[f] + "." + Ai[r.path], t.array, d, u);
      s.interpolation === "CUBICSPLINE" && this._createCubicSplineTrackInterpolant(y), a.push(y);
    }
    return a;
  }
  _getArrayFromAccessor(e) {
    let t = e.array;
    if (e.normalized) {
      let n = mh(t.constructor), s = new Float32Array(t.length);
      for (let r = 0, a = t.length; r < a; r++) s[r] = t[r] * n;
      t = s;
    }
    return t;
  }
  _createCubicSplineTrackInterpolant(e) {
    e.createInterpolant = function(n) {
      let s = this instanceof ai ? fh : al;
      return new s(this.times, this.values, this.getValueSize() / 3, n);
    }, e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline = true;
  }
};
function zx(i13, e, t) {
  let n = e.attributes, s = new sn();
  if (n.POSITION !== void 0) {
    let o = t.json.accessors[n.POSITION], l = o.min, c = o.max;
    if (l !== void 0 && c !== void 0) {
      if (s.set(new N(l[0], l[1], l[2]), new N(c[0], c[1], c[2])), o.normalized) {
        let h = mh(Zs[o.componentType]);
        s.min.multiplyScalar(h), s.max.multiplyScalar(h);
      }
    } else {
      console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");
      return;
    }
  } else return;
  let r = e.targets;
  if (r !== void 0) {
    let o = new N(), l = new N();
    for (let c = 0, h = r.length; c < h; c++) {
      let u = r[c];
      if (u.POSITION !== void 0) {
        let d = t.json.accessors[u.POSITION], f = d.min, g = d.max;
        if (f !== void 0 && g !== void 0) {
          if (l.setX(Math.max(Math.abs(f[0]), Math.abs(g[0]))), l.setY(Math.max(Math.abs(f[1]), Math.abs(g[1]))), l.setZ(Math.max(Math.abs(f[2]), Math.abs(g[2]))), d.normalized) {
            let y = mh(Zs[d.componentType]);
            l.multiplyScalar(y);
          }
          o.max(l);
        } else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");
      }
    }
    s.expandByVector(o);
  }
  i13.boundingBox = s;
  let a = new Jt();
  s.getCenter(a.center), a.radius = s.min.distanceTo(s.max) / 2, i13.boundingSphere = a;
}
function ef(i13, e, t) {
  let n = e.attributes, s = [];
  function r(a, o) {
    return t.getDependency("accessor", a).then(function(l) {
      i13.setAttribute(o, l);
    });
  }
  for (let a in n) {
    let o = ph[a] || a.toLowerCase();
    o in i13.attributes || s.push(r(n[a], o));
  }
  if (e.indices !== void 0 && !i13.index) {
    let a = t.getDependency("accessor", e.indices).then(function(o) {
      i13.setIndex(o);
    });
    s.push(a);
  }
  return Ve.workingColorSpace !== qt && "COLOR_0" in n && console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${Ve.workingColorSpace}" not supported.`), Hn(i13, e), zx(i13, e, t), Promise.all(s).then(function() {
    return e.targets !== void 0 ? Ux(i13, e.targets, t) : i13;
  });
}
var Ie = (i13) => document.getElementById(i13), $s = (i13, e, t) => Math.max(e, Math.min(t, i13)), Ei = (i13, e) => i13 + Math.random() * (e - i13), Hx = new URLSearchParams(location.search).has("debug"), Mh = { sword2: { slash: ["2H_Melee_Attack_Slice", "2H_Melee_Attack_Chop", "2H_Melee_Attack_Spin"], special: "2H_Melee_Attack_Spinning", idle: "2H_Melee_Idle" }, dual: { slash: ["Dualwield_Melee_Attack_Slice", "Dualwield_Melee_Attack_Chop", "Dualwield_Melee_Attack_Stab"], special: "Dualwield_Melee_Attack_Stab", idle: "Unarmed_Idle" }, staff: { slash: ["2H_Melee_Attack_Slice", "2H_Melee_Attack_Chop", "2H_Melee_Attack_Stab"], special: "Spellcast_Shoot", idle: "2H_Melee_Idle" }, sword1: { slash: ["1H_Melee_Attack_Slice_Horizontal", "1H_Melee_Attack_Slice_Diagonal", "1H_Melee_Attack_Chop"], special: "1H_Melee_Attack_Jump_Chop", idle: "Idle_Combat" } }, wi = { Knight: { label: "KNIGHT", model: "Knight", kit: "sword2", show: ["2H_Sword"], hp: 110, dmg: 1, spd: 1, reach: 1, blurb: "Balanced blade. Spinning slash.", sp: "WHIRLWIND", stats: [0.7, 0.6, 0.6, 0.7] }, Barbarian: { label: "BARBARIAN", model: "Barbarian", kit: "sword2", show: ["2H_Axe"], hp: 130, dmg: 1.25, spd: 0.88, reach: 1.05, blurb: "Slow, heavy axe. Huge damage.", sp: "AXE STORM", stats: [0.9, 0.9, 0.35, 0.75], slow: 1.12 }, Rogue: { label: "ROGUE", model: "Rogue", kit: "dual", show: ["Knife", "Knife_Offhand"], hp: 90, dmg: 0.85, spd: 1.18, reach: 0.9, blurb: "Fast knives. Lunge strike.", sp: "SHADOW STAB", stats: [0.4, 0.85, 0.9, 0.5], fast: 0.8 }, Rogue_Hooded: { label: "HOODED", model: "Rogue_Hooded", kit: "dual", show: ["Knife", "Knife_Offhand"], hp: 95, dmg: 0.9, spd: 1.12, reach: 0.9, blurb: "Quick and deadly.", sp: "SHADOW STAB", stats: [0.45, 0.8, 0.85, 0.55], fast: 0.82 }, Paladin: { label: "PALADIN", model: "Knight", kit: "sword1", show: ["1H_Sword", "Spike_Shield"], hp: 125, dmg: 0.95, spd: 1, reach: 0.95, blurb: "Sword and spiked shield. Tough, steady.", sp: "SKY CHOP", stats: [0.6, 0.55, 0.65, 0.6] }, Berserker: { label: "BERSERKER", model: "Barbarian", kit: "dual", show: ["1H_Axe", "1H_Axe_Offhand"], hp: 105, dmg: 1.05, spd: 1.1, reach: 0.9, blurb: "Twin axes. Fast, brutal flurries.", sp: "TWIN RIP", stats: [0.7, 0.8, 0.8, 0.5], fast: 0.85 }, Mage: { label: "MAGE", model: "Mage", kit: "staff", show: ["2H_Staff"], hp: 85, dmg: 0.9, spd: 0.95, reach: 1, blurb: "Staff and fireballs.", sp: "FIREBALL", stats: [0.35, 0.6, 0.6, 0.95] } }, _n = [{ name: "GRAVE MINION", model: "Skeleton_Minion", kit: "sword1", weapon: "Skeleton_Blade", lvl: 0, hp: 70, dmg: 0.6, spd: 0.85, bg: 0 }, { name: "BONE RUNNER", model: "Skeleton_Rogue", kit: "dual", weapon: "Skeleton_Blade", lvl: 1, hp: 80, dmg: 0.7, spd: 1, bg: 1 }, { name: "HOODED THIEF", model: "Rogue_Hooded", kit: "dual", show: ["Knife", "Knife_Offhand"], lvl: 2, hp: 90, dmg: 0.8, spd: 1.05, bg: 2 }, { name: "THE WARDEN", model: "Skeleton_Warrior", kit: "sword1", weapon: "Skeleton_Blade", shield: "Skeleton_Shield_Small_A", lvl: 3, hp: 130, dmg: 1, spd: 0.95, bg: 3, boss: 1 }, { name: "ASH WITCH", model: "Mage", kit: "staff", show: ["2H_Staff"], lvl: 3, hp: 100, dmg: 0.95, spd: 1, bg: 4 }, { name: "GRAVE KNIGHT", model: "Knight", kit: "sword2", show: ["2H_Sword"], lvl: 4, hp: 130, dmg: 1.05, spd: 1, bg: 5 }, { name: "BONE MAGE", model: "Skeleton_Mage", kit: "staff", weapon: "Skeleton_Staff", lvl: 5, hp: 120, dmg: 1.1, spd: 1.05, bg: 6 }, { name: "THE REAVER", model: "Barbarian", kit: "sword2", show: ["2H_Axe"], lvl: 6, hp: 190, dmg: 1.2, spd: 0.95, bg: 0, boss: 1 }, { name: "NIGHT BLADE", model: "Rogue", kit: "dual", show: ["Knife", "Knife_Offhand"], lvl: 7, hp: 130, dmg: 1.1, spd: 1.2, bg: 1 }, { name: "DUSK TYRANT", model: "Skeleton_Warrior", kit: "sword1", weapon: "Skeleton_Axe", shield: "Skeleton_Shield_Large_A", lvl: 9, hp: 260, dmg: 1.3, spd: 1.05, bg: 4, boss: 1, scale: 1.18 }], Sh = [{ img: "belfast_hd", ground: "dirt_floor", tint: [1, 0.78, 0.7], gtint: [0.35, 0.26, 0.22], fog: 3811888 }, { img: "sundowner_overlook_a", ground: "rocky_terrain_02", tint: [1, 0.85, 0.7], gtint: [0.35, 0.28, 0.22], fog: 4864560 }, { img: "qwantani_hd", ground: "brown_mud_leaves_01", tint: [0.9, 0.8, 0.95], gtint: [0.3, 0.24, 0.28], fog: 3813180 }, { img: "rogland_moonlit_night_a", ground: "rocky_terrain_02", tint: [0.55, 0.65, 0.95], gtint: [0.2, 0.24, 0.36], fog: 1712694 }, { img: "shanghai_bund_a", ground: "cobblestone_floor_04", tint: [0.8, 0.75, 1], gtint: [0.3, 0.26, 0.42], fog: 2761794 }, { img: "sundowner_hd", ground: "rocky_terrain_02", tint: [0.85, 0.75, 0.8], gtint: [0.32, 0.27, 0.26], fog: 3811888 }, { img: "dark_autumn_forest_a", ground: "brown_mud_leaves_01", tint: [0.55, 0.5, 0.42], gtint: [0.22, 0.2, 0.16], fog: 2762784 }], _f = "duskblade.v1", Je = Object.assign({ coins: 0, hero: "Knight", ladder: 0, upg: { hp: 0, dmg: 0, eng: 0 }, wins: 0, best: 0 }, (() => {
  try {
    return JSON.parse(localStorage.getItem(_f) || "{}");
  } catch (e) {
    return {};
  }
})()), fl = () => {
  try {
    localStorage.setItem(_f, JSON.stringify(Je));
  } catch (e) {
  }
}, Gx = Ie("gl"), ss = new tl({ canvas: Gx, antialias: true, powerPreference: "high-performance" });
var GFX = { modes: { high: [2, 0.95], balanced: [1.5, 0.85], low: [1, 0.75] }, key: "high", floor: 0.95 };
try { var _gk = localStorage.getItem("dusk_gfx"); if (GFX.modes[_gk]) GFX.key = _gk; } catch (e) {}
function gfxApply() {
  var m = GFX.modes[GFX.key];
  GFX.floor = m[1];
  ss.setPixelRatio(Math.max(m[1], Math.min(window.devicePixelRatio || 1, m[0])));
}
gfxApply();
ss.outputColorSpace = dt;
var Vn = new vr(), Gn = new Mt(30, 16 / 9, 0.1, 200);
function Ah() {
  let i13 = window.innerWidth, e = window.innerHeight;
  ss.setSize(i13, e, false), Gn.aspect = i13 / e, Gn.updateProjectionMatrix();
}
addEventListener("resize", Ah);
Ah();
var Vx = new Zi(), Wx = new sl(), Xx = (i13, e = true) => new Promise((t, n) => Vx.load(i13, (s) => {
  e && (s.colorSpace = dt), s.anisotropy = 4, t(s);
}, void 0, n)), nf = {}, Qr = (i13) => nf[i13] || (nf[i13] = new Promise((e, t) => Wx.load(i13, e, void 0, t))), sf = {}, rf = (i13, e) => sf[i13] || (sf[i13] = Xx(i13, e)), bh = new rn({ uniforms: { map: { value: null }, tint: { value: new N(1, 1, 1) }, vig: { value: 0 }, px: { value: new De(1 / 2048, 1 / 1024) } }, vertexShader: "varying vec2 vUv;void main(){vUv=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}", fragmentShader: "uniform sampler2D map;uniform vec3 tint;uniform vec2 px;varying vec2 vUv;void main(){vec3 c0=texture2D(map,vUv).rgb;vec3 bl=(texture2D(map,vUv+vec2(px.x,0.)).rgb+texture2D(map,vUv-vec2(px.x,0.)).rgb+texture2D(map,vUv+vec2(0.,px.y)).rgb+texture2D(map,vUv-vec2(0.,px.y)).rgb)*.25;vec3 c=clamp(c0+(c0-bl)*.7,0.,1.);c=pow(c,vec3(1.0));float l=dot(c,vec3(.3,.59,.11));c=mix(vec3(l),c,1.15)*tint;c=c*c*1.15;c*=0.9+0.1*vUv.y;gl_FragColor=vec4(c,1.);}", depthWrite: false, fog: false }), js = new ft(new ii(1, 1), bh);
js.position.set(0, 7, -34);
js.scale.set(96, 54, 1);
js.renderOrder = -10;
Vn.add(js);
var cl = new rn({ uniforms: { map: { value: null }, tint: { value: new N(0.3, 0.25, 0.2) }, fogc: { value: new we(3811888) } }, vertexShader: "varying vec2 vUv;varying vec3 vW;void main(){vUv=uv;vec4 w=modelMatrix*vec4(position,1.);vW=w.xyz;gl_Position=projectionMatrix*viewMatrix*w;}", fragmentShader: "uniform sampler2D map;uniform vec3 tint;uniform vec3 fogc;varying vec2 vUv;varying vec3 vW;void main(){vec3 c=texture2D(map,vUv*vec2(14.,6.)).rgb;float l=dot(c,vec3(.3,.59,.11));c=mix(vec3(l),c,.6)*tint*2.2;float f=smoothstep(2.0,-30.,vW.z);c=mix(c,fogc,f);float s=smoothstep(14.,5.,abs(vW.x));gl_FragColor=vec4(c*(.55+.45*s),smoothstep(-34.,-9.,vW.z));}", fog: false, transparent: true, depthWrite: false }), pl = new ft(new ii(90, 56), cl);
pl.rotation.x = -Math.PI / 2;
pl.position.set(0, 0, -14);
pl.renderOrder = -5;
Vn.add(pl);
function Eh(i13) {
  let e = document.createElement("canvas");
  e.width = e.height = 64;
  let t = e.getContext("2d"), n = t.createRadialGradient(32, 32, 0, 32, 32, 32);
  return i13.forEach((r) => n.addColorStop(r[0], r[1])), t.fillStyle = n, t.fillRect(0, 0, 64, 64), new Rr(e);
}
var qx = Eh([[0, "rgba(0,0,0,.7)"], [0.6, "rgba(0,0,0,.35)"], [1, "rgba(0,0,0,0)"]]), xf = Eh([[0, "rgba(255,255,255,1)"], [0.3, "rgba(255,200,120,.9)"], [1, "rgba(255,120,40,0)"]]), Yx = Eh([[0, "rgba(255,255,230,1)"], [0.35, "rgba(255,170,60,.95)"], [1, "rgba(255,60,0,0)"]]);
function vf(i13) {
  return __async(this, null, function* () {
    let e = Sh[i13 % Sh.length], [t, n] = yield Promise.all([rf("assets/bg/" + e.img + ".jpg", false), rf("assets/ground/" + e.ground + ".jpg", false)]);
    t.colorSpace = wn, n.wrapS = n.wrapT = Nn, bh.uniforms.map.value = t, t.image && t.image.width && bh.uniforms.px.value.set(1 / t.image.width, 1 / t.image.height), bh.uniforms.tint.value.set(...e.tint), cl.uniforms.map.value = n, cl.uniforms.tint.value.set(...e.gtint), cl.uniforms.fogc.value.set(e.fog);
  });
}
function yf(i13, e) {
  let t = new Ht({ color: i13, side: Dt, fog: false });
  return t.onBeforeCompile = (n) => {
    n.vertexShader = n.vertexShader.replace("#include <begin_vertex>", `#include <begin_vertex>
 transformed += normalize(normal) * ` + e.toFixed(4) + ";");
  }, t;
}
var Kx = new Ht({ color: 395020 }), Zx = new Ht({ color: 723472 });
var TOONV = "#include <common>\n#include <skinning_pars_vertex>\nvarying vec3 vN;varying vec2 vUv2;varying vec3 vV;\nvoid main(){\n#include <beginnormal_vertex>\n#include <skinbase_vertex>\n#include <skinnormal_vertex>\n#include <defaultnormal_vertex>\n#include <begin_vertex>\n#include <skinning_vertex>\n#include <project_vertex>\nvN=normalize(transformedNormal);vUv2=uv;vV=-mvPosition.xyz;}",
TOONF = "uniform sampler2D map;uniform float hasMap;uniform vec3 baseCol;uniform vec3 rimCol;uniform float hue;uniform vec3 mulc;varying vec3 vN;varying vec2 vUv2;varying vec3 vV;\nvec3 hueRot(vec3 c,float a){float ca=cos(a),sa=sin(a);vec3 q=vec3(dot(c,vec3(.299,.587,.114)),dot(c,vec3(.596,-.274,-.322)),dot(c,vec3(.211,-.523,.312)));q.yz=vec2(ca*q.y-sa*q.z,sa*q.y+ca*q.z);return vec3(q.x+.956*q.y+.621*q.z,q.x-.272*q.y-.647*q.z,q.x-1.106*q.y+1.703*q.z);}\nvoid main(){\nvec3 base=hasMap>.5?texture2D(map,vUv2).rgb:baseCol;\nfloat mx=max(base.r,max(base.g,base.b)),mn=min(base.r,min(base.g,base.b));float sat=(mx-mn)/max(mx,.001);vec3 skin=vec3(.8,.5,.35);float sk=1.-smoothstep(.0,.55,length(normalize(base+.001)-normalize(skin)))*0.;float w=smoothstep(.45,.75,sat)*step(.0001,abs(hue));base=mix(base,max(hueRot(base,hue),0.)*mulc,w);\nbase=mix(vec3(dot(base,vec3(.3,.59,.11))),base,1.18);\nvec3 n=normalize(vN);vec3 v=normalize(vV);\nfloat d=dot(n,normalize(vec3(-.45,.8,.55)));\nfloat b1=smoothstep(-.12,.0,d),b2=smoothstep(.42,.5,d);\nvec3 sh=mix(vec3(.30,.33,.52),vec3(.74,.72,.80),b1);\nsh=mix(sh,vec3(1.0,.96,.92),b2);\nfloat ndv=max(dot(n,v),0.);\nfloat rim=smoothstep(.55,.72,1.-ndv)*(.35+.65*smoothstep(-.4,.5,dot(n,vec3(.7,.3,-.4))));\nfloat sp=smoothstep(.93,.95,dot(n,normalize(normalize(vec3(-.45,.8,.55))+v)))*.25;\nvec3 c=base*sh+rimCol*rim*.5+vec3(sp);c=c/(1.+.1*max(c.r,max(c.g,c.b)));\ngl_FragColor=vec4(c,1.);\n#include <colorspace_fragment>\n}";
var _toonC = {};
function toonOf(o, rimHex) {
  var tt = window.__tt || null, key = (o && o.uuid) + "_" + rimHex + (tt ? "_" + tt.join(",") : "");
  if (_toonC[key]) return _toonC[key];
  var rc = new N(((rimHex >> 16) & 255) / 255, ((rimHex >> 8) & 255) / 255, (rimHex & 255) / 255);
  rc.multiplyScalar(0.55).addScalar(0.45);
  var m = new rn({ uniforms: { map: { value: o && o.map ? o.map : null }, hasMap: { value: o && o.map ? 1 : 0 }, baseCol: { value: o && o.color ? new N(o.color.r, o.color.g, o.color.b) : new N(.6, .6, .6) }, rimCol: { value: rc }, hue: { value: tt ? tt[0] : 0 }, mulc: { value: tt ? new N(tt[1], tt[2], tt[3]) : new N(1, 1, 1) } }, vertexShader: TOONV, fragmentShader: TOONF });
  return _toonC[key] = m;
}
function Jx(i13, e, t = 0.018) {
  var _t0 = window.__tt;
  let n = yf(e, t), s = [];
  i13.traverse((r) => {
    r.isMesh && s.push(r);
  });
  for (let r of s) {
    r.material = (window.__tt = /Head|Eyes|Jaw|Skull/.test(r.name) ? null : _t0, toonOf(r.material, e)), r.castShadow = false, r.frustumCulled = false;
    let a;
    r.isSkinnedMesh ? (a = new Xi(r.geometry, n), a.bind(r.skeleton, r.bindMatrix)) : a = new ft(r.geometry, n), a.frustumCulled = false, a.position.copy(r.position), a.quaternion.copy(r.quaternion), a.scale.copy(r.scale), a.name = r.name + "_hull", a.visible = r.visible, r.userData.hull = a, r.parent.add(a);
  }
}
var _h = {};
function $x(i13, e) {
  if (_h[e.name]) return _h[e.name];
  let t = new zs(i13);
  t.clipAction(e).play();
  let r = ["hand.r", "hand.l", "foot.r", "foot.l", "handslot.r", "handslot.l"].map((M) => i13.getObjectByName(M)).filter(Boolean), a = i13.getObjectByName("hips") || i13, o = new N(), l = new N(), c = 40, h = -1, u = e.duration * 0.4, d = [], f = null, g = -1, y = u, m = [];
  for (let M = 0; M <= c; M++) {
    let E = e.duration * M / c;
    t.setTime(E), i13.updateMatrixWorld(true), a.getWorldPosition(l);
    let S = -9;
    for (let w of r) w.getWorldPosition(o), S = Math.max(S, o.z - l.z);
    m.push(S), S > h && (h = S, u = E);
  }
  let p = { peak: u / e.duration, reach: h, dur: e.duration };
  return t.stopAllAction(), t.uncacheRoot(i13), _h[e.name] = p, p;
}
var jx = 26, Js = 7.2, ta = class {
  constructor(e, t, n, s, r) {
    this.def = e, this.isPlayer = n, this.root = new kt(), this.model = $r(t.scene);
    let a = e.scale || 1;
    this.model.scale.set(a * 1.0, a * 1.46, a * 1.0), this.pivot = new kt(), this.pivot.add(this.model), this.root.add(this.pivot), this.mixer = new zs(this.model), this.clips = {}, t.animations.forEach((l) => this.clips[l.name] = l);
    let o = this.model.getObjectByName("head");
    o && o.scale.set(0.5, 0.4, 0.5), e.show && this.model.traverse((l) => {
      l.isMesh && /handslot/.test(l.parent && l.parent.name || "") && (l.visible = e.show.includes(l.name));
    }), s && this.attachProp(s, "handslot.r", 0), r && this.attachProp(r, "handslot.l", 0), window.__tt = e.tint || null, Jx(this.model, n ? 2973608 : e.boss ? 10100522 : 6956592, e.boss ? 0.024 : 0.018), this.shadow = new ft(new ii(2.4, 1.2), new Ht({ map: qx, transparent: true, depthWrite: false })), this.shadow.rotation.x = -Math.PI / 2, this.shadow.position.y = 0.02, this.root.add(this.shadow), this.kit = Mh[e.kit], this.x = 0, this.y = 0, this.vx = 0, this.vy = 0, this.face = 1, this.faceAng = 0, this.hpMax = e.hp, this.hp = e.hp, this.en = 0, this.enMax = 100, this.state = "idle", this.st = 0, this.cur = null, this.combo = 0, this.comboT = 0, this.chain = 0, this.buf = null, this.bufT = 0, this.dmgMult = e.dmg || 1, this.spdMult = e.spd || 1, this.enGain = 1, this.inv = 0, this.dodgeCD = 0, this.blockT = 0, this.stun = 0, this.alt = 0, this.pops = [], this.initTrail(), this.facing(1, true), e.sprite && this.initSprite(e.sprite), e.mesh && this.initMesh(e.mesh);
  }
  initSprite(u) {
    this.model.visible = false;
    this.updateTrail = function() {
      this.trail.visible = false;
    };
    let c = document.createElement("canvas");
    c.width = 236;
    c.height = 519;
    let x = new Rr(c), im2 = new Image();
    im2.onload = () => {
      c.width = im2.naturalWidth;
      c.height = im2.naturalHeight;
      let q = c.getContext("2d");
      q.drawImage(im2, 0, 0);
      let d = q.getImageData(0, 0, c.width, c.height), a = d.data;
      for (let j = 0; j < a.length; j += 4) {
        a[j] = 255 * Math.pow(a[j] / 255, 2.2);
        a[j + 1] = 255 * Math.pow(a[j + 1] / 255, 2.2);
        a[j + 2] = 255 * Math.pow(a[j + 2] / 255, 2.2);
      }
      q.putImageData(d, 0, 0);
      x.needsUpdate = true;
    };
    im2.src = u;
    let g = new ii(1, 1);
    g.translate(0, 0.5, 0);
    this.spr = new ft(g, new Ht({ map: x, transparent: true, depthWrite: false, alphaTest: 0.04, toneMapped: false, fog: false }));
    this.spr.renderOrder = 3;
    this.root.add(this.spr);
    this.sprH = 2.8;
    this.sprLean = 0;
  }
  initMesh(u) {
    this.model.visible = false;
    this.updateTrail = function() {
      this.trail.visible = false;
    };
    this.spr = new kt();
    this.inner = new kt();
    this.spr.add(this.inner);
    this.root.add(this.spr);
    this.sprH = 2.6;
    this.sprLean = 0;
    this.isMesh = 1;
    Qr(u).then((g) => {
      let m = $r(g.scene);
      m.traverse((o) => {
        o.isMesh && (o.frustumCulled = false, window.__mm = [!!o.material.map, o.material.map && o.material.map.image && o.material.map.image.width, o.material.color && o.material.color.getHexString()], o.material = new Ht({ map: o.material.map, side: 2, toneMapped: false, fog: false }));
      });
      if (/ShadeRig/.test(u)) {
        m.scale.setScalar(this.sprH / 1.85);
        m.position.y = 0;
        let mx2 = new zs(m), sk = { mixer: mx2, clips: {}, cur: null };
        this.skm = sk;
        this.skmFix = 1;
        for (let n of ["Idle_with_a_sword", "Walk_forwards", "Run_sprint", "Punch_jab_left_2", "Punch_cross_right_2", "Punch_hook_right_2", "Sword_slash", "Hit_to_the_chest", "Hit_to_the_head", "Dodge_roll", "Jump_in_the_air", "Block_with_the_sword", "Death_fall_backwards", "Hit_knockback", "Move_get_up_from_the_ground"]) Qr("assets/models/anim/" + n + ".glb").then((a) => {
          a.animations[0] && (sk.clips[n] = a.animations[0], n === "Idle_with_a_sword" && !sk.cur && this.playS("Idle", {}));
        }).catch(() => {
        });
      } else {
        m.scale.setScalar(this.sprH / 1.9);
        m.position.y = 0.95 * this.sprH / 1.9;
      }
      this.inner.add(m);
    }).catch((e) => {
      window.__err = String(e && e.stack || e);
    });
  }
  spriteUpdate() {
    if (!this.spr) return;
    let T = performance.now() / 1e3;
    if (this.skm) {
      let dt2 = Math.min(0.05, T - (this._lt || T));
      this._lt = T;
      this.skm.mixer.update(dt2 * (typeof k !== "undefined" && k.tscale ? k.tscale : 1));
    }
    let f = this.face, st = this.state, bob = Math.sin(T * 3) * 0.02, lean = 0, sy = 1;
    if (st === "walk") {
      bob = Math.abs(Math.sin(T * 9)) * 0.06;
      lean = -f * 0.06;
    }
    if (st === "atk") {
      let p = Math.min(1, this.st / 0.5);
      lean = -f * 0.38 * Math.sin(p * Math.PI);
    }
    if (st === "block") {
      sy = 0.93;
      lean = -f * 0.08;
    }
    if (this.stun > 0) lean = f * 0.28;
    if (this.y > 0.05) sy = 1.05;
    if (st === "ko" || st === "dead") {
      lean = f * 1.45;
      bob = 0;
    }
    this.sprLean += (lean - this.sprLean) * 0.35;
    this.spr.rotation.z = this.sprLean;
    this.spr.position.y = bob;
    let H = this.sprH;
    if (this.isMesh) {
      this.inner.rotation.y = this.faceAng;
      this.spr.scale.set(1, sy, 1);
    } else this.spr.scale.set(H * 0.455 * f, H * sy, 1);
  }
  initTrail() {
    this.hand = this.model.getObjectByName("handslot.r") || this.model.getObjectByName("hand.r");
    let e = 12;
    this.trN = e, this.trPts = [];
    let t = new Nt();
    t.setAttribute("position", new xt(new Float32Array(e * 2 * 3), 3)), t.setAttribute("color", new xt(new Float32Array(e * 2 * 4), 4));
    let n = [];
    for (let s = 0; s < e - 1; s++) {
      let r = s * 2;
      n.push(r, r + 1, r + 2, r + 1, r + 3, r + 2);
    }
    t.setIndex(n), this.trail = new ft(t, new Ht({ vertexColors: true, transparent: true, depthWrite: false, side: jt, blending: bi })), this.trail.frustumCulled = false, this.trail.renderOrder = 5, Vn.add(this.trail);
  }
  findTip() {
    let e = this.hand;
    this.model.updateMatrixWorld(true);
    let t = new Ne().copy(e.matrixWorld).invert(), n = 0, s = null, r = new N();
    if (e.traverse((a) => {
      if (!a.isMesh) return;
      let o = true;
      for (let u = a; u && u !== e; u = u.parent) u.visible || (o = false);
      if (!o) return;
      let l = a.geometry;
      l.boundingBox || l.computeBoundingBox();
      let c = l.boundingBox, h = new Ne().multiplyMatrices(t, a.matrixWorld);
      for (let u = 0; u < 8; u++) {
        r.set(u & 1 ? c.max.x : c.min.x, u & 2 ? c.max.y : c.min.y, u & 4 ? c.max.z : c.min.z).applyMatrix4(h);
        let d = r.length();
        d > n && (n = d, s = r.clone());
      }
    }), this.tip = null, s && n > 0.15) {
      let a = new N();
      e.getWorldPosition(a);
      let o = e.localToWorld(s.clone()).sub(a).length();
      this.tip = s.clone().multiplyScalar(Math.min(1, 1.05 / o));
    }
    this.tipOK = 1;
  }
  updateTrail(e) {
    let t = this.trN, n = new N();
    if (this.hand || (this.hand = this.model.getObjectByName("handslot.r") || this.model.getObjectByName("handslotr") || this.model.getObjectByName("hand.r")), e && this.hand && !this.tipOK && this.findTip(), e && this.hand) if (this.hand.getWorldPosition(n), this.tip) {
      let o = this.hand.localToWorld(this.tip.clone()), l = this.hand.localToWorld(this.tip.clone().multiplyScalar(0.4));
      this.trPts.unshift([l, o]);
    } else {
      let o = new N(this.x, n.y - 0.1, n.z), l = n.clone().sub(o).multiplyScalar(0.9);
      l.y = Math.max(l.y, -0.1) + 0.25, this.trPts.unshift([n.clone().sub(new N(0, 0.12, 0)), n.clone().add(l)]);
    }
    else this.trPts.length && this.trPts.pop();
    this.trPts.length > t && (this.trPts.length = t);
    let s = this.trail.geometry.attributes.position, r = this.trail.geometry.attributes.color, a = this.isPlayer ? [0.5, 0.75, 1] : [1, 0.45, 0.4];
    for (let o = 0; o < t; o++) {
      let l = this.trPts[Math.min(o, Math.max(0, this.trPts.length - 1))], c = this.trPts[o] ? Math.pow(1 - o / t, 0.6) : 0;
      l && (s.setXYZ(o * 2, l[0].x, l[0].y, l[0].z), s.setXYZ(o * 2 + 1, l[1].x, l[1].y, l[1].z)), r.setXYZW(o * 2, a[0], a[1], a[2], 0), r.setXYZW(o * 2 + 1, a[0], a[1], a[2], c);
    }
    s.needsUpdate = true, r.needsUpdate = true, this.trail.visible = this.trPts.length > 1;
  }
  attachProp(e, t, n) {
    let s = this.model.getObjectByName(t);
    if (!s) return;
    let r = $r(e.scene);
    r.traverse((o) => {
      o.isMesh && (o.material = (window.__tt = null, toonOf(o.material, this.isPlayer ? 7317759 : 13650506)));
    });
    let a = new kt();
    a.add(r), s.add(a), a.traverse((o) => {
      if (o.isMesh) {
        let l = new ft(o.geometry, yf(this.isPlayer ? 7317759 : 13650506, 0.012));
        l.position.copy(o.position), l.quaternion.copy(o.quaternion), l.scale.copy(o.scale), o.parent.add(l);
      }
    });
  }
  playS(e, t) {
    var _a3;
    let s = this.skm;
    if (!s) return;
    let K = e, M = null;
    if (/Punch_A/.test(K)) M = "Punch_jab_left_2";
    else if (/Punch_B/.test(K)) M = "Punch_cross_right_2";
    else if (/Kick/.test(K)) M = "Punch_hook_right_2";
    else if (/Melee_Attack|Spell|Spin/.test(K)) M = "Sword_slash";
    else if (/Idle|Unarmed_Idle/.test(K)) M = "Idle_with_a_sword";
    else if (/Running/.test(K)) M = "Run_sprint";
    else if (/Walking_Backwards/.test(K)) M = "Walk_forwards";
    else if (/Walking/.test(K)) M = "Walk_forwards";
    else if (/Hit_A/.test(K)) M = "Hit_to_the_chest";
    else if (/Hit_B/.test(K)) M = "Hit_to_the_head";
    else if (/Dodge/.test(K)) M = "Dodge_roll";
    else if (/Jump/.test(K)) M = "Jump_in_the_air";
    else if (/Block|block|parry/.test(K)) M = "Block_with_the_sword";
    else if (/Death/.test(K)) M = "Death_fall_backwards";
    else if (/Lie_Down/.test(K)) M = "Hit_knockback";
    else if (/StandUp/.test(K)) M = "Move_get_up_from_the_ground";
    if (!M || !s.clips[M]) return;
    let c = s.clips[M], a = s.mixer.clipAction(c), kn2 = this.clips[e], sp2 = t.speed || 1, rev = /Backwards/.test(K);
    let ts2 = t.once && kn2 ? c.duration / (kn2.duration / sp2) : sp2;
    if (rev) ts2 = -ts2;
    if (s.cur === a && !t.restart) {
      a.timeScale = ts2;
      return;
    }
    a.reset();
    a.enabled = true;
    a.setEffectiveWeight(1);
    a.setLoop(t.once ? qo : Yo, 1 / 0);
    a.clampWhenFinished = !!t.once;
    a.timeScale = ts2;
    if (rev) a.time = c.duration;
    s.cur && s.cur !== a && a.crossFadeFrom(s.cur, (_a3 = t.fade) != null ? _a3 : 0.12, false);
    a.play();
    s.cur = a;
  }
  facing(e, t) {
    this.face = e;
    let n = e > 0 ? Math.PI / 2 : -Math.PI / 2;
    t && (this.faceAng = n), this.tgtAng = n;
  }
  play(e, t = {}) {
    var _a3;
    this.skm && this.playS(e, t);
    let n = this.clips[e];
    if (!n) return null;
    let s = this.mixer.clipAction(n);
    return this.cur === s && !t.restart ? (s.timeScale = t.speed || 1, s) : (s.reset(), s.enabled = true, s.setEffectiveWeight(1), s.setLoop(t.once ? qo : Yo, 1 / 0), s.clampWhenFinished = !!t.once, s.timeScale = t.speed || 1, this.cur && this.cur !== s && s.crossFadeFrom(this.cur, (_a3 = t.fade) != null ? _a3 : 0.12, false), s.play(), this.cur = s, s);
  }
  get alive() {
    return this.hp > 0;
  }
  setState(e) {
    this.state = e, this.st = 0;
  }
};

var ANIM = { t: 0 };
function animPre(f) {
  if (!f || f.state !== "atk" || !f.move || !f.cur) return;
  var r = f.move;
  if (r.hits || r.proj || r.kind === "special" || !r.dur) return;
  var u = Math.min(1, f.moveT / r.T), hF = Math.max(0.12, Math.min(0.85, r.hitAt / r.T)), pk = r.pk, dc;
  if (u < hF) { dc = pk * 1.6 * Math.pow(Math.max(u, 0.02) / hF, 0.6) / hF; }
  else { var x = (u - hF) / (1 - hF); dc = (1 - pk) * 1.8 * (1 - x) / (1 - hF) + 0.05; }
  f.cur.timeScale = Math.max(0.15, Math.min(6, dc * r.dur / r.T));
}
function animPost(f, dt) {
  if (!f || !f.pivot) return;
  ANIM.t += 0;
  var lean = 0, off = 0, sy = 1, sx = 1, tw = 0, st = f.state, tm = (k.t || performance.now() / 1000);
  if (st === "atk" && f.move) {
    var r = f.move, u = Math.min(1, f.moveT / r.T), hF = Math.max(0.12, Math.min(0.85, r.hitAt / r.T));
    var heavy = r.kind === "special" || r.launch ? 1.4 : r.kind === "kick" ? 1.15 : 1;
    if (r.hits || r.proj) { lean = 0.12 * Math.sin(Math.min(1, u * 1.2) * Math.PI); sy = 1 - 0.02 * Math.sin(u * Math.PI); }
    else if (u < hF) { var a = u / hF; a = a * a * (3 - 2 * a); lean = -0.2 * heavy * a; sy = 1 - 0.05 * a; off = -0.1 * a; tw = -0.25 * a; }
    else { var v = (u - hF) / (1 - hF), e = Math.pow(1 - v, 2.2); lean = 0.3 * heavy * e - 0.02 * v; sy = 1 + 0.035 * e - 0.02 * (1 - e) * 0; off = 0.2 * heavy * e; sx = 1 - 0.03 * e; tw = 0.3 * e; }
  } else if (st === "hit") {
    var q = Math.min(1, f.st / Math.max(0.1, f.stunT || 0.3)), e2 = Math.pow(1 - q, 1.5);
    lean = -0.36 * e2; off = -0.18 * e2; sy = 1 - 0.04 * e2; tw = (Math.sin(f.st * 60) * 0.06) * e2;
  } else if (st === "block") { lean = -0.08; sy = 0.97; }
  else if (st === "dodge") { lean = 0.18 * Math.sin(Math.min(1, f.st / 0.38) * Math.PI); sy = 0.95; }
  else if (st === "jump") { sy = f.vy > 0 ? 1.04 : 0.98; sx = f.vy > 0 ? 0.97 : 1.02; }
  else if (st === "idle") { sy = 1 + 0.012 * Math.sin(tm * 3.2 + (f.isPlayer ? 0 : 1.7)); lean = 0.02 * Math.sin(tm * 1.6); }
  else if (st === "walk") { sy = 1 + 0.015 * Math.abs(Math.sin(tm * 8)); lean = 0.05; }
  var k1 = Math.min(1, dt * 28);
  f._ln = (f._ln || 0) + (lean - (f._ln || 0)) * k1; f._of = (f._of || 0) + (off - (f._of || 0)) * k1;
  f._sy = (f._sy || 1) + (sy - (f._sy || 1)) * k1; f._sx = (f._sx || 1) + (sx - (f._sx || 1)) * k1; f._tw = (f._tw || 0) + (tw - (f._tw || 0)) * k1;
  f.pivot.rotation.z = -f._ln * f.face; f.pivot.rotation.y = f._tw * f.face * 0.5;
  f.pivot.position.x = f._of * f.face; f.pivot.scale.set(f._sx, f._sy, f._sx);
}
function Mf(i13, e, t) {
  let n = i13.kit, s = i13.def, r, a, o, l, c, h = 0, u = 8, d = null, f = 0, g = 0, y = 0, m = wi[s.heroKey] && wi[s.heroKey].fast || (s.kit === "dual" ? 0.85 : 1), p = wi[s.heroKey] && wi[s.heroKey].slow || 1, M = m * p * (e === "slash" ? 1.4 : e === "special" ? 1 : 1.5);
  if (e === "punch") r = i13.alt++ % 2 ? "Unarmed_Melee_Attack_Punch_B" : "Unarmed_Melee_Attack_Punch_A", a = 0.36 * M, o = 5, l = 1.55, c = 1.5, u = 7;
  else if (e === "kick") r = "Unarmed_Melee_Attack_Kick", a = 0.54 * M, o = 8, l = 1.95, c = 3.2, u = 9;
  else if (e === "slash") {
    r = n.slash[t % 3];
    let A = [[0.62, 8, 2.35, 2.2], [0.72, 10, 2.35, 3], [0.95, 15, 2.55, 5.5]][t % 3];
    a = A[0] * M, o = A[1], l = A[2], c = A[3], u = 10, t % 3 === 2 && (h = 1), s.kit === "dual" && (l *= 0.85, f = t % 3 === 2 ? 2.4 : 0.8), s.kit === "sword1" && (l *= 0.9);
  } else e === "special" && (r = n.special, u = 0, s.kit === "staff" ? (a = 1, o = 20, l = 0, c = 5, g = 1) : s.kit === "dual" ? (a = 0.8, o = 26, l = 3.2, c = 6, f = 5.5, h = 1) : s.kit === "sword1" ? (a = 1, o = 24, l = 2.6, c = 6, f = 2.5, h = 1) : (a = 1.35, o = 7, l = 2.7, c = 2.5, d = [0.3, 0.45, 0.6, 0.75, 0.9], h = 1), a *= p);
  let E = i13.clips[r];
  if (!E) return null;
  let S = $x(i13.model, E), w = d ? null : $s(S.peak * a - 0.02, a * 0.15, a * 0.85);
  return { pk: S.peak, dur: E.duration, kind: e, clip: r, T: a, dmg: o, reach: l, knock: c, launch: h, en: u, lunge: f, proj: g, hitAt: w, hits: d ? d.map((A) => A * a) : null, speed: E.duration / a, hitsDone: 0, done: false };
}
wi.Monk = { label: "MONK", model: "Barbarian", kit: "dual", show: [], tint: [1.5, 1.1, 1.0, 0.9], hp: 100, dmg: 1, spd: 1.16, reach: 0.9, blurb: "Bare fists. Fast, flowing strikes.", sp: "DRAGON RUSH", stats: [0.55, 0.85, 0.9, 0.5], fast: 0.78 };
wi.Frostguard = { label: "FROSTGUARD", model: "Knight", kit: "sword1", show: ["1H_Sword", "Round_Shield"], tint: [3.3, 0.95, 1.05, 1.15], hp: 125, dmg: 0.95, spd: 0.98, reach: 0.95, blurb: "Ice-steel blade and round shield.", sp: "SKY CHOP", stats: [0.6, 0.5, 0.65, 0.7] };
wi.Nightshade = { label: "NIGHTSHADE", model: "Rogue", kit: "dual", show: ["Knife", "Knife_Offhand"], tint: [2.6, 0.85, 0.8, 1.1], hp: 88, dmg: 0.9, spd: 1.2, reach: 0.9, blurb: "Violet blades. Fastest in the dark.", sp: "SHADOW STAB", stats: [0.45, 0.9, 0.95, 0.5], fast: 0.78 };
wi.Tempest = { label: "TEMPEST", model: "Mage", kit: "staff", show: ["2H_Staff"], tint: [-0.7, 1.0, 1.05, 1.1], hp: 90, dmg: 0.95, spd: 0.95, reach: 1, blurb: "Storm staff. Long-range fireballs.", sp: "FIREBALL", stats: [0.4, 0.6, 0.6, 1.0] };
wi.Warlord = { label: "WARLORD", model: "Barbarian", kit: "sword2", show: ["2H_Axe"], scale: 1.1, tint: [-0.5, 0.8, 0.65, 0.65], hp: 150, dmg: 1.35, spd: 0.82, reach: 1.1, blurb: "Black-iron axe. Slowest, hits like a wall.", sp: "AXE STORM", stats: [1.0, 1.0, 0.3, 0.8], slow: 1.2 };
var NET = { on: 0, go: 0 }, k = { p: null, e: null, state: "menu", paused: false, tscale: 1, hitstop: 0, shake: 0, shakeT: 0, camX: 0, camD: 11, round: 1, pw: 0, ew: 0, lock: 0, projs: [], parts: [], pops: [], eDef: null, stageI: 0, t: 0, koT: 0, ended: false, fightDmgTaken: 0, perfect: true }, Ri = { left: 0, right: 0, jump: 0, block: 0 }, Rn = { punch: 0, kick: 0, slash: 0, special: 0, dodge: 0, jump: 0 }, It = { t: 0, mx: 0, block: 0, plan: null }, hi = new kt();
Vn.add(hi);
function ea(i13, e, t, n = 16767392, s = 6) {
  for (let r = 0; r < t; r++) {
    let a = new Vi(new yi({ map: xf, color: n, transparent: true, depthWrite: false, blending: bi, fog: false }));
    a.position.set(i13, e, 0.6);
    let o = Ei(0.18, 0.42);
    a.scale.set(o, o, 1);
    let l = Ei(0, Math.PI * 2), c = Ei(s * 0.3, s);
    hi.add(a), k.parts.push({ s: a, vx: Math.cos(l) * c, vy: Math.sin(l) * c + 1.5, life: Ei(0.22, 0.5), t: 0, g: 9 });
  }
}
function af(i13, e, t = 16777215) {
  let n = new Vi(new yi({ map: xf, color: t, transparent: true, depthWrite: false, blending: bi, fog: false }));
  n.position.set(i13, e, 0.7), n.scale.set(0.4, 0.4, 1), hi.add(n), k.parts.push({ s: n, vx: 0, vy: 0, life: 0.22, t: 0, g: 0, grow: 9 });
}
function Qx() {
  k.parts.forEach((i13) => hi.remove(i13.s)), k.parts = [], k.projs.forEach((i13) => hi.remove(i13.s)), k.projs = [];
}
function wh(i13, e, t) {
  return __async(this, null, function* () {
    Rh(), k.state = "menu";
    let n = k.token = (k.token || 0) + 1, s = wi[i13];
    k.eDef = e, k.stageI = t;
    let r = __spreadProps(__spreadValues({}, s), { heroKey: i13, dmg: s.dmg * (1 + 0.06 * (NET.on ? 0 : Je.upg.dmg)), hp: Math.round(s.hp * (1 + 0.08 * (NET.on ? 0 : Je.upg.hp))), spd: s.spd }), [a, o] = yield Promise.all([Qr("assets/models/" + s.model + ".glb"), Qr("assets/models/" + e.model + ".glb")]), [l, c] = yield Promise.all([e.weapon ? Qr("assets/weapons/" + e.weapon + ".gltf") : null, e.shield ? Qr("assets/weapons/" + e.shield + ".gltf") : null]);
    if (yield vf(t), n !== k.token) return;
    let h = new ta(r, a, true), u = new ta(__spreadProps(__spreadValues({}, e), { heroKey: e.hk || null }), o, false, l, c);
    h.enGain = 1 + 0.08 * (NET.on ? 0 : Je.upg.eng), u.isAI = true, k.p = h, k.e = u, window.__k = k, Vn.add(h.root), Vn.add(u.root), k.round = 1, k.pw = 0, k.ew = 0, k.ended = false, k.perfect = true, k.fightDmgTaken = 0, Ie("nm1").textContent = s.label, Ie("nm2").textContent = e.name, Sf();
  });
}
function Rh() {
  Qx();
  for (let i13 of [k.p, k.e]) i13 && (Vn.remove(i13.root), Vn.remove(i13.trail), i13.mixer.stopAllAction());
  k.p = k.e = null;
}
function of(i13, e, t) {
  i13.hp = i13.hpMax, i13.en = 0, i13.x = e, i13.y = 0, i13.vx = i13.vy = 0, i13.state = "idle", i13.st = 0, i13.cur = null, i13.combo = 0, i13.comboT = 0, i13.chain = 0, i13.buf = null, i13.inv = 0, i13.stun = 0, i13.dodgeCD = 0, i13.mixer.stopAllAction(), i13.facing(t, true), i13.model.rotation.y = i13.faceAng, i13.play(i13.kit.idle || "Idle", { fade: 0 });
}
function Sf() {
  if (of(k.p, -2.4, 1), of(k.e, 2.4, -1), k.projs.forEach((i13) => hi.remove(i13.s)), k.projs = [], k.state = "intro", k.lock = 2, k.tscale = 1, k.koT = 0, It.t = 0.5, It.plan = null, It.block = 0, bf(), hl("ROUND " + k.round, 1), setTimeout(() => {
    k.state === "intro" && hl("FIGHT!", 0.7);
  }, 1100), !Je.tut) {
    Je.tut = 1;
    try {
      fl();
    } catch (e) {
    }
    let i13 = document.getElementById("hint");
    i13.style.opacity = 1, setTimeout(() => i13.style.opacity = 0, 7e3);
  }
}
var lf = 0;
function hl(i13, e = 1) {
  let t = Ie("banner");
  t.textContent = i13, t.classList.add("on"), clearTimeout(lf), lf = setTimeout(() => t.classList.remove("on"), e * 1e3);
}
function bf() {
  let i13 = Ie("pips").querySelectorAll("b");
  i13[0].className = k.pw >= 2 ? "w" : "", i13[1].className = k.pw >= 1 ? "w" : "", i13[2].className = k.ew >= 1 ? "w" : "", i13[3].className = k.ew >= 2 ? "w" : "", i13[0].className = k.pw >= 1 ? "w" : "", i13[1].className = k.pw >= 2 ? "w" : "";
}
function cf(i13) {
  return i13.state === "idle" || i13.state === "walk" || i13.state === "block";
}
function hf(i13, e) {
  if ((i13.atkCD || 0) > 0 && e !== "special") return i13.buf = e, i13.bufT = Math.max(i13.bufT || 0, 0.2), false;
  let t = 0;
  if (e === "slash" && (t = i13.chainOK ? i13.chain % 3 : 0), e === "special") {
    if (i13.en < 50) return false;
    i13.en -= 50;
  }
  let n = Mf(i13, e, t);
  return n ? (e === "slash" && (i13.chain = (t + 1) % 3), i13.move = n, i13.setState("atk"), i13.chainOK = false, i13.moveT = 0, xn.play("whoosh", 0.45), i13.play(n.clip, { once: true, speed: n.speed, fade: 0.06, restart: true }), n.lunge && (i13.vx = i13.face * n.lunge / (n.T * 0.6)), true) : false;
}
function ol(i13, e, t, n) {
  if (i13.st += n, i13.comboT -= n, i13.comboT <= 0 && (i13.combo = 0), i13.inv = Math.max(0, i13.inv - n), i13.atkCD = Math.max(0, (i13.atkCD || 0) - n), i13.dodgeCD = Math.max(0, i13.dodgeCD - n), i13.stun = Math.max(0, i13.stun - n), i13.alive && i13.state !== "dead") {
    let r = e.x - i13.x;
    Math.abs(r) > 0.15 && i13.state !== "atk" && i13.state !== "dodge" && i13.facing(r > 0 ? 1 : -1);
  }
  for (let r of ["punch", "kick", "slash", "special", "dodge", "jump"]) t[r] && (i13.buf = r, i13.bufT = 0.28);
  i13.bufT -= n, i13.bufT <= 0 && (i13.buf = null);
  let s = i13.y <= 1e-3 && i13.vy <= 0;
  switch (i13.state) {
    case "idle":
    case "walk":
    case "block": {
      if (!s) break;
      if (i13.buf) {
        let r = i13.buf;
        if (i13.buf = null, r === "jump") {
          i13.vy = 10.2, i13.setState("jump"), i13.play("Jump_Full_Short", { once: true, speed: 1, fade: 0.08, restart: true });
          break;
        }
        if (r === "dodge" && i13.dodgeCD <= 0) {
          i13.setState("dodge"), i13.inv = 0.3, i13.dodgeCD = 0.9;
          let a = t.mx * i13.face < 0 || t.mx === 0;
          i13.vx = i13.face * (a ? -1 : 1) * 7.5, i13.play(a ? "Dodge_Backward" : "Dodge_Forward", { once: true, speed: 1.35, fade: 0.05, restart: true });
          break;
        }
        if (hf(i13, r)) break;
      }
      if (t.block) i13.state !== "block" && (i13.setState("block"), i13.blockT = 0, i13.play("Blocking", { fade: 0.08 })), i13.blockT += n, i13.vx = 0;
      else if (Math.abs(t.mx) > 0.1) {
        let r = t.mx * i13.face > 0, a = (r ? 3.4 : 2.6) * i13.spdMult;
        i13.vx = t.mx * a, i13.state !== "walk" && i13.setState("walk"), i13.play(r ? a > 3.6 ? "Running_A" : "Walking_A" : "Walking_Backwards", { speed: r && i13.spdMult > 1.05 ? 1.25 : 1.1, fade: 0.12 });
      } else i13.vx = 0, i13.state !== "idle" && i13.setState("idle"), i13.play(i13.kit.idle || "Idle", { fade: 0.15 });
      break;
    }
    case "jump": {
      if (i13.vx = t.mx * 3.2 * i13.spdMult, i13.buf === "kick" && !i13.airHit && (i13.buf = null, i13.airHit = 1, i13.move = Mf(i13, "kick", 0), i13.move && (i13.move.reach = 1.7, i13.move.dmg = 7, i13.move.T = 0.5, i13.moveT = 0, i13.airMove = 1, i13.play(i13.move.clip, { once: true, speed: i13.move.speed * 1.2, fade: 0.05, restart: true }))), i13.airMove) {
        i13.moveT += n;
        let r = i13.move;
        !r.done && i13.moveT > 0.12 && (r.done = true, xh(i13, e, r));
      }
      s && i13.st > 0.1 && (i13.setState("idle"), i13.airHit = 0, i13.airMove = 0, i13.vx = 0);
      break;
    }
    case "atk": {
      i13.moveT += n;
      let r = i13.move;
      if (i13.vx *= Math.pow(0.02, n), r.proj) !r.done && i13.moveT >= r.T * 0.45 && (r.done = true, iv(i13, r));
      else if (r.hits) for (; r.hitsDone < r.hits.length && i13.moveT >= r.hits[r.hitsDone]; ) r.hitsDone++, xh(i13, e, r, true);
      else !r.done && i13.moveT >= r.hitAt && (r.done = true, xh(i13, e, r));
      if (r.kind !== "special" && r.done && i13.moveT > Math.max(r.hitAt + 0.1, r.T * 0.78) && (i13.chainOK = true, i13.buf && i13.buf !== "jump")) {
        let a = i13.buf;
        i13.buf = null, a === "dodge" ? i13.dodgeCD <= 0 && (i13.setState("dodge"), i13.inv = 0.3, i13.dodgeCD = 0.9, i13.vx = -i13.face * 7.5, i13.play("Dodge_Backward", { once: true, speed: 1.35, fade: 0.05, restart: true })) : hf(i13, a);
      }
      i13.state === "atk" && i13.moveT >= r.T && (i13.setState("idle"), i13.atkCD = r.kind === "special" ? 0.2 : 0.16, i13.vx = 0, i13.chainOK = false, i13.chain !== 0 && i13.comboT < 0 && (i13.chain = 0)), i13.state === "atk" && i13.moveT > r.T * 1 + 0.3 && (i13.chain = 0);
      break;
    }
    case "dodge": {
      i13.vx *= Math.pow(0.01, n), i13.st > 0.38 && (i13.setState("idle"), i13.vx = 0);
      break;
    }
    case "hit": {
      i13.vx *= Math.pow(0.015, n), i13.st >= i13.stunT && (i13.setState("idle"), i13.vx = 0);
      break;
    }
    case "down": {
      i13.vx *= Math.pow(0.02, n), i13.st > i13.downT && (i13.setState("getup"), i13.play("Lie_StandUp", { once: true, speed: 1.9, fade: 0.05, restart: true }), i13.inv = 0.6);
      break;
    }
    case "getup": {
      i13.st > 0.55 && (i13.setState("idle"), i13.play(i13.kit.idle || "Idle", { fade: 0.1 }));
      break;
    }
    case "dead": {
      i13.vx *= Math.pow(0.02, n);
      break;
    }
    case "win":
      break;
  }
  (i13.y > 0 || i13.vy > 0) && (i13.vy -= jx * n, i13.y += i13.vy * n, i13.y <= 0 && (i13.y = 0, i13.vy = 0)), i13.x += i13.vx * n, i13.x = $s(i13.x, -Js, Js);
}
function ev(i13, e) {
  let n = e.x - i13.x;
  if (Math.abs(n) < 0.85 && i13.y < 0.6 && e.y < 0.6) {
    let s = (0.85 - Math.abs(n)) / 2, r = n >= 0 ? 1 : -1;
    i13.x -= r * s, e.x += r * s, i13.x = $s(i13.x, -Js, Js), e.x = $s(e.x, -Js, Js);
  }
}
function xh(i13, e, t, n) {
  let s = (e.x - i13.x) * i13.face, r = Math.abs(e.x - i13.x);
  return s < -0.3 || r > t.reach ? (tv(i13, t), false) : (i13.airMove ? e.y > 1.4 : Math.abs(i13.y - e.y) > 1.5) || e.inv > 0 || e.state === "dead" ? false : (Tf(i13, e, t, n), true);
}
function tv(i13, e) {
  xn.play("whoosh", 0.5);
}
function Tf(i13, e, t, n) {
  let s = e.state === "block" && e.y <= 0.01 && !t.launch && e.face * i13.face < 0, r = e.state === "block" && t.launch && e.face * i13.face < 0, a = 1.2 + e.y, o = e.x - i13.face * 0.35, l = t.dmg * i13.dmgMult;
  if (e.state === "block" && e.face * i13.face < 0) {
    if (e.blockT < 0.16 && !t.hits) {
      ea(o, a, 18, 10475775, 7), af(o, a, 10475775), Th(0.25, "#9fd8ff"), xn.play("parry", 0.9), i13.stun = 0, uf(i13, 0.6, -e.face * -1 * 2.5), e.en = Math.min(e.enMax, e.en + 18 * e.enGain), k.hitstop = 0.12, k.shake = 0.25, Af(e, "PARRY!", "#9fd8ff");
      return;
    }
    return l *= r ? 0.45 : 0.2, e.vx = i13.face * t.knock * 0.5, ea(o, a, 6, 12570879, 4), xn.play("block", 0.8), e.hp -= l, k.hitstop = 0.05, k.shake = 0.08, e.en = Math.min(e.enMax, e.en + 3 * e.enGain), e.hp <= 0 ? df(e, i13) : void 0;
  }
  i13.combo++, i13.comboT = 1.4;
  let c = Math.max(0.5, 1 - (i13.combo - 1) * 0.06);
  l *= c, e.hp -= l, e.isAI === void 0 && (k.fightDmgTaken += l), e === k.p && (k.perfect = false), i13.en = Math.min(i13.enMax, i13.en + t.en * i13.enGain), e.en = Math.min(e.enMax, e.en + 4 * e.enGain);
  let h = t.launch || l > 12;
  if (ea(o, a, h ? 22 : 12, h ? 16756848 : 16769200, h ? 8 : 6), h && af(o, a), xn.play(h ? "heavy" : t.kind === "slash" ? "slash" : t.kind === "kick" ? "kick" : "punch", 1), (t.kind === "slash" || h) && xn.play("punch", 0.6), k.hitstop = h ? 0.1 : 0.055, k.shake = h ? 0.35 : 0.14, h && Th(0.18, "#fff"), i13 === k.p ? (ul(i13.combo), ff(e, Math.round(l))) : e === k.p && ff(e, Math.round(l), "#ff8a7a"), e.hp <= 0) return df(e, i13);
  t.launch ? nv(e, i13, t) : uf(e, 0.28 + (t.kind === "kick" ? 0.08 : 0), i13.face * t.knock);
}
function uf(i13, e, t) {
  if (i13.state === "atk" && i13.move && i13.move.kind === "special") {
    i13.vx = t * 0.2;
    return;
  }
  i13.setState("hit"), i13.stunT = e, i13.vx = t, i13.play(Math.random() < 0.5 ? "Hit_A" : "Hit_B", { once: true, speed: 1.4, fade: 0.04, restart: true });
}
function nv(i13, e, t) {
  i13.setState("down"), i13.downT = 0.95, i13.vx = e.face * t.knock * 1.4, i13.play("Lie_Down", { once: true, speed: 1.5, fade: 0.05, restart: true });
}
function df(i13, e) {
  i13.hp = 0, i13.setState("dead"), i13.vx = e.face * 3, i13.play(Math.random() < 0.5 ? "Death_A" : "Death_B", { once: true, speed: 1, fade: 0.05, restart: true }), k.hitstop = 0.25, k.shake = 0.5, k.tscale = 0.28, k.koT = 0, k.state = "ko", k.koWinner = e, Th(0.5, "#fff"), xn.play("ko", 1), e === k.p && ul(e.combo), hl("K.O.", 1.4);
}
function iv(i13, e) {
  let t = new Vi(new yi({ map: Yx, transparent: true, depthWrite: false, blending: bi, fog: false }));
  t.scale.set(1.1, 1.1, 1), hi.add(t);
  let n = i13 === k.p ? k.e : k.p;
  k.projs.push({ s: t, x: i13.x + i13.face * 1, y: 1.3, vx: i13.face * 11, owner: i13, tgt: n, dmg: e.dmg, life: 2 }), xn.play("fire", 0.8);
}
function sv(i13) {
  for (let e = k.projs.length - 1; e >= 0; e--) {
    let t = k.projs[e];
    t.x += t.vx * i13, t.life -= i13, t.s.position.set(t.x, t.y, 0.5), t.s.material.rotation += i13 * 6, Math.random() < 0.6 && ea(t.x - Math.sign(t.vx) * 0.3, t.y, 1, 16748608, 1.5);
    let n = t.tgt;
    if (n.state !== "dead" && Math.abs(n.x - t.x) < 0.7 && n.y < 1.8 && n.inv <= 0) {
      let s = t.owner, r = { dmg: t.dmg, knock: 5, launch: 0, kind: "proj", en: 6, reach: 99 };
      s.face = Math.sign(t.vx), Tf(s, n, r), ea(t.x, t.y, 20, 16747072, 8), t.life = 0;
    }
    (t.life <= 0 || Math.abs(t.x) > 12) && (hi.remove(t.s), k.projs.splice(e, 1));
  }
}
function Th(i13, e) {
  let t = Ie("flash");
  t.style.background = e, t.style.opacity = i13, setTimeout(() => t.style.opacity = 0, 60), t.style.transition = "opacity .25s";
}
function ul(i13) {
  let e = Ie("combo");
  i13 >= 2 && (e.textContent = i13 + " HIT COMBO", e.classList.add("on"), clearTimeout(ul.to), ul.to = setTimeout(() => e.classList.remove("on"), 1300));
}
function Af(i13, e, t) {
  let n = document.createElement("div");
  n.textContent = e, n.style.cssText = "position:fixed;font:900 22px system-ui;color:" + t + ";text-shadow:0 2px 6px #000;pointer-events:none;transition:all .7s;z-index:4;transform:translate(-50%,-50%)", document.body.appendChild(n);
  let s = rv(i13.x, 2.4 + i13.y);
  n.style.left = s.x + "px", n.style.top = s.y + "px", requestAnimationFrame(() => {
    n.style.top = s.y - 60 + "px", n.style.opacity = 0;
  }), setTimeout(() => n.remove(), 750);
}
function ff(i13, e, t = "#ffe28a") {
  Af(i13, e, t);
}
var vh = new N();
function rv(i13, e) {
  return vh.set(i13, e, 0).project(Gn), { x: (vh.x * 0.5 + 0.5) * innerWidth, y: (-vh.y * 0.5 + 0.5) * innerHeight };
}
function av(i13, e, t, n) {
  let s = { mx: 0, jump: 0, block: 0, punch: 0, kick: 0, slash: 0, special: 0, dodge: 0 }, r = $s(n, 0, 10) / 10, a = Math.abs(e.x - i13.x), o = Math.sign(e.x - i13.x) || 1;
  if (It.t -= t, It.block -= t, e.state === "atk" && a < (e.move ? e.move.reach + 0.5 : 2) && It.block <= 0 && i13.state !== "atk" && Math.random() < t * (3 + 6 * r) * (0.5 + r) && (Math.random() < 0.55 + 0.3 * r ? It.block = Ei(0.35, 0.7) : i13.dodgeCD <= 0 && Math.random() < 0.4 + 0.3 * r && (s.dodge = 1)), It.block > 0 && cf(i13)) return s.block = 1, s;
  if (It.t <= 0 && (It.t = Ei(0.12, 0.38) * (1.25 - 0.55 * r), a > 2.6 ? It.plan = Math.random() < 0.88 ? "close" : "wait" : a > 1.5 ? It.plan = Math.random() < 0.6 ? "attack" : Math.random() < 0.5 ? "close" : "wait" : It.plan = Math.random() < 0.75 ? "attack" : Math.random() < 0.5 ? "back" : "wait", i13.hp / i13.hpMax < 0.3 && Math.random() < 0.3 && (It.plan = "back")), !cf(i13)) return s;
  switch (It.plan) {
    case "close":
      s.mx = o, a < 1.4 && (It.t = 0);
      break;
    case "back":
      s.mx = -o;
      break;
    case "attack": {
      let c = Math.random();
      i13.en >= 50 && c < 0.3 + 0.2 * r && a < 3.2 && i13.kit !== Mh.staff || i13.kit === Mh.staff && i13.en >= 50 && a > 3 && c < 0.6 ? s.special = 1 : a < 1.8 && c < 0.35 ? s.punch = 1 : a < 2 && c < 0.55 ? s.kick = 1 : a < 2.6 ? s.slash = 1 : s.mx = o, It.plan = null, It.t = Ei(0.15, 0.5) * (1.25 - 0.5 * r);
      break;
    }
  }
  return i13.state, s;
}
function pf() {
  let i13 = { mx: (Ri.right ? 1 : 0) - (Ri.left ? 1 : 0), jump: Rn.jump, block: Ri.block, punch: Rn.punch, kick: Rn.kick, slash: Rn.slash, special: Rn.special, dodge: Rn.dodge };
  for (let e in Rn) Rn[e] = 0;
  return i13;
}
var dl = { KeyA: "left", ArrowLeft: "left", KeyD: "right", ArrowRight: "right", KeyS: "block", ShiftLeft: "block", ArrowDown: "block" }, mf = { KeyW: "jump", ArrowUp: "jump", KeyJ: "punch", KeyK: "kick", KeyL: "slash", KeyU: "special", Space: "dodge", KeyI: "special" };
addEventListener("keydown", (i13) => {
  dl[i13.code] && (Ri[dl[i13.code]] = 1), mf[i13.code] && !i13.repeat && (Rn[mf[i13.code]] = 1);
});
addEventListener("keyup", (i13) => {
  dl[i13.code] && (Ri[dl[i13.code]] = 0);
});
document.querySelectorAll(".b").forEach((i13) => {
  let e = i13.dataset.k, t = e === "left" || e === "right" || e === "block", n = (r) => {
    r.preventDefault(), i13.classList.add("on"), t ? Ri[e] = 1 : Rn[e] = 1;
    try {
      i13.setPointerCapture(r.pointerId);
    } catch (e2) {
    }
  }, s = (r) => {
    r.preventDefault(), i13.classList.remove("on"), t && (Ri[e] = 0);
  };
  i13.addEventListener("pointerdown", n), i13.addEventListener("pointerup", s), i13.addEventListener("pointercancel", s), i13.addEventListener("pointerleave", s), i13.addEventListener("contextmenu", (r) => r.preventDefault());
});
var xn = /* @__PURE__ */ (() => {
  let i13 = null, e = null, t = {}, n = {}, s = null, r = false, a = 0.5;
  function o(f) {
    return __async(this, null, function* () {
      try {
        i13 = new (window.AudioContext || window.webkitAudioContext)(), e = i13.createGain(), e.gain.value = 0.9, e.connect(i13.destination);
      } catch (e2) {
        return;
      }
      for (let g in f) {
        if (/^m\d+$/.test(g)) {
          n[g] = f[g];
          continue;
        }
        fetch(f[g]).then((y) => y.arrayBuffer()).then((y) => i13.decodeAudioData(y)).then((y) => t[g] = y).catch(() => {
        });
      }
    });
  }
  function l() {
    i13 && i13.state !== "running" && i13.resume(), s && s.paused && !r && d.want && s.play().catch(() => {
    });
  }
  function c(f, g = 1) {
    if (!i13 || r) return;
    let y = Object.keys(t).filter((E) => E === f || E.startsWith(f + "_"));
    if (!y.length) return;
    let m = t[y[Math.floor(Math.random() * y.length)]], p = i13.createBufferSource();
    p.buffer = m, p.playbackRate.value = Ei(0.94, 1.06);
    let M = i13.createGain();
    M.gain.value = g, p.connect(M), M.connect(e), p.start();
  }
  function h(f) {
    u();
    let g = n["m" + f % 6];
    g && (d.want = true, s = new Audio(g), s.loop = true, s.volume = r ? 0 : a, s.play().catch(() => {
    }));
  }
  function u() {
    if (d.want = false, s) {
      try {
        s.pause();
      } catch (e2) {
      }
      s = null;
    }
  }
  let d = { init: o, play: c, music: h, stop: u, resume: l, want: false, mute(f) {
    r = f, s && (s.volume = f ? 0 : a);
  } };
  return d;
})();
addEventListener("pointerdown", () => xn.resume(), { once: false });
var ov = new Br(), yh = 0;
function lv() {
  let i13 = k.p, e = k.e;
  i13 && (Ie("hp1").querySelector(".f").style.width = 100 * i13.hp / i13.hpMax + "%", Ie("hp1").querySelector(".lag").style.width = 100 * i13.hp / i13.hpMax + "%", Ie("hp2").querySelector(".f").style.width = 100 * e.hp / e.hpMax + "%", Ie("hp2").querySelector(".lag").style.width = 100 * e.hp / e.hpMax + "%", Ie("en1").firstElementChild.style.width = i13.en + "%", Ie("en2").firstElementChild.style.width = e.en + "%", document.querySelector("[data-k=special]").style.opacity = i13.en >= 50 ? 1 : 0.45);
}
function Ef(i13) {
  let e = k.p, t = k.e;
  if (!e || k.state === "showcase") return;
  if (k.rst > 0 && (k.rst -= i13) <= 0) {
    k.rst = 0, Sf();
    return;
  }
  k.t += i13, k.state === "intro" && (k.lock -= i13, k.lock <= 0 && (k.state = "fight"));
  let n = k.state === "fight", s = k.state === "ko", r = { mx: 0, jump: 0, block: 0, punch: 0, kick: 0, slash: 0, special: 0, dodge: 0 }, a = n ? NET.on ? NET.ia : pf() : (pf(), r), o = n ? NET.on ? NET.ib : av(t, e, i13, k.eDef.lvl) : r;
  s && (a = r, o = r), e.state !== "dead" ? ol(e, t, a, i13) : ol(e, t, r, i13), t.state !== "dead" ? ol(t, e, o, i13) : ol(t, e, r, i13), ev(e, t), sv(i13), s && (k.koT += i13 / k.tscale, k.koT > 1.5 && wf()), n && (e.en = Math.min(100, e.en + 1.2 * i13 * e.enGain), t.en = Math.min(100, t.en + 1.5 * i13));
  for (let l = k.parts.length - 1; l >= 0; l--) {
    let c = k.parts[l];
    c.t += i13, c.vy -= c.g * i13, c.s.position.x += c.vx * i13, c.s.position.y += c.vy * i13;
    let h = 1 - c.t / c.life;
    if (c.s.material.opacity = Math.max(0, h), c.grow) {
      let u = 0.4 + c.grow * c.t;
      c.s.scale.set(u, u, 1);
    }
    c.t >= c.life && (hi.remove(c.s), c.s.material.dispose(), k.parts.splice(l, 1));
  }
}
function wf() {
  if (k.ended) return;
  k.koWinner === k.p ? k.pw++ : k.ew++, bf(), k.pw >= 2 || k.ew >= 2 ? (k.ended = true, k.state = "over", k.tscale = 1, Df(k.pw >= 2)) : (k.round++, k.state = "between", NET.on ? k.rst = 0.3 : setTimeout(() => {
    k.p && Sf();
  }, 300));
}
function gf(i13) {
  let e = k.p, t = k.e;
  if (e) {
    for (let l of [e, t]) l.root.position.set(l.x, l.y, 0), l.spriteUpdate && l.spriteUpdate(), l.faceAng += (l.tgtAng - l.faceAng) * Math.min(1, i13 * 18), l.model.rotation.y = l.faceAng, l.shadow.scale.setScalar(1 - Math.min(0.6, l.y * 0.2)), l.shadow.material.opacity = 1 - Math.min(0.6, l.y * 0.2);
    let n = Math.abs(e.x - t.x), s = (e.x + t.x) / 2, r = $s(9.2 + n * 0.55, 9.6, 16);
    k.camX += (s - k.camX) * Math.min(1, i13 * 5), k.camD += (r - k.camD) * Math.min(1, i13 * 3), k.shake = Math.max(0, k.shake - i13 * 1.6);
    let a = (Math.random() - 0.5) * k.shake * 0.6, o = (Math.random() - 0.5) * k.shake * 0.5;
    Gn.position.set(k.camX * 0.95 + a, 2 + o, k.camD), Gn.lookAt(k.camX * 0.95, 1.3 + (k.camD - 10) * 0.04, 0), Gn.rotation.z = (Math.random() - 0.5) * k.shake * 0.02, js.position.x = k.camX * 0.8;
  } else Gn.position.set(0, 1.9, 11), Gn.lookAt(0, 1.4, 0), js.position.x = 0;
  ss.render(Vn, Gn);
}
function Rf() {
  requestAnimationFrame(Rf);
  let i13 = ov.getDelta(), e = Math.min(i13, 0.05);
  if (!k.paused && k.p && i13 < 0.5 && (k.fpsA = (k.fpsA || 0) + i13, k.fpsN = (k.fpsN || 0) + 1, k.fpsN >= 90)) {
    let n = k.fpsA / k.fpsN;
    k.fpsA = k.fpsN = 0, n > 1 / 38 && ss.getPixelRatio() > GFX.floor + 0.02 && (ss.setPixelRatio(Math.max(GFX.floor, ss.getPixelRatio() * 0.85)), Ah());
  }
  if (k.paused) {
    gf(e);
    return;
  }
  k.hitstop > 0 && (k.hitstop -= e, e = 0);
  let t = e * k.tscale;
  if (k.p && t > 0) {
    for (yh += t; yh >= 1 / 60; ) {
      if (NET.on) {
        if (!NET.step(Ef)) {
          yh = Math.min(yh, 0.1);
          break;
        }
      } else Ef(1 / 60);
      animPre(k.p), animPre(k.e), k.p.mixer.update(1 / 60), k.e.mixer.update(1 / 60), animPost(k.p, 1 / 60), animPost(k.e, 1 / 60), yh -= 1 / 60;
    }
    lv();
  }
  k.p && k.e && (k.p.model.updateMatrixWorld(true), k.p.updateTrail(k.p.state === "atk" && k.state !== "menu"), k.e.updateTrail(k.e.state === "atk")), gf(e);
}
var cv = ["s-title", "s-fighters", "s-upg", "s-ladder", "s-pause", "s-result", "s-online"];
function Cn(i13) {
  cv.forEach((e) => Ie(e).classList.toggle("on", e === i13)), Ie("hud").style.display = i13 === null || i13 === "s-pause" ? "block" : "none", Ie("coins").style.display = i13 === "s-title" || i13 === "s-upg" || i13 === "s-ladder" || i13 === "s-fighters" ? "block" : "none", Cf();
}
function Cf() {
  Ie("coins").textContent = "\u25CF " + Je.coins, Ie("ucoins").textContent = "COINS: " + Je.coins;
}
function If() {
  if (k.state !== "menu") return;
  let i13 = _n[Math.floor(Math.random() * 4)];
  wh(wi[Je.hero] ? Je.hero : "Knight", i13, Math.floor(Math.random() * Sh.length)).then(() => {
    (k.state === "menu" || k.state === "intro") && (k.state = "showcase", k.p.x = -3.4, k.e.x = 3.4, Ie("banner").classList.remove("on"), Cn("s-title"));
  }).catch(() => {
  });
}
function Pf() {
  NET.leave && NET.leave(), xn.stop(), Rh(), k.state = "menu", Cn("s-title"), Ie("hud").style.display = "none", If();
}
function ll(i13) {
  return '<em><i style="width:' + Math.round(i13 * 100) + '%"></i></em>';
}
function Lf() {
  let i13 = Ie("fcards");
  i13.innerHTML = "";
  for (let e in wi) {
    let t = wi[e], n = document.createElement("div");
    n.className = "card" + ((wi[Je.hero] ? Je.hero : "Knight") === e ? " sel" : ""), n.innerHTML = "<h4>" + t.label + '</h4><div style="opacity:.8;margin-bottom:6px">' + t.blurb + '</div><div class="stat"><span>POWER</span>' + ll(t.stats[0]) + '</div><div class="stat"><span>SPEED</span>' + ll(t.stats[1]) + '</div><div class="stat"><span>AGILITY</span>' + ll(t.stats[2]) + '</div><div class="stat"><span>MAGIC</span>' + ll(t.stats[3]) + '</div><div style="margin-top:6px;color:#c9a0ff;font-weight:800">SPECIAL: ' + t.sp + "</div>", n.onclick = () => {
      Je.hero = e, fl(), Lf();
    }, i13.appendChild(n);
  }
}
var hv = [{ k: "hp", n: "VITALITY", d: "+8% health", max: 10 }, { k: "dmg", n: "STRENGTH", d: "+6% damage", max: 10 }, { k: "eng", n: "FOCUS", d: "+8% special energy gain", max: 10 }];
function Nf() {
  let i13 = Ie("ucards");
  i13.innerHTML = "", Cf();
  for (let e of hv) {
    let t = Je.upg[e.k], n = Math.round(60 * Math.pow(1.55, t)), s = document.createElement("div");
    s.className = "card", s.innerHTML = "<h4>" + e.n + "</h4><div>" + e.d + '</div><div style="margin:6px 0;color:#ffd257;font-weight:800">LEVEL ' + t + " / " + e.max + "</div>";
    let r = document.createElement("button");
    r.className = "btn sm", r.style.minWidth = "0", r.textContent = t >= e.max ? "MAX" : "BUY \u25CF " + n, r.onclick = () => {
      t < e.max && Je.coins >= n && (Je.coins -= n, Je.upg[e.k]++, fl(), Nf());
    }, s.appendChild(r), i13.appendChild(s);
  }
}
function uv() {
  let i13 = Ie("lad");
  i13.innerHTML = "", _n.forEach((n, s) => {
    let r = document.createElement("b");
    r.textContent = s + 1 + (n.boss ? "\u2605" : ""), r.className = s < Je.ladder ? "done" : s === Je.ladder ? "cur" : "", i13.appendChild(r);
  });
  let e = Math.min(Je.ladder, _n.length - 1), t = _n[e];
  Ie("next").textContent = (Je.ladder >= _n.length ? "REMATCH: " : "NEXT: ") + t.name, Ie("nextsub").textContent = t.boss ? "BOSS DUEL \xB7 best of 3" : "Best of 3 rounds";
}
function Ch() {
  return __async(this, null, function* () {
    let i13 = Math.min(Je.ladder, _n.length - 1);
    Cn(null), Ie("load").style.display = "flex", Ie("ltxt").textContent = "Preparing duel\u2026", Ie("lbar").style.width = "60%";
    try {
      yield wh(wi[Je.hero] ? Je.hero : "Knight", _n[i13], _n[i13].bg);
    } catch (e) {
      console.error(e), Ie("ltxt").textContent = "Load failed: " + e.message;
      return;
    }
    Ie("load").style.display = "none", Ie("hud").style.display = "block", xn.music(k.stageI);
  });
}
function Df(i13) {
  if (NET.on) {
    NET.over(i13);
    return;
  }
  let e = k.eDef, t = 0, n = "", s = Math.min(Je.ladder, _n.length - 1);
  if (i13) {
    t = 40 + 18 * s + (e.boss ? 60 : 0);
    let r = k.perfect;
    r && (t += 40), Je.coins += t, Je.wins++, Je.ladder < _n.length && Je.ladder++, Je.best = Math.max(Je.best, Je.ladder), n = "+" + t + " coins" + (r ? " (flawless bonus!)" : ""), Je.ladder >= _n.length && (n += "<br>You conquered the ladder! Keep farming rematches.");
  } else t = 12, Je.coins += t, n = "+" + t + " coins for trying<br>Tip: block, parry and use specials.";
  fl(), setTimeout(() => {
    hl(i13 ? "VICTORY" : "DEFEATED", 1.6);
  }, 100), setTimeout(() => {
    Ie("rtitle").textContent = i13 ? "VICTORY" : "DEFEATED", Ie("rinfo").innerHTML = n + "<br>Coins: " + Je.coins, Ie("hud").style.display = "none", Cn("s-result"), Ie("b-next").textContent = i13 ? "NEXT DUEL" : "REMATCH", Ie("hud").style.display = "none";
  }, 1800);
}
Ie("b-fight").onclick = () => {
  uv(), Cn("s-ladder");
};
Ie("b-fighters").onclick = () => {
  Lf(), Cn("s-fighters");
};
Ie("b-upg").onclick = () => {
  Nf(), Cn("s-upg");
};
document.querySelectorAll("[data-back]").forEach((i13) => i13.onclick = () => Cn("s-title"));
Ie("b-go").onclick = Ch;
Ie("b-next").onclick = () => {
  Rh(), Ch();
};
Ie("b-menu").onclick = Pf;
Ie("pause").onclick = () => {
  k.paused = true, Cn("s-pause"), Ie("hud").style.display = "block";
};
Ie("b-resume").onclick = () => {
  k.paused = false, Cn(null), Ie("hud").style.display = "block";
};
Ie("b-quit").onclick = () => {
  k.paused = false, Pf();
};
function dv() {
  return __async(this, null, function* () {
    Ie("ltxt").textContent = "Loading art\u2026";
    let i13 = 4, e = 0, t = () => {
      e++, Ie("lbar").style.width = e / i13 * 100 + "%";
    };
    yield Promise.all([Qr("assets/models/Knight.glb").then(t), vf(0).then(t)]), fetch("assets/audio/list.json").then((n) => n.json()).then((n) => {
      let s = {};
      for (let r in n) s[r] = "assets/audio/" + n[r];
      xn.init(s);
    }).catch(() => {
    }).then(() => {
      t(), t();
    }), Ie("load").style.display = "none", Cn("s-title"), Rf(), If();
  });
}
dv().catch((i13) => {
  Ie("ltxt").textContent = "Error: " + i13.message, console.error(i13);
});
Hx && (window.dbg = { G: k, save: Je, startFight: wh, ROSTER: wi, ENEMIES: _n, keys: Ri, press: Rn, stepGame: Ef, camera: Gn, scene: Vn, Fighter: ta, launch: Ch, endRound: wf, fightOver: Df });
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
;
(function() {
  var PFX = "dskb-", ICE = [{ urls: "stun:stun.l.google.com:19302" }, { urls: "stun:stun1.l.google.com:19302" }, { urls: "stun:global.stun.twilio.com:3478" }, { urls: ["turn:openrelay.metered.ca:80", "turn:openrelay.metered.ca:443", "turn:openrelay.metered.ca:443?transport=tcp"], username: "openrelayproject", credential: "openrelayproject" }];
  var $ = function(i13) {
    return document.getElementById(i13);
  };
  function msg(t) {
    var e = $("onmsg");
    if (e) e.textContent = t;
  }
  function rng(a) {
    return function() {
      a |= 0;
      a = a + 1831565813 | 0;
      var t = Math.imul(a ^ a >>> 15, 1 | a);
      t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t;
      return ((t ^ t >>> 14) >>> 0) / 4294967296;
    };
  }
  var E = { mx: 0, jump: 0, block: 0, punch: 0, kick: 0, slash: 0, special: 0, dodge: 0 };
  function reset() {
    NET.on = 0;
    NET.go = 0;
    NET.tick = 0;
    NET.hin = {};
    NET.gin = {};
    NET.D = 6;
    NET.me = 0;
    NET.ld = 0;
    NET.lo = 0;
    NET.sums = {};
    NET.rtt = [];
    NET.pg = 0;
    NET.ia = E;
    NET.ib = E;
  }
  reset();
  function closeAll() {
    try {
      NET.conn && NET.conn.close();
    } catch (e) {
    }
    try {
      NET.peer && NET.peer.destroy();
    } catch (e) {
    }
    NET.conn = NET.peer = null;
  }
  NET.leave = function() {
    closeAll();
    reset();
    var p = $("pause");
    if (p) p.style.display = "";
    var b = $("b-next");
    if (b) b.style.display = "";
  };
  function mk(id2) {
    if (typeof Peer === "undefined") {
      msg("Online library failed to load.");
      return null;
    }
    return new Peer(id2, { config: { iceServers: ICE }, debug: 0 });
  }
  function defOf(key) {
    var h = wi[key] || wi.Knight;
    return Object.assign({}, h, { name: h.label, lvl: 5, bg: 0, hk: key });
  }
  function begin(hh2, gh2, seed, stage) {
    NET.on = 1;
    NET.go = 0;
    NET.tick = 0;
    NET.hin = {};
    NET.gin = {};
    NET.sums = {};
    NET.rng = rng(seed);
    for (var i13 = 0; i13 < NET.D; i13++) {
      NET.hin[i13] = E;
      NET.gin[i13] = E;
    }
    NET.sent = 0;
    NET.ld = 0;
    NET.lo = 0;
    msg("Loading fight\u2026");
    Cn(null);
    $("load").style.display = "flex";
    $("ltxt").textContent = "Loading online fight\u2026";
    $("lbar").style.width = "50%";
    var pb = $("pause");
    if (pb) pb.style.display = "none";
    wh(hh2, defOf(gh2), stage).then(function() {
      $("load").style.display = "none";
      Ie("nm1").textContent = (NET.me ? "P1 " : "P1 YOU ") + wi[hh2].label;
      Ie("nm2").textContent = (NET.me ? "P2 YOU " : "P2 ") + wi[gh2].label;
      NET.ld = 1;
      send({ t: "loaded" });
      chk();
    }).catch(function(e) {
      msg("Load failed");
      Pf();
    });
  }
  function chk() {
    if (NET.ld && NET.lo) {
      NET.go = 1;
    }
  }
  function send(o) {
    try {
      NET.conn && NET.conn.open && NET.conn.send(o);
    } catch (e) {
    }
  }
  function wire(c) {
    NET.conn = c;
    c.on("data", function(m) {
      if (!m) return;
      if (m.t === "i") {
        (NET.me ? NET.hin : NET.gin)[m.n] = { mx: m.v[0], jump: m.v[1], block: m.v[2], punch: m.v[3], kick: m.v[4], slash: m.v[5], special: m.v[6], dodge: m.v[7] };
      } else if (m.t === "ready" && !NET.me) {
        if (NET.pg || NET.on) return;
        NET.pg = 1;
        NET.gh = m.hero;
        ping(0);
      } else if (m.t === "ping") {
        send({ t: "pong", s: m.s });
      } else if (m.t === "pong" && !NET.me) {
        var r = Date.now() - m.s;
        NET.rtt.push(r);
        ping(NET.rtt.length);
      } else if (m.t === "start" && NET.me) {
        NET.D = m.D;
        begin(m.hh, m.gh, m.seed, m.stage);
      } else if (m.t === "loaded") {
        NET.lo = 1;
        chk();
      } else if (m.t === "sum") {
        var mine = NET.sums[m.n];
        if (mine !== void 0 && mine !== m.v && !NET.warned) {
          NET.warned = 1;
          hl("OUT OF SYNC", 2);
        }
      }
    });
    if (NET.me) {
      var rt = 0, rdy = function() {
        if (NET.on || rt++ > 40 || NET.conn !== c) return;
        send({ t: "ready", hero: wi[Je.hero] ? Je.hero : "Knight" });
        setTimeout(rdy, 1e3);
      };
      rdy();
    }
    c.on("close", function() {
      if (NET.on) {
        hl("OPPONENT LEFT", 2);
        setTimeout(function() {
          Pf();
        }, 1200);
      } else msg("Disconnected.");
    });
    c.on("error", function() {
      msg("Connection error.");
    });
  }
  function ping(n) {
    if (n < 4) {
      send({ t: "ping", s: Date.now() });
      return;
    }
    var a = NET.rtt.slice().sort(function(x, y) {
      return x - y;
    }), med = a[Math.floor(a.length / 2)] || 100;
    var D = Math.max(4, Math.min(16, Math.ceil(med / 2 / 16.7) + 3));
    NET.D = D;
    var seed = Math.random() * 4294967295 >>> 0, stage = Math.floor(Math.random() * Sh.length), hh2 = wi[Je.hero] ? Je.hero : "Knight", gh2 = wi[NET.gh] ? NET.gh : "Knight";
    send({ t: "start", D, hh: hh2, gh: gh2, seed, stage });
    begin(hh2, gh2, seed, stage);
  }
  NET.step = function(Ef2) {
    if (!NET.go) return false;
    var T = NET.tick, D = NET.D;
    while ((NET.sent || D) <= T + D) {
      var n = NET.sent || D, li2 = pf();
      var o = { mx: li2.mx, jump: li2.jump ? 1 : 0, block: li2.block ? 1 : 0, punch: li2.punch ? 1 : 0, kick: li2.kick ? 1 : 0, slash: li2.slash ? 1 : 0, special: li2.special ? 1 : 0, dodge: li2.dodge ? 1 : 0 };
      (NET.me ? NET.gin : NET.hin)[n] = o;
      send({ t: "i", n, v: [o.mx, o.jump, o.block, o.punch, o.kick, o.slash, o.special, o.dodge] });
      NET.sent = n + 1;
    }
    var a = NET.hin[T], b = NET.gin[T];
    if (!a || !b) return false;
    NET.ia = a;
    NET.ib = b;
    delete NET.hin[T];
    delete NET.gin[T];
    var r = Math.random;
    Math.random = NET.rng;
    try {
      Ef2(1 / 60);
    } finally {
      Math.random = r;
    }
    NET.tick = T + 1;
    if (NET.tick % 120 === 0 && k.p && k.e) {
      var v = Math.round((k.p.x + k.e.x) * 1e3) + k.p.hp * 7 + k.e.hp * 13;
      v = Math.round(v * 100) / 100;
      NET.sums[NET.tick] = v;
      send({ t: "sum", n: NET.tick, v });
    }
    return true;
  };
  NET.over = function(win) {
    var w = NET.me ? !win : win;
    setTimeout(function() {
      hl(w ? "VICTORY" : "DEFEATED", 1.6);
    }, 100);
    setTimeout(function() {
      Ie("rtitle").textContent = w ? "VICTORY" : "DEFEATED";
      Ie("rinfo").innerHTML = "Online match (" + k.pw + " - " + k.ew + ")";
      Ie("hud").style.display = "none";
      Cn("s-result");
      var b = $("b-next");
      if (b) b.style.display = "none";
      Ie("hud").style.display = "none";
    }, 1800);
  };
  NET.sent = 0;
  var RELAYCFG = "https://raw.githubusercontent.com/iLondBlocks-t/duskblade/main/relay.txt";
  function getRelay() {
    return fetch(RELAYCFG + "?t=" + Date.now(), { cache: "no-store" }).then(function(r) {
      return r.ok ? r.text() : "";
    }).then(function(t) {
      t = (t || "").trim();
      return /^wss?:\/\//.test(t) ? t : "";
    }).catch(function() {
      return "";
    });
  }
  function wsConn(url, room, role) {
    var ws2 = new WebSocket(url.replace(/\/$/, "") + "/?room=" + room + "&role=" + role), h = {}, c = {
      open: false,
      on: function(e, f) {
        h[e] = f;
        return c;
      },
      send: function(o) {
        try {
          ws2.send(JSON.stringify(o));
        } catch (e) {
        }
      },
      close: function() {
        try {
          ws2.close();
        } catch (e) {
        }
      },
      ws: ws2
    };
    ws2.onmessage = function(ev2) {
      var m;
      try {
        m = JSON.parse(ev2.data);
      } catch (e) {
        return;
      }
      if (m && m.t && m.t[0] === "_") {
        h.ctl && h.ctl(m);
        return;
      }
      h.data && h.data(m);
    };
    ws2.onclose = function() {
      c.open = false;
      h.close && h.close();
    };
    ws2.onerror = function() {
      h.error && h.error();
    };
    ws2.onopen = function() {
      c.open = true;
      h.open && h.open();
    };
    return c;
  }
  function hostP2P(code) {
    msg("Creating room\u2026");
    var p = mk(PFX + code);
    if (!p) return;
    NET.peer = p;
    p.on("open", function() {
      $("oncode").textContent = code;
      msg("Room ready. Send this code to your friend and wait.");
    });
    p.on("connection", function(c) {
      if (NET.conn) {
        c.close();
        return;
      }
      c.on("open", function() {
        msg("Friend joined. Starting\u2026");
      });
      wire(c);
    });
    p.on("error", function(e) {
      msg("Room error (" + (e && e.type || "?") + "). Try again.");
    });
  }
  function host() {
    closeAll();
    reset();
    NET.me = 0;
    NET.sent = 0;
    var code = "", c = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
    for (var i13 = 0; i13 < 5; i13++) code += c[Math.floor(Math.random() * c.length)];
    msg("Creating room\u2026");
    getRelay().then(function(url) {
      if (!url) {
        hostP2P(code);
        return;
      }
      var rc2 = wsConn(url, code, "host"), ok = 0;
      NET.conn = rc2;
      var to2 = setTimeout(function() {
        if (!ok) {
          try {
            rc2.close();
          } catch (e) {
          }
          NET.conn = null;
          hostP2P(code);
        }
      }, 6e3);
      rc2.on("ctl", function(m) {
        if (m.t === "_ready") {
          ok = 1;
          clearTimeout(to2);
          $("oncode").textContent = code;
          msg("Room ready. Send this code to your friend and wait.");
        } else if (m.t === "_joined") {
          msg("Friend joined. Starting\u2026");
          wire(rc2);
        } else if (m.t === "_err") {
          ok = 1;
          clearTimeout(to2);
          msg("Room code taken. Try again.");
        }
      });
      rc2.on("close", function() {
        if (!ok) {
          clearTimeout(to2);
          NET.conn = null;
          hostP2P(code);
        } else if (!NET.on) msg("Disconnected.");
      });
      rc2.on("error", function() {
      });
    });
  }
  function joinP2P(code) {
    var p = mk();
    if (!p) return;
    NET.peer = p;
    p.on("open", function() {
      var c = p.connect(PFX + code, { reliable: true });
      var to2 = setTimeout(function() {
        if (!NET.on) msg("Could not connect. Check the code, or try another network.");
      }, 15e3);
      c.on("open", function() {
        clearTimeout(to2);
        wire(c);
        msg("Connected. Waiting for host\u2026");
      });
    });
    p.on("error", function(e) {
      msg(e && e.type === "peer-unavailable" ? "No room with that code." : "Connection error (" + (e && e.type || "?") + ").");
    });
  }
  function join() {
    var code = ($("onin").value || "").trim().toUpperCase();
    if (code.length < 4) {
      msg("Type the room code first.");
      return;
    }
    closeAll();
    reset();
    NET.me = 1;
    NET.sent = 0;
    msg("Connecting\u2026");
    getRelay().then(function(url) {
      if (!url) {
        joinP2P(code);
        return;
      }
      var rc2 = wsConn(url, code, "guest"), ok = 0;
      NET.conn = rc2;
      var to2 = setTimeout(function() {
        if (!ok) {
          try {
            rc2.close();
          } catch (e) {
          }
          NET.conn = null;
          joinP2P(code);
        }
      }, 6e3);
      rc2.on("ctl", function(m) {
        if (m.t === "_joined") {
          ok = 1;
          clearTimeout(to2);
          wire(rc2);
          msg("Connected. Waiting for host\u2026");
        } else if (m.t === "_err") {
          ok = 1;
          clearTimeout(to2);
          try {
            rc2.close();
          } catch (e) {
          }
          NET.conn = null;
          if (m.e === "nohost") joinP2P(code);
          else msg("No room with that code.");
        }
      });
      rc2.on("close", function() {
        if (!ok) {
          clearTimeout(to2);
          NET.conn = null;
          joinP2P(code);
        }
      });
      rc2.on("error", function() {
      });
    });
  }
  var bo2 = $("b-online");
  if (bo2) bo2.onclick = function() {
    closeAll();
    reset();
    $("oncode").textContent = "";
    msg("Pick your fighter in FIGHTERS first, then host or join.");
    Cn("s-online");
  };
  var bh2 = $("b-host");
  if (bh2) bh2.onclick = host;
  var bj = $("b-join");
  if (bj) bj.onclick = join;
  var bb = $("b-onback");
  if (bb) bb.onclick = function() {
    closeAll();
    reset();
    Cn("s-title");
  };
})();
window.NET = NET;
window.__Ri = Ri;
window.__Rn = Rn;
;
(function() {
  var BASE = window.__BASE || 7, CUR = Math.max(window.__CUR || BASE, 12), CFG = "https://raw.githubusercontent.com/iLondBlocks-t/duskblade/main/update/";
  function idb() {
    return new Promise(function(res, rej) {
      var r = indexedDB.open("dusk", 1);
      r.onupgradeneeded = function() {
        r.result.createObjectStore("c");
      };
      r.onsuccess = function() {
        res(r.result);
      };
      r.onerror = function() {
        rej();
      };
    });
  }
  function put(k2, v) {
    return idb().then(function(d) {
      return new Promise(function(res, rej) {
        var t = d.transaction("c", "readwrite");
        t.objectStore("c").put(v, k2);
        t.oncomplete = res;
        t.onerror = rej;
      });
    });
  }
  var b = document.createElement("div");
  b.style.cssText = "position:fixed;left:8px;bottom:8px;z-index:50;background:rgba(0,0,0,.6);color:#fff;font:600 12px sans-serif;padding:6px 10px;border:1px solid #fff5;border-radius:8px;display:none;cursor:pointer;user-select:none";
  b.textContent = "\u27F3 UPDATE (v" + CUR + ")";
  document.body.appendChild(b);
  var ab = document.createElement("div");
  ab.style.cssText = "position:fixed;left:50%;top:10px;transform:translateX(-50%);z-index:9999;background:rgba(0,0,0,.8);color:#fff;font:700 14px sans-serif;padding:8px 16px;border:1px solid #ffb84d;border-radius:10px;display:none;pointer-events:none";
  document.body.appendChild(ab);
  function title() {
    var t = document.getElementById("s-title");
    return t && getComputedStyle(t).display !== "none" && !(window.NET && NET.on);
  }
  setInterval(function() {
    b.style.display = title() && (pending || busy) ? "block" : "none";
  }, 400);
  var busy = 0, pending = 0;
  function chk(manual) {
    if (busy) return;
    busy = 1;
    var auto = !manual;
    if (!auto) b.textContent = "Checking\u2026";
    fetch(CFG + "version.json?t=" + Date.now(), { cache: "no-store" }).then(function(r) {
      if (!r.ok) throw 0;
      return r.json();
    }).then(function(j) {
      if (!j || !(j.v > CUR)) {
        pending = 0;
        if (auto) { busy = 0; return; }
        b.textContent = "\u2713 Up to date (v" + CUR + ")";
        busy = 0;
        setTimeout(function() {
          b.textContent = "\u27F3 UPDATE (v" + CUR + ")";
        }, 2500);
        return;
      }
      pending = 1;
      if (auto) {
        try {
          if (localStorage.getItem("dusk_auto_try") === String(j.v)) { busy = 0; return; }
          localStorage.setItem("dusk_auto_try", String(j.v));
        } catch (e) {}
        ab.textContent = "\u27F3 Updating to v" + j.v + "\u2026";
        ab.style.display = "block";
      }
      b.textContent = "Downloading v" + j.v + "\u2026";
      return fetch(CFG + "game.js?t=" + Date.now(), { cache: "no-store" }).then(function(r) {
        if (!r.ok) throw 0;
        return r.text();
      }).then(function(code) {
        if (code.length < 1e5) throw 0;
        return put("code", { v: j.v, code });
      }).then(function() {
        b.textContent = "Updated to v" + j.v + ". Restarting\u2026";
        if (auto) ab.textContent = "\u2713 Updated to v" + j.v + ". Restarting\u2026";
        setTimeout(function() {
          location.reload();
        }, 900);
      });
    }).catch(function() {
      busy = 0;
      if (auto) { ab.style.display = "none"; try { localStorage.removeItem("dusk_auto_try"); } catch (e) {} return; }
      b.textContent = "Update failed. Check your internet.";
      setTimeout(function() {
        b.textContent = "\u27F3 UPDATE (v" + CUR + ")";
      }, 3e3);
    });
  }
  b.onclick = function() {
    chk(1);
  };
  setTimeout(function() {
    if (!(window.NET && NET.on)) chk(0);
  }, 1200);
  setTimeout(function() {
    fetch(CFG + "version.json?t=" + Date.now(), { cache: "no-store" }).then(function(r) {
      return r.ok ? r.json() : null;
    }).then(function(j) {
      if (j && j.v > CUR) {
        pending = 1;
        b.textContent = "\u2B07 NEW UPDATE v" + j.v;
      }
    }).catch(function() {
    });
  }, 3e3);
})();

;
(function() {
  var h1 = document.querySelector("#s-title .logo");
  if (!h1) return;
  var st = document.createElement("style");
  st.textContent = "#s-title .sub{letter-spacing:.5em;text-indent:.5em;color:#ffc069;font-weight:800;text-shadow:0 0 14px rgba(255,140,60,.55);position:relative;padding:0 18px}#s-title .sub:before,#s-title .sub:after{content:\"\";position:absolute;top:50%;width:34px;height:1px;background:linear-gradient(90deg,transparent,rgba(255,160,80,.8))}#s-title .sub:before{left:-38px}#s-title .sub:after{right:-38px;transform:scaleX(-1)}";
  document.head.appendChild(st);
  var DPR = Math.min(window.devicePixelRatio || 1, 2);
  var cv2 = document.createElement("canvas");
  cv2.setAttribute("role", "img");
  cv2.setAttribute("aria-label", "DUSKBLADE");
  cv2.style.cssText = "display:block;margin:0 auto;max-width:94vw;height:auto";
  h1.textContent = "";
  h1.style.margin = "0";
  h1.appendChild(cv2);
  var cx = cv2.getContext("2d");
  var TEXT = "DUSKBLADE", SKEW = -0.11;
  var W = 10, H = 10, fs = 60, baseY = 0, adv = [];
  var embers = [];
  for (var i = 0; i < 18; i++) embers.push({ x: Math.random(), y: Math.random(), r: .6 + Math.random() * 1.7, v: .0009 + Math.random() * .0022, p: Math.random() * 6.283, d: .4 + Math.random() * .6 });
  function size() {
    fs = Math.max(34, Math.min(window.innerHeight * 0.115, window.innerWidth * 0.092, 96));
    var ls = fs * 0.05;
    cx.font = "900 " + fs + "px system-ui, sans-serif";
    adv = [];
    var tw = 0;
    for (var i = 0; i < TEXT.length; i++) {
      var w = cx.measureText(TEXT[i]).width;
      adv.push(w);
      tw += w + (i ? ls : 0);
    }
    W = Math.ceil(tw + fs * 0.34 + Math.abs(SKEW) * fs * 1.6);
    H = Math.ceil(fs * 1.62);
    baseY = Math.ceil(fs * 1.08);
    cv2.width = Math.round(W * DPR);
    cv2.height = Math.round(H * DPR);
    cv2.style.width = W + "px";
  }
  function drawText(glow) {
    var ls = fs * 0.05;
    var x = (W - (adv.reduce(function(a, b2) { return a + b2; }, 0) + ls * (TEXT.length - 1))) / 2;
    cx.save();
    cx.transform(1, 0, SKEW, 1, 0, 0);
    cx.translate(-SKEW * baseY, 0);
    cx.font = "900 " + fs + "px system-ui, sans-serif";
    cx.textBaseline = "alphabetic";
    var y0 = baseY - fs, grad = cx.createLinearGradient(0, y0, 0, baseY + fs * 0.12);
    grad.addColorStop(0, "#f4f6ff");
    grad.addColorStop(0.38, "#dfe4fa");
    grad.addColorStop(0.55, "#ffe6b8");
    grad.addColorStop(0.78, "#ffab4d");
    grad.addColorStop(1, "#e2541a");
    for (var i = 0; i < TEXT.length; i++) {
      var ch = TEXT[i], cw = adv[i];
      if (glow) {
        cx.save();
        cx.shadowColor = "rgba(255,110,40,.85)";
        cx.shadowBlur = fs * 0.34;
        cx.lineWidth = fs * 0.075;
        cx.lineJoin = "round";
        cx.strokeStyle = "#180a06";
        cx.strokeText(ch, x, baseY);
        cx.restore();
      } else {
        cx.lineWidth = fs * 0.075;
        cx.lineJoin = "round";
        cx.strokeStyle = "#180a06";
        cx.strokeText(ch, x, baseY);
        cx.fillStyle = grad;
        cx.fillText(ch, x, baseY);
        cx.save();
        cx.beginPath();
        cx.rect(x - cw * .1, y0 - fs * .05, cw * 1.2, fs * 0.52);
        cx.clip();
        cx.fillStyle = "rgba(255,255,255,.34)";
        cx.fillText(ch, x, baseY);
        cx.restore();
      }
      x += cw + ls;
    }
    cx.restore();
  }
  function blade(t) {
    var y = baseY + fs * 0.16, x0 = W * 0.04, x1 = W * 0.96, mx = W / 2;
    var th = fs * 0.075, shimmer = 0.75 + 0.25 * Math.sin(t / 300);
    cx.save();
    cx.shadowColor = "rgba(255,120,40,.9)";
    cx.shadowBlur = fs * 0.22 * shimmer;
    var g = cx.createLinearGradient(x0, 0, x1, 0);
    g.addColorStop(0, "rgba(255,90,20,0)");
    g.addColorStop(0.18, "#ff7a22");
    g.addColorStop(0.5, "#ffd88a");
    g.addColorStop(0.82, "#ff7a22");
    g.addColorStop(1, "rgba(255,90,20,0)");
    cx.fillStyle = g;
    cx.beginPath();
    cx.moveTo(x0, y);
    cx.lineTo(mx, y - th);
    cx.lineTo(x1, y);
    cx.lineTo(mx, y + th);
    cx.closePath();
    cx.fill();
    cx.shadowBlur = 0;
    cx.fillStyle = "rgba(255,255,255," + (0.5 * shimmer) + ")";
    cx.beginPath();
    cx.moveTo(x0 + (x1 - x0) * 0.12, y);
    cx.lineTo(mx, y - th * 0.34);
    cx.lineTo(x1 - (x1 - x0) * 0.12, y);
    cx.lineTo(mx, y + th * 0.34);
    cx.closePath();
    cx.fill();
    cx.restore();
  }
  function shine(t) {
    var period = 4200, ph = (t % period) / period;
    if (ph > 0.45) return;
    var sx = -W * 0.3 + ph / 0.45 * W * 1.6;
    cx.save();
    cx.beginPath();
    cx.rect(0, 0, W, H);
    cx.clip();
    cx.globalCompositeOperation = "lighter";
    var g = cx.createLinearGradient(sx - fs * 0.5, 0, sx + fs * 0.5, 0);
    g.addColorStop(0, "rgba(255,240,210,0)");
    g.addColorStop(0.5, "rgba(255,240,210,.20)");
    g.addColorStop(1, "rgba(255,240,210,0)");
    cx.fillStyle = g;
    cx.fillRect(sx - fs * 0.5, 0, fs, H);
    cx.restore();
  }
  function draw(t) {
    cx.setTransform(DPR, 0, 0, DPR, 0, 0);
    cx.clearRect(0, 0, W, H);
    for (var i = 0; i < embers.length; i++) {
      var e = embers[i];
      e.y -= e.v * 3;
      if (e.y < -0.05) { e.y = 1.05; e.x = Math.random(); }
      var a = 0.25 + 0.55 * Math.abs(Math.sin(t / 380 + e.p));
      cx.fillStyle = "rgba(255," + Math.round(120 + 80 * e.d) + ",40," + (a * e.d) + ")";
      cx.beginPath();
      cx.arc(e.x * W, e.y * H, e.r * (fs / 70), 0, 6.283);
      cx.fill();
    }
    drawText(true);
    blade(t);
    drawText(false);
    shine(t);
  }
  function loop(t) {
    var sc = document.getElementById("s-title");
    if (sc && sc.classList.contains("on")) draw(t || 0);
    requestAnimationFrame(loop);
  }
  size();
  window.addEventListener("resize", size);
  draw(0);
  requestAnimationFrame(loop);
})();
;
(function() {
  var $ = function(i) { return document.getElementById(i); };
  /* ---- new locations, appended after the existing ones so old stage indexes stay valid ---- */
  var NEW = [
    { n: "SUNSET RAMPART", img: "belfast_sunset_a", ground: "cobblestone_floor_04", tint: [1, 0.84, 0.74], gtint: [0.42, 0.32, 0.28], fog: 0x4a3028 },
    { n: "DUSK CANYON", img: "qwantani_dusk_2_a", ground: "dirt_floor", tint: [1, 0.8, 0.75], gtint: [0.4, 0.28, 0.22], fog: 0x4a2e30 },
    { n: "MOONLIT CLOISTER", img: "rogland_moonlit_night_b", ground: "cobblestone_floor_04", tint: [0.6, 0.72, 1], gtint: [0.22, 0.26, 0.38], fog: 0x142038 },
    { n: "FROSTWOOD", img: "dark_autumn_forest_a", ground: "rocky_terrain_02", tint: [0.62, 0.78, 1.05], gtint: [0.42, 0.5, 0.6], fog: 0x384c68 },
    { n: "MIRE GATE", img: "belfast_hd", ground: "brown_mud_leaves_01", tint: [0.7, 1, 0.78], gtint: [0.2, 0.3, 0.2], fog: 0x1c3a26 },
    { n: "EMBER WASTES", img: "sundowner_hd", ground: "rocky_terrain_02", tint: [1.2, 0.62, 0.42], gtint: [0.46, 0.2, 0.12], fog: 0x5a1c0e },
    { n: "GILDED HALL", img: "shanghai_bund_a", ground: "cobblestone_floor_04", tint: [1.15, 0.95, 0.6], gtint: [0.45, 0.36, 0.18], fog: 0x4a3a1a },
    { n: "SUNKEN TEMPLE", img: "qwantani_hd", ground: "rocky_terrain_02", tint: [0.6, 0.95, 1], gtint: [0.2, 0.36, 0.4], fog: 0x143c44 },
    { n: "VOID SANCTUM", img: "rogland_moonlit_night_a", ground: "cobblestone_floor_04", tint: [0.85, 0.5, 1], gtint: [0.3, 0.18, 0.4], fog: 0x24103a },
    { n: "STORM BASTION", img: "sundowner_overlook_a", ground: "rocky_terrain_02", tint: [0.66, 0.7, 0.82], gtint: [0.3, 0.32, 0.38], fog: 0x2c3240 },
    { n: "BLOOD KEEP", img: "belfast_sunset_a", ground: "dirt_floor", tint: [1, 0.5, 0.46], gtint: [0.4, 0.16, 0.14], fog: 0x4a1414 },
    { n: "THE DUSK THRONE", img: "rogland_moonlit_night_b", ground: "cobblestone_floor_04", tint: [0.9, 0.55, 1], gtint: [0.26, 0.14, 0.34], fog: 0x1c0c2c }
  ];
  var NAMES = ["ASHEN GATE", "CLIFFSIDE RUINS", "VIOLET MARSH", "MOONLIT PLATEAU", "NEON HARBOR", "CRIMSON DUNES", "AUTUMN WOOD"];
  var S0 = Sh.length;
  NEW.forEach(function(s) { NAMES.push(s.n); Sh.push({ img: s.img, ground: s.ground, tint: s.tint, gtint: s.gtint, fog: s.fog }); });
  var IMGS = {};
  Sh.forEach(function(s, i) { IMGS[i] = s.img; });
  var ST = function(n) { return S0 + n; };
  /* ---- campaign data ---- */
  function en(name, model, kit, o) {
    var d = { name: name, model: model, kit: kit };
    for (var k2 in o) d[k2] = o[k2];
    return d;
  }
  var SEASONS = [
    {
      id: 1, name: "THE FALLEN ROAD", acc: "#ffb347", thumb: "rogland_moonlit_night_a", tag: "Every duelist starts on the road.",
      duels: [
        { st: ST(0), mus: 0, en: en("GRAVE MINION", "Skeleton_Minion", "sword1", { weapon: "Skeleton_Blade", lvl: 0, hp: 70, dmg: 0.6, spd: 0.85 }) },
        { st: 0, mus: 1, en: en("BONE RUNNER", "Skeleton_Rogue", "dual", { weapon: "Skeleton_Blade", lvl: 1, hp: 85, dmg: 0.7, spd: 1 }) },
        { st: ST(1), mus: 2, en: en("HOODED THIEF", "Rogue_Hooded", "dual", { show: ["Knife", "Knife_Offhand"], lvl: 2, hp: 95, dmg: 0.8, spd: 1.05 }) },
        { st: 2, mus: 3, en: en("ASH WITCH", "Mage", "staff", { show: ["2H_Staff"], lvl: 3, hp: 105, dmg: 0.95, spd: 1 }) },
        { st: 1, mus: 4, en: en("GRAVE KNIGHT", "Knight", "sword2", { show: ["2H_Sword"], lvl: 4, hp: 135, dmg: 1.05, spd: 1 }) },
        { st: 3, mus: 5, en: en("THE WARDEN", "Skeleton_Warrior", "sword1", { weapon: "Skeleton_Blade", shield: "Skeleton_Shield_Small_A", lvl: 5, hp: 190, dmg: 1.1, spd: 0.98, boss: 1, scale: 1.15 }) }
      ]
    },
    { id: 2, name: "THE FROZEN CROWN", acc: "#7fd6ff", thumb: "dark_autumn_forest_a", tag: "Coming soon.", locked: true, duels: [] },
    {
      id: 3, name: "THE EMBER WASTES", acc: "#ff6a3d", thumb: "sundowner_hd", req: 1, locked: true, lockText: "LOCKED", tag: "Ash, fire and old grudges.",
      duels: [
        { st: ST(10), mus: 1, en: en("RUST BANDIT", "Rogue_Hooded", "dual", { show: ["Knife", "Knife_Offhand"], lvl: 5, hp: 115, dmg: 1, spd: 1.12 }) },
        { st: ST(5), mus: 2, en: en("CINDER MAGE", "Skeleton_Mage", "staff", { weapon: "Skeleton_Staff", lvl: 6, hp: 120, dmg: 1.1, spd: 1.05 }) },
        { st: ST(9), mus: 3, en: en("IRON BULWARK", "Skeleton_Warrior", "sword1", { weapon: "Skeleton_Blade", shield: "Skeleton_Shield_Large_A", lvl: 6, hp: 175, dmg: 1.05, spd: 0.97 }) },
        { st: ST(2), mus: 4, en: en("TWIN FANG", "Barbarian", "dual", { show: ["1H_Axe", "1H_Axe_Offhand"], lvl: 7, hp: 145, dmg: 1.12, spd: 1.15 }) },
        { st: 4, mus: 0, en: en("WRAITH BLADE", "Rogue", "dual", { show: ["Knife", "Knife_Offhand"], lvl: 8, hp: 155, dmg: 1.15, spd: 1.25 }) },
        { st: ST(8), mus: 5, en: en("THE CINDER KING", "Barbarian", "sword2", { show: ["2H_Axe"], lvl: 8, hp: 290, dmg: 1.3, spd: 1, boss: 1, scale: 1.22 }) }
      ]
    },
    {
      id: 4, name: "THE DUSK THRONE", acc: "#c58bff", thumb: "rogland_moonlit_night_b", req: 3, locked: true, lockText: "LOCKED", tag: "The last climb.",
      duels: [
        { st: ST(6), mus: 2, en: en("VOID KNIGHT", "Knight", "sword2", { show: ["2H_Sword"], lvl: 7, hp: 165, dmg: 1.15, spd: 1.02 }) },
        { st: ST(7), mus: 3, en: en("TIDE WITCH", "Mage", "staff", { show: ["2H_Staff"], lvl: 8, hp: 140, dmg: 1.2, spd: 1.05 }) },
        { st: ST(4), mus: 4, en: en("MIRE REAVER", "Skeleton_Warrior", "sword1", { weapon: "Skeleton_Axe", shield: "Skeleton_Shield_Small_B", lvl: 8, hp: 210, dmg: 1.2, spd: 1 }) },
        { st: ST(3), mus: 1, en: en("FROST ASSASSIN", "Rogue_Hooded", "dual", { show: ["Knife", "Knife_Offhand"], lvl: 9, hp: 165, dmg: 1.22, spd: 1.3 }) },
        { st: 6, mus: 0, en: en("DUSK PALADIN", "Knight", "sword1", { show: ["1H_Sword", "Spike_Shield"], lvl: 9, hp: 240, dmg: 1.25, spd: 1.05 }) },
        { st: ST(11), mus: 5, en: en("THE DUSK TYRANT", "Skeleton_Warrior", "sword1", { weapon: "Skeleton_Axe", shield: "Skeleton_Shield_Large_A", lvl: 10, hp: 360, dmg: 1.4, spd: 1.06, boss: 1, scale: 1.26 }) }
      ]
    }
  ];
  var CAMP = { s: null, sel: 0, active: 0, duel: 0, next: 0, screen: null };
  window.__camp = { SEASONS: SEASONS, CAMP: CAMP, NAMES: NAMES };
  if (!Je.camp) Je.camp = {};
  function P(id) { return Je.camp[id] | 0; }
  function sById(id) { for (var i = 0; i < SEASONS.length; i++) if (SEASONS[i].id === id) return SEASONS[i]; }
  function status(s) {
    if (s.locked) return "soon";
    if (s.req && P(s.req) < sById(s.req).duels.length) return "lock";
    return P(s.id) >= s.duels.length ? "done" : "open";
  }
  /* ---- styles + screens ---- */
  var css = document.createElement("style");
  css.textContent = [
    "#s-camp,#s-season{gap:10px}",
    ".ctitle{font:900 clamp(20px,5.2vh,34px) system-ui;letter-spacing:6px;margin:0;background:linear-gradient(#fff,#ffd9a0);-webkit-background-clip:text;background-clip:text;-webkit-text-fill-color:transparent}",
    ".csub{font:700 clamp(10px,2.2vh,13px) system-ui;letter-spacing:4px;color:#aab2e8;margin-top:-4px}",
    "#seasons{gap:clamp(8px,1.6vw,16px);flex-wrap:nowrap}",
    ".sc{position:relative;width:clamp(120px,21vw,190px);height:clamp(150px,52vh,250px);border-radius:16px;border:2px solid var(--a);box-shadow:0 0 22px color-mix(in srgb,var(--a) 45%,transparent),inset 0 0 40px rgba(0,0,0,.5);background-size:cover;background-position:center;display:flex;flex-direction:column;justify-content:flex-end;align-items:center;padding:10px 8px 12px;gap:6px;text-align:center;overflow:hidden;cursor:pointer;box-sizing:border-box}",
    ".sc:active{transform:scale(.97)}",
    ".sc small{font:800 clamp(10px,2.2vh,13px) system-ui;letter-spacing:4px;color:var(--a)}",
    ".sc h3{margin:0;font:900 clamp(13px,3.4vh,20px)/1.1 system-ui;letter-spacing:2px;text-shadow:0 2px 6px #000}",
    ".sc .pp{display:flex;gap:4px;align-items:center}.sc .pp i{width:9px;height:9px;border-radius:50%;border:1.5px solid #fff9;display:block}.sc .pp i.on{background:var(--a);border-color:var(--a)}.sc .pp i.bs{width:12px;height:12px;border-radius:2px;transform:rotate(45deg)}",
    ".sc .st{font:800 clamp(9px,2vh,12px) system-ui;letter-spacing:2px;opacity:.9;min-height:1.2em}",
    ".sc.soon,.sc.lock{filter:grayscale(.85) brightness(.75);border-color:#666;box-shadow:none}",
    ".sc.soon{cursor:default}.sc.soon .st{color:#ffd257;opacity:1}",
    ".sc .lk{position:absolute;top:34%;left:50%;transform:translate(-50%,-50%);width:clamp(34px,9vh,54px);height:clamp(34px,9vh,54px);filter:drop-shadow(0 2px 6px #000)}",
    ".sc .tg{position:absolute;top:8px;right:8px;font:900 9px system-ui;letter-spacing:1px;padding:3px 6px;border-radius:6px;background:var(--a);color:#000}",
    "#smap{position:relative;display:flex;gap:clamp(6px,1.4vw,14px);align-items:center;justify-content:center;flex-wrap:nowrap;max-width:98vw;padding:6px 0}",
    "#smap:before{content:'';position:absolute;left:4%;right:4%;top:50%;height:4px;margin-top:-2px;background:repeating-linear-gradient(90deg,rgba(255,255,255,.55) 0 10px,transparent 10px 18px);opacity:.5}",
    ".nd{position:relative;z-index:1;width:clamp(84px,12.6vw,118px);height:clamp(96px,32vh,150px);border-radius:14px;border:2px solid rgba(255,255,255,.45);background-size:cover;background-position:center;display:flex;flex-direction:column;justify-content:flex-end;align-items:center;gap:1px;padding:6px 4px;box-sizing:border-box;text-align:center;overflow:hidden;cursor:pointer}",
    ".nd b{position:absolute;top:6px;left:6px;width:22px;height:22px;border-radius:50%;background:#000a;border:2px solid #fff;font:900 12px/18px system-ui;text-align:center}",
    ".nd .nm{font:900 clamp(9px,2.2vh,12px)/1.1 system-ui;letter-spacing:1px;text-shadow:0 1px 4px #000}",
    ".nd .lc{font:700 clamp(7px,1.7vh,9px) system-ui;letter-spacing:1px;opacity:.8}",
    ".nd.done{border-color:#4fd18b}.nd.cur{border-color:#ffd257;box-shadow:0 0 22px rgba(255,210,87,.8);animation:ndp 1.4s ease-in-out infinite}.nd.lk{filter:grayscale(1) brightness(.5);cursor:default}",
    ".nd.sel{outline:3px solid #fff;outline-offset:2px}",
    ".nd.boss{width:clamp(100px,15vw,138px);height:clamp(112px,37vh,170px);border-color:#ff5a47}.nd.boss.lk{border-color:#733}.nd.boss b{background:#c4281d;border-color:#ffb4aa}",
    ".nd .bt{position:absolute;top:6px;right:6px;font:900 9px system-ui;letter-spacing:1px;padding:2px 5px;border-radius:5px;background:#c4281d;color:#fff}",
    ".nd .ck{position:absolute;top:6px;right:6px;width:22px;height:22px;border-radius:50%;background:#2e8b57;display:none}.nd.done .ck{display:block}.nd.done .bt{display:none}",
    ".nd .ck:after{content:'';position:absolute;left:7px;top:3px;width:5px;height:10px;border:solid #fff;border-width:0 3px 3px 0;transform:rotate(45deg)}",
    "@keyframes ndp{50%{box-shadow:0 0 34px rgba(255,210,87,1)}}",
    "#sinfo{font:800 clamp(12px,3vh,18px) system-ui;letter-spacing:3px;min-height:1.3em}#sinfo2{font:600 clamp(10px,2.2vh,13px) system-ui;letter-spacing:2px;color:#cfd4ff;margin-top:-6px}",
    "#csplash{position:fixed;left:0;right:0;top:15%;text-align:center;z-index:6;pointer-events:none;opacity:0;transform:scale(1.25);transition:opacity .35s,transform .35s}#csplash.on{opacity:1;transform:scale(1)}",
    "#csplash .a{font:800 clamp(11px,2.6vh,15px) system-ui;letter-spacing:6px;color:#ffd9a0;text-shadow:0 2px 8px #000}#csplash .b{font:900 clamp(24px,8vh,52px) system-ui;letter-spacing:6px;text-shadow:0 3px 16px #000,0 0 28px rgba(255,120,60,.7)}#csplash.boss .b{color:#ff5a47}#csplash .c{font:700 clamp(10px,2.4vh,14px) system-ui;letter-spacing:4px;opacity:.85;text-shadow:0 2px 6px #000}",
    "#b-map{display:none}"
  ].join("\n");
  document.head.appendChild(css);
  var LOCK = '<svg class="lk" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="5" y="11" width="14" height="10" rx="2" fill="#0008"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/></svg>';
  var wrap = document.createElement("div");
  wrap.innerHTML = '<div class="screen" id="s-camp"><h2 class="ctitle">STORY MODE</h2><div class="csub">CHOOSE YOUR SEASON</div><div class="row" id="seasons"></div><button class="btn sm" id="b-campback">BACK</button></div>' +
    '<div class="screen" id="s-season"><h2 class="ctitle" id="sname"></h2><div class="csub" id="stag"></div><div id="smap"></div><div id="sinfo"></div><div id="sinfo2"></div><div class="row" style="gap:12px"><button class="btn red" id="b-sgo">START DUEL</button><button class="btn sm" id="b-seaback">BACK</button></div></div>' +
    '<div id="csplash"><div class="a"></div><div class="b"></div><div class="c"></div></div>';
  while (wrap.firstChild) document.body.appendChild(wrap.firstChild);
  var mapBtn = document.createElement("button");
  mapBtn.className = "btn sm"; mapBtn.id = "b-map"; mapBtn.textContent = "SEASON MAP";
  var bm = $("b-menu");
  bm.parentNode.insertBefore(mapBtn, bm);
  if (typeof cv !== "undefined") { cv.push("s-camp"); cv.push("s-season"); }
  /* keep campaign screens on top of the title showcase + show coins */
  var _Cn = Cn;
  Cn = function(i) {
    if (i === "s-title" && CAMP.screen && k.state === "showcase") i = CAMP.screen;
    _Cn(i);
    if (i !== "s-result") $("b-map").style.display = "none";
    if (i === "s-camp" || i === "s-season") $("coins").style.display = "block";
  };
  function bg(img) { return "linear-gradient(180deg,rgba(5,6,14,.1),rgba(5,6,14,.88)),url(assets/bg/" + img + ".jpg)"; }
  function renderCamp() {
    var box = $("seasons"), h = "";
    SEASONS.forEach(function(s) {
      var st = status(s), n = s.duels ? s.duels.length : 6, p = s.duels ? P(s.id) : 0, pips = "";
      for (var i = 0; i < n; i++) pips += '<i class="' + (i < p ? "on " : "") + (i === n - 1 ? "bs" : "") + '"></i>';
      var line = st === "soon" ? (s.lockText || "COMING SOON") : st === "lock" ? "FINISH SEASON " + s.req : st === "done" ? "COMPLETE" : p + " / " + n + " DUELS";
      h += '<div class="sc ' + st + '" data-s="' + s.id + '" style="--a:' + s.acc + ';background-image:' + bg(s.thumb) + '">' +
        (st === "soon" || st === "lock" ? LOCK : "") + (st === "done" ? '<span class="tg">CLEARED</span>' : "") +
        "<small>SEASON " + s.id + "</small><h3>" + s.name + "</h3>" + (st === "soon" ? '<div class="pp"></div>' : '<div class="pp">' + pips + "</div>") + '<div class="st">' + line + "</div></div>";
    });
    box.innerHTML = h;
    Array.prototype.forEach.call(box.children, function(el) {
      el.onclick = function() {
        var s = sById(+el.getAttribute("data-s")), st = status(s);
        if (st === "soon" || st === "lock") {
          el.animate([{ transform: "translateX(-5px)" }, { transform: "translateX(5px)" }, { transform: "none" }], { duration: 220 });
          return;
        }
        openSeason(s);
      };
    });
  }
  function openCamp() { renderCamp(); CAMP.screen = "s-camp"; Cn("s-camp"); }
  function openSeason(s) {
    if (s) { CAMP.s = s; CAMP.sel = Math.min(P(s.id), s.duels.length - 1); }
    s = CAMP.s;
    var p = P(s.id), h = "";
    $("sname").textContent = "SEASON " + s.id + "  \u00B7  " + s.name;
    $("stag").textContent = s.tag.toUpperCase();
    s.duels.forEach(function(d, i) {
      var cls = i < p ? "done" : i === p ? "cur" : "lk";
      h += '<div class="nd ' + cls + (d.en.boss ? " boss" : "") + (i === CAMP.sel ? " sel" : "") + '" data-i="' + i + '" style="background-image:' + bg(IMGS[d.st]) + '"><b>' + (i + 1) + "</b>" +
        (d.en.boss ? '<span class="bt">BOSS</span>' : "") + '<span class="ck"></span><span class="nm">' + (i <= p ? d.en.name : "???") + '</span><span class="lc">' + NAMES[d.st] + "</span></div>";
    });
    $("smap").innerHTML = h;
    Array.prototype.forEach.call($("smap").children, function(el) {
      el.onclick = function() {
        var i = +el.getAttribute("data-i");
        if (i > P(CAMP.s.id)) return;
        CAMP.sel = i; openSeason();
      };
    });
    var d = s.duels[CAMP.sel], done = CAMP.sel < p;
    $("sinfo").textContent = (d.en.boss ? "BOSS: " : "DUEL " + (CAMP.sel + 1) + ": ") + d.en.name;
    $("sinfo2").textContent = NAMES[d.st] + "  \u00B7  " + (d.en.boss ? "BOSS DUEL" : "BEST OF 3") + (done ? "  \u00B7  REPLAY" : "");
    $("b-sgo").textContent = done ? "REPLAY DUEL" : d.en.boss ? "FACE THE BOSS" : "START DUEL";
    CAMP.screen = "s-season"; Cn("s-season");
  }
  function splash(s, d, i) {
    var el = $("csplash"), b = d.en.boss;
    el.className = b ? "boss" : "";
    el.children[0].textContent = b ? "SEASON " + s.id + "  \u00B7  FINAL DUEL" : "SEASON " + s.id + "  \u00B7  DUEL " + (i + 1) + " / " + (s.duels.length - 1);
    el.children[1].textContent = b ? "BOSS: " + d.en.name : d.en.name;
    el.children[2].textContent = NAMES[d.st];
    void el.offsetWidth; el.className += " on";
    clearTimeout(splash.t); splash.t = setTimeout(function() { el.classList.remove("on"); }, 2300);
  }
  function startDuel() {
    var s = CAMP.s, i = CAMP.sel, d = s.duels[i], def = {};
    for (var q in d.en) def[q] = d.en[q];
    def.bg = d.st;
    CAMP.active = 1; CAMP.duel = i; CAMP.screen = null;
    Cn(null);
    $("load").style.display = "flex"; $("ltxt").textContent = "Preparing duel\u2026"; $("lbar").style.width = "60%";
    wh(wi[Je.hero] ? Je.hero : "Knight", def, d.st).then(function() {
      $("load").style.display = "none"; $("hud").style.display = "block";
      Ie("nm2").textContent = (def.boss ? "\u2605 " : "") + def.name;
      xn.music(d.mus); splash(s, d, i);
    }).catch(function(e) {
      console.error(e); $("ltxt").textContent = "Load failed: " + e.message;
      setTimeout(function() { $("load").style.display = "none"; CAMP.active = 0; openSeason(); }, 1500);
    });
  }
  /* ---- fight result ---- */
  var _Df = Df;
  Df = function(win) {
    if (NET.on || !CAMP.active) return _Df(win);
    var s = CAMP.s, i = CAMP.duel, d = s.duels[i], first = i >= P(s.id), n = s.duels.length, coins = 0, msg = "", title = win ? "VICTORY" : "DEFEATED", nextLabel = "REMATCH", full = 0;
    CAMP.next = i;
    if (win) {
      Je.wins++;
      if (first) {
        coins = 40 + 18 * (i + (s.id - 1) * 2) + (d.en.boss ? 60 : 0) + (k.perfect ? 40 : 0);
        Je.camp[s.id] = i + 1;
        if (i + 1 >= n) {
          full = 1; coins += 250; title = "SEASON COMPLETE";
          msg = "SEASON " + s.id + " CLEARED<br>";
          for (var j = 0; j < SEASONS.length; j++) if (SEASONS[j].req === s.id && !SEASONS[j].locked) msg += "SEASON " + SEASONS[j].id + " UNLOCKED<br>";
        }
      } else coins = 20;
      Je.coins += coins;
      msg += "+" + coins + " coins" + (first && k.perfect ? " (flawless bonus!)" : "");
      if (first && i + 1 < n) { CAMP.next = i + 1; nextLabel = "NEXT DUEL"; }
      else { CAMP.next = -1; nextLabel = "SEASON MAP"; }
    } else { coins = 12; Je.coins += coins; msg = "+" + coins + " coins for trying<br>Tip: block, parry and use specials."; }
    fl();
    setTimeout(function() { hl(win ? "VICTORY" : "DEFEATED", 1.6); }, 100);
    setTimeout(function() {
      Ie("rtitle").textContent = title;
      Ie("rinfo").innerHTML = msg + "<br>Coins: " + Je.coins;
      Ie("hud").style.display = "none"; Cn("s-result");
      Ie("b-next").textContent = nextLabel; $("b-map").style.display = CAMP.next < 0 ? "none" : "block";
    }, 1800);
  };
  /* ---- wiring ---- */
  $("b-fight").lastChild.textContent = "STORY MODE";
  $("b-fight").onclick = openCamp;
  $("b-campback").onclick = function() { CAMP.screen = null; Cn("s-title"); };
  $("b-seaback").onclick = openCamp;
  $("b-sgo").onclick = startDuel;
  $("b-next").onclick = function() {
    if (!CAMP.active) { Rh(); Ch(); return; }
    if (CAMP.next < 0) { Rh(); Pf(); openSeason(); return; }
    CAMP.sel = CAMP.next; Rh(); startDuel();
  };
  $("b-map").onclick = function() { $("b-map").style.display = "none"; Pf(); openSeason(); };
  var _bm = $("b-menu").onclick;
  $("b-menu").onclick = function() { CAMP.active = 0; CAMP.screen = null; $("b-map").style.display = "none"; _bm && _bm(); };
  var _q = $("b-quit") && $("b-quit").onclick;
  if ($("b-quit")) $("b-quit").onclick = function() { CAMP.active = 0; CAMP.screen = null; _q && _q(); };
  window.__campOpen = openCamp;
})();
