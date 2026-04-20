(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))n(e);new MutationObserver(e=>{for(let t of e)if(t.type===`childList`)for(let e of t.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&n(e)}).observe(document,{childList:!0,subtree:!0});function t(e){let t={};return e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),e.crossOrigin===`use-credentials`?t.credentials=`include`:e.crossOrigin===`anonymous`?t.credentials=`omit`:t.credentials=`same-origin`,t}function n(e){if(e.ep)return;e.ep=!0;let n=t(e);fetch(e.href,n)}})();var e=[`Nguyễn Văn Cương`,`Nguyễn Văn Minh`,`Châu Thành Đạt`,`Nguyễn Minh Hiếu`],t=[{id:`cover`,label:`Trang bìa`},{id:`phan-1`,label:`Khái quát CMCN`},{id:`phan-2`,label:`Lịch sử CMCN`},{id:`phan-3`,label:`Mô hình CNH`},{id:`phan-4`,label:`CNH, HĐH ở VN`},{id:`phan-5`,label:`Tiến trình & Thành tựu`},{id:`phan-6`,label:`Thách thức`},{id:`phan-7`,label:`Video Tổng Kết`}],n=[{id:`cmcn1`,label:`Lần thứ 1`,items:[{year:`Thế kỷ XVIII – giữa thế kỷ XIX`,title:`Bắt đầu tại Anh`,body:`Khởi đầu từ ngành dệt, chuyển đổi từ lao động thủ công sang sử dụng máy móc.`},{year:`Động lực chính`,title:`Năng lượng nước và hơi nước`,body:`Đánh dấu bước ngoặt lớn trong sản xuất cơ khí, thay thế sức người và súc vật.`}]},{id:`cmcn2`,label:`Lần thứ 2`,items:[{year:`Cuối thế kỷ XIX – đầu thế kỷ XX`,title:`Kỷ nguyên điện và cơ khí`,body:`Ứng dụng năng lượng điện vào sản xuất, thay đổi quy mô và tốc độ.`},{year:`Đặc trưng`,title:`Tự động hóa cục bộ`,body:`Hình thành dây chuyền lắp ráp hàng loạt, tiêu biểu như dây chuyền ô tô Henry Ford.`}]},{id:`cmcn3`,label:`Lần thứ 3`,items:[{year:`Từ 1960 – cuối thế kỷ XX`,title:`Kỷ nguyên CNTT`,body:`Sự ra đời của máy tính, vi mạch và internet đưa nhân loại vào kỷ nguyên thông tin.`},{year:`Đặc trưng`,title:`Tự động hóa sản xuất`,body:`Sử dụng robot công nghiệp và hệ thống điều khiển tĩnh, giảm can thiệp của con người.`}]},{id:`cmcn4`,label:`CMCN 4.0`,ledger:[{num:`AI`,label:`Trí tuệ nhân tạo (Artificial Intelligence)`},{num:`Big Data`,label:`Dữ liệu lớn và Internet vạn vật (IoT)`},{num:`In 3D`,label:`Công nghệ in 3D, kết nối thông minh toàn cầu.`}]}],r=[{num:`1`,title:`Mô hình cổ điển`,body:`Gắn với CMCN lần 1. Bắt đầu từ công nghiệp nhẹ, ít vốn, lợi nhuận cao (60-80 năm).`},{num:`2`,title:`Mô hình Liên Xô`,body:`Ưu tiên công nghiệp nặng, phát triển nhanh cơ sở vật chất kỹ thuật.`},{num:`3`,title:`Nhật Bản & NICs`,body:`Bắt đầu từ công nghiệp nhẹ hướng tới xuất khẩu, tối ưu lợi thế so sánh.`}],i=[{title:`Tạo điều kiện chuyển đổi`,body:`Chuẩn bị toàn diện về kinh tế, xã hội, công nghệ.`},{title:`Đổi mới phương thức`,body:`Chuyển từ nền sản xuất thủ công sang nền sản xuất cơ khí, hiện đại.`},{title:`Ứng dụng KHCN`,body:`Ứng dụng rộng rãi khoa học và công nghệ hiện đại vào hoạt động kinh tế.`},{title:`Chuyển dịch cơ cấu`,body:`Chuyển dịch cơ cấu kinh tế theo hướng hợp lý, hiện đại, hiệu quả cao.`},{title:`Hoàn thiện QHSX`,body:`Hoàn thiện quan hệ sản xuất phù hợp với trình độ phát triển mới.`},{title:`Thích ứng thẻ 4.0`,body:`Sẵn sàng năng lực tham gia và thích ứng với Cách mạng công nghiệp 4.0.`}],a=`/MLN122/`,o=[{id:`p1`,label:`Trước Đổi Mới`,items:[{year:`1954–1975`,title:`Thời kỳ chia cắt`,body:`Miền Bắc tiến hành cải tạo XHCN, ưu tiên công nghiệp nặng mẫu Liên Xô. Chiến tranh cản trở phát triển.`},{year:`1975–1985`,title:`Kế hoạch hóa tập trung`,body:`Công nghiệp hóa ưu tiên công nghiệp nặng. Tuy nhiên, nền kinh tế lâm vào khủng hoảng nghiêm trọng.`}]},{id:`p2`,label:`Đổi Mới 1986`,items:[{year:`1986`,title:`Đại hội VI`,body:`Khởi xướng đường lối Đổi Mới, chuyển sang kinh tế thị trường định hướng XHCN.`},{year:`1988`,title:`Luật Đầu tư nước ngoài`,body:`Mở cửa cho dòng vốn quốc tế FDI, bước đột phá thể chế then chốt.`}]},{id:`p3`,label:`1996–2020`,items:[{year:`1996`,title:`Đại hội VIII`,body:`Đặt mục tiêu CNH gắn với HĐH và phát triển kinh tế tri thức.`},{year:`2007`,title:`Gia nhập WTO`,body:`Hội nhập kinh tế quốc tế sâu rộng, nâng cấp năng lực cạnh tranh.`}]},{id:`p4`,label:`Tầm nhìn 2045`,ledger:[{num:`2025`,label:`Nước đang phát triển có công nghiệp theo hướng hiện đại, vượt thu nhập trung bình thấp`},{num:`2030`,label:`Nước công nghiệp hiện đại, thuộc nhóm thu nhập trung bình cao`},{num:`2045`,label:`Nước phát triển, thu nhập cao theo định hướng XHCN`}]}],s=[{num:`Top 20`,unit:`Thương mại`,desc:`Việt Nam nằm trong top 20 nền kinh tế XNK lớn nhất thế giới`},{num:`$430+`,unit:`Tỷ USD`,desc:`Kim ngạch xuất khẩu hàng hóa năm 2023`},{num:`400+`,unit:`Khu công nghiệp`,desc:`Thu hút mạnh mẽ đầu tư FDI`}],c=[{label:`Công nghiệp & XD`,val:`38.3%`,pct:70},{label:`Dịch vụ`,val:`44.0%`,pct:80},{label:`Nông lâm ngư`,val:`11.9%`,pct:19},{label:`Thuế & trợ cấp`,val:`5.8%`,pct:10}],l=[{title:`Nguy cơ bẫy thu nhập trung bình`,body:`Cạn kiệt lợi thế truyền thống, năng lực đổi mới sáng tạo chưa đủ vươn lên.`},{title:`Năng lực KH–CN hạn chế`,body:`Phần lớn công nghệ cao phải nhập khẩu. Tỷ lệ chi cho R&D còn thấp.`},{title:`Phát triển chưa bền vững`,body:`Khoảng cách các vùng miền lớn. Tăng trưởng chủ yếu theo chiều rộng.`},{title:`Áp lực cạnh tranh quốc tế`,body:`Sức ép từ các tập đoàn đa quốc gia với tài chính và công nghệ vượt trội.`}];function u(){return`<div class="vn-triple"><span></span><i>✦</i><span></span></div>`}function d(e,t,n,r,i,a=``){return`
  <figure class="vn-figure ${a}">
    <div class="vn-figure-inner">
      <img src="${e}" alt="${n}" loading="lazy" onerror="this.onerror=null; this.src='${t}';" />
    </div>
    <figcaption><strong>Hình ${r}</strong>${i}</figcaption>
  </figure>`}function f(f){f.innerHTML=`
  <div id="reading-progress"></div>

  <!-- FLOATING NAV -->
  <nav id="float-nav" aria-label="Điều hướng nhanh">
    ${t.map(e=>`<div class="fn-dot" data-target="${e.id}" data-label="${e.label}"></div>`).join(``)}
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
      ${u()}
      <p class="vn-cover-sub">
        Bài học cung cấp hệ thống tri thức về công nghiệp hóa, hiện đại hóa ở Việt Nam trong bối cảnh thích ứng với Cách mạng công nghiệp lần thứ tư (CMCN 4.0).
      </p>
    </div>

    <!-- MEMBERS -->
    <div class="vn-members reveal">
      <div class="vn-members-inner">
        <div class="vn-members-head">Thành viên nhóm 7</div>
        <div class="vn-members-grid">
          ${e.map((e,t)=>`<div class="vn-member-item"><span>${String(t+1).padStart(2,`0`)}</span>${e}</div>`).join(``)}
        </div>
      </div>
    </div>

    <div style="max-width:760px;margin:2rem auto 0;padding:0 3rem;">
      ${d(`${a}images/cover.png`,`${a}images/cover.png`,`Cách mạng công nghiệp 4.0`,1,`Sản xuất thông minh trong bối cảnh công nghiệp hóa hiện đại`,`vn-figure-wide reveal`)}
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
        ${d(`${a}images/part1.png`,`${a}images/part1.png`,`Máy dệt chạy bằng hơi nước`,2,`Từ lao động thủ công sang nền cơ khí chế tạo bằng năng lượng cơ bản.`,`vn-figure-right reveal`)}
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
      ${u()}
    </section>

    <!-- ══ PHẦN 2: CÁC CUỘC CMCN ══ -->
    <section id="phan-2">
      <div class="vn-chapter-head reveal">
        <div class="vn-chapter-num">Phần thứ hai</div>
        <h2>Các cuộc Cách mạng Công nghiệp</h2>
        <div class="vn-chapter-rule"></div>
      </div>

      <div style="max-width:760px;margin:2rem auto 2.5rem;padding:0 3rem;">
        ${d(`${a}images/part2.png`,`${a}images/part2.png`,`Dây chuyền sản xuất ô tô Ford`,3,`Dây chuyền lắp ráp ô tô tự động hóa cục bộ đánh dấu cuộc Cách mạng công nghiệp lần thứ hai.`,`vn-figure-wide reveal`)}
      </div>

      <div class="vn-tab-nav reveal" id="tab-nav-1">
        ${n.map((e,t)=>`<button class="vn-tab-btn-1${t===0?` active`:``}" data-tab="${e.id}">${e.label}</button>`).join(``)}
      </div>

      ${n.map((e,t)=>`
        <div class="vn-tab-panel-1${t===0?` active`:``}" id="panel-${e.id}">
          ${e.items?`
            <div class="vn-timeline">
              ${e.items.map(e=>`
                <div class="vn-tl-item vis">
                  <div class="vn-tl-year-col"><div class="vn-tl-year" style="font-size:1.1rem">${e.year}</div></div>
                  <div class="vn-tl-body"><h4>${e.title}</h4><p>${e.body}</p></div>
                </div>`).join(``)}
            </div>
          `:`
            <div class="vn-ledger">
              <div class="vn-ledger-header">Đặc trưng cốt lõi của CMCN 4.0</div>
              ${e.ledger.map(e=>`
                <div class="vn-ledger-row">
                  <div class="vn-ledger-num" style="min-width: 100px; font-size: 1.1rem;">${e.num}</div>
                  <div class="vn-ledger-label">${e.label}</div>
                </div>`).join(``)}
            </div>
          `}
        </div>`).join(``)}
      ${u()}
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
        ${d(`${a}images/part3.png`,`${a}images/part3.png`,`Công nghiệp luyện kim`,4,`Các mô hình tập trung phát triển công nghiệp nặng (Ví dụ: Liên Xô cũ) để xây dựng hệ thống cơ sở vật chất khổng lồ.`,`vn-figure-right reveal`)}
        <h3 style="text-align:center; font-family:'Cormorant Garamond', serif; font-size: 1.6rem; margin: 2rem 0 1.5rem;">Các mô hình trên thế giới</h3>
        <p class="vn-prose reveal">Lịch sử tiến trình công nghiệp hoá của nhân loại ghi nhận ba mô hình phổ biến có mức độ lan toả sâu rộng trên nhiều quốc gia, với các phương thức tổ chức và đầu tư khác biệt.</p>
      </div>
      <div class="vn-stat-row reveal" style="grid-template-columns: 1fr;">
        ${r.map(e=>`
          <div class="vn-stat-card" style="text-align: left; display: flex; align-items: center; gap: 1.5rem; padding: 1.5rem;">
            <div class="vn-stat-num" style="font-size: 2.5rem; opacity: 0.2; line-height: 1; margin:0;">${e.num}</div>
            <div>
                <h4 style="font-family:'Cormorant Garamond', serif; font-size: 1.3rem; font-weight: 700; color: var(--ink); margin-bottom: 0.2rem;">${e.title}</h4>
                <p class="vn-stat-desc" style="font-size: 15px;">${e.body}</p>
            </div>
          </div>`).join(``)}
      </div>
      ${u()}
    </section>

    <!-- ══ PHẦN 4: CNH Ở VIỆT NAM ══ -->
    <section id="phan-4">
      <div class="vn-chapter-head reveal">
        <div class="vn-chapter-num">Phần thứ tư</div>
        <h2>CNH, HĐH ở Việt Nam</h2>
        <div class="vn-chapter-rule"></div>
      </div>

      <div class="vn-clearfix">
        ${d(`${a}images/part4.png`,`${a}images/part4.png`,`Khu công nghiệp Việt Nam`,5,`Hệ thống sản xuất phức hợp hiện đại đang dần thay thế nền sản xuất manh mún.`,`vn-figure-right reveal`)}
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
        ${i.map((e,t)=>`
          <li class="vn-pillar-item">
            <span class="vn-pillar-num">${t+1}</span>
            <div><h4 style="font-size: 1.1rem">${e.title}</h4><p style="font-size: 15px">${e.body}</p></div>
          </li>`).join(``)}
      </ul>

      ${u()}
    </section>

    <!-- ══ PHẦN 5: TIẾN TRÌNH & THÀNH TỰU ══ -->
    <section id="phan-5">
      <div class="vn-chapter-head reveal">
        <div class="vn-chapter-num">Phần thứ năm</div>
        <h2>Tiến trình & Thành tựu</h2>
        <div class="vn-chapter-rule"></div>
      </div>

      <div style="max-width:760px;margin:2rem auto 2.5rem;padding:0 3rem;">
        ${d(`https://images.unsplash.com/photo-1629813296229-4b68bbbc5122?auto=format&fit=crop&q=80&w=800`,`https://picsum.photos/seed/highwayvn/800/500`,`Cao tốc Việt Nam`,6,`Hạ tầng giao thông chiến lược – tiền đề và kết quả trực tiếp của CNH–HĐH 40 năm Đổi mới.`,`vn-figure-wide reveal`)}
      </div>

      <!-- TIMELINE TABS -->
      <div class="vn-tab-nav reveal" id="tab-nav-2" style="margin-bottom: 2rem;">
        ${o.map((e,t)=>`<button class="vn-tab-btn-2${t===1?` active`:``}" data-tab="${e.id}">${e.label}</button>`).join(``)}
      </div>

      ${o.map((e,t)=>`
        <div class="vn-tab-panel-2${t===1?` active`:``}" id="panel-vn-${e.id}">
          ${e.items?`
            <div class="vn-timeline">
              ${e.items.map(e=>`
                <div class="vn-tl-item vis">
                  <div class="vn-tl-year-col"><div class="vn-tl-year" style="font-size:1.1rem">${e.year}</div></div>
                  <div class="vn-tl-body"><h4>${e.title}</h4><p>${e.body}</p></div>
                </div>`).join(``)}
            </div>
          `:`
            <div class="vn-ledger">
              <div class="vn-ledger-header">Mục tiêu 2045</div>
              ${e.ledger.map(e=>`
                <div class="vn-ledger-row">
                  <div class="vn-ledger-num" style="font-size:1.1rem">${e.num}</div>
                  <div class="vn-ledger-label">${e.label}</div>
                </div>`).join(``)}
            </div>
          `}
        </div>`).join(``)}

      <div class="vn-stat-row reveal" style="margin-top: 4rem;">
        ${s.map(e=>`
          <div class="vn-stat-card">
            <div class="vn-stat-num">${e.num}</div>
            <span class="vn-stat-unit">${e.unit}</span>
            <p class="vn-stat-desc">${e.desc}</p>
          </div>`).join(``)}
      </div>

      <!-- BAR CHART -->
      <div class="vn-chart reveal">
        <div class="vn-chart-title">Cơ cấu GDP Việt Nam (2023)</div>
        ${c.map(e=>`
          <div class="vn-bar-row">
            <div class="vn-bar-label">${e.label}</div>
            <div class="vn-bar-track">
              <div class="vn-bar-fill" data-pct="${e.pct}"></div>
            </div>
            <div class="vn-bar-val">${e.val}</div>
          </div>`).join(``)}
      </div>

      ${u()}
    </section>

    <!-- ══ PHẦN 6: THÁCH THỨC ══ -->
    <section id="phan-6">
      <div class="vn-chapter-head reveal">
        <div class="vn-chapter-num">Phần thứ sáu</div>
        <h2>Thách thức đặt ra</h2>
        <div class="vn-chapter-rule"></div>
      </div>

      <div class="vn-clearfix">
        ${d(`https://images.unsplash.com/photo-1559592413-7cea4ee8fbf4?auto=format&fit=crop&q=80&w=800`,`https://picsum.photos/seed/hcm/800/500`,`TP Hồ Chí Minh`,7,`Sự phát triển đô thị phi mã luôn đặt ra sức ép lớn về môi trường học và kinh tế tuần hoàn.`,`vn-figure-right reveal`)}
        <p class="vn-prose reveal">Trong sự nghiệp Công nghiệp hóa sâu rộng, để tránh xa được bẫy thu nhập trung bình như một số quốc gia mới nổi, đòi hỏi chúng ta phải có những tầm nhìn vượt khó vô cùng lớn.</p>
      </div>

      <ul class="vn-challenge-list" style="margin-top: 1rem;">
        ${l.map(e=>`
          <li class="vn-challenge-item">
            <span class="vn-challenge-num">!</span>
            <div><h4 style="color: var(--crimson)">${e.title}</h4><p>${e.body}</p></div>
          </li>`).join(``)}
      </ul>
      ${u()}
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
            <source src="${a}video.mp4" type="video/mp4" />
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
  `}function p(){let e=document.getElementById(`reading-progress`),n=document.getElementById(`back-top`),r=document.getElementById(`float-nav`).querySelectorAll(`.fn-dot`);window.addEventListener(`scroll`,()=>{let i=window.scrollY,a=document.documentElement.scrollHeight-window.innerHeight;e.style.width=`${i/a*100}%`,n.classList.toggle(`show`,i>400);let o=0;t.forEach((e,t)=>{let n=document.getElementById(e.id);n&&i>=n.offsetTop-120&&(o=t)}),r.forEach((e,t)=>e.classList.toggle(`active`,t===o))},{passive:!0}),n.addEventListener(`click`,()=>window.scrollTo({top:0,behavior:`smooth`})),r.forEach(e=>{e.addEventListener(`click`,()=>{let t=document.getElementById(e.dataset.target);t&&t.scrollIntoView({behavior:`smooth`})})}),document.getElementById(`tab-nav-1`)?.addEventListener(`click`,e=>{let t=e.target.closest(`.vn-tab-btn-1`);t&&(document.querySelectorAll(`.vn-tab-btn-1`).forEach(e=>e.classList.remove(`active`)),document.querySelectorAll(`.vn-tab-panel-1`).forEach(e=>e.classList.remove(`active`)),t.classList.add(`active`),document.getElementById(`panel-${t.dataset.tab}`)?.classList.add(`active`))}),document.getElementById(`tab-nav-2`)?.addEventListener(`click`,e=>{let t=e.target.closest(`.vn-tab-btn-2`);t&&(document.querySelectorAll(`.vn-tab-btn-2`).forEach(e=>e.classList.remove(`active`)),document.querySelectorAll(`.vn-tab-panel-2`).forEach(e=>e.classList.remove(`active`)),t.classList.add(`active`),document.getElementById(`panel-vn-${t.dataset.tab}`)?.classList.add(`active`))});let i=new IntersectionObserver(e=>{e.forEach(e=>{e.isIntersecting&&(e.target.classList.add(`vis`),i.unobserve(e.target))})},{threshold:.1});document.querySelectorAll(`.reveal, .vn-tl-item, .vn-pillar-item, .vn-challenge-item, .vn-def-card, .vn-stat-card`).forEach(e=>i.observe(e));let a=new IntersectionObserver(e=>{e.forEach(e=>{e.isIntersecting&&(e.target.querySelectorAll(`.vn-bar-fill`).forEach(e=>{e.style.width=`${e.dataset.pct??`0`}%`}),a.unobserve(e.target))})},{threshold:.3});document.querySelectorAll(`.vn-chart`).forEach(e=>a.observe(e))}f(document.getElementById(`app`)),p();