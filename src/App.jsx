import { useState } from "react";

const CSS = `
@import url('https://fonts.googleapis.com/css2?family=Sora:wght@400;500;600;700&family=Fraunces:opsz,wght@9..144,400;9..144,600&display=swap');

*, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

body {
  font-family: 'Sora', sans-serif;
  background: #F5F2ED;
  color: #1A1A1A;
  min-height: 100vh;
}

/* ── Header ── */
.hdr {
  background: #1C3D2A;
  color: #fff;
  padding: 0 20px;
  height: 60px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  position: sticky;
  top: 0;
  z-index: 50;
}
.logo {
  font-family: 'Fraunces', serif;
  font-size: 18px;
  font-weight: 600;
  letter-spacing: -0.2px;
}
.logo em { color: #C8873A; font-style: normal; }
.hdr-nav { display: flex; gap: 4px; }
.nav-pill {
  background: transparent;
  border: 1px solid rgba(255,255,255,0.2);
  color: rgba(255,255,255,0.65);
  padding: 5px 14px;
  border-radius: 20px;
  cursor: pointer;
  font-family: 'Sora', sans-serif;
  font-size: 13px;
  transition: all .18s;
}
.nav-pill.on, .nav-pill:hover {
  background: rgba(255,255,255,0.12);
  color: #fff;
  border-color: rgba(255,255,255,0.38);
}
.cart-pill {
  background: #C8873A;
  border: none;
  color: #fff;
  padding: 7px 15px;
  border-radius: 20px;
  cursor: pointer;
  font-family: 'Sora', sans-serif;
  font-size: 13px;
  font-weight: 500;
  display: flex;
  align-items: center;
  gap: 6px;
  transition: opacity .15s;
}
.cart-pill:hover { opacity: .88; }
.cart-badge {
  background: #fff;
  color: #C8873A;
  border-radius: 50%;
  width: 18px;
  height: 18px;
  font-size: 11px;
  font-weight: 700;
  display: flex;
  align-items: center;
  justify-content: center;
}

/* ── Store ── */
.store { max-width: 1060px; margin: 0 auto; padding: 24px 20px; }
.toolbar { display: flex; gap: 10px; flex-wrap: wrap; margin-bottom: 22px; }
.search {
  flex: 1;
  min-width: 180px;
  padding: 9px 14px;
  border: 1.5px solid #E0DAD1;
  border-radius: 10px;
  font-family: 'Sora', sans-serif;
  font-size: 14px;
  background: #fff;
  outline: none;
}
.search:focus { border-color: #1C3D2A; }
.flt {
  padding: 7px 14px;
  border: 1.5px solid #E0DAD1;
  border-radius: 20px;
  background: #fff;
  cursor: pointer;
  font-family: 'Sora', sans-serif;
  font-size: 13px;
  color: #737373;
  white-space: nowrap;
  transition: all .16s;
}
.flt.on { background: #1C3D2A; color: #fff; border-color: #1C3D2A; }
.grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(185px, 1fr)); gap: 14px; }

/* ── Product Card ── */
.pcard {
  background: #fff;
  border-radius: 14px;
  border: 1.5px solid #E0DAD1;
  overflow: hidden;
  transition: transform .18s, box-shadow .18s;
}
.pcard:hover { transform: translateY(-3px); box-shadow: 0 6px 20px rgba(0,0,0,.07); }
.pcard-img {
  background: #EEE9E1;
  height: 110px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 48px;
}
.pcard-body { padding: 11px 12px; }
.pcard-name { font-size: 13px; font-weight: 600; line-height: 1.3; margin-bottom: 2px; }
.pcard-cat { font-size: 11px; color: #888; margin-bottom: 8px; }
.pcard-foot { display: flex; align-items: center; justify-content: space-between; }
.pcard-price { font-family: 'Fraunces', serif; font-size: 16px; font-weight: 600; color: #1C3D2A; }
.add-btn {
  background: #1C3D2A;
  color: #fff;
  border: none;
  width: 28px;
  height: 28px;
  border-radius: 8px;
  cursor: pointer;
  font-size: 19px;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: transform .12s, background .12s;
}
.add-btn:hover { background: #255038; transform: scale(1.1); }
.stock-dot { width: 7px; height: 7px; border-radius: 50%; }
.out-lbl { font-size: 11px; color: #DC2626; font-weight: 600; }

/* ── Cart Overlay ── */
.overlay {
  position: fixed;
  inset: 0;
  background: rgba(0,0,0,.38);
  z-index: 100;
  animation: fadeIn .18s ease;
}
.cart-drawer {
  position: fixed;
  top: 0; right: 0;
  width: 340px;
  height: 100%;
  background: #fff;
  z-index: 101;
  display: flex;
  flex-direction: column;
  animation: slideIn .22s ease;
  box-shadow: -4px 0 28px rgba(0,0,0,.12);
}
@keyframes fadeIn { from { opacity: 0; } to { opacity: 1; } }
@keyframes slideIn { from { transform: translateX(100%); } to { transform: translateX(0); } }
@keyframes slideUp { from { transform: translateY(18px); opacity: 0; } to { transform: translateY(0); opacity: 1; } }

.drw-hdr {
  padding: 18px 18px 14px;
  border-bottom: 1.5px solid #EAE5DC;
  display: flex;
  align-items: center;
  justify-content: space-between;
}
.drw-title { font-family: 'Fraunces', serif; font-size: 17px; font-weight: 600; }
.close-btn {
  background: none; border: none; cursor: pointer;
  font-size: 19px; color: #888; line-height: 1;
}
.cart-list { flex: 1; overflow-y: auto; padding: 14px 18px; }
.cart-item {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 9px 0;
  border-bottom: 1px solid #F0EBE3;
}
.ci-emoji { font-size: 26px; width: 36px; text-align: center; }
.ci-info { flex: 1; }
.ci-name { font-size: 13px; font-weight: 500; }
.ci-price { font-size: 11px; color: #888; }
.qty-row { display: flex; align-items: center; gap: 6px; }
.qty-btn {
  background: #F5F2ED;
  border: 1px solid #E0DAD1;
  width: 24px; height: 24px;
  border-radius: 6px;
  cursor: pointer;
  font-size: 15px;
  font-weight: 600;
  display: flex; align-items: center; justify-content: center;
  transition: all .13s;
}
.qty-btn:hover { background: #1C3D2A; color: #fff; border-color: #1C3D2A; }
.qty-n { font-size: 14px; font-weight: 600; min-width: 16px; text-align: center; }
.drw-foot { padding: 14px 18px; border-top: 1.5px solid #EAE5DC; }
.drw-total { display: flex; justify-content: space-between; font-weight: 600; margin-bottom: 12px; }
.drw-total-val { font-family: 'Fraunces', serif; font-size: 17px; color: #1C3D2A; }
.big-btn {
  width: 100%;
  background: #1C3D2A;
  color: #fff;
  border: none;
  padding: 13px;
  border-radius: 11px;
  font-family: 'Sora', sans-serif;
  font-size: 14px;
  font-weight: 600;
  cursor: pointer;
  transition: background .15s;
}
.big-btn:hover { background: #255038; }
.big-btn:disabled { opacity: .45; cursor: default; }

/* ── Modal ── */
.modal-bg {
  position: fixed;
  inset: 0;
  background: rgba(0,0,0,.45);
  z-index: 200;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 20px;
  animation: fadeIn .18s;
}
.modal {
  background: #fff;
  border-radius: 18px;
  padding: 26px;
  width: 100%;
  max-width: 420px;
  animation: slideUp .22s ease;
}
.modal-title { font-family: 'Fraunces', serif; font-size: 21px; font-weight: 600; margin-bottom: 18px; }
.fgrp { margin-bottom: 12px; }
.flbl { display: block; font-size: 11px; font-weight: 600; color: #888; text-transform: uppercase; letter-spacing: .5px; margin-bottom: 5px; }
.finp {
  width: 100%;
  padding: 9px 13px;
  border: 1.5px solid #E0DAD1;
  border-radius: 10px;
  font-family: 'Sora', sans-serif;
  font-size: 14px;
  outline: none;
  transition: border-color .15s;
  background: #fff;
}
.finp:focus { border-color: #1C3D2A; }
.modal-row { display: flex; gap: 8px; margin-top: 18px; }
.ghost-btn {
  flex: 1;
  padding: 11px;
  border: 1.5px solid #E0DAD1;
  border-radius: 10px;
  background: none;
  cursor: pointer;
  font-family: 'Sora', sans-serif;
  font-size: 14px;
  color: #737373;
  transition: all .15s;
}
.ghost-btn:hover { border-color: #1C3D2A; color: #1C3D2A; }
.main-btn {
  flex: 2;
  padding: 11px;
  border: none;
  border-radius: 10px;
  background: #1C3D2A;
  color: #fff;
  cursor: pointer;
  font-family: 'Sora', sans-serif;
  font-size: 14px;
  font-weight: 600;
  transition: background .15s;
}
.main-btn:hover { background: #255038; }
.main-btn:disabled { opacity: .45; cursor: default; }

/* ── Success ── */
.success-box { text-align: center; padding: 8px 0; }
.success-icon { font-size: 46px; margin-bottom: 12px; }
.success-h { font-family: 'Fraunces', serif; font-size: 22px; font-weight: 600; color: #1C3D2A; margin-bottom: 8px; }
.success-p { font-size: 13px; color: #737373; line-height: 1.65; margin-bottom: 18px; }

/* ── WhatsApp fab ── */
.wa-fab {
  position: fixed;
  bottom: 22px; right: 22px;
  background: #25D366;
  color: #fff;
  border: none;
  width: 50px; height: 50px;
  border-radius: 50%;
  cursor: pointer;
  font-size: 22px;
  display: flex; align-items: center; justify-content: center;
  box-shadow: 0 4px 14px rgba(37,211,102,.35);
  z-index: 49;
  transition: transform .18s, box-shadow .18s;
}
.wa-fab:hover { transform: scale(1.1); box-shadow: 0 6px 18px rgba(37,211,102,.45); }

/* ── Admin ── */
.admin { max-width: 1060px; margin: 0 auto; padding: 24px 20px; }
.stats-row { display: grid; grid-template-columns: repeat(4, 1fr); gap: 12px; margin-bottom: 20px; }
.stat-card {
  background: #fff;
  border: 1.5px solid #E0DAD1;
  border-radius: 13px;
  padding: 16px 18px;
}
.stat-lbl { font-size: 12px; color: #888; margin-bottom: 5px; }
.stat-val { font-family: 'Fraunces', serif; font-size: 28px; font-weight: 600; }
.sv-red { color: #DC2626; }
.sv-orange { color: #D97706; }
.sv-green { color: #16A34A; }
.sv-default { color: #1C3D2A; }
.tab-row {
  display: flex;
  gap: 4px;
  background: #fff;
  border: 1.5px solid #E0DAD1;
  border-radius: 12px;
  padding: 4px;
  width: fit-content;
  margin-bottom: 20px;
}
.tab-btn {
  padding: 7px 18px;
  border: none;
  border-radius: 8px;
  background: none;
  cursor: pointer;
  font-family: 'Sora', sans-serif;
  font-size: 13px;
  font-weight: 500;
  color: #888;
  transition: all .16s;
}
.tab-btn.on { background: #1C3D2A; color: #fff; }
.acard {
  background: #fff;
  border-radius: 14px;
  border: 1.5px solid #E0DAD1;
  overflow: hidden;
}
.acard-hdr {
  padding: 14px 18px;
  border-bottom: 1.5px solid #EAE5DC;
  display: flex;
  align-items: center;
  justify-content: space-between;
}
.acard-title { font-family: 'Fraunces', serif; font-size: 16px; font-weight: 600; }
.add-pill {
  background: #1C3D2A;
  color: #fff;
  border: none;
  padding: 7px 14px;
  border-radius: 8px;
  cursor: pointer;
  font-family: 'Sora', sans-serif;
  font-size: 13px;
  font-weight: 500;
  transition: background .15s;
}
.add-pill:hover { background: #255038; }
.ptable { width: 100%; border-collapse: collapse; }
.ptable th {
  text-align: left;
  font-size: 11px;
  font-weight: 600;
  color: #888;
  text-transform: uppercase;
  letter-spacing: .5px;
  padding: 9px 18px;
  background: #FAF8F5;
  border-bottom: 1px solid #EAE5DC;
}
.ptable td {
  padding: 11px 18px;
  font-size: 13px;
  border-bottom: 1px solid #F3EFE8;
  vertical-align: middle;
}
.ptable tr:last-child td { border-bottom: none; }
.ptable tr:hover td { background: #FAF8F5; }
.spill {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  padding: 3px 9px;
  border-radius: 20px;
  font-size: 12px;
  font-weight: 600;
}
.sp-green { background: #DCFCE7; color: #16A34A; }
.sp-orange { background: #FEF3C7; color: #D97706; }
.sp-red { background: #FEE2E2; color: #DC2626; }
.sp-dot { width: 5px; height: 5px; border-radius: 50%; background: currentColor; }
.act-btn {
  background: none;
  border: 1px solid #E0DAD1;
  padding: 3px 9px;
  border-radius: 6px;
  cursor: pointer;
  font-size: 12px;
  color: #737373;
  font-family: 'Sora', sans-serif;
  transition: all .13s;
  margin-right: 4px;
}
.act-btn:hover { border-color: #1C3D2A; color: #1C3D2A; }
.act-btn.danger:hover { border-color: #DC2626; color: #DC2626; }

/* ── Stock tab ── */
.alert-banner {
  background: #FEF3C7;
  border: 1.5px solid #FDE68A;
  border-radius: 11px;
  padding: 11px 15px;
  margin-bottom: 14px;
  font-size: 13px;
  color: #92400E;
}
.stock-row {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 11px 18px;
  border-bottom: 1px solid #F3EFE8;
}
.stock-row:last-child { border-bottom: none; }
.sr-info { flex: 1; display: flex; align-items: center; gap: 10px; }
.sr-emoji { font-size: 22px; }
.sr-name { font-size: 13px; font-weight: 500; }
.adj-sel, .adj-inp {
  padding: 5px 9px;
  border: 1.5px solid #E0DAD1;
  border-radius: 8px;
  font-family: 'Sora', sans-serif;
  font-size: 12px;
  outline: none;
  background: #fff;
}
.adj-inp { width: 60px; text-align: center; }
.adj-inp:focus, .adj-sel:focus { border-color: #1C3D2A; }
.apply-btn {
  background: #1C3D2A;
  color: #fff;
  border: none;
  padding: 6px 12px;
  border-radius: 8px;
  cursor: pointer;
  font-family: 'Sora', sans-serif;
  font-size: 12px;
  font-weight: 500;
  white-space: nowrap;
  transition: background .13s;
}
.apply-btn:hover { background: #255038; }

/* ── Orders tab ── */
.order-row {
  padding: 14px 18px;
  border-bottom: 1px solid #F3EFE8;
}
.order-row:last-child { border-bottom: none; }
.or-hdr { display: flex; align-items: center; justify-content: space-between; margin-bottom: 4px; }
.or-id { font-size: 12px; font-weight: 600; color: #888; }
.or-status { font-size: 11px; font-weight: 600; padding: 3px 9px; border-radius: 20px; }
.st-pending { background: #FEF3C7; color: #D97706; }
.st-done { background: #DCFCE7; color: #16A34A; }
.or-name { font-size: 14px; font-weight: 600; }
.or-sub { font-size: 12px; color: #888; }
.or-foot { display: flex; justify-content: space-between; align-items: center; margin-top: 6px; }
.or-items { font-size: 12px; color: #888; }
.or-total { font-family: 'Fraunces', serif; font-size: 15px; font-weight: 600; color: #1C3D2A; }

.empty { text-align: center; padding: 36px 20px; color: #aaa; }
.empty-ico { font-size: 36px; margin-bottom: 10px; }

@media (max-width: 640px) {
  .hdr { padding: 0 14px; height: 54px; }
  .logo { font-size: 15px; }
  .nav-pill { font-size: 12px; padding: 4px 10px; }
  .cart-pill { font-size: 12px; padding: 5px 11px; }
  .store, .admin { padding: 14px 12px; }
  .stats-row { grid-template-columns: repeat(2, 1fr); gap: 8px; margin-bottom: 14px; }
  .stat-card { padding: 12px 14px; }
  .stat-val { font-size: 22px; }
  .stat-lbl { font-size: 11px; }
  .tab-row { width: 100%; }
  .tab-btn { flex: 1; text-align: center; padding: 7px 8px; font-size: 12px; }
  .toolbar { gap: 6px; }
  .search { font-size: 13px; }
  .flt { font-size: 12px; padding: 5px 10px; }
  .grid { grid-template-columns: repeat(2, 1fr); gap: 10px; }
  .pcard-img { height: 90px; font-size: 38px; }
  .pcard-name { font-size: 12px; }
  .pcard-price { font-size: 14px; }
  .add-btn { width: 26px; height: 26px; font-size: 17px; }
  .cart-drawer { width: 100%; }
  .ptable-wrap { overflow-x: auto; -webkit-overflow-scrolling: touch; }
  .ptable { min-width: 520px; }
  .ptable th, .ptable td { padding: 9px 12px; }
  .stock-row { flex-wrap: wrap; gap: 8px; padding: 12px 14px; }
  .sr-info { width: 100%; }
  .adj-inp { width: 70px; }
  .apply-btn { padding: 7px 14px; }
  .order-row { padding: 12px 14px; }
  .or-foot { flex-direction: column; align-items: flex-start; gap: 8px; }
  .acard-hdr { padding: 12px 14px; flex-wrap: wrap; gap: 8px; }
  .add-pill { font-size: 12px; padding: 6px 12px; }
  .modal { border-radius: 14px; padding: 18px; }
  .modal-title { font-size: 18px; margin-bottom: 14px; }
  .wa-fab { bottom: 16px; right: 16px; width: 46px; height: 46px; font-size: 20px; }
  .drw-hdr { padding: 14px 16px 12px; }
  .cart-list { padding: 12px 16px; }
  .drw-foot { padding: 12px 16px; }
}

@media (max-width: 380px) {
  .grid { grid-template-columns: 1fr 1fr; gap: 8px; }
  .hdr-nav { display: none; }
}
`;

