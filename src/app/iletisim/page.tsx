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
          <span className="font-mono-tabular text-xs uppercase tracking-[0.22em] text-theme-ember">
            Şubeler & İletişim
          </span>
          <h1 className="font-display text-5xl font-extrabold uppercase tracking-tight text-theme-ink sm:text-6xl">
            Bize Ulaşın
          </h1>
          <p className="text-base text-theme-muted">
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
                className="overflow-hidden rounded-3xl border border-theme bg-theme-card p-6 sm:p-7 space-y-4"
              >
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <span className="font-mono-tabular text-[11px] uppercase tracking-widest text-theme-cinar">
                      {b.badge}
                    </span>
                    <h2 className="font-display mt-1 text-3xl font-bold uppercase text-theme-ink">
                      {b.name}
                    </h2>
                  </div>
                  <Link
                    href={`/menu/${b.id}`}
                    className="inline-flex items-center gap-1.5 rounded-full bg-[#e85d04]/15 px-3.5 py-2 text-xs font-bold uppercase tracking-wider text-theme-ember hover:bg-[#e85d04] hover:text-[#0e0c0a]"
                  >
                    <QrCode className="h-3.5 w-3.5" />
                    <span>Menü</span>
                  </Link>
                </div>

                <div className="space-y-3 text-sm text-theme-muted">
                  <a
                    href={b.phoneHref}
                    className="flex items-center gap-3 hover:text-theme-ink transition-colors"
                  >
                    <Phone className="h-4 w-4 shrink-0 text-theme-cinar" />
                    <span className="font-mono-tabular font-semibold text-theme-ink">{b.phone}</span>
                  </a>
                  <a
                    href={`mailto:${b.email}`}
                    className="flex items-center gap-3 hover:text-theme-ink transition-colors"
                  >
                    <Mail className="h-4 w-4 shrink-0 text-theme-cumin" />
                    <span>{b.email}</span>
                  </a>
                  <a
                    href={b.mapUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-start gap-3 hover:text-theme-ink transition-colors"
                  >
                    <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#e85d04]" />
                    <span>{b.address}</span>
                    <ArrowUpRight className="mt-0.5 h-3.5 w-3.5 shrink-0 text-theme-dim" />
                  </a>
                </div>
              </div>
            ))}
          </div>

          {/* Contact Form */}
          <div className="lg:col-span-6">
            <div className="rounded-3xl border border-theme bg-theme-card p-6 sm:p-8">
              <h2 className="font-display text-3xl font-bold uppercase text-theme-ink">
                İletişim Formu
              </h2>
              <p className="mt-1.5 text-sm text-theme-muted">
                Görüş, öneri, şikayet ve toptan talepleriniz için mesaj bırakabilirsiniz.
              </p>

              {sent ? (
                <div className="mt-8 rounded-2xl border border-[#51af0e]/40 bg-[#51af0e]/10 p-6 space-y-4">
                  <div className="flex items-center gap-3 text-theme-cinar">
                    <CheckCircle2 className="h-6 w-6" />
                    <h3 className="font-display text-2xl font-bold uppercase">
                      Mesajınız Hazırlandı
                    </h3>
                  </div>
                  <p className="text-sm text-theme-ink">
                    Teşekkürler <span className="font-semibold">{name} {surname}</span>! Mesajınız{" "}
                    <span className="text-theme-cumin font-semibold">{branch}</span> için kaydedildi. Dilerseniz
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
                      className="rounded-full border border-theme px-5 py-2.5 text-xs font-semibold text-theme-muted hover:text-theme-ink"
                    >
                      Yeni Mesaj Yaz
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="mt-6 space-y-4">
                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div>
                      <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-theme-muted">
                        Adınız
                      </label>
                      <input
                        type="text"
                        required
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Adınız"
                        className="w-full rounded-xl border border-theme bg-theme-canvas px-4 py-3 text-sm text-theme-ink placeholder:text-theme-dim focus:border-[#e85d04] focus:outline-none"
                      />
                    </div>
                    <div>
                      <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-theme-muted">
                        Soyadınız
                      </label>
                      <input
                        type="text"
                        required
                        value={surname}
                        onChange={(e) => setSurname(e.target.value)}
                        placeholder="Soyadınız"
                        className="w-full rounded-xl border border-theme bg-theme-canvas px-4 py-3 text-sm text-theme-ink placeholder:text-theme-dim focus:border-[#e85d04] focus:outline-none"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div>
                      <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-theme-muted">
                        E-Posta Adresiniz
                      </label>
                      <input
                        type="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="ornek@mail.com"
                        className="w-full rounded-xl border border-theme bg-theme-canvas px-4 py-3 text-sm text-theme-ink placeholder:text-theme-dim focus:border-[#e85d04] focus:outline-none"
                      />
                    </div>
                    <div>
                      <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-theme-muted">
                        İlgili Şube
                      </label>
                      <select
                        value={branch}
                        onChange={(e) => setBranch(e.target.value)}
                        className="w-full rounded-xl border border-theme bg-theme-canvas px-4 py-3 text-sm text-theme-ink focus:border-[#e85d04] focus:outline-none"
                      >
                        <option value="Duaçınarı Şubesi">Duaçınarı Şubesi</option>
                        <option value="Özlüce Şubesi">Özlüce Şubesi</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-theme-muted">
                      Mesajınız
                    </label>
                    <textarea
                      required
                      rows={5}
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="Mesajınızı buraya yazın..."
                      className="w-full rounded-xl border border-theme bg-theme-canvas px-4 py-3 text-sm text-theme-ink placeholder:text-theme-dim focus:border-[#e85d04] focus:outline-none"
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
