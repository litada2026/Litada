import { Section } from "@/components/ui/section-heading";
import { contact, contactPrep } from "@/data/site-data";

export function ContactPrepSection() {
  return (
    <Section
      title="Chuẩn bị cho buổi trao đổi đầu tiên"
      description="Không bắt buộc, nhưng những thông tin này giúp buổi trao đổi đi thẳng vào vấn đề. Chưa có đủ cũng không sao."
    >
      <dl className="border-t border-ink">
        {contactPrep.map((item) => (
          <div
            key={item.title}
            className="grid gap-x-10 gap-y-1 border-b border-rule py-5 sm:grid-cols-[14rem_minmax(0,1fr)]"
          >
            <dt className="font-semibold">{item.title}</dt>
            <dd className="leading-relaxed text-muted">{item.desc}</dd>
          </div>
        ))}
      </dl>
      <p className="mt-8 max-w-[60ch] leading-relaxed">
        Muốn gửi tài liệu kèm theo? Gửi trực tiếp đến{" "}
        <a
          href={`mailto:${contact.email}`}
          className="font-semibold text-cobalt underline underline-offset-4 hover:text-cobalt-deep"
        >
          {contact.email}
        </a>
        .
      </p>
    </Section>
  );
}
