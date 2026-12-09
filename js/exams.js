/* Ngân hàng đề luyện thi Tư tưởng Hồ Chí Minh — chuẩn cấu trúc SGU */
window.TTHCM_DATA = (function () {
  const ESSAY_RUBRIC = [
    { id: "theory", label: "Nêu đúng cơ sở lý luận gắn với nội dung môn học", pts: 0.75 },
    { id: "evidence", label: "Có ví dụ thực tế / dẫn chứng báo chí chính thống rõ ràng", pts: 0.75 },
    { id: "analysis", label: "Phân tích được nguyên nhân/giải pháp và liên hệ trách nhiệm bản thân", pts: 0.75 },
    { id: "format", label: "Bố cục mạch lạc, đúng trọng tâm, gọn trong khoảng 250 từ", pts: 0.25 }
  ];

  // Kho 4 đề cuối kỳ chuẩn SGU (6 câu TNKQ + 3 bài đọc × 3 câu + 1 tự luận ~250 từ)
  // + 1 đề giữa kỳ chuẩn SGU (4 câu TNKQ + 2 bài đọc × 3 câu + 1 tự luận)
  const EXAMS = [
    {
      id: "ck-102",
      name: "Đề Cuối Kỳ 01 — Mã đề 102 (Chuẩn 6 chương)",
      type: "final",
      headerTitle: "ĐỀ THI KẾT THÚC HỌC PHẦN",
      code: "102",
      tag: "Cuối kỳ · 6 chương",
      durationMinutes: 60,
      part1: [
        {
          id: "ck102-p1-1",
          chapter: "Chương 2",
          pts: 0.5,
          question: "Ai là người chủ trì Hội nghị hợp nhất các tổ chức cộng sản ở Việt Nam đầu năm 1930?",
          options: ["Trần Phú", "Nguyễn Văn Cừ", "Lê Hồng Phong", "Nguyễn Ái Quốc"],
          answer: 3,
          explanation: "Đầu năm 1930 (từ 6/1 đến 7/2/1930) tại Hương Cảng, Nguyễn Ái Quốc đã chủ trì Hội nghị hợp nhất thành lập Đảng Cộng sản Việt Nam."
        },
        {
          id: "ck102-p1-2",
          chapter: "Chương 4",
          pts: 0.5,
          question: "Theo tư tưởng Hồ Chí Minh, Nhà nước Việt Nam mang bản chất giai cấp công nhân đồng thời phục vụ và bảo vệ lợi ích của đối tượng nào?",
          options: [
            "Riêng giai cấp công nhân",
            "Riêng tầng lớp trí thức",
            "Nhân dân lao động và toàn thể dân tộc Việt Nam",
            "Các tổ chức kinh tế nhà nước"
          ],
          answer: 2,
          explanation: "Bản chất giai cấp công nhân của Nhà nước thống nhất với tính nhân dân và tính dân tộc sâu sắc, bảo vệ lợi ích của nhân dân lao động và cả dân tộc."
        },
        {
          id: "ck102-p1-3",
          chapter: "Chương 1",
          pts: 0.5,
          question: "Đối tượng nghiên cứu chính của học phần Tư tưởng Hồ Chí Minh là gì?",
          options: [
            "Tiểu sử và các chặng đường hoạt động của Hồ Chí Minh",
            "Hệ thống quan điểm toàn diện, sâu sắc của Hồ Chí Minh và quá trình vận động của nó trong thực tiễn",
            "Các tác phẩm báo chí và thơ văn của Hồ Chí Minh",
            "Phong cách sinh hoạt hằng ngày của Hồ Chí Minh"
          ],
          answer: 1,
          explanation: "Đối tượng nghiên cứu gồm toàn bộ hệ thống quan điểm lý luận của Hồ Chí Minh và quá trình hệ thống quan điểm ấy vận động trong thực tiễn cách mạng Việt Nam."
        },
        {
          id: "ck102-p1-4",
          chapter: "Chương 3",
          pts: 0.5,
          question: "Theo quan điểm của Hồ Chí Minh, cách mạng giải phóng dân tộc phải được tiến hành bằng phương pháp nào?",
          options: [
            "Phương pháp bạo lực cách mạng của quần chúng",
            "Chỉ đàm phán ngoại giao hòa bình",
            "Hoạt động ám sát cá nhân",
            "Cải cách nghị trường đơn thuần"
          ],
          answer: 0,
          explanation: "Hồ Chí Minh khẳng định phải dùng bạo lực cách mạng của quần chúng (kết hợp đấu tranh chính trị và đấu tranh vũ trang) để chống lại bạo lực phản cách mạng."
        },
        {
          id: "ck102-p1-5",
          chapter: "Chương 6",
          pts: 0.5,
          question: "Trong các chuẩn mực đạo đức cách mạng theo tư tưởng Hồ Chí Minh, phẩm chất nào bao trùm, quan trọng nhất và chi phối các phẩm chất khác?",
          options: [
            "Cần, kiệm, liêm, chính, chí công vô tư",
            "Trung với nước, hiếu với dân",
            "Thương yêu con người, sống có tình nghĩa",
            "Tinh thần quốc tế trong sáng"
          ],
          answer: 1,
          explanation: "'Trung với nước, hiếu với dân' là phẩm chất đạo đức bao trùm, quan trọng nhất, chi phối các phẩm chất khác; còn 'Cần, kiệm, liêm, chính, chí công vô tư' là nội dung cốt lõi gắn với hoạt động hằng ngày."
        },
        {
          id: "ck102-p1-6",
          chapter: "Chương 5",
          pts: 0.5,
          question: "Tổ chức chính trị - xã hội nào hiện nay giữ vai trò tập hợp, phát huy khối đại đoàn kết toàn dân tộc ở nước ta?",
          options: [
            "Mặt trận Việt Minh",
            "Hội Liên hiệp quốc dân Việt Nam",
            "Mặt trận Tổ quốc Việt Nam",
            "Hội Liên hiệp thuộc địa"
          ],
          answer: 2,
          explanation: "Hiện nay, Mặt trận Tổ quốc Việt Nam là hình thức tổ chức của Mặt trận dân tộc thống nhất tập hợp khối đại đoàn kết toàn dân tộc."
        }
      ],
      part2: [
        {
          id: "ck102-r1",
          title: "Bài đọc 1",
          chapter: "Chương 4",
          passage: "Trong tư tưởng xây dựng Đảng và bộ máy nhà nước, Hồ Chí Minh đặc biệt nhấn mạnh vị trí then chốt của đội ngũ cán bộ. Người coi cán bộ là cầu nối đưa đường lối, chính sách đến với nhân dân, đồng thời phản ánh trung thực tâm tư, tình hình đời sống của quần chúng để tổ chức điều chỉnh chủ trương cho sát thực tế. Vì vậy, công tác cán bộ đòi hỏi phải hiểu và đánh giá đúng người, chú trọng đào tạo bồi dưỡng thiết thực, bố trí và đề bạt hợp lý, kết hợp hài hòa giữa cán bộ trẻ với cán bộ có kinh nghiệm, kiên quyết chống bệnh cục bộ địa phương, phòng ngừa tiêu cực và thường xuyên kiểm tra, giúp đỡ cán bộ trong quá trình công tác.",
          questions: [
            {
              id: "ck102-r1-q1",
              pts: 0.5,
              question: "Nhân tố nào giữ vai trò quyết định trực tiếp đối với sự trong sạch và vững mạnh của tổ chức Đảng?",
              options: [
                "Quy mô cơ sở vật chất của tổ chức",
                "Số lượng văn bản ban hành hằng năm",
                "Phẩm chất đạo đức và năng lực của đội ngũ cán bộ, đảng viên",
                "Thời gian thành lập của các đơn vị cơ sở"
              ],
              answer: 2,
              explanation: "Cán bộ là gốc của mọi công việc; năng lực và phẩm chất của đội ngũ cán bộ, đảng viên quyết định trực tiếp sự vững mạnh của tổ chức."
            },
            {
              id: "ck102-r1-q2",
              pts: 0.5,
              question: "Theo nội dung bài đọc, biện pháp trực tiếp giúp sớm phát hiện sai phạm và tiêu cực trong công tác cán bộ là gì?",
              options: [
                "Thường xuyên kiểm tra, giám sát và giúp đỡ cán bộ",
                "Luân chuyển cán bộ thật nhanh giữa các địa bàn",
                "Chỉ bố trí cán bộ trẻ vào vị trí quản lý",
                "Giảm bớt quy trình đánh giá định kỳ"
              ],
              answer: 0,
              explanation: "Kiểm tra thường xuyên giúp kịp thời phát hiện thiếu sót, ngăn chặn tiêu cực và uốn nắn cán bộ ngay từ đầu."
            },
            {
              id: "ck102-r1-q3",
              pts: 0.5,
              question: "Để phát huy tối đa năng lực thực chất của đội ngũ cán bộ, yêu cầu cơ bản nhất là gì?",
              options: [
                "Chỉ căn cứ vào bằng cấp học vị khi đề bạt",
                "Hiểu đúng, đánh giá đúng và bố trí sử dụng đúng người, đúng việc",
                "Ưu tiên thâm niên công tác cao nhất",
                "Tập trung huấn luyện lý thuyết dài hạn"
              ],
              answer: 1,
              explanation: "Hiểu và đánh giá đúng cán bộ là khâu bao trùm để sắp xếp, sử dụng đúng sở trường và phát huy năng lực của mỗi người."
            }
          ]
        },
        {
          id: "ck102-r2",
          title: "Bài đọc 2",
          chapter: "Chương 5",
          passage: "Trong hai cuộc kháng chiến bảo vệ độc lập dân tộc thế kỷ XX, hoạt động đối ngoại tích cực theo tư tưởng Hồ Chí Minh đã góp phần nâng cao vị thế Việt Nam trên trường quốc tế. Việt Nam đã tranh thủ được sự đồng tình, giúp đỡ quý báu của các nước xã hội chủ nghĩa, phong trào giải phóng dân tộc và đông đảo nhân dân yêu chuộng hòa bình trên thế giới, kể cả lực lượng tiến bộ ngay trong lòng các nước tham chiến. Thực tiễn đó tạo nên hệ thống bốn tầng mặt trận phối hợp chặt chẽ: khối đại đoàn kết trong nước, liên minh đoàn kết ba nước Đông Dương, mặt trận nhân dân Á – Phi và mặt trận nhân dân thế giới ủng hộ Việt Nam.",
          questions: [
            {
              id: "ck102-r2-q1",
              pts: 0.5,
              question: "Trong kháng chiến chống chiến tranh xâm lược, lực lượng nào ngay tại nước đối phương đã lên tiếng phản đối chiến tranh và ủng hộ nhân dân Việt Nam?",
              options: [
                "Giới tài phiệt công nghiệp quân sự",
                "Nhân dân yêu chuộng hòa bình và các lực lượng tiến bộ",
                "Các tập đoàn truyền thông bảo thủ",
                "Bộ máy chính quyền đương nhiệm"
              ],
              answer: 1,
              explanation: "Hồ Chí Minh luôn phân biệt rõ giữa thế lực xâm lược với nhân dân lao động, nhân dân yêu chuộng hòa bình ở chính quốc."
            },
            {
              id: "ck102-r2-q2",
              pts: 0.5,
              question: "Mặt trận quốc tế nào phối hợp trực tiếp, kề vai sát cánh cùng Việt Nam trong hai cuộc kháng chiến để đi tới thắng lợi?",
              options: [
                "Mặt trận đoàn kết ba nước Việt Nam – Lào – Campuchia",
                "Khối liên minh thương mại châu Âu",
                "Tổ chức các nước châu Mỹ",
                "Liên minh kinh tế khu vực Bắc Mỹ"
              ],
              answer: 0,
              explanation: "Mặt trận đoàn kết Việt Nam – Lào – Campuchia có sự phối hợp chặt chẽ, góp phần rất lớn vào thắng lợi chung của cách mạng ba nước."
            },
            {
              id: "ck102-r2-q3",
              pts: 0.5,
              question: "Mục tiêu cốt lõi của việc thực hiện đoàn kết quốc tế trong tư tưởng Hồ Chí Minh là gì?",
              options: [
                "Thay thế hoàn toàn nội lực trong nước bằng viện trợ bên ngoài",
                "Kết hợp sức mạnh dân tộc với sức mạnh thời đại để tạo sức mạnh tổng hợp cho thắng lợi cách mạng",
                "Chỉ mở rộng giao thương kinh tế thuần túy",
                "Thành lập các liên minh quân sự thường trực"
              ],
              answer: 1,
              explanation: "Đoàn kết quốc tế nhằm kết hợp sức mạnh dân tộc với sức mạnh thời đại, tạo sức mạnh tổng hợp cho cách mạng Việt Nam và góp phần vào mục tiêu tiến bộ của nhân loại."
            }
          ]
        },
        {
          id: "ck102-r3",
          title: "Bài đọc 3",
          chapter: "Chương 2 & 3",
          passage: "Đầu thế kỷ XX, cùng với quá trình khai thác thuộc địa, giai cấp công nhân Việt Nam ra đời và sớm gắn bó mật thiết với phong trào yêu nước truyền thống của dân tộc. Đây là mảnh đất thuận lợi để chủ nghĩa Mác – Lênin thâm nhập vào đời sống chính trị nước ta. Thông qua hoạt động báo chí, đào tạo cán bộ và chuẩn bị toàn diện về tư tưởng, chính trị, tổ chức trong thập niên 1920, Nguyễn Ái Quốc đã truyền bá lý luận cách mạng mới vào phong trào công nhân và phong trào yêu nước, dẫn tới sự ra đời của Đảng Cộng sản Việt Nam, mở ra bước ngoặt chấm dứt khủng hoảng đường lối cứu nước.",
          questions: [
            {
              id: "ck102-r3-q1",
              pts: 0.5,
              question: "Theo phân tích lịch sử trong môn học, vì sao giai cấp công nhân Việt Nam có tinh thần đấu tranh kiên quyết và cách mạng triệt để?",
              options: [
                "Vì chiếm tỷ lệ dân số đông nhất cả nước thời bấy giờ",
                "Vì sở hữu nhiều tư liệu sản xuất hiện đại",
                "Vì phải chịu nhiều tầng áp bức bóc lột và có quan hệ gắn bó với nông dân, dân tộc",
                "Vì được chính quyền thực dân đào tạo đại học ở nước ngoài"
              ],
              answer: 2,
              explanation: "Giai cấp công nhân Việt Nam chịu 3 tầng áp bức bóc lột (đế quốc, phong kiến, tư sản), đại diện cho phương thức sản xuất tiên tiến và gắn bó mật thiết với nhân dân lao động."
            },
            {
              id: "ck102-r3-q2",
              pts: 0.5,
              question: "Con đường cứu nước mà Hồ Chí Minh xác định cho dân tộc Việt Nam là con đường nào?",
              options: [
                "Con đường cách mạng dân chủ tư sản kiểu cũ",
                "Con đường cải lương dựa vào chính quyền bảo hộ",
                "Con đường cách mạng vô sản gắn độc lập dân tộc với chủ nghĩa xã hội",
                "Con đường khôi phục chế độ quân chủ lập hiến"
              ],
              answer: 2,
              explanation: "Hồ Chí Minh lựa chọn con đường cách mạng vô sản — độc lập dân tộc gắn liền với chủ nghĩa xã hội."
            },
            {
              id: "ck102-r3-q3",
              pts: 0.5,
              question: "Quy luật ra đời đặc thù của Đảng Cộng sản Việt Nam theo tư tưởng Hồ Chí Minh là sự kết hợp của những yếu tố nào?",
              options: [
                "Chủ nghĩa Mác – Lênin với phong trào công nhân",
                "Chủ nghĩa Mác – Lênin với phong trào công nhân và phong trào yêu nước Việt Nam",
                "Phong trào yêu nước với tư tưởng dân chủ tư sản phương Tây",
                "Phong trào nông dân với phong trào tiểu tư sản thành thị"
              ],
              answer: 1,
              explanation: "Điểm sáng tạo nổi bật của Hồ Chí Minh là bổ sung yếu tố 'phong trào yêu nước' bên cạnh chủ nghĩa Mác – Lênin và phong trào công nhân."
            }
          ]
        }
      ],
      part3: {
        pts: 2.5,
        wordLimit: 250,
        prompt: "Anh/Chị hãy nêu 01 ví dụ thực tế về tình trạng suy thoái đạo đức, lối sống của một bộ phận cán bộ, đảng viên (thông qua tư liệu báo chí chính thống ở Việt Nam). Theo anh/chị, nguồn gốc quan trọng nhất dẫn đến tình trạng này là gì? Đề xuất giải pháp ngắn gọn (giới hạn khoảng 250 từ).",
        outline: [
          "Khẳng định quan điểm Hồ Chí Minh: Đạo đức là gốc của người cách mạng; phòng chống tiêu cực (tham ô, lãng phí, quan liêu, đặc quyền đặc lợi) là nhiệm vụ thường xuyên.",
          "Ví dụ thực tế từ báo chí chính thống: Nêu ngắn gọn 1 vụ việc lớn đã được cơ quan chức năng xử lý công khai (ví dụ: vụ án Việt Á trong phòng chống dịch, hoặc vụ án chuyến bay giải cứu, hoặc vụ án sai phạm đấu thầu tại các dự án công).",
          "Nguồn gốc quan trọng nhất (theo Hồ Chí Minh): Nguyên nhân chủ quan từ căn 'bệnh mẹ' là chủ nghĩa cá nhân — đặt lợi ích riêng lên trên lợi ích của nhân dân, thiếu tu dưỡng đạo đức suốt đời.",
          "Giải pháp & liên hệ bản thân: Kết hợp 'xây' và 'chống' (giáo dục đạo đức gắn với kiểm soát quyền lực, xử lý nghiêm minh pháp luật); sinh viên rèn luyện trung thực, liêm chính ngay từ học tập và nghề nghiệp."
        ],
        sample: "Theo tư tưởng Hồ Chí Minh, đạo đức là cái gốc của người cách mạng; một bộ máy trong sạch phải kiên quyết phòng, chống tham ô, lãng phí, quan liêu và đặc quyền đặc lợi. Tuy nhiên, thực tiễn thời gian qua qua phản ánh của báo chí chính thống vẫn ghi nhận những vụ việc suy thoái nghiêm trọng. Điển hình là vụ án nâng khống giá kit xét nghiệm tại Công ty Việt Á được Tòa án nhân dân đưa ra xét xử công khai: một số cán bộ quản lý đã lợi dụng bối cảnh dịch bệnh khẩn cấp để nhận hối lộ, gây thiệt hại lớn cho ngân sách và làm tổn thương niềm tin xã hội. Theo tôi, bên cạnh kẽ hở trong cơ chế quản lý, nguồn gốc quan trọng nhất dẫn đến tình trạng suy thoái này xuất phát từ nguyên nhân chủ quan mà Hồ Chí Minh gọi là căn 'bệnh mẹ' — chủ nghĩa cá nhân. Khi cán bộ buông lỏng tu dưỡng, đặt lợi ích vật chất cá nhân lên trên lợi ích của nhân dân, họ dễ sa vào lợi dụng chức vụ, quyền hạn. Để khắc phục, cần thực hiện đồng bộ giữa kiểm soát quyền lực, minh bạch công vụ, xử lý nghiêm minh theo pháp luật với việc đề cao nêu gương và giám sát của nhân dân. Là sinh viên, bản thân em cần rèn luyện lối sống trung thực, tinh thần trách nhiệm và đạo đức nghề nghiệp ngay từ trên ghế nhà trường."
      }
    },

    {
      id: "ck-101",
      name: "Đề Cuối Kỳ 02 — Mã đề 101 (Chuẩn 6 chương)",
      type: "final",
      headerTitle: "ĐỀ THI KẾT THÚC HỌC PHẦN",
      code: "101",
      tag: "Cuối kỳ · 6 chương",
      durationMinutes: 60,
      part1: [
        {
          id: "ck101-p1-1",
          chapter: "Chương 1",
          pts: 0.5,
          question: "Trong quá trình nghiên cứu, học tập tư tưởng Hồ Chí Minh, yêu cầu dựa trên những thành tựu đã có để vận dụng, bổ sung và tạo ra thành tựu mới trong bối cảnh mới thuộc nguyên tắc phương pháp luận nào?",
          options: [
            "Quan điểm lịch sử – cụ thể",
            "Quan điểm kế thừa và phát triển",
            "Thống nhất tính đảng và tính khoa học",
            "Quan điểm toàn diện và hệ thống"
          ],
          answer: 1,
          explanation: "Quan điểm kế thừa và phát triển đòi hỏi không chỉ tiếp thu mà còn biết vận dụng, phát triển sáng tạo tư tưởng Hồ Chí Minh trong điều kiện lịch sử mới."
        },
        {
          id: "ck101-p1-2",
          chapter: "Chương 2",
          pts: 0.5,
          question: "Những quan điểm sáng tạo của Hồ Chí Minh về cách mạng Việt Nam gặp nhiều thử thách, bất đồng từ khuynh hướng 'tả khuynh' trong Quốc tế Cộng sản ở giai đoạn nào?",
          options: [
            "Thời kỳ 1911 – 1920",
            "Thời kỳ 1920 – 1930",
            "Thời kỳ 1930 – 1941",
            "Thời kỳ 1941 – 1969"
          ],
          answer: 2,
          explanation: "Giai đoạn 1930 – 1941 là thời kỳ vượt qua thử thách, giữ vững đường lối, phương pháp cách mạng Việt Nam đúng đắn, sáng tạo."
        },
        {
          id: "ck101-p1-3",
          chapter: "Chương 3",
          pts: 0.5,
          question: "Theo Hồ Chí Minh, mối quan hệ giữa cách mạng giải phóng dân tộc ở thuộc địa và cách mạng vô sản ở chính quốc là mối quan hệ như thế nào?",
          options: [
            "Mối quan hệ lệ thuộc một chiều vào chính quốc",
            "Mối quan hệ bình đẳng, không lệ thuộc và có tác động qua lại lẫn nhau",
            "Mối quan hệ chính – phụ, thuộc địa là thứ yếu",
            "Tách rời hoàn toàn, không liên hệ với nhau"
          ],
          answer: 1,
          explanation: "Hồ Chí Minh ví hai cuộc cách mạng như 'hai cánh của một con chim' — quan hệ bình đẳng, không lệ thuộc, và cách mạng thuộc địa có thể chủ động giành thắng lợi trước."
        },
        {
          id: "ck101-p1-4",
          chapter: "Chương 4",
          pts: 0.5,
          question: "Điểm đặc sắc nhất thể hiện tính nhân văn sâu sắc trong tư tưởng Hồ Chí Minh về Nhà nước pháp quyền là đặc trưng nào?",
          options: [
            "Nhà nước quản lý thuần túy bằng mệnh lệnh hành chính",
            "Nhà nước pháp quyền nhân nghĩa",
            "Nhà nước tập trung toàn bộ quyền lực vào một cá nhân",
            "Nhà nước chỉ dùng đạo đức, không cần hệ thống pháp luật"
          ],
          answer: 1,
          explanation: "Nhà nước pháp quyền nhân nghĩa (tôn trọng, bảo đảm thực hiện đầy đủ các quyền con người; pháp luật nghiêm minh nhưng nhân văn, khuyến thiện) là nét đặc sắc nổi bật của Hồ Chí Minh."
        },
        {
          id: "ck101-p1-5",
          chapter: "Chương 5",
          pts: 0.5,
          question: "Tổ chức Mặt trận dân tộc thống nhất nào do Hồ Chí Minh sáng lập năm 1941 đã tập hợp toàn dân làm nên thắng lợi Cách mạng Tháng Tám 1945?",
          options: [
            "Hội Phản đế đồng minh",
            "Mặt trận Dân chủ Đông Dương",
            "Mặt trận Việt Minh (Việt Nam Độc lập Đồng minh)",
            "Mặt trận Liên Việt"
          ],
          answer: 2,
          explanation: "Tháng 5/1941, Hội nghị Trung ương 8 do Hồ Chí Minh chủ trì quyết định thành lập Mặt trận Việt Minh, tập hợp rộng rãi mọi tầng lớp yêu nước."
        },
        {
          id: "ck101-p1-6",
          chapter: "Chương 6",
          pts: 0.5,
          question: "Theo Hồ Chí Minh, nguyên tắc đầu tiên và quan trọng bậc nhất trong xây dựng đạo đức cách mạng là gì?",
          options: [
            "Nói đi đôi với làm, nêu gương về đạo đức",
            "Phê bình công khai mọi khuyết điểm",
            "Học thuộc lòng các chuẩn mực đạo đức",
            "Tách biệt đạo đức công vụ với đời sống cá nhân"
          ],
          answer: 0,
          explanation: "Ba nguyên tắc xây dựng đạo đức gồm: (1) Nói đi đôi với làm, nêu gương về đạo đức (quan trọng bậc nhất); (2) Xây đi đôi với chống; (3) Tu dưỡng đạo đức suốt đời."
        }
      ],
      part2: [
        {
          id: "ck101-r1",
          title: "Bài đọc 1",
          chapter: "Chương 3",
          passage: "Trong các bài viết và bài nói chuyện của mình, Hồ Chí Minh không đóng khung chủ nghĩa xã hội trong một công thức trừu tượng duy nhất, mà tiếp cận linh hoạt từ nhiều phương diện như kinh tế, chính trị, văn hóa, khoa học kỹ thuật và động lực phát triển. Điểm chung xuyên suốt mọi cách diễn đạt giản dị, gần gũi ấy đều hướng đến mục tiêu thiết thực: giúp nhân dân lao động thoát khỏi nghèo nàn, lạc hậu, ai cũng có việc làm, được ấm no, học hành và sống đời hạnh phúc trong một đất nước dân giàu, nước mạnh.",
          questions: [
            {
              id: "ck101-r1-q1",
              pts: 0.5,
              question: "Theo cách tiếp cận giản dị của Hồ Chí Minh, mục tiêu trước hết của chủ nghĩa xã hội là gì?",
              options: [
                "Phát triển riêng công nghiệp nặng quy mô lớn",
                "Làm cho nhân dân lao động thoát nạn bần cùng, có công ăn việc làm, được ấm no và hạnh phúc",
                "Xây dựng các đô thị hiện đại trước khi cải thiện đời sống nông thôn",
                "Áp dụng nguyên mẫu mô hình của nước ngoài"
              ],
              answer: 1,
              explanation: "Hồ Chí Minh diễn đạt mục tiêu CNXH rất mộc mạc, thiết thực: làm cho dân thoát nghèo, có việc làm, ấm no, hạnh phúc, dân giàu nước mạnh."
            },
            {
              id: "ck101-r1-q2",
              pts: 0.5,
              question: "Mục tiêu tổng quát, cao nhất và cuối cùng của quá trình xây dựng chủ nghĩa xã hội theo tư tưởng Hồ Chí Minh là gì?",
              options: [
                "Mở rộng quan hệ thương mại quốc tế",
                "Không ngừng nâng cao đời sống vật chất, tinh thần và mang lại hạnh phúc cho nhân dân",
                "Hoàn thiện bộ máy hành chính nhà nước",
                "Gia tăng sản lượng xuất khẩu nông sản"
              ],
              answer: 1,
              explanation: "Mọi mục tiêu chính trị, kinh tế, văn hóa, xã hội cuối cùng đều nhằm mang lại cuộc sống ấm no, tự do và hạnh phúc cho nhân dân."
            },
            {
              id: "ck101-r1-q3",
              pts: 0.5,
              question: "Theo tư tưởng Hồ Chí Minh, động lực nội sinh quan trọng nhất quyết định thành công của công cuộc xây dựng chủ nghĩa xã hội là yếu tố nào?",
              options: [
                "Nguồn tài nguyên thiên nhiên dồi dào",
                "Vốn vay và viện trợ từ nước ngoài",
                "Con người và sức mạnh đại đoàn kết, quyền làm chủ của nhân dân",
                "Vị trí địa lý thuận lợi"
              ],
              answer: 2,
              explanation: "Hồ Chí Minh khẳng định con người (nhân dân lao động được phát huy lợi ích và quyền làm chủ) là động lực quan trọng nhất của CNXH."
            }
          ]
        },
        {
          id: "ck101-r2",
          title: "Bài đọc 2",
          chapter: "Chương 1 & 2",
          passage: "Tư tưởng Hồ Chí Minh được Đảng Cộng sản Việt Nam khẳng định là một hệ thống quan điểm toàn diện và sâu sắc về những vấn đề cơ bản của cách mạng Việt Nam. Hệ thống tư tưởng này hình thành từ sự vận dụng và phát triển sáng tạo chủ nghĩa Mác – Lênin vào điều kiện cụ thể của Việt Nam, kết hợp với việc kế thừa các giá trị truyền thống tốt đẹp của dân tộc và tiếp thu chọn lọc tinh hoa văn hóa nhân loại phương Đông lẫn phương Tây, trở thành tài sản tinh thần to lớn soi đường cho sự nghiệp cách mạng.",
          questions: [
            {
              id: "ck101-r2-q1",
              pts: 0.5,
              question: "Cơ sở lý luận nào giữ vai trò thế giới quan, phương pháp luận và quyết định bản chất khoa học, cách mạng của tư tưởng Hồ Chí Minh?",
              options: [
                "Chủ nghĩa Mác – Lênin",
                "Tư tưởng Nho giáo cổ đại",
                "Học thuyết Tam dân của Tôn Trung Sơn",
                "Triết học Khai sáng phương Tây"
              ],
              answer: 0,
              explanation: "Chủ nghĩa Mác – Lênin là cơ sở thế giới quan, phương pháp luận và nguồn gốc lý luận trực tiếp quyết định bản chất cách mạng, khoa học của TTHCM."
            },
            {
              id: "ck101-r2-q2",
              pts: 0.5,
              question: "Nguồn gốc lý luận nào tạo nên bản sắc độc đáo, đậm đà bản lĩnh Việt Nam trong tư tưởng Hồ Chí Minh?",
              options: [
                "Kinh nghiệm cải cách hành chính phương Tây",
                "Các giá trị truyền thống tốt đẹp của dân tộc Việt Nam, trước hết là chủ nghĩa yêu nước",
                "Các học thuyết kinh tế thị trường cận đại",
                "Hệ thống pháp luật phong kiến"
              ],
              answer: 1,
              explanation: "Các giá trị truyền thống tốt đẹp của dân tộc (đứng đầu là chủ nghĩa yêu nước, đoàn kết, nhân nghĩa) là cội nguồn tạo nên nét đặc sắc riêng của TTHCM."
            },
            {
              id: "ck101-r2-q3",
              pts: 0.5,
              question: "Định nghĩa đầy đủ, hoàn chỉnh về khái niệm tư tưởng Hồ Chí Minh được thông qua tại kỳ Đại hội nào của Đảng?",
              options: [
                "Đại hội VI (1986)",
                "Đại hội VII (1991)",
                "Đại hội IX (2001)",
                "Đại hội XI (2011)"
              ],
              answer: 3,
              explanation: "Đại hội VII (1991) lần đầu chính thức sử dụng khái niệm; Đại hội IX (2001) bổ sung sâu sắc; Đại hội XI (2011) đưa ra định nghĩa hoàn chỉnh."
            }
          ]
        },
        {
          id: "ck101-r3",
          title: "Bài đọc 3",
          chapter: "Chương 3",
          passage: "Ngay trong Cương lĩnh chính trị đầu tiên năm 1930, Hồ Chí Minh đã xác định rõ mục tiêu hàng đầu là làm cho nước nhà hoàn toàn độc lập, xóa bỏ ách áp bức của chủ nghĩa đế quốc và chăm lo quyền lợi thiết thực cho người lao động như ruộng đất và thời gian làm việc hợp lý. Sau thắng lợi của Cách mạng Tháng Tám 1945, khi nước Việt Nam Dân chủ Cộng hòa ra đời, Người tiếp tục nhấn mạnh rằng nền độc lập chỉ thực sự có ý nghĩa khi người dân được hưởng tự do, ấm no và hạnh phúc trong đời sống hằng ngày.",
          questions: [
            {
              id: "ck101-r3-q1",
              pts: 0.5,
              question: "Trong Cương lĩnh chính trị đầu tiên (2/1930), nhiệm vụ được Hồ Chí Minh đặt lên hàng đầu của cách mạng Việt Nam là gì?",
              options: [
                "Xây dựng ngay nền công nghiệp hiện đại",
                "Đánh đổ đế quốc và tay sai, giành độc lập dân tộc hoàn toàn",
                "Cải cách toàn bộ hệ thống giáo dục đại học",
                "Thực hiện ngay công nghiệp hóa nông thôn"
              ],
              answer: 1,
              explanation: "Cương lĩnh 2/1930 đặt nhiệm vụ giải phóng dân tộc, giành độc lập hoàn toàn lên hàng đầu."
            },
            {
              id: "ck101-r3-q2",
              pts: 0.5,
              question: "Quan điểm 'nước độc lập mà dân không hưởng hạnh phúc tự do thì độc lập cũng chẳng có nghĩa lý gì' thể hiện nội dung nào về độc lập dân tộc?",
              options: [
                "Độc lập dân tộc gắn liền với thống nhất lãnh thổ",
                "Độc lập dân tộc phải gắn liền với tự do, cơm no, áo ấm và hạnh phúc của nhân dân",
                "Độc lập dân tộc chỉ là quyền tuyên bố về mặt ngoại giao",
                "Độc lập dân tộc tách rời với cải thiện dân sinh"
              ],
              answer: 1,
              explanation: "Đây là một trong 4 nội dung cốt lõi: Độc lập dân tộc phải gắn liền với tự do, hạnh phúc của nhân dân."
            },
            {
              id: "ck101-r3-q3",
              pts: 0.5,
              question: "Văn kiện Cương lĩnh chính trị đầu tiên (2/1930) do ai khởi thảo, và khác với Luận cương chính trị (10/1930) của ai?",
              options: [
                "Nguyễn Ái Quốc khởi thảo Cương lĩnh 2/1930; Trần Phú khởi thảo Luận cương 10/1930",
                "Trần Phú khởi thảo Cương lĩnh 2/1930; Nguyễn Ái Quốc khởi thảo Luận cương 10/1930",
                "Lê Hồng Phong khởi thảo Cương lĩnh 2/1930; Trường Chinh khởi thảo Luận cương 10/1930",
                "Cả hai văn kiện đều do Trần Phú khởi thảo"
              ],
              answer: 0,
              explanation: "Nguyễn Ái Quốc soạn thảo Cương lĩnh chính trị đầu tiên (2/1930); Trần Phú soạn thảo Luận cương chính trị (10/1930)."
            }
          ]
        }
      ],
      part3: {
        pts: 2.5,
        wordLimit: 250,
        prompt: "Trong quá trình học tập môn Tư tưởng Hồ Chí Minh, anh/chị cảm thấy tâm đắc với nội dung hoặc quan điểm nào nhất? Hãy trình bày ngắn gọn quan điểm đó và liên hệ ý nghĩa thực tiễn đối với bản thân (giới hạn khoảng 250 từ).",
        outline: [
          "Chọn 01 nội dung rõ ràng, có chiều sâu (gợi ý tốt nhất: Tư tưởng về đạo đức cách mạng 'nói đi đôi với làm' / 'cần, kiệm, liêm, chính'; hoặc Tư tưởng về xây dựng con người vừa 'hồng' vừa 'chuyên'; hoặc Đại đoàn kết dân tộc; hoặc Độc lập dân tộc gắn với tự do, hạnh phúc của nhân dân).",
          "Tóm tắt ngắn gọn cốt lõi lý luận của quan điểm đã chọn theo đúng nội dung môn học.",
          "Giải thích vì sao tâm đắc (giá trị bền vững, tính thời sự đối với xã hội và người trẻ hiện nay).",
          "Liên hệ cụ thể với bản thân sinh viên (trong học tập, rèn luyện kỹ năng chuyên môn, thái độ sống và ứng xử cộng đồng)."
        ],
        sample: "Trong các nội dung của môn học Tư tưởng Hồ Chí Minh, điều khiến em tâm đắc nhất là quan điểm về nguyên tắc xây dựng đạo đức cách mạng: 'Nói đi đôi với làm, nêu gương về đạo đức' gắn với quá trình tu dưỡng suốt đời. Hồ Chí Minh từng nhấn mạnh rằng lời nói phải đi liền với việc làm thiết thực; một tấm gương sống còn có giá trị hơn hàng trăm bài diễn văn tuyên truyền. Quan điểm này đặc biệt sâu sắc vì nó không dừng lại ở lý thuyết đạo đức trừu tượng mà hướng thẳng vào hành động cụ thể hằng ngày của mỗi con người. Trong bối cảnh hiện nay, khi mạng xã hội phát triển mạnh, nhiều người dễ rơi vào thói quen nói hay nhưng thiếu hành động thực chất, thì phương châm 'nói đi đôi với làm' càng trở thành thước đo uy tín và năng lực của mỗi cá nhân. Đối với bản thân em là một sinh viên, bài học này nhắc nhở em phải biến mục tiêu học tập thành kỷ luật hằng ngày: trung thực trong thi cử và làm đồ án, giữ chữ tín khi làm việc nhóm, chủ động tự học để nâng cao chuyên môn thay vì chỉ đặt ra kế hoạch trên giấy. Rèn luyện từ những việc nhỏ nhưng bền bỉ chính là cách thiết thực nhất để vận dụng tư tưởng Hồ Chí Minh vào cuộc sống."
      }
    },

    {
      id: "ck-202",
      name: "Đề Cuối Kỳ 03 — Mã đề 202 (Chuẩn 6 chương)",
      type: "final",
      headerTitle: "ĐỀ THI KẾT THÚC HỌC PHẦN",
      code: "202",
      tag: "Cuối kỳ · 6 chương",
      durationMinutes: 60,
      part1: [
        {
          id: "ck202-p1-1",
          chapter: "Chương 1",
          pts: 0.5,
          question: "Khái niệm 'Tư tưởng Hồ Chí Minh' được Đảng Cộng sản Việt Nam chính thức sử dụng trong văn kiện Đại hội từ năm nào?",
          options: ["Năm 1945", "Năm 1969", "Năm 1986", "Năm 1991"],
          answer: 3,
          explanation: "Tại Đại hội VII (tháng 6/1991), Đảng lần đầu tiên chính thức khẳng định lấy chủ nghĩa Mác – Lênin và tư tưởng Hồ Chí Minh làm nền tảng tư tưởng, kim chỉ nam cho hành động."
        },
        {
          id: "ck202-p1-2",
          chapter: "Chương 2",
          pts: 0.5,
          question: "Bên cạnh các giá trị truyền thống tốt đẹp của dân tộc Việt Nam và chủ nghĩa Mác – Lênin, Hồ Chí Minh còn tiếp thu nguồn gốc lý luận nào?",
          options: [
            "Chỉ tiếp thu văn hóa phương Đông cổ đại",
            "Tinh hoa văn hóa nhân loại (cả phương Đông và phương Tây)",
            "Chỉ tiếp thu văn hóa phương Tây cận đại",
            "Truyền thống quê hương và gia đình"
          ],
          answer: 1,
          explanation: "Ba cơ sở lý luận hình thành TTHCM là: (1) Giá trị truyền thống tốt đẹp của dân tộc; (2) Tinh hoa văn hóa nhân loại (phương Đông + phương Tây); (3) Chủ nghĩa Mác – Lênin."
        },
        {
          id: "ck202-p1-3",
          chapter: "Chương 3",
          pts: 0.5,
          question: "Theo Hồ Chí Minh, đặc điểm lớn nhất của Việt Nam khi bước vào thời kỳ quá độ lên chủ nghĩa xã hội là gì?",
          options: [
            "Đất nước bị bao vây cấm vận hoàn toàn",
            "Từ một nước nông nghiệp lạc hậu tiến thẳng lên chủ nghĩa xã hội, không trải qua giai đoạn phát triển tư bản chủ nghĩa",
            "Có nền công nghiệp cơ khí đã phát triển cao",
            "Thiếu hoàn toàn lực lượng lao động trẻ"
          ],
          answer: 1,
          explanation: "Đặc điểm to nhất của thời kỳ quá độ ở Việt Nam là từ một nước nông nghiệp lạc hậu tiến thẳng lên CNXH, không kinh qua giai đoạn phát triển TBCN."
        },
        {
          id: "ck202-p1-4",
          chapter: "Chương 5",
          pts: 0.5,
          question: "Trong quan hệ quốc tế, nhân tố nào giữ vai trò cốt lõi để tìm điểm tương đồng, quyết định sự hợp tác hay đối đầu giữa các quốc gia?",
          options: [
            "Lợi ích dân tộc chân chính và mục tiêu chung tiến bộ",
            "Quy mô diện tích lãnh thổ",
            "Sự tương đồng tuyệt đối về tôn giáo",
            "Vị trí nằm cùng một châu lục"
          ],
          answer: 0,
          explanation: "Nguyên tắc quan trọng trong đoàn kết quốc tế là thống nhất mục tiêu và lợi ích, có lý có tình — tôn trọng lợi ích dân tộc chính đáng gắn với mục tiêu hòa bình, độc lập, tiến bộ."
        },
        {
          id: "ck202-p1-5",
          chapter: "Chương 5",
          pts: 0.5,
          question: "Theo tư tưởng Hồ Chí Minh, chủ thể (lực lượng rộng rãi) của khối đại đoàn kết toàn dân tộc là ai?",
          options: [
            "Chỉ gồm liên minh công – nông – trí thức",
            "Toàn thể nhân dân, toàn dân tộc Việt Nam không phân biệt giai cấp, tôn giáo, dân tộc",
            "Riêng các tổ chức chính trị – xã hội",
            "Chỉ gồm đội ngũ cán bộ, công chức nhà nước"
          ],
          answer: 1,
          explanation: "Phân biệt rõ: Chủ thể là toàn dân tộc; còn Nền tảng (hạt nhân) của khối đại đoàn kết là liên minh công nhân – nông dân – trí thức."
        },
        {
          id: "ck202-p1-6",
          chapter: "Chương 6",
          pts: 0.5,
          question: "Trong thời kỳ kháng chiến chống thực dân Pháp, Hồ Chí Minh xác định nền văn hóa mới Việt Nam mang ba tính chất cơ bản nào?",
          options: [
            "Nhân dân, khoa học, hiện đại",
            "Tiên tiến, đậm đà bản sắc",
            "Dân tộc, khoa học, đại chúng",
            "Truyền thống, hiện đại, hội nhập"
          ],
          answer: 2,
          explanation: "Ba tính chất của nền văn hóa mới trong kháng chiến chống Pháp là: Dân tộc, Khoa học, Đại chúng."
        }
      ],
      part2: [
        {
          id: "ck202-r1",
          title: "Bài đọc 1",
          chapter: "Chương 2",
          passage: "Trong hành trình tìm đường cứu nước, Hồ Chí Minh tiếp thu có chọn lọc di sản tư tưởng của nhân loại trên nền tảng sâu bền của chủ nghĩa yêu nước Việt Nam. Ở phương Đông, Người chịu ảnh hưởng sớm của Nho giáo về tinh thần tu thân, trọng đạo lý và ước vọng xã hội hòa mục, tìm hiểu tinh thần từ bi vị tha của Phật giáo, đồng thời đặc biệt chú ý đến chủ nghĩa Tam dân của Tôn Trung Sơn vì thấy những điểm phù hợp với điều kiện đấu tranh của các dân tộc bị áp bức. Người đã phát triển sáng tạo các giá trị đó thành khát vọng Độc lập – Tự do – Hạnh phúc theo lập trường cách mạng vô sản.",
          questions: [
            {
              id: "ck202-r1-q1",
              pts: 0.5,
              question: "Hồ Chí Minh chịu ảnh hưởng sớm và sâu sắc nhất từ hệ tư tưởng phương Đông nào qua truyền thống gia đình và giáo dục thuở nhỏ?",
              options: [
                "Tư tưởng Nho giáo",
                "Tư tưởng Lão giáo",
                "Chủ nghĩa Găng-đi",
                "Tư tưởng Pháp gia"
              ],
              answer: 0,
              explanation: "Xuất thân trong gia đình nhà nho yêu nước, Hồ Chí Minh chịu ảnh hưởng sớm và sâu sắc của những yếu tố tích cực trong Nho giáo."
            },
            {
              id: "ck202-r1-q2",
              pts: 0.5,
              question: "Nhà tư tưởng cận đại nào ở phương Đông được Hồ Chí Minh đánh giá cao vì học thuyết có nhiều điểm phù hợp với điều kiện thực tế nước ta?",
              options: ["Khổng Tử", "Tôn Trung Sơn", "Hàn Phi Tử", "Mặc Tử"],
              answer: 1,
              explanation: "Hồ Chí Minh đánh giá cao chủ nghĩa Tam dân (Dân tộc độc lập, Dân quyền tự do, Dân sinh hạnh phúc) của Tôn Trung Sơn."
            },
            {
              id: "ck202-r1-q3",
              pts: 0.5,
              question: "Khẩu hiệu 'Độc lập – Tự do – Hạnh phúc' của nước Việt Nam Dân chủ Cộng hòa có sự kế thừa, phát triển sáng tạo từ nguồn tư tưởng nào?",
              options: [
                "Chủ nghĩa Tam dân của Tôn Trung Sơn kết hợp với lập trường cách mạng vô sản",
                "Hiến pháp chế độ quân chủ lập hiến châu Âu",
                "Học thuyết kinh tế trọng thương thế kỷ XVII",
                "Tư tưởng cát cứ phong kiến phương Đông"
              ],
              answer: 0,
              explanation: "Hồ Chí Minh phát triển sáng tạo tư tưởng Dân tộc – Dân quyền – Dân sinh của Tôn Trung Sơn thành Độc lập – Tự do – Hạnh phúc theo con đường cách mạng vô sản."
            }
          ]
        },
        {
          id: "ck202-r2",
          title: "Bài đọc 2",
          chapter: "Chương 4",
          passage: "Khi bàn về nguyên tắc tổ chức và sinh hoạt của Đảng, Hồ Chí Minh luôn coi tập trung dân chủ là nguyên tắc tổ chức cơ bản hàng đầu: tập trung trên nền tảng dân chủ, dân chủ phải đi đến tập trung. Song song với đó, Người coi tự phê bình và phê bình là quy luật phát triển của tổ chức, như việc mỗi người phải tự soi gương rửa mặt hằng ngày. Một tổ chức biết thẳng thắn nhìn nhận khuyết điểm, tìm rõ nguyên nhân và quyết tâm sửa chữa mới là tổ chức tiến bộ, trưởng thành và giữ được niềm tin của nhân dân.",
          questions: [
            {
              id: "ck202-r2-q1",
              pts: 0.5,
              question: "Nguyên tắc tổ chức cơ bản, quan trọng hàng đầu trong hoạt động của Đảng theo tư tưởng Hồ Chí Minh là gì?",
              options: [
                "Tập trung dân chủ",
                "Phân quyền tuyệt đối cho từng cơ sở",
                "Hoạt động theo cảm tính cá nhân",
                "Biểu quyết không cần thảo luận"
              ],
              answer: 0,
              explanation: "Tập trung dân chủ là nguyên tắc tổ chức cơ bản nhất trong xây dựng Đảng và Nhà nước."
            },
            {
              id: "ck202-r2-q2",
              pts: 0.5,
              question: "Hồ Chí Minh xác định nguyên tắc nào là 'thang thuốc tốt nhất' và là quy luật phát triển của Đảng?",
              options: [
                "Tăng cường thủ tục hành chính",
                "Tự phê bình và phê bình",
                "Mở rộng số lượng tổ chức trực thuộc",
                "Đóng kín sinh hoạt nội bộ"
              ],
              answer: 1,
              explanation: "Tự phê bình và phê bình được Hồ Chí Minh ví như việc rửa mặt hằng ngày và là 'thang thuốc tốt nhất' để phần tốt nảy nở, phần xấu mất dần."
            },
            {
              id: "ck202-r2-q3",
              pts: 0.5,
              question: "Mục đích chân chính của việc thực hành tự phê bình và phê bình trong tổ chức là gì?",
              options: [
                "Công kích, hạ thấp uy tín cá nhân đồng nghiệp",
                "Giúp nhau tiến bộ, sửa chữa khuyết điểm và tăng cường đoàn kết thống nhất",
                "Thực hiện cho đủ biên bản cuộc họp định kỳ",
                "Che giấu hạn chế trước nhân dân"
              ],
              answer: 1,
              explanation: "Phê bình phải trung thực, kiên quyết, đúng người đúng việc và trên tinh thần đồng chí thương yêu lẫn nhau để cùng tiến bộ."
            }
          ]
        },
        {
          id: "ck202-r3",
          title: "Bài đọc 3",
          chapter: "Chương 6",
          passage: "Trong hệ thống chuẩn mực đạo đức cách mạng, Hồ Chí Minh đặc biệt nhấn mạnh bộ phẩm chất 'Cần, kiệm, liêm, chính, chí công vô tư'. Người giải thích bằng ngôn ngữ dễ hiểu: Cần là lao động siêng năng, có kế hoạch và hiệu quả; Kiệm là tiết kiệm thời gian, tiền của, công sức, không xa hoa lãng phí; Liêm là trong sạch, không tham lam địa vị hay tiền tài; Chính là thẳng thắn, đứng đắn; còn Chí công vô tư là đặt lợi ích chung lên trên lợi ích riêng. Theo Người, bốn đức Cần – Kiệm – Liêm – Chính gắn bó chặt chẽ như bốn mùa của trời, bốn phương của đất.",
          questions: [
            {
              id: "ck202-r3-q1",
              pts: 0.5,
              question: "Bộ phẩm chất 'Cần, kiệm, liêm, chính, chí công vô tư' giữ vị trí gì trong tư tưởng đạo đức Hồ Chí Minh?",
              options: [
                "Chỉ áp dụng riêng cho người làm công tác tài chính",
                "Là nội dung cốt lõi của đạo đức cách mạng, gắn liền với hoạt động hằng ngày của mỗi người",
                "Là chuẩn mực chỉ dành cho thời kỳ chiến tranh",
                "Là quy định pháp lý bắt buộc bằng hình phạt"
              ],
              answer: 1,
              explanation: "'Cần, kiệm, liêm, chính, chí công vô tư' là nội dung cốt lõi của đạo đức cách mạng, biểu hiện cụ thể của 'Trung với nước, hiếu với dân' trong công việc hằng ngày."
            },
            {
              id: "ck202-r3-q2",
              pts: 0.5,
              question: "Theo giải thích của Hồ Chí Minh, 'Kiệm' được hiểu đúng nhất là gì?",
              options: [
                "Bủn xỉn, không dám chi tiêu kể cả cho việc ích nước lợi dân",
                "Tiết kiệm sức lao động, thời gian và tiền của một cách hợp lý, không xa xỉ, không phô trương",
                "Cắt giảm mọi chi phí đầu tư cho giáo dục và khoa học",
                "Chỉ tiết kiệm tiền mặt cá nhân"
              ],
              answer: 1,
              explanation: "Kiệm không phải là bủn xỉn; việc đáng tiêu vẫn phải tiêu, nhưng tuyệt đối tránh xa xỉ, lãng phí thời gian, công sức và tài sản."
            },
            {
              id: "ck202-r3-q3",
              pts: 0.5,
              question: "Theo Hồ Chí Minh, biện pháp quan trọng hàng đầu để xây dựng con người mới phát triển toàn diện (vừa 'hồng' vừa 'chuyên') là gì?",
              options: [
                "Chỉ trông chờ vào điều kiện tự nhiên thuận lợi",
                "Kết hợp tự rèn luyện, nêu gương, trong đó giáo dục giữ vai trò quan trọng nhất",
                "Chỉ chú trọng đào tạo kỹ năng kỹ thuật mà bỏ qua đạo đức",
                "Hạn chế tiếp xúc với tri thức khoa học quốc tế"
              ],
              answer: 1,
              explanation: "Trong các phương pháp xây dựng con người (tự rèn luyện, nêu gương, giáo dục), Hồ Chí Minh coi giáo dục là biện pháp quan trọng nhất."
            }
          ]
        }
      ],
      part3: {
        pts: 2.5,
        wordLimit: 250,
        prompt: "Từ tư tưởng Hồ Chí Minh về vai trò con người và xây dựng con người mới, anh/chị hãy phân tích ngắn gọn ưu điểm và hạn chế của nguồn nhân lực Việt Nam hiện nay. Liên hệ thực tiễn nguồn nhân lực thuộc ngành học của anh/chị (giới hạn khoảng 250 từ).",
        outline: [
          "Cơ sở lý luận (Chương 6): Hồ Chí Minh khẳng định con người là mục tiêu và là động lực của cách mạng; 'vì lợi ích trăm năm thì phải trồng người'; xây dựng con người toàn diện vừa 'hồng' (đạo đức) vừa 'chuyên' (chuyên môn).",
          "Ưu điểm nguồn nhân lực VN hiện nay: Đang trong giai đoạn cơ cấu dân số vàng, lực lượng lao động trẻ, dồi dào, cần cù, ham học hỏi, tiếp cận công nghệ số nhanh.",
          "Hạn chế: Tỷ lệ lao động qua đào tạo có bằng cấp/chứng chỉ còn thấp; thiếu hụt nhân lực chất lượng cao; còn hạn chế về ngoại ngữ, kỹ năng mềm, tác phong công nghiệp; phân bố chưa đều giữa đô thị và vùng sâu vùng xa, nguy cơ chảy máu chất xám.",
          "Liên hệ ngành học & bản thân: Nêu cụ thể đặc thù ngành bạn đang học (CNTT, Sư phạm, Kinh tế...), từ đó đề ra kế hoạch rèn luyện chuyên môn, ngoại ngữ, kỹ năng làm việc nhóm và đạo đức nghề nghiệp."
        ],
        sample: "Hồ Chí Minh từng khẳng định con người vừa là mục tiêu, vừa là động lực của sự phát triển, đồng thời nhấn mạnh chiến lược 'trồng người' nhằm xây dựng thế hệ vừa 'hồng' vừa 'chuyên'. Nhìn vào thực tiễn hiện nay, nguồn nhân lực Việt Nam có những ưu điểm rõ nét: đang trong thời kỳ cơ cấu dân số vàng, lực lượng lao động trẻ dồi dào, có tinh thần cần cù, linh hoạt và khả năng tiếp thu nhanh công nghệ mới. Tuy vậy, nguồn nhân lực nước ta vẫn bộc lộ nhiều hạn chế đáng lo ngại. Tỷ lệ lao động qua đào tạo bài bản còn chưa cao, phân bố nhân lực mất cân đối giữa các đô thị lớn với vùng sâu vùng xa, và không ít sinh viên ra trường còn yếu về ngoại ngữ, tư duy phản biện, kỹ năng làm việc nhóm cũng như tác phong kỷ luật công nghiệp. Liên hệ với ngành Công nghệ thông tin em đang theo học, thị trường vừa thừa nhân sự kỹ năng cơ bản nhưng lại rất thiếu kỹ sư làm chủ được công nghệ lõi, trí tuệ nhân tạo và an toàn thông tin. Vì vậy, để góp phần nâng cao chất lượng nguồn nhân lực, bản thân em cần chủ động học sâu nền tảng chuyên môn, trau dồi tiếng Anh chuyên ngành, rèn luyện kỷ luật làm việc và giữ vững đạo đức nghề nghiệp."
      }
    },

    {
      id: "ck-304",
      name: "Đề Cuối Kỳ 04 — Mã đề 304 (Tổng hợp nâng cao)",
      type: "final",
      headerTitle: "ĐỀ THI KẾT THÚC HỌC PHẦN",
      code: "304",
      tag: "Thi thử · 6 chương",
      durationMinutes: 60,
      part1: [
        {
          id: "ck304-p1-1",
          chapter: "Chương 1",
          pts: 0.5,
          question: "Hạt nhân cốt lõi xuyên suốt toàn bộ hệ thống tư tưởng Hồ Chí Minh là gì?",
          options: [
            "Phát triển kinh tế nông nghiệp thuần túy",
            "Độc lập dân tộc gắn liền với chủ nghĩa xã hội",
            "Cải cách bộ máy hành chính phong kiến",
            "Hợp tác kinh tế song phương"
          ],
          answer: 1,
          explanation: "Độc lập dân tộc gắn liền với chủ nghĩa xã hội là sợi chỉ đỏ, hạt nhân cốt lõi xuyên suốt tư tưởng Hồ Chí Minh."
        },
        {
          id: "ck304-p1-2",
          chapter: "Chương 2",
          pts: 0.5,
          question: "Sự kiện tháng 12/1920 tại Đại hội Tua (Pháp) có ý nghĩa bước ngoặt như thế nào trong cuộc đời hoạt động của Nguyễn Ái Quốc?",
          options: [
            "Khởi đầu hành trình ra đi tìm đường cứu nước",
            "Chuyển từ một người yêu nước trở thành người cộng sản Việt Nam đầu tiên",
            "Thành lập Mặt trận Việt Minh",
            "Soạn thảo bản Tuyên ngôn Độc lập"
          ],
          answer: 1,
          explanation: "Tại Đại hội Tua (12/1920), Nguyễn Ái Quốc bỏ phiếu tán thành Quốc tế Cộng sản và tham gia sáng lập Đảng Cộng sản Pháp, trở thành người cộng sản Việt Nam đầu tiên."
        },
        {
          id: "ck304-p1-3",
          chapter: "Chương 3",
          pts: 0.5,
          question: "Theo Hồ Chí Minh, tính chất của thời kỳ quá độ lên chủ nghĩa xã hội ở Việt Nam là gì?",
          options: [
            "Nhanh chóng, đơn giản, có thể hoàn thành trong vài năm",
            "Thời kỳ cải biến sâu sắc nhất nhưng phức tạp, lâu dài, khó khăn, gian khổ",
            "Quá trình tự phát, không cần định hướng của Nhà nước",
            "Chỉ thay đổi lĩnh vực văn hóa, giữ nguyên nền kinh tế cũ"
          ],
          answer: 1,
          explanation: "Hồ Chí Minh xác định tính chất thời kỳ quá độ là cuộc cải biến sâu sắc nhất, đồng thời hết sức phức tạp, lâu dài, khó khăn, gian khổ nên không được nóng vội."
        },
        {
          id: "ck304-p1-4",
          chapter: "Chương 4",
          pts: 0.5,
          question: "Trong tư tưởng Hồ Chí Minh, yếu tố nào dưới đây KHÔNG thuộc nhóm tiêu cực trong bộ máy Nhà nước mà Người cảnh báo?",
          options: [
            "Đặc quyền, đặc lợi",
            "Tham ô, lãng phí, quan liêu",
            "Tư túng, chia rẽ, kiêu ngạo",
            "Tự phê bình, kiểm tra và lắng nghe nhân dân"
          ],
          answer: 3,
          explanation: "Hồ Chí Minh cảnh báo 3 nhóm tiêu cực: (1) Đặc quyền, đặc lợi; (2) Tham ô, lãng phí, quan liêu; (3) Tư túng, chia rẽ, kiêu ngạo."
        },
        {
          id: "ck304-p1-5",
          chapter: "Chương 5",
          pts: 0.5,
          question: "Mặt trận dân tộc thống nhất hoạt động theo nguyên tắc nào để đảm bảo thống nhất ý chí và hành động giữa các thành viên?",
          options: [
            "Áp đặt mệnh lệnh hành chính một chiều",
            "Hiệp thương dân chủ",
            "Bốc thăm ngẫu nhiên",
            "Cạnh tranh loại trừ lẫn nhau"
          ],
          answer: 1,
          explanation: "Mặt trận dân tộc thống nhất xây dựng trên nền tảng liên minh công – nông – trí thức dưới sự lãnh đạo của Đảng và hoạt động theo nguyên tắc hiệp thương dân chủ."
        },
        {
          id: "ck304-p1-6",
          chapter: "Chương 6",
          pts: 0.5,
          question: "Nghị quyết số 24C/18.6.5 năm 1987 của Tổ chức Giáo dục, Khoa học và Văn hóa Liên hợp quốc (UNESCO) tôn vinh Chủ tịch Hồ Chí Minh với danh hiệu nào?",
          options: [
            "Nhà ngoại giao xuất sắc của châu Á",
            "Anh hùng giải phóng dân tộc và Nhà văn hóa kiệt xuất của Việt Nam",
            "Nhà giáo dục tiêu biểu thế kỷ XX",
            "Chiến sĩ hòa bình quốc tế"
          ],
          answer: 1,
          explanation: "Khóa 24 Đại hội đồng UNESCO năm 1987 ghi nhận kỷ niệm 100 năm Ngày sinh Chủ tịch Hồ Chí Minh (1990) là Anh hùng giải phóng dân tộc và Nhà văn hóa kiệt xuất của Việt Nam."
        }
      ],
      part2: [
        {
          id: "ck304-r1",
          title: "Bài đọc 1",
          chapter: "Chương 3",
          passage: "Khi phân tích bước đi của thời kỳ quá độ lên chủ nghĩa xã hội ở Việt Nam, Hồ Chí Minh nhấn mạnh phải xuất phát từ thực tế một nước nông nghiệp lạc hậu tiến thẳng lên chủ nghĩa xã hội mà không trải qua giai đoạn phát triển tư bản chủ nghĩa. Do đó, công cuộc xây dựng xã hội mới không thể làm vội vàng trong một sớm một chiều mà phải tiến hành từng bước vững chắc. Người yêu cầu phải học hỏi kinh nghiệm quốc tế một cách có chọn lọc, vận dụng sáng tạo vào hoàn cảnh Việt Nam, tuyệt đối tránh rập khuôn, giáo điều và luôn gắn 'xây' đi đôi với 'chống'.",
          questions: [
            {
              id: "ck304-r1-q1",
              pts: 0.5,
              question: "Trong vận dụng kinh nghiệm xây dựng chủ nghĩa xã hội của các nước anh em, Hồ Chí Minh yêu cầu phải chống khuynh hướng sai lầm nào?",
              options: [
                "Giáo điều và máy móc, rập khuôn",
                "Kế thừa truyền thống dân tộc",
                "Chú trọng thực tiễn trong nước",
                "Đổi mới phương pháp quản lý"
              ],
              answer: 0,
              explanation: "Hồ Chí Minh yêu cầu học tập kinh nghiệm các nước anh em nhưng phải vận dụng sáng tạo, chống bệnh giáo điều, máy móc."
            },
            {
              id: "ck304-r1-q2",
              pts: 0.5,
              question: "Nhiệm vụ cơ bản nhất về kinh tế trong thời kỳ quá độ theo tư tưởng Hồ Chí Minh là gì?",
              options: [
                "Chỉ duy trì sản xuất tiểu thủ công nghiệp",
                "Cải tạo nền kinh tế cũ và xây dựng nền kinh tế mới có công nghiệp và nông nghiệp hiện đại",
                "Xóa bỏ ngay mọi thành phần kinh tế ngay lập tức",
                "Chỉ tập trung nhập khẩu hàng tiêu dùng"
              ],
              answer: 1,
              explanation: "Nhiệm vụ quan trọng nhất về kinh tế là cải tạo nền kinh tế cũ, xây dựng nền kinh tế mới có công nghiệp và nông nghiệp hiện đại."
            },
            {
              id: "ck304-r1-q3",
              pts: 0.5,
              question: "Việt Nam bước vào thời kỳ quá độ theo hình thức nào theo lý luận Mác – Lênin và tư tưởng Hồ Chí Minh?",
              options: [
                "Quá độ trực tiếp từ chủ nghĩa tư bản phát triển cao",
                "Quá độ gián tiếp, bỏ qua chế độ tư bản chủ nghĩa",
                "Quá độ tuần tự qua giai đoạn tư bản độc quyền",
                "Không cần trải qua thời kỳ quá độ"
              ],
              answer: 1,
              explanation: "Việt Nam đi theo con đường quá độ gián tiếp — bỏ qua việc xác lập vị trí thống trị của quan hệ sản xuất và kiến trúc thượng tầng TBCN, nhưng tiếp thu thành tựu khoa học công nghệ."
            }
          ]
        },
        {
          id: "ck304-r2",
          title: "Bài đọc 2",
          chapter: "Chương 4",
          passage: "Theo tư tưởng Hồ Chí Minh, quyền lực nhà nước là do nhân dân ủy thác cho các cơ quan và đội ngũ cán bộ thực thi. Tuy nhiên, khi nắm giữ quyền lực trong tay, nếu thiếu cơ chế giám sát chặt chẽ, cán bộ rất dễ phát sinh tâm lý lạm quyền, xa rời quần chúng. Bởi vậy, kiểm soát quyền lực nhà nước là yêu cầu tất yếu để bảo đảm mọi quyền lực thực sự thuộc về nhân dân. Ngay từ Hiến pháp năm 1946, Hồ Chí Minh đã đặt nền móng cho cơ chế kiểm soát giữa các thiết chế quyền lực, đồng thời đề cao vai trò giám sát của Đảng và trực tiếp từ phía nhân dân.",
          questions: [
            {
              id: "ck304-r2-q1",
              pts: 0.5,
              question: "Vì sao kiểm soát quyền lực nhà nước là yêu cầu tất yếu trong tư tưởng Hồ Chí Minh?",
              options: [
                "Vì quyền lực nhà nước là do nhân dân ủy thác và dễ bị lạm dụng nếu thiếu kiểm soát",
                "Vì bộ máy nhà nước không có hệ thống pháp luật",
                "Vì các cơ quan địa phương không liên lạc được với trung ương",
                "Vì cần tăng thêm thủ tục giấy tờ hành chính"
              ],
              answer: 0,
              explanation: "Mọi quyền lực đều do nhân dân ủy thác; kiểm soát quyền lực giúp ngăn ngừa tha hóa, lạm quyền và bảo đảm Nhà nước thật sự của dân, do dân, vì dân."
            },
            {
              id: "ck304-r2-q2",
              pts: 0.5,
              question: "Trong Nhà nước 'do nhân dân' theo tư tưởng Hồ Chí Minh, nhân dân thể hiện vai trò của mình qua những quyền nào?",
              options: [
                "Lập nên Nhà nước qua bầu cử, đóng góp xây dựng, kiểm tra giám sát và có quyền bãi miễn đại biểu không xứng đáng",
                "Chỉ tham gia bỏ phiếu một lần duy nhất rồi không cần giám sát",
                "Giao toàn quyền quyết định không giới hạn cho cơ quan hành chính",
                "Chỉ thực hiện nghĩa vụ nộp thuế"
              ],
              answer: 0,
              explanation: "Nhà nước do nhân dân lập nên qua bầu cử, 'nuôi dưỡng', kiểm tra, giám sát và bãi miễn nếu đại biểu không làm tròn nhiệm vụ."
            },
            {
              id: "ck304-r2-q3",
              pts: 0.5,
              question: "Để công tác kiểm soát quyền lực đạt hiệu quả thực chất, Hồ Chí Minh nhấn mạnh hai điều kiện cốt lõi nào?",
              options: [
                "Kiểm soát phải mang tính hệ thống và người thực hiện kiểm soát phải có uy tín, gương mẫu",
                "Kiểm soát chỉ làm khi đã xảy ra hậu quả lớn",
                "Kiểm soát hoàn toàn bí mật, không để nhân dân biết",
                "Chỉ kiểm soát cấp cơ sở, không cần kiểm soát cấp trên"
              ],
              answer: 0,
              explanation: "Hai điều kiện quan trọng: việc kiểm soát phải có hệ thống, thường xuyên và người đi kiểm soát phải là những người thực sự có uy tín, công tâm."
            }
          ]
        },
        {
          id: "ck304-r3",
          title: "Bài đọc 3",
          chapter: "Chương 6",
          passage: "Hồ Chí Minh nhìn nhận văn hóa với tầm vóc rộng lớn: văn hóa thuộc kiến trúc thượng tầng nhưng gắn bó hữu cơ, tác động qua lại với chính trị, kinh tế và xã hội. Người coi văn hóa vừa là mục tiêu hướng tới của sự nghiệp cách mạng, vừa là động lực nội sinh thúc đẩy phát triển bền vững, đồng thời khẳng định văn hóa cũng là một mặt trận và phải phục vụ đông đảo quần chúng nhân dân. Trong giao lưu quốc tế, xây dựng nền văn hóa mới đòi hỏi phải giữ vững bản sắc tốt đẹp của dân tộc đi đôi với tiếp thu có chọn lọc tinh hoa văn hóa nhân loại.",
          questions: [
            {
              id: "ck304-r3-q1",
              pts: 0.5,
              question: "Theo tư tưởng Hồ Chí Minh, vị trí của văn hóa trong đời sống xã hội là gì?",
              options: [
                "Thuộc kiến trúc thượng tầng, đặt ngang hàng và gắn bó mật thiết với chính trị, kinh tế, xã hội",
                "Đứng tách biệt hoàn toàn với kinh tế và chính trị",
                "Chỉ là hoạt động giải trí phụ trợ sau khi phát triển kinh tế",
                "Thuộc cơ sở hạ tầng vật chất thuần túy"
              ],
              answer: 0,
              explanation: "Văn hóa thuộc kiến trúc thượng tầng, có quan hệ biện chứng, tác động qua lại sâu sắc với chính trị, kinh tế và xã hội."
            },
            {
              id: "ck304-r3-q2",
              pts: 0.5,
              question: "Trong giải quyết mối quan hệ giữa giữ gìn bản sắc dân tộc và tiếp thu văn hóa nhân loại, Hồ Chí Minh nhấn mạnh nguyên tắc nào?",
              options: [
                "Đóng cửa, từ chối mọi ảnh hưởng văn hóa bên ngoài",
                "Lấy bản sắc văn hóa dân tộc làm gốc, làm điều kiện để tiếp thu có chọn lọc tinh hoa văn hóa nhân loại",
                "Sao chép toàn bộ văn hóa nước ngoài để hiện đại hóa nhanh",
                "Chỉ tiếp thu văn hóa khu vực Đông Á"
              ],
              answer: 1,
              explanation: "Phải giữ gìn cốt cách, bản sắc văn hóa dân tộc làm gốc, đồng thời tiếp thu cái hay, cái tiến bộ của thế giới để làm giàu cho văn hóa Việt Nam."
            },
            {
              id: "ck304-r3-q3",
              pts: 0.5,
              question: "Trước Cách mạng Tháng Tám 1945 (tháng 8/1943), Hồ Chí Minh nêu ra 5 điểm lớn định hướng xây dựng nền văn hóa dân tộc gồm những lĩnh vực nào?",
              options: [
                "Xây dựng tâm lý, luân lý, xã hội, chính trị và kinh tế",
                "Xây dựng văn học, âm nhạc, hội họa, sân khấu và điện ảnh",
                "Xây dựng giáo dục, y tế, giao thông, du lịch và thể thao",
                "Xây dựng báo chí, xuất bản, thư viện, bảo tàng và di tích"
              ],
              answer: 0,
              explanation: "Tháng 8/1943 (phần cuối Nhật ký trong tù), Hồ Chí Minh nêu 5 điểm lớn xây dựng nền văn hóa dân tộc: tâm lý, luân lý, xã hội, chính trị, kinh tế."
            }
          ]
        }
      ],
      part3: {
        pts: 2.5,
        wordLimit: 250,
        prompt: "Anh/Chị hiểu như thế nào về quan điểm 'văn hóa là nền tảng tinh thần, là mục tiêu và động lực của sự phát triển'? Liên hệ trách nhiệm của sinh viên trong việc giữ gìn bản sắc văn hóa dân tộc trong bối cảnh hội nhập quốc tế hiện nay (giới hạn khoảng 250 từ).",
        outline: [
          "Giải thích 'nền tảng tinh thần': Văn hóa định hình hệ giá trị, đạo đức, lối sống và bản sắc cộng đồng — tạo sức đề kháng trước các trào lưu lệch chuẩn.",
          "Giải thích 'mục tiêu & động lực': Mục tiêu phát triển không chỉ là tăng trưởng GDP mà còn nâng cao đời sống tinh thần, dân trí; văn hóa tạo động lực sáng tạo, đoàn kết và sức mạnh mềm quốc gia.",
          "Dẫn chứng thực tiễn: Du lịch văn hóa, công nghiệp sáng tạo, âm nhạc/điện ảnh Việt kết hợp chất liệu dân gian (hoặc bảo tồn di sản UNESCO) đang vừa quảng bá hình ảnh quốc gia vừa tạo giá trị kinh tế.",
          "Liên hệ sinh viên: Hội nhập nhưng không hòa tan — học ngoại ngữ, tiếp thu tri thức văn minh thế giới, đồng thời ứng xử văn minh trên không gian mạng, trân trọng tiếng Việt và lan tỏa giá trị truyền thống bằng cách làm sáng tạo của người trẻ."
        ],
        sample: "Theo tư tưởng Hồ Chí Minh, văn hóa không đứng ngoài mà luôn đồng hành cùng kinh tế và chính trị, vừa là nền tảng tinh thần của xã hội, vừa là mục tiêu và động lực của sự phát triển. Là nền tảng tinh thần, văn hóa hun đúc hệ giá trị đạo đức, lòng yêu nước và bản sắc cộng đồng, giúp xã hội phát triển ổn định trước những biến động. Là mục tiêu, mọi thành quả kinh tế cuối cùng đều hướng tới nâng cao đời sống tinh thần và phẩm giá con người. Là động lực, văn hóa khơi dậy sức sáng tạo, ý chí tự cường và trở thành sức mạnh mềm của quốc gia. Thực tế hiện nay cho thấy nhiều sản phẩm âm nhạc, điện ảnh và du lịch di sản Việt Nam biết kết hợp chất liệu dân gian với công nghệ hiện đại đã tạo hiệu ứng tích cực cả trong nước lẫn quốc tế, đóng góp thiết thực cho kinh tế sáng tạo. Trong bối cảnh toàn cầu hóa, sinh viên là lực lượng tiếp xúc sớm và mạnh mẽ nhất với văn hóa đa chiều. Trách nhiệm của bản thân em là chủ động hội nhập nhưng không hòa tan: tiếp thu tri thức khoa học và tác phong văn minh thế giới, đồng thời giữ gìn sự trong sáng của tiếng Việt, ứng xử có văn hóa trên mạng xã hội và lan tỏa nét đẹp truyền thống dân tộc bằng sự sáng tạo của thế hệ trẻ."
      }
    },

    {
      id: "gk-02",
      name: "Đề Kiểm Tra Giữa Kỳ — Mã đề TTHCM-02 (30 phút · Ch. 1–3)",
      type: "midterm",
      headerTitle: "ĐỀ KIỂM TRA GIỮA KÌ",
      code: "TTHCM 02",
      tag: "Giữa kỳ · 30 phút",
      durationMinutes: 30,
      part1: [
        {
          id: "gk02-p1-1",
          chapter: "Chương 1",
          pts: 0.75,
          question: "Theo Đại hội Đại biểu toàn quốc lần thứ XI (2011), Tư tưởng Hồ Chí Minh là:",
          options: [
            "Kết quả của sự vận dụng sáng tạo chủ nghĩa Mác – Lênin vào điều kiện thực tế của nước ta",
            "Kết quả của sự phát triển sáng tạo chủ nghĩa Mác – Lênin vào điều kiện thực tế của nước ta",
            "Sự áp dụng chủ nghĩa Mác – Lênin vào điều kiện cụ thể của nước ta",
            "Kết quả của sự vận dụng và phát triển sáng tạo chủ nghĩa Mác – Lênin vào điều kiện cụ thể của nước ta"
          ],
          answer: 3,
          explanation: "Chú ý chính xác cụm từ định nghĩa Đại hội XI: 'vận dụng và phát triển sáng tạo' vào 'điều kiện cụ thể của nước ta'."
        },
        {
          id: "gk02-p1-2",
          chapter: "Chương 2",
          pts: 0.75,
          question: "Phong trào yêu nước cuối thế kỷ XIX dưới ngọn cờ 'Cần Vương' (giúp vua cứu nước) đi theo khuynh hướng tư tưởng nào?",
          options: ["Dân chủ tư sản", "Quân chủ lập hiến", "Phong kiến", "Vô sản"],
          answer: 2,
          explanation: "Phong trào Cần Vương (1885–1896) mang hệ tư tưởng phong kiến."
        },
        {
          id: "gk02-p1-3",
          chapter: "Chương 2",
          pts: 0.75,
          question: "Nhân tố tinh thần nào là động lực thôi thúc Hồ Chí Minh đem hết tài năng và sức lực phục vụ sự nghiệp đấu tranh giải phóng dân tộc?",
          options: [
            "Quyền lợi cá nhân",
            "Lòng yêu nước nồng nàn và sâu sắc",
            "Khát vọng tìm kiếm danh vọng học thuật",
            "Nhu cầu giao lưu thương mại"
          ],
          answer: 1,
          explanation: "Lòng yêu nước thương dân nồng nàn, sâu sắc là động lực khởi nguồn và xuyên suốt cuộc đời hoạt động của Hồ Chí Minh."
        },
        {
          id: "gk02-p1-4",
          chapter: "Chương 3",
          pts: 0.75,
          question: "Theo Hồ Chí Minh, khi nào chúng ta mới phải sử dụng bạo lực cách mạng để chống lại bạo lực phản cách mạng của kẻ thù?",
          options: [
            "Ngay khi có bất đồng quan điểm ngoại giao",
            "Khi kẻ thù buộc chúng ta phải sử dụng bạo lực",
            "Khi có tiềm lực vũ khí vượt trội",
            "Bất kỳ thời điểm nào không cần xét tương quan"
          ],
          answer: 1,
          explanation: "Hồ Chí Minh yêu chuộng hòa bình và luôn tận dụng mọi khả năng giải quyết hòa bình; chỉ dùng bạo lực cách mạng khi kẻ thù ngoan cố buộc chúng ta phải cầm vũ khí tự vệ."
        }
      ],
      part2: [
        {
          id: "gk02-r1",
          title: "Bài đọc 1",
          chapter: "Chương 2",
          passage: "Tháng 7 năm 1920, khi đọc bản Sơ thảo lần thứ nhất những luận cương về vấn đề dân tộc và vấn đề thuộc địa của V.I. Lênin cùng nhiều tài liệu liên quan đến Quốc tế Cộng sản, Nguyễn Ái Quốc đã tìm thấy lời giải đáp rõ ràng cho con đường giải phóng dân tộc Việt Nam. Nhờ tích cực hoạt động trong Đảng Xã hội Pháp trước đó và sự chuyển biến sâu sắc về nhận thức lý luận, tại Đại hội Tua cuối tháng 12 năm 1920, Người đã bỏ phiếu tán thành gia nhập Quốc tế Cộng sản và tham gia sáng lập Đảng Cộng sản Pháp, đánh dấu sự gắn kết chặt chẽ giữa chủ nghĩa yêu nước với lập trường cách mạng vô sản.",
          questions: [
            {
              id: "gk02-r1-q1",
              pts: 0.5,
              question: "Hồ Chí Minh tìm thấy và xác định rõ phương hướng giải phóng dân tộc theo con đường cách mạng vô sản trong thời kỳ nào?",
              options: [
                "Trước năm 1911",
                "Từ năm 1911 đến năm 1920",
                "Từ năm 1921 đến năm 1930",
                "Từ năm 1930 đến năm 1941"
              ],
              answer: 1,
              explanation: "Thời kỳ 1911 – 1920 là giai đoạn hình thành tư tưởng cứu nước, giải phóng dân tộc theo con đường cách mạng vô sản."
            },
            {
              id: "gk02-r1-q2",
              pts: 0.75,
              question: "Trước thời điểm Đại hội Tua (tháng 12/1920), Nguyễn Ái Quốc là thành viên của tổ chức chính trị nào tại Pháp?",
              options: [
                "Quốc tế Cộng sản",
                "Không tham gia tổ chức nào",
                "Đảng Cộng sản Pháp",
                "Đảng Xã hội Pháp"
              ],
              answer: 3,
              explanation: "Đầu năm 1919 Nguyễn Ái Quốc gia nhập Đảng Xã hội Pháp; đến tháng 12/1920 mới cùng phái tả thành lập Đảng Cộng sản Pháp."
            },
            {
              id: "gk02-r1-q3",
              pts: 1.0,
              question: "Sự kiện biểu quyết tán thành Quốc tế Cộng sản tại Đại hội Tua (12/1920) đánh dấu bước chuyển biến nào của Nguyễn Ái Quốc?",
              options: [
                "Từ một người yêu nước trở thành người cộng sản Việt Nam đầu tiên",
                "Chính thức thành lập Đảng Cộng sản Việt Nam",
                "Trở về nước trực tiếp lãnh đạo khởi nghĩa",
                "Hoàn thành bộ giáo trình huấn luyện cán bộ"
              ],
              answer: 0,
              explanation: "Đây là bước ngoặt chất lượng trong tư tưởng và cuộc đời Hồ Chí Minh: từ chủ nghĩa yêu nước đến với chủ nghĩa cộng sản."
            }
          ]
        },
        {
          id: "gk02-r2",
          title: "Bài đọc 2",
          chapter: "Chương 2",
          passage: "Từ năm 1858 đến cuối thế kỷ XIX, trước cuộc xâm lược của thực dân Pháp, nhiều cuộc khởi nghĩa vũ trang yêu nước đã liên tiếp bùng nổ trên cả ba miền: ở Nam Kỳ có phong trào của Trương Định, Nguyễn Trung Trực; ở miền Trung và miền Bắc có nhiều cuộc khởi nghĩa tiêu biểu hưởng ứng chiếu Cần Vương cũng như phong trào nông dân Yên Thế của Hoàng Hoa Thám. Dù nhân dân chiến đấu vô cùng anh dũng, song tất cả các phong trào này đều lần lượt bị đàn áp thất bại, cho thấy giai cấp phong kiến và hệ tư tưởng của nó đã bất lực trước yêu cầu lịch sử mới.",
          questions: [
            {
              id: "gk02-r2-q1",
              pts: 0.5,
              question: "Vị thủ lĩnh nào ở Nam Kỳ đã kiên quyết chống lại lệnh bãi binh của triều đình, ở lại cùng nhân dân kháng chiến chống Pháp?",
              options: ["Nguyễn Thiện Thuật", "Hoàng Hoa Thám", "Trương Định", "Phan Đình Phùng"],
              answer: 2,
              explanation: "Trương Định được nhân dân suy tôn là 'Bình Tây Đại nguyên soái', kiên quyết ở lại Nam Kỳ cùng dân chống Pháp."
            },
            {
              id: "gk02-r2-q2",
              pts: 0.75,
              question: "Nguyên nhân sâu xa khiến các phong trào yêu nước cuối thế kỷ XIX – đầu thế kỷ XX dù anh dũng nhưng đều thất bại là gì?",
              options: [
                "Nhân dân không có lòng yêu nước",
                "Thiếu một đường lối cứu nước đúng đắn và một giai cấp lãnh đạo tiên tiến phù hợp thời đại mới",
                "Địa hình nước ta không thuận lợi cho kháng chiến",
                "Các phong trào không nhận được sự ủng hộ của nông dân"
              ],
              answer: 1,
              explanation: "Việt Nam lúc đó lâm vào khủng hoảng về đường lối cứu nước và giai cấp lãnh đạo cách mạng."
            },
            {
              id: "gk02-r2-q3",
              pts: 1.0,
              question: "Đứng trước sự bế tắc của các khuynh hướng cũ, yêu cầu bức thiết đặt ra cho cách mạng Việt Nam đầu thế kỷ XX là gì?",
              options: [
                "Cần tìm ra một con đường cứu nước mới đúng đắn, phù hợp xu thế thời đại",
                "Chờ đợi chính quyền thực dân tự cải cách trao trả độc lập",
                "Quay lại mô hình tổ chức phong kiến truyền thống",
                "Thu hẹp đấu tranh chỉ ở phạm vi từng địa phương"
              ],
              answer: 0,
              explanation: "Yêu cầu lịch sử bức thiết là phải tìm một con đường cứu nước mới — chính điều này thúc đẩy Nguyễn Tất Thành ra đi tìm đường cứu nước năm 1911."
            }
          ]
        }
      ],
      part3: {
        pts: 2.5,
        wordLimit: 250,
        prompt: "Anh/Chị hãy trình bày ngắn gọn trách nhiệm của bản thân sinh viên trong việc giữ gìn, bảo vệ chủ quyền biển đảo quốc gia hiện nay (từ tư tưởng Hồ Chí Minh về độc lập dân tộc gắn liền với thống nhất và toàn vẹn lãnh thổ).",
        outline: [
          "Cơ sở lý luận (Chương 3): Hồ Chí Minh khẳng định độc lập dân tộc phải gắn liền với thống nhất và toàn vẹn lãnh thổ — biển đảo là bộ phận lãnh thổ thiêng liêng không thể tách rời của Tổ quốc.",
          "Nhận thức đúng đắn: Tìm hiểu kiến thức lịch sử, pháp lý chính thống (Công ước UNCLOS 1982, chứng cứ lịch sử về Hoàng Sa, Trường Sa).",
          "Hành động cụ thể của sinh viên: Đấu tranh, phản bác thông tin xuyên tạc trên mạng xã hội; cảnh giác và lên án các ấn phẩm/phim ảnh vi phạm chủ quyền; tham gia các hoạt động Đoàn – Hội tuyên truyền về biển đảo.",
          "Gắn với học tập & rèn luyện: Học tốt, xây dựng đất nước vững mạnh về kinh tế – khoa học – quốc phòng chính là nền tảng bền vững để bảo vệ chủ quyền."
        ],
        sample: "Theo tư tưởng Hồ Chí Minh, độc lập dân tộc luôn gắn liền với thống nhất và toàn vẹn lãnh thổ; trong đó, biển đảo là bộ phận thiêng liêng không thể tách rời của Tổ quốc Việt Nam. Trước diễn biến phức tạp trên Biển Đông hiện nay, mỗi sinh viên — lực lượng trí thức trẻ của đất nước — cần thể hiện trách nhiệm bằng cả nhận thức lẫn hành động thiết thực. Trước hết, sinh viên phải chủ động tìm hiểu kiến thức lịch sử và cơ sở pháp lý quốc tế như Công ước Liên hợp quốc về Luật Biển năm 1982 để hiểu rõ chủ quyền hợp pháp của Việt Nam đối với hai quần đảo Hoàng Sa và Trường Sa. Trên không gian mạng, người trẻ cần tỉnh táo chọn lọc thông tin, kiên quyết phản bác các luận điệu xuyên tạc cũng như lên tiếng trước những sản phẩm truyền thông cài cắm hình ảnh xâm phạm chủ quyền quốc gia. Bên cạnh đó, việc tích cực tham gia các hoạt động Đoàn – Hội hướng về biển đảo, bảo vệ môi trường biển và đặc biệt là nỗ lực học tập, làm chủ khoa học công nghệ sẽ góp phần bồi đắp nội lực đất nước. Bởi lẽ, một Việt Nam hùng mạnh về kinh tế, tri thức và đoàn kết toàn dân chính là điểm tựa vững chắc nhất để giữ gìn chủ quyền biển đảo lâu dài."
      }
    }
  ];

  // Hàm sinh Đề Cuối Kỳ ngẫu nhiên chuẩn SGU: 6 câu TNKQ (1 câu/chương) + 3 Bài đọc khác chương + 1 Tự luận
  function shuffleArray(arr) {
    const copy = arr.slice();
    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
  }

  function shuffleQuestionOptions(q, newId) {
    const indexed = q.options.map((text, idx) => ({ text, isCorrect: idx === q.answer }));
    const shuffled = shuffleArray(indexed);
    return {
      ...q,
      id: newId,
      options: shuffled.map((o) => o.text),
      answer: shuffled.findIndex((o) => o.isCorrect)
    };
  }

  function generateRandomFinalExam() {
    const finalExams = EXAMS.filter((e) => e.type === "final");
    const byChapter = {
      "Chương 1": [],
      "Chương 2": [],
      "Chương 3": [],
      "Chương 4": [],
      "Chương 5": [],
      "Chương 6": []
    };

    EXAMS.forEach((ex) => {
      ex.part1.forEach((q) => {
        if (byChapter[q.chapter]) {
          byChapter[q.chapter].push({ ...q, pts: 0.5 });
        }
      });
    });

    const chapters = ["Chương 1", "Chương 2", "Chương 3", "Chương 4", "Chương 5", "Chương 6"];
    const pickedP1 = shuffleArray(
      chapters.map((ch, idx) => {
        const pool = byChapter[ch];
        const chosen = pool[Math.floor(Math.random() * pool.length)];
        return shuffleQuestionOptions(chosen, `rand-p1-${idx + 1}`);
      })
    );

    const allReadings = [];
    EXAMS.forEach((ex) => {
      ex.part2.forEach((r) => allReadings.push(r));
    });

    const shuffledReadings = shuffleArray(allReadings);
    const pickedReadings = [];
    const usedChapters = new Set();
    for (const r of shuffledReadings) {
      if (pickedReadings.length >= 3) break;
      if (!usedChapters.has(r.chapter)) {
        usedChapters.add(r.chapter);
        pickedReadings.push(r);
      }
    }
    while (pickedReadings.length < 3) {
      const next = shuffledReadings.find((r) => !pickedReadings.includes(r));
      if (!next) break;
      pickedReadings.push(next);
    }

    const formattedReadings = pickedReadings.map((r, rIdx) => ({
      ...r,
      id: `rand-r-${rIdx + 1}`,
      title: `Bài đọc ${rIdx + 1}`,
      questions: r.questions.map((q, qIdx) =>
        shuffleQuestionOptions({ ...q, pts: 0.5 }, `rand-r-${rIdx + 1}-q${qIdx + 1}`)
      )
    }));

    const allEssays = EXAMS.map((e) => e.part3);
    const chosenEssay = allEssays[Math.floor(Math.random() * allEssays.length)];
    const randCode = String(Math.floor(401 + Math.random() * 598));

    return {
      id: `rand-${randCode}`,
      name: `Đề Cuối Kỳ Ngẫu Nhiên — Mã đề ${randCode}`,
      type: "final",
      headerTitle: "ĐỀ THI KẾT THÚC HỌC PHẦN",
      code: randCode,
      tag: "Đề trộn ngẫu nhiên · 6 chương",
      durationMinutes: 60,
      part1: pickedP1,
      part2: formattedReadings,
      part3: { ...chosenEssay }
    };
  }

  return {
    EXAMS,
    ESSAY_RUBRIC,
    generateRandomFinalExam
  };
})();