// ── Data ──────────────────────────────────────────────────────────────

const INITIAL_PRODUCTS = [
  { id: 1,  name: "Água Mineral 500ml",    emoji: "💧", price: 3.50, stock: 48, minStock: 20, category: "Bebidas"   },
  { id: 2,  name: "Coca-Cola Lata",        emoji: "🥤", price: 6.00, stock: 15, minStock: 12, category: "Bebidas"   },
  { id: 3,  name: "Suco de Laranja",       emoji: "🍊", price: 8.50, stock: 8,  minStock: 10, category: "Bebidas"   },
  { id: 4,  name: "Café Solúvel",          emoji: "☕", price: 12.0, stock: 7,  minStock: 8,  category: "Bebidas"   },
  { id: 5,  name: "Pão de Forma",          emoji: "🍞", price: 9.90, stock: 4,  minStock: 8,  category: "Padaria"   },
  { id: 6,  name: "Leite Integral 1L",     emoji: "🥛", price: 7.50, stock: 22, minStock: 15, category: "Laticínios"},
  { id: 7,  name: "Iogurte Natural",       emoji: "🫙", price: 5.00, stock: 11, minStock: 8,  category: "Laticínios"},
  { id: 8,  name: "Biscoito Cream Cracker",emoji: "🍪", price: 4.50, stock: 30, minStock: 10, category: "Snacks"    },
  { id: 9,  name: "Chocolate ao Leite",    emoji: "🍫", price: 7.00, stock: 9,  minStock: 10, category: "Snacks"    },
  { id: 10, name: "Arroz Branco 1kg",      emoji: "🍚", price: 6.50, stock: 25, minStock: 15, category: "Mercearia" },
  { id: 11, name: "Feijão Preto 500g",     emoji: "🫘", price: 5.50, stock: 12, minStock: 8,  category: "Mercearia" },
  { id: 12, name: "Macarrão 500g",         emoji: "🍝", price: 4.00, stock: 0,  minStock: 10, category: "Mercearia" },
];

