import { Section } from "@/components/ui/section-heading";
import {
  responsibilities,
  responsibilityRoles,
  solutionDetails,
  vendorSelectionSteps,
} from "@/data/site-data";
import { cn } from "@/lib/utils";

/** Each solution group: the problems it solves, its building blocks and LITADA's part. */
export function SolutionDetailsSection() {
  return (
    <Section
      title="Mỗi nhóm giải pháp giải quyết điều gì"
      description="Bắt đầu từ vấn đề doanh nghiệp đang gặp, sau đó mới đến các thành phần công nghệ cần có."
    >
      <div className="space-y-14">
        {solutionDetails.map((detail) => (
          <article key={detail.title} className="border-t border-ink pt-6">
            <h3 className="text-2xl font-semibold tracking-[-0.015em]">{detail.title}</h3>
            <div className="mt-6 grid gap-8 md:grid-cols-2 md:gap-10">
              <div>
                <h4 className="font-semibold">Vấn đề thường gặp</h4>
                <ul className="mt-3 list-disc space-y-2 pl-5 leading-relaxed text-muted marker:text-cobalt">
                  {detail.problems.map((p) => (
                    <li key={p}>{p}</li>
                  ))}
                </ul>
              </div>
              <div>
                <h4 className="font-semibold">Thành phần giải pháp</h4>
                <ul className="mt-3 flex flex-wrap gap-2">
                  {detail.components.map((c) => (
                    <li
                      key={c}
                      className="rounded-[3px] border border-rule bg-wash px-3 py-1.5 text-[0.9375rem]"
                    >
                      {c}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
            <p className="mt-6 max-w-[62ch] border-l-[3px] border-cobalt pl-4 leading-relaxed">
              <span className="font-semibold">Vai trò của LITADA: </span>
              {detail.role}
            </p>
          </article>
        ))}
      </div>
    </Section>
  );
}

/** Who leads each phase: the business, LITADA or the technology partner. */
export function ResponsibilitySection() {
  return (
    <Section
      tone="wash"
      layout="stack"
      title="Ai làm gì trong một dự án giải pháp"
      description="Phân vai rõ từ đầu giúp doanh nghiệp biết ai chịu trách nhiệm ở từng giai đoạn."
    >
      <div className="overflow-x-auto">
        <table className="w-full min-w-[40rem] border-t border-ink text-left">
          <caption className="sr-only">Phân vai giữa doanh nghiệp, LITADA và đối tác công nghệ</caption>
          <thead>
            <tr className="border-b border-rule text-sm text-muted">
              <th scope="col" className="py-3 pr-6 font-medium">Giai đoạn</th>
              {responsibilityRoles.map((role) => (
                <th key={role} scope="col" className="py-3 pr-6 font-medium">
                  {role}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {responsibilities.map((row) => (
              <tr key={row.phase} className="border-b border-rule">
                <th scope="row" className="py-4 pr-6 font-semibold">
                  {row.phase}
                </th>
                {row.roles.map((value, i) => (
                  <td
                    key={responsibilityRoles[i]}
                    className={cn(
                      "py-4 pr-6 text-[0.9375rem]",
                      value.startsWith("Chủ trì") ? "font-semibold text-cobalt" : "text-muted",
                    )}
                  >
                    {value}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </Section>
  );
}

/** The vendor selection process LITADA runs on the client's side. */
export function VendorSelectionSection() {
  return (
    <Section
      title="Cách LITADA chọn nhà cung cấp cùng doanh nghiệp"
      description="Một quy trình minh bạch để so sánh các nhà cung cấp trên cùng một tiêu chuẩn, trước khi doanh nghiệp ký hợp đồng."
    >
      <ol className="border-t border-ink">
        {vendorSelectionSteps.map((step, index) => (
          <li
            key={step.title}
            className="grid grid-cols-[2.5rem_minmax(0,1fr)] gap-x-4 border-b border-rule py-5 sm:grid-cols-[3rem_14rem_minmax(0,1fr)]"
          >
            <span className="text-2xl font-semibold leading-none tabular-nums text-cobalt">
              {index + 1}
            </span>
            <p className="text-lg font-semibold">{step.title}</p>
            <p className="col-start-2 mt-1 leading-relaxed text-muted sm:col-start-3 sm:mt-0">
              {step.desc}
            </p>
          </li>
        ))}
      </ol>
    </Section>
  );
}
