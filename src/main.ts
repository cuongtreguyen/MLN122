import './style.css';

// ═══════════════════════════════════════════════════
//  DATA
// ═══════════════════════════════════════════════════

const MEMBERS = [
  'Nguyễn Văn Cương',
  'Nguyễn Văn Minh',
  'Châu Thành Đạt',
  'Nguyễn Minh Hiếu',
];

const SECTIONS = [
  { id: 'cover', label: 'Trang bìa' },
  { id: 'phan-1', label: 'Khái quát CMCN' },
  { id: 'phan-2', label: 'Lịch sử CMCN' },
  { id: 'phan-3', label: 'Mô hình CNH' },
  { id: 'phan-4', label: 'CNH, HĐH ở VN' },
  { id: 'phan-5', label: 'Tiến trình & Thành tựu' },
  { id: 'phan-6', label: 'Thách thức' },
  { id: 'phan-7', label: 'Video Tổng Kết' },
];

const REVOLUTIONS = [
  {
    id: 'cmcn1', label: 'Lần thứ 1',
    items: [
      { year: 'Thế kỷ XVIII – giữa thế kỷ XIX', title: 'Bắt đầu tại Anh', body: 'Khởi đầu từ ngành dệt, chuyển đổi từ lao động thủ công sang sử dụng máy móc.' },
      { year: 'Động lực chính', title: 'Năng lượng nước và hơi nước', body: 'Đánh dấu bước ngoặt lớn trong sản xuất cơ khí, thay thế sức người và súc vật.' },
    ]
  },
  {
    id: 'cmcn2', label: 'Lần thứ 2',
    items: [
      { year: 'Cuối thế kỷ XIX – đầu thế kỷ XX', title: 'Kỷ nguyên điện và cơ khí', body: 'Ứng dụng năng lượng điện vào sản xuất, thay đổi quy mô và tốc độ.' },
      { year: 'Đặc trưng', title: 'Tự động hóa cục bộ', body: 'Hình thành dây chuyền lắp ráp hàng loạt, tiêu biểu như dây chuyền ô tô Henry Ford.' },
    ]
  },
  {
    id: 'cmcn3', label: 'Lần thứ 3',
    items: [
      { year: 'Từ 1960 – cuối thế kỷ XX', title: 'Kỷ nguyên CNTT', body: 'Sự ra đời của máy tính, vi mạch và internet đưa nhân loại vào kỷ nguyên thông tin.' },
      { year: 'Đặc trưng', title: 'Tự động hóa sản xuất', body: 'Sử dụng robot công nghiệp và hệ thống điều khiển tĩnh, giảm can thiệp của con người.' },
    ]
  },
  {
    id: 'cmcn4', label: 'CMCN 4.0',
    ledger: [
      { num: 'AI', label: 'Trí tuệ nhân tạo (Artificial Intelligence)' },
      { num: 'Big Data', label: 'Dữ liệu lớn và Internet vạn vật (IoT)' },
      { num: 'In 3D', label: 'Công nghệ in 3D, kết nối thông minh toàn cầu.' },
    ]
  },
];

const MODELS = [
  { num: '1', title: 'Mô hình cổ điển', body: 'Gắn với CMCN lần 1. Bắt đầu từ công nghiệp nhẹ, ít vốn, lợi nhuận cao (60-80 năm).' },
  { num: '2', title: 'Mô hình Liên Xô', body: 'Ưu tiên công nghiệp nặng, phát triển nhanh cơ sở vật chất kỹ thuật.' },
  { num: '3', title: 'Nhật Bản & NICs', body: 'Bắt đầu từ công nghiệp nhẹ hướng tới xuất khẩu, tối ưu lợi thế so sánh.' },
];