const INITIAL_ORDERS = [
  { id: "PED-001", customer: "Ana Lima",     apt: "Ap. 302 – Torre A", phone: "(11) 99999-0001",
    items: [{ name: "Água Mineral 500ml", qty: 3 }, { name: "Biscoito Cream Cracker", qty: 2 }],
    total: 19.50, status: "pending",   date: "29/05 · 14h32" },
  { id: "PED-002", customer: "Carlos Mendes", apt: "Ap. 501 – Torre B", phone: "(11) 99999-0002",
    items: [{ name: "Leite Integral 1L", qty: 2 }, { name: "Café Solúvel", qty: 1 }],
    total: 27.00, status: "delivered", date: "29/05 · 11h15" },
];

// ── Helpers ───────────────────────────────────────────────────────────

function stockStatus(stock, min) {
  if (stock === 0)          return "esgotado";
  if (stock <= min)         return "critico";
  if (stock <= min * 1.5)   return "atencao";
  return "ok";
}

const STATUS_COLOR = { ok: "#16A34A", atencao: "#D97706", critico: "#DC2626", esgotado: "#DC2626" };
const PILL_CLASS   = { ok: "sp-green", atencao: "sp-orange", critico: "sp-red", esgotado: "sp-red" };
const PILL_LABEL   = { ok: "Saudável", atencao: "Atenção", critico: "Crítico", esgotado: "Esgotado" };
const CATEGORIES   = ["Bebidas", "Padaria", "Laticínios", "Snacks", "Mercearia"];

