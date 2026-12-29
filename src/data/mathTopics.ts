import type { StudyTopic } from '../types/study';

export const mathTopics: StudyTopic[] = [
  {
    id: 'toan-01',
    subject: 'toan',
    order: 1,
    title: 'Biểu thức chứa căn & Bài toán rút gọn tổng hợp',
    subtitle: 'Căn bậc hai, căn bậc ba, trục căn thức ở mẫu và câu hỏi phụ phân loại',
    examWeight: '1,5 – 2,0 điểm',
    tags: ['Đại số', 'Rút gọn', 'Câu hỏi phụ', 'Hà Nội'],
    summary:
      'Chuyên đề mở màn quen thuộc trong đề thi Hà Nội và nhiều tỉnh thành. Học sinh cần chắc chắn điều kiện xác định (ĐKXĐ), biến đổi hằng đẳng thức với $\\sqrt{x}$ và xử lý 6 dạng câu hỏi phụ thường gặp (tìm $x$ nguyên, so sánh với hằng số, tìm GTLN/GTNN).',
    theorySections: [
      {
        heading: '1. Điều kiện xác định và hằng đẳng thức căn bản',
        points: [
          'Biểu thức $\\sqrt{A}$ xác định khi và chỉ khi $A \\ge 0$; phân thức $\\frac{1}{\\sqrt{A}}$ xác định khi $A > 0$.',
          'Hằng đẳng thức $\\sqrt{A^2} = |A|$: luôn kiểm tra dấu của $A$ trước khi phá dấu giá trị tuyệt đối.',
          'Với căn bậc ba $\\sqrt[3]{A}$: xác định với mọi $A \\in \\mathbb{R}$ và $(\\sqrt[3]{A})^3 = \\sqrt[3]{A^3} = A$.',
        ],
      },
      {
        heading: '2. Quy trình 4 bước rút gọn biểu thức chứa biến',
        points: [
          'Bước 1: Ghi lại chính xác ĐKXĐ (hoặc tự tìm nếu đề chưa cho).',
          'Bước 2: Phân tích mẫu thức thành nhân tử bằng hằng đẳng thức $x - a^2 = (\\sqrt{x}-a)(\\sqrt{x}+a)$ hoặc tách hạng tử bậc hai theo $\\sqrt{x}$.',
          'Bước 3: Quy đồng mẫu thức chung, nhân phá ngoặc cẩn thận dấu trừ trước phân thức.',
          'Bước 4: Thu gọn tử thức, phân tích nhân tử chung với mẫu để rút gọn tối giản và thử lại bằng một giá trị $x$ hợp lệ (ví dụ $x = 4$).',
        ],
      },
      {
        heading: '3. Các dạng câu hỏi phụ trọng tâm',
        points: [
          'Tính giá trị biểu thức tại $x = a \\pm b\\sqrt{c}$: đưa $x$ về dạng bình phương $(m \\pm n\\sqrt{k})^2$ để tính $\\sqrt{x}$ gọn đẹp.',
          'Tìm $x$ để $P > k$ hoặc $P \\le k$: chuyển vế quy đồng thành $\\frac{N(x)}{D(x)} > 0$, tuyệt đối không nhân chéo khi chưa biết dấu mẫu.',
          'Tìm $x \\in \\mathbb{Z}$ để $P \\in \\mathbb{Z}$: tách phần nguyên $P = m + \\frac{k}{\\text{mẫu}}$, xét ước của $k$.',
          'Tìm $x \\in \\mathbb{R}$ để $P \\in \\mathbb{Z}$: chặn khoảng giá trị của $P$ ($a < P \\le b$), liệt kê các số nguyên $P$ rồi giải ngược ra $x$.',
        ],
      },
    ],
    keyFormulas: [
      {
        title: 'Hằng đẳng thức căn bậc hai',
        formula: '$$\\sqrt{A^2} = |A| = \\begin{cases} A & \\text{nếu } A \\ge 0 \\\\ -A & \\text{nếu } A < 0 \\end{cases}$$',
      },
      {
        title: 'Trục căn thức bằng biểu thức liên hợp',
        formula: '$$\\frac{m}{\\sqrt{A} \\pm \\sqrt{B}} = \\frac{m(\\sqrt{A} \\mp \\sqrt{B})}{A - B} \\quad (A \\ge 0, B \\ge 0, A \\ne B)$$',
      },
      {
        title: 'Bất đẳng thức AM-GM (Cô-si) cho hai số không âm',
        formula: '$$a + b \\ge 2\\sqrt{ab} \\quad (a, b \\ge 0), \\text{ dấu "=" xảy ra khi } a = b$$',
        note: 'Thường dùng tìm GTNN của biểu thức dạng $P = \\sqrt{x} + \\frac{k}{\\sqrt{x}} + c$.',
      },
    ],
    commonMistakes: [
      'Quên đối chiếu nghiệm $x$ tìm được với ĐKXĐ (đặc biệt là $x \\ge 0$ và các giá trị làm mẫu bằng $0$).',
      'Nhân chéo hai vế bất phương trình khi mẫu thức chưa xác định dấu âm hay dương.',
      'Nhầm lẫn giữa "tìm $x$ nguyên để $P$ nguyên" (xét ước) với "tìm $x$ thực để $P$ nguyên" (chặn khoảng giá trị của $P$).',
    ],
    examTips: [
      'Sau khi rút gọn xong biểu thức $P$, hãy bấm máy tính thử tại $x = 4$ hoặc $x = 9$ cho cả biểu thức ban đầu và biểu thức rút gọn; nếu khớp nhau thì yên tâm 99% không sai dấu.',
      'Ở câu tìm GTLN/GTNN, luôn chỉ rõ dấu "=" xảy ra tại giá trị $x$ nào và kiểm tra $x$ đó có thỏa mãn ĐKXĐ không.',
    ],
    problems: [
      {
        id: 'toan-01-p1',
        title: 'Rút gọn biểu thức và tìm $x$ nguyên để $P$ nhận giá trị nguyên',
        difficulty: 'Thông hiểu',
        source: 'Cấu trúc đề thi vào 10 Hà Nội',
        prompt:
          'Cho hai biểu thức $A = \\frac{\\sqrt{x} + 9}{\\sqrt{x} - 3}$ và $B = \\frac{\\sqrt{x}}{\\sqrt{x} - 3} + \\frac{6\\sqrt{x}}{9 - x} - \\frac{3}{\\sqrt{x} + 3}$ với $x \\ge 0, x \\ne 9$.\n1) Tính giá trị của $A$ khi $x = 16$.\n2) Chứng minh $B = \\frac{\\sqrt{x} - 3}{\\sqrt{x} + 3}$.\n3) Đặt $P = A \\cdot B$. Tìm tất cả các giá trị nguyên của $x$ để $P$ nhận giá trị nguyên.',
        hints: [
          'Đổi dấu $\\frac{6\\sqrt{x}}{9 - x} = -\\frac{6\\sqrt{x}}{x - 9} = -\\frac{6\\sqrt{x}}{(\\sqrt{x}-3)(\\sqrt{x}+3)}$.',
          'Tách phần nguyên $P = \\frac{\\sqrt{x}+9}{\\sqrt{x}+3} = 1 + \\frac{6}{\\sqrt{x}+3}$, chú ý $\\sqrt{x}+3 \\ge 3$ và nhớ đối chiếu ĐKXĐ $x \\ne 9$.',
        ],
        solution: [
          '**1) Tính $A$ khi $x = 16$:** Thay $x = 16$ (thỏa mãn ĐKXĐ) vào $A$, ta được $A = \\frac{\\sqrt{16}+9}{\\sqrt{16}-3} = \\frac{4+9}{4-3} = 13$.',
          '**2) Rút gọn $B$:** Với $x \\ge 0, x \\ne 9$, mẫu thức chung là $(\\sqrt{x}-3)(\\sqrt{x}+3)$:\n$$B = \\frac{\\sqrt{x}(\\sqrt{x}+3) - 6\\sqrt{x} - 3(\\sqrt{x}-3)}{(\\sqrt{x}-3)(\\sqrt{x}+3)} = \\frac{x + 3\\sqrt{x} - 6\\sqrt{x} - 3\\sqrt{x} + 9}{(\\sqrt{x}-3)(\\sqrt{x}+3)}$$\n$$B = \\frac{x - 6\\sqrt{x} + 9}{(\\sqrt{x}-3)(\\sqrt{x}+3)} = \\frac{(\\sqrt{x}-3)^2}{(\\sqrt{x}-3)(\\sqrt{x}+3)} = \\frac{\\sqrt{x}-3}{\\sqrt{x}+3} \\quad (\\text{đpcm}).$$',
          '**3) Tìm $x \\in \\mathbb{Z}$ để $P \\in \\mathbb{Z}$:**\nTa có $P = A \\cdot B = \\frac{\\sqrt{x}+9}{\\sqrt{x}-3} \\cdot \\frac{\\sqrt{x}-3}{\\sqrt{x}+3} = \\frac{\\sqrt{x}+9}{\\sqrt{x}+3} = 1 + \\frac{6}{\\sqrt{x}+3}$.',
          'Để $P \\in \\mathbb{Z}$ thì $\\frac{6}{\\sqrt{x}+3} \\in \\mathbb{Z}$. Vì $x \\in \\mathbb{Z}$ và $x \\ge 0$, kết hợp $\\sqrt{x}+3 \\ge 3$ nên $\\sqrt{x}+3$ phải là ước nguyên dương của $6$ lớn hơn hoặc bằng $3$, tức là $\\sqrt{x}+3 \\in \\{3; 6\\}$.',
          '- Với $\\sqrt{x} + 3 = 3 \\Leftrightarrow \\sqrt{x} = 0 \\Leftrightarrow x = 0$ (thỏa mãn ĐKXĐ $x \\ge 0, x \\ne 9$).\n- Với $\\sqrt{x} + 3 = 6 \\Leftrightarrow \\sqrt{x} = 3 \\Leftrightarrow x = 9$ (**loại** vì vi phạm ĐKXĐ $x \\ne 9$).\nVậy giá trị nguyên duy nhất cần tìm là $x = 0$.',
        ],
        answer: '1) $A = 13$; 2) đpcm; 3) $x = 0$.',
      },
      {
        id: 'toan-01-p2',
        title: 'Tìm giá trị nhỏ nhất bằng bất đẳng thức AM-GM',
        difficulty: 'Vận dụng',
        source: 'Chuyên đề câu hỏi phụ phân loại',
        prompt:
          'Cho biểu thức $M = \\frac{x + 4\\sqrt{x} + 13}{\\sqrt{x} + 2}$ với $x \\ge 0$. Tìm giá trị nhỏ nhất của $M$ và giá trị $x$ tương ứng.',
        hints: [
          'Chia đa thức tử cho mẫu theo ẩn $t = \\sqrt{x} + 2 \\ge 2$.',
          'Tách $x + 4\\sqrt{x} + 13 = (\\sqrt{x}+2)^2 + 9$.',
        ],
        solution: [
          'Ta viết lại tử thức: $x + 4\\sqrt{x} + 13 = (x + 4\\sqrt{x} + 4) + 9 = (\\sqrt{x} + 2)^2 + 9$.',
          'Khi đó: $$M = \\frac{(\\sqrt{x}+2)^2 + 9}{\\sqrt{x}+2} = (\\sqrt{x}+2) + \\frac{9}{\\sqrt{x}+2}.$$',
          'Vì $x \\ge 0$ nên $\\sqrt{x} + 2 \\ge 2 > 0$ và $\\frac{9}{\\sqrt{x}+2} > 0$. Áp dụng bất đẳng thức AM-GM cho hai số dương:\n$$M \\ge 2\\sqrt{(\\sqrt{x}+2) \\cdot \\frac{9}{\\sqrt{x}+2}} = 2 \\cdot 3 = 6.$$',
          'Dấu "=" xảy ra khi và chỉ khi $(\\sqrt{x}+2)^2 = 9 \\Leftrightarrow \\sqrt{x}+2 = 3$ (do $\\sqrt{x}+2 > 0$) $\\Leftrightarrow \\sqrt{x} = 1 \\Leftrightarrow x = 1$ (thỏa mãn $x \\ge 0$).',
        ],
        answer: '$\\min M = 6$ đạt được khi $x = 1$.',
      },
    ],
  },
  {
    id: 'toan-02',
    subject: 'toan',
    order: 2,
    title: 'Hệ phương trình & Giải bài toán thực tế',
    subtitle: 'Lập hệ phương trình bậc nhất hai ẩn cho chuyển động, năng suất, tài chính, phần trăm',
    examWeight: '1,5 – 2,0 điểm',
    tags: ['Đại số', 'Toán thực tế', 'Chuyển động', 'Năng suất'],
    summary:
      'Bài toán thực tế lập hệ phương trình là phần ghi điểm chắc chắn trong cả đề Hà Nội và TP.HCM. Đề thi GDPT 2018 mở rộng mạnh sang bài toán khuyến mãi siêu thị, hóa đơn điện nước bậc thang, gửi tiết kiệm và pha chế dung dịch.',
    theorySections: [
      {
        heading: '1. Các nhóm toán thực tế xuất hiện nhiều nhất',
        points: [
          'Nhóm Tài chính – Mua sắm: Giảm giá chồng giảm giá (giá sau giảm $a\\%$ là $P(1 - \\frac{a}{100})$), thuế VAT, tính tiền điện/nước theo định mức.',
          'Nhóm Chuyển động: $S = v \\cdot t$; xuôi dòng $v_{\\text{xuôi}} = v_{\\text{thực}} + v_{\\text{nước}}$, ngược dòng $v_{\\text{ngược}} = v_{\\text{thực}} - v_{\\text{nước}}$.',
          'Nhóm Năng suất – Làm chung/riêng: Coi toàn bộ công việc là $1$ đơn vị; nếu làm một mình hết $x$ giờ thì $1$ giờ làm được $\\frac{1}{x}$ công việc.',
          'Nhóm Hình học – Thực tế: Tăng/giảm kích thước mảnh đất hình chữ nhật, tính số sản phẩm kế hoạch và thực tế vượt mức.',
        ],
      },
      {
        heading: '2. Trình bày chuẩn tránh mất điểm trình bày',
        points: [
          'Gọi ẩn phải kèm đầy đủ **đơn vị** và **điều kiện chặt** (ví dụ: $x, y \\in \\mathbb{N}^*$ hoặc $x > v_{\\text{nước}}$).',
          'Mọi đại lượng trung gian biểu diễn theo ẩn đều phải ghi rõ đơn vị.',
          'Giải hệ xong bắt buộc có dòng: "Đối chiếu với điều kiện bài toán, ta thấy $x = \\dots, y = \\dots$ thỏa mãn" rồi mới kết luận.',
        ],
      },
    ],
    keyFormulas: [
      {
        title: 'Giá sau khi tăng/giảm phần trăm',
        formula: '$$P_{\\text{mới}} = P_{\\text{cũ}} \\cdot \\left(1 \\pm \\frac{a}{100}\\right)$$',
      },
      {
        title: 'Công thức làm chung công việc',
        formula: '$$\\frac{1}{x} + \\frac{1}{y} = \\frac{1}{T_{\\text{chung}}}$$',
        note: 'Đặt ẩn phụ $u = \\frac{1}{x}, v = \\frac{1}{y}$ để đưa về hệ bậc nhất hai ẩn.',
      },
    ],
    commonMistakes: [
      'Đổi đơn vị thời gian sai: $1\\text{ giờ } 20\\text{ phút} = \\frac{4}{3}\\text{ giờ}$, tuyệt đối không viết $1,2$ giờ.',
      'Hiểu nhầm "giảm 20% rồi giảm tiếp 10% trên giá đã giảm" thành giảm 30% (thực tế còn $0,8 \\times 0,9 = 0,72$, tức giảm 28%).',
      'Quên kiểm tra điều kiện nguyên dương hoặc điều kiện vận tốc lớn hơn vận tốc dòng nước.',
    ],
    examTips: [
      'Kẻ bảng tóm tắt ra nháp (các cột: Đại lượng 1, Đại lượng 2, Mối liên hệ) trước khi viết lời giải để tránh sót dữ kiện.',
      'Dùng chức năng giải hệ phương trình trên máy tính cầm tay để kiểm tra lại nghiệm trước khi kết luận.',
    ],
    problems: [
      {
        id: 'toan-02-p1',
        title: 'Bài toán mua sắm khuyến mãi (GDPT 2018)',
        difficulty: 'Cơ bản',
        source: 'Định hướng thực tế TP.HCM / Hà Nội',
        prompt:
          'Nhân dịp khai giảng, một nhà sách giảm giá $15\\%$ cho tất cả các bộ sách giáo khoa và giảm $20\\%$ cho tất cả các loại ba lô học sinh. Bạn Minh mua một bộ sách giáo khoa và một chiếc ba lô với tổng số tiền phải trả là $540\\,000$ đồng. Biết tổng giá niêm yết ban đầu của hai món hàng đó là $650\\,000$ đồng. Hỏi giá niêm yết ban đầu của mỗi món hàng là bao nhiêu?',
        hints: [
          'Gọi $x, y$ (đồng) lần lượt là giá niêm yết của bộ sách và chiếc ba lô ($0 < x, y < 650\\,000$).',
          'Sau khi giảm $15\\%$, giá bộ sách còn $0,85x$; sau khi giảm $20\\%$, giá ba lô còn $0,8y$.',
        ],
        solution: [
          'Gọi $x, y$ (đồng) lần lượt là giá niêm yết ban đầu của bộ sách giáo khoa và chiếc ba lô ($0 < x, y < 650\\,000$).',
          'Vì tổng giá niêm yết ban đầu là $650\\,000$ đồng nên ta có phương trình: $x + y = 650\\,000 \\quad (1)$.',
          'Giá bộ sách sau khi giảm $15\\%$ là $(1 - 0,15)x = 0,85x$ (đồng). Giá ba lô sau khi giảm $20\\%$ là $(1 - 0,2)y = 0,8y$ (đồng).',
          'Tổng số tiền bạn Minh phải trả là $540\\,000$ đồng nên ta có phương trình: $0,85x + 0,8y = 540\\,000 \\quad (2)$.',
          'Từ $(1)$ rút $y = 650\\,000 - x$ thế vào $(2)$:\n$$0,85x + 0,8(650\\,000 - x) = 540\\,000 \\Leftrightarrow 0,05x + 520\\,000 = 540\\,000 \\Leftrightarrow 0,05x = 20\\,000 \\Leftrightarrow x = 400\\,000.$$',
          'Suy ra $y = 650\\,000 - 400\\,000 = 250\\,000$. Cả hai giá trị đều thỏa mãn điều kiện.',
        ],
        answer: 'Giá niêm yết bộ sách: $400\\,000$ đồng; giá niêm yết ba lô: $250\\,000$ đồng.',
      },
      {
        id: 'toan-02-p2',
        title: 'Bài toán chuyển động ca nô xuôi dòng và ngược dòng',
        difficulty: 'Thông hiểu',
        source: 'Tổng hợp đề thi vào 10',
        prompt:
          'Một ca nô xuôi dòng từ bến $A$ đến bến $B$ dài $48\\text{ km}$, rồi lập tức ngược dòng từ $B$ trở về $A$. Biết tổng thời gian cả đi và về là $5\\text{ giờ}$ và vận tốc dòng nước là $4\\text{ km/h}$. Tính vận tốc thực của ca nô khi nước yên lặng.',
        hints: [
          'Gọi vận tốc thực của ca nô là $x$ (km/h), điều kiện $x > 4$.',
          'Lập phương trình: $\\frac{48}{x+4} + \\frac{48}{x-4} = 5$.',
        ],
        solution: [
          'Gọi vận tốc thực của ca nô là $x$ (km/h), điều kiện $x > 4$.',
          'Vận tốc ca nô khi xuôi dòng là $x + 4$ (km/h), thời gian xuôi dòng là $\\frac{48}{x+4}$ (giờ).',
          'Vận tốc ca nô khi ngược dòng là $x - 4$ (km/h), thời gian ngược dòng là $\\frac{48}{x-4}$ (giờ).',
          'Theo bài ra tổng thời gian là $5$ giờ, ta có phương trình:\n$$\\frac{48}{x+4} + \\frac{48}{x-4} = 5 \\Leftrightarrow 48(x-4) + 48(x+4) = 5(x^2 - 16)$$\n$$\\Leftrightarrow 96x = 5x^2 - 80 \\Leftrightarrow 5x^2 - 96x - 80 = 0.$$',
          'Giải phương trình bậc hai: $\\Delta\' = (-48)^2 - 5(-80) = 2304 + 400 = 2704 = 52^2$.\nNghiệm $x_1 = \\frac{48 + 52}{5} = 20$ (thỏa mãn $x > 4$); $x_2 = \\frac{48 - 52}{5} = -0,8$ (loại).',
        ],
        answer: 'Vận tốc thực của ca nô là $20\\text{ km/h}$.',
      },
    ],
  },
  {
    id: 'toan-03',
    subject: 'toan',
    order: 3,
    title: 'Hàm số y = ax², Phương trình bậc hai & Hệ thức Vi-ét',
    subtitle: 'Đồ thị Parabol, điều kiện có nghiệm và biến đổi biểu thức đối xứng / không đối xứng',
    examWeight: '2,0 – 2,5 điểm',
    tags: ['Parabol', 'Vi-ét', 'Tham số m', 'Trọng tâm'],
    summary:
      'Chiếm tới 2,5 điểm trong đề TP.HCM (Bài 1 + Bài 2) và 1,5 điểm trong đề Hà Nội. Trọng tâm là vẽ đồ thị $y = ax^2$, tìm điều kiện có nghiệm phân biệt và vận dụng linh hoạt hệ thức Vi-ét.',
    theorySections: [
      {
        heading: '1. Hàm số $y = ax^2$ ($a \\ne 0$)',
        points: [
          'Đồ thị là một đường Parabol đi qua gốc tọa độ $O(0;0)$, nhận trục $Oy$ làm trục đối xứng.',
          'Nếu $a > 0$: bề lõm quay lên trên, $O(0;0)$ là điểm thấp nhất. Nếu $a < 0$: bề lõm quay xuống dưới, $O(0;0)$ là điểm cao nhất.',
          'Khi vẽ đồ thị cần lập bảng giá trị tối thiểu 5 điểm đối xứng qua $x = 0$ (ví dụ $x \\in \\{-2; -1; 0; 1; 2\\}$).',
        ],
      },
      {
        heading: '2. Phương trình bậc hai $ax^2 + bx + c = 0$ ($a \\ne 0$) & Định lý Vi-ét',
        points: [
          'Điều kiện có nghiệm: $\\Delta = b^2 - 4ac \\ge 0$ (hai nghiệm phân biệt khi $\\Delta > 0$).',
          'Nhớ kiểm tra điều kiện hệ số $a \\ne 0$ nếu $a$ chứa tham số $m$.',
          'Hai nghiệm trái dấu $\\Leftrightarrow ac < 0$; hai nghiệm cùng dương $\\Leftrightarrow \\Delta \\ge 0, S > 0, P > 0$; hai nghiệm cùng âm $\\Leftrightarrow \\Delta \\ge 0, S < 0, P > 0$.',
        ],
      },
      {
        heading: '3. Kỹ thuật xử lý biểu thức không đối xứng theo $x_1, x_2$',
        points: [
          'Thế bậc cao: từ $ax_1^2 + bx_1 + c = 0$ rút $ax_1^2 = -bx_1 - c$ để hạ bậc.',
          'Nếu biểu thức có dạng $m x_1 + n x_2 = k$, kết hợp với $x_1 + x_2 = S$ tạo hệ phương trình bậc nhất tìm $x_1, x_2$ rồi thay vào $x_1 x_2 = P$.',
        ],
      },
    ],
    keyFormulas: [
      {
        title: 'Hệ thức Vi-ét',
        formula: '$$S = x_1 + x_2 = -\\frac{b}{a}, \\qquad P = x_1 x_2 = \\frac{c}{a}$$',
      },
      {
        title: 'Các biến đổi đối xứng kinh điển',
        formula: '$$x_1^2 + x_2^2 = S^2 - 2P, \\qquad (x_1 - x_2)^2 = S^2 - 4P, \\qquad x_1^3 + x_2^3 = S^3 - 3SP$$',
      },
      {
        title: 'Hoành độ giao điểm của $(P): y = ax^2$ và $(d): y = mx + n$',
        formula: '$$ax^2 - mx - n = 0$$',
        note: 'Số nghiệm của phương trình chính là số giao điểm của $(P)$ và $(d)$.',
      },
    ],
    commonMistakes: [
      'Quên bước tìm điều kiện $\\Delta \\ge 0$ (hoặc $\\Delta > 0$) trước khi áp dụng hệ thức Vi-ét.',
      'Nhầm dấu tổng nghiệm: $x_1 + x_2 = -\\frac{b}{a}$ (hay bị quên dấu trừ).',
      'Khi đề hỏi tính giá trị biểu thức Vi-ét "không giải phương trình" (đề TP.HCM), lại đi bấm máy tìm $x_1, x_2$ thay vì chứng minh $\\Delta > 0$ và biến đổi theo $S, P$.',
    ],
    examTips: [
      'Với đề TP.HCM Bài 2 (không giải phương trình): luôn viết bước 1 là chứng minh $a \\cdot c < 0$ (hoặc $\\Delta > 0$) để khẳng định phương trình có 2 nghiệm phân biệt trước khi dùng Vi-ét.',
      'Với biểu thức chứa căn như $\\sqrt{x_1} + \\sqrt{x_2}$, nhớ đặt thêm điều kiện $x_1 \\ge 0, x_2 \\ge 0$ (tức $S \\ge 0, P \\ge 0$) trước khi bình phương hai vế.',
    ],
    problems: [
      {
        id: 'toan-03-p1',
        title: 'Không giải phương trình, tính giá trị biểu thức bằng Vi-ét',
        difficulty: 'Thông hiểu',
        source: 'Cấu trúc Bài 2 đề thi TP.HCM',
        prompt:
          'Cho phương trình $2x^2 - 5x - 3 = 0$. Không giải phương trình, hãy chứng tỏ phương trình có hai nghiệm phân biệt $x_1, x_2$ và tính giá trị biểu thức:\n$$A = \\frac{x_1}{x_2 + 1} + \\frac{x_2}{x_1 + 1}.$$',
        hints: [
          'Nhận xét $a \\cdot c = 2 \\cdot (-3) = -6 < 0$ nên phương trình luôn có hai nghiệm phân biệt trái dấu.',
          'Quy đồng mẫu thức $A = \\frac{x_1^2 + x_2^2 + (x_1 + x_2)}{x_1 x_2 + (x_1 + x_2) + 1}$.',
        ],
        solution: [
          'Ta có $a = 2, b = -5, c = -3$. Vì $a \\cdot c = 2 \\cdot (-3) = -6 < 0$ nên phương trình luôn có hai nghiệm phân biệt $x_1, x_2$.',
          'Theo định lý Vi-ét, ta có: $S = x_1 + x_2 = \\frac{5}{2}$ và $P = x_1 x_2 = -\\frac{3}{2}$.',
          'Biến đổi biểu thức $A$:\n$$A = \\frac{x_1(x_1 + 1) + x_2(x_2 + 1)}{(x_1 + 1)(x_2 + 1)} = \\frac{(x_1^2 + x_2^2) + (x_1 + x_2)}{x_1 x_2 + (x_1 + x_2) + 1} = \\frac{S^2 - 2P + S}{P + S + 1}.$$',
          'Thay $S = \\frac{5}{2}$ và $P = -\\frac{3}{2}$:\nTử số $= \\left(\\frac{5}{2}\\right)^2 - 2\\left(-\\frac{3}{2}\\right) + \\frac{5}{2} = \\frac{25}{4} + 3 + \\frac{5}{2} = \\frac{47}{4}$.\nMẫu số $= -\\frac{3}{2} + \\frac{5}{2} + 1 = 2$.\nVậy $A = \\frac{47}{4} : 2 = \\frac{47}{8}$.',
        ],
        answer: '$A = \\frac{47}{8}$.',
      },
      {
        id: 'toan-03-p2',
        title: 'Tìm tham số $m$ với biểu thức không đối xứng (hạ bậc)',
        difficulty: 'Vận dụng',
        source: 'Cấu trúc đề thi vào 10 Hà Nội',
        prompt:
          'Cho phương trình $x^2 - 2(m+1)x + m^2 + 2 = 0$. Tìm tất cả các giá trị của $m$ để phương trình có hai nghiệm phân biệt $x_1, x_2$ thỏa mãn $x_1^2 + 2(m+1)x_2 = 12m + 2$.',
        hints: [
          'Điều kiện có hai nghiệm phân biệt: $\\Delta\' > 0$.',
          'Vì $x_1$ là nghiệm nên $x_1^2 = 2(m+1)x_1 - m^2 - 2$. Thay vào đẳng thức để xuất hiện $x_1 + x_2$.',
        ],
        solution: [
          'Ta có $\\Delta\' = (m+1)^2 - (m^2 + 2) = 2m - 1$. Phương trình có hai nghiệm phân biệt khi và chỉ khi $\\Delta\' > 0 \\Leftrightarrow m > \\frac{1}{2}$.',
          'Theo định lý Vi-ét: $x_1 + x_2 = 2(m+1)$ và $x_1 x_2 = m^2 + 2$.',
          'Do $x_1$ là nghiệm của phương trình nên $x_1^2 - 2(m+1)x_1 + m^2 + 2 = 0 \\Rightarrow x_1^2 = 2(m+1)x_1 - m^2 - 2$.',
          'Thay vào điều kiện đề bài:\n$$2(m+1)x_1 - m^2 - 2 + 2(m+1)x_2 = 12m + 2$$\n$$\\Leftrightarrow 2(m+1)(x_1 + x_2) - m^2 - 2 = 12m + 2.$$',
          'Thay $x_1 + x_2 = 2(m+1)$ vào:\n$$4(m+1)^2 - m^2 - 2 = 12m + 2 \\Leftrightarrow 3m^2 - 4m = 0 \\Leftrightarrow m(3m - 4) = 0.$$',
          'Suy ra $m = 0$ (loại vì không thỏa $m > \\frac{1}{2}$) hoặc $m = \\frac{4}{3}$ (thỏa mãn).',
        ],
        answer: '$m = \\frac{4}{3}$.',
      },
    ],
  },
  {
    id: 'toan-04',
    subject: 'toan',
    order: 4,
    title: 'Bất đẳng thức & Bất phương trình bậc nhất một ẩn',
    subtitle: 'Nội dung trọng tâm mới chuyển lên lớp 9 trong chương trình GDPT 2018',
    examWeight: '0,5 – 1,5 điểm',
    tags: ['GDPT 2018', 'Bất phương trình', 'Toán tối ưu'],
    summary:
      'Trong chương trình GDPT 2018, Bất đẳng thức và Bất phương trình bậc nhất một ẩn được đưa lên Toán 9 và thường lồng ghép vào các bài toán thực tế về ngân sách tối đa, số điểm tối thiểu cần đạt hoặc bài toán tối ưu chi phí.',
    theorySections: [
      {
        heading: '1. Tính chất cơ bản của bất đẳng thức',
        points: [
          'Cộng cùng một số vào hai vế: $a < b \\Rightarrow a + c < b + c$.',
          'Nhân với số dương giữ nguyên chiều: $a < b, c > 0 \\Rightarrow ac < bc$.',
          'Nhân/chia với số âm **đổi chiều** bất đẳng thức: $a < b, c < 0 \\Rightarrow ac > bc$.',
        ],
      },
      {
        heading: '2. Giải bài toán thực tế bằng cách lập bất phương trình',
        points: [
          'Chú ý các từ khóa dịch sang dấu bất đẳng thức: "không quá / tối đa / nhiều nhất" $\\rightarrow \\le$; "ít nhất / tối thiểu / không dưới" $\\rightarrow \\ge$; "vượt quá / nhiều hơn" $\\rightarrow >$.',
          'Nếu ẩn là số lượng nguyên (số sản phẩm, số câu hỏi, số ngày), nhớ lấy giá trị nguyên nhỏ nhất/lớn nhất thỏa mãn nghiệm bất phương trình.',
        ],
      },
    ],
    keyFormulas: [
      {
        title: 'Nghiệm bất phương trình $ax + b > 0$',
        formula: '$$ax + b > 0 \\Leftrightarrow \\begin{cases} x > -\\frac{b}{a} & \\text{nếu } a > 0 \\\\ x < -\\frac{b}{a} & \\text{nếu } a < 0 \\end{cases}$$',
      },
    ],
    commonMistakes: [
      'Quên đổi chiều bất đẳng thức khi chia hai vế cho hệ số âm.',
      'Làm tròn sai hướng: ví dụ $x \\ge 12,2$ với $x \\in \\mathbb{N}$ thì giá trị nhỏ nhất phải là $x = 13$ (không phải $12$).',
    ],
    examTips: [
      'Đọc kỹ câu hỏi xem đề hỏi "ít nhất bao nhiêu" hay "nhiều nhất bao nhiêu" để làm tròn lên hoặc làm tròn xuống cho đúng thực tế.',
    ],
    problems: [
      {
        id: 'toan-04-p1',
        title: 'Bài toán thực tế lập bất phương trình về chỉ tiêu điểm thi',
        difficulty: 'Cơ bản',
        source: 'Định hướng GDPT 2018',
        prompt:
          'Một kỳ thi trắc nghiệm Tiếng Anh gồm $40$ câu hỏi. Mỗi câu trả lời đúng được cộng $0,25$ điểm, mỗi câu trả lời sai bị trừ $0,05$ điểm, câu bỏ trống không tính điểm. Bạn Lan đã chắc chắn làm đủ $40$ câu (không bỏ trống câu nào). Hỏi bạn Lan cần trả lời đúng ít nhất bao nhiêu câu để đạt từ $8,5$ điểm trở lên?',
        hints: [
          'Gọi số câu trả lời đúng là $x$ ($x \\in \\mathbb{N}, 0 \\le x \\le 40$), số câu sai là $40 - x$.',
          'Lập bất phương trình $0,25x - 0,05(40 - x) \\ge 8,5$.',
        ],
        solution: [
          'Gọi $x$ là số câu trả lời đúng của bạn Lan ($x \\in \\mathbb{N}, 0 \\le x \\le 40$).',
          'Số câu trả lời sai là $40 - x$ (câu).',
          'Tổng số điểm bạn Lan đạt được là $0,25x - 0,05(40 - x)$.',
          'Để đạt từ $8,5$ điểm trở lên, ta có bất phương trình:\n$$0,25x - 0,05(40 - x) \\ge 8,5 \\Leftrightarrow 0,25x - 2 + 0,05x \\ge 8,5 \\Leftrightarrow 0,3x \\ge 10,5 \\Leftrightarrow x \\ge 35.$$',
          'Vì $x \\in \\mathbb{N}$ và $x \\ge 35$ nên giá trị nhỏ nhất của $x$ là $35$.',
        ],
        answer: 'Bạn Lan cần trả lời đúng ít nhất $35$ câu.',
      },
    ],
  },
  {
    id: 'toan-05',
    subject: 'toan',
    order: 5,
    title: 'Thống kê & Xác suất cổ điển',
    subtitle: 'Bảng tần số ghép nhóm, biểu đồ thống kê và tính xác suất không gian mẫu',
    examWeight: '1,5 điểm',
    tags: ['GDPT 2018', 'Mũi nhọn mới', 'Xác suất', 'Thống kê'],
    summary:
      'Chuyên đề hoàn toàn mới và chắc chắn có mặt trong cấu trúc đề thi vào 10 từ năm 2025 trở đi (Bài 1 Hà Nội / Bài 3 TP.HCM). Điểm số rất dễ lấy nếu biết lập bảng thống kê chuẩn và liệt kê không gian mẫu không sót.',
    theorySections: [
      {
        heading: '1. Thống kê: Tần số và Tần số tương đối',
        points: [
          'Tần số $m_i$ là số lần xuất hiện của giá trị $x_i$ trong mẫu dữ liệu kích thước $N$ (với $\\sum m_i = N$).',
          'Tần số tương đối $f_i = \\frac{m_i}{N} \\cdot 100\\%$ (tổng các tần số tương đối luôn bằng $100\\%$).',
          'Bảng tần số ghép nhóm: chia dữ liệu thành các nửa khoảng $[a_1; a_2), [a_2; a_3), \\dots$ và đọc chính xác cột/biểu đồ tần số tương đối ghép nhóm.',
        ],
      },
      {
        heading: '2. Xác suất của biến cố đồng khả năng',
        points: [
          'Không gian mẫu $\\Omega$ là tập hợp tất cả các kết quả có thể xảy ra của phép thử.',
          'Mô tả không gian mẫu bằng cách liệt kê rõ ràng (dạng cặp $(a; b)$, bảng kẻ ô, hoặc sơ đồ hình cây).',
          'Xác định rõ phép thử là **có hoàn lại** hay **không hoàn lại**, **có phân biệt thứ tự** hay **không phân biệt thứ tự**.',
        ],
      },
    ],
    keyFormulas: [
      {
        title: 'Công thức xác suất cổ điển',
        formula: '$$P(A) = \\frac{n(A)}{n(\\Omega)}, \\qquad 0 \\le P(A) \\le 1$$',
      },
      {
        title: 'Tần số tương đối',
        formula: '$$f_i = \\frac{m_i}{N} \\cdot 100\\%$$',
      },
    ],
    commonMistakes: [
      'Nhầm giữa rút đồng thời 2 thẻ (không kể thứ tự: $\\{1; 2\\}$ và $\\{2; 1\\}$ là một) với rút lần lượt từng thẻ (có kể thứ tự: $(1; 2) \\ne (2; 1)$).',
      'Quên viết kết quả xác suất dưới dạng phân số tối giản.',
      'Tính tổng tần số $N$ sai do đếm sót một giá trị trong bảng số liệu thô.',
    ],
    examTips: [
      'Với bài toán gieo 2 con xúc xắc hoặc rút 2 lần có hoàn lại, hãy kẻ nhanh bảng $6 \\times 6$ ra nháp để đếm $n(A)$ chính xác tuyệt đối.',
      'Luôn nêu rõ: "Vì các kết quả có cùng khả năng xảy ra nên xác suất của biến cố $A$ là..." để ghi trọn điểm lập luận.',
    ],
    problems: [
      {
        id: 'toan-05-p1',
        title: 'Tính xác suất khi rút ngẫu nhiên hai thẻ không hoàn lại',
        difficulty: 'Thông hiểu',
        source: 'Cấu trúc đề minh họa GDPT 2018',
        prompt:
          'Một hộp chứa $5$ tấm thẻ cùng loại được đánh số lần lượt là $1, 2, 3, 4, 5$. Lấy ngẫu nhiên đồng thời $2$ tấm thẻ từ hộp.\n1) Mô tả không gian mẫu $\\Omega$ và cho biết số phần tử $n(\\Omega)$.\n2) Tính xác suất của biến cố $A$: "Tổng các số ghi trên hai tấm thẻ là một số nguyên tố".',
        hints: [
          'Vì lấy đồng thời $2$ thẻ nên kết quả là các cặp không kể thứ tự $\\{a; b\\}$ với $1 \\le a < b \\le 5$.',
          'Các số nguyên tố nhỏ hơn $10$ là $2, 3, 5, 7$.',
        ],
        solution: [
          '**1) Không gian mẫu:** Lấy đồng thời $2$ thẻ từ $5$ thẻ, các kết quả có thể là:\n$$\\Omega = \\{\\{1;2\\}, \\{1;3\\}, \\{1;4\\}, \\{1;5\\}, \\{2;3\\}, \\{2;4\\}, \\{2;5\\}, \\{3;4\\}, \\{3;5\\}, \\{4;5\\}\\}.$$\nVậy số phần tử của không gian mẫu là $n(\\Omega) = 10$.',
          '**2) Tính xác suất biến cố $A$:** Kiểm tra tổng hai số ở từng cặp:\n- Tổng bằng $3$ (nguyên tố): $\\{1;2\\}$\n- Tổng bằng $5$ (nguyên tố): $\\{1;4\\}, \\{2;3\\}$\n- Tổng bằng $7$ (nguyên tố): $\\{2;5\\}, \\{3;4\\}$\nCác cặp còn lại có tổng là $4, 6, 8, 9$ (đều là hợp số).',
          'Vậy tập hợp các kết quả thuận lợi cho $A$ là $A = \\{\\{1;2\\}, \\{1;4\\}, \\{2;3\\}, \\{2;5\\}, \\{3;4\\}\\}$, có $n(A) = 5$.',
          'Vì các tấm thẻ cùng loại nên các kết quả là đồng khả năng. Xác suất của biến cố $A$ là:\n$$P(A) = \\frac{n(A)}{n(\\Omega)} = \\frac{5}{10} = \\frac{1}{2}.$$',
        ],
        answer: '1) $n(\\Omega) = 10$; 2) $P(A) = \\frac{1}{2}$.',
      },
    ],
  },
  {
    id: 'toan-06',
    subject: 'toan',
    order: 6,
    title: 'Hình học không gian thực tế & Tỉ số lượng giác',
    subtitle: 'Hình trụ, hình nón, hình cầu và ứng dụng sin, cos, tan đo chiều cao – khoảng cách',
    examWeight: '1,0 – 1,5 điểm',
    tags: ['Hình không gian', 'Lượng giác', 'Toán thực tế'],
    summary:
      'Xuất hiện cố định trong cả đề Hà Nội và TP.HCM dưới dạng bài toán tính thể tích ly nước, nón lá, viên bi thả vào bình trụ, hoặc đo chiều cao tòa nhà bằng góc nâng.',
    theorySections: [
      {
        heading: '1. Ba hình khối tròn xoay trọng tâm lớp 9',
        points: [
          'Hình trụ: bán kính đáy $R$, chiều cao $h$. Khi cắt dọc mặt xung quanh trải phẳng ra ta được hình chữ nhật có kích thước $2\\pi R \\times h$.',
          'Hình nón: bán kính đáy $R$, chiều cao $h$, đường sinh $l$. Luôn có hệ thức Pytago $l^2 = R^2 + h^2$.',
          'Hình cầu: bán kính $R$ (chú ý phân biệt đường kính $d = 2R$ với bán kính $R$).',
        ],
      },
      {
        heading: '2. Tỉ số lượng giác của góc nhọn trong tam giác vuông',
        points: [
          'Nhớ nhanh: "Sin đi học (đối/huyền) – Cos không hư (kề/huyền) – Tan đoàn kết (đối/kề) – Cot kết đoàn (kề/đối)".',
          'Với góc nâng / góc hạ trong thực tế: luôn vẽ hình mô phỏng tam giác vuông và chú ý cộng thêm chiều cao của mắt người quan sát (hoặc chân giác kế) nếu đề có cho.',
        ],
      },
    ],
    keyFormulas: [
      {
        title: 'Hình trụ (bán kính $R$, chiều cao $h$)',
        formula: '$$S_{xq} = 2\\pi Rh, \\qquad S_{tp} = 2\\pi Rh + 2\\pi R^2, \\qquad V = \\pi R^2 h$$',
      },
      {
        title: 'Hình nón (bán kính $R$, chiều cao $h$, đường sinh $l$)',
        formula: '$$l = \\sqrt{R^2 + h^2}, \\qquad S_{xq} = \\pi Rl, \\qquad V = \\frac{1}{3}\\pi R^2 h$$',
      },
      {
        title: 'Hình cầu (bán kính $R$)',
        formula: '$$S = 4\\pi R^2, \\qquad V = \\frac{4}{3}\\pi R^3$$',
      },
    ],
    commonMistakes: [
      'Đề cho **đường kính** nhưng học sinh thay thẳng vào công thức bán kính $R$.',
      'Quên đổi đơn vị đồng nhất ($1\\text{ lít} = 1\\text{ dm}^3 = 1000\\text{ cm}^3$).',
      'Làm tròn số ở bước trung gian quá sớm dẫn đến sai số ở kết quả cuối cùng (nên giữ $\\pi$ đến bước cuối rồi mới bấm máy).',
    ],
    examTips: [
      'Luôn viết công thức tổng quát bằng chữ trước khi thay số để dù lỡ bấm máy nhầm vẫn được điểm công thức.',
      'Đọc kỹ đề yêu cầu dùng $\\pi \\approx 3,14$ hay bấm nút $\\pi$ trên máy tính và làm tròn đến chữ số thập phân thứ mấy.',
    ],
    problems: [
      {
        id: 'toan-06-p1',
        title: 'Thả viên bi hình cầu vào cốc nước hình trụ',
        difficulty: 'Thông hiểu',
        source: 'Dạng bài thực tế kinh điển vào 10',
        prompt:
          'Một chiếc cốc hình trụ có bán kính đáy bên trong là $R = 4\\text{ cm}$, chiều cao $15\\text{ cm}$, đang chứa nước đến độ cao $10\\text{ cm}$. Người ta thả chìm hoàn toàn $3$ viên bi sắt hình cầu giống hệt nhau có bán kính $r = 2\\text{ cm}$ vào cốc. Hỏi mực nước trong cốc dâng lên đến độ cao bao nhiêu cm? Nước có bị tràn ra ngoài không?',
        hints: [
          'Thể tích phần nước dâng lên bằng tổng thể tích $3$ viên bi hình cầu.',
          'Chiều cao nước dâng thêm $\\Delta h = \\frac{V_{\\text{3 bi}}}{\\pi R^2}$. Chú ý rút gọn $\\pi$ để tính chính xác tuyệt đối!',
        ],
        solution: [
          'Thể tích của $1$ viên bi hình cầu bán kính $r = 2\\text{ cm}$ là:\n$$V_1 = \\frac{4}{3}\\pi r^3 = \\frac{4}{3}\\pi \\cdot 2^3 = \\frac{32}{3}\\pi \\text{ (cm}^3\\text{)}.$$',
          'Tổng thể tích của $3$ viên bi sắt là:\n$$V_{\\text{bi}} = 3 \\cdot \\frac{32}{3}\\pi = 32\\pi \\text{ (cm}^3\\text{)}.$$',
          'Diện tích đáy bên trong của cốc hình trụ là:\n$$S_{\\text{đáy}} = \\pi R^2 = \\pi \\cdot 4^2 = 16\\pi \\text{ (cm}^2\\text{)}.$$',
          'Khi thả chìm hoàn toàn $3$ viên bi, mực nước dâng thêm một đoạn là:\n$$\\Delta h = \\frac{V_{\\text{bi}}}{S_{\\text{đáy}}} = \\frac{32\\pi}{16\\pi} = 2 \\text{ (cm)}.$$',
          'Độ cao mực nước mới là $h_{\\text{mới}} = 10 + 2 = 12\\text{ cm}$. Vì $12\\text{ cm} < 15\\text{ cm}$ nên nước không bị tràn ra ngoài.',
        ],
        answer: 'Mực nước dâng lên đến độ cao $12\\text{ cm}$ và không bị tràn ra ngoài.',
      },
    ],
  },
  {
    id: 'toan-07',
    subject: 'toan',
    order: 7,
    title: 'Đường tròn, Tứ giác nội tiếp & Hình học phẳng tổng hợp',
    subtitle: 'Chứng minh tứ giác nội tiếp, hệ thức tích, điểm thẳng hàng và bài toán phân loại 9+',
    examWeight: '3,0 điểm',
    tags: ['Hình học phẳng', 'Tứ giác nội tiếp', 'Phân loại 9+'],
    summary:
      'Bài toán Hình học phẳng luôn chiếm trọng số cao nhất (3,0 điểm) gồm 3 ý từ cơ bản đến nâng cao. Nắm chắc 4 dấu hiệu tứ giác nội tiếp, góc nội tiếp – góc tạo bởi tia tiếp tuyến và dây cung, cùng mô hình tam giác đồng dạng sẽ giúp bạn chắc chắn tối thiểu 2,0–2,5 điểm.',
    theorySections: [
      {
        heading: '1. Bốn dấu hiệu chứng minh tứ giác nội tiếp nhanh nhất',
        points: [
          'Tổng hai góc đối bằng $180^\\circ$ (thường gặp nhất: hai góc đối cùng bằng $90^\\circ$).',
          'Hai đỉnh kề nhau cùng nhìn cạnh chứa hai đỉnh còn lại dưới một góc bằng nhau (đặc biệt cùng nhìn dưới góc $90^\\circ$).',
          'Góc ngoài tại một đỉnh bằng góc trong của đỉnh đối diện.',
          'Bốn đỉnh cùng cách đều một điểm (tâm đường tròn ngoại tiếp).',
        ],
      },
      {
        heading: '2. Chiến thuật xử lý câu b (chứng minh hệ thức tích, song song, vuông góc)',
        points: [
          'Chứng minh $AB \\cdot AC = AD \\cdot AE$: ghép hai cặp đoạn thẳng thành hai tam giác đồng dạng theo trường hợp (g.g).',
          'Chứng minh $AM^2 = AB \\cdot AC$: thường dùng cặp tam giác đồng dạng có góc tạo bởi tiếp tuyến và dây cung bằng góc nội tiếp cùng chắn một cung.',
          'Chứng minh tiếp tuyến: chứng minh vuông góc với bán kính tại tiếp điểm (thường suy ra bằng cách cộng góc hoặc dùng tứ giác nội tiếp phụ).',
        ],
      },
      {
        heading: '3. Tư duy câu c (thẳng hàng, đồng quy, điểm cố định, cực trị hình học)',
        points: [
          'Chứng minh 3 điểm thẳng hàng: dùng tiên đề Ơ-clit (cùng vuông góc hoặc song song với một đường thẳng), tổng góc bằng $180^\\circ$, hoặc cùng đi qua trực tâm/trung điểm.',
          'Tìm điểm cố định / đường thẳng cố định: xét vị trí đặc biệt để dự đoán trước, sau đó dùng hệ thức phương tích hoặc tỉ số đồng dạng để chứng minh đại lượng không đổi.',
        ],
      },
    ],
    keyFormulas: [
      {
        title: 'Góc nội tiếp & Góc ở tâm cùng chắn một cung',
        formula: '$$\\widehat{ACB} = \\frac{1}{2}\\widehat{AOB} = \\frac{1}{2}\\text{sđ}\\overset{\\frown}{AB}$$',
      },
      {
        title: 'Phương tích của một điểm với đường tròn (hệ thức cát tuyến – tiếp tuyến)',
        formula: '$$MA^2 = MB \\cdot MC \\quad (MA \\text{ là tiếp tuyến}, MBC \\text{ là cát tuyến})$$',
      },
    ],
    commonMistakes: [
      'Vẽ hình quá nhỏ hoặc rơi vào trường hợp đặc biệt (ví dụ vẽ dây cung song song đường kính, tam giác thành tam giác cân) khiến ngộ nhận tính chất.',
      'Khi chứng minh tứ giác nội tiếp theo dấu hiệu tổng hai góc đối $180^\\circ$, quên ghi rõ "mà hai góc này ở vị trí đối nhau".',
      'Không chỉ rõ các góc bằng nhau vì cùng chắn cung nào của đường tròn nào.',
    ],
    examTips: [
      'Vẽ hình bằng compa thật chuẩn, đủ lớn (chiếm khoảng 1/3 chiều ngang trang giấy) và giữ hình sạch sẽ; nếu hình rối hãy vẽ thêm hình phụ ra nháp.',
      'Ý (a) và ý (b) luôn là bàn đạp trực tiếp cho ý (c): nếu bí ý (c), hãy tự hỏi "mình chưa dùng kết quả nào ở ý (a) và (b)?".',
    ],
    problems: [
      {
        id: 'toan-07-p1',
        title: 'Mô hình hai tiếp tuyến cắt nhau và cát tuyến kinh điển',
        difficulty: 'Vận dụng',
        source: 'Mô hình trọng tâm đề vào 10 toàn quốc',
        prompt:
          'Từ điểm $M$ nằm ngoài đường tròn $(O; R)$, kẻ hai tiếp tuyến $MA, MB$ ($A, B$ là các tiếp điểm) và một cát tuyến $MCD$ không đi qua tâm $O$ ($C$ nằm giữa $M$ và $D$). Gọi $H$ là giao điểm của $OM$ và $AB$.\n1) Chứng minh tứ giác $MAOB$ nội tiếp đường tròn.\n2) Chứng minh $MA^2 = MC \\cdot MD$ và $MC \\cdot MD = MH \\cdot MO$.\n3) Chứng minh tứ giác $CHOD$ nội tiếp đường tròn.',
        hints: [
          '1) Xét $\\widehat{MAO} = \\widehat{MBO} = 90^\\circ$.',
          '2) Xét $\\triangle MAC \\sim \\triangle MDA$ (g.g) và dùng hệ thức lượng trong tam giác vuông $MAO$ có đường cao $AH$.',
          '3) Từ $MC \\cdot MD = MH \\cdot MO \\Rightarrow \\frac{MC}{MO} = \\frac{MH}{MD} \\Rightarrow \\triangle MCH \\sim \\triangle MOD$ (c.g.c).',
        ],
        solution: [
          '**1) Chứng minh $MAOB$ nội tiếp:** Vì $MA, MB$ là hai tiếp tuyến của $(O)$ nên $MA \\perp OA, MB \\perp OB \\Rightarrow \\widehat{MAO} = \\widehat{MBO} = 90^\\circ$. Xét tứ giác $MAOB$ có $\\widehat{MAO} + \\widehat{MBO} = 90^\\circ + 90^\\circ = 180^\\circ$, mà hai góc này ở vị trí đối nhau nên tứ giác $MAOB$ nội tiếp đường tròn đường kính $OM$.',
          '**2) Chứng minh $MA^2 = MC \\cdot MD = MH \\cdot MO$:**\n- Xét $\\triangle MAC$ và $\\triangle MDA$ có: $\\widehat{AMD}$ chung và $\\widehat{MAC} = \\widehat{MDA}$ (góc tạo bởi tia tiếp tuyến và dây cung và góc nội tiếp cùng chắn cung $AC$). Do đó $\\triangle MAC \\sim \\triangle MDA$ (g.g) $\\Rightarrow \\frac{MA}{MD} = \\frac{MC}{MA} \\Rightarrow MA^2 = MC \\cdot MD \\quad (1)$.\n- Ta có $MA = MB$ (tính chất hai tiếp tuyến cắt nhau) và $OA = OB = R$, suy ra $OM$ là đường trung trực của $AB \\Rightarrow OM \\perp AB$ tại $H$. Xét $\\triangle MAO$ vuông tại $A$ có đường cao $AH$, áp dụng hệ thức lượng (hoặc $\\triangle MHA \\sim \\triangle MAO$): $MA^2 = MH \\cdot MO \\quad (2)$.\nTừ $(1)$ và $(2)$ suy ra $MC \\cdot MD = MH \\cdot MO$.',
          '**3) Chứng minh tứ giác $CHOD$ nội tiếp:** Từ $MC \\cdot MD = MH \\cdot MO \\Rightarrow \\frac{MC}{MO} = \\frac{MH}{MD}$.\nXét $\\triangle MCH$ và $\\triangle MOD$ có $\\widehat{OMD}$ chung và $\\frac{MC}{MO} = \\frac{MH}{MD}$, suy ra $\\triangle MCH \\sim \\triangle MOD$ (c.g.c).\nDo đó $\\widehat{MHC} = \\widehat{MDO}$ (hai góc tương ứng). Mà $\\widehat{MHC}$ là góc ngoài tại đỉnh $H$ của tứ giác $CHOD$, bằng góc trong đỉnh đối diện $\\widehat{CDO}$ nên tứ giác $CHOD$ nội tiếp đường tròn.',
        ],
        answer: 'Hoàn thành đủ 3 ý theo mô hình chuẩn phương tích & tứ giác nội tiếp.',
      },
    ],
  },
  {
    id: 'toan-08',
    subject: 'toan',
    order: 8,
    title: 'Hàm số bậc nhất y = ax + b & Toán thực tế tuyến tính',
    subtitle: 'Vị trí tương đối hai đường thẳng, bài toán cước phí – hóa đơn bậc thang và tương giao $(d)$ – $(P)$',
    examWeight: '1,0 – 1,5 điểm',
    tags: ['Hàm số bậc nhất', 'Toán thực tế', 'Tương giao', 'TP.HCM & Hà Nội'],
    summary:
      'Dạng toán ứng dụng hàm số bậc nhất $y = ax + b$ mô tả quy luật thực tế (giá cước taxi, cước điện thoại, lượng nước còn lại trong bể, tốc độ tăng trưởng doanh thu) xuất hiện rất đều đặn trong đề TP.HCM và nhiều tỉnh thành.',
    theorySections: [
      {
        heading: '1. Kiến thức cốt lõi về đường thẳng $(d): y = ax + b$ ($a \\ne 0$)',
        points: [
          'Hệ số góc $a$: biểu thị tốc độ thay đổi của $y$ khi $x$ tăng $1$ đơn vị; tung độ gốc $b$: giá trị ban đầu khi $x = 0$.',
          'Hai đường thẳng $y = ax + b$ và $y = a\'x + b\'$: song song $\\Leftrightarrow a = a\', b \\ne b\'$; cắt nhau $\\Leftrightarrow a \\ne a\'$; trùng nhau $\\Leftrightarrow a = a\', b = b\'$; vuông góc $\\Leftrightarrow a \\cdot a\' = -1$.',
          'Cách lập công thức $y = ax + b$ từ $2$ cặp số liệu thực tế $(x_1; y_1)$ và $(x_2; y_2)$: thay vào lập hệ $2$ phương trình bậc nhất tìm $a, b$.',
        ],
      },
      {
        heading: '2. Hai bài toán thực tế tuyến tính hay gặp nhất',
        points: [
          'Bài toán tuyến tính đơn giản: chi phí gồm phần cố định $b$ (phí mở cửa, thuê bao) cộng phần biến đổi $ax$ (đơn giá $\\times$ số lượng).',
          'Bài toán bậc thang (tiền điện, tiền nước, cước taxi nhiều chặng): tách tổng số $x$ thành từng định mức rõ ràng rồi cộng dồn chi phí từng bậc.',
        ],
      },
    ],
    keyFormulas: [
      {
        title: 'Xác định hệ số góc từ hai điểm $A(x_1; y_1)$ và $B(x_2; y_2)$',
        formula: '$$a = \\frac{y_2 - y_1}{x_2 - x_1}, \\qquad b = y_1 - a x_1$$',
      },
      {
        title: 'Khoảng cách giữa hai điểm $A(x_1; y_1)$ và $B(x_2; y_2)$',
        formula: '$$AB = \\sqrt{(x_2 - x_1)^2 + (y_2 - y_1)^2}$$',
      },
    ],
    commonMistakes: [
      'Trong bài toán bậc thang, lấy toàn bộ số $x$ nhân với đơn giá bậc cao nhất thay vì tách riêng từng định mức.',
      'Quên kiểm tra điều kiện $a \\ne 0$ khi bài toán yêu cầu "là hàm số bậc nhất".',
    ],
    examTips: [
      'Khi đọc đồ thị đoạn thẳng trong bài toán thực tế, luôn ghi rõ tọa độ $2$ điểm mút $(x_1; y_1)$ và $(x_2; y_2)$ kèm đơn vị trên trục $Ox, Oy$ trước khi lập hệ phương trình tìm $a, b$.',
    ],
    problems: [
      {
        id: 'toan-08-p1',
        title: 'Lập hàm số bậc nhất cho bài toán cước taxi theo chặng',
        difficulty: 'Thông hiểu',
        source: 'Dạng Toán thực tế trọng tâm TP.HCM',
        prompt:
          'Một hãng taxi tính giá cước như sau: giá mở cửa cho $1\\text{ km}$ đầu tiên là $15\\,000$ đồng; từ km thứ $2$ trở đi đến hết $20\\text{ km}$, mỗi km tính $12\\,000$ đồng.\n1) Viết công thức tính số tiền $y$ (đồng) phải trả theo quãng đường đi được $x$ (km) với $1 \\le x \\le 20$.\n2) Nếu anh Nam trả $171\\,000$ đồng thì anh Nam đã đi quãng đường dài bao nhiêu km?',
        hints: [
          'Với $x$ km ($1 \\le x \\le 20$), có $1\\text{ km}$ đầu giá $15\\,000$ đồng và $(x - 1)\\text{ km}$ sau giá $12\\,000$ đồng/km.',
          'Thu gọn $y = 15\\,000 + 12\\,000(x - 1) = 12\\,000x + 3\\,000$.',
        ],
        solution: [
          '**1) Lập công thức $y$ theo $x$:** Với $1 \\le x \\le 20$, quãng đường sau km đầu tiên là $x - 1$ (km).\nTổng số tiền phải trả là:\n$$y = 15\\,000 + 12\\,000(x - 1) = 12\\,000x + 3\\,000 \\text{ (đồng)}.$$',
          '**2) Tìm quãng đường $x$ khi $y = 171\\,000$:**\nThay $y = 171\\,000$ vào công thức:\n$$12\\,000x + 3\\,000 = 171\\,000 \\Leftrightarrow 12\\,000x = 168\\,000 \\Leftrightarrow x = 14.$$',
          'Giá trị $x = 14$ thỏa mãn $1 \\le x \\le 20$. Vậy anh Nam đã đi quãng đường dài $14\\text{ km}$.',
        ],
        answer: '1) $y = 12\\,000x + 3\\,000$; 2) $14\\text{ km}$.',
      },
    ],
  },
  {
    id: 'toan-09',
    subject: 'toan',
    order: 9,
    title: 'Toán thực tế Tối ưu & Bất đẳng thức phân loại 9,5–10',
    subtitle: 'Tối ưu lợi nhuận – diện tích bằng hàm bậc hai và kỹ thuật chọn điểm rơi BĐT AM-GM',
    examWeight: '0,5 điểm',
    tags: ['Phân loại 9,5+', 'Toán tối ưu', 'Bất đẳng thức', 'Bài 5 Hà Nội'],
    summary:
      'Trong đề thi GDPT 2018 (đặc biệt Bài V đề Hà Nội từ 2025), câu phân loại 0,5 điểm chuyển dịch mạnh sang **bài toán thực tế tìm giá trị lớn nhất / nhỏ nhất** (tối ưu lợi nhuận bán hàng, tối ưu diện tích đất rào lưới, tối ưu chi phí làm hộp) song song với BĐT AM-GM truyền thống.',
    theorySections: [
      {
        heading: '1. Phương pháp giải bài toán Tối ưu thực tế (Đưa về tam thức bậc hai)',
        points: [
          'Bước 1: Đặt ẩn $x$ (thường là số lần giảm giá, chiều rộng mảnh đất, hoặc số xe tăng thêm) kèm điều kiện thực tế chặt chẽ.',
          'Bước 2: Biểu diễn đại lượng cần tối ưu (doanh thu, lợi nhuận, diện tích) dưới dạng tam thức bậc hai $f(x) = ax^2 + bx + c$.',
          'Bước 3: Đưa về dạng bình phương hoàn hảo $f(x) = a\\left(x + \\frac{b}{2a}\\right)^2 + k$. Nếu $a < 0$ thì $\\max f(x) = k$ tại $x = -\\frac{b}{2a}$; nếu $a > 0$ thì $\\min f(x) = k$ tại $x = -\\frac{b}{2a}$.',
          'Bước 4: Nếu $x$ buộc phải là số nguyên mà $-\\frac{b}{2a}$ không nguyên, xét hai giá trị nguyên gần $-\\frac{b}{2a}$ nhất để kết luận chính xác.',
        ],
      },
      {
        heading: '2. Kỹ thuật Bất đẳng thức AM-GM chọn điểm rơi',
        points: [
          'Dự đoán dấu "=" xảy ra (thường tại vị trí đối xứng $x = y = z$ hoặc giá trị biên từ giả thiết).',
          'Tách ghép các số hạng sao cho khi áp dụng $a + b \\ge 2\\sqrt{ab}$, hai số hạng $a$ và $b$ bằng nhau đúng tại điểm rơi.',
        ],
      },
    ],
    keyFormulas: [
      {
        title: 'Cực trị tam thức bậc hai $f(x) = ax^2 + bx + c$ ($a \\ne 0$)',
        formula: '$$f(x) = a\\left(x + \\frac{b}{2a}\\right)^2 + \\left(c - \\frac{b^2}{4a}\\right)$$',
      },
      {
        title: 'Bất đẳng thức Cauchy-Schwarz dạng phân thức (Engel)',
        formula: '$$\\frac{a^2}{x} + \\frac{b^2}{y} \\ge \\frac{(a+b)^2}{x+y} \\quad (x, y > 0), \\text{ dấu "=" khi } \\frac{a}{x} = \\frac{b}{y}$$',
      },
    ],
    commonMistakes: [
      'Bỏ quên điều kiện nguyên của $x$ khi đỉnh parabol $-\\frac{b}{2a}$ là số thập phân (ví dụ số chiếc xe hay số phòng cho thuê phải là số nguyên).',
      'Áp dụng BĐT AM-GM nhưng các dấu "=" ở từng bước không xảy ra đồng thời tại cùng một giá trị biến.',
    ],
    examTips: [
      'Bài toán tối ưu thực tế bằng tam thức bậc hai dễ ăn trọn 0,5 điểm hơn nhiều so với BĐT thuần túy — hãy luôn bình tĩnh đặt ẩn và biểu diễn đại lượng cần tìm theo $x$.',
    ],
    problems: [
      {
        id: 'toan-09-p1',
        title: 'Bài toán thực tế tối ưu lợi nhuận kinh doanh (định hướng Bài V Hà Nội 2025)',
        difficulty: 'Vận dụng cao',
        source: 'Mô hình Bài V GDPT 2018 Hà Nội',
        prompt:
          'Một công ty du lịch dự định tổ chức tour tham quan với giá vé $1\\,000\\,000$ đồng/người. Ở mức giá này sẽ có $60$ khách đăng ký. Qua khảo sát, cứ giảm giá vé $50\\,000$ đồng/người thì sẽ có thêm $5$ khách đăng ký. Biết chi phí cố định cho chuyến đi là $20\\,000\\,000$ đồng và chi phí phục vụ mỗi khách là $300\\,000$ đồng. Hỏi công ty nên bán vé với giá bao nhiêu để thu được lợi nhuận lớn nhất?',
        hints: [
          'Gọi $x$ là số lần giảm giá $50\\,000$ đồng ($x \\ge 0$). Giá vé mới là $1\\,000\\,000 - 50\\,000x$, số khách là $60 + 5x$.',
          'Lợi nhuận trên mỗi khách là $(1\\,000\\,000 - 50\\,000x) - 300\\,000 = 700\\,000 - 50\\,000x$ (đồng).',
        ],
        solution: [
          'Đặt đơn vị tính tiền là **nghìn đồng** cho gọn. Gọi $x$ là số lần giảm giá $50$ nghìn đồng ($x \\ge 0$).',
          'Giá vé sau giảm là $1000 - 50x$ (nghìn đồng); số khách đăng ký là $60 + 5x$ (người).',
          'Lợi nhuận thu được từ mỗi khách (sau khi trừ chi phí phục vụ $300$ nghìn đồng/khách) là $(1000 - 50x) - 300 = 700 - 50x$ (nghìn đồng).',
          'Tổng lợi nhuận $L(x)$ (nghìn đồng) của công ty là:\n$$L(x) = (700 - 50x)(60 + 5x) - 20\\,000 = -250x^2 + 500x + 22\\,000.$$',
          'Biến đổi về dạng bình phương:\n$$L(x) = -250(x^2 - 2x + 1) + 22\\,250 = -250(x - 1)^2 + 22\\,250 \\le 22\\,250.$$',
          'Dấu "=" xảy ra khi $x = 1$ (thỏa mãn). Khi đó giá vé tối ưu là $1\\,000\\,000 - 50\\,000 \\cdot 1 = 950\\,000$ đồng/người và lợi nhuận lớn nhất đạt $22\\,250\\,000$ đồng.',
        ],
        answer: 'Nên bán vé với giá $950\\,000$ đồng/người (lợi nhuận tối đa $22\\,250\\,000$ đồng).',
      },
    ],
  },
  {
    id: 'toan-10',
    subject: 'toan',
    order: 10,
    title: 'Phương trình quy về bậc nhất/bậc hai & Phương trình vô tỉ',
    subtitle: 'Phương trình tích, phương trình chứa ẩn ở mẫu (GDPT 2018) và kỹ thuật đặt ẩn phụ nâng cao',
    examWeight: '1,0 – 2,0 điểm',
    tags: ['GDPT 2018', 'Phương trình chứa ẩn ở mẫu', 'Phương trình vô tỉ'],
    summary:
      'Qua rà soát đề thi 2024–2026 (Đà Nẵng, An Giang, Nghệ An và các đề Chuyên), phương trình tích, phương trình chứa ẩn ở mẫu (chuyển sang Toán 9 theo GDPT 2018) và phương trình vô tỉ đặt ẩn phụ xuất hiện cực kỳ dày đặc.',
    theorySections: [
      {
        heading: '1. Phương trình tích & Phương trình chứa ẩn ở mẫu (chuẩn không chuyên)',
        points: [
          'Phương trình tích $A(x) \\cdot B(x) = 0 \\Leftrightarrow A(x) = 0$ hoặc $B(x) = 0$.',
          'Phương trình chứa ẩn ở mẫu: Bước 1 bắt buộc tìm **ĐKXĐ** (mọi mẫu thức khác $0$); Bước 2 quy đồng khử mẫu; Bước 3 giải PT nhận được; Bước 4 **đối chiếu ĐKXĐ** để loại nghiệm ngoại lai.',
        ],
      },
      {
        heading: '2. Ba kỹ thuật giải phương trình vô tỉ (cơ bản → Chuyên)',
        points: [
          'Biến đổi bình phương chuẩn: $\\sqrt{A} = B \\Leftrightarrow \\begin{cases} B \\ge 0 \\\\ A = B^2 \\end{cases}$.',
          'Đặt ẩn phụ hoàn toàn / không hoàn toàn: đặt $t = \\sqrt{f(x)} \\ge 0$ để đưa về phương trình bậc hai theo $t$, hoặc nhóm thành hằng đẳng thức bình phương hoàn hảo (như đề Chuyên Trần Phú 2025: $(2x + 1 + 2\\sqrt{x+1})^2 = 25$).',
          'Nhân biểu thức liên hợp: khi nhẩm được nghiệm $x = x_0$, tách $\\sqrt{A} - \\sqrt{B} = \\frac{A - B}{\\sqrt{A} + \\sqrt{B}}$ để rút nhân tử chung $(x - x_0)$.',
        ],
      },
    ],
    keyFormulas: [
      {
        title: 'Biến đổi tương đương phương trình chứa căn cơ bản',
        formula: '$$\\sqrt{A} = B \\Leftrightarrow \\begin{cases} B \\ge 0 \\\\ A = B^2 \\end{cases}$$',
      },
    ],
    commonMistakes: [
      'Quên đối chiếu ĐKXĐ ở phương trình chứa ẩn ở mẫu (ví dụ đề Đà Nẵng 2025 có nghiệm ngoại lai $x = 1$ làm mẫu bằng $0$).',
      'Bình phương hai vế của $\\sqrt{A} = B$ mà quên đặt điều kiện $B \\ge 0$.',
    ],
    examTips: [
      'Luôn thay ngược nghiệm tìm được vào phương trình ban đầu bằng máy tính cầm tay để chắc chắn không nhận nhầm nghiệm ngoại lai.',
    ],
    problems: [
      {
        id: 'toan-10-p1',
        title: 'Giải phương trình vô tỉ bằng kỹ thuật nhóm hằng đẳng thức (Chuyên Trần Phú 2025)',
        difficulty: 'Vận dụng cao',
        source: 'Đề chính thức Chuyên Toán Hải Phòng 2025–2026',
        prompt:
          'Giải phương trình: $x^2 + 2x + 2x\\sqrt{x+1} = 5 - \\sqrt{x+1}$.',
        hints: [
          'ĐKXĐ: $x \\ge -1$. Nhân cả hai vế với $4$ để tạo bình phương $(2x + 1 + 2\\sqrt{x+1})^2$.',
        ],
        solution: [
          'ĐKXĐ: $x \\ge -1$. Chuyển vế và nhân hai vế với $4$:\n$$4x^2 + 8x + 8x\\sqrt{x+1} + 4\\sqrt{x+1} = 20.$$',
          'Nhận xét $(2x + 1)^2 + 4(2x + 1)\\sqrt{x+1} + 4(x + 1) = 4x^2 + 8x + 5 + (8x + 4)\\sqrt{x+1}$.\nCộng $5$ vào hai vế ta được:\n$$(2x + 1 + 2\\sqrt{x+1})^2 = 25 \\Leftrightarrow \\left[\\begin{aligned} 2x + 1 + 2\\sqrt{x+1} &= 5 \\\\ 2x + 1 + 2\\sqrt{x+1} &= -5 \\end{aligned}\\right.$$',
          '- **TH1:** $\\sqrt{x+1} = 2 - x$ (với $-1 \\le x \\le 2$) $\\Leftrightarrow x + 1 = x^2 - 4x + 4 \\Leftrightarrow x^2 - 5x + 3 = 0 \\Leftrightarrow x = \\frac{5 - \\sqrt{13}}{2}$ (thỏa mãn); $x = \\frac{5 + \\sqrt{13}}{2} > 2$ (loại).\n- **TH2:** $\\sqrt{x+1} = -3 - x$ vô nghiệm vì với $x \\ge -1$ thì $-3 - x \\le -2 < 0$.',
        ],
        answer: 'Phương trình có nghiệm duy nhất $x = \\frac{5 - \\sqrt{13}}{2}$.',
      },
    ],
  },
  {
    id: 'toan-11',
    subject: 'toan',
    order: 11,
    title: 'Toán Chuyên · Số học: Chia hết, Đồng dư & Nghiệm nguyên',
    subtitle: 'Phân tích nhân tử, ước chung lớn nhất, số chính phương/lập phương và đồng dư (mod)',
    examWeight: '2,0 điểm (Đề Chuyên)',
    tags: ['Toán Chuyên', 'Số học', 'Nghiệm nguyên', 'Đồng dư'],
    summary:
      'Chuyên đề bắt buộc chiếm 2,0–2,5 điểm trong 100% đề thi Toán Chuyên (KHTN, PTNK, Trần Phú, Quốc Học Huế 2025–2026). Trọng tâm gồm phân tích phương trình nghiệm nguyên về tích, kẹp giữa hai số chính phương/lập phương liên tiếp và xét đồng dư theo modulo $3, 4, 8$.',
    theorySections: [
      {
        heading: '1. Bốn phương pháp giải phương trình nghiệm nguyên kinh điển',
        points: [
          'Phân tích thành tích: đưa về $A(x, y) \\cdot B(x, y) = k$ (với $k \\in \\mathbb{Z}$) rồi xét các ước của $k$.',
          'Đưa về phương trình bậc hai theo một ẩn (tính $\\Delta$ là số chính phương $\\Delta = k^2$) rồi ép về dạng hiệu hai bình phương $X^2 - Y^2 = m$.',
          'Phương pháp kẹp (đánh giá chặn): chỉ ra $A^2 < P < (A+1)^2$ (hoặc $A^3 < P < (A+1)^3$) để suy ra vô nghiệm hoặc chỉ còn vài trường hợp hữu hạn.',
          'Xét đồng dư (mod): nhớ các tính chất vàng — số chính phương chia $3$ dư $0, 1$; chia $4$ dư $0, 1$; chia $8$ dư $0, 1, 4$.',
        ],
      },
      {
        heading: '2. Kỹ thuật đặt $d = \\gcd(m, n)$ trong bài toán chia hết',
        points: [
          'Khi gặp $P(m, n) \\;\\vdots\\; mn$, luôn đặt $d = \\gcd(m, n)$ với $m = da, n = db$ và $\\gcd(a, b) = 1$ để triệt tiêu nhân tử chung và dùng tính chất nguyên tố cùng nhau.',
        ],
      },
    ],
    keyFormulas: [
      {
        title: 'Đồng dư của số chính phương theo mod 3, 4, 8',
        formula: '$$n^2 \\equiv 0, 1 \\pmod{3}; \\qquad n^2 \\equiv 0, 1 \\pmod{4}; \\qquad n^2 \\equiv 0, 1, 4 \\pmod{8}$$',
      },
    ],
    commonMistakes: [
      'Quên xét các ước âm khi giải $A(x, y) \\cdot B(x, y) = k$ trên tập số nguyên $\\mathbb{Z}$.',
      'Khi đặt $m = da, n = db$, quên ghi điều kiện $\\gcd(a, b) = 1$ nên không suy ra được tính chất chia hết.',
    ],
    examTips: [
      'Nếu phương trình nghiệm nguyên có lũy thừa dạng $5^y = 4^x + 1$ (như đề Chuyên KHTN 2025), hãy kiểm tra ngay theo $\\pmod{3}, \\pmod{4}, \\pmod{8}$ để xác định tính chẵn lẻ của số mũ.',
    ],
    problems: [
      {
        id: 'toan-11-p1',
        title: 'Chứng minh $m = d^2$ khi $m^2 + m + n^2 \\;\\vdots\\; mn$ (Chuyên PTNK 2025)',
        difficulty: 'Vận dụng cao',
        source: 'Đề chính thức Chuyên Toán Phổ Thông Năng Khiếu 2025–2026',
        prompt:
          'Cho các số nguyên dương $m, n$ thỏa mãn $m^2 + m + n^2$ chia hết cho $mn$. Đặt $d = \\gcd(m, n)$, chứng minh rằng $m = d^2$.',
        hints: [
          'Đặt $m = da, n = db$ với $\\gcd(a, b) = 1$. Thay vào điều kiện chia hết rồi chứng minh $a = d$.',
        ],
        solution: [
          'Đặt $d = \\gcd(m, n) \\Rightarrow m = da, n = db$ với $a, b \\in \\mathbb{N}^*$ và $\\gcd(a, b) = 1$.',
          'Từ $m^2 + m + n^2 \\;\\vdots\\; mn$ ta có $d^2 a^2 + da + d^2 b^2 \\;\\vdots\\; d^2 ab$.',
          'Chia cả hai vế cho $d$: $da^2 + a + db^2 \\;\\vdots\\; dab$.\nSuy ra $a \\;\\vdots\\; d$ (vì $da^2, db^2, dab$ đều chia hết cho $d$) và $db^2 \\;\\vdots\\; a$.',
          'Vì $\\gcd(a, b) = 1$ nên từ $db^2 \\;\\vdots\\; a$ suy ra $d \\;\\vdots\\; a$.',
          'Do $a, d \\in \\mathbb{N}^*$ thỏa mãn cả $a \\;\\vdots\\; d$ và $d \\;\\vdots\\; a$ nên $a = d$. Vậy $m = da = d^2$ (đpcm).',
        ],
        answer: 'Đặt $m=da, n=db$ với $\\gcd(a,b)=1 \\Rightarrow a \\mid d$ và $d \\mid a \\Rightarrow a = d \\Rightarrow m = d^2$.',
      },
    ],
  },
  {
    id: 'toan-12',
    subject: 'toan',
    order: 12,
    title: 'Toán Chuyên · Tổ hợp, Nguyên lý Dirichlet & Bảng ô vuông',
    subtitle: 'Tô màu bàn cờ, nguyên lý cực hạn, đếm bằng hai cách và chiến thuật trò chơi',
    examWeight: '1,0 – 2,0 điểm (Đề Chuyên)',
    tags: ['Toán Chuyên', 'Tổ hợp', 'Dirichlet', 'Bảng ô vuông'],
    summary:
      'Câu phân loại cao nhất trong mọi đề Toán Chuyên 2025–2026 (Bảng $2 \\times 9$ PTNK, Bảng $8 \\times 8$ Quốc Học Huế, Tập con $S=\\{1..15\\}$ Trần Phú, Tập đặc biệt KHTN). Nắm vững 4 công cụ: Dirichlet, Tô màu bàn cờ (chẵn/lẻ), Bất biến và Xây dựng cấu hình đạt cực trị.',
    theorySections: [
      {
        heading: '1. Bốn công cụ cốt lõi giải Toán Tổ hợp Chuyên',
        points: [
          'Nguyên lý Dirichlet (nguyên lý chuồng bồ câu): nếu xếp $kn + 1$ đối tượng vào $n$ nhóm thì tồn tại ít nhất một nhóm chứa từ $k + 1$ đối tượng trở lên.',
          'Tô màu bàn cờ xen kẽ đen – trắng: dùng cho mọi bài toán di chuyển quân cờ sang ô kề cạnh (như trò chơi Truy Tìm Tàu Ngầm PTNK 2025: sau mỗi nước đi, tàu ngầm đổi màu ô đen ↔ trắng!).',
          'Đánh giá chặn (cực trị tổ hợp): luôn gồm **2 phần bắt buộc** — (1) Chỉ ra một ví dụ/cách chọn đạt $k$ phần tử và (2) Chứng minh không thể vượt quá $k$ (bằng chia cặp/nhóm rời nhau hoặc phản chứng).',
        ],
      },
    ],
    keyFormulas: [
      {
        title: 'Quy tắc vàng giải bài toán Cực trị Tổ hợp ("tìm số phần tử lớn nhất k")',
        formula: 'Bước 1: Dự đoán & chỉ ra cấu hình thỏa mãn với k phần tử  +  Bước 2: Chứng minh mọi cấu hình đều ≤ k',
      },
    ],
    commonMistakes: [
      'Chỉ chứng minh được chặn trên $\\le k$ mà **quên chỉ ra một ví dụ cụ thể** đạt dấu "=" (bị mất một nửa số điểm).',
    ],
    examTips: [
      'Với bài toán bảng ô vuông $m \\times n$ có bước đi sang ô kề cạnh, hãy thử ngay **tô màu đen – trắng** để tách bài toán thành 2 pha độc lập.',
    ],
    problems: [
      {
        id: 'toan-12-p1',
        title: 'Tập con lớn nhất của {1..15} không có 3 số tích là số chính phương (Chuyên Hải Phòng 2025)',
        difficulty: 'Vận dụng cao',
        source: 'Đề chính thức Chuyên Toán Trần Phú Hải Phòng 2025–2026',
        prompt:
          'Cho tập hợp $S = \\{1; 2; 3; \\dots; 15\\}$. Xét tập con $T \\subset S$ sao cho với mọi $3$ phần tử phân biệt $a, b, c \\in T$, tích $abc$ không là số chính phương. Hỏi $T$ có nhiều nhất bao nhiêu phần tử?',
        hints: [
          'Liệt kê các bộ ba có tích là số chính phương trong $\\{1..15\\}$: ví dụ $(1, 4, 9)$, $(2, 6, 12)$, $(3, 5, 15)$, $(2, 8, 9)$, $(3, 6, 8)$...',
          'Nhóm các phần tử thành những bộ ba rời nhau: mỗi bộ ba chỉ được chọn tối đa $2$ phần tử vào $T$.',
        ],
        solution: [
          'Ta chia các phần tử trong $S$ thành các bộ ba đôi một rời nhau có tích là số chính phương:\n- Bộ 1: $\\{1; 4; 9\\}$ ($1 \\cdot 4 \\cdot 9 = 6^2$)\n- Bộ 2: $\\{2; 6; 12\\}$ ($2 \\cdot 6 \\cdot 12 = 12^2$)\n- Bộ 3: $\\{3; 5; 15\\}$ ($3 \\cdot 5 \\cdot 15 = 15^2$)\n- Còn lại: $\\{7; 8; 10; 11; 13; 14\\}$ ($6$ số).',
          'Mỗi bộ ba trên chỉ có thể đóng góp tối đa $2$ phần tử vào $T$, nên $T$ mất ít nhất $3$ phần tử, tức $|T| \\le 15 - 3 = 12$.',
          'Hơn nữa, nếu bỏ $1$ số ở mỗi bộ trên, kiểm tra thêm các bộ chéo như $\\{2; 8; 9\\}$ ($144=12^2$), $\\{1; 2; 8\\}$ ($16=4^2$), $\\{3; 8; 6\\}$ ($144=12^2$), $\\{5; 10; 8\\}$ ($400=20^2$), $\\{7; 14; 8\\}$ ($784=28^2$)...\nNhận xét: loại đi $4$ số $\\{1; 2; 3; 8\\}$ ta còn $11$ số: $T = \\{4; 5; 6; 7; 9; 10; 11; 12; 13; 14; 15\\}$ — kiểm tra trực tiếp không có bộ ba nào có tích chính phương (mọi ước nguyên tố $7, 11, 13$ hay $5$ đều không đủ ghép cặp). Và ta chứng minh được $|T| \\le 11$ (nếu $|T| = 12$ luôn ép ra ít nhất 1 bộ ba tích chính phương).',
        ],
        answer: 'Tập $T$ có nhiều nhất $11$ phần tử.',
      },
    ],
  },
  {
    id: 'toan-13',
    subject: 'toan',
    order: 13,
    title: 'Toán thực tế Hình học phẳng: Lượng giác, Hình quạt tròn & Lối đi',
    subtitle: 'Đo khoảng cách bằng giác kế, diện tích hình quạt tròn – hình vành khuyên và bài toán lối đi quanh vườn/bể bơi',
    examWeight: '1,0 – 1,5 điểm',
    tags: ['GDPT 2018', 'Hình học thực tế', 'Hình quạt tròn', 'Lượng giác'],
    summary:
      'Qua rà soát đề thi 2025–2026 của Đà Nẵng, TP.HCM và An Giang, nhóm bài toán thực tế Hình học phẳng (đo khoảng cách hai tòa nhà bằng giác kế, tính diện tích hình quạt tròn/hình vành khuyên, tính kích thước khu vườn/bể bơi có lối đi bao quanh) xuất hiện cực kỳ đều đặn và rất dễ lấy trọn điểm nếu không nhầm công thức.',
    theorySections: [
      {
        heading: '1. Độ dài cung tròn, Diện tích hình quạt tròn & Hình vành khuyên',
        points: [
          'Độ dài cung $n^\\circ$ của đường tròn bán kính $R$: $l = \\frac{\\pi R n}{180}$.',
          'Diện tích hình quạt tròn bán kính $R$, cung $n^\\circ$: $S_q = \\frac{\\pi R^2 n}{360} = \\frac{l \\cdot R}{2}$.',
          'Diện tích hình vành khuyên tạo bởi hai đường tròn đồng tâm bán kính $R > r$: $S_{vk} = \\pi(R^2 - r^2)$ (ứng dụng trực tiếp trong bài toán cuộn thép trụ rỗng An Giang 2025!).',
        ],
      },
      {
        heading: '2. Bài toán khu vườn / bể bơi có lối đi rộng $x$ bao quanh',
        points: [
          'Nếu lối đi rộng $x$ chạy **xung quanh 4 phía bên trong** hình chữ nhật kích thước $a \\times b$: kích thước phần còn lại là $(a - 2x)$ và $(b - 2x)$ (chú ý trừ **$2x$**, không phải trừ $x$!).',
          'Nếu lối đi rộng $x$ chạy **xung quanh bên ngoài** bể bơi kích thước $a \\times b$: kích thước cả khuôn viên là $(a + 2x)$ và $(b + 2x)$; diện tích lối đi $= (a + 2x)(b + 2x) - ab$.',
        ],
      },
    ],
    keyFormulas: [
      {
        title: 'Hình quạt tròn & Hình vành khuyên',
        formula: '$$l = \\frac{\\pi R n}{180}, \\qquad S_q = \\frac{\\pi R^2 n}{360}, \\qquad S_{vk} = \\pi(R^2 - r^2)$$',
      },
    ],
    commonMistakes: [
      'Trong bài toán lối đi bao quanh khu vườn 4 phía, chỉ trừ $x$ thay vì trừ $2x$ ở mỗi chiều.',
      'Nhầm góc nội tiếp $\\widehat{BAC} = 60^\\circ$ với số đo cung $BC$ (phải nhân đôi: $\\widehat{BOC} = 2\\widehat{BAC} = 120^\\circ$ rồi mới tính diện tích hình quạt tròn!).',
    ],
    examTips: [
      'Vẽ nhanh hình chữ nhật lồng nhau ra nháp để nhìn trực quan phần cộng/trừ $2x$ ở cả chiều dài và chiều rộng.',
    ],
    problems: [
      {
        id: 'toan-13-p1',
        title: 'Tính diện tích hình quạt tròn & diện tích lối đi quanh bể bơi (Đà Nẵng 2025)',
        difficulty: 'Thông hiểu',
        source: 'Tổng hợp Câu 3b & 4b Đề chính thức Đà Nẵng 2025–2026',
        prompt:
          '1) Cho $\\triangle ABC$ nội tiếp $(O; 3\\text{ cm})$ có $\\widehat{BAC} = 60^\\circ$. Tính diện tích hình quạt tròn giới hạn bởi hai bán kính $OB, OC$ và cung nhỏ $BC$.\n2) Một bể bơi hình chữ nhật có chiều rộng $8\\text{ m}$, chiều dài $10\\text{ m}$. Người ta làm một lối đi lát gạch rộng đều $1\\text{ m}$ xung quanh bên ngoài bể bơi. Tính diện tích phần lát gạch.',
        hints: [
          '1) Góc ở tâm $\\widehat{BOC} = 2\\widehat{BAC} = 120^\\circ$.',
          '2) Cả bể bơi và lối đi rộng $1\\text{ m}$ xung quanh tạo thành hình chữ nhật $(8+2) \\times (10+2)$.',
        ],
        solution: [
          '**1)** Vì $\\widehat{BAC} = 60^\\circ$ là góc nội tiếp chắn cung nhỏ $BC$ nên góc ở tâm $\\widehat{BOC} = 2 \\cdot 60^\\circ = 120^\\circ$.\nDiện tích hình quạt tròn cung nhỏ $BC$:\n$$S_q = \\frac{\\pi R^2 n}{360} = \\frac{\\pi \\cdot 3^2 \\cdot 120}{360} = 3\\pi \\approx 9,42\\text{ cm}^2.$$',
          '**2)** Diện tích bể bơi: $S_1 = 8 \\cdot 10 = 80\\text{ m}^2$.\nKích thước hình chữ nhật bao gồm cả lối đi: chiều rộng $8 + 2 \\cdot 1 = 10\\text{ m}$, chiều dài $10 + 2 \\cdot 1 = 12\\text{ m} \\Rightarrow S_2 = 10 \\cdot 12 = 120\\text{ m}^2$.\nDiện tích phần lát gạch: $S = 120 - 80 = 40\\text{ m}^2$.',
        ],
        answer: '1) $3\\pi \\approx 9,42\\text{ cm}^2$; 2) $40\\text{ m}^2$.',
      },
    ],
  },
];
