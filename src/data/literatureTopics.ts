import type { StudyTopic } from '../types/study';

export const literatureTopics: StudyTopic[] = [
  {
    id: 'van-01',
    subject: 'van',
    order: 1,
    title: 'Đọc hiểu văn bản Thơ ngoài SGK',
    subtitle: 'Nhận diện thể thơ, mạch cảm xúc, hình ảnh biểu tượng và phân tích biện pháp tu từ',
    examWeight: '3,0 – 4,0 điểm',
    tags: ['Đọc hiểu', 'Thơ', 'Ngoài SGK', 'GDPT 2018'],
    summary:
      'Theo GDPT 2018, ngữ liệu đọc hiểu hoàn toàn nằm ngoài sách giáo khoa. Học sinh cần nắm chắc đặc trưng thể loại thơ (lục bát, song thất lục bát, thất ngôn, thơ năm chữ, thơ tự do) và công thức trả lời trọn điểm câu hỏi phân tích tác dụng biện pháp tu từ.',
    theorySections: [
      {
        heading: '1. Các tín hiệu nhận biết thể loại thơ (mức Nhận biết)',
        points: [
          'Thể thơ: đếm số chữ mỗi dòng và cách gieo vần (Lục bát 6–8; Song thất lục bát 7–7–6–8; Thơ tự do có số tiếng mỗi dòng không đều).',
          'Nhân vật trữ tình / Chủ thể trữ tình: người trực tiếp bộc lộ cảm xúc trong bài thơ (có thể xuất hiện trực tiếp qua đại từ "tôi", "ta", "con", "em" hoặc ẩn mình).',
          'Mạch cảm xúc: trình tự vận động của tình cảm từ đầu đến cuối bài thơ (ví dụ: từ hoài niệm quá khứ đến suy ngẫm hiện tại và khát vọng tương lai).',
        ],
      },
      {
        heading: '2. Công thức 3 bước trả lời câu hỏi Biện pháp tu từ (mức Thông hiểu)',
        points: [
          'Bước 1 (Gọi tên + Chỉ ra biểu hiện): Nêu chính xác tên biện pháp tu từ (ẩn dụ, hoán dụ, nhân hóa, so sánh, điệp ngữ, liệt kê...) và trích đúng từ ngữ/hình ảnh trong câu thơ.',
          'Bước 2 (Tác dụng về nghệ thuật): Làm cho câu thơ/lời thơ thêm sinh động, giàu hình ảnh, giàu sức gợi cảm, tạo nhịp điệu hài hòa / nhấn mạnh âm hưởng.',
          'Bước 3 (Tác dụng về nội dung): Nhấn mạnh điều gì? Qua đó thể hiện tình cảm, thái độ nào của tác giả (trân trọng, ngợi ca, xót xa, tự hào...)?',
        ],
      },
      {
        heading: '3. Cách trả lời câu hỏi Vận dụng (Thông điệp / Bài học)',
        points: [
          'Trả lời trực tiếp vào trọng tâm câu hỏi trong 3–5 dòng, rõ ràng, chân thành.',
          'Luôn nêu rõ **lí giải (vì sao)** với ít nhất 2 ý thuyết phục gắn với thực tế đời sống học sinh.',
        ],
      },
    ],
    keyFormulas: [
      {
        title: 'Khung chấm điểm câu Biện pháp tu từ',
        formula: 'Gọi tên + Trích dẫn (0,25đ)  →  Tác dụng nghệ thuật (0,25đ)  →  Tác dụng nội dung & thái độ tác giả (0,5đ)',
      },
    ],
    commonMistakes: [
      'Nhầm lẫn giữa Ẩn dụ (so sánh ngầm dựa trên nét tương đồng) và Hoán dụ (dựa trên quan hệ gần gũi: bộ phận – toàn thể, vật chứa – vật bị chứa).',
      'Chỉ nêu chung chung "làm cho câu thơ hay hơn, sinh động hơn" mà quên phân tích tác dụng nội dung cụ thể gắn với bài thơ.',
      'Viết câu hỏi đọc hiểu quá dài dòng như bài văn khiến thiếu thời gian cho phần Viết.',
    ],
    examTips: [
      'Đọc câu hỏi trước khi đọc ngữ liệu để định vị nhanh thông tin cần tìm.',
      'Trình bày từng ý bằng gạch đầu dòng rõ ràng, mỗi câu hỏi đọc hiểu tách thành đoạn riêng biệt để giám khảo dễ cho điểm tối đa.',
    ],
    problems: [
      {
        id: 'van-01-p1',
        title: 'Thực hành đọc hiểu đoạn thơ về tình cảm gia đình (ngữ liệu ngoài SGK)',
        difficulty: 'Thông hiểu',
        source: 'Mô phỏng cấu trúc Đọc hiểu GDPT 2018',
        excerpt:
          '“Con đi qua những mùa gió ngược\nLưng mẹ còng che chắn những cơn mưa\nBàn tay mẹ chai sần như vỏ cây năm tháng\nVẫn dịu dàng ủ ấm giấc con trưa.”\n(Trích thơ hiện đại)',
        prompt:
          '1) Xác định thể thơ và nhân vật trữ tình trong đoạn thơ trên.\n2) Chỉ ra và nêu tác dụng của một biện pháp tu từ tiêu biểu được sử dụng trong hai dòng thơ cuối.\n3) Từ hình ảnh người mẹ trong đoạn thơ, em rút ra thông điệp ý nghĩa nhất nào cho bản thân?',
        hints: [
          'Đếm số tiếng các dòng thơ: 7 – 8 – 9 – 8 → thể thơ tự do.',
          'Hai dòng cuối có biện pháp so sánh: "Bàn tay mẹ chai sần như vỏ cây năm tháng".',
        ],
        solution: [
          '**1) Thể thơ & nhân vật trữ tình:**\n- Thể thơ: Thơ tự do (số chữ các dòng không đồng đều).\n- Nhân vật trữ tình: Người con ("con").',
          '**2) Biện pháp tu từ:**\n- Gọi tên & chỉ ra: Biện pháp **so sánh** qua hình ảnh *"Bàn tay mẹ chai sần như vỏ cây năm tháng"*. (Học sinh cũng có thể chỉ ra ẩn dụ *"ủ ấm giấc con trưa"*).\n- Tác dụng nghệ thuật: Giúp câu thơ giàu hình ảnh, tăng sức gợi hình, gợi cảm.\n- Tác dụng nội dung: Khắc họa chân thực dấu vết thời gian, sự tảo tần, vất vả hằn in trên đôi bàn tay mẹ; đối lập với sự dịu dàng yêu thương dành cho con. Qua đó thể hiện lòng biết ơn, xót thương và tình yêu sâu nặng của người con dành cho mẹ.',
          '**3) Thông điệp:** Hãy biết trân trọng, yêu thương và hiếu thảo với cha mẹ ngay từ hôm nay, vì phía sau sự trưởng thành của mỗi người con là bao hy sinh thầm lặng của đấng sinh thành.',
        ],
        answer: 'Đạt trọn 3 phần theo thang điểm Nhận biết – Thông hiểu – Vận dụng.',
      },
    ],
  },
  {
    id: 'van-02',
    subject: 'van',
    order: 2,
    title: 'Đọc hiểu văn bản Truyện & Kịch ngoài SGK',
    subtitle: 'Ngôi kể, điểm nhìn trần thuật, tình huống truyện, chi tiết nghệ thuật và xung đột kịch',
    examWeight: '3,0 – 4,0 điểm',
    tags: ['Truyện ngắn', 'Kịch', 'Ngôi kể', 'Tình huống'],
    summary:
      'Văn bản truyện ngắn (truyện hiện đại, truyện truyền kỳ, truyện trinh thám) và kịch là nhóm ngữ liệu phổ biến nhất trong đề thi vào 10 GDPT 2018. Cần nắm vững khái niệm người kể chuyện ngôi thứ nhất / ngôi thứ ba, điểm nhìn và ý nghĩa chi tiết.',
    theorySections: [
      {
        heading: '1. Đặc trưng thể loại Truyện cần nắm chắc',
        points: [
          'Ngôi kể: Ngôi thứ nhất (xưng "tôi", tăng tính chân thực, bộc lộ trực tiếp nội tâm) và Ngôi thứ ba (người kể giấu mình, bao quát linh hoạt nhiều nhân vật, sự việc).',
          'Tình huống truyện: hoàn cảnh có vấn đề đặc biệt giúp bộc lộ rõ nhất tính cách, phẩm chất nhân vật và tư tưởng tác phẩm.',
          'Chi tiết nghệ thuật tiêu biểu: chi tiết nhỏ nhưng mang sức chứa lớn về cảm xúc và chủ đề (ánh mắt, lời nói, kỷ vật, hành động bất ngờ).',
          'Lời người kể chuyện & Lời nhân vật: phân biệt lời dẫn trực tiếp (trong ngoặc kép / gạch đầu dòng) và lời dẫn gián tiếp.',
        ],
      },
      {
        heading: '2. Đặc trưng thể loại Kịch (Bi kịch / Hài kịch)',
        points: [
          'Xung đột kịch: mâu thuẫn căng thẳng giữa các lực lượng/tính cách đẩy hành động kịch lên cao trào.',
          'Lời thoại (đối thoại, độc thoại, bàng thoại) và chỉ dẫn sân khấu (phần in nghiêng trong ngoặc đơn mô tả bối cảnh, cử chỉ, giọng điệu).',
        ],
      },
    ],
    keyFormulas: [
      {
        title: 'Cách nêu tác dụng của một chi tiết nghệ thuật trong truyện',
        formula: 'Ý nghĩa hiện thực (khắc họa nhân vật/sự việc)  +  Ý nghĩa nghệ thuật (tạo kịch tính/liên kết cốt truyện)  +  Thông điệp tác giả',
      },
    ],
    commonMistakes: [
      'Nhầm ngôi kể khi trong lời thoại nhân vật có chữ "tôi" nhưng người kể chuyện bên ngoài lại kể ở ngôi thứ ba.',
      'Kể lể lại toàn bộ cốt truyện thay vì trả lời thẳng câu hỏi về đặc điểm tính cách nhân vật hoặc ý nghĩa chi tiết.',
    ],
    examTips: [
      'Khi phân biệt ngôi kể, chỉ nhìn vào **lời người kể chuyện** (bên ngoài dấu ngoặc kép), không nhìn vào lời thoại nhân vật.',
      'Muốn nhận xét phẩm chất nhân vật, hãy liệt kê 2–3 tính từ chính xác kèm 1 dẫn chứng hành động/lời nói ngắn từ ngữ liệu.',
    ],
    problems: [
      {
        id: 'van-02-p1',
        title: 'Nhận diện ngôi kể và ý nghĩa chi tiết trong đoạn trích truyện',
        difficulty: 'Thông hiểu',
        source: 'Luyện kỹ năng Đọc hiểu Truyện GDPT 2018',
        excerpt:
          '“Ông lão ngồi lặng bên hiên nhà, cẩn thận lau đi lau lại chiếc đồng hồ quả quýt đã ngừng chạy từ nhiều năm trước. Mỗi lần đứa cháu nhỏ hỏi sao ông không vứt đi, ông chỉ cười hiền: ‘Nó không chỉ giờ nữa, nhưng nó giữ lại cả một thời tuổi trẻ của ông đấy cháu ạ.’”',
        prompt:
          '1) Xác định ngôi kể của đoạn trích trên.\n2) Chi tiết "chiếc đồng hồ quả quýt đã ngừng chạy" nhưng vẫn được ông lão lau cẩn thận có ý nghĩa gì?',
        hints: [
          'Người kể giấu mình, gọi nhân vật là "ông lão", "đứa cháu nhỏ" → ngôi thứ ba.',
          'Phân tích hai lớp nghĩa: giá trị vật chất (đã hỏng) đối lập với giá trị tinh thần (kỷ vật lưu giữ ký ức).',
        ],
        solution: [
          '**1) Ngôi kể:** Ngôi thứ ba (người kể chuyện giấu mình, gọi tên nhân vật là "ông lão", "đứa cháu nhỏ").',
          '**2) Ý nghĩa chi tiết:**\n- Khắc họa vẻ đẹp tâm hồn giàu tình cảm, sống trọng nghĩa tình và trân quý quá khứ của người ông.\n- Gợi mở thông điệp nhân văn: giá trị đích thực của một vật đôi khi không nằm ở công dụng vật chất bên ngoài mà ở ký ức và tình cảm gửi gắm trong đó.',
        ],
        answer: 'Ngôi thứ ba; chi tiết làm nổi bật giá trị tinh thần của ký ức và tâm hồn sâu sắc của nhân vật.',
      },
    ],
  },
  {
    id: 'van-03',
    subject: 'van',
    order: 3,
    title: 'Đọc hiểu văn bản Nghị luận & Văn bản Thông tin',
    subtitle: 'Luận đề, luận điểm, lí lẽ – bằng chứng và yếu tố phi ngôn ngữ',
    examWeight: '1,0 – 4,0 điểm',
    tags: ['Nghị luận', 'Văn bản thông tin', 'GDPT 2018'],
    summary:
      'Văn bản thông tin (bài báo khoa học, infographic, giới thiệu di sản, kỹ năng số) và văn bản nghị luận xuất hiện rất nhiều ở Phần 2 đề TP.HCM và các đề minh họa toàn quốc.',
    theorySections: [
      {
        heading: '1. Cấu trúc văn bản Nghị luận',
        points: [
          'Luận đề: vấn đề trung tâm bao trùm toàn bộ văn bản (thường thể hiện ở nhan đề hoặc đoạn mở đầu).',
          'Luận điểm: các ý kiến nhỏ triển khai luận đề.',
          'Lí lẽ (lập luận giải thích "vì sao") và Bằng chứng (số liệu, sự kiện, nhân vật thực tế chứng minh cho lí lẽ).',
        ],
      },
      {
        heading: '2. Đặc trưng Văn bản Thông tin',
        points: [
          'Mục đích: cung cấp thông tin khách quan, chính xác về một sự vật, hiện tượng, địa danh hoặc hướng dẫn quy trình.',
          'Cách triển khai thông tin: theo trình tự thời gian, quan hệ nhân quả, mức độ quan trọng, hoặc phân loại đối tượng.',
          'Phương tiện phi ngôn ngữ: số liệu thống kê, bảng biểu, sơ đồ, hình ảnh, chữ in đậm/in nghiêng — tác dụng giúp thông tin trực quan, sinh động, dễ tiếp nhận và tăng độ tin cậy.',
        ],
      },
    ],
    keyFormulas: [
      {
        title: 'Tác dụng của số liệu / bằng chứng trong văn bản thông tin & nghị luận',
        formula: 'Tăng tính xác thực, khách quan  +  Làm rõ luận điểm/thông tin  +  Tăng sức thuyết phục với người đọc',
      },
    ],
    commonMistakes: [
      'Nhầm lẫn giữa "lí lẽ" (câu phân tích, suy luận của tác giả) và "bằng chứng" (sự việc, con số, ví dụ thực tế cụ thể).',
      'Quên nêu tác dụng của yếu tố phi ngôn ngữ (biểu đồ, in đậm, số liệu) khi đề hỏi.',
    ],
    examTips: [
      'Để tìm nhanh luận đề, hãy đọc nhan đề, câu đầu đoạn 1 và câu cuối đoạn kết.',
    ],
    problems: [
      {
        id: 'van-03-p1',
        title: 'Phân biệt lí lẽ, bằng chứng và mục đích văn bản thông tin',
        difficulty: 'Cơ bản',
        source: 'Cấu trúc Phần 2 đề thi GDPT 2018',
        excerpt:
          '“Theo báo cáo của UNICEF năm 2024, trung bình thanh thiếu niên dành hơn 3,5 giờ mỗi ngày trên mạng xã hội. Việc tiếp xúc liên tục với các video ngắn dưới 60 giây làm suy giảm khả năng tập trung sâu khi đọc sách dài và học tập.”',
        prompt:
          '1) Chỉ ra một bằng chứng khách quan được sử dụng trong đoạn trích.\n2) Nêu tác dụng của việc đưa bằng chứng đó vào văn bản.',
        hints: [
          'Bằng chứng là số liệu từ tổ chức uy tín (UNICEF năm 2024, hơn 3,5 giờ mỗi ngày).',
        ],
        solution: [
          '**1) Bằng chứng:** Số liệu từ báo cáo của UNICEF năm 2024: *"trung bình thanh thiếu niên dành hơn 3,5 giờ mỗi ngày trên mạng xã hội"*.',
          '**2) Tác dụng:** Giúp lập luận về tác động của mạng xã hội đến khả năng tập trung trở nên cụ thể, khách quan, có độ tin cậy cao và tăng sức thuyết phục đối với người đọc.',
        ],
        answer: 'Chỉ đúng số liệu UNICEF 2024 và nêu đủ 3 ý tác dụng (khách quan, cụ thể, thuyết phục).',
      },
    ],
  },
  {
    id: 'van-04',
    subject: 'van',
    order: 4,
    title: 'Viết đoạn văn & bài văn Nghị luận Xã hội',
    subtitle: 'Nghị luận về một vấn đề đời sống và đề xuất giải pháp thực tiễn (200 chữ & 400–600 chữ)',
    examWeight: '2,0 – 4,0 điểm',
    tags: ['Nghị luận xã hội', 'Viết đoạn 200 chữ', 'Giải pháp', 'Trọng tâm'],
    summary:
      'Trong đề thi TP.HCM, bài văn NLXH chiếm tới 4,0 điểm; trong đề Hà Nội, đoạn/bài NLXH chiếm 2,0–4,0 điểm. Điểm mới nổi bật của GDPT 2018 là dạng bài **nghị luận về một vấn đề cần giải quyết** (đòi hỏi đưa ra giải pháp khả thi, cụ thể từ bản thân – gia đình – nhà trường – xã hội).',
    theorySections: [
      {
        heading: '1. Phân biệt rõ hình thức ĐOẠN VĂN và BÀI VĂN',
        points: [
          'Đoạn văn (khoảng 200 chữ): tuyệt đối **không xuống dòng**, lùi đầu dòng 1 lần duy nhất, dung lượng khoảng 2/3 trang giấy thi.',
          'Bài văn (khoảng 400–600 chữ): có đầy đủ 3 phần **Mở bài – Thân bài (chia nhiều đoạn theo luận điểm) – Kết bài**.',
        ],
      },
      {
        heading: '2. Dàn ý chuẩn bài văn Nghị luận về một vấn đề cần giải quyết',
        points: [
          'Mở bài: Dẫn dắt ngắn gọn từ thực tiễn đời sống, nêu trực tiếp vấn đề cần giải quyết.',
          'Thân bài 1 (Giải thích & Thực trạng): Giải thích ngắn gọn khái niệm; nêu thực trạng hiện nay (đặc biệt ở giới trẻ/học sinh).',
          'Thân bài 2 (Nguyên nhân & Hậu quả / Ý nghĩa): Chỉ rõ nguyên nhân chủ quan – khách quan và tác hại nếu không khắc phục (hoặc lợi ích nếu phát huy).',
          'Thân bài 3 (Giải pháp — TRỌNG TÂM): Đề xuất 2–3 giải pháp cụ thể, khả thi theo trục Cá nhân (nhận thức + hành động) và Cộng đồng (gia đình, nhà trường, xã hội), kèm 1–2 dẫn chứng thực tế tiêu biểu.',
          'Thân bài 4 (Phản đề & Liên hệ bản thân): Bác bỏ ý kiến trái chiều / lệch lạc và nêu bài học hành động cụ thể của bản thân.',
          'Kết bài: Khẳng định lại ý nghĩa vấn đề và gửi gắm thông điệp tích cực.',
        ],
      },
    ],
    keyFormulas: [
      {
        title: 'Công thức triển khai đoạn văn NLXH 200 chữ (5 câu trụ cột)',
        formula: 'Mở đoạn (nêu vấn đề) → Giải thích (1-2 câu) → Bàn luận + Dẫn chứng thực tế (4-5 câu) → Phản đề (1-2 câu) → Bài học hành động (2 câu)',
      },
    ],
    commonMistakes: [
      'Viết đoạn văn 200 chữ nhưng lại xuống dòng tách thành 3 đoạn như bài văn (bị trừ điểm hình thức ngay lập tức).',
      'Đưa dẫn chứng văn học (nhân vật hư cấu trong truyện) hoặc dẫn chứng quá cũ thay vì dẫn chứng thực tế đời sống hiện đại.',
      'Nêu giải pháp sáo rỗng ("mỗi chúng ta cần nâng cao ý thức...") mà không chỉ ra hành động cụ thể làm như thế nào.',
    ],
    examTips: [
      'Chuẩn bị sẵn một "kho 10 dẫn chứng đa năng" (ví dụ: kình ngư Nguyễn Thị Ánh Viên, dự án Sài Gòn Xanh, nhóm bạn trẻ phục dựng ảnh liệt sĩ, nhà khoa học trẻ, tinh thần vượt khó...) để linh hoạt dùng cho nhiều chủ đề.',
      'Kiểm soát thời gian: đoạn văn 200 chữ viết trong 20–25 phút; bài văn NLXH 4,0 điểm viết trong 45–50 phút.',
    ],
    problems: [
      {
        id: 'van-04-p1',
        title: 'Lập dàn ý bài văn NLXH: Giải pháp vượt qua áp lực đồng trang lứa (Peer Pressure)',
        difficulty: 'Vận dụng',
        source: 'Chủ đề trọng tâm GDPT 2018',
        prompt:
          'Viết bài văn nghị luận (khoảng 500 chữ) bàn về giải pháp giúp học sinh lớp 9 vượt qua áp lực đồng trang lứa (peer pressure) trong học tập và cuộc sống.',
        hints: [
          'Cần nhìn nhận 2 mặt: áp lực đồng trang lứa có thể là động lực phấn đấu, nhưng nếu cực đoan sẽ gây tự ti, lo âu.',
          'Giải pháp cần cụ thể: đặt mục tiêu cá nhân hóa, giảm so sánh tiêu cực trên mạng xã hội, chia sẻ với cha mẹ/thầy cô.',
        ],
        solution: [
          '**Mở bài:** Trong hành trình trưởng thành của tuổi học trò, đặc biệt ở giai đoạn chuyển cấp lớp 9 lên 10, "áp lực đồng trang lứa" trở thành nỗi trăn trở phổ biến đòi hỏi mỗi bạn trẻ cần có giải pháp ứng phó lành mạnh.',
          '**Giải thích & Thực trạng:** Áp lực đồng trang lứa là tâm lý căng thẳng, tự ti khi so sánh thành tích, ngoại hình hay cuộc sống của mình với bạn bè cùng tuổi. Hiện nay, mạng xã hội càng khiến nhiều học sinh dễ rơi vào vòng xoáy "thấy bạn giỏi hơn mà hoảng loạn".',
          '**Nguyên nhân & Tác hại:** Xuất phát từ tâm lý muốn được công nhận, sự kỳ vọng quá lớn từ người lớn và thói quen so sánh bề nổi. Nếu không kiểm soát, nó làm bào mòn sự tự tin, gây kiệt sức tinh thần và khiến học sinh đánh mất bản sắc riêng.',
          '**Giải pháp cụ thể:**\n1. *Hiểu rõ năng lực và nhịp độ của chính mình:* Chuyển từ câu hỏi "bạn được mấy điểm?" sang "hôm nay mình tiến bộ hơn hôm qua chỗ nào?".\n2. *Chuyển hóa áp lực thành động lực học hỏi:* Quan sát phương pháp học của bạn giỏi để rút kinh nghiệm thay vì đố kỵ hay tự trách.\n3. *Thanh lọc thông tin & chia sẻ kịp thời:* Hạn chế lướt mạng xã hội so sánh vô ích; trò chuyện cởi mở với gia đình, thầy cô khi thấy quá tải.',
          '**Phản đề & Kết bài:** Phê phán hai thái cực: hoặc buông xuôi mặc kệ, hoặc chạy đua thành tích bất chấp sức khỏe. Mỗi học sinh là một bông hoa nở vào mùa riêng — vượt qua áp lực đồng trang lứa chính là bước đầu tiên để trưởng thành vững vàng.',
        ],
        answer: 'Bài viết đảm bảo bố cục 3 phần, giải pháp thiết thực, ngôn từ tự nhiên, không sáo rỗng.',
      },
    ],
  },
  {
    id: 'van-05',
    subject: 'van',
    order: 5,
    title: 'Viết bài văn Nghị luận Văn học theo đặc trưng thể loại',
    subtitle: 'Phân tích một tác phẩm thơ hoặc truyện ngắn ngoài SGK (chủ đề + đặc sắc nghệ thuật)',
    examWeight: '2,0 – 4,0 điểm',
    tags: ['Nghị luận văn học', 'Phân tích thơ', 'Phân tích truyện', 'GDPT 2018'],
    summary:
      'Khác với chương trình cũ chỉ xoay quanh vài tác phẩm cố định trong SGK, kỳ thi GDPT 2018 yêu cầu học sinh vận dụng **kỹ năng đọc – phân tích theo đặc trưng thể loại** để tự tin xử lý bất kỳ bài thơ hoặc truyện ngắn mới nào.',
    theorySections: [
      {
        heading: '1. Bố cục chuẩn khi phân tích một tác phẩm THƠ ngoài SGK',
        points: [
          'Mở bài: Giới thiệu tác giả (nếu có), nhan đề tác phẩm, nêu ấn tượng khái quát về chủ đề và giá trị nghệ thuật.',
          'Thân bài — Luận điểm 1 (Chủ đề & Mạch cảm xúc): Phân tích từng khổ thơ/đoạn thơ bám sát **từ ngữ đắt giá, hình ảnh, biện pháp tu từ, nhịp điệu** (không diễn xuôi thơ!).',
          'Thân bài — Luận điểm 2 (Đánh giá đặc sắc nghệ thuật): Khái quát lại thể thơ, giọng điệu, hình ảnh, cách gieo vần và hiệu quả biểu đạt.',
          'Kết bài: Khẳng định sức sống, thông điệp nhân văn của bài thơ và liên hệ cảm xúc cá nhân.',
        ],
      },
      {
        heading: '2. Bố cục chuẩn khi phân tích một tác phẩm TRUYỆN ngoài SGK',
        points: [
          'Mở bài: Giới thiệu tác giả, tác phẩm và vấn đề nghị luận (chủ đề / nhân vật / nghệ thuật kể chuyện).',
          'Thân bài — Luận điểm 1 (Tình huống truyện & Cốt truyện): Tóm tắt thật gọn bối cảnh và tình huống làm nảy sinh câu chuyện.',
          'Thân bài — Luận điểm 2 (Phân tích nhân vật / Chủ đề): Đi sâu vào hành động, lời nói, diễn biến tâm lý và các chi tiết nghệ thuật đắt giá của nhân vật.',
          'Thân bài — Luận điểm 3 (Đặc sắc nghệ thuật tự sự): Nhận xét ngôi kể, điểm nhìn, cách xây dựng tình huống, ngôn ngữ đối thoại và giọng văn.',
          'Kết bài: Khái quát giá trị nhân đạo/hiện thực của truyện và bài học đọng lại trong lòng người đọc.',
        ],
      },
    ],
    keyFormulas: [
      {
        title: 'Nguyên tắc vàng tránh "diễn xuôi" khi phân tích văn học',
        formula: 'Trích dẫn tín hiệu nghệ thuật (từ ngữ/chi tiết)  →  Chỉ ra kỹ thuật (tu từ/nhịp/tâm lý)  →  Bình luận ý nghĩa & cảm xúc',
      },
    ],
    commonMistakes: [
      'Diễn xuôi lại ý thơ hoặc kể lại toàn bộ nội dung truyện mà không phân tích từ ngữ, hình ảnh, nghệ thuật.',
      'Quên tách riêng đoạn đánh giá tổng quát về đặc sắc nghệ thuật ở cuối thân bài.',
    ],
    examTips: [
      'Luôn gạch chân 5–7 từ ngữ/chi tiết "đắt" nhất trong ngữ liệu trước khi lập dàn ý để chắc chắn bài viết có dẫn chứng sâu sắc.',
    ],
    problems: [
      {
        id: 'van-05-p1',
        title: 'Thực hành phân tích đoạn văn cảm nhận về một đoạn thơ (200 chữ)',
        difficulty: 'Vận dụng',
        source: 'Cấu trúc đề thi Hà Nội / TP.HCM',
        prompt:
          'Viết đoạn văn (khoảng 200 chữ) phân tích vẻ đẹp của hình ảnh người mẹ trong khổ thơ:\n“Con đi qua những mùa gió ngược / Lưng mẹ còng che chắn những cơn mưa / Bàn tay mẹ chai sần như vỏ cây năm tháng / Vẫn dịu dàng ủ ấm giấc con trưa.”',
        hints: [
          'Bám vào các hình ảnh ẩn dụ ("mùa gió ngược", "những cơn mưa"), hình ảnh tả thực ("lưng mẹ còng"), phép so sánh ("bàn tay chai sần như vỏ cây năm tháng") và phép tương phản (chai sần ↔ dịu dàng).',
        ],
        solution: [
          'Chỉ với bốn dòng thơ tự do giàu nhạc điệu, tác giả đã khắc họa sâu sắc vẻ đẹp tần tảo và tình yêu thương vô bờ của người mẹ. Mở đầu khổ thơ, hình ảnh ẩn dụ *"những mùa gió ngược"* và *"những cơn mưa"* gợi ra bao thử thách, giông bão trên hành trình trưởng thành của con; đối diện với sóng gió ấy là dáng *"lưng mẹ còng"* lặng lẽ che chở, hy sinh. Ấn tượng hơn cả là phép so sánh giàu sức gợi *"bàn tay mẹ chai sần như vỏ cây năm tháng"*: thời gian và gánh nặng mưu sinh đã hằn sâu trên đôi tay mẹ sự thô ráp, khắc khổ. Thế nhưng, bằng nghệ thuật tương phản tinh tế, đôi tay chai sần ấy *"vẫn dịu dàng ủ ấm giấc con trưa"* — thứ ấm áp không chỉ xua tan cái lạnh bên ngoài mà còn nuôi dưỡng tâm hồn con bình yên lớn khôn. Với ngôn ngữ mộc mạc, hình ảnh giàu sức biểu cảm, khổ thơ không chỉ tôn vinh sự hy sinh thầm lặng của mẹ mà còn đánh thức trong lòng người đọc niềm biết ơn sâu nặng về tình mẫu tử thiêng liêng.',
        ],
        answer: 'Đoạn văn liền mạch ~200 chữ, kết hợp chặt chẽ giữa phân tích nghệ thuật và cảm nhận nội dung.',
      },
    ],
  },
  {
    id: 'van-06',
    subject: 'van',
    order: 6,
    title: 'Tiếng Việt thực hành & Kỹ thuật viết Mở – Kết – Dẫn chứng ăn điểm',
    subtitle: 'Phép liên kết, thành phần biệt lập, câu rút gọn/đặc biệt và kho dẫn chứng thời sự 2024–2026',
    examWeight: '1,0 – 2,0 điểm (cộng điểm sáng tạo)',
    tags: ['Tiếng Việt', 'Phép liên kết', 'Dẫn chứng NLXH', 'Kỹ thuật viết'],
    summary:
      'Kiến thức Tiếng Việt thực hành thường xuất hiện ở câu 1–2 phần Đọc hiểu hoặc lồng ghép yêu cầu phụ trong phần Viết (ví dụ: *"trong đoạn văn có sử dụng một thành phần biệt lập / một phép nối"*). Nắm chắc phần này giúp tránh mất oan 0,5–1,0 điểm và nâng chất lượng bài viết lên mức 8,5+.',
    theorySections: [
      {
        heading: '1. Kiến thức Tiếng Việt hay hỏi nhất trong đề vào 10',
        points: [
          'Các phép liên kết câu và đoạn văn: **Phép lặp** (lặp từ ngữ), **Phép thế** (dùng đại từ/từ đồng nghĩa thay thế), **Phép nối** (tuy nhiên, bởi vì, hơn nữa, bên cạnh đó...), **Phép đồng nghĩa – trái nghĩa – liên tưởng**.',
          'Thành phần biệt lập: **Tình thái** (chắc chắn, có lẽ, dường như...), **Cảm thán** (ôi, chao ôi, trời ơi...), **Gọi – đáp** (này, ơi, thưa...), **Phụ chú** (đặt trong ngoặc đơn, dấu gạch ngang hoặc giữa hai dấu phẩy để giải thích bổ sung).',
          'Nghĩa tường minh và Hàm ý: phân biệt điều nói trực tiếp và điều người nói ngầm gửi gắm qua ngữ cảnh.',
          'Phân biệt **Lời dẫn trực tiếp** (đặt trong ngoặc kép, giữ nguyên văn) và **Lời dẫn gián tiếp** (thuật lại ý, không dùng ngoặc kép).',
        ],
      },
      {
        heading: '2. Công thức Mở bài & Kết bài nhanh, tự nhiên, không sáo rỗng',
        points: [
          'Mở bài NLXH 2 câu chuẩn: Câu 1 nêu bối cảnh đời sống hiện đại (kỷ nguyên số, nhịp sống vội vã, hành trình trưởng thành của người trẻ) → Câu 2 dẫn trực tiếp vào vấn đề nghị luận.',
          'Kết bài tạo dư âm: Khẳng định lại giá trị vấn đề + gửi gắm một lời nhắn nhủ chân thành mang góc nhìn của chính thế hệ Gen Z.',
        ],
      },
      {
        heading: '3. Kho 5 dẫn chứng thời sự "đa năng" (2024–2026) dễ dùng cho nhiều đề NLXH',
        points: [
          '**Lòng nhân ái & trách nhiệm cộng đồng:** Hình ảnh hàng nghìn tình nguyện viên, lực lượng cứu hộ và người dân cả nước chung tay hỗ trợ đồng bào miền Bắc khắc phục hậu quả bão số 3 (Yagi, 2024).',
          '**Bảo vệ môi trường & hành động thiết thực:** Nhóm bạn trẻ *Sài Gòn Xanh* lội xuống những dòng kênh đen ô nhiễm để dọn hàng trăm tấn rác, lan tỏa phong trào sống xanh khắp cả nước.',
          '**Ý chí vượt khó & khát vọng vươn lên:** Các học sinh Việt Nam liên tiếp giành Huy chương Vàng Olympic quốc tế (Toán, Lý, Hóa, Tin) hay các vận động viên khuyết tật Việt Nam tỏa sáng tại Paralympic.',
          '**Giữ gìn bản sắc & kết nối thế hệ:** Dự án phục dựng hàng nghìn di ảnh liệt sĩ miễn phí của nhóm bạn trẻ *Team Lee* / *Skyline* bằng công nghệ số để trao tận tay các gia đình.',
          '**Bản lĩnh làm chủ công nghệ & cảm xúc:** Xu hướng các trường học tổ chức ngày "không điện thoại", câu lạc bộ đọc sách và hoạt động thiện nguyện giúp học sinh kết nối thật với đời sống thay vì lệ thuộc mạng xã hội.',
        ],
      },
    ],
    keyFormulas: [
      {
        title: 'Cách trình bày khi đề có yêu cầu Tiếng Việt kèm theo đoạn văn',
        formula: 'Viết đúng câu chứa yêu cầu  →  Gạch chân rõ từ ngữ đó  →  Chú thích ngắn ở dòng cuối đoạn (VD: Thành phần phụ chú: "...").',
      },
    ],
    commonMistakes: [
      'Có sử dụng phép liên kết hoặc thành phần biệt lập trong đoạn văn nhưng **quên gạch chân và chú thích** theo yêu cầu đề bài.',
      'Kể dẫn chứng quá dài (chiếm nửa đoạn văn) thay vì tóm gọn trong 2–3 câu rồi phân tích ý nghĩa dẫn chứng.',
    ],
    examTips: [
      'Dùng **thành phần phụ chú** (đặt giữa hai dấu gạch ngang `— ... —`) là cách dễ nhất và sang nhất để vừa đáp ứng yêu cầu Tiếng Việt vừa làm câu văn nghị luận có chiều sâu.',
    ],
    problems: [
      {
        id: 'van-06-p1',
        title: 'Nhận diện phép liên kết và thành phần biệt lập trong đoạn ngữ liệu',
        difficulty: 'Cơ bản',
        source: 'Ôn luyện Tiếng Việt thực hành GDPT 2018',
        excerpt:
          '“Trong nhịp sống hiện đại, chiếc điện thoại thông minh — người bạn đồng hành quen thuộc của giới trẻ — mang lại kho tri thức khổng lồ. Tuy nhiên, nếu lệ thuộc quá mức vào nó, chúng ta sẽ dần đánh mất sự kết nối chân thành với những người thân yêu ngay bên cạnh.”',
        prompt:
          '1) Chỉ ra thành phần biệt lập có trong câu văn thứ nhất và gọi tên thành phần đó.\n2) Xác định hai phép liên kết được sử dụng giữa câu 1 và câu 2.',
        hints: [
          'Quan sát cụm từ nằm giữa hai dấu gạch ngang ở câu 1.',
          'Ở câu 2, chú ý từ nối "Tuy nhiên" và đại từ thay thế "nó" (thay cho "chiếc điện thoại thông minh").',
        ],
        solution: [
          '**1) Thành phần biệt lập:** Cụm từ *"— người bạn đồng hành quen thuộc của giới trẻ —"* là **thành phần phụ chú** (giải thích, bổ sung thêm thông tin cho "chiếc điện thoại thông minh").',
          '**2) Hai phép liên kết giữa câu 1 và câu 2:**\n- **Phép nối:** sử dụng quan hệ từ *"Tuy nhiên"* ở đầu câu 2.\n- **Phép thế:** dùng đại từ *"nó"* ở câu 2 để thay thế cho *"chiếc điện thoại thông minh"* ở câu 1.',
        ],
        answer: '1) Thành phần phụ chú; 2) Phép nối ("Tuy nhiên") và Phép thế ("nó").',
      },
    ],
  },
  {
    id: 'van-07',
    subject: 'van',
    order: 7,
    title: 'Kho 6 Dàn ý Nghị luận Xã hội tuổi trẻ trọng tâm 2024–2026',
    subtitle: 'Niềm vui tuổi học trò, Kết nối thật thời AI, Lắng nghe thấu hiểu, Dũng cảm nhận lỗi & Áp lực đồng trang lứa',
    examWeight: '4,0 điểm (Chiếm 40% đề Văn)',
    tags: ['NLXH trọng tâm', 'Dàn ý mẫu 8,5+', 'Đề các tỉnh 2025–2026'],
    summary:
      'Tổng hợp trực tiếp từ 10 đề Ngữ Văn chính thức 2025–2026 (Hà Nội, TP.HCM, Đồng Nai, Long An, Hải Phòng, Bình Phước): 100% bài văn NLXH 4,0 điểm đều xoay quanh các vấn đề tâm lý – lối sống của thế hệ Gen Z với yêu cầu đề xuất giải pháp thực tiễn.',
    theorySections: [
      {
        heading: '1. Nhóm 6 chủ đề NLXH "trúng tủ" đề thi các tỉnh 2025–2026',
        points: [
          '**Chủ đề 1 (Hà Nội 2025):** *Làm thế nào để luôn tìm thấy niềm vui tuổi học trò?* → Trân trọng khoảnh khắc thường nhật, kết nối thầy cô/bạn bè, biến học tập thành hành trình khám phá thay vì cuộc đua điểm số.',
          '**Chủ đề 2 (Hà Nội 2026):** *Giải pháp giúp người trẻ tạo ra kết nối thực sự có ý nghĩa* → Thiết lập giờ không màn hình, tham gia CLB/thiện nguyện, rèn kỹ năng trò chuyện trực tiếp.',
          '**Chủ đề 3 (TP.HCM 2026):** *Thấu hiểu cảm xúc để sống yêu thương trong kỷ nguyên AI* → Nhận diện và gọi tên cảm xúc, đồng cảm không phán xét — giá trị con người mà máy móc không thay thế được.',
          '**Chủ đề 4 (Đồng Nai 2025):** *Giải pháp khắc phục tình trạng người trẻ ngại nhận lỗi khi mắc sai lầm* → Nhìn sai lầm là bài học trưởng thành, dũng cảm xin lỗi kèm hành động sửa sai.',
          '**Chủ đề 5 (Long An 2025):** *Giải pháp khôi phục khả năng lắng nghe và thấu hiểu* → Rèn lắng nghe chủ động (nghe để hiểu chứ không nghe để phản biện ngay), đặt điện thoại xuống khi trò chuyện.',
          '**Chủ đề 6 (Toàn quốc):** *Ứng phó lành mạnh với áp lực đồng trang lứa (Peer Pressure)* → So sánh với chính mình ngày hôm qua, biến thành tích bạn bè thành cảm hứng học hỏi.',
        ],
      },
    ],
    keyFormulas: [
      {
        title: 'Khung 3 tầng Giải pháp giúp bài NLXH luôn đạt điểm 3,5–4,0 / 4,0',
        formula: 'Tầng 1: Nhận thức cá nhân (thay đổi góc nhìn)  →  Tầng 2: Hành động cụ thể mỗi ngày (làm gì, ra sao)  →  Tầng 3: Sự đồng hành của Gia đình & Nhà trường',
      },
    ],
    commonMistakes: [
      'Viết giải pháp chung chung, khẩu hiệu ("chúng ta cần cố gắng", "nhà trường cần quan tâm") mà không nêu hành động cụ thể.',
      'Bỏ qua đoạn phản đề (phê phán thái cực lệch lạc) khiến bài lập luận một chiều.',
    ],
    examTips: [
      'Mỗi khi viết xong 1 giải pháp, hãy tự hỏi "Cụ thể học sinh lớp 9 làm việc này bằng cách nào?" rồi bổ sung ngay 1 câu hành động thực tế.',
    ],
    problems: [
      {
        id: 'van-07-p1',
        title: 'Thực hành lập dàn ý chuẩn 4,0đ: Người trẻ ngại nhận lỗi (Đề Đồng Nai 2025)',
        difficulty: 'Vận dụng',
        source: 'Đề chính thức Ngữ Văn Đồng Nai 2025–2026',
        prompt:
          'Viết bài văn nghị luận (khoảng 500 chữ) đề xuất cách giải quyết vấn đề: *"Một bộ phận người trẻ hiện nay thường né tránh, không dám nhận lỗi khi mắc sai lầm"*.',
        hints: [
          'Nguyên nhân: sợ mất thể diện, sợ bị chê trách, cái tôi quá lớn.',
          'Giải pháp: (1) Thay đổi tư duy xem lỗi sai là cơ hội trưởng thành; (2) Nói lời xin lỗi thẳng thắn kèm phương án khắc phục; (3) Gia đình/nhà trường khuyến khích sự trung thực thay vì trừng phạt nặng nề.',
        ],
        solution: [
          '**Mở bài:** Sai lầm là một phần tất yếu trên hành trình trưởng thành, nhưng thực trạng nhiều bạn trẻ ngại đối diện và né tránh nhận lỗi đang trở thành rào cản lớn cần được tháo gỡ.',
          '**Thực trạng & Nguyên nhân:** Không ít học sinh khi làm sai thường đổ lỗi cho hoàn cảnh, bạn bè hoặc im lặng cho qua vì sợ mất mặt, sợ bị phê bình và chịu áp lực phải "hoàn hảo".',
          '**Giải pháp trọng tâm:**\n1. *Cá nhân thay đổi nhận thức:* Hiểu rằng dám nhận lỗi là biểu hiện của bản lĩnh, không phải yếu đuối.\n2. *Hành động bằng công thức 3 bước:* Thừa nhận thẳng thắn → Xin lỗi chân thành → Đưa ra hành động sửa sai cụ thể.\n3. *Gia đình & nhà trường đồng hành:* Lắng nghe và ghi nhận sự trung thực khi con trẻ nhận lỗi để tạo môi trường an toàn.',
          '**Phản đề & Kết bài:** Phê phán thái độ bao biện, giả tạo; đồng thời nhắc nhở nhận lỗi phải đi đôi với sửa lỗi. Trưởng thành bắt đầu từ khoảnh khắc ta dám đứng thẳng và nói: "Mình đã sai và mình sẽ sửa."',
        ],
        answer: 'Đạt trọn khung 4 phần chuẩn GDPT 2018 với giải pháp 3 tầng khả thi.',
      },
    ],
  },
  {
    id: 'van-08',
    subject: 'van',
    order: 8,
    title: 'Đọc – Viết Văn bản Thông tin giới thiệu Danh thắng & Di tích',
    subtitle: 'Cách khai thác yếu tố phi ngôn ngữ, trình tự không gian/thời gian và kết hợp miêu tả biểu cảm (Đề Hải Phòng 2025)',
    examWeight: '2,0 – 4,0 điểm',
    tags: ['Văn bản thông tin', 'Danh lam thắng cảnh', 'Đề Hải Phòng 2025'],
    summary:
      'Dạng bài đặc trưng mới của Ngữ Văn 9 GDPT 2018 (đã xuất hiện trực tiếp trong Đề chính thức Hải Phòng 2025 với ngữ liệu giới thiệu danh thắng Tà Xùa). Học sinh cần nắm cách phân tích đặc sắc của văn bản giới thiệu di tích/danh thắng.',
    theorySections: [
      {
        heading: '1. Đặc trưng của văn bản giới thiệu danh lam thắng cảnh / di tích lịch sử',
        points: [
          'Cấu trúc chuẩn 3 phần: Mở đầu (giới thiệu tên, vị trí địa lý, giá trị nổi bật) → Nội dung (trình bày theo trình tự không gian hoặc thời gian các đặc điểm cảnh quan, lịch sử, văn hóa) → Kết thúc (khẳng định ý nghĩa, kêu gọi bảo tồn / trải nghiệm).',
          'Sự kết hợp nghệ thuật: lồng ghép **thông tin khách quan** (số liệu, độ cao, năm xây dựng, bản đồ) với **yếu tố miêu tả, tự sự và biểu cảm** để văn bản không khô khan.',
        ],
      },
    ],
    keyFormulas: [
      {
        title: '4 góc nhìn phân tích nét đặc sắc cách giới thiệu địa danh (Câu viết đoạn 150–200 chữ)',
        formula: '1. Bố cục / trình tự triển khai  +  2. Số liệu/dẫn chứng khách quan  +  3. Yếu tố miêu tả gợi hình  +  4. Tình cảm yêu mến, tự hào của tác giả',
      },
    ],
    commonMistakes: [
      'Phân tích văn bản thông tin như một bài thơ trữ tình mà quên chỉ ra tính chính xác, khách quan của thông tin và trình tự trình bày.',
    ],
    examTips: [
      'Khi gặp câu hỏi *"Phân tích nét đặc sắc trong cách tác giả giới thiệu địa danh X"*, hãy bám đúng 4 góc nhìn trong công thức trên để không bỏ sót ý nào trong biểu điểm.',
    ],
    problems: [
      {
        id: 'van-08-p1',
        title: 'Kỹ năng viết đoạn 150 chữ phân tích cách giới thiệu danh thắng (mô phỏng Hải Phòng 2025)',
        difficulty: 'Thông hiểu',
        source: 'Định hướng Đề chính thức Ngữ Văn Hải Phòng 2025–2026',
        prompt:
          'Từ ngữ liệu giới thiệu danh thắng Tà Xùa (Sơn La) với độ cao trên 2.800m, "sống lưng khủng long" và biển mây bồng bềnh, hãy lập dàn ý đoạn văn khoảng 150 chữ phân tích nét đặc sắc trong cách giới thiệu của tác giả.',
        hints: [
          'Chỉ ra 3 yếu tố: thông tin khách quan chính xác (vị trí, độ cao), ngôn ngữ miêu tả giàu hình ảnh ("biển mây", "sống lưng khủng long") và tình yêu thiên nhiên đất nước.',
        ],
        solution: [
          'Đoạn văn liền mạch khoảng 150 chữ gồm 4 ý: (1) Khái quát sức hấp dẫn của cách giới thiệu Tà Xùa; (2) Tính chính xác, khách quan qua vị trí địa lý và số liệu độ cao; (3) Kết hợp tinh tế yếu tố miêu tả giàu sức gợi hình khiến cảnh sắc hiện lên sống động như bức tranh; (4) Qua đó khơi gợi niềm tự hào và ý thức giữ gìn vẻ đẹp thiên nhiên quê hương.',
        ],
        answer: 'Đoạn văn chuẩn 4 ý, kết hợp chặt đặc trưng văn bản thông tin và yếu tố miêu tả.',
      },
    ],
  },
];
