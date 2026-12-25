/*
 * Chữ giao diện tiếng Việt: tiêu đề, nút, nhãn... của từng phần trên trang.
 * Nội dung dài (dịch vụ, gói, câu hỏi thường gặp) nằm ở data/content/vi.ts.
 * Chữ bên trong các hình vẽ nằm ở dictionaries/drawings.ts.
 */
import { introScenes } from '@/data/intro-video'

const vi = {
  meta: {
    siteTitle: 'LITADA Consulting | Tư vấn chuyển đổi số, kiến trúc doanh nghiệp, PMO và AI',
    siteDescription:
      'Công ty tư vấn chuyển đổi số tại TP.HCM: kiến trúc doanh nghiệp, PMO, AI, ERP và omnichannel cho doanh nghiệp và SME, kèm đào tạo thực chiến LITADA Academy.',
    serviceCatalog: 'Dịch vụ tư vấn',
    areaServed: 'Việt Nam'
  },

  nav: {
    services: 'Dịch vụ',
    solutions: 'Giải pháp',
    academy: 'Academy',
    about: 'Về LITADA',
    contact: 'Liên hệ'
  },
  header: {
    mainNav: 'Chính',
    cta: 'Liên hệ tư vấn',
    openMenu: 'Mở menu',
    closeMenu: 'Đóng menu',
    language: 'Chọn ngôn ngữ'
  },
  footer: {
    nav: 'Chân trang'
  },
  breadcrumb: {
    label: 'Đường dẫn',
    home: 'Trang chủ'
  },

  /** Tiêu đề, mô tả và phần đầu của từng trang con. */
  pages: {
    services: {
      metaTitle: 'Dịch vụ tư vấn chuyển đổi số',
      metaDescription:
        'Sáu mảng tư vấn chuyển đổi số của LITADA: chiến lược, kiến trúc doanh nghiệp, PMO, AI, omnichannel và ERP, cùng các gói tư vấn ngắn để bắt đầu.',
      title: 'Dịch vụ tư vấn chuyển đổi số',
      intro:
        'Bắt đầu từ bài toán kinh doanh, xác định kiến trúc phù hợp và đồng hành đến khi hệ thống vận hành. Tư vấn gắn với quản trị, công nghệ và năng lực đội ngũ.',
      faqDescription: 'Những câu hỏi doanh nghiệp thường đặt ra khi chọn dịch vụ tư vấn.'
    },
    solutions: {
      metaTitle: 'Giải pháp cùng đối tác công nghệ',
      metaDescription:
        'Giải pháp Omnichannel & CX, Data & BI và AI cho doanh nghiệp: LITADA tư vấn, thiết kế kiến trúc và quản trị triển khai cùng đối tác công nghệ.',
      title: 'Giải pháp cùng đối tác công nghệ',
      intro:
        'LITADA làm rõ nhu cầu, thiết kế kiến trúc và quản trị triển khai. Đối tác công nghệ cung cấp nền tảng phù hợp với từng bài toán.'
    },
    academy: {
      metaTitle: 'LITADA Academy: đào tạo chuyển đổi số',
      metaDescription:
        'LITADA Academy: đào tạo chuyển đổi số, AI, PMO và kiến trúc doanh nghiệp cho lãnh đạo, SME và sinh viên, kết hợp case thực tế và dự án thực hành.',
      title: 'LITADA Academy: đào tạo để làm được việc',
      intro:
        'Chương trình cho doanh nghiệp, SME và trường đại học. Mỗi khóa đi từ kiến thức ngành đến case doanh nghiệp, dự án thực hành và buổi trình bày kết quả.',
      faqDescription: 'Những điều học viên và doanh nghiệp thường hỏi về LITADA Academy.'
    },
    about: {
      metaTitle: 'Về chúng tôi',
      metaDescription:
        'LITADA Consulting là công ty tư vấn chuyển đổi số tại TP.HCM, làm việc trực tiếp với ban lãnh đạo và điều phối mạng lưới chuyên gia dưới một đầu mối.',
      title: 'Tư vấn từ chiến lược đến triển khai',
      intro:
        'LITADA là công ty tư vấn chuyển đổi số tại TP. Hồ Chí Minh. Chúng tôi đồng hành cùng doanh nghiệp từ lúc chọn bài toán, thiết kế kiến trúc đến khi hệ thống đưa vào vận hành.'
    },
    contact: {
      metaTitle: 'Liên hệ tư vấn',
      metaDescription:
        'Liên hệ LITADA Consulting để trao đổi về bài toán chuyển đổi số, PMO, AI hoặc ERP của doanh nghiệp. Email it@litada.com, TP. Hồ Chí Minh.',
      title: 'Liên hệ tư vấn',
      intro:
        'Mô tả ngắn vấn đề doanh nghiệp đang gặp. LITADA sẽ liên hệ lại để hẹn buổi trao đổi và đề xuất cách tiếp cận phù hợp.'
    }
  },

  /** Video giới thiệu ở đầu trang chủ. Lời thuyết minh nằm ở data/intro-video.ts. */
  video: {
    titleStart: 'Chọn đúng công nghệ, triển khai đúng cách,',
    titleAccent: 'không lãng phí ngân sách.',
    /** {length} được thay bằng độ dài video, ví dụ "1 phút 14 giây". */
    description:
      'LITADA tư vấn chuyển đổi số, kiến trúc hệ thống, quản lý dự án và ứng dụng AI cho doanh nghiệp tại Việt Nam. Xem video {length} để hiểu cách chúng tôi làm việc.',
    lengthFormat: '{m} phút {s} giây',
    ctaPrimary: 'Gửi bài toán cho LITADA',
    ctaSecondary: 'Doanh nghiệp bạn đang gặp vấn đề gì?',
    regionLabel: 'Video giới thiệu LITADA',
    watch: 'Xem video',
    withVoice: 'Có thuyết minh, nên bật âm thanh',
    withoutVoice: 'Có nhạc nền và phụ đề',
    unmute: 'Bật âm thanh',
    mute: 'Tắt âm thanh',
    pause: 'Tạm dừng',
    replay: 'Xem lại',
    play: 'Phát',
    scenesLabel: 'Các cảnh',
    /** {n}: số thứ tự cảnh, {label}: tên cảnh. */
    goToScene: 'Đến cảnh {n}: {label}',
    subtitlesOff: 'Tắt phụ đề',
    subtitlesOn: 'Bật phụ đề',
    captionWithVoice: 'Video có thuyết minh và nhạc nền. Bấm biểu tượng loa để tắt tiếng, biểu tượng phụ đề để ẩn chữ.',
    captionWithoutVoice: 'Video có nhạc nền và phụ đề. Bấm biểu tượng loa để tắt tiếng.',
    /** {voice}: tên giọng đọc. */
    creditVieneu: 'Giọng đọc AI "{voice}" tạo bằng VieNeu-TTS (giấy phép Apache 2.0).',
    creditPiper: 'Giọng đọc tạo bằng Piper, mô hình huấn luyện trên bộ dữ liệu VAIS-1000 (giấy phép CC BY 4.0).',
    creditKokoro: 'Giọng đọc AI tiếng Anh "{voice}" tạo bằng Kokoro (giấy phép Apache 2.0).',
    /** Tên cảnh và phụ đề, theo thứ tự cảnh. Bản tiếng Việt lấy từ kịch bản thu âm data/intro-video.ts. */
    captions: introScenes.map(({ label, narration }) => ({ label, narration })),
    /** Chữ trong từng cảnh của video. */
    scenes: {
      problem: {
        title: 'Đầu tư công nghệ, nhưng chưa thấy kết quả',
        items: [
          'Hệ thống rời rạc',
          'Dự án kéo dài',
          'Nhập một dữ liệu ở nhiều nơi',
          'Số liệu giữa các phòng ban không khớp'
        ]
      },
      cause: {
        title: 'Vấn đề nằm ở thứ tự',
        wrongLabel: 'Công nghệ trước',
        wrong: ['Chọn phần mềm', 'Triển khai', 'Mới thấy vấn đề'],
        rightLabel: 'Bài toán trước',
        right: ['Làm rõ bài toán', 'Thiết kế kiến trúc', 'Chọn công nghệ', 'Ra kết quả']
      },
      who: {
        intro: 'LITADA Consulting, tư vấn chuyển đổi số tại TP. Hồ Chí Minh'
      },
      architecture: {
        title: 'Nhìn toàn cảnh trước khi đề xuất',
        text: 'Sáu tầng kiến trúc, từ mô hình kinh doanh xuống đến hạ tầng, để không còn giải pháp chắp vá.'
      },
      services: {
        title: 'Sáu mảng tư vấn'
      },
      vendor: {
        title: 'Chọn nhà cung cấp, đứng về phía doanh nghiệp',
        criteria: ['Đáp ứng nghiệp vụ', 'Chi phí sở hữu', 'Năng lực triển khai', 'Mức độ rủi ro thấp'],
        options: ['Phương án A', 'Phương án B', 'Phương án C'],
        best: 'Phù hợp nhất'
      },
      team: {
        title: 'Một đầu mối, đúng chuyên gia cho từng phần việc'
      },
      start: {
        title: 'Bắt đầu nhỏ, thấy rõ ngay',
        text: 'Không cần khởi động bằng một dự án lớn.',
        duration: '2 đến 4 tuần',
        outputs: ['Đánh giá hiện trạng', 'Các điểm nghẽn lớn nhất', 'Use case AI nên ưu tiên', 'Roadmap chuyển đổi']
      },
      contact: {
        title: 'Bắt đầu bằng một bài toán thật.',
        cta: 'Gửi bài toán cho LITADA'
      }
    }
  },

  hero: {
    lead: 'Từ chiến lược đến kết quả triển khai. LITADA đồng hành cùng doanh nghiệp về chuyển đổi số, kiến trúc, AI và quản trị dự án, kết hợp đào tạo thực chiến và mạng lưới chuyên gia.',
    explore: 'Khám phá dịch vụ',
    contact: 'Liên hệ tư vấn'
  },

  problems: {
    title: 'Doanh nghiệp bạn đang gặp chuyện gì?',
    description: 'Chọn tình huống giống doanh nghiệp bạn nhất để xem LITADA giúp được gì.',
    helpVia: 'LITADA giúp qua:',
    unsureTitle: 'Chưa chắc vấn đề nằm ở đâu?',
    unsureText:
      'Bắt đầu bằng một đợt đánh giá 2 đến 4 tuần (Digital & AI Readiness Sprint). Kết quả cho biết nên ưu tiên việc gì trước, tránh đầu tư nhầm chỗ.',
    unsureCta: 'Xem gói đánh giá'
  },

  servicesOverview: {
    titleStart: 'Sáu mảng tư vấn chuyển đổi số. Một mục tiêu:',
    titleAccent: 'kết quả thật.',
    description:
      'Bắt đầu từ bài toán kinh doanh, xác định kiến trúc phù hợp và đồng hành đến triển khai. Tư vấn gắn với quản trị, công nghệ và năng lực đội ngũ.',
    more: 'Xem chi tiết'
  },

  capabilities: {
    title: 'Sáu mảng tư vấn chuyển đổi số, một mục tiêu là kết quả thật',
    description:
      'Mỗi mảng làm việc trên những tầng khác nhau của doanh nghiệp, từ mô hình kinh doanh xuống đến hạ tầng công nghệ.',
    /** "{service} tác động lên ..." */
    affects: 'tác động lên',
    allLayers: 'cả sáu tầng kiến trúc.',
    /** {layers}: danh sách tầng, viết thường. */
    someLayers: 'tầng {layers}.',
    layersLabel: 'Tầng:'
  },

  serviceDetails: {
    title: 'Chi tiết từng dịch vụ',
    description: 'Dấu hiệu cho thấy doanh nghiệp cần dịch vụ, những việc LITADA làm và kết quả bàn giao.',
    navLabel: 'Các dịch vụ',
    signs: 'Khi nào bạn cần',
    activities: 'LITADA làm gì',
    outputs: 'Bạn nhận được'
  },

  engagement: {
    title: 'Hình thức hợp tác',
    description:
      'Chọn cách làm việc phù hợp với giai đoạn và nguồn lực của doanh nghiệp. Có thể bắt đầu nhỏ rồi mở rộng.'
  },

  packages: {
    title: 'Bắt đầu bằng một gói tư vấn ngắn',
    description:
      'Không cần khởi động bằng một dự án lớn. Một sprint ngắn đủ để thấy rõ vấn đề, roadmap và quyết định tiếp theo.',
    youGet: 'Bạn nhận được:'
  },

  faq: {
    title: 'Câu hỏi thường gặp',
    description: 'Những điều doanh nghiệp thường muốn biết trước buổi trao đổi đầu tiên.'
  },

  solutions: {
    title: 'Ba nhóm giải pháp, một mô hình quản trị',
    description:
      'LITADA phụ trách tư vấn, kiến trúc và quản trị triển khai. Đối tác công nghệ đảm nhận nền tảng và năng lực chuyên sâu.',
    litadaTitle: 'LITADA đảm nhận',
    litadaText: 'Làm rõ nhu cầu, thiết kế kiến trúc, chọn nhà cung cấp và quản trị triển khai đến khi vận hành.',
    partnerTitle: 'Đối tác công nghệ đảm nhận',
    partnerText: 'Nền tảng CRM, Contact Center, dữ liệu, AI, cloud và năng lực kỹ thuật chuyên sâu.'
  },

  solutionDetails: {
    title: 'Mỗi nhóm giải pháp giải quyết điều gì',
    description: 'Bắt đầu từ vấn đề doanh nghiệp đang gặp, sau đó mới đến các thành phần công nghệ cần có.',
    problems: 'Vấn đề thường gặp',
    components: 'Thành phần giải pháp',
    role: 'Vai trò của LITADA:'
  },

  responsibility: {
    title: 'Ai làm gì trong một dự án giải pháp',
    description: 'Phân vai rõ từ đầu giúp doanh nghiệp biết ai chịu trách nhiệm ở từng giai đoạn.',
    caption: 'Phân vai giữa doanh nghiệp, LITADA và đối tác công nghệ',
    phase: 'Giai đoạn'
  },

  vendorSelection: {
    title: 'Cách LITADA chọn nhà cung cấp cùng doanh nghiệp',
    description:
      'Một quy trình minh bạch để so sánh các nhà cung cấp trên cùng một tiêu chuẩn, trước khi doanh nghiệp ký hợp đồng.'
  },

  academy: {
    title: 'Các chương trình đào tạo',
    description:
      'Kết hợp kiến thức ngành, case doanh nghiệp, workshop, mentoring và dự án thực hành. Triển khai in-house, theo lớp SME hoặc hợp tác cùng trường.',
    caption: 'Các chương trình của LITADA Academy',
    program: 'Chương trình',
    audience: 'Dành cho',
    /** Đứng trước tên nhóm học viên: "Dành cho ban lãnh đạo..." */
    for: 'Dành cho'
  },

  programDetails: {
    title: 'Nội dung từng chương trình',
    description:
      'Mỗi chương trình có nội dung riêng cho từng nhóm học viên và kết thúc bằng một sản phẩm dùng được.',
    modules: 'Nội dung chính',
    outcome: 'Kết quả sau khóa học'
  },

  courseFormats: {
    title: 'Hình thức tổ chức',
    description: 'Cùng một chương trình có thể tổ chức theo nhiều cách, tùy đối tượng và mục tiêu.'
  },

  principles: {
    title: 'Nguyên tắc làm việc',
    description:
      'Năm điều LITADA giữ trong mọi dự án, dù là một sprint ngắn hay một chương trình chuyển đổi nhiều năm.'
  },

  processDetails: {
    title: 'Điều gì diễn ra ở từng bước',
    description: 'Mỗi bước có việc cụ thể và một kết quả bàn giao, để doanh nghiệp luôn biết dự án đang ở đâu.',
    output: 'Đầu ra:'
  },

  expertNetwork: {
    title: 'Một đầu mối, đúng chuyên gia cho từng phần việc',
    domains: 'Lĩnh vực trong mạng lưới:'
  },

  audience: {
    title: 'Chúng tôi làm việc với ai'
  },

  howWeWork: {
    titleStart: 'Một hành trình',
    titleAccent: 'liền mạch.',
    description:
      'Sáu bước nối tiếp nhau. Doanh nghiệp có thể bắt đầu với LITADA ở bất kỳ bước nào, từ đánh giá hiện trạng đến đào tạo đội ngũ.',
    step: 'Bước'
  },

  ctaBand: {
    title: 'Bắt đầu bằng một bài toán thật.',
    text: 'Gửi cho LITADA vấn đề doanh nghiệp đang vướng. Chúng tôi sẽ đề xuất cách tiếp cận, phạm vi và mô hình triển khai phù hợp.',
    button: 'Liên hệ tư vấn'
  },

  ctaSection: {
    title: 'Bắt đầu bằng một bài toán thật.',
    text: 'Gửi cho LITADA vấn đề doanh nghiệp đang vướng. Đây là những gì xảy ra sau đó:',
    orEmail: 'Hoặc email trực tiếp',
    phone: 'Điện thoại',
    zalo: 'Zalo',
    zaloText: 'nhắn tin cho LITADA'
  },

  contactPrep: {
    title: 'Chuẩn bị cho buổi trao đổi đầu tiên',
    description:
      'Không bắt buộc, nhưng những thông tin này giúp buổi trao đổi đi thẳng vào vấn đề. Chưa có đủ cũng không sao.',
    attach: 'Muốn gửi tài liệu kèm theo? Gửi trực tiếp đến'
  },

  contactForm: {
    name: 'Họ tên',
    company: 'Công ty',
    reach: 'Số điện thoại, Zalo hoặc email để LITADA liên hệ lại',
    topic: 'Mảng bạn quan tâm',
    topicPlaceholder: 'Chọn một mảng',
    extraTopics: ['Đào tạo (LITADA Academy)', 'Chưa rõ, cần trao đổi thêm'],
    message: 'Bài toán doanh nghiệp đang gặp',
    messagePlaceholder: 'Ví dụ: chúng tôi có 4 dự án chạy song song nhưng ban giám đốc không có báo cáo chung.',
    submit: 'Gửi bài toán cho LITADA',
    sending: 'Đang gửi…',
    privacy: 'Thông tin chỉ dùng để LITADA liên hệ lại với bạn về bài toán này.',
    sentTitle: 'Đã gửi bài toán cho LITADA.',
    /** {reach}: cách liên hệ khách vừa nhập. */
    sentText: 'LITADA sẽ liên hệ lại qua {reach} để hẹn buổi trao đổi đầu tiên.',
    sendAnother: 'Gửi thêm một bài toán khác',
    invalid: 'Vui lòng kiểm tra lại: cần họ tên, cách liên hệ lại và mô tả bài toán (ít nhất 10 ký tự).',
    busy: 'Bạn vừa gửi nhiều lần. Vui lòng thử lại sau ít phút, hoặc liên hệ trực tiếp:',
    unavailable: 'Chưa gửi tự động được. Nội dung bạn nhập vẫn còn, hãy gửi bằng một trong các cách sau:',
    sendEmail: 'Gửi qua email',
    copy: 'Sao chép nội dung',
    copied: 'Đã sao chép nội dung',
    zalo: 'Nhắn Zalo',
    /** {phone}: số điện thoại. */
    call: 'Gọi {phone}',
    /** {email}: địa chỉ email. */
    inbox: 'Email nhận: {email}',
    /** Tiêu đề và nội dung email khi khách gửi bằng ứng dụng email của họ. */
    mailSubject: '[{topic}] Yêu cầu tư vấn từ {from}',
    mailName: 'Họ tên',
    mailCompany: 'Công ty',
    mailReach: 'Liên hệ lại qua',
    mailTopic: 'Mảng quan tâm'
  },

  quickContact: {
    zaloLabel: 'Nhắn Zalo cho LITADA',
    /** {phone}: số điện thoại. */
    callLabel: 'Gọi LITADA {phone}',
    call: 'Gọi ngay'
  },

  blueprints: {
    titleStart: 'Bản vẽ kiến trúc,',
    titleAccent: 'trước khi viết dòng code đầu tiên.',
    description:
      'Sáu mô hình tham chiếu LITADA dùng để cùng doanh nghiệp nhìn rõ bài toán. Mỗi dự án sẽ có bản vẽ riêng theo thực tế của doanh nghiệp.',
    tabsLabel: 'Chọn bản vẽ',
    useWhen: 'Phù hợp khi doanh nghiệp',
    caption:
      'Mô hình tham chiếu do LITADA biên soạn để minh họa cách tiếp cận, không phải sơ đồ của một khách hàng cụ thể.',
    swipe: 'Vuốt ngang để xem toàn bộ bản vẽ.',
    gate: 'Cổng phê duyệt:',
    gateNote: 'Mỗi ◆ là một cổng phê duyệt: dự án chỉ sang giai đoạn sau khi doanh nghiệp đồng ý.',
    /** Thứ tự giống danh sách bản vẽ trong components/sections/architecture-blueprints.tsx. */
    items: [
      {
        label: 'Kiến trúc doanh nghiệp',
        title: 'Từ chiến lược đến hạ tầng, trên một bản đồ',
        summary:
          'Sáu tầng kiến trúc nối mục tiêu kinh doanh với quy trình, dữ liệu, ứng dụng và hạ tầng, để mỗi khoản đầu tư công nghệ đều trả lời được: nó phục vụ mục tiêu nào.',
        useWhen: ['Có nhiều hệ thống rời rạc', 'Sắp đầu tư công nghệ lớn', 'Cần lộ trình chuyển đổi nhiều năm'],
        linkLabel: 'Dịch vụ Enterprise Architecture'
      },
      {
        label: 'Kiến trúc hệ thống',
        title: 'Các hệ thống nói chuyện với nhau thế nào',
        summary:
          'Từ kênh khách hàng đi qua lớp truy cập, dịch vụ nghiệp vụ, tích hợp, dữ liệu đến hạ tầng. Bảo mật và vận hành được thiết kế xuyên suốt, không gắn thêm ở cuối.',
        useWhen: [
          'Kết nối CRM, ERP và các kênh bán',
          'Thay thế hệ thống cũ',
          'Đánh giá đề xuất kỹ thuật của nhà cung cấp'
        ],
        linkLabel: 'Dịch vụ ERP & Enterprise Systems'
      },
      {
        label: 'Kiến trúc sản phẩm',
        title: 'Một sản phẩm số gồm những khối nào',
        summary:
          'Tách phần người dùng nhìn thấy, các mô-đun nghiệp vụ và dịch vụ dùng chung, để đội phát triển làm song song và sản phẩm mở rộng được mà không phải viết lại.',
        useWhen: [
          'Xây app, website bán hàng hoặc cổng khách hàng',
          'Lên phạm vi cho phiên bản đầu tiên',
          'Chọn mua sẵn hay tự xây'
        ],
        linkLabel: 'Dịch vụ Omnichannel & CX'
      },
      {
        label: 'Kiến trúc dữ liệu',
        title: 'Dữ liệu đi từ nguồn đến quyết định',
        summary:
          'Dữ liệu được thu thập từ các hệ thống, làm sạch qua từng vùng lưu trữ, thống nhất định nghĩa chỉ số, rồi mới phục vụ báo cáo, phân tích và AI.',
        useWhen: ['Mỗi phòng ban một con số', 'Báo cáo phải làm tay bằng Excel', 'Chuẩn bị dữ liệu cho AI'],
        linkLabel: 'Giải pháp Data & BI'
      },
      {
        label: 'Kiến trúc AI',
        title: 'AI làm việc trong doanh nghiệp, có kiểm soát',
        summary:
          'Yêu cầu được điều phối tới đúng agent. Agent dùng công cụ và tri thức nội bộ để làm việc. Con người duyệt các bước quan trọng, mọi thao tác đều được ghi lại và đo lường.',
        useWhen: ['Tìm use case AI đáng đầu tư', 'Xây trợ lý tri thức nội bộ', 'Đặt quy tắc dùng AI an toàn'],
        linkLabel: 'Dịch vụ AI & Intelligent Enterprise'
      },
      {
        label: 'Quy trình quản lý dự án',
        title: 'Ai làm gì, ở giai đoạn nào',
        summary:
          'Năm giai đoạn với cổng phê duyệt ở giữa. Vai trò của doanh nghiệp, PMO và nhà cung cấp được tách rõ, kèm đầu ra cụ thể cho từng giai đoạn.',
        useWhen: ['Dự án hay trễ hạn, vượt ngân sách', 'Làm việc với nhiều nhà cung cấp', 'Thiết lập PMO lần đầu'],
        linkLabel: 'Dịch vụ PMO & Project Excellence'
      }
    ]
  },

  /** Trợ lý chat ở góc phải màn hình. */
  chat: {
    name: 'Trợ lý LITADA',
    subtitle: 'Bản demo, trả lời theo nội dung website',
    welcome: 'Chào bạn! Mình là trợ lý của LITADA. Bạn muốn tìm hiểu điều gì?',
    teaser: 'Chào bạn! Cần tìm hiểu dịch vụ nào?',
    hideTeaser: 'Ẩn lời chào',
    open: 'Mở trợ lý LITADA',
    close: 'Đóng trợ lý LITADA',
    closePanel: 'Đóng trợ lý',
    typing: 'Trợ lý đang trả lời',
    inputLabel: 'Câu hỏi của bạn',
    placeholder: 'Nhập câu hỏi, ví dụ: tư vấn ERP',
    send: 'Gửi câu hỏi'
  },
  /** Trang 404: địa chỉ gõ sai hoặc trang không còn. */
  notFound: {
    metaTitle: 'Không tìm thấy trang',
    label: 'Lỗi 404',
    title: 'Trang bạn tìm không có ở đây.',
    description:
      'Địa chỉ có thể bị gõ nhầm, hoặc trang đã được đổi tên. Bạn có thể bắt đầu lại từ trang chủ, hoặc chọn một mục bên dưới.',
    youTyped: 'Địa chỉ bạn đã mở',
    home: 'Về trang chủ',
    contact: 'Liên hệ LITADA',
    pagesTitle: 'Có thể bạn đang tìm',
    pages: {
      services: 'Sáu mảng tư vấn: chuyển đổi số, kiến trúc, PMO, AI, bán hàng đa kênh và ERP.',
      solutions: 'Giải pháp theo từng bài toán của doanh nghiệp.',
      academy: 'Đào tạo và chuyển giao năng lực cho đội ngũ.',
      about: 'LITADA là ai và cách chúng tôi làm việc.'
    }
  }
}

/** Mọi bản dịch phải có đủ các mục như bản tiếng Việt. */
export type Dictionary = typeof vi
export default vi
