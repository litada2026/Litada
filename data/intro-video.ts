/**
 * Script of the home page intro video. Each scene has the narration read by
 * the voiceover (also shown as subtitles) and, when the voice needs it, a
 * spoken form that spells English terms the way a Vietnamese reader says them.
 *
 * After editing narration, regenerate the audio:
 *   npx tsx --tsconfig tsconfig.json scripts/generate-voiceover.ts
 */
export type IntroScene = {
  id: string;
  label: string;
  narration: string;
  /** What the voice reads, when it differs from the subtitle. */
  spoken?: string;
};

export const introScenes: IntroScene[] = [
  {
    id: "problem",
    label: "Vấn đề",
    narration:
      "Nhiều doanh nghiệp đã đầu tư không ít cho công nghệ. Nhưng hệ thống vẫn rời rạc, dự án kéo dài, và số liệu giữa các phòng ban vẫn không khớp nhau.",
  },
  {
    id: "cause",
    label: "Nguyên nhân",
    narration:
      "Nguyên nhân thường không nằm ở phần mềm, mà ở chỗ bài toán chưa được làm rõ trước khi chọn công nghệ.",
  },
  {
    id: "who",
    label: "LITADA",
    narration:
      "LITADA Consulting là công ty tư vấn chuyển đổi số tại Thành phố Hồ Chí Minh. Chúng tôi làm việc theo ba bước: chọn đúng bài toán, thiết kế đúng cấu trúc, và đưa vào thực tế.",
    spoken:
      "Li ta đa Consulting là công ty tư vấn chuyển đổi số tại Thành phố Hồ Chí Minh. Chúng tôi làm việc theo ba bước: chọn đúng bài toán, thiết kế đúng cấu trúc, và đưa vào thực tế.",
  },
  {
    id: "architecture",
    label: "Kiến trúc",
    narration:
      "Trước khi đề xuất bất kỳ giải pháp nào, chúng tôi nhìn doanh nghiệp qua sáu tầng kiến trúc: kinh doanh, quy trình, dữ liệu, ứng dụng, tích hợp và hạ tầng.",
  },
  {
    id: "services",
    label: "Dịch vụ",
    narration:
      "Từ đó, LITADA tư vấn sáu mảng: chiến lược chuyển đổi số, kiến trúc doanh nghiệp, quản trị dự án, ứng dụng AI, trải nghiệm khách hàng đa kênh và hệ thống ERP.",
    spoken:
      "Từ đó, Li ta đa tư vấn sáu mảng: chiến lược chuyển đổi số, kiến trúc doanh nghiệp, quản trị dự án, ứng dụng ây ai, trải nghiệm khách hàng đa kênh và hệ thống i a pi.",
  },
  {
    id: "vendor",
    label: "Chọn nhà cung cấp",
    narration:
      "Khi cần chọn nhà cung cấp, LITADA đứng về phía doanh nghiệp: làm rõ yêu cầu, cho các bên demo trên tình huống thật, và chấm điểm minh bạch trước khi ký hợp đồng.",
    spoken:
      "Khi cần chọn nhà cung cấp, Li ta đa đứng về phía doanh nghiệp: làm rõ yêu cầu, cho các bên trình diễn trên tình huống thật, và chấm điểm minh bạch trước khi ký hợp đồng.",
  },
  {
    id: "team",
    label: "Đồng hành",
    narration:
      "Dự án đi qua sáu bước, từ đánh giá đến chuyển giao, với một đầu mối chịu trách nhiệm. Khi cần chuyên môn sâu, chúng tôi huy động mạng lưới chuyên gia, và đào tạo đội ngũ của bạn để tự vận hành.",
  },
  {
    id: "start",
    label: "Bắt đầu",
    narration:
      "Bạn không cần bắt đầu bằng một dự án lớn. Một sprint đánh giá từ hai đến bốn tuần đủ để thấy rõ điểm nghẽn, các use case AI nên ưu tiên, và roadmap chuyển đổi.",
    spoken:
      "Bạn không cần bắt đầu bằng một dự án lớn. Một đợt đánh giá từ hai đến bốn tuần đủ để thấy rõ điểm nghẽn, các ứng dụng ây ai nên ưu tiên, và lộ trình chuyển đổi.",
  },
  {
    id: "contact",
    label: "Liên hệ",
    narration:
      "Hãy gửi cho LITADA bài toán doanh nghiệp đang vướng. Chúng tôi sẽ đề xuất cách tiếp cận phù hợp. LITADA Consulting, bắt đầu bằng một bài toán thật.",
    spoken:
      "Hãy gửi cho Li ta đa bài toán doanh nghiệp đang vướng. Chúng tôi sẽ đề xuất cách tiếp cận phù hợp. Li ta đa Consulting, bắt đầu bằng một bài toán thật.",
  },
];

/** Scene length when there is no voiceover yet: roughly reading speed, plus a pause. */
export const estimateSceneMs = (scene: IntroScene) =>
  Math.max(5000, Math.round(scene.narration.length * 62) + 1200);
