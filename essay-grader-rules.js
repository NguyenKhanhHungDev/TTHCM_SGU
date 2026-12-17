/* ============================================================================
 * BỘ ĐÁP ÁN CHẤM TỰ LUẬN CHUYÊN BIỆT THEO TỪNG CÂU HỎI — CHUẨN GIÁO VIÊN KHÓ TÍNH SGU
 * Phủ kín 100% toàn bộ 23 đề Tự luận độc lập (14 Cuối kỳ + 7 Giữa kỳ + 6 Slide thảo luận).
 * Mỗi đề có:
 *  - topicCore: cụm từ cốt lõi chứng minh thí sinh viết ĐÚNG CHỦ ĐỀ của đề này (chống văn mẫu lạc đề)
 *  - questionType: dạng câu hỏi đặc thù
 *  - requiresExample / requiresStudentLink / requiresQuote: yêu cầu bắt buộc riêng theo đề bài
 *  - criteriaSpecs: mảng ứng 1-1 với từng tiêu chí trong exam.part3.rubric[0..2],
 *    mỗi tiêu chí gồm các subIdeas (ý bắt buộc cụ thể) + wrongStance (bắt lỗi trả lời sai lập trường)
 * ============================================================================ */

window.TTHCM_ESSAY_RULES = [
  // 1. TTHCM 102 — Suy thoái đạo đức cán bộ + ví dụ báo chí + nguồn gốc quan trọng nhất
  {
    key: "Anh/Chị hãy nêu 1 ví dụ thực tế về tình trạng suy thoái",
    questionType: "Phân tích thực trạng (kèm ví dụ báo chí) & tìm nguồn gốc cốt lõi",
    requiresExample: true,
    requiresStudentLink: false,
    topicCore: [
      ["suy thoai", "tham nhung", "tham o", "tieu cuc", "bien chat"],
      ["dao duc", "can bo", "dang vien", "chu nghia ca nhan"],
    ],
    criteriaSpecs: [
      {
        subIdeas: [
          {
            label: "Nêu đúng 1 vụ việc/ví dụ cụ thể từ báo chí chính thống (Việt Á, chuyến bay giải cứu, tham nhũng đất đai/đầu tư công...)",
            weight: 0.65,
            anyGroups: [
              ["viet a", "kit xet nghiem", "chuyen bay giai cuu", "van thinh phat", "phuc son", "thuan an", "aic", "tan hoang minh", "dat dai", "dau tu cong", "hoi lo", "vu an"],
            ],
          },
          {
            label: "Dẫn nguồn báo chí chính thống hoặc bối cảnh cụ thể (Báo Nhân Dân, VTV, Tuổi Trẻ, thanh tra, xét xử...)",
            weight: 0.35,
            anyGroups: [
              ["bao chi", "nhan dan", "tuoi tre", "thanh nien", "vtv", "vnexpress", "chinh thong", "xet xu", "khoi to", "ky luat", "xu ly"],
            ],
          },
        ],
      },
      {
        subIdeas: [
          {
            label: "Chỉ đúng nguồn gốc quan trọng nhất theo TTHCM: Chủ nghĩa cá nhân (“giặc nội xâm”)",
            weight: 0.6,
            anyGroups: [
              ["chu nghia ca nhan", "giac noi xam", "ich ky", "vu loi", "tu loi"],
            ],
          },
          {
            label: "Phân tích thêm sự buông lỏng tu dưỡng đạo đức, thiếu tự phê bình / xa rời nhân dân",
            weight: 0.4,
            anyGroups: [
              ["tu duong", "ren luyen", "buong long", "xa roi nhan dan", "kiem soat quyen luc", "phe binh", "tham o", "lang phi", "quan lieu"],
            ],
          },
        ],
      },
      {
        subIdeas: [
          {
            label: "Nêu chính kiến rõ ràng & giải pháp khắc phục (kiểm soát quyền lực, nêu gương, xử lý nghiêm không vùng cấm)",
            weight: 0.65,
            anyGroups: [
              ["giai phap", "kiem soat quyen luc", "neu guong", "tu phe binh", "chinh don", "khong co vung cam", "xu ly nghiem", "phap luat", "ky luat"],
            ],
          },
          {
            label: "Liên hệ tinh thần liêm chính / bài học nhận thức bản thân",
            weight: 0.35,
            anyGroups: [
              ["liem chinh", "trung thuc", "sinh vien", "ban than", "tu duong", "can kiem", "dao duc"],
            ],
          },
        ],
      },
    ],
  },

  // 2. TTHCM 101 — Nội dung tâm đắc nhất & ý nghĩa đối với bản thân
  {
    key: "Trong quá trình học tập môn Tư tưởng Hồ Chí Minh, anh/c",
    questionType: "Nêu cảm nhận cá nhân (chọn 1 nội dung cụ thể) & liên hệ bản thân",
    requiresExample: false,
    requiresStudentLink: true,
    topicCore: [
      ["tam dac", "an tuong", "yeu thich", "y nghia", "quan diem"],
      ["tu tuong ho chi minh", "ho chi minh", "bac ho", "dao duc", "van hoa", "dai doan ket", "doc lap", "tu hoc"],
    ],
    criteriaSpecs: [
      {
        subIdeas: [
          {
            label: "Chỉ đích danh 1 nội dung/luận điểm cụ thể tâm đắc nhất trong giáo trình (nói đi đôi với làm, cần kiệm liêm chính, tự học, đại đoàn kết, độc lập tự do...)",
            weight: 1.0,
            anyGroups: [
              ["noi di doi voi lam", "neu guong", "can kiem liem chinh", "chi cong vo tu", "trung voi nuoc", "tu hoc", "dai doan ket", "doc lap", "nhan ai", "tu duong dao duc", "van hoa", "dan la goc", "trong nguoi", "ly luan"],
            ],
          },
        ],
      },
      {
        subIdeas: [
          {
            label: "Phân tích đúng bản chất/giá trị lý luận cốt lõi của nội dung đã chọn theo TTHCM",
            weight: 0.55,
            anyGroups: [
              ["ban chat", "cot loi", "nen tang", "goc", "gia tri", "nguyen tac", "chuan muc", "quan diem", "khang dinh", "nhan manh"],
            ],
          },
          {
            label: "Chứng minh tính thời sự bằng thực tế xã hội hoặc đời sống sinh viên hiện nay",
            weight: 0.45,
            anyGroups: [
              ["thuc te", "hien nay", "thoi dai", "xa hoi", "gioi tre", "hoi nhap", "chuyen doi so", "thuc dung", "mang xa hoi"],
            ],
          },
        ],
      },
      {
        subIdeas: [
          {
            label: "Liên hệ hành động rèn luyện cụ thể của chính bản thân trong học tập, lối sống và nghề nghiệp",
            weight: 1.0,
            anyGroups: [
              ["ban than", "em", "sinh vien"],
              ["hoc tap", "ren luyen", "nghe nghiep", "hang ngay", "thuc hanh", "hanh dong", "trach nhiem", "ke hoach", "ky nang"],
            ],
          },
        ],
      },
    ],
  },

  // 3. TTHCM 202 — Ưu điểm & hạn chế nguồn nhân lực VN + liên hệ ngành đang học + giải pháp
  {
    key: "Anh/Chị hãy trình bày ngắn gọn những ưu điểm và hạn chế",
    questionType: "Phân tích 2 mặt (Ưu & Hạn chế) + Liên hệ ngành học + Giải pháp",
    requiresExample: true,
    requiresStudentLink: true,
    topicCore: [
      ["nguon nhan luc", "nhan luc", "lao dong"],
      ["uu diem", "diem manh", "han che", "yeu kem", "nganh"],
    ],
    criteriaSpecs: [
      {
        subIdeas: [
          {
            label: "Nêu được các ƯU ĐIỂM của nguồn nhân lực VN (dân số vàng, trẻ, dồi dào, cần cù, ham học hỏi, tiếp cận công nghệ nhanh...)",
            weight: 0.5,
            anyGroups: [
              ["dan so vang", "tre", "doi dao", "can cu", "thong minh", "ham hoc", "sang tao", "tiep can cong nghe", "nhanh nhay"],
            ],
          },
          {
            label: "Nêu được các HẠN CHẾ nổi bật (thiếu chuyên sâu/chất lượng cao, yếu ngoại ngữ–kỹ năng mềm–tác phong công nghiệp, phân bố chưa đều, chảy máu chất xám)",
            weight: 0.5,
            anyGroups: [
              ["chat luong cao", "chuyen sau", "ngoai ngu", "ky nang mem", "tac phong cong nghiep", "chay mau chat xam", "phan bo", "chua dong deu", "nang suat"],
            ],
          },
        ],
      },
      {
        subIdeas: [
          {
            label: "Liên hệ thực tiễn CỤ THỂ vào ngành nghề anh/chị đang học (CNTT, sư phạm, kinh tế, luật, ngôn ngữ, quản trị...)",
            weight: 1.0,
            anyGroups: [
              ["nganh", "chuyen nganh", "nghe nghiep", "cong nghe thong tin", "cntt", "su pham", "kinh te", "ke toan", "tai chinh", "luat", "quan tri", "ngon ngu", "ky thuat", "du lich", "y te", "truyen thong"],
              ["thuc te", "thuc tien", "chuyen doi so", "thi truong", "doanh nghiep", "canh tranh", "ai", "tri tue nhan tao", "thieu hut"],
            ],
          },
        ],
      },
      {
        subIdeas: [
          {
            label: "Đề xuất giải pháp khả thi gắn với TTHCM (“trồng người”, “học đi đôi với hành”, tự học suốt đời) & liên hệ bản thân",
            weight: 1.0,
            anyGroups: [
              ["giai phap", "khac phuc", "dao tao", "tu hoc", "nang cao", "doi moi"],
              ["trong nguoi", "hoc di doi voi hanh", "ho chi minh", "vua hong vua chuyen", "ngoai ngu", "ky nang", "ban than", "sinh vien"],
            ],
          },
        ],
      },
    ],
  },

  // 4. TTHCM 304 — Con đường ĐLDT gắn liền CNXH có còn đúng đắn không? + dẫn chứng + SV
  {
    key: "Theo anh/chị, con đường “Độc lập dân tộc gắn liền với c",
    questionType: "Khẳng định chính kiến + Cơ sở lý luận + Dẫn chứng Đổi mới + SV",
    requiresExample: true,
    requiresStudentLink: true,
    topicCore: [
      ["doc lap dan toc", "chu nghia xa hoi", "cnxh"],
      ["dung dan", "kien dinh", "con duong", "doi moi"],
    ],
    criteriaSpecs: [
      {
        wrongStance: {
          patterns: ["khong con dung dan", "da loi thoi", "nen tu bo cnxh", "khong phu hop nua"],
          penalty: 0.75,
          message: "Lập trường chưa phù hợp với định hướng học thuật môn học (cần khẳng định tính đúng đắn, tất yếu của con đường ĐLDT gắn liền với CNXH).",
        },
        subIdeas: [
          {
            label: "Khẳng định rõ chính kiến (hoàn toàn đúng đắn, tất yếu lịch sử, không thể thay thế)",
            weight: 0.4,
            anyGroups: [
              ["hoan toan dung dan", "dung dan", "tat yeu", "kien dinh", "khong the tach roi", "phu hop", "duy nhat dung"],
            ],
          },
          {
            label: "Nêu mối quan hệ biện chứng theo TTHCM (ĐLDT là tiền đề/cơ sở; CNXH bảo đảm vững chắc cho độc lập & hạnh phúc dân)",
            weight: 0.6,
            anyGroups: [
              ["tien de", "co so", "dieu kien", "bao dam", "vung chac", "hanh phuc", "am no", "bien chung"],
            ],
          },
        ],
      },
      {
        subIdeas: [
          {
            label: "Đưa dẫn chứng thực tế từ thành tựu Đổi mới (1986–nay): ổn định chính trị, tăng trưởng kinh tế, giảm nghèo, nâng cao vị thế đối ngoại",
            weight: 1.0,
            anyGroups: [
              ["doi moi", "1986", "thanh tuu", "tang truong", "kinh te", "giam ngheo", "xoa doi", "on dinh chinh tri", "vi the", "doi ngoai", "hoi nhap", "gdp", "an sinh"],
            ],
          },
        ],
      },
      {
        subIdeas: [
          {
            label: "Liên hệ trách nhiệm cụ thể của sinh viên (học tập làm chủ công nghệ, giữ bản lĩnh chính trị, phản bác thông tin sai lệch)",
            weight: 1.0,
            anyGroups: [
              ["sinh vien", "ban than", "the he tre"],
              ["hoc tap", "cong nghe", "ban linh chinh tri", "phan bac", "xuyen tac", "mang xa hoi", "ren luyen", "vua hong vua chuyen"],
            ],
          },
        ],
      },
    ],
  },

  // 5. TTHCM 305 — Liên hệ trách nhiệm sinh viên giữ gìn chủ quyền biển đảo hiện nay
  {
    key: "Anh/Chị hãy liên hệ trách nhiệm bản thân (với tư cách s",
    questionType: "Cơ sở lý luận ĐLDT + Thực tiễn Biển Đông + Trách nhiệm sinh viên",
    requiresExample: true,
    requiresStudentLink: true,
    topicCore: [
      ["bien dao", "chu quyen", "bien dong", "hoang sa", "truong sa"],
      ["lanh tho", "to quoc", "sinh vien", "trach nhiem"],
    ],
    criteriaSpecs: [
      {
        subIdeas: [
          {
            label: "Khẳng định cơ sở TTHCM: ĐLDT gắn liền với thống nhất và toàn vẹn lãnh thổ; biển đảo là bộ phận thiêng liêng không thể tách rời",
            weight: 1.0,
            anyGroups: [
              ["toan ven lanh tho", "thong nhat", "nuoc viet nam la mot", "thieng lieng", "khong the tach roi", "doc lap dan toc"],
            ],
          },
        ],
      },
      {
        subIdeas: [
          {
            label: "Nêu bối cảnh Biển Đông & dẫn chứng cụ thể (Hoàng Sa – Trường Sa, UNCLOS 1982, phản bác 'đường lưỡi bò' phi pháp trên phim ảnh/mạng)",
            weight: 1.0,
            anyGroups: [
              ["hoang sa", "truong sa", "bien dong", "duong luoi bo", "unclos", "1982", "luat phap quoc te", "phap ly", "hoa binh", "phim anh", "an pham"],
            ],
          },
        ],
      },
      {
        subIdeas: [
          {
            label: "Liên hệ hành động thiết thực của sinh viên (tìm hiểu chứng cứ lịch sử–pháp lý, truyền thông tích cực trên mạng, phản bác tin sai, Đoàn–Hội, bảo vệ môi trường biển)",
            weight: 1.0,
            anyGroups: [
              ["sinh vien", "ban than", "em"],
              ["chung cu", "lich su", "phap ly", "mang xa hoi", "khong gian mang", "phan bac", "tuyen truyen", "doan hoi", "moi truong bien", "hoc tap", "ren luyen"],
            ],
          },
        ],
      },
    ],
  },

  // 6. TTHCM 306 — Thuận lợi & khó khăn của VN trong CNH, HĐH (TKQĐ) hiện nay
  {
    key: "Anh/Chị hãy phân tích những thuận lợi và khó khăn của V",
    questionType: "Phân tích 2 mặt (Thuận lợi & Khó khăn) trong CNH–HĐH / TKQĐ",
    requiresExample: true,
    requiresStudentLink: true,
    topicCore: [
      ["cong nghiep hoa", "hien dai hoa", "cnh", "qua do"],
      ["thuan loi", "kho khan", "thach thuc", "co hoi"],
    ],
    criteriaSpecs: [
      {
        subIdeas: [
          {
            label: "Nêu tính chất & đặc điểm lớn nhất của TKQĐ theo HCM (từ nước nông nghiệp lạc hậu tiến thẳng lên CNXH không qua TBCN; lâu dài, khó khăn, gian khổ)",
            weight: 1.0,
            anyGroups: [
              ["nong nghiep lac hau", "khong qua", "khong kinh qua", "tu ban chu nghia", "lau dai", "phuc tap", "gian kho", "thoi ky qua do"],
            ],
          },
        ],
      },
      {
        subIdeas: [
          {
            label: "Phân tích các THUẬN LỢI hiện nay (ổn định chính trị, hội nhập sâu rộng, CMCN 4.0, dân số vàng, vai trò lãnh đạo của Đảng)",
            weight: 0.5,
            anyGroups: [
              ["thuan loi", "co hoi"],
              ["on dinh chinh tri", "hoi nhap", "4.0", "chuyen doi so", "dan so vang", "khoa hoc cong nghe", "fdi", "dang lanh dao", "dai doan ket"],
            ],
          },
          {
            label: "Phân tích các KHÓ KHĂN / THÁCH THỨC nổi bật (hạ tầng chưa đồng bộ, thiếu nhân lực chất lượng cao, biến đổi khí hậu, cạnh tranh toàn cầu, nguy cơ tụt hậu)",
            weight: 0.5,
            anyGroups: [
              ["kho khan", "thach thuc"],
              ["ha tang", "nhan luc chat luong cao", "bien doi khi hau", "canh tranh", "tut hau", "phu thuoc", "cong nghe loi", "xuat phat diem thap"],
            ],
          },
        ],
      },
      {
        subIdeas: [
          {
            label: "Đề xuất định hướng/giải pháp & liên hệ trách nhiệm thế hệ trẻ/sinh viên trong CNH–HĐH",
            weight: 1.0,
            anyGroups: [
              ["giai phap", "dinh huong", "xay di doi voi chong", "doi moi sang tao", "chuyen doi xanh", "trach nhiem", "the he tre", "sinh vien", "hoc tap"],
            ],
          },
        ],
      },
    ],
  },

  // 7. TTHCM 307 — Phẩm chất cá nhân nào quyết định thành công tìm đường cứu nước của HCM?
  {
    key: "Theo anh/chị, phẩm chất cá nhân nào giữ vai trò quyết đ",
    questionType: "Chốt phẩm chất quyết định nhất + Dẫn chứng lịch sử + Bài học SV",
    requiresExample: true,
    requiresStudentLink: true,
    topicCore: [
      ["pham chat", "ca nhan", "nhan to chu quan", "tu duy doc lap"],
      ["cuu nuoc", "ho chi minh", "sang tao", "tu chu"],
    ],
    criteriaSpecs: [
      {
        subIdeas: [
          {
            label: "Chốt đúng phẩm chất quyết định nhất: Tư duy độc lập, tự chủ, sáng tạo, giàu tính phê phán (gắn với lòng yêu nước nồng nàn & ý chí nghị lực phi thường)",
            weight: 1.0,
            anyGroups: [
              ["tu duy doc lap", "doc lap tu chu", "sang tao", "phe phan", "tam nhin", "y chi", "nghi luc"],
            ],
          },
        ],
      },
      {
        subIdeas: [
          {
            label: "Chứng minh bằng dẫn chứng lịch sử cụ thể (khâm phục nhưng không đi theo lối cũ Phan Bội Châu/Phan Châu Trinh; sang phương Tây; đọc Luận cương Lênin 7/1920; vận dụng sáng tạo CN Mác–Lênin)",
            weight: 1.0,
            anyGroups: [
              ["phan boi chau", "phan chau trinh", "phuong tay", "ben nha rong", "1911", "1920", "luan cuong", "lenin", "hang ho", "mac lenin", "khong di theo loi cu"],
            ],
          },
        ],
      },
      {
        subIdeas: [
          {
            label: "Liên hệ bài học thiết thực cho sinh viên (tư duy phản biện, không rập khuôn máy móc, dám đổi mới sáng tạo, tự học)",
            weight: 1.0,
            anyGroups: [
              ["sinh vien", "ban than", "bai hoc"],
              ["phan bien", "khong rap khuon", "may moc", "sang tao", "tu hoc", "chu dong", "vuot kho", "ban linh"],
            ],
          },
        ],
      },
    ],
  },

  // 8. TTHCM 308 — Bác bỏ quan điểm đòi đa đảng đối lập tại Việt Nam
  {
    key: "Hiện nay, có quan điểm cho rằng: Đảng Cộng sản Việt Nam",
    questionType: "Phản biện / Bác bỏ luận điệu sai trái (Đa đảng đối lập)",
    requiresExample: true,
    requiresStudentLink: true,
    topicCore: [
      ["da dang", "doi lap", "doc quyen", "vai tro lanh dao"],
      ["dang cong san", "dcsvn", "nhan dan", "on dinh"],
    ],
    criteriaSpecs: [
      {
        wrongStance: {
          patterns: ["dong tinh voi da dang", "nen cho phep da dang doi lap", "can co nhieu dang doi lap"],
          penalty: 1.0,
          message: "Sai lập trường cốt lõi: đề yêu cầu phản biện trên cơ sở TTHCM và thực tiễn lịch sử Việt Nam, khẳng định vai trò lãnh đạo duy nhất của ĐCSVN là tất yếu lịch sử.",
        },
        subIdeas: [
          {
            label: "Khẳng định rõ lập trường KHÔNG đồng tình / bác bỏ đa đảng đối lập",
            weight: 0.4,
            anyGroups: [
              ["khong dong tinh", "bac bo", "sai trai", "xuyen tac", "phien dien", "khong phu hop", "phan bien"],
            ],
          },
          {
            label: "Nêu cơ sở TTHCM: vai trò lãnh đạo của ĐCSVN là tất yếu lịch sử; Đảng không có lợi ích riêng, là người đầy tớ trung thành của nhân dân",
            weight: 0.6,
            anyGroups: [
              ["tat yeu lich su", "nhan dan lua chon", "day to", "khong co loi ich rieng", "phung su", "nguoi cam lai", "1930"],
            ],
          },
        ],
      },
      {
        subIdeas: [
          {
            label: "Luận cứ & dẫn chứng thực tiễn: phát triển phụ thuộc năng lực quản trị, ổn định chính trị & đồng thuận chứ không phải số lượng đảng (so sánh thành tựu Đổi mới VN vs bất ổn ở nước đa đảng)",
            weight: 1.0,
            anyGroups: [
              ["so luong dang", "nang luc", "on dinh chinh tri", "dong thuan", "bat on", "tranh gianh quyen luc", "chia re", "doi moi", "thanh tuu", "thuc tien"],
            ],
          },
        ],
      },
      {
        subIdeas: [
          {
            label: "Chỉ ra yêu cầu giữ vững niềm tin nhân dân (Đảng tự đổi mới, tự chỉnh đốn, mở rộng dân chủ, kiểm soát quyền lực) & trách nhiệm sinh viên",
            weight: 1.0,
            anyGroups: [
              ["tu chinh don", "tu doi moi", "kiem soat quyen luc", "dan chu", "chong tham nhung", "niem tin", "sinh vien", "tinh tao", "mang xa hoi", "phan bac"],
            ],
          },
        ],
      },
    ],
  },

  // 9. TTHCM 309 — Hoạt động thực tiễn HCM kết hợp sức mạnh dân tộc & quốc tế + trách nhiệm
  {
    key: "Trình bày ngắn gọn những chỉ đạo, hoạt động thực tiễn c",
    questionType: "Tổng hợp thực tiễn lịch sử HCM + Vận dụng đối ngoại + Trách nhiệm SV",
    requiresExample: true,
    requiresStudentLink: true,
    topicCore: [
      ["suc manh dan toc", "suc manh quoc te", "suc manh thoi dai", "doan ket quoc te", "dai doan ket"],
      ["ho chi minh", "viet minh", "mat tran", "hoi nhap", "doi ngoai"],
    ],
    criteriaSpecs: [
      {
        subIdeas: [
          {
            label: "Nêu hoạt động thực tiễn tiêu biểu của HCM về khối đại đoàn kết trong nước (lập Việt Minh 1941, Liên Việt, MTTQ, tập hợp toàn dân)",
            weight: 0.5,
            anyGroups: [
              ["viet minh", "1941", "lien viet", "mat tran dan toc", "dai doan ket", "toan dan", "dan van"],
            ],
          },
          {
            label: "Nêu hoạt động đoàn kết quốc tế của HCM (4 tầng mặt trận, đoàn kết Đông Dương VN–Lào–Campuchia, Á–Phi, tranh thủ nhân dân Pháp–Mỹ, nguyên tắc độc lập tự chủ / có lý có tình)",
            weight: 0.5,
            anyGroups: [
              ["4 tang", "bon tang", "dong duong", "lao", "campuchia", "a phi", "nhan dan the gioi", "nhan dan my", "nhan dan phap", "co ly co tinh", "doc lap tu chu", "tu luc canh sinh", "ngoai giao"],
            ],
          },
        ],
      },
      {
        subIdeas: [
          {
            label: "Nêu ý nghĩa vận dụng trong đối ngoại & hội nhập hiện nay (độc lập tự chủ, đa phương hóa, đa dạng hóa, là bạn & đối tác tin cậy)",
            weight: 1.0,
            anyGroups: [
              ["doi ngoai", "hoi nhap", "da phuong hoa", "da dang hoa", "doi tac tin cay", "thanh vien co trach nhiem", "ngoai giao cay tre", "hop tac", "noi luc"],
            ],
          },
        ],
      },
      {
        subIdeas: [
          {
            label: "Liên hệ trách nhiệm sinh viên (tôn trọng đa dạng vùng miền/tôn giáo, giữ đoàn kết tập thể, học ngoại ngữ & quảng bá văn hóa VN ra thế giới)",
            weight: 1.0,
            anyGroups: [
              ["sinh vien", "ban than", "em"],
              ["doan ket", "tap the", "vung mien", "ton giao", "ngoai ngu", "quang ba", "van hoa viet", "ban be quoc te", "hoi nhap"],
            ],
          },
        ],
      },
    ],
  },

  // 10. TTHCM 310 — Vì sao HCM bồi dưỡng thế hệ trẻ? Công dân toàn cầu cần làm gì?
  {
    key: "Tại sao Hồ Chí Minh lại đặc biệt quan tâm đến việc bồi ",
    questionType: "Giải thích nguyên nhân (Thế hệ trẻ) + Phẩm chất Công dân toàn cầu + Hành động SV",
    requiresExample: false,
    requiresStudentLink: true,
    topicCore: [
      ["the he tre", "thanh nien", "boi duong", "trong nguoi"],
      ["cong dan toan cau", "sinh vien", "hoi nhap"],
    ],
    criteriaSpecs: [
      {
        subIdeas: [
          {
            label: "Giải thích rõ vì sao HCM quan tâm bồi dưỡng thế hệ trẻ (chủ nhân tương lai, lực lượng kế thừa CM, Di chúc 1969 'rất quan trọng và rất cần thiết', 'trồng người')",
            weight: 1.0,
            anyGroups: [
              ["chu nhan tuong lai", "ke thua", "doi sau", "di chuc", "1969", "trong nguoi", "vua hong vua chuyen", "ruong cot", "tuong lai dat nuoc"],
            ],
          },
        ],
      },
      {
        subIdeas: [
          {
            label: "Nêu phẩm chất của công dân toàn cầu gắn với bản sắc Việt (giỏi chuyên môn, ngoại ngữ, công nghệ số, tư duy cởi mở tôn trọng đa văn hóa nhưng giữ cốt cách dân tộc)",
            weight: 1.0,
            anyGroups: [
              ["cong dan toan cau", "ngoai ngu", "cong nghe so", "ky nang so", "chuyen mon", "da van hoa", "ban sac", "hoa nhap khong hoa tan", "tu duy mo"],
            ],
          },
        ],
      },
      {
        subIdeas: [
          {
            label: "Đề xuất hành động thiết thực bản thân sinh viên làm ngay hôm nay (tự học suốt đời, rèn kỹ năng mềm, đạo đức, trách nhiệm cộng đồng)",
            weight: 1.0,
            anyGroups: [
              ["sinh vien", "ban than", "em"],
              ["tu hoc", "ky nang mem", "dao duc", "cong dong", "ren luyen", "thuc hanh", "hanh dong", "suot doi"],
            ],
          },
        ],
      },
    ],
  },

  // 11. TTHCM 311 — Thực tế phòng chống tiêu cực trong Đảng hiện nay + ví dụ báo chí + bài học
  {
    key: "Trình bày thực tế công tác phòng, chống các tiêu cực tr",
    questionType: "Cơ sở TTHCM + Thực tế & ví dụ báo chí phòng chống tiêu cực + Bài học SV",
    requiresExample: true,
    requiresStudentLink: true,
    topicCore: [
      ["phong chong", "tieu cuc", "tham nhung", "tham o", "giac noi xam"],
      ["dang", "vi du", "bai hoc", "liem chinh"],
    ],
    criteriaSpecs: [
      {
        subIdeas: [
          {
            label: "Nêu quan điểm HCM về phòng, chống tiêu cực ('giặc nội xâm': tham ô, lãng phí, quan liêu; chỉnh đốn Đảng; 'không có vùng cấm')",
            weight: 1.0,
            anyGroups: [
              ["giac noi xam", "tham o", "lang phi", "quan lieu", "dac quyen", "khong co vung cam", "khong co ngoai le", "chinh don", "trong sach"],
            ],
          },
        ],
      },
      {
        subIdeas: [
          {
            label: "Trình bày thực tế công tác phòng chống tiêu cực kèm 2+ ví dụ/đại án cụ thể từ báo chí chính thống (Việt Á, chuyến bay giải cứu, Vạn Thịnh Phát, Tân Hoàng Minh, Phúc Sơn...)",
            weight: 1.0,
            anyGroups: [
              ["viet a", "chuyen bay giai cuu", "van thinh phat", "tan hoang minh", "phuc son", "thuan an", "aic", "flc", "dai an", "bao chi", "xet xu", "thu hoi tai san"],
            ],
          },
        ],
      },
      {
        subIdeas: [
          {
            label: "Rút ra bài học trung thực, liêm chính, nói đi đôi với làm cụ thể cho bản thân sinh viên",
            weight: 1.0,
            anyGroups: [
              ["sinh vien", "ban than", "bai hoc"],
              ["trung thuc", "liem chinh", "khong gian lan", "can kiem", "noi di doi voi lam", "phap luat", "tu duong", "dao duc"],
            ],
          },
        ],
      },
    ],
  },

  // 12. TTHCM 312 — Tại sao UNESCO 1987 vinh danh HCM? + Liên hệ thế hệ trẻ
  {
    key: "Năm 1987, tại sao UNESCO vinh danh Hồ Chí Minh là “Anh ",
    questionType: "Giải thích 2 vế danh hiệu UNESCO 1987 + Liên hệ thế hệ trẻ",
    requiresExample: true,
    requiresStudentLink: true,
    topicCore: [
      ["unesco", "1987", "vinh danh", "24c"],
      ["anh hung giai phong dan toc", "nha van hoa kiet xuat"],
    ],
    criteriaSpecs: [
      {
        subIdeas: [
          {
            label: "Giải thích lý do vinh danh “Anh hùng giải phóng dân tộc” (cống hiến trọn đời cho độc lập VN & cổ vũ phong trào GPDT các nước thuộc địa chống chủ nghĩa thực dân)",
            weight: 1.0,
            anyGroups: [
              ["anh hung giai phong dan toc", "giai phong dan toc"],
              ["thuoc dia", "thuc dan", "doc lap", "co vu", "nhan loai", "chong de quoc", "hoa binh", "tu do"],
            ],
          },
        ],
      },
      {
        subIdeas: [
          {
            label: "Giải thích lý do vinh danh “Nhà văn hóa kiệt xuất” (kết tinh văn hóa VN & tinh hoa nhân loại; đóng góp to lớn về tư tưởng, giáo dục, đạo đức, văn học nghệ thuật & hiểu biết giữa các dân tộc)",
            weight: 1.0,
            anyGroups: [
              ["nha van hoa kiet xuat", "van hoa"],
              ["ket tinh", "tinh hoa nhan loai", "giao duc", "nghe thuat", "nhan van", "dao duc", "hieu biet", "ban sac", "nhat ky trong tu"],
            ],
          },
        ],
      },
      {
        subIdeas: [
          {
            label: "Liên hệ ý nghĩa với thế hệ trẻ hiện nay (tự hào dân tộc, giữ gìn bản sắc Việt & quảng bá văn hóa khi hội nhập quốc tế)",
            weight: 1.0,
            anyGroups: [
              ["the he tre", "sinh vien", "ban than"],
              ["tu hao", "ban sac", "quang ba", "hoi nhap", "hoc tap", "lan toa", "hinh anh viet nam"],
            ],
          },
        ],
      },
    ],
  },

  // 13. TTHCM 313 — So sánh giống & khác nhau xây dựng CNXH thời HCM vs hiện nay
  {
    key: "So sánh điểm giống và khác nhau về điều kiện, đặc điểm ",
    questionType: "So sánh đối chiếu 2 giai đoạn (Giống nhau & Khác nhau) + Vận dụng",
    requiresExample: true,
    requiresStudentLink: true,
    topicCore: [
      ["so sanh", "giong", "khac"],
      ["chu nghia xa hoi", "cnxh", "qua do", "hien nay"],
    ],
    criteriaSpecs: [
      {
        subIdeas: [
          {
            label: "Chỉ ra điểm GIỐNG NHAU cốt lõi (kiên định ĐLDT gắn liền CNXH, Đảng lãnh đạo, nhân dân làm chủ, hướng tới dân giàu nước mạnh hạnh phúc)",
            weight: 1.0,
            anyGroups: [
              ["giong nhau", "tuong dong", "diem chung", "kien dinh"],
              ["doc lap dan toc", "dang lanh dao", "nhan dan lam chu", "dan giau nuoc manh", "hanh phuc", "mac lenin"],
            ],
          },
        ],
      },
      {
        subIdeas: [
          {
            label: "Nêu rõ bối cảnh thời sinh thời của HCM (chiến tranh, đất nước chia cắt 2 miền, kinh tế tập trung bao cấp, có phe/hệ thống XHCN giúp đỡ)",
            weight: 0.5,
            anyGroups: [
              ["chien tranh", "chia cat", "bao cap", "he thong xhcn", "lien xo", "khang chien", "mien bac", "sinh thoi"],
            ],
          },
          {
            label: "Nêu rõ bối cảnh Việt Nam HIỆN NAY (hòa bình thống nhất, kinh tế thị trường định hướng XHCN, hội nhập toàn cầu & Cách mạng 4.0 / chuyển đổi số)",
            weight: 0.5,
            anyGroups: [
              ["hoa binh", "thong nhat", "kinh te thi truong", "dinh huong xhcn", "hoi nhap", "4.0", "chuyen doi so", "toan cau hoa", "doi moi"],
            ],
          },
        ],
      },
      {
        subIdeas: [
          {
            label: "Rút ra ý nghĩa vận dụng sáng tạo (chống giáo điều máy móc) & liên hệ trách nhiệm sinh viên",
            weight: 1.0,
            anyGroups: [
              ["van dung sang tao", "chong giao dieu", "linh hoat", "phu hop thuc tien", "sinh vien", "ban than", "hoc tap", "trach nhiem"],
            ],
          },
        ],
      },
    ],
  },

  // 14. TTHCM 314 — Văn hóa là nền tảng tinh thần, vừa là mục tiêu, vừa là động lực + thực tiễn
  {
    key: "Anh/Chị hiểu như thế nào về quan điểm “văn hóa là nền t",
    questionType: "Giải thích luận điểm 3 vế (Nền tảng – Mục tiêu – Động lực) + Thực tiễn 2 mặt + SV",
    requiresExample: true,
    requiresStudentLink: true,
    topicCore: [
      ["van hoa", "nen tang tinh than"],
      ["muc tieu", "dong luc", "ban sac"],
    ],
    criteriaSpecs: [
      {
        subIdeas: [
          {
            label: "Giải thích vế 1 — Văn hóa là NỀN TẢNG TINH THẦN (giá trị đạo đức, bản sắc, cốt cách định hình nhân cách và cố kết cộng đồng)",
            weight: 0.34,
            anyGroups: [
              ["nen tang tinh than", "cot cach", "ban sac", "nhan cach", "gia tri dao duc", "soi duong"],
            ],
          },
          {
            label: "Giải thích vế 2 — Văn hóa là MỤC TIÊU (nâng cao đời sống tinh thần, dân trí, hướng tới chân – thiện – mỹ, phát triển con người toàn diện)",
            weight: 0.33,
            anyGroups: [
              ["muc tieu", "chan thien my", "doi song tinh than", "dan tri", "hanh phuc", "con nguoi toan dien"],
            ],
          },
          {
            label: "Giải thích vế 3 — Văn hóa là ĐỘNG LỰC (khơi dậy lòng yêu nước, sức sáng tạo thúc đẩy kinh tế – xã hội phát triển bền vững)",
            weight: 0.33,
            anyGroups: [
              ["dong luc", "thuc day", "kinh te", "sang tao", "phat trien ben vung", "khoi day"],
            ],
          },
        ],
      },
      {
        subIdeas: [
          {
            label: "Liên hệ thực tiễn văn hóa hiện nay — có mặt tích cực (công nghiệp văn hóa, du lịch di sản, nghệ thuật lan tỏa bản sắc) VÀ mặt hạn chế (lệch chuẩn mạng xã hội, lai căng, thương mại hóa thô tục)",
            weight: 1.0,
            anyGroups: [
              ["cong nghiep van hoa", "di san", "du lich", "nghe thuat", "am nhac", "dien anh", "ban sac"],
              ["lech chuan", "mang xa hoi", "lai cang", "tho tuc", "thuong mai hoa", "thuc dung", "mat trai", "han che", "xau doc"],
            ],
          },
        ],
      },
      {
        subIdeas: [
          {
            label: "Nêu trách nhiệm cụ thể của sinh viên xây dựng môi trường văn hóa lành mạnh & ứng xử văn minh",
            weight: 1.0,
            anyGroups: [
              ["sinh vien", "ban than", "em"],
              ["ung xu van minh", "moi truong van hoa", "lanh manh", "giu gin ban sac", "chon loc", "quang ba", "mang xa hoi"],
            ],
          },
        ],
      },
    ],
  },

  // 15. TTHCM 01 (GK) — Hạn chế lớn nhất của nguồn nhân lực VN + liên hệ ngành đang học
  {
    key: "Anh/Chị hãy trình bày ngắn gọn hạn chế lớn nhất của ngu",
    questionType: "Chỉ rõ hạn chế lớn nhất + Liên hệ ngành học + Hành động khắc phục",
    requiresExample: true,
    requiresStudentLink: true,
    topicCore: [
      ["han che", "yeu kem", "thieu hut"],
      ["nguon nhan luc", "nhan luc", "nganh"],
    ],
    criteriaSpecs: [
      {
        subIdeas: [
          {
            label: "Xác định & phân tích hạn chế lớn nhất của nguồn nhân lực VN (thiếu nhân lực chất lượng cao, kỹ năng thực hành/ngoại ngữ/tác phong công nghiệp còn yếu)",
            weight: 1.0,
            anyGroups: [
              ["han che lon nhat", "chat luong cao", "chuyen sau", "ky nang thuc hanh", "ngoai ngu", "ky nang mem", "tac phong cong nghiep", "nang suat lao dong"],
            ],
          },
        ],
      },
      {
        subIdeas: [
          {
            label: "Liên hệ thực tiễn cụ thể với nguồn nhân lực trong ngành nghề đang theo học",
            weight: 1.0,
            anyGroups: [
              ["nganh", "chuyen nganh", "nghe nghiep", "cntt", "cong nghe", "su pham", "kinh te", "luat", "quan tri", "ngon ngu", "ke toan", "doanh nghiep", "thuc te"],
            ],
          },
        ],
      },
      {
        subIdeas: [
          {
            label: "Đề xuất hành động khắc phục của bản thân gắn tinh thần tự học của Hồ Chí Minh",
            weight: 1.0,
            anyGroups: [
              ["ban than", "sinh vien", "khac phuc", "giai phap"],
              ["tu hoc", "ho chi minh", "ngoai ngu", "thuc hanh", "ky nang", "ren luyen", "hoc di doi voi hanh"],
            ],
          },
        ],
      },
    ],
  },

  // 16. TTHCM 02 (GK) — Thuận lợi & khó khăn của VN trong TKQĐ lên CNXH
  {
    key: "Anh/Chị hãy phân tích thuận lợi và khó khăn của Việt Na",
    questionType: "Phân tích 2 mặt (Thuận lợi & Khó khăn) trong Thời kỳ quá độ",
    requiresExample: true,
    requiresStudentLink: true,
    topicCore: [
      ["thoi ky qua do", "qua do", "cnxh", "chu nghia xa hoi"],
      ["thuan loi", "kho khan"],
    ],
    criteriaSpecs: [
      {
        subIdeas: [
          {
            label: "Nêu đúng đặc điểm lớn nhất của TKQĐ ở VN theo HCM (từ nước nông nghiệp lạc hậu tiến thẳng lên CNXH, không qua giai đoạn TBCN)",
            weight: 1.0,
            anyGroups: [
              ["nong nghiep lac hau", "khong qua", "khong kinh qua", "tu ban chu nghia", "dac diem lon nhat", "lau dai", "gian kho"],
            ],
          },
        ],
      },
      {
        subIdeas: [
          {
            label: "Phân tích rõ THUẬN LỢI (vai trò lãnh đạo của Đảng, khối đại đoàn kết toàn dân, thành tựu Đổi mới, hội nhập & KHCN)",
            weight: 0.5,
            anyGroups: [
              ["thuan loi", "co hoi"],
              ["dang lanh dao", "dai doan ket", "doi moi", "hoi nhap", "khoa hoc cong nghe", "4.0", "on dinh chinh tri"],
            ],
          },
          {
            label: "Phân tích rõ KHÓ KHĂN (xuất phát điểm thấp, hạ tầng & nhân lực chất lượng cao hạn chế, biến đổi khí hậu, diễn biến quốc tế phức tạp)",
            weight: 0.5,
            anyGroups: [
              ["kho khan", "thach thuc"],
              ["xuat phat diem thap", "ha tang", "nhan luc", "bien doi khi hau", "the gioi phuc tap", "canh tranh", "tieu cuc", "tham nhung"],
            ],
          },
        ],
      },
      {
        subIdeas: [
          {
            label: "Nêu nguyên tắc/giải pháp theo HCM (“xây đi đôi với chống”, giữ vững độc lập tự chủ) & liên hệ sinh viên",
            weight: 1.0,
            anyGroups: [
              ["xay di doi voi chong", "doc lap tu chu", "sang tao", "chong giao dieu", "giai phap", "sinh vien", "ban than", "hoc tap"],
            ],
          },
        ],
      },
    ],
  },

  // 17. TTHCM 03 (GK) — Liên hệ trách nhiệm bản thân giữ gìn chủ quyền biển đảo
  {
    key: "Anh/Chị hãy liên hệ trách nhiệm bản thân trong việc giữ",
    questionType: "Cơ sở lý luận ĐLDT + Dẫn chứng Biển Đông + Trách nhiệm bản thân",
    requiresExample: true,
    requiresStudentLink: true,
    topicCore: [
      ["bien dao", "chu quyen", "hoang sa", "truong sa", "bien dong"],
      ["trach nhiem", "ban than", "lanh tho"],
    ],
    criteriaSpecs: [
      {
        subIdeas: [
          {
            label: "Khẳng định biển đảo là bộ phận lãnh thổ thiêng liêng gắn với TTHCM về độc lập dân tộc & toàn vẹn lãnh thổ",
            weight: 1.0,
            anyGroups: [
              ["toan ven lanh tho", "thieng lieng", "doc lap dan toc", "thong nhat", "nuoc viet nam la mot", "khong the tach roi"],
            ],
          },
        ],
      },
      {
        subIdeas: [
          {
            label: "Nêu dẫn chứng thực tế bảo vệ chủ quyền hiện nay (Hoàng Sa–Trường Sa, UNCLOS 1982, tẩy chay/phản bác ấn phẩm phim ảnh gài 'đường lưỡi bò')",
            weight: 1.0,
            anyGroups: [
              ["hoang sa", "truong sa", "duong luoi bo", "unclos", "1982", "phim anh", "tay chay", "luat phap quoc te", "bien dong", "chung cu"],
            ],
          },
        ],
      },
      {
        subIdeas: [
          {
            label: "Nêu hành động cụ thể của sinh viên (học tập, nâng cao nhận thức pháp lý, truyền thông tích cực, Đoàn–Hội, bảo vệ môi trường biển)",
            weight: 1.0,
            anyGroups: [
              ["sinh vien", "ban than", "em"],
              ["hoc tap", "phap ly", "truyen thong", "mang xa hoi", "phan bac", "doan hoi", "moi truong bien", "tinh nguyen"],
            ],
          },
        ],
      },
    ],
  },

  // 18. TTHCM 04 (GK) — Khó khăn của VN trong thời kỳ CNH, HĐH hiện nay
  {
    key: "Anh/Chị hãy phân tích những khó khăn của Việt Nam trong",
    questionType: "Phân tích chuyên sâu các khó khăn CNH–HĐH + Giải pháp & SV",
    requiresExample: true,
    requiresStudentLink: true,
    topicCore: [
      ["kho khan", "thach thuc", "han che"],
      ["cong nghiep hoa", "hien dai hoa", "cnh"],
    ],
    criteriaSpecs: [
      {
        subIdeas: [
          {
            label: "Nêu bối cảnh CNH–HĐH của VN xuất phát từ nền kinh tế nông nghiệp lạc hậu theo TTHCM",
            weight: 1.0,
            anyGroups: [
              ["nong nghiep lac hau", "xuat phat diem thap", "qua do", "cai tao", "ho chi minh", "cong nong nghiep hien dai"],
            ],
          },
        ],
      },
      {
        subIdeas: [
          {
            label: "Phân tích rõ 3–4 khó khăn thực tế hiện nay (thiếu nhân lực chất lượng cao, hạ tầng chưa đồng bộ, phụ thuộc công nghệ/chuỗi cung ứng, biến đổi khí hậu & cạnh tranh quốc tế)",
            weight: 1.0,
            anyGroups: [
              ["nhan luc chat luong cao", "ha tang", "chua dong bo"],
              ["cong nghe", "chuoi cung ung", "bien doi khi hau", "canh tranh", "tut hau", "von", "o nhiem"],
            ],
          },
        ],
      },
      {
        subIdeas: [
          {
            label: "Đề xuất giải pháp & liên hệ trách nhiệm học tập của sinh viên",
            weight: 1.0,
            anyGroups: [
              ["giai phap", "dao tao", "doi moi sang tao", "chuyen doi so", "chuyen doi xanh"],
              ["sinh vien", "ban than", "hoc tap", "ngoai ngu", "ky nang", "trach nhiem"],
            ],
          },
        ],
      },
    ],
  },

  // 19. TTHCM 2024 (GK) — Suy nghĩ về con đường ĐLDT gắn liền CNXH mà HCM lựa chọn
  {
    key: "Suy nghĩ của anh/chị về con đường cách mạng độc lập dân",
    questionType: "Trình bày suy nghĩ/chính kiến + Quan hệ biện chứng ĐLDT–CNXH + Dẫn chứng",
    requiresExample: true,
    requiresStudentLink: true,
    topicCore: [
      ["doc lap dan toc", "chu nghia xa hoi", "cnxh"],
      ["con duong", "lua chon", "suy nghi", "ho chi minh"],
    ],
    criteriaSpecs: [
      {
        subIdeas: [
          {
            label: "Khẳng định sự lựa chọn tất yếu, đúng đắn của lịch sử VN, phù hợp xu thế thời đại và khát vọng nhân dân",
            weight: 1.0,
            anyGroups: [
              ["tat yeu", "dung dan", "sang suot", "xu the thoi dai", "khat vong", "lua chon", "1920", "cach mang vo san"],
            ],
          },
        ],
      },
      {
        subIdeas: [
          {
            label: "Phân tích mối quan hệ biện chứng (ĐLDT là tiền đề, CNXH là điều kiện bảo đảm vững chắc cho độc lập & hạnh phúc) kèm dẫn chứng Đổi mới",
            weight: 1.0,
            anyGroups: [
              ["tien de", "co so", "dieu kien", "bao dam", "hanh phuc", "am no"],
              ["doi moi", "thanh tuu", "kinh te", "vi the", "1945", "1975", "1986", "thuc tien"],
            ],
          },
        ],
      },
      {
        subIdeas: [
          {
            label: "Liên hệ suy nghĩ, niềm tin và trách nhiệm cụ thể của sinh viên hiện nay",
            weight: 1.0,
            anyGroups: [
              ["sinh vien", "ban than", "niem tin", "tu hao"],
              ["trach nhiem", "hoc tap", "ren luyen", "bao ve", "xay dung", "phan bac", "vua hong vua chuyen"],
            ],
          },
        ],
      },
    ],
  },

  // 20. TTHCM 06 (GK) — Những hạn chế của nguồn nhân lực nước ta hiện nay
  {
    key: "Anh/Chị hãy trình bày ngắn gọn những hạn chế của nguồn ",
    questionType: "Phân tích hạn chế nguồn nhân lực + Tác động kinh tế + Giải pháp",
    requiresExample: true,
    requiresStudentLink: true,
    topicCore: [
      ["han che", "bat cap", "yeu kem"],
      ["nguon nhan luc", "nhan luc", "lao dong"],
    ],
    criteriaSpecs: [
      {
        subIdeas: [
          {
            label: "Nêu được 3–4 hạn chế nổi bật của nguồn nhân lực VN (tỷ lệ đào tạo chuyên sâu thấp, yếu ngoại ngữ–kỹ năng mềm–tác phong công nghiệp, phân bố vùng miền chưa đều, chảy máu chất xám)",
            weight: 1.0,
            anyGroups: [
              ["dao tao", "chuyen sau", "chat luong cao"],
              ["ngoai ngu", "ky nang mem", "tac phong cong nghiep", "phan bo", "chay mau chat xam", "ky luat"],
            ],
          },
        ],
      },
      {
        subIdeas: [
          {
            label: "Phân tích tác động của các hạn chế tới năng suất lao động và năng lực cạnh tranh quốc gia trong CNH–HĐH",
            weight: 1.0,
            anyGroups: [
              ["nang suat lao dong", "nang luc canh tranh", "canh tranh quoc te", "tut hau", "cnh", "tang truong", "thu hut dau tu", "tac dong", "anh huong"],
            ],
          },
        ],
      },
      {
        subIdeas: [
          {
            label: "Đề xuất giải pháp & liên hệ trách nhiệm học tập của bản thân",
            weight: 1.0,
            anyGroups: [
              ["giai phap", "dao tao", "trong nguoi", "hoc di doi voi hanh"],
              ["sinh vien", "ban than", "tu hoc", "ngoai ngu", "ky nang", "ren luyen"],
            ],
          },
        ],
      },
    ],
  },

  // 21. TTHCM 07 (GK) — Những ưu điểm của nguồn nhân lực VN + liên hệ ngành học
  {
    key: "Anh/Chị hãy trình bày ngắn gọn những ưu điểm của nguồn ",
    questionType: "Phân tích ưu điểm nguồn nhân lực + Liên hệ ngành học + Phát huy bản thân",
    requiresExample: true,
    requiresStudentLink: true,
    topicCore: [
      ["uu diem", "diem manh", "loi the"],
      ["nguon nhan luc", "nhan luc", "nganh"],
    ],
    criteriaSpecs: [
      {
        subIdeas: [
          {
            label: "Trình bày rõ 3 ưu điểm nổi bật của nguồn nhân lực VN (cơ cấu dân số vàng dồi dào, cần cù ham học hỏi, tiếp cận nhanh công nghệ số, được Đảng–Nhà nước quan tâm đào tạo)",
            weight: 1.0,
            anyGroups: [
              ["dan so vang", "tre", "doi dao"],
              ["can cu", "ham hoc", "thong minh", "cong nghe", "nhanh nhay", "sang tao", "quan tam dao tao"],
            ],
          },
        ],
      },
      {
        subIdeas: [
          {
            label: "Liên hệ cụ thể ưu điểm nguồn nhân lực trong ngành học của bản thân kèm ví dụ thực tiễn",
            weight: 1.0,
            anyGroups: [
              ["nganh", "chuyen nganh", "nghe nghiep", "cntt", "su pham", "kinh te", "luat", "quan tri", "ngon ngu", "ke toan", "ky thuat", "du lich"],
              ["thuc te", "vi du", "thuc tien", "thi truong", "cong nghe", "chuyen doi so"],
            ],
          },
        ],
      },
      {
        subIdeas: [
          {
            label: "Định hướng phát huy ưu điểm của bản thân gắn với tinh thần tự học của Hồ Chí Minh",
            weight: 1.0,
            anyGroups: [
              ["phat huy", "ban than", "sinh vien"],
              ["tu hoc", "ho chi minh", "ngoai ngu", "ky nang", "sang tao", "vua hong vua chuyen", "suot doi"],
            ],
          },
        ],
      },
    ],
  },

  // 22. extra-1 — Cơ sở khách quan hay chủ quan quyết định trực tiếp? Tại sao?
  {
    key: "Theo anh/chị, cơ sở khách quan hay cơ sở chủ quan sẽ qu",
    questionType: "Chốt lập trường (Khách quan vs Chủ quan) + Lập luận lịch sử + Bài học",
    requiresExample: true,
    requiresStudentLink: true,
    topicCore: [
      ["khach quan", "chu quan"],
      ["quyet dinh truc tiep", "quyet dinh", "hinh thanh", "tu tuong ho chi minh"],
    ],
    criteriaSpecs: [
      {
        wrongStance: {
          patterns: ["khach quan quyet dinh truc tiep", "co so khach quan la yeu to quyet dinh nhat", "chu quan khong quan trong bang khach quan"],
          penalty: 0.75,
          message: "Sai đáp án trọng tâm: Cả hai đều cần thiết, nhưng NHÂN TỐ CHỦ QUAN của Hồ Chí Minh mới giữ vai trò quyết định trực tiếp đến sự hình thành TTHCM.",
        },
        subIdeas: [
          {
            label: "Khẳng định rõ quan điểm: Cả hai đều quan trọng, nhưng NHÂN TỐ CHỦ QUAN của Hồ Chí Minh giữ vai trò QUYẾT ĐỊNH TRỰC TIẾP",
            weight: 1.0,
            anyGroups: [
              ["chu quan"],
              ["quyet dinh truc tiep", "quyet dinh nhat", "vai tro quyet dinh"],
            ],
          },
        ],
      },
      {
        subIdeas: [
          {
            label: "Đối chiếu lịch sử thuyết phục: cùng bối cảnh khách quan đầu thế kỷ XX (nhiều chí sĩ như Phan Bội Châu, Phan Châu Trinh), nhưng chỉ HCM với tư duy độc lập sáng tạo, ý chí và hoạt động thực tiễn mới tìm đúng CN Mác–Lênin",
            weight: 1.0,
            anyGroups: [
              ["cung boi canh", "cung hoan canh", "phan boi chau", "phan chau trinh", "chi si", "dau the ky xx", "tu duy doc lap", "sang tao", "ban linh", "thuc tien", "mac lenin", "bien kha nang thanh hien thuc"],
            ],
          },
        ],
      },
      {
        subIdeas: [
          {
            label: "Rút ra bài học liên hệ bản thân (không đổ lỗi hoàn cảnh, phát huy nỗ lực chủ quan trong học tập & rèn luyện)",
            weight: 1.0,
            anyGroups: [
              ["khong do loi", "hoan canh", "no luc chu quan", "tu than", "chu dong", "ban than", "sinh vien", "hoc tap", "ren luyen"],
            ],
          },
        ],
      },
    ],
  },

  // 23. extra-4 — Xây dựng Nhà nước pháp quyền XHCN hiện nay cần chú ý gì? Vị trí, vai trò & trách nhiệm SV
  {
    key: "Trong xây dựng Nhà nước pháp quyền XHCN của nhân dân, d",
    questionType: "Giải pháp xây dựng NNPQ XHCN + Vị trí/vai trò SV + Trách nhiệm pháp lý",
    requiresExample: true,
    requiresStudentLink: true,
    topicCore: [
      ["nha nuoc phap quyen", "phap quyen", "cua nhan dan", "do nhan dan", "vi nhan dan"],
      ["phap luat", "hien phap", "sinh vien", "trach nhiem"],
    ],
    criteriaSpecs: [
      {
        subIdeas: [
          {
            label: "Nêu đúng các vấn đề cần chú ý xây dựng NNPQ XHCN theo TTHCM (hoàn thiện pháp luật nhân văn, thượng tôn Hiến pháp–pháp luật; kiểm soát quyền lực; cải cách hành chính gắn chuyển đổi số; đội ngũ cán bộ công tâm vì dân)",
            weight: 1.0,
            anyGroups: [
              ["thuong ton phap luat", "hien phap", "nhan nghia", "hoan thien phap luat"],
              ["kiem soat quyen luc", "cai cach hanh chinh", "chuyen doi so", "can bo", "chong tham nhung", "quan lieu", "cong boc", "vi dan"],
            ],
          },
        ],
      },
      {
        subIdeas: [
          {
            label: "Xác định rõ VỊ TRÍ, VAI TRÒ của sinh viên (công dân trẻ có tri thức, vừa thụ hưởng vừa là chủ thể tham gia giám sát, xây dựng Nhà nước)",
            weight: 1.0,
            anyGroups: [
              ["vi tri", "vai tro", "cong dan tre", "tri thuc", "chu the", "giam sat", "dong gop", "xay dung nha nuoc"],
            ],
          },
        ],
      },
      {
        subIdeas: [
          {
            label: "Liên hệ trách nhiệm cụ thể của bản thân (sống và làm việc theo Hiến pháp, pháp luật; tuân thủ Luật An toàn giao thông / Luật An ninh mạng; chủ động tuyên truyền pháp luật)",
            weight: 1.0,
            anyGroups: [
              ["sinh vien", "ban than", "em"],
              ["song va lam viec theo hien phap", "tuan thu phap luat", "an ninh mang", "giao thong", "tuyen truyen phap luat", "phan bac", "trach nhiem"],
            ],
          },
        ],
      },
    ],
  },

  // 24. TTHCM 315 — Câu chuyện “Chiếc đồng hồ” & thực tiễn công tác cán bộ hiện nay
  {
    key: "Từ câu chuyện “Chiếc đồng hồ” của Chủ tịch Hồ Chí Minh ",
    questionType: "Rút bài học tình huống ('Chiếc đồng hồ') + Thực tiễn cán bộ + Liên hệ SV",
    requiresExample: true,
    requiresStudentLink: true,
    topicCore: [
      ["chiec dong ho", "dong ho", "doan ket", "phoi hop"],
      ["can bo", "tap the", "cuc bo", "ho chi minh"],
    ],
    criteriaSpecs: [
      {
        subIdeas: [
          {
            label: "Rút ra bài học từ câu chuyện “Chiếc đồng hồ” (1954): nguyên tắc đoàn kết, thống nhất; mọi vị trí/nhiệm vụ đều quan trọng, phối hợp nhịp nhàng vì lợi ích chung, chống kèn cựa cục bộ bè phái",
            weight: 1.0,
            anyGroups: [
              ["chiec dong ho", "1954", "kim", "bo phan"],
              ["doan ket", "thong nhat", "phoi hop", "nhiem vu chung", "ken cua", "cuc bo", "be phai"],
            ],
          },
        ],
      },
      {
        subIdeas: [
          {
            label: "Liên hệ thực tiễn công tác cán bộ hiện nay (“cán bộ tốt hay kém”, chọn đúng người đủ đức đủ tài, chống chạy chức chạy quyền/lợi ích nhóm, đặt lợi ích nhân dân lên trên hết)",
            weight: 1.0,
            anyGroups: [
              ["can bo", "tot hay kem", "du duc du tai", "cong tac can bo"],
              ["loi ich nhom", "chay chuc", "danh gia", "bo tri", "vi dan", "nhan dan", "trong sach", "hien nay"],
            ],
          },
        ],
      },
      {
        subIdeas: [
          {
            label: "Liên hệ trách nhiệm cụ thể của bản thân sinh viên (làm việc nhóm, không đùn đẩy trách nhiệm, trau dồi chuyên môn & đạo đức 'vừa hồng vừa chuyên')",
            weight: 1.0,
            anyGroups: [
              ["sinh vien", "ban than", "em"],
              ["lam viec nhom", "hop tac", "tap the", "chuyen mon", "vua hong vua chuyen", "trach nhiem", "ren luyen", "hoc tap"],
            ],
          },
        ],
      },
    ],
  },

  // 25. TTHCM 316 — Nguyên tắc thống nhất lý luận với thực tiễn trong học tập sinh viên
  {
    key: "Từ nguyên tắc thống nhất lý luận với thực tiễn của Hồ C",
    questionType: "Giải thích nguyên tắc PPL + Thực tiễn giáo dục đại học + Vận dụng SV",
    requiresExample: true,
    requiresStudentLink: true,
    topicCore: [
      ["ly luan", "thuc tien"],
      ["mu quang", "ly luan suong", "hoc di doi voi hanh", "sinh vien"],
    ],
    criteriaSpecs: [
      {
        subIdeas: [
          {
            label: "Giải thích đúng nguyên tắc thống nhất lý luận và thực tiễn (lý luận định hướng thực tiễn khỏi mù quáng/chủ quan; thực tiễn kiểm chứng và làm giàu lý luận, tránh lý luận suông)",
            weight: 1.0,
            anyGroups: [
              ["mu quang", "chu quan", "dinh huong", "soi duong"],
              ["ly luan suong", "kiem chung", "phong phu", "bien chung"],
            ],
          },
        ],
      },
      {
        subIdeas: [
          {
            label: "Phân tích ý nghĩa thực tiễn giáo dục đại học & nhân lực hiện nay (khắc phục học vẹt, học tủ, nặng bằng cấp thiếu thực hành trước chuyển đổi số & thị trường lao động)",
            weight: 1.0,
            anyGroups: [
              ["giao duc", "dai hoc", "thi truong lao dong", "chuyen doi so", "nhan luc"],
              ["hoc vet", "hoc tu", "thuc hanh", "ky nang", "bang cap", "giai quyet van de"],
            ],
          },
        ],
      },
      {
        subIdeas: [
          {
            label: "Nêu cách vận dụng cụ thể của bản thân sinh viên (học đi đôi với hành, đồ án/thực tập/nghiên cứu khoa học, rèn đạo đức 'nói đi đôi với làm')",
            weight: 1.0,
            anyGroups: [
              ["sinh vien", "ban than", "em"],
              ["hoc di doi voi hanh", "do an", "thuc tap", "nghien cuu khoa hoc", "noi di doi voi lam", "chuyen nganh", "ren luyen"],
            ],
          },
        ],
      },
    ],
  },

  // 26. Drive Ôn tập — Thuận lợi & khó khăn của VN trong CNH – HĐH hiện nay
  {
    key: "Anh/Chị hãy trình bày ngắn gọn những thuận lợi và khó k",
    questionType: "Phân tích 2 mặt (Thuận lợi & Khó khăn CNH–HĐH) + Trách nhiệm SV",
    requiresExample: true,
    requiresStudentLink: true,
    topicCore: [
      ["cong nghiep hoa", "hien dai hoa", "cnh", "hdh"],
      ["thuan loi", "kho khan", "thach thuc"],
    ],
    wrongStance: [
      "khong can cong nghiep hoa",
      "bo qua cong nghiep hoa",
      "tu bo hoi nhap",
    ],
    criteriaSpecs: [
      {
        subIdeas: [
          {
            label: "Phân tích rõ THUẬN LỢI của VN trong CNH–HĐH hiện nay (ổn định chính trị, hội nhập quốc tế, CMCN 4.0/chuyển đổi số, lực lượng lao động trẻ)",
            weight: 1.0,
            anyGroups: [
              ["thuan loi", "co hoi"],
              ["on dinh chinh tri", "hoi nhap", "4.0", "chuyen doi so", "cong nghe", "lao dong tre", "dang lanh dao", "fta"],
            ],
          },
        ],
      },
      {
        subIdeas: [
          {
            label: "Phân tích rõ KHÓ KHĂN, thách thức hiện nay (xuất phát điểm/hạ tầng/công nghệ lõi thấp, thiếu nhân lực chất lượng cao, cạnh tranh quốc tế, biến đổi khí hậu)",
            weight: 1.0,
            anyGroups: [
              ["kho khan", "thach thuc", "han che"],
              ["xuat phat diem", "ha tang", "cong nghe loi", "nhan luc", "chat luong cao", "tut hau", "canh tranh", "bien doi khi hau", "moi truong"],
            ],
          },
        ],
      },
      {
        subIdeas: [
          {
            label: "Nêu suy nghĩ bám TTHCM (tự lực tự cường, xây dựng con người XHCN) & hành động cụ thể của sinh viên (chuyên môn, ngoại ngữ, kỹ năng số, tác phong công nghiệp)",
            weight: 1.0,
            anyGroups: [
              ["sinh vien", "ban than", "em"],
              ["ho chi minh", "tu luc", "con nguoi", "ngoai ngu", "ky nang so", "cong nghe", "tac phong cong nghiep", "hoc di doi voi hanh", "ren luyen"],
            ],
          },
        ],
      },
    ],
  },
];
