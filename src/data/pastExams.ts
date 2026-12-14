import type { PastExam } from '../types/study';

export const pastExams: PastExam[] = [
  {
    id: 'exam-toan-hn-2025',
    subject: 'toan',
    year: '2025–2026',
    examDate: '08/06/2025',
    region: 'Hà Nội',
    title: 'Đề thi chính thức môn Toán vào lớp 10 Hà Nội (2025–2026)',
    duration: '120 phút',
    badge: 'Đề chính thức · GDPT 2018',
    overview:
      'Năm đầu tiên Hà Nội áp dụng cấu trúc GDPT 2018 với Bài I hoàn toàn mới về Thống kê ghép nhóm & Xác suất cổ điển, cùng Bài V chuyển sang bài toán thực tế tối ưu lợi nhuận.',
    sections: [
      {
        partTitle: 'Bài I · Thống kê ghép nhóm & Xác suất cổ điển',
        score: '1,5 điểm',
        question:
          '1) Kết quả khảo sát $300$ học sinh lớp 9 về thời gian tự học trong một tuần (đơn vị: giờ) được tổng hợp thành bảng tần số ghép nhóm:\n- Nhóm $[0; 4)$: $17$ học sinh | $[4; 8)$: $72$ học sinh | $[8; 12)$: $94$ học sinh | $[12; 16)$: $75$ học sinh | $[16; 20)$: $42$ học sinh.\nXác định tần số và tần số tương đối của nhóm $[12; 16)$.\n2) Một hộp có $8$ chiếc thẻ cùng loại được đánh số từ $1$ đến $8$ (hai thẻ khác nhau ghi hai số khác nhau). Rút ngẫu nhiên $1$ thẻ từ hộp. Tính xác suất của biến cố $A$: "Số ghi trên thẻ rút được là số chia hết cho $3$".',
        solution: [
          '**1) Thống kê:** Tần số của nhóm $[12; 16)$ là $m = 75$ (học sinh). Tổng số học sinh khảo sát $N = 17 + 72 + 94 + 75 + 42 = 300$.\nTần số tương đối của nhóm $[12; 16)$ là:\n$$f = \\frac{75}{300} \\cdot 100\\% = 25\\%.$$',
          '**2) Xác suất:** Không gian mẫu gồm $8$ kết quả đồng khả năng: $\\Omega = \\{1; 2; 3; 4; 5; 6; 7; 8\\} \\Rightarrow n(\\Omega) = 8$.\nCác số chia hết cho $3$ trong $\\Omega$ là $\\{3; 6\\} \\Rightarrow n(A) = 2$.\nXác suất của biến cố $A$ là:\n$$P(A) = \\frac{n(A)}{n(\\Omega)} = \\frac{2}{8} = \\frac{1}{4} = 0,25.$$',
        ],
        finalAnswer: '1) Tần số $75$, tần số tương đối $25\\%$; 2) $P(A) = \\frac{1}{4}$.',
      },
      {
        partTitle: 'Bài II · Rút gọn biểu thức chứa căn & Câu hỏi phụ',
        score: '1,5 điểm',
        question:
          'Cho hai biểu thức $A = \\frac{\\sqrt{x} + 2}{\\sqrt{x}}$ và $B = \\frac{\\sqrt{x}}{\\sqrt{x} - 2} - \\frac{4}{\\sqrt{x} + 2} - \\frac{8}{x - 4}$ với $x > 0, x \\ne 4$.\n1) Tính giá trị của biểu thức $A$ khi $x = 9$.\n2) Chứng minh $B = \\frac{\\sqrt{x}}{\\sqrt{x} + 2}$.\n3) Tìm tất cả các giá trị của $x$ để $B > \\frac{1}{2}$.',
        solution: [
          '**1) Tính $A$ khi $x = 9$:** Thay $x = 9$ (thỏa mãn $x > 0, x \\ne 4$) vào $A$:\n$$A = \\frac{\\sqrt{9} + 2}{\\sqrt{9}} = \\frac{3 + 2}{3} = \\frac{5}{3}.$$',
          '**2) Rút gọn $B$:** Với $x > 0, x \\ne 4$, mẫu thức chung là $(\\sqrt{x} - 2)(\\sqrt{x} + 2)$:\n$$B = \\frac{\\sqrt{x}(\\sqrt{x} + 2) - 4(\\sqrt{x} - 2) - 8}{(\\sqrt{x} - 2)(\\sqrt{x} + 2)} = \\frac{x + 2\\sqrt{x} - 4\\sqrt{x} + 8 - 8}{(\\sqrt{x} - 2)(\\sqrt{x} + 2)} = \\frac{x - 2\\sqrt{x}}{(\\sqrt{x} - 2)(\\sqrt{x} + 2)} = \\frac{\\sqrt{x}(\\sqrt{x} - 2)}{(\\sqrt{x} - 2)(\\sqrt{x} + 2)} = \\frac{\\sqrt{x}}{\\sqrt{x} + 2} \\quad (\\text{đpcm}).$$',
          '**3) Tìm $x$ để $B > \\frac{1}{2}$:**\n$$\\frac{\\sqrt{x}}{\\sqrt{x} + 2} > \\frac{1}{2} \\Leftrightarrow \\frac{2\\sqrt{x} - (\\sqrt{x} + 2)}{2(\\sqrt{x} + 2)} > 0 \\Leftrightarrow \\frac{\\sqrt{x} - 2}{2(\\sqrt{x} + 2)} > 0.$$\nVì $2(\\sqrt{x} + 2) > 0$ với mọi $x > 0$ nên bất phương trình tương đương $\\sqrt{x} - 2 > 0 \\Leftrightarrow \\sqrt{x} > 2 \\Leftrightarrow x > 4$ (thỏa mãn ĐKXĐ $x > 0, x \\ne 4$).',
        ],
        finalAnswer: '1) $A = \\frac{5}{3}$; 2) đpcm; 3) $x > 4$.',
      },
      {
        partTitle: 'Bài III · Giải toán thực tế & Phương trình bậc hai – Vi-ét',
        score: '2,5 điểm',
        question:
          '1) Một xưởng sản xuất nhận đơn hàng làm $120$ sản phẩm trong một thời gian quy định. Nhờ cải tiến kỹ thuật, mỗi ngày xưởng làm vượt mức $4$ sản phẩm so với kế hoạch nên đã hoàn thành sớm hơn dự định $1$ ngày. Hỏi theo kế hoạch mỗi ngày xưởng phải làm bao nhiêu sản phẩm?\n2) Cho phương trình $x^2 - 2mx + m^2 - 4 = 0$. Chứng minh phương trình luôn có hai nghiệm phân biệt $x_1, x_2$ và tìm $m$ để $x_1^2 + x_2^2 = 20$.',
        solution: [
          '**1) Lập phương trình:** Gọi số sản phẩm làm mỗi ngày theo kế hoạch là $x$ ($x \\in \\mathbb{N}^*$). Số sản phẩm thực tế mỗi ngày là $x + 4$.\nTa có phương trình: $\\frac{120}{x} - \\frac{120}{x + 4} = 1 \\Leftrightarrow 120(x + 4) - 120x = x(x + 4) \\Leftrightarrow x^2 + 4x - 480 = 0$.\nGiải ra $x_1 = 20$ (thỏa mãn), $x_2 = -24$ (loại). Vậy theo kế hoạch mỗi ngày xưởng làm $20$ sản phẩm.',
          '**2) Vi-ét:** Ta có $\\Delta\' = m^2 - (m^2 - 4) = 4 > 0$ với mọi $m$, nên phương trình luôn có $2$ nghiệm phân biệt.\nTheo Vi-ét: $x_1 + x_2 = 2m, \\; x_1 x_2 = m^2 - 4$.\nTa có $x_1^2 + x_2^2 = (x_1 + x_2)^2 - 2x_1 x_2 = 4m^2 - 2(m^2 - 4) = 2m^2 + 8$.\nĐể $x_1^2 + x_2^2 = 20 \\Leftrightarrow 2m^2 + 8 = 20 \\Leftrightarrow m^2 = 6 \\Leftrightarrow m = \\pm\\sqrt{6}$.',
        ],
        finalAnswer: '1) $20$ sản phẩm/ngày; 2) $m = \\pm\\sqrt{6}$.',
      },
      {
        partTitle: 'Bài IV · Hình học không gian thực tế & Đường tròn tổng hợp',
        score: '4,0 điểm',
        question:
          '1) Một chiếc cốc hình trụ có đường kính đáy $8\\text{ cm}$ và chiều cao $12\\text{ cm}$. Tính thể tích tối đa nước cốc có thể chứa (lấy $\\pi \\approx 3,14$, làm tròn kết quả đến hàng đơn vị $\\text{cm}^3$).\n2) Cho đường tròn $(O)$ đường kính $AB$. Lấy điểm $C$ trên $(O)$ ($C \\ne A, B$). Tiếp tuyến tại $A$ của $(O)$ cắt đường thẳng $BC$ tại $D$. Gọi $E$ là trung điểm của $AD$.\n   a) Chứng minh tứ giác $AOCE$ nội tiếp.\n   b) Chứng minh $EC$ là tiếp tuyến của đường tròn $(O)$.',
        solution: [
          '**1) Hình không gian:** Bán kính đáy $R = \\frac{8}{2} = 4\\text{ cm}$.\nThể tích cốc hình trụ: $V = \\pi R^2 h \\approx 3,14 \\cdot 4^2 \\cdot 12 = 602,88 \\approx 603\\text{ cm}^3$.',
          '**2a) Tứ giác $AOCE$ nội tiếp:** Vì $C \\in (O)$ đường kính $AB$ nên $\\widehat{ACB} = 90^\\circ \\Rightarrow \\widehat{ACD} = 90^\\circ$.\nTam giác $ACD$ vuông tại $C$ có $E$ là trung điểm cạnh huyền $AD$ nên $EC = EA = ED$.\nXét $\\triangle EAO$ và $\\triangle ECO$ có $OA = OC = R$, $EA = EC$, $OE$ chung $\\Rightarrow \\triangle EAO = \\triangle ECO$ (c.c.c) $\\Rightarrow \\widehat{ECO} = \\widehat{EAO} = 90^\\circ$.\nSuy ra $\\widehat{EAO} + \\widehat{ECO} = 180^\\circ$, nên tứ giác $AOCE$ nội tiếp đường tròn đường kính $OE$.',
          '**2b) Tiếp tuyến:** Từ câu a có $\\widehat{ECO} = 90^\\circ \\Rightarrow EC \\perp OC$ tại $C \\in (O)$, suy ra $EC$ là tiếp tuyến của $(O)$.',
        ],
        finalAnswer: '1) $\\approx 603\\text{ cm}^3$; 2) Đã chứng minh $AOCE$ nội tiếp và $EC$ là tiếp tuyến.',
      },
      {
        partTitle: 'Bài V · Bài toán thực tế Tối ưu lợi nhuận (phân loại 9,5–10)',
        score: '0,5 điểm',
        question:
          'Một đội xe vận tải dự định dùng $20$ chiếc xe hoạt động mỗi ngày, mỗi xe mang lại lợi nhuận trung bình $2\\,000\\,000$ đồng/ngày. Theo thống kê, cứ bổ sung thêm $1$ xe hoạt động thì lợi nhuận trung bình mỗi xe giảm đi $50\\,000$ đồng/ngày do tăng chi phí điều phối. Hỏi đội xe cần bổ sung thêm bao nhiêu chiếc xe để tổng lợi nhuận mỗi ngày đạt lớn nhất?',
        solution: [
          'Gọi $x$ là số xe cần bổ sung thêm ($x \\in \\mathbb{N}$). Khi đó tổng số xe hoạt động là $20 + x$ (xe), lợi nhuận mỗi xe là $2000 - 50x$ (nghìn đồng).',
          'Tổng lợi nhuận mỗi ngày là:\n$$L(x) = (20 + x)(2000 - 50x) = -50x^2 + 1000x + 40\\,000 = -50(x - 10)^2 + 45\\,000 \\le 45\\,000.$$',
          'Dấu "=" xảy ra khi $x = 10$ (thỏa mãn $x \\in \\mathbb{N}$). Khi đó tổng lợi nhuận lớn nhất đạt $45\\,000\\,000$ đồng/ngày.',
        ],
        finalAnswer: 'Cần bổ sung thêm $10$ xe (lợi nhuận tối đa $45\\,000\\,000$ đồng/ngày).',
      },
    ],
  },
  {
    id: 'exam-toan-hcm-2025',
    subject: 'toan',
    year: '2025–2026',
    examDate: '07/06/2025',
    region: 'TP.HCM',
    title: 'Đề thi chính thức môn Toán vào lớp 10 TP.HCM (2025–2026)',
    duration: '120 phút',
    badge: 'Đề chính thức · GDPT 2018',
    overview:
      'Đề thi chuẩn 7 bài của Sở GD&ĐT TP.HCM thi ngày 07/06/2025: nổi bật với Bài 1 Parabol, Bài 2 Vi-ét không giải PT, Bài 3 Biểu đồ 300 gói bảo hiểm & xác suất, cùng chuỗi bài toán thực tế.',
    sections: [
      {
        partTitle: 'Bài 1 · Hàm số bậc hai y = ax²',
        score: '1,5 điểm',
        question:
          'Cho hàm số $y = \\frac{x^2}{2}$ có đồ thị $(P)$.\na) Vẽ đồ thị $(P)$ trên hệ trục tọa độ $Oxy$.\nb) Tìm tọa độ các điểm thuộc $(P)$ có tung độ bằng $18$.',
        solution: [
          '**a) Vẽ đồ thị $(P)$:** Lập bảng giá trị $5$ điểm đối xứng qua trục $Oy$: $(-4; 8), (-2; 2), (0; 0), (2; 2), (4; 8)$. Vẽ đường cong Parabol đỉnh $O(0;0)$, bề lõm hướng lên trên.',
          '**b) Tìm điểm có tung độ $y = 18$:** Thay $y = 18$ vào $y = \\frac{x^2}{2}$:\n$$\\frac{x^2}{2} = 18 \\Leftrightarrow x^2 = 36 \\Leftrightarrow x = \\pm 6.$$',
          'Vậy có $2$ điểm thỏa mãn là $M_1(6; 18)$ và $M_2(-6; 18)$.',
        ],
        finalAnswer: '$M_1(6; 18)$ và $M_2(-6; 18)$.',
      },
      {
        partTitle: 'Bài 2 · Phương trình bậc hai & Hệ thức Vi-ét',
        score: '1,0 điểm',
        question:
          'Cho phương trình $2x^2 - 7x - 4 = 0$.\na) Chứng minh phương trình trên có hai nghiệm phân biệt $x_1, x_2$.\nb) Không giải phương trình, hãy tính giá trị của biểu thức $A = x_1^3 x_2 + x_1 x_2^3$.',
        solution: [
          '**a)** Xét $2x^2 - 7x - 4 = 0$ có $a = 2, b = -7, c = -4$. Ta có $\\Delta = (-7)^2 - 4 \\cdot 2 \\cdot (-4) = 49 + 32 = 81 > 0$ (hoặc nhận xét $ac = -8 < 0$), suy ra phương trình có hai nghiệm phân biệt $x_1, x_2$.',
          '**b)** Theo hệ thức Vi-ét: $S = x_1 + x_2 = \\frac{7}{2}$ và $P = x_1 x_2 = -2$.\nBiến đổi biểu thức $A$:\n$$A = x_1 x_2(x_1^2 + x_2^2) = P(S^2 - 2P) = (-2)\\left[\\left(\\frac{7}{2}\\right)^2 - 2(-2)\\right] = (-2)\\left(\\frac{49}{4} + 4\\right) = (-2) \\cdot \\frac{65}{4} = -\\frac{65}{2}.$$',
        ],
        finalAnswer: '$A = -\\frac{65}{2}$.',
      },
      {
        partTitle: 'Bài 3 · Toán thực tế Thống kê & Xác suất (300 gói bảo hiểm)',
        score: '1,5 điểm',
        question:
          'Trong tháng 4/2025, một công ty đã bán được $300$ gói bảo hiểm các loại cho $300$ khách hàng khác nhau, chia theo tỉ lệ biểu đồ hình quạt tròn gồm $4$ loại: Loại A chiếm $20\\%$, Loại B chiếm $35\\%$, Loại C chiếm $30\\%$ và Loại D chiếm $15\\%$.\na) Tính số lượng cụ thể của mỗi loại bảo hiểm công ty đã bán trong tháng 4/2025.\nb) Chọn ngẫu nhiên $1$ khách hàng trong số $300$ khách hàng trên để khảo sát. Tính xác suất của biến cố: "Khách hàng được chọn không mua loại bảo hiểm B".',
        solution: [
          '**a) Số lượng từng loại:**\n- Loại A: $300 \\cdot 20\\% = 60$ (gói).\n- Loại B: $300 \\cdot 35\\% = 105$ (gói).\n- Loại C: $300 \\cdot 30\\% = 90$ (gói).\n- Loại D: $300 \\cdot 15\\% = 45$ (gói).',
          '**b) Tính xác suất:** Số khách hàng không mua loại B là $300 - 105 = 195$ (khách hàng).\nXác suất của biến cố cần tìm là:\n$$P = \\frac{195}{300} = \\frac{13}{20} = 0,65.$$',
        ],
        finalAnswer: 'a) A: $60$, B: $105$, C: $90$, D: $45$; b) $P = \\frac{13}{20}$.',
      },
      {
        partTitle: 'Bài 4–6 · Chuỗi bài toán thực tế (Biểu thức đại số, Hình không gian & Hệ PT)',
        score: '3,0 điểm',
        question:
          '• **Bài 4 (1,0đ):** Một khu vườn hình chữ nhật có chiều dài $25\\text{ m}$, chiều rộng $15\\text{ m}$. Người ta làm một lối đi xung quanh vườn có bề rộng đều bằng $x\\text{ (m)}$ ($x > 0$). Lập biểu thức tính diện tích phần đất trồng cây còn lại theo $x$ và tìm $x$ để diện tích trồng cây bằng $231\\text{ m}^2$.\n• **Bài 5 (1,0đ):** Một lon nước ngọt hình trụ có bán kính đáy $3\\text{ cm}$, chiều cao $12\\text{ cm}$. Tính thể tích nước chứa trong lon biết nước chiếm $90\\%$ dung tích lon ($\\pi \\approx 3,14$).\n• **Bài 6 (1,0đ):** Một cửa hàng bán hai loại quạt máy. Nếu bán $3$ quạt loại I và $2$ quạt loại II thu được $5\\,100\\,000$ đồng; nếu bán $2$ quạt loại I và $4$ quạt loại II thu được $5\\,800\\,000$ đồng. Tính giá bán mỗi loại quạt.',
        solution: [
          '**Bài 4:** Chiều dài và chiều rộng phần đất trồng cây là $25 - 2x$ và $15 - 2x$ ($0 < x < 7,5$). Diện tích $S = (25 - 2x)(15 - 2x) = 4x^2 - 80x + 375$.\nCho $S = 231 \\Leftrightarrow 4x^2 - 80x + 144 = 0 \\Leftrightarrow x^2 - 20x + 36 = 0 \\Leftrightarrow x = 2$ (nhận) hoặc $x = 18$ (loại). Vậy $x = 2\\text{ m}$.',
          '**Bài 5:** Thể tích lon $V = \\pi R^2 h \\approx 3,14 \\cdot 9 \\cdot 12 = 339,12\\text{ cm}^3$. Thể tích nước là $0,9 \\cdot 339,12 \\approx 305,21\\text{ cm}^3$.',
          '**Bài 6:** Giải hệ $\\begin{cases} 3x + 2y = 5100 \\\\ 2x + 4y = 5800 \\end{cases} \\Leftrightarrow x = 1100, \\; y = 900$ (nghìn đồng). Quạt loại I giá $1\\,100\\,000$đ, loại II giá $900\\,000$đ.',
        ],
        finalAnswer: 'Bài 4: $x = 2\\text{ m}$ | Bài 5: $\\approx 305,21\\text{ cm}^3$ | Bài 6: $1\\,100\\,000$đ & $900\\,000$đ.',
      },
    ],
  },
  {
    id: 'exam-toan-hn-2024',
    subject: 'toan',
    year: '2024–2025',
    examDate: '09/06/2024',
    region: 'Hà Nội',
    title: 'Đề thi chính thức môn Toán vào lớp 10 Hà Nội (2024–2025)',
    duration: '120 phút',
    badge: 'Đề chính thức gốc · Đủ 5 bài',
    overview:
      'Đề thi chính thức ngày 09/06/2024 của Sở GD&ĐT Hà Nội với các câu hỏi chuẩn mực về rút gọn $|P| > P$, bài toán vận tải kỷ niệm 70 năm Điện Biên Phủ, hệ PT, Parabol – Vi-ét, hình tròn và BĐT cực trị.',
    sections: [
      {
        partTitle: 'Bài I · Rút gọn biểu thức & Tìm x để |P| > P',
        score: '2,0 điểm',
        question:
          'Cho hai biểu thức $A = \\frac{\\sqrt{x} + 2}{\\sqrt{x} + 1}$ và $B = \\frac{\\sqrt{x}}{\\sqrt{x} - 1} + \\frac{3\\sqrt{x}}{x - \\sqrt{x}} - \\frac{2}{\\sqrt{x}}$ với $x > 0, x \\ne 1$.\n1) Tính giá trị của $A$ khi $x = 9$.\n2) Rút gọn biểu thức $B$.\n3) Đặt $P = A \\cdot B$. Tìm tất cả các giá trị của $x$ để $|P| > P$.',
        solution: [
          '**1)** Thay $x = 9$ (thỏa mãn ĐKXĐ) vào $A$: $A = \\frac{\\sqrt{9}+2}{\\sqrt{9}+1} = \\frac{5}{4}$.',
          '**2)** Với $x > 0, x \\ne 1$, phân tích $x - \\sqrt{x} = \\sqrt{x}(\\sqrt{x}-1)$, ta có:\n$$B = \\frac{x + 3\\sqrt{x} - 2(\\sqrt{x} - 1)}{\\sqrt{x}(\\sqrt{x} - 1)} = \\frac{x + \\sqrt{x} + 2}{\\sqrt{x}(\\sqrt{x} - 1)}.$$',
          '**3)** Ta có $|P| > P \\Leftrightarrow P < 0$. Mà $P = \\frac{(\\sqrt{x}+2)(x + \\sqrt{x} + 2)}{\\sqrt{x}(\\sqrt{x}+1)(\\sqrt{x}-1)}$.\nVì $x > 0$ nên tử thức và $\\sqrt{x}(\\sqrt{x}+1)$ đều dương. Do đó $P < 0 \\Leftrightarrow \\sqrt{x} - 1 < 0 \\Leftrightarrow 0 < x < 1$.',
        ],
        finalAnswer: '1) $A = \\frac{5}{4}$; 2) $B = \\frac{x + \\sqrt{x} + 2}{\\sqrt{x}(\\sqrt{x}-1)}$; 3) $0 < x < 1$.',
      },
      {
        partTitle: 'Bài II · Toán thực tế vận tải & Hình trụ',
        score: '2,0 điểm',
        question:
          '1) Để chở $15$ tấn thiết bị phục vụ Lễ kỷ niệm 70 năm chiến thắng Điện Biên Phủ, một đội vận chuyển dự định dùng các xe tải loại nhỏ. Do thay đổi kế hoạch, đội chỉ dùng xe tải loại lớn nên số xe giảm đi $2$ xe so với dự định và mỗi xe lớn chở nhiều hơn mỗi xe nhỏ $2$ tấn. Hỏi đội đã sử dụng bao nhiêu xe tải loại lớn?\n2) Một bình đựng nước hình trụ có bán kính đáy $4\\text{ cm}$ và chiều cao $25\\text{ cm}$. Tính diện tích xung quanh của bình (lấy $\\pi \\approx 3,14$).',
        solution: [
          '**1)** Gọi số xe tải loại lớn đã sử dụng là $x$ ($x \\in \\mathbb{N}^*$). Số xe tải nhỏ dự định là $x + 2$.\nPhương trình: $\\frac{15}{x} - \\frac{15}{x + 2} = 2 \\Leftrightarrow 30 = 2x(x + 2) \\Leftrightarrow x^2 + 2x - 15 = 0 \\Leftrightarrow x = 3$ (nhận) hoặc $x = -5$ (loại).\nVậy đội đã sử dụng $3$ xe tải loại lớn.',
          '**2)** Diện tích xung quanh hình trụ: $S_{xq} = 2\\pi R h \\approx 2 \\cdot 3,14 \\cdot 4 \\cdot 25 = 628\\text{ cm}^2$.',
        ],
        finalAnswer: '1) $3$ xe tải loại lớn; 2) $628\\text{ cm}^2$.',
      },
      {
        partTitle: 'Bài III · Hệ phương trình & Tương giao (d) – (P)',
        score: '2,5 điểm',
        question:
          '1) Giải hệ phương trình $\\begin{cases} \\frac{2}{x-1} + y = 3 \\\\ \\frac{1}{x-1} - 2y = -1 \\end{cases}$.\n2) Cho $(P): y = x^2$ và $(d): y = (m-2)x + 5$.\n   a) Chứng minh $(d)$ luôn cắt $(P)$ tại hai điểm phân biệt với mọi $m$.\n   b) Tìm $m$ để hoành độ giao điểm $x_1, x_2$ thỏa mãn $x_1^2 + (m-2)x_2 = 10$.',
        solution: [
          '**1)** ĐKXĐ: $x \\ne 1$. Đặt $u = \\frac{1}{x-1}$, giải hệ $\\begin{cases} 2u + y = 3 \\\\ u - 2y = -1 \\end{cases} \\Leftrightarrow u = 1, y = 1 \\Rightarrow x = 2$ (thỏa mãn). Nghiệm $(x; y) = (2; 1)$.',
          '**2a)** PT hoành độ giao điểm: $x^2 - (m-2)x - 5 = 0$. Vì $a \\cdot c = 1 \\cdot (-5) = -5 < 0$ nên PT luôn có $2$ nghiệm phân biệt với mọi $m$.',
          '**2b)** Theo Vi-ét: $x_1 + x_2 = m - 2$. Do $x_1$ là nghiệm nên $x_1^2 = (m-2)x_1 + 5$.\nThay vào điều kiện: $(m-2)x_1 + 5 + (m-2)x_2 = 10 \\Leftrightarrow (m-2)(x_1 + x_2) = 5 \\Leftrightarrow (m-2)^2 = 5 \\Leftrightarrow m = 2 \\pm \\sqrt{5}$.',
        ],
        finalAnswer: '1) $(2; 1)$; 2b) $m = 2 \\pm \\sqrt{5}$.',
      },
      {
        partTitle: 'Bài IV & Bài V · Hình học đường tròn & Cực trị BĐT',
        score: '3,5 điểm',
        question:
          '• **Bài IV (3,0đ):** Từ $A$ ngoài $(O)$, kẻ hai tiếp tuyến $AB, AC$. Vẽ đường kính $BD$; $AD$ cắt $(O)$ tại $E$; $BC \\cap AO = H$.\n  1) Chứng minh $ABOC$ nội tiếp. 2) Chứng minh $AB^2 = AE \\cdot AD = AH \\cdot AO$ và $\\widehat{HDO} = \\widehat{HBE}$. 3) Lấy $M$ trên tia đối tia $CB$, $MN \\perp AB$ tại $N$. Chứng minh $BE$ đi qua trung điểm $MN$.\n• **Bài V (0,5đ):** Cho $x, y > 0$ thỏa mãn $x + y + xy = 3$. Tìm giá trị nhỏ nhất của $P = \\frac{x^3}{y} + \\frac{y^3}{x} + 3(x^2 + y^2) + \\frac{19}{xy}$.',
        solution: [
          '**Bài IV:** 1) $\\widehat{ABO} + \\widehat{ACO} = 180^\\circ \\Rightarrow ABOC$ nội tiếp. 2) $\\triangle ABE \\sim \\triangle ADB$ (g.g) $\\Rightarrow AB^2 = AE \\cdot AD$ và hệ thức lượng $\\triangle ABO$ vuông tại $B$ cho $AB^2 = AH \\cdot AO \\Rightarrow \\triangle AHE \\sim \\triangle ADO \\Rightarrow EHOD$ nội tiếp $\\Rightarrow \\widehat{HDO} = \\widehat{HEO} = \\widehat{HBE}$.',
          '**Bài V:** Từ $x + y + xy = 3 \\Rightarrow 3 \\ge 2\\sqrt{xy} + xy \\Rightarrow 0 < xy \\le 1$ và $x^2 + y^2 \\ge 2xy$, đồng thời $x + y \\ge 2$ khi $xy \\le 1$.\nÁp dụng AM-GM tại điểm rơi $x = y = 1$:\n- $\\frac{x^3}{y} + xy \\ge 2x^2$ và $\\frac{y^3}{x} + xy \\ge 2y^2 \\Rightarrow \\frac{x^3}{y} + \\frac{y^3}{x} \\ge 2(x^2 + y^2) - 2xy$.\n- Do đó $P \\ge 5(x^2 + y^2) - 2xy + \\frac{19}{xy} \\ge 8xy + \\frac{19}{xy} = \\left(8xy + \\frac{8}{xy}\\right) + \\frac{11}{xy} \\ge 16 + 11 = 27$.\nDấu "=" xảy ra khi $x = y = 1$.',
        ],
        finalAnswer: 'Bài V: $\\min P = 27$ khi $x = y = 1$.',
      },
    ],
  },
  {
    id: 'exam-van-hn-2026',
    subject: 'van',
    year: '2026–2027',
    examDate: '30/05/2026',
    region: 'Hà Nội',
    title: 'Đề thi chính thức môn Ngữ Văn vào lớp 10 Hà Nội (2026–2027)',
    duration: '120 phút',
    badge: 'Đề chính thức mới nhất · GDPT 2018',
    overview:
      'Thi ngày 30/05/2026 với 100% ngữ liệu ngoài SGK: bài thơ "Trăng trong rừng và những đứa trẻ" (Thanh Thảo), kết hợp câu hỏi phản biện mở và bài văn NLXH về sự kết nối của giới trẻ.',
    sections: [
      {
        partTitle: 'Phần I · Đọc hiểu bài thơ "Trăng trong rừng và những đứa trẻ" (Thanh Thảo)',
        score: '4,0 điểm',
        excerpt:
          'Ngữ liệu trích từ bài thơ "Trăng trong rừng và những đứa trẻ" (Thanh Thảo): khắc họa những đứa trẻ miền núi chưa từng ra biển hay phố phường ánh điện, gắn bó hồn nhiên với rừng già và ánh trăng rằm qua kẽ lá ("Trăng tròn ơi xuống đây chơi" / "Rất dễ thương, trăng là đứa trẻ / Gương mặt dịu lành soi năm tháng gian lao").',
        question:
          'Câu 1: Xác định thể thơ và nêu dấu hiệu nhận biết.\nCâu 2: Ghi lại hai từ ngữ chỉ thiên nhiên trong khổ thơ đầu.\nCâu 3: Phân tích tác dụng của biện pháp tu từ nhân hóa trong hai dòng thơ: "Rất dễ thương, trăng là đứa trẻ / Gương mặt dịu lành soi năm tháng gian lao".\nCâu 4: Nêu ý nghĩa tiếng gọi trăng hồn nhiên của trẻ thơ ở khổ cuối.\nCâu 5: Theo em, bằng lòng với cuộc sống hiện tại hay dấn thân khám phá những chân trời mới, trải nghiệm nào đáng giá hơn? Hãy nêu lựa chọn và lí giải.',
        solution: [
          '**Câu 1:** Thể thơ tự do (dấu hiệu: số tiếng trong các dòng thơ không đồng đều, không bị gò bó theo niêm luật cố định).',
          '**Câu 2:** Trích đúng 2 từ ngữ chỉ thiên nhiên trong khổ đầu (ví dụ: *rừng, biển, sóng biếc, trăng rằm, kẽ lá...*).',
          '**Câu 3 (Nhân hóa):** Gọi trăng là "đứa trẻ", miêu tả trăng có "gương mặt dịu lành". Tác dụng: làm hình ảnh vầng trăng trở nên sinh động, gần gũi, giàu sức gợi cảm; khắc họa sự gắn bó thân thương như bạn bè giữa thiên nhiên và tuổi thơ miền núi, đồng thời thể hiện tâm hồn giàu yêu thương, trân trọng trẻ thơ của tác giả.',
          '**Câu 4:** Tiếng gọi "Trăng tròn ơi xuống đây chơi" thể hiện tâm hồn trong sáng, ngây thơ, giàu trí tưởng tượng và khát khao giao hòa với thiên nhiên của những đứa trẻ vùng cao.',
          '**Câu 5 (Câu hỏi mở):** Học sinh có thể chọn **dấn thân khám phá** (giúp mở rộng tầm nhìn, trưởng thành, bứt phá giới hạn bản thân), hoặc chọn **bằng lòng trân quý hiện tại** (giúp tìm thấy bình yên, biết ơn giá trị giản dị), hoặc **kết hợp hài hòa cả hai** — miễn lí giải sâu sắc, logic bằng 2–3 luận cứ thuyết phục.',
        ],
      },
      {
        partTitle: 'Phần II · Viết (Nghị luận Văn học & Nghị luận Xã hội)',
        score: '6,0 điểm',
        question:
          'Câu 1 (2,0 điểm): Viết đoạn văn phân tích vẻ đẹp hình ảnh những đứa trẻ trong đoạn trích bài thơ "Trăng trong rừng và những đứa trẻ".\nCâu 2 (4,0 điểm): Trong xã hội hiện đại, nhiều người trẻ đang dần mất kết nối với gia đình, bạn bè và cuộc sống xung quanh. Em hãy viết bài văn nghị luận đề xuất giải pháp giúp người trẻ tạo ra những kết nối thực sự có ý nghĩa.',
        solution: [
          '**Câu 1 (Đoạn văn NLVH ~200 chữ):** Viết liền mạch không xuống dòng. Làm nổi bật hai nét đẹp: (1) Cuộc sống còn nhiều thiếu thốn vật chất nhưng tâm hồn hồn nhiên, giàu tình cảm và gần gũi thiên nhiên; (2) Nghệ thuật thơ tự do mộc mạc, phép nhân hóa tinh tế, giọng điệu trìu mến.',
          '**Câu 2 (Bài văn NLXH 4,0 điểm):**\n- *Thực trạng & Nguyên nhân:* Mạng xã hội, áp lực học tập/công việc và thói quen "sống ảo" khiến nhiều bạn trẻ thu mình trong thế giới màn hình.\n- *Giải pháp trọng tâm:* (1) Chủ động thiết lập "thời gian không màn hình" để trò chuyện thật với gia đình; (2) Tham gia câu lạc bộ, thể thao, hoạt động thiện nguyện cộng đồng; (3) Rèn kỹ năng lắng nghe chủ động và đồng cảm ngoài đời thực.\n- *Dẫn chứng:* Xu hướng các câu lạc bộ chạy bộ/đọc sách của học sinh, hoạt động tình nguyện cộng đồng của giới trẻ.',
        ],
      },
    ],
  },
  {
    id: 'exam-van-hcm-2026',
    subject: 'van',
    year: '2026–2027',
    examDate: '01/06/2026',
    region: 'TP.HCM',
    title: 'Đề thi chính thức môn Ngữ Văn vào lớp 10 TP.HCM (2026–2027)',
    duration: '120 phút',
    badge: 'Đề chính thức mới nhất · GDPT 2018',
    overview:
      'Chủ đề xuyên suốt "Những sắc màu cảm xúc" với ngữ liệu cực kỳ thời sự: truyện ngắn "Chú robot tưởng mình là người" của TS. Lê Anh Vinh, đặt ra bài toán về cảm xúc con người trong kỷ nguyên AI.',
    sections: [
      {
        partTitle: 'Phần 1 · Đọc hiểu văn bản truyện & Viết đoạn văn (5,0 điểm)',
        score: '5,0 điểm',
        excerpt:
          'Ngữ liệu: Trích truyện ngắn "Chú robot tưởng mình là người" (Lê Anh Vinh) xoay quanh chú robot tên "Biết Điều" — luôn xử lý mọi tình huống theo lập trình hoàn hảo nhưng không thể thực sự rung động hay thấu cảm như trái tim con người.',
        question:
          '1) Đọc hiểu (3,0 điểm): Xác định ngôi kể, tình huống truyện, chỉ ra chi tiết thể hiện sự đối lập giữa cách ứng xử lập trình của robot Biết Điều và cảm xúc thật của con người; rút ra thông điệp cốt lõi.\n2) Viết đoạn văn (2,0 điểm): Viết đoạn văn phân tích ý nghĩa hình tượng nhân vật robot "Biết Điều" hoặc thông điệp nhân văn mà tác giả gửi gắm.',
        solution: [
          '**Định hướng Đọc hiểu:** Làm rõ tình huống độc đáo (một cỗ máy mang tên "Biết Điều" nhưng thiếu mất phần hồn của cảm xúc). Nhấn mạnh giá trị không thể thay thế của con người trong thời đại AI: biết yêu thương, xót xa, tha thứ và đồng cảm chân thành.',
          '**Định hướng Viết đoạn:** Phân tích cái tên đầy hàm ý "Biết Điều" (ẩn dụ cho lối sống khuôn mẫu, làm vừa lòng theo lập trình) để tôn vinh vẻ đẹp của cảm xúc tự nhiên, sống thật với trái tim.',
        ],
      },
      {
        partTitle: 'Phần 2 · Đọc hiểu nghị luận & Bài văn NLXH (5,0 điểm)',
        score: '5,0 điểm',
        question:
          'Từ ngữ liệu nghị luận về vai trò của cảm xúc trong văn chương và đời sống (Tạ Duy Anh), viết bài văn nghị luận xã hội (khoảng 500 chữ) bàn về thông điệp: "Thấu hiểu cảm xúc để sống yêu thương" đối với thế hệ trẻ hiện nay.',
        solution: [
          '**Mở bài:** Dẫn dắt từ thực tế đời sống số vội vã dễ khiến con người trở nên khô cứng, vô cảm → nêu vấn đề "Thấu hiểu cảm xúc để sống yêu thương".',
          '**Thân bài:**\n1. *Giải thích:* Thấu hiểu cảm xúc là khả năng nhận diện, gọi tên, tôn trọng cảm xúc của chính mình và đặt mình vào vị trí người khác để sẻ chia.\n2. *Bàn luận ý nghĩa:* Giúp hóa giải xung đột gia đình/bạn bè; chữa lành tổn thương tinh thần; tạo nên sợi dây gắn kết bền chặt mà công nghệ hay trí tuệ nhân tạo không bao giờ thay thế được.\n3. *Phản đề:* Phê phán sự thờ ơ, vô cảm, hoặc bộc lộ cảm xúc tiêu cực thiếu kiểm soát trên mạng xã hội.\n4. *Bài học & Hành động:* Tập lắng nghe không phán xét, nói lời cảm ơn/xin lỗi chân thành mỗi ngày.',
        ],
      },
    ],
  },
  {
    id: 'exam-van-2025',
    subject: 'van',
    year: '2025–2026',
    examDate: 'Tháng 06/2025',
    region: 'Hà Nội',
    title: 'Tổng hợp đề chính thức Ngữ Văn Hà Nội & TP.HCM (2025–2026)',
    duration: '120 phút',
    badge: 'Đề chính thức · Năm đầu GDPT 2018',
    overview:
      'Cả Hà Nội (07/06/2025) và TP.HCM (06/06/2025) đều chọn ngữ liệu thơ ngoài SGK mang chủ đề tình cảm gia đình ấm áp: bài thơ "Hạnh phúc" (Giang Nam) tại Hà Nội và "Con nằm" (Tế Hanh) tại TP.HCM.',
    sections: [
      {
        partTitle: 'Đề Hà Nội (07/06/2025) · Bài thơ "Hạnh phúc" (Giang Nam)',
        score: '10,0 điểm',
        question:
          '• **Đọc hiểu (4,0 điểm):** Khai thác thể thơ, hình ảnh người cha, biện pháp tu từ và quan niệm về niềm hạnh phúc giản dị trong bài thơ "Hạnh phúc" của Giang Nam.\n• **Viết (6,0 điểm):** Phân tích đoạn thơ giàu cảm xúc về tình cha con và viết bài văn nghị luận xã hội chia sẻ suy nghĩ về cách tìm thấy hạnh phúc trong những điều bình dị của đời sống.',
        solution: [
          '**Trọng tâm NLVH:** Khai thác giọng thơ thủ thỉ, chân thành; hình ảnh người cha tảo tần, dành trọn niềm tin yêu cho con như định nghĩa đẹp nhất về hạnh phúc.',
          '**Trọng tâm NLXH:** Hạnh phúc không phải đích đến xa vời hay vật chất hào nhoáng, mà nằm ở thái độ biết ơn, trân trọng bữa cơm gia đình, sức khỏe của người thân và sự cố gắng từng ngày của bản thân.',
        ],
      },
      {
        partTitle: 'Đề TP.HCM (Tháng 06/2025) · Chủ đề "Trên hành trình trưởng thành" — "Con nằm" (Tế Hanh)',
        score: '10,0 điểm',
        question:
          '• **Phần 1 (5,0 điểm):** Đọc hiểu và viết đoạn văn cảm nhận bài thơ "Con nằm" (Tế Hanh) — bức tranh gia đình ấm áp với vòng tay chở che của cha mẹ.\n• **Phần 2 (5,0 điểm):** Viết bài văn nghị luận xã hội về vai trò của tình yêu thương và sự nâng đỡ từ gia đình, cộng đồng trên hành trình trưởng thành của mỗi người.',
        solution: [
          '**Trọng tâm:** Kết nối chặt giữa "điểm tựa yêu thương" (gia đình nâng đỡ) và "nội lực tự lập" (bản thân người trẻ phải biết trân trọng, không ỷ lại, chủ động bước đi trên hành trình trưởng thành).',
        ],
      },
    ],
  },
  {
    id: 'exam-anh-hn-2025',
    subject: 'anh',
    year: '2025–2026',
    examDate: 'Tháng 06/2025',
    region: 'Hà Nội',
    title: 'Đề luyện chuẩn cấu trúc chính thức Tiếng Anh Hà Nội (2025–2026)',
    duration: '60 phút',
    badge: '40 câu trắc nghiệm · GDPT 2018',
    overview:
      'Mô phỏng sát 100% ma trận đề thi chính thức 40 câu của Hà Nội (GDPT 2018) với đầy đủ các dạng bài mới: Biển báo (Signs), Điền thông báo (Announcement), Sắp xếp đoạn văn (Ordering) và Đọc hiểu.',
    sections: [
      {
        partTitle: 'Phần 1 · Ngữ âm, Trọng âm & Ngữ pháp cốt lõi (Câu 1–6)',
        score: '1,5 điểm',
        question:
          '1) Chọn từ có phần gạch chân phát âm khác: A. stopp**ed**   B. watch**ed**   C. want**ed**   D. cook**ed**\n2) Chọn từ có trọng âm khác: A. heritage   B. tradition   C. artisan   D. handicraft\n3) My grandfather ___ this pottery workshop since he was twenty years old.\n   A. runs   B. ran   C. has run   D. is running\n4) The ___ you practice speaking English, the ___ confident you will become.\n   A. more / more   B. most / most   C. much / more   D. more / much',
        solution: [
          '**1) C (`wanted`):** đọc `/ɪd/`; các từ còn lại đọc `/t/`.',
          '**2) B (`tradition`):** nhấn âm 2 (trước hậu tố `-tion`); ba từ còn lại nhấn âm 1.',
          '**3) C (`has run`):** có dấu hiệu *since + mệnh đề QKĐ* → chia Hiện tại hoàn thành.',
          '**4) A (`more / more`):** cấu trúc so sánh kép *The + so sánh hơn..., the + so sánh hơn...*.',
        ],
        finalAnswer: '1) C | 2) B | 3) C | 4) A',
      },
      {
        partTitle: 'Phần 2 · Dạng bài mới GDPT 2018: Biển báo (Sign) & Sắp xếp đoạn văn',
        score: '2,0 điểm',
        excerpt:
          '[NOTICE AT MUSEUM]\n"Flash photography is strictly prohibited inside the exhibition hall to protect ancient paintings."',
        question:
          '5) What does the notice say?\n   A. Visitors can take photos with flash in the exhibition hall.\n   B. Visitors are not allowed to use flash when taking photos inside.\n   C. Ancient paintings are on sale in the exhibition hall.\n   D. Visitors must leave their cameras at home.\n6) Put the sentences (a–c) in the correct order:\n   "Protecting local heritage is a meaningful task for students. ___"\n   a. Second, schools can organize field trips to historical sites so students learn directly.\n   b. First, young people can create short videos to introduce traditional crafts online.\n   c. Through these practical actions, cultural values will be preserved for future generations.',
        solution: [
          '**5) Chọn B:** *strictly prohibited* = bị nghiêm cấm hoàn toàn → *not allowed to use flash*.',
          '**6) Thứ tự đúng: b – a – c.** (`First...` → `Second...` → `Through these practical actions...`).',
        ],
        finalAnswer: '5) B | 6) b – a – c',
      },
      {
        partTitle: 'Phần 3 · Viết lại câu đồng nghĩa (Sentence Transformation)',
        score: '1,5 điểm',
        question:
          '7) "Do you enjoy reading books about Vietnamese history?" my teacher asked me.\n   → My teacher asked me _________________________________________.\n8) Although the weather was rainy, the students still joined the clean-up day.\n   → Despite ____________________________________________________.',
        solution: [
          '**7)** *My teacher asked me if / whether I enjoyed reading books about Vietnamese history.*',
          '**8)** *Despite the rainy weather, the students still joined the clean-up day.*',
        ],
        finalAnswer: '7) ...if/whether I enjoyed... | 8) Despite the rainy weather...',
      },
    ],
  },
  {
    id: 'exam-anh-hcm-2025',
    subject: 'anh',
    year: '2025–2026',
    examDate: 'Tháng 06/2025',
    region: 'TP.HCM',
    title: 'Đề luyện chuẩn cấu trúc chính thức Tiếng Anh TP.HCM (2025–2026)',
    duration: '90 phút',
    badge: 'Đặc trưng TP.HCM · Word Form & Tra từ điển',
    overview:
      'Bám sát cấu trúc 40 câu (90 phút) của Sở GD&ĐT TP.HCM theo GDPT 2018, nổi bật với dạng tự điền Word Form, đọc mục từ điển (Dictionary Entry) và viết lại câu tự luận.',
    sections: [
      {
        partTitle: 'Phần 1 · Word Forms (Tự điền dạng đúng của từ)',
        score: '1,5 điểm',
        question:
          '1) Solar energy is a clean and ___ source of power for modern cities. (RENEW)\n2) The festival attracted thousands of ___ from all over the country. (PARTICIPATE)\n3) Students should learn how to manage their study time ___ before exams. (EFFECT)',
        solution: [
          '**1) `renewable`:** trước danh từ `source` và song song với tính từ `clean` cần tính từ → *renewable* (có thể tái tạo).',
          '**2) `participants`:** sau `thousands of` cần danh từ chỉ người số nhiều → *participants* (người tham gia).',
          '**3) `effectively`:** bổ nghĩa cho động từ `manage` cần trạng từ → *effectively* (một cách hiệu quả).',
        ],
        finalAnswer: '1) renewable | 2) participants | 3) effectively',
      },
      {
        partTitle: 'Phần 2 · Dạng bài đặc trưng TP.HCM: Đọc mục từ điển (Dictionary Entry)',
        score: '1,0 điểm',
        excerpt:
          'effort /ˈef.ət/ (noun)\n• make an effort (to do sth): try hard to achieve something\n• put effort into sth: spend time and energy doing something\n• without effort: easily',
        question:
          'Dùng thông tin từ mục từ điển trên, điền đúng **2–3 từ** vào chỗ trống:\n4) If you want to pass the entrance exam, you need to ___ your daily revision.\n5) She spoke English so naturally that she communicated with foreign tourists ___.',
        solution: [
          '**4) `put effort into`:** khớp với cấu trúc *put effort into sth* (dành thời gian và công sức vào việc ôn tập hàng ngày).',
          '**5) `without effort`:** khớp với nghĩa *easily* (giao tiếp một cách dễ dàng, tự nhiên).',
        ],
        finalAnswer: '4) put effort into | 5) without effort',
      },
    ],
  },
];