const PILLARS_VN = [
  { title: 'Tạo điều kiện chuyển đổi', body: 'Chuẩn bị toàn diện về kinh tế, xã hội, công nghệ.' },
  { title: 'Đổi mới phương thức', body: 'Chuyển từ nền sản xuất thủ công sang nền sản xuất cơ khí, hiện đại.' },
  { title: 'Ứng dụng KHCN', body: 'Ứng dụng rộng rãi khoa học và công nghệ hiện đại vào hoạt động kinh tế.' },
  { title: 'Chuyển dịch cơ cấu', body: 'Chuyển dịch cơ cấu kinh tế theo hướng hợp lý, hiện đại, hiệu quả cao.' },
  { title: 'Hoàn thiện QHSX', body: 'Hoàn thiện quan hệ sản xuất phù hợp với trình độ phát triển mới.' },
  { title: 'Thích ứng thẻ 4.0', body: 'Sẵn sàng năng lực tham gia và thích ứng với Cách mạng công nghiệp 4.0.' },
];

// Vietnam History Data
const TABS_VN = [
  {
    id: 'p1', label: 'Trước Đổi Mới',
    items: [
      { year: '1954–1975', title: 'Thời kỳ chia cắt', body: 'Miền Bắc tiến hành cải tạo XHCN, ưu tiên công nghiệp nặng mẫu Liên Xô. Chiến tranh cản trở phát triển.' },
      { year: '1975–1985', title: 'Kế hoạch hóa tập trung', body: 'Công nghiệp hóa ưu tiên công nghiệp nặng. Tuy nhiên, nền kinh tế lâm vào khủng hoảng nghiêm trọng.' },
    ]
  },
  {
    id: 'p2', label: 'Đổi Mới 1986',
    items: [
      { year: '1986', title: 'Đại hội VI', body: 'Khởi xướng đường lối Đổi Mới, chuyển sang kinh tế thị trường định hướng XHCN.' },
      { year: '1988', title: 'Luật Đầu tư nước ngoài', body: 'Mở cửa cho dòng vốn quốc tế FDI, bước đột phá thể chế then chốt.' },
    ]
  },
  {
    id: 'p3', label: '1996–2020',
    items: [
      { year: '1996', title: 'Đại hội VIII', body: 'Đặt mục tiêu CNH gắn với HĐH và phát triển kinh tế tri thức.' },
      { year: '2007', title: 'Gia nhập WTO', body: 'Hội nhập kinh tế quốc tế sâu rộng, nâng cấp năng lực cạnh tranh.' },
    ]
  },
  {
    id: 'p4', label: 'Tầm nhìn 2045',
    ledger: [
      { num: '2025', label: 'Nước đang phát triển có công nghiệp theo hướng hiện đại, vượt thu nhập trung bình thấp' },
      { num: '2030', label: 'Nước công nghiệp hiện đại, thuộc nhóm thu nhập trung bình cao' },
      { num: '2045', label: 'Nước phát triển, thu nhập cao theo định hướng XHCN' },
    ]
  },
];

const STATS = [
  { num: 'Top 20', unit: 'Thương mại', desc: 'Việt Nam nằm trong top 20 nền kinh tế XNK lớn nhất thế giới' },
  { num: '$430+', unit: 'Tỷ USD', desc: 'Kim ngạch xuất khẩu hàng hóa năm 2023' },
  { num: '400+', unit: 'Khu công nghiệp', desc: 'Thu hút mạnh mẽ đầu tư FDI' },
];

const CHARTS_GDP = [
  { label: 'Công nghiệp & XD', val: '38.3%', pct: 70 },
  { label: 'Dịch vụ', val: '44.0%', pct: 80 },
  { label: 'Nông lâm ngư', val: '11.9%', pct: 19 },
  { label: 'Thuế & trợ cấp', val: '5.8%', pct: 10 },
];

const CHALLENGES = [
  { title: 'Nguy cơ bẫy thu nhập trung bình', body: 'Cạn kiệt lợi thế truyền thống, năng lực đổi mới sáng tạo chưa đủ vươn lên.' },
  { title: 'Năng lực KH–CN hạn chế', body: 'Phần lớn công nghệ cao phải nhập khẩu. Tỷ lệ chi cho R&D còn thấp.' },
  { title: 'Phát triển chưa bền vững', body: 'Khoảng cách các vùng miền lớn. Tăng trưởng chủ yếu theo chiều rộng.' },
  { title: 'Áp lực cạnh tranh quốc tế', body: 'Sức ép từ các tập đoàn đa quốc gia với tài chính và công nghệ vượt trội.' },
];

