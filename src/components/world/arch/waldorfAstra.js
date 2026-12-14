// @ts-nocheck
// Waldorf Astoria Residences Miami, hand-built by GPT (Astra 6.3) on 14 Dec 2026 from the developer's renderings:
// nine offset glass cubes stacked on a stone plinth. Illustration, not surveyed geometry. Takes the three.js namespace.
  var q0 = (2.045 * Math.PI) / 180,
    xf = [15.15, -1.05],
    Or = [
      [40.421, -23.919],
      [-44.09, -23.931],
      [-44.009, 23.388],
      [39.351, 23.415],
      [40.672, 23.311],
      [43.095, 22.562],
      [44.09, 21.956],
      [44.97, 21.192],
      [45.709, 20.291],
      [46.287, 19.279],
      [46.686, 18.185],
      [46.897, 17.039],
      [46.865, 14.503],
      [44.277, -0.645],
    ],
    ha = [
      [48.8, 0.35, 0.5, 15],
      [84, 6.4, -0.3, 11],
      [116, 0.35, -0.75, 10],
      [151.2, 0, 0, 11],
      [183.2, -2.3, -1.75, 10],
      [215.2, 2.15, 1.7, 10],
      [250.4, 0, 0, 11],
      [283, -2.1, -1.9, 10],
      [319.74, 6.45, 3.9, 12],
    ];
  function rw(i) {
    let [t, e, n, s] = ha[i],
      r = xf[0] + e,
      o = xf[1] + n,
      a = i === 1 ? 43 / 2 : 37.67 / 2,
      c = i === 1 ? o - -21 : 37.67 / 2;
    return { roof: t, floors: s, x: r, z: o, hx: a, hz: c };
  }
  function Y0(i) {
    let t = new i.Group();
    t.name = "Waldorf Astoria Residences Miami";
    let e = {
        glass: [14739951, 0.32, 0.18],
        slab: [15922422, 0.56, 0.03],
        frame: [4015692, 0.48, 0.23],
        accent: [14016742, 0.34, 0.16],
        stone: [16776439, 0.51, 0.1],
        lobby: [16773850, 0.2, 0.08],
        ground: [16448505, 0.84, 0],
      },
      n = {};
    for (let N of Object.keys(e))
      n[N] = { positions: [], colors: [], indices: [] };
    let s = (N) => new i.Color(N).toArray(),
      r = (N, K) => N.map((Q) => Q * K);
    function o(N, K, Q) {
      N.positions.push(...K);
      let z = typeof Q == "number" ? [Q, Q, Q] : Q;
      for (let et of z) N.colors.push(Math.round(Math.min(1, et) * 255));
    }
    function a(N, K, Q, z, et, tt = 1, T = tt) {
      let k = n[N],
        V = k.positions.length / 3;
      o(k, K, tt),
        o(k, Q, tt),
        o(k, z, T),
        o(k, et, T),
        k.indices.push(V, V + 1, V + 2, V, V + 2, V + 3);
    }
    function c(N, K, Q, z, et, tt = et) {
      let T = n[N],
        k = T.positions.length / 3;
      o(T, K, et), o(T, Q, et), o(T, z, tt), T.indices.push(k, k + 1, k + 2);
    }
    let l = 8.6,
      h = ha[0][0] - 1.2,
      d = h / ha[0][3],
      f = (N) => 1 - (1 - 27.67 / 37.67) * Math.max(0, 1 - N / h);
    function u(N, K) {
      let Q = Math.max(N.x - N.hx, K.x - K.hx) + 1.2,
        z = Math.min(N.x + N.hx, K.x + K.hx) - 1.2,
        et = Math.max(N.z - N.hz, K.z - K.hz) + 1.2,
        tt = Math.min(N.z + N.hz, K.z + K.hz) - 1.2,
        T = [
          [Q, tt],
          [z, tt],
          [z, et],
          [Q, et],
        ],
        k = N.roof - 1.2,
        V = N.roof;
      for (let H = 0; H < 4; H++) {
        let [W, nt] = T[H],
          [q, X] = T[(H + 1) % 4];
        a("glass", [W, k, nt], [q, k, X], [q, V, X], [W, V, nt], 0.04, 0.012);
      }
    }
    let p = 0,
      x = ha.map((N, K) => rw(K));
    x.forEach((N, K) => {
      let Q = K + 1,
        { roof: z, floors: et, x: tt, z: T, hx: k, hz: V } = N,
        H = x[K + 1],
        W = z - p,
        nt = H ? W - 1.2 : W,
        q = nt / et;
      function X(J, ft, pt) {
        let L = Q === 1 ? f(ft) : 1;
        return [tt + J * L, p + ft, T + pt * L];
      }
      function B(J, ft = 0) {
        let pt = k + ft,
          L = V + ft;
        return [X(-pt, J, L), X(pt, J, L), X(pt, J, -L), X(-pt, J, -L)];
      }
      function A(J, ft, pt, L) {
        let E = B(ft),
          $ = B(ft, L),
          lt = B(pt, L),
          mt = B(pt);
        for (let ut = 0; ut < 4; ++ut) {
          let Pt = (ut + 1) % 4;
          a(J, $[ut], $[Pt], lt[Pt], lt[ut]),
            L > 0 &&
              (a(J, E[ut], E[Pt], $[Pt], $[ut]),
              a(J, lt[ut], lt[Pt], mt[Pt], mt[ut]));
        }
      }
      let j = 0.16;
      Q === 1 ? m(B, q) : a("slab", ...B(0).reverse(), 0.27),
        H
          ? (A("frame", nt - j, nt, 0), a("frame", ...B(nt), 0.72), u(N, H))
          : (a("accent", ...B(W)), A("slab", W - 0.32, W, 0.075));
      for (let J = 0; J < 4; J++) {
        let L = function (yt, zt, Ut = 0) {
            let Lt = pt + Ut;
            switch (J) {
              case 0:
                return X(yt, zt, Lt);
              case 1:
                return X(Lt, zt, -yt);
              case 2:
                return X(-yt, zt, -Lt);
              default:
                return X(-Lt, zt, yt);
            }
          },
          ut = function (yt, zt, Ut, Lt, Z, At, dt, xt = 0) {
            let Et = ($t) => At + ((dt - At) * ($t - Lt)) / (Z - Lt);
            function wt($t, le, Ue, te) {
              le <= $t ||
                te <= Ue ||
                a(
                  yt,
                  L($t, Ue, xt),
                  L(le, Ue, xt),
                  L(le, te, xt),
                  L($t, te, xt),
                  Et(Ue),
                  Et(te),
                );
            }
            E && zt < mt && Ut > -mt && Lt < lt && Z > $
              ? (wt(zt, Ut, Lt, $),
                wt(zt, Ut, lt, Z),
                wt(zt, -mt, $, lt),
                wt(mt, Ut, $, lt))
              : wt(zt, Ut, Lt, Z);
          };
        var rt = L,
          it = ut;
        let ft = J % 2 === 0 ? k : V,
          pt = J % 2 === 0 ? V : k,
          E = Q === 1 && J === 1,
          $ = 4 * q + 0.09,
          lt = 5 * q - 0.09,
          mt = 7.4;
        if (E) {
          let yt = (Lt) => [
              L(-mt, $, Lt),
              L(mt, $, Lt),
              L(mt, lt, Lt),
              L(-mt, lt, Lt),
            ],
            zt = yt(0),
            Ut = yt(-1.55);
          a("glass", ...Ut, 0.3, 0.13);
          for (let Lt = 0; Lt < 4; Lt++) {
            let Z = (Lt + 1) % 4;
            a(
              Lt === 0 ? "slab" : "frame",
              zt[Lt],
              zt[Z],
              Ut[Z],
              Ut[Lt],
              0.66,
              0.34,
            );
          }
          a(
            "frame",
            L(-mt, $ + 0.94),
            L(mt, $ + 0.94),
            L(mt, $ + 1.03),
            L(-mt, $ + 1.03),
            0.75,
          );
        }
        let Pt = H
            ? [
                H.z + H.hz - T - V,
                H.x + H.hx - tt - k,
                T - V - H.z + H.hz,
                tt - k - H.x + H.hx,
              ][J]
            : 0,
          vt = Math.min(0.3, Math.max(0, Pt) * 0.065),
          Tt = Q === 1 ? l : 0,
          Kt = H ? nt - j : W - 0.32,
          _t = W - 4 * q,
          Rt = Q === 1 ? 12 : 20,
          Wt = (2 * ft) / Rt,
          Gt = Q === 1 ? 0.076 : 0.106;
        for (let yt = 0; yt < Rt; ++yt) {
          let zt = -ft + yt * Wt,
            Ut = zt + Wt,
            Lt = zt + Gt / 2,
            Z = Ut - Gt / 2,
            At = ((yt + 0.5) * Math.PI) / Rt,
            dt = 0.085 * Math.cos(At) + 0.047 * Math.sin(At * 7),
            xt = Q === 2 ? 0.94 + dt * 0.4 : 0.658 + dt,
            Et = 1.165 - (p + W * 0.5) / 650;
          if (
            (ut("frame", yt ? zt - Gt / 2 : zt, Lt, Tt, Kt, 1, 1),
            yt === Rt - 1 && ut("frame", Z, Ut, Tt, Kt, 1, 1),
            Q === 1)
          )
            ut("stone", Lt, Z, Tt, Kt, 0.94, 0.69, -0.08),
              ut("lobby", Lt, Z, Tt, Kt, 0.81 + dt, 0.58 + dt);
          else if (Q === 9)
            ut("glass", Lt, Z, Tt, _t, xt * 0.83, xt * 0.75),
              ut("accent", Lt, Z, _t, Kt, xt * 0.85, xt * 0.97);
          else {
            let wt = Kt - Math.max(q, Pt * 0.85),
              $t = Q === 2 ? 0.975 : xt * Et,
              le = Q === 2 ? xt * 0.88 : xt * Et * 0.88;
            ut("glass", Lt, Z, Tt, wt, $t, le),
              ut("glass", Lt, Z, wt, Kt, le, le * (1 - vt));
          }
        }
        if (J === 1) {
          let yt = (zt, Ut, Lt, Z) =>
            ut("frame", zt, Ut, Lt, Lt + Z, 0.7, 0.94, 0.035);
          Q === 4 && (yt(-15, -8.3, 1, q * 1.25), yt(8.3, 15, 1, q * 1.25)),
            Q === 9 && yt(-5.9, 5.9, _t - q, q * 0.85);
        }
      }
      for (let J = 1; J < et; ++J) {
        let ft = J * q;
        ft >= nt - 0.001 ||
          (Q === 1 && ft < l) ||
          A("slab", ft - 0.09, ft + 0.09, 0.065);
      }
      p = z;
    });
    function m(N, K) {
      let Q = N(l, -3.3),
        z = [0.65, 8.18, 1.35, 0.65];
      for (let et = 0; et < 4; et++) {
        let tt = (et + 1) % 4,
          T = (H, W, nt = 0) => {
            let q = N(W, nt);
            return q[et].map((X, B) => X + H * (q[tt][B] - X));
          };
        if (et >= 2) {
          let H = s(16773323);
          a("stone", T(0, 0), T(1, 0), T(1, 0.34), T(0, 0.34), s(5327945)),
            a(
              "stone",
              T(0, 0.32, -0.17),
              T(1, 0.32, -0.17),
              T(1, l, -0.17),
              T(0, l, -0.17),
              r(H, 0.44),
              H,
            ),
            a("lobby", T(0, 0.34), T(1, 0.34), T(1, l), T(0, l), 0.18, 0.92);
          for (let W = 0; W < 12; W++) {
            let nt = W / 12;
            a(
              "frame",
              T(nt, 0.34, 0.02),
              T(nt + 0.003, 0.34, 0.02),
              T(nt + 0.003, l, 0.02),
              T(nt, l, 0.02),
              0.72,
            );
          }
          for (let W of [K, 2 * K])
            a(
              "frame",
              T(0, W - 0.045, 0.02),
              T(1, W - 0.045, 0.02),
              T(1, W + 0.045, 0.02),
              T(0, W + 0.045, 0.02),
              0.78,
            );
          continue;
        }
        let k = (H) => Q[et].map((W, nt) => W + H * (Q[tt][nt] - W)),
          V = (H) =>
            et === 0
              ? 0.65 + 7.53 * Math.min(1, H * 2)
              : z[et] + (z[tt] - z[et]) * H;
        for (let H = 0; H < 12; H++) {
          let W = H / 12,
            nt = (H + 1) / 12,
            q = V(W),
            X = V(nt);
          a(
            "stone",
            T(W, q, -0.08),
            T(nt, X, -0.08),
            T(nt, l, -0.08),
            T(W, l, -0.08),
            0.58,
            0.9,
          ),
            a("lobby", T(W, q), T(nt, X), T(nt, l), T(W, l), 0.45, 0.8),
            a("frame", T(W, q - 0.2), T(nt, X - 0.2), T(nt, X), T(W, q), 0.6),
            a("frame", T(nt, X - 0.2), T(W, q - 0.2), k(W), k(nt), 0.48, 0.95),
            a(
              "frame",
              T(W - 0.0014, q, 0.018),
              T(W + 0.0014, q, 0.018),
              T(W + 0.0014, l, 0.018),
              T(W - 0.0014, l, 0.018),
              0.52,
              0.96,
            );
          for (let B of [K, 2 * K]) {
            if (Math.min(q, X) >= B - 0.075) continue;
            let A =
                Math.max(q, X) <= B - 0.075
                  ? 1
                  : (B - 0.075 - Math.min(q, X)) / Math.abs(q - X),
              j = q <= X ? W : nt - (nt - W) * A,
              rt = q <= X ? W + (nt - W) * A : nt;
            a(
              "slab",
              T(j, B - 0.075, 0.03),
              T(rt, B - 0.075, 0.03),
              T(rt, B + 0.075, 0.03),
              T(j, B + 0.075, 0.03),
              0.54,
            );
          }
        }
      }
      a("frame", ...N(l).reverse(), 0.7);
    }
    function g(N, K, Q, z, et, tt, T, k = T) {
      a(N, [K, tt, et], [Q, tt, et], [Q, tt, z], [K, tt, z], T, k);
    }
    function v(N, K, Q, z, et, tt, T, k = 1, V = !1) {
      let H = (X) => [
          [K, X, et],
          [Q, X, et],
          [Q, X, z],
          [K, X, z],
        ],
        W = H(tt),
        nt = H(T),
        q = typeof k == "number" ? k * 0.69 : r(k, 0.69);
      for (let X = 0; X < 4; X++) {
        let B = (X + 1) % 4;
        a(N, W[X], W[B], nt[B], nt[X], q, k);
      }
      a(N, ...nt, k), V && a(N, ...W.reverse(), k);
    }
    let _ = (...N) => v("stone", ...N),
      y = s(3158586),
      I = s(15129287),
      w = s(15385474),
      S = s(4745017),
      C = s(5221567),
      D = [];
    function M() {
      _(3.1, 25.4, -11.15, 5.7, 0, l, s(12161649)),
        _(3.1, 27.9, -12.55, 8.8, 0, 0.3, I),
        _(3.1, 8.35, -12.55, 8.8, 0, l, y),
        _(3.2, 27.9, -12.55, -11.15, 0, l, y);
      for (let tt = 0; tt < 7; tt++) {
        let T = 8.45 + 2.36 * tt;
        _(T, T + 0.28, 5.7, 5.82, 0.3, 8.36, I),
          tt % 2 === 0 &&
            (_(T + 0.28, T + 1.83, 5.7, 5.76, 0.3, 8.3, y),
            a(
              "lobby",
              [T + 1.86, 0.3, 5.8],
              [T + 2.58, 0.3, 5.8],
              [T + 2.58, 8.3, 5.8],
              [T + 1.86, 8.3, 5.8],
              0.44,
              1,
            ));
      }
      function N(tt, T, k, V, H) {
        let W = (q, X, B = 0) => [tt + k * q - V * B, X, T + V * q + k * B],
          nt = (q, X, B, A, j, rt, it = rt, J = 0) =>
            a(q, W(X, A, J), W(B, A, J), W(B, j, J), W(X, j, J), rt, it);
        nt("lobby", 0, H, 0.3, 1.4, 0.04, 0.34),
          nt("lobby", 0, H, 1.4, l, 0.34, 0.85);
        for (let q = 0; q <= H; q++)
          nt("frame", q - 0.025, q + 0.025, 0.3, l, 0.53, 0.85, 0.016);
        for (let q of [d, 2 * d])
          nt("frame", 0, H, q - 0.05, q + 0.05, 0.78, 0.78, 0.02);
      }
      N(8.35, 8.8, 1.955, 0, 10), N(27.9, 8.8, 0, -2.135, 10);
      for (let tt = 0; tt < 8; tt++) {
        let T = -11 + 2.09 * tt;
        _(25.4, 25.53, T, T + 0.32, 0.3, 8.4, I),
          tt % 3 !== 1 && _(25.41, 25.52, T + 0.32, T + 1.65, 0.3, 8.35, y);
      }
      let K = s(6051153),
        Q = (tt) => xf[0] + ha[0][1] + (37.67 / 2) * f(tt) + 0.115,
        z = [
          [Q(0), 0, 5.1],
          [Q(0), 0, -2.2],
          [Q(8.53), 8.53, -2.2],
          [Q(9.36), 9.36, 5.1],
        ],
        et = z.map(([, tt, T]) => [27.85, tt, T]);
      a("stone", ...z, r(K, 0.38), K);
      for (let tt = 1; tt <= 3; tt++) {
        let T = (tt + 1) % 4;
        a("stone", z[T], z[tt], et[tt], et[T], K, r(K, 0.64));
      }
      _(1.74, 29.32, -14.3, -12.5, 0, 1.65, y),
        _(1.75, 3.32, -12.55, 13.26, 0, 1.05, y),
        _(3.1, 8.3, -12.55, 13.26, 0, 0.74, y);
      for (let [tt, T, k, V] of [
        [15.85, 18.45, 0.02, 8.51],
        [23.05, 25.65, 0.02, 8.51],
        [18.45, 23.05, 4.94, 8.51],
      ]) {
        _(tt, T, 8.81, 9.02, k, V, y, !0);
        for (let H = tt; H < T - 0.12; H += 0.23) {
          let W = r(w, 0.66 + 0.26 * Math.sin(15 * H));
          a(
            "stone",
            [H, k, 9.06],
            [H + 0.065, k, 9.11],
            [H + 0.065, V, 9.11],
            [H, V, 9.06],
            W,
            w,
          ),
            a(
              "stone",
              [H + 0.065, k, 9.11],
              [H + 0.12, k, 9.03],
              [H + 0.12, V, 9.03],
              [H + 0.065, V, 9.11],
              w,
              W,
            );
        }
        for (let H = Math.ceil(k / 0.39) * 0.39; H < V - 0.05; H += 0.39)
          a(
            "stone",
            [tt, H, 9.12],
            [T, H, 9.12],
            [T, H + 0.047, 9.12],
            [tt, H + 0.047, 9.12],
            I,
          );
      }
      for (let tt of [18.44, 22.73])
        _(tt, tt + 0.32, 6.05, 9.66, 0.02, 4.95, y),
          _(tt + 0.1, tt + 0.22, 9.66, 9.71, 0.02, 4.95, w);
      _(18.76, 22.73, 6.05, 9.66, 4.61, 4.95, y, !0),
        _(18.76, 22.73, 6.05, 9.66, 0, 0.32, I),
        _(18.76, 22.73, 5.72, 6.1, 0.32, 4.61, s(15980454)),
        _(18.76, 19.28, 6.1, 6.16, 0.32, 4.61, s(7491899)),
        a(
          "lobby",
          [18.76, 0.32, 6.2],
          [22.73, 0.32, 6.2],
          [22.73, 4.6, 6.2],
          [18.76, 4.6, 6.2],
          0.22,
          1,
        );
      for (let tt of [19.1, 22.3]) _(tt, tt + 0.058, 8.88, 8.99, 0.32, 4.61, w);
      for (let tt of [13, 27.1])
        _(tt - 0.82, tt + 0.82, 10.65, 12.29, 0, l, y),
          _(tt - 0.87, tt + 0.87, 10.6, 12.34, 0, 0.22, K),
          _(tt - 0.82, tt - 0.76, 12.29, 12.33, 0.22, l, K);
      for (let tt = 0; tt < 14; tt++) {
        let T = 11.65 + tt * 1.29,
          k = (V, H, W, nt) =>
            a(
              V,
              [T, H, 12.36],
              [T, H, 8.4],
              [T + W, H, 8.4],
              [T + W, H, 12.36],
              nt,
            );
        k("stone", 8.55, 1.16, s(16769709)),
          k("lobby", 8.53, 1.05, s(16773303));
        for (let V = 8.86; V < 12.36; V += 0.61)
          a(
            "stone",
            [T, 8.51, V + 0.036],
            [T, 8.51, V],
            [T + 1.16, 8.51, V],
            [T + 1.16, 8.51, V + 0.036],
            w,
          );
      }
    }
    function b(N, K, Q, z, et, tt, T = 0) {
      let k = N - Q / 2,
        V = N + Q / 2,
        H = K - z / 2,
        W = K + z / 2;
      _(k, V, H, W, et, et + 0.32, I),
        v("ground", k + 0.1, V - 0.1, H + 0.1, W - 0.1, et + 0.32, et + tt, S),
        T && D.push([N, et + 0.32, K, T]);
    }
    function P() {
      let N = ([V, H], W) => [V, W, H],
        Q = Or.length,
        z = s(13814722);
      function et(V) {
        let H = Or[V],
          W = Or[(V + 1) % Q],
          nt = H[1] - W[1],
          q = W[0] - H[0],
          X = Math.hypot(nt, q);
        return [nt / X, q / X];
      }
      let tt = (V, H) => {
        let W = et(V === 2 ? 2 : (V + Q - 1) % Q),
          nt = et(V === 0 ? Q - 1 : V),
          q = H / (1 + W[0] * nt[0] + W[1] * nt[1]);
        return Or[V].map((X, B) => X + (W[B] + nt[B]) * q);
      };
      for (let V = 0; V < Q; V++) {
        let H = (V + 1) % Q,
          W = Or[V],
          nt = Or[H];
        if ((c("ground", N(W, 0), N(nt, 0), [0, 0, 0], z, r(z, 0.3)), V < 2)) {
          a("ground", N(W, -0.15), N(nt, -0.15), N(nt, 0), N(W, 0), z);
          continue;
        }
        let q = (A, j, rt) => {
            let it = tt(V, j),
              J = tt(H, j);
            return [it[0] + (J[0] - it[0]) * A, rt, it[1] + (J[1] - it[1]) * A];
          },
          X = Math.max(
            1,
            Math.round(Math.hypot(nt[0] - W[0], nt[1] - W[1]) / 2.1),
          ),
          B = (A) => {
            let j = q(A, 0, 0)[0];
            return V === 2
              ? -0.14 * Math.max(0, Math.min(1, 5.9 - Math.abs(j - 21)))
              : 0;
          };
        for (let A = 0; A < X; A++) {
          let j = A / X,
            rt = (A + 1) / X,
            it = B(j),
            J = B(rt),
            ft = r(z, 0.98 + (A % 3) * 0.022);
          a(
            "ground",
            q(j, 3.8, it),
            q(rt, 3.8, J),
            q(rt, 0, 0),
            q(j, 0, 0),
            ft,
          ),
            a(
              "ground",
              q(j, 4, it),
              q(rt, 4, J),
              q(rt, 3.8, J),
              q(j, 3.8, it),
              I,
            ),
            a(
              "ground",
              q(j, 4, -0.15),
              q(rt, 4, -0.15),
              q(rt, 4, J),
              q(j, 4, it),
              r(z, 0.53),
              z,
            ),
            A > 0 &&
              a(
                "ground",
                q(j, 3.8, it + 0.005),
                q(j + 0.009 / X, 3.8, it + 0.005),
                q(j + 0.009 / X, 0, 0.005),
                q(j, 0, 0.005),
                r(z, 0.54),
              );
        }
      }
      for (let V of [0, 2]) {
        let H = tt(V, V === 0 ? 0 : 4),
          W = tt(V, V === 0 ? 4 : 0);
        a("ground", N(H, -0.15), N(W, -0.15), N(W, 0), N(H, 0), z);
      }
      function T(V, H) {
        let W = Math.hypot(
            Math.max(0, V - 35.1),
            Math.max(0, H - 9.2, -15.6 - H),
          ),
          nt = Math.hypot(
            Math.max(0, V + 4.4),
            Math.max(0, H - 19.9, -20.8 - H),
          ),
          q = Math.min(1, 0.19 + Math.min(W / 14, nt / 4));
        for (let X of [13, 29.1])
          q *= Math.min(1, 0.27 + Math.hypot(V - X, H - 13) / 3.3);
        return q;
      }
      function k(V, H, W, nt, q) {
        let X = V >= 15.6 && H <= 26.5 && W >= 10 ? s(13025203) : s(14735821),
          B = 0.97 + (q % 5) * 0.012,
          A = n.ground,
          j = A.positions.length / 3;
        for (let [rt, it] of [
          [V, nt],
          [H, nt],
          [H, W],
          [V, W],
        ])
          o(A, [rt, 0.012, it], r(X, B * T(rt, it)));
        A.indices.push(j, j + 1, j + 2, j, j + 2, j + 3);
      }
      for (let V = 0; V < 26; V++) {
        let H = 23.33 - V * 1.8,
          W = Math.min(45.9, 43.99 + (H - 1.8) * 0.166);
        for (let nt = 0; nt < 49; nt++) {
          let q = -43.68 + nt * 1.797;
          q + 1.79 > W ||
            (q < -6 && q > -42 && H < 19.9 && H > -18) ||
            (q > 5 && q < 31 && H < 5.7 && H > -11.9) ||
            k(q, q + 1.781, H - 1.785, H, nt + 3 * V);
        }
      }
      for (let V of [11.8, 30.6]) {
        _(V - 3.4, V + 3.4, 16.1, 18.3, 0, 0.3, I),
          g("ground", V - 3.23, V + 3.23, 16.27, 18.13, 0.315, r(C, 0.49), C),
          b(V, 15.1, 6.8, 1.45, 0, 0.95);
        for (let H = -2; H <= 2; H++) {
          let W = V + 1.27 * H;
          a(
            "lobby",
            [W - 0.029, 0.32, 17.2],
            [W + 0.029, 0.32, 17.2],
            [W + 0.049, 0.87, 17.2],
            [W - 0.049, 0.87, 17.2],
            0.6,
            1,
          ),
            a(
              "lobby",
              [W, 0.32, 17.16],
              [W, 0.32, 17.24],
              [W, 0.86, 17.26],
              [W, 0.86, 17.14],
              0.6,
              1,
            );
        }
      }
      for (let V of [-38, -26, -14, -2, 6.2, 36.5])
        b(V, 21.74, 4.3, 1.95, 0, 0.56, 1.1 + 0.07 * Math.sin(V));
      for (let V of [-16.7, -7.3, 3.2, 13.5])
        b(45.8 + V * 0.166, V, 1.65, 3.4, 0, 0.49, 1.18 + 0.11 * Math.sin(V));
      b(41.4, 20.1, 2.6, 2.5, 0, 0.63, 1.26);
    }
    function R() {
      let tt = s(11581886);
      _(-42.55, -4.4, -21, 20.1, 0, 62.4 - 0.45, s(7634568)),
        _(-4.4, 4.9, -14, 8.1, 0, 62.4 - 0.45, s(7963274));
      let T = [
        [-42.55, 20.1],
        [-4.4, 20.1],
        [-4.4, -21],
        [-42.55, -21],
      ];
      for (let k = 0; k < 4; k++) {
        let [V, H] = T[k],
          [W, nt] = T[(k + 1) % 4],
          q = Math.hypot(W - V, nt - H),
          X = (W - V) / q,
          B = (nt - H) / q,
          A = (J, ft, pt) => [V + J * X - B * pt, ft, H + J * B + X * pt],
          j = (J, ft, pt, L, E, $, lt = $) =>
            a(
              "stone",
              A(J, pt, E),
              A(ft, pt, E),
              A(ft, L, E),
              A(J, L, E),
              $,
              lt,
            );
        j(0, q, 0, 0.85, 0.1, r(y, 0.6), y);
        let rt = (62.4 - 1.3) / 11;
        for (let J = 0; J < 11; J++) {
          let ft = 0.85 + J * rt;
          j(0, q, ft, ft + rt - 0.1, 0.08, r(tt, J === 0 ? 0.43 : 0.82), tt);
        }
        let it = Math.round(q / 0.61);
        for (let J = 0; J < it; J++) {
          let ft = (J * q) / it,
            pt = J % 6 === 0 ? 0.128 : 0.062;
          a(
            "stone",
            A(ft, 0.85, 0.085),
            A(ft + pt, 0.85, 0.21),
            A(ft + pt, 62.4 - 0.45, 0.21),
            A(ft, 62.4 - 0.45, 0.085),
            r(tt, 0.44),
            r(tt, 0.84),
          ),
            j(ft + pt, ft + pt + 0.066, 0.85, 62.4 - 0.45, 0.21, r(I, 0.68), I);
        }
      }
      _(
        -42.55 - 0.28,
        -4.4 + 0.28,
        -21 - 0.28,
        20.1 + 0.28,
        62.4 - 0.45,
        62.4,
        I,
        !0,
      ),
        _(-4.4, 3.04, -14, 8.1, 62.4 - 0.45, 62.4, I, !0);
      for (let k of [-21.19, 20.02])
        _(-42.73, -4.14, k, k + 0.24, 62.4, 62.4 + 0.74, I);
      _(-42.79, -42.55, -21, 20.1, 62.4, 62.4 + 0.74, I), O(62.4);
    }
    function O(N) {
      let K = s(2592430),
        Q = s(8117209);
      for (let [z, et, tt] of [
        [-38.7, -28.8, 10.2],
        [-28.8, -19.5, 6.6],
        [-19.5, -9.9, 10.2],
      ]) {
        g("ground", z, et, -tt, -tt + 1.8, N + 0.055, K, Q),
          g("ground", z, et, -tt + 1.8, tt - 1.8, N + 0.055, K),
          g("ground", z, et, tt - 1.8, tt, N + 0.055, Q, K);
        for (let T of [-tt - 0.19, tt])
          _(z, et, T, T + 0.19, N, N + 0.11, 0.99);
      }
      for (let z of [-38.85, -9.9])
        _(z, z + 0.15, -10.2, 10.2, N, N + 0.11, 0.99);
      for (let z of [-1, 1]) {
        for (let et of [-28, -20.3]) b(et, z * 8.45, 1.48, 3.55, N, 0.43, 0.78);
        b(-8, z * 13.95, 2.7, 5.3, N, 0.65, 0.94);
      }
      for (let z = 0; z < 5; z++) {
        let et = -38.5 + z * 5.72;
        _(et, et + 0.26, -19.65, -15.3, N, N + 3.3, I),
          _(et, et + 0.26, 15.25, 19.35, N, N + 3.3, I);
      }
      _(-38.5, -15.35, 19.28, 19.53, N, N + 3.3, y),
        _(-38.5, -15.35, 15.23, 19.55, N + 3.3, N + 3.56, I, !0),
        v("ground", -38.3, -15.55, 15.43, 19.35, N + 3.56, N + 3.81, S),
        g(
          "ground",
          -38.5,
          -15.35,
          15.25,
          19.28,
          N + 0.019,
          r(I, 0.26),
          r(I, 0.58),
        ),
        g(
          "ground",
          -38.5,
          -15.35,
          -19.65,
          -15.3,
          N + 0.019,
          r(I, 0.69),
          r(I, 0.36),
        );
      for (let z = 0; z < 4; z++) {
        let et = -38.22 + z * 5.72;
        for (let tt = 0; tt < 9; tt++) {
          let T = et + 0.21 * tt;
          a(
            "stone",
            [T + 0.085, N, 15.28],
            [T, N, 15.28],
            [T, N + 3.3, 15.28],
            [T + 0.085, N + 3.3, 15.28],
            r(w, 0.39),
            r(w, 0.82),
          );
        }
      }
      for (let z = 0; z < 30; z++) {
        let et = -38.6 + z * 0.8;
        v("frame", et, et + 0.35, -19.91, -15.22, N + 3.3, N + 3.5, 0.92, !0);
      }
      for (let z of [-13.08, 13.08])
        for (let et = 0; et < 14; et++) {
          let tt = -37.9 + 1.77 * et;
          _(tt, tt + 0.78, z - 1, z + 1, N, N + 0.28, 0.98);
          let T = Math.sign(z),
            k = z > 0 ? tt + 0.78 : tt,
            V = z > 0 ? tt : tt + 0.78;
          a(
            "stone",
            [k, N + 0.29, z + 0.37 * T],
            [V, N + 0.29, z + 0.37 * T],
            [V, N + 0.69, z + T],
            [k, N + 0.69, z + T],
            0.96,
          );
        }
    }
    M(), R(), P(), (n.palm = { positions: [], colors: [], indices: [] });
    let Y = s(8548699);
    function G(N, K, Q) {
      let z = (N * Math.PI) / 3;
      return [(0.19 * Q) / 7 + K * Math.cos(z), Q, K * Math.sin(z)];
    }
    for (let N = 0; N < 6; N++)
      a(
        "palm",
        G(N + 1, 0.23, 0),
        G(N, 0.23, 0),
        G(N, 0.135, 7.2),
        G(N + 1, 0.135, 7.2),
        r(Y, 0.4),
        Y,
      );
    for (let N = 0; N < 12; N++) {
      let K = 2.4 * N,
        Q = Math.cos(K),
        z = Math.sin(K),
        et = (q, X, B) => [0.19 + q * Q - X * z, 7.08 + B, q * z + X * Q],
        tt = N / 11,
        T = 3.16 - tt * 1.52,
        k = s([5731655, 7375433, 4813395][N % 3]),
        V = et(0, 0, 0),
        H = et(T, 0, tt * 3.15 - 1.48),
        W = et(T * 0.42, 0, 0.42 + tt * 0.95),
        nt = et(T * 0.78, 0, -0.04 + tt * 1.9);
      for (let q of [-0.44, 0.44]) {
        let X = et(T * 0.43, q * 0.78, 0.19 + tt * 0.97),
          B = et(T * 0.78, q * 0.61, -0.29 + tt * 1.88);
        for (let [A, j, rt] of [
          [V, X, W],
          [W, X, nt],
          [nt, X, B],
          [nt, B, H],
        ])
          c("palm", A, j, rt, r(k, 0.69), k),
            c("palm", rt, j, A, k, r(k, 0.69));
      }
    }
    function at({ positions: N, colors: K, indices: Q }) {
      let z = new i.BufferGeometry();
      return (
        z.setAttribute("position", new i.Float32BufferAttribute(N, 3)),
        z.setAttribute("color", new i.Uint8BufferAttribute(K, 3, !0)),
        z.setIndex(Q),
        z.computeVertexNormals(),
        z.computeBoundingBox(),
        z.computeBoundingSphere(),
        z
      );
    }
    for (let [N, [K, Q, z]] of Object.entries(e)) {
      let et = at(n[N]).rotateY(q0),
        tt = new i.MeshStandardMaterial({
          name: N,
          color: K,
          roughness: Q,
          metalness: z,
          vertexColors: !0,
        });
      N === "lobby" &&
        (tt.setValues({
          transparent: !0,
          opacity: 0.54,
          depthWrite: !1,
          emissive: 16768927,
          emissiveIntensity: 1.42,
          side: i.DoubleSide,
        }),
        (tt.forceSinglePass = !0));
      let T = new i.Mesh(et, tt);
      if (
        ((T.name = N),
        (T.castShadow = N !== "lobby"),
        (T.receiveShadow = !0),
        t.add(T),
        N === "ground")
      ) {
        let k = new i.InstancedMesh(at(n.palm), tt, D.length);
        k.name = "Palms";
        let V = new i.Object3D();
        D.forEach(([H, W, nt, q], X) => {
          V.position.set(H, W, nt),
            (V.rotation.y = X * 2.4),
            V.scale.setScalar(q),
            V.updateMatrix(),
            k.setMatrixAt(X, V.matrix);
        }),
          (k.rotation.y = q0),
          (k.castShadow = k.receiveShadow = !0),
          k.computeBoundingSphere(),
          t.add(k);
      }
    }
    return t;
  }
  var yf = (i) => [
      i.reduce((t, e) => t + e[0], 0) / i.length,
      i.reduce((t, e) => t + e[1], 0) / i.length,
    ],
    Mf = (i) => i.map(([t, e]) => [-t, e]).reverse();
export function createWaldorfAstra(THREE){ return Y0(THREE); }
