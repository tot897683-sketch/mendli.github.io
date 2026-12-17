(() => {
  if (
    location.protocol === "http:" &&
    !/^(localhost|127\.|\[::1\])/.test(location.hostname)
  ) {
    location.replace("https:" + location.href.slice(5));
    return;
  }
  if (top !== self) {
    document.documentElement.hidden = !0;
    return;
  }
  const x = (t) => document.querySelector(t),
    re = matchMedia("(prefers-reduced-motion:reduce)").matches,
    ot = Math.PI * 2,
    D = Math.sin,
    yt = Math.cos,
    ie = (() => {
      const t = [-0.45, 0.6, -0.7],
        e = Math.hypot(...t);
      return t.map((n) => n / e);
    })(),
    se = (t, e) => t[0] * e[0] + t[1] * e[1] + t[2] * e[2];
  function le(t, e, n) {
    let [r, a, i] = t,
      l = yt(n),
      s = D(n);
    return (
      ([r, i] = [r * l + i * s, -r * s + i * l]),
      (l = yt(e)),
      (s = D(e)),
      ([a, i] = [a * l - i * s, a * s + i * l]),
      [r, a, i]
    );
  }
  function at(t, e, n, r) {
    const a = 3.2 / (3.2 + t[2]);
    return [e + t[0] * r * a, n - t[1] * r * a];
  }
  let It = 7;
  const C = () => (It = (It * 16807) % 2147483647) / 2147483647,
    Xt = [],
    Yt = re ? 0 : 0.006;
  function ce(t, e, n = {}) {
    const r = t.getContext("2d"),
      a = {
        ax: n.ax ?? 0.2,
        ay: n.ay ?? 0,
        vx: 0,
        vy: n.base ?? Yt,
        base: n.base ?? Yt,
        free: n.free,
        vis: !1,
        d: !1,
        t: 0,
      },
      i = () => {
        const l = t.getBoundingClientRect(),
          s = Math.min(devicePixelRatio || 1, 2);
        (t.width = l.width * s),
          (t.height = l.height * s),
          r.setTransform(s, 0, 0, s, 0, 0),
          (a.w = l.width),
          (a.h = l.height);
      };
    if (
      (i(),
      addEventListener("resize", i),
      new IntersectionObserver((l) => (a.vis = l[0].isIntersecting)).observe(t),
      n.drag)
    ) {
      let l, s;
      t.addEventListener("pointerdown", (p) => {
        (a.d = !0),
          (l = p.clientX),
          (s = p.clientY),
          t.setPointerCapture(p.pointerId),
          (t.style.cursor = "grabbing");
      }),
        t.addEventListener("pointermove", (p) => {
          if (!a.d) return;
          const o = p.clientX - l,
            c = p.clientY - s;
          (a.vy = o * 0.012),
            (a.vx = c * 0.016),
            (a.ay += a.vy),
            (a.ax += a.vx * 0.5),
            (l = p.clientX),
            (s = p.clientY);
        });
      const d = () => {
        (a.d = !1), (t.style.cursor = "");
      };
      t.addEventListener("pointerup", d),
        t.addEventListener("pointercancel", d);
    }
    Xt.push({ c: r, st: a, draw: e, always: n.always });
  }
  const Dt = (() => {
      const t = [
        [-0.85, 0.85],
        [-0.45, 1.02],
        [0, 1.1],
        [0.45, 1.02],
        [0.85, 0.85],
      ];
      for (let e = 1; e <= 10; e++) {
        const n = e / 10,
          r = 1 - n;
        t.push([
          r * r * 0.85 + 2 * r * n * 0.8,
          r * r * 0.1 - 2 * r * n * 0.7 - n * n * 1.25,
        ]);
      }
      for (let e = 9; e >= 1; e--) {
        const n = t[4 + e];
        t.push([-n[0], n[1]]);
      }
      return t;
    })(),
    de = (t, e, n) => {
      let r = !1;
      for (let a = 0, i = n.length - 1; a < n.length; i = a++) {
        const [l, s] = n[a],
          [d, p] = n[i];
        s > e != p > e && t < ((d - l) * (e - s)) / (p - s) + l && (r = !r);
      }
      return r;
    };
  function Ht(t, e, n, r, a, i, l, s) {
    const d = [];
    for (let o = n, c = 0; o <= r; o += a, c++) {
      const f = [];
      for (let u = t, h = 0; u <= e; u += a, h++)
        f.push(
          i(u, o)
            ? [u + (C() - 0.5) * a * s, o + (C() - 0.5) * a * s, l(u, o)]
            : null,
        );
      d.push(f);
    }
    const p = [];
    for (let o = 0; o < d.length - 1; o++)
      for (let c = 0; c < d[o].length - 1; c++) {
        const f = d[o][c],
          u = d[o][c + 1],
          h = d[o + 1][c],
          g = d[o + 1][c + 1];
        f &&
          u &&
          h &&
          g &&
          ((o + c) % 2
            ? p.push([f, u, g], [f, g, h])
            : p.push([f, u, h], [u, g, h]));
      }
    return p;
  }
  const Ot = (() => {
      const t = [],
        a = (o) => [o[0] + 0.32, o[1] + -0.38, o[2] + -0.3],
        i = [
          [-0.34, -0.3],
          [0.34, -0.3],
          [0.34, 0.3],
          [-0.34, 0.3],
        ],
        l = (o) =>
          Ht(
            -0.34,
            0.34,
            -0.3,
            0.3,
            0.2,
            () => 1,
            () => o,
            0.1,
          ).forEach((c) => t.push(c.map(a)));
      l(-0.13), l(0.13);
      for (let o = 0; o < 4; o++) {
        const c = i[o],
          f = i[(o + 1) % 4];
        t.push(
          [
            a([c[0], c[1], -0.13]),
            a([f[0], f[1], -0.13]),
            a([f[0], f[1], 0.13]),
          ],
          [
            a([c[0], c[1], -0.13]),
            a([f[0], f[1], 0.13]),
            a([c[0], c[1], 0.13]),
          ],
        );
      }
      const s = [];
      for (let o = 0; o <= 6; o++) s.push([-0.24, 0.3 + o * 0.03, 1]);
      for (let o = 1; o <= 14; o++) {
        const c = Math.PI - (o / 15) * Math.PI;
        s.push([0.24 * Math.cos(c), 0.48 + 0.24 * Math.sin(c), 1]);
      }
      for (let o = 6; o >= 0; o--) s.push([0.24, 0.3 + o * 0.03, 1]);
      const d = (o, c) => {
        const f = o[0] * (c ? 1 : 0.74),
          u = (o[1] - 0.48) * (c ? 1 : 0.74) + 0.48;
        return o[2] === 1 && o[1] <= 0.48
          ? [o[0] + (o[0] < 0 ? (c ? -0.04 : 0.04) : c ? 0.04 : -0.04), o[1]]
          : [f, u];
      };
      for (let o = 0; o < s.length - 1; o++) {
        const c = (h) =>
            [
              [d(h, 1), -0.08],
              [d(h, 1), 0.08],
              [d(h, 0), 0.08],
              [d(h, 0), -0.08],
            ].map(([g, L]) => a([g[0], g[1], L])),
          f = c(s[o]),
          u = c(s[o + 1]);
        for (let h = 0; h < 4; h++) {
          const g = (h + 1) % 4;
          t.push([f[h], f[g], u[g]], [f[h], u[g], u[h]]);
        }
      }
      const p = [];
      for (let o = 0; o < 14; o++) {
        const c = (o / 14) * ot;
        p.push(a([0.06 * Math.cos(c), 0.06 * Math.sin(c) + 0.06, -0.135]));
      }
      return (
        p.push(
          a([0.025, 0, -0.135]),
          a([0.03, -0.16, -0.135]),
          a([-0.03, -0.16, -0.135]),
          a([-0.025, 0, -0.135]),
        ),
        { T: t, key: p }
      );
    })(),
    rt = (() => {
      const t = (e) => -0.2 * (1 - Math.abs(e) / 0.9);
      return {
        T: Ht(
          -0.85,
          0.85,
          -1.25,
          1.1,
          0.17,
          (e, n) => de(e, n, Dt),
          (e) => t(e),
          0.35,
        ),
        ring: Dt.map((e) => [e[0], e[1], t(e[0])]),
      };
    })();
  function fe(t, e) {
    const n = e.w / 2,
      r = e.h / 2 + D(e.t * 1.2) * e.h * 0.012,
      a = Math.min(e.h * 0.3, e.w * 0.27),
      i = Math.min(0.5, Math.max(-0.5, e.ax * 0.4)),
      l = Math.max(-1.2, Math.min(1.2, e.ay * 0.6 + D(e.t * 0.6) * 0.55)),
      s = (o) => le(o, i, l),
      d = [];
    for (const o of rt.T) d.push({ p: o.map(s), a: 0.1, l: 0 });
    for (const o of Ot.T) d.push({ p: o.map(s), a: 0.16, l: 1 });
    d.forEach((o) => (o.z = (o.p[0][2] + o.p[1][2] + o.p[2][2]) / 3)),
      d.sort((o, c) => c.z - o.z),
      (t.lineJoin = "round"),
      t.beginPath(),
      rt.ring.forEach((o, c) => {
        const f = at(s(o), n, r, a);
        c ? t.lineTo(f[0], f[1]) : t.moveTo(f[0], f[1]);
      }),
      t.closePath(),
      (t.fillStyle = "rgba(40,120,255,.11)"),
      t.fill();
    for (const o of d) {
      const c = o.p.map((E) => at(E, n, r, a));
      t.beginPath(),
        t.moveTo(c[0][0], c[0][1]),
        t.lineTo(c[1][0], c[1][1]),
        t.lineTo(c[2][0], c[2][1]),
        t.closePath();
      const f = o.p[1].map((E, S) => E - o.p[0][S]),
        u = o.p[2].map((E, S) => E - o.p[0][S]),
        h = [
          f[1] * u[2] - f[2] * u[1],
          f[2] * u[0] - f[0] * u[2],
          f[0] * u[1] - f[1] * u[0],
        ],
        g = Math.hypot(...h) || 1,
        L = Math.abs(
          se(
            h.map((E) => E / g),
            ie,
          ),
        );
      (t.fillStyle =
        "rgba(" +
        ((30 + L * 60) | 0) +
        "," +
        ((110 + L * 90) | 0) +
        ",255," +
        (o.a + L * 0.12) +
        ")"),
        t.fill(),
        (t.strokeStyle = o.l
          ? "rgba(140,225,255,.85)"
          : "rgba(110,200,255,.55)"),
        (t.lineWidth = o.l ? 1.2 : 0.9),
        t.stroke();
    }
    const p = (o, c, f) => {
      t.beginPath(),
        o.forEach((u, h) => {
          const g = at(s(u), n, r, a);
          h ? t.lineTo(g[0], g[1]) : t.moveTo(g[0], g[1]);
        }),
        t.closePath(),
        (t.strokeStyle = c),
        (t.lineWidth = f),
        t.stroke();
    };
    t.save(),
      (t.shadowColor = "#4fd2ff"),
      (t.shadowBlur = a * 0.08),
      p(rt.ring, "rgba(150,230,255,.95)", 1.8),
      p(Ot.key, "rgba(190,240,255,.95)", 1.5),
      t.restore(),
      (t.fillStyle = "rgba(200,245,255,.9)");
    for (const o of rt.T)
      for (const c of o) {
        const f = at(s(c), n, r, a);
        t.fillRect(f[0] - 1, f[1] - 1, 2, 2);
      }
  }
  ce(x("#shield"), fe, { drag: 1, ax: 0.15, base: 0 });
  const it = x("#field"),
    q = it.getContext("2d"),
    Ut = x(".hero-txt"),
    Wt = [];
  function he(t, e, n, r) {
    const a = document.createElement("canvas");
    a.width = a.height = 96;
    const i = a.getContext("2d");
    i.translate(48, 48);
    const l = i.createRadialGradient(0, 0, 2, 0, 0, 44);
    l.addColorStop(0, t), l.addColorStop(1, e), (i.fillStyle = l);
    for (let s = 0; s < n; s++)
      i.save(),
        i.rotate((s / n) * ot),
        i.beginPath(),
        r
          ? (i.moveTo(0, 0),
            i.lineTo(-6, -20),
            i.lineTo(0, -44),
            i.lineTo(6, -20))
          : (i.moveTo(0, 0),
            i.bezierCurveTo(-22, -8, -22, -40, -5, -45),
            i.lineTo(0, -40),
            i.lineTo(5, -45),
            i.bezierCurveTo(22, -40, 22, -8, 0, 0)),
        i.closePath(),
        i.fill(),
        i.restore();
    return (
      (i.fillStyle = "rgba(70,25,150,.6)"),
      i.beginPath(),
      i.arc(0, 0, 5, 0, ot),
      i.fill(),
      a
    );
  }
  [
    ["#ffffff", "#c9b2ff", 5],
    ["#f7ebff", "#b48cff", 5],
    ["#e9e6ff", "#9a8cff", 5],
    ["#ffe3fb", "#c27cf0", 5],
    ["#d9c4ff", "#7b4fe0", 5],
    ["#ffffff", "#b79bff", 4, 1],
    ["#efe2ff", "#9c6cf0", 4, 1],
  ].forEach((t) => Wt.push(he(...t)));
  const Nt = matchMedia("(max-width:860px)").matches,
    K = 14,
    gt = Math.min(devicePixelRatio || 1, Nt ? 1.5 : 2),
    Vt =
      (navigator.hardwareConcurrency || 8) <= 4 ||
      (navigator.deviceMemory || 8) <= 3,
    M = Nt ? (Vt ? 2400 : 4200) : Vt ? 4500 : 9e3,
    _t = new Float32Array(M),
    Zt = new Float32Array(M),
    Kt = new Float32Array(M),
    Gt = new Uint8Array(M),
    jt = new Float32Array(M),
    Jt = new Float32Array(M),
    $t = new Float32Array(M),
    st = new Float32Array(M),
    Qt = new Float32Array(M),
    te = new Float32Array(M),
    ee = new Float32Array(M),
    xt = new Int32Array(M),
    ne = new Int32Array(M),
    G = new Int32Array(1024);
  for (let t = 0; t < M; t++) {
    (_t[t] = (C() - 0.5) * 22),
      (Zt[t] = K * Math.pow(C(), 1.45)),
      (Kt[t] = 0.5 + C() * 0.9);
    const e = C();
    (Gt[t] =
      e < 0.45
        ? 0
        : e < 0.6
          ? 1
          : e < 0.75
            ? 2
            : e < 0.8
              ? 3
              : e < 0.9
                ? 4
                : 5 + (C() < 0.5 ? 1 : 0)),
      (jt[t] = C() * ot),
      (Jt[t] = (C() - 0.5) * 1.4),
      ($t[t] = C());
  }
  let lt,
    j,
    H = -999,
    N = -999,
    pe = 0,
    V = 1,
    ct = M,
    bt = 0,
    dt = 0,
    wt = 0;
  const Et = () => {
    (lt = innerWidth),
      (j = innerHeight),
      (it.width = Math.round(lt * gt * V)),
      (it.height = Math.round(j * gt * V));
  };
  Et(),
    addEventListener("resize", Et),
    addEventListener("pointermove", (t) => {
      t.pointerType === "mouse"
        ? ((H = t.clientX), (N = t.clientY))
        : (H = N = -999);
    }),
    document.documentElement.addEventListener("pointerleave", () => {
      H = N = -999;
    }),
    addEventListener("pointerdown", (t) => {
      t.pointerType !== "mouse" && (H = N = -999);
    }),
    addEventListener("blur", () => {
      H = N = -999;
    });
  const Mt = (t, e, n) => Math.min(1, Math.max(0, (t - e) / (n - e))),
    Lt = (t) => t * t * (3 - 2 * t);
  function me(t) {
    const e = scrollY,
      n = j,
      r = t / 1e3,
      a = Lt(Mt(e, 0, n * 0.7)) * (1 - 0.7 * Lt(Mt(e, n * 0.7, n * 1.2))),
      i = 0.17 + 0.83 * (1 - Lt(Mt(e, n * 0.15, n * 1.1)));
    (it.style.opacity = i),
      (Ut.style.opacity = 1 - 0.5 * a),
      (Ut.style.transform =
        "translateY(" + -a * 50 + "px) scale(" + (1 + 0.1 * a) + ")");
    const l = e > n * 1.2 || T,
      s = e > n * 1.3 || T ? 0.6 : e < n * 1.1 && !T ? 1 : V;
    if ((s !== V && ((V = s), Et()), l && pe++ & 1)) return;
    if (wt) {
      const m = t - wt;
      m < 250 && ((bt += m), dt++);
    }
    (wt = t),
      dt >= 45 &&
        (bt / dt > 26 && ct > M * 0.4 && (ct = Math.floor(ct * 0.85)),
        (bt = 0),
        (dt = 0));
    const d = r * 0.55 + a * 7 + e * 0.003,
      p = j * (0.43 - 0.13 * a),
      o = lt * (0.8 + 0.5 * a),
      c = 1.15 - 0.55 * a,
      f = lt,
      u = j,
      h = gt * V,
      g = H > -900,
      L = u * 0.13;
    q.setTransform(h, 0, 0, h, 0, 0), q.clearRect(0, 0, f, u);
    let E = 0;
    for (let m = 0; m < ct; m++) {
      let v = (Zt[m] - d) % K;
      v < 0 && (v += K), (v += 0.3);
      const z = v + d,
        P = _t[m],
        X =
          0.013 * P * P +
          0.22 * D(0.6 * P + 0.45 * z + 0.7 * r) +
          0.15 * D(1.2 * z - 0.5 * r + P * 0.2) +
          0.05 * P +
          $t[m] * 0.07 -
          0.1;
      let b = f / 2 + (P / v) * o,
        R = p + ((c - X) / v) * o;
      const k = Math.min(380, ((0.13 * o) / v) * Kt[m]);
      if (!(b < -k || b > f + k || R < -k || R > u + k)) {
        if (g) {
          const Y = b - H,
            y = R - N,
            w = Math.hypot(Y, y);
          if (w < L && w > 0.1) {
            const A = (1 - w / L) ** 2 * L * 0.95;
            (b += (Y / w) * A), (R += (y / w) * A);
          }
        }
        (st[m] = v), (Qt[m] = b), (te[m] = R), (ee[m] = k), (xt[E++] = m);
      }
    }
    G.fill(0);
    const S = 1024 / K;
    for (let m = 0; m < E; m++) {
      const v = Math.min(1023, ((st[xt[m]] - 0.3) * S) | 0);
      G[v]++;
    }
    let Z = 0;
    for (let m = 1023; m >= 0; m--) {
      const v = G[m];
      (G[m] = Z), (Z += v);
    }
    for (let m = 0; m < E; m++) {
      const v = xt[m],
        z = Math.min(1023, ((st[v] - 0.3) * S) | 0);
      ne[G[z]++] = v;
    }
    for (let m = 0; m < E; m++) {
      const v = ne[m],
        z = st[v],
        P = Qt[v],
        X = te[v],
        b = ee[v];
      q.globalAlpha =
        Math.min(1, (K - z) / 5, (z - 0.3) / 0.5) *
        (0.35 + 0.65 * Math.min(1, b / 10 + 0.4));
      const R = Wt[Gt[v]];
      if (b > 14) {
        const k = jt[v] + r * Jt[v],
          Y = Math.min(1, 0.35 + b / 150),
          y = yt(k),
          w = D(k);
        q.setTransform(h * y, h * w * Y, -h * w, h * y * Y, h * P, h * X),
          q.drawImage(R, -b / 2, -b / 2, b, b),
          q.setTransform(h, 0, 0, h, 0, 0);
      } else q.drawImage(R, P - b / 2, X - b * 0.35, b, b * 0.7);
    }
    q.globalAlpha = 1;
  }
  const ue = [
      [
        "orbita",
        "ORBITA",
        "\u041C\u0430\u0433\u0430\u0437\u0438\u043D \u0443\u043C\u043D\u043E\u0433\u043E \u043A\u043E\u043B\u044C\u0446\u0430-\u0441\u0432\u0435\u0442\u0438\u043B\u044C\u043D\u0438\u043A\u0430 \u0441 3D-\u043A\u043E\u043B\u044C\u0446\u043E\u043C \u043D\u0430 \u0433\u043B\u0430\u0432\u043D\u043E\u043C \u044D\u043A\u0440\u0430\u043D\u0435.",
      ],
      [
        "layer",
        "\u0421\u041B\u041E\u0419",
        "\u0421\u0442\u0443\u0434\u0438\u044F 3D-\u0441\u0430\u0439\u0442\u043E\u0432: \u0441\u043B\u043E\u0438\u0441\u0442\u0430\u044F \u0444\u0438\u0433\u0443\u0440\u0430, \u043A\u043E\u0442\u043E\u0440\u0430\u044F \u0434\u0432\u0438\u0436\u0435\u0442\u0441\u044F.",
      ],
      [
        "shield",
        "\u0429\u0438\u0442-\u041A\u043E\u043D\u0442\u0443\u0440",
        "\u0421\u0435\u0440\u0432\u0438\u0441 \u0437\u0430\u0449\u0438\u0442\u044B \u0441\u0430\u0439\u0442\u043E\u0432: \u0441\u0444\u0435\u0440\u0430 \u0438\u0437 \u0442\u043E\u0447\u0435\u043A \u0438 \u043F\u043E\u043D\u044F\u0442\u043D\u044B\u0435 \u0442\u0430\u0440\u0438\u0444\u044B.",
      ],
      [
        "tunnel",
        "\u0422\u0423\u041D\u041D\u0415\u041B\u042C",
        "VPN-\u0441\u0435\u0440\u0432\u0438\u0441 \u0441 3D-\u0433\u043E\u0440\u043E\u0434\u043E\u043C \u0438 \u0436\u0438\u0432\u044B\u043C \u0441\u0442\u0430\u0442\u0443\u0441\u043E\u043C \u043F\u043E\u0434\u043A\u043B\u044E\u0447\u0435\u043D\u0438\u044F.",
      ],
      [
        "neon",
        "\u041B\u0423\u0427.\u043D\u0435\u043E\u043D",
        "\u041D\u0435\u043E\u043D\u043E\u0432\u044B\u0435 \u0432\u044B\u0432\u0435\u0441\u043A\u0438 \u043D\u0430 \u0437\u0430\u043A\u0430\u0437 \u0441 \u0436\u0438\u0432\u044B\u043C \u0441\u0432\u0435\u0447\u0435\u043D\u0438\u0435\u043C.",
      ],
      [
        "quiet",
        "\u0422\u0438\u0445\u0438\u0439 \u0431\u043E\u0440",
        "\u0414\u043E\u043C\u0438\u043A\u0438 \u0432 \u043B\u0435\u0441\u0443: \u0437\u0430\u043A\u0430\u0442, \u0431\u0440\u043E\u043D\u0438\u0440\u043E\u0432\u0430\u043D\u0438\u0435 \u0438 \u043F\u043E\u0438\u0441\u043A \u043F\u043E \u0434\u0430\u0442\u0430\u043C.",
      ],
      [
        "bor1",
        "\u0414\u043E\u043C\u0438\u043A \xAB\u0417\u0432\u0451\u0437\u0434\u043D\u044B\u0439\xBB",
        "\u0421\u0442\u0440\u0430\u043D\u0438\u0446\u0430 \u0434\u043E\u043C\u0438\u043A\u0430 \u0441 \u0444\u043E\u0440\u043C\u043E\u0439 \u0431\u0440\u043E\u043D\u0438\u0440\u043E\u0432\u0430\u043D\u0438\u044F \u0438 \u0440\u0430\u0441\u0447\u0451\u0442\u043E\u043C \u0446\u0435\u043D\u044B.",
      ],
      [
        "bor2",
        "\u0412\u044B\u0431\u0435\u0440\u0438\u0442\u0435 \u0441\u0432\u043E\u0439 \u0434\u043E\u043C\u0438\u043A",
        "\u041A\u0430\u0442\u0430\u043B\u043E\u0433 \u0434\u043E\u043C\u0438\u043A\u043E\u0432 \u0441 \u0446\u0435\u043D\u0430\u043C\u0438 \u0438 \u043A\u043D\u043E\u043F\u043A\u043E\u0439 \xAB\u0421\u043C\u043E\u0442\u0440\u0435\u0442\u044C\xBB.",
      ],
      [
        "water",
        "\u0412\u044B\u0441\u043E\u0442\u0430 1200",
        "\u0413\u043E\u0440\u043D\u0430\u044F \u0432\u043E\u0434\u0430: \u043F\u0435\u0439\u0437\u0430\u0436 \u0441 \u043F\u0443\u0437\u044B\u0440\u044F\u043C\u0438 \u0438 \u0434\u043E\u0441\u0442\u0430\u0432\u043A\u043E\u0439.",
      ],
      [
        "green",
        "\u0417\u0435\u043B\u0451\u043D\u044B\u0439 \u043A\u043E\u0434",
        "\u042D\u043A\u043E\u0442\u0435\u0445\u043D\u043E\u043B\u043E\u0433\u0438\u0438: \u043A\u0430\u043C\u0435\u043D\u043D\u044B\u0439 \u0448\u0430\u0440, \u043A\u043E\u0442\u043E\u0440\u044B\u0439 \u0437\u0430\u0440\u0430\u0441\u0442\u0430\u0435\u0442 \u0437\u0435\u043B\u0435\u043D\u044C\u044E.",
      ],
      [
        "house",
        "\u041B\u0438\u043D\u0438\u044F \u0441\u0432\u0435\u0442\u0430",
        "\u0411\u044E\u0440\u043E \u043F\u0440\u043E\u0435\u043A\u0442\u0438\u0440\u043E\u0432\u0430\u043D\u0438\u044F \u0447\u0430\u0441\u0442\u043D\u044B\u0445 \u0434\u043E\u043C\u043E\u0432 \u0441 \u0438\u0437\u043E\u043C\u0435\u0442\u0440\u0438\u0435\u0439.",
      ],
      [
        "coffee",
        "\u0422\u0451\u043F\u043B\u043E\u0435 \u0437\u0435\u0440\u043D\u043E",
        "\u041E\u0431\u0436\u0430\u0440\u043A\u0430 \u043A\u043E\u0444\u0435: \u0442\u0451\u043F\u043B\u044B\u0435 \u0446\u0432\u0435\u0442\u0430 \u0438 3D-\u0437\u0435\u0440\u043D\u043E.",
      ],
    ],
    ft = x("#rail"),
    _ = x("#stage"),
    At = ue.map(([t, e, n]) => {
      const r = document.createElement("button"),
        a = new Image();
      return (
        (a.src = "" + t + ".webp"),
        (a.alt = "\u0421\u0430\u0439\u0442 \xAB" + e + "\xBB"),
        (a.decoding = "async"),
        (a.draggable = !1),
        (r.className = "card"),
        r.setAttribute("aria-label", e),
        r.append(a),
        (r.dataset.f = t),
        (r.dataset.t = e),
        (r.dataset.d = n),
        ft.append(r),
        r
      );
    });
  let J = 0,
    F = 0,
    Pt = 0,
    ht = !1,
    Rt = 0,
    Tt = 0,
    $ = -1;
  const pt = () => Math.max(0, ft.scrollWidth - _.clientWidth);
  _.addEventListener("pointerdown", (t) => {
    (ht = !0), (Rt = t.clientX), (Tt = 0), (Pt = 0);
  }),
    addEventListener("pointermove", (t) => {
      if (!ht) return;
      const e = t.clientX - Rt;
      (Rt = t.clientX),
        (Tt += Math.abs(e)),
        (Pt = e),
        (F = Math.min(pt() + 80, Math.max(-80, F - e)));
    }),
    addEventListener("pointerup", () => {
      ht && ((ht = !1), (F = Math.min(pt(), Math.max(0, F - Pt * 9))));
    }),
    _.addEventListener(
      "wheel",
      (t) => {
        Math.abs(t.deltaX) > Math.abs(t.deltaY) &&
          (t.preventDefault(), (F = Math.min(pt(), Math.max(0, F + t.deltaX))));
      },
      { passive: !1 },
    ),
    new IntersectionObserver((t) => {
      t[0].isIntersecting && $ < 0 && ($ = performance.now());
    }).observe(_);
  const I = x("#view"),
    oe = x("#vx");
  let St;
  const kt = () => {
    I.classList.remove("open"),
      setTimeout(() => {
        I.hidden = !0;
      }, 350),
      St && St.focus();
  };
  At.forEach((t) =>
    t.addEventListener("click", () => {
      Tt > 6 ||
        ((St = t),
        (x("#vi").src = "" + t.dataset.f + ".webp"),
        (x("#vi").alt = "\u0421\u0430\u0439\u0442 \xAB" + t.dataset.t + "\xBB"),
        (x("#vt").textContent = t.dataset.t),
        (x("#vd").textContent = t.dataset.d),
        (I.hidden = !1),
        requestAnimationFrame(() => {
          I.classList.add("open"), oe.focus();
        }));
    }),
  ),
    (oe.onclick = kt),
    I.addEventListener("click", (t) => {
      t.target === I && kt();
    }),
    addEventListener("keydown", (t) => {
      t.key === "Escape" && !I.hidden && kt();
    });
  function ye(t) {
    (J += (F - J) * 0.1),
      (ft.style.transform = "translate3d(" + -J + "px,0,0)");
    const e = _.clientWidth / 2;
    At.forEach((n, r) => {
      const a = $ < 0 ? 0 : Math.min(1, Math.max(0, (t - $ - r * 90) / 900)),
        i = 1 - Math.pow(1 - a, 3),
        l = (n.offsetLeft + n.offsetWidth / 2 - J - e) / _.clientWidth,
        s = Math.min(1.2, Math.abs(l));
      (n.style.opacity = i * Math.max(0.1, 1 - 0.95 * s)),
        (n.style.transform =
          "translate3d(" +
          (1 - i) * 260 +
          "px,0,0) rotateY(" +
          (-l * 30 + (1 - i) * 40) +
          "deg) scale(" +
          (1.08 - 0.25 * s) +
          ")");
    });
  }
  const Q = [...document.querySelectorAll(".wcard")];
  if (
    (Q.forEach((t) => {
      t.addEventListener("pointermove", (e) => {
        const n = t.getBoundingClientRect();
        t.style.setProperty(
          "--ry",
          ((e.clientX - n.left) / n.width - 0.5) * 8 + "deg",
        ),
          t.style.setProperty(
            "--rx",
            -((e.clientY - n.top) / n.height - 0.5) * 6 + "deg",
          ),
          Q.forEach((r) => r.classList.remove("on"));
      }),
        t.addEventListener("pointerleave", () => {
          t.style.setProperty("--rx", "0deg"),
            t.style.setProperty("--ry", "0deg");
        });
    }),
    Q.forEach((t) => {
      t.addEventListener("pointermove", (e) => {
        const n = t.getBoundingClientRect();
        t.style.setProperty("--px", ((e.clientX - n.left) / n.width - 0.5) * 2),
          t.style.setProperty(
            "--py",
            ((e.clientY - n.top) / n.height - 0.5) * 2,
          );
      }),
        t.addEventListener("pointerleave", () => {
          t.style.setProperty("--px", 0), t.style.setProperty("--py", 0);
        });
    }),
    matchMedia("(hover:none)").matches)
  ) {
    const t = x(".grid");
    let e = 0;
    const n = () => {
      e = 0;
      const r = innerHeight / 2,
        a = t.getBoundingClientRect();
      let i = null,
        l = 1e9;
      Q.forEach((s) => {
        const d = s.getBoundingClientRect(),
          p = Math.abs(d.top + d.height / 2 - r);
        p < l && ((l = p), (i = s));
      }),
        Q.forEach((s) =>
          s.classList.toggle(
            "on",
            s === i && a.top < innerHeight && a.bottom > 0,
          ),
        );
    };
    addEventListener(
      "scroll",
      () => {
        e || (e = requestAnimationFrame(n));
      },
      { passive: !0 },
    ),
      n();
  }
  const mt = [...document.querySelectorAll(".row")];
  if (
    (mt.forEach((t) =>
      t.addEventListener("pointerenter", () =>
        mt.forEach((e) => e.classList.remove("on")),
      ),
    ),
    matchMedia("(hover:none)").matches)
  ) {
    const t = x(".plist");
    let e = 0;
    const n = () => {
      e = 0;
      const r = innerHeight / 2,
        a = t.getBoundingClientRect();
      let i = null,
        l = 1e9;
      mt.forEach((s) => {
        const d = s.getBoundingClientRect(),
          p = Math.abs(d.top + d.height / 2 - r);
        p < l && ((l = p), (i = s));
      }),
        mt.forEach((s) =>
          s.classList.toggle(
            "on",
            s === i &&
              a.top < innerHeight * 0.8 &&
              a.bottom > innerHeight * 0.2,
          ),
        );
    };
    addEventListener(
      "scroll",
      () => {
        e || (e = requestAnimationFrame(n));
      },
      { passive: !0 },
    ),
      n();
  }
  const ge = { "#d3": "p3", "#dsec": "psec", "#dsites": "psites" };
  let T = null;
  function xe(t) {
    const e = document.getElementById(t);
    if (e) {
      T && ut(),
        (T = e),
        (e.hidden = !1),
        (document.documentElement.style.overflow = "hidden"),
        document.documentElement.classList.add("pop"),
        requestAnimationFrame(() => {
          e.classList.add("open"),
            dispatchEvent(new Event("resize")),
            (e.scrollTop = 0),
            e.querySelector(".pback").focus();
        });
      try {
        history.pushState({ p: t }, "");
      } catch {}
    }
  }
  function ut() {
    if (!T) return;
    const t = T;
    (T = null),
      t.classList.remove("open"),
      setTimeout(() => {
        (!T || T !== t) && (t.hidden = !0);
      }, 380),
      (document.documentElement.style.overflow = ""),
      document.documentElement.classList.remove("pop"),
      t.id === "p3" && vt.pause(),
      t.id === "psites" && (($ = -1), (F = J = 0));
  }
  document.querySelectorAll(".wcard").forEach((t) =>
    t.addEventListener("click", (e) => {
      const n = ge[t.getAttribute("href")];
      n && (e.preventDefault(), xe(n));
    }),
  ),
    document.querySelectorAll(".pback").forEach((t) =>
      t.addEventListener("click", () => {
        try {
          if (history.state && history.state.p) {
            history.back();
            return;
          }
        } catch {}
        ut();
      }),
    ),
    addEventListener("popstate", () => ut()),
    addEventListener("keydown", (t) => {
      t.key === "Escape" && T && I.hidden && ut();
    });
  const Ct = x("#ballbtn");
  function be() {
    const t = x("#ball");
    let e = null;
    try {
      e = t.getContext("webgl2", {
        alpha: !0,
        premultipliedAlpha: !0,
        antialias: !1,
      });
    } catch {}
    const n = () => {
      (t.hidden = !0), (Ct.hidden = !1);
    };
    if (!e) return n();
    const r = `#version 300 es
in vec2 p;void main(){gl_Position=vec4(p,0,1);}`,
      a = `#version 300 es
precision highp float;
uniform vec2 res;uniform float t;uniform mat3 R;uniform vec4 B[16];
out vec4 o;
float smin(float a,float b,float k){float h=max(k-abs(a-b),0.)/k;return min(a,b)-h*h*k*.25;}
float cap(vec3 p,vec3 a,vec3 b,float r){vec3 pa=p-a,ba=b-a;float h=clamp(dot(pa,ba)/dot(ba,ba),0.,1.);return length(pa-ba*h)-r;}
float blob(vec3 p){
 p+=.05*vec3(sin(p.y*4.+1.),sin(p.z*4.+2.),sin(p.x*4.+.5));
 float d=length(p)-.5;
 for(int i=0;i<8;i++){vec3 w=.02*vec3(sin(t*.8+float(i)*2.1),sin(t*.7+float(i)),cos(t*.9+float(i)*1.7));d=smin(d,cap(p,B[i*2].xyz+w,B[i*2+1].xyz+w,B[i*2].w*1.08),.13);}
 d=-smin(-d,length(p-vec3(-.25,.15,-.6))-.17,.07);
 d=-smin(-d,length(p-vec3(-.1,-.35,-.65))-.14,.06);
 return d;}
const float P=.022,H=.0082;
float lay(vec3 p){return abs(mod(p.y,P)-.5*P);}
float map(vec3 p){return max(blob(p),lay(p)-H);}
vec3 nrm(vec3 p,int w){vec2 e=vec2(.0015,-.0015);if(w==0)return normalize(e.xyy*map(p+e.xyy)+e.yyx*map(p+e.yyx)+e.yxy*map(p+e.yxy)+e.xxx*map(p+e.xxx));return normalize(e.xyy*blob(p+e.xyy)+e.yyx*blob(p+e.yyx)+e.yxy*blob(p+e.yxy)+e.xxx*blob(p+e.xxx));}
float shadow(vec3 ro,vec3 rd){float r=1.,t=.04;for(int i=0;i<30;i++){float h=blob(ro+rd*t);r=min(r,7.*h/t);t+=clamp(h,.02,.14);if(r<.02||t>2.8)break;}return clamp(r,0.,1.);}
void main(){
 vec2 uv=(gl_FragCoord.xy-.5*res)/min(res.x,res.y);
 vec3 ro=vec3(0,0,-4.1),rd=normalize(vec3(uv*.9,1.5));
 vec3 O=R*ro,D=R*rd;
 float b=dot(O,D),c=dot(O,O)-2.4,disc=b*b-c,hit=-1.;
 if(disc>=0.){float tt=max(-b-sqrt(disc),0.);for(int i=0;i<260;i++){float d=map(O+D*tt);if(d<.001){hit=tt;break;}tt+=d*.8;if(tt>6.)break;}}
 if(hit<0.){
  float a=0.;if(rd.y<-.02){float tp=(-1.18-ro.y)/rd.y;vec3 q=ro+rd*tp;a=.8*exp(-(pow(q.x-.12,2.)/1.1+pow(q.z+.05,2.)/.65)*1.4);}
  o=vec4(vec3(.04,0.,.09)*a,a);return;}
 vec3 p=O+D*hit,nf=nrm(p,0),nb=nrm(p,1),n=normalize(mix(nb,nf,.4)),V=-D;
 vec3 Lo=R*normalize(vec3(-.5,.75,-.45)),Uo=R*vec3(0,1,0),Lo2=R*normalize(vec3(.7,-.2,-.6));
 float sh=shadow(p+nb*.03,Lo);
 float ao=0.,sc=1.;for(int i=1;i<6;i++){float h=.035*float(i);ao+=(h-blob(p+nb*h))*sc;sc*=.72;}ao=clamp(1.-2.*ao,0.,1.);
 float df=max(dot(n,Lo),0.)*mix(.18,1.,sh),df2=max(dot(n,Lo2),0.);
 vec3 r=reflect(-V,n);
 float sp=pow(max(dot(n,normalize(Lo+V)),0.),80.)*sh,sp2=pow(max(dot(n,normalize(Lo2+V)),0.),40.);
 float fr=pow(1.-max(dot(n,V),0.),3.);
 vec3 env=mix(vec3(.10,.01,.22),vec3(.95,.5,1.),smoothstep(-.3,.9,dot(r,Uo)));
 vec3 base=vec3(.66,.12,.86);
 vec3 col=base*(.14*ao+.95*df)+vec3(.35,.1,.6)*df2*.45*ao+env*(.12+.4*fr)*ao+vec3(1.,.85,1.)*sp*1.3+vec3(.5,.7,1.)*sp2*.4*ao;
 float q=lay(p),edge=smoothstep(H-.0035,H,q);
 col*=(1.-.55*edge)*mix(.45,1.,ao);
 col=pow(col,vec3(.92));
 o=vec4(col,1.);}`,
      i = (y, w) => {
        const A = e.createShader(y);
        return (
          e.shaderSource(A, w),
          e.compileShader(A),
          e.getShaderParameter(A, e.COMPILE_STATUS) ? A : null
        );
      },
      l = i(e.VERTEX_SHADER, r),
      s = i(e.FRAGMENT_SHADER, a);
    if (!l || !s) return n();
    const d = e.createProgram();
    if (
      (e.attachShader(d, l),
      e.attachShader(d, s),
      e.linkProgram(d),
      !e.getProgramParameter(d, e.LINK_STATUS))
    )
      return n();
    e.useProgram(d);
    const p = e.createBuffer();
    e.bindBuffer(e.ARRAY_BUFFER, p),
      e.bufferData(
        e.ARRAY_BUFFER,
        new Float32Array([-1, -1, 3, -1, -1, 3]),
        e.STATIC_DRAW,
      );
    const o = e.getAttribLocation(d, "p");
    e.enableVertexAttribArray(o),
      e.vertexAttribPointer(o, 2, e.FLOAT, !1, 0, 0);
    const c = [
      0.15, -0.2, -0.35, 0.34, 0.65, -0.1, -0.5, 0, 0.35, 0.4, -0.1, 0.28, 0.6,
      0.45, 0.1, 0, -0.1, 0.6, 0, 0.27, 0.2, 0.65, -0.15, 0, -0.55, 0.5, 0, 0.2,
      -0.4, 0.6, -0.1, 0, -0.65, 0, -0.1, 0.27, -0.6, -0.3, -0.05, 0, -0.35,
      -0.6, -0.1, 0.26, -0.05, -0.65, 0, 0, 0.3, -0.6, 0, 0.25, 0.6, -0.5, 0.1,
      0, 0, 0.1, 0.5, 0.3, 0.3, 0, 0.45, 0,
    ];
    e.uniform4fv(e.getUniformLocation(d, "B"), new Float32Array(c));
    const f = {
      res: e.getUniformLocation(d, "res"),
      t: e.getUniformLocation(d, "t"),
      R: e.getUniformLocation(d, "R"),
    };
    function u(y, w) {
      const A = Math.cos(y),
        tt = Math.sin(y),
        U = Math.cos(w),
        W = Math.sin(w),
        we = [A, 0, tt, 0, 1, 0, -tt, 0, A],
        Ee = [1, 0, 0, 0, U, W, 0, -W, U],
        B = ((Bt, qt) => {
          const ae = [];
          for (let et = 0; et < 3; et++)
            for (let nt = 0; nt < 3; nt++)
              ae.push(
                Bt[et * 3] * qt[nt] +
                  Bt[et * 3 + 1] * qt[3 + nt] +
                  Bt[et * 3 + 2] * qt[6 + nt],
              );
          return ae;
        })(we, Ee);
      return new Float32Array([
        B[0],
        B[3],
        B[6],
        B[1],
        B[4],
        B[7],
        B[2],
        B[5],
        B[8],
      ]);
    }
    let h = 0.55,
      g = 0.3,
      L = 0.004,
      E = 0,
      S = !1,
      Z = 0,
      m = 0,
      v = 1,
      z = !1,
      P = 0,
      X = 0,
      b = 0,
      R = 0;
    t.addEventListener("pointerdown", (y) => {
      (S = !0),
        (Z = y.clientX),
        (m = y.clientY),
        t.setPointerCapture(y.pointerId),
        (t.style.cursor = "grabbing");
    }),
      t.addEventListener("pointermove", (y) => {
        if (!S) return;
        const w = y.clientX - Z,
          A = y.clientY - m;
        (L = w * 0.012),
          (E = A * 0.012),
          (h += L),
          (g += E),
          (Z = y.clientX),
          (m = y.clientY);
      });
    const k = () => {
      (S = !1), (t.style.cursor = "");
    };
    t.addEventListener("pointerup", k),
      t.addEventListener("pointercancel", k),
      new IntersectionObserver((y) => (z = y[0].isIntersecting)).observe(t);
    function Y(y) {
      if ((requestAnimationFrame(Y), !z || document.hidden)) {
        X = y;
        return;
      }
      const w = Math.min(0.05, (y - X) / 1e3 || 0.016);
      (X = y),
        (P += w),
        S || ((h += L), (g += E), (L += (0.004 - L) * 0.03), (E *= 0.95)),
        (b += w),
        ++R === 45 &&
          (b / R > 0.042 && v > 0.45 && (v *= 0.8), (b = 0), (R = 0));
      const A = Math.min(devicePixelRatio || 1, 1.5) * v,
        tt = t.getBoundingClientRect(),
        U = Math.max(2, Math.round(tt.width * A)),
        W = Math.max(2, Math.round(tt.height * A));
      (t.width !== U || t.height !== W) && ((t.width = U), (t.height = W)),
        e.viewport(0, 0, U, W),
        e.clearColor(0, 0, 0, 0),
        e.clear(e.COLOR_BUFFER_BIT),
        e.uniform2f(f.res, U, W),
        e.uniform1f(f.t, P),
        e.uniformMatrix3fv(f.R, !1, u(h, g)),
        e.drawArrays(e.TRIANGLES, 0, 3);
    }
    requestAnimationFrame(Y);
  }
  Ct.addEventListener(
    "click",
    () => {
      (Ct.hidden = !0), (x("#ball").hidden = !1), be();
    },
    { once: !0 },
  );
  const O = x(".vid3d"),
    vt = x("#vid");
  x("#p3").addEventListener("pointermove", (t) => {
    if (O.classList.contains("play")) return;
    const e = O.getBoundingClientRect(),
      n = (t.clientX - (e.left + e.width / 2)) / innerWidth,
      r = (t.clientY - (e.top + e.height / 2)) / innerHeight;
    O.style.setProperty("--vy", -14 - n * 24 + "deg"),
      O.style.setProperty("--vx", 5 - r * 16 + "deg");
  }),
    vt.addEventListener("play", () => O.classList.add("play")),
    vt.addEventListener("pause", () => O.classList.remove("play")),
    vt.addEventListener("ended", () => O.classList.remove("play")),
    (() => {
      if (!matchMedia("(hover:hover)").matches) return;
      const t = x(".hero h1"),
        e = t.textContent;
      t.textContent = "";
      const n = [...e].map((i) => {
          const l = document.createElement("span");
          return (
            i === " "
              ? (l.className = "sp")
              : ((l.className = "ch"), (l.textContent = i)),
            l.setAttribute("aria-hidden", "true"),
            t.appendChild(l),
            l
          );
        }),
        r = x(".hero"),
        a = x(".t3d");
      r.addEventListener("pointermove", (i) => {
        if (i.pointerType !== "mouse") return;
        const l = t.getBoundingClientRect(),
          s =
            i.clientX > l.left - 30 &&
            i.clientX < l.right + 30 &&
            i.clientY > l.top - 30 &&
            i.clientY < l.bottom + 30;
        a.classList.toggle("hov", s);
        const d = n.map((p) =>
          p.className === "sp" ? null : p.getBoundingClientRect(),
        );
        n.forEach((p, o) => {
          const c = d[o];
          c &&
            p.style.setProperty(
              "--lx",
              s ? i.clientX - c.left + "px" : "-999px",
            );
        });
      }),
        r.addEventListener("pointerleave", () => {
          a.classList.remove("hov"),
            n.forEach((i) => i.style.setProperty("--lx", "-999px"));
        });
    })();
  let Ft = 0;
  function zt(t) {
    if (document.hidden) {
      (Ft = t), requestAnimationFrame(zt);
      return;
    }
    const e = Math.min(0.05, (t - Ft) / 1e3 || 0.016);
    Ft = t;
    for (const n of Xt) {
      const r = n.st;
      r.vis &&
        ((r.t += e),
        r.d ||
          ((r.vy += (r.base - r.vy) * 0.03),
          (r.vx *= 0.95),
          (r.ay += r.vy),
          (r.ax += r.vx * 0.5)),
        r.free || (r.ax = Math.min(1.3, Math.max(-1.3, r.ax))),
        n.c.clearRect(0, 0, r.w, r.h),
        n.draw(n.c, r));
    }
    me(t), x("#psites").hidden || ye(t), requestAnimationFrame(zt);
  }
  requestAnimationFrame(zt);
})();