// ═══════════════════════════════════════════════════
//  HELPERS
// ═══════════════════════════════════════════════════

function triple() {
  return `<div class="vn-triple"><span></span><i>✦</i><span></span></div>`;
}

function figureHTML(src: string, fallback: string, alt: string, figNum: number, caption: string, cls = '') {
  return `
  <figure class="vn-figure ${cls}">
    <div class="vn-figure-inner">
      <img src="${src}" alt="${alt}" loading="lazy" onerror="this.onerror=null; this.src='${fallback}';" />
    </div>
    <figcaption><strong>Hình ${figNum}</strong>${caption}</figcaption>
  </figure>`;
}

// ═══════════════════════════════════════════════════
//  RENDER
// ═══════════════════════════════════════════════════

function render(app: HTMLElement) {
  app.innerHTML = `
  <div id="reading-progress"></div>

  <!-- FLOATING NAV -->
  <nav id="float-nav" aria-label="Điều hướng nhanh">
    ${SECTIONS.map(s => `<div class="fn-dot" data-target="${s.id}" data-label="${s.label}"></div>`).join('')}
  </nav>

  <button id="back-top" aria-label="Về đầu trang">↑</button>
  <div class="vn-top-rule"></div>

  <!-- MASTHEAD -->
  <header class="vn-masthead">
    <span class="vn-masthead-label">Kinh tế chính trị Mác–Lênin</span>
    <div class="vn-masthead-center">Chương VI, Mục 6.1</div>
    <span class="vn-masthead-label" style="text-align:right">Nhóm 7</span>
  </header>

  <!-- ══ COVER ══ -->
  <section id="cover">
    <div class="vn-cover">
      <div class="vn-ornament">❧ ✦ ❧</div>
      <div class="vn-cover-klass">Seminar Kinh Tế Chính Trị</div>
      <h1>Công nghiệp hóa,<br><em>Hiện đại hóa</em><br>ở Việt Nam</h1>
      ${triple()}
      <p class="vn-cover-sub">
        Bài học cung cấp hệ thống tri thức về công nghiệp hóa, hiện đại hóa ở Việt Nam trong bối cảnh thích ứng với Cách mạng công nghiệp lần thứ tư (CMCN 4.0).
      </p>
    </div>

    <!-- MEMBERS -->
    <div class="vn-members reveal">
      <div class="vn-members-inner">
        <div class="vn-members-head">Thành viên nhóm 7</div>
        <div class="vn-members-grid">
          ${MEMBERS.map((m, i) => `<div class="vn-member-item"><span>${String(i + 1).padStart(2, '0')}</span>${m}</div>`).join('')}
        </div>
      </div>
    </div>

    <div style="max-width:760px;margin:2rem auto 0;padding:0 3rem;">
      ${figureHTML(
    '/images/cover.png',
    '/images/cover.png',
    'Cách mạng công nghiệp 4.0', 1,
    'Sản xuất thông minh trong bối cảnh công nghiệp hóa hiện đại',
    'vn-figure-wide reveal'
  )}
    </div>
  </section>

  <div class="vn-content">

    <!-- ══ PHẦN 1: KHÁI QUÁT CMCN ══ -->
    <section id="phan-1">
      <div class="vn-chapter-head reveal">
        <div class="vn-chapter-num">Phần thứ nhất</div>
        <h2>Khái quát về Cách mạng Công nghiệp</h2>
        <div class="vn-chapter-rule"></div>
      </div>

      <div class="vn-clearfix">
        ${figureHTML(
          '/images/part1.png',
          '/images/part1.png',
          'Máy dệt chạy bằng hơi nước', 2,
          'Từ lao động thủ công sang nền cơ khí chế tạo bằng năng lượng cơ bản.',
          'vn-figure-right reveal'
        )}
        <p class="vn-prose vn-drop-cap reveal">
          Cách mạng công nghiệp là những bước phát triển <strong>nhảy vọt về chất</strong> của tư liệu lao động, dựa trên tiến bộ của nhân loại.
          Nó tạo ra sự thay đổi căn bản về phân công lao động xã hội, gia tăng mạnh mẽ năng suất lao động và ứng dụng rộng rãi công nghệ mới vào đời sống.
        </p>
      </div>
      
      <div class="vn-chapter-head reveal" style="margin-top: 3rem;">
        <h3>Vai trò của Cách mạng Công nghiệp</h3>
      </div>
      <div class="vn-def-grid reveal">
        <div class="vn-def-card">
          <h3>Thúc đẩy LLSX</h3>
          <p>Tăng năng suất lao động, thay đổi sâu sắc cấu trúc lao động.</p>
        </div>
        <div class="vn-def-card">
          <h3>Hoàn thiện QHSX</h3>
          <p>Lực lượng sản xuất phát triển mạnh đòi hỏi quan hệ sản xuất phải thay đổi để thích ứng.</p>
        </div>
        <div class="vn-def-card" style="grid-column: 1 / -1; max-width: 50%; margin: 0 auto; min-width: 300px;">
          <h3>Đổi mới quản trị</h3>
          <p>Ứng dụng công nghệ hiện đại trong quản lý, hình thành chính phủ điện tử.</p>
        </div>
      </div>
      ${triple()}
    </section>

    <!-- ══ PHẦN 2: CÁC CUỘC CMCN ══ -->
    <section id="phan-2">
      <div class="vn-chapter-head reveal">
        <div class="vn-chapter-num">Phần thứ hai</div>
        <h2>Các cuộc Cách mạng Công nghiệp</h2>
        <div class="vn-chapter-rule"></div>
      </div>

      <div style="max-width:760px;margin:2rem auto 2.5rem;padding:0 3rem;">
        ${figureHTML(
          '/images/part2.png',
          '/images/part2.png',
          'Dây chuyền sản xuất ô tô Ford', 3,
          'Dây chuyền lắp ráp ô tô tự động hóa cục bộ đánh dấu cuộc Cách mạng công nghiệp lần thứ hai.',
          'vn-figure-wide reveal'
        )}
      </div>

      <div class="vn-tab-nav reveal" id="tab-nav-1">
        ${REVOLUTIONS.map((t, i) => `<button class="vn-tab-btn-1${i === 0 ? ' active' : ''}" data-tab="${t.id}">${t.label}</button>`).join('')}
      </div>

      ${REVOLUTIONS.map((t, index) => `
        <div class="vn-tab-panel-1${index === 0 ? ' active' : ''}" id="panel-${t.id}">
          ${t.items ? `
            <div class="vn-timeline">
              ${t.items.map(item => `
                <div class="vn-tl-item vis">
                  <div class="vn-tl-year-col"><div class="vn-tl-year" style="font-size:1.1rem">${item.year}</div></div>
                  <div class="vn-tl-body"><h4>${item.title}</h4><p>${item.body}</p></div>
                </div>`).join('')}
            </div>
          ` : `
            <div class="vn-ledger">
              <div class="vn-ledger-header">Đặc trưng cốt lõi của CMCN 4.0</div>
              ${(t as any).ledger.map((row: any) => `
                <div class="vn-ledger-row">
                  <div class="vn-ledger-num" style="min-width: 100px; font-size: 1.1rem;">${row.num}</div>
                  <div class="vn-ledger-label">${row.label}</div>
                </div>`).join('')}
            </div>
          `}
        </div>`).join('')}
      ${triple()}
    </section>

    <!-- ══ PHẦN 3: MÔ HÌNH CNH ══ -->
    <section id="phan-3">
      <div class="vn-chapter-head reveal">
        <div class="vn-chapter-num">Phần thứ ba</div>
        <h2>Khái niệm & Các mô hình CNH</h2>
        <div class="vn-chapter-rule"></div>
      </div>

      <div class="vn-blockquote reveal">
        <p>"Công nghiệp hóa là quá trình chuyển đổi nền sản xuất xã hội <strong>từ lao động thủ công</strong> sang lao động <strong>sử dụng máy móc</strong> nhằm nâng cao năng suất lao động."</p>
      </div>

      <div class="vn-clearfix">
        ${figureHTML(
          '/images/part3.png',
          '/images/part3.png',
          'Công nghiệp luyện kim', 4,
          'Các mô hình tập trung phát triển công nghiệp nặng (Ví dụ: Liên Xô cũ) để xây dựng hệ thống cơ sở vật chất khổng lồ.',
          'vn-figure-right reveal'
        )}
        <h3 style="text-align:center; font-family:'Cormorant Garamond', serif; font-size: 1.6rem; margin: 2rem 0 1.5rem;">Các mô hình trên thế giới</h3>
        <p class="vn-prose reveal">Lịch sử tiến trình công nghiệp hoá của nhân loại ghi nhận ba mô hình phổ biến có mức độ lan toả sâu rộng trên nhiều quốc gia, với các phương thức tổ chức và đầu tư khác biệt.</p>
      </div>
      <div class="vn-stat-row reveal" style="grid-template-columns: 1fr;">
        ${MODELS.map(s => `
          <div class="vn-stat-card" style="text-align: left; display: flex; align-items: center; gap: 1.5rem; padding: 1.5rem;">
            <div class="vn-stat-num" style="font-size: 2.5rem; opacity: 0.2; line-height: 1; margin:0;">${s.num}</div>
            <div>
                <h4 style="font-family:'Cormorant Garamond', serif; font-size: 1.3rem; font-weight: 700; color: var(--ink); margin-bottom: 0.2rem;">${s.title}</h4>
                <p class="vn-stat-desc" style="font-size: 15px;">${s.body}</p>
            </div>
          </div>`).join('')}
      </div>
      ${triple()}
    </section>

    <!-- ══ PHẦN 4: CNH Ở VIỆT NAM ══ -->
    <section id="phan-4">
      <div class="vn-chapter-head reveal">
        <div class="vn-chapter-num">Phần thứ tư</div>
        <h2>CNH, HĐH ở Việt Nam</h2>
        <div class="vn-chapter-rule"></div>
      </div>

      <div class="vn-clearfix">
        ${figureHTML(
          '/images/part4.png',
          '/images/part4.png',
          'Khu công nghiệp Việt Nam', 5,
          'Hệ thống sản xuất phức hợp hiện đại đang dần thay thế nền sản xuất manh mún.',
          'vn-figure-right reveal'
        )}
        <h3 style="font-family:'Cormorant Garamond', serif; font-size: 1.6rem; color: var(--crimson);">1. Tính tất yếu</h3>
        <p class="vn-prose reveal">Từ một nước định hướng công nghiệp, quá trình tiến tới cơ khí hóa mạnh mẽ, tối đa hóa tiềm năng về con người và địa lý đã và đang tạo thành bước chuyển dịch mang tính thế kỷ.</p>
      </div>
      <div class="vn-def-grid reveal" style="grid-template-columns: 1fr 1fr; gap: 2rem; margin: 2rem 0;">
        <div style="text-align:center; border: 1px solid var(--border); padding: 2rem; background: var(--cream3);">
            <div style="font-size: 12px; letter-spacing: 2px; text-transform: uppercase; color: var(--gold); margin-bottom: 1rem;">Từ</div>
            <div style="font-family:'Cormorant Garamond', serif; font-size: 1.5rem; font-weight: 700; color: var(--ink3);">Lao động thủ công<br><span style="font-size: 14px; font-weight: normal; font-family: 'EB Garamond'">Sản xuất, kinh doanh, quản lý</span></div>
        </div>
        <div style="text-align:center; border: 1px solid var(--border); padding: 2rem; background: var(--crimson2);">
            <div style="font-size: 12px; letter-spacing: 2px; text-transform: uppercase; color: var(--crimson); margin-bottom: 1rem;">Sang</div>
            <div style="font-family:'Cormorant Garamond', serif; font-size: 1.5rem; font-weight: 700; color: var(--ink);">Công nghệ hiện đại<br><span style="font-size: 14px; font-weight: normal; font-family: 'EB Garamond'">Nâng cao năng suất lao động</span></div>
        </div>
      </div>

      <h3 style="font-family:'Cormorant Garamond', serif; font-size: 1.6rem; color: var(--crimson); margin-top: 3rem;">2. Đặc trưng & Nội dung chủ yếu</h3>
      <ul class="vn-challenge-list reveal" style="margin-top: 1.5rem; margin-bottom: 3rem;">
        <li class="vn-challenge-item">
            <span class="vn-challenge-num">✤</span>
            <div><p>Định hướng XHCN: <strong>Dân giàu, nước mạnh, dân chủ, công bằng, văn minh</strong>.</p></div>
        </li>
        <li class="vn-challenge-item">
            <span class="vn-challenge-num">✤</span>
            <div><p>Gắn với kinh tế tri thức và thích ứng mạnh mẽ với hội nhập kinh tế quốc tế.</p></div>
        </li>
      </ul>

      <ul class="vn-pillar-list">
        ${PILLARS_VN.map((p, i) => `
          <li class="vn-pillar-item">
            <span class="vn-pillar-num">${i + 1}</span>
            <div><h4 style="font-size: 1.1rem">${p.title}</h4><p style="font-size: 15px">${p.body}</p></div>
          </li>`).join('')}
      </ul>

      ${triple()}
    </section>

    <!-- ══ PHẦN 5: TIẾN TRÌNH & THÀNH TỰU ══ -->
    <section id="phan-5">
      <div class="vn-chapter-head reveal">
        <div class="vn-chapter-num">Phần thứ năm</div>
        <h2>Tiến trình & Thành tựu</h2>
        <div class="vn-chapter-rule"></div>
      </div>

      <div style="max-width:760px;margin:2rem auto 2.5rem;padding:0 3rem;">
        ${figureHTML(
          'https://images.unsplash.com/photo-1629813296229-4b68bbbc5122?auto=format&fit=crop&q=80&w=800',
          'https://picsum.photos/seed/highwayvn/800/500',
          'Cao tốc Việt Nam', 6,
          'Hạ tầng giao thông chiến lược – tiền đề và kết quả trực tiếp của CNH–HĐH 40 năm Đổi mới.',
          'vn-figure-wide reveal'
        )}
      </div>

      <!-- TIMELINE TABS -->
      <div class="vn-tab-nav reveal" id="tab-nav-2" style="margin-bottom: 2rem;">
        ${TABS_VN.map((t, i) => `<button class="vn-tab-btn-2${i === 1 ? ' active' : ''}" data-tab="${t.id}">${t.label}</button>`).join('')}
      </div>

      ${TABS_VN.map((t, index) => `
        <div class="vn-tab-panel-2${index === 1 ? ' active' : ''}" id="panel-vn-${t.id}">
          ${t.items ? `
            <div class="vn-timeline">
              ${t.items.map(item => `
                <div class="vn-tl-item vis">
                  <div class="vn-tl-year-col"><div class="vn-tl-year" style="font-size:1.1rem">${item.year}</div></div>
                  <div class="vn-tl-body"><h4>${item.title}</h4><p>${item.body}</p></div>
                </div>`).join('')}
            </div>
          ` : `
            <div class="vn-ledger">
              <div class="vn-ledger-header">Mục tiêu 2045</div>
              ${(t as any).ledger.map((row: any) => `
                <div class="vn-ledger-row">
                  <div class="vn-ledger-num" style="font-size:1.1rem">${row.num}</div>
                  <div class="vn-ledger-label">${row.label}</div>
                </div>`).join('')}
            </div>
          `}
        </div>`).join('')}

      <div class="vn-stat-row reveal" style="margin-top: 4rem;">
        ${STATS.map(s => `
          <div class="vn-stat-card">
            <div class="vn-stat-num">${s.num}</div>
            <span class="vn-stat-unit">${s.unit}</span>
            <p class="vn-stat-desc">${s.desc}</p>
          </div>`).join('')}
      </div>

      <!-- BAR CHART -->
      <div class="vn-chart reveal">
        <div class="vn-chart-title">Cơ cấu GDP Việt Nam (2023)</div>
        ${CHARTS_GDP.map(row => `
          <div class="vn-bar-row">
            <div class="vn-bar-label">${row.label}</div>
            <div class="vn-bar-track">
              <div class="vn-bar-fill" data-pct="${row.pct}"></div>
            </div>
            <div class="vn-bar-val">${row.val}</div>
          </div>`).join('')}
      </div>

      ${triple()}
    </section>

    <!-- ══ PHẦN 6: THÁCH THỨC ══ -->
    <section id="phan-6">
      <div class="vn-chapter-head reveal">
        <div class="vn-chapter-num">Phần thứ sáu</div>
        <h2>Thách thức đặt ra</h2>
        <div class="vn-chapter-rule"></div>
      </div>

      <div class="vn-clearfix">
        ${figureHTML(
          'https://images.unsplash.com/photo-1559592413-7cea4ee8fbf4?auto=format&fit=crop&q=80&w=800',
          'https://picsum.photos/seed/hcm/800/500',
          'TP Hồ Chí Minh', 7,
          'Sự phát triển đô thị phi mã luôn đặt ra sức ép lớn về môi trường học và kinh tế tuần hoàn.',
          'vn-figure-right reveal'
        )}
        <p class="vn-prose reveal">Trong sự nghiệp Công nghiệp hóa sâu rộng, để tránh xa được bẫy thu nhập trung bình như một số quốc gia mới nổi, đòi hỏi chúng ta phải có những tầm nhìn vượt khó vô cùng lớn.</p>
      </div>

      <ul class="vn-challenge-list" style="margin-top: 1rem;">
        ${CHALLENGES.map((c, i) => `
          <li class="vn-challenge-item">
            <span class="vn-challenge-num">!</span>
            <div><h4 style="color: var(--crimson)">${c.title}</h4><p>${c.body}</p></div>
          </li>`).join('')}
      </ul>
      ${triple()}
    </section>

    <!-- ══ PHẦN 7: VIDEO TỔNG KẾT ══ -->
    <section id="phan-7">
      <div class="vn-chapter-head reveal">
        <div class="vn-chapter-num">Phần thứ bảy</div>
        <h2>Tổng kết bằng Video</h2>
        <div class="vn-chapter-rule"></div>
      </div>

      <div class="vn-clearfix">
        <p class="vn-prose vn-drop-cap reveal">
          Để đúc kết lại toàn bộ khối lượng kiến thức về Cách mạng Công nghiệp và quá trình tiến lên Hiện đại hóa tại Việt Nam, nhóm mời cô và các bạn cùng theo dõi đoạn phim tư liệu ngắn sau.
        </p>
      </div>

      <div class="vn-video-wrapper reveal">
        <div class="vn-video-frame">
          <div class="vn-ornament-corner top-left"></div>
          <div class="vn-ornament-corner top-right"></div>
          <div class="vn-ornament-corner bottom-left"></div>
          <div class="vn-ornament-corner bottom-right"></div>
          
          <!-- GẮN VIDEO Ở ĐÂY: Trỏ đường dẫn tới file video trong folder public/images -->
          <video controls preload="metadata">
            <source src="/video.mp4" type="video/mp4" />
            Trình duyệt của bạn không hỗ trợ thẻ video.
          </video>
        </div>
        <figcaption><strong>Video Trực quan</strong> – Toàn cảnh lịch sử Công nghiệp hóa, Hiện đại hóa ở Việt Nam</figcaption>
      </div>

      <!-- COLOPHON -->
      <div class="vn-colophon reveal" style="margin-top: 5rem;">
        <div class="orn">❧ ✦ ❧</div>
        <p><strong>Nguồn tài liệu:</strong></p>
        <p style="font-size: 13px; color: var(--ink3);">
          1. Giáo trình Kinh tế chính trị Mác – Lênin (Bộ GDĐT, 2019)<br>
          2. Tư liệu tham khảo Bộ GDĐT (2014) & Hội đồng Trung ương (2010)<br>
          3. marxists.org
        </p>
        <div style="margin-top: 2rem;"></div>
        <p>Bài thuyết trình Nhóm 7 · 2024–2025</p>
      </div>
    </section>

  </div><!-- /vn-content -->
  <div class="vn-bottom-rule"></div>
  `;
}

