import Link from "next/link";

import { Button } from "@/components/ui/button";

/** Closing call to action on every page except the contact page itself. */
export function CtaBand() {
  return (
    <section className="bg-gradient-brand text-white">
      <div className="mx-auto flex max-w-6xl flex-col gap-8 px-5 py-14 sm:px-8 sm:py-20 md:flex-row md:items-end md:justify-between">
        <div>
          <h2 className="text-[2rem] font-semibold leading-[1.1] tracking-[-0.03em] text-balance sm:text-[2.75rem]">
            Bắt đầu bằng một bài toán thật.
          </h2>
          <p className="mt-4 max-w-[52ch] text-lg leading-relaxed text-white/85">
            Gửi cho LITADA vấn đề doanh nghiệp đang vướng. Chúng tôi sẽ đề xuất cách tiếp cận,
            phạm vi và mô hình triển khai phù hợp.
          </p>
        </div>
        <Button asChild size="lg" variant="white" className="shrink-0">
          <Link href="/lien-he">Liên hệ tư vấn</Link>
        </Button>
      </div>
    </section>
  );
}
