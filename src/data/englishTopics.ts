import type { StudyTopic } from '../types/study';

export const englishTopics: StudyTopic[] = [
  {
    id: 'anh-01',
    subject: 'anh',
    order: 1,
    title: 'Dạng bài mới GDPT 2018: Biển báo, Thông báo & Sắp xếp đoạn văn',
    subtitle: 'Signs & Notices, Announcement Cloze và Logical Sentence Ordering',
    examWeight: '2,0 – 2,5 điểm',
    tags: ['GDPT 2018', 'Dạng bài mới', 'Biển báo', 'Sắp xếp câu'],
    summary:
      'Điểm thay đổi rõ nhất trong đề thi Tiếng Anh vào 10 (Hà Nội & TP.HCM) từ 2025 là xuất hiện các dạng câu hỏi kiểm tra năng lực ngôn ngữ thực tế: đọc hiểu biển báo/thông báo ngắn, điền từ vào tờ rơi/thông báo (announcement) và sắp xếp các câu thành đoạn văn/hội thoại mạch lạc.',
    theorySections: [
      {
        heading: '1. Dạng Đọc biển báo & Thông báo ngắn (Signs & Notices)',
        points: [
          'Nhóm Cấm đoán (Prohibition): *No + V-ing / Do not + V / Prohibited / Forbidden / Must not / Are not allowed to*.',
          'Nhóm Bắt buộc (Obligation): *Must / Have to / Required to / Compulsory / Keep + Adj (Keep quiet, Keep off the grass)*.',
          'Nhóm Cảnh báo (Warning): *Caution / Warning / Mind your head / Watch your step / Fragile / Slippery when wet*.',
          'Nhóm Thông báo ưu đãi – thời gian: chú ý các từ giới hạn như *only, until, at least, free of charge, out of order (bị hỏng), staff only (chỉ dành cho nhân viên)*.',
        ],
      },
      {
        heading: '2. Dạng Sắp xếp câu thành đoạn văn / hội thoại (Sentence Ordering)',
        points: [
          'Bước 1: Xác định câu mở đầu (Topic sentence) — thường giới thiệu chủ đề chung, không bắt đầu bằng đại từ thay thế mơ hồ (*He, It, They, This*) hay từ nối tiếp theo (*Moreover, However, Finally*).',
          'Bước 2: Ghép cặp câu theo **từ nối trình tự** (*First → Next / Then → After that → Finally*) hoặc **quan hệ nguyên nhân – kết quả** (*Because / Therefore / As a result*).',
          'Bước 3: Kiểm tra liên kết đại từ: Danh từ xuất hiện trước (*a new library*), đại từ thay thế xuất hiện ngay sau (*It offers...*).',
        ],
      },
    ],
    keyFormulas: [
      {
        title: 'Mẹo loại trừ nhanh câu Biển báo',
        formula: 'Đọc từ khóa cốt lõi trên biển  →  Xác định sắc thái (Cấm / Bắt buộc / Cho phép / Cảnh báo)  →  Loại đáp án ngược nghĩa',
      },
    ],
    commonMistakes: [
      'Nhầm *Out of order* (máy bị hỏng, không hoạt động) với *Out of stock* (hết hàng).',
      'Nhầm *Free of charge* (miễn phí) với *Extra charge* (phụ phí).',
      'Trong bài sắp xếp đoạn văn, không nhìn vào các phương án A, B, C, D trước để tận dụng manh mối câu đầu tiên.',
    ],
    examTips: [
      'Với dạng Sắp xếp đoạn văn, hãy nhìn nhanh chữ cái đầu tiên của 4 đáp án A, B, C, D: thường chỉ có 2 ứng viên cho câu mở đầu — kiểm tra ngay 2 câu đó để tiết kiệm 50% thời gian!',
    ],
    problems: [
      {
        id: 'anh-01-p1',
        title: 'Đọc hiểu Thông báo (Notice) & Sắp xếp đoạn văn logic',
        difficulty: 'Thông hiểu',
        source: 'Cấu trúc đề minh họa GDPT 2018',
        excerpt:
          '[NOTICE]\nSCHOOL LIBRARY\nPlease return all borrowed books before Friday, June 15th. Late returns will incur a fine of 5,000 VND per day.',
        prompt:
          'Câu 1: What does the notice say?\nA. Students can borrow books for free after June 15th.\nB. Students must pay 5,000 VND to borrow a book.\nC. Students who return books after June 15th have to pay a daily fee.\nD. The library will be closed until Friday, June 15th.\n\nCâu 2: Put the sentences (a–c) in the correct order to complete the paragraph.\n"Last weekend, our class joined a green volunteer campaign in our neighborhood. ___"\na. After that, we planted twenty young trees along the main sidewalk.\nb. First, we divided into small groups to collect plastic bottles around the local park.\nc. Finally, everyone felt proud because the neighborhood looked much cleaner and fresher.',
        hints: [
          'Câu 1: "incur a fine of 5,000 VND per day" = chịu khoản phạt 5.000đ mỗi ngày nếu trả muộn.',
          'Câu 2: Nhìn các từ nối trình tự thời gian: First → After that → Finally.',
        ],
        solution: [
          '**Câu 1: Chọn C.** Cụm *"Late returns will incur a fine of 5,000 VND per day"* đồng nghĩa với việc học sinh trả sách sau ngày 15/6 sẽ phải đóng phí phạt theo từng ngày.',
          '**Câu 2: Thứ tự đúng là b – a – c.**\n- **b** bắt đầu bằng *First* (việc làm đầu tiên: chia nhóm nhặt chai nhựa).\n- **a** nối tiếp bằng *After that* (sau đó trồng 20 cây non).\n- **c** khép lại bằng *Finally* (cuối cùng cảm thấy tự hào).',
        ],
        answer: 'Câu 1: C | Câu 2: b – a – c',
      },
    ],
  },
  {
    id: 'anh-02',
    subject: 'anh',
    order: 2,
    title: 'Hệ thống Thì (Tenses), Phối hợp thì & Dạng động từ',
    subtitle: '8 thì cốt lõi THCS, phối hợp When/While/Since và V-ing / to-V / V-bare',
    examWeight: '1,5 điểm',
    tags: ['Ngữ pháp', 'Tenses', 'Gerund & Infinitive'],
    summary:
      'Nền tảng bắt buộc cho mọi phần trong đề thi (từ trắc nghiệm ngữ pháp, tìm lỗi sai đến viết lại câu). Đặc biệt hay ra câu phân biệt Quá khứ đơn vs Hiện tại hoàn thành và Quá khứ tiếp diễn vs Quá khứ đơn.',
    theorySections: [
      {
        heading: '1. Cặp thì dễ nhầm & hay thi nhất',
        points: [
          'Quá khứ đơn ($V_2/V_{ed}$) vs Hiện tại hoàn thành ($\\text{have/has} + V_3/V_{ed}$): QKĐ có mốc thời gian cụ thể đã kết thúc (*yesterday, last year, in 2020, ago*); HTHT gắn với *since, for, yet, already, just, ever, never, recently, so far*.',
          'Phối hợp Quá khứ tiếp diễn & Quá khứ đơn: Hành động đang diễn ra (*was/were + V-ing*) thì hành động khác xen vào (*V2/ed*) với *When / While*.',
          'Quá khứ hoàn thành ($\\text{had} + V_3/V_{ed}$): Hành động xảy ra trước một hành động khác trong quá khứ (*Before + QKĐ, QKHT*; *After + QKHT, QKĐ*).',
        ],
      },
      {
        heading: '2. Dạng động từ (Verb Patterns)',
        points: [
          'Theo sau bởi **V-ing**: *enjoy, avoid, suggest, mind, finish, keep, practice, spend time, look forward to, be interested in, be used to*.',
          'Theo sau bởi **to-V**: *decide, hope, plan, want, promise, refuse, manage, agree, afford, would like, It takes + O + time + to-V*.',
          'Theo sau bởi **V-nguyên thể (bare infinitive)**: *make/let + O + V*, động từ khuyết thiếu (*can, should, must*), *used to + V* (đã từng).',
          'Nhóm đổi nghĩa: *remember/forget + to-V* (nhớ/quên phải làm gì) vs *+ V-ing* (nhớ/quên đã làm gì); *stop + to-V* (dừng lại để làm việc khác) vs *+ V-ing* (ngừng hẳn việc đang làm).',
        ],
      },
    ],
    keyFormulas: [
      {
        title: 'Chuyển đổi Hiện tại hoàn thành ↔ Quá khứ đơn (cực hay ra viết lại câu)',
        formula: 'S + started / began + V-ing + ... ago  ⇔  S + have/has + V3/ed + for ...',
        note: 'Ví dụ: She started learning English 5 years ago ⇔ She has learned English for 5 years.',
      },
      {
        title: 'Phân biệt used to và be/get used to',
        formula: 'used to + V (đã từng làm trong quá khứ)  ≠  be/get used to + V-ing / N (quen với việc gì)',
      },
    ],
    commonMistakes: [
      'Dùng *to + V* sau *look forward to* hoặc *be used to* (đúng phải là **V-ing** vì *to* ở đây là giới từ).',
      'Dùng Hiện tại hoàn thành khi trong câu đã có *ago* hoặc *last week*.',
    ],
    examTips: [
      'Gặp *since* trong câu có hai mệnh đề: vế chứa *since* chia **Quá khứ đơn**, vế còn lại chia **Hiện tại hoàn thành**.',
    ],
    problems: [
      {
        id: 'anh-02-p1',
        title: 'Chia thì & chọn dạng động từ chuẩn xác',
        difficulty: 'Cơ bản',
        source: 'Trọng tâm Ngữ pháp vào 10',
        prompt:
          'Chọn đáp án đúng:\n1) While my mother ___ dinner, the lights suddenly went out.\n   A. cooked   B. was cooking   C. has cooked   D. is cooking\n2) We are really looking forward to ___ you at the graduation ceremony.\n   A. see   B. saw   C. seeing   D. be seen\n3) Viết lại câu: The last time I visited Da Nang was three years ago.\n   → I haven\'t ____________________________________________.',
        hints: [
          'Câu 1: Hành động đang nấu ăn bị đèn tắt xen vào → Quá khứ tiếp diễn.',
          'Câu 2: look forward to + V-ing.',
          'Câu 3: The last time S + V2 + was + time ago ⇔ S + haven\'t/hasn\'t + V3 + for + time.',
        ],
        solution: [
          '**1) Chọn B (`was cooking`):** Mệnh đề *While* diễn tả hành động đang xảy ra trong quá khứ thì hành động *went out* xen vào.',
          '**2) Chọn C (`seeing`):** Cấu trúc cố định *look forward to + V-ing* (mong chờ làm gì).',
          '**3) Viết lại câu:** *I haven\'t visited Da Nang for three years.*',
        ],
        answer: '1) B | 2) C | 3) I haven\'t visited Da Nang for three years.',
      },
    ],
  },
  {
    id: 'anh-03',
    subject: 'anh',
    order: 3,
    title: 'Câu bị động, Câu ước (Wish) & Câu điều kiện',
    subtitle: 'Passive Voice, Wish clauses và Conditionals loại 1, loại 2, Unless',
    examWeight: '1,5 điểm',
    tags: ['Passive Voice', 'Wish', 'Conditionals', 'Viết lại câu'],
    summary:
      'Ba chuyên đề ngữ pháp xuất hiện gần như 100% trong cả phần trắc nghiệm lẫn phần viết lại câu tương đương của đề thi vào lớp 10.',
    theorySections: [
      {
        heading: '1. Câu bị động (Passive Voice)',
        points: [
          'Công thức tổng quát: $S + \\text{be (chia theo thì)} + V_3/V_{ed} + (\\text{by } O)$.',
          'Bị động với động từ khuyết thiếu: $S + \\text{can/should/must/will} + \\text{be} + V_3/V_{ed}$.',
          'Trật tự chuẩn cuối câu bị động: **Nơi chốn (Place) → by O → Thời gian (Time)**.',
        ],
      },
      {
        heading: '2. Câu ước ở hiện tại (Wish)',
        points: [
          'Ước trái với thực tế ở hiện tại: $S_1 + \\text{wish(es)} + S_2 + V_2/V_{ed}$ (động từ *to be* dùng **were** cho mọi ngôi; *can → could*, *will → would*).',
          'Nhớ quy tắc đổi ngược thể khẳng định ↔ phủ định khi viết lại câu từ thực tế sang *Wish*.',
        ],
      },
      {
        heading: '3. Câu điều kiện loại 1 & loại 2',
        points: [
          'Loại 1 (có thể xảy ra ở hiện tại/tương lai): *If + S + V(hiện tại đơn), S + will/can/may/should + V*.',
          'Loại 2 (không có thật ở hiện tại): *If + S + V2/ed (were), S + would/could/might + V*.',
          'Cấu trúc *Unless = If ... not*: Khi chuyển *If ... not* sang *Unless*, bỏ phủ định ở vế *If* và giữ nguyên vế chính.',
        ],
      },
    ],
    keyFormulas: [
      {
        title: 'Chuyển đổi Unless ↔ If ... not',
        formula: 'If you don\'t study hard, you will fail.  ⇔  Unless you study hard, you will fail.',
      },
      {
        title: 'Câu ước hiện tại',
        formula: 'S + wish(es) + S + V2/ed / were / could + V',
      },
    ],
    commonMistakes: [
      'Đặt *by O* sau trạng từ chỉ thời gian (sai: *built last year by them* → đúng: *built by them last year*).',
      'Bỏ sót trợ động từ *be* trong câu bị động với modal verb (*must finished* → sai; *must be finished* → đúng).',
      'Quên đổi khẳng định sang phủ định khi viết lại câu điều kiện loại 2 hoặc câu ước *Wish*.',
    ],
    examTips: [
      'Gặp câu viết lại với *Because* hoặc *So* ở thì hiện tại yêu cầu chuyển sang *If*, hãy nghĩ ngay đến **Câu điều kiện loại 2** (lùi thì và đảo ngược khẳng định ↔ phủ định).',
    ],
    problems: [
      {
        id: 'anh-03-p1',
        title: 'Viết lại câu Bị động, Wish và Điều kiện loại 2',
        difficulty: 'Thông hiểu',
        source: 'Dạng viết lại câu chuẩn vào 10',
        prompt:
          'Viết lại các câu sau sao cho nghĩa không đổi:\n1) People will build a new cultural center in this district next year.\n   → A new cultural center ______________________________________.\n2) What a pity! I don\'t have a laptop to join the online workshop.\n   → I wish ____________________________________________________.\n3) Nam doesn\'t live near the school, so he has to wake up early.\n   → If Nam ____________________________________________________.',
        hints: [
          'Câu 1: Bị động thì tương lai đơn: will + be + V3. Đặt nơi chốn trước thời gian.',
          'Câu 2: Hiện tại không có (don\'t have) → ước có (had).',
          'Câu 3: Thực tế ở hiện tại → Điều kiện loại 2 (lived near the school, wouldn\'t have to...).',
        ],
        solution: [
          '**1)** *A new cultural center will be built in this district next year.*',
          '**2)** *I wish I had a laptop to join the online workshop.*',
          '**3)** *If Nam lived near the school, he wouldn\'t have to wake up early.*',
        ],
        answer: '1) will be built... | 2) I wish I had... | 3) If Nam lived..., he wouldn\'t have to...',
      },
    ],
  },
  {
    id: 'anh-04',
    subject: 'anh',
    order: 4,
    title: 'Mệnh đề quan hệ & Câu tường thuật',
    subtitle: 'Relative Clauses (who, whom, which, whose, where, that) & Reported Speech',
    examWeight: '1,5 điểm',
    tags: ['Relative Clauses', 'Reported Speech', 'Ngữ pháp'],
    summary:
      'Hai điểm ngữ pháp trọng tâm của Tiếng Anh 9 GDPT 2018. Đặc biệt lưu ý mệnh đề quan hệ không xác định (có dấu phẩy — không dùng *that*) và câu tường thuật dạng câu hỏi (Yes/No và Wh-questions).',
    theorySections: [
      {
        heading: '1. Mệnh đề quan hệ (Relative Clauses)',
        points: [
          '*Who* (chỉ người, làm S/O), *Whom* (chỉ người, làm O), *Which* (chỉ vật), *Whose + Noun* (chỉ sở hữu).',
          '*Where* (= in/on/at which, chỉ nơi chốn), *When* (= in/on/at which, chỉ thời gian), *Why* (= for which, chỉ lý do).',
          'Quy tắc dấu phẩy (Non-defining): Sau tên riêng, tính từ sở hữu (*my, his...*), từ chỉ định (*this, that...*) phải có dấu phẩy và **TUYỆT ĐỐI KHÔNG dùng `that`**.',
        ],
      },
      {
        heading: '2. Câu tường thuật (Reported Speech)',
        points: [
          'Ba bước bắt buộc: (1) Đổi ngôi đại từ/tính từ sở hữu; (2) Lùi 1 bậc thì (Hiện tại đơn → QKĐ; Hiện tại tiếp diễn → QKTD; will → would; can → could); (3) Đổi trạng từ thời gian/nơi chốn (*now → then, today → that day, tomorrow → the next day, yesterday → the day before, here → there*).',
          'Tường thuật câu hỏi Yes/No: *S + asked (+ O) + if / whether + S + V(lùi thì)* (KHÔNG đảo ngữ!).',
          'Tường thuật câu hỏi Wh-: *S + asked (+ O) + Wh-word + S + V(lùi thì)* (KHÔNG đảo ngữ!).',
        ],
      },
    ],
    keyFormulas: [
      {
        title: 'Phân biệt Which và Where trong mệnh đề quan hệ',
        formula: 'Sau chỗ trống thiếu Chủ ngữ hoặc Tân ngữ → dùng WHICH  |  Mệnh đề sau đã đủ S + V + O → dùng WHERE',
      },
      {
        title: 'Trật tự câu hỏi tường thuật',
        formula: 'asked + (O) + if/whether/Wh-word + S + V (lùi thì, tuyệt đối không đảo trợ động từ)',
      },
    ],
    commonMistakes: [
      'Dùng `that` sau dấu phẩy hoặc sau giới từ (*in that* → sai; phải dùng *in which*).',
      'Giữ nguyên trật tự đảo ngữ trong câu hỏi tường thuật (sai: *asked me where did I live* → đúng: *asked me where I lived*).',
      'Dùng *where* chỉ vì thấy danh từ chỉ địa điểm đứng trước, dù mệnh đề sau thiếu tân ngữ (ví dụ: *The city **which** we visited last summer was Hoi An* — dùng *which* vì *visited* cần tân ngữ).',
    ],
    examTips: [
      'Với *whose*, kiểm tra nhanh xem ngay sau chỗ trống có một **danh từ không kèm mạo từ** (như *whose father*, *whose roof*) hay không.',
    ],
    problems: [
      {
        id: 'anh-04-p1',
        title: 'Xử lý bẫy Which/Where và câu hỏi tường thuật',
        difficulty: 'Thông hiểu',
        source: 'Đề ôn luyện chuẩn GDPT 2018',
        prompt:
          '1) Chọn đáp án đúng: Da Lat, ___ is famous for its cool climate and pine forests, attracts millions of tourists.\n   A. that   B. which   C. where   D. who\n2) Viết lại câu tường thuật: "Are you participating in the English speaking contest next week?" Lan asked Minh.\n   → Lan asked Minh ____________________________________________.',
        hints: [
          'Câu 1: Có dấu phẩy (loại `that`) và ngay sau chỗ trống là động từ `is` (thiếu chủ ngữ → chọn `which`).',
          'Câu 2: Câu hỏi Yes/No → dùng `if/whether`, lùi `are participating → was participating`, đổi `next week → the following week`.',
        ],
        solution: [
          '**1) Chọn B (`which`):** Vì có dấu phẩy nên loại `that`; ngay sau chỗ trống là động từ `is` nên cần đại từ quan hệ làm chủ ngữ chỉ vật/địa danh (`which`).',
          '**2) Viết lại câu:** *Lan asked Minh if / whether he was participating in the English speaking contest the following week.*',
        ],
        answer: '1) B | 2) Lan asked Minh if/whether he was participating in the English speaking contest the following week.',
      },
    ],
  },
  {
    id: 'anh-05',
    subject: 'anh',
    order: 5,
    title: 'So sánh, Từ nối, Từ loại & Cụm động từ',
    subtitle: 'Double comparatives, Although/Despite, Word Forms và Phrasal Verbs SGK mới',
    examWeight: '1,5 – 2,0 điểm',
    tags: ['Comparisons', 'Connectors', 'Word Forms', 'Phrasal Verbs'],
    summary:
      'Nhóm kiến thức từ vựng – cấu trúc chiếm tỷ trọng lớn trong đề TP.HCM (có phần Word Form tự điền) và đề Hà Nội (trắc nghiệm chọn từ/cụm từ).',
    theorySections: [
      {
        heading: '1. So sánh kép (Double Comparatives — trọng tâm Tiếng Anh 9 mới)',
        points: [
          'Cấu trúc "Càng ... càng ...": *The + so sánh hơn + S + V, the + so sánh hơn + S + V*.',
          'Ví dụ: *The harder you study, the better results you will get.* / *The more crowded the city is, the more polluted it becomes.*',
        ],
      },
      {
        heading: '2. Liên từ chỉ sự tương phản & nguyên nhân',
        points: [
          'Nhượng bộ (+ Mệnh đề S+V): *Although / Though / Even though* ↔ (+ Cụm danh từ / V-ing): *Despite / In spite of*.',
          'Nguyên nhân (+ Mệnh đề S+V): *Because / Since / As* ↔ (+ Cụm danh từ / V-ing): *Because of / Due to*.',
        ],
      },
      {
        heading: '3. Cụm động từ (Phrasal Verbs) xuất hiện nhiều nhất SGK Tiếng Anh 9 GDPT 2018',
        points: [
          '*pass down* (truyền lại cho thế hệ sau), *hand down* (truyền lại), *find out* (tìm ra thông tin).',
          '*cut down on* (cắt giảm), *run out of* (cạn kiệt), *get on well with* (hòa thuận với), *come down with* (bị ốm/mắc bệnh).',
          '*carry out* (tiến hành thực hiện), *look around* (đi tham quan xung quanh), *turn down* (từ chối / vặn nhỏ), *set up* (thành lập).',
        ],
      },
    ],
    keyFormulas: [
      {
        title: 'Chuyển đổi Although ↔ Despite',
        formula: 'Although + S + V  ⇔  Despite / In spite of + Noun Phrase / V-ing',
      },
      {
        title: 'Quy tắc Word Forms nhanh (Trật tự từ)',
        formula: 'a/an/the + (Adv) + Adj + Noun  |  V + Adv  |  be / feel / become / look + Adj',
      },
    ],
    commonMistakes: [
      'Dùng *Although* đi kèm *but* trong cùng một câu (sai: *Although it rained, but we went out* → bỏ *but*).',
      'Quên mạo từ *The* ở vế thứ hai trong cấu trúc so sánh kép (*The more..., more...* → thiếu *the*).',
    ],
    examTips: [
      'Với bài Word Form (đề TP.HCM), luôn xác định **từ loại cần điền (N/V/Adj/Adv)** trước, sau đó kiểm tra xem danh từ có cần số nhiều (*-s/-es*) hay tính từ có cần tiền tố phủ định (*un-/im-/in-*) theo ngữ cảnh không.',
    ],
    problems: [
      {
        id: 'anh-05-p1',
        title: 'So sánh kép, Cụm động từ và Word Form',
        difficulty: 'Thông hiểu',
        source: 'Bám sát SGK Tiếng Anh 9 GDPT 2018',
        prompt:
          '1) Chọn đáp án đúng: To protect our health, we should ___ sugary drinks and fast food.\n   A. pass down   B. cut down on   C. come down with   D. look around\n2) Cho dạng đúng của từ trong ngoặc: Tourists are impressed by the ___ of the local artisans. (CREATE)\n3) Viết lại câu dùng so sánh kép: If we plant more trees, the air will become fresher.\n   → The more _________________________________________________.',
        hints: [
          'Câu 1: "cắt giảm" = cut down on.',
          'Câu 2: Sau `the` và trước `of` cần một Danh từ → creativity.',
          'Câu 3: The more trees we plant, the fresher the air will become.',
        ],
        solution: [
          '**1) Chọn B (`cut down on`):** Nghĩa là cắt giảm (đồ uống có đường và thức ăn nhanh).',
          '**2) `creativity`:** Vị trí sau mạo từ `the` và trước giới từ `of` cần danh từ chỉ sự sáng tạo.',
          '**3) Viết lại câu:** *The more trees we plant, the fresher the air will become.*',
        ],
        answer: '1) B | 2) creativity | 3) The more trees we plant, the fresher the air will become.',
      },
    ],
  },
  {
    id: 'anh-06',
    subject: 'anh',
    order: 6,
    title: 'Kỹ năng Đọc điền (Cloze), Đọc hiểu (Reading) & Viết lại câu',
    subtitle: 'Chiến thuật Skimming/Scanning, tìm ý chính, từ đồng nghĩa và mẫu câu viết lại kinh điển',
    examWeight: '2,5 – 3,0 điểm',
    tags: ['Reading', 'Cloze Test', 'Transformation', 'Chiến thuật'],
    summary:
      'Phần đọc hiểu và viết lại câu quyết định ngưỡng điểm 8,5–9,5+. Áp dụng đúng kỹ thuật đọc lướt (skimming) tìm ý chính và đọc quét (scanning) tìm từ khóa giúp tiết kiệm thời gian và tránh bẫy suy diễn.',
    theorySections: [
      {
        heading: '1. Quy trình 3 bước làm bài Đọc hiểu (Reading Comprehension)',
        points: [
          'Bước 1: Đọc câu hỏi trước (chưa đọc cả bài) và gạch chân từ khóa (tên riêng, năm, con số, từ khóa chính).',
          'Bước 2: Làm các câu chi tiết (Detail), câu quy chiếu đại từ (*The word "it/they" refers to...*) và câu từ vựng đồng nghĩa/trái nghĩa (*CLOSEST / OPPOSITE*) trước.',
          'Bước 3: Làm câu hỏi Ý chính (*Main idea / Best title*) sau cùng khi đã nắm toàn cảnh đoạn văn.',
        ],
      },
      {
        heading: '2. Top 6 cấu trúc Viết lại câu chắc chắn gặp',
        points: [
          '*S + spend + time + V-ing* ⇔ *It takes + O + time + to-V*.',
          '*too + adj + (for O) + to-V* ⇔ *so + adj + that + S + can\'t/couldn\'t + V* ⇔ *not + adj(trái nghĩa) + enough + to-V*.',
          '*suggest + V-ing* ⇔ *suggest + (that) + S + (should) + V* ⇔ *Why don\'t we / How about...*.',
          '*S + last + V2 + ... ago* ⇔ *S + haven\'t/hasn\'t + V3 + for ...*.',
          '*prefer + V-ing + to + V-ing* ⇔ *would rather + V + than + V*.',
          '*Because + S + V* ⇔ *Because of + N/V-ing* và *Although + S + V* ⇔ *Despite / In spite of + N/V-ing*.',
        ],
      },
    ],
    keyFormulas: [
      {
        title: 'Chuyển đổi Spend ↔ It takes',
        formula: 'S + spend(s)/spent + time + V-ing  ⇔  It takes/took + O + time + to-V',
      },
    ],
    commonMistakes: [
      'Đọc lướt câu hỏi `OPPOSITE` (trái nghĩa) nhưng lại chọn đáp án đồng nghĩa.',
      'Chọn đáp án có chứa từ giống hệt bài đọc nhưng bị đảo ngược nghĩa (bẫy *not / never / rarely*).',
    ],
    examTips: [
      'Với câu *NOT true / EXCEPT*, hãy gạch chân thật đậm chữ **NOT** để không chọn nhầm đáp án đúng.',
      'Với câu quy chiếu đại từ (*refers to*), đáp án luôn nằm ở **câu ngay phía trước** hoặc vế trước của chính câu đó.',
    ],
    problems: [
      {
        id: 'anh-06-p1',
        title: 'Viết lại câu với Spend / It takes và Suggest',
        difficulty: 'Cơ bản',
        source: 'Tổng hợp đề vào 10 toàn quốc',
        prompt:
          'Viết lại câu sao cho nghĩa không đổi:\n1) It took us two hours to finish the science project.\n   → We spent _________________________________________________.\n2) "Why don\'t we organize a book fair to raise funds?" said Mai.\n   → Mai suggested ____________________________________________.',
        hints: [
          'Câu 1: spend (quá khứ: spent) + time + V-ing.',
          'Câu 2: suggest + V-ing (hoặc suggest that we should + V).',
        ],
        solution: [
          '**1)** *We spent two hours finishing the science project.*',
          '**2)** *Mai suggested organizing a book fair to raise funds.* (Hoặc: *Mai suggested that we (should) organize a book fair to raise funds.*)',
        ],
        answer: '1) We spent two hours finishing... | 2) Mai suggested organizing...',
      },
    ],
  },
  {
    id: 'anh-07',
    subject: 'anh',
    order: 7,
    title: 'Ngữ âm (Phát âm – Trọng âm) & Giao tiếp thực tế',
    subtitle: 'Quy tắc phát âm -ed / -s / nguyên âm dễ bẫy, trọng âm 2–3 âm tiết và mẫu câu giao tiếp',
    examWeight: '1,5 – 2,0 điểm',
    tags: ['Phonetics', 'Pronunciation', 'Word Stress', 'Communication'],
    summary:
      'Chiếm chắc chắn 4–6 câu mở đầu (1,0–1,5 điểm) trong đề thi vào 10 Hà Nội và TP.HCM. Đây là phần lấy điểm nhanh nhất trong 3 phút đầu phòng thi nếu thuộc lòng quy tắc trọng âm theo hậu tố và các bẫy phát âm nguyên âm.',
    theorySections: [
      {
        heading: '1. Quy tắc phát âm đuôi `-ed` và `-s/-es` chuẩn 100%',
        points: [
          'Đuôi `-ed`: đọc là `/ɪd/` sau âm `/t/, /d/` (mẹo: *tôi đi*); đọc là `/t/` sau âm vô thanh `/k, s, ʃ, tʃ, p, f, θ/` (mẹo: *khi sang sông phải chờ thu phí*); đọc là `/d/` với các âm hữu thanh còn lại.',
          'Đuôi `-s/-es`: đọc là `/ɪz/` sau `/s, z, ʃ, ʒ, tʃ, dʒ/` (đuôi chữ: *-s, -ss, -sh, -ch, -x, -ge, -ce*); đọc là `/s/` sau `/p, t, k, f, θ/` (mẹo: *phải kính phục tôi*); đọc là `/z/` với các âm còn lại.',
          'Cẩn thận các từ ngoại lệ hay bẫy: *naked, wicked, learned (adj)* đọc `/ɪd/`; chữ `gh` phát âm `/f/` (*laughed* → `/t/`, *coughs* → `/s/`) hoặc câm (*ploughed* → `/d/`).',
        ],
      },
      {
        heading: '2. Quy tắc Trọng âm (Word Stress) đánh nhanh không cần tra từ điển',
        points: [
          'Từ 2 âm tiết: Đa số **Danh từ & Tính từ** nhấn âm 1 (*TAble, HAPpy, MOther*); đa số **Động từ** nhấn âm 2 (*beGIN, deCIDE, reLAX*). Ngoại lệ hay thi: *VI-sit, O-pen, LI-sten, OF-fer, HAP-pen* (động từ nhấn âm 1); *ma-CHINE, ho-TEL, po-LICE* (danh từ nhấn âm 2).',
          'Nhấn **ngay trước** các hậu tố: `-tion / -sion` (*eduCAtion*), `-ic` (*ecoNOmic*), `-ial` (*inDUStrial*), `-ity` (*acTIvity*), `-logy / -graphy` (*biOlogy*).',
          'Nhấn **chính vào** hậu tố: `-ee` (*employEE*), `-eer` (*volunTEER*), `-ese` (*VietnamESE*), `-ique` (*uNIQUE*), `-oo` (*bamBOO*).',
          'Nhấn **cách 2 âm tính từ cuối** (âm thứ 3 từ phải sang) với hậu tố `-ate / -ize / -cy / -ty / -phy / -gy` (*CElebrate, ORganize, phoTOgraphy*).',
        ],
      },
      {
        heading: '3. Các tình huống Giao tiếp (Communication) xuất hiện nhiều nhất',
        points: [
          'Đáp lại lời khen (*What a nice dress!*): *Thank you. That\'s a nice compliment.* / *I\'m glad you like it.* (Tránh chọn *Of course* vì nghe tự cao).',
          'Đáp lại lời cảm ơn (*Thanks a lot!*): *You\'re welcome.* / *My pleasure.* / *Don\'t mention it.* / *Not at all.*',
          'Đáp lại lời xin lỗi (*I\'m sorry I\'m late*): *Never mind.* / *That\'s all right.* / *Don\'t worry about it.*',
          'Đáp lại câu hỏi *Do you mind if I...?* (Bạn có phiền không?): Đồng ý (không phiền) phải trả lời phủ định: *Not at all.* / *No, of course not.* / *Please go ahead.*',
        ],
      },
    ],
    keyFormulas: [
      {
        title: 'Bẫy kinh điển nhất phần Giao tiếp',
        formula: 'Do / Would you mind + V-ing / if ...?  →  Đồng ý = "Not at all / No, go ahead" (KHÔNG chọn "Yes, I do")',
      },
    ],
    commonMistakes: [
      'Thấy chữ cái kết thúc bằng `e` rồi nhầm cách đọc `-ed` (phải xét **âm cuối** trước khi thêm `-ed`, ví dụ *liked* tận cùng là âm `/k/` nên đọc `/t/`).',
      'Trả lời *"Yes, I do"* cho câu hỏi *"Do you mind if I open the window?"* (như vậy nghĩa là "Có, tôi rất phiền đấy!").',
    ],
    examTips: [
      'Với câu trọng âm, luôn tìm các từ có hậu tố đặc trưng (`-tion`, `-ic`, `-ee`, `-ity`) trước để chốt chắc vị trí trọng âm của 2–3 đáp án rồi suy ra đáp án khác biệt.',
    ],
    problems: [
      {
        id: 'anh-07-p1',
        title: 'Thực hành Ngữ âm, Trọng âm & Giao tiếp chuẩn đề vào 10',
        difficulty: 'Cơ bản',
        source: 'Cấu trúc câu 1–6 đề thi vào 10 Hà Nội & TP.HCM',
        prompt:
          '1) Chọn từ có phần gạch chân (`-ed`) phát âm khác các từ còn lại:\n   A. wash**ed**   B. laugh**ed**   C. decid**ed**   D. watch**ed**\n2) Chọn từ có vị trí trọng âm chính khác các từ còn lại:\n   A. volunteer   B. engineer   C. Vietnamese   D. tradition\n3) Chọn câu đáp phù hợp nhất:\n   – Mai: "Would you mind if I borrowed your dictionary for a minute?"\n   – Lan: "___"\n   A. Yes, I would.   B. Not at all. Here you are.   C. You\'re welcome.   D. That\'s a great idea.',
        hints: [
          'Câu 1: `decided` kết thúc bằng âm `/d/` → đọc `/ɪd/`.',
          'Câu 2: Các đuôi `-eer`, `-ese` nhấn chính nó (âm 3); đuôi `-tion` nhấn ngay trước nó (âm 2).',
          'Câu 3: Đồng ý với câu hỏi `Would you mind...` dùng `Not at all`.',
        ],
        solution: [
          '**1) Chọn C (`decided`):** `decided` đọc `/ɪd/`; ba từ `washed, laughed, watched` đều đọc `/t/`.',
          '**2) Chọn D (`tradition`):** `tra-DI-tion` nhấn âm 2 (trước `-tion`); `vol-un-TEER`, `en-gi-NEER`, `Vi-et-na-MESE` đều nhấn âm 3.',
          '**3) Chọn B (`Not at all. Here you are.`):** Nghĩa là "Không phiền chút nào. Của bạn đây."',
        ],
        answer: '1) C | 2) D | 3) B',
      },
    ],
  },
  {
    id: 'anh-08',
    subject: 'anh',
    order: 8,
    title: 'Dạng bài phân hóa GDPT 2018: Điền mệnh đề vào bài đọc & Tra mục từ điển',
    subtitle: 'Text Completion (4 mệnh đề - Hà Nội 2026) & Dictionary Entry (TP.HCM 2025–2026)',
    examWeight: '1,0 – 1,5 điểm (Phân loại 9+)',
    tags: ['GDPT 2018', 'Text Completion', 'Dictionary Entry', 'Hà Nội & TP.HCM'],
    summary:
      'Qua rà soát đề mẫu Sở GD&ĐT Hà Nội 2026–2027 (Q37–40 bài đọc Typhoon Yagi) và đề chính thức TP.HCM 2025–2026, hai dạng bài hoàn toàn mới này xuất hiện cố định ở phần cuối đề để phân loại học sinh điểm 8,5–10.',
    theorySections: [
      {
        heading: '1. Dạng Điền 4 cụm từ / mệnh đề vào đoạn văn (Text Completion — Hà Nội)',
        points: [
          'Bước 1: Đọc câu chứa chỗ trống và xác định **thành phần ngữ pháp bị thiếu** (thiếu Vị ngữ động từ chính? thiếu Mệnh đề quan hệ? hay thiếu Chủ ngữ?).',
          'Bước 2: Kiểm tra **thì (Tense) & sự hòa hợp Chủ ngữ – Động từ** (ví dụ chủ ngữ số nhiều *Coastal areas* phải đi với *were flooded*, chủ ngữ số ít hiện tại *Typhoon Yagi* đi với *is now remembered*).',
          'Bước 3: Kiểm tra **mạch logic ý nghĩa** với câu trước và câu sau để loại phương án nhiễu.',
        ],
      },
      {
        heading: '2. Dạng Đọc mục từ điển điền 2–3 từ (Dictionary Entry — TP.HCM)',
        points: [
          'Đề cho ảnh chụp một mục từ điển (gồm phiên âm, từ loại, các cụm collocation/idiom cố định) và 2 câu hỏi điền đúng **2 hoặc 3 từ** từ mục từ điển đó.',
          'Mẹo ăn trọn điểm: Gạch chân giới từ hoặc động từ đứng ngay cạnh chỗ trống trong câu hỏi rồi đối chiếu trực tiếp với phần **in đậm (bold phrases)** trong mục từ điển — chú ý đếm chính xác số lượng từ đề yêu cầu!',
        ],
      },
    ],
    keyFormulas: [
      {
        title: 'Quy tắc vàng xử lý Text Completion (Q37–40 Hà Nội)',
        formula: 'Xác định cấu trúc thiếu (S / V / O)  →  Khớp thì & số ít/nhiều  →  Khớp mạch nghĩa đoạn văn',
      },
    ],
    commonMistakes: [
      'Điền vượt quá số từ quy định ở bài Dictionary Entry (đề yêu cầu "two or three words" nhưng viết 4 từ).',
      'Không kiểm tra thì quá khứ/hiện tại khi ghép mệnh đề trong bài Text Completion.',
    ],
    examTips: [
      'Làm câu dễ nhận diện ngữ pháp nhất trước (ví dụ chỗ trống thiếu động từ số nhiều) để loại dần các phương án còn lại cho 3 câu kia.',
    ],
    problems: [
      {
        id: 'anh-08-p1',
        title: 'Thực hành chuẩn Dictionary Entry (TP.HCM) & Text Completion (Hà Nội)',
        difficulty: 'Vận dụng',
        source: 'Tổng hợp đề chính thức Hà Nội & TP.HCM 2025–2026',
        excerpt:
          '[DICTIONARY ENTRY]\nadvantage /ədˈvæn.tɪdʒ/ (noun)\n• take advantage of sth: make good use of an opportunity\n• have an advantage over sb: be in a better position than someone else\n• to your advantage: helpful to you',
        prompt:
          'Điền đúng **2–4 từ** từ mục từ điển trên vào chỗ trống:\n1) Students should ___ free online libraries to improve their English reading skills.\n2) Bilingual candidates often ___ other applicants when applying for international jobs.',
        hints: [
          'Câu 1: tận dụng cơ hội tốt = *take advantage of*.',
          'Câu 2: có lợi thế hơn ai đó = *have an advantage over*.',
        ],
        solution: [
          '**1) `take advantage of`:** Sau động từ khuyết thiếu `should` cần động từ nguyên thể; nghĩa là "tận dụng thư viện trực tuyến miễn phí".',
          '**2) `have an advantage over`:** Chủ ngữ số nhiều `Bilingual candidates` + trạng từ `often` → chia hiện tại đơn `have an advantage over`.',
        ],
        answer: '1) take advantage of | 2) have an advantage over',
      },
    ],
  },
];
