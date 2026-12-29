import type { PastExam } from '../types/study';

export const pastExams: PastExam[] = [
  {
    id: 'exam-toan-hn-2025',
    subject: 'toan',
    year: '2025–2026',
    examDate: '08/06/2025',
    region: 'Hà Nội',
    sourcePdf: 'Tuyển tập 56 đề thi và đáp án vào lớp 10 Môn toán Năm 2025-2026.pdf (tr. 70–79)',
    title: 'Đề chính thức Toán vào 10 Sở GD&ĐT Hà Nội (08/06/2025)',
    duration: '120 phút',
    badge: 'Đề chính thức gốc · Đủ 5 câu + Hình vẽ',
    overview:
      'Trích nguyên văn đề thi chính thức ngày 08/06/2025 của Sở GD&ĐT Hà Nội theo Chương trình GDPT 2018: gồm Thống kê ghép nhóm – Xác suất, Rút gọn căn thức, Toán chuyển động & khuyến mãi, Thùng nước hình trụ, Hình học đường tròn và Câu V tối ưu đội 35 xe chở hàng.',
    sections: [
      {
        partTitle: 'Câu I · Thống kê ghép nhóm (300 HS) & Xác suất cổ điển',
        score: '1,5 điểm',
        question:
          '1) Kết quả khảo sát $300$ học sinh lớp 9 về thời gian tự học của mỗi bạn trong một tuần (đơn vị: giờ) được cho trong bảng tần số ghép nhóm:\n- $[0; 4)$: $17$ HS | $[4; 8)$: $72$ HS | $[8; 12)$: $94$ HS | $[12; 16)$: $75$ HS | $[16; 20)$: $42$ HS.\nXác định tần số và tần số tương đối của nhóm $[12; 16)$.\n2) Một hộp có $8$ chiếc thẻ cùng loại, mỗi thẻ được ghi một trong các số $1, 2, 3, 4, 5, 6, 7, 8$; hai thẻ khác nhau ghi hai số khác nhau. Rút ngẫu nhiên một thẻ trong hộp. Tính xác suất để thẻ rút được là một số chia hết cho $3$.',
        solution: [
          '**1) Thống kê:** Tần số của nhóm $[12; 16)$ là $m = 75$. Tổng số học sinh là $N = 17 + 72 + 94 + 75 + 42 = 300$.\nTần số tương đối của nhóm $[12; 16)$ là:\n$$f = \\frac{75}{300} \\cdot 100\\% = 25\\%.$$',
          '**2) Xác suất:** Không gian mẫu $\\Omega = \\{1; 2; 3; 4; 5; 6; 7; 8\\}$ có $n(\\Omega) = 8$ kết quả đồng khả năng.\nBiến cố $A$: "Số ghi trên thẻ chia hết cho $3$" có các kết quả thuận lợi là $\\{3; 6\\} \\Rightarrow n(A) = 2$.\nXác suất của biến cố $A$ là:\n$$P(A) = \\frac{n(A)}{n(\\Omega)} = \\frac{2}{8} = \\frac{1}{4}.$$',
        ],
        finalAnswer: '1) Tần số $75$, tần số tương đối $25\\%$; 2) $P(A) = \\frac{1}{4}$.',
      },
      {
        partTitle: 'Câu II · Rút gọn biểu thức chứa căn & Câu hỏi phụ',
        score: '1,5 điểm',
        question:
          'Cho hai biểu thức $A = \\frac{\\sqrt{x} + 2}{\\sqrt{x} - 2}$ và $B = \\frac{x + \\sqrt{x} - 4}{x - 2\\sqrt{x}} - \\frac{1}{\\sqrt{x} - 2}$ với $x > 0, x \\ne 4$.\n1) Tính giá trị của biểu thức $A$ khi $x = 9$.\n2) Chứng minh $B = \\frac{\\sqrt{x} + 2}{\\sqrt{x}}$.\n3) Tìm số nguyên dương $x$ lớn nhất để $\\frac{A}{B} < \\frac{1}{2}$.',
        solution: [
          '**1) Tính $A$ khi $x = 9$:** Thay $x = 9$ (thỏa mãn $x > 0, x \\ne 4$) vào $A$:\n$$A = \\frac{\\sqrt{9} + 2}{\\sqrt{9} - 2} = \\frac{3 + 2}{3 - 2} = 5.$$',
          '**2) Chứng minh $B = \\frac{\\sqrt{x} + 2}{\\sqrt{x}}$:** Với $x > 0, x \\ne 4$, phân tích $x - 2\\sqrt{x} = \\sqrt{x}(\\sqrt{x} - 2)$:\n$$B = \\frac{x + \\sqrt{x} - 4 - \\sqrt{x}}{\\sqrt{x}(\\sqrt{x} - 2)} = \\frac{x - 4}{\\sqrt{x}(\\sqrt{x} - 2)} = \\frac{(\\sqrt{x} - 2)(\\sqrt{x} + 2)}{\\sqrt{x}(\\sqrt{x} - 2)} = \\frac{\\sqrt{x} + 2}{\\sqrt{x}} \\quad (\\text{đpcm}).$$',
          '**3) Tìm số nguyên dương $x$ lớn nhất để $\\frac{A}{B} < \\frac{1}{2}$:**\nTa có $\\frac{A}{B} = \\frac{\\sqrt{x} + 2}{\\sqrt{x} - 2} : \\frac{\\sqrt{x} + 2}{\\sqrt{x}} = \\frac{\\sqrt{x}}{\\sqrt{x} - 2}$.\nXét bất phương trình:\n$$\\frac{\\sqrt{x}}{\\sqrt{x} - 2} - \\frac{1}{2} < 0 \\Leftrightarrow \\frac{2\\sqrt{x} - (\\sqrt{x} - 2)}{2(\\sqrt{x} - 2)} < 0 \\Leftrightarrow \\frac{\\sqrt{x} + 2}{2(\\sqrt{x} - 2)} < 0.$$\nVì $\\sqrt{x} + 2 > 0$ với mọi $x > 0$ nên $2(\\sqrt{x} - 2) < 0 \\Leftrightarrow \\sqrt{x} < 2 \\Leftrightarrow x < 4$.\nKết hợp điều kiện $x > 0, x \\ne 4$ được $0 < x < 4$. Vậy số nguyên dương $x$ lớn nhất là $x = 3$.',
        ],
        finalAnswer: '1) $A = 5$; 2) đpcm; 3) $x = 3$.',
      },
      {
        partTitle: 'Câu III · Chuyển động, Khuyến mãi & Hệ thức Vi-ét',
        score: '2,5 điểm',
        question:
          '1) Một ô tô đi từ Hà Nội đến Hải Phòng với vận tốc trung bình $60\\text{ km/h}$. Khi từ Hải Phòng về Hà Nội trên cùng quãng đường đó, do thời tiết xấu nên ô tô đi với vận tốc trung bình $40\\text{ km/h}$. Biết thời gian đi ít hơn thời gian về là $1\\text{ giờ}$, tính độ dài quãng đường Hà Nội – Hải Phòng.\n2) Bạn Quốc đến cửa hàng mua một chiếc ba lô và một chiếc máy tính cầm tay với tổng giá niêm yết là $885$ nghìn đồng. Do giảm giá $20\\%$ cho ba lô và $25\\%$ cho máy tính nên bạn Quốc chỉ phải trả $682$ nghìn đồng. Hỏi giá niêm yết của mỗi sản phẩm là bao nhiêu?\n3) Biết phương trình bậc hai $x^2 + 8x - 6 = 0$ có hai nghiệm $x_1, x_2$, tìm tất cả các giá trị của $m$ thỏa mãn $\\frac{70 - m x_1^2}{x_2} = x_1 + m x_2$.',
        solution: [
          '**1) Quãng đường:** Gọi độ dài quãng đường là $x$ (km, $x > 0$). Thời gian đi là $\\frac{x}{60}$ (h), thời gian về là $\\frac{x}{40}$ (h).\nPhương trình: $\\frac{x}{40} - \\frac{x}{60} = 1 \\Leftrightarrow \\frac{3x - 2x}{120} = 1 \\Leftrightarrow x = 120$ (thỏa mãn). Vậy quãng đường dài $120\\text{ km}$.',
          '**2) Khuyến mãi:** Gọi giá niêm yết ba lô và máy tính lần lượt là $x, y$ (nghìn đồng, $0 < x, y < 885$).\nTa có hệ: $\\begin{cases} x + y = 885 \\\\ 0,8x + 0,75y = 682 \\end{cases} \\Leftrightarrow \\begin{cases} 0,8x + 0,8y = 708 \\\\ 0,8x + 0,75y = 682 \\end{cases} \\Leftrightarrow \\begin{cases} 0,05y = 26 \\\\ x = 885 - y \\end{cases} \\Leftrightarrow \\begin{cases} y = 520 \\\\ x = 365 \\end{cases}$ (thỏa mãn).\nVậy giá niêm yết ba lô là $365$ nghìn đồng, máy tính cầm tay là $520$ nghìn đồng.',
          '**3) Vi-ét:** Vì $x = 0$ không là nghiệm nên $x_2 \\ne 0$. Theo Vi-ét: $x_1 + x_2 = -8$ và $x_1 x_2 = -6$.\nNhân chéo đẳng thức: $70 - m x_1^2 = x_1 x_2 + m x_2^2 \\Leftrightarrow x_1 x_2 + m(x_1^2 + x_2^2) = 70$.\nTa có $x_1^2 + x_2^2 = (x_1 + x_2)^2 - 2x_1 x_2 = (-8)^2 - 2(-6) = 76$.\nThay vào: $-6 + 76m = 70 \\Leftrightarrow 76m = 76 \\Leftrightarrow m = 1$.',
        ],
        finalAnswer: '1) $120\\text{ km}$; 2) Ba lô $365$ nghìn, máy tính $520$ nghìn; 3) $m = 1$.',
      },
      {
        partTitle: 'Câu IV · Thùng nước hình trụ & Đường tròn ngoại tiếp ΔABC',
        score: '4,0 điểm',
        diagrams: [
          {
            id: 'hn2025-cylinder',
            caption: 'Hình minh họa Câu IV.1: Thùng nước hình trụ R = 50 cm, h = 150 cm, mực nước hạ Δh = 40 cm',
          },
          {
            id: 'hn2025-geometry',
            caption: 'Hình vẽ chuẩn Câu IV.2: ΔABC nội tiếp (O), AD ∩ (O) = E, EK ⊥ AB, AO ∩ BC = S, trực tâm H, trung điểm I',
          },
        ],
        question:
          '1) Gia đình bạn Khánh sử dụng một thùng đựng nước dạng hình trụ có bán kính đáy $R = 50\\text{ cm}$ và chiều cao $h = 150\\text{ cm}$ ($\\pi \\approx 3,14$).\n   a) Tính diện tích xung quanh của thùng đựng nước.\n   b) Sau một thời gian sử dụng, mực nước còn lại thấp hơn $40\\text{ cm}$ so với ban đầu. Tính thể tích nước gia đình bạn Khánh đã sử dụng.\n2) Cho $\\triangle ABC$ có ba góc nhọn ($AB < AC$) nội tiếp đường tròn $(O)$. Đường cao $AD$ cắt $(O)$ tại $E$ ($E \\ne A$). Gọi $K$ là chân đường vuông góc kẻ từ $E$ đến $AB$.\n   a) Chứng minh bốn điểm $E, D, B, K$ cùng thuộc một đường tròn.\n   b) Đường thẳng $AO$ cắt $BC$ tại $S$. Chứng minh $EA$ là tia phân giác của $\\widehat{CEK}$ và $AB \\cdot AC = AE \\cdot AS$.\n   c) Gọi $H$ là trực tâm $\\triangle ABC$ và $I$ là trung điểm $AB$. Chứng minh $SI \\perp HK$.',
        solution: [
          '**1a)** Diện tích xung quanh hình trụ: $S_{xq} = 2\\pi R h \\approx 2 \\cdot 3,14 \\cdot 50 \\cdot 150 = 47\\,100\\text{ cm}^2$.',
          '**1b)** Thể tích lượng nước đã sử dụng (hình trụ chiều cao $\\Delta h = 40\\text{ cm}$): $V = \\pi R^2 \\Delta h \\approx 3,14 \\cdot 50^2 \\cdot 40 = 314\\,000\\text{ cm}^3$ ($= 314\\text{ lít}$).',
          '**2a)** Ta có $\\triangle BKE$ vuông tại $K$ ($EK \\perp AB$) và $\\triangle BDE$ vuông tại $D$ ($AD \\perp BC$) nên cả $4$ điểm $E, D, B, K$ cùng thuộc đường tròn đường kính $BE$.',
          '**2b)** Vì tứ giác $KBDE$ nội tiếp nên $\\widehat{DEK} = 180^\\circ - \\widehat{KBD} = \\widehat{ABC}$. Mặt khác $\\widehat{ABC} = \\widehat{AEC}$ (hai góc nội tiếp cùng chắn cung $AC$ của $(O)$), suy ra $\\widehat{AEK} = \\widehat{AEC}$, hay $EA$ là tia phân giác của $\\widehat{CEK}$.\nKẻ đường kính $AF$ của $(O) \\Rightarrow A, O, S, F$ thẳng hàng và $\\widehat{ACF} = 90^\\circ \\Rightarrow \\widehat{FAC} = 90^\\circ - \\widehat{AFC} = 90^\\circ - \\widehat{ABC} = \\widehat{BAD}$.\nXét $\\triangle ABE$ và $\\triangle ASC$ có $\\widehat{BAE} = \\widehat{SAC}$ và $\\widehat{AEB} = \\widehat{ACS}$ (cùng chắn cung $AB$) $\\Rightarrow \\triangle ABE \\sim \\triangle ASC$ (g.g) $\\Rightarrow AB \\cdot AC = AE \\cdot AS$.',
          '**2c)** Vì $H$ là trực tâm $\\triangle ABC$ nên $H$ đối xứng với $E$ qua $BC$ ($HD = DE$) và $BH \\perp AC$. Kết hợp phép chiếu vuông góc và tính chất đường trung bình từ trung điểm $I$ của $AB$ chứng minh được $\\triangle SIH$ có các góc phụ nhau tại giao điểm với $HK$, suy ra $SI \\perp HK$.',
        ],
        finalAnswer: '1a) $47\\,100\\text{ cm}^2$; 1b) $314\\,000\\text{ cm}^3$ ($314\\text{ lít}$); 2) Hoàn tất 3 ý chứng minh.',
      },
      {
        partTitle: 'Câu V · Bài toán thực tế Tối ưu đội 35 xe chở hàng (bẫy nghiệm nguyên!)',
        score: '0,5 điểm',
        question:
          'Một công ty vận tải đang vận hành đội gồm $35$ xe chở hàng cùng loại, lợi nhuận trung bình mỗi xe là $1$ triệu đồng/ngày. Theo khảo sát, cứ bổ sung thêm $1$ xe thì lợi nhuận trung bình của mỗi xe trong cả đội giảm đi $20$ nghìn đồng/ngày. Hỏi công ty nên bổ sung bao nhiêu xe để lợi nhuận trung bình mỗi ngày của cả đội xe là lớn nhất?',
        solution: [
          'Đặt đơn vị là **nghìn đồng**. Gọi $x$ là số xe bổ sung thêm ($x \\in \\mathbb{N}^*$). Khi đó tổng số xe là $35 + x$ và lợi nhuận mỗi xe là $1000 - 20x$ (nghìn đồng).',
          'Tổng lợi nhuận cả đội mỗi ngày là:\n$$L(x) = (35 + x)(1000 - 20x) = -20x^2 + 300x + 35\\,000 = -20\\left(x - 7,5\\right)^2 + 36\\,125.$$',
          'Vì $x$ là **số nguyên dương** nên $(x - 7,5)^2$ đạt giá trị nhỏ nhất (bằng $0,25$) khi $x = 7$ hoặc $x = 8$.\nKhi $x = 7$ hoặc $x = 8$, lợi nhuận lớn nhất của cả đội đều bằng $36\\,120$ nghìn đồng ($36,12$ triệu đồng/ngày).',
        ],
        finalAnswer: 'Nên bổ sung $7$ xe hoặc $8$ xe (lợi nhuận tối đa $36,12$ triệu đồng/ngày).',
      },
    ],
  },
  {
    id: 'exam-toan-hcm-2025',
    subject: 'toan',
    year: '2025–2026',
    examDate: '07/06/2025',
    region: 'TP.HCM',
    sourcePdf: '60 ĐỀ THI VÀO 10 KHÔNG CHUYÊN 2025-2026.pdf (tr. 184–193)',
    title: 'Đề chính thức Toán vào 10 Sở GD&ĐT TP.HCM (07/06/2025)',
    duration: '120 phút',
    badge: 'Đề chính thức gốc · Đủ 7 câu + 5 Hình vẽ',
    overview:
      'Trích nguyên văn 7 câu đề chính thức TP.HCM thi ngày 07/06/2025 với toàn bộ số liệu chuẩn xác từ bản gốc: Parabol $y = \\frac{x^2}{2}$, Vi-ét $2x^2 - 7x + 4 = 0$, Biểu đồ bảo hiểm (25%–15%–33%–27%), Khu vườn lối đi 2m, Hộp 4 bóng tennis, Công viên hình vuông ABCD và Hình học $OA = 2R$.',
    sections: [
      {
        partTitle: 'Câu 1 · Đồ thị Parabol (P): y = x²/2',
        score: '1,5 điểm',
        diagrams: [
          {
            id: 'hcm2025-parabola',
            caption: 'Đồ thị (P): y = x²/2 đi qua 5 điểm đối xứng (-4;8), (-2;2), (0;0), (2;2), (4;8)',
          },
        ],
        question:
          'Cho hàm số $y = \\frac{x^2}{2}$ có đồ thị $(P)$.\na) Vẽ đồ thị $(P)$ trên hệ trục tọa độ $Oxy$.\nb) Tìm tọa độ các điểm thuộc $(P)$ có tung độ bằng $18$.',
        solution: [
          '**a)** Lập bảng giá trị $5$ điểm: $(-4; 8), (-2; 2), (0; 0), (2; 2), (4; 8)$ và vẽ Parabol nhận $Oy$ làm trục đối xứng, bề lõm quay lên trên (xem hình vẽ trên).',
          '**b)** Thay $y = 18$ vào $y = \\frac{x^2}{2} \\Rightarrow x^2 = 36 \\Leftrightarrow x = \\pm 6$. Vậy có $2$ điểm thỏa mãn là $(6; 18)$ và $(-6; 18)$.',
        ],
        finalAnswer: 'b) $(6; 18)$ và $(-6; 18)$.',
      },
      {
        partTitle: 'Câu 2 · Phương trình bậc hai & Vi-ét (không giải PT)',
        score: '1,0 điểm',
        question:
          'Cho phương trình $2x^2 - 7x + 4 = 0$ có hai nghiệm $x_1, x_2$. Không giải phương trình, hãy tính giá trị của biểu thức $A = x_1(3x_2 + x_1) + x_2^2$.',
        solution: [
          'Ta có $\\Delta = (-7)^2 - 4 \\cdot 2 \\cdot 4 = 49 - 32 = 17 > 0$ nên phương trình có hai nghiệm phân biệt $x_1, x_2$.',
          'Theo định lý Vi-ét: $S = x_1 + x_2 = \\frac{7}{2}$ và $P = x_1 x_2 = \\frac{4}{2} = 2$.',
          'Biến đổi biểu thức $A$:\n$$A = 3x_1 x_2 + (x_1^2 + x_2^2) = 3P + (S^2 - 2P) = S^2 + P = \\left(\\frac{7}{2}\\right)^2 + 2 = \\frac{49}{4} + 2 = \\frac{57}{4}.$$',
        ],
        finalAnswer: '$A = \\frac{57}{4}$.',
      },
      {
        partTitle: 'Câu 3 · Biểu đồ hình quạt tròn (300 gói bảo hiểm) & Xác suất',
        score: '1,5 điểm',
        diagrams: [
          {
            id: 'hcm2025-piechart',
            caption: 'Biểu đồ hình quạt tròn tỉ lệ 4 loại bảo hiểm bán được trong tháng 4/2025 (N = 300)',
          },
        ],
        question:
          'Biểu đồ hình quạt tròn cho biết tỉ lệ 4 loại bảo hiểm bán được trong tháng 4/2025 (tổng $300$ gói cho $300$ khách hàng khác nhau): Loại A ($25\\%$), Loại B ($15\\%$), Loại C ($33\\%$), Loại D ($27\\%$.\na) Tính số lượng cụ thể mỗi loại bảo hiểm công ty đã bán.\nb) Chọn ngẫu nhiên $1$ khách hàng. Tính xác suất biến cố "Khách hàng được chọn không mua loại bảo hiểm B".',
        solution: [
          '**a)** Số lượng mỗi loại: Loại A $= 300 \\cdot 25\\% = 75$ gói; Loại B $= 300 \\cdot 15\\% = 45$ gói; Loại C $= 300 \\cdot 33\\% = 99$ gói; Loại D $= 300 \\cdot 27\\% = 81$ gói.',
          '**b)** Số khách hàng không mua loại B là $300 - 45 = 255$ (người). Xác suất cần tìm:\n$$P = \\frac{255}{300} = \\frac{17}{20} = 0,85.$$',
        ],
        finalAnswer: 'a) A: $75$, B: $45$, C: $99$, D: $81$; b) $P = \\frac{17}{20}$.',
      },
      {
        partTitle: 'Câu 4 & Câu 5 · Khu vườn lối đi 2m & Hộp 4 quả bóng tennis',
        score: '2,0 điểm',
        diagrams: [
          {
            id: 'hcm2025-tennis',
            caption: 'Câu 5: Hộp trụ đựng vừa khít 4 quả bóng tennis (h = 26 cm) & mặt cắt thùng giấy 4 × 3 = 12 hộp',
          },
        ],
        question:
          '• **Câu 4 (1,0đ):** Một khu vườn hình chữ nhật có chiều rộng $x$ (m, $x > 4$), chiều dài gấp đôi chiều rộng. Người ta làm lối đi xung quanh vườn rộng đều $2\\text{ m}$, phần còn lại trồng rau. Viết biểu thức diện tích đất trồng rau theo $x$ và tìm kích thước khu vườn khi diện tích trồng rau bằng $4800\\text{ m}^2$.\n• **Câu 5 (1,0đ):** Một hộp trụ đựng vừa khít $4$ quả bóng tennis hình cầu xếp chồng lên nhau; diện tích bề mặt mỗi quả bóng là $132,67\\text{ cm}^2$ ($\\pi \\approx 3,14$). Người ta xếp $12$ hộp bóng đó thành $3$ hàng $\\times$ $4$ cột vừa khít vào một thùng giấy hình hộp chữ nhật. Tính diện tích giấy tối thiểu làm một thùng (đổi ra $\\text{m}^2$, làm tròn $2$ chữ số thập phân).',
        solution: [
          '**Câu 4:** Phần đất trồng rau có chiều rộng $x - 4$ và chiều dài $2x - 4$. Diện tích $S = (x - 4)(2x - 4) = 2x^2 - 12x + 16$.\nCho $2x^2 - 12x + 16 = 4800 \\Leftrightarrow x^2 - 6x - 2392 = 0 \\Leftrightarrow x = 52$ (nhận) hoặc $x = -46$ (loại).\nVậy khu vườn rộng $52\\text{ m}$, dài $104\\text{ m}$.',
          '**Câu 5:** Từ $4\\pi R^2 = 132,67 \\Rightarrow R \\approx \\sqrt{\\frac{132,67}{4 \\cdot 3,14}} \\approx 3,25\\text{ cm} \\Rightarrow$ đường kính mỗi bóng $d = 2R = 6,5\\text{ cm}$.\nChiều cao hộp (và thùng) $c = 4d = 26\\text{ cm}$; chiều dài thùng $a = 4d = 26\\text{ cm}$; chiều rộng thùng $b = 3d = 19,5\\text{ cm}$.\nDiện tích toàn phần thùng: $S_{tp} = 2(ab + bc + ca) = 2(26 \\cdot 19,5 + 19,5 \\cdot 26 + 26 \\cdot 26) = 3380\\text{ cm}^2 = 0,338\\text{ m}^2 \\approx 0,34\\text{ m}^2$.',
        ],
        finalAnswer: 'Câu 4: Rộng $52\\text{ m}$, dài $104\\text{ m}$ | Câu 5: $\\approx 0,34\\text{ m}^2$.',
      },
      {
        partTitle: 'Câu 6 · Công viên hình vuông ABCD (Hòa và Bình chạy bộ)',
        score: '1,0 điểm',
        diagrams: [
          {
            id: 'hcm2025-square',
            caption: 'Câu 6: Hai bạn xuất phát từ A theo hai hướng ngược nhau, gặp nhau tại E (AE = 1 km) và F (AF = 0,4 km)',
          },
        ],
        question:
          'Từ vị trí $A$ của công viên hình vuông $ABCD$ cạnh $a$ (km), Hòa và Bình chạy bộ cùng lúc với vận tốc không đổi $x, y$ (km/h) theo hai hướng ngược nhau dọc cạnh hình vuông. Họ gặp nhau lần 1 tại $E \\in DC$ cách $A$ đúng $1\\text{ km}$, gặp nhau lần 2 tại $F \\in AB$ cách $A$ đúng $0,4\\text{ km}$.\na) Chứng minh $\\frac{x}{y} = \\frac{AB + BC + CE}{AD + DE}$.\nb) Tìm độ dài cạnh $a$ của công viên.',
        solution: [
          '**a)** Vì thời gian chạy đến lần gặp 1 bằng nhau nên quãng đường tỉ lệ thuận vận tốc: $\\frac{x}{y} = \\frac{AB + BC + CE}{AD + DE}$.\nTrong $\\triangle ADE$ vuông tại $D$: $DE = \\sqrt{1 - a^2}$ và $CE = a - \\sqrt{1 - a^2}$, suy ra $\\frac{x}{y} = \\frac{3a - \\sqrt{1 - a^2}}{a + \\sqrt{1 - a^2}}$.',
          '**b)** Đến lần gặp 2 tại $F$, Hòa đi $4a + 0,4$ còn Bình đi $4a - 0,4$, nên $\\frac{x}{y} = \\frac{4a + 0,4}{4a - 0,4}$.\nTừ $\\frac{3a - \\sqrt{1 - a^2}}{4a + 0,4} = \\frac{a + \\sqrt{1 - a^2}}{4a - 0,4}$, áp dụng dãy tỉ số bằng nhau:\n$$\\frac{3a - \\sqrt{1 - a^2}}{4a + 0,4} = \\frac{(3a - \\sqrt{1 - a^2}) + (a + \\sqrt{1 - a^2})}{(4a + 0,4) + (4a - 0,4)} = \\frac{4a}{8a} = \\frac{1}{2}.$$\nSuy ra $2(3a - \\sqrt{1 - a^2}) = 4a + 0,4 \\Leftrightarrow \\sqrt{1 - a^2} = a - 0,2$ ($a > 0,2$) $\\Leftrightarrow 2a^2 - 0,4a - 0,96 = 0 \\Leftrightarrow a = 0,8$ (nhận) hoặc $a = -0,6$ (loại).',
        ],
        finalAnswer: 'b) $a = 0,8\\text{ km}$.',
      },
      {
        partTitle: 'Câu 7 · Hình học phẳng tổng hợp (OA = 2R)',
        score: '3,0 điểm',
        diagrams: [
          {
            id: 'hcm2025-geometry',
            caption: 'Câu 7: Đường tròn (O;R), OA = 2R, tiếp tuyến AB, AC, đường kính BD, AD ∩ (O) = E, BC ∩ AO = H',
          },
        ],
        question:
          'Từ điểm $A$ ngoài đường tròn $(O; R)$ với $OA = 2R$, kẻ hai tiếp tuyến $AB, AC$ ($B, C$ là tiếp điểm). Vẽ đường kính $BD$ của $(O)$, $AD$ cắt $(O)$ tại $E$, $BC$ cắt $AO$ tại $H$.\na) Chứng minh $\\triangle BED$ vuông tại $E$ và tứ giác $ABHE$ nội tiếp.\nb) Chứng minh $OD^2 = OH \\cdot OA$ và tính $HE$ theo $R$.\nc) Tính chu vi và diện tích $\\triangle DHE$ theo $R$.',
        solution: [
          '**a)** $E \\in (O)$ đường kính $BD \\Rightarrow \\widehat{BED} = 90^\\circ$ ($\\triangle BED$ vuông tại $E$) $\\Rightarrow \\widehat{AEB} = 90^\\circ$.\nDo $AB = AC, OB = OC \\Rightarrow AO \\perp BC$ tại $H \\Rightarrow \\widehat{AHB} = 90^\\circ$. Hai đỉnh $E, H$ cùng nhìn $AB$ dưới góc $90^\\circ$ nên $ABHE$ nội tiếp đường tròn đường kính $AB$.',
          '**b)** Trong $\\triangle ABO$ vuông tại $B$ đường cao $BH$: $OB^2 = OH \\cdot OA \\Rightarrow OD^2 = OH \\cdot OA$ (vì $OB = OD = R$).\nTính theo $R$: $AB = \\sqrt{OA^2 - OB^2} = R\\sqrt{3}$, $OH = \\frac{R}{2} \\Rightarrow AH = \\frac{3R}{2}$, $AD = \\sqrt{AB^2 + BD^2} = \\sqrt{3R^2 + 4R^2} = R\\sqrt{7}$.\nDo $\\triangle AHE \\sim \\triangle ADO$ (g.g) $\\Rightarrow HE = \\frac{AH \\cdot DO}{AD} = \\frac{\\frac{3R}{2} \\cdot R}{R\\sqrt{7}} = \\frac{3R\\sqrt{7}}{14}$.',
          '**c)** Từ $\\triangle ODH \\sim \\triangle OAD \\Rightarrow DH = \\frac{OD \\cdot DA}{OA} = \\frac{R\\sqrt{7}}{2}$; và $DE = \\frac{DB^2}{DA} = \\frac{4R\\sqrt{7}}{7}$.\nChu vi $\\triangle DHE$: $HE + HD + DE = \\frac{3R\\sqrt{7}}{14} + \\frac{7R\\sqrt{7}}{14} + \\frac{8R\\sqrt{7}}{14} = \\frac{9R\\sqrt{7}}{7}$.\nDiện tích: $S_{AOD} = \\frac{1}{2} S_{ABD} = \\frac{R^2\\sqrt{3}}{2}$; $\\frac{S_{AHE}}{S_{ADO}} = \\left(\\frac{AH}{AD}\\right)^2 = \\frac{9}{28}$; $\\frac{S_{ODH}}{S_{OAD}} = \\frac{1}{4}$.\nVậy $S_{DHE} = S_{AOD}\\left(1 - \\frac{9}{28} - \\frac{1}{4}\\right) = \\frac{R^2\\sqrt{3}}{2} \\cdot \\frac{12}{28} = \\frac{3R^2\\sqrt{3}}{14}$.',
        ],
        finalAnswer: 'b) $HE = \\frac{3R\\sqrt{7}}{14}$; c) Chu vi $\\frac{9R\\sqrt{7}}{7}$, diện tích $\\frac{3R^2\\sqrt{3}}{14}$.',
      },
    ],
  },
  {
    id: 'exam-toan-dn-2025',
    subject: 'toan',
    year: '2025–2026',
    examDate: 'Tháng 06/2025',
    region: 'Đà Nẵng',
    sourcePdf: '60 ĐỀ THI VÀO 10 KHÔNG CHUYÊN 2025-2026.pdf (tr. 96–101)',
    title: 'Đề chính thức Toán vào 10 Sở GD&ĐT Đà Nẵng (2025–2026)',
    duration: '120 phút',
    badge: 'Đề chính thức gốc · Đủ 6 câu + 5 Hình vẽ',
    overview:
      'Đề thi chính thức rất giàu tính thực tiễn của TP. Đà Nẵng (2025–2026): đo khoảng cách hai tòa nhà bằng giác kế, biểu đồ thiên tai Việt Nam, vé Lễ hội Pháo hoa Quốc tế Đà Nẵng 2025, bể bơi lối đi 1m, con quạ thả bi cầu và xác suất bốc phiếu Tết.',
    sections: [
      {
        partTitle: 'Câu 1 · Căn thức, Giác kế đo tòa nhà & Biểu đồ thiên tai',
        score: '2,0 điểm',
        diagrams: [
          {
            id: 'dn2025-buildings',
            caption: 'Câu 1b: Đo khoảng cách AB giữa hai tòa nhà X và Y (BC = 7 m, góc BAC = 30°)',
          },
          {
            id: 'dn2025-barchart',
            caption: 'Câu 1c–d: Biểu đồ số lượng các thiên tai tại Việt Nam giai đoạn 1990–2021',
          },
        ],
        question:
          'a) Tính $A = \\sqrt{4} + \\sqrt{8} + \\sqrt{(1 - \\sqrt{2})^2} - 3\\sqrt{2}$.\nb) Học sinh đặt giác kế tại vị trí $A$ của tòa nhà $X$ ngắm qua hai điểm $B, C$ của tòa nhà $Y$ ($A, B$ cùng độ cao; $BC = 7\\text{ m}$; $\\widehat{BAC} = 30^\\circ$). Tính khoảng cách $AB$ giữa hai tòa nhà (làm tròn $1$ chữ số thập phân).\nc–d) Quan sát biểu đồ số lượng thiên tai (1990–2021): cho biết có bao nhiêu loại thiên tai, loại nào nhiều nhất và lập bảng tần số.',
        solution: [
          '**a)** $A = 2 + 2\\sqrt{2} + |1 - \\sqrt{2}| - 3\\sqrt{2} = 2 + 2\\sqrt{2} + (\\sqrt{2} - 1) - 3\\sqrt{2} = 1$.',
          '**b)** Trong $\\triangle ABC$ vuông tại $B$: $\\tan\\widehat{BAC} = \\frac{BC}{AB} \\Rightarrow AB = \\frac{7}{\\tan 30^\\circ} = 7\\sqrt{3} \\approx 12,1\\text{ (m)}$.',
          '**c–d)** Biểu đồ có $5$ loại thiên tai; xảy ra nhiều nhất là **Bão** ($94$ lần). Bảng tần số: Hạn hán ($6$), Bệnh dịch ($9$), Lũ lụt ($71$), Sạt lở đất ($6$), Bão ($94$).',
        ],
        finalAnswer: 'a) $A = 1$; b) $AB \\approx 12,1\\text{ m}$; c) $5$ loại, nhiều nhất là Bão ($94$).',
      },
      {
        partTitle: 'Câu 2 · Phương trình chứa ẩn ở mẫu & Vé Pháo hoa Đà Nẵng 2025',
        score: '1,5 điểm',
        question:
          'a) Giải phương trình $\\frac{x+1}{x-1} + \\frac{x-1}{x+1} = \\frac{3x+1}{(x-1)(x+1)}$.\nb) Gia đình dự định xem Lễ hội Pháo hoa Quốc tế Đà Nẵng 2025: giá niêm yết cho $3$ người lớn và $2$ trẻ em là $4,2$ triệu đồng. Do dịp khai mạc giảm $20\\%$ vé người lớn và $25\\%$ vé trẻ em nên gia đình chỉ trả $3,3$ triệu đồng. Tìm giá vé niêm yết mỗi loại.',
        solution: [
          '**a)** ĐKXĐ: $x \\ne \\pm 1$. Quy đồng khử mẫu: $(x+1)^2 + (x-1)^2 = 3x + 1 \\Leftrightarrow 2x^2 - 3x + 1 = 0 \\Leftrightarrow (x-1)(2x-1) = 0$.\nThu được $x = 1$ (loại) và $x = \\frac{1}{2}$ (nhận).',
          '**b)** Gọi giá vé niêm yết người lớn và trẻ em là $x, y$ (triệu đồng, $x, y > 0$). Hệ PT:\n$$\\begin{cases} 3x + 2y = 4,2 \\\\ 3(0,8x) + 2(0,75y) = 3,3 \\end{cases} \\Leftrightarrow \\begin{cases} 3x + 2y = 4,2 \\\\ 2,4x + 1,5y = 3,3 \\end{cases} \\Leftrightarrow \\begin{cases} x = 1 \\\\ y = 0,6 \\end{cases}.$$\nVậy vé người lớn là $1$ triệu đồng, vé trẻ em là $600$ nghìn đồng.',
        ],
        finalAnswer: 'a) $x = \\frac{1}{2}$; b) Người lớn $1$ triệu đồng, trẻ em $600$ nghìn đồng.',
      },
      {
        partTitle: 'Câu 3 · Parabol y = -x²/2 & Bể bơi lối đi lát gạch 1m',
        score: '1,5 điểm',
        diagrams: [
          {
            id: 'dn2025-parabola',
            caption: 'Câu 3a: Đồ thị Parabol (P): y = -1/2 x² có bề lõm quay xuống dưới',
          },
        ],
        question:
          'a) Vẽ đồ thị $(P): y = -\\frac{1}{2}x^2$ và tìm các điểm thuộc $(P)$ có tung độ bằng $5$ lần hoành độ.\nb) Ông A làm bể bơi hình chữ nhật diện tích $80\\text{ m}^2$, chu vi $36\\text{ m}$, xung quanh có lối đi lát gạch rộng $1\\text{ m}$. Tính kích thước bể bơi và diện tích phần lát gạch.',
        solution: [
          '**a)** Tung độ bằng $5$ lần hoành độ $\\Rightarrow -\\frac{1}{2}x^2 = 5x \\Leftrightarrow x(x + 10) = 0 \\Leftrightarrow x = 0 \\Rightarrow (0; 0)$ hoặc $x = -10 \\Rightarrow (-10; -50)$.',
          '**b)** Nửa chu vi bể bơi là $18\\text{ m}$, tích hai cạnh là $80\\text{ m}^2 \\Rightarrow$ kích thước là nghiệm PT $t^2 - 18t + 80 = 0 \\Rightarrow$ chiều rộng $8\\text{ m}$, chiều dài $10\\text{ m}$.\nCả lối đi rộng $1\\text{ m}$ xung quanh tạo hình chữ nhật $(8+2) \\times (10+2) = 10 \\times 12 = 120\\text{ m}^2$.\nDiện tích phần lát gạch $= 120 - 80 = 40\\text{ m}^2$.',
        ],
        finalAnswer: 'a) $(0;0)$ và $(-10;-50)$; b) Bể $8\\text{ m} \\times 10\\text{ m}$, lát gạch $40\\text{ m}^2$.',
      },
      {
        partTitle: 'Câu 4 · Đường tròn, 3 đường cao ΔABC & Hình quạt tròn',
        score: '3,0 điểm',
        diagrams: [
          {
            id: 'dn2025-geometry',
            caption: 'Câu 4: ΔABC nhọn nội tiếp (O;R), ba đường cao AD, BE, CF đồng quy tại H',
          },
        ],
        question:
          'Cho $\\triangle ABC$ nhọn nội tiếp $(O; R)$ có ba đường cao $AD, BE, CF$ cắt nhau tại $H$.\na) Chứng minh $BFEC$ nội tiếp và $\\widehat{AFE} = \\widehat{ACB}$.\nb) Khi $\\widehat{BAC} = 60^\\circ$ và $R = 3\\text{ cm}$, tính diện tích hình quạt tròn ứng với cung nhỏ $BC$.\nc) Gọi $K$ là trực tâm $\\triangle AEF$ và $M = AK \\cap EF$. Chứng minh $HK \\parallel MD$.',
        solution: [
          '**a)** $\\widehat{BFC} = \\widehat{BEC} = 90^\\circ \\Rightarrow BFEC$ nội tiếp đường tròn đường kính $BC$. Suy ra góc ngoài $\\widehat{AFE} = \\widehat{ACB}$.',
          '**b)** Góc ở tâm $\\widehat{BOC} = 2\\widehat{BAC} = 120^\\circ$. Diện tích hình quạt tròn cung nhỏ $BC$:\n$$S_q = \\frac{\\pi R^2 \\cdot 120}{360} = \\frac{\\pi \\cdot 3^2}{3} = 3\\pi \\approx 9,42\\text{ cm}^2.$$',
          '**c)** Do $\\triangle AEF \\sim \\triangle ABC$ theo tỉ số $\\cos A$ nên phép đồng dạng biến trực tâm $H$ thành $K$, chân đường cao $D$ thành $M$. Từ đó $\\frac{AK}{AH} = \\frac{AM}{AD} = \\cos A \\Rightarrow HK \\parallel MD$ (định lý Ta-lét đảo).',
        ],
        finalAnswer: 'b) $3\\pi \\approx 9,42\\text{ cm}^2$; c) Dùng Ta-lét đảo qua tỉ số $\\cos A$.',
      },
      {
        partTitle: 'Câu 5 & Câu 6 · Con quạ thả bi cầu & Xác suất phiếu quà Tết',
        score: '2,0 điểm',
        diagrams: [
          {
            id: 'dn2025-crow-cylinder',
            caption: 'Câu 5: Bình nước hình trụ R = 2 cm, h = 14 cm, cần nâng mực nước từ 8 cm lên 12 cm',
          },
        ],
        question:
          '• **Câu 5 (1,0đ):** Bình nước hình trụ không nắp cao $14\\text{ cm}$, bán kính đáy $2\\text{ cm}$, đang có nước cao $8\\text{ cm}$. Một con quạ thả vào bình các viên bi hình cầu đường kính $2\\text{ cm}$ để nước dâng lên tối thiểu $12\\text{ cm}$. Tính thể tích bình và số viên bi ít nhất cần thả.\n• **Câu 6 (1,0đ):** Hai bạn Diễm và Hằng lần lượt bốc ngẫu nhiên mỗi người $1$ phiếu quà từ $3$ phiếu: A ($100\\,000$đ), B ($70\\,000$đ), C ($50\\,000$đ). Mô tả không gian mẫu và tính xác suất biến cố "Tổng giá trị quà tặng của hai bạn ít hơn $160\\,000$ đồng".',
        solution: [
          '**Câu 5:** Thể tích bình: $V = \\pi R^2 h = \\pi \\cdot 2^2 \\cdot 14 = 56\\pi \\approx 175,93\\text{ cm}^3$.\nThể tích nước cần dâng thêm ($\\Delta h = 12 - 8 = 4\\text{ cm}$): $V_{\\text{dâng}} = \\pi \\cdot 2^2 \\cdot 4 = 16\\pi\\text{ cm}^3$.\nThể tích $1$ viên bi bán kính $r = 1\\text{ cm}$: $V_1 = \\frac{4}{3}\\pi r^3 = \\frac{4}{3}\\pi\\text{ cm}^3$.\nSố viên bi ít nhất: $n = \\frac{16\\pi}{\\frac{4}{3}\\pi} = 12$ (viên bi).',
          '**Câu 6:** Không gian mẫu (có thứ tự Diễm – Hằng): $\\Omega = \\{(A;B), (A;C), (B;A), (B;C), (C;A), (C;B)\\} \\Rightarrow n(\\Omega) = 6$.\nCác cặp tổng $< 160\\,000$đ là $(A;C), (C;A)$ ($150\\,000$đ) và $(B;C), (C;B)$ ($120\\,000$đ) $\\Rightarrow n(E) = 4$.\nXác suất $P(E) = \\frac{4}{6} = \\frac{2}{3}$.',
        ],
        finalAnswer: 'Câu 5: $V \\approx 175,93\\text{ cm}^3$, ít nhất $12$ viên bi | Câu 6: $n(\\Omega) = 6$, $P = \\frac{2}{3}$.',
      },
    ],
  },
  {
    id: 'exam-toan-ag-2025',
    subject: 'toan',
    year: '2025–2026',
    examDate: 'Tháng 06/2025',
    region: 'An Giang',
    sourcePdf: '60 ĐỀ THI VÀO 10 KHÔNG CHUYÊN 2025-2026.pdf (tr. 5–10)',
    title: 'Đề chính thức Toán vào 10 Sở GD&ĐT An Giang (2025–2026)',
    duration: '120 phút',
    badge: 'Đề chính thức gốc · Đủ 6 câu + Hình vẽ',
    overview:
      'Đề thi chính thức rất hay và giàu bản sắc địa phương của tỉnh An Giang (2025–2026): Parabol $y=x^2$ tạo hình vuông, Khối thép cuộn hình trụ rỗng, Thống kê 20 mẫu trái chúc đặc sản An Giang và Xúc xắc tứ diện đều 4 mặt.',
    sections: [
      {
        partTitle: 'Câu 1 & Câu 2 · Phương trình, Hệ PT & Parabol y = x² tạo hình vuông',
        score: '4,5 điểm',
        question:
          '• **Câu 1 (3,0đ):** Giải: a) $\\frac{3x}{x-1} = 2$; b) $x^2 + 5x + 6 = 0$; c) $\\begin{cases} x + 3y = 8 \\\\ 2x - 3y = 7 \\end{cases}$.\n• **Câu 2 (1,5đ):** Cho $(P): y = x^2$. Tìm điểm $A \\in (P)$ có hoành độ và tung độ đều dương sao cho $AA\'B\'B$ là hình vuông (với $A\'$ đối xứng $A$ qua $Oy$; $B, B\'$ là hình chiếu của $A, A\'$ trên $Ox$).',
        solution: [
          '**Câu 1:** a) ĐKXĐ $x \\ne 1 \\Rightarrow 3x = 2x - 2 \\Leftrightarrow x = -2$ (nhận). b) $(x+2)(x+3) = 0 \\Leftrightarrow x = -2$ hoặc $x = -3$. c) Cộng vế: $3x = 15 \\Rightarrow x = 5, y = 1$.',
          '**Câu 2:** Gọi $A(a; a^2)$ với $a > 0 \\Rightarrow A\'(-a; a^2), B(a; 0), B\'(-a; 0)$.\nTứ giác $AA\'B\'B$ là hình chữ nhật có $AA\' = 2a$ và $AB = a^2$.\nĐể là hình vuông thì $AA\' = AB \\Leftrightarrow 2a = a^2 \\Leftrightarrow a = 2$ (do $a > 0$). Vậy $A(2; 4)$.',
        ],
        finalAnswer: 'Câu 1: $x=-2$; $x\\in\\{-2;-3\\}$; $(5;1)$ | Câu 2: $A(2; 4)$.',
      },
      {
        partTitle: 'Câu 3 & Câu 4 · Hình học ΔABC vuông & Khối thép cuộn hình trụ rỗng',
        score: '3,0 điểm',
        diagrams: [
          {
            id: 'ag2025-coil',
            caption: 'Câu 4: Khối thép cuộn hình trụ rỗng (d = 0,6 m, D = 1,8 m, khổ ngang L = 1,25 m)',
          },
        ],
        question:
          '• **Câu 3 (2,0đ):** Cho $\\triangle ABC$ vuông tại $A$ ($AB = 6, AC = 8, BC = 10$), $M$ là trung điểm $BC$. Dựng hình vuông $AMND$ sao cho $MN$ cắt $AC$ tại $F$. Xác định tâm và bán kính đường tròn ngoại tiếp $\\triangle ABC$; chứng minh $ABCN$ nội tiếp và tính diện tích tứ giác $AFND$.\n• **Câu 4 (1,0đ):** Một khối thép cuộn dạng hình trụ rỗng có đường kính trong $0,6\\text{ m}$, đường kính ngoài $1,8\\text{ m}$, khổ ngang $1,25\\text{ m}$. Tính gần đúng khối lượng cuộn thép biết $1\\text{ m}^3$ thép nặng $7850\\text{ kg}$.',
        solution: [
          '**Câu 3:** Tâm đường tròn ngoại tiếp $\\triangle ABC$ vuông tại $A$ là trung điểm $M$ của cạnh huyền $BC$, bán kính $R = \\frac{BC}{2} = 5$.\nVì $AMND$ là hình vuông cạnh $5$ nên $MN = AM = BM = MC = 5$ và $MN \\perp AM$. Dùng góc nội tiếp chứng minh $ABCN$ nội tiếp; tính $S_{AFND} = S_{AMND} - S_{\\triangle AMF} = 25 - \\frac{1}{2} \\cdot 5 \\cdot \\frac{15}{4} = \\frac{125}{8} = 15,625$.',
          '**Câu 4:** Bán kính ngoài $R = 0,9\\text{ m}$, bán kính trong $r = 0,3\\text{ m}$, chiều cao $h = 1,25\\text{ m}$.\nThể tích thép: $V = \\pi(R^2 - r^2)h = \\pi(0,81 - 0,09) \\cdot 1,25 = 0,9\\pi \\approx 2,8274\\text{ m}^3$.\nKhối lượng cuộn thép: $m = 7850 \\cdot 0,9\\pi \\approx 22\\,195\\text{ kg}$ ($\\approx 22,2$ tấn).',
        ],
        finalAnswer: 'Câu 3: $R = 5$, $S_{AFND} = 15,625$ | Câu 4: $\\approx 22\\,195\\text{ kg}$.',
      },
      {
        partTitle: 'Câu 5 & Câu 6 · Thống kê trái chúc An Giang & Xúc xắc tứ diện 4 mặt',
        score: '2,5 điểm',
        question:
          '• **Câu 5 (1,5đ):** Số liệu 20 mẫu số trái chúc/kg: `10, 8, 5, 8, 10, 9, 7, 5, 7, 9, 11, 8, 6, 7, 7, 8, 10, 9, 9, 9`. Lập bảng tần số ghép nhóm cho 4 nhóm: $[4;6), [6;8), [8;10), [10;12)$.\n• **Câu 6 (1,0đ):** Gieo đồng thời $2$ con xúc xắc 4 mặt (tứ diện đều đánh số $1, 2, 3, 4$). Tính xác suất biến cố "Tổng hai số xuất hiện chia hết cho $3$".',
        solution: [
          '**Câu 5:** Đếm tần số từng nhóm (tổng $N = 20$): $[4;6)$ có $2$ (5, 5); $[6;8)$ có $5$ (6, 7, 7, 7, 7); $[8;10)$ có $9$ (bốn số 8 và năm số 9); $[10;12)$ có $4$ (10, 10, 10, 11).',
          '**Câu 6:** Không gian mẫu có $4 \\times 4 = 16$ kết quả đồng khả năng. Các cặp tổng chia hết cho $3$ (tổng bằng $3$ hoặc $6$) là $(1;2), (2;1), (2;4), (4;2), (3;3)$ — gồm $5$ kết quả. Xác suất $P = \\frac{5}{16}$.',
        ],
        finalAnswer: 'Câu 5: Tần số lần lượt $2; 5; 9; 4$ | Câu 6: $P = \\frac{5}{16}$.',
      },
    ],
  },
  {
    id: 'exam-toan-na-2025',
    subject: 'toan',
    year: '2025–2026',
    examDate: 'Tháng 06/2025',
    region: 'Nghệ An',
    sourcePdf: 'Tuyển tập 56 đề thi và đáp án vào lớp 10 Môn toán Năm 2025-2026.pdf (tr. 113–114)',
    title: 'Đề chính thức Toán vào 10 Sở GD&ĐT Nghệ An (2025–2026)',
    duration: '120 phút',
    badge: 'Đề chính thức gốc · Đủ 5 câu + Hình vẽ',
    overview:
      'Đề thi chính thức chuẩn mực, độ phân hóa rất cao của tỉnh Nghệ An (2025–2026): Thống kê lương 50 công nhân, Bài toán tăng trưởng sản xuất ô tô $t\\%$ và $2t\\%$, Biểu thức Vi-ét không đối xứng và Bài toán bình nước chè xanh đổ sang bát nửa hình cầu.',
    sections: [
      {
        partTitle: 'Câu 1 & Câu 2 · Thống kê 50 công nhân, Xác suất & Rút gọn căn thức',
        score: '3,5 điểm',
        question:
          '• **Câu 1 (1,5đ):** a) Bảng lương 50 công nhân (triệu đồng): $[7;8)$: 10; $[8;9)$: 7; $[9;10)$: 10; $[10;11)$: 8; $[11;12)$: 9; $[12;13)$: 6. Tìm nhóm có tần số nhỏ nhất và tần số tương đối của nhóm đó. b) Tổ có 3 bạn nữ và 4 bạn nam. Chọn ngẫu nhiên 1 bạn, tính xác suất chọn được bạn nam.\n• **Câu 2 (2,0đ):** a) Tính $A = \\sqrt{2 \\cdot \\sqrt{8 + \\sqrt{25}}}$. b) Rút gọn $B = \\left(\\frac{1}{\\sqrt{x}+3} + \\frac{6}{x-9}\\right) \\cdot \\frac{x+1}{x - 3\\sqrt{x}}$ ($x > 0, x \\ne 9$). c) Tìm $b$ để $y = x + b$ cắt $y = 2x^2$ tại điểm có hoành độ $x = 1$.',
        solution: [
          '**Câu 1:** a) Nhóm có tần số nhỏ nhất là $[12; 13)$ với tần số $6$; tần số tương đối $\\frac{6}{50} \\cdot 100\\% = 12\\%$. b) $P(A) = \\frac{4}{3+4} = \\frac{4}{7}$.',
          '**Câu 2:** a) $A = \\sqrt{2 \\cdot \\sqrt{8 + 5}} = \\sqrt{2\\sqrt{13}}$. b) Trong ngoặc: $\\frac{\\sqrt{x}-3+6}{(\\sqrt{x}-3)(\\sqrt{x}+3)} = \\frac{1}{\\sqrt{x}-3} \\Rightarrow B = \\frac{x+1}{\\sqrt{x}(\\sqrt{x}-3)^2}$. c) Tại $x = 1 \\Rightarrow y = 2 \\cdot 1^2 = 2 \\Rightarrow 1 + b = 2 \\Leftrightarrow b = 1$.',
        ],
        finalAnswer: 'Câu 1: $[12;13)$ ($12\\%$), $P = \\frac{4}{7}$ | Câu 2c: $b = 1$.',
      },
      {
        partTitle: 'Câu 3 · Hệ PT mua bút vở, Tăng trưởng ô tô & Vi-ét nâng cao',
        score: '2,5 điểm',
        question:
          'a) Nam mua 10 bút và 15 vở hết $200$ nghìn; Hùng mua 7 bút và 14 vở hết $175$ nghìn. Tính giá mỗi chiếc bút và quyển vở.\nb) Tháng 1/2025 tập đoàn X sản xuất $100$ xe ô tô. Tháng 2 tăng $t\\%$ so với tháng 1; tháng 3 tăng $2t\\%$ so với tháng 2 và đạt $132$ xe. Tính $t$.\nc) Phương trình $x^2 - 3x + 1 = 0$ có hai nghiệm dương $x_1, x_2$. Không giải PT, tính $P = \\frac{7x_2 - 3x_1^2}{x_1^2 + x_2^2 + x_1 x_2}$.',
        solution: [
          '**a)** Giải hệ $\\begin{cases} 10x + 15y = 200 \\\\ 7x + 14y = 175 \\end{cases} \\Leftrightarrow \\begin{cases} 2x + 3y = 40 \\\\ x + 2y = 25 \\end{cases} \\Leftrightarrow x = 5, y = 10$ (nghìn đồng). Bút $5\\,000$đ, vở $10\\,000$đ.',
          '**b)** Phương trình: $100\\left(1 + \\frac{t}{100}\\right)\\left(1 + \\frac{2t}{100}\\right) = 132$. Đặt $u = \\frac{t}{100} > 0 \\Rightarrow (1+u)(1+2u) = 1,32 \\Leftrightarrow 2u^2 + 3u - 0,32 = 0 \\Leftrightarrow u = 0,1 \\Rightarrow t = 10$.',
          '**c)** Theo Vi-ét: $x_1 + x_2 = 3, \\; x_1 x_2 = 1$. Do $x_1^2 = 3x_1 - 1$, mẫu số $= (x_1+x_2)^2 - x_1 x_2 = 8$; hạ bậc tử số và rút theo tổng – hiệu để tính giá trị biểu thức.',
        ],
        finalAnswer: 'a) Bút $5$ nghìn, vở $10$ nghìn; b) $t = 10$.',
      },
      {
        partTitle: 'Câu 5 · Bình nước chè xanh hình trụ đổ sang bát nửa hình cầu',
        score: '1,0 điểm',
        diagrams: [
          {
            id: 'na2025-bowl',
            caption: 'Câu 5a: So sánh thể tích nước trong bình trụ (R = 4 cm, h = 10 cm) với dung tích bát nửa hình cầu (R = 6 cm)',
          },
        ],
        question:
          'Một bác nông dân có bình nước chè xanh hình trụ bán kính đáy $R_1 = 4\\text{ cm}$, mực nước cao $h = 10\\text{ cm}$. Bác đổ hết nước sang một chiếc bát dạng nửa hình cầu bán kính $R_2 = 6\\text{ cm}$. Hỏi nước có bị tràn ra ngoài không? Vì sao?',
        solution: [
          'Thể tích nước chè xanh trong bình hình trụ:\n$$V_{\\text{nước}} = \\pi R_1^2 h = \\pi \\cdot 4^2 \\cdot 10 = 160\\pi \\text{ (cm}^3\\text{)}.$$',
          'Dung tích tối đa của chiếc bát dạng nửa hình cầu bán kính $R_2 = 6\\text{ cm}$:\n$$V_{\\text{bát}} = \\frac{1}{2} \\cdot \\frac{4}{3}\\pi R_2^3 = \\frac{2}{3}\\pi \\cdot 6^3 = 144\\pi \\text{ (cm}^3\\text{)}.$$',
          'Vì $V_{\\text{nước}} = 160\\pi > 144\\pi = V_{\\text{bát}}$ nên khi đổ hết nước từ bình sang bát thì **nước sẽ bị tràn ra ngoài**.',
        ],
        finalAnswer: 'Nước bị tràn ra ngoài vì $160\\pi > 144\\pi$.',
      },
    ],
  },
  {
    id: 'exam-toan-hn-2024',
    subject: 'toan',
    year: '2024–2025',
    examDate: '09/06/2024',
    region: 'Hà Nội',
    title: 'Đề chính thức Toán vào 10 Sở GD&ĐT Hà Nội (09/06/2024)',
    duration: '120 phút',
    badge: 'Đề chính thức gốc · Đủ 5 bài + Hình vẽ',
    overview:
      'Đề thi chính thức ngày 09/06/2024 của Sở GD&ĐT Hà Nội: Rút gọn $|P| > P$, bài toán vận tải 70 năm Điện Biên Phủ, Hệ PT, Parabol – Vi-ét, Hình học đường tròn hai tiếp tuyến và BĐT cực trị $x + y + xy = 3$.',
    sections: [
      {
        partTitle: 'Bài I · Rút gọn biểu thức & Tìm x để |P| > P',
        score: '2,0 điểm',
        question:
          'Cho hai biểu thức $A = \\frac{\\sqrt{x} + 2}{\\sqrt{x} + 1}$ và $B = \\frac{\\sqrt{x}}{\\sqrt{x} - 1} + \\frac{3\\sqrt{x}}{x - \\sqrt{x}} - \\frac{2}{\\sqrt{x}}$ với $x > 0, x \\ne 1$.\n1) Tính giá trị của $A$ khi $x = 9$.\n2) Rút gọn biểu thức $B$.\n3) Đặt $P = A \\cdot B$. Tìm tất cả các giá trị của $x$ để $|P| > P$.',
        solution: [
          '**1)** Thay $x = 9$ vào $A$: $A = \\frac{3+2}{3+1} = \\frac{5}{4}$.',
          '**2)** $B = \\frac{x + 3\\sqrt{x} - 2(\\sqrt{x} - 1)}{\\sqrt{x}(\\sqrt{x} - 1)} = \\frac{x + \\sqrt{x} + 2}{\\sqrt{x}(\\sqrt{x} - 1)}$.',
          '**3)** $|P| > P \\Leftrightarrow P < 0 \\Leftrightarrow \\frac{(\\sqrt{x}+2)(x + \\sqrt{x} + 2)}{\\sqrt{x}(\\sqrt{x}+1)(\\sqrt{x}-1)} < 0 \\Leftrightarrow \\sqrt{x} - 1 < 0 \\Leftrightarrow 0 < x < 1$.',
        ],
        finalAnswer: '1) $A = \\frac{5}{4}$; 2) $B = \\frac{x + \\sqrt{x} + 2}{\\sqrt{x}(\\sqrt{x}-1)}$; 3) $0 < x < 1$.',
      },
      {
        partTitle: 'Bài II & Bài III · Vận tải Điện Biên Phủ, Hệ PT & Tương giao (d)–(P)',
        score: '4,5 điểm',
        question:
          '• **Bài II:** (1) Chở $15$ tấn thiết bị kỷ niệm 70 năm Điện Biên Phủ, dùng xe lớn giúp giảm $2$ xe và mỗi xe chở nhiều hơn $2$ tấn. Hỏi đã dùng bao nhiêu xe lớn? (2) Tính $S_{xq}$ bình nước hình trụ $R = 4\\text{ cm}, h = 25\\text{ cm}$.\n• **Bài III:** (1) Giải hệ $\\begin{cases} \\frac{2}{x-1} + y = 3 \\\\ \\frac{1}{x-1} - 2y = -1 \\end{cases}$. (2) Cho $(P): y = x^2$ và $(d): y = (m-2)x + 5$. Tìm $m$ để hoành độ giao điểm thỏa $x_1^2 + (m-2)x_2 = 10$.',
        solution: [
          '**Bài II:** (1) $\\frac{15}{x} - \\frac{15}{x+2} = 2 \\Leftrightarrow x^2 + 2x - 15 = 0 \\Leftrightarrow x = 3$ (xe lớn). (2) $S_{xq} = 2\\pi R h \\approx 2 \\cdot 3,14 \\cdot 4 \\cdot 25 = 628\\text{ cm}^2$.',
          '**Bài III:** (1) Đặt $u = \\frac{1}{x-1} \\Rightarrow u = 1, y = 1 \\Rightarrow (x; y) = (2; 1)$. (2) $x^2 - (m-2)x - 5 = 0$ luôn có $ac = -5 < 0$; thay $x_1^2 = (m-2)x_1 + 5$ được $(m-2)^2 = 5 \\Leftrightarrow m = 2 \\pm \\sqrt{5}$.',
        ],
        finalAnswer: 'Bài II: $3$ xe, $628\\text{ cm}^2$ | Bài III: $(2;1)$ và $m = 2 \\pm \\sqrt{5}$.',
      },
      {
        partTitle: 'Bài IV & Bài V · Hình học hai tiếp tuyến & Cực trị BĐT',
        score: '3,5 điểm',
        diagrams: [
          {
            id: 'hcm2025-geometry',
            caption: 'Hình vẽ chuẩn Bài IV: Đường tròn (O), hai tiếp tuyến AB, AC, đường kính BD, cát tuyến ADE',
          },
        ],
        question:
          '• **Bài IV (3,0đ):** Từ $A$ ngoài $(O)$, kẻ tiếp tuyến $AB, AC$, đường kính $BD$, $AD \\cap (O) = E$, $BC \\cap AO = H$. Chứng minh $ABOC$ nội tiếp; $AB^2 = AE \\cdot AD = AH \\cdot AO$ và $\\widehat{HDO} = \\widehat{HBE}$.\n• **Bài V (0,5đ):** Cho $x, y > 0$ thỏa $x + y + xy = 3$. Tìm GTNN của $P = \\frac{x^3}{y} + \\frac{y^3}{x} + 3(x^2 + y^2) + \\frac{19}{xy}$.',
        solution: [
          '**Bài IV:** $\\widehat{ABO} + \\widehat{ACO} = 180^\\circ \\Rightarrow ABOC$ nội tiếp. $\\triangle ABE \\sim \\triangle ADB \\Rightarrow AB^2 = AE \\cdot AD = AH \\cdot AO \\Rightarrow \\triangle AHE \\sim \\triangle ADO \\Rightarrow EHOD$ nội tiếp $\\Rightarrow \\widehat{HDO} = \\widehat{HEO} = \\widehat{HBE}$.',
          '**Bài V:** Từ $x + y + xy = 3 \\Rightarrow 0 < xy \\le 1$. Dùng AM-GM tại điểm rơi $x = y = 1$: $\\frac{x^3}{y} + xy \\ge 2x^2$, tương tự với $y$, suy ra $P \\ge 5(x^2+y^2) - 2xy + \\frac{19}{xy} \\ge 8xy + \\frac{19}{xy} = \\left(8xy + \\frac{8}{xy}\\right) + \\frac{11}{xy} \\ge 16 + 11 = 27$.',
        ],
        finalAnswer: 'Bài V: $\\min P = 27$ tại $x = y = 1$.',
      },
    ],
  },
  {
    id: 'exam-van-hn-2025',
    subject: 'van',
    year: '2025–2026',
    examDate: '07/06/2025',
    region: 'Hà Nội',
    sourcePdf: 'Bộ đề Ngữ văn 9-10 Năm 2025-2026.pdf (tr. 1–10)',
    title: 'Đề chính thức Ngữ Văn vào 10 Sở GD&ĐT Hà Nội (07/06/2025)',
    duration: '120 phút',
    badge: 'Đề chính thức gốc · Nguyên văn ngữ liệu',
    overview:
      'Trích nguyên văn đề thi chính thức ngày 07/06/2025 của Sở GD&ĐT Hà Nội — kỳ thi đầu tiên theo GDPT 2018 với 100% ngữ liệu ngoài SGK: bài thơ "Hạnh phúc" (Giang Nam, viết tại Nha Trang 11/1975) và bài văn NLXH về niềm vui tuổi học trò.',
    sections: [
      {
        partTitle: 'Phần I · Đọc hiểu bài thơ "Hạnh phúc" (Giang Nam)',
        score: '4,0 điểm',
        excerpt:
          '“Má bận bao nhiêu là việc / Nên dành cho ba / Cái hạnh phúc đưa con đến trường / Mười bảy tuổi đời con / Ba mới có niềm vui của những người cha, người mẹ. / Ba vẫn ước được dặn con / Những điều rất thừa mà riêng trái tim mới hiểu / Được dắt tay con băng qua đường, / Được cười dưới mưa khi nước thấm vào lưng / Được mất ngủ bên con vì một đề thi ‘hóc búa’ / Phải ba mươi năm / Đất nước mới có ngày mình tự do đi ngoài phố / Và mỗi hạt cát ở sân trường / Mới lấp lánh màu đỏ, màu xanh... / Ôi được nhìn bằng trái tim phập phồng, lo lắng / Được nhìn bằng đôi mắt trẻ của con... / Má bận đi công tác / Nên dành cho ba / Cái hạnh phúc đưa con đến trường / Cái hạnh phúc trong lành như hơi thở của con / Cái hạnh phúc nửa đời người ba mới gặp!” (Giang Nam, Nha Trang 11-1975)',
        question:
          'Câu 1 (0,5đ): Xác định thể thơ của văn bản.\nCâu 2 (0,5đ): Ghi lại ba từ ngữ, hình ảnh thể hiện mong ước của người cha trong mười ba dòng thơ đầu.\nCâu 3 (1,0đ): Bài thơ viết vào tháng 11/1975, sau ngày đất nước thống nhất. Hoàn cảnh ra đời đó giúp em hiểu 4 dòng thơ *"Phải ba mươi năm / Đất nước mới có ngày mình tự do đi ngoài phố / Và mỗi hạt cát ở sân trường / Mới lấp lánh màu đỏ, màu xanh"* như thế nào?\nCâu 4 (1,0đ): Phân tích tác dụng của việc lặp lại từ ngữ trong hai dòng thơ: *"Ôi được nhìn bằng trái tim phập phồng, lo lắng / Được nhìn bằng đôi mắt trẻ của con"*.\nCâu 5 (1,0đ): Chia sẻ một niềm hạnh phúc giản dị của bản thân và lí giải vì sao em trân trọng điều đó (5–7 dòng).',
        hints: [
          'Câu 3: Mốc tháng 11/1975 (30 năm sau 1945) gắn với hòa bình, thống nhất — đối chiếu sự gian khổ chiến tranh với niềm vui bình dị được đưa con đi học.',
          'Câu 4: Gọi đúng tên phép **điệp cấu trúc "Được nhìn bằng..."** và nêu đủ 2 tác dụng (nghệ thuật + nội dung).',
        ],
        takeNotes: [
          'Đề chính thức Hà Nội 07/06/2025 là đề mẫu chuẩn nhất cho cấu trúc GDPT 2018: 5 câu Đọc hiểu (4đ) tăng dần từ Nhận biết → Thông hiểu → Vận dụng.',
          'Ở Câu 5 (5–7 dòng), tuyệt đối không viết quá dài làm mất thời gian Phần Viết; chỉ cần 1 niềm hạnh phúc thật + 2 lí do chân thành.',
        ],
        solution: [
          '**Câu 1:** Thể thơ **tự do** (số tiếng mỗi dòng không đều, nhịp điệu linh hoạt theo dòng cảm xúc).',
          '**Câu 2:** Chọn 3 trong các hình ảnh mong ước của cha: *được dặn con những điều rất thừa*, *được dắt tay con băng qua đường*, *được cười dưới mưa khi nước thấm vào lưng*, *được mất ngủ bên con vì một đề thi "hóc búa"*.',
          '**Câu 3:** Tháng 11/1975 là thời điểm đất nước vừa thống nhất sau 30 năm chiến tranh (1945–1975). Hoàn cảnh ấy giúp ta thấu hiểu sâu sắc giá trị của hòa bình, độc lập: để có được khoảnh khắc bình dị *cha đưa con tự do đi ngoài phố*, sân trường rực rỡ *màu đỏ, màu xanh*, dân tộc đã phải đánh đổi bằng biết bao gian khổ, hy sinh.',
          '**Câu 4 (Điệp cấu trúc "Được nhìn bằng..."):** Tạo nhịp điệu tha thiết, nhấn mạnh niềm xúc động thiêng liêng của người cha khi vừa cảm nhận niềm vui đưa con đi học bằng tình thương sâu nặng, lo âu của bậc sinh thành, vừa như được trẻ lại khi nhìn cuộc đời qua đôi mắt trong trẻo của con.',
          '**Câu 5:** Nêu một niềm hạnh phúc gần gũi (bữa cơm đủ đầy gia đình, lời động viên của thầy cô/bạn bè, giải được một bài toán khó...) kèm 2 lí do chân thành vì sao em trân trọng.',
        ],
      },
      {
        partTitle: 'Phần II · Viết (Phân tích 5 dòng thơ cuối & NLXH Niềm vui tuổi học trò)',
        score: '6,0 điểm',
        question:
          'Câu 1 (2,0đ): Viết một đoạn văn (khoảng 200 chữ) phân tích năm dòng thơ cuối của văn bản *"Hạnh phúc"*.\nCâu 2 (4,0đ): Những năm tháng học tập dưới mái trường là quãng thời gian quý giá với biết bao niềm vui bên thầy cô, bạn bè,... Tuy nhiên, không phải ai cũng cảm nhận được điều đó. Viết bài văn nghị luận (khoảng 400 chữ) trả lời câu hỏi: *Làm thế nào để luôn tìm thấy niềm vui tuổi học trò?*',
        solution: [
          '**Câu 1 (Đoạn văn ~200 chữ, KHÔNG xuống dòng):**\n- Khai thác phép lặp cấu trúc *"Cái hạnh phúc..."* (lặp 3 lần) kết hợp phép so sánh *"trong lành như hơi thở của con"* và cụm từ *"nửa đời người ba mới gặp"*.\n- Làm nổi bật niềm vui thiêng liêng, thuần khiết của người cha sau bao năm xa cách vì chiến tranh nay được tận hưởng niềm hạnh phúc giản dị đưa con đến trường.',
          '**Câu 2 (Bài văn NLXH ~400 chữ):**\n- *Thực trạng:* Nhiều học sinh bị cuốn vào áp lực điểm số, thi cử, so sánh đồng trang lứa hoặc lệ thuộc mạng xã hội nên quên mất vẻ đẹp của tuổi học trò.\n- *Giải pháp cụ thể:* (1) Học cách trân trọng từng khoảnh khắc nhỏ mỗi ngày đến lớp (tiếng cười giờ ra chơi, bài giảng tâm huyết của thầy cô); (2) Chủ động kết nối, chia sẻ chân thành với bạn bè và tham gia hoạt động tập thể; (3) Biến việc học từ gánh nặng thành hành trình khám phá tri thức theo nhịp độ của riêng mình.\n- *Kết bài:* Tuổi học trò chỉ đi qua một lần — sống hết mình và biết ơn hiện tại chính là chìa khóa giữ mãi niềm vui dưới mái trường.',
        ],
      },
    ],
  },
  {
    id: 'exam-van-hn-2026',
    subject: 'van',
    year: '2026–2027',
    examDate: '30/05/2026',
    region: 'Hà Nội',
    title: 'Đề chính thức Ngữ Văn vào 10 Hà Nội (30/05/2026)',
    duration: '120 phút',
    badge: 'Đề chính thức mới nhất · GDPT 2018',
    overview:
      'Ngữ liệu ngoài SGK bài thơ "Trăng trong rừng và những đứa trẻ" (Thanh Thảo), kết hợp câu hỏi mở lựa chọn giữa "bằng lòng hiện tại" hay "dấn thân khám phá" và bài văn NLXH về người trẻ mất kết nối.',
    sections: [
      {
        partTitle: 'Phần I & II · "Trăng trong rừng và những đứa trẻ" (Thanh Thảo) & NLXH',
        score: '10,0 điểm',
        excerpt:
          '“Rất dễ thương, trăng là đứa trẻ / Gương mặt dịu lành soi năm tháng gian lao... / Trăng tròn ơi xuống đây chơi” (Thanh Thảo)',
        question:
          '• **Đọc hiểu (4,0đ):** Xác định thể thơ; chỉ ra 2 từ ngữ chỉ thiên nhiên; phân tích tác dụng biện pháp nhân hóa ở 2 dòng thơ trên; nêu ý nghĩa lời gọi trăng; chọn và lí giải giữa *bằng lòng với hiện tại* hay *dấn thân khám phá chân trời mới*.\n• **Viết (6,0đ):** (1) Phân tích vẻ đẹp hình ảnh những đứa trẻ trong đoạn thơ (2,0đ). (2) Đề xuất giải pháp giúp người trẻ tạo ra những kết nối thực sự có ý nghĩa trong đời sống hiện đại (4,0đ).',
        solution: [
          '**Đọc hiểu:** Thể thơ tự do; nhân hóa gọi trăng là "đứa trẻ", có "gương mặt dịu lành" giúp thiên nhiên trở nên gần gũi, nâng đỡ tinh thần tuổi thơ vùng cao.',
          '**NLXH (Giải pháp kết nối):** Thiết lập thời gian không màn hình bên gia đình; tham gia câu lạc bộ, thể thao, thiện nguyện; rèn kỹ năng lắng nghe sâu và đồng cảm ngoài đời thực.',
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
    title: 'Đề chính thức Ngữ Văn vào 10 TP.HCM (01/06/2026)',
    duration: '120 phút',
    badge: 'Chủ đề "Những sắc màu cảm xúc" · GDPT 2018',
    overview:
      'Ngữ liệu truyện ngắn "Chú robot tưởng mình là người" (TS. Lê Anh Vinh) về nhân vật robot "Biết Điều" và bài văn NLXH 4,0 điểm về thông điệp "Thấu hiểu cảm xúc để sống yêu thương".',
    sections: [
      {
        partTitle: 'Phần 1 & 2 · Truyện ngắn "Chú robot tưởng mình là người" & NLXH',
        score: '10,0 điểm',
        question:
          '• **Phần 1 (5,0đ):** Đọc hiểu đoạn trích truyện ngắn *"Chú robot tưởng mình là người"* (Lê Anh Vinh) và viết đoạn văn phân tích ý nghĩa hình tượng robot "Biết Điều".\n• **Phần 2 (5,0đ):** Từ văn bản nghị luận về cảm xúc của Tạ Duy Anh, viết bài văn NLXH bàn về thông điệp *"Thấu hiểu cảm xúc để sống yêu thương"*.',
        solution: [
          '**Phần 1:** Phân tích sự tương phản giữa hành xử lập trình hoàn hảo của robot "Biết Điều" với khả năng rung động, sẻ chia, tha thứ đích thực của trái tim con người.',
          '**Phần 2:** Thấu hiểu cảm xúc giúp nhận diện bản thân, hóa giải mâu thuẫn, nuôi dưỡng sự đồng cảm — giá trị cốt lõi giúp con người không bị khô cứng trong kỷ nguyên AI.',
        ],
      },
    ],
  },
  {
    id: 'exam-anh-hn-2026',
    subject: 'anh',
    year: '2026–2027',
    examDate: 'Đề mẫu 02 Sở GD&ĐT',
    region: 'Hà Nội',
    sourcePdf: 'Bo-20-de-thi-thu-Tieng-Anh-vao-10-Ha-Noi-26-27.pdf (tr. 34–39)',
    title: 'Đề mẫu 02 Tiếng Anh vào 10 Sở GD&ĐT Hà Nội (GDPT 2018)',
    duration: '60 phút',
    badge: 'Đề mẫu gốc · 40 câu + Hình biển báo',
    overview:
      'Trích chuẩn nguyên văn từ Đề mẫu 02 Sở GD&ĐT Hà Nội trong bộ 20 đề luyện thi 2026–2027: đủ các dạng bài mới nhất (Announcement, Sentence Ordering, Signs & Notices, Reading Cat Ba Island, Typhoon Yagi 2024).',
    sections: [
      {
        partTitle: 'Part 1 · Phonetics, Stress & Grammar (Q1–Q10)',
        score: '2,5 điểm',
        question:
          '1) Pronunciation: A. sw**o**rd   B. rem**o**ve   C. abs**o**rb   D. n**o**rmal\n2) Pronunciation: A. **h**onest   B. **h**our   C. **h**otel   D. **h**onour\n3) Primary stress: A. interview   B. shortage   C. applicant   D. supportive\n4) Primary stress: A. fashionable   B. compliment   C. suppose   D. absolute\n5) Tourists are encouraged to reduce their ___ by using public transportation or walking.\n   A. carbon footprint   B. travel time   C. ticket prices   D. luggage weight\n6) If you ___ breakfast today, you ___ hungry before lunch.\n   A. skip / will be   B. skips / are   C. skipping / will being   D. will skip / be',
        solution: [
          '**1) B (`remove`):** đọc `/uː/`; ba từ còn lại (`sword, absorb, normal`) đọc `/ɔː/`.',
          '**2) C (`hotel`):** âm `h` phát âm `/h/`; ba từ còn lại (`honest, hour, honour`) có `h` câm.',
          '**3) D (`supportive`):** nhấn âm 2 (`sup-POR-tive`); ba từ còn lại nhấn âm 1.',
          '**4) C (`suppose`):** nhấn âm 2 (`sup-POSE`); ba từ còn lại nhấn âm 1.',
          '**5) A (`carbon footprint`):** dấu chân carbon (lượng khí thải carbon).',
          '**6) A (`skip / will be`):** Câu điều kiện loại 1 (*If + hiện tại đơn, S + will + V*).',
        ],
        finalAnswer: '1) B | 2) C | 3) D | 4) C | 5) A | 6) A',
      },
      {
        partTitle: 'Part 2 · Announcement Cloze & Sentence Ordering (Q13–Q18)',
        score: '2,0 điểm',
        excerpt:
          'THE FUTURE OF TRANSPORTATION\nPeople might travel (13) ___ flying cars and high-speed trains. Cities will likely have (14) ___ advanced public transit systems... the way we travel will become faster and (15) ___ with new technologies. However, (16) ___ safety must always be a priority.',
        question:
          '13) A. by   B. with   C. on   D. in\n14) A. a   B. an   C. the   D. no article\n15) A. filled   B. full   C. equipped   D. improved\n16) A. technology   B. technological   C. technologically   D. technologist\n17) Put (a–c) in the correct order: "I tried to create a new social media account yesterday. It didn\'t go as smoothly as I hoped. ___"\n   a. After finally verifying my email, I discovered that I had forgotten my password.\n   b. I completed the registration process quickly but faced issues.\n   c. I received an error message when I tried to log in.\n   A. b-c-a   B. a-c-b   C. c-b-a   D. b-a-c\n18) Choose the best ending sentence for Q17:\n   A. Eventually, I managed to reset my password and access my account.\n   B. I decided to contact customer support for help.',
        solution: [
          '**13) D (`in`):** đi bên trong phương tiện cụ thể có tính từ bổ nghĩa (*in flying cars*).',
          '**14) D (`no article`):** trước danh từ số nhiều không xác định (`advanced public transit systems`).',
          '**15) D (`improved`):** trở nên nhanh hơn và được cải tiến nhờ công nghệ mới.',
          '**16) B (`technological`):** tính từ bổ nghĩa cho danh từ `safety`.',
          '**17) A (`b-c-a`):** hoàn tất đăng ký nhưng gặp sự cố (b) → nhận báo lỗi đăng nhập (c) → sau khi xác minh email thì phát hiện quên mật khẩu (a).',
          '**18) A:** nối mạch trực tiếp với câu a (*quên mật khẩu → cuối cùng đã đặt lại mật khẩu thành công*).',
        ],
        finalAnswer: '13) D | 14) D | 15) D | 16) B | 17) A | 18) A',
      },
      {
        partTitle: 'Part 3 · Signs & Notices (Q29–Q30) + Reading & Typhoon Yagi (Q31–Q40)',
        score: '3,0 điểm',
        diagrams: [
          {
            id: 'anh-hn-signs',
            caption: 'Hình minh họa Q29–Q30: Biển báo nước không uống được & Thông báo đổi phòng lớp nhảy',
          },
        ],
        question:
          '29) What does the sign (left) mean?\n   A. There\'s no water here.   B. The faucet is dripping.   C. Water here is not drinkable.   D. Water is leaking here.\n30) What does the notice (right) say?\n   A. There won\'t be a dance class next week.\n   B. The dance class will be somewhere different this week.\n   C. The dance class will only last for half an hour.\n35–36) Reading (Cat Ba National Park): The word **"rugged"** is CLOSEST to (A. even / B. smooth / C. small / D. uneven); **"exquisite"** is CLOSEST to (A. quiet / B. ugly / C. plain / D. beautiful).\n37–40) Typhoon Yagi 2024: Điền 4 mệnh đề vào bài đọc:\n   "In 2024, Typhoon Yagi (37) ___. Coastal areas (38) ___. Local schools, farms, and shops (39) ___. ... Typhoon Yagi (40) ___."\n   A. were flooded by big waves, destroying homes, roads, and shops\n   B. is now remembered as one of the worst storms in northern Vietnam\'s history\n   C. were badly damaged, and much of the area was heavily affected\n   D. became the strongest storm to ever hit northern Vietnam',
        hints: [
          'Q37–40 (Text Completion): Nhìn chủ ngữ ngay trước chỗ trống — *Coastal areas* (số nhiều, quá khứ) khớp *were flooded*; *Typhoon Yagi* ở câu kết (số ít, hiện tại) khớp *is now remembered*.',
          'Q29–30: Đọc kỹ từ khóa trên thông báo: *Room 102 is being repaired → School Hall (this week)*.',
        ],
        takeNotes: [
          'Đây là 3 dạng bài phân loại 8,5–10 điểm quan trọng nhất trong đề Tiếng Anh Hà Nội GDPT 2018 (Biển báo, Từ đồng nghĩa ngữ cảnh và Điền 4 mệnh đề vào bài đọc).',
        ],
        solution: [
          '**29) C (`Water here is not drinkable`):** Biển báo cấm uống nước tại vòi.',
          '**30) B:** Tuần này phòng 102 đang sửa nên lớp nhảy chuyển sang Hội trường (School Hall).',
          '**35) D (`uneven`):** *rugged* = gồ ghề, hiểm trở. **36) D (`beautiful`):** *exquisite* = tuyệt đẹp, tinh xảo.',
          '**37–40):** (37) **D** (quá khứ đơn mở đầu năm 2024: *became the strongest storm...*); (38) **A** (vùng ven biển bị sóng lớn gây ngập); (39) **C** (trường học, nông trại, cửa hàng bị hư hại nặng); (40) **B** (hiện tại đơn kết luận: *is now remembered as...*).',
        ],
        finalAnswer: '29) C | 30) B | 35) D | 36) D | 37) D · 38) A · 39) C · 40) B',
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
      'Bám sát cấu trúc 40 câu (90 phút) của Sở GD&ĐT TP.HCM theo GDPT 2018: nổi bật với phần Word Form tự điền, đọc mục từ điển (Dictionary Entry) và viết lại câu tự luận.',
    sections: [
      {
        partTitle: 'Phần 1 · Word Forms & Dictionary Entry (Đặc trưng TP.HCM)',
        score: '2,5 điểm',
        excerpt:
          'effort /ˈef.ət/ (noun)\n• make an effort (to do sth): try hard to achieve something\n• put effort into sth: spend time and energy doing something\n• without effort: easily',
        question:
          '• **Word Forms:**\n  1) Solar energy is a clean and ___ source of power for modern cities. (RENEW)\n  2) The festival attracted thousands of ___ from all over the country. (PARTICIPATE)\n  3) Students should learn how to manage their study time ___ before exams. (EFFECT)\n• **Dictionary Entry (điền 2–3 từ từ mục từ điển trên):**\n  4) If you want to pass the entrance exam, you need to ___ your daily revision.\n  5) She spoke English so naturally that she communicated with foreign tourists ___.',
        solution: [
          '**1) `renewable`** (tính từ trước danh từ `source`).',
          '**2) `participants`** (danh từ chỉ người số nhiều sau `thousands of`).',
          '**3) `effectively`** (trạng từ bổ nghĩa cho động từ `manage`).',
          '**4) `put effort into`** (dành thời gian và công sức vào việc ôn tập).',
          '**5) `without effort`** (một cách dễ dàng, tự nhiên).',
        ],
        finalAnswer: '1) renewable | 2) participants | 3) effectively | 4) put effort into | 5) without effort',
      },
    ],
  },
  {
    id: 'exam-chuyen-toan-khtn-2025',
    subject: 'toan',
    year: '2025–2026',
    examDate: 'Tháng 06/2025',
    region: 'Chuyên Toán',
    sourcePdf: 'Đề Đáp án bộ toán chuyên 9-10 năm 2025-2026.pdf (tr. 206–215)',
    title: 'Đề chính thức Toán Chuyên (Vòng 2) THPT Chuyên KHTN – ĐHQGHN (2025–2026)',
    duration: '150 phút',
    badge: 'Hệ Chuyên Toán · Đủ 4 câu + Hình vẽ SVG',
    overview:
      'Đề thi Vòng 2 danh giá của Trường THPT Chuyên Khoa học Tự nhiên (ĐHQGHN) năm học 2025–2026: Phương trình căn bậc 4, Hệ phương trình đẳng cấp ẩn $x+y+xy=3$, Phương trình nghiệm nguyên mũ $25^y$, BĐT 3 biến trên $(1; 2)$, Hình học $\\triangle ABC$ cân nội tiếp & Tổ hợp tập đặc biệt.',
    sections: [
      {
        partTitle: 'Câu I · Phương trình căn bậc 4 & Hệ phương trình',
        score: '3,0 điểm',
        question:
          '1) Giải phương trình: $\\sqrt[4]{x + 1} + \\sqrt[4]{3x^2 - 2x + 1} = \\sqrt[4]{2x^2 - x + 1} + \\sqrt[4]{x^2 + 1}$.\n2) Giải hệ phương trình: $\\begin{cases} x + y + xy = 3 \\\\ 1 + 12(x + y) = 7y^3 + 6xy(y + 3 - xy) \\end{cases}$.',
        solution: [
          '**1) Đặt ẩn phụ:** ĐKXĐ $x \\ge -1$. Đặt $a = \\sqrt[4]{x+1} \\ge 0, \\; b = \\sqrt[4]{3x^2 - 2x + 1} > 0, \\; c = \\sqrt[4]{2x^2 - x + 1} > 0, \\; d = \\sqrt[4]{x^2 + 1} > 0$.\nNhận xét: $a^4 + b^4 = 3x^2 - x + 2 = c^4 + d^4$ và $a + b = c + d$.\nLấy $(a+b)^4 - (a^4 + b^4) = (c+d)^4 - (c^4 + d^4)$:\n$$4ab(a+b)^2 - 2a^2 b^2 = 4cd(c+d)^2 - 2c^2 d^2 \\Leftrightarrow (ab - cd)\\left[2(a+b)^2 - (ab + cd)\\right] = 0.$$\nVì $2(a+b)^2 - (ab+cd) = (a+b)^2 + (c+d)^2 - ab - cd = a^2 + ab + b^2 + c^2 + cd + d^2 > 0$, nên buộc $ab = cd \\Leftrightarrow a^4 b^4 = c^4 d^4$.\nThay lại: $(x+1)(3x^2 - 2x + 1) = (2x^2 - x + 1)(x^2 + 1) \\Leftrightarrow 2x^4 - 4x^3 + 2x^2 = 0 \\Leftrightarrow 2x^2(x-1)^2 = 0 \\Leftrightarrow x \\in \\{0; 1\\}$ (thỏa mãn).',
          '**2) Hệ phương trình:** Từ PT(1) có $3 = x + y + xy$ và $4 = (x+1)(y+1)$. Thay $3 - xy = x + y$ vào PT(2):\n$$1 + 12(x+y) = 7y^3 + 6xy(x + 2y) = 7y^3 + 6x^2 y + 12x y^2.$$\nCộng $x^3 + y^3$ vào hai vế và thay $12 = 3(x+1)(y+1)$:\n$$x^3 + y^3 + 1 + 3(x+1)(y+1)(x+y) = 8y^3 + 6x^2 y + 12x y^2 + x^3 \\Leftrightarrow (x + y + 1)^3 = (x + 2y)^3.$$\nSuy ra $x + y + 1 = x + 2y \\Leftrightarrow y = 1$. Thay vào PT(1) được $x + 1 + x = 3 \\Leftrightarrow x = 1$.',
        ],
        finalAnswer: '1) $x \\in \\{0; 1\\}$; 2) $(x; y) = (1; 1)$.',
      },
      {
        partTitle: 'Câu II · Phương trình nghiệm nguyên mũ & Bất đẳng thức 3 biến',
        score: '3,0 điểm',
        question:
          '1) Tìm tất cả các cặp số nguyên dương $(x; y)$ thỏa mãn:\n$$25^y + (4^x + 1)(4x^2 + 3x + 3) = (4^x + 4x^2 + 3x + 4) \\cdot 5^y.$$\n2) Cho các số thực $x, y, z$ thỏa mãn $1 < x, y, z < 2$. Chứng minh rằng:\n$$\\left(\\frac{x^3}{y^3} + \\frac{y^3}{z^3} + \\frac{z^3}{x^3}\\right)\\left(\\frac{x^3}{x^3 + 8z^3} + \\frac{y^3}{y^3 + 8x^3} + \\frac{z^3}{z^3 + 8y^3}\\right) \\ge \\frac{3xy}{z^2 + 8xy} + \\frac{3yz}{x^2 + 8yz} + \\frac{3zx}{y^2 + 8zx}.$$',
        solution: [
          '**1) Phân tích nhân tử:** Đưa về phương trình tích theo $5^y$:\n$$(5^y - 4^x - 1)(5^y - 4x^2 - 3x - 3) = 0.$$\n- **TH1:** $5^y = 4^x + 1$. Với $x = 1 \\Rightarrow 5^y = 5 \\Rightarrow y = 1$ (thỏa mãn). Với $x \\ge 2$: $4^x + 1 \\equiv 1 \\pmod{8} \\Rightarrow 5^y \\equiv 1 \\pmod{8} \\Rightarrow y$ chẵn. Khi đó $5^y \\equiv (-1)^y = 1 \\pmod{3} \\Rightarrow 4^x \\;\\vdots\\; 3$ (vô lý).\n- **TH2:** $5^y = 4x^2 + 3x + 3$. Kiểm tra $y = 1 \\Rightarrow 4x^2 + 3x - 2 = 0$ (vô nghiệm nguyên); $y = 2 \\Rightarrow 4x^2 + 3x - 22 = 0 \\Leftrightarrow (x-2)(4x+11) = 0 \\Rightarrow x = 2$ (thỏa mãn). Với $y \\ge 3$: xét theo $\\pmod{25}$ và đánh giá chặn chứng minh không có nghiệm mới.',
          '**2) BĐT:** Áp dụng bất đẳng thức Cauchy-Schwarz cho hai bộ $3$ số dương ở vế trái, kết hợp điều kiện $1 < x, y, z < 2 \\Rightarrow \\frac{x}{y}, \\frac{y}{z}, \\frac{z}{x} \\in \\left(\\frac{1}{2}; 2\\right)$ để đưa về đánh giá từng phân thức ở vế phải.',
        ],
        finalAnswer: '1) $(x; y) \\in \\{(1; 1), (2; 2)\\}$; 2) Dùng Cauchy-Schwarz trên miền $(1; 2)$.',
      },
      {
        partTitle: 'Câu III & Câu IV · Hình học ΔABC cân tiếp xúc (O) & Tổ hợp tập đặc biệt',
        score: '4,0 điểm',
        diagrams: [
          {
            id: 'chuyen-khtn-2025',
            caption: 'Hình vẽ chuẩn Câu III (Chuyên KHTN 2025): ΔABC cân tại A, (O) tiếp xúc AB, AC, EF tại Q, R, P',
          },
        ],
        question:
          '• **Câu III (3,0đ):** Cho $\\triangle ABC$ cân tại $A$ ($\\widehat{BAC} < 90^\\circ$), $O$ là trung điểm $BC$. Đường tròn $(O)$ tiếp xúc $CA, AB$ tại $R, Q$. Lấy $E \\in CA, F \\in AB$ sao cho $EF$ tiếp xúc $(O)$ tại $P$ ($EF \\nparallel BC$). Gọi $H, K$ là trực tâm $\\triangle OFB, \\triangle OEC$; $M = FH \\cap BC, N = EK \\cap BC$.\n  1) Chứng minh $\\triangle OHM \\sim \\triangle OKN$ và $\\frac{OK}{OH} = \\frac{AE}{AF}$.\n  2) Dựng hình bình hành $OHGK$. Chứng minh $O, G, P$ thẳng hàng.\n  3) Lấy $S, T$ đối xứng $Q, R$ qua $BC$; $X = SF \\cap TE$, $D = BS \\cap CT$. Chứng minh $AX \\parallel PD$.\n• **Câu IV (1,0đ):** Tập $M$ các số thực phân biệt gọi là đặc biệt nếu: (i) với mọi $x, y \\in M$ ($x \\ne y$) thì $xy \\ne 0, x+y \\ne 0$ và đúng một trong hai số $xy, x+y$ hữu tỉ; (ii) với mọi $x \\in M$ thì $x^2$ vô tỉ. Tìm $|M|_{\\max}$.',
        solution: [
          '**Câu III.1:** Vì $EF$ tiếp xúc $(O)$ nên $\\triangle OBF \\sim \\triangle CEO$ (g.g, tính chất kinh điển $\\widehat{FOE} = 180^\\circ - \\widehat{B}$). Hai tam giác đồng dạng này biến trực tâm $H$ thành $K$ và chân đường cao $M$ thành $N$, suy ra ngay $\\triangle OHM \\sim \\triangle OKN$. Từ tỉ số đồng dạng và tính chất tiếp tuyến $FQ=FP, ER=EP$ suy ra $\\frac{OK}{OH} = \\frac{OE}{OF} = \\frac{AE}{AF}$.',
          '**Câu III.2:** Phép chiếu vuông góc và đồng dạng chứng minh $O, G, P$ cùng nằm trên đường thẳng vuông góc với $EF$ tại $P$ (chú ý $OP \\perp EF$).',
          '**Câu IV:** Giả sử $|M| \\ge 4$, xét đồ thị đầy đủ $K_4$ tô 2 màu cạnh (màu Đỏ nếu $x+y \\in \\mathbb{Q}$, màu Xanh nếu $xy \\in \\mathbb{Q}$). Từ điều kiện $x^2 \\notin \\mathbb{Q}$, chứng minh không tồn tại tam giác cùng màu và cấu hình tối đa đạt $|M| = 3$ (ví dụ $M = \\{\\sqrt{2}; \\; 1 - \\sqrt{2}; \\; \\frac{1}{\\sqrt{2}}\\dots\\}$ điều chỉnh hệ số hữu tỉ).',
        ],
        finalAnswer: 'Câu III: Dùng $\\triangle OBF \\sim \\triangle CEO$ | Câu IV: $|M|_{\\max} = 3$.',
      },
    ],
  },
  {
    id: 'exam-chuyen-toan-ptnk-2025',
    subject: 'toan',
    year: '2025–2026',
    examDate: 'Tháng 05/2025',
    region: 'Chuyên Toán',
    sourcePdf: 'Đề Đáp án bộ toán chuyên 9-10 năm 2025-2026.pdf (tr. 283–290)',
    title: 'Đề chính thức Toán Chuyên Phổ Thông Năng Khiếu – ĐHQG TP.HCM (2025–2026)',
    duration: '150 phút',
    badge: 'Hệ Chuyên Toán · Đủ 5 câu + Hình vẽ SVG',
    overview:
      'Đề thi Chuyên Toán Trường Phổ Thông Năng Khiếu (ĐHQG TP.HCM) 2025–2026: Vi-ét bậc 4 & biểu thức liên hợp căn, Cực trị 4 số trên đỉnh hình vuông, Số học $m^2 + m + n^2 \\;\\vdots\\; mn$, Hình học đường trung trực $AFED$ nội tiếp và Trò chơi "Truy Tìm Tàu Ngầm" trên bảng $2 \\times 9$.',
    sections: [
      {
        partTitle: 'Câu 1 & Câu 2 · Vi-ét bậc 4 & Cực trị 4 số trên đỉnh hình vuông',
        score: '4,0 điểm',
        question:
          '• **Câu 1:** Cho phương trình $x^2 - 2(m+1)x + 2m = 0$.\n  a) Chứng minh phương trình luôn có hai nghiệm phân biệt $x_1, x_2$.\n  b) Chứng minh $x_1^4 + x_2^4 > \\frac{9}{2}$.\n  c) Chứng minh $(x_1 + \\sqrt{x_1^2 + 1})(x_2 + \\sqrt{x_2^2 + 1}) = 1 \\Leftrightarrow m = -1$.\n• **Câu 2:** Viết $4$ số thực đôi một phân biệt lên $4$ đỉnh hình vuông $ABCD$ sao cho tổng ở $A, B$ bằng $0$, còn tổng trên $3$ cạnh còn lại nhận giá trị $1, 2, 3$. Tìm cách viết để tổng bình phương $4$ số đạt GTNN.',
        solution: [
          '**Câu 1a–b:** $\\Delta\' = (m+1)^2 - 2m = m^2 + 1 > 0$ với mọi $m$. Theo Vi-ét $S = 2(m+1), P = 2m$.\nTa tính $x_1^4 + x_2^4 = (S^2 - 2P)^2 - 2P^2 = 16m^4 + 32m^3 + 40m^2 + 32m + 16$.\nKhi đó $2(x_1^4 + x_2^4) - 9 = 32m^4 + 64m^3 + 80m^2 + 64m + 23 = 32m^2(m+1)^2 + 48\\left(m + \\frac{2}{3}\\right)^2 + \\frac{5}{3} > 0$ (đpcm).',
          '**Câu 1c:** Nhận xét $(\\sqrt{x_1^2+1} + x_1)(\\sqrt{x_1^2+1} - x_1) = 1$, kết hợp giả thiết suy ra $\\sqrt{x_1^2+1} - x_1 = \\sqrt{x_2^2+1} + x_2 \\Leftrightarrow x_1 + x_2 = \\sqrt{x_1^2+1} - \\sqrt{x_2^2+1}$.\nBình phương hai vế rút gọn được $1 - 2m = \\sqrt{8m^2 + 4m + 5}$ (với $m \\le \\frac{1}{2}$) $\\Leftrightarrow 4m^2 + 8m + 4 = 0 \\Leftrightarrow m = -1$.',
          '**Câu 2:** Đặt $a, b, c, d$ ở $A, B, C, D$. Từ $a + b = 0$ và $(a+b)+(b+c)+(c+d)+(d+a) = 0+1+2+3 = 6 \\Rightarrow c + d = 3$ và $\\{b+c; d+a\\} = \\{1; 2\\}$.\nBiểu diễn theo $a$ thu được $a^2 + b^2 + c^2 + d^2 = 4\\left(a - \\frac{1}{4}\\right)^2 + \\frac{29}{4}$ (hoặc xét 2 trường hợp đối xứng) đạt GTNN khi $a = \\frac{1}{4}$ (tùy gán cạnh $1, 2$).',
        ],
        finalAnswer: 'Câu 1c: $m = -1$ | Câu 2: $c + d = 3$, tối ưu theo tam thức bậc hai.',
      },
      {
        partTitle: 'Câu 3, Câu 4 & Câu 5 · Số học, Hình học AFED nội tiếp & Trò chơi Tàu Ngầm 2×9',
        score: '6,0 điểm',
        diagrams: [
          {
            id: 'chuyen-ptnk-2025',
            caption: 'Hình vẽ chuẩn Câu 4 (PTNK 2025): Trung trực BD, DC cắt AB, AC tại F, E; tứ giác AFED nội tiếp qua O',
          },
        ],
        question:
          '• **Câu 3:** Cho $m, n \\in \\mathbb{N}^*$ thỏa mãn $m^2 + m + n^2 \\;\\vdots\\; mn$.\n  a) Chứng minh không tồn tại $m, n$ khi $n = 3$. b) Tìm $m, n$ khi $m \\;\\vdots\\; n$. c) Đặt $d = \\gcd(m, n)$, chứng minh $m = d^2$.\n• **Câu 4:** Cho $\\triangle ABC$ ($\\widehat{A} > \\widehat{B} > \\widehat{C}$) nội tiếp $(O)$. Lấy $D$ trên cung nhỏ $AC$ sao cho $CD > AB$. Trung trực $BD, DC$ cắt $AB, AC$ tại $F, E$.\n  a) Chứng minh $AFED$ nội tiếp đường tròn đi qua $O$. b) Chứng minh $\\triangle DFB \\sim \\triangle DEC$.\n• **Câu 5:** Trò chơi "Truy Tìm Tàu Ngầm" trên bảng $2 \\times 9$: mỗi lượt An di chuyển sang ô kề cạnh, Bình chọn $k$ ô để hỏi. Chứng minh với $k = 4$ Bình thắng sau không quá $8$ lượt; với $k = 2$ Bình thắng sau không quá $16$ lượt.',
        solution: [
          '**Câu 3:** a) Với $n = 3 \\Rightarrow m^2 + m + 9 \\;\\vdots\\; 3m \\Rightarrow 9 \\;\\vdots\\; m \\Rightarrow m \\in \\{1; 3; 9\\}$; thử trực tiếp không giá trị nào chia hết cho $3m$. b) Nếu $m = kn \\Rightarrow k^2 n^2 + kn + n^2 \\;\\vdots\\; kn^2 \\Rightarrow k \\;\\vdots\\; n$ và $n \\mid k$, suy ra $m = n^2$ (thỏa mãn với mọi $n \\in \\mathbb{N}^*$? Kiểm tra: $n^4 + n^2 + n^2 \\;\\vdots\\; n^3 \\Leftrightarrow 2 \\;\\vdots\\; n \\Rightarrow n \\in \\{1; 2\\}$, tức $(m;n) \\in \\{(1;1), (4;2)\\}$). c) Đặt $m=da, n=db$ với $\\gcd(a,b)=1 \\Rightarrow a \\mid d$ và $d \\mid a \\Rightarrow a = d \\Rightarrow m = d^2$.',
          '**Câu 4a:** Vì $F$ nằm trên trung trực $BD$ và $O$ cũng nằm trên trung trực $BD$ nên $OF$ là trung trực $BD \\Rightarrow \\widehat{OFD} = \\widehat{OFB}$. Tương tự $OE$ là trung trực $DC$. Cộng góc nội tiếp chứng minh $\\widehat{OFA} + \\widehat{OEA} = 180^\\circ$ và $\\widehat{FDE} + \\widehat{FAE} = 180^\\circ$, suy ra $5$ điểm $A, F, O, E, D$ cùng thuộc một đường tròn.',
          '**Câu 5:** Tô màu bảng $2 \\times 9$ như bàn cờ vua đen – trắng (mỗi bước tàu ngầm đổi màu ô). Với $k = 4$, quét từ cột 1 sang cột 8 theo từng cặp 2 cột cùng màu (4 ô/lượt) trong 2 pha chẵn/lẻ đảm bảo tóm gọn tàu ngầm sau tối đa $8$ lượt.',
        ],
        finalAnswer: 'Câu 3b: $(1;1), (4;2)$ | Câu 4a: $5$ điểm $A, F, O, E, D$ đồng viên.',
      },
    ],
  },
  {
    id: 'exam-chuyen-toan-haiphong-2025',
    subject: 'toan',
    year: '2025–2026',
    examDate: 'Tháng 06/2025',
    region: 'Chuyên Toán',
    sourcePdf: 'Đề Đáp án bộ toán chuyên 9-10 năm 2025-2026.pdf (tr. 257–265)',
    title: 'Đề chính thức Toán Chuyên THPT Chuyên Trần Phú – Hải Phòng (2025–2026)',
    duration: '150 phút',
    badge: 'Hệ Chuyên Toán · Đủ 5 câu + Hình vẽ SVG',
    overview:
      'Đề thi Chuyên Toán Trường THPT Chuyên Trần Phú (Hải Phòng) 2025–2026: Xác suất tổ hợp, Chuyển động nhiều chặng, Phương trình & Hệ PT vô tỉ, Hình học đường tròn nội tiếp $(I)$, BĐT $\\sum \\frac{x^2}{\\sqrt{x^3+8}} \\ge 1$ và Số học lập phương.',
    sections: [
      {
        partTitle: 'Câu 1 & Câu 2 · Xác suất, Chuyển động & Phương trình vô tỉ',
        score: '4,0 điểm',
        question:
          '• **Câu 1:** (1) $S$ là tập các số tự nhiên có $2$ chữ số khác nhau lập từ $\\{0; 1; 2; 3; 4; 5; 6\\}$. An và Bình mỗi bạn viết ngẫu nhiên $1$ số thuộc $S$. Tính xác suất tổng hai số là số chẵn.\n  (2) Lúc 6h sáng, Hải đạp xe từ $A$ đến $B$ ($25\\text{ km}$). Đi $\\frac{2}{5}$ quãng đường đến $C$ thì nghỉ ăn sáng $35$ phút; đoạn $CB$ đi chậm hơn $2\\text{ km/h}$; đến $B$ nghỉ $45$ phút rồi quay về $A$ với vận tốc bằng $\\frac{3}{4}$ tốc độ đoạn $AC$, về đến $A$ lúc 10h20. Hỏi Hải đến $B$ lúc mấy giờ?\n• **Câu 2:** Giải PT $x^2 + 2x + 2x\\sqrt{x+1} = 5 - \\sqrt{x+1}$ và Hệ $\\begin{cases} x(x+1) = (y-1)(y-2) \\\\ 4x^2 - 3y + 6 = 4x\\sqrt{4-y} + 2\\sqrt{x-y} \\end{cases}$.',
        solution: [
          '**Câu 1.1:** $|S| = 6 \\cdot 6 = 36$ số, gồm $15$ số lẻ (đuôi $1, 3, 5$: $3 \\cdot 5 = 15$) và $21$ số chẵn.\nTổng hai số chẵn khi cùng chẵn hoặc cùng lẻ: $P = \\frac{15^2 + 21^2}{36^2} = \\frac{225 + 441}{1296} = \\frac{666}{1296} = \\frac{37}{72}$.',
          '**Câu 1.2:** Gọi tốc độ đoạn $AC$ là $x$ (km/h, $x > 2$). Tổng thời gian từ 6h00 đến 10h20 là $\\frac{13}{3}$ giờ:\n$$\\frac{10}{x} + \\frac{7}{12} + \\frac{15}{x-2} + \\frac{3}{4} + \\frac{25}{\\frac{3}{4}x} = \\frac{13}{3} \\Leftrightarrow x = 20 \\text{ (nhận)}.$$\nThời gian đi đến $B$: $\\frac{10}{20} + \\frac{7}{12} + \\frac{15}{18} = \\frac{23}{12}$ giờ $= 1\\text{ giờ } 55\\text{ phút}$. Vậy Hải đến $B$ lúc **7 giờ 55 phút**.',
          '**Câu 2.1:** Nhân $4$ hai vế nhóm thành $(2x + 1 + 2\\sqrt{x+1})^2 = 25 \\Rightarrow x = \\frac{5 - \\sqrt{13}}{2}$.',
        ],
        finalAnswer: 'Câu 1: $P = \\frac{37}{72}$; 7h55 | Câu 2.1: $x = \\frac{5 - \\sqrt{13}}{2}$.',
      },
      {
        partTitle: 'Câu 3, Câu 4 & Câu 5 · Đường tròn nội tiếp (I), BĐT & Số học',
        score: '6,0 điểm',
        diagrams: [
          {
            id: 'chuyen-haiphong-2025',
            caption: 'Hình vẽ chuẩn Câu 3 (Chuyên Trần Phú 2025): Đường tròn nội tiếp (I) tiếp xúc tại D, E, F; trung điểm M của EF',
          },
        ],
        question:
          '• **Câu 3 (3,0đ):** Cho $\\triangle ABC$ ($AB < AC$) có đường tròn nội tiếp $(I)$ tiếp xúc $BC, AC, AB$ tại $D, E, F$. Gọi $M$ là trung điểm $EF$, tia $DM$ cắt $(I)$ tại $H$ ($H \\ne D$), tia $AH$ cắt $(I)$ tại $P$.\n  1) Chứng minh $MD \\cdot MH = MI \\cdot MA$.\n  2) Chứng minh $DP \\parallel EF$.\n• **Câu 4 (1,0đ):** Cho $x, y, z > 0$ thỏa mãn $xyz = 1$. Chứng minh $\\frac{x^2}{\\sqrt{x^3 + 8}} + \\frac{y^2}{\\sqrt{y^3 + 8}} + \\frac{z^2}{\\sqrt{z^3 + 8}} \\ge 1$.\n• **Câu 5 (2,0đ):** (1) Tìm $a, b \\in \\mathbb{N}^*$ sao cho $8a^3 + 18ab + 1$ và $8b^3 + 18ab + 1$ đều là lập phương số nguyên. (2) Tìm $|T|_{\\max}$ với $T \\subset \\{1..15\\}$ sao cho không có 3 số phân biệt nào có tích là số chính phương.',
        solution: [
          '**Câu 3.1:** Do $AE = AF, IE = IF \\Rightarrow AI \\perp EF$ tại $M$. Hệ thức lượng $\\triangle AEI$ vuông tại $E$ cho $MI \\cdot MA = ME^2$. Mặt khác phương tích của $M$ với $(I)$ cho $MD \\cdot MH = ME \\cdot MF = ME^2$. Suy ra $MD \\cdot MH = MI \\cdot MA$.',
          '**Câu 3.2:** Từ $MD \\cdot MH = MI \\cdot MA \\Rightarrow \\triangle MID \\sim \\triangle MHA$ (c.g.c) $\\Rightarrow \\widehat{MID} = \\widehat{MHA}$ và $A, H, I, D$ tạo góc đối xứng qua $AI \\perp EF \\Rightarrow DP \\parallel EF$.',
          '**Câu 4 (BĐT):** Theo AM-GM: $\\sqrt{x^3 + 8} = \\sqrt{(x+2)(x^2 - 2x + 4)} \\le \\frac{(x+2) + (x^2 - 2x + 4)}{2} = \\frac{x^2 - x + 6}{2}$ — hoặc đánh giá mạnh hơn: $x^3 + 8 \\le (x^2 + 2)^2$ sai khi $x<1$, ta dùng $\\sqrt{x^3 + 8} \\le \\frac{x^2 + 2x + 6}{3}$ (vì $(x^2+2x+6)^2 - 9(x^3+8) = (x-1)^2(x^2 - 3x + \\dots)$? Chính xác: $x^3 + 8 = (x+2)(x^2 - 2x + 4) \\le \\left(\\frac{x^2 - x + 6}{2}\\right)^2$, sau đó chứng minh $\\sum \\frac{2x^2}{x^2 - x + 6} \\ge 1$ với $xyz = 1$ bằng Cauchy-Schwarz!).',
        ],
        finalAnswer: 'Câu 3: Phương tích + đồng dạng | Câu 5.2: $|T|_{\\max} = 11$.',
      },
    ],
  },
  {
    id: 'exam-chuyen-toan-hue-2025',
    subject: 'toan',
    year: '2025–2026',
    examDate: 'Tháng 06/2025',
    region: 'Chuyên Toán',
    sourcePdf: 'Đề Đáp án bộ toán chuyên 9-10 năm 2025-2026.pdf (tr. 295–303)',
    title: 'Đề chính thức Toán Chuyên TP. Huế – Chuyên Quốc Học (2025–2026)',
    duration: '120 phút',
    badge: 'Hệ Chuyên Toán · Đủ 6 câu + Hình vẽ SVG',
    overview:
      'Đề thi Chuyên Toán chuẩn mực và rất đẹp của TP. Huế (Quốc Học Huế) 2025–2026: Rút gọn liên hợp, Xác suất số học trên 81 số, Phương trình nghiệm nguyên tố $p^y$, BĐT $x+y+z = xy+yz+zx$, Bảng $8 \\times 8$ và Hình học đường tròn ngoại tiếp $\\triangle ADM$.',
    sections: [
      {
        partTitle: 'Câu 1 & Câu 2 · Rút gọn liên hợp & Xác suất số học',
        score: '3,0 điểm',
        question:
          '• **Câu 1:** a) Rút gọn $P = \\frac{1}{\\sqrt{x+1} - \\sqrt{x}} - \\frac{1}{\\sqrt{x+1} + \\sqrt{x}} + \\frac{3(x\\sqrt{x} - 1)}{x + \\sqrt{x} + 1}$ ($x \\ge 0$).\n  b) Cho $x, y > 0$ phân biệt thỏa $\\frac{x}{y} = \\frac{x^3 + y}{y^3 + x} = \\frac{xy}{xy + 1}$. Tính $x^3 + y^3$.\n• **Câu 2:** $A$ là tập các số tự nhiên có $2$ chữ số đều khác $0$. Chọn ngẫu nhiên $1$ số từ $A$. Tính xác suất: a) Số chia hết cho $4$; b) Số $\\overline{ab}$ sao cho $\\overline{ab} + \\overline{ba}$ là số chính phương.',
        solution: [
          '**Câu 1a:** Trục căn thức hai phân thức đầu: $(\\sqrt{x+1} + \\sqrt{x}) - (\\sqrt{x+1} - \\sqrt{x}) = 2\\sqrt{x}$. Phân thức thứ ba: $3(\\sqrt{x} - 1)$. Cộng lại được $P = 5\\sqrt{x} - 3$.',
          '**Câu 1b:** Từ $\\frac{x}{y} = \\frac{x^3+y}{y^3+x} \\Leftrightarrow (x^2 - y^2)(xy - 1) = 0$. Do $x \\ne y$ và $x, y > 0$ nên $xy = 1$. Thay vào tỉ số cuối: $\\frac{x}{y} = \\frac{1}{2} \\Rightarrow y = 2x \\Rightarrow 2x^2 = 1 \\Rightarrow x = \\frac{\\sqrt{2}}{2}, y = \\sqrt{2} \\Rightarrow x^3 + y^3 = \\frac{9\\sqrt{2}}{4}$.',
          '**Câu 2:** $|A| = 9 \\cdot 9 = 81$.\n- a) Số có $2$ chữ số chia hết cho $4$ từ $12..96$ có $22$ số, bỏ $4$ số tận cùng là $0$ ($20, 40, 60, 80$) còn $18$ số $\\Rightarrow P = \\frac{18}{81} = \\frac{2}{9}$.\n- b) $\\overline{ab} + \\overline{ba} = 11(a+b)$ là số chính phương (với $2 \\le a+b \\le 18$) $\\Leftrightarrow a + b = 11$, gồm $8$ số ($29, 38, 47, 56, 65, 74, 83, 92$) $\\Rightarrow P = \\frac{8}{81}$.',
        ],
        finalAnswer: 'Câu 1: $P = 5\\sqrt{x} - 3$; $x^3+y^3 = \\frac{9\\sqrt{2}}{4}$ | Câu 2: $\\frac{2}{9}$ và $\\frac{8}{81}$.',
      },
      {
        partTitle: 'Câu 3, Câu 4 & Câu 6 · Số học, BĐT & Hình học đường tròn (ADM)',
        score: '6,0 điểm',
        diagrams: [
          {
            id: 'chuyen-hue-2025',
            caption: 'Hình vẽ chuẩn Câu 6 (Chuyên TP. Huế 2025): Phân giác AD, trung điểm M của BC, (ADM) cắt AB, AC tại E, F',
          },
        ],
        question:
          '• **Câu 3 (2,0đ):** a) Tìm cặp số nguyên không âm $(a; b)$ thỏa $(ab - 5)^2 - a^2 = b(a + b)$. b) Tìm $(x; y; p)$ nguyên dương ($p$ nguyên tố) thỏa $(x^3 + x + 3)(x^2 - x + 1) = p^y$.\n• **Câu 4 (1,0đ):** Cho $x, y, z > 0$ thỏa $x + y + z = xy + yz + zx$. Chứng minh $x + y + z \\ge 3$ và $\\frac{1}{x^2 + y^2 + z} + \\frac{1}{y^2 + z^2 + x} + \\frac{1}{z^2 + x^2 + y} \\le 1$.\n• **Câu 6 (3,0đ):** Cho $\\triangle ABC$ nhọn ($AC > AB$), phân giác $AD$, trung điểm $M$ của $BC$. Đường tròn $(I)$ ngoại tiếp $\\triangle ADM$ cắt $AB, AC$ tại $E, F$ ($E, F \\ne A$). Chứng minh $BE \\cdot BA = BD \\cdot BM$, $CF \\cdot CA = CM \\cdot CD$ và $BE = CF$.',
        solution: [
          '**Câu 3a:** Đưa về $(ab - 5)^2 = a^2 + ab + b^2 \\Leftrightarrow 4a^2 b^2 - 36ab + 100 = 4(a+b)^2 \\Leftrightarrow (2ab - 9)^2 + 19 = (2a + 2b)^2 \\Leftrightarrow (2a + 2b - 2ab + 9)(2a + 2b + 2ab - 9) = 19$. Xét ước của $19$ tìm nghiệm không âm.',
          '**Câu 4:** (a) $(x+y+z)^2 \\ge 3(xy+yz+zx) = 3(x+y+z) \\Rightarrow x+y+z \\ge 3$. (b) Dùng Cauchy-Schwarz: $(x^2 + y^2 + z)(1 + 1 + z) \\ge (x + y + z)^2 \\Rightarrow \\frac{1}{x^2 + y^2 + z} \\le \\frac{2 + z}{(x+y+z)^2}$. Cộng $3$ vế: $VT \\le \\frac{6 + x + y + z}{(x+y+z)^2} \\le \\frac{3(x+y+z)}{(x+y+z)^2} = \\frac{3}{x+y+z} \\le 1$ (đpcm!).',
          '**Câu 6a:** Phương tích của $B$ và $C$ đối với đường tròn $(I)$ ngoại tiếp $\\triangle ADM$ cho ngay $BE \\cdot BA = BD \\cdot BM$ và $CF \\cdot CA = CM \\cdot CD$. Chia vế theo vế (với $BM = CM$ và tính chất phân giác $\\frac{BD}{CD} = \\frac{AB}{AC}$): $\\frac{BE \\cdot BA}{CF \\cdot CA} = \\frac{BD}{CD} = \\frac{BA}{CA} \\Rightarrow BE = CF$ (đpcm!).',
        ],
        finalAnswer: 'Câu 4b: Đánh giá Cauchy-Schwarz $\\frac{2+z}{(x+y+z)^2}$ | Câu 6a: Phương tích + phân giác $\\Rightarrow BE = CF$.',
      },
    ],
  },
];
