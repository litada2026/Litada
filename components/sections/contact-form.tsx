"use client";

import type { FormEvent } from "react";

import { Button } from "@/components/ui/button";
import { capabilities, contact } from "@/data/site-data";

const topics = [
  ...capabilities.map((cap) => cap.title),
  "Đào tạo (LITADA Academy)",
  "Chưa rõ, cần trao đổi thêm",
];

const field =
  "mt-1.5 w-full rounded-[3px] border border-white/30 bg-white px-3.5 py-2.5 text-ink placeholder:text-muted/70 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white";

/**
 * The site has no backend, so the form composes an email in the visitor's own
 * mail app. The note under the button says so, so nobody expects it to send by itself.
 */
export function ContactForm() {
  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const get = (key: string) => String(data.get(key) ?? "").trim();

    const subject = `[${get("topic")}] Yêu cầu tư vấn từ ${get("company") || get("name")}`;
    const body = [
      `Họ tên: ${get("name")}`,
      `Công ty: ${get("company")}`,
      `Mảng quan tâm: ${get("topic")}`,
      "",
      get("message"),
    ].join("\n");

    window.location.href = `mailto:${contact.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  }

  return (
    <form onSubmit={handleSubmit} className="grid gap-5 sm:grid-cols-2">
      <label className="text-[0.9375rem] font-medium">
        Họ tên
        <input name="name" required autoComplete="name" className={field} />
      </label>
      <label className="text-[0.9375rem] font-medium">
        Công ty
        <input name="company" autoComplete="organization" className={field} />
      </label>
      <label className="text-[0.9375rem] font-medium sm:col-span-2">
        Mảng bạn quan tâm
        <select name="topic" required defaultValue="" className={field}>
          <option value="" disabled>
            Chọn một mảng
          </option>
          {topics.map((topic) => (
            <option key={topic}>{topic}</option>
          ))}
        </select>
      </label>
      <label className="text-[0.9375rem] font-medium sm:col-span-2">
        Bài toán doanh nghiệp đang gặp
        <textarea
          name="message"
          required
          rows={5}
          placeholder="Ví dụ: chúng tôi có 4 dự án chạy song song nhưng ban giám đốc không có báo cáo chung."
          className={field}
        />
      </label>
      <div className="sm:col-span-2">
        <Button type="submit" size="lg" variant="white">
          Soạn email gửi LITADA
        </Button>
        <p className="mt-3 text-sm text-white/70">
          Nút này mở ứng dụng email của bạn với nội dung đã điền sẵn, gửi tới {contact.email}.
        </p>
      </div>
    </form>
  );
}