// ═══════════════════════════════════════════════════
//  INTERACTIONS
// ═══════════════════════════════════════════════════

function initInteractions() {
  const progress = document.getElementById('reading-progress')!;
  const backTop = document.getElementById('back-top')!;
  const floatNav = document.getElementById('float-nav')!;
  const dots = floatNav.querySelectorAll<HTMLElement>('.fn-dot');

  window.addEventListener('scroll', () => {
    const scrolled = window.scrollY;
    const total = document.documentElement.scrollHeight - window.innerHeight;
    progress.style.width = `${(scrolled / total) * 100}%`;
    backTop.classList.toggle('show', scrolled > 400);

    let active = 0;
    SECTIONS.forEach((sec, i) => {
      const el = document.getElementById(sec.id);
      if (el && scrolled >= el.offsetTop - 120) active = i;
    });
    dots.forEach((d, i) => d.classList.toggle('active', i === active));
  }, { passive: true });

  backTop.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));

  dots.forEach(dot => {
    dot.addEventListener('click', () => {
      const target = document.getElementById(dot.dataset.target!);
      if (target) target.scrollIntoView({ behavior: 'smooth' });
    });
  });

  // Tabs for CMCN
  document.getElementById('tab-nav-1')?.addEventListener('click', (e) => {
    const btn = (e.target as HTMLElement).closest<HTMLElement>('.vn-tab-btn-1');
    if (!btn) return;
    document.querySelectorAll('.vn-tab-btn-1').forEach(b => b.classList.remove('active'));
    document.querySelectorAll('.vn-tab-panel-1').forEach(p => p.classList.remove('active'));
    btn.classList.add('active');
    document.getElementById(`panel-${btn.dataset.tab}`)?.classList.add('active');
  });

  // Tabs for Vietnam
  document.getElementById('tab-nav-2')?.addEventListener('click', (e) => {
    const btn = (e.target as HTMLElement).closest<HTMLElement>('.vn-tab-btn-2');
    if (!btn) return;
    document.querySelectorAll('.vn-tab-btn-2').forEach(b => b.classList.remove('active'));
    document.querySelectorAll('.vn-tab-panel-2').forEach(p => p.classList.remove('active'));
    btn.classList.add('active');
    document.getElementById(`panel-vn-${btn.dataset.tab}`)?.classList.add('active');
  });

  // IO
  const io = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('vis');
        io.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1 });

  document.querySelectorAll('.reveal, .vn-tl-item, .vn-pillar-item, .vn-challenge-item, .vn-def-card, .vn-stat-card').forEach(el => io.observe(el));

  const barIo = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.querySelectorAll<HTMLElement>('.vn-bar-fill').forEach(bar => {
          bar.style.width = `${bar.dataset.pct ?? '0'}%`;
        });
        barIo.unobserve(entry.target);
      }
    });
  }, { threshold: 0.3 });
  document.querySelectorAll('.vn-chart').forEach(el => barIo.observe(el));
}

const app = document.getElementById('app')!;
render(app);
initInteractions();
