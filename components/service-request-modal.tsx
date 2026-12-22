'use client';

import React, { useState, useEffect, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Check, Copy, Send, Clock, Layers, MessageSquare, Link as LinkIcon, User } from 'lucide-react';
import { ServiceItem } from '@/lib/types';

interface ServiceRequestModalProps {
  isOpen: boolean;
  onClose: () => void;
  services: ServiceItem[];
  initialServiceId?: string | null;
  theme: 'dark' | 'light';
}

const PLATFORMS = [
  'سلة',
  'زد',
  'Shopify',
  'موقع مستقل',
  'سوشيال ميديا',
  'غير محدد حالياً',
];

const TIMELINES = [
  'مستعجل (خلال أسبوع)',
  'طبيعي (2-3 أسابيع)',
  'مرن حسب الجدول',
];

export function ServiceRequestModal({
  isOpen,
  onClose,
  services,
  initialServiceId,
  theme,
}: ServiceRequestModalProps) {
  const [selectedIds, setSelectedIds] = useState<string[]>([]);
  const [platform, setPlatform] = useState<string>('سلة');
  const [timeline, setTimeline] = useState<string>('طبيعي (2-3 أسابيع)');
  const [clientName, setClientName] = useState<string>('');
  const [projectUrl, setProjectUrl] = useState<string>('');
  const [notes, setNotes] = useState<string>('');
  const [showPreview, setShowPreview] = useState<boolean>(false);
  const [copied, setCopied] = useState<boolean>(false);

  // Sync pre-selected service whenever the modal opens
  useEffect(() => {
    if (isOpen) {
      if (initialServiceId) {
        setSelectedIds([initialServiceId]);
        const target = services.find((s) => s.id === initialServiceId);
        if (target?.category === 'marketing') {
          setPlatform('سوشيال ميديا');
        } else if (target?.category === 'landing_web') {
          setPlatform('موقع مستقل');
        } else if (target?.category === 'store') {
          setPlatform('سلة');
        } else {
          setPlatform('غير محدد حالياً');
        }
      } else {
        setSelectedIds([]);
      }
      setCopied(false);
    }
  }, [isOpen, initialServiceId, services]);

  // Close on Escape and lock body scroll
  useEffect(() => {
    if (!isOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [isOpen, onClose]);

  const toggleService = (id: string) => {
    setSelectedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const formattedMessage = useMemo(() => {
    const chosenNames = services
      .filter((s) => selectedIds.includes(s.id))
      .map((s) => `• ${s.name}`);

    const lines: string[] = [
      'مرحباً عفاف سعود، أرغب في طلب خدمة:',
      '',
      chosenNames.length > 0
        ? `الخدمة المطلوبة:\n${chosenNames.join('\n')}`
        : 'الخدمة المطلوبة: أحتاج مساعدة في اختيار الخدمة المناسبة',
      `المنصة / المجال: ${platform}`,
      `الإطار الزمني المفضل: ${timeline}`,
    ];

    if (clientName.trim()) {
      lines.push(`الاسم: ${clientName.trim()}`);
    }
    if (projectUrl.trim()) {
      lines.push(`رابط المتجر أو الحساب: ${projectUrl.trim()}`);
    }
    if (notes.trim()) {
      lines.push(`تفاصيل المشروع:\n${notes.trim()}`);
    }

    return lines.join('\n');
  }, [services, selectedIds, platform, timeline, clientName, projectUrl, notes]);

  const waUrl = `https://wa.me/966592843956?text=${encodeURIComponent(formattedMessage)}`;

  const handleCopyMessage = async () => {
    try {
      await navigator.clipboard.writeText(formattedMessage);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      const textarea = document.createElement('textarea');
      textarea.value = formattedMessage;
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      textarea.select();
      try {
        document.execCommand('copy');
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
      } finally {
        document.body.removeChild(textarea);
      }
    }
  };

  const isDark = theme === 'dark';

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          className="fixed inset-0 z-[900] flex items-end md:items-center justify-center p-0 md:p-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          dir="rtl"
          role="dialog"
          aria-modal="true"
          aria-labelledby="service-request-modal-title"
        >
          {/* Backdrop */}
          <div
            className="absolute inset-0 bg-black/70 backdrop-blur-sm"
            onClick={onClose}
          />

          {/* Modal panel */}
          <motion.div
            initial={{ opacity: 0, y: 40, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 30, scale: 0.98 }}
            transition={{ type: 'spring', stiffness: 320, damping: 28 }}
            className={`relative z-10 w-full md:max-w-xl max-h-[90vh] flex flex-col rounded-t-3xl md:rounded-3xl border shadow-2xl overflow-hidden ${
              isDark
                ? 'bg-[#13111A] border-[rgba(126,104,171,0.28)] text-[#EDE9F5]'
                : 'bg-white border-[rgba(126,104,171,0.22)] text-[#241E30]'
            }`}
          >
            {/* Header */}
            <div
              className={`flex items-start justify-between gap-4 px-5 py-4 border-b shrink-0 ${
                isDark ? 'border-[rgba(126,104,171,0.16)]' : 'border-[rgba(126,104,171,0.14)]'
              }`}
            >
              <div>
                <h2
                  id="service-request-modal-title"
                  className="text-base md:text-lg font-bold leading-snug"
                >
                  جهّز طلبك السريع
                </h2>
                <p className="text-xs text-[var(--muted)] mt-1">
                  اختر الخدمة والتفاصيل ونجهّز لك رسالة واتساب منظمة وجاهزة للإرسال
                </p>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="إغلاق النافذة"
                className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 transition-colors cursor-pointer ${
                  isDark
                    ? 'bg-[rgba(255,255,255,0.06)] hover:bg-[rgba(255,255,255,0.12)] text-[#EDE9F5]'
                    : 'bg-[rgba(126,104,171,0.08)] hover:bg-[rgba(126,104,171,0.16)] text-[#241E30]'
                }`}
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Body */}
            <div className="px-5 py-4 overflow-y-auto space-y-5 flex-1">
              {/* Services multi-select */}
              <div>
                <label className="flex items-center gap-1.5 text-xs font-bold mb-2.5">
                  <Layers className="w-3.5 h-3.5 text-[#C97FB5]" />
                  <span>اختر الخدمة (يمكنك اختيار أكثر من خدمة)</span>
                </label>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {services.map((svc) => {
                    const active = selectedIds.includes(svc.id);
                    return (
                      <button
                        key={svc.id}
                        type="button"
                        onClick={() => toggleService(svc.id)}
                        className={`text-right px-3 py-2.5 rounded-xl border text-xs font-semibold transition-all flex items-center justify-between gap-2 cursor-pointer ${
                          active
                            ? 'border-[#C97FB5] bg-[rgba(201,127,181,0.12)] text-[var(--text)]'
                            : isDark
                              ? 'border-[rgba(126,104,171,0.18)] bg-[rgba(255,255,255,0.02)] text-[var(--muted)] hover:border-[rgba(126,104,171,0.4)]'
                              : 'border-[rgba(126,104,171,0.16)] bg-[#FAF9FC] text-[#5B526E] hover:border-[rgba(126,104,171,0.38)]'
                        }`}
                      >
                        <span className="leading-snug line-clamp-2">{svc.name}</span>
                        <span
                          className={`w-4.5 h-4.5 rounded-md flex items-center justify-center shrink-0 border transition-colors ${
                            active
                              ? 'bg-[#C97FB5] border-[#C97FB5] text-white'
                              : isDark
                                ? 'border-[rgba(126,104,171,0.35)]'
                                : 'border-[rgba(126,104,171,0.3)]'
                          }`}
                        >
                          {active && <Check className="w-3 h-3 stroke-[3]" />}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Platform */}
              <div>
                <label className="block text-xs font-bold mb-2">
                  المنصة أو المجال
                </label>
                <div className="flex flex-wrap gap-2">
                  {PLATFORMS.map((item) => {
                    const active = platform === item;
                    return (
                      <button
                        key={item}
                        type="button"
                        onClick={() => setPlatform(item)}
                        className={`px-3 py-1.5 rounded-lg border text-xs font-semibold transition-all cursor-pointer ${
                          active
                            ? 'bg-[#7E68AB] border-[#7E68AB] text-white'
                            : isDark
                              ? 'border-[rgba(126,104,171,0.2)] bg-[rgba(255,255,255,0.02)] text-[var(--muted)] hover:border-[rgba(126,104,171,0.4)]'
                              : 'border-[rgba(126,104,171,0.18)] bg-[#FAF9FC] text-[#5B526E] hover:border-[rgba(126,104,171,0.4)]'
                        }`}
                      >
                        {item}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Timeline */}
              <div>
                <label className="flex items-center gap-1.5 text-xs font-bold mb-2">
                  <Clock className="w-3.5 h-3.5 text-[#A990D4]" />
                  <span>الوقت المفضل للتنفيذ</span>
                </label>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                  {TIMELINES.map((item) => {
                    const active = timeline === item;
                    return (
                      <button
                        key={item}
                        type="button"
                        onClick={() => setTimeline(item)}
                        className={`px-3 py-2 rounded-lg border text-[11px] font-semibold transition-all cursor-pointer text-center ${
                          active
                            ? 'border-[#A990D4] bg-[rgba(169,144,212,0.16)] text-[var(--text)]'
                            : isDark
                              ? 'border-[rgba(126,104,171,0.18)] bg-[rgba(255,255,255,0.02)] text-[var(--muted)] hover:border-[rgba(126,104,171,0.4)]'
                              : 'border-[rgba(126,104,171,0.16)] bg-[#FAF9FC] text-[#5B526E] hover:border-[rgba(126,104,171,0.4)]'
                        }`}
                      >
                        {item}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Optional Name & Link */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label htmlFor="req-client-name" className="flex items-center gap-1 text-xs font-bold mb-1.5">
                    <User className="w-3.5 h-3.5 text-[#C97FB5]" />
                    <span>الاسم (اختياري)</span>
                  </label>
                  <input
                    id="req-client-name"
                    type="text"
                    value={clientName}
                    onChange={(e) => setClientName(e.target.value)}
                    placeholder="مثال: سارة العتيبي"
                    className={`w-full rounded-xl border px-3 py-2.5 text-xs outline-none transition-colors ${
                      isDark
                        ? 'bg-[#0C0B10] border-[rgba(126,104,171,0.22)] focus:border-[#C97FB5] text-[#EDE9F5] placeholder:text-[#7A718E]'
                        : 'bg-[#FAF9FC] border-[rgba(126,104,171,0.2)] focus:border-[#C97FB5] text-[#241E30] placeholder:text-[#8E84A2]'
                    }`}
                  />
                </div>
                <div>
                  <label htmlFor="req-project-url" className="flex items-center gap-1 text-xs font-bold mb-1.5">
                    <LinkIcon className="w-3.5 h-3.5 text-[#A990D4]" />
                    <span>رابط المتجر أو الحساب (اختياري)</span>
                  </label>
                  <input
                    id="req-project-url"
                    type="text"
                    value={projectUrl}
                    onChange={(e) => setProjectUrl(e.target.value)}
                    placeholder="https://..."
                    dir="ltr"
                    className={`w-full rounded-xl border px-3 py-2.5 text-xs outline-none transition-colors text-left ${
                      isDark
                        ? 'bg-[#0C0B10] border-[rgba(126,104,171,0.22)] focus:border-[#C97FB5] text-[#EDE9F5] placeholder:text-[#7A718E]'
                        : 'bg-[#FAF9FC] border-[rgba(126,104,171,0.2)] focus:border-[#C97FB5] text-[#241E30] placeholder:text-[#8E84A2]'
                    }`}
                  />
                </div>
              </div>

              {/* Project notes */}
              <div>
                <label htmlFor="req-notes" className="flex items-center gap-1.5 text-xs font-bold mb-1.5">
                  <MessageSquare className="w-3.5 h-3.5 text-[#C97FB5]" />
                  <span>نبذة عن مشروعك أو احتياجك (اختياري)</span>
                </label>
                <textarea
                  id="req-notes"
                  rows={3}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="مثال: متجر عطور جديد وأحتاج تصميم هوية + إدارة حساب إنستغرام..."
                  className={`w-full rounded-xl border px-3 py-2.5 text-xs outline-none transition-colors resize-none leading-relaxed ${
                    isDark
                      ? 'bg-[#0C0B10] border-[rgba(126,104,171,0.22)] focus:border-[#C97FB5] text-[#EDE9F5] placeholder:text-[#7A718E]'
                      : 'bg-[#FAF9FC] border-[rgba(126,104,171,0.2)] focus:border-[#C97FB5] text-[#241E30] placeholder:text-[#8E84A2]'
                  }`}
                />
              </div>

              {/* Live preview toggle */}
              <div
                className={`rounded-xl border p-3 ${
                  isDark
                    ? 'bg-[#0C0B10]/70 border-[rgba(126,104,171,0.16)]'
                    : 'bg-[#FAF9FC] border-[rgba(126,104,171,0.16)]'
                }`}
              >
                <button
                  type="button"
                  onClick={() => setShowPreview((p) => !p)}
                  className="w-full flex items-center justify-between text-xs font-semibold text-[var(--pur-light)] cursor-pointer"
                >
                  <span>{showPreview ? 'إخفاء معاينة الرسالة' : 'معاينة رسالة واتساب الجاهزة'}</span>
                  <span>{showPreview ? '−' : '+'}</span>
                </button>
                {showPreview && (
                  <pre className="mt-2.5 text-[11px] leading-relaxed whitespace-pre-wrap font-sans text-[var(--muted)] border-t border-[var(--border)] pt-2.5">
                    {formattedMessage}
                  </pre>
                )}
              </div>
            </div>

            {/* Footer actions */}
            <div
              className={`px-5 py-4 border-t shrink-0 flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5 ${
                isDark
                  ? 'border-[rgba(126,104,171,0.16)] bg-[#13111A]'
                  : 'border-[rgba(126,104,171,0.14)] bg-white'
              }`}
            >
              <a
                href={waUrl}
                target="_blank"
                rel="noreferrer"
                id="btn-send-wa-request"
                onClick={onClose}
                className="flex-1 inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-[#25D366] hover:bg-[#1EBE5D] text-[#0B2012] font-bold text-xs md:text-sm transition-colors no-underline"
              >
                <Send className="w-4 h-4" />
                <span>إرسال الطلب عبر واتساب</span>
              </a>
              <button
                type="button"
                onClick={handleCopyMessage}
                id="btn-copy-wa-request"
                className={`inline-flex items-center justify-center gap-1.5 px-4 py-3 rounded-xl border text-xs font-semibold transition-colors cursor-pointer ${
                  copied
                    ? 'border-emerald-500/50 bg-emerald-500/10 text-emerald-500'
                    : isDark
                      ? 'border-[rgba(126,104,171,0.28)] bg-transparent text-[#EDE9F5] hover:bg-[rgba(126,104,171,0.12)]'
                      : 'border-[rgba(126,104,171,0.25)] bg-transparent text-[#241E30] hover:bg-[rgba(126,104,171,0.08)]'
                }`}
              >
                {copied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
                <span>{copied ? 'تم نسخ الرسالة' : 'نسخ النص'}</span>
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
