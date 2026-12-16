"use client";

import React, { useState } from "react";
import Link from "next/link";
import { MapPin, Phone, Mail, Send, CheckCircle2, ArrowUpRight, QrCode } from "lucide-react";
import menuData from "@/data/menu.json";

export default function IletisimPage() {
  const [name, setName] = useState("");
  const [surname, setSurname] = useState("");
  const [email, setEmail] = useState("");
  const [branch, setBranch] = useState("Duaçınarı Şubesi");
  const [message, setMessage] = useState("");
  const [sent, setSent] = useState(false);

  const branches = [menuData.branches.duacinari, menuData.branches.ozluce];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !message.trim()) return;
    setSent(true);
  };

  return (
    <div className="relative min-h-screen pt-28 pb-24">
      <div className="charcoal-grain absolute inset-0 opacity-40 pointer-events-none" />
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-14">
        {/* Title */}
        <div className="max-w-3xl space-y-3">
          <span className="font-mono-tabular text-xs uppercase tracking-[0.22em] text-[#e85d04]">
            Şubeler & İletişim
          </span>
          <h1 className="font-display text-5xl font-extrabold uppercase tracking-tight text-[#f4efe6] sm:text-6xl">
            Bize Ulaşın
          </h1>
          <p className="text-base text-[#b6ab9c]">
            İletişime geçmek için zaman ayırdığınız için teşekkürler. Duaçınarı ve Özlüce
            şubelerimize telefon, e-posta veya aşağıdaki form üzerinden ulaşabilirsiniz.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Branches Cards */}
          <div className="lg:col-span-6 space-y-6">
            {branches.map((b) => (
              <div
                key={b.id}
                className="overflow-hidden rounded-3xl border border-[rgba(244,239,230,0.12)] bg-[#171310] p-6 sm:p-7 space-y-4"
              >
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <span className="font-mono-tabular text-[11px] uppercase tracking-widest text-[#51af0e]">
                      {b.badge}
                    </span>
                    <h2 className="font-display mt-1 text-3xl font-bold uppercase text-[#f4efe6]">
                      {b.name}
                    </h2>
                  </div>
                  <Link
                    href={`/menu/${b.id}`}
                    className="inline-flex items-center gap-1.5 rounded-full bg-[#e85d04]/15 px-3.5 py-2 text-xs font-bold uppercase tracking-wider text-[#ff8b3d] hover:bg-[#e85d04] hover:text-[#0e0c0a]"
                  >
                    <QrCode className="h-3.5 w-3.5" />
                    <span>Menü</span>
                  </Link>
                </div>

                <div className="space-y-3 text-sm text-[#b6ab9c]">
                  <a
                    href={b.phoneHref}
                    className="flex items-center gap-3 hover:text-[#f4efe6] transition-colors"
                  >
                    <Phone className="h-4 w-4 shrink-0 text-[#51af0e]" />
                    <span className="font-mono-tabular font-semibold text-[#f4efe6]">{b.phone}</span>
                  </a>
                  <a
                    href={`mailto:${b.email}`}
                    className="flex items-center gap-3 hover:text-[#f4efe6] transition-colors"
                  >
                    <Mail className="h-4 w-4 shrink-0 text-[#d99b26]" />
                    <span>{b.email}</span>
                  </a>
                  <a
                    href={b.mapUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-start gap-3 hover:text-[#f4efe6] transition-colors"
                  >
                    <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#e85d04]" />
                    <span>{b.address}</span>
                    <ArrowUpRight className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#84796c]" />
                  </a>
                </div>
              </div>
            ))}
          </div>

          {/* Contact Form */}
          <div className="lg:col-span-6">
            <div className="rounded-3xl border border-[rgba(244,239,230,0.12)] bg-[#171310] p-6 sm:p-8">
              <h2 className="font-display text-3xl font-bold uppercase text-[#f4efe6]">
                İletişim Formu
              </h2>
              <p className="mt-1.5 text-sm text-[#b6ab9c]">
                Görüş, öneri, şikayet ve toptan talepleriniz için mesaj bırakabilirsiniz.
              </p>

              {sent ? (
                <div className="mt-8 rounded-2xl border border-[#51af0e]/40 bg-[#51af0e]/10 p-6 space-y-4">
                  <div className="flex items-center gap-3 text-[#6ee01b]">
                    <CheckCircle2 className="h-6 w-6" />
                    <h3 className="font-display text-2xl font-bold uppercase">
                      Mesajınız Hazırlandı
                    </h3>
                  </div>
                  <p className="text-sm text-[#f4efe6]">
                    Teşekkürler <span className="font-semibold">{name} {surname}</span>! Mesajınız{" "}
                    <span className="text-[#d99b26]">{branch}</span> için kaydedildi. Dilerseniz
                    doğrudan e-posta uygulamanızla da gönderebilirsiniz:
                  </p>
                  <div className="flex flex-wrap gap-3">
                    <a
                      href={`mailto:${
                        branch.includes("Özlüce")
                          ? "ozluce@cinaryildizkokorec.com"
                          : "duacinari@cinaryildizkokorec.com"
                      }?subject=${encodeURIComponent(
                        `Web İletişim Formu - ${name} ${surname}`
                      )}&body=${encodeURIComponent(
                        `Gönderen: ${name} ${surname} (${email})\nŞube: ${branch}\n\n${message}`
                      )}`}
                      className="inline-flex items-center gap-2 rounded-full bg-[#e85d04] px-5 py-2.5 text-xs font-bold uppercase tracking-wider text-[#0e0c0a]"
                    >
                      <Mail className="h-3.5 w-3.5" />
                      <span>E-Posta ile Gönder</span>
                    </a>
                    <button
                      type="button"
                      onClick={() => {
                        setSent(false);
                        setName("");
                        setSurname("");
                        setEmail("");
                        setMessage("");
                      }}
                      className="rounded-full border border-white/15 px-5 py-2.5 text-xs font-semibold text-[#b6ab9c] hover:text-[#f4efe6]"
                    >
                      Yeni Mesaj Yaz
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="mt-6 space-y-4">
                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div>
                      <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-[#b6ab9c]">
                        Adınız
                      </label>
                      <input
                        type="text"
                        required
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Adınız"
                        className="w-full rounded-xl border border-[rgba(244,239,230,0.14)] bg-[#0e0c0a] px-4 py-3 text-sm text-[#f4efe6] placeholder-[#84796c] focus:border-[#e85d04] focus:outline-none"
                      />
                    </div>
                    <div>
                      <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-[#b6ab9c]">
                        Soyadınız
                      </label>
                      <input
                        type="text"
                        required
                        value={surname}
                        onChange={(e) => setSurname(e.target.value)}
                        placeholder="Soyadınız"
                        className="w-full rounded-xl border border-[rgba(244,239,230,0.14)] bg-[#0e0c0a] px-4 py-3 text-sm text-[#f4efe6] placeholder-[#84796c] focus:border-[#e85d04] focus:outline-none"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div>
                      <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-[#b6ab9c]">
                        E-Posta Adresiniz
                      </label>
                      <input
                        type="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="ornek@mail.com"
                        className="w-full rounded-xl border border-[rgba(244,239,230,0.14)] bg-[#0e0c0a] px-4 py-3 text-sm text-[#f4efe6] placeholder-[#84796c] focus:border-[#e85d04] focus:outline-none"
                      />
                    </div>
                    <div>
                      <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-[#b6ab9c]">
                        İlgili Şube
                      </label>
                      <select
                        value={branch}
                        onChange={(e) => setBranch(e.target.value)}
                        className="w-full rounded-xl border border-[rgba(244,239,230,0.14)] bg-[#0e0c0a] px-4 py-3 text-sm text-[#f4efe6] focus:border-[#e85d04] focus:outline-none"
                      >
                        <option value="Duaçınarı Şubesi">Duaçınarı Şubesi</option>
                        <option value="Özlüce Şubesi">Özlüce Şubesi</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-[#b6ab9c]">
                      Mesajınız
                    </label>
                    <textarea
                      required
                      rows={5}
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="Mesajınızı buraya yazın..."
                      className="w-full rounded-xl border border-[rgba(244,239,230,0.14)] bg-[#0e0c0a] px-4 py-3 text-sm text-[#f4efe6] placeholder-[#84796c] focus:border-[#e85d04] focus:outline-none"
                    />
                  </div>

                  <button
                    type="submit"
                    className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#e85d04] py-4 text-xs font-bold uppercase tracking-wider text-[#0e0c0a] transition hover:bg-[#ff7b1c]"
                  >
                    <Send className="h-4 w-4" />
                    <span>Mesajı Gönder</span>
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
