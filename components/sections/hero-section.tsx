import Link from "next/link";

import { ArchitectureStack } from "@/components/sections/architecture-stack";
import { Button } from "@/components/ui/button";
import { heroLayers } from "@/data/site-data";

export function HeroSection() {
  return (
    <section id="top" className="overflow-hidden">
      <div className="mx-auto grid max-w-6xl items-center gap-12 px-5 pb-16 pt-14 sm:px-8 sm:pb-24 sm:pt-20 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:gap-10">
        <div>
          <p className="text-lg text-muted">
            Tư vấn chuyển đổi số và kiến trúc doanh nghiệp tại TP. Hồ Chí Minh
          </p>

          <h1 className="mt-8 border-t border-rule">
            {heroLayers.map((layer) => (
              <span
                key={layer.title}
                className="flex flex-col gap-1.5 border-b border-rule py-3.5"
              >
                <span className="text-[clamp(2.5rem,6.2vw,4.5rem)] font-semibold leading-[1] tracking-[-0.04em] text-cobalt">
                  {layer.title}.
                </span>
                <span className="text-base font-normal text-muted sm:text-lg">{layer.desc}</span>
              </span>
            ))}
          </h1>

          <p className="mt-8 max-w-[52ch] text-lg leading-relaxed text-pretty">
            LITADA giúp doanh nghiệp chọn đúng bài toán chuyển đổi số, thiết kế
            kiến trúc phù hợp và quản trị triển khai đến khi có kết quả. Đi kèm
            là đào tạo thực chiến và mạng lưới chuyên gia khi dự án cần.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Button asChild size="lg">
              <Link href="/lien-he">Liên hệ tư vấn</Link>
            </Button>
            <Button asChild size="lg" variant="outline">
              <Link href="/dich-vu">Xem dịch vụ</Link>
            </Button>
          </div>
        </div>

        <div className="flex justify-center lg:justify-end">
          <ArchitectureStack />
        </div>
      </div>
    </section>
  );
}