function fmt(n) { return n.toFixed(2).replace(".", ","); }

// ── Root App ──────────────────────────────────────────────────────────

export default function App() {
  const [view,       setView]       = useState("loja");
  const [products,   setProducts]   = useState(INITIAL_PRODUCTS);
  const [cart,       setCart]       = useState([]);
  const [cartOpen,   setCartOpen]   = useState(false);
  const [checkout,   setCheckout]   = useState(false);
  const [success,    setSuccess]    = useState(null);
  const [orders,     setOrders]     = useState(INITIAL_ORDERS);

  const cartCount = cart.reduce((s, i) => s + i.qty, 0);
  const cartTotal = cart.reduce((s, i) => s + i.price * i.qty, 0);

  function addToCart(p) {
    setCart(prev => {
      const ex = prev.find(i => i.id === p.id);
      return ex ? prev.map(i => i.id === p.id ? { ...i, qty: i.qty + 1 } : i)
                : [...prev, { ...p, qty: 1 }];
    });
  }

  function updateQty(id, delta) {
    setCart(prev => prev.map(i => i.id === id ? { ...i, qty: i.qty + delta } : i).filter(i => i.qty > 0));
  }

  function placeOrder(form) {
    // deduct stock
    setProducts(prev => prev.map(p => {
      const ci = cart.find(c => c.id === p.id);
      return ci ? { ...p, stock: Math.max(0, p.stock - ci.qty) } : p;
    }));
    const newOrder = {
      id:       `PED-${String(orders.length + 1).padStart(3, "0")}`,
      customer: form.name,
      apt:      form.apt,
      phone:    form.phone,
      items:    cart.map(i => ({ name: i.name, qty: i.qty })),
      total:    cartTotal,
      status:   "pending",
      date:     new Date().toLocaleString("pt-BR", { day:"2-digit", month:"2-digit", hour:"2-digit", minute:"2-digit" }).replace(", ", " · "),
    };
    setOrders(prev => [newOrder, ...prev]);
    setSuccess({ ...newOrder });
    setCart([]);
    setCheckout(false);
    setCartOpen(false);
  }

  function upsertProduct(p) {
    setProducts(prev => prev.find(x => x.id === p.id)
      ? prev.map(x => x.id === p.id ? p : x)
      : [...prev, { ...p, id: Date.now() }]
    );
  }

  function adjustStock(id, qty, type) {
    setProducts(prev => prev.map(p => {
      if (p.id !== id) return p;
      if (type === "entrada") return { ...p, stock: p.stock + qty };
      if (type === "saída")   return { ...p, stock: Math.max(0, p.stock - qty) };
      return { ...p, stock: qty };
    }));
  }

  function deliverOrder(id) {
    setOrders(prev => prev.map(o => o.id === id ? { ...o, status: "delivered" } : o));
  }

  return (
    <>
      <style>{CSS}</style>

      {/* Header */}
      <header className="hdr">
        <div className="logo">Mercadinho <em>Residencial</em></div>
        <div className="hdr-nav">
          <button className={`nav-pill ${view === "loja"  ? "on" : ""}`} onClick={() => setView("loja")}>🛍 Loja</button>
          <button className={`nav-pill ${view === "admin" ? "on" : ""}`} onClick={() => setView("admin")}>⚙️ Admin</button>
        </div>
        {view === "loja" && (
          <button className="cart-pill" onClick={() => setCartOpen(true)}>
            🛒 Carrinho {cartCount > 0 && <span className="cart-badge">{cartCount}</span>}
          </button>
        )}
      </header>

      {view === "loja"
        ? <Loja products={products} onAdd={addToCart} />
        : <Admin products={products} orders={orders} onUpsert={upsertProduct} onDelete={id => setProducts(p => p.filter(x => x.id !== id))} onAdjust={adjustStock} onDeliver={deliverOrder} />
      }

      {/* WhatsApp FAB */}
      {view === "loja" && (
        <button className="wa-fab" title="Falar com o responsável" onClick={() => alert("Redirecionando para WhatsApp...")}>💬</button>
      )}

      {/* Cart Drawer */}
      {cartOpen && (
        <>
          <div className="overlay" onClick={() => setCartOpen(false)} />
          <div className="cart-drawer">
            <div className="drw-hdr">
              <div className="drw-title">Carrinho</div>
              <button className="close-btn" onClick={() => setCartOpen(false)}>✕</button>
            </div>
            <div className="cart-list">
              {cart.length === 0 ? (
                <div className="empty"><div className="empty-ico">🛒</div><p>Seu carrinho está vazio</p></div>
              ) : cart.map(item => (
                <div key={item.id} className="cart-item">
                  <div className="ci-emoji">{item.emoji}</div>
                  <div className="ci-info">
                    <div className="ci-name">{item.name}</div>
                    <div className="ci-price">R$ {fmt(item.price)} cada</div>
                  </div>
                  <div className="qty-row">
                    <button className="qty-btn" onClick={() => updateQty(item.id, -1)}>−</button>
                    <span className="qty-n">{item.qty}</span>
                    <button className="qty-btn" onClick={() => updateQty(item.id,  1)}>+</button>
                  </div>
                </div>
              ))}
            </div>
            {cart.length > 0 && (
              <div className="drw-foot">
                <div className="drw-total">
                  <span>Total</span>
                  <span className="drw-total-val">R$ {fmt(cartTotal)}</span>
                </div>
                <button className="big-btn" onClick={() => { setCartOpen(false); setCheckout(true); }}>
                  Finalizar Pedido →
                </button>
              </div>
            )}
          </div>
        </>
      )}

      {/* Checkout Modal */}
      {checkout && (
        <CheckoutModal
          cart={cart}
          cartTotal={cartTotal}
          onClose={() => setCheckout(false)}
          onPlace={placeOrder}
        />
      )}

      {/* Success Modal */}
      {success && (
        <div className="modal-bg" onClick={() => setSuccess(null)}>
          <div className="modal" onClick={e => e.stopPropagation()}>
            <div className="success-box">
              <div className="success-icon">✅</div>
              <div className="success-h">Pedido Recebido!</div>
              <p className="success-p">
                Obrigado, <strong>{success.customer}</strong>!<br />
                Em breve o responsável entrará em contato pelo WhatsApp para combinar a retirada.<br /><br />
                <strong>Total: R$ {fmt(success.total)}</strong>
              </p>
              <button className="big-btn" onClick={() => setSuccess(null)}>Fechar</button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

// ── Loja (visão do morador) ───────────────────────────────────────────

function Loja({ products, onAdd }) {
  const [search, setSearch]   = useState("");
  const [cat,    setCat]      = useState("Todos");

  const cats     = ["Todos", ...CATEGORIES];
  const filtered = products.filter(p =>
    p.name.toLowerCase().includes(search.toLowerCase()) &&
    (cat === "Todos" || p.category === cat)
  );

  return (
    <div className="store">
      <div className="toolbar">
        <input className="search" placeholder="🔍  Buscar produto..." value={search} onChange={e => setSearch(e.target.value)} />
        {cats.map(c => (
          <button key={c} className={`flt ${cat === c ? "on" : ""}`} onClick={() => setCat(c)}>{c}</button>
        ))}
      </div>

      <div className="grid">
        {filtered.map(p => {
          const s   = stockStatus(p.stock, p.minStock);
          const out = s === "esgotado";
          return (
            <div key={p.id} className="pcard">
              <div className="pcard-img" style={{ opacity: out ? .5 : 1 }}>{p.emoji}</div>
              <div className="pcard-body">
                <div className="pcard-name">{p.name}</div>
                <div className="pcard-cat">{p.category}</div>
                <div className="pcard-foot">
                  <div className="pcard-price">R$ {fmt(p.price)}</div>
                  <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
                    <div className="stock-dot" style={{ background: STATUS_COLOR[s] }} />
                    {out
                      ? <span className="out-lbl">Esgotado</span>
                      : <button className="add-btn" onClick={() => onAdd(p)}>+</button>
                    }
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

// ── Checkout Modal ────────────────────────────────────────────────────

function CheckoutModal({ cart, cartTotal, onClose, onPlace }) {
  const [form, setForm] = useState({ name: "", phone: "", apt: "" });
  const ok = form.name && form.phone && form.apt;
  const set = k => e => setForm(f => ({ ...f, [k]: e.target.value }));

  return (
    <div className="modal-bg">
      <div className="modal" onClick={e => e.stopPropagation()}>
        <div className="modal-title">Finalizar Pedido</div>

        <div className="fgrp">
          <label className="flbl">Nome completo</label>
          <input className="finp" placeholder="Ex: Maria da Silva" value={form.name} onChange={set("name")} />
        </div>
        <div className="fgrp">
          <label className="flbl">Telefone / WhatsApp</label>
          <input className="finp" placeholder="(11) 99999-9999" value={form.phone} onChange={set("phone")} />
        </div>
        <div className="fgrp">
          <label className="flbl">Apartamento</label>
          <input className="finp" placeholder="Ex: Ap. 304 – Torre B" value={form.apt} onChange={set("apt")} />
        </div>

        <div style={{ background: "#F5F2ED", borderRadius: 10, padding: "11px 14px", fontSize: 13, color: "#555" }}>
          <strong style={{ color: "#1A1A1A" }}>{cart.length} {cart.length === 1 ? "item" : "itens"}</strong>
          {" "}— Total: <strong style={{ color: "#1C3D2A", fontSize: 15 }}>R$ {fmt(cartTotal)}</strong>
          <div style={{ marginTop: 3, fontSize: 12 }}>💳 Pagamento presencial ou via PIX (combinado pelo WhatsApp)</div>
        </div>

        <div className="modal-row">
          <button className="ghost-btn" onClick={onClose}>Voltar</button>
          <button className="main-btn" disabled={!ok} onClick={() => ok && onPlace(form)}>Confirmar Pedido</button>
        </div>
      </div>
    </div>
  );
}

// ── Admin Panel ───────────────────────────────────────────────────────

function Admin({ products, orders, onUpsert, onDelete, onAdjust, onDeliver }) {
  const [tab,  setTab]  = useState("products");
  const [edit, setEdit] = useState(null);   // null | {} (new) | product

  const redCount  = products.filter(p => ["critico","esgotado"].includes(stockStatus(p.stock, p.minStock))).length;
  const atencao   = products.filter(p => stockStatus(p.stock, p.minStock) === "atencao").length;
  const pending   = orders.filter(o => o.status === "pending").length;

  return (
    <div className="admin">
      {/* Stats */}
      <div className="stats-row">
        <div className="stat-card"><div className="stat-lbl">Produtos</div><div className={`stat-val sv-default`}>{products.length}</div></div>
        <div className="stat-card"><div className="stat-lbl">Pedidos pendentes</div><div className={`stat-val sv-orange`}>{pending}</div></div>
        <div className="stat-card"><div className="stat-lbl">Estoque crítico</div><div className={`stat-val sv-red`}>{redCount}</div></div>
        <div className="stat-card"><div className="stat-lbl">Em atenção</div><div className={`stat-val sv-orange`}>{atencao}</div></div>
      </div>

      {/* Tabs */}
      <div className="tab-row">
        {["products","stock","orders"].map(t => (
          <button key={t} className={`tab-btn ${tab === t ? "on" : ""}`} onClick={() => setTab(t)}>
            {{ products: "Produtos", stock: "Estoque", orders: "Pedidos" }[t]}
          </button>
        ))}
      </div>

      {tab === "products" && <ProductsTab products={products} onEdit={setEdit} onDelete={onDelete} onNew={() => setEdit({})} />}
      {tab === "stock"    && <StockTab    products={products} onAdjust={onAdjust} />}
      {tab === "orders"   && <OrdersTab   orders={orders} onDeliver={onDeliver} />}

      {edit !== null && (
        <ProductModal
          product={Object.keys(edit).length ? edit : null}
          onClose={() => setEdit(null)}
          onSave={p => { onUpsert(p); setEdit(null); }}
        />
      )}
    </div>
  );
}

// ── Products Tab ──────────────────────────────────────────────────────

function ProductsTab({ products, onEdit, onDelete, onNew }) {
  return (
    <div className="acard">
      <div className="acard-hdr">
        <div className="acard-title">Produtos cadastrados</div>
        <button className="add-pill" onClick={onNew}>＋ Novo produto</button>
      </div>
      <div className="ptable-wrap">
      <table className="ptable">
        <thead>
          <tr>
            <th>Produto</th>
            <th>Preço</th>
            <th>Estoque</th>
            <th>Status</th>
            <th>Ações</th>
          </tr>
        </thead>
        <tbody>
          {products.map(p => {
            const s = stockStatus(p.stock, p.minStock);
            return (
              <tr key={p.id}>
                <td>
                  <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                    <span style={{ fontSize: 20 }}>{p.emoji}</span>
                    <div>
                      <div style={{ fontWeight: 600 }}>{p.name}</div>
                      <div style={{ fontSize: 11, color: "#888" }}>{p.category}</div>
                    </div>
                  </div>
                </td>
                <td>R$ {fmt(p.price)}</td>
                <td>{p.stock} <span style={{ fontSize: 11, color: "#888" }}>/ mín. {p.minStock}</span></td>
                <td>
                  <span className={`spill ${PILL_CLASS[s]}`}>
                    <span className="sp-dot" />
                    {PILL_LABEL[s]}
                  </span>
                </td>
                <td>
                  <button className="act-btn" onClick={() => onEdit(p)}>Editar</button>
                  <button className="act-btn danger" onClick={() => onDelete(p.id)}>Remover</button>
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
      </div>
    </div>
  );
}

// ── Stock Tab ─────────────────────────────────────────────────────────

function StockTab({ products, onAdjust }) {
  const [adjs, setAdjs] = useState({});
  const setA = (id, k, v) => setAdjs(prev => ({ ...prev, [id]: { ...prev[id], [k]: v } }));

  const alerts = products.filter(p => stockStatus(p.stock, p.minStock) !== "ok");

  function apply(p) {
    const a = adjs[p.id] || {};
    if (!a.qty) return;
    onAdjust(p.id, parseInt(a.qty), a.type || "entrada");
    setAdjs(prev => ({ ...prev, [p.id]: {} }));
  }

  return (
    <>
      {alerts.length > 0 && (
        <div className="alert-banner">
          ⚠️ <strong>{alerts.length} produto{alerts.length > 1 ? "s" : ""}</strong> com estoque em alerta:{" "}
          {alerts.map(p => p.name).join(", ")}
        </div>
      )}
      <div className="acard">
        <div className="acard-hdr">
          <div className="acard-title">Movimentação de Estoque</div>
        </div>
        {products.map(p => {
          const s = stockStatus(p.stock, p.minStock);
          const a = adjs[p.id] || {};
          return (
            <div key={p.id} className="stock-row">
              <div className="sr-info">
                <span className="sr-emoji">{p.emoji}</span>
                <div>
                  <div className="sr-name">{p.name}</div>
                  <div style={{ display: "flex", alignItems: "center", gap: 6, marginTop: 2 }}>
                    <span className={`spill ${PILL_CLASS[s]}`} style={{ padding: "2px 7px", fontSize: 11 }}>
                      <span className="sp-dot" />{p.stock} un.
                    </span>
                    <span style={{ fontSize: 11, color: "#888" }}>mín. {p.minStock}</span>
                  </div>
                </div>
              </div>
              <select className="adj-sel" value={a.type || "entrada"} onChange={e => setA(p.id, "type", e.target.value)}>
                <option value="entrada">Entrada</option>
                <option value="saída">Saída</option>
                <option value="ajuste">Ajuste</option>
              </select>
              <input
                className="adj-inp"
                type="number"
                min="0"
                placeholder="Qtd"
                value={a.qty || ""}
                onChange={e => setA(p.id, "qty", e.target.value)}
              />
              <button className="apply-btn" onClick={() => apply(p)}>Aplicar</button>
            </div>
          );
        })}
      </div>
    </>
  );
}

// ── Orders Tab ────────────────────────────────────────────────────────

function OrdersTab({ orders, onDeliver }) {
  return (
    <div className="acard">
      <div className="acard-hdr">
        <div className="acard-title">Pedidos recebidos</div>
      </div>
      {orders.length === 0 ? (
        <div className="empty"><div className="empty-ico">📋</div><p>Nenhum pedido ainda</p></div>
      ) : orders.map(o => (
        <div key={o.id} className="order-row">
          <div className="or-hdr">
            <span className="or-id">{o.id} · {o.date}</span>
            <span className={`or-status ${o.status === "pending" ? "st-pending" : "st-done"}`}>
              {o.status === "pending" ? "⏳ Pendente" : "✅ Entregue"}
            </span>
          </div>
          <div className="or-name">{o.customer}</div>
          <div className="or-sub">{o.apt} · {o.phone}</div>
          <div className="or-foot">
            <div className="or-items">{o.items.map(i => `${i.name} (${i.qty}x)`).join(", ")}</div>
            <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
              <div className="or-total">R$ {fmt(o.total)}</div>
              {o.status === "pending" && (
                <button
                  className="apply-btn"
                  style={{ background: "#16A34A" }}
                  onClick={() => onDeliver(o.id)}
                >
                  Marcar entregue
                </button>
              )}
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}

// ── Product Modal (Add / Edit) ────────────────────────────────────────

function ProductModal({ product, onClose, onSave }) {
  const [form, setForm] = useState(
    product || { name: "", emoji: "📦", price: "", stock: "", minStock: "", category: "Mercearia" }
  );
  const ok = form.name && form.price !== "" && form.stock !== "" && form.minStock !== "";
  const set = k => e => setForm(f => ({ ...f, [k]: e.target.value }));

  return (
    <div className="modal-bg">
      <div className="modal" onClick={e => e.stopPropagation()}>
        <div className="modal-title">{product ? "Editar Produto" : "Novo Produto"}</div>

        <div style={{ display: "flex", gap: 10 }}>
          <div className="fgrp" style={{ width: 70 }}>
            <label className="flbl">Emoji</label>
            <input className="finp" value={form.emoji} onChange={set("emoji")} style={{ fontSize: 18, textAlign: "center" }} />
          </div>
          <div className="fgrp" style={{ flex: 1 }}>
            <label className="flbl">Nome do produto</label>
            <input className="finp" placeholder="Ex: Água Mineral 500ml" value={form.name} onChange={set("name")} />
          </div>
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}>
          <div className="fgrp">
            <label className="flbl">Preço (R$)</label>
            <input className="finp" type="number" step="0.01" placeholder="0,00" value={form.price} onChange={set("price")} />
          </div>
          <div className="fgrp">
            <label className="flbl">Categoria</label>
            <select className="finp" value={form.category} onChange={set("category")}>
              {CATEGORIES.map(c => <option key={c}>{c}</option>)}
            </select>
          </div>
          <div className="fgrp">
            <label className="flbl">Estoque inicial</label>
            <input className="finp" type="number" min="0" value={form.stock} onChange={set("stock")} />
          </div>
          <div className="fgrp">
            <label className="flbl">Estoque mínimo</label>
            <input className="finp" type="number" min="0" value={form.minStock} onChange={set("minStock")} />
          </div>
        </div>

        <div className="modal-row">
          <button className="ghost-btn" onClick={onClose}>Cancelar</button>
          <button className="main-btn" disabled={!ok} onClick={() => ok && onSave({ ...form, price: parseFloat(form.price), stock: parseInt(form.stock), minStock: parseInt(form.minStock) })}>
            {product ? "Salvar alterações" : "Cadastrar produto"}
          </button>
        </div>
      </div>
    </div>
  );
}
