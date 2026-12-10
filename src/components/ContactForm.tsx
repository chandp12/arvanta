"use client";
import { useState } from "react";
import { PRODUCTS } from "@/data/products";
import { waLink } from "@/lib/site";
import { Icon } from "./Icon";

// Form ini tidak memakai server: data dirangkai menjadi pesan dan dikirim lewat WhatsApp.
export function ContactForm() {
  const [name, setName] = useState("");
  const [tool, setTool] = useState(PRODUCTS[0].name);
  const [loc, setLoc] = useState("");
  const [date, setDate] = useState("");
  const [note, setNote] = useState("");
  const msg =
    `Halo ARVANTA EQUIPMENT, saya ${name || "(nama)"}. Saya ingin minta penawaran sewa ${tool}` +
    `${loc ? ` untuk lokasi ${loc}` : ""}${date ? `, mulai ${date}` : ""}.${note ? ` Catatan: ${note}` : ""}`;
  return (
    <form className="form" onSubmit={(e) => { e.preventDefault(); window.open(waLink(msg), "_blank", "noopener,noreferrer"); }}>
      <label htmlFor="cf-name">Nama</label>
      <input id="cf-name" value={name} onChange={(e) => setName(e.target.value)} autoComplete="name" required />
      <label htmlFor="cf-tool">Alat yang dibutuhkan</label>
      <select id="cf-tool" value={tool} onChange={(e) => setTool(e.target.value)}>
        {PRODUCTS.map((p) => <option key={p.slug} value={p.name}>{p.name}</option>)}
      </select>
      <label htmlFor="cf-loc">Lokasi proyek (kota/kawasan)</label>
      <input id="cf-loc" value={loc} onChange={(e) => setLoc(e.target.value)} required />
      <label htmlFor="cf-date">Perkiraan tanggal mulai</label>
      <input id="cf-date" type="date" value={date} onChange={(e) => setDate(e.target.value)} />
      <label htmlFor="cf-note">Catatan tambahan</label>
      <textarea id="cf-note" rows={4} value={note} onChange={(e) => setNote(e.target.value)} />
      <button type="submit" className="btn btn-wa btn-xl btn-block"><Icon name="whatsapp" size={30} /> Kirim via WhatsApp</button>
      <p className="note">Tombol akan membuka WhatsApp dengan pesan yang sudah terisi. Anda tetap bisa mengubahnya sebelum mengirim.</p>
    </form>
  );
}
