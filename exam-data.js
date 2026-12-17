/**
 * Ngân hàng 12 đề thi thật & chuẩn cấu trúc Đại học Sài Gòn (SGU)
 * Học phần: Tư tưởng Hồ Chí Minh (TTHCM)
 * Nguồn trích xuất & đối chiếu:
 * - Bộ 57 ảnh chụp đề thi giấy thật SGU (Mã đề 101, 102, 202, TTHCM 01–04, Đề GK 11/2024)
 * - ÔN TRẮC NGHIỆM (2).pdf, ÔN TẬP TƯ TƯỞNG HCM.pdf, TTHCM-ĐỀ KT THAM KHẢO (1).pdf
 * - Giáo trình Tư tưởng Hồ Chí Minh (Bộ GD&ĐT, 2021)
 */

window.TTHCM_EXAM_BANK = {
  exams: [
    // =========================================================================
    // 1. CUỐI KỲ — MÃ ĐỀ 102 (Đề thi thật HK1 2022–2023 SGU)
    // =========================================================================
    {
      id: "ck-102",
      origin: "real",
      originBadge: "Đề thật SGU",
      originNote:
        "Nguyên bản đề thi Cuối kỳ thật SGU — HK1 năm học 2022–2023 (Đề số 01, Mã đề 102).",
      code: "TTHCM 102",
      shortTitle: "Mã đề 102 (Đề thật HK1 2022–2023)",
      examHeader: "ĐỀ THI KẾT THÚC HỌC PHẦN",
      semester: "Học kỳ I — Năm học 2022–2023 (Đề số 01)",
      type: "final",
      durationMinutes: 60,
      part1PointsEach: 0.5,
      part2PointPattern: [0.5, 0.5, 0.5],
      part3Points: 2.5,
      essayWordLimit: 250,
      description:
        "Nguyên bản đề thi cuối kỳ SGU HK1 2022–2023: 6 câu TNKQ (6 chương), 3 bài đọc (Công tác cán bộ, 4 tầng mặt trận, GCCN) và tự luận suy thoái đạo đức.",
      part1: [
        {
          id: "ck102-p1-1",
          chapter: "Chương 2",
          question:
            "Ai là người chủ trì Hội nghị hợp nhất các tổ chức Cộng sản ở Việt Nam năm 1930?",
          options: [
            "Trần Phú",
            "Nguyễn Văn Cừ",
            "Lê Hồng Phong",
            "Nguyễn Ái Quốc",
          ],
          correct: 3,
          explanation:
            "Từ ngày 6/1 đến 7/2/1930, Nguyễn Ái Quốc chủ trì Hội nghị hợp nhất các tổ chức cộng sản tại Cửu Long (Hương Cảng), sáng lập Đảng Cộng sản Việt Nam.",
        },
        {
          id: "ck102-p1-2",
          chapter: "Chương 4",
          question: "Nhà nước XHCN Việt Nam bảo vệ lợi ích của:",
          options: [
            "Giai cấp công nhân",
            "Giai cấp vô sản",
            "Nhân dân lao động và dân tộc Việt Nam",
            "Giai cấp công nhân và nông dân",
          ],
          correct: 2,
          explanation:
            "Nhà nước Việt Nam mang bản chất giai cấp công nhân, thống nhất với tính nhân dân và tính dân tộc; mục tiêu cao nhất là bảo vệ lợi ích của nhân dân lao động và toàn dân tộc Việt Nam.",
        },
        {
          id: "ck102-p1-3",
          chapter: "Chương 1",
          question: "Môn học tư tưởng Hồ Chí Minh nghiên cứu về vấn đề gì?",
          options: [
            "Cuộc đời và sự nghiệp của Hồ Chí Minh",
            "Tư tưởng Hồ Chí Minh",
            "Phong cách Hồ Chí Minh",
            "Đạo đức Hồ Chí Minh",
          ],
          correct: 1,
          explanation:
            "Đối tượng nghiên cứu của môn học là toàn bộ hệ thống các quan điểm toàn diện, sâu sắc về những vấn đề cơ bản của cách mạng Việt Nam (tư tưởng Hồ Chí Minh) và quá trình vận động trong thực tiễn.",
        },
        {
          id: "ck102-p1-4",
          chapter: "Chương 3",
          question:
            "Theo Hồ Chí Minh, cách mạng giải phóng dân tộc phải được tiến hành bằng phương pháp nào?",
          options: [
            "Bạo lực cách mạng",
            "Đàm phán hòa bình",
            "Bạo động vũ trang",
            "Ám sát cá nhân",
          ],
          correct: 0,
          explanation:
            "Hồ Chí Minh khẳng định phải dùng bạo lực cách mạng của quần chúng (kết hợp đấu tranh chính trị và đấu tranh vũ trang) chống lại bạo lực phản cách mạng của kẻ thù.",
        },
        {
          id: "ck102-p1-5",
          chapter: "Chương 6",
          question:
            "Theo Hồ Chí Minh, phẩm chất đạo đức nào là quan trọng nhất và chi phối các phẩm chất khác?",
          options: [
            "Cần, kiệm, liêm, chính, chí công vô tư",
            "Trung với nước, hiếu với dân",
            "Yêu thương con người",
            "Có tinh thần quốc tế trong sáng",
          ],
          correct: 1,
          explanation:
            "\"Trung với nước, hiếu với dân\" là phẩm chất đạo đức bao trùm, quan trọng nhất và chi phối các phẩm chất khác (phân biệt với \"Cần, kiệm, liêm, chính, chí công vô tư\" là nội dung cốt lõi).",
        },
        {
          id: "ck102-p1-6",
          chapter: "Chương 5",
          question:
            "Tổ chức nào hiện nay có nhiệm vụ tập hợp khối đại đoàn kết dân tộc?",
          options: [
            "Mặt trận dân tộc thống nhất",
            "Mặt trận Việt Minh",
            "Mặt trận Tổ quốc Việt Nam",
            "Ban Dân vận Trung ương",
          ],
          correct: 2,
          explanation:
            "Hình thức tổ chức khối đại đoàn kết toàn dân tộc hiện nay là Mặt trận Tổ quốc Việt Nam.",
        },
      ],
      part2: [
        {
          id: "ck102-r1",
          chapter: "Chương 4",
          passage:
            "Hồ Chí Minh đặc biệt coi trọng công tác cán bộ, vì Người cho rằng: “Cán bộ là những người đem chính sách của Đảng, của Chính phủ giải thích cho dân chúng hiểu rõ và thi hành. Đồng thời đem tình hình của dân chúng báo cáo cho Đảng, cho Chính phủ hiểu rõ, để đặt chính sách cho đúng”; cán bộ là gốc của mọi công việc, “muôn việc thành công hoặc thất bại, đều do cán bộ tốt hoặc kém”. Trong công tác cán bộ, Hồ Chí Minh yêu cầu: phải hiểu và đánh giá đúng cán bộ; phải chú trọng huấn luyện cán bộ, huấn luyện một cách thiết thực, có hiệu quả; phải đề bạt đúng cán bộ; phải sắp xếp, sử dụng cán bộ cho đúng; phải kết hợp cán bộ cấp trên phái đến và cán bộ địa phương; phải chống bệnh địa phương cục bộ; phải kết hợp cán bộ trẻ với cán bộ cũ; phải phòng và chống các tiêu cực trong công tác cán bộ; phải thường xuyên kiểm tra, giúp đỡ cán bộ.",
          questions: [
            {
              id: "ck102-r1-q1",
              level: "Nhận biết",
              question:
                "Nhân tố nào dưới đây có vai trò quyết định đối với sự trong sạch và vững mạnh của Đảng Cộng sản Việt Nam?",
              options: [
                "Chủ trương, đường lối của Đảng",
                "Hệ thống tổ chức, bộ máy của Đảng",
                "Các nguyên tắc hoạt động và kỷ luật của Đảng",
                "Năng lực và phẩm chất của Đảng viên",
              ],
              correct: 3,
              explanation:
                "Theo Hồ Chí Minh, cán bộ, đảng viên là \"gốc của mọi công việc\"; năng lực và phẩm chất của đội ngũ đảng viên quyết định trực tiếp sự trong sạch, vững mạnh của Đảng.",
            },
            {
              id: "ck102-r1-q2",
              level: "Thông hiểu",
              question:
                "Trong công tác cán bộ, biện pháp nào giúp phát hiện các tiêu cực của cán bộ?",
              options: [
                "Thường xuyên kiểm tra cán bộ",
                "Phái cán bộ cấp trên đến kết hợp cán bộ địa phương",
                "Kết hợp cán bộ trẻ và cán bộ cũ",
                "Phải phòng và chống các tiêu cực trong công tác cán bộ",
              ],
              correct: 0,
              explanation:
                "Kiểm tra thường xuyên là biện pháp trực tiếp giúp phát hiện kịp thời các khuyết điểm, tiêu cực và giúp đỡ cán bộ sửa chữa.",
            },
            {
              id: "ck102-r1-q3",
              level: "Vận dụng",
              question:
                "Để sử dụng và phát huy tối đa năng lực của cán bộ thì phải:",
              options: [
                "Đề bạt đúng cán bộ, chú ý đến những người có bằng cấp cao",
                "Hiểu, đánh giá và sử dụng đúng cán bộ",
                "Sắp xếp cán bộ phù hợp với bằng cấp",
                "Huấn luyện và đào tạo cán bộ hiệu quả",
              ],
              correct: 1,
              explanation:
                "Yêu cầu bao trùm trong công tác cán bộ là hiểu đúng, đánh giá đúng để sắp xếp, sử dụng đúng người đúng việc, phát huy tối đa năng lực cán bộ.",
            },
          ],
        },
        {
          id: "ck102-r2",
          chapter: "Chương 5",
          passage:
            "Trong kháng chiến chống thực dân Pháp và chống đế quốc Mỹ, bằng hoạt động ngoại giao không mệt mỏi, Hồ Chí Minh đã nâng cao vị thế của Việt Nam trên trường quốc tế, tranh thủ được sự đồng tình, ủng hộ của các nước xã hội chủ nghĩa, của bạn bè quốc tế và nhân loại tiến bộ, trong đó có cả nhân dân yêu chuộng hòa bình Pháp trong kháng chiến chống Pháp và cả nhân dân yêu chuộng hòa bình Mỹ trong kháng chiến chống Mỹ, hình thành Mặt trận nhân dân thế giới đoàn kết với Việt Nam chống đế quốc xâm lược. Như vậy, tư tưởng đoàn kết vì thắng lợi của cách mạng Việt Nam đã định hướng cho việc hình thành bốn tầng mặt trận: Mặt trận đại đoàn kết dân tộc, Mặt trận đoàn kết Việt Nam – Lào – Campuchia, Mặt trận nhân dân Á – Phi đoàn kết với Việt Nam, Mặt trận nhân dân thế giới đoàn kết với Việt Nam chống đế quốc xâm lược. Đây thực sự là sự phát triển rực rỡ nhất và thắng lợi to lớn nhất của tư tưởng Hồ Chí Minh về đại đoàn kết.",
          questions: [
            {
              id: "ck102-r2-q1",
              level: "Nhận biết",
              question:
                "Lực lượng chính trị nào lên tiếng phản đối Chính phủ Mỹ xâm lược Việt Nam?",
              options: [
                "Các nước XHCN",
                "Nhân dân Mỹ yêu chuộng hòa bình",
                "Nhân dân yêu chuộng hòa bình khắp thế giới",
                "Nhân dân Pháp yêu chuộng hòa bình",
              ],
              correct: 1,
              explanation:
                "Đoạn trích nêu rõ \"và cả nhân dân yêu chuộng hòa bình Mỹ trong kháng chiến chống Mỹ\" — phản ánh nghệ thuật phân hóa kẻ thù, tranh thủ nhân dân tiến bộ ngay trong lòng nước Mỹ.",
            },
            {
              id: "ck102-r2-q2",
              level: "Thông hiểu",
              question:
                "Mặt trận quốc tế nào dưới đây đã góp phần quan trọng tạo nên sức mạnh cho thắng lợi của cách mạng Việt Nam trong kháng chiến chống Pháp và chống Mỹ?",
              options: [
                "Mặt trận nhân dân Á – Phi",
                "Mặt trận đoàn kết Việt Nam – Lào – Campuchia",
                "Mặt trận nhân dân thế giới",
                "Mặt trận đại đoàn kết dân tộc",
              ],
              correct: 2,
              explanation:
                "Đoạn trích nhấn mạnh việc hình thành \"Mặt trận nhân dân thế giới đoàn kết với Việt Nam chống đế quốc xâm lược\" — tầng mặt trận quốc tế rộng lớn nhất.",
            },
            {
              id: "ck102-r2-q3",
              level: "Vận dụng",
              question:
                "Mục tiêu của việc đoàn kết quốc tế trong kháng chiến chống Pháp và chống Mỹ là:",
              options: [
                "Tranh thủ sự ủng hộ của các nước trên thế giới",
                "Tạo nên chiến thắng cho cách mạng Việt Nam",
                "Tạo ra mặt trận cho đế quốc xâm lược trên toàn thế giới",
                "Tranh thủ sự ủng hộ của nhân dân yêu chuộng hòa bình trên thế giới",
              ],
              correct: 1,
              explanation:
                "Đoạn văn khẳng định rõ \"tư tưởng đoàn kết vì thắng lợi của cách mạng Việt Nam\" — kết hợp sức mạnh dân tộc với sức mạnh thời đại để giành thắng lợi.",
            },
          ],
        },
        {
          id: "ck102-r3",
          chapter: "Chương 2",
          passage:
            "“Chỉ có giai cấp công nhân là dũng cảm nhất, cách mạng nhất, luôn luôn gan góc đương đầu với bọn đế quốc thực dân”. Phong trào công nhân và các phong trào yêu nước Việt Nam đầu thế kỉ XX tạo điều kiện thuận lợi để chủ nghĩa Mác – Lênin xâm nhập, truyền bá vào đất nước ta. Hồ Chí Minh là một người dày công truyền bá chủ nghĩa Mác – Lênin vào phong trào công nhân và phong trào yêu nước Việt Nam, chuẩn bị về lý luận chính trị, tư tưởng và tổ chức, sáng lập Đảng Cộng sản Việt Nam, chấm dứt sự khủng hoảng về đường lối cách mạng Việt Nam, đánh dấu bước hình thành cơ bản tư tưởng Hồ Chí Minh về cách mạng Việt Nam.",
          questions: [
            {
              id: "ck102-r3-q1",
              level: "Nhận biết",
              question:
                "Tại sao giai cấp công nhân là dũng cảm, cách mạng nhất, luôn luôn gan góc đương đầu với bọn đế quốc thực dân?",
              options: [
                "Vì giai cấp công nhân bị giai cấp tư sản áp bức, bóc lột",
                "Vì giai cấp công nhân chịu 3 tầng áp bức, bóc lột",
                "Vì giai cấp không có gì để mất ngoài xiềng xích nô lệ",
                "Vì họ là giai cấp cách mạng nhất, tiêu biểu, hiện đại nhất",
              ],
              correct: 1,
              explanation:
                "Giai cấp công nhân Việt Nam chịu 3 tầng áp bức, bóc lột nặng nề (đế quốc, phong kiến, tư sản bản xứ) nên mang tinh thần cách mạng triệt để và gan góc nhất.",
            },
            {
              id: "ck102-r3-q2",
              level: "Thông hiểu",
              question:
                "Con đường cách mạng Việt Nam theo tư tưởng của Hồ Chí Minh là:",
              options: [
                "Con đường cách mạng vô sản giải phóng nhân loại",
                "Con đường cách mạng vô sản giải phóng giai cấp",
                "Con đường cách mạng vô sản giải phóng dân tộc",
                "Con đường cách mạng vô sản giải phóng giai cấp và giải phóng dân tộc",
              ],
              correct: 2,
              explanation:
                "Sáng tạo của Hồ Chí Minh là đặt nhiệm vụ giải phóng dân tộc lên hàng đầu theo lập trường giai cấp công nhân: con đường cách mạng vô sản giải phóng dân tộc.",
            },
            {
              id: "ck102-r3-q3",
              level: "Vận dụng",
              question:
                "Chủ nghĩa Mác – Lênin truyền bá vào Việt Nam thuận lợi là nhờ phong trào đấu tranh của giai cấp công nhân và yếu tố nào?",
              options: [
                "Hồ Chí Minh đã dày công truyền bá",
                "Giai cấp công nhân luôn luôn gan góc đương đầu với bọn đế quốc thực dân",
                "Sự ra đời và phát triển không ngừng của Đảng Cộng sản Việt Nam",
                "Cách mạng Việt Nam đang trong tình trạng khủng hoảng, bế tắc",
              ],
              correct: 0,
              explanation:
                "Cùng với điều kiện khách quan từ phong trào công nhân và phong trào yêu nước, nhân tố trực tiếp quyết định là công lao dày công truyền bá của Hồ Chí Minh.",
            },
          ],
        },
      ],
      part3: {
        chapter: "Chương 4",
        prompt:
          "Anh/Chị hãy nêu 1 ví dụ thực tế về tình trạng suy thoái về đạo đức của cán bộ, đảng viên (thông qua tư liệu báo chí chính thống ở Việt Nam). Theo anh/chị, nguồn gốc quan trọng nhất dẫn đến tình trạng suy thoái về đạo đức của cán bộ, đảng viên hiện nay là gì?",
        rubric: [
          {
            id: "r1",
            label:
              "Nêu 1 ví dụ thực tế cụ thể từ báo chí chính thống (vụ kit xét nghiệm Việt Á, vụ chuyến bay giải cứu, hay các vụ tham nhũng đất đai/đầu tư công đăng trên Báo Nhân Dân, VTV, Tuổi Trẻ).",
            points: 0.75,
          },
          {
            id: "r2",
            label:
              "Phân tích đúng nguồn gốc quan trọng nhất theo tư tưởng Hồ Chí Minh: Chủ nghĩa cá nhân (“giặc nội xâm”) và sự buông lỏng tu dưỡng, rèn luyện đạo đức cách mạng.",
            points: 1.0,
          },
          {
            id: "r3",
            label:
              "Có chính kiến rõ ràng, nêu giải pháp ngắn gọn (kiểm soát quyền lực, nêu gương, tự phê bình) và viết súc tích trong khoảng 250 từ.",
            points: 0.75,
          },
        ],
        sampleAnswer:
          "Một ví dụ điển hình về tình trạng suy thoái đạo đức, lối sống của một bộ phận cán bộ, đảng viên được báo chí chính thống (Báo Nhân Dân, VTV, Tuổi Trẻ) phản ánh rộng rãi là vụ án nâng khống giá kit xét nghiệm tại Công ty Việt Á trong giai đoạn phòng, chống dịch Covid-19. Một số cán bộ lãnh đạo cấp cao ở Bộ Y tế, Bộ Khoa học và Công nghệ cùng nhiều địa phương đã lợi dụng chức vụ, quyền hạn, cấu kết với doanh nghiệp nhận hối lộ hàng chục tỷ đồng ngay giữa lúc nhân dân cả nước đang oằn mình chống dịch, gây bức xúc sâu sắc và làm suy giảm niềm tin của nhân dân.\n\nTheo tôi, nguồn gốc quan trọng nhất dẫn đến tình trạng suy thoái này xuất phát từ nguyên nhân chủ quan bên trong mỗi cá nhân: sự trỗi dậy của chủ nghĩa cá nhân và việc buông lỏng tu dưỡng đạo đức cách mạng. Sinh thời, Chủ tịch Hồ Chí Minh đã cảnh báo chủ nghĩa cá nhân là “giặc nội xâm”, là “bệnh mẹ” đẻ ra tham ô, lãng phí, quan liêu. Khi cán bộ đánh mất lý tưởng phục vụ nhân dân, đặt lợi ích riêng lên trên lợi ích tập thể và không giữ vững “cần, kiệm, liêm, chính, chí công vô tư”, thì dù cơ chế chặt chẽ đến đâu vẫn dễ bị cám dỗ vật chất đánh gục. Vì vậy, bên cạnh kiểm soát quyền lực nghiêm minh, mỗi cán bộ và sinh viên hôm nay cần tu dưỡng đạo đức suốt đời để giữ vững sự liêm chính.",
      },
    },

    // =========================================================================
    // 2. CUỐI KỲ — MÃ ĐỀ 101 (Phục dựng nguyên bản từ ảnh chép tay Đề 101 & BĐ3)
    // =========================================================================
    {
      id: "ck-101",
      origin: "real",
      originBadge: "Đề thật SGU",
      originNote:
        "Khôi phục nguyên bản đề thi Cuối kỳ thật SGU — Mã đề 101 (từ ảnh chép tay đợt 2022–2023, đủ 6 câu P1 + 3 bài đọc + tự luận).",
      code: "TTHCM 101",
      shortTitle: "Mã đề 101 (Đề thật SGU — Khôi phục đủ 3 bài đọc)",
      examHeader: "ĐỀ THI KẾT THÚC HỌC PHẦN",
      semester: "Đề thi Cuối kỳ SGU — Mã đề 101 (6 chương)",
      type: "final",
      durationMinutes: 60,
      part1PointsEach: 0.5,
      part2PointPattern: [0.5, 0.5, 0.5],
      part3Points: 2.5,
      essayWordLimit: 250,
      description:
        "Khôi phục nguyên bản 6 câu Phần 1 + 3 Bài đọc gốc Mã đề 101 (Khái niệm CNXH, Khái niệm TTHCM ĐH XI, Chánh cương vắn tắt 1930) + Tự luận gốc Mã đề 101.",
      part1: [
        {
          id: "ck101-p1-1",
          chapter: "Chương 1",
          question:
            "Trong quá trình nghiên cứu, nhà nghiên cứu phải dựa trên cơ sở những thành tựu đã có để sáng tạo ra những thành tựu mới, đó là nguyên tắc phương pháp luận nào?",
          options: [
            "Thống nhất tính đảng và tính khoa học",
            "Thống nhất lý luận và thực tiễn",
            "Quan điểm toàn diện và hệ thống",
            "Quan điểm kế thừa và phát triển",
          ],
          correct: 3,
          explanation:
            "Quan điểm kế thừa và phát triển yêu cầu nghiên cứu tư tưởng Hồ Chí Minh không chỉ kế thừa, vận dụng mà còn phải biết phát triển sáng tạo trên cơ sở những thành tựu đã có trong điều kiện lịch sử mới.",
        },
        {
          id: "ck101-p1-2",
          chapter: "Chương 2",
          question:
            "Những tư tưởng sáng tạo của Hồ Chí Minh về cách mạng Việt Nam đã vấp phải những khó khăn, thử thách về phía Quốc tế Cộng sản trong giai đoạn nào?",
          options: [
            "Thời kỳ 1911 – 1920",
            "Thời kỳ 1920 – 1930",
            "Thời kỳ 1930 – 1941",
            "Thời kỳ 1941 – 1969",
          ],
          correct: 2,
          explanation:
            "Thời kỳ 1930 – 1941 là thời kỳ \"vượt qua thử thách, giữ vững đường lối, phương pháp cách mạng Việt Nam đúng đắn, sáng tạo\" trước khuynh hướng giáo điều \"tả\" khuynh trong Quốc tế Cộng sản.",
        },
        {
          id: "ck101-p1-3",
          chapter: "Chương 3",
          question:
            "Theo Hồ Chí Minh, mối quan hệ giữa cách mạng ở thuộc địa và cách mạng vô sản ở chính quốc là:",
          options: [
            "Quan hệ lệ thuộc hoàn toàn vào chính quốc",
            "Quan hệ bình đẳng, khăng khít, không lệ thuộc",
            "Quan hệ chính – phụ",
            "Quan hệ tách rời, không tác động lẫn nhau",
          ],
          correct: 1,
          explanation:
            "Hồ Chí Minh khẳng định cách mạng thuộc địa và cách mạng vô sản ở chính quốc có quan hệ bình đẳng, mật thiết như \"hai cánh của một con chim\", không lệ thuộc nhau và cách mạng thuộc địa có thể giành thắng lợi trước.",
        },
        {
          id: "ck101-p1-4",
          chapter: "Chương 4",
          question:
            "Nhà nước CHXHCN Việt Nam mang bản chất giai cấp công nhân, phục vụ cho lợi ích của:",
          options: [
            "Riêng giai cấp công nhân",
            "Giai cấp công nhân và giai cấp nông dân",
            "Nhân dân lao động và toàn dân tộc Việt Nam",
            "Tầng lớp trí thức và doanh nhân",
          ],
          correct: 2,
          explanation:
            "Bản chất giai cấp công nhân của Nhà nước ta thống nhất với tính nhân dân và tính dân tộc, phục vụ lợi ích chính đáng của nhân dân lao động và toàn dân tộc Việt Nam.",
        },
        {
          id: "ck101-p1-5",
          chapter: "Chương 5",
          question:
            "Mặt trận dân tộc thống nhất nào dưới đây đã tập hợp khối đại đoàn kết dân tộc trong Cách mạng Tháng Tám năm 1945?",
          options: [
            "Hội Phản đế đồng minh",
            "Mặt trận Dân chủ Đông Dương",
            "Mặt trận Việt Minh",
            "Mặt trận Liên Việt",
          ],
          correct: 2,
          explanation:
            "Mặt trận Việt Nam Độc lập Đồng minh (Việt Minh), thành lập tháng 5/1941 theo sáng kiến của Hồ Chí Minh, đã tập hợp toàn dân tộc làm nên thắng lợi Cách mạng Tháng Tám năm 1945.",
        },
        {
          id: "ck101-p1-6",
          chapter: "Chương 6",
          question:
            "Theo Hồ Chí Minh, nguyên tắc đầu tiên (quan trọng bậc nhất) trong xây dựng đạo đức cách mạng là:",
          options: [
            "Nói đi đôi với làm, nêu gương về đạo đức",
            "Xây đi đôi với chống",
            "Tu dưỡng đạo đức suốt đời",
            "Cần, kiệm, liêm, chính, chí công vô tư",
          ],
          correct: 0,
          explanation:
            "Trong 3 nguyên tắc xây dựng đạo đức mới, \"Nói đi đôi với làm, phải nêu gương về đạo đức\" là nguyên tắc đầu tiên và quan trọng bậc nhất.",
        },
      ],
      part2: [
        {
          id: "ck101-r1",
          chapter: "Chương 3",
          passage:
            "Trong các tác phẩm của mình, Hồ Chí Minh không để lại một định nghĩa cố định về chủ nghĩa xã hội. Khái niệm chủ nghĩa xã hội được Người tiếp cận ở nhiều góc độ khác nhau bằng cách chỉ ra đặc trưng ở một lĩnh vực nào đó (kinh tế, chính trị, văn hóa, khoa học – kỹ thuật, động lực, nguồn lực...) của chủ nghĩa xã hội, song tất cả đều hướng tới mục tiêu cơ bản mà theo Người: “Nói một cách tóm tắt, mộc mạc, chủ nghĩa xã hội trước hết nhằm làm cho nhân dân lao động thoát nạn bần cùng, làm cho mọi người có công ăn việc làm, được ấm no và sống một đời hạnh phúc”, là làm sao cho dân giàu, nước mạnh.",
          questions: [
            {
              id: "ck101-r1-q1",
              level: "Nhận biết",
              question:
                "Theo tư tưởng Hồ Chí Minh, mục tiêu khái quát của chủ nghĩa xã hội là:",
              options: [
                "Làm nhân dân lao động thoát bần cùng",
                "Làm cho mọi người có công ăn việc làm",
                "Làm dân giàu, nước mạnh",
                "Làm sao cho dân ấm no",
              ],
              correct: 2,
              explanation:
                "Đoạn trích tóm lược mục tiêu chung của chủ nghĩa xã hội là \"làm sao cho dân giàu, nước mạnh\", bao hàm việc thoát bần cùng, có việc làm và ấm no.",
            },
            {
              id: "ck101-r1-q2",
              level: "Thông hiểu",
              question:
                "Theo Hồ Chí Minh, mục tiêu tổng quát, cuối cùng của chủ nghĩa xã hội là:",
              options: [
                "Mang lại độc lập tự do cho nhân dân",
                "Mang lại cuộc sống hạnh phúc cho nhân dân",
                "Mang lại dân chủ và tự do cho nhân dân",
                "Xây dựng nền công nghiệp nặng quy mô lớn",
              ],
              correct: 1,
              explanation:
                "Mục tiêu cao nhất, cuối cùng của chủ nghĩa xã hội theo Hồ Chí Minh là mang lại cuộc sống ấm no, hạnh phúc cho nhân dân.",
            },
            {
              id: "ck101-r1-q3",
              level: "Vận dụng",
              question:
                "Nhân tố giữ vai trò quyết định đối với quá trình xây dựng chủ nghĩa xã hội là:",
              options: [
                "Chế độ chính trị, dân chủ",
                "Xóa bỏ áp bức, bóc lột",
                "Trình độ phát triển của nền kinh tế",
                "Xóa bỏ hoàn toàn mọi thành phần kinh tế tư nhân",
              ],
              correct: 0,
              explanation:
                "Theo tư tưởng Hồ Chí Minh, chế độ chính trị dân chủ — bảo đảm nhân dân là chủ và làm chủ dưới sự lãnh đạo của Đảng — là nhân tố quyết định định hướng và huy động động lực xây dựng CNXH. (Lưu ý: trong bản PDF ôn tập sinh viên có nguồn khoanh C theo góc độ cơ sở vật chất kinh tế, nên cần đọc kỹ mạch ngữ liệu đi kèm trong đề).",
            },
          ],
        },
        {
          id: "ck101-r2",
          chapter: "Chương 1 & 2",
          passage:
            "“Tư tưởng Hồ Chí Minh là một hệ thống quan điểm toàn diện và sâu sắc về những vấn đề cơ bản của cách mạng Việt Nam, kết quả của sự vận dụng và phát triển sáng tạo chủ nghĩa Mác – Lênin vào điều kiện cụ thể của nước ta, kế thừa và phát triển các giá trị truyền thống tốt đẹp của dân tộc, tiếp thu tinh hoa văn hóa nhân loại; là tài sản tinh thần vô cùng to lớn và quý giá của Đảng và dân tộc ta, mãi mãi soi đường cho sự nghiệp cách mạng của nhân dân ta giành thắng lợi”.",
          questions: [
            {
              id: "ck101-r2-q1",
              level: "Nhận biết",
              question:
                "Nguồn gốc lý luận giữ vai trò quyết định trong việc tạo nên những nét đặc sắc và sáng tạo của tư tưởng Hồ Chí Minh về cách mạng Việt Nam là:",
              options: [
                "Chủ nghĩa Mác – Lênin",
                "Các giá trị truyền thống tốt đẹp của dân tộc",
                "Tinh hoa văn hóa nhân loại",
                "Truyền thống của quê hương và gia đình",
              ],
              correct: 1,
              explanation:
                "Trong khi chủ nghĩa Mác – Lênin quyết định bản chất cách mạng và khoa học, các giá trị truyền thống tốt đẹp của dân tộc tạo nên nét đặc sắc và sáng tạo mang bản sắc Việt Nam.",
            },
            {
              id: "ck101-r2-q2",
              level: "Thông hiểu",
              question:
                "Hồ Chí Minh sáng tạo ra con đường cách mạng Việt Nam trên nền tảng lý luận của chủ nghĩa Mác – Lênin về:",
              options: [
                "Con đường cách mạng vô sản",
                "Con đường cách mạng vô sản giải phóng dân tộc",
                "Con đường cách mạng giải phóng dân tộc",
                "Con đường cách mạng vô sản giải phóng giai cấp",
              ],
              correct: 0,
              explanation:
                "Cần phân biệt kỹ câu chữ: NỀN TẢNG lý luận từ chủ nghĩa Mác – Lênin mà Hồ Chí Minh dựa vào là \"Con đường cách mạng vô sản\"; còn con đường cách mạng do Hồ Chí Minh SÁNG TẠO RA cho Việt Nam là \"Con đường cách mạng vô sản giải phóng dân tộc\".",
            },
            {
              id: "ck101-r2-q3",
              level: "Vận dụng",
              question:
                "Tư tưởng Hồ Chí Minh chứa đựng giá trị tư tưởng của những giai cấp nào dưới đây?",
              options: [
                "Giai cấp công nhân",
                "Giai cấp công nhân, tư sản, phong kiến",
                "Giai cấp tư sản",
                "Giai cấp phong kiến và giai cấp vô sản",
              ],
              correct: 1,
              explanation:
                "Trên lập trường giai cấp công nhân, Hồ Chí Minh tiếp thu có chọn lọc những giá trị tích cực trong lịch sử tư tưởng phong kiến (Nho giáo, truyền thống dân tộc) và tư sản (Tuyên ngôn Độc lập, Tam dân).",
            },
          ],
        },
        {
          id: "ck101-r3",
          chapter: "Chương 3",
          passage:
            "Năm 1930, trong Chánh cương vắn tắt của Đảng, Hồ Chí Minh xác định rõ ràng mục tiêu đấu tranh cách mạng là: “Làm cho nước Nam được hoàn toàn độc lập... Thủ tiêu hết các thứ quốc trái... Thâu hết ruộng đất của đế quốc chủ nghĩa làm của công chia cho dân cày nghèo... Thi hành luật ngày làm tám giờ”. Cách mạng Tháng Tám năm 1945 thành công, nước nhà được độc lập, một lần nữa Hồ Chí Minh khẳng định độc lập phải gắn liền với tự do và hạnh phúc của nhân dân: “Nếu nước độc lập mà dân không hưởng hạnh phúc tự do, thì độc lập cũng chẳng có nghĩa lý gì”.",
          questions: [
            {
              id: "ck101-r3-q1",
              level: "Nhận biết",
              question:
                "Qua đoạn văn trên cho thấy, Hồ Chí Minh xác định mục tiêu hàng đầu của cách mạng Việt Nam là gì?",
              options: [
                "Giải phóng dân tộc, làm cho nước Nam được hoàn toàn độc lập",
                "Thi hành luật ngày làm tám giờ cho công nhân",
                "Thủ tiêu hết các thứ quốc trái",
                "Xây dựng ngay nền công nghiệp hiện đại",
              ],
              correct: 0,
              explanation:
                "Trong Chánh cương vắn tắt (2/1930), Hồ Chí Minh đặt nhiệm vụ giải phóng dân tộc — \"làm cho nước Nam được hoàn toàn độc lập\" — lên vị trí hàng đầu.",
            },
            {
              id: "ck101-r3-q2",
              level: "Thông hiểu",
              question:
                "Câu nói “Nếu nước độc lập mà dân không hưởng hạnh phúc tự do, thì độc lập cũng chẳng có nghĩa lý gì” thể hiện luận điểm nào về độc lập dân tộc của Hồ Chí Minh?",
              options: [
                "Độc lập, tự do là quyền thiêng liêng, bất khả xâm phạm",
                "Độc lập dân tộc phải gắn liền với tự do, cơm no, áo ấm và hạnh phúc của nhân dân",
                "Độc lập dân tộc phải là nền độc lập thật sự, hoàn toàn và triệt để",
                "Độc lập dân tộc gắn liền với thống nhất và toàn vẹn lãnh thổ",
              ],
              correct: 1,
              explanation:
                "Luận điểm này khẳng định thước đo thực chất của nền độc lập dân tộc là đời sống tự do, cơm no, áo ấm và hạnh phúc của nhân dân.",
            },
            {
              id: "ck101-r3-q3",
              level: "Vận dụng",
              question:
                "Tính chất của cuộc Cách mạng Tháng Tám năm 1945 do Đảng và Hồ Chí Minh lãnh đạo là:",
              options: [
                "Cuộc cách mạng tư sản dân quyền kiểu cũ",
                "Cuộc cách mạng giải phóng dân tộc mang tính chất dân chủ mới",
                "Cuộc khởi nghĩa nông dân tự phát chống phong kiến",
                "Cuộc cách mạng xã hội chủ nghĩa thuần túy",
              ],
              correct: 1,
              explanation:
                "Cách mạng Tháng Tám 1945 là cuộc cách mạng giải phóng dân tộc triệt để mang tính chất dân chủ mới, lật đổ ách thống trị đế quốc – phong kiến và lập nên Nhà nước Việt Nam Dân chủ Cộng hòa.",
            },
          ],
        },
      ],
      part3: {
        chapter: "Chương 1",
        prompt:
          "Trong quá trình học tập môn Tư tưởng Hồ Chí Minh, anh/chị cảm thấy tâm đắc với vấn đề nào nhất? Hãy trình bày ngắn gọn quan điểm và ý nghĩa của nội dung đó đối với bản thân.",
        rubric: [
          {
            id: "r1",
            label:
              "Xác định rõ 1 nội dung tâm đắc nhất gắn đúng với giáo trình (ví dụ: nguyên tắc “nói đi đôi với làm”, tự học suốt đời, chuẩn mực “cần, kiệm, liêm, chính”, hay tinh thần đại đoàn kết / độc lập tự chủ).",
            points: 0.75,
          },
          {
            id: "r2",
            label:
              "Phân tích giá trị lý luận cốt lõi và nêu dẫn chứng/thực tế sinh viên hoặc xã hội hiện nay chứng minh tính thời sự.",
            points: 1.0,
          },
          {
            id: "r3",
            label:
              "Liên hệ chân thực hành động rèn luyện cụ thể của bản thân trong học tập và nghề nghiệp, trình bày gọn gàng ~250 từ.",
            points: 0.75,
          },
        ],
        sampleAnswer:
          "Sau khi học xong học phần Tư tưởng Hồ Chí Minh, điều tôi tâm đắc nhất là quan điểm về nguyên tắc “nói đi đôi với làm” và tinh thần “tu dưỡng đạo đức, tự học suốt đời” của Người. Hồ Chí Minh từng khẳng định đạo đức cách mạng không tự nhiên mà có, mà do rèn luyện bền bỉ hằng ngày, “ngọc càng mài càng sáng, vàng càng luyện càng trong”; đồng thời lời nói phải đi đôi với việc làm thực tế mới tạo được uy tín và sức lan tỏa.\n\nTrong bối cảnh xã hội hiện đại, khi mạng xã hội dễ khiến người trẻ chạy theo hào nhoáng bề nổi hoặc rơi vào tâm lý trì hoãn, tư tưởng này mang giá trị định hướng vô cùng thiết thực. Thực tế cho thấy nhiều sinh viên đặt mục tiêu học ngoại ngữ, nghiên cứu khoa học hay cải thiện kỹ năng chuyên môn nhưng lại dễ bỏ dở vì thiếu kỷ luật tự thân. Vận dụng bài học tâm đắc này vào bản thân, tôi rèn thói quen biến mọi kế hoạch học tập thành hành động cụ thể mỗi ngày: trung thực trong thi cử, hoàn thành đúng hạn công việc nhóm, chủ động học hỏi chuyên môn gắn với thực tiễn nghề nghiệp và sống trách nhiệm với cộng đồng. Đó là nền tảng bền vững để tôi trưởng thành cả về đức lẫn tài.",
      },
    },

    // =========================================================================
    // 3. CUỐI KỲ — MÃ ĐỀ 202 (Tổng hợp Đề 2 cuối kỳ SGU + đủ 3 bài đọc)
    // =========================================================================
    {
      id: "ck-202",
      origin: "real",
      originBadge: "Đề thật SGU",
      originNote:
        "Đề thi Cuối kỳ thật SGU năm 2022 (Mã đề 202 — giữ nguyên 6 câu P1 & Bài đọc 1–2 gốc, bổ sung Bài đọc 3 chuẩn giáo trình cho đủ cấu trúc 3 bài đọc).",
      code: "TTHCM 202",
      shortTitle: "Mã đề 202 (Đề 2 cuối kỳ SGU — 3 bài đọc)",
      examHeader: "ĐỀ THI KẾT THÚC HỌC PHẦN",
      semester: "Đề thi Cuối kỳ SGU — Đề số 02 (Mã đề 202)",
      type: "final",
      durationMinutes: 60,
      part1PointsEach: 0.5,
      part2PointPattern: [0.5, 0.5, 0.5],
      part3Points: 2.5,
      essayWordLimit: 250,
      description:
        "Nguyên bản 6 câu Phần 1 & Bài đọc 1–2 của Mã đề 202 SGU, bổ sung Bài đọc 3 về Đạo đức cách mạng để đủ cấu trúc chuẩn 15 câu TN + 1 tự luận.",
      part1: [
        {
          id: "ck202-p1-1",
          chapter: "Chương 1",
          question:
            "Khái niệm tư tưởng Hồ Chí Minh được Đảng ta chính thức sử dụng vào năm nào?",
          options: ["1945", "1986", "1969", "1991"],
          correct: 3,
          explanation:
            "Tại Đại hội đại biểu toàn quốc lần thứ VII (tháng 6/1991), Đảng ta chính thức sử dụng khái niệm tư tưởng Hồ Chí Minh làm nền tảng tư tưởng cùng với chủ nghĩa Mác – Lênin.",
        },
        {
          id: "ck202-p1-2",
          chapter: "Chương 2",
          question:
            "Bên cạnh giá trị truyền thống của dân tộc, chủ nghĩa Mác – Lênin, Hồ Chí Minh còn tiếp thu lý luận nào?",
          options: [
            "Văn hóa phương Đông",
            "Văn hóa nhân loại",
            "Văn hóa phương Tây",
            "Truyền thống quê hương, gia đình",
          ],
          correct: 1,
          explanation:
            "Ba cơ sở lý luận hình thành tư tưởng Hồ Chí Minh gồm: Giá trị truyền thống dân tộc, Tinh hoa văn hóa nhân loại (phương Đông & phương Tây) và Chủ nghĩa Mác – Lênin.",
        },
        {
          id: "ck202-p1-3",
          chapter: "Chương 3",
          question:
            "Theo Hồ Chí Minh, mối quan hệ giữa Cách mạng thuộc địa và Cách mạng vô sản chính quốc là:",
          options: ["Lệ thuộc", "Bình đẳng", "Chính phụ", "Chủ yếu – Thứ yếu"],
          correct: 1,
          explanation:
            "Cách mạng thuộc địa và cách mạng vô sản chính quốc có mối quan hệ bình đẳng, không lệ thuộc, tác động qua lại lẫn nhau như \"hai cánh của một con chim\".",
        },
        {
          id: "ck202-p1-4",
          chapter: "Chương 5",
          question:
            "Nhân tố nào quyết định sự đối đầu, xung đột hoặc hòa hoãn, đoàn kết, hợp tác trong hợp tác quốc tế?",
          options: [
            "Lợi ích dân tộc",
            "Tinh thần dân tộc",
            "Lợi ích giai cấp vô sản",
            "Lợi ích khu vực",
          ],
          correct: 0,
          explanation:
            "Trong quan hệ quốc tế, lợi ích quốc gia – dân tộc là nhân tố cốt lõi quyết định sự đối đầu hay hòa hoãn, hợp tác.",
        },
        {
          id: "ck202-p1-5",
          chapter: "Chương 5",
          question:
            "Theo Hồ Chí Minh, lực lượng khối đại đoàn kết dân tộc là:",
          options: [
            "Liên minh công – nông – trí thức",
            "Toàn dân tộc",
            "Giai cấp tư sản và trí thức",
            "Quần chúng lao động",
          ],
          correct: 1,
          explanation:
            "Chủ thể/lực lượng của khối đại đoàn kết dân tộc là toàn dân tộc; còn liên minh công – nông – trí thức giữ vai trò là nền tảng.",
        },
        {
          id: "ck202-p1-6",
          chapter: "Chương 6",
          question:
            "Theo Hồ Chí Minh, tính chất nền văn hóa Việt Nam là:",
          options: [
            "Nhân dân, khoa học, đại cương",
            "Tiên tiến, đậm đà, bản sắc",
            "Dân tộc, khoa học, đại chúng",
            "Nhân dân, khoa học, đại chúng",
          ],
          correct: 2,
          explanation:
            "Theo Hồ Chí Minh, nền văn hóa mới Việt Nam mang 3 tính chất: Dân tộc, khoa học và đại chúng.",
        },
      ],
      part2: [
        {
          id: "ck202-r1",
          chapter: "Chương 1 & 2",
          passage:
            "Tư tưởng Hồ Chí Minh là kết quả của sự vận dụng và phát triển sáng tạo chủ nghĩa Mác – Lênin vào điều kiện cụ thể của nước ta, kế thừa và phát triển các giá trị truyền thống tốt đẹp của dân tộc, tiếp thu tinh hoa văn hóa nhân loại. Trong đó, chủ nghĩa Mác – Lênin là cơ sở thế giới quan và phương pháp luận quyết định bản chất cách mạng, khoa học; còn các giá trị truyền thống tốt đẹp của dân tộc tạo nên nét đặc sắc riêng biệt. Trên nền tảng con đường cách mạng vô sản giải phóng dân tộc, Hồ Chí Minh đã chắt lọc những giá trị tư tưởng tiến bộ trong lịch sử nhân loại — từ tinh hoa văn hóa phương Đông thời phong kiến, tư tưởng dân chủ tự do của giai cấp tư sản cho đến lập trường triệt để của giai cấp công nhân — để phụng sự độc lập dân tộc và hạnh phúc của nhân dân.",
          questions: [
            {
              id: "ck202-r1-q1",
              level: "Nhận biết",
              question:
                "Tiền đề lý luận tạo nên nét đặc sắc của tư tưởng Hồ Chí Minh là:",
              options: [
                "Chủ nghĩa Mác – Lênin",
                "Truyền thống quê hương đất nước, gia đình",
                "Tinh hoa văn hóa nhân loại",
                "Các giá trị truyền thống dân tộc",
              ],
              correct: 3,
              explanation:
                "Các giá trị truyền thống tốt đẹp của dân tộc Việt Nam là tiền đề lý luận trực tiếp tạo nên nét đặc sắc, bản sắc riêng của tư tưởng Hồ Chí Minh.",
            },
            {
              id: "ck202-r1-q2",
              level: "Thông hiểu",
              question:
                "Hồ Chí Minh sáng tạo ra con đường Cách mạng Việt Nam trên nền tảng:",
              options: [
                "Con đường Cách mạng vô sản",
                "Con đường Cách mạng vô sản giải phóng dân tộc",
                "Con đường giải phóng dân tộc",
                "Con đường Cách mạng vô sản giải phóng giai cấp",
              ],
              correct: 0,
              explanation:
                "Phân biệt câu bẫy hay gặp ở SGU: hỏi \"trên nền tảng\" (xuất phát từ lý luận Mác – Lênin) chọn \"Con đường Cách mạng vô sản\"; còn hỏi \"con đường cách mạng do HCM sáng tạo ra là\" chọn \"Con đường cách mạng vô sản giải phóng dân tộc\".",
            },
            {
              id: "ck202-r1-q3",
              level: "Vận dụng",
              question:
                "Tư tưởng Hồ Chí Minh chứa đựng giá trị tư tưởng của giai cấp nào dưới đây?",
              options: [
                "Công nhân",
                "Công nhân, tư sản, phong kiến",
                "Tư sản",
                "Giai cấp phong kiến và giai cấp vô sản",
              ],
              correct: 1,
              explanation:
                "Đứng trên lập trường giai cấp công nhân, Hồ Chí Minh tiếp thu có chọn lọc những giá trị tiến bộ thời phong kiến và tư sản.",
            },
          ],
        },
        {
          id: "ck202-r2",
          chapter: "Chương 3",
          passage:
            "Hồ Chí Minh tiếp cận chủ nghĩa xã hội một cách mộc mạc, gần gũi với khát vọng thiết thân của nhân dân lao động. Người chỉ rõ: mục tiêu của chủ nghĩa xã hội là làm sao cho dân giàu, nước mạnh, nhân dân lao động thoát nạn bần cùng, mọi người đều có công ăn việc làm, được ấm no và mục tiêu cuối cùng là mang lại cuộc sống hạnh phúc cho nhân dân. Để hiện thực hóa mục tiêu đó, Hồ Chí Minh nhấn mạnh phải xây dựng chế độ chính trị dân chủ — nhân dân là chủ và làm chủ, quyền hành và lực lượng đều ở nơi dân. Chính chế độ chính trị dân chủ, phát huy quyền làm chủ thực sự của nhân dân giữ vai trò quyết định đối với toàn bộ quá trình xây dựng chủ nghĩa xã hội.",
          questions: [
            {
              id: "ck202-r2-q1",
              level: "Nhận biết",
              question:
                "Theo tư tưởng Hồ Chí Minh, mục tiêu chủ nghĩa xã hội là gì?",
              options: [
                "Làm nhân dân lao động thoát bần cùng",
                "Làm cho mọi người có việc làm",
                "Làm dân giàu nước mạnh",
                "Làm sao cho dân ấm no",
              ],
              correct: 2,
              explanation:
                "Mục tiêu tổng quát của chủ nghĩa xã hội là \"làm dân giàu, nước mạnh\".",
            },
            {
              id: "ck202-r2-q2",
              level: "Thông hiểu",
              question:
                "Theo Hồ Chí Minh, mục tiêu cuối cùng của chủ nghĩa xã hội là:",
              options: [
                "Mang lại độc lập tự do cho nhân dân",
                "Mang lại cuộc sống hạnh phúc cho nhân dân",
                "Mang lại dân chủ và tự do cho nhân dân",
                "Mang lại quyền bình đẳng cho mọi tầng lớp",
              ],
              correct: 1,
              explanation:
                "Mục tiêu cuối cùng của CNXH là mang lại cuộc sống ấm no, hạnh phúc cho nhân dân.",
            },
            {
              id: "ck202-r2-q3",
              level: "Vận dụng",
              question:
                "Nhân tố giữ vai trò quyết định đối với quá trình xây dựng chủ nghĩa xã hội là:",
              options: [
                "Chế độ chính trị, dân chủ",
                "Xóa bỏ áp bức, bóc lột",
                "Trình độ phát triển của nền kinh tế",
                "Xóa bỏ chế độ tư hữu về tư liệu sản xuất",
              ],
              correct: 0,
              explanation:
                "Chế độ chính trị dân chủ (nhân dân làm chủ dưới sự lãnh đạo của Đảng) là nhân tố quyết định định hướng và động lực xây dựng CNXH theo tư tưởng Hồ Chí Minh. (Lưu ý: trong bản PDF ôn tập sinh viên có nơi khoanh C theo góc nhìn cơ sở vật chất kinh tế, nên cần đối chiếu kỹ ngữ liệu bài đọc).",
            },
          ],
        },
        {
          id: "ck202-r3",
          chapter: "Chương 6",
          passage:
            "Hồ Chí Minh khẳng định đạo đức là gốc, là nền tảng tinh thần của người cách mạng: “Cũng như sông thì có nguồn mới có nước, không có nguồn thì sông cạn. Cây phải có gốc, không có gốc thì cây héo. Người cách mạng phải có đạo đức, không có đạo đức thì dù tài giỏi mấy cũng không lãnh đạo được nhân dân”. Để xây dựng nền đạo đức mới, Người đề ra ba nguyên tắc cơ bản: nói đi đôi với làm, phải nêu gương về đạo đức; xây đi đôi với chống; và phải tu dưỡng đạo đức suốt đời. Theo Người, đạo đức cách mạng không phải trên trời sa xuống, mà do đấu tranh, rèn luyện bền bỉ hằng ngày mà phát triển và củng cố, cũng như ngọc càng mài càng sáng, vàng càng luyện càng trong.",
          questions: [
            {
              id: "ck202-r3-q1",
              level: "Nhận biết",
              question:
                "Theo đoạn trích, Hồ Chí Minh coi đạo đức giữ vai trò như thế nào đối với người cách mạng?",
              options: [
                "Là điều kiện phụ trợ cho tài năng",
                "Là gốc, là nền tảng tinh thần của người cách mạng",
                "Là yếu tố chỉ cần thiết đối với cán bộ lãnh đạo",
                "Là sản phẩm tự nhiên có sẵn khi tham gia cách mạng",
              ],
              correct: 1,
              explanation:
                "Đạo đức là gốc, là nền tảng tinh thần của người cách mạng như nguồn của sông, gốc của cây.",
            },
            {
              id: "ck202-r3-q2",
              level: "Thông hiểu",
              question:
                "Trong ba nguyên tắc xây dựng đạo đức mới, nguyên tắc nào được Hồ Chí Minh coi là quan trọng bậc nhất?",
              options: [
                "Nói đi đôi với làm, phải nêu gương về đạo đức",
                "Xây đi đôi với chống",
                "Tu dưỡng đạo đức suốt đời",
                "Tự phê bình và phê bình nghiêm khắc",
              ],
              correct: 0,
              explanation:
                "\"Nói đi đôi với làm, phải nêu gương về đạo đức\" là nguyên tắc quan trọng bậc nhất trong xây dựng nền đạo đức mới.",
            },
            {
              id: "ck202-r3-q3",
              level: "Vận dụng",
              question:
                "Trong mối quan hệ giữa “đức” và “tài” của con người Việt Nam mới, Hồ Chí Minh quan niệm như thế nào?",
              options: [
                "Chỉ cần có đức, không cần chú trọng tài năng chuyên môn",
                "Tài năng quyết định tất cả, đạo đức có thể bồi dưỡng sau",
                "Đức là gốc nhưng phải thống nhất giữa đức và tài, hồng và chuyên",
                "Đức và tài tồn tại tách rời, không tác động qua lại lẫn nhau",
              ],
              correct: 2,
              explanation:
                "\"Có tài mà không có đức là người vô dụng, có đức mà không có tài thì làm việc gì cũng khó\" — phải kết hợp chặt chẽ đức và tài, trong đó đức là gốc.",
            },
          ],
        },
      ],
      part3: {
        chapter: "Chương 6",
        prompt:
          "Anh/Chị hãy trình bày ngắn gọn những ưu điểm và hạn chế của nguồn nhân lực Việt Nam hiện nay. Liên hệ thực tiễn nguồn nhân lực ở ngành nghề anh/chị đang học và đề xuất giải pháp khắc phục.",
        rubric: [
          {
            id: "r1",
            label:
              "Nêu ngắn gọn ưu điểm (cơ cấu dân số vàng, trẻ, cần cù, tiếp cận công nghệ nhanh) và hạn chế (phân bố chưa đều theo vùng/ngành, chảy máu chất xám, tỷ lệ đào tạo chuyên sâu và ngoại ngữ/kỹ năng mềm còn hạn chế).",
            points: 0.75,
          },
          {
            id: "r2",
            label:
              "Liên hệ sát thực tế ngành nghề đang học (chỉ rõ điểm mạnh/hạn chế cụ thể của nhân lực trong ngành trước yêu cầu chuyển đổi số).",
            points: 1.0,
          },
          {
            id: "r3",
            label:
              "Đề xuất giải pháp khả thi gắn với tư tưởng Hồ Chí Minh (“vì lợi ích trăm năm trồng người”, “học đi đôi với hành”), gọn gàng ~250 từ.",
            points: 0.75,
          },
        ],
        sampleAnswer:
          "Trong bối cảnh công nghiệp hóa, hiện đại hóa và hội nhập quốc tế, nguồn nhân lực Việt Nam có nhiều ưu điểm nổi bật như quy mô dồi dào trong cơ cấu “dân số vàng”, trẻ trung, cần cù, linh hoạt và tiếp cận nhanh với công nghệ số. Tuy nhiên, nguồn nhân lực nước ta vẫn còn những hạn chế đáng lưu ý: tỷ lệ lao động qua đào tạo chuyên sâu còn thấp, phân bố chưa đồng đều giữa đô thị và nông thôn, tình trạng “chảy máu chất xám” diễn biến đáng lo ngại, đồng thời kỹ năng ngoại ngữ, làm việc nhóm và tác phong công nghiệp còn yếu so với yêu cầu hội nhập.\n\nLiên hệ thực tiễn ngành học của tôi hiện nay, sinh viên Việt Nam có nền tảng tư duy tốt và chăm chỉ nhưng nhiều bạn còn hạn chế về tiếng Anh chuyên ngành, kinh nghiệm dự án thực tế và tính kỷ luật khi làm việc nhóm. Thấm nhuần tư tưởng Hồ Chí Minh “Vì lợi ích trăm năm thì phải trồng người” và phương châm “học đi đôi với hành”, để khắc phục những hạn chế này, nhà trường cần tăng cường đào tạo gắn với doanh nghiệp; còn mỗi sinh viên phải chủ động tự học suốt đời, trau dồi ngoại ngữ, rèn tác phong chuyên nghiệp và giữ vững đạo đức nghề nghiệp để trở thành nguồn nhân lực chất lượng cao.",
      },
    },

    // =========================================================================
    // 4. CUỐI KỲ — MÃ ĐỀ 304 (Chuyên sâu — Bẫy khái niệm hay nhầm 6 chương)
    // =========================================================================
    {
      id: "ck-304",
      origin: "simulated",
      originBadge: "Đề luyện mô phỏng",
      originNote:
        "Đề luyện tập mô phỏng cấu trúc Cuối kỳ SGU (không phải tờ đề in sẵn của trường) — tập trung các cặp khái niệm hay nhầm & bài đọc thật/giáo trình.",
      code: "TTHCM 304",
      shortTitle: "Mã đề 304 (Chuyên sâu — Bẫy khái niệm)",
      examHeader: "ĐỀ THI KẾT THÚC HỌC PHẦN",
      semester: "Đề luyện chuyên sâu — Bao phủ 6 chương",
      type: "final",
      durationMinutes: 60,
      part1PointsEach: 0.5,
      part2PointPattern: [0.5, 0.5, 0.5],
      part3Points: 2.5,
      essayWordLimit: 250,
      description:
        "Tập trung các cặp khái niệm hay nhầm trong đề cuối kỳ SGU: nền tảng vs chủ thể, bao trùm vs cốt lõi, phê bình việc làm vs con người, giáo dục con người.",
      part1: [
        {
          id: "ck304-p1-1",
          chapter: "Chương 1",
          question:
            "Đâu là hạt nhân cốt lõi xuyên suốt toàn bộ hệ thống tư tưởng Hồ Chí Minh?",
          options: [
            "Xây dựng nền văn hóa đậm đà bản sắc dân tộc",
            "Độc lập dân tộc gắn liền với chủ nghĩa xã hội",
            "Xây dựng nhà nước pháp quyền của dân, do dân, vì dân",
            "Đoàn kết quốc tế trên cơ sở có lý, có tình",
          ],
          correct: 1,
          explanation:
            "Độc lập dân tộc gắn liền với chủ nghĩa xã hội là hạt nhân cốt lõi, sợi chỉ đỏ xuyên suốt toàn bộ tư tưởng Hồ Chí Minh.",
        },
        {
          id: "ck304-p1-2",
          chapter: "Chương 2",
          question:
            "Trong các cơ sở hình thành tư tưởng Hồ Chí Minh, tiền đề lý luận nào giữ vai trò quyết định bản chất cách mạng và khoa học?",
          options: [
            "Giá trị truyền thống tốt đẹp của dân tộc Việt Nam",
            "Tinh hoa văn hóa phương Đông",
            "Chủ nghĩa Mác – Lênin",
            "Tinh hoa văn hóa phương Tây",
          ],
          correct: 2,
          explanation:
            "Chủ nghĩa Mác – Lênin là cơ sở thế giới quan, phương pháp luận, quyết định trực tiếp bản chất cách mạng và khoa học của tư tưởng Hồ Chí Minh.",
        },
        {
          id: "ck304-p1-3",
          chapter: "Chương 3",
          question:
            "Theo Hồ Chí Minh, động lực quan trọng và quyết định nhất trong xây dựng chủ nghĩa xã hội là:",
          options: [
            "Nguồn viện trợ từ các nước xã hội chủ nghĩa anh em",
            "Nội lực dân tộc, mà cốt lõi là sức mạnh của con người, của nhân dân lao động",
            "Hệ thống máy móc, trang thiết bị công nghiệp hiện đại",
            "Sự mở rộng giao thương với các nước tư bản phát triển",
          ],
          correct: 1,
          explanation:
            "Hồ Chí Minh xác định nội lực dân tộc — đặc biệt là con người, nhân dân lao động — là động lực quan trọng và quyết định nhất.",
        },
        {
          id: "ck304-p1-4",
          chapter: "Chương 4",
          question:
            "Khi thực hiện nguyên tắc “Tự phê bình và phê bình” trong Đảng, Hồ Chí Minh lưu ý phương châm nào?",
          options: [
            "Chỉ phê bình cán bộ cấp dưới, giữ uy tín cho lãnh đạo cấp trên",
            "Phê bình gay gắt con người để răn đe tuyệt đối",
            "Phê bình việc làm chứ không phê bình người, phải có tình đồng chí thương yêu lẫn nhau",
            "Chỉ tiến hành tự phê bình khi có sai phạm nghiêm trọng xảy ra",
          ],
          correct: 2,
          explanation:
            "Hồ Chí Minh căn dặn phê bình phải trung thực, kiên quyết, \"phê bình việc làm chứ không phê bình người\" và phải có tình đồng chí thương yêu lẫn nhau.",
        },
        {
          id: "ck304-p1-5",
          chapter: "Chương 5",
          question:
            "Trong khối đại đoàn kết toàn dân tộc, lực lượng nào giữ vai trò là “nền tảng”?",
          options: [
            "Toàn thể nhân dân Việt Nam trong và ngoài nước",
            "Liên minh công nhân – nông dân – trí thức",
            "Đội ngũ doanh nhân và giai cấp tư sản dân tộc",
            "Thanh niên, học sinh và sinh viên",
          ],
          correct: 1,
          explanation:
            "Phân biệt rõ: Chủ thể là TOÀN DÂN, còn NỀN TẢNG của khối đại đoàn kết toàn dân tộc là liên minh công – nông – trí thức.",
        },
        {
          id: "ck304-p1-6",
          chapter: "Chương 6",
          question:
            "Theo Hồ Chí Minh, biện pháp quan trọng nhất để xây dựng con người Việt Nam mới là:",
          options: [
            "Tăng cường kỷ luật hành chính",
            "Giáo dục",
            "Đẩy mạnh phát triển kinh tế thị trường",
            "Mở rộng giao lưu văn hóa quốc tế",
          ],
          correct: 1,
          explanation:
            "Hồ Chí Minh khẳng định giáo dục là biện pháp quan trọng bậc nhất để xây dựng con người mới (\"Hiền dữ phải đâu là tính sẵn, phần nhiều do giáo dục mà nên\").",
        },
      ],
      part2: [
        {
          id: "ck304-r1",
          chapter: "Chương 2",
          passage:
            "Hồ Chí Minh đã chú ý kế thừa, phát triển tinh thần đấu tranh anh dũng, bất khuất vì độc lập, tự do của Tổ quốc, nhằm bảo vệ chủ quyền quốc gia và sự toàn vẹn lãnh thổ của chủ nghĩa yêu nước Việt Nam. Ngoài ra, Hồ Chí Minh còn chú ý kế thừa, phát triển nhiều ý tưởng của các trường phái khác nhau trong các nhà tư tưởng phương Đông cổ đại như Đức Phật, Khổng Tử, Mặc Tử, Hàn Phi Tử, Quản Tử, v.v… Và, Hồ Chí Minh cũng chú ý tìm hiểu những trào lưu tư tưởng tiến bộ thời cận hiện đại ở Ấn Độ, Trung Quốc như chủ nghĩa Găngđi, chủ nghĩa Tam dân của Tôn Trung Sơn. Hồ Chí Minh đã phát triển sáng tạo các quan điểm về dân tộc, dân quyền, dân sinh trong cách mạng dân chủ tư sản ở Trung Quốc thành tư tưởng đấu tranh cho Độc lập – Tự do – Hạnh phúc của dân tộc Việt Nam theo con đường cách mạng vô sản.",
          questions: [
            {
              id: "ck304-r1-q1",
              level: "Nhận biết",
              question:
                "Nguồn gốc lý luận nào quyết định những nét đặc sắc và sáng tạo của Tư tưởng Hồ Chí Minh về cách mạng Việt Nam?",
              options: [
                "Chủ nghĩa Mác – Lênin",
                "Tinh hoa văn hóa của Ấn Độ",
                "Tinh hoa văn hóa của Trung Quốc",
                "Các giá trị truyền thống tốt đẹp của dân tộc",
              ],
              correct: 3,
              explanation:
                "Các giá trị truyền thống tốt đẹp của dân tộc Việt Nam tạo nên nét đặc sắc và bản sắc riêng trong tư tưởng Hồ Chí Minh.",
            },
            {
              id: "ck304-r1-q2",
              level: "Thông hiểu",
              question:
                "Hồ Chí Minh chịu ảnh hưởng sớm và sâu sắc nhất bởi tư tưởng nào của phương Đông?",
              options: [
                "Tư tưởng Nho giáo",
                "Tư tưởng Phật giáo",
                "Chủ nghĩa Tam dân",
                "Chủ nghĩa Găngđi",
              ],
              correct: 0,
              explanation:
                "Xuất thân từ gia đình nhà Nho yêu nước, Hồ Chí Minh chịu ảnh hưởng sớm và sâu sắc nhất bởi những giá trị tích cực của Nho giáo.",
            },
            {
              id: "ck304-r1-q3",
              level: "Vận dụng",
              question:
                "Nhà tư tưởng nào được Hồ Chí Minh tán đồng và ủng hộ nhất?",
              options: ["Tôn Trung Sơn", "Găngđi", "Khổng Tử", "Phật Thích Ca"],
              correct: 0,
              explanation:
                "Hồ Chí Minh đánh giá Chủ nghĩa Tam dân của Tôn Trung Sơn có nhiều điểm phù hợp với điều kiện thực tế nước ta và phát triển sáng tạo thành Độc lập – Tự do – Hạnh phúc.",
            },
          ],
        },
        {
          id: "ck304-r2",
          chapter: "Chương 6",
          passage:
            "Trong tư tưởng Hồ Chí Minh, văn hóa giữ vị trí đặc biệt quan trọng đối với sự phát triển bền vững của đất nước. Người khẳng định văn hóa không thể đứng ngoài mà phải ở trong kinh tế và chính trị; văn hóa phải phục vụ nhiệm vụ chính trị và thúc đẩy xây dựng, phát triển kinh tế. Đồng thời, văn hóa là mục tiêu và động lực của sự nghiệp cách mạng: là mục tiêu vì hướng tới giá trị chân – thiện – mỹ, nâng cao đời sống tinh thần và giải phóng con người; là động lực vì khơi dậy lòng yêu nước, ý chí tự cường, soi đường cho quốc dân đi, nâng cao dân trí và bồi dưỡng phẩm chất đạo đức cách mạng cho nhân dân.",
          questions: [
            {
              id: "ck304-r2-q1",
              level: "Nhận biết",
              question:
                "Theo Hồ Chí Minh, mối quan hệ giữa văn hóa với kinh tế và chính trị là:",
              options: [
                "Văn hóa đứng ngoài và hoàn toàn độc lập với kinh tế, chính trị",
                "Văn hóa không đứng ngoài mà ở trong kinh tế và chính trị",
                "Văn hóa chỉ phục vụ giải trí sau khi kinh tế đã phát triển xong",
                "Văn hóa chỉ gắn với lĩnh vực nghệ thuật và văn học",
              ],
              correct: 1,
              explanation:
                "Hồ Chí Minh nêu rõ: \"Văn hóa không thể đứng ngoài mà phải ở trong kinh tế và chính trị\".",
            },
            {
              id: "ck304-r2-q2",
              level: "Thông hiểu",
              question:
                "Câu nói nổi tiếng “Văn hóa soi đường cho quốc dân đi” của Hồ Chí Minh phản ánh vai trò nào của văn hóa?",
              options: [
                "Văn hóa là một mặt trận phụ trợ",
                "Văn hóa là động lực định hướng tinh thần, trí tuệ và hành động cho dân tộc",
                "Văn hóa thay thế hoàn toàn vai trò của kinh tế",
                "Văn hóa chỉ dành cho tầng lớp trí thức",
              ],
              correct: 1,
              explanation:
                "Tại Hội nghị Văn hóa toàn quốc (11/1946), Hồ Chí Minh khẳng định \"Văn hóa soi đường cho quốc dân đi\", nhấn mạnh vai trò động lực định hướng tinh thần của văn hóa.",
            },
            {
              id: "ck304-r2-q3",
              level: "Vận dụng",
              question:
                "Trong xây dựng chuẩn mực đạo đức mới, nội dung nào được Hồ Chí Minh xác định là “nội dung cốt lõi”, gắn bó mật thiết với hoạt động hằng ngày của mỗi người?",
              options: [
                "Trung với nước, hiếu với dân",
                "Cần, kiệm, liêm, chính, chí công vô tư",
                "Yêu thương con người, sống có tình có nghĩa",
                "Tinh thần quốc tế trong sáng",
              ],
              correct: 1,
              explanation:
                "\"Trung với nước, hiếu với dân\" là phẩm chất BAO TRÙM; còn \"Cần, kiệm, liêm, chính, chí công vô tư\" là nội dung CỐT LÕI gắn với công việc hằng ngày.",
            },
          ],
        },
        {
          id: "ck304-r3",
          chapter: "Chương 4",
          passage:
            "Hồ Chí Minh khẳng định Đảng Cộng sản Việt Nam là sản phẩm của sự kết hợp chủ nghĩa Mác – Lênin với phong trào công nhân và phong trào yêu nước. Đảng vừa là người lãnh đạo, vừa là người đầy tớ thật trung thành của nhân dân. Để giữ vững vai trò lãnh đạo, Đảng phải luôn tự đổi mới, tự chỉnh đốn; giữ gìn sự đoàn kết thống nhất trong Đảng như giữ gìn con ngươi của mắt mình; liên hệ mật thiết với nhân dân; và đặc biệt, mỗi cán bộ, đảng viên phải thật sự thấm nhuần đạo đức cách mạng, thật sự cần kiệm liêm chính, chí công vô tư, giữ gìn Đảng ta thật trong sạch, xứng đáng với niềm tin của nhân dân.",
          questions: [
            {
              id: "ck304-r3-q1",
              level: "Nhận biết",
              question:
                "Điểm sáng tạo nổi bật của Hồ Chí Minh về quy luật ra đời của Đảng Cộng sản Việt Nam so với các nước phương Tây là sự bổ sung yếu tố nào?",
              options: [
                "Chủ nghĩa Mác – Lênin",
                "Phong trào công nhân",
                "Phong trào yêu nước",
                "Phong trào nông dân tự phát",
              ],
              correct: 2,
              explanation:
                "Ở Việt Nam (nước thuộc địa), Hồ Chí Minh sáng tạo chỉ ra quy luật 3 yếu tố: Chủ nghĩa Mác – Lênin + phong trào công nhân + phong trào yêu nước.",
            },
            {
              id: "ck304-r3-q2",
              level: "Thông hiểu",
              question:
                "Luận điểm “Đảng là người đầy tớ thật trung thành của nhân dân” theo Hồ Chí Minh có nghĩa là:",
              options: [
                "Đảng chạy theo mọi yêu cầu tự phát của quần chúng",
                "Cán bộ, đảng viên phải tận tâm, tận lực phụng sự nhân dân, đặt lợi ích của nhân dân lên trên hết",
                "Đảng từ bỏ vai trò lãnh đạo và định hướng chính trị",
                "Nhân dân không cần tuân thủ pháp luật của Nhà nước",
              ],
              correct: 1,
              explanation:
                "\"Người đầy tớ thật trung thành\" thể hiện tinh thần tận tụy phục vụ, đặt lợi ích của nhân dân lên trên hết.",
            },
            {
              id: "ck304-r3-q3",
              level: "Vận dụng",
              question:
                "Tại sao Hồ Chí Minh căn dặn phải “giữ gìn sự đoàn kết nhất trí của Đảng như giữ gìn con ngươi của mắt mình”?",
              options: [
                "Vì đoàn kết trong Đảng là cơ sở, hạt nhân để xây dựng khối đại đoàn kết toàn dân tộc",
                "Vì đoàn kết trong Đảng đồng nghĩa với việc không được phê bình nhau",
                "Vì chỉ cần đoàn kết trong Đảng là đủ, không cần đoàn kết nhân dân",
                "Vì đó là quy định hành chính bắt buộc trong thời chiến",
              ],
              correct: 0,
              explanation:
                "Đoàn kết thống nhất trong Đảng là hạt nhân nòng cốt để tập hợp, củng cố khối đại đoàn kết toàn dân tộc.",
            },
          ],
        },
      ],
      part3: {
        chapter: "Chương 3",
        prompt:
          "Theo anh/chị, con đường “Độc lập dân tộc gắn liền với chủ nghĩa xã hội” ở Việt Nam hiện nay có còn đúng đắn không? Hãy nêu dẫn chứng thực tế và liên hệ trách nhiệm của sinh viên trong giai đoạn hiện nay.",
        rubric: [
          {
            id: "r1",
            label:
              "Khẳng định rõ chính kiến (hoàn toàn đúng đắn) và nêu cơ sở lý luận theo tư tưởng Hồ Chí Minh (độc lập dân tộc là tiền đề, CNXH bảo đảm vững chắc cho độc lập và hạnh phúc nhân dân).",
            points: 0.75,
          },
          {
            id: "r2",
            label:
              "Đưa ra dẫn chứng thực tế từ thành tựu Đổi mới của Việt Nam hiện nay (ổn định chính trị, tăng trưởng kinh tế, giảm nghèo, nâng cao vị thế đối ngoại, bảo vệ chủ quyền).",
            points: 1.0,
          },
          {
            id: "r3",
            label:
              "Liên hệ cụ thể trách nhiệm của sinh viên (học tập làm chủ công nghệ, giữ vững bản lĩnh chính trị, phản bác thông tin sai lệch) trong khoảng 250 từ.",
            points: 0.75,
          },
        ],
        sampleAnswer:
          "Theo tôi, con đường “Độc lập dân tộc gắn liền với chủ nghĩa xã hội” mà Chủ tịch Hồ Chí Minh và Đảng ta lựa chọn vẫn hoàn toàn đúng đắn và có giá trị thời đại sâu sắc đối với Việt Nam hiện nay. Về lý luận, Hồ Chí Minh chỉ rõ độc lập dân tộc là cơ sở, tiền đề để tiến lên chủ nghĩa xã hội; ngược lại, chủ nghĩa xã hội với mục tiêu “dân giàu, nước mạnh, dân chủ, công bằng, văn minh” chính là điều kiện bảo đảm vững chắc nhất cho nền độc lập thật sự và hạnh phúc lâu dài của nhân dân.\n\nThực tiễn gần 40 năm Đổi mới đã chứng minh tính đúng đắn ấy: từ một nước nghèo nàn, bị bao vây cấm vận, Việt Nam đã giữ vững ổn định chính trị và chủ quyền lãnh thổ, trở thành nền kinh tế năng động hàng đầu ASEAN, tỷ lệ hộ nghèo giảm mạnh, đời sống nhân dân không ngừng nâng cao và thiết lập quan hệ đối tác chiến lược toàn diện với nhiều cường quốc. Là sinh viên trong thời đại chuyển đổi số, tôi nhận thức rõ trách nhiệm của mình là không ngừng học tập, làm chủ tri thức và công nghệ để đóng góp phát triển đất nước; đồng thời giữ vững bản lĩnh chính trị, tỉnh táo trước thông tin xấu độc trên mạng xã hội và tích cực bảo vệ lợi ích, chủ quyền quốc gia.",
      },
    },

    // =========================================================================
    // 5. CUỐI KỲ — MÃ ĐỀ 305 (Tổng hợp thực chiến từ kho đề thật SGU #1)
    // =========================================================================
    {
      id: "ck-305",
      origin: "simulated",
      originBadge: "Đề luyện mô phỏng",
      originNote:
        "Đề luyện tập mô phỏng cấu trúc Cuối kỳ SGU — ghép từ câu hỏi thật SGU 2020–2024 (Thầy bói xem voi, Thời kỳ quá độ, Trường Dục Thanh, Biển đảo).",
      code: "TTHCM 305",
      shortTitle: "Mã đề 305 (Thực chiến SGU — Biển đảo & Quá độ)",
      examHeader: "ĐỀ THI KẾT THÚC HỌC PHẦN",
      semester: "Đề tổng hợp từ ngân hàng đề thật SGU — Số 05",
      type: "final",
      durationMinutes: 60,
      part1PointsEach: 0.5,
      part2PointPattern: [0.5, 0.5, 0.5],
      part3Points: 2.5,
      essayWordLimit: 250,
      description:
        "Trích lọc từ bộ đề thật SGU & ÔN TRẮC NGHIỆM (2): câu “Thầy bói xem voi”, bài đọc Thời kỳ quá độ (chống giáo điều/máy móc), Trường Dục Thanh và tự luận Biển đảo.",
      part1: [
        {
          id: "ck305-p1-1",
          chapter: "Chương 1",
          question:
            "Trong câu chuyện “Thầy bói xem voi”, các thầy bói đã vi phạm nguyên tắc phương pháp luận nào?",
          options: [
            "Sự thống nhất giữa tính đảng và tính khoa học",
            "Quan điểm lịch sử – cụ thể",
            "Quan điểm toàn diện và hệ thống",
            "Quan điểm kế thừa và phát triển",
          ],
          correct: 2,
          explanation:
            "Các thầy bói chỉ sờ một bộ phận rồi kết luận phiến diện về toàn thể con voi — vi phạm trực tiếp Quan điểm toàn diện và hệ thống trong nghiên cứu.",
        },
        {
          id: "ck305-p1-2",
          chapter: "Chương 2",
          question:
            "“Cương lĩnh chính trị đầu tiên của Đảng” (tháng 2/1930) do ai khởi thảo?",
          options: [
            "Phạm Văn Đồng",
            "Trần Phú",
            "Võ Nguyên Giáp",
            "Hồ Chí Minh",
          ],
          correct: 3,
          explanation:
            "Nguyễn Ái Quốc (Hồ Chí Minh) là người soạn thảo Chánh cương vắn tắt, Sách lược vắn tắt (Cương lĩnh chính trị đầu tiên 2/1930). Còn Trần Phú là tác giả Luận cương chính trị 10/1930.",
        },
        {
          id: "ck305-p1-3",
          chapter: "Chương 3",
          question:
            "Theo Hồ Chí Minh, đặc trưng nổi bật nhất về chính trị của chủ nghĩa xã hội là:",
          options: [
            "Đảng Cộng sản lãnh đạo",
            "Thực hiện một nền dân chủ triệt để",
            "Mọi người được hưởng các quyền tự do cá nhân tuyệt đối",
            "Nhà nước quản lý xã hội bằng mệnh lệnh hành chính",
          ],
          correct: 1,
          explanation:
            "Đặc trưng tổng quát về chính trị của CNXH theo Hồ Chí Minh là xã hội có chế độ dân chủ — thực hiện một nền dân chủ triệt để, nhân dân là chủ và làm chủ.",
        },
        {
          id: "ck305-p1-4",
          chapter: "Chương 4",
          question:
            "Đảng Cộng sản Việt Nam trở thành Đảng cầm quyền vào năm nào?",
          options: ["1945", "1930", "1954", "1975"],
          correct: 0,
          explanation:
            "Sau thắng lợi của Cách mạng Tháng Tám năm 1945 và sự ra đời của nước Việt Nam Dân chủ Cộng hòa, Đảng Cộng sản Việt Nam trở thành Đảng cầm quyền.",
        },
        {
          id: "ck305-p1-5",
          chapter: "Chương 5",
          question:
            "Điều kiện quan trọng hàng đầu để xây dựng khối đại đoàn kết toàn dân tộc theo tư tưởng Hồ Chí Minh là:",
          options: [
            "Lấy lợi ích chung làm điểm quy tụ, đồng thời tôn trọng các lợi ích khác biệt chính đáng",
            "Xóa bỏ hoàn toàn mọi sự khác biệt về tôn giáo, tín ngưỡng",
            "Chỉ tập hợp những người cùng giai cấp công nhân",
            "Ưu tiên tuyệt đối lợi ích địa phương lên trên lợi ích quốc gia",
          ],
          correct: 0,
          explanation:
            "Trong 4 điều kiện xây dựng đại đoàn kết toàn dân tộc, điều kiện thứ nhất và quan trọng hàng đầu là lấy lợi ích chung của dân tộc làm điểm quy tụ, đồng thời tôn trọng các lợi ích khác biệt chính đáng.",
        },
        {
          id: "ck305-p1-6",
          chapter: "Chương 6",
          question:
            "Quan điểm của Hồ Chí Minh về nền văn hóa mới Việt Nam được khái quát là nền văn hóa:",
          options: [
            "Toàn diện, giữ gìn cốt cách văn hóa dân tộc, bảo đảm tính khoa học, tiến bộ và nhân văn",
            "Thuần túy truyền thống, hạn chế giao lưu văn hóa bên ngoài",
            "Chỉ phục vụ tầng lớp trí thức và nghệ sĩ chuyên nghiệp",
            "Tách rời văn hóa khỏi nhiệm vụ kinh tế và chính trị",
          ],
          correct: 0,
          explanation:
            "Giáo trình trang 218 tổng kết: quan điểm Hồ Chí Minh về xây dựng nền văn hóa mới Việt Nam là một nền văn hóa toàn diện, giữ gìn cốt cách văn hóa dân tộc, bảo đảm tính khoa học, tiến bộ và nhân văn.",
        },
      ],
      part2: [
        {
          id: "ck305-r1",
          chapter: "Chương 3",
          passage:
            "Theo Hồ Chí Minh, thời kỳ quá độ lên chủ nghĩa xã hội ở Việt Nam là thời kỳ cải biến xã hội cũ thành xã hội mới – một xã hội chưa từng có trong lịch sử dân tộc ta. “Đặc điểm to nhất của ta trong thời kỳ quá độ là từ một nước nông nghiệp lạc hậu tiến thẳng lên chủ nghĩa xã hội không kinh qua giai đoạn phát triển tư bản chủ nghĩa”. Vì vậy, tiến lên chủ nghĩa xã hội không thể một sớm một chiều, không thể làm mau được mà phải làm dần dần; phải học tập kinh nghiệm của các nước anh em song không được áp đặt những kinh nghiệm ấy một cách máy móc mà phải vận dụng nó một cách sáng tạo vào điều kiện cụ thể của Việt Nam.",
          questions: [
            {
              id: "ck305-r1-q1",
              level: "Nhận biết",
              question:
                "Trong vận dụng kinh nghiệm thực tiễn thế giới vào xây dựng chủ nghĩa xã hội, Hồ Chí Minh đã yêu cầu phải chống khuynh hướng nào?",
              options: [
                "“Giáo điều” và “máy móc”",
                "“Giáo điều” và “xét lại”",
                "“Xét lại” và “đổi mới”",
                "“Máy móc” và “đổi mới”",
              ],
              correct: 0,
              explanation:
                "Hồ Chí Minh yêu cầu học tập kinh nghiệm các nước anh em nhưng phải vận dụng sáng tạo, kiên quyết chống bệnh \"giáo điều\" và sao chép \"máy móc\".",
            },
            {
              id: "ck305-r1-q2",
              level: "Thông hiểu",
              question:
                "Theo Hồ Chí Minh, nhiệm vụ của thời kỳ quá độ lên chủ nghĩa xã hội ở Việt Nam là gì?",
              options: [
                "Xây đi đôi với chống",
                "Xóa bỏ xã hội cũ",
                "Cải tạo xã hội cũ thành xã hội mới",
                "Tất cả ba đáp án kia đều sai",
              ],
              correct: 2,
              explanation:
                "Nhiệm vụ cốt lõi của thời kỳ quá độ là đấu tranh cải tạo, xóa bỏ tàn tích chế độ cũ và xây dựng các yếu tố mới — cải tạo xã hội cũ thành xã hội mới trên mọi lĩnh vực.",
            },
            {
              id: "ck305-r1-q3",
              level: "Vận dụng",
              question:
                "Đặc điểm to nhất khi Việt Nam quá độ lên chủ nghĩa xã hội theo tư tưởng Hồ Chí Minh là gì?",
              options: [
                "Từ một nước nông nghiệp lạc hậu tiến thẳng lên chủ nghĩa xã hội, không kinh qua giai đoạn phát triển tư bản chủ nghĩa",
                "Từ một nước thuộc địa, nửa phong kiến, trình độ pháp luật còn kém",
                "Từ một nước lạc hậu, yếu kém về mọi mặt",
                "Từ một nước thuộc địa, nửa phong kiến, nông nghiệp lạc hậu",
              ],
              correct: 0,
              explanation:
                "Đoạn trích dẫn nguyên văn luận điểm kinh điển của Hồ Chí Minh: từ một nước nông nghiệp lạc hậu tiến thẳng lên CNXH không kinh qua giai đoạn phát triển TBCN.",
            },
          ],
        },
        {
          id: "ck305-r2",
          chapter: "Chương 2",
          passage:
            "Tiếp thu truyền thống tốt đẹp của quê hương, gia đình, được theo học các vị túc nho và tiếp xúc với nhiều loại sách, báo tiến bộ ở các trường, lớp tại Vinh, tại kinh đô Huế, hiểu rõ tình cảnh nước nhà bị giặc ngoại xâm đô hộ, Hồ Chí Minh sớm có tư tưởng yêu nước và thể hiện rõ trong hành động. Hồ Chí Minh đã tham gia phong trào chống thuế ở Trung Kỳ (năm 1908). Là Thầy giáo ở Trường Dục Thanh, Phan Thiết, khi dạy học cũng như trong sinh hoạt, Hồ Chí Minh thường dành hết tâm huyết truyền thụ cho học sinh lòng yêu nước và những suy nghĩ về vận mệnh nước nhà.",
          questions: [
            {
              id: "ck305-r2-q1",
              level: "Nhận biết",
              question:
                "Truyền thống quý báu nhất của dân tộc Việt Nam được Hồ Chí Minh kế thừa và phát triển là:",
              options: [
                "Lòng nhân ái",
                "Tinh thần hiếu học",
                "Cần cù lao động",
                "Chủ nghĩa yêu nước",
              ],
              correct: 3,
              explanation:
                "Chủ nghĩa yêu nước là giá trị xuyên suốt, truyền thống quý báu nhất của dân tộc Việt Nam được Hồ Chí Minh kế thừa và phát triển lên tầm cao mới.",
            },
            {
              id: "ck305-r2-q2",
              level: "Thông hiểu",
              question:
                "Tư tưởng yêu nước và chí hướng cứu nước của Hồ Chí Minh được hình thành từ đâu?",
              options: [
                "Gia đình, quê hương, đất nước",
                "Tình cảnh xã hội thuộc địa",
                "Giá trị đoàn kết, yêu nước, nhân nghĩa",
                "Truyền thống yêu nước, thương dân",
              ],
              correct: 0,
              explanation:
                "Trong thời kỳ trước năm 1911, Hồ Chí Minh tiếp thu truyền thống tốt đẹp từ gia đình, quê hương và bối cảnh đất nước để hình thành tư tưởng yêu nước và chí hướng cứu nước.",
            },
            {
              id: "ck305-r2-q3",
              level: "Vận dụng",
              question:
                "Đặc điểm nổi bật tuổi trẻ của Hồ Chí Minh (trước 1911) là:",
              options: [
                "Sớm nhận thức sâu sắc về chủ nghĩa Mác – Lênin",
                "Có học thức uyên thâm, học rộng biết nhiều",
                "Trung với nước, hiếu với dân",
                "Suy ngẫm sâu sắc về Tổ quốc và thời cuộc",
              ],
              correct: 3,
              explanation:
                "Trước năm 1911, Hồ Chí Minh chưa tiếp xúc với chủ nghĩa Mác – Lênin; nét đặc trưng nổi bật tuổi trẻ của Người là sớm suy ngẫm sâu sắc về Tổ quốc và thời cuộc để đi tìm con đường cứu nước mới.",
            },
          ],
        },
        {
          id: "ck305-r3",
          chapter: "Chương 1",
          passage:
            "Hồ Chí Minh nhìn sự vật và hiện tượng trong một tổng thể vận động với những cái chung và cả những cái riêng, trong sự vận động cụ thể của điều kiện hoàn cảnh nhất định nào đó và xem xét chúng trong xu thế chung. Vì coi tính bao quát là một nguyên tắc tư duy và hành động, Hồ Chí Minh luôn xem xét cách mạng Việt Nam trong quan hệ tổng thể với cách mạng thế giới. Trong nghiên cứu tư tưởng Hồ Chí Minh trên bình diện tổng thể hay từng bộ phận, phải luôn luôn quán triệt mối liên hệ qua lại của các yếu tố, các nội dung khác nhau trong hệ thống tư tưởng đó và phải lấy hạt nhân cốt lõi là tư tưởng độc lập, tự do, dân chủ và chủ nghĩa xã hội.",
          questions: [
            {
              id: "ck305-r3-q1",
              level: "Nhận biết",
              question:
                "Đoạn trích trên đề cập đến nguyên tắc phương pháp luận nào trong nghiên cứu môn học Tư tưởng Hồ Chí Minh?",
              options: [
                "Thống nhất tính đảng và tính khoa học",
                "Quan điểm toàn diện và hệ thống",
                "Thống nhất giữa lý luận và thực tiễn",
                "Quan điểm lịch sử – cụ thể",
              ],
              correct: 1,
              explanation:
                "Đoạn trích trang 24 giáo trình trình bày nguyên tắc Quan điểm toàn diện và hệ thống (nhìn sự vật trong tổng thể vận động và mối liên hệ qua lại).",
            },
            {
              id: "ck305-r3-q2",
              level: "Thông hiểu",
              question:
                "Yếu tố nào được Hồ Chí Minh xác định là nguyên tắc tư duy và hành động để xem xét cách mạng Việt Nam trong quan hệ tổng thể với cách mạng thế giới?",
              options: [
                "Tư duy và hành động",
                "Tính bao quát",
                "Tính kế thừa",
                "Tính giai cấp",
              ],
              correct: 1,
              explanation:
                "Đoạn trích chỉ rõ: vì coi \"tính bao quát\" là nguyên tắc tư duy và hành động nên Hồ Chí Minh luôn xem xét cách mạng Việt Nam trong quan hệ tổng thể với cách mạng thế giới.",
            },
            {
              id: "ck305-r3-q3",
              level: "Vận dụng",
              question:
                "Phương pháp luận này yêu cầu khi nghiên cứu tư tưởng Hồ Chí Minh trên bình diện tổng thể hay từng bộ phận phải:",
              options: [
                "Giải quyết biện chứng các mối quan hệ trong suốt tiến trình cách mạng, lấy hạt nhân cốt lõi là độc lập dân tộc gắn liền với CNXH",
                "Chỉ tách riêng từng câu nói của Hồ Chí Minh để phân tích độc lập",
                "Chỉ tập trung nghiên cứu giai đoạn trước năm 1945",
                "Coi mọi nội dung đều ngang nhau, không cần xác định hạt nhân cốt lõi",
              ],
              correct: 0,
              explanation:
                "Quan điểm toàn diện và hệ thống đòi hỏi nắm vững mối liên hệ biện chứng giữa các bộ phận và bám sát hạt nhân cốt lõi là độc lập dân tộc gắn liền với chủ nghĩa xã hội.",
            },
          ],
        },
      ],
      part3: {
        chapter: "Chương 3",
        prompt:
          "Anh/Chị hãy liên hệ trách nhiệm bản thân (với tư cách sinh viên) trong việc giữ gìn chủ quyền biển đảo quốc gia hiện nay.",
        rubric: [
          {
            id: "r1",
            label:
              "Khẳng định cơ sở lý luận theo tư tưởng Hồ Chí Minh (độc lập dân tộc gắn liền với thống nhất và toàn vẹn lãnh thổ; biển đảo là bộ phận lãnh thổ thiêng liêng không thể tách rời).",
            points: 0.75,
          },
          {
            id: "r2",
            label:
              "Nêu bối cảnh thực tế trên Biển Đông và dẫn chứng cụ thể (như đấu tranh pháp lý, phản bác “đường lưỡi bò” phi pháp trên phim ảnh/mạng xã hội, tuyên truyền về Hoàng Sa, Trường Sa).",
            points: 1.0,
          },
          {
            id: "r3",
            label:
              "Liên hệ hành động thiết thực của sinh viên hiện nay (học tập nâng cao nhận thức, truyền thông tích cực trên không gian mạng, tham gia hoạt động Đoàn – Hội, bảo vệ môi trường biển), viết gọn trong ~250 từ.",
            points: 0.75,
          },
        ],
        sampleAnswer:
          "Trong tư tưởng Hồ Chí Minh, độc lập dân tộc luôn gắn liền với thống nhất và toàn vẹn lãnh thổ; biển đảo là một bộ phận máu thịt thiêng liêng không thể tách rời của Tổ quốc Việt Nam. Trước tình hình Biển Đông vẫn còn nhiều diễn biến phức tạp, đặc biệt là các hành động xâm phạm chủ quyền và những nội dung gài cắm “đường lưỡi bò” phi pháp trên không gian mạng hay sản phẩm văn hóa nước ngoài, mỗi sinh viên — lực lượng trí thức trẻ của đất nước — mang trên mình trách nhiệm thiết thực trong công cuộc bảo vệ chủ quyền biển đảo.\n\nVới bản thân mình, trước hết tôi chủ động tìm hiểu kiến thức chính thống về lịch sử, cơ sở pháp lý quốc tế (như Công ước UNCLOS 1982) khẳng định chủ quyền của Việt Nam đối với hai quần đảo Hoàng Sa và Trường Sa qua sách báo và tài liệu chính thống. Thứ hai, trên không gian mạng, tôi luôn tỉnh táo kiểm chứng thông tin, kiên quyết phản bác các luận điệu xuyên tạc, không chia sẻ hay ủng hộ các sản phẩm chứa bản đồ sai lệch chủ quyền, đồng thời lan tỏa hình ảnh đẹp về biển đảo quê hương. Cuối cùng, tôi tích cực tham gia các hoạt động Đoàn – Hội hướng về biển đảo và nỗ lực học tập, rèn luyện chuyên môn thật tốt để góp phần xây dựng đất nước giàu mạnh — nền tảng vững chắc nhất để bảo vệ chủ quyền Tổ quốc.",
      },
    },

    // =========================================================================
    // 6. CUỐI KỲ — MÃ ĐỀ 306 (Tổng hợp thực chiến từ kho đề thật SGU #2)
    // =========================================================================
    {
      id: "ck-306",
      origin: "simulated",
      originBadge: "Đề luyện mô phỏng",
      originNote:
        "Đề luyện tập mô phỏng cấu trúc Cuối kỳ SGU — ghép từ câu hỏi thật SGU (lý luận gắn thực tiễn, Ưu điểm CN Mác, Cần Vương 1858, CNH–HĐH) & bài đọc giáo trình.",
      code: "TTHCM 306",
      shortTitle: "Mã đề 306 (Thực chiến SGU — CNH–HĐH & Văn hóa)",
      examHeader: "ĐỀ THI KẾT THÚC HỌC PHẦN",
      semester: "Đề tổng hợp từ ngân hàng đề thật SGU — Số 06",
      type: "final",
      durationMinutes: 60,
      part1PointsEach: 0.5,
      part2PointPattern: [0.5, 0.5, 0.5],
      part3Points: 2.5,
      essayWordLimit: 250,
      description:
        "Tích hợp các câu hỏi thật xuất hiện nhiều trong đề giấy SGU: tránh “lý luận suông”, ưu điểm lớn nhất CN Mác, tập trung dân chủ, Cần Vương 1858 và tự luận CNH–HĐH.",
      part1: [
        {
          id: "ck306-p1-1",
          chapter: "Chương 1",
          question:
            "Cơ sở phương pháp luận nào sau đây nếu thực hiện tốt sẽ không mắc khuyết điểm “chủ quan”, “mù quáng”, “lý luận suông” khi nghiên cứu học tập môn học tư tưởng Hồ Chí Minh?",
          options: [
            "Quan điểm thực tiễn và nguyên tắc lý luận gắn với thực tiễn",
            "Bảo đảm sự thống nhất nguyên tắc tính đảng và tính khoa học",
            "Quan điểm toàn diện và hệ thống",
            "Quan điểm lịch sử – cụ thể",
          ],
          correct: 0,
          explanation:
            "Hồ Chí Minh nhấn mạnh \"thực tiễn không có lý luận hướng dẫn thì thành thực tiễn mù quáng, lý luận mà không liên hệ với thực tiễn là lý luận suông\" — thể hiện nguyên tắc thống nhất lý luận và thực tiễn.",
        },
        {
          id: "ck306-p1-2",
          chapter: "Chương 2",
          question:
            "Theo Hồ Chí Minh, ưu điểm lớn nhất của Chủ nghĩa Mác là gì?",
          options: [
            "Phương pháp làm việc biện chứng",
            "Chủ nghĩa nhân đạo triệt để",
            "Tinh thần tu dưỡng đạo đức cá nhân",
            "Lòng nhân ái cao cả",
          ],
          correct: 0,
          explanation:
            "Khi so sánh ưu điểm các học thuyết, Hồ Chí Minh khái quát: ưu điểm của Khổng Tử là tu dưỡng đạo đức cá nhân; của Tôn Trung Sơn là chính sách phù hợp nước ta; của Chủ nghĩa Mác là phương pháp làm việc biện chứng.",
        },
        {
          id: "ck306-p1-3",
          chapter: "Chương 3",
          question:
            "Theo Hồ Chí Minh, cách mạng giải phóng dân tộc muốn giành thắng lợi phải:",
          options: [
            "Dựa vào sự giúp đỡ của các nước có nền kinh tế phát triển",
            "Dựa vào thắng lợi của cách mạng vô sản ở chính quốc",
            "Tiến hành một cách chủ động và sáng tạo",
            "Dựa vào thắng lợi của cách mạng vô sản ở các nước thuộc địa khác",
          ],
          correct: 2,
          explanation:
            "Quan điểm đặc biệt độc đáo, sáng tạo của Hồ Chí Minh là cách mạng giải phóng dân tộc cần chủ động, sáng tạo và có khả năng giành thắng lợi trước cách mạng vô sản ở chính quốc.",
        },
        {
          id: "ck306-p1-4",
          chapter: "Chương 4",
          question:
            "Theo tư tưởng Hồ Chí Minh, trong nguyên tắc tập trung dân chủ, mối quan hệ giữa tập trung và dân chủ là:",
          options: [
            "Tập trung là dân chủ, dân chủ là tập trung",
            "Tập trung trên nền tảng dân chủ, dân chủ phải đi tới tập trung",
            "Dân chủ trên nền tảng tập trung, tập trung dưới sự chỉ đạo của dân chủ",
            "Tập trung và dân chủ vận hành tách rời nhau",
          ],
          correct: 1,
          explanation:
            "Nguyên tắc tập trung dân chủ đòi hỏi: tập trung trên nền tảng dân chủ, và dân chủ phải đi tới tập trung (dân chủ dưới sự chỉ đạo của tập trung).",
        },
        {
          id: "ck306-p1-5",
          chapter: "Chương 5",
          question:
            "Trong hai cuộc kháng chiến chống Pháp và chống Mỹ, mặt trận khu vực nào đã phối hợp chặt chẽ và góp phần to lớn vào thắng lợi của cách mạng Việt Nam?",
          options: [
            "Mặt trận đoàn kết Việt Nam – Lào – Campuchia",
            "Mặt trận Liên Việt",
            "Mặt trận Tổ quốc Việt Nam",
            "Mặt trận Dân chủ Đông Dương",
          ],
          correct: 0,
          explanation:
            "Mặt trận đoàn kết ba nước Đông Dương (Việt Nam – Lào – Campuchia) đã liên minh chiến đấu chặt chẽ, góp phần to lớn vào thắng lợi chung của cả ba dân tộc.",
        },
        {
          id: "ck306-p1-6",
          chapter: "Chương 6",
          question:
            "Năm 1987, tổ chức UNESCO đã ra Nghị quyết vinh danh Hồ Chí Minh với danh hiệu nào?",
          options: [
            "Anh hùng giải phóng dân tộc và Nhà văn hóa kiệt xuất của Việt Nam",
            "Anh hùng giải phóng dân tộc và Danh nhân văn hóa thế giới",
            "Chiến sĩ cộng sản lỗi lạc và Nhà thơ lớn của nhân loại",
            "Anh hùng lực lượng vũ trang và Nhà tư tưởng kiệt xuất",
          ],
          correct: 0,
          explanation:
            "Nghị quyết 24C/18.6.5 của Đại hội đồng UNESCO năm 1987 ghi nhận Chủ tịch Hồ Chí Minh là \"Anh hùng giải phóng dân tộc và Nhà văn hóa kiệt xuất của Việt Nam\".",
        },
      ],
      part2: [
        {
          id: "ck306-r1",
          chapter: "Chương 1",
          passage:
            "“Tư tưởng Hồ Chí Minh là một hệ thống quan điểm toàn diện và sâu sắc về những vấn đề cơ bản của cách mạng Việt Nam, kết quả của sự vận dụng và phát triển sáng tạo chủ nghĩa Mác – Lênin vào điều kiện cụ thể của nước ta, kế thừa và phát triển các giá trị truyền thống tốt đẹp của dân tộc, tiếp thu tinh hoa văn hóa nhân loại; là tài sản tinh thần vô cùng to lớn và quý giá của Đảng và dân tộc ta, mãi mãi soi đường cho sự nghiệp cách mạng của nhân dân ta giành thắng lợi”.",
          questions: [
            {
              id: "ck306-r1-q1",
              level: "Nhận biết",
              question: "Đoạn văn trên đề cập đến nội dung gì?",
              options: [
                "Nội dung tư tưởng Hồ Chí Minh",
                "Khái niệm tư tưởng Hồ Chí Minh",
                "Giá trị tư tưởng Hồ Chí Minh",
                "Bản chất tư tưởng Hồ Chí Minh",
              ],
              correct: 1,
              explanation:
                "Đây là nguyên văn định nghĩa (khái niệm) Tư tưởng Hồ Chí Minh được Đảng ta thông qua tại Đại hội đại biểu toàn quốc lần thứ XI (năm 2011).",
            },
            {
              id: "ck306-r1-q2",
              level: "Thông hiểu",
              question:
                "Những vấn đề cơ bản của cách mạng Việt Nam trong định nghĩa trên bao gồm những vấn đề nào?",
              options: [
                "Con đường cách mạng",
                "Lực lượng cách mạng",
                "Phương pháp cách mạng",
                "Cả ba đáp án kia đều đúng",
              ],
              correct: 3,
              explanation:
                "Hệ thống quan điểm toàn diện về những vấn đề cơ bản của cách mạng Việt Nam bao gồm mục tiêu, con đường, lực lượng, phương pháp cách mạng và xây dựng đất nước.",
            },
            {
              id: "ck306-r1-q3",
              level: "Vận dụng",
              question:
                "Tư tưởng Hồ Chí Minh hình thành trên những tiền đề lý luận nào?",
              options: [
                "Chủ nghĩa Mác – Lênin",
                "Các giá trị truyền thống tốt đẹp của dân tộc",
                "Tinh hoa văn hóa nhân loại",
                "Cả ba đáp án kia đều đúng",
              ],
              correct: 3,
              explanation:
                "Cả ba nguồn gốc (chủ nghĩa Mác – Lênin, truyền thống tốt đẹp của dân tộc và tinh hoa văn hóa nhân loại) hợp thành cơ sở lý luận của tư tưởng Hồ Chí Minh.",
            },
          ],
        },
        {
          id: "ck306-r2",
          chapter: "Chương 2",
          passage:
            "Từ 1858 đến cuối thế kỉ XIX, các phong trào đấu tranh yêu nước chống Pháp xâm lược liên tục nổ ra. Ở miền Nam, có các cuộc khởi nghĩa của Trương Định, Nguyễn Trung Trực. Ở miền Trung, có các cuộc khởi nghĩa của Trần Tấn, Đặng Như Mai, của Phan Đình Phùng. Ở miền Bắc, có các cuộc khởi nghĩa của Nguyễn Thiện Thuật, Phạm Bành và Đinh Công Tráng, Nguyễn Quang Bích, Hoàng Hoa Thám, v.v… Các cuộc khởi nghĩa, trong đó có những cuộc dưới ngọn cờ “Cần Vương” tức giúp vua cứu nước, tuy đều rất anh dũng, nhưng cuối cùng đều thất bại. Điều đó chứng tỏ nhân dân ta rất yêu nước, song giai cấp phong kiến và hệ tư tưởng của nó đã suy tàn, bất lực trước nhiệm vụ bảo vệ độc lập dân tộc. Sau khi hoàn thành căn bản việc bình định Việt Nam về mặt quân sự, thực dân Pháp bắt tay vào khai thác thuộc địa Việt Nam mạnh mẽ và từng bước biến nước ta từ một nước phong kiến thành nước thuộc địa và phong kiến dẫn tới có sự biến đổi về cơ cấu giai cấp, tầng lớp trong xã hội.",
          questions: [
            {
              id: "ck306-r2-q1",
              level: "Nhận biết",
              question:
                "Hãy cho biết câu nói “Bao giờ Tây nhổ hết cỏ nước Nam mới hết người Nam đánh Tây” là của ai?",
              options: [
                "Trương Định",
                "Nguyễn Thiện Thuật",
                "Hoàng Hoa Thám",
                "Nguyễn Trung Trực",
              ],
              correct: 3,
              explanation:
                "Đây là câu nói bất hủ khẳng định khí phách kiên cường của Anh hùng dân tộc Nguyễn Trung Trực trước khi bị thực dân Pháp hành hình năm 1868.",
            },
            {
              id: "ck306-r2-q2",
              level: "Thông hiểu",
              question:
                "Mâu thuẫn chủ yếu nhất ở nước ta dưới thời kỳ Pháp thuộc là:",
              options: [
                "Giai cấp nông dân với thực dân Pháp",
                "Toàn thể nhân dân Việt Nam với thực dân Pháp và tay sai",
                "Giai cấp nông dân với địa chủ, phong kiến",
                "Giai cấp công nhân với tư sản",
              ],
              correct: 1,
              explanation:
                "Dưới ách thống trị của thực dân Pháp, mâu thuẫn dân tộc — giữa toàn thể nhân dân Việt Nam với thực dân Pháp xâm lược và tay sai — nổi lên là mâu thuẫn cơ bản, chủ yếu nhất.",
            },
            {
              id: "ck306-r2-q3",
              level: "Vận dụng",
              question:
                "Vấn đề cốt lõi của cách mạng Việt Nam cuối thế kỷ XIX đầu thế kỷ XX là gì?",
              options: [
                "Phải đi theo một con đường mới",
                "Phải có một giai cấp đủ mạnh để đứng ra lãnh đạo",
                "Phải học tập các cuộc cách mạng đã thành công trên thế giới",
                "Cần có một lãnh tụ vĩ đại",
              ],
              correct: 0,
              explanation:
                "Sự thất bại của cả khuynh hướng phong kiến lẫn dân chủ tư sản cho thấy khủng hoảng cốt lõi là đường lối cứu nước — cách mạng Việt Nam tất yếu phải tìm ra một con đường mới.",
            },
          ],
        },
        {
          id: "ck306-r3",
          chapter: "Chương 4",
          passage:
            "Xây dựng Nhà nước trong sạch, vững mạnh theo tư tưởng Hồ Chí Minh đòi hỏi phải kiểm soát chặt chẽ quyền lực nhà nước và kiên quyết phòng, chống tiêu cực trong bộ máy nhà nước. Hồ Chí Minh đặc biệt lên án ba căn bệnh nguy hiểm mà Người gọi là “giặc nội xâm”, “giặc ở trong lòng” — đó là tham ô, lãng phí và quan liêu. Người chỉ rõ: quan liêu là mảnh đất màu mỡ dung dưỡng cho tham ô và lãng phí phát sinh; tham ô là hành động ăn cắp của công làm của tư, còn lãng phí tuy không lấy của công đút túi nhưng nhiều khi còn gây thiệt hại lớn hơn cả tham ô. Bên cạnh xử lý nghiêm minh theo pháp luật, Hồ Chí Minh nhấn mạnh phải xây dựng Nhà nước pháp quyền nhân nghĩa, tôn trọng và bảo đảm quyền con người, lấy đức trị kết hợp với pháp trị.",
          questions: [
            {
              id: "ck306-r3-q1",
              level: "Nhận biết",
              question:
                "Ba căn bệnh nào được Hồ Chí Minh gọi là “giặc nội xâm”, “giặc ở trong lòng”?",
              options: [
                "Đặc quyền, đặc lợi và chia rẽ bè phái",
                "Tham ô, lãng phí và quan liêu",
                "Chủ quan, bảo thủ và giáo điều",
                "Bệnh thành tích, hình thức và cục bộ",
              ],
              correct: 1,
              explanation:
                "Hồ Chí Minh chỉ đích danh tham ô, lãng phí và quan liêu là ba thứ \"giặc nội xâm\", phá hoại từ bên trong.",
            },
            {
              id: "ck306-r3-q2",
              level: "Thông hiểu",
              question:
                "Theo đoạn trích, mối quan hệ giữa quan liêu với tham ô, lãng phí là gì?",
              options: [
                "Quan liêu là hệ quả của việc xử lý quá nghiêm minh",
                "Quan liêu là mảnh đất dung dưỡng cho tham ô và lãng phí phát sinh",
                "Tham ô và lãng phí hoàn toàn không liên quan đến bệnh quan liêu",
                "Lãng phí chỉ là lỗi nhỏ, không gây thiệt hại bằng quan liêu",
              ],
              correct: 1,
              explanation:
                "Quan liêu — xa rời thực tế, thiếu kiểm tra giám sát — tạo kẽ hở dung dưỡng tham ô và lãng phí phát sinh.",
            },
            {
              id: "ck306-r3-q3",
              level: "Vận dụng",
              question:
                "Đặc điểm đặc sắc nhất trong tư tưởng Hồ Chí Minh về Nhà nước pháp quyền là:",
              options: [
                "Chỉ dùng đạo đức để giáo dục, không cần chế tài pháp luật",
                "Nhà nước pháp quyền nhân nghĩa: pháp luật nghiêm minh nhưng mang tính nhân văn, khuyến thiện, vì con người",
                "Áp dụng hình phạt hà khắc tuyệt đối với mọi sai phạm",
                "Tách rời quyền lập pháp và phủ nhận vai trò lãnh đạo của Đảng",
              ],
              correct: 1,
              explanation:
                "Pháp quyền nhân nghĩa là điểm đặc sắc nhất trong tư tưởng Hồ Chí Minh về Nhà nước pháp quyền — thượng tôn pháp luật gắn liền với tính nhân văn, khuyến thiện và quyền con người.",
            },
          ],
        },
      ],
      part3: {
        chapter: "Chương 3",
        prompt:
          "Anh/Chị hãy phân tích những thuận lợi và khó khăn của Việt Nam trong quá trình công nghiệp hóa, hiện đại hóa (thời kỳ quá độ lên chủ nghĩa xã hội) hiện nay.",
        rubric: [
          {
            id: "r1",
            label:
              "Nêu ngắn gọn tính chất và đặc điểm thời kỳ quá độ lên CNXH ở Việt Nam theo Hồ Chí Minh (từ nước nông nghiệp lạc hậu tiến thẳng lên CNXH, lâu dài, khó khăn, gian khổ).",
            points: 0.75,
          },
          {
            id: "r2",
            label:
              "Phân tích cân bằng thuận lợi (ổn định chính trị, hội nhập sâu rộng, cách mạng công nghiệp 4.0, dân số vàng) và khó khăn nổi bật hiện nay (hạ tầng chưa đồng bộ, nhân lực chất lượng cao thiếu hụt, biến đổi khí hậu, cạnh tranh toàn cầu).",
            points: 1.0,
          },
          {
            id: "r3",
            label:
              "Đề xuất định hướng/liên hệ trách nhiệm của thế hệ trẻ trong CNH–HĐH hiện nay, viết gọn gàng trong khoảng 250 từ.",
            points: 0.75,
          },
        ],
        sampleAnswer:
          "Theo tư tưởng Hồ Chí Minh, quá độ lên chủ nghĩa xã hội từ một nước nông nghiệp lạc hậu là quá trình cải biến sâu sắc, lâu dài và nhiều thử thách. Trong công cuộc công nghiệp hóa, hiện đại hóa (CNH – HĐH) hiện nay, Việt Nam đang đứng trước nhiều thuận lợi quan trọng: nền chính trị – xã hội ổn định; hội nhập kinh tế quốc tế sâu rộng với nhiều hiệp định thương mại tự do thế hệ mới; cuộc Cách mạng công nghiệp lần thứ tư mở ra cơ hội đi tắt đón đầu về chuyển đổi số và trí tuệ nhân tạo; cùng nguồn lao động trẻ dồi dào.\n\nTuy nhiên, nước ta cũng đối mặt với không ít khó khăn, thách thức: xuất phát điểm kinh tế và kết cấu hạ tầng còn chưa đồng bộ giữa các vùng miền; năng suất lao động và tỷ lệ nhân lực chất lượng cao còn khoảng cách so với khu vực; nguy cơ tụt hậu công nghệ, biến đổi khí hậu và sức ép cạnh tranh gay gắt từ thị trường toàn cầu; bên cạnh đó là tình trạng tham nhũng, lãng phí gây thất thoát nguồn lực. Để vượt qua thách thức, đất nước cần gắn CNH – HĐH với chuyển đổi số, đổi mới sáng tạo và cải cách thể chế. Là sinh viên, tôi cần chủ động học tập, làm chủ công nghệ mới, rèn tác phong công nghiệp và giữ gìn đạo đức nghề nghiệp để đóng góp thiết thực vào sự nghiệp phát triển bền vững của Tổ quốc.",
      },
    },

    // =========================================================================
    // 7. CUỐI KỲ — MÃ ĐỀ 307 (Tổng hợp thực chiến từ kho đề thật SGU #3)
    // =========================================================================
    {
      id: "ck-307",
      origin: "simulated",
      originBadge: "Đề luyện mô phỏng",
      originNote:
        "Đề luyện tập mô phỏng cấu trúc Cuối kỳ SGU — ghép từ câu hỏi thật SGU (Đảng cầm quyền 1945–1969, Ưu điểm Nho giáo, Tuyên ngôn Độc lập) & dàn ý ôn tập.",
      code: "TTHCM 307",
      shortTitle: "Mã đề 307 (Thực chiến SGU — Đảng, Nho giáo & Nhân tố chủ quan)",
      examHeader: "ĐỀ THI KẾT THÚC HỌC PHẦN",
      semester: "Đề tổng hợp từ ngân hàng đề thật SGU — Số 07",
      type: "final",
      durationMinutes: 60,
      part1PointsEach: 0.5,
      part2PointPattern: [0.5, 0.5, 0.5],
      part3Points: 2.5,
      essayWordLimit: 250,
      description:
        "Phủ 6 chương với các câu thật hay ra: Đối tượng nghiên cứu, Đảng cầm quyền 1945–1969, Nội lực đoàn kết quốc tế, Ưu điểm Nho giáo và Tự luận Phẩm chất cá nhân HCM.",
      part1: [
        {
          id: "ck307-p1-1",
          chapter: "Chương 1",
          question:
            "Đối tượng nghiên cứu môn học tư tưởng Hồ Chí Minh là gì?",
          options: [
            "Tiểu sử Hồ Chí Minh",
            "Tác phẩm Hồ Chí Minh",
            "Hệ thống các quan điểm lý luận của Hồ Chí Minh",
            "Cuộc đời, sự nghiệp Hồ Chí Minh",
          ],
          correct: 2,
          explanation:
            "Đối tượng nghiên cứu cốt lõi của môn học là toàn bộ hệ thống các quan điểm lý luận toàn diện, sâu sắc của Hồ Chí Minh về cách mạng Việt Nam và quá trình hiện thực hóa trong thực tiễn.",
        },
        {
          id: "ck307-p1-2",
          chapter: "Chương 2",
          question:
            "Tư tưởng yêu nước và chí hướng cứu nước của Hồ Chí Minh được hình thành trong thời kỳ nào?",
          options: [
            "Từ 1920 đến 1930",
            "Từ 1930 đến 1941",
            "Trước năm 1911",
            "Từ 1941 đến 1969",
          ],
          correct: 2,
          explanation:
            "Thời kỳ thứ nhất (Trước ngày 5/6/1911) là giai đoạn hình thành tư tưởng yêu nước và chí hướng tìm đường cứu nước mới.",
        },
        {
          id: "ck307-p1-3",
          chapter: "Chương 3",
          question:
            "Theo tư tưởng Hồ Chí Minh, mục tiêu về chính trị trong xây dựng chủ nghĩa xã hội ở Việt Nam là:",
          options: [
            "Xây dựng chế độ dân chủ, thể hiện quyền là chủ và làm chủ của nhân dân",
            "Tăng cường vai trò lãnh đạo của Đảng mang bản chất giai cấp công nhân",
            "Đảm bảo tính nghiêm minh của pháp luật trong quản lý đời sống xã hội",
            "Thường xuyên xây dựng, chỉnh đốn Đảng Cộng sản Việt Nam trong sạch, vững mạnh",
          ],
          correct: 0,
          explanation:
            "Mục tiêu về chế độ chính trị trong xây dựng CNXH là phải xây dựng được chế độ dân chủ — nhân dân là chủ và nhân dân làm chủ.",
        },
        {
          id: "ck307-p1-4",
          chapter: "Chương 4",
          question:
            "Tư tưởng Hồ Chí Minh về Đảng cầm quyền phát triển hoàn thiện trong thời gian nào?",
          options: [
            "Trước năm 1911",
            "Từ 1945 đến 1969",
            "Từ 1920 đến 1930",
            "Từ 1911 đến 1920",
          ],
          correct: 1,
          explanation:
            "Từ sau Cách mạng Tháng Tám 1945 đến 1969, khi Đảng chính thức trở thành Đảng cầm quyền, tư tưởng Hồ Chí Minh về xây dựng Đảng cầm quyền trong sạch, vững mạnh được phát triển hoàn thiện.",
        },
        {
          id: "ck307-p1-5",
          chapter: "Chương 5",
          question:
            "Theo Hồ Chí Minh, điều kiện tiên quyết để việc thực hiện đoàn kết quốc tế đạt hiệu quả thực chất là:",
          options: [
            "Đất nước phải có nội lực mạnh, tự lực cánh sinh",
            "Chờ đợi sự giúp đỡ toàn diện từ các cường quốc",
            "Nhượng bộ một phần chủ quyền để đổi lấy viện trợ",
            "Chỉ đoàn kết khi đất nước xảy ra chiến tranh",
          ],
          correct: 0,
          explanation:
            "Người chỉ rõ: \"Muốn người ta giúp cho, thì trước mình phải tự giúp lấy mình đã\" — nội lực mạnh là điều kiện tiên quyết để đoàn kết quốc tế hiệu quả.",
        },
        {
          id: "ck307-p1-6",
          chapter: "Chương 6",
          question:
            "Theo Hồ Chí Minh, chuẩn mực đạo đức nào là nội dung cốt lõi, gắn liền với hoạt động hằng ngày của mỗi con người?",
          options: [
            "Trung với nước, hiếu với dân",
            "Cần, kiệm, liêm, chính, chí công vô tư",
            "Yêu thương con người, sống có tình có nghĩa",
            "Tinh thần quốc tế trong sáng",
          ],
          correct: 1,
          explanation:
            "\"Cần, kiệm, liêm, chính, chí công vô tư\" là nội dung cốt lõi của đạo đức cách mạng, gắn chặt với công việc hằng ngày của mỗi người.",
        },
      ],
      part2: [
        {
          id: "ck307-r1",
          chapter: "Chương 2",
          passage:
            "Hồ Chí Minh đã chú ý kế thừa, phát triển tinh thần đấu tranh anh dũng, bất khuất vì độc lập, tự do của Tổ quốc, nhằm bảo vệ chủ quyền quốc gia và sự toàn vẹn lãnh thổ của chủ nghĩa yêu nước Việt Nam. Ngoài ra, Hồ Chí Minh còn chú ý kế thừa, phát triển nhiều ý tưởng của các trường phái khác nhau trong các nhà tư tưởng phương Đông cổ đại như Đức Phật, Khổng Tử, Mặc Tử, Hàn Phi Tử, Quản Tử, v.v… Và, Hồ Chí Minh cũng chú ý tìm hiểu những trào lưu tư tưởng tiến bộ thời cận hiện đại ở Ấn Độ, Trung Quốc như chủ nghĩa Găngđi, chủ nghĩa Tam dân của Tôn Trung Sơn. Hồ Chí Minh đã phát triển sáng tạo các quan điểm về dân tộc, dân quyền, dân sinh trong cách mạng dân chủ tư sản ở Trung Quốc thành tư tưởng đấu tranh cho Độc lập – Tự do – Hạnh phúc của dân tộc Việt Nam theo con đường cách mạng vô sản.",
          questions: [
            {
              id: "ck307-r1-q1",
              level: "Nhận biết",
              question:
                "Theo Hồ Chí Minh, ưu điểm lớn nhất của Nho giáo là:",
              options: [
                "Chính sách phù hợp với thực tiễn Việt Nam",
                "Sự tu dưỡng, rèn luyện đạo đức con người",
                "Tinh thần bình đẳng, chống phân biệt đẳng cấp",
                "Yêu thương con người",
              ],
              correct: 1,
              explanation:
                "Hồ Chí Minh từng nhận xét ngắn gọn: \"Học thuyết của Khổng Tử có ưu điểm của nó là sự tu dưỡng đạo đức cá nhân\" (phân biệt với Tôn Trung Sơn có chính sách thích hợp với điều kiện nước ta).",
            },
            {
              id: "ck307-r1-q2",
              level: "Thông hiểu",
              question:
                "Hồ Chí Minh chịu ảnh hưởng sớm và sâu sắc nhất bởi tư tưởng nào của phương Đông?",
              options: [
                "Tư tưởng Nho giáo",
                "Tư tưởng Phật giáo",
                "Chủ nghĩa Tam dân",
                "Chủ nghĩa Găngđi",
              ],
              correct: 0,
              explanation:
                "Sinh trưởng trong gia đình nhà Nho yêu nước, Hồ Chí Minh tiếp thu sớm và sâu sắc nhất các giá trị tích cực của Nho giáo.",
            },
            {
              id: "ck307-r1-q3",
              level: "Vận dụng",
              question:
                "Nhà tư tưởng nào được Hồ Chí Minh tán đồng và ủng hộ nhất?",
              options: ["Tôn Trung Sơn", "Găngđi", "Khổng Tử", "Phật Thích Ca"],
              correct: 0,
              explanation:
                "Hồ Chí Minh tán đồng mạnh mẽ Chủ nghĩa Tam dân (Dân tộc, Dân quyền, Dân sinh) của Tôn Trung Sơn và cải biến sáng tạo cho cách mạng Việt Nam.",
            },
          ],
        },
        {
          id: "ck307-r2",
          chapter: "Chương 2",
          passage:
            "Hồ Chí Minh đã tìm thấy và xác định rõ phương hướng đấu tranh giải phóng dân tộc Việt Nam theo con đường cách mạng vô sản qua nghiên cứu “Sơ thảo lần thứ nhất những luận cương về vấn đề dân tộc và vấn đề thuộc địa” của Lênin, và nhiều tài liệu liên quan đến Quốc tế Cộng sản vào tháng 7-1920. Cùng với việc tích cực tham gia các hoạt động thực tế trong Đảng Xã hội Pháp, Người hiểu biết sâu sắc hơn về chủ nghĩa Lênin, Quốc tế Cộng sản, về cách mạng vô sản, về phong trào giải phóng dân tộc trên thế giới. Với những nhận thức cách mạng mới, Hồ Chí Minh cùng những người phái tả trong Đảng Xã hội Pháp tại Đại hội Tua (từ ngày 25 đến ngày 30-12-1920), bỏ phiếu tán thành Quốc tế Cộng sản, tham gia sáng lập Đảng Cộng sản Pháp, trở thành người cộng sản Việt Nam đầu tiên. Đây là bước ngoặt quan trọng trong cuộc đời Hồ Chí Minh, bước ngoặt chủ nghĩa yêu nước kết hợp chặt chẽ với lập trường cách mạng vô sản.",
          questions: [
            {
              id: "ck307-r2-q1",
              level: "Nhận biết",
              question:
                "Hồ Chí Minh đã xác định “phương hướng đấu tranh giải phóng dân tộc Việt Nam theo con đường cách mạng vô sản” trong thời kỳ nào?",
              options: [
                "Trước năm 1911",
                "Từ năm 1930 đến năm 1941",
                "Từ năm 1921 đến năm 1930",
                "Từ năm 1911 đến năm 1920",
              ],
              correct: 3,
              explanation:
                "Giai đoạn 1911–1920 kết thúc bằng sự kiện 7/1920 (đọc Luận cương Lênin) và 12/1920 (Đại hội Tua), xác định rõ con đường cứu nước theo cách mạng vô sản.",
            },
            {
              id: "ck307-r2-q2",
              level: "Thông hiểu",
              question:
                "Trước tháng 12/1920, Nguyễn Ái Quốc là thành viên của tổ chức nào?",
              options: [
                "Quốc tế Cộng sản",
                "Không tham gia tổ chức nào",
                "Đảng Cộng sản Pháp",
                "Đảng Xã hội Pháp",
              ],
              correct: 3,
              explanation:
                "Trước Đại hội Tua (12/1920), Nguyễn Ái Quốc là thành viên tích cực của Đảng Xã hội Pháp.",
            },
            {
              id: "ck307-r2-q3",
              level: "Vận dụng",
              question:
                "Với việc biểu quyết tán thành Quốc tế Cộng sản cho thấy:",
              options: [
                "Nguyễn Ái Quốc, từ một người yêu nước trở thành một người cộng sản",
                "Nguyễn Ái Quốc quyết tâm lên án tội ác của chủ nghĩa thực dân",
                "Nguyễn Ái Quốc mới bắt đầu ra đi tìm đường cứu nước",
                "Tư tưởng Hồ Chí Minh về xây dựng CNXH đã hoàn thiện đầy đủ",
              ],
              correct: 0,
              explanation:
                "Sự kiện Đại hội Tua (12/1920) đánh dấu bước chuyển biến về chất: Nguyễn Ái Quốc từ một người yêu nước trở thành người cộng sản Việt Nam đầu tiên.",
            },
          ],
        },
        {
          id: "ck307-r3",
          chapter: "Chương 3",
          passage:
            "Trong tư tưởng Hồ Chí Minh, độc lập, tự do là quyền thiêng liêng, bất khả xâm phạm của tất cả các dân tộc. Trong Tuyên ngôn Độc lập năm 1945, Người khẳng định chân lý: “Tất cả các dân tộc trên thế giới đều sinh ra bình đẳng, dân tộc nào cũng có quyền sống, quyền sung sướng và quyền tự do”. Đặc biệt, theo Hồ Chí Minh, độc lập dân tộc phải gắn liền với tự do, cơm no, áo ấm và hạnh phúc của nhân dân; đồng thời phải là nền độc lập thật sự, hoàn toàn và triệt để trên mọi lĩnh vực, gắn liền với thống nhất và toàn vẹn lãnh thổ. Khi đế quốc Mỹ leo thang chiến tranh năm 1966, Người đã nêu lên chân lý bất hủ của thời đại: “Không có gì quý hơn độc lập, tự do”.",
          questions: [
            {
              id: "ck307-r3-q1",
              level: "Nhận biết",
              question:
                "Câu nói “Tất cả các dân tộc trên thế giới đều sinh ra bình đẳng, dân tộc nào cũng có quyền sống, quyền sung sướng và quyền tự do” được trích từ tác phẩm nào?",
              options: [
                "Bản án chế độ thực dân Pháp",
                "Chánh cương vắn tắt, Sách lược vắn tắt",
                "Tuyên ngôn Độc lập",
                "Đường cách mệnh",
              ],
              correct: 2,
              explanation:
                "Đây là luận điểm bất hủ Hồ Chí Minh tuyên bố trong bản Tuyên ngôn Độc lập ngày 2/9/1945 tại Quảng trường Ba Đình.",
            },
            {
              id: "ck307-r3-q2",
              level: "Thông hiểu",
              question:
                "Câu nói nổi tiếng “Không có gì quý hơn độc lập, tự do” được Hồ Chí Minh nêu ra vào năm nào?",
              options: ["Năm 1945", "Năm 1954", "Năm 1966", "Năm 1969"],
              correct: 2,
              explanation:
                "Chủ tịch Hồ Chí Minh nêu chân lý này trong Lời kêu gọi chống Mỹ, cứu nước ngày 17/7/1966.",
            },
            {
              id: "ck307-r3-q3",
              level: "Vận dụng",
              question:
                "Giá trị lý luận nổi bật khi Hồ Chí Minh trích dẫn Tuyên ngôn Độc lập Mỹ (1776) và Tuyên ngôn Nhân quyền Pháp (1791) trong Tuyên ngôn Độc lập 1945 là:",
              options: [
                "Sao chép nguyên mẫu mô hình nhà nước tư sản phương Tây",
                "Nâng quyền con người thành quyền bình đẳng, tự do của tất cả các dân tộc trên thế giới",
                "Phủ nhận toàn bộ giá trị tiến bộ của văn hóa phương Tây",
                "Khẳng định Việt Nam đi theo con đường dân chủ tư sản",
              ],
              correct: 1,
              explanation:
                "Từ quyền tự do, bình đẳng của cá nhân trong tuyên ngôn phương Tây, Hồ Chí Minh đã suy rộng thành quyền thiêng liêng của tất cả các dân tộc bị áp bức.",
            },
          ],
        },
      ],
      part3: {
        chapter: "Chương 2",
        prompt:
          "Theo anh/chị, phẩm chất cá nhân nào giữ vai trò quyết định đối với sự thành công của Hồ Chí Minh trong hành trình tìm đường cứu nước? Giải thích và liên hệ bài học cho bản thân.",
        rubric: [
          {
            id: "r1",
            label:
              "Xác định đúng phẩm chất quyết định nhất theo giáo trình: Tư duy độc lập, tự chủ, sáng tạo, giàu tính phê phán và cách mạng (kết hợp cùng lòng yêu nước nồng nàn và ý chí nghị lực phi thường).",
            points: 0.75,
          },
          {
            id: "r2",
            label:
              "Chứng minh bằng dẫn chứng lịch sử cụ thể (khâm phục nhưng không đi theo lối cũ của Phan Bội Châu hay Phan Châu Trinh; quyết định sang phương Tây “vào hang hổ” tìm đường mới; vận dụng sáng tạo chủ nghĩa Mác – Lênin).",
            points: 1.0,
          },
          {
            id: "r3",
            label:
              "Liên hệ bài học thiết thực cho sinh viên hiện nay (tư duy phản biện, không rập khuôn máy móc, dám đổi mới sáng tạo), viết cô đọng ~250 từ.",
            points: 0.75,
          },
        ],
        sampleAnswer:
          "Trong các nhân tố chủ quan hình thành tư tưởng Hồ Chí Minh, theo tôi, phẩm chất cá nhân giữ vai trò quyết định nhất đối với thành công của Người trên hành trình tìm đường cứu nước chính là bản lĩnh tư duy độc lập, tự chủ, sáng tạo và giàu tính phê phán cách mạng — được nuôi dưỡng trên nền tảng lòng yêu nước nồng nàn.\n\nLịch sử đã chứng minh rõ phẩm chất ấy: đầu thế kỷ XX, dù rất khâm phục tinh thần yêu nước của các bậc tiền bối, Nguyễn Tất Thành vẫn đủ sáng suốt nhận ra hạn chế của những con đường cũ — cho rằng dựa vào Nhật của Phan Bội Châu chẳng khác gì “đuổi hổ cửa trước, rước beo cửa sau”, còn con đường cải lương của Phan Châu Trinh chẳng khác gì “xin giặc rủ lòng thương”. Từ đó, Người không đi sang phương Đông mà chọn hướng đi táo bạo sang phương Tây — ngay tại nước Pháp — để tìm hiểu bản chất đằng sau khẩu hiệu “Tự do – Bình đẳng – Bác ái” và tìm ra ánh sáng của chủ nghĩa Mác – Lênin. Bài học lớn nhất đối với bản thân tôi là phải rèn luyện tư duy độc lập, phản biện khoa học trong học tập và công việc, không sao chép máy móc, dám đặt câu hỏi và chủ động sáng tạo để thích ứng hiệu quả với kỷ nguyên công nghệ mới.",
      },
    },

    // =========================================================================
    // 7B. CUỐI KỲ — MÃ ĐỀ 308 (Tổng hợp thực chiến SGU #4 — Slide Tự luận Ch.4)
    // =========================================================================
    {
      id: "ck-308",
      origin: "simulated",
      originBadge: "Đề luyện mô phỏng",
      originNote:
        "Đề luyện tập mô phỏng cấu trúc Cuối kỳ SGU — kết hợp câu hỏi ôn trắc nghiệm SGU, bài đọc thật & câu tự luận slide giảng viên SGU Chương 4.",
      code: "TTHCM 308",
      shortTitle: "Mã đề 308 (Thực chiến SGU — Đảng, Nhà nước & Đa đảng)",
      examHeader: "ĐỀ THI KẾT THÚC HỌC PHẦN",
      semester: "Đề tổng hợp từ ngân hàng đề thật & slide SGU — Số 08",
      type: "final",
      durationMinutes: 60,
      part1PointsEach: 0.5,
      part2PointPattern: [0.5, 0.5, 0.5],
      part3Points: 2.5,
      essayWordLimit: 250,
      description:
        "Phủ 6 chương từ kho ôn trắc nghiệm SGU kết hợp câu Tự luận trọng tâm Chương 4 trên slide giảng viên: Quan điểm về vai trò lãnh đạo duy nhất của ĐCSVN.",
      part1: [
        {
          id: "ck308-p1-1",
          chapter: "Chương 1",
          question:
            "Đối với sinh viên, một trong những ý nghĩa thiết thực nhất của việc học tập môn Tư tưởng Hồ Chí Minh là:",
          options: [
            "Góp phần nâng cao năng lực tư duy lý luận, trau dồi tình cảm cách mạng và bồi dưỡng lòng yêu nước",
            "Chỉ nhằm ghi nhớ các mốc niên đại lịch sử thế giới",
            "Thay thế hoàn toàn việc học các môn chuyên ngành kỹ thuật",
            "Chỉ phục vụ cho sinh viên khối ngành khoa học xã hội",
          ],
          correct: 0,
          explanation:
            "Ý nghĩa học tập môn TTHCM gồm: nâng cao năng lực tư duy lý luận; giáo dục đạo đức cách mạng, trau dồi tình cảm cách mạng, bồi dưỡng lòng yêu nước; và xây dựng phương pháp, phong cách công tác.",
        },
        {
          id: "ck308-p1-2",
          chapter: "Chương 2",
          question:
            "Nguyễn Ái Quốc đọc “Sơ thảo lần thứ nhất những luận cương về vấn đề dân tộc và vấn đề thuộc địa” của V.I. Lênin vào thời gian nào và ở đâu?",
          options: [
            "Tháng 7/1920 tại Pháp",
            "Tháng 12/1920 tại Liên Xô",
            "Tháng 6/1919 tại Mỹ",
            "Tháng 2/1930 tại Hương Cảng",
          ],
          correct: 0,
          explanation:
            "Tháng 7/1920 tại Paris (Pháp), Nguyễn Ái Quốc đọc Luận cương của Lênin đăng trên báo Nhân Đạo và xác định con đường cứu nước theo cách mạng vô sản.",
        },
        {
          id: "ck308-p1-3",
          chapter: "Chương 3",
          question:
            "Bạo lực cách mạng theo tư tưởng Hồ Chí Minh được tạo nên bởi sự kết hợp của hai hình thức đấu tranh nào?",
          options: [
            "Đấu tranh ngoại giao và đấu tranh kinh tế",
            "Đấu tranh chính trị và đấu tranh vũ trang",
            "Đấu tranh nghị trường và bãi công tự phát",
            "Đấu tranh tư tưởng và đấu tranh văn hóa",
          ],
          correct: 1,
          explanation:
            "Bạo lực cách mạng là bạo lực của quần chúng nhân dân, kết hợp chặt chẽ hai hình thức: đấu tranh chính trị và đấu tranh vũ trang.",
        },
        {
          id: "ck308-p1-4",
          chapter: "Chương 4",
          question:
            "Hồ Chí Minh ví Đảng Cộng sản Việt Nam “như người cầm lái” cho con thuyền cách mạng nhằm khẳng định điều gì?",
          options: [
            "Tính tất yếu và vai trò lãnh đạo của Đảng Cộng sản Việt Nam",
            "Cơ cấu tổ chức hành chính của Nhà nước",
            "Phương pháp kiểm tra tài chính của Đảng",
            "Mối quan hệ đối ngoại với các đảng anh em",
          ],
          correct: 0,
          explanation:
            "Hình ảnh \"người cầm lái\" trong Đường cách mệnh (1927) khẳng định tính tất yếu và vai trò lãnh đạo quyết định của Đảng Cộng sản Việt Nam.",
        },
        {
          id: "ck308-p1-5",
          chapter: "Chương 5",
          question:
            "Theo Hồ Chí Minh, Mặt trận dân tộc thống nhất phải hoạt động theo nguyên tắc nào sau đây?",
          options: [
            "Nguyên tắc mệnh lệnh hành chính từ trên xuống",
            "Nguyên tắc hiệp thương dân chủ",
            "Nguyên tắc bỏ phiếu kín tuyệt đối không thảo luận",
            "Nguyên tắc luân phiên lãnh đạo giữa các tôn giáo",
          ],
          correct: 1,
          explanation:
            "Mặt trận dân tộc thống nhất hoạt động theo nguyên tắc hiệp thương dân chủ — bàn bạc công khai, dân chủ, bình đẳng để đi đến nhất trí.",
        },
        {
          id: "ck308-p1-6",
          chapter: "Chương 6",
          question:
            "Quan điểm “Văn hóa là một mặt trận” của Hồ Chí Minh có ý nghĩa nào sau đây?",
          options: [
            "Đấu tranh trên lĩnh vực văn hóa – tư tưởng cũng gay go, quyết liệt như trên mặt trận quân sự; văn nghệ sĩ là chiến sĩ trên mặt trận ấy",
            "Văn hóa chỉ tồn tại trong thời kỳ có chiến tranh",
            "Chỉ quân đội mới có quyền sáng tác văn học nghệ thuật",
            "Văn hóa đứng tách biệt với đời sống nhân dân lao động",
          ],
          correct: 0,
          explanation:
            "\"Văn hóa nghệ thuật cũng là một mặt trận. Anh chị em là chiến sĩ trên mặt trận ấy\" — nhấn mạnh tính chiến đấu xây dựng cái đẹp và đấu tranh chống cái xấu, lạc hậu.",
        },
      ],
      part2: [
        {
          id: "ck308-r1",
          chapter: "Chương 4",
          passage:
            "Hồ Chí Minh đặc biệt coi trọng công tác cán bộ, vì Người cho rằng: “Cán bộ là những người đem chính sách của Đảng, của Chính phủ giải thích cho dân chúng hiểu rõ và thi hành. Đồng thời đem tình hình của dân chúng báo cáo cho Đảng, cho Chính phủ hiểu rõ, để đặt chính sách cho đúng”; cán bộ là gốc của mọi công việc, “muôn việc thành công hoặc thất bại, đều do cán bộ tốt hoặc kém”. Trong công tác cán bộ, Hồ Chí Minh yêu cầu: phải hiểu và đánh giá đúng cán bộ; phải chú trọng huấn luyện cán bộ, huấn luyện một cách thiết thực, có hiệu quả; phải đề bạt đúng cán bộ; phải sắp xếp, sử dụng cán bộ cho đúng; phải kết hợp cán bộ cấp trên phái đến và cán bộ địa phương; phải chống bệnh địa phương cục bộ; phải kết hợp cán bộ trẻ với cán bộ cũ; phải phòng và chống các tiêu cực trong công tác cán bộ; phải thường xuyên kiểm tra, giúp đỡ cán bộ.",
          questions: [
            {
              id: "ck308-r1-q1",
              level: "Nhận biết",
              question:
                "Nhân tố nào dưới đây có vai trò quyết định đối với sự trong sạch và vững mạnh của Đảng Cộng sản Việt Nam?",
              options: [
                "Chủ trương, đường lối của Đảng",
                "Hệ thống tổ chức, bộ máy của Đảng",
                "Các nguyên tắc hoạt động và kỷ luật của Đảng",
                "Năng lực và phẩm chất của Đảng viên",
              ],
              correct: 3,
              explanation:
                "Cán bộ, đảng viên là gốc của mọi công việc; năng lực và phẩm chất của đội ngũ đảng viên quyết định trực tiếp sự trong sạch, vững mạnh của Đảng.",
            },
            {
              id: "ck308-r1-q2",
              level: "Thông hiểu",
              question:
                "Trong công tác cán bộ, biện pháp nào giúp phát hiện các tiêu cực của cán bộ?",
              options: [
                "Thường xuyên kiểm tra cán bộ",
                "Phái cán bộ cấp trên đến kết hợp cán bộ địa phương",
                "Kết hợp cán bộ trẻ và cán bộ cũ",
                "Phải phòng và chống các tiêu cực trong công tác cán bộ",
              ],
              correct: 0,
              explanation:
                "Thường xuyên kiểm tra giúp kịp thời phát hiện khuyết điểm, tiêu cực và giúp đỡ cán bộ sửa chữa.",
            },
            {
              id: "ck308-r1-q3",
              level: "Vận dụng",
              question:
                "Để sử dụng và phát huy tối đa năng lực của cán bộ thì phải:",
              options: [
                "Đề bạt đúng cán bộ, chú ý đến những người có bằng cấp cao",
                "Hiểu, đánh giá và sử dụng đúng cán bộ",
                "Sắp xếp cán bộ phù hợp với bằng cấp",
                "Huấn luyện và đào tạo cán bộ hiệu quả",
              ],
              correct: 1,
              explanation:
                "Yêu cầu bao trùm nhất là hiểu và đánh giá đúng cán bộ để sắp xếp, sử dụng đúng người đúng việc.",
            },
          ],
        },
        {
          id: "ck308-r2",
          chapter: "Chương 3",
          passage:
            "Năm 1930, trong Chánh cương vắn tắt của Đảng, Hồ Chí Minh xác định rõ ràng mục tiêu đấu tranh cách mạng là: “Làm cho nước Nam được hoàn toàn độc lập... Thủ tiêu hết các thứ quốc trái... Thâu hết ruộng đất của đế quốc chủ nghĩa làm của công chia cho dân cày nghèo... Thi hành luật ngày làm tám giờ”. Cách mạng Tháng Tám năm 1945 thành công, nước nhà được độc lập, một lần nữa Hồ Chí Minh khẳng định độc lập phải gắn liền với tự do và hạnh phúc của nhân dân: “Nếu nước độc lập mà dân không hưởng hạnh phúc tự do, thì độc lập cũng chẳng có nghĩa lý gì”.",
          questions: [
            {
              id: "ck308-r2-q1",
              level: "Nhận biết",
              question:
                "Qua đoạn văn trên cho thấy, Hồ Chí Minh xác định mục tiêu hàng đầu của cách mạng Việt Nam là gì?",
              options: [
                "Giải phóng dân tộc, làm cho nước Nam được hoàn toàn độc lập",
                "Thi hành luật ngày làm tám giờ cho công nhân",
                "Thủ tiêu hết các thứ quốc trái",
                "Xây dựng ngay nền công nghiệp hiện đại",
              ],
              correct: 0,
              explanation:
                "Trong Chánh cương vắn tắt (2/1930), nhiệm vụ hàng đầu là giải phóng dân tộc — làm cho nước Nam hoàn toàn độc lập.",
            },
            {
              id: "ck308-r2-q2",
              level: "Thông hiểu",
              question:
                "Câu nói “Nếu nước độc lập mà dân không hưởng hạnh phúc tự do, thì độc lập cũng chẳng có nghĩa lý gì” thể hiện luận điểm nào về độc lập dân tộc của Hồ Chí Minh?",
              options: [
                "Độc lập, tự do là quyền thiêng liêng, bất khả xâm phạm",
                "Độc lập dân tộc phải gắn liền với tự do, cơm no, áo ấm và hạnh phúc của nhân dân",
                "Độc lập dân tộc phải là nền độc lập thật sự, hoàn toàn và triệt để",
                "Độc lập dân tộc gắn liền với thống nhất và toàn vẹn lãnh thổ",
              ],
              correct: 1,
              explanation:
                "Khẳng định nền độc lập chân chính phải gắn liền với tự do, ấm no và hạnh phúc của nhân dân.",
            },
            {
              id: "ck308-r2-q3",
              level: "Vận dụng",
              question:
                "Tính chất của cuộc Cách mạng Tháng Tám năm 1945 do Đảng và Hồ Chí Minh lãnh đạo là:",
              options: [
                "Cuộc cách mạng tư sản dân quyền kiểu cũ",
                "Cuộc cách mạng giải phóng dân tộc mang tính chất dân chủ mới",
                "Cuộc khởi nghĩa nông dân tự phát chống phong kiến",
                "Cuộc cách mạng xã hội chủ nghĩa thuần túy",
              ],
              correct: 1,
              explanation:
                "Cách mạng Tháng Tám 1945 là cuộc cách mạng giải phóng dân tộc triệt để mang tính chất dân chủ mới.",
            },
          ],
        },
        {
          id: "ck308-r3",
          chapter: "Chương 6",
          passage:
            "Hồ Chí Minh khẳng định đạo đức là gốc, là nền tảng tinh thần của người cách mạng: “Cũng như sông thì có nguồn mới có nước, không có nguồn thì sông cạn. Cây phải có gốc, không có gốc thì cây héo. Người cách mạng phải có đạo đức, không có đạo đức thì dù tài giỏi mấy cũng không lãnh đạo được nhân dân”. Để xây dựng nền đạo đức mới, Người đề ra ba nguyên tắc cơ bản: nói đi đôi với làm, phải nêu gương về đạo đức; xây đi đôi với chống; và phải tu dưỡng đạo đức suốt đời. Theo Người, đạo đức cách mạng không phải trên trời sa xuống, mà do đấu tranh, rèn luyện bền bỉ hằng ngày mà phát triển và củng cố, cũng như ngọc càng mài càng sáng, vàng càng luyện càng trong.",
          questions: [
            {
              id: "ck308-r3-q1",
              level: "Nhận biết",
              question:
                "Theo đoạn trích, Hồ Chí Minh coi đạo đức giữ vai trò như thế nào đối với người cách mạng?",
              options: [
                "Là điều kiện phụ trợ cho tài năng",
                "Là gốc, là nền tảng tinh thần của người cách mạng",
                "Là yếu tố chỉ cần thiết đối với cán bộ lãnh đạo",
                "Là sản phẩm tự nhiên có sẵn khi tham gia cách mạng",
              ],
              correct: 1,
              explanation:
                "Đạo đức là gốc, là nền tảng tinh thần của người cách mạng.",
            },
            {
              id: "ck308-r3-q2",
              level: "Thông hiểu",
              question:
                "Trong ba nguyên tắc xây dựng đạo đức mới, nguyên tắc nào được Hồ Chí Minh coi là quan trọng bậc nhất?",
              options: [
                "Nói đi đôi với làm, phải nêu gương về đạo đức",
                "Xây đi đôi với chống",
                "Tu dưỡng đạo đức suốt đời",
                "Tự phê bình và phê bình nghiêm khắc",
              ],
              correct: 0,
              explanation:
                "Nói đi đôi với làm, phải nêu gương về đạo đức là nguyên tắc quan trọng bậc nhất.",
            },
            {
              id: "ck308-r3-q3",
              level: "Vận dụng",
              question:
                "Trong mối quan hệ giữa “đức” và “tài” của con người Việt Nam mới, Hồ Chí Minh quan niệm như thế nào?",
              options: [
                "Chỉ cần có đức, không cần chú trọng tài năng chuyên môn",
                "Tài năng quyết định tất cả, đạo đức có thể bồi dưỡng sau",
                "Đức là gốc nhưng phải thống nhất giữa đức và tài, hồng và chuyên",
                "Đức và tài tồn tại tách rời, không tác động qua lại lẫn nhau",
              ],
              correct: 2,
              explanation:
                "Phải kết hợp chặt chẽ giữa đức và tài, hồng và chuyên, trong đó đức là gốc.",
            },
          ],
        },
      ],
      part3: {
        chapter: "Chương 4",
        prompt:
          "Hiện nay, có quan điểm cho rằng: Đảng Cộng sản Việt Nam là độc quyền lãnh đạo và cần thiết phải cho đa đảng đối lập thì đất nước mới phát triển. Hãy nêu quan điểm của anh/chị về điều này?",
        rubric: [
          {
            id: "r1",
            label:
              "Khẳng định rõ lập trường không đồng tình với quan điểm trên; nêu cơ sở lý luận theo tư tưởng Hồ Chí Minh (sự lãnh đạo của ĐCSVN là tất yếu lịch sử, Đảng vừa là người lãnh đạo vừa là người đầy tớ trung thành của nhân dân, không có lợi ích riêng).",
            points: 0.75,
          },
          {
            id: "r2",
            label:
              "Phân tích bằng dẫn chứng lịch sử và thực tiễn (sự phát triển không phụ thuộc vào số lượng đảng phái mà vào năng lực quản trị, ổn định chính trị và đồng thuận xã hội; thành tựu Đổi mới ở Việt Nam so với bất ổn ở nhiều nước đa đảng tranh giành quyền lực).",
            points: 1.0,
          },
          {
            id: "r3",
            label:
              "Chỉ ra điều kiện để giữ vững niềm tin của nhân dân (Đảng tự đổi mới, tự chỉnh đốn, mở rộng dân chủ, kiểm soát quyền lực) và liên hệ trách nhiệm sinh viên trong ~250 từ.",
            points: 0.75,
          },
        ],
        sampleAnswer:
          "Tôi hoàn toàn không đồng tình với quan điểm cho rằng Việt Nam phải thực hiện đa đảng đối lập mới có thể phát triển. Theo tư tưởng Hồ Chí Minh, sự lãnh đạo của Đảng Cộng sản Việt Nam không phải là sự áp đặt “độc quyền” mà là kết quả lựa chọn tất yếu của lịch sử và nhân dân ta — từ việc chấm dứt khủng hoảng đường lối cứu nước đầu thế kỷ XX đến lãnh đạo thắng lợi Cách mạng Tháng Tám 1945, thống nhất đất nước 1975 và công cuộc Đổi mới suốt gần 40 năm qua.\n\nThực tiễn thế giới chứng minh số lượng đảng phái không quyết định sự phát triển hay dân chủ của một quốc gia: không ít nước đa đảng vẫn rơi vào chia rẽ sắc tộc, bế tắc chính trị, đảo chính liên miên khiến kinh tế đình trệ; trong khi Việt Nam nhờ giữ vững ổn định chính trị dưới sự lãnh đạo của một Đảng duy nhất đã vươn lên thành nền kinh tế năng động hàng đầu ASEAN, nâng cao rõ rệt đời sống nhân dân. Tuy nhiên, để vai trò lãnh đạo luôn xứng đáng với niềm tin của dân, Đảng cần không ngừng tự chỉnh đốn, đẩy mạnh phòng chống tham nhũng và mở rộng quyền giám sát của nhân dân. Là sinh viên, tôi luôn giữ vững bản lĩnh chính trị, tỉnh táo trước các luận điệu xuyên tạc và tích cực đóng góp xây dựng đất nước.",
      },
    },

    // =========================================================================
    // 7C. CUỐI KỲ — MÃ ĐỀ 309 (Tổng hợp thực chiến SGU #5 — Slide Tự luận Ch.5)
    // =========================================================================
    {
      id: "ck-309",
      origin: "simulated",
      originBadge: "Đề luyện mô phỏng",
      originNote:
        "Đề luyện tập mô phỏng cấu trúc Cuối kỳ SGU — kết hợp câu hỏi ôn tập SGU, bài đọc thật & câu tự luận slide giảng viên SGU Chương 5.",
      code: "TTHCM 309",
      shortTitle: "Mã đề 309 (Thực chiến SGU — Đại đoàn kết & Quốc tế)",
      examHeader: "ĐỀ THI KẾT THÚC HỌC PHẦN",
      semester: "Đề tổng hợp từ ngân hàng đề thật & slide SGU — Số 09",
      type: "final",
      durationMinutes: 60,
      part1PointsEach: 0.5,
      part2PointPattern: [0.5, 0.5, 0.5],
      part3Points: 2.5,
      essayWordLimit: 250,
      description:
        "Phủ 6 chương kết hợp câu Tự luận trọng tâm Chương 5 trên slide giảng viên: Kết hợp sức mạnh dân tộc với sức mạnh thời đại và trách nhiệm của sinh viên.",
      part1: [
        {
          id: "ck309-p1-1",
          chapter: "Chương 1",
          question:
            "Đại hội đại biểu toàn quốc lần thứ XI của Đảng xác định: “Tư tưởng Hồ Chí Minh là một hệ thống quan điểm toàn diện và sâu sắc về những vấn đề cơ bản của cách mạng Việt Nam, kết quả của sự … chủ nghĩa Mác – Lênin vào điều kiện cụ thể của nước ta”. Cụm từ đúng điền vào chỗ trống là:",
          options: [
            "Phát triển và vận dụng sáng tạo",
            "Vận dụng và phát triển sáng tạo",
            "Phát triển và sáng tạo",
            "Vận dụng và sáng tạo",
          ],
          correct: 1,
          explanation:
            "Định nghĩa chuẩn tại Đại hội XI (2011) sử dụng chính xác cụm từ \"vận dụng và phát triển sáng tạo\".",
        },
        {
          id: "ck309-p1-2",
          chapter: "Chương 2",
          question:
            "Theo Hồ Chí Minh, phong trào Đông Du (Phan Bội Châu) và phong trào Duy Tân (Phan Châu Trinh) đi theo khuynh hướng nào?",
          options: [
            "Khuynh hướng phong kiến",
            "Khuynh hướng dân chủ tư sản",
            "Khuynh hướng cách mạng vô sản",
            "Khuynh hướng nông dân tự phát",
          ],
          correct: 1,
          explanation:
            "Đầu thế kỷ XX, phong trào Đông Du và Duy Tân thuộc khuynh hướng dân chủ tư sản nhưng đều thất bại do giai cấp tư sản Việt Nam còn non yếu và thiếu đường lối đúng đắn.",
        },
        {
          id: "ck309-p1-3",
          chapter: "Chương 3",
          question:
            "Hồ Chí Minh xác định thời kỳ quá độ lên CNXH là “thời kỳ cải biến sâu sắc nhất nhưng phức tạp, lâu dài, khó khăn, gian khổ” thể hiện điều gì?",
          options: [
            "Tính chất của thời kỳ quá độ",
            "Nhiệm vụ kinh tế của thời kỳ quá độ",
            "Nguyên tắc xây dựng CNXH",
            "Mục tiêu văn hóa của CNXH",
          ],
          correct: 0,
          explanation:
            "Luận điểm này xác định rõ TÍNH CHẤT của thời kỳ quá độ lên chủ nghĩa xã hội ở Việt Nam.",
        },
        {
          id: "ck309-p1-4",
          chapter: "Chương 4",
          question:
            "Trong công tác xây dựng Đảng, Hồ Chí Minh coi nguyên tắc nào là “thang thuốc tốt nhất” để làm cho phần tốt trong mỗi tổ chức và mỗi con người nảy nở như hoa mùa xuân?",
          options: [
            "Tập trung dân chủ",
            "Tự phê bình và phê bình",
            "Kỷ luật nghiêm minh, tự giác",
            "Đoàn kết quốc tế",
          ],
          correct: 1,
          explanation:
            "Hồ Chí Minh coi \"tự phê bình và phê bình\" là thang thuốc tốt nhất để sửa chữa khuyết điểm và phát triển Đảng.",
        },
        {
          id: "ck309-p1-5",
          chapter: "Chương 5",
          question:
            "Mục tiêu chung của đoàn kết quốc tế trong tư tưởng Hồ Chí Minh là:",
          options: [
            "Hòa bình, độc lập dân tộc, dân chủ và tiến bộ xã hội",
            "Mở rộng lãnh thổ và ảnh hưởng quân sự",
            "Thành lập một chính phủ liên bang toàn cầu",
            "Tập trung riêng vào liên minh thương mại song phương",
          ],
          correct: 0,
          explanation:
            "Đoàn kết quốc tế nhằm kết hợp sức mạnh dân tộc với sức mạnh thời đại và góp phần thực hiện mục tiêu chung: hòa bình, độc lập dân tộc, dân chủ và tiến bộ xã hội.",
        },
        {
          id: "ck309-p1-6",
          chapter: "Chương 6",
          question:
            "Theo Hồ Chí Minh, con người giữ vai trò như thế nào trong sự nghiệp cách mạng?",
          options: [
            "Chỉ là phương tiện để thực hiện mục tiêu kinh tế",
            "Vừa là mục tiêu, vừa là động lực của cách mạng",
            "Chỉ là động lực trong thời kỳ kháng chiến",
            "Là yếu tố phụ thuộc hoàn toàn vào hoàn cảnh tự nhiên",
          ],
          correct: 1,
          explanation:
            "Trong tư tưởng Hồ Chí Minh, con người vừa là mục tiêu (giải phóng con người, mang lại hạnh phúc) vừa là động lực quyết định của cách mạng.",
        },
      ],
      part2: [
        {
          id: "ck309-r1",
          chapter: "Chương 5",
          passage:
            "Trong kháng chiến chống thực dân Pháp và chống đế quốc Mỹ, bằng hoạt động ngoại giao không mệt mỏi, Hồ Chí Minh đã nâng cao vị thế của Việt Nam trên trường quốc tế, tranh thủ được sự đồng tình, ủng hộ của các nước xã hội chủ nghĩa, của bạn bè quốc tế và nhân loại tiến bộ, trong đó có cả nhân dân yêu chuộng hòa bình Pháp trong kháng chiến chống Pháp và cả nhân dân yêu chuộng hòa bình Mỹ trong kháng chiến chống Mỹ, hình thành Mặt trận nhân dân thế giới đoàn kết với Việt Nam chống đế quốc xâm lược. Như vậy, tư tưởng đoàn kết vì thắng lợi của cách mạng Việt Nam đã định hướng cho việc hình thành bốn tầng mặt trận: Mặt trận đại đoàn kết dân tộc, Mặt trận đoàn kết Việt Nam – Lào – Campuchia, Mặt trận nhân dân Á – Phi đoàn kết với Việt Nam, Mặt trận nhân dân thế giới đoàn kết với Việt Nam chống đế quốc xâm lược. Đây thực sự là sự phát triển rực rỡ nhất và thắng lợi to lớn nhất của tư tưởng Hồ Chí Minh về đại đoàn kết.",
          questions: [
            {
              id: "ck309-r1-q1",
              level: "Nhận biết",
              question:
                "Lực lượng chính trị nào lên tiếng phản đối Chính phủ Mỹ xâm lược Việt Nam?",
              options: [
                "Các nước XHCN",
                "Nhân dân Mỹ yêu chuộng hòa bình",
                "Nhân dân yêu chuộng hòa bình khắp thế giới",
                "Nhân dân Pháp yêu chuộng hòa bình",
              ],
              correct: 1,
              explanation:
                "Đoạn trích nêu rõ cả nhân dân Mỹ yêu chuộng hòa bình đã lên tiếng phản đối chiến tranh xâm lược Việt Nam.",
            },
            {
              id: "ck309-r1-q2",
              level: "Thông hiểu",
              question:
                "Mặt trận quốc tế nào dưới đây đã góp phần quan trọng tạo nên sức mạnh cho thắng lợi của cách mạng Việt Nam trong kháng chiến chống Pháp và chống Mỹ?",
              options: [
                "Mặt trận nhân dân Á – Phi",
                "Mặt trận đoàn kết Việt Nam – Lào – Campuchia",
                "Mặt trận nhân dân thế giới",
                "Mặt trận đại đoàn kết dân tộc",
              ],
              correct: 2,
              explanation:
                "Mặt trận nhân dân thế giới đoàn kết với Việt Nam chống đế quốc xâm lược là tầng mặt trận quốc tế bao trùm nhất.",
            },
            {
              id: "ck309-r1-q3",
              level: "Vận dụng",
              question:
                "Mục tiêu của việc đoàn kết quốc tế trong kháng chiến chống Pháp và chống Mỹ là:",
              options: [
                "Tranh thủ sự ủng hộ của các nước trên thế giới",
                "Tạo nên chiến thắng cho cách mạng Việt Nam",
                "Tạo ra mặt trận cho đế quốc xâm lược trên toàn thế giới",
                "Tranh thủ sự ủng hộ của nhân dân yêu chuộng hòa bình trên thế giới",
              ],
              correct: 1,
              explanation:
                "Mục tiêu tối thượng là \"tư tưởng đoàn kết vì thắng lợi của cách mạng Việt Nam\".",
            },
          ],
        },
        {
          id: "ck309-r2",
          chapter: "Chương 2",
          passage:
            "“Chỉ có giai cấp công nhân là dũng cảm nhất, cách mạng nhất, luôn luôn gan góc đương đầu với bọn đế quốc thực dân”. Phong trào công nhân và các phong trào yêu nước Việt Nam đầu thế kỉ XX tạo điều kiện thuận lợi để chủ nghĩa Mác – Lênin xâm nhập, truyền bá vào đất nước ta. Hồ Chí Minh là một người dày công truyền bá chủ nghĩa Mác – Lênin vào phong trào công nhân và phong trào yêu nước Việt Nam, chuẩn bị về lý luận chính trị, tư tưởng và tổ chức, sáng lập Đảng Cộng sản Việt Nam, chấm dứt sự khủng hoảng về đường lối cách mạng Việt Nam, đánh dấu bước hình thành cơ bản tư tưởng Hồ Chí Minh về cách mạng Việt Nam.",
          questions: [
            {
              id: "ck309-r2-q1",
              level: "Nhận biết",
              question:
                "Tại sao giai cấp công nhân là dũng cảm, cách mạng nhất, luôn luôn gan góc đương đầu với bọn đế quốc thực dân?",
              options: [
                "Vì giai cấp công nhân bị giai cấp tư sản áp bức, bóc lột",
                "Vì giai cấp công nhân chịu 3 tầng áp bức, bóc lột",
                "Vì giai cấp không có gì để mất ngoài xiềng xích nô lệ",
                "Vì họ là giai cấp cách mạng nhất, tiêu biểu, hiện đại nhất",
              ],
              correct: 1,
              explanation:
                "Giai cấp công nhân Việt Nam chịu 3 tầng áp bức, bóc lột (đế quốc, phong kiến, tư sản bản xứ) nên có tinh thần cách mạng triệt để nhất.",
            },
            {
              id: "ck309-r2-q2",
              level: "Thông hiểu",
              question:
                "Con đường cách mạng Việt Nam theo tư tưởng của Hồ Chí Minh là:",
              options: [
                "Con đường cách mạng vô sản giải phóng nhân loại",
                "Con đường cách mạng vô sản giải phóng giai cấp",
                "Con đường cách mạng vô sản giải phóng dân tộc",
                "Con đường cách mạng vô sản giải phóng giai cấp và giải phóng dân tộc",
              ],
              correct: 2,
              explanation:
                "Con đường cách mạng Việt Nam do Hồ Chí Minh sáng tạo là con đường cách mạng vô sản giải phóng dân tộc.",
            },
            {
              id: "ck309-r2-q3",
              level: "Vận dụng",
              question:
                "Chủ nghĩa Mác – Lênin truyền bá vào Việt Nam thuận lợi là nhờ phong trào đấu tranh của giai cấp công nhân và yếu tố nào?",
              options: [
                "Hồ Chí Minh đã dày công truyền bá",
                "Giai cấp công nhân luôn luôn gan góc đương đầu với bọn đế quốc thực dân",
                "Sự ra đời và phát triển không ngừng của Đảng Cộng sản Việt Nam",
                "Cách mạng Việt Nam đang trong tình trạng khủng hoảng, bế tắc",
              ],
              correct: 0,
              explanation:
                "Nhân tố trực tiếp quyết định là công lao dày công truyền bá chủ nghĩa Mác – Lênin của Hồ Chí Minh.",
            },
          ],
        },
        {
          id: "ck309-r3",
          chapter: "Chương 6",
          passage:
            "Trong tư tưởng Hồ Chí Minh, văn hóa giữ vị trí đặc biệt quan trọng đối với sự phát triển bền vững của đất nước. Người khẳng định văn hóa không thể đứng ngoài mà phải ở trong kinh tế và chính trị; văn hóa phải phục vụ nhiệm vụ chính trị và thúc đẩy xây dựng, phát triển kinh tế. Đồng thời, văn hóa là mục tiêu và động lực của sự nghiệp cách mạng: là mục tiêu vì hướng tới giá trị chân – thiện – mỹ, nâng cao đời sống tinh thần và giải phóng con người; là động lực vì khơi dậy lòng yêu nước, ý chí tự cường, soi đường cho quốc dân đi, nâng cao dân trí và bồi dưỡng phẩm chất đạo đức cách mạng cho nhân dân.",
          questions: [
            {
              id: "ck309-r3-q1",
              level: "Nhận biết",
              question:
                "Theo Hồ Chí Minh, mối quan hệ giữa văn hóa với kinh tế và chính trị là:",
              options: [
                "Văn hóa đứng ngoài và hoàn toàn độc lập với kinh tế, chính trị",
                "Văn hóa không đứng ngoài mà ở trong kinh tế và chính trị",
                "Văn hóa chỉ phục vụ giải trí sau khi kinh tế đã phát triển xong",
                "Văn hóa chỉ gắn với lĩnh vực nghệ thuật và văn học",
              ],
              correct: 1,
              explanation:
                "Hồ Chí Minh khẳng định văn hóa không đứng ngoài mà ở trong kinh tế và chính trị.",
            },
            {
              id: "ck309-r3-q2",
              level: "Thông hiểu",
              question:
                "Câu nói nổi tiếng “Văn hóa soi đường cho quốc dân đi” của Hồ Chí Minh phản ánh vai trò nào của văn hóa?",
              options: [
                "Văn hóa là một mặt trận phụ trợ",
                "Văn hóa là động lực định hướng tinh thần, trí tuệ và hành động cho dân tộc",
                "Văn hóa thay thế hoàn toàn vai trò của kinh tế",
                "Văn hóa chỉ dành cho tầng lớp trí thức",
              ],
              correct: 1,
              explanation:
                "Khẳng định vai trò động lực dẫn dắt tinh thần, bồi dưỡng lý tưởng và trí tuệ của dân tộc.",
            },
            {
              id: "ck309-r3-q3",
              level: "Vận dụng",
              question:
                "Trong xây dựng chuẩn mực đạo đức mới, nội dung nào được Hồ Chí Minh xác định là “nội dung cốt lõi”, gắn bó mật thiết với hoạt động hằng ngày của mỗi người?",
              options: [
                "Trung với nước, hiếu với dân",
                "Cần, kiệm, liêm, chính, chí công vô tư",
                "Yêu thương con người, sống có tình có nghĩa",
                "Tinh thần quốc tế trong sáng",
              ],
              correct: 1,
              explanation:
                "\"Cần, kiệm, liêm, chính, chí công vô tư\" là nội dung cốt lõi gắn với công việc hằng ngày.",
            },
          ],
        },
      ],
      part3: {
        chapter: "Chương 5",
        prompt:
          "Trình bày ngắn gọn những chỉ đạo, hoạt động thực tiễn của Hồ Chí Minh về kết hợp sức mạnh dân tộc với sức mạnh quốc tế trong cách mạng Việt Nam và trách nhiệm của anh/chị trong xây dựng khối đại đoàn kết dân tộc và đoàn kết quốc tế hiện nay?",
        rubric: [
          {
            id: "r1",
            label:
              "Nêu được hoạt động thực tiễn tiêu biểu của Hồ Chí Minh trong kết hợp sức mạnh dân tộc với sức mạnh thời đại (sáng lập Mặt trận Việt Minh, xây dựng 4 tầng mặt trận đoàn kết quốc tế, tranh thủ cả nhân dân yêu chuộng hòa bình Pháp – Mỹ, kiên trì nguyên tắc độc lập tự chủ, có lý có tình).",
            points: 1.0,
          },
          {
            id: "r2",
            label:
              "Nêu ý nghĩa vận dụng trong bối cảnh Việt Nam hội nhập sâu rộng hiện nay (chính sách đối ngoại độc lập, tự chủ, đa phương hóa, là bạn và đối tác tin cậy).",
            points: 0.75,
          },
          {
            id: "r3",
            label:
              "Liên hệ cụ thể trách nhiệm sinh viên (tôn trọng sự đa dạng vùng miền/tôn giáo, giữ đoàn kết tập thể, học ngoại ngữ và quảng bá văn hóa Việt Nam ra thế giới), gọn trong ~250 từ.",
            points: 0.75,
          },
        ],
        sampleAnswer:
          "Trong suốt sự nghiệp cách mạng, Chủ tịch Hồ Chí Minh luôn mẫu mực kết hợp sức mạnh dân tộc với sức mạnh thời đại để tạo nên sức mạnh tổng hợp cho cách mạng Việt Nam. Bên trong, Người sáng lập Mặt trận Việt Minh (1941), quy tụ toàn dân tộc lấy liên minh công – nông – trí thức làm nền tảng theo phương châm “tự lực cánh sinh, dựa vào sức mình là chính”. Bên ngoài, bằng hoạt động ngoại giao tài tình, Người định hướng hình thành bốn tầng mặt trận: Đại đoàn kết dân tộc, Việt Nam – Lào – Campuchia, Nhân dân Á – Phi và Mặt trận nhân dân thế giới đoàn kết với Việt Nam — tranh thủ được cả nhân dân yêu chuộng hòa bình Pháp và Mỹ ủng hộ cuộc kháng chiến chính nghĩa của ta trên nguyên tắc có lý, có tình và độc lập, tự chủ.\n\nVận dụng tư tưởng ấy trong thời kỳ hội nhập hiện nay, Việt Nam kiên trì đường lối đối ngoại độc lập, tự chủ, là bạn và đối tác tin cậy của cộng đồng quốc tế. Với tư cách sinh viên, tôi nhận thức rõ trách nhiệm của mình là sống hòa đồng, tôn trọng sự khác biệt vùng miền, dân tộc, tôn giáo để giữ vững đoàn kết tập thể; đồng thời chủ động trau dồi ngoại ngữ, tri thức toàn cầu, ứng xử văn minh khi giao lưu quốc tế và tích cực quảng bá hình ảnh đất nước, con người Việt Nam thân thiện, trách nhiệm ra bạn bè năm châu.",
      },
    },

    // =========================================================================
    // 7D. CUỐI KỲ — MÃ ĐỀ 310 (Tổng hợp thực chiến SGU #6 — Slide Tự luận Ch.6)
    // =========================================================================
    {
      id: "ck-310",
      origin: "simulated",
      originBadge: "Đề luyện mô phỏng",
      originNote:
        "Đề luyện tập mô phỏng cấu trúc Cuối kỳ SGU — kết hợp câu hỏi ôn tập SGU, bài đọc thật & câu tự luận slide giảng viên SGU Chương 6.",
      code: "TTHCM 310",
      shortTitle: "Mã đề 310 (Thực chiến SGU — Thế hệ trẻ & Công dân toàn cầu)",
      examHeader: "ĐỀ THI KẾT THÚC HỌC PHẦN",
      semester: "Đề tổng hợp từ ngân hàng đề thật & slide SGU — Số 10",
      type: "final",
      durationMinutes: 60,
      part1PointsEach: 0.5,
      part2PointPattern: [0.5, 0.5, 0.5],
      part3Points: 2.5,
      essayWordLimit: 250,
      description:
        "Phủ 6 chương kết hợp câu Tự luận trọng tâm Chương 6 trên slide giảng viên: Bồi dưỡng thế hệ trẻ và sinh viên cần làm gì để trở thành công dân toàn cầu.",
      part1: [
        {
          id: "ck310-p1-1",
          chapter: "Chương 1",
          question:
            "Theo Hồ Chí Minh, phương pháp luận nghiên cứu gắn lý luận với thực tiễn giúp người học tránh được căn bệnh nào?",
          options: [
            "Lý luận suông và thực tiễn mù quáng",
            "Thiếu tự tin khi trình bày trước đám đông",
            "Lệ thuộc vào tài liệu nước ngoài",
            "Chỉ chú trọng vào nghiên cứu lịch sử cổ đại",
          ],
          correct: 0,
          explanation:
            "Nguyên tắc thống nhất lý luận và thực tiễn giúp tránh cả \"lý luận suông\" (xa rời thực tiễn) lẫn \"thực tiễn mù quáng\" (thiếu lý luận soi đường).",
        },
        {
          id: "ck310-p1-2",
          chapter: "Chương 2",
          question:
            "Giai đoạn nào đánh dấu bước hình thành cơ bản tư tưởng Hồ Chí Minh về cách mạng Việt Nam?",
          options: [
            "Trước năm 1911",
            "Từ năm 1911 đến năm 1920",
            "Từ năm 1920 đến năm 1930",
            "Từ năm 1930 đến năm 1941",
          ],
          correct: 2,
          explanation:
            "Thời kỳ 1920 – 1930 (từ Đại hội Tua đến khi thành lập Đảng và thông qua Cương lĩnh chính trị đầu tiên 2/1930) đánh dấu sự hình thành cơ bản tư tưởng Hồ Chí Minh về cách mạng Việt Nam.",
        },
        {
          id: "ck310-p1-3",
          chapter: "Chương 3",
          question:
            "Theo Hồ Chí Minh, cách mạng giải phóng dân tộc trong thời đại mới muốn giành được thắng lợi phải do lực lượng nào lãnh đạo?",
          options: [
            "Giai cấp tư sản dân tộc",
            "Một cá nhân kiệt xuất",
            "Tầng lớp trí thức tiểu tư sản",
            "Đảng Cộng sản lãnh đạo",
          ],
          correct: 3,
          explanation:
            "Cách mạng giải phóng dân tộc trong điều kiện Việt Nam muốn thắng lợi phải do Đảng Cộng sản Việt Nam — đội tiên phong của giai cấp công nhân — lãnh đạo.",
        },
        {
          id: "ck310-p1-4",
          chapter: "Chương 4",
          question:
            "Theo tư tưởng Hồ Chí Minh, “Nhà nước vì nhân dân” có nghĩa là:",
          options: [
            "Nhà nước lấy lợi ích chính đáng của nhân dân làm mục tiêu phục vụ, không có đặc quyền đặc lợi",
            "Nhà nước chỉ phục vụ riêng nhóm công chức hành chính",
            "Nhà nước tách rời khỏi sự giám sát của nhân dân",
            "Nhà nước hoạt động thuần túy theo cơ chế thị trường tự phát",
          ],
          correct: 0,
          explanation:
            "Nhà nước vì nhân dân là Nhà nước phục vụ lợi ích và nguyện vọng chính đáng của nhân dân, việc gì có lợi cho dân hết sức làm, việc gì có hại cho dân hết sức tránh.",
        },
        {
          id: "ck310-p1-5",
          chapter: "Chương 5",
          question:
            "Nguyên tắc quan trọng, ưu tiên hàng đầu trong đoàn kết quốc tế theo tư tưởng Hồ Chí Minh là:",
          options: [
            "Đoàn kết trên cơ sở thống nhất mục tiêu và lợi ích; có lý, có tình",
            "Đoàn kết vô điều kiện bất chấp lợi ích dân tộc",
            "Chỉ đoàn kết với các nước có cùng biên giới địa lý",
            "Dựa hoàn toàn vào viện trợ quân sự từ bên ngoài",
          ],
          correct: 0,
          explanation:
            "Tìm ra điểm tương đồng về mục tiêu và lợi ích, ứng xử có lý, có tình là nguyên tắc ưu tiên hàng đầu để quy tụ lực lượng quốc tế rộng rãi.",
        },
        {
          id: "ck310-p1-6",
          chapter: "Chương 6",
          question:
            "Câu nói “Vì lợi ích mười năm thì phải trồng cây, vì lợi ích trăm năm thì phải trồng người” của Hồ Chí Minh khẳng định:",
          options: [
            "Chiến lược trồng người là yêu cầu khách quan, vừa cấp bách vừa lâu dài của cách mạng",
            "Chỉ cần đầu tư phát triển lâm nghiệp trong mười năm đầu",
            "Công tác giáo dục chỉ quan trọng đối với bậc tiểu học",
            "Xây dựng con người là việc làm ngắn hạn trong vài năm",
          ],
          correct: 0,
          explanation:
            "Hồ Chí Minh coi chiến lược \"trồng người\" — bồi dưỡng thế hệ trẻ và xây dựng con người mới — là nhiệm vụ trọng tâm, vừa cấp bách vừa lâu dài của cách mạng.",
        },
      ],
      part2: [
        {
          id: "ck310-r1",
          chapter: "Chương 1",
          passage:
            "Hồ Chí Minh nhìn sự vật và hiện tượng trong một tổng thể vận động với những cái chung và cả những cái riêng, trong sự vận động cụ thể của điều kiện hoàn cảnh nhất định nào đó và xem xét chúng trong xu thế chung. Vì coi tính bao quát là một nguyên tắc tư duy và hành động, Hồ Chí Minh luôn xem xét cách mạng Việt Nam trong quan hệ tổng thể với cách mạng thế giới. Trong nghiên cứu tư tưởng Hồ Chí Minh trên bình diện tổng thể hay từng bộ phận, phải luôn luôn quán triệt mối liên hệ qua lại của các yếu tố, các nội dung khác nhau trong hệ thống tư tưởng đó và phải lấy hạt nhân cốt lõi là tư tưởng độc lập, tự do, dân chủ và chủ nghĩa xã hội.",
          questions: [
            {
              id: "ck310-r1-q1",
              level: "Nhận biết",
              question:
                "Đoạn trích trên đề cập đến nguyên tắc phương pháp luận nào trong nghiên cứu môn học Tư tưởng Hồ Chí Minh?",
              options: [
                "Thống nhất tính đảng và tính khoa học",
                "Quan điểm toàn diện và hệ thống",
                "Thống nhất giữa lý luận và thực tiễn",
                "Quan điểm lịch sử – cụ thể",
              ],
              correct: 1,
              explanation:
                "Đoạn trích trình bày Quan điểm toàn diện và hệ thống trong nghiên cứu tư tưởng Hồ Chí Minh.",
            },
            {
              id: "ck310-r1-q2",
              level: "Thông hiểu",
              question:
                "Yếu tố nào được Hồ Chí Minh xác định là nguyên tắc tư duy và hành động để xem xét cách mạng Việt Nam trong quan hệ tổng thể với cách mạng thế giới?",
              options: [
                "Tư duy và hành động",
                "Tính bao quát",
                "Tính kế thừa",
                "Tính giai cấp",
              ],
              correct: 1,
              explanation:
                "Hồ Chí Minh coi \"tính bao quát\" là nguyên tắc tư duy và hành động.",
            },
            {
              id: "ck310-r1-q3",
              level: "Vận dụng",
              question:
                "Phương pháp luận này yêu cầu khi nghiên cứu tư tưởng Hồ Chí Minh trên bình diện tổng thể hay từng bộ phận phải:",
              options: [
                "Giải quyết biện chứng các mối quan hệ trong suốt tiến trình cách mạng, lấy hạt nhân cốt lõi là độc lập dân tộc gắn liền với CNXH",
                "Chỉ tách riêng từng câu nói của Hồ Chí Minh để phân tích độc lập",
                "Chỉ tập trung nghiên cứu giai đoạn trước năm 1945",
                "Coi mọi nội dung đều ngang nhau, không cần xác định hạt nhân cốt lõi",
              ],
              correct: 0,
              explanation:
                "Luôn quán triệt mối liên hệ biện chứng giữa các bộ phận và bám sát hạt nhân cốt lõi độc lập dân tộc gắn liền với CNXH.",
            },
          ],
        },
        {
          id: "ck310-r2",
          chapter: "Chương 3",
          passage:
            "Theo Hồ Chí Minh, thời kỳ quá độ lên chủ nghĩa xã hội ở Việt Nam là thời kỳ cải biến xã hội cũ thành xã hội mới – một xã hội chưa từng có trong lịch sử dân tộc ta. “Đặc điểm to nhất của ta trong thời kỳ quá độ là từ một nước nông nghiệp lạc hậu tiến thẳng lên chủ nghĩa xã hội không kinh qua giai đoạn phát triển tư bản chủ nghĩa”. Vì vậy, tiến lên chủ nghĩa xã hội không thể một sớm một chiều, không thể làm mau được mà phải làm dần dần; phải học tập kinh nghiệm của các nước anh em song không được áp đặt những kinh nghiệm ấy một cách máy móc mà phải vận dụng nó một cách sáng tạo vào điều kiện cụ thể của Việt Nam.",
          questions: [
            {
              id: "ck310-r2-q1",
              level: "Nhận biết",
              question:
                "Trong vận dụng kinh nghiệm thực tiễn thế giới vào xây dựng chủ nghĩa xã hội, Hồ Chí Minh đã yêu cầu phải chống khuynh hướng nào?",
              options: [
                "“Giáo điều” và “máy móc”",
                "“Giáo điều” và “xét lại”",
                "“Xét lại” và “đổi mới”",
                "“Máy móc” và “đổi mới”",
              ],
              correct: 0,
              explanation:
                "Phải vận dụng sáng tạo kinh nghiệm quốc tế, chống \"giáo điều\" và sao chép \"máy móc\".",
            },
            {
              id: "ck310-r2-q2",
              level: "Thông hiểu",
              question:
                "Theo Hồ Chí Minh, nhiệm vụ của thời kỳ quá độ lên chủ nghĩa xã hội ở Việt Nam là gì?",
              options: [
                "Xây đi đôi với chống",
                "Xóa bỏ xã hội cũ",
                "Cải tạo xã hội cũ thành xã hội mới",
                "Tất cả ba đáp án kia đều sai",
              ],
              correct: 2,
              explanation:
                "Nhiệm vụ cơ bản là cải tạo xã hội cũ thành xã hội mới trên tất cả các lĩnh vực.",
            },
            {
              id: "ck310-r2-q3",
              level: "Vận dụng",
              question:
                "Đặc điểm to nhất khi Việt Nam quá độ lên chủ nghĩa xã hội theo tư tưởng Hồ Chí Minh là gì?",
              options: [
                "Từ một nước nông nghiệp lạc hậu tiến thẳng lên chủ nghĩa xã hội, không kinh qua giai đoạn phát triển tư bản chủ nghĩa",
                "Từ một nước thuộc địa, nửa phong kiến, trình độ pháp luật còn kém",
                "Từ một nước lạc hậu, yếu kém về mọi mặt",
                "Từ một nước thuộc địa, nửa phong kiến, nông nghiệp lạc hậu",
              ],
              correct: 0,
              explanation:
                "Đặc điểm to nhất là từ nước nông nghiệp lạc hậu tiến thẳng lên CNXH không qua giai đoạn phát triển TBCN.",
            },
          ],
        },
        {
          id: "ck310-r3",
          chapter: "Chương 4",
          passage:
            "Xây dựng Nhà nước trong sạch, vững mạnh theo tư tưởng Hồ Chí Minh đòi hỏi phải kiểm soát chặt chẽ quyền lực nhà nước và kiên quyết phòng, chống tiêu cực trong bộ máy nhà nước. Hồ Chí Minh đặc biệt lên án ba căn bệnh nguy hiểm mà Người gọi là “giặc nội xâm”, “giặc ở trong lòng” — đó là tham ô, lãng phí và quan liêu. Người chỉ rõ: quan liêu là mảnh đất màu mỡ dung dưỡng cho tham ô và lãng phí phát sinh; tham ô là hành động ăn cắp của công làm của tư, còn lãng phí tuy không lấy của công đút túi nhưng nhiều khi còn gây thiệt hại lớn hơn cả tham ô. Bên cạnh xử lý nghiêm minh theo pháp luật, Hồ Chí Minh nhấn mạnh phải xây dựng Nhà nước pháp quyền nhân nghĩa, tôn trọng và bảo đảm quyền con người, lấy đức trị kết hợp với pháp trị.",
          questions: [
            {
              id: "ck310-r3-q1",
              level: "Nhận biết",
              question:
                "Ba căn bệnh nào được Hồ Chí Minh gọi là “giặc nội xâm”, “giặc ở trong lòng”?",
              options: [
                "Đặc quyền, đặc lợi và chia rẽ bè phái",
                "Tham ô, lãng phí và quan liêu",
                "Chủ quan, bảo thủ và giáo điều",
                "Bệnh thành tích, hình thức và cục bộ",
              ],
              correct: 1,
              explanation:
                "Tham ô, lãng phí và quan liêu là ba thứ \"giặc nội xâm\".",
            },
            {
              id: "ck310-r3-q2",
              level: "Thông hiểu",
              question:
                "Theo đoạn trích, mối quan hệ giữa quan liêu với tham ô, lãng phí là gì?",
              options: [
                "Quan liêu là hệ quả của việc xử lý quá nghiêm minh",
                "Quan liêu là mảnh đất dung dưỡng cho tham ô và lãng phí phát sinh",
                "Tham ô và lãng phí hoàn toàn không liên quan đến bệnh quan liêu",
                "Lãng phí chỉ là lỗi nhỏ, không gây thiệt hại bằng quan liêu",
              ],
              correct: 1,
              explanation:
                "Quan liêu tạo kẽ hở dung dưỡng tham ô và lãng phí phát sinh.",
            },
            {
              id: "ck310-r3-q3",
              level: "Vận dụng",
              question:
                "Đặc điểm đặc sắc nhất trong tư tưởng Hồ Chí Minh về Nhà nước pháp quyền là:",
              options: [
                "Chỉ dùng đạo đức để giáo dục, không cần chế tài pháp luật",
                "Nhà nước pháp quyền nhân nghĩa: pháp luật nghiêm minh nhưng mang tính nhân văn, khuyến thiện, vì con người",
                "Áp dụng hình phạt hà khắc tuyệt đối với mọi sai phạm",
                "Tách rời quyền lập pháp và phủ nhận vai trò lãnh đạo của Đảng",
              ],
              correct: 1,
              explanation:
                "Pháp quyền nhân nghĩa kết hợp thượng tôn pháp luật với tính nhân văn, khuyến thiện và quyền con người.",
            },
          ],
        },
      ],
      part3: {
        chapter: "Chương 6",
        prompt:
          "Tại sao Hồ Chí Minh lại đặc biệt quan tâm đến việc bồi dưỡng thế hệ trẻ? Theo anh/chị, để trở thành một công dân toàn cầu hiện nay, sinh viên nên thực hiện những điều gì?",
        rubric: [
          {
            id: "r1",
            label:
              "Giải thích rõ vì sao Hồ Chí Minh quan tâm bồi dưỡng thế hệ trẻ (là chủ nhân tương lai của đất nước, lực lượng kế thừa sự nghiệp cách mạng — “Bồi dưỡng thế hệ cách mạng cho đời sau là một việc rất quan trọng và rất cần thiết”).",
            points: 0.75,
          },
          {
            id: "r2",
            label:
              "Nêu đúng phẩm chất của công dân toàn cầu gắn với bản sắc Việt Nam (giỏi chuyên môn, thông thạo ngoại ngữ & công nghệ số, tư duy cởi mở tôn trọng đa văn hóa nhưng giữ vững cốt cách dân tộc).",
            points: 1.0,
          },
          {
            id: "r3",
            label:
              "Đề xuất hành động thiết thực bản thân sinh viên cần làm ngay hôm nay (tự học suốt đời, rèn kỹ năng mềm, đạo đức và trách nhiệm cộng đồng), súc tích ~250 từ.",
            points: 0.75,
          },
        ],
        sampleAnswer:
          "Chủ tịch Hồ Chí Minh đặc biệt quan tâm đến việc bồi dưỡng thế hệ trẻ vì Người nhìn thấy ở thanh niên, sinh viên sức sống mạnh mẽ và tương lai của dân tộc. Trong Di chúc, Người căn dặn: “Bồi dưỡng thế hệ cách mạng cho đời sau là một việc rất quan trọng và rất cần thiết”, đồng thời kỳ vọng non sông Việt Nam có bước tới đài vinh quang sánh vai cùng các cường quốc năm châu hay không chính nhờ một phần lớn ở công học tập của thế hệ trẻ.\n\nTrong kỷ nguyên hội nhập và chuyển đổi số hiện nay, để trở thành một “công dân toàn cầu” đúng nghĩa mà vẫn giữ vững bản sắc Việt Nam, mỗi sinh viên cần chủ động hành động trên ba phương diện. Thứ nhất, rèn luyện nền tảng chuyên môn vững vàng, làm chủ công nghệ số và thông thạo ít nhất một ngoại ngữ để tự tin học tập, làm việc trong môi trường quốc tế. Thứ hai, phát triển tư duy phản biện, kỹ năng làm việc nhóm đa văn hóa và khả năng tự học suốt đời. Thứ ba, thấm nhuần đạo đức cách mạng của Hồ Chí Minh — trung thực, trách nhiệm với cộng đồng, quan tâm các vấn đề chung như bảo vệ môi trường, phát triển bền vững — để vừa hội nhập sâu rộng vừa lan tỏa giá trị văn hóa tốt đẹp của con người Việt Nam ra thế giới.",
      },
    },

    // =========================================================================
    // 7E. CUỐI KỲ — MÃ ĐỀ 311 (Trọng tâm Đề cương SGU 2324 — Cần kiệm liêm chính & Đại đoàn kết)
    // =========================================================================
    {
      id: "ck-311",
      origin: "simulated",
      originBadge: "Đề luyện mô phỏng",
      originNote:
        "Đề luyện tập mô phỏng biên soạn bám sát Giáo trình TTHCM (2021) & đề cương SGU 2023–2024 (bài đọc Cần–kiệm–liêm–chính, Đại đoàn kết, Nhà nước của dân–do dân–vì dân).",
      code: "TTHCM 311",
      shortTitle: "Mã đề 311 (Luyện SGU 2324 — Đạo đức Cần Kiệm & Mặt trận)",
      examHeader: "ĐỀ THI KẾT THÚC HỌC PHẦN",
      semester: "Đề luyện chuẩn đề cương SGU 2023–2024 — Số 11",
      type: "final",
      durationMinutes: 60,
      part1PointsEach: 0.5,
      part2PointPattern: [0.5, 0.5, 0.5],
      part3Points: 2.5,
      essayWordLimit: 250,
      description:
        "Bám sát đề cương SGU 2023–2024 với 2 bài đọc mới chuẩn giáo trình: Cần–kiệm–liêm–chính (tr.226) và Đại đoàn kết toàn dân tộc (tr.170–177), kèm tự luận Phòng chống tiêu cực.",
      part1: [
        {
          id: "ck311-p1-1",
          chapter: "Chương 1",
          question:
            "Đại hội đại biểu toàn quốc lần thứ IX (năm 2001) của Đảng có đóng góp quan trọng nào trong nhận thức về tư tưởng Hồ Chí Minh?",
          options: [
            "Lần đầu tiên đưa khái niệm tư tưởng Hồ Chí Minh vào Văn kiện Đại hội",
            "Bổ sung định nghĩa tương đối toàn diện, chỉ rõ bản chất khoa học, cách mạng và 3 nguồn gốc lý luận của tư tưởng Hồ Chí Minh",
            "Đề ra định nghĩa hoàn chỉnh nhất về tư tưởng Hồ Chí Minh",
            "Đổi tên môn học thành Lịch sử Đảng Cộng sản Việt Nam",
          ],
          correct: 1,
          explanation:
            "Đại hội VII (1991) lần đầu nêu khái niệm; Đại hội IX (2001) bổ sung định nghĩa chỉ rõ bản chất và 3 cơ sở lý luận; Đại hội XI (2011) đưa ra định nghĩa hoàn chỉnh.",
        },
        {
          id: "ck311-p1-2",
          chapter: "Chương 2",
          question:
            "Tác phẩm nào của Nguyễn Ái Quốc xuất bản năm 1927 đã tập hợp các bài giảng huấn luyện cán bộ cách mạng tại Quảng Châu (Trung Quốc)?",
          options: [
            "Bản án chế độ thực dân Pháp",
            "Đường cách mệnh",
            "Nhật ký trong tù",
            "Sửa đổi lối làm việc",
          ],
          correct: 1,
          explanation:
            "Tác phẩm Đường cách mệnh (1927) là tập bài giảng của Nguyễn Ái Quốc tại các lớp huấn luyện chính trị ở Quảng Châu; còn Bản án chế độ thực dân Pháp xuất bản năm 1925 tại Pháp.",
        },
        {
          id: "ck311-p1-3",
          chapter: "Chương 3",
          question:
            "Theo Hồ Chí Minh, để xây dựng chủ nghĩa xã hội thắng lợi ở Việt Nam, biện pháp cơ bản, quyết định và lâu dài là:",
          options: [
            "Đem của dân, tài dân, sức dân làm lợi cho dân dưới sự lãnh đạo của Đảng",
            "Dựa hoàn toàn vào nguồn vốn vay từ nước ngoài",
            "Chỉ phát triển công nghiệp nặng trong thời gian ngắn nhất",
            "Xóa bỏ ngay lập tức mọi thành phần kinh tế cá thể",
          ],
          correct: 0,
          explanation:
            "Hồ Chí Minh khẳng định biện pháp cơ bản, quyết định và lâu dài trong xây dựng CNXH là \"đem tài dân, sức dân, của dân làm lợi cho dân\".",
        },
        {
          id: "ck311-p1-4",
          chapter: "Chương 4",
          question:
            "Tác phẩm nào của Chủ tịch Hồ Chí Minh viết năm 1947 được coi là cẩm nang về xây dựng Đảng, công tác cán bộ và sửa chữa các căn bệnh tiêu cực?",
          options: [
            "Đường cách mệnh",
            "Sửa đổi lối làm việc",
            "Tuyên ngôn Độc lập",
            "Lời kêu gọi toàn quốc kháng chiến",
          ],
          correct: 1,
          explanation:
            "Tác phẩm Sửa đổi lối làm việc (tháng 10/1947, bút danh X.Y.Z) trình bày hệ thống quan điểm sâu sắc của Hồ Chí Minh về xây dựng Đảng, đạo đức cách mạng và công tác cán bộ.",
        },
        {
          id: "ck311-p1-5",
          chapter: "Chương 5",
          question:
            "Trong tư tưởng Hồ Chí Minh, câu nói “Đoàn kết, đoàn kết, đại đoàn kết / Thành công, thành công, đại thành công” nhấn mạnh điều gì?",
          options: [
            "Đại đoàn kết là sách lược tạm thời trong thời chiến",
            "Đại đoàn kết là vấn đề có ý nghĩa chiến lược, quyết định sự thành công của cách mạng",
            "Chỉ cần đoàn kết trong nội bộ cơ quan nhà nước",
            "Đoàn kết chỉ cần thiết khi xây dựng kinh tế",
          ],
          correct: 1,
          explanation:
            "Luận điểm bất hủ này khẳng định đại đoàn kết không phải thủ đoạn chính trị nhất thời mà là vấn đề chiến lược, quyết định thành công của cách mạng.",
        },
        {
          id: "ck311-p1-6",
          chapter: "Chương 6",
          question:
            "Trong chuẩn mực “Cần, kiệm, liêm, chính, chí công vô tư”, Hồ Chí Minh giải thích “Liêm” có nghĩa là gì?",
          options: [
            "Siêng năng, chăm chỉ, có kế hoạch, sáng tạo",
            "Tiết kiệm, không xa xỉ, không hoang phí",
            "Trong sạch, không tham lam địa vị, tiền tài, danh tiếng",
            "Thẳng thắn, đứng đắn, không tà",
          ],
          correct: 2,
          explanation:
            "Hồ Chí Minh giải thích rõ: Cần (siêng năng, sáng tạo), Kiệm (tiết kiệm, không xa xỉ), Liêm (trong sạch, không tham lam), Chính (không tà, thẳng thắn, đứng đắn).",
        },
      ],
      part2: [
        {
          id: "ck311-r1",
          chapter: "Chương 6",
          passage:
            "Hồ Chí Minh đặc biệt coi trọng chuẩn mực “Cần, kiệm, liêm, chính, chí công vô tư” và coi đó là nền tảng của đời sống mới, của thi đua ái quốc. Người giải thích: “Cần” tức là siêng năng, chăm chỉ, cố gắng dẻo dai, làm việc có kế hoạch, sáng tạo, có năng suất cao; “Kiệm” tức là tiết kiệm sức lao động, tiết kiệm thì giờ, tiết kiệm tiền của của dân, của nước, của bản thân, không xa xỉ, không hoang phí; “Liêm” tức là trong sạch, không tham lam, luôn tôn trọng của công và của dân; “Chính” nghĩa là không tà, nghĩa là thẳng thắn, đứng đắn. Bốn đức tính ấy gắn bó chặt chẽ với nhau như bốn mùa của trời, bốn phương của đất: thiếu một mùa thì không thành trời, thiếu một phương thì không thành đất, thiếu một đức thì không thành người.",
          questions: [
            {
              id: "ck311-r1-q1",
              level: "Nhận biết",
              question:
                "Trong đoạn trích, Hồ Chí Minh ví bốn đức tính “Cần, kiệm, liêm, chính” với hình ảnh nào?",
              options: [
                "Bốn mùa của trời, bốn phương của đất",
                "Nguồn của sông, gốc của cây",
                "Hai cánh của một con chim",
                "Ngọc càng mài càng sáng",
              ],
              correct: 0,
              explanation:
                "Đoạn trích dẫn nguyên văn so sánh của Hồ Chí Minh: bốn đức tính gắn bó như bốn mùa của trời, bốn phương của đất, thiếu một đức thì không thành người.",
            },
            {
              id: "ck311-r1-q2",
              level: "Thông hiểu",
              question:
                "Theo tư tưởng Hồ Chí Minh, “Kiệm” KHÔNG bao gồm biểu hiện nào sau đây?",
              options: [
                "Tiết kiệm thì giờ và sức lao động",
                "Tiết kiệm tiền của của dân, của nước và bản thân",
                "Bủn xỉn, keo kiệt, việc đáng làm cũng không chi tiêu",
                "Không xa xỉ, không hoang phí, không bừa bãi",
              ],
              correct: 2,
              explanation:
                "Hồ Chí Minh luôn nhấn mạnh \"Kiệm\" không phải là bủn xỉn, keo kiệt — khi có việc ích lợi cho đồng bào, Tổ quốc thì dù tốn bao nhiêu cũng vui lòng.",
            },
            {
              id: "ck311-r1-q3",
              level: "Vận dụng",
              question:
                "Cụm từ “Chí công vô tư” trong hệ thống chuẩn mực đạo đức Hồ Chí Minh có ý nghĩa cốt lõi là:",
              options: [
                "Phủ nhận mọi lợi ích chính đáng của cá nhân",
                "Hoàn toàn vì lợi ích chung, không vì tư lợi, công bằng, công tâm, quét sạch chủ nghĩa cá nhân",
                "Chỉ áp dụng đối với cán bộ giữ chức vụ lãnh đạo cấp cao",
                "Tách rời hoàn toàn khỏi bốn đức tính cần, kiệm, liêm, chính",
              ],
              correct: 1,
              explanation:
                "Chí công vô tư là sự nối tiếp và phát triển của cần, kiệm, liêm, chính — đặt lợi ích chung lên trên hết, công tâm, chống chủ nghĩa cá nhân.",
            },
          ],
        },
        {
          id: "ck311-r2",
          chapter: "Chương 5",
          passage:
            "Theo Hồ Chí Minh, đại đoàn kết toàn dân tộc không phải là khẩu hiệu chung chung mà phải được tổ chức thành một khối vững chắc trong Mặt trận dân tộc thống nhất. Chủ thể của khối đại đoàn kết là toàn thể nhân dân Việt Nam yêu nước, không phân biệt giai cấp, dân tộc, tôn giáo, đảng phái, trong nước hay kiều bào ở nước ngoài; trong đó, liên minh công nhân – nông dân – trí thức giữ vai trò là nền tảng. Mặt trận dân tộc thống nhất phải đặt dưới sự lãnh đạo của Đảng Cộng sản Việt Nam, hoạt động theo nguyên tắc hiệp thương dân chủ, đoàn kết lâu dài, chặt chẽ, chân thành, thân ái giúp đỡ nhau cùng tiến bộ.",
          questions: [
            {
              id: "ck311-r2-q1",
              level: "Nhận biết",
              question:
                "Theo đoạn trích, hình thức tổ chức của khối đại đoàn kết toàn dân tộc là:",
              options: [
                "Mặt trận dân tộc thống nhất",
                "Quốc hội nước Cộng hòa xã hội chủ nghĩa Việt Nam",
                "Hệ thống tòa án nhân dân các cấp",
                "Các hiệp hội doanh nghiệp tư nhân",
              ],
              correct: 0,
              explanation:
                "Mặt trận dân tộc thống nhất (hiện nay là Mặt trận Tổ quốc Việt Nam) là hình thức tổ chức của khối đại đoàn kết toàn dân tộc.",
            },
            {
              id: "ck311-r2-q2",
              level: "Thông hiểu",
              question:
                "Trong khối đại đoàn kết toàn dân tộc, sự khác nhau giữa “Chủ thể” và “Nền tảng” là:",
              options: [
                "Chủ thể là liên minh công–nông–trí thức; Nền tảng là toàn thể nhân dân",
                "Chủ thể là toàn thể nhân dân; Nền tảng là liên minh công–nông–trí thức",
                "Chủ thể và nền tảng đều chỉ bao gồm giai cấp công nhân",
                "Chủ thể là các đảng phái chính trị; Nền tảng là kiều bào ở nước ngoài",
              ],
              correct: 1,
              explanation:
                "Chủ thể/lực lượng là toàn thể nhân dân; còn nền tảng của khối đại đoàn kết toàn dân tộc là liên minh công nhân – nông dân – trí thức.",
            },
            {
              id: "ck311-r2-q3",
              level: "Vận dụng",
              question:
                "Nguyên tắc “hiệp thương dân chủ” trong hoạt động của Mặt trận dân tộc thống nhất đòi hỏi:",
              options: [
                "Đảng ra mệnh lệnh hành chính áp đặt trực tiếp cho mọi thành viên Mặt trận",
                "Mọi vấn đề của Mặt trận phải được đem ra bàn bạc công khai, bình đẳng để đi đến nhất trí chung",
                "Chỉ lấy ý kiến của tầng lớp có đa số phiếu tuyệt đối và bỏ qua nhóm thiểu số",
                "Không cần sự lãnh đạo định hướng của Đảng Cộng sản",
              ],
              correct: 1,
              explanation:
                "Hiệp thương dân chủ bảo đảm mọi thành viên trong Mặt trận được trao đổi công khai, bình đẳng, tôn trọng lợi ích chính đáng khác nhau để đi tới đồng thuận chung.",
            },
          ],
        },
        {
          id: "ck311-r3",
          chapter: "Chương 4",
          passage:
            "Trong tư tưởng Hồ Chí Minh, Nhà nước Việt Nam mới là Nhà nước dân chủ — Nhà nước của nhân dân, do nhân dân và vì nhân dân. Nhà nước của nhân dân là Nhà nước mà tất cả mọi quyền lực trong Nhà nước và trong xã hội đều thuộc về nhân dân; nhân dân là chủ thể tối cao của quyền lực nhà nước. Nhà nước do nhân dân là Nhà nước do nhân dân lập nên sau thắng lợi của sự nghiệp cách mạng, do nhân dân bầu ra đại diện của mình, nhân dân ủng hộ, giúp đỡ, đóng thuế để Nhà nước hoạt động, đồng thời nhân dân có quyền kiểm soát, giám sát và bãi miễn nếu đại biểu không xứng đáng. Nhà nước vì nhân dân là Nhà nước lấy lợi ích chính đáng của nhân dân làm mục tiêu phục vụ duy nhất.",
          questions: [
            {
              id: "ck311-r3-q1",
              level: "Nhận biết",
              question:
                "Theo đoạn trích, nội dung cốt lõi của “Nhà nước của nhân dân” là:",
              options: [
                "Tất cả mọi quyền lực trong Nhà nước và trong xã hội đều thuộc về nhân dân",
                "Cán bộ nhà nước được hưởng đặc quyền đặc lợi cao hơn nhân dân",
                "Nhân dân chỉ có nghĩa vụ đóng thuế mà không có quyền giám sát",
                "Quyền lực nhà nước thuộc về riêng một nhóm tầng lớp tinh hoa",
              ],
              correct: 0,
              explanation:
                "Nhà nước của nhân dân khẳng định nhân dân là chủ thể tối cao của mọi quyền lực trong Nhà nước và xã hội.",
            },
            {
              id: "ck311-r3-q2",
              level: "Thông hiểu",
              question:
                "Quyền nào của nhân dân thể hiện rõ nhất bản chất “Nhà nước do nhân dân” trong đoạn trích?",
              options: [
                "Quyền bầu cử đại biểu, kiểm soát, giám sát và bãi miễn đại biểu không xứng đáng",
                "Quyền tự ý đặt ra luật riêng ở từng địa phương",
                "Quyền miễn trừ hoàn toàn trách nhiệm trước pháp luật",
                "Quyền phủ nhận vai trò quản lý xã hội của Nhà nước",
              ],
              correct: 0,
              explanation:
                "Nhà nước do nhân dân lập nên, ủng hộ và kiểm soát; nhân dân có quyền bầu và bãi miễn những đại biểu không còn xứng đáng với sự tín nhiệm.",
            },
            {
              id: "ck311-r3-q3",
              level: "Vận dụng",
              question:
                "Trong Nhà nước vì nhân dân theo Hồ Chí Minh, mối quan hệ giữa cán bộ nhà nước với nhân dân được xác định là:",
              options: [
                "Cán bộ là “quan cách mạng” đứng trên nhân dân",
                "Cán bộ vừa là người lãnh đạo, hướng dẫn, vừa là “công bộc”, người đầy tớ trung thành của nhân dân",
                "Cán bộ làm việc theo cảm tính, không cần tuân theo pháp luật",
                "Cán bộ chỉ phục vụ lợi ích của cơ quan mình công tác",
              ],
              correct: 1,
              explanation:
                "Hồ Chí Minh căn dặn các cơ quan của Chính phủ từ toàn quốc đến các làng đều là công bộc của dân — việc gì lợi cho dân phải hết sức làm, việc gì hại cho dân phải hết sức tránh.",
            },
          ],
        },
      ],
      part3: {
        chapter: "Chương 4",
        prompt:
          "Trình bày thực tế công tác phòng, chống các tiêu cực trong Đảng hiện nay (nêu ví dụ cụ thể từ báo chí chính thống) và rút ra bài học cho bản thân.",
        rubric: [
          {
            id: "r1",
            label:
              "Nêu đúng quan điểm Hồ Chí Minh về phòng, chống tiêu cực (kiên quyết quét sạch “giặc nội xâm” tham ô, lãng phí, quan liêu; không có vùng cấm).",
            points: 0.75,
          },
          {
            id: "r2",
            label:
              "Trình bày thực tế phòng, chống tiêu cực kèm 2–3 ví dụ cụ thể từ báo chí chính thống (vụ Việt Á, chuyến bay giải cứu, đại án Vạn Thịnh Phát / Tân Hoàng Minh).",
            points: 1.0,
          },
          {
            id: "r3",
            label:
              "Rút ra bài học trung thực, liêm chính cụ thể cho sinh viên trong ~250 từ.",
            points: 0.75,
          },
        ],
        sampleAnswer:
          "Thấm nhuần tư tưởng Hồ Chí Minh về kiên quyết chống “giặc nội xâm” (tham ô, lãng phí, quan liêu), công tác phòng, chống tham nhũng, tiêu cực của Đảng và Nhà nước ta những năm gần đây đã được triển khai quyết liệt, đồng bộ theo phương châm “không có vùng cấm, không có ngoại lệ”.\n\nThực tế được báo chí chính thống (Báo Nhân Dân, VTV, Tuổi Trẻ) đăng tải rộng rãi qua nhiều đại án lớn đã bị phanh phui và xét xử nghiêm minh: tiêu biểu như vụ án nâng khống giá kit xét nghiệm Việt Á, vụ án “chuyến bay giải cứu” trong đại dịch Covid-19, hay các đại án kinh tế – tài chính như Vạn Thịnh Phát, FLC, Tân Hoàng Minh liên quan đến nhiều cán bộ, kể cả cán bộ cấp cao. Việc xử lý nghiêm minh cả về kỷ luật Đảng lẫn pháp luật Nhà nước, thu hồi hàng chục nghìn tỷ đồng tài sản thất thoát cho thấy quyết tâm làm trong sạch bộ máy và củng cố niềm tin của nhân dân. Từ thực tiễn đó, bản thân tôi rút ra bài học sâu sắc về giữ gìn đức tính liêm chính, trung thực ngay từ những việc nhỏ trên ghế nhà trường như không gian lận thi cử, minh bạch trong hoạt động tập thể và kiên quyết nói không với hành vi tiêu cực.",
      },
    },

    // =========================================================================
    // 7F. CUỐI KỲ — MÃ ĐỀ 312 (Trọng tâm Đề cương SGU 2324 — UNESCO & Di chúc 1969)
    // =========================================================================
    {
      id: "ck-312",
      origin: "simulated",
      originBadge: "Đề luyện mô phỏng",
      originNote:
        "Đề luyện tập mô phỏng biên soạn bám sát Giáo trình TTHCM (2021) & đề cương SGU 2023–2024 (Di chúc 1969, Phật giáo, Đảng là đạo đức văn minh & slide tự luận UNESCO 1987).",
      code: "TTHCM 312",
      shortTitle: "Mã đề 312 (Luyện SGU 2324 — UNESCO, Di chúc & NNPQ)",
      examHeader: "ĐỀ THI KẾT THÚC HỌC PHẦN",
      semester: "Đề luyện chuẩn đề cương SGU 2023–2024 — Số 12",
      type: "final",
      durationMinutes: 60,
      part1PointsEach: 0.5,
      part2PointPattern: [0.5, 0.5, 0.5],
      part3Points: 2.5,
      essayWordLimit: 250,
      description:
        "Đề luyện phủ đủ 6 chương tổng hợp theo đề cương SGU 2023–2024 (Di chúc 1969, tinh hoa Phật giáo/Lão giáo, Mặt trận Liên Việt, Đảng là đạo đức văn minh) và tự luận UNESCO 1987.",
      part1: [
        {
          id: "ck312-p1-1",
          chapter: "Chương 1",
          question:
            "Nguyên tắc phương pháp luận nào đòi hỏi khi nghiên cứu tư tưởng Hồ Chí Minh phải đặt các quan điểm của Người vào đúng bối cảnh lịch sử, không gian và thời gian cụ thể?",
          options: [
            "Quan điểm lịch sử – cụ thể",
            "Quan điểm kế thừa và phát triển",
            "Thống nhất tính đảng và tính khoa học",
            "Quan điểm toàn diện và hệ thống",
          ],
          correct: 0,
          explanation:
            "Quan điểm lịch sử – cụ thể yêu cầu xem xét các luận điểm của Hồ Chí Minh gắn chặt với điều kiện lịch sử, không gian và thời gian cụ thể khi luận điểm đó ra đời.",
        },
        {
          id: "ck312-p1-2",
          chapter: "Chương 2",
          question:
            "Trong quá trình tiếp thu tinh hoa văn hóa phương Đông, Hồ Chí Minh tiếp thu mặt tích cực nào từ Phật giáo?",
          options: [
            "Tư tưởng vị tha, từ bi, bác ái, cứu khổ cứu nạn, thương người như thể thương thân",
            "Chủ trương tuyệt đối thoát ly đời sống thực tiễn xã hội",
            "Hệ thống tam cương, ngũ thường phong kiến",
            "Học thuyết phân chia đẳng cấp xã hội cố định",
          ],
          correct: 0,
          explanation:
            "Hồ Chí Minh tiếp thu tinh thần vị tha, từ bi, bác ái, cứu khổ cứu nạn, nếp sống giản dị, thanh bạch và tinh thần bình đẳng, chống phân biệt đẳng cấp của Phật giáo.",
        },
        {
          id: "ck312-p1-3",
          chapter: "Chương 3",
          question:
            "Theo Hồ Chí Minh, yếu tố nào là điều kiện bảo đảm vững chắc nhất cho nền độc lập dân tộc thực sự và lâu dài?",
          options: [
            "Tiến lên chủ nghĩa xã hội",
            "Duy trì nền kinh tế tự cung tự cấp khép kín",
            "Phụ thuộc hoàn toàn vào liên minh quân sự nước ngoài",
            "Chỉ tập trung phát triển ngoại giao mà bỏ qua nội lực kinh tế",
          ],
          correct: 0,
          explanation:
            "Trong mối quan hệ biện chứng giữa độc lập dân tộc và CNXH: độc lập dân tộc là tiền đề tiến lên CNXH, còn CNXH là điều kiện bảo đảm vững chắc nhất cho độc lập dân tộc.",
        },
        {
          id: "ck312-p1-4",
          chapter: "Chương 4",
          question:
            "Câu nói nổi tiếng “Đảng ta là đạo đức, là văn minh” được Chủ tịch Hồ Chí Minh khẳng định nhân dịp nào?",
          options: [
            "Hội nghị thành lập Đảng năm 1930",
            "Lễ kỷ niệm 30 năm ngày thành lập Đảng năm 1960",
            "Lễ đọc Tuyên ngôn Độc lập năm 1945",
            "Đại hội đại biểu toàn quốc lần thứ II năm 1951",
          ],
          correct: 1,
          explanation:
            "Tại Lễ kỷ niệm 30 năm ngày thành lập Đảng (1960), Hồ Chí Minh khẳng định: \"Đảng ta là đạo đức, là văn minh, là thống nhất, độc lập, là hòa bình ấm no\".",
        },
        {
          id: "ck312-p1-5",
          chapter: "Chương 5",
          question:
            "Tháng 3/1951, Mặt trận Việt Minh hợp nhất với Hội Liên hiệp Quốc dân Việt Nam thành tổ chức nào?",
          options: [
            "Mặt trận Dân chủ Đông Dương",
            "Mặt trận Liên Việt",
            "Mặt trận Dân tộc Giải phóng miền Nam Việt Nam",
            "Hội Phản đế đồng minh",
          ],
          correct: 1,
          explanation:
            "Tháng 3/1951, Việt Minh và Liên Việt hợp nhất thành Mặt trận Liên Việt nhằm tăng cường khối đại đoàn kết toàn dân trong kháng chiến chống thực dân Pháp.",
        },
        {
          id: "ck312-p1-6",
          chapter: "Chương 6",
          question:
            "Trong bản Di chúc (1969), Chủ tịch Hồ Chí Minh căn dặn công việc nào là “rất quan trọng và rất cần thiết” cho tương lai đất nước?",
          options: [
            "Bồi dưỡng thế hệ cách mạng cho đời sau",
            "Chỉ tập trung phát triển công nghiệp nặng trong 5 năm",
            "Xây dựng nhiều công trình tưởng niệm quy mô lớn",
            "Hạn chế giao lưu khoa học – kỹ thuật với thế giới",
          ],
          correct: 0,
          explanation:
            "Trong Di chúc, Bác căn dặn: \"Bồi dưỡng thế hệ cách mạng cho đời sau là một việc rất quan trọng và rất cần thiết\".",
        },
      ],
      part2: [
        {
          id: "ck312-r1",
          chapter: "Chương 6",
          passage:
            "Hồ Chí Minh đặc biệt coi trọng chuẩn mực “Cần, kiệm, liêm, chính, chí công vô tư” và coi đó là nền tảng của đời sống mới, của thi đua ái quốc. Người giải thích: “Cần” tức là siêng năng, chăm chỉ, cố gắng dẻo dai, làm việc có kế hoạch, sáng tạo, có năng suất cao; “Kiệm” tức là tiết kiệm sức lao động, tiết kiệm thì giờ, tiết kiệm tiền của của dân, của nước, của bản thân, không xa xỉ, không hoang phí; “Liêm” tức là trong sạch, không tham lam, luôn tôn trọng của công và của dân; “Chính” nghĩa là không tà, nghĩa là thẳng thắn, đứng đắn. Bốn đức tính ấy gắn bó chặt chẽ với nhau như bốn mùa của trời, bốn phương của đất: thiếu một mùa thì không thành trời, thiếu một phương thì không thành đất, thiếu một đức thì không thành người.",
          questions: [
            {
              id: "ck312-r1-q1",
              level: "Nhận biết",
              question:
                "Trong đoạn trích, Hồ Chí Minh ví bốn đức tính “Cần, kiệm, liêm, chính” với hình ảnh nào?",
              options: [
                "Bốn mùa của trời, bốn phương của đất",
                "Nguồn của sông, gốc của cây",
                "Hai cánh của một con chim",
                "Ngọc càng mài càng sáng",
              ],
              correct: 0,
              explanation:
                "Hồ Chí Minh ví bốn đức tính ấy gắn bó chặt chẽ như bốn mùa của trời, bốn phương của đất.",
            },
            {
              id: "ck312-r1-q2",
              level: "Thông hiểu",
              question:
                "Theo tư tưởng Hồ Chí Minh, “Kiệm” KHÔNG bao gồm biểu hiện nào sau đây?",
              options: [
                "Tiết kiệm thì giờ và sức lao động",
                "Tiết kiệm tiền của của dân, của nước và bản thân",
                "Bủn xỉn, keo kiệt, việc đáng làm cũng không chi tiêu",
                "Không xa xỉ, không hoang phí, không bừa bãi",
              ],
              correct: 2,
              explanation:
                "Kiệm là tiết kiệm hợp lý, không xa xỉ hoang phí, hoàn toàn không phải bủn xỉn, keo kiệt.",
            },
            {
              id: "ck312-r1-q3",
              level: "Vận dụng",
              question:
                "Cụm từ “Chí công vô tư” trong hệ thống chuẩn mực đạo đức Hồ Chí Minh có ý nghĩa cốt lõi là:",
              options: [
                "Phủ nhận mọi lợi ích chính đáng của cá nhân",
                "Hoàn toàn vì lợi ích chung, không vì tư lợi, công bằng, công tâm, quét sạch chủ nghĩa cá nhân",
                "Chỉ áp dụng đối với cán bộ giữ chức vụ lãnh đạo cấp cao",
                "Tách rời hoàn toàn khỏi bốn đức tính cần, kiệm, liêm, chính",
              ],
              correct: 1,
              explanation:
                "Chí công vô tư là đặt lợi ích chung lên trên lợi ích riêng, công tâm, quét sạch chủ nghĩa cá nhân.",
            },
          ],
        },
        {
          id: "ck312-r2",
          chapter: "Chương 4",
          passage:
            "Trong tư tưởng Hồ Chí Minh, Nhà nước Việt Nam mới là Nhà nước dân chủ — Nhà nước của nhân dân, do nhân dân và vì nhân dân. Nhà nước của nhân dân là Nhà nước mà tất cả mọi quyền lực trong Nhà nước và trong xã hội đều thuộc về nhân dân; nhân dân là chủ thể tối cao của quyền lực nhà nước. Nhà nước do nhân dân là Nhà nước do nhân dân lập nên sau thắng lợi của sự nghiệp cách mạng, do nhân dân bầu ra đại diện của mình, nhân dân ủng hộ, giúp đỡ, đóng thuế để Nhà nước hoạt động, đồng thời nhân dân có quyền kiểm soát, giám sát và bãi miễn nếu đại biểu không xứng đáng. Nhà nước vì nhân dân là Nhà nước lấy lợi ích chính đáng của nhân dân làm mục tiêu phục vụ duy nhất.",
          questions: [
            {
              id: "ck312-r2-q1",
              level: "Nhận biết",
              question:
                "Theo đoạn trích, nội dung cốt lõi của “Nhà nước của nhân dân” là:",
              options: [
                "Tất cả mọi quyền lực trong Nhà nước và trong xã hội đều thuộc về nhân dân",
                "Cán bộ nhà nước được hưởng đặc quyền đặc lợi cao hơn nhân dân",
                "Nhân dân chỉ có nghĩa vụ đóng thuế mà không có quyền giám sát",
                "Quyền lực nhà nước thuộc về riêng một nhóm tầng lớp tinh hoa",
              ],
              correct: 0,
              explanation:
                "Nhà nước của nhân dân khẳng định mọi quyền lực đều thuộc về nhân dân.",
            },
            {
              id: "ck312-r2-q2",
              level: "Thông hiểu",
              question:
                "Quyền nào của nhân dân thể hiện rõ nhất bản chất “Nhà nước do nhân dân” trong đoạn trích?",
              options: [
                "Quyền bầu cử đại biểu, kiểm soát, giám sát và bãi miễn đại biểu không xứng đáng",
                "Quyền tự ý đặt ra luật riêng ở từng địa phương",
                "Quyền miễn trừ hoàn toàn trách nhiệm trước pháp luật",
                "Quyền phủ nhận vai trò quản lý xã hội của Nhà nước",
              ],
              correct: 0,
              explanation:
                "Nhân dân bầu ra đại biểu, ủng hộ, giám sát và có quyền bãi miễn nếu đại biểu không xứng đáng.",
            },
            {
              id: "ck312-r2-q3",
              level: "Vận dụng",
              question:
                "Trong Nhà nước vì nhân dân theo Hồ Chí Minh, mối quan hệ giữa cán bộ nhà nước với nhân dân được xác định là:",
              options: [
                "Cán bộ là “quan cách mạng” đứng trên nhân dân",
                "Cán bộ vừa là người lãnh đạo, hướng dẫn, vừa là “công bộc”, người đầy tớ trung thành của nhân dân",
                "Cán bộ làm việc theo cảm tính, không cần tuân theo pháp luật",
                "Cán bộ chỉ phục vụ lợi ích của cơ quan mình công tác",
              ],
              correct: 1,
              explanation:
                "Cán bộ nhà nước là công bộc của dân, tận tâm phục vụ lợi ích chính đáng của nhân dân.",
            },
          ],
        },
        {
          id: "ck312-r3",
          chapter: "Chương 5",
          passage:
            "Theo Hồ Chí Minh, đại đoàn kết toàn dân tộc không phải là khẩu hiệu chung chung mà phải được tổ chức thành một khối vững chắc trong Mặt trận dân tộc thống nhất. Chủ thể của khối đại đoàn kết là toàn thể nhân dân Việt Nam yêu nước, không phân biệt giai cấp, dân tộc, tôn giáo, đảng phái, trong nước hay kiều bào ở nước ngoài; trong đó, liên minh công nhân – nông dân – trí thức giữ vai trò là nền tảng. Mặt trận dân tộc thống nhất phải đặt dưới sự lãnh đạo của Đảng Cộng sản Việt Nam, hoạt động theo nguyên tắc hiệp thương dân chủ, đoàn kết lâu dài, chặt chẽ, chân thành, thân ái giúp đỡ nhau cùng tiến bộ.",
          questions: [
            {
              id: "ck312-r3-q1",
              level: "Nhận biết",
              question:
                "Theo đoạn trích, hình thức tổ chức của khối đại đoàn kết toàn dân tộc là:",
              options: [
                "Mặt trận dân tộc thống nhất",
                "Quốc hội nước Cộng hòa xã hội chủ nghĩa Việt Nam",
                "Hệ thống tòa án nhân dân các cấp",
                "Các hiệp hội doanh nghiệp tư nhân",
              ],
              correct: 0,
              explanation:
                "Mặt trận dân tộc thống nhất là hình thức tổ chức của khối đại đoàn kết toàn dân tộc.",
            },
            {
              id: "ck312-r3-q2",
              level: "Thông hiểu",
              question:
                "Trong khối đại đoàn kết toàn dân tộc, sự khác nhau giữa “Chủ thể” và “Nền tảng” là:",
              options: [
                "Chủ thể là liên minh công–nông–trí thức; Nền tảng là toàn thể nhân dân",
                "Chủ thể là toàn thể nhân dân; Nền tảng là liên minh công–nông–trí thức",
                "Chủ thể và nền tảng đều chỉ bao gồm giai cấp công nhân",
                "Chủ thể là các đảng phái chính trị; Nền tảng là kiều bào ở nước ngoài",
              ],
              correct: 1,
              explanation:
                "Chủ thể là toàn thể nhân dân; nền tảng là liên minh công – nông – trí thức.",
            },
            {
              id: "ck312-r3-q3",
              level: "Vận dụng",
              question:
                "Nguyên tắc “hiệp thương dân chủ” trong hoạt động của Mặt trận dân tộc thống nhất đòi hỏi:",
              options: [
                "Đảng ra mệnh lệnh hành chính áp đặt trực tiếp cho mọi thành viên Mặt trận",
                "Mọi vấn đề của Mặt trận phải được đem ra bàn bạc công khai, bình đẳng để đi đến nhất trí chung",
                "Chỉ lấy ý kiến của tầng lớp có đa số phiếu tuyệt đối và bỏ qua nhóm thiểu số",
                "Không cần sự lãnh đạo định hướng của Đảng Cộng sản",
              ],
              correct: 1,
              explanation:
                "Hiệp thương dân chủ đòi hỏi bàn bạc công khai, bình đẳng để đi đến đồng thuận chung.",
            },
          ],
        },
      ],
      part3: {
        chapter: "Chương 6",
        prompt:
          "Năm 1987, tại sao UNESCO vinh danh Hồ Chí Minh là “Anh hùng giải phóng dân tộc và Nhà văn hóa kiệt xuất của Việt Nam”? Liên hệ ý nghĩa đối với thế hệ trẻ hiện nay.",
        rubric: [
          {
            id: "r1",
            label:
              "Giải thích lý do vinh danh “Anh hùng giải phóng dân tộc” (cống hiến trọn đời cho độc lập Việt Nam và cổ vũ phong trào giải phóng các dân tộc thuộc địa trên thế giới).",
            points: 0.75,
          },
          {
            id: "r2",
            label:
              "Giải thích lý do vinh danh “Nhà văn hóa kiệt xuất” (kết tinh truyền thống văn hóa Việt Nam và tinh hoa nhân loại; đóng góp to lớn về tư tưởng, giáo dục, đạo đức, nghệ thuật mang giá trị nhân văn).",
            points: 1.0,
          },
          {
            id: "r3",
            label:
              "Liên hệ ý nghĩa với thế hệ trẻ hôm nay (tự hào dân tộc, giữ gìn bản sắc Việt Nam và hội nhập văn hóa thế giới), gọn trong ~250 từ.",
            points: 0.75,
          },
        ],
        sampleAnswer:
          "Năm 1987, Đại hội đồng UNESCO thông qua Nghị quyết 24C/18.6.5 vinh danh Chủ tịch Hồ Chí Minh là “Anh hùng giải phóng dân tộc và Nhà văn hóa kiệt xuất của Việt Nam” bởi những đóng góp to lớn của Người mang tầm vóc cả dân tộc lẫn nhân loại.\n\nNgười là “Anh hùng giải phóng dân tộc” vì đã cống hiến trọn đời cho sự nghiệp giải phóng dân tộc Việt Nam, khai sinh nước Việt Nam Dân chủ Cộng hòa và góp phần quan trọng vào cuộc đấu tranh chung của các dân tộc bị áp bức trên thế giới vì hòa bình, độc lập dân tộc, dân chủ và tiến bộ xã hội. Người là “Nhà văn hóa kiệt xuất” vì tư tưởng, cuộc đời và sự nghiệp của Người là sự kết tinh rực rỡ truyền thống văn hóa hàng nghìn năm của dân tộc Việt Nam hòa quyện với tinh hoa văn hóa phương Đông và phương Tây; những đóng góp về giáo dục, văn hóa, nghệ thuật và đạo đức của Người thấm đượm tinh thần nhân văn, khoan dung và khát vọng tự do cho con người. Sự tôn vinh của cộng đồng quốc tế khơi dậy trong tôi niềm tự hào sâu sắc và nhắc nhở thế hệ trẻ hôm nay phải biết trân trọng, giữ gìn bản sắc văn hóa dân tộc trong khi chủ động học hỏi tinh hoa nhân loại để quảng bá giá trị Việt Nam ra thế giới.",
      },
    },

    // =========================================================================
    // 7G. CUỐI KỲ — MÃ ĐỀ 313 (Đề luyện mô phỏng · theo SĐTD Chương 1–6 #1)
    // =========================================================================
    {
      id: "ck-313",
      origin: "simulated",
      originBadge: "Đề luyện mô phỏng · theo SĐTD Chương 1–6",
      originNote:
        "Đề luyện mô phỏng theo SĐTD Chương 1–6 (không phải tờ đề in sẵn của trường) — biên soạn bám sát 6 nhánh còn thiếu trong 6 file Sơ đồ tư duy giảng viên SGU + tự luận slide Chương 3.",
      code: "TTHCM 313",
      shortTitle: "Mã đề 313 (Mô phỏng · theo SĐTD Chương 1–6 #1)",
      examHeader: "ĐỀ THI KẾT THÚC HỌC PHẦN",
      semester: "Đề luyện mô phỏng · theo SĐTD Chương 1–6 (Số 13)",
      type: "final",
      durationMinutes: 60,
      part1PointsEach: 0.5,
      part2PointPattern: [0.5, 0.5, 0.5],
      part3Points: 2.5,
      essayWordLimit: 250,
      description:
        "Phủ kín 6 nhánh còn thiếu trong Sơ đồ tư duy Chương 1–6: PP nghiên cứu cụ thể, Chúa Giêsu/VH phương Tây, 4 đặc trưng XHCN, Tập thể lãnh đạo cá nhân phụ trách, 3 phương thức đại đoàn kết, Văn hóa phục vụ quần chúng.",
      part1: [
        {
          id: "ck313-p1-1",
          chapter: "Chương 1",
          question:
            "Theo Sơ đồ tư duy Chương 1 và giáo trình, ba nhóm phương pháp nghiên cứu cụ thể trong nghiên cứu Tư tưởng Hồ Chí Minh là:",
          options: [
            "Phương pháp logic – lịch sử; phân tích văn bản kết hợp nghiên cứu thực tiễn; phương pháp chuyên ngành, liên ngành",
            "Phương pháp phỏng vấn sâu; thống kê định lượng; thực nghiệm phòng thí nghiệm",
            "Phương pháp diễn dịch thuần túy; đọc thuộc lòng văn kiện; tách rời thực tiễn",
            "Chỉ sử dụng phương pháp lịch sử mà không cần phương pháp logic",
          ],
          correct: 0,
          explanation:
            "Trên SO DO CHUONG 1.pptx, mục \"Một số PPNC cụ thể\" gồm đúng 3 nhóm: (1) PP logic, PP lịch sử và kết hợp 2 PP; (2) Phân tích văn bản kết hợp nghiên cứu thực tiễn; (3) PP chuyên ngành, liên ngành.",
        },
        {
          id: "ck313-p1-2",
          chapter: "Chương 2",
          question:
            "Trong quá trình tiếp thu tinh hoa văn hóa phương Tây, Hồ Chí Minh đánh giá cao ưu điểm lớn nhất của tôn giáo Chúa Giêsu (Thiên Chúa giáo) là gì?",
          options: [
            "Phương pháp làm việc biện chứng",
            "Lòng nhân ái cao cả",
            "Sự tu dưỡng đạo đức cá nhân",
            "Chính sách thích hợp với điều kiện nước ta",
          ],
          correct: 1,
          explanation:
            "Hồ Chí Minh từng khái quát ưu điểm 4 học thuyết lớn: Khổng Tử (tu dưỡng đạo đức cá nhân), Giêsu (lòng nhân ái cao cả), Mác (phương pháp làm việc biện chứng), Tôn Trung Sơn (chính sách thích hợp với điều kiện nước ta).",
        },
        {
          id: "ck313-p1-3",
          chapter: "Chương 3",
          question:
            "Theo Sơ đồ tư duy Chương 3 và giáo trình Tư tưởng Hồ Chí Minh, xã hội xã hội chủ nghĩa được khái quát qua bao nhiêu đặc trưng cơ bản?",
          options: [
            "2 đặc trưng cơ bản",
            "3 đặc trưng cơ bản",
            "4 đặc trưng cơ bản",
            "6 đặc trưng cơ bản",
          ],
          correct: 2,
          explanation:
            "Theo SĐTD CHƯƠNG 3.pptx và giáo trình (2021), XH XHCN có 4 đặc trưng cơ bản: (1) Về chính trị (chế độ dân chủ); (2) Về kinh tế (phát triển cao, LLSX hiện đại, công hữu TLSX chủ yếu); (3) Về văn hóa–đạo đức–XH (trình độ phát triển cao, công bằng, hợp lý); (4) Về chủ thể xây dựng (sự nghiệp của chính nhân dân dưới sự lãnh đạo của Đảng).",
        },
        {
          id: "ck313-p1-4",
          chapter: "Chương 4",
          question:
            "Trong các nguyên tắc tổ chức, sinh hoạt Đảng theo tư tưởng Hồ Chí Minh, nguyên tắc nào gắn với luận điểm “Tập thể lãnh đạo là dân chủ, cá nhân phụ trách là tập trung”?",
          options: [
            "Tập thể lãnh đạo, cá nhân phụ trách",
            "Tự phê bình và phê bình",
            "Đoàn kết thống nhất trong Đảng",
            "Kỷ luật nghiêm minh, tự giác",
          ],
          correct: 0,
          explanation:
            "Nguyên tắc \"Tập thể lãnh đạo, cá nhân phụ trách\" kết hợp trí tuệ tập thể (dân chủ) với trách nhiệm rạch ròi của từng cá nhân (tập trung), chống độc đoán chuyên quyền lẫn dựa dẫm ỷ lại.",
        },
        {
          id: "ck313-p1-5",
          chapter: "Chương 5",
          question:
            "Theo Sơ đồ tư duy Chương 5, ba phương thức xây dựng khối đại đoàn kết toàn dân tộc theo tư tưởng Hồ Chí Minh là:",
          options: [
            "Làm tốt công tác dân vận; thành lập đoàn thể, tổ chức của quần chúng; đoàn kết trong Mặt trận dân tộc thống nhất",
            "Ban hành mệnh lệnh hành chính; tăng thuế đồng loạt; kiểm soát thông tin",
            "Chỉ dựa vào cơ quan công quyền; hạn chế tổ chức quần chúng; tách rời Mặt trận",
            "Tổ chức bầu cử hằng năm; hợp tác thương mại; phát triển du lịch",
          ],
          correct: 0,
          explanation:
            "Mục 5 trên SĐTD CHƯƠNG 5.pptx nêu đúng 3 phương thức: (1) Làm tốt công tác dân vận; (2) Thành lập đoàn thể, tổ chức của quần chúng; (3) Đoàn kết trong Mặt trận dân tộc thống nhất.",
        },
        {
          id: "ck313-p1-6",
          chapter: "Chương 6",
          question:
            "Theo tư tưởng Hồ Chí Minh, quan điểm “Văn hóa phục vụ quần chúng nhân dân” yêu cầu mọi hoạt động văn hóa phải:",
          options: [
            "Chỉ phục vụ một nhóm nhỏ nghệ sĩ và tầng lớp thượng lưu",
            "Trở về với cuộc sống thực tại của nhân dân, phản ánh tư tưởng và khát vọng của quần chúng, vì hạnh phúc của nhân dân",
            "Tách rời đời sống lao động sản xuất và đấu tranh của nhân dân",
            "Chỉ sao chép nguyên bản các trào lưu văn hóa bên ngoài",
          ],
          correct: 1,
          explanation:
            "Văn hóa phục vụ quần chúng nhân dân đòi hỏi sáng tạo văn hóa phải xuất phát từ đời sống nhân dân, dễ hiểu, thiết thực, nâng cao đời sống tinh thần và phục vụ lợi ích của đại đa số nhân dân.",
        },
      ],
      part2: [
        {
          id: "ck313-r1",
          chapter: "Chương 1 & 2",
          passage:
            "Nghiên cứu tư tưởng Hồ Chí Minh phải dựa trên nền tảng phương pháp luận của chủ nghĩa duy vật biện chứng và chủ nghĩa duy vật lịch sử, đồng thời vận dụng linh hoạt các phương pháp nghiên cứu cụ thể như kết hợp phương pháp logic với phương pháp lịch sử, phân tích văn bản kết hợp nghiên cứu thực tiễn và phương pháp chuyên ngành, liên ngành. Việc nghiên cứu sâu sắc giúp làm sáng rõ hai giá trị to lớn của tư tưởng Hồ Chí Minh: đối với cách mạng Việt Nam, đó là nền tảng tư tưởng, kim chỉ nam đưa cách mạng Việt Nam đi từ thắng lợi này đến thắng lợi khác; đối với sự phát triển tiến bộ của nhân loại, tư tưởng của Người đã mở ra cho các dân tộc thuộc địa con đường giải phóng dân tộc gắn liền với tiến bộ xã hội, góp phần tích cực vào cuộc đấu tranh vì độc lập dân tộc, dân chủ, hòa bình và hợp tác phát triển trên thế giới.",
          questions: [
            {
              id: "ck313-r1-q1",
              level: "Nhận biết",
              question:
                "Theo đoạn trích, nền tảng phương pháp luận chung của việc nghiên cứu Tư tưởng Hồ Chí Minh là:",
              options: [
                "Chủ nghĩa duy vật biện chứng và chủ nghĩa duy vật lịch sử",
                "Chủ nghĩa duy tâm khách quan và phương pháp kinh nghiệm",
                "Triết học phương Đông cổ đại",
                "Phương pháp thống kê xã hội học thuần túy",
              ],
              correct: 0,
              explanation:
                "Trên SO DO CHUONG 1.pptx, nền tảng PP luận nghiên cứu TTHCM là Chủ nghĩa duy vật biện chứng (CNDVBC) và Chủ nghĩa duy vật lịch sử (CNDVLS).",
            },
            {
              id: "ck313-r1-q2",
              level: "Thông hiểu",
              question:
                "Giá trị của Tư tưởng Hồ Chí Minh đối với cách mạng Việt Nam được đoạn trích khẳng định là:",
              options: [
                "Chỉ có giá trị lịch sử trong giai đoạn kháng chiến chống Pháp",
                "Là nền tảng tư tưởng, kim chỉ nam đưa cách mạng Việt Nam giành thắng lợi",
                "Chỉ áp dụng trong lĩnh vực văn học và nghệ thuật",
                "Là tài liệu tham khảo phụ trợ trong nghiên cứu lịch sử",
              ],
              correct: 1,
              explanation:
                "SĐTD CHƯƠNG 2.pptx mục III.1 khẳng định: Đối với CMVN, TTHCM đưa CMVN giành thắng lợi và là nền tảng tư tưởng, kim chỉ nam cho hành động của Đảng và dân tộc.",
            },
            {
              id: "ck313-r1-q3",
              level: "Vận dụng",
              question:
                "Đóng góp mang tầm vóc quốc tế nổi bật nhất của Tư tưởng Hồ Chí Minh đối với sự tiến bộ của nhân loại là:",
              options: [
                "Mở ra con đường giải phóng dân tộc cho các dân tộc thuộc địa gắn liền với độc lập, dân chủ và tiến bộ xã hội",
                "Xây dựng hệ thống thuộc địa mới tại châu Á",
                "Đề xướng học thuyết kinh tế thị trường tự do tuyệt đối",
                "Khôi phục trật tự phong kiến truyền thống phương Đông",
              ],
              correct: 0,
              explanation:
                "SĐTD CHƯƠNG 2.pptx mục III.2 nhấn mạnh: mở ra cho các dân tộc thuộc địa con đường giải phóng dân tộc và đóng góp vào cuộc đấu tranh vì độc lập dân tộc, dân chủ trên thế giới.",
            },
          ],
        },
        {
          id: "ck313-r2",
          chapter: "Chương 3",
          passage:
            "Mối quan hệ giữa độc lập dân tộc và chủ nghĩa xã hội là trục xuyên suốt trong tư tưởng Hồ Chí Minh. Thứ nhất, độc lập dân tộc là cơ sở, tiền đề để tiến lên chủ nghĩa xã hội: chỉ khi giành được độc lập, giải phóng dân tộc thì nhân dân mới có quyền tự quyết để xây dựng chế độ mới. Thứ hai, chủ nghĩa xã hội là điều kiện để bảo đảm nền độc lập dân tộc vững chắc: xây dựng thành công CNXH tạo ra tiềm lực kinh tế, chính trị, quốc phòng và hạnh phúc của nhân dân, giữ vững độc lập lâu dài. Để bảo đảm độc lập dân tộc gắn liền với chủ nghĩa xã hội, Hồ Chí Minh chỉ rõ ba điều kiện then chốt: phải bảo đảm vai trò lãnh đạo tuyệt đối của Đảng Cộng sản; phải củng cố và tăng cường khối đại đoàn kết toàn dân tộc mà nền tảng là liên minh công – nông; và phải đoàn kết, gắn bó chặt chẽ với cách mạng thế giới.",
          questions: [
            {
              id: "ck313-r2-q1",
              level: "Nhận biết",
              question:
                "Trong mối quan hệ giữa độc lập dân tộc và chủ nghĩa xã hội, vai trò của “độc lập dân tộc” là:",
              options: [
                "Cơ sở, tiền đề để tiến lên chủ nghĩa xã hội",
                "Kết quả phụ chỉ xuất hiện sau khi đã hoàn thành CNXH",
                "Yếu tố tách rời, không liên quan tới CNXH",
                "Mục tiêu tạm thời chỉ áp dụng trước năm 1945",
              ],
              correct: 0,
              explanation:
                "SĐTD CHƯƠNG 3.pptx mục III ghi rõ: ĐLDT là cơ sở, tiền đề để tiến lên CNXH.",
            },
            {
              id: "ck313-r2-q2",
              level: "Thông hiểu",
              question:
                "Vì sao Hồ Chí Minh khẳng định “chủ nghĩa xã hội là điều kiện để bảo đảm độc lập dân tộc vững chắc”?",
              options: [
                "Vì CNXH tạo tiềm lực kinh tế, chính trị, quốc phòng và đời sống ấm no, hạnh phúc cho nhân dân để bảo vệ độc lập lâu dài",
                "Vì tiến lên CNXH thì không cần lực lượng bảo vệ Tổ quốc",
                "Vì CNXH xóa bỏ hoàn toàn khái niệm chủ quyền quốc gia",
                "Vì các nước khác sẽ tự động bảo vệ độc lập thay cho nước ta",
              ],
              correct: 0,
              explanation:
                "Nếu độc lập mà dân vẫn đói nghèo, đất nước lạc hậu thì nền độc lập sẽ mong manh; chỉ có CNXH mới củng cố vững chắc tiềm lực mọi mặt của quốc gia.",
            },
            {
              id: "ck313-r2-q3",
              level: "Vận dụng",
              question:
                "Ba điều kiện cơ bản để bảo đảm độc lập dân tộc gắn liền với chủ nghĩa xã hội theo Hồ Chí Minh là:",
              options: [
                "Vai trò lãnh đạo của Đảng Cộng sản; khối đại đoàn kết toàn dân tộc (nền tảng công–nông); đoàn kết gắn bó với cách mạng thế giới",
                "Đa đảng đối lập; tư nhân hóa toàn bộ đất đai; cô lập đối ngoại",
                "Chỉ tập trung phát triển thương mại; dựa vào viện trợ quân sự nước ngoài; bỏ qua công tác tư tưởng",
                "Quân sự hóa toàn xã hội; xóa bỏ mọi di sản văn hóa dân tộc; đóng cửa biên giới",
              ],
              correct: 0,
              explanation:
                "Giáo trình Chương 3 mục III.3 và SĐTD CHƯƠNG 3.pptx xác định chính xác 3 điều kiện bảo đảm: vai trò lãnh đạo của Đảng, khối đại đoàn kết toàn dân và gắn bó với cách mạng thế giới.",
            },
          ],
        },
        {
          id: "ck313-r3",
          chapter: "Chương 4",
          passage:
            "Ngay sau khi Cách mạng Tháng Tám năm 1945 thành công, Hồ Chí Minh đã đặc biệt chăm lo xây dựng Nhà nước pháp quyền hợp hiến, hợp pháp. Trong phiên họp đầu tiên của Chính phủ lâm thời (ngày 3/9/1945), Người đề nghị tổ chức càng sớm càng hay cuộc Tổng tuyển cử với chế độ phổ thông đầu phiếu để lập nên Quốc hội và xây dựng Hiến pháp dân chủ. Ngày 6/1/1946, cuộc Tổng tuyển cử đầu tiên diễn ra thắng lợi trong cả nước; tiếp đó Quốc hội khóa I đã thông qua bản Hiến pháp đầu tiên năm 1946, đặt nền móng vững chắc cho Nhà nước hợp hiến, hợp pháp, thượng tôn pháp luật và pháp quyền nhân nghĩa của nước Việt Nam mới.",
          questions: [
            {
              id: "ck313-r3-q1",
              level: "Nhận biết",
              question:
                "Cuộc Tổng tuyển cử đầu tiên bầu Quốc hội nước Việt Nam Dân chủ Cộng hòa theo chế độ phổ thông đầu phiếu diễn ra vào ngày nào?",
              options: [
                "Ngày 2/9/1945",
                "Ngày 3/9/1945",
                "Ngày 6/1/1946",
                "Ngày 19/12/1946",
              ],
              correct: 2,
              explanation:
                "Ngày 6/1/1946 là ngày Tổng tuyển cử đầu tiên trong lịch sử dân tộc Việt Nam, khẳng định tính hợp hiến, hợp pháp của Nhà nước mới.",
            },
            {
              id: "ck313-r3-q2",
              level: "Thông hiểu",
              question:
                "Việc Hồ Chí Minh nhanh chóng tổ chức Tổng tuyển cử (1/1946) và ban hành Hiến pháp đầu tiên (11/1946) nhằm thực hiện yêu cầu nào trong xây dựng Nhà nước pháp quyền?",
              options: [
                "Xây dựng Nhà nước hợp hiến, hợp pháp, có cơ sở pháp lý vững chắc đại diện cho ý chí toàn dân",
                "Tạm thời hoãn việc xây dựng hệ thống pháp luật trong thời chiến",
                "Sao chép nguyên mẫu Hiến pháp phong kiến triều Nguyễn",
                "Chỉ nhằm phục vụ thủ tục ngoại giao hình thức",
              ],
              correct: 0,
              explanation:
                "Xây dựng Nhà nước hợp hiến, hợp pháp (mục II.2.a trên SĐTD CHƯƠNG 4.pptx) tạo tính chính danh vững chắc trong nước và trên trường quốc tế.",
            },
            {
              id: "ck313-r3-q3",
              level: "Vận dụng",
              question:
                "Ba nội dung cấu thành tư tưởng Hồ Chí Minh về Nhà nước pháp quyền (theo SĐTD Chương 4) gồm:",
              options: [
                "Nhà nước hợp hiến, hợp pháp; Nhà nước thượng tôn pháp luật; Nhà nước pháp quyền nhân nghĩa",
                "Nhà nước quân chủ lập hiến; Nhà nước tam quyền phân lập tuyệt đối; Nhà nước phi giai cấp",
                "Nhà nước chỉ quản lý bằng đức trị; không cần Hiến pháp; tập trung quyền lực tuyệt đối",
                "Nhà nước của giai cấp tư sản; Nhà nước đa đảng; Nhà nước hành chính mệnh lệnh",
              ],
              correct: 0,
              explanation:
                "SĐTD CHƯƠNG 4.pptx mục II.2 hệ thống rõ 3 nội dung: (a) Nhà nước hợp pháp, hợp hiến; (b) Nhà nước thượng tôn pháp luật; (c) Nhà nước pháp quyền nhân nghĩa.",
            },
          ],
        },
      ],
      part3: {
        chapter: "Chương 3",
        prompt:
          "So sánh điểm giống và khác nhau về điều kiện, đặc điểm xây dựng chủ nghĩa xã hội và con đường quá độ đi lên CNXH lúc sinh thời của Hồ Chí Minh với giai đoạn hiện nay ở Việt Nam?",
        rubric: [
          {
            id: "r1",
            label:
              "Chỉ ra điểm giống nhau cốt lõi (kiên định mục tiêu độc lập dân tộc gắn liền với CNXH, do Đảng lãnh đạo, nhân dân làm chủ, hướng tới dân giàu nước mạnh).",
            points: 0.75,
          },
          {
            id: "r2",
            label:
              "Phân tích rõ điểm khác nhau về bối cảnh lịch sử (thời HCM: chiến tranh, đất nước chia cắt, kinh tế bao cấp, có hệ thống XHCN; hiện nay: hòa bình thống nhất, kinh tế thị trường định hướng XHCN, hội nhập quốc tế và Cách mạng 4.0).",
            points: 1.0,
          },
          {
            id: "r3",
            label:
              "Rút ra ý nghĩa vận dụng sáng tạo và liên hệ trách nhiệm sinh viên trong ~250 từ.",
            points: 0.75,
          },
        ],
        sampleAnswer:
          "So sánh công cuộc xây dựng chủ nghĩa xã hội và thời kỳ quá độ lúc sinh thời Chủ tịch Hồ Chí Minh với giai đoạn hiện nay ở Việt Nam, có thể thấy rõ cả sự kế thừa nhất quán lẫn những biến đổi sâu sắc về bối cảnh.\n\nVề điểm giống nhau, cả hai giai đoạn đều kiên định mục tiêu độc lập dân tộc gắn liền với chủ nghĩa xã hội, đặt dưới sự lãnh đạo của Đảng Cộng sản Việt Nam, lấy nhân dân làm trung tâm và hướng tới dân giàu, nước mạnh, công bằng, hạnh phúc. Tuy nhiên, điểm khác biệt về điều kiện lịch sử rất rõ rệt: lúc sinh thời Hồ Chí Minh, đất nước còn bị chia cắt, miền Bắc vừa xây dựng CNXH vừa chi viện tiền tuyến miền Nam trong chiến tranh ác liệt, cơ chế kinh tế kế hoạch hóa tập trung và có sự viện trợ từ hệ thống XHCN thế giới. Ngược lại, Việt Nam hiện nay xây dựng CNXH trong điều kiện hòa bình, thống nhất, phát triển kinh tế thị trường định hướng XHCN, hội nhập kinh tế quốc tế sâu rộng và đối mặt trực tiếp với chuyển đổi số, trí tuệ nhân tạo cũng như cạnh tranh toàn cầu gay gắt. Sự so sánh ấy giúp tôi hiểu rõ cần vận dụng sáng tạo tư tưởng Hồ Chí Minh phù hợp thực tiễn mới, chủ động học tập công nghệ và đổi mới tư duy để đóng góp vào sự phát triển đất nước.",
      },
    },

    // =========================================================================
    // 7H. CUỐI KỲ — MÃ ĐỀ 314 (Đề luyện mô phỏng · theo SĐTD Chương 1–6 #2)
    // =========================================================================
    {
      id: "ck-314",
      origin: "simulated",
      originBadge: "Đề luyện mô phỏng · theo SĐTD Chương 1–6",
      originNote:
        "Đề luyện mô phỏng theo SĐTD Chương 1–6 (không phải tờ đề in sẵn của trường) — phủ nốt các chi tiết chốt trên 6 file Sơ đồ tư duy giảng viên SGU (Đảng là đạo đức 3 ND / văn minh 6 ND, Dân vận, VH–XH, tinh hoa VH phương Tây).",
      code: "TTHCM 314",
      shortTitle: "Mã đề 314 (Mô phỏng · theo SĐTD Chương 1–6 #2)",
      examHeader: "ĐỀ THI KẾT THÚC HỌC PHẦN",
      semester: "Đề luyện mô phỏng · theo SĐTD Chương 1–6 (Số 14)",
      type: "final",
      durationMinutes: 60,
      part1PointsEach: 0.5,
      part2PointPattern: [0.5, 0.5, 0.5],
      part3Points: 2.5,
      essayWordLimit: 250,
      description:
        "Bám sát trọn vẹn các nhánh còn lại trong Sơ đồ tư duy Chương 1–6: CNDVBC/CNDVLS, Giá trị TTHCM, Điều kiện ĐLDT–CNXH, Đảng là đạo đức (3) & văn minh (6), Dân vận và Văn hóa với Xã hội.",
      part1: [
        {
          id: "ck314-p1-1",
          chapter: "Chương 1",
          question:
            "Theo Sơ đồ tư duy Chương 1, cơ sở phương pháp luận chung của việc nghiên cứu Tư tưởng Hồ Chí Minh là:",
          options: [
            "Chủ nghĩa duy vật biện chứng và Chủ nghĩa duy vật lịch sử",
            "Phương pháp phân tích văn bản đơn thuần",
            "Phương pháp phỏng vấn xã hội học",
            "Triết học cổ điển Đức",
          ],
          correct: 0,
          explanation:
            "SO DO CHUONG 1.pptx xác định rõ cơ sở PP luận nghiên cứu là Chủ nghĩa duy vật biện chứng (CNDVBC) và Chủ nghĩa duy vật lịch sử (CNDVLS).",
        },
        {
          id: "ck314-p1-2",
          chapter: "Chương 2",
          question:
            "Trong quá trình tiếp thu tinh hoa văn hóa phương Tây, Hồ Chí Minh đã tìm hiểu tư tưởng dân chủ của các nhà khai sáng Pháp tiêu biểu nào?",
          options: [
            "Voltaire, Rousseau và Montesquieu",
            "Khổng Tử, Mạnh Tử và Lão Tử",
            "Găngđi và Tôn Trung Sơn",
            "Đức Phật và Mặc Tử",
          ],
          correct: 0,
          explanation:
            "SĐTD CHƯƠNG 2.pptx nêu rõ tinh hoa văn hóa phương Tây gồm tư tưởng dân chủ CM Pháp, Mỹ, lòng nhân ái của Chúa Giêsu và tư tưởng các nhà khai sáng phương Tây (Voltaire, Rousseau, Montesquieu).",
        },
        {
          id: "ck314-p1-3",
          chapter: "Chương 3",
          question:
            "Trong ba điều kiện bảo đảm độc lập dân tộc gắn liền với chủ nghĩa xã hội theo Hồ Chí Minh, điều kiện tiên quyết hàng đầu là:",
          options: [
            "Bảo đảm vai trò lãnh đạo tuyệt đối của Đảng Cộng sản trong suốt tiến trình cách mạng",
            "Phụ thuộc hoàn toàn vào vốn đầu tư trực tiếp nước ngoài",
            "Chờ đợi thắng lợi đồng loạt của tất cả các nước trên thế giới",
            "Tách rời nhiệm vụ phát triển kinh tế khỏi ổn định chính trị",
          ],
          correct: 0,
          explanation:
            "Vai trò lãnh đạo của Đảng Cộng sản Việt Nam là điều kiện tiên quyết hàng đầu bảo đảm cách mạng giữ vững định hướng độc lập dân tộc gắn liền với CNXH.",
        },
        {
          id: "ck314-p1-4",
          chapter: "Chương 4",
          question:
            "Theo Sơ đồ tư duy Chương 4 và giáo trình TTHCM (2021), luận điểm “Đảng là đạo đức” và “Đảng là văn minh” lần lượt được thể hiện qua bao nhiêu nội dung?",
          options: [
            "Đảng là đạo đức gồm 2 nội dung; Đảng là văn minh gồm 4 nội dung",
            "Đảng là đạo đức gồm 3 nội dung; Đảng là văn minh gồm 6 nội dung",
            "Đảng là đạo đức gồm 4 nội dung; Đảng là văn minh gồm 5 nội dung",
            "Đảng là đạo đức gồm 5 nội dung; Đảng là văn minh gồm 3 nội dung",
          ],
          correct: 1,
          explanation:
            "SĐTD CHƯƠNG 4.pptx mục I.2.a ghi rõ: Đảng là đạo đức (3 nội dung) và Đảng là văn minh (6 nội dung).",
        },
        {
          id: "ck314-p1-5",
          chapter: "Chương 5",
          question:
            "Câu nói “Dân vận kém thì việc gì cũng kém, dân vận khéo thì việc gì cũng thành công” của Hồ Chí Minh nhấn mạnh phương thức nào trong xây dựng khối đại đoàn kết toàn dân tộc?",
          options: [
            "Làm tốt công tác vận động quần chúng (công tác dân vận)",
            "Ban hành chế tài xử phạt hành chính nghiêm khắc",
            "Đẩy mạnh hoạt động ngoại giao song phương",
            "Tập trung xây dựng hệ thống cơ sở hạ tầng giao thông",
          ],
          correct: 0,
          explanation:
            "Làm tốt công tác dân vận là phương thức đầu tiên trong 3 phương thức xây dựng khối đại đoàn kết toàn dân tộc trên SĐTD CHƯƠNG 5.pptx.",
        },
        {
          id: "ck314-p1-6",
          chapter: "Chương 6",
          question:
            "Theo Hồ Chí Minh, trong mối quan hệ giữa văn hóa với chính trị và xã hội, điều kiện tiên quyết để giải phóng văn hóa là:",
          options: [
            "Phải giải phóng chính trị, giải phóng xã hội (cách mạng giải phóng dân tộc thắng lợi) thì văn hóa mới có điều kiện phát triển",
            "Phải phát triển hoàn chỉnh văn hóa trước rồi mới tiến hành cách mạng giải phóng dân tộc",
            "Văn hóa hoàn toàn tách biệt với chế độ chính trị và xã hội",
            "Chỉ cần mở rộng giao lưu văn hóa với phương Tây là đủ",
          ],
          correct: 0,
          explanation:
            "Hồ Chí Minh chỉ rõ: xã hội thế nào văn nghệ thế ấy; phải giải phóng chính trị, giải phóng xã hội thì mới mở đường cho văn hóa phát triển, đồng thời văn hóa tác động trở lại phục vụ nhiệm vụ chính trị và xây dựng xã hội mới.",
        },
      ],
      part2: [
        {
          id: "ck314-r1",
          chapter: "Chương 2",
          passage:
            "Bên cạnh truyền thống tốt đẹp của dân tộc và tinh hoa văn hóa phương Đông, Hồ Chí Minh đã chủ động tiếp thu có chọn lọc tinh hoa văn hóa nhân loại phương Tây. Ngay từ khi còn học ở trường Pháp – Việt và trong gần 30 năm hoạt động ở nước ngoài, Người đã tìm hiểu sâu sắc tư tưởng tự do, bình đẳng, bác ái của Cách mạng tư sản Pháp (1789), tư tưởng dân chủ, nhân quyền trong Tuyên ngôn Độc lập Mỹ (1776), tinh thần nhân ái cao cả của Chúa Giêsu cũng như tư tưởng tiến bộ của các nhà khai sáng phương Tây như Voltaire, Rousseau, Montesquieu. Điểm nổi bật ở Hồ Chí Minh là thái độ tiếp thu có phê phán: chắt lọc những giá trị nhân văn, dân chủ đích thực và kiên quyết vạch trần tính chất hạn chế, giả dối của nền dân chủ tư sản gắn với chủ nghĩa thực dân xâm lược.",
          questions: [
            {
              id: "ck314-r1-q1",
              level: "Nhận biết",
              question:
                "Trong đoạn trích, hai văn kiện cách mạng tư sản phương Tây lớn nào được Hồ Chí Minh nghiên cứu và kế thừa các giá trị tiến bộ về quyền con người?",
              options: [
                "Tuyên ngôn Độc lập Mỹ (1776) và Tuyên ngôn Nhân quyền và Dân quyền Pháp (Cách mạng Pháp 1789)",
                "Hiến chương Liên Hợp Quốc (1945) và Hiệp định Genève (1954)",
                "Bình Ngô đại cáo và Chiếu dời đô",
                "Hiệp ước Nhâm Tuất (1862) và Hiệp ước Patenôtre (1884)",
              ],
              correct: 0,
              explanation:
                "Hồ Chí Minh nghiên cứu và trích dẫn trực tiếp Tuyên ngôn Độc lập Mỹ (1776) và Tuyên ngôn Nhân quyền và Dân quyền của Cách mạng Pháp (thông qua 26/8/1789, ghi mở đầu Hiến pháp Pháp năm 1791 — mốc 1791 được Bác trích trong Tuyên ngôn Độc lập 2/9/1945).",
            },
            {
              id: "ck314-r1-q2",
              level: "Thông hiểu",
              question:
                "Thái độ phương pháp luận của Hồ Chí Minh khi tiếp thu tinh hoa văn hóa phương Tây là:",
              options: [
                "Tiếp thu nguyên xi, không chọn lọc mọi giá trị phương Tây",
                "Phủ nhận sạch trơn toàn bộ thành tựu văn hóa phương Tây",
                "Tiếp thu có chọn lọc và phê phán: chắt lọc giá trị nhân văn, dân chủ tiến bộ đồng thời phê phán mặt hạn chế, thực dân",
                "Chỉ tiếp thu khoa học kỹ thuật, bác bỏ hoàn toàn tư tưởng nhân quyền",
              ],
              correct: 2,
              explanation:
                "Hồ Chí Minh tiếp thu văn hóa nhân loại trên lập trường độc lập, tự chủ và có phê phán — gạn đục khơi trong, biến tinh hoa thế giới thành sức mạnh dân tộc.",
            },
            {
              id: "ck314-r1-q3",
              level: "Vận dụng",
              question:
                "Trong các nguồn gốc hình thành Tư tưởng Hồ Chí Minh, tinh hoa văn hóa nhân loại (phương Đông và phương Tây) giữ vai trò:",
              options: [
                "Là tiền đề lý luận quan trọng làm phong phú, mở rộng tầm nhìn nhân văn và trí tuệ của Tư tưởng Hồ Chí Minh",
                "Thay thế hoàn toàn vai trò thế giới quan của chủ nghĩa Mác – Lênin",
                "Là yếu tố duy nhất quyết định sự hình thành Tư tưởng Hồ Chí Minh",
                "Không có ảnh hưởng gì tới quá trình tìm đường cứu nước của Người",
              ],
              correct: 0,
              explanation:
                "Tinh hoa văn hóa nhân loại là một trong 3 cơ sở lý luận quan trọng, góp phần làm giàu tính nhân văn, trí tuệ và tầm vóc thời đại của Tư tưởng Hồ Chí Minh.",
            },
          ],
        },
        {
          id: "ck314-r2",
          chapter: "Chương 4",
          passage:
            "Tại Lễ kỷ niệm 30 năm ngày thành lập Đảng (năm 1960), Chủ tịch Hồ Chí Minh khẳng định: “Đảng ta là đạo đức, là văn minh”. Theo giáo trình, “Đảng là đạo đức” thể hiện trên 3 nội dung: mục đích hoạt động của Đảng là lãnh đạo đấu tranh giải phóng dân tộc, giải phóng xã hội, giải phóng giai cấp, giải phóng con người; cương lĩnh, đường lối, chủ trương và mọi hoạt động thực tiễn của Đảng đều nhằm thực hiện mục đích đó; và đội ngũ đảng viên phải luôn thấm nhuần đạo đức cách mạng, suốt đời phấn đấu cho lợi ích của dân, của nước. Đồng thời, “Đảng là văn minh” thể hiện trên 6 nội dung tiêu biểu: Đảng tiêu biểu cho lương tâm, trí tuệ và danh dự của dân tộc; ra đời là tất yếu phù hợp quy luật; luôn trong sạch, vững mạnh; hoạt động trong khuôn khổ Hiến pháp và pháp luật; đội ngũ đảng viên gương mẫu; và Đảng có quan hệ quốc tế trong sáng.",
          questions: [
            {
              id: "ck314-r2-q1",
              level: "Nhận biết",
              question:
                "Theo đoạn trích, nội dung thứ nhất thể hiện “Đảng là đạo đức” là gì?",
              options: [
                "Mục đích hoạt động của Đảng là lãnh đạo đấu tranh giải phóng dân tộc, giải phóng xã hội, giải phóng giai cấp, giải phóng con người",
                "Đảng có quan hệ quốc tế trong sáng với các nước bạn",
                "Đảng tổ chức bộ máy hành chính quy mô lớn",
                "Đảng chú trọng xây dựng trụ sở cơ quan hiện đại",
              ],
              correct: 0,
              explanation:
                "Nội dung thứ nhất của \"Đảng là đạo đức\" là mục đích tối cao vì giải phóng dân tộc, xã hội, giai cấp và con người, không có lợi ích nào khác ngoài lợi ích của nhân dân.",
            },
            {
              id: "ck314-r2-q2",
              level: "Thông hiểu",
              question:
                "Nội dung nào sau đây thuộc 6 biểu hiện của một “Đảng văn minh” theo tư tưởng Hồ Chí Minh?",
              options: [
                "Đảng đứng trên Hiến pháp và pháp luật Nhà nước",
                "Đảng hoạt động trong khuôn khổ Hiến pháp và pháp luật, không phải là tổ chức đứng trên dân tộc",
                "Đảng chỉ kết nạp những người thuộc tầng lớp trí thức giàu có",
                "Đảng khép kín, không giao lưu với các phong trào tiến bộ thế giới",
              ],
              correct: 1,
              explanation:
                "Một Đảng văn minh phải tiêu biểu cho lương tâm, trí tuệ dân tộc, hoạt động trong khuôn khổ Hiến pháp và pháp luật và có quan hệ quốc tế trong sáng.",
            },
            {
              id: "ck314-r2-q3",
              level: "Vận dụng",
              question:
                "Hồ Chí Minh cảnh báo: “Một dân tộc, một đảng và mỗi con người, ngày hôm qua là vĩ đại... không nhất định hôm nay và ngày mai vẫn được mọi người yêu mến và ca ngợi, nếu lòng dạ không trong sáng nữa, nếu sa vào chủ nghĩa cá nhân”. Lời cảnh báo này gắn trực tiếp với yêu cầu nào trong xây dựng Đảng?",
              options: [
                "Đảng phải thường xuyên tự đổi mới, tự chỉnh đốn và đội ngũ đảng viên phải tu dưỡng đạo đức suốt đời",
                "Đảng chỉ cần dựa vào truyền thống quá khứ là đủ giữ vững uy tín",
                "Không cần tiến hành tự phê bình và phê bình khi đất nước hòa bình",
                "Chỉ cần thay đổi tên gọi của Đảng qua từng giai đoạn",
              ],
              correct: 0,
              explanation:
                "Đây là cơ sở lý luận trực tiếp cho yêu cầu \"Đảng phải thường xuyên tự chỉnh đốn\" (mục I.2.b trên SĐTD CHƯƠNG 4.pptx).",
            },
          ],
        },
        {
          id: "ck314-r3",
          chapter: "Chương 6",
          passage:
            "Trong hệ thống quan điểm về văn hóa, Hồ Chí Minh phân tích sâu sắc mối quan hệ biện chứng giữa văn hóa với chính trị, kinh tế và xã hội, đồng thời khẳng định ba vai trò lớn của văn hóa: văn hóa là mục tiêu và động lực của sự nghiệp cách mạng; văn hóa là một mặt trận; và văn hóa phục vụ quần chúng nhân dân. Người nhấn mạnh văn hóa không thể đứng ngoài mà phải ở trong kinh tế và chính trị; phải giải phóng chính trị, giải phóng xã hội thì văn hóa mới được giải phóng, và ngược lại văn hóa phải phục vụ nhiệm vụ chính trị, thúc đẩy phát triển kinh tế và giữ gìn bản sắc văn hóa dân tộc gắn liền với tiếp thu có chọn lọc tinh hoa văn hóa nhân loại.",
          questions: [
            {
              id: "ck314-r3-q1",
              level: "Nhận biết",
              question:
                "Theo đoạn trích và Sơ đồ tư duy Chương 6, ba vai trò lớn của văn hóa theo tư tưởng Hồ Chí Minh là:",
              options: [
                "Mục tiêu – động lực của cách mạng; là một mặt trận; và phục vụ quần chúng nhân dân",
                "Giải trí đơn thuần; thương mại hóa; và tách biệt khỏi chính trị",
                "Bảo tồn nguyên trạng mọi hủ tục cũ; hạn chế giao lưu; và chỉ dành cho giới hàn lâm",
                "Thay thế kinh tế; thay thế pháp luật; và thay thế quốc phòng",
              ],
              correct: 0,
              explanation:
                "SĐTD CHƯƠNG 6.pptx mục I.2 hệ thống đúng 3 vai trò: (a) Văn hóa là mục tiêu, động lực; (b) Văn hóa là một mặt trận; (c) Văn hóa phục vụ quần chúng nhân dân.",
            },
            {
              id: "ck314-r3-q2",
              level: "Thông hiểu",
              question:
                "Trong mối quan hệ giữa giữ gìn bản sắc văn hóa dân tộc và tiếp thu văn hóa nhân loại, Hồ Chí Minh chủ trương:",
              options: [
                "Lấy bản sắc văn hóa dân tộc làm gốc, đồng thời tiếp thu có chọn lọc tinh hoa văn hóa nhân loại (“hòa nhập chứ không hòa tan”)",
                "Từ bỏ bản sắc truyền thống để Âu hóa toàn diện",
                "Đóng cửa văn hóa, từ chối mọi giao lưu quốc tế",
                "Chỉ tiếp thu văn hóa phương Đông, bác bỏ văn hóa phương Tây",
              ],
              correct: 0,
              explanation:
                "Hồ Chí Minh yêu cầu giữ vững cốt cách văn hóa dân tộc làm nền tảng, đồng thời rộng mở tiếp thu cái hay, cái đẹp của văn hóa nhân loại để làm giàu cho văn hóa Việt Nam.",
            },
            {
              id: "ck314-r3-q3",
              level: "Vận dụng",
              question:
                "Trong mối quan hệ giữa văn hóa với kinh tế theo tư tưởng Hồ Chí Minh, nhận định nào sau đây là ĐÚNG?",
              options: [
                "Kinh tế phát triển tạo cơ sở vật chất cho văn hóa phát triển, ngược lại văn hóa tác động tích cực thúc đẩy kinh tế phát triển bền vững",
                "Kinh tế và văn hóa hoàn toàn không tác động qua lại lẫn nhau",
                "Chỉ khi nào trở thành nước giàu mới cần quan tâm xây dựng văn hóa",
                "Văn hóa kìm hãm tốc độ phát triển của kinh tế hiện đại",
              ],
              correct: 0,
              explanation:
                "Kinh tế thuộc cơ sở hạ tầng tạo tiền đề vật chất cho xây dựng văn hóa; còn văn hóa (kiến trúc thượng tầng) tác động mạnh mẽ trở lại, định hướng và tạo động lực cho kinh tế phát triển bền vững.",
            },
          ],
        },
      ],
      part3: {
        chapter: "Chương 6",
        prompt:
          "Anh/Chị hiểu như thế nào về quan điểm “văn hóa là nền tảng tinh thần của xã hội, vừa là mục tiêu, vừa là động lực của sự phát triển”? Liên hệ thực tiễn đời sống văn hóa hiện nay.",
        rubric: [
          {
            id: "r1",
            label:
              "Giải thích ngắn gọn 3 vế theo tư tưởng Hồ Chí Minh: nền tảng tinh thần (giá trị đạo đức, bản sắc định hình nhân cách), mục tiêu (nâng cao đời sống tinh thần hướng tới chân – thiện – mỹ) và động lực (khơi dậy lòng yêu nước, sáng tạo thúc đẩy kinh tế – xã hội).",
            points: 1.0,
          },
          {
            id: "r2",
            label:
              "Liên hệ thực tiễn văn hóa hiện nay (mặt tích cực: công nghiệp văn hóa, du lịch di sản, nghệ thuật lan tỏa bản sắc; mặt hạn chế: lệch chuẩn trên mạng xã hội, thương mại hóa thô tục).",
            points: 0.75,
          },
          {
            id: "r3",
            label:
              "Nêu trách nhiệm cụ thể của bản thân sinh viên trong xây dựng môi trường văn hóa lành mạnh, gọn ~250 từ.",
            points: 0.75,
          },
        ],
        sampleAnswer:
          "Kế thừa tư tưởng Hồ Chí Minh “Văn hóa soi đường cho quốc dân đi”, quan điểm khẳng định văn hóa là nền tảng tinh thần của xã hội, vừa là mục tiêu, vừa là động lực phát triển mang ý nghĩa chiến lược sâu sắc. Văn hóa là nền tảng tinh thần bởi nó kết tinh hệ giá trị đạo đức, truyền thống yêu nước, nhân nghĩa nuôi dưỡng nhân cách con người Việt Nam. Văn hóa là mục tiêu vì mọi tăng trưởng kinh tế suy cho cùng đều hướng đến nâng cao đời sống tinh thần, đưa con người vươn tới chân – thiện – mỹ. Đồng thời, văn hóa là động lực trực tiếp khi khơi dậy khát vọng cống hiến, sáng tạo và tạo ra sức mạnh mềm thúc đẩy phát triển kinh tế – xã hội bền vững.\n\nNhìn vào thực tiễn hiện nay, nhiều sản phẩm âm nhạc, điện ảnh và du lịch di sản Việt Nam đang khai thác sáng tạo chất liệu truyền thống, tạo giá trị kinh tế lớn và quảng bá mạnh mẽ hình ảnh đất nước. Tuy nhiên, trên không gian mạng vẫn tồn tại tình trạng phát ngôn lệch chuẩn, nội dung phản cảm câu view làm xói mòn thuần phong mỹ tục. Là sinh viên, tôi ý thức giữ gìn văn hóa ứng xử văn minh cả ngoài đời lẫn trên mạng xã hội, ủng hộ các giá trị nghệ thuật chân chính và tích cực lan tỏa nét đẹp văn hóa dân tộc.",
      },
    },

    // =========================================================================
    // 15. ĐỀ LUYỆN MÔ PHỎNG · THEO GIÁO ÁN SGU 2025–2026 #1 — MÃ ĐỀ 315
    // =========================================================================
    {
      id: "ck-315",
      origin: "simulated",
      originBadge: "Đề luyện mô phỏng · theo Giáo án SGU 2025–2026",
      originNote:
        "Đề luyện mô phỏng (không phải tờ đề in gốc) — trích xuất trực tiếp các câu trắc nghiệm, đoạn trích và câu chuyện tình huống mới trong bộ 6 Giáo án TTHCM SGU (.ppt, cập nhật 11/2025–01/2026).",
      code: "TTHCM 315",
      shortTitle: "Mã đề 315 (Theo Giáo án SGU 2025–2026 #1 · Chiếc đồng hồ)",
      examHeader: "ĐỀ THI KẾT THÚC HỌC PHẦN",
      semester: "Đề luyện mô phỏng theo Giáo án SGU 2025–2026 #1",
      type: "final",
      durationMinutes: 60,
      part1PointsEach: 0.5,
      part2PointPattern: [0.5, 0.5, 0.5],
      part3Points: 2.5,
      essayWordLimit: 250,
      description:
        "Tổng hợp câu hỏi gốc từ 6 Giáo án SGU: Tư tưởng 'thân dân' (cụ Nguyễn Sinh Sắc), 'Tự do… độc lập', hình tượng CN Mác–Lênin, Mặt trận Việt Minh, Báo Người cùng khổ & 12 chương Bản án CĐTD Pháp, Mâu thuẫn cơ bản TKQĐ và Câu chuyện 'Chiếc đồng hồ' (1954).",
      part1: [
        {
          id: "ck315-p1-1",
          chapter: "Chương 1",
          source: "Giáo án CHUONG 1.ppt (SGU)",
          question:
            "“Khi nghiên cứu tư tưởng Hồ Chí Minh cần đứng trên lập trường giai cấp công nhân, đường lối của Đảng Cộng sản Việt Nam và phản ánh trung thực, khách quan tư tưởng Hồ Chí Minh.” Quan điểm này thuộc nhóm nguyên tắc phương pháp luận nào?",
          options: [
            "Thống nhất tính đảng và tính khoa học",
            "Thống nhất lý luận và thực tiễn",
            "Quan điểm lịch sử – cụ thể",
            "Quan điểm toàn diện và hệ thống",
          ],
          correct: 0,
          explanation:
            "Trích trực tiếp từ Giáo án CHUONG 1.ppt: đứng trên lập trường GCCN và đường lối Đảng (tính đảng) kết hợp phản ánh trung thực, khách quan (tính khoa học) là nguyên tắc Thống nhất tính đảng và tính khoa học.",
        },
        {
          id: "ck315-p1-2",
          chapter: "Chương 2",
          source: "Giáo án CHUONG 2.PPT (SGU)",
          question:
            "Tư tưởng sâu sắc mà Nguyễn Sinh Cung – Nguyễn Tất Thành đã ảnh hưởng từ cha của mình (cụ Nguyễn Sinh Sắc) là:",
          options: ["Dân chủ", "Bình đẳng nam nữ", "Tự do", "Thân dân"],
          correct: 3,
          explanation:
            "Trích trực tiếp từ Giáo án CHUONG 2.PPT: cụ Phó bảng Nguyễn Sinh Sắc là nhà nho yêu nước, ghét chốn quan trường, có tư tưởng “thân dân” sâu sắc (lấy dân làm hậu thuẫn, thương yêu nhân dân) ảnh hưởng lớn tới tuổi thơ của Nguyễn Tất Thành.",
        },
        {
          id: "ck315-p1-3",
          chapter: "Chương 3",
          source: "Giáo án CHƯƠNG 3.ppt (SGU · 01/2026)",
          question:
            "Chọn cụm từ thích hợp điền vào chỗ trống trong câu nói của Hồ Chí Minh: “...(1)... cho đồng bào tôi, ...(2)... cho Tổ quốc tôi, đấy là tất cả những điều tôi muốn, đấy là tất cả những điều tôi hiểu.”",
          options: [
            "Giải phóng … hòa bình",
            "Tự do … độc lập",
            "Hòa bình … phát triển",
            "Tự do … hòa bình",
          ],
          correct: 1,
          explanation:
            "Trích trực tiếp từ Giáo án CHƯƠNG 3.ppt (01/2026): “Tự do cho đồng bào tôi, độc lập cho Tổ quốc tôi, đấy là tất cả những điều tôi muốn, đấy là tất cả những điều tôi hiểu.”",
        },
        {
          id: "ck315-p1-4",
          chapter: "Chương 4",
          source: "Giáo án CHUONG 4.1 (1).ppt (SGU · 11/2025)",
          question:
            "Hồ Chí Minh đã ví chủ nghĩa Mác – Lênin như hình tượng nào sau đây?",
          options: [
            "Trí khôn của con người",
            "Quyển kinh thánh thần kỳ",
            "Bàn chỉ nam",
            "Cả A và C đều đúng",
          ],
          correct: 3,
          explanation:
            "Trích trực tiếp từ Giáo án CHUONG 4.1 (1).ppt (11/2025) và tác phẩm Đường cách mệnh (1927): Hồ Chí Minh ví chủ nghĩa (Mác – Lênin) như “trí khôn của con người”, như “bàn chỉ nam của tàu thủy”.",
        },
        {
          id: "ck315-p1-5",
          chapter: "Chương 5",
          source: "Giáo án CHUONG 5.ppt (SGU)",
          question:
            "Anh/Chị cho biết tên của tổ chức Mặt trận do Hồ Chí Minh sáng lập (tháng 5/1941)?",
          options: [
            "Mặt trận Đông Dương",
            "Mặt trận nhân dân phản đế",
            "Mặt trận Việt Minh",
            "Mặt trận dân tộc giải phóng Đông Dương",
          ],
          correct: 2,
          explanation:
            "Trích trực tiếp từ Giáo án CHUONG 5.ppt: tháng 5/1941 tại Hội nghị Trung ương 8 (Pác Bó), Hồ Chí Minh sáng lập Mặt trận Việt Nam Độc lập Đồng minh (gọi tắt là Mặt trận Việt Minh).",
        },
        {
          id: "ck315-p1-6",
          chapter: "Chương 6",
          source: "Giáo án CHUONG 6.ppt (SGU · 11/2025)",
          question:
            "Trong hệ thống chuẩn mực đạo đức cách mạng theo Giáo án Chương 6, yêu cầu “phải để việc công lên trên, lên trước việc tư” thể hiện trực tiếp nội dung nào?",
          options: [
            "Chí công vô tư",
            "Tình thương yêu đồng loại chung chung",
            "Cần cù trong sản xuất nông nghiệp",
            "Khiêm tốn trong giao tiếp xã hội",
          ],
          correct: 0,
          explanation:
            "Trích từ Giáo án CHUONG 6.ppt (11/2025): “Chí công vô tư” đòi hỏi phải đặt lợi ích chung, việc công lên trên, lên trước việc tư, kiên quyết quét sạch chủ nghĩa cá nhân.",
        },
      ],
      part2: [
        {
          id: "ck315-r1",
          chapter: "Chương 2",
          source: "Giáo án CHUONG 2.PPT (SGU)",
          title: "Bài đọc 1",
          passage:
            "Trong số đầu tiên của báo Người cùng khổ (Le Paria, 1922), lời chào mừng viết: “Trong lịch sử của quần chúng bản xứ các thuộc địa Pháp chưa có một tờ báo nào lập ra để kêu to sự thống khổ và sự nghèo nàn chung của họ, không phân biệt xứ sở và chủng tộc. Báo Người cùng khổ ra đời do sự thông cảm chung của các đồng chí ở Bắc Phi, Trung Phi và Tây Phi thuộc Pháp, ở Ma-đa-gát-xca, ở Đông Dương…”. Tiếp đó, tác phẩm Bản án chế độ thực dân Pháp (1925) gồm 12 chương không chỉ tố cáo tội ác của chủ nghĩa đế quốc Pháp đối với dân tộc Việt Nam và các thuộc địa khác mà còn nêu lên những luận điểm cơ bản về vấn đề dân tộc và vấn đề thuộc địa. (Theo Giáo án CHUONG 2.PPT SGU)",
          questions: [
            {
              id: "ck315-r1-q1",
              level: "Nhận biết",
              question:
                "Theo đoạn trích từ Giáo án Chương 2, tác phẩm “Bản án chế độ thực dân Pháp” (1925) của Nguyễn Ái Quốc gồm bao nhiêu chương?",
              options: ["8 chương", "10 chương", "12 chương", "15 chương"],
              correct: 2,
              explanation:
                "Đoạn trích nêu rõ: Bản án chế độ thực dân Pháp gồm 12 chương, trong đó có nhiều bài từng đăng trên báo Le Paria (Người cùng khổ).",
            },
            {
              id: "ck315-r1-q2",
              level: "Thông hiểu",
              question:
                "Thử thách chủ yếu nhất mà Hồ Chí Minh phải vượt qua trong giai đoạn 1930 – 1941 (tiếp sau giai đoạn viết các tác phẩm trên) là gì?",
              options: [
                "Bị đế quốc cầm tù",
                "Đời sống khổ cực trong điều kiện hoạt động bí mật",
                "Quan điểm “tả khuynh” của Quốc tế Cộng sản thời kỳ đó",
                "Bị bệnh hiểm nghèo",
              ],
              correct: 2,
              explanation:
                "Trích nguyên văn câu hỏi từ Giáo án CHUONG 2.PPT: thử thách lớn nhất giai đoạn 1930–1941 là khuynh hướng giáo điều “tả khuynh” trong Quốc tế Cộng sản chưa đánh giá đúng đường lối đặt giải phóng dân tộc lên hàng đầu của Hồ Chí Minh.",
            },
            {
              id: "ck315-r1-q3",
              level: "Vận dụng",
              question:
                "Sau 30 năm bôn ba hoạt động ở nước ngoài, Hồ Chí Minh chính thức về nước trực tiếp lãnh đạo cách mạng Việt Nam vào năm nào?",
              options: ["Năm 1940", "Năm 1941", "Năm 1942", "Năm 1943"],
              correct: 1,
              explanation:
                "Trích nguyên văn câu hỏi từ Giáo án CHUONG 2.PPT: ngày 28/1/1941 (từ 5/6/1911 đến 28/1/1941), Hồ Chí Minh về Pác Bó (Cao Bằng) trực tiếp lãnh đạo cách mạng Việt Nam.",
            },
          ],
        },
        {
          id: "ck315-r2",
          chapter: "Chương 3",
          source: "Giáo án CHƯƠNG 3.ppt (SGU · 01/2026)",
          title: "Bài đọc 2",
          passage:
            "Xây dựng chủ nghĩa xã hội ở Việt Nam trong thời kỳ quá độ phải gắn kết chặt chẽ giữa mục tiêu chính trị và mục tiêu kinh tế. Về chính trị, phải xây dựng chế độ dân chủ — nhân dân là chủ và nhân dân làm chủ, trong đó giữ vững và phát huy vai trò lãnh đạo của Đảng là nội dung quan trọng nhất. Về kinh tế, phải xây dựng nền kinh tế phát triển cao gắn bó mật thiết với mục tiêu chính trị. Đồng thời, cần nhận thức đúng mâu thuẫn cơ bản của thời kỳ quá độ ở nước ta để đề ra bước đi vững chắc, thận trọng, tránh nóng vội chủ quan. (Theo Giáo án CHƯƠNG 3.ppt SGU, cập nhật 01/2026)",
          questions: [
            {
              id: "ck315-r2-q1",
              level: "Nhận biết",
              question:
                "Theo tư tưởng Hồ Chí Minh (Giáo án Chương 3), mục tiêu về kinh tế của chủ nghĩa xã hội ở Việt Nam là:",
              options: [
                "Có một nền kinh tế hiện đại, sức tăng trưởng cao tách rời chính trị",
                "Nền kinh tế phát triển cao gắn bó mật thiết với mục tiêu chính trị",
                "Phát triển mạnh mẽ khoa học – kỹ thuật đơn thuần",
                "Chỉ tập trung phát triển nông nghiệp tự cung tự cấp",
              ],
              correct: 1,
              explanation:
                "Trích nguyên văn câu hỏi từ Giáo án CHƯƠNG 3.ppt (01/2026): mục tiêu kinh tế của CNXH ở VN là “nền kinh tế phát triển cao gắn bó mật thiết với mục tiêu chính trị”.",
            },
            {
              id: "ck315-r2-q2",
              level: "Thông hiểu",
              question:
                "Theo tư tưởng Hồ Chí Minh, nội dung xây dựng chủ nghĩa xã hội quan trọng nhất trong lĩnh vực chính trị là:",
              options: [
                "Giữ vững và phát huy vai trò lãnh đạo của Đảng",
                "Củng cố và mở rộng Mặt trận dân tộc thống nhất",
                "Đảm bảo vai trò quản lý hành chính đơn thuần",
                "Phát triển các tổ chức xã hội nghề nghiệp",
              ],
              correct: 0,
              explanation:
                "Trích nguyên văn câu hỏi từ Giáo án CHƯƠNG 3.ppt (01/2026) & Giáo trình TTHCM (2021): trong lĩnh vực chính trị, nội dung quan trọng nhất là giữ vững và phát huy vai trò lãnh đạo của Đảng Cộng sản Việt Nam.",
            },
            {
              id: "ck315-r2-q3",
              level: "Vận dụng",
              question:
                "Theo tư tưởng Hồ Chí Minh, mâu thuẫn cơ bản trong thời kỳ quá độ lên chủ nghĩa xã hội ở Việt Nam là:",
              options: [
                "Mâu thuẫn giữa nhu cầu phát triển cao của đất nước theo xu hướng tiến bộ và thực trạng kinh tế – xã hội quá thấp kém của nước ta",
                "Mâu thuẫn giữa yêu cầu cao của thời đại khoa học – công nghệ và trình độ dân trí",
                "Mâu thuẫn giữa nhu cầu phát triển cao của đất nước và tốc độ đô thị hóa nhanh",
                "Mâu thuẫn giữa yêu cầu của khoa học – công nghệ với công bằng xã hội",
              ],
              correct: 0,
              explanation:
                "Trích nguyên văn câu hỏi từ Giáo án CHƯƠNG 3.ppt (01/2026): mâu thuẫn cơ bản của TKQĐ lên CNXH ở VN là giữa nhu cầu phát triển cao theo xu hướng tiến bộ với thực trạng kinh tế – xã hội quá thấp kém của nước ta.",
            },
          ],
        },
        {
          id: "ck315-r3",
          chapter: "Chương 4",
          source: "Giáo án CHUONG 4.1 (1).ppt (SGU · 11/2025)",
          title: "Bài đọc 3",
          passage:
            "Năm 1954, Bác Hồ đến thăm Hội nghị rút kinh nghiệm cải cách ruộng đất ở Hà Bắc. Khi biết nhiều cán bộ đều háo hức xin về tiếp quản Thủ đô Hà Nội dẫn đến tư tưởng phân tán, Bác rút trong túi áo chiếc đồng hồ quả quýt và hỏi: “Trong cái đồng hồ, bộ phận nào quan trọng nhất? Nếu bỏ đi một bộ phận thì có được không?”. Khi mọi người đồng thanh đáp không, Bác nói: “Các bộ phận của một chiếc đồng hồ cũng ví như các cơ quan của một Nhà nước, cũng như các nhiệm vụ của cách mạng vậy! Đã là nhiệm vụ của cách mạng thì đều là quan trọng... Trong một chiếc đồng hồ mà anh kim đòi làm anh chữ số, anh máy lại đòi ra ngoài làm cái mặt đồng hồ thì còn là cái đồng hồ được không?”. (Theo Giáo án CHUONG 4.1 (1).ppt SGU, cập nhật 11/2025)",
          questions: [
            {
              id: "ck315-r3-q1",
              level: "Nhận biết",
              question:
                "Trong câu chuyện “Chiếc đồng hồ” (1954), Bác Hồ đã ví các bộ phận của chiếc đồng hồ quả quýt với điều gì?",
              options: [
                "Các cơ quan của một Nhà nước và các nhiệm vụ của cách mạng",
                "Các giai cấp đối kháng trong xã hội cũ",
                "Các tổ chức kinh tế quốc tế",
                "Các hình thức nghệ thuật dân gian",
              ],
              correct: 0,
              explanation:
                "Bác nêu rõ: “Các bộ phận của một chiếc đồng hồ cũng ví như các cơ quan của một Nhà nước, cũng như các nhiệm vụ của cách mạng vậy!” — mọi vị trí đều quan trọng và không thể thiếu nhau.",
            },
            {
              id: "ck315-r3-q2",
              level: "Thông hiểu",
              question:
                "Câu chuyện “Chiếc đồng hồ” của Chủ tịch Hồ Chí Minh thể hiện sâu sắc nguyên tắc nào trong các nguyên tắc tổ chức, sinh hoạt Đảng?",
              options: [
                "Đoàn kết, thống nhất trong Đảng",
                "Quan hệ đối ngoại đa phương hóa",
                "Nguyên tắc hiệp thương dân chủ",
                "Nguyên tắc phân quyền tuyệt đối",
              ],
              correct: 0,
              explanation:
                "Giáo án CHUONG 4.1 (1).ppt đưa câu chuyện “Chiếc đồng hồ” vào mục nguyên tắc Đoàn kết, thống nhất trong Đảng: các bộ phận phải phối hợp chặt chẽ thành một khối vì nhiệm vụ chung, chống cục bộ, kèn cựa, bè phái.",
            },
            {
              id: "ck315-r3-q3",
              level: "Vận dụng",
              question:
                "Theo Hồ Chí Minh (Giáo án Chương 4), đoàn kết, thống nhất trong Đảng là điều kiện cốt lõi để xây dựng:",
              options: [
                "Liên minh công – nông – trí đơn lẻ",
                "Khối đại đoàn kết toàn dân tộc",
                "Các tập đoàn kinh tế nhà nước",
                "Hệ thống hành chính tự trị",
              ],
              correct: 1,
              explanation:
                "Trích câu hỏi từ Giáo án CHUONG 4.1 (1).ppt: đoàn kết trong Đảng là hạt nhân, là điều kiện quyết định để xây dựng khối đại đoàn kết toàn dân tộc.",
            },
          ],
        },
      ],
      part3: {
        chapter: "Chương 4",
        source: "Giáo án CHUONG 4.1 (1).ppt (SGU · 11/2025)",
        prompt:
          "Từ câu chuyện “Chiếc đồng hồ” của Chủ tịch Hồ Chí Minh và thực tiễn công tác cán bộ nước ta hiện nay, anh/chị hãy viết một đoạn văn (không quá 250 từ) rút ra bài học về tinh thần đoàn kết, phối hợp tập thể và liên hệ trách nhiệm của bản thân để góp phần xây dựng đội ngũ cán bộ, nhân lực đủ đức, đủ tài.",
        rubric: [
          {
            id: "r1",
            label:
              "Rút ra đúng bài học từ câu chuyện “Chiếc đồng hồ” (1954) gắn với nguyên tắc đoàn kết, thống nhất trong Đảng và tập thể: mọi vị trí, nhiệm vụ đều quan trọng, phải phối hợp nhịp nhàng vì lợi ích chung, chống kèn cựa, cục bộ, bè phái.",
            points: 0.75,
          },
          {
            id: "r2",
            label:
              "Liên hệ thực tiễn công tác cán bộ hiện nay theo tư tưởng Hồ Chí Minh (“Muôn việc thành công hay thất bại là do cán bộ tốt hay kém”; cần chọn, dùng đúng người đủ đức đủ tài, chống chạy chức chạy quyền, cục bộ lợi ích nhóm).",
            points: 1.0,
          },
          {
            id: "r3",
            label:
              "Liên hệ trách nhiệm cụ thể của bản thân sinh viên (rèn luyện tinh thần làm việc nhóm, sẵn sàng nhận việc khó vì tập thể, trau dồi chuyên môn và đạo đức “vừa hồng vừa chuyên”), viết gọn 1 đoạn ≤ 250 từ.",
            points: 0.75,
          },
        ],
        sampleAnswer:
          "Câu chuyện “Chiếc đồng hồ” năm 1954 của Chủ tịch Hồ Chí Minh để lại bài học sâu sắc về nguyên tắc đoàn kết, thống nhất và phối hợp tập thể. Trước hết, Người chỉ rõ mọi cơ quan nhà nước và nhiệm vụ cách mạng đều gắn kết như kim, máy, mặt số trong một chiếc đồng hồ: không bộ phận nào được phép kèn cựa, cục bộ hay đòi đứng chỗ người khác, mà phải phối hợp nhịp nhàng vì mục tiêu chung. Bên cạnh đó, liên hệ với thực tiễn công tác cán bộ hiện nay, chân lý “Muôn việc thành công hay thất bại là do cán bộ tốt hay kém” càng đòi hỏi Đảng và Nhà nước phải kiên quyết chống tư tưởng bè phái, lợi ích nhóm, chạy chức chạy quyền; đồng thời đánh giá, bố trí đúng người đủ đức, đủ tài và biết đặt lợi ích của nhân dân lên trên hết. Khi mỗi cán bộ làm tròn phận sự ở đúng vị trí của mình, cả bộ máy nhà nước mới vận hành minh bạch, hiệu quả. Là sinh viên Trường Đại học Sài Gòn, em cần rèn luyện tinh thần hợp tác chân thành trong học tập và hoạt động nhóm, không đùn đẩy trách nhiệm, đồng thời kiên trì trau dồi chuyên môn, kỹ năng và đạo đức “vừa hồng vừa chuyên” để trở thành nguồn nhân lực chất lượng cao phục vụ Tổ quốc.",
      },
    },

    // =========================================================================
    // 16. ĐỀ LUYỆN MÔ PHỎNG · THEO GIÁO ÁN SGU 2025–2026 #2 — MÃ ĐỀ 316
    // =========================================================================
    {
      id: "ck-316",
      origin: "simulated",
      originBadge: "Đề luyện mô phỏng · theo Giáo án SGU 2025–2026",
      originNote:
        "Đề luyện mô phỏng (không phải tờ đề in gốc) — tổng hợp nhóm câu hỏi trắc nghiệm và đoạn trích gốc thứ hai từ bộ 6 Giáo án TTHCM SGU (.ppt, 2022–2026).",
      code: "TTHCM 316",
      shortTitle: "Mã đề 316 (Theo Giáo án SGU 2025–2026 #2 · Quốc hội & Dân làm chủ)",
      examHeader: "ĐỀ THI KẾT THÚC HỌC PHẦN",
      semester: "Đề luyện mô phỏng theo Giáo án SGU 2025–2026 #2",
      type: "final",
      durationMinutes: 60,
      part1PointsEach: 0.5,
      part2PointPattern: [0.5, 0.5, 0.5],
      part3Points: 2.5,
      essayWordLimit: 250,
      description:
        "Phủ trọn nhóm câu hỏi giáo án SGU còn lại: Quan điểm lịch sử–cụ thể, tác động thời kỳ trước 1911, Quốc hội (cơ quan quyền lực cao nhất), lực lượng nòng cốt đoàn kết quốc tế, 'cán bộ tốt hay kém', định nghĩa Lý luận và phân biệt 'Dân là chủ' vs 'Dân làm chủ'.",
      part1: [
        {
          id: "ck316-p1-1",
          chapter: "Chương 1",
          source: "Giáo án CHUONG 1.ppt (SGU)",
          question:
            "“Khi xem xét sự vật, hiện tượng cần phải xem xét toàn bộ quá trình hình thành, phát sinh và phát triển của nó.” Quan điểm này thuộc nhóm nguyên tắc phương pháp luận nào?",
          options: [
            "Thống nhất tính đảng và tính khoa học",
            "Thống nhất lý luận và thực tiễn",
            "Quan điểm lịch sử – cụ thể",
            "Quan điểm kế thừa đơn thuần",
          ],
          correct: 2,
          explanation:
            "Trích trực tiếp từ Giáo án CHUONG 1.ppt: Quan điểm lịch sử – cụ thể đòi hỏi phải xem xét sự vật, hiện tượng trong toàn bộ quá trình hình thành, phát sinh, phát triển gắn với hoàn cảnh lịch sử cụ thể.",
        },
        {
          id: "ck316-p1-2",
          chapter: "Chương 2",
          source: "Giáo án CHUONG 2.PPT (SGU)",
          question:
            "Thời kỳ trước năm 1911 đã tác động như thế nào đối với quá trình hình thành và phát triển tư tưởng Hồ Chí Minh?",
          options: [
            "Thôi thúc Người ra đi tìm một con đường cứu nước mới cho dân tộc",
            "Giúp Người tìm thấy ngay con đường cách mạng vô sản",
            "Giúp Người vượt qua thử thách, kiên trì giữ vững lập trường trước Quốc tế Cộng sản",
            "Thôi thúc Người sang Phương Đông tìm một con đường cứu nước mới",
          ],
          correct: 0,
          explanation:
            "Trích nguyên văn câu hỏi từ Giáo án CHUONG 2.PPT: thời kỳ trước 1911 hình thành tư tưởng yêu nước và thôi thúc Nguyễn Tất Thành sang phương Tây (không phải phương Đông!) tìm đường cứu nước mới.",
        },
        {
          id: "ck316-p1-3",
          chapter: "Chương 3",
          source: "Giáo án CHƯƠNG 3.ppt (SGU · 01/2026)",
          question:
            "Theo quan điểm Hồ Chí Minh (Giáo án Chương 3), độc lập dân tộc phải là nền độc lập:",
          options: [
            "Chỉ có ý nghĩa danh nghĩa trên văn bản ngoại giao",
            "Thật sự, hoàn toàn và triệt để",
            "Phụ thuộc kinh tế vào các nước lớn",
            "Chỉ dừng lại ở quyền tự trị hành chính",
          ],
          correct: 1,
          explanation:
            "Trích từ Giáo án CHƯƠNG 3.ppt (01/2026): Hồ Chí Minh khẳng định độc lập dân tộc phải là nền độc lập thật sự, hoàn toàn và triệt để trên mọi lĩnh vực chính trị, kinh tế, quân sự và ngoại giao.",
        },
        {
          id: "ck316-p1-4",
          chapter: "Chương 4",
          source: "Giáo án CHUONG 4.1 (1).ppt (SGU · 11/2025)",
          question:
            "Theo Hồ Chí Minh (Giáo án Chương 4), cơ quan quyền lực Nhà nước cao nhất của Nhà nước ta là:",
          options: [
            "Hội đồng Chính phủ",
            "Quốc hội",
            "Hội đồng nhân dân các cấp",
            "Ủy ban nhân dân",
          ],
          correct: 1,
          explanation:
            "Trích nguyên văn câu hỏi từ Giáo án CHUONG 4.1 (1).ppt (11/2025): Quốc hội do nhân dân cả nước bầu ra qua phổ thông đầu phiếu là cơ quan đại biểu cao nhất của nhân dân và là cơ quan quyền lực Nhà nước cao nhất.",
        },
        {
          id: "ck316-p1-5",
          chapter: "Chương 5",
          source: "Giáo án CHUONG 5.ppt (SGU)",
          question:
            "Theo tư tưởng Hồ Chí Minh (Giáo án Chương 5), lực lượng nòng cốt của đoàn kết quốc tế là:",
          options: [
            "Phong trào công nhân và nông dân thế giới",
            "Phong trào đấu tranh giải phóng dân tộc và mọi lực lượng trên thế giới",
            "Phong trào đấu tranh giải phóng dân tộc và mọi giai cấp",
            "Phong trào cộng sản và công nhân thế giới",
          ],
          correct: 3,
          explanation:
            "Trích nguyên văn câu hỏi từ Giáo án CHUONG 5.ppt: trong 3 lực lượng đoàn kết quốc tế, phong trào cộng sản và công nhân thế giới giữ vai trò lực lượng nòng cốt.",
        },
        {
          id: "ck316-p1-6",
          chapter: "Chương 6",
          source: "Giáo án CHUONG 4.1 (1).ppt (SGU · 11/2025)",
          question:
            "“Muôn việc thành công hay thất bại là do cán bộ tốt hay .....”. Anh/Chị hãy chọn từ thích hợp để hoàn thiện câu nói trên của Hồ Chí Minh (nhấn mạnh vai trò con người và đạo đức cán bộ):",
          options: ["Xấu", "Kém", "Yếu", "Không tốt"],
          correct: 1,
          explanation:
            "Trích nguyên văn câu hỏi từ Giáo án CHUONG 4.1 (1).ppt & tác phẩm Sửa đổi lối làm việc (1947): “Muôn việc thành công hoặc thất bại, đều do cán bộ tốt hoặc kém.”",
        },
      ],
      part2: [
        {
          id: "ck316-r1",
          chapter: "Chương 1",
          source: "Giáo án CHUONG 1.ppt (SGU)",
          title: "Bài đọc 1",
          passage:
            "Trong tác phẩm Sửa đổi lối làm việc và các bài giảng lý luận, Hồ Chí Minh diễn đạt rất mộc mạc: “Lý luận là đem thực tế trong lịch sử, trong kinh nghiệm, trong các cuộc đấu tranh, xem xét, so sánh thật kỹ lưỡng làm thành kết luận. Rồi đem nó chứng minh trong thực tiễn. Đó chính là lý luận.” Người đồng thời nhấn mạnh mối quan hệ biện chứng không thể tách rời: “Thực tiễn không có lý luận hướng dẫn thì thành thực tiễn mù quáng, dễ mắc bệnh chủ quan. Lý luận mà không liên hệ với thực tiễn là lý luận suông.” (Theo Giáo án CHUONG 1.ppt SGU)",
          questions: [
            {
              id: "ck316-r1-q1",
              level: "Nhận biết",
              question:
                "Theo định nghĩa mộc mạc của Hồ Chí Minh trong đoạn trích, bước kiểm chứng cuối cùng để hoàn thiện lý luận là gì?",
              options: [
                "Đem lý luận đó chứng minh trong thực tiễn",
                "Đem lý luận lưu trữ nguyên bản không thay đổi",
                "Chỉ cần thảo luận trong phạm vi học thuật",
                "So sánh với các giáo điều có sẵn từ nước ngoài",
              ],
              correct: 0,
              explanation:
                "Đoạn trích ghi rõ: tổng kết thực tế thành kết luận, “rồi đem nó chứng minh trong thực tiễn. Đó chính là lý luận.”",
            },
            {
              id: "ck316-r1-q2",
              level: "Thông hiểu",
              question:
                "Nếu chỉ có thực tiễn mà thiếu lý luận hướng dẫn thì theo Hồ Chí Minh sẽ dẫn tới căn bệnh nào?",
              options: [
                "Thực tiễn mù quáng, dễ mắc bệnh chủ quan",
                "Bệnh lý luận suông",
                "Bệnh giáo điều trích dẫn kinh viện",
                "Bệnh cầu toàn chậm tiến độ",
              ],
              correct: 0,
              explanation:
                "Hồ Chí Minh phân biệt hai thái cực sai lầm: thiếu lý luận → “thực tiễn mù quáng, dễ mắc bệnh chủ quan”; xa rời thực tiễn → “lý luận suông”.",
            },
            {
              id: "ck316-r1-q3",
              level: "Vận dụng",
              question:
                "Sinh viên vận dụng nguyên tắc thống nhất lý luận với thực tiễn trong học tập môn Tư tưởng Hồ Chí Minh đúng đắn nhất bằng cách nào?",
              options: [
                "Học thuộc lòng nguyên văn giáo trình để đối phó kỳ thi",
                "Nắm vững kiến thức cốt lõi gắn với phân tích các vấn đề thực tiễn xã hội và rèn luyện phong cách sống hằng ngày",
                "Chỉ chú trọng kỹ năng thực hành, bỏ qua nền tảng lý luận chính trị",
                "Chờ ra trường đi làm mới bắt đầu tìm hiểu thực tiễn",
              ],
              correct: 1,
              explanation:
                "Học đi đôi với hành: hiểu chắc lý luận kết hợp soi chiếu thực tiễn đời sống và chuyển hóa thành hành động rèn luyện cụ thể của sinh viên.",
            },
          ],
        },
        {
          id: "ck316-r2",
          chapter: "Chương 4",
          source: "Giáo án CHUONG 4.1 (1).ppt (SGU · 11/2025)",
          title: "Bài đọc 2",
          passage:
            "Bàn về nguyên tắc tổ chức, sinh hoạt Đảng, Hồ Chí Minh viết: “Một người dù khôn ngoan tài giỏi mấy, dù nhiều kinh nghiệm đến đâu, cũng chỉ trông thấy, chỉ xem xét được một hoặc nhiều mặt của vấn đề, không thể trông thấy và xem xét tất cả mọi mặt của một vấn đề. Vì vậy, cần phải có nhiều người... Góp kinh nghiệm và sự xem xét của nhiều người thì vấn đề đó được thấy rõ khắp mọi mặt.” Đồng thời, khi phân biệt bản chất Nhà nước dân chủ mới, Người phân tách rành mạch hai khía cạnh: Nhà nước của nhân dân khẳng định vị thế “dân là chủ”, còn Nhà nước do nhân dân khẳng định vai trò hành động “dân làm chủ”. (Theo Giáo án CHUONG 4.1 (1).ppt SGU, cập nhật 11/2025)",
          questions: [
            {
              id: "ck316-r2-q1",
              level: "Nhận biết",
              question:
                "Đoạn trích “Một người dù khôn ngoan tài giỏi mấy... cũng chỉ trông thấy một hoặc nhiều mặt của vấn đề” thể hiện nguyên tắc sinh hoạt Đảng nào?",
              options: [
                "Tập thể lãnh đạo, cá nhân phụ trách",
                "Tự phê bình và phê bình",
                "Kỷ luật nghiêm minh, tự giác",
                "Đoàn kết quốc tế",
              ],
              correct: 0,
              explanation:
                "Trích nguyên văn câu hỏi từ Giáo án CHUONG 4.1 (1).ppt: đoạn trích giải thích vì sao phải thực hiện nguyên tắc Tập thể lãnh đạo, cá nhân phụ trách (tập hợp trí tuệ nhiều người để thấy rõ mọi mặt).",
            },
            {
              id: "ck316-r2-q2",
              level: "Thông hiểu",
              question:
                "Theo Giáo án Chương 4, cặp khái niệm “Nhà nước của nhân dân” và “Nhà nước do nhân dân” lần lượt tương ứng với hai cụm từ nào của Hồ Chí Minh?",
              options: [
                "Của nhân dân = “Dân là chủ”; Do nhân dân = “Dân làm chủ”",
                "Của nhân dân = “Dân làm chủ”; Do nhân dân = “Dân là chủ”",
                "Cả hai đều chỉ nghĩa Nhà nước bao cấp toàn diện",
                "Của nhân dân = Nhà nước lập ra dân; Do nhân dân = Nhà nước quản lý dân",
              ],
              correct: 0,
              explanation:
                "Trích từ chuỗi 4 câu trắc nghiệm Nhà nước trong Giáo án CHUONG 4.1 (1).ppt: Nhà nước của dân nhấn mạnh ĐỊA VỊ “Dân là chủ” (quyền lực thuộc về dân); Nhà nước do dân nhấn mạnh QUYỀN & NGHĨA VỤ HÀNH ĐỘNG “Dân làm chủ” (dân tổ chức, bầu cử, kiểm soát).",
            },
            {
              id: "ck316-r2-q3",
              level: "Vận dụng",
              question:
                "Trong thực hiện nguyên tắc “Tập thể lãnh đạo, cá nhân phụ trách”, Hồ Chí Minh yêu cầu cần đặc biệt khắc phục hai căn bệnh nào?",
              options: [
                "Tệ độc đoán, chuyên quyền và tệ dựa dẫm, ỷ lại tập thể",
                "Tư tưởng phục tùng chân lý và tinh thần kỷ luật",
                "Thái độ dân chủ thảo luận công khai",
                "Việc phân công nhiệm vụ rõ ràng cho từng cá nhân",
              ],
              correct: 0,
              explanation:
                "Trích nguyên văn câu hỏi từ Giáo án CHUONG 4.1 (1).ppt: thiếu tập thể lãnh đạo dễ sinh độc đoán, chuyên quyền; thiếu cá nhân phụ trách dễ sinh dựa dẫm, ỷ lại tập thể, vô trách nhiệm.",
            },
          ],
        },
        {
          id: "ck316-r3",
          chapter: "Chương 5",
          source: "Giáo án CHUONG 5.ppt (SGU)",
          title: "Bài đọc 3",
          passage:
            "Tại buổi ra mắt Đảng Lao động Việt Nam (ngày 3/3/1951), Chủ tịch Hồ Chí Minh thay mặt Đảng tuyên bố trước toàn thể dân tộc: “Mục đích của Đảng Lao động Việt Nam có thể gồm trong tám chữ là: ĐOÀN KẾT TOÀN DÂN, PHỤNG SỰ TỔ QUỐC.” Đó là sự đúc kết bài học lớn từ lịch sử hàng nghìn năm dựng nước và giữ nước của dân tộc. Trong khối đại đoàn kết toàn dân tộc, Người xác định nền tảng vững chắc là liên minh công – nông – trí thức, còn trong đoàn kết với các dân tộc trên thế giới, Người giương cao ngọn cờ độc lập dân tộc, tự do và quyền bình đẳng giữa các dân tộc. (Theo Giáo án CHUONG 5.ppt SGU)",
          questions: [
            {
              id: "ck316-r3-q1",
              level: "Nhận biết",
              question:
                "Tám chữ khái quát mục đích của Đảng Lao động Việt Nam do Chủ tịch Hồ Chí Minh tuyên bố trong đoạn trích là gì?",
              options: [
                "Đoàn kết toàn dân, phụng sự Tổ quốc",
                "Cần, kiệm, liêm, chính, chí công vô tư",
                "Trung với nước, hiếu với dân, vì dân",
                "Tự do cho đồng bào, độc lập Tổ quốc",
              ],
              correct: 0,
              explanation:
                "Đoạn trích từ Giáo án CHUONG 5.ppt nêu rõ tám chữ: “Đoàn kết toàn dân, phụng sự Tổ quốc”.",
            },
            {
              id: "ck316-r3-q2",
              level: "Thông hiểu",
              question:
                "Theo đoạn trích, khi thực hiện đoàn kết với các dân tộc trên thế giới, Hồ Chí Minh giương cao ngọn cờ nào?",
              options: [
                "Độc lập dân tộc, tự do và quyền bình đẳng giữa các dân tộc",
                "Liên minh quân sự khép kín theo khu vực",
                "Cạnh tranh thương mại và bảo hộ mậu dịch",
                "Đồng hóa văn hóa theo chuẩn mực phương Tây",
              ],
              correct: 0,
              explanation:
                "Hồ Chí Minh giương cao ngọn cờ độc lập dân tộc gắn liền với tự do và quyền bình đẳng giữa các dân tộc để tập hợp rộng rãi bạn bè quốc tế.",
            },
            {
              id: "ck316-r3-q3",
              level: "Vận dụng",
              question:
                "Quan điểm “Đoàn kết toàn dân, phụng sự Tổ quốc” gợi mở trách nhiệm cốt lõi nào cho sinh viên trong bối cảnh đất nước phát triển và hội nhập hiện nay?",
              options: [
                "Tôn trọng sự đa dạng vùng miền, dân tộc, tôn giáo; giữ gìn đoàn kết tập thể và tích cực học tập đóng góp cho cộng đồng",
                "Chỉ kết nối với những người cùng quê hương, cùng chuyên ngành",
                "Đứng ngoài các hoạt động tập thể để tập trung lợi ích cá nhân",
                "Bắt chước máy móc lối sống nước ngoài mà bỏ qua truyền thống đoàn kết dân tộc",
              ],
              correct: 0,
              explanation:
                "Sinh viên cụ thể hóa tinh thần đại đoàn kết bằng lối sống tôn trọng khác biệt chính đáng, gắn bó tập thể và cống hiến tri thức phụng sự Tổ quốc.",
            },
          ],
        },
      ],
      part3: {
        chapter: "Chương 1",
        source: "Giáo án CHUONG 1.ppt (SGU)",
        prompt:
          "Từ nguyên tắc thống nhất lý luận với thực tiễn của Hồ Chí Minh (“Thực tiễn không có lý luận hướng dẫn thì thành thực tiễn mù quáng, lý luận mà không liên hệ với thực tiễn là lý luận suông”), anh/chị hãy viết một đoạn văn (không quá 250 từ) trình bày ý nghĩa và cách vận dụng nguyên tắc này trong học tập, rèn luyện của bản thân sinh viên.",
        rubric: [
          {
            id: "r1",
            label:
              "Giải thích đúng bản chất nguyên tắc thống nhất lý luận và thực tiễn theo Hồ Chí Minh (lý luận soi đường cho thực tiễn khỏi mù quáng/chủ quan; thực tiễn kiểm chứng và làm giàu lý luận, tránh lý luận suông).",
            points: 0.75,
          },
          {
            id: "r2",
            label:
              "Phân tích ý nghĩa thực tiễn đối với chất lượng đào tạo đại học và nguồn nhân lực hiện nay (khắc phục tình trạng học vẹt, thiếu kỹ năng thực hành trước yêu cầu chuyển đổi số và thị trường lao động).",
            points: 1.0,
          },
          {
            id: "r3",
            label:
              "Nêu cách vận dụng cụ thể của bản thân sinh viên (học đi đôi với hành, làm đồ án/thực tập/nghiên cứu khoa học, rèn đạo đức “nói đi đôi với làm”), viết gọn 1 đoạn ≤ 250 từ.",
            points: 0.75,
          },
        ],
        sampleAnswer:
          "Trong hệ thống phương pháp luận Hồ Chí Minh, nguyên tắc thống nhất lý luận với thực tiễn giữ vị trí nền tảng, được Người đúc kết sắc sảo: “Thực tiễn không có lý luận hướng dẫn thì thành thực tiễn mù quáng, lý luận mà không liên hệ với thực tiễn là lý luận suông”. Trước hết, lý luận khoa học giúp định hướng mục tiêu, phương pháp đúng đắn để con người không rơi vào mò mẫm, chủ quan; ngược lại, thực tiễn sinh động là thước đo kiểm chứng chân lý và là nguồn chất liệu làm phong phú thêm lý luận. Bên cạnh đó, đặt vào bối cảnh giáo dục đại học và thị trường lao động thời chuyển đổi số hiện nay, nguyên tắc này có ý nghĩa cấp thiết trong việc khắc phục căn bệnh học vẹt, học tủ, nặng bằng cấp nhưng yếu kỹ năng thực hành và tư duy giải quyết vấn đề ở một bộ phận sinh viên. Muốn trở thành nguồn nhân lực chất lượng cao, tri thức sách vở buộc phải được chuyển hóa thành năng lực thực thi. Từ đó, là sinh viên Trường Đại học Sài Gòn, em vận dụng nguyên tắc này bằng việc học đi đôi với hành: nắm chắc kiến thức nền tảng chuyên ngành gắn với làm đồ án thực tế, tham gia nghiên cứu khoa học, thực tập doanh nghiệp và thực hành phương châm “nói đi đôi với làm” trong rèn luyện đạo đức hằng ngày.",
      },
    },

    // =========================================================================
    // 8. GIỮA KỲ THẬT — MÃ ĐỀ GK-01 (Nguyên bản TTHCM 01 — 30 phút)
    // =========================================================================
    {
      id: "gk-01",
      origin: "real",
      originBadge: "Đề thật SGU",
      originNote:
        "Nguyên bản tờ đề Kiểm tra Giữa kỳ thật SGU — Mã đề TTHCM 01 (khoảng 2021–2023).",
      code: "TTHCM 01 (GK)",
      shortTitle: "Mã đề GK-01 (Đề Giữa kỳ thật SGU — 30 phút)",
      examHeader: "ĐỀ KIỂM TRA GIỮA KÌ",
      semester: "Kiểm tra Giữa kỳ — Mã đề TTHCM 01 (Chương 1–3)",
      type: "midterm",
      durationMinutes: 30,
      part1PointsEach: 0.75,
      part2PointPattern: [0.5, 0.75, 1.0],
      part3Points: 2.5,
      essayWordLimit: 250,
      description:
        "Nguyên bản tờ đề Giữa kỳ SGU Mã đề TTHCM 01 (30 phút): 4 câu Phần 1, Bài đọc 1858 (Nguyễn Trung Trực), Bài đọc Trường Dục Thanh và Tự luận Nguồn nhân lực.",
      part1: [
        {
          id: "gk01-p1-1",
          chapter: "Chương 2",
          question:
            "Những nội dung cơ bản tư tưởng về cách mạng Việt Nam của Hồ Chí Minh được hình thành trong thời kỳ nào?",
          options: [
            "Thời kỳ 1911 – 1920",
            "Thời kỳ 1930 – 1941",
            "Thời kỳ 1920 – 1930",
            "Thời kỳ 1941 – 1969",
          ],
          correct: 2,
          explanation:
            "Thời kỳ 1920 – 1930 (kết thúc bằng sự kiện thành lập Đảng và Cương lĩnh chính trị đầu tiên 2/1930) là thời kỳ hình thành những nội dung cơ bản tư tưởng Hồ Chí Minh về cách mạng Việt Nam.",
        },
        {
          id: "gk01-p1-2",
          chapter: "Chương 3",
          question:
            "Theo Hồ Chí Minh, cách mạng giải phóng dân tộc muốn giành thắng lợi phải:",
          options: [
            "Dựa vào sự giúp đỡ của các nước có nền kinh tế phát triển",
            "Dựa vào thắng lợi của cách mạng vô sản ở chính quốc",
            "Tiến hành một cách chủ động và sáng tạo",
            "Dựa vào thắng lợi của cách mạng vô sản ở các nước thuộc địa khác",
          ],
          correct: 2,
          explanation:
            "Hồ Chí Minh khẳng định cách mạng giải phóng dân tộc cần được tiến hành một cách chủ động, sáng tạo và có khả năng giành thắng lợi trước cách mạng vô sản ở chính quốc.",
        },
        {
          id: "gk01-p1-3",
          chapter: "Chương 2",
          question:
            "Tư tưởng Hồ Chí Minh được hình thành từ những cơ sở lý luận:",
          options: [
            "Gia đình, quê hương, bối cảnh đất nước",
            "Dân tộc, Chủ nghĩa Mác – Lênin, Tuyên ngôn của Pháp và Mỹ",
            "Lòng yêu nước, tinh hoa văn hóa phương Đông và giá trị dân chủ văn hóa phương Tây",
            "Truyền thống dân tộc, tinh hoa văn hóa nhân loại, chủ nghĩa Mác – Lênin",
          ],
          correct: 3,
          explanation:
            "Ba cơ sở lý luận đầy đủ là: Giá trị truyền thống tốt đẹp của dân tộc, Tinh hoa văn hóa nhân loại và Chủ nghĩa Mác – Lênin.",
        },
        {
          id: "gk01-p1-4",
          chapter: "Chương 3",
          question:
            "Theo Hồ Chí Minh, mục tiêu về xã hội trong xây dựng chủ nghĩa xã hội ở Việt Nam là:",
          options: [
            "Dân chủ, công bằng, văn minh",
            "Ấm no, tự do, hạnh phúc",
            "Dân tộc, dân chủ, văn minh",
            "Dân giàu, nước mạnh, xã hội công bằng",
          ],
          correct: 0,
          explanation:
            "Trong 4 mục tiêu CNXH ở Việt Nam, mục tiêu về quan hệ xã hội là phải bảo đảm dân chủ, công bằng, văn minh.",
        },
      ],
      part2: [
        {
          id: "gk01-r1",
          chapter: "Chương 2",
          passage:
            "Từ 1858 đến cuối thế kỉ XIX, các phong trào đấu tranh yêu nước chống Pháp xâm lược liên tục nổ ra. Ở miền Nam, có các cuộc khởi nghĩa của Trương Định, Nguyễn Trung Trực. Ở miền Trung, có các cuộc khởi nghĩa của Trần Tấn, Đặng Như Mai, của Phan Đình Phùng. Ở miền Bắc, có các cuộc khởi nghĩa của Nguyễn Thiện Thuật, Phạm Bành và Đinh Công Tráng, Nguyễn Quang Bích, Hoàng Hoa Thám, v.v… Các cuộc khởi nghĩa, trong đó có những cuộc dưới ngọn cờ “Cần Vương” tức giúp vua cứu nước, tuy đều rất anh dũng, nhưng cuối cùng đều thất bại. Điều đó chứng tỏ nhân dân ta rất yêu nước, song giai cấp phong kiến và hệ tư tưởng của nó đã suy tàn, bất lực trước nhiệm vụ bảo vệ độc lập dân tộc. Sau khi đã hoàn thành căn bản việc bình định Việt Nam về mặt quân sự, thực dân Pháp bắt tay vào khai thác thuộc địa Việt Nam một cách mạnh mẽ và từng bước biến nước ta từ một nước phong kiến thành nước thuộc địa và phong kiến dẫn tới có sự biến đổi về cơ cấu giai cấp, tầng lớp trong xã hội.",
          questions: [
            {
              id: "gk01-r1-q1",
              level: "Nhận biết",
              question:
                "Hãy cho biết câu nói “Bao giờ Tây nhổ hết cỏ nước Nam mới hết người Nam đánh Tây” là của ai?",
              options: [
                "Trương Định",
                "Nguyễn Thiện Thuật",
                "Hoàng Hoa Thám",
                "Nguyễn Trung Trực",
              ],
              correct: 3,
              explanation:
                "Câu nói nổi tiếng khẳng định ý chí chống Pháp bất khuất này là của Anh hùng dân tộc Nguyễn Trung Trực.",
            },
            {
              id: "gk01-r1-q2",
              level: "Thông hiểu",
              question:
                "Mâu thuẫn chủ yếu nhất ở nước ta thời kỳ Pháp thuộc là:",
              options: [
                "Giai cấp nông dân với thực dân Pháp",
                "Toàn thể nhân dân Việt Nam với thực dân Pháp và tay sai",
                "Giai cấp nông dân với địa chủ, phong kiến",
                "Giai cấp công nhân với tư sản",
              ],
              correct: 1,
              explanation:
                "Mâu thuẫn chủ yếu nhất trong xã hội Việt Nam thuộc địa là giữa toàn thể nhân dân Việt Nam với thực dân Pháp xâm lược và tay sai.",
            },
            {
              id: "gk01-r1-q3",
              level: "Vận dụng",
              question:
                "Vấn đề cốt lõi của cách mạng Việt Nam cuối thế kỷ XIX đầu thế kỷ XX là:",
              options: [
                "Phải đi theo một con đường mới",
                "Phải có một giai cấp đủ mạnh để lãnh đạo cách mạng",
                "Phải học tập các cuộc cách mạng đã thành công trên thế giới",
                "Cần có một lãnh tụ vĩ đại",
              ],
              correct: 0,
              explanation:
                "Khủng hoảng lớn nhất cuối thế kỷ XIX đầu thế kỷ XX là khủng hoảng về đường lối cứu nước — yêu cầu bức thiết phải tìm ra một con đường cách mạng mới.",
            },
          ],
        },
        {
          id: "gk01-r2",
          chapter: "Chương 2",
          passage:
            "Tiếp thu truyền thống tốt đẹp của quê hương, gia đình, được theo học các vị túc nho và tiếp xúc với nhiều loại sách, báo tiến bộ ở các trường, lớp tại Vinh, tại kinh đô Huế, hiểu rõ tình cảnh nước nhà bị giặc ngoại xâm đô hộ, Hồ Chí Minh sớm có tư tưởng yêu nước và thể hiện rõ trong hành động. Hồ Chí Minh đã tham gia phong trào chống thuế ở Trung Kỳ (năm 1908). Là Thầy giáo ở Trường Dục Thanh, Phan Thiết, khi dạy học cũng như trong sinh hoạt, Hồ Chí Minh thường dành hết tâm huyết truyền thụ cho học sinh lòng yêu nước và những suy nghĩ về vận mệnh nước nhà.",
          questions: [
            {
              id: "gk01-r2-q1",
              level: "Nhận biết",
              question:
                "Truyền thống quý báu nhất của dân tộc Việt Nam được Hồ Chí Minh kế thừa và phát triển là:",
              options: [
                "Lòng nhân ái",
                "Tinh thần hiếu học",
                "Cần cù lao động",
                "Chủ nghĩa yêu nước",
              ],
              correct: 3,
              explanation:
                "Chủ nghĩa yêu nước là truyền thống quý báu nhất, đứng đầu bảng giá trị tinh thần dân tộc Việt Nam.",
            },
            {
              id: "gk01-r2-q2",
              level: "Thông hiểu",
              question:
                "Tư tưởng yêu nước và chí hướng cứu nước của Hồ Chí Minh được hình thành từ đâu?",
              options: [
                "Gia đình, quê hương, đất nước",
                "Tình cảnh xã hội thuộc địa",
                "Giá trị đoàn kết, yêu nước, nhân nghĩa",
                "Truyền thống yêu nước, thương dân",
              ],
              correct: 0,
              explanation:
                "Tư tưởng yêu nước và chí hướng cứu nước trước 1911 được hình thành từ truyền thống gia đình, quê hương và bối cảnh đất nước.",
            },
            {
              id: "gk01-r2-q3",
              level: "Vận dụng",
              question:
                "Đặc điểm tuổi trẻ của Hồ Chí Minh (trước 1911) là:",
              options: [
                "Sớm nhận thức sâu sắc về chủ nghĩa Mác – Lênin",
                "Có học thức uyên thâm, học rộng biết nhiều",
                "Trung với nước, hiếu với dân",
                "Suy ngẫm sâu sắc về Tổ quốc và thời cuộc",
              ],
              correct: 3,
              explanation:
                "Trước 1911, tuổi trẻ Hồ Chí Minh nổi bật ở việc sớm suy ngẫm sâu sắc về vận mệnh Tổ quốc và thời cuộc.",
            },
          ],
        },
      ],
      part3: {
        chapter: "Chương 6",
        prompt:
          "Anh/Chị hãy trình bày ngắn gọn hạn chế lớn nhất của nguồn nhân lực của nước ta hiện nay. Liên hệ thực tiễn nguồn nhân lực ở ngành nghề anh/chị đang học.",
        rubric: [
          {
            id: "r1",
            label:
              "Xác định và phân tích ngắn gọn hạn chế lớn nhất của nguồn nhân lực Việt Nam hiện nay (thiếu nhân lực chất lượng cao, kỹ năng thực hành/ngoại ngữ/tác phong công nghiệp còn yếu).",
            points: 1.0,
          },
          {
            id: "r2",
            label:
              "Liên hệ thực tiễn rõ ràng với nguồn nhân lực trong ngành nghề đang theo học.",
            points: 0.75,
          },
          {
            id: "r3",
            label:
              "Đề xuất hành động khắc phục cụ thể cho bản thân gắn với tinh thần tự học của Hồ Chí Minh, gọn trong ~250 từ.",
            points: 0.75,
          },
        ],
        sampleAnswer:
          "Theo tôi, hạn chế lớn nhất của nguồn nhân lực Việt Nam hiện nay là sự thiếu hụt lao động chất lượng cao đi kèm với điểm yếu về kỹ năng thực hành, ngoại ngữ và tác phong công nghiệp. Dù sở hữu cơ cấu dân số trẻ và cần cù, tỷ lệ lao động qua đào tạo có trình độ chuyên môn sâu vẫn còn thấp; nhiều sinh viên mới ra trường nắm lý thuyết nhưng còn lúng túng khi xử lý bài toán thực tế, thiếu kỷ luật thời gian và kỹ năng hợp tác trong môi trường quốc tế.\n\nLiên hệ thực tiễn ngành học của tôi hiện nay, thị trường lao động thay đổi rất nhanh trước làn sóng tự động hóa và trí tuệ nhân tạo, đòi hỏi nhân lực phải có khả năng tự cập nhật công nghệ, đọc tài liệu tiếng Anh chuyên ngành và làm việc nhóm chuyên nghiệp. Tuy nhiên, không ít sinh viên vẫn học thụ động theo giáo trình cũ và ngại va chạm thực tế. Vận dụng phương châm “học đi đôi với hành” và tinh thần tự học suốt đời của Chủ tịch Hồ Chí Minh, tôi đang chủ động rèn tiếng Anh chuyên ngành hằng ngày, tham gia dự án thực tế để nâng cao tay nghề và rèn tính kỷ luật, trách nhiệm ngay từ trên ghế nhà trường.",
      },
    },

    // =========================================================================
    // 9. GIỮA KỲ THẬT — MÃ ĐỀ GK-02 (Nguyên bản TTHCM 02 — 30 phút)
    // =========================================================================
    {
      id: "gk-02",
      origin: "real",
      originBadge: "Đề thật SGU",
      originNote:
        "Nguyên bản tờ đề Kiểm tra Giữa kỳ thật SGU — Mã đề TTHCM 02 (khoảng 2021–2023).",
      code: "TTHCM 02 (GK)",
      shortTitle: "Mã đề GK-02 (Đề Giữa kỳ thật SGU — 30 phút)",
      examHeader: "ĐỀ KIỂM TRA GIỮA KÌ",
      semester: "Kiểm tra Giữa kỳ — Mã đề TTHCM 02 (Chương 1–3)",
      type: "midterm",
      durationMinutes: 30,
      part1PointsEach: 0.75,
      part2PointPattern: [0.5, 0.75, 1.0],
      part3Points: 2.5,
      essayWordLimit: 250,
      description:
        "Nguyên bản tờ đề Giữa kỳ SGU Mã đề TTHCM 02 (30 phút): 4 câu Phần 1, Bài đọc Bước ngoặt 1920, Bài đọc Nho giáo – Tôn Trung Sơn và Tự luận Thời kỳ quá độ.",
      part1: [
        {
          id: "gk02-p1-1",
          chapter: "Chương 2",
          question:
            "Tư tưởng Hồ Chí Minh được hình thành từ những cơ sở lý luận:",
          options: [
            "Gia đình, quê hương, bối cảnh đất nước",
            "Dân tộc, Chủ nghĩa Mác – Lênin, Tuyên ngôn của Pháp và Mỹ",
            "Lòng yêu nước, tinh hoa văn hóa phương Đông và giá trị dân chủ văn hóa phương Tây",
            "Truyền thống dân tộc, tinh hoa văn hóa nhân loại, chủ nghĩa Mác – Lênin",
          ],
          correct: 3,
          explanation:
            "Ba cơ sở lý luận gồm: Truyền thống dân tộc, tinh hoa văn hóa nhân loại và chủ nghĩa Mác – Lênin.",
        },
        {
          id: "gk02-p1-2",
          chapter: "Chương 2",
          question:
            "Khẩu hiệu “Độc lập – Tự do – Hạnh phúc” được Bác Hồ kế thừa từ:",
          options: [
            "Khẩu hiệu “Tự do – Bình đẳng – Bác ái”",
            "Tuyên ngôn độc lập của Mỹ",
            "Chủ nghĩa Tam dân của Tôn Trung Sơn",
            "Tuyên ngôn độc lập của nước Việt Nam",
          ],
          correct: 2,
          explanation:
            "Hồ Chí Minh phát triển sáng tạo Chủ nghĩa Tam dân (Dân tộc độc lập, Dân quyền tự do, Dân sinh hạnh phúc) của Tôn Trung Sơn thành tiêu ngữ Độc lập – Tự do – Hạnh phúc.",
        },
        {
          id: "gk02-p1-3",
          chapter: "Chương 3",
          question:
            "Theo tư tưởng Hồ Chí Minh, mục tiêu về chính trị trong xây dựng chủ nghĩa xã hội ở Việt Nam là:",
          options: [
            "Xây dựng chế độ dân chủ, thể hiện quyền là chủ và làm chủ của nhân dân",
            "Tăng cường vai trò lãnh đạo của Đảng mang bản chất giai cấp công nhân",
            "Đảm bảo tính nghiêm minh của pháp luật trong quản lý đời sống xã hội",
            "Thường xuyên xây dựng, chỉnh đốn Đảng Cộng sản Việt Nam trong sạch, vững mạnh",
          ],
          correct: 0,
          explanation:
            "Mục tiêu về chính trị của CNXH là xây dựng chế độ dân chủ, bảo đảm quyền là chủ và làm chủ thực sự của nhân dân.",
        },
        {
          id: "gk02-p1-4",
          chapter: "Chương 3",
          question:
            "Theo Hồ Chí Minh, khi nào thì sẽ dùng bạo lực cách mạng để chống lại bạo lực phản cách mạng của kẻ thù?",
          options: [
            "Khi kẻ thù sử dụng bạo lực",
            "Khi kẻ thù buộc chúng ta phải sử dụng bạo lực",
            "Khi kẻ thù tấn công xâm lược",
            "Khi không thể đàm phán được",
          ],
          correct: 1,
          explanation:
            "Hồ Chí Minh vốn yêu chuộng hòa bình, chỉ sử dụng bạo lực cách mạng \"khi kẻ thù buộc chúng ta phải sử dụng bạo lực\".",
        },
      ],
      part2: [
        {
          id: "gk02-r1",
          chapter: "Chương 2",
          passage:
            "Hồ Chí Minh đã tìm thấy và xác định rõ phương hướng đấu tranh giải phóng dân tộc Việt Nam theo con đường cách mạng vô sản qua nghiên cứu “Sơ thảo lần thứ nhất những luận cương về vấn đề dân tộc và vấn đề thuộc địa” của Lênin, và nhiều tài liệu liên quan đến Quốc tế Cộng sản vào tháng 7-1920. Cùng với việc tích cực tham gia các hoạt động thực tế trong Đảng Xã hội Pháp, Người hiểu biết sâu sắc hơn về chủ nghĩa Lênin, Quốc tế Cộng sản, về cách mạng vô sản, về phong trào giải phóng dân tộc trên thế giới. Với những nhận thức cách mạng mới, Hồ Chí Minh cùng những người phái tả trong Đảng Xã hội Pháp tại Đại hội Tua (từ ngày 25 đến ngày 30-12-1920), bỏ phiếu tán thành Quốc tế Cộng sản, tham gia sáng lập Đảng Cộng sản Pháp, trở thành người cộng sản Việt Nam đầu tiên. Đây là bước ngoặt quan trọng trong cuộc đời Hồ Chí Minh, bước ngoặt chủ nghĩa yêu nước kết hợp chặt chẽ với lập trường cách mạng vô sản.",
          questions: [
            {
              id: "gk02-r1-q1",
              level: "Nhận biết",
              question:
                "Hồ Chí Minh đã xác định “phương hướng đấu tranh giải phóng dân tộc Việt Nam theo con đường cách mạng vô sản” trong thời kỳ nào?",
              options: [
                "Trước năm 1911",
                "Từ năm 1930 đến năm 1941",
                "Từ năm 1921 đến năm 1930",
                "Từ năm 1911 đến năm 1920",
              ],
              correct: 3,
              explanation:
                "Thời kỳ từ năm 1911 đến năm 1920 là giai đoạn tìm thấy con đường cứu nước theo cách mạng vô sản.",
            },
            {
              id: "gk02-r1-q2",
              level: "Thông hiểu",
              question:
                "Trước tháng 12/1920, Nguyễn Ái Quốc là thành viên của tổ chức nào?",
              options: [
                "Quốc tế Cộng sản",
                "Không tham gia tổ chức nào",
                "Đảng Cộng sản Pháp",
                "Đảng Xã hội Pháp",
              ],
              correct: 3,
              explanation:
                "Trước Đại hội Tua (12/1920), Nguyễn Ái Quốc hoạt động trong Đảng Xã hội Pháp.",
            },
            {
              id: "gk02-r1-q3",
              level: "Vận dụng",
              question:
                "Với việc biểu quyết tán thành Quốc tế Cộng sản cho thấy:",
              options: [
                "Nguyễn Ái Quốc, từ một người yêu nước trở thành một người cộng sản",
                "Nguyễn Ái Quốc quyết tâm lên án tội ác của chủ nghĩa thực dân",
                "Nguyễn Ái Quốc đã tìm được con đường cứu nước cho dân tộc Việt Nam",
                "Tư tưởng Hồ Chí Minh về con đường cách mạng vô sản đã hình thành",
              ],
              correct: 0,
              explanation:
                "Đánh dấu bước chuyển biến về chất: từ một người yêu nước trở thành người cộng sản Việt Nam đầu tiên.",
            },
          ],
        },
        {
          id: "gk02-r2",
          chapter: "Chương 2",
          passage:
            "Hồ Chí Minh đã chú ý kế thừa, phát triển tinh thần đấu tranh anh dũng, bất khuất vì độc lập, tự do của Tổ quốc, nhằm bảo vệ chủ quyền quốc gia và sự toàn vẹn lãnh thổ của chủ nghĩa yêu nước Việt Nam. Ngoài ra, Hồ Chí Minh còn chú ý kế thừa, phát triển nhiều ý tưởng của các trường phái khác nhau trong các nhà tư tưởng phương Đông cổ đại như Đức Phật, Khổng Tử, Mặc Tử, Hàn Phi Tử, Quản Tử, v.v… Và, Hồ Chí Minh cũng chú ý tìm hiểu những trào lưu tư tưởng tiến bộ thời cận hiện đại ở Ấn Độ, Trung Quốc như chủ nghĩa Găngđi, chủ nghĩa Tam dân của Tôn Trung Sơn. Hồ Chí Minh đã phát triển sáng tạo các quan điểm về dân tộc, dân quyền, dân sinh trong cách mạng dân chủ tư sản ở Trung Quốc thành tư tưởng đấu tranh cho Độc lập – Tự do – Hạnh phúc của dân tộc Việt Nam theo con đường cách mạng vô sản.",
          questions: [
            {
              id: "gk02-r2-q1",
              level: "Nhận biết",
              question:
                "Theo Hồ Chí Minh, ưu điểm lớn nhất của Nho giáo là:",
              options: [
                "Chính sách phù hợp với thực tiễn Việt Nam",
                "Sự tu dưỡng, rèn luyện đạo đức con người",
                "Tinh thần bình đẳng, chống phân biệt đẳng cấp",
                "Yêu thương con người",
              ],
              correct: 1,
              explanation:
                "Hồ Chí Minh đánh giá ưu điểm lớn nhất của học thuyết Khổng Tử (Nho giáo) là sự tu dưỡng, rèn luyện đạo đức cá nhân.",
            },
            {
              id: "gk02-r2-q2",
              level: "Thông hiểu",
              question:
                "Hồ Chí Minh chịu ảnh hưởng sớm và sâu sắc nhất bởi tư tưởng nào của phương Đông:",
              options: [
                "Tư tưởng Nho giáo",
                "Tư tưởng Phật giáo",
                "Chủ nghĩa Tam dân",
                "Chủ nghĩa Găngđi",
              ],
              correct: 0,
              explanation:
                "Hồ Chí Minh chịu ảnh hưởng sớm và sâu sắc nhất bởi những giá trị tích cực của Nho giáo từ gia đình nhà Nho yêu nước.",
            },
            {
              id: "gk02-r2-q3",
              level: "Vận dụng",
              question:
                "Nhà tư tưởng nào được Hồ Chí Minh tán đồng và ủng hộ nhất?",
              options: ["Tôn Trung Sơn", "Găngđi", "Khổng Tử", "Phật Thích Ca"],
              correct: 0,
              explanation:
                "Hồ Chí Minh tán đồng và đánh giá cao Chủ nghĩa Tam dân của Tôn Trung Sơn vì phù hợp với điều kiện thực tế nước ta.",
            },
          ],
        },
      ],
      part3: {
        chapter: "Chương 3",
        prompt:
          "Anh/Chị hãy phân tích thuận lợi và khó khăn của Việt Nam trong thời kỳ quá độ lên Chủ nghĩa xã hội.",
        rubric: [
          {
            id: "r1",
            label:
              "Nêu đúng đặc điểm lớn nhất của thời kỳ quá độ ở Việt Nam theo Hồ Chí Minh (từ nước nông nghiệp lạc hậu tiến thẳng lên CNXH không qua giai đoạn phát triển TBCN).",
            points: 0.75,
          },
          {
            id: "r2",
            label:
              "Phân tích rõ thuận lợi (vai trò lãnh đạo của Đảng, khối đại đoàn kết toàn dân, thành tựu Đổi mới, hội nhập & khoa học công nghệ) và khó khăn (xuất phát điểm thấp, hạ tầng và nhân lực chất lượng cao còn hạn chế, biến đổi khí hậu, diễn biến phức tạp của tình hình thế giới).",
            points: 1.0,
          },
          {
            id: "r3",
            label:
              "Nêu nguyên tắc/giải pháp ngắn gọn (“xây đi đôi với chống”, giữ vững độc lập tự chủ) và liên hệ sinh viên trong ~250 từ.",
            points: 0.75,
          },
        ],
        sampleAnswer:
          "Theo Chủ tịch Hồ Chí Minh, đặc điểm lớn nhất của Việt Nam trong thời kỳ quá độ lên chủ nghĩa xã hội là từ một nước nông nghiệp lạc hậu tiến thẳng lên chủ nghĩa xã hội, không kinh qua giai đoạn phát triển tư bản chủ nghĩa. Quá trình cải biến sâu sắc này hiện nay có nhiều thuận lợi cơ bản: sự lãnh đạo thống nhất của Đảng Cộng sản Việt Nam, khối đại đoàn kết toàn dân tộc vững chắc, thành tựu gần 40 năm Đổi mới tạo nền tảng kinh tế – xã hội ổn định, cùng cơ hội lớn từ hội nhập quốc tế và chuyển đổi số.\n\nSong song đó, Việt Nam cũng phải đối mặt với nhiều khó khăn, thử thách: xuất phát điểm kinh tế thấp, năng suất lao động và tỷ lệ nhân lực chất lượng cao chưa tương xứng yêu cầu phát triển; khoảng cách phát triển giữa các vùng miền còn lớn; tác động nghiêm trọng của biến đổi khí hậu; cạnh tranh địa chính trị phức tạp và tình trạng tham nhũng, suy thoái đạo đức ở một bộ phận cán bộ. Quán triệt nguyên tắc “xây đi đôi với chống” và tinh thần độc lập, tự chủ của Hồ Chí Minh, mỗi sinh viên hôm nay cần không ngừng học tập, làm chủ khoa học – công nghệ và sống trách nhiệm để đóng góp xây dựng đất nước ngày càng phồn vinh.",
      },
    },

    // =========================================================================
    // 10. GIỮA KỲ THẬT — MÃ ĐỀ GK-03 (Nguyên bản TTHCM 03 — 30 phút)
    // =========================================================================
    {
      id: "gk-03",
      origin: "real",
      originBadge: "Đề thật SGU",
      originNote:
        "Nguyên bản tờ đề Kiểm tra Giữa kỳ thật SGU — Mã đề TTHCM 03 (khoảng 2021–2023).",
      code: "TTHCM 03 (GK)",
      shortTitle: "Mã đề GK-03 (Đề Giữa kỳ thật SGU — 30 phút)",
      examHeader: "ĐỀ KIỂM TRA GIỮA KÌ",
      semester: "Kiểm tra Giữa kỳ — Mã đề TTHCM 03 (Chương 1–3)",
      type: "midterm",
      durationMinutes: 30,
      part1PointsEach: 0.75,
      part2PointPattern: [0.5, 0.75, 1.0],
      part3Points: 2.5,
      essayWordLimit: 250,
      description:
        "Nguyên bản tờ đề Giữa kỳ SGU Mã đề TTHCM 03 (30 phút): 4 câu Phần 1, Bài đọc Bước ngoặt 1920, Bài đọc 1858 (Trương Định & Nhà Nguyễn) và Tự luận Biển đảo.",
      part1: [
        {
          id: "gk03-p1-1",
          chapter: "Chương 1",
          question:
            "Khái niệm tư tưởng Hồ Chí Minh được Đảng Cộng sản Việt Nam chính thức sử dụng từ khi nào?",
          options: ["Năm 1945", "Năm 1986", "Năm 1991", "Năm 1969"],
          correct: 2,
          explanation:
            "Đảng ta chính thức sử dụng khái niệm Tư tưởng Hồ Chí Minh tại Đại hội đại biểu toàn quốc lần thứ VII năm 1991.",
        },
        {
          id: "gk03-p1-2",
          chapter: "Chương 3",
          question:
            "Khó khăn lớn nhất của Việt Nam trong thời kì quá độ lên chủ nghĩa xã hội là:",
          options: [
            "Bị chiến tranh tàn phá",
            "Không trải qua chế độ tư bản chủ nghĩa",
            "Bị các nước tư bản bao vây cô lập",
            "Xuất phát từ một nước lạc hậu",
          ],
          correct: 3,
          explanation:
            "Lưu ý 2 biến thể câu hỏi SGU: khi hỏi \"Khó khăn lớn nhất\" chọn \"Xuất phát từ một nước lạc hậu\"; còn khi đề hỏi ngắn \"Đặc điểm của Việt Nam trong thời kì quá độ lên CNXH là\" (như bản Giải Đề E) thì nhiều lớp khoanh \"Không trải qua chế độ tư bản chủ nghĩa\" — cả hai đều là hai vế của câu kinh điển trong giáo trình.",
        },
        {
          id: "gk03-p1-3",
          chapter: "Chương 2",
          question:
            "Tư tưởng Hồ Chí Minh được hình thành và phát triển qua mấy thời kỳ?",
          options: ["Hai thời kỳ", "Ba thời kỳ", "Bốn thời kỳ", "Năm thời kỳ"],
          correct: 3,
          explanation:
            "Tư tưởng Hồ Chí Minh hình thành và phát triển qua 5 thời kỳ (Trước 1911; 1911–1920; 1920–1930; 1930–1941; 1941–1969).",
        },
        {
          id: "gk03-p1-4",
          chapter: "Chương 3",
          question:
            "Theo Hồ Chí Minh, mục tiêu cuối cùng của việc giành độc lập dân tộc là:",
          options: [
            "Mang lại tự do cho nhân dân",
            "Mang lại quyền dân chủ",
            "Mang lại quyền bình đẳng cho dân tộc",
            "Mang lại hạnh phúc cho nhân dân",
          ],
          correct: 3,
          explanation:
            "Mục tiêu cao nhất, cuối cùng của việc giành độc lập dân tộc là mang lại cuộc sống ấm no, hạnh phúc cho nhân dân.",
        },
      ],
      part2: [
        {
          id: "gk03-r1",
          chapter: "Chương 2",
          passage:
            "Hồ Chí Minh đã tìm thấy và xác định rõ phương hướng đấu tranh giải phóng dân tộc Việt Nam theo con đường cách mạng vô sản qua nghiên cứu “Sơ thảo lần thứ nhất những luận cương về vấn đề dân tộc và vấn đề thuộc địa” của Lênin, và nhiều tài liệu liên quan đến Quốc tế Cộng sản vào tháng 7-1920. Cùng với việc tích cực tham gia các hoạt động thực tế trong Đảng Xã hội Pháp, Người hiểu biết sâu sắc hơn về chủ nghĩa Lênin, Quốc tế Cộng sản, về cách mạng vô sản, về phong trào giải phóng dân tộc trên thế giới. Với những nhận thức cách mạng mới, Hồ Chí Minh cùng những người phái tả trong Đảng Xã hội Pháp tại Đại hội Tua (từ ngày 25 đến ngày 30-12-1920), bỏ phiếu tán thành Quốc tế Cộng sản, tham gia sáng lập Đảng Cộng sản Pháp, trở thành người cộng sản Việt Nam đầu tiên. Đây là bước ngoặt quan trọng trong cuộc đời Hồ Chí Minh, bước ngoặt chủ nghĩa yêu nước kết hợp chặt chẽ với lập trường cách mạng vô sản.",
          questions: [
            {
              id: "gk03-r1-q1",
              level: "Nhận biết",
              question:
                "Hồ Chí Minh đã xác định “phương hướng đấu tranh giải phóng dân tộc Việt Nam theo con đường cách mạng vô sản” trong thời kỳ nào?",
              options: [
                "Trước năm 1911",
                "Từ năm 1930 đến năm 1941",
                "Từ năm 1911 đến năm 1920",
                "Từ năm 1921 đến năm 1930",
              ],
              correct: 2,
              explanation:
                "Sự kiện đọc Luận cương Lênin (7/1920) và Đại hội Tua (12/1920) thuộc thời kỳ 1911–1920.",
            },
            {
              id: "gk03-r1-q2",
              level: "Thông hiểu",
              question:
                "Trước tháng 12/1920, Nguyễn Ái Quốc là thành viên của tổ chức nào?",
              options: [
                "Quốc tế Cộng sản",
                "Đảng Xã hội Pháp",
                "Đảng Cộng sản Pháp",
                "Không tham gia tổ chức nào",
              ],
              correct: 1,
              explanation:
                "Trước tháng 12/1920, Nguyễn Ái Quốc là thành viên của Đảng Xã hội Pháp.",
            },
            {
              id: "gk03-r1-q3",
              level: "Vận dụng",
              question:
                "Với việc biểu quyết tán thành Quốc tế Cộng sản cho thấy:",
              options: [
                "Nguyễn Ái Quốc đã tìm được con đường cứu nước cho dân tộc Việt Nam",
                "Nguyễn Ái Quốc quyết tâm lên án tội ác của chủ nghĩa thực dân",
                "Nguyễn Ái Quốc, từ một người yêu nước trở thành một người cộng sản",
                "Tư tưởng Hồ Chí Minh về con đường cách mạng vô sản đã hình thành",
              ],
              correct: 2,
              explanation:
                "Biểu quyết tán thành Quốc tế Cộng sản và sáng lập Đảng Cộng sản Pháp đánh dấu bước ngoặt từ người yêu nước trở thành người cộng sản Việt Nam đầu tiên.",
            },
          ],
        },
        {
          id: "gk03-r2",
          chapter: "Chương 2",
          passage:
            "Từ 1858 đến cuối thế kỉ XIX, các phong trào đấu tranh yêu nước chống Pháp xâm lược liên tục nổ ra. Ở miền Nam, có các cuộc khởi nghĩa của Trương Định, Nguyễn Trung Trực. Ở miền Trung, có các cuộc khởi nghĩa của Trần Tấn, Đặng Như Mai, của Phan Đình Phùng. Ở miền Bắc, có các cuộc khởi nghĩa của Nguyễn Thiện Thuật, Phạm Bành và Đinh Công Tráng, Nguyễn Quang Bích, Hoàng Hoa Thám, v.v… Các cuộc khởi nghĩa, trong đó có những cuộc dưới ngọn cờ “Cần Vương” tức giúp vua cứu nước, tuy đều rất anh dũng, nhưng cuối cùng đều thất bại. Điều đó chứng tỏ nhân dân ta rất yêu nước, song giai cấp phong kiến và hệ tư tưởng của nó đã suy tàn, bất lực trước nhiệm vụ bảo vệ độc lập dân tộc.",
          questions: [
            {
              id: "gk03-r2-q1",
              level: "Nhận biết",
              question:
                "Vị tướng nào ở Nam Kỳ đã chống lại lệnh bãi binh của Triều đình, cùng nhân dân chống quân xâm lược Pháp?",
              options: [
                "Nguyễn Trung Trực",
                "Nguyễn Thiện Thuật",
                "Hoàng Hoa Thám",
                "Trương Định",
              ],
              correct: 3,
              explanation:
                "Trương Định được nhân dân suy tôn là \"Bình Tây Đại Nguyên Soái\", đã chống lại lệnh bãi binh của triều đình nhà Nguyễn sau Hiệp ước 1862 để cùng nhân dân Nam Kỳ kháng chiến.",
            },
            {
              id: "gk03-r2-q2",
              level: "Thông hiểu",
              question:
                "Nhà Nguyễn đã có thái độ như thế nào trước cuộc xâm lược của Pháp?",
              options: [
                "Chia rẽ, không quyết tâm chống giặc đến cùng",
                "Lãnh đạo nhân dân chống Pháp",
                "Đầu hàng giặc vô điều kiện",
                "Bán nước cầu vinh",
              ],
              correct: 0,
              explanation:
                "Triều đình nhà Nguyễn nội bộ chia rẽ (chủ chiến – chủ hòa), không quyết tâm cùng nhân dân chống giặc đến cùng mà từng bước nhượng bộ, ký hiệp ước đầu hàng.",
            },
            {
              id: "gk03-r2-q3",
              level: "Vận dụng",
              question:
                "Phong trào đấu tranh giải phóng dân tộc của nhân dân Việt Nam muốn thắng lợi thì cần phải có điều kiện gì?",
              options: [
                "Cần một con đường cách mạng mới",
                "Nhân dân phải có lòng yêu nước",
                "Phải đi theo con đường cách mạng vô sản",
                "Cần một lực lượng lãnh đạo mới",
              ],
              correct: 0,
              explanation:
                "Yêu cầu lịch sử bức thiết sau sự thất bại của khuynh hướng phong kiến là phải tìm ra một con đường cách mạng mới phù hợp với xu thế thời đại.",
            },
          ],
        },
      ],
      part3: {
        chapter: "Chương 3",
        prompt:
          "Anh/Chị hãy liên hệ trách nhiệm bản thân trong việc giữ gìn chủ quyền biển đảo quốc gia.",
        rubric: [
          {
            id: "r1",
            label:
              "Khẳng định chủ quyền biển đảo là bộ phận lãnh thổ thiêng liêng của Tổ quốc gắn với tư tưởng Hồ Chí Minh về độc lập dân tộc và toàn vẹn lãnh thổ.",
            points: 0.75,
          },
          {
            id: "r2",
            label:
              "Nêu được dẫn chứng thực tế về bảo vệ chủ quyền biển đảo hiện nay (tuyên truyền về Hoàng Sa, Trường Sa; tẩy chay/phản bác các ấn phẩm, phim ảnh gài đường lưỡi bò phi pháp).",
            points: 1.0,
          },
          {
            id: "r3",
            label:
              "Trình bày hành động cụ thể của sinh viên (học tập, nâng cao nhận thức pháp lý, truyền thông tích cực, tham gia hoạt động Đoàn – Hội, bảo vệ môi trường biển) trong ~250 từ.",
            points: 0.75,
          },
        ],
        sampleAnswer:
          "Biển đảo là một bộ phận lãnh thổ thiêng liêng không thể tách rời của Tổ quốc Việt Nam. Theo tư tưởng Hồ Chí Minh, độc lập dân tộc phải luôn gắn liền với thống nhất và toàn vẹn lãnh thổ. Trong bối cảnh tình hình Biển Đông còn tiềm ẩn nhiều phức tạp, việc giữ gìn chủ quyền biển đảo không chỉ là nhiệm vụ của lực lượng vũ trang nơi đầu sóng ngọn gió mà còn là trách nhiệm thiết thực của mỗi sinh viên ngay trên đất liền.\n\nVới trách nhiệm của bản thân, tôi chủ động tìm hiểu kiến thức lịch sử và cơ sở pháp lý quốc tế khẳng định chủ quyền không thể tranh cãi của Việt Nam đối với quần đảo Hoàng Sa và Trường Sa. Trên không gian mạng, tôi luôn tỉnh táo tiếp nhận thông tin, kiên quyết đấu tranh, phản bác các luận điệu xuyên tạc và không ủng hộ những bộ phim, ấn phẩm gài cắm “đường lưỡi bò” phi pháp. Bên cạnh đó, tôi tích cực tham gia các hoạt động Đoàn – Hội tuyên truyền về văn hóa biển đảo, bảo vệ môi trường biển và nỗ lực học tập, rèn luyện chuyên môn thật tốt để góp phần xây dựng đất nước hùng mạnh — chỗ dựa vững chắc cho sự nghiệp bảo vệ chủ quyền quốc gia.",
      },
    },

    // =========================================================================
    // 11. GIỮA KỲ THẬT — MÃ ĐỀ GK-04 (Nguyên bản TTHCM 04 — 30 phút)
    // =========================================================================
    {
      id: "gk-04",
      origin: "real",
      originBadge: "Đề thật SGU",
      originNote:
        "Nguyên bản tờ đề Kiểm tra Giữa kỳ thật SGU — Mã đề TTHCM 04 (khoảng 2021–2023).",
      code: "TTHCM 04 (GK)",
      shortTitle: "Mã đề GK-04 (Đề Giữa kỳ thật SGU — 30 phút)",
      examHeader: "ĐỀ KIỂM TRA GIỮA KÌ",
      semester: "Kiểm tra Giữa kỳ — Mã đề TTHCM 04 (Chương 1–3)",
      type: "midterm",
      durationMinutes: 30,
      part1PointsEach: 0.75,
      part2PointPattern: [0.5, 0.75, 1.0],
      part3Points: 2.5,
      essayWordLimit: 250,
      description:
        "Nguyên bản tờ đề Giữa kỳ SGU Mã đề TTHCM 04 (30 phút): 4 câu Phần 1 (có câu tránh “lý luận suông”), Bài đọc Cần Vương 1858, Bài đọc Nho giáo và Tự luận Khó khăn CNH–HĐH.",
      part1: [
        {
          id: "gk04-p1-1",
          chapter: "Chương 1",
          question:
            "Cơ sở phương pháp luận nào sau đây nếu thực hiện tốt sẽ không mắc khuyết điểm “chủ quan”, “mù quáng”, “lý luận suông” khi nghiên cứu học tập môn học tư tưởng Hồ Chí Minh?",
          options: [
            "Quan điểm thực tiễn và nguyên tắc lý luận gắn với thực tiễn",
            "Bảo đảm sự thống nhất nguyên tắc tính đảng và tính khoa học",
            "Quan điểm toàn diện và hệ thống",
            "Quan điểm lịch sử – cụ thể",
          ],
          correct: 0,
          explanation:
            "Nguyên tắc thống nhất lý luận và thực tiễn giúp khắc phục cả hai căn bệnh \"thực tiễn mù quáng\" và \"lý luận suông\".",
        },
        {
          id: "gk04-p1-2",
          chapter: "Chương 3",
          question:
            "Theo Hồ Chí Minh, khi nào thì sẽ dùng bạo lực cách mạng để chống lại bạo lực phản cách mạng của kẻ thù?",
          options: [
            "Khi kẻ thù sử dụng bạo lực",
            "Khi kẻ thù tấn công xâm lược",
            "Khi kẻ thù buộc chúng ta phải sử dụng bạo lực",
            "Khi không thể đàm phán được",
          ],
          correct: 2,
          explanation:
            "Chúng ta luôn tranh thủ khả năng hòa bình, chỉ sử dụng bạo lực cách mạng khi kẻ thù buộc chúng ta phải sử dụng bạo lực.",
        },
        {
          id: "gk04-p1-3",
          chapter: "Chương 3",
          question:
            "Theo Hồ Chí Minh, lực lượng của cách mạng giải phóng dân tộc là:",
          options: [
            "Liên minh giai cấp công nhân, nông dân và tầng lớp trí thức",
            "Những người yêu nước Việt Nam và những người yêu chuộng hòa bình trên thế giới",
            "Toàn thể dân tộc Việt Nam nòng cốt là liên minh công – nông – trí thức",
            "Quân đội nhân dân Việt Nam",
          ],
          correct: 2,
          explanation:
            "Cách mạng giải phóng dân tộc là sự nghiệp của toàn thể dân tộc Việt Nam (đại đoàn kết toàn dân), trong đó nòng cốt/nền tảng là liên minh công – nông (và trí thức).",
        },
        {
          id: "gk04-p1-4",
          chapter: "Chương 2",
          question:
            "Phong trào yêu nước dưới ngọn cờ “giúp vua cứu nước” đi theo khuynh hướng tư tưởng nào?",
          options: [
            "Dân chủ tư sản",
            "Quân chủ lập hiến",
            "Phong kiến",
            "Dân chủ",
          ],
          correct: 2,
          explanation:
            "Phong trào Cần Vương (\"giúp vua cứu nước\") đi theo khuynh hướng tư tưởng phong kiến.",
        },
      ],
      part2: [
        {
          id: "gk04-r1",
          chapter: "Chương 2",
          passage:
            "Từ 1858 đến cuối thế kỉ XIX, các phong trào đấu tranh yêu nước chống Pháp xâm lược liên tục nổ ra. Ở miền Nam, có các cuộc khởi nghĩa của Trương Định, Nguyễn Trung Trực. Ở miền Trung, có các cuộc khởi nghĩa của Trần Tấn, Đặng Như Mai, của Phan Đình Phùng. Ở miền Bắc, có các cuộc khởi nghĩa của Nguyễn Thiện Thuật, Phạm Bành và Đinh Công Tráng, Nguyễn Quang Bích, Hoàng Hoa Thám, v.v… Các cuộc khởi nghĩa, trong đó có những cuộc dưới ngọn cờ “Cần Vương” tức giúp vua cứu nước, tuy đều rất anh dũng, nhưng cuối cùng đều thất bại. Điều đó chứng tỏ nhân dân ta rất yêu nước, song giai cấp phong kiến và hệ tư tưởng của nó đã suy tàn, bất lực trước nhiệm vụ bảo vệ độc lập dân tộc.",
          questions: [
            {
              id: "gk04-r1-q1",
              level: "Nhận biết",
              question:
                "Hãy cho biết câu nói “Bao giờ Tây nhổ hết cỏ nước Nam mới hết người Nam đánh Tây” là của ai?",
              options: [
                "Trương Định",
                "Nguyễn Thiện Thuật",
                "Hoàng Hoa Thám",
                "Nguyễn Trung Trực",
              ],
              correct: 3,
              explanation:
                "Câu nói nổi tiếng này là của Anh hùng dân tộc Nguyễn Trung Trực.",
            },
            {
              id: "gk04-r1-q2",
              level: "Thông hiểu",
              question:
                "Mâu thuẫn chủ yếu nhất ở nước ta dưới thời kỳ Pháp thuộc là:",
              options: [
                "Giai cấp nông dân với thực dân Pháp",
                "Toàn thể nhân dân Việt Nam với thực dân Pháp và tay sai",
                "Giai cấp nông dân với địa chủ, phong kiến",
                "Giai cấp công nhân với tư sản",
              ],
              correct: 1,
              explanation:
                "Mâu thuẫn chủ yếu nhất dưới thời Pháp thuộc là giữa toàn thể nhân dân Việt Nam với thực dân Pháp và tay sai.",
            },
            {
              id: "gk04-r1-q3",
              level: "Vận dụng",
              question:
                "Vấn đề cốt lõi của cách mạng Việt Nam cuối thế kỷ XIX đầu thế kỷ XX là gì?",
              options: [
                "Phải đi theo một con đường mới",
                "Phải có một giai cấp đủ mạnh để đứng ra lãnh đạo",
                "Phải học tập các cuộc cách mạng đã thành công trên thế giới",
                "Cần có một lãnh tụ vĩ đại",
              ],
              correct: 0,
              explanation:
                "Khủng hoảng lớn nhất đặt ra vấn đề cốt lõi là phải tìm ra một con đường cứu nước mới.",
            },
          ],
        },
        {
          id: "gk04-r2",
          chapter: "Chương 2",
          passage:
            "Hồ Chí Minh đã chú ý kế thừa, phát triển tinh thần đấu tranh anh dũng, bất khuất vì độc lập, tự do của Tổ quốc, nhằm bảo vệ chủ quyền quốc gia và sự toàn vẹn lãnh thổ của chủ nghĩa yêu nước Việt Nam. Ngoài ra, Hồ Chí Minh còn chú ý kế thừa, phát triển nhiều ý tưởng của các trường phái khác nhau trong các nhà tư tưởng phương Đông cổ đại như Đức Phật, Khổng Tử, Mặc Tử, Hàn Phi Tử, Quản Tử, v.v… Và, Hồ Chí Minh cũng chú ý tìm hiểu những trào lưu tư tưởng tiến bộ thời cận hiện đại ở Ấn Độ, Trung Quốc như chủ nghĩa Găngđi, chủ nghĩa Tam dân của Tôn Trung Sơn. Hồ Chí Minh đã phát triển sáng tạo các quan điểm về dân tộc, dân quyền, dân sinh trong cách mạng dân chủ tư sản ở Trung Quốc thành tư tưởng đấu tranh cho Độc lập – Tự do – Hạnh phúc của dân tộc Việt Nam theo con đường cách mạng vô sản.",
          questions: [
            {
              id: "gk04-r2-q1",
              level: "Nhận biết",
              question:
                "Theo Hồ Chí Minh, ưu điểm lớn nhất của Nho giáo là:",
              options: [
                "Chính sách phù hợp với thực tiễn Việt Nam",
                "Sự tu dưỡng, rèn luyện đạo đức con người",
                "Tinh thần bình đẳng, chống phân biệt đẳng cấp",
                "Yêu thương con người",
              ],
              correct: 1,
              explanation:
                "Ưu điểm lớn nhất của Nho giáo theo Hồ Chí Minh là sự tu dưỡng, rèn luyện đạo đức cá nhân.",
            },
            {
              id: "gk04-r2-q2",
              level: "Thông hiểu",
              question:
                "Hồ Chí Minh chịu ảnh hưởng sớm và sâu sắc nhất bởi tư tưởng nào của phương Đông:",
              options: [
                "Tư tưởng Nho giáo",
                "Tư tưởng Phật giáo",
                "Chủ nghĩa Tam dân",
                "Chủ nghĩa Găngđi",
              ],
              correct: 0,
              explanation:
                "Hồ Chí Minh chịu ảnh hưởng sớm và sâu sắc nhất bởi tư tưởng Nho giáo.",
            },
            {
              id: "gk04-r2-q3",
              level: "Vận dụng",
              question:
                "Nhà tư tưởng nào được Hồ Chí Minh tán đồng và ủng hộ nhất?",
              options: ["Tôn Trung Sơn", "Găngđi", "Khổng Tử", "Phật Thích Ca"],
              correct: 0,
              explanation:
                "Hồ Chí Minh tán đồng và đánh giá cao Chủ nghĩa Tam dân của Tôn Trung Sơn.",
            },
          ],
        },
      ],
      part3: {
        chapter: "Chương 3",
        prompt:
          "Anh/Chị hãy phân tích những khó khăn của Việt Nam trong thời kỳ CNH, HĐH ở nước ta hiện nay.",
        rubric: [
          {
            id: "r1",
            label:
              "Nêu được bối cảnh CNH–HĐH ở Việt Nam xuất phát từ nền kinh tế nông nghiệp lạc hậu theo tư tưởng Hồ Chí Minh.",
            points: 0.75,
          },
          {
            id: "r2",
            label:
              "Phân tích rõ 3–4 khó khăn thực tế hiện nay (thiếu nhân lực chất lượng cao, hạ tầng chưa đồng bộ, phụ thuộc công nghệ/chuỗi cung ứng, biến đổi khí hậu và sức ép cạnh tranh quốc tế).",
            points: 1.0,
          },
          {
            id: "r3",
            label:
              "Đề xuất giải pháp ngắn gọn và liên hệ trách nhiệm học tập của sinh viên, gọn trong ~250 từ.",
            points: 0.75,
          },
        ],
        sampleAnswer:
          "Công nghiệp hóa, hiện đại hóa (CNH – HĐH) là nhiệm vụ trung tâm nhằm đưa Việt Nam thoát khỏi xuất phát điểm của một nước nông nghiệp lạc hậu như Chủ tịch Hồ Chí Minh từng chỉ rõ. Tuy đạt nhiều thành tựu nổi bật, quá trình CNH – HĐH nước ta hiện nay vẫn đối mặt với nhiều khó khăn lớn.\n\nTrước hết là thách thức về chất lượng nguồn nhân lực: tỷ lệ lao động qua đào tạo có trình độ kỹ thuật cao còn thấp, thiếu hụt chuyên gia trong các ngành mũi nhọn như bán dẫn, trí tuệ nhân tạo, trong khi năng suất lao động và tác phong công nghiệp còn hạn chế. Thứ hai, kết cấu hạ tầng giao thông, logistics và hạ tầng số chưa thật sự đồng bộ giữa đô thị và nông thôn, làm tăng chi phí sản xuất. Thứ ba, nền công nghiệp trong nước còn phụ thuộc nhiều vào doanh nghiệp FDI và nguyên liệu nhập khẩu, năng lực tự chủ công nghệ chưa cao. Ngoài ra, biến đổi khí hậu, thiên tai cực đoan và cạnh tranh thương mại toàn cầu ngày càng gay gắt cũng tạo sức ép không nhỏ. Để góp phần vượt qua những khó khăn ấy, bên cạnh chính sách cải cách của Nhà nước, mỗi sinh viên cần chủ động nâng cao trình độ chuyên môn, ngoại ngữ và tư duy sáng tạo để đáp ứng yêu cầu phát triển mới của đất nước.",
      },
    },

    // =========================================================================
    // 12. GIỮA KỲ THẬT — MÃ ĐỀ GK-05 (Đề thật SGU tháng 11/2024 — 30 phút)
    // =========================================================================
    {
      id: "gk-05",
      origin: "real",
      originBadge: "Đề thật SGU",
      originNote:
        "Nguyên bản tờ đề Kiểm tra Giữa kỳ thật SGU — HK1 năm học 2024–2025 (ảnh chụp ngày 12/11/2024).",
      code: "TTHCM 2024 (GK)",
      shortTitle: "Mã đề GK-05 (Đề Giữa kỳ thật SGU 11/2024 — 30 phút)",
      examHeader: "ĐỀ KIỂM TRA GIỮA KÌ",
      semester: "Kiểm tra Giữa kỳ — Học kỳ I năm học 2024–2025",
      type: "midterm",
      durationMinutes: 30,
      part1PointsEach: 0.75,
      part2PointPattern: [0.5, 0.75, 1.0],
      part3Points: 2.5,
      essayWordLimit: 250,
      description:
        "Nguyên bản đề Giữa kỳ SGU tháng 11/2024 (30 phút): Hạt nhân cốt lõi, Ưu điểm CN Mác, Đối tượng nghiên cứu, Tầng 1 Bảo tàng HCM (Bến Nhà Rồng), Bài đọc Khái niệm TTHCM & Thời kỳ quá độ.",
      part1: [
        {
          id: "gk05-p1-1",
          chapter: "Chương 1",
          question: "Hạt nhân cốt lõi của tư tưởng Hồ Chí Minh là gì?",
          options: [
            "Độc lập dân tộc",
            "Dân giàu, nước mạnh",
            "Độc lập dân tộc gắn với chủ nghĩa xã hội",
            "Cả ba phương án kia đều đúng",
          ],
          correct: 2,
          explanation:
            "Độc lập dân tộc gắn liền với chủ nghĩa xã hội là hạt nhân cốt lõi xuyên suốt toàn bộ hệ thống tư tưởng Hồ Chí Minh.",
        },
        {
          id: "gk05-p1-2",
          chapter: "Chương 2",
          question:
            "Theo Hồ Chí Minh, ưu điểm lớn nhất của Chủ nghĩa Mác là gì?",
          options: [
            "Phương pháp làm việc biện chứng",
            "Chủ nghĩa nhân đạo triệt để",
            "Phương pháp làm việc khoa học",
            "Bản chất cách mạng",
          ],
          correct: 0,
          explanation:
            "Hồ Chí Minh nhận định rõ: ưu điểm lớn nhất của Chủ nghĩa Mác là phương pháp làm việc biện chứng.",
        },
        {
          id: "gk05-p1-3",
          chapter: "Chương 1",
          question:
            "Đối tượng nghiên cứu môn học tư tưởng Hồ Chí Minh là gì?",
          options: [
            "Tiểu sử Hồ Chí Minh",
            "Tác phẩm Hồ Chí Minh",
            "Hệ thống các quan điểm lý luận của Hồ Chí Minh",
            "Cuộc đời, sự nghiệp Hồ Chí Minh",
          ],
          correct: 2,
          explanation:
            "Đối tượng nghiên cứu của môn học là hệ thống các quan điểm lý luận toàn diện, sâu sắc của Hồ Chí Minh về những vấn đề cơ bản của cách mạng Việt Nam.",
        },
        {
          id: "gk05-p1-4",
          chapter: "Chương 1",
          question:
            "Tầng 1 Bảo tàng Hồ Chí Minh – Chi nhánh Tp. Hồ Chí Minh (Bến Nhà Rồng) không có nội dung nào sau đây?",
          options: [
            "Xe ôtô hiệu Peugeot do Việt kiều Pháp gửi tặng năm 1964",
            "Bác Hồ với miền Nam – miền Nam với Bác Hồ",
            "Hồ Chí Minh và học tập suốt đời",
            "Phòng tưởng niệm Chủ tịch Hồ Chí Minh",
          ],
          correct: 2,
          explanation:
            "Theo cách đánh số tầng chính thức tại Bảo tàng Hồ Chí Minh – Chi nhánh TP.HCM (Bến Nhà Rồng), Tầng 1 (tầng trệt) gồm Phòng tưởng niệm Chủ tịch Hồ Chí Minh, trưng bày xe ôtô Peugeot 404 (1964) và chuyên đề \"Bác Hồ với miền Nam – miền Nam với Bác Hồ\"; còn nội dung \"Hồ Chí Minh và học tập suốt đời\" KHÔNG nằm ở Tầng 1 (đối chiếu đúng với bài chữa đề thật SGU tháng 11/2024).",
        },
      ],
      part2: [
        {
          id: "gk05-r1",
          chapter: "Chương 1",
          passage:
            "“Tư tưởng Hồ Chí Minh là một hệ thống quan điểm toàn diện và sâu sắc về những vấn đề cơ bản của cách mạng Việt Nam, kết quả của sự vận dụng và phát triển sáng tạo chủ nghĩa Mác – Lênin vào điều kiện cụ thể của nước ta, kế thừa và phát triển các giá trị truyền thống tốt đẹp của dân tộc, tiếp thu tinh hoa văn hóa nhân loại; là tài sản tinh thần vô cùng to lớn và quý giá của Đảng và dân tộc ta, mãi mãi soi đường cho sự nghiệp cách mạng của nhân dân ta giành thắng lợi”.",
          questions: [
            {
              id: "gk05-r1-q1",
              level: "Nhận biết",
              question: "Đoạn văn trên đề cập đến nội dung gì?",
              options: [
                "Nội dung tư tưởng Hồ Chí Minh",
                "Khái niệm tư tưởng Hồ Chí Minh",
                "Giá trị tư tưởng Hồ Chí Minh",
                "Bản chất tư tưởng Hồ Chí Minh",
              ],
              correct: 1,
              explanation:
                "Đoạn trích là định nghĩa hoàn chỉnh về khái niệm Tư tưởng Hồ Chí Minh tại Đại hội XI (2011).",
            },
            {
              id: "gk05-r1-q2",
              level: "Thông hiểu",
              question:
                "Những vấn đề cơ bản của cách mạng Việt Nam là những vấn đề nào?",
              options: [
                "Con đường cách mạng",
                "Lực lượng cách mạng",
                "Phương pháp cách mạng",
                "Cả ba đáp án kia đều đúng",
              ],
              correct: 3,
              explanation:
                "Bao gồm toàn diện con đường, lực lượng và phương pháp cách mạng Việt Nam.",
            },
            {
              id: "gk05-r1-q3",
              level: "Vận dụng",
              question:
                "Tư tưởng Hồ Chí Minh hình thành trên những tiền đề lý luận nào?",
              options: [
                "Chủ nghĩa Mác – Lênin",
                "Các giá trị truyền thống tốt đẹp của dân tộc",
                "Tinh hoa văn hóa nhân loại",
                "Cả ba đáp án kia đều đúng",
              ],
              correct: 3,
              explanation:
                "Cả ba tiền đề lý luận đều góp phần hình thành hệ thống tư tưởng Hồ Chí Minh.",
            },
          ],
        },
        {
          id: "gk05-r2",
          chapter: "Chương 3",
          passage:
            "Theo Hồ Chí Minh, thời kỳ quá độ lên chủ nghĩa xã hội ở Việt Nam là thời kỳ cải biến xã hội cũ thành xã hội mới – một xã hội chưa từng có trong lịch sử dân tộc ta. “Đặc điểm to nhất của ta trong thời kỳ quá độ là từ một nước nông nghiệp lạc hậu tiến thẳng lên chủ nghĩa xã hội không kinh qua giai đoạn phát triển tư bản chủ nghĩa”. Vì vậy, tiến lên chủ nghĩa xã hội không thể một sớm một chiều, không thể làm mau được mà phải làm dần dần; phải học tập kinh nghiệm của các nước anh em song không được áp đặt những kinh nghiệm ấy một cách máy móc mà phải vận dụng nó một cách sáng tạo vào điều kiện cụ thể của Việt Nam.",
          questions: [
            {
              id: "gk05-r2-q1",
              level: "Nhận biết",
              question:
                "Trong vận dụng kinh nghiệm thực tiễn thế giới vào xây dựng chủ nghĩa xã hội, Hồ Chí Minh đã yêu cầu phải chống khuynh hướng nào?",
              options: [
                "“Giáo điều” và “máy móc”",
                "“Giáo điều” và “xét lại”",
                "“Xét lại” và “đổi mới”",
                "“Máy móc” và “đổi mới”",
              ],
              correct: 0,
              explanation:
                "Hồ Chí Minh yêu cầu vận dụng sáng tạo kinh nghiệm quốc tế, chống khuynh hướng \"giáo điều\" và sao chép \"máy móc\".",
            },
            {
              id: "gk05-r2-q2",
              level: "Thông hiểu",
              question:
                "Theo Hồ Chí Minh, nhiệm vụ của thời kỳ quá độ lên chủ nghĩa xã hội ở Việt Nam là gì?",
              options: [
                "Xây đi đôi với chống",
                "Xóa bỏ xã hội cũ",
                "Cải tạo xã hội cũ thành xã hội mới",
                "Tất cả ba đáp án kia đều sai",
              ],
              correct: 2,
              explanation:
                "Nhiệm vụ của thời kỳ quá độ là cải tạo xã hội cũ thành xã hội mới trên tất cả các lĩnh vực của đời sống.",
            },
            {
              id: "gk05-r2-q3",
              level: "Vận dụng",
              question:
                "Đặc điểm to nhất khi Việt Nam quá độ lên chủ nghĩa xã hội theo tư tưởng Hồ Chí Minh là gì?",
              options: [
                "Từ một nước nông nghiệp lạc hậu tiến thẳng lên chủ nghĩa xã hội, không kinh qua giai đoạn phát triển tư bản chủ nghĩa",
                "Từ một nước thuộc địa, nửa phong kiến, trình độ pháp luật còn kém",
                "Từ một nước lạc hậu, yếu kém về mọi mặt",
                "Từ một nước thuộc địa, nửa phong kiến, nông nghiệp lạc hậu",
              ],
              correct: 0,
              explanation:
                "Đây là đặc điểm lớn nhất chi phối mọi bước đi và biện pháp xây dựng CNXH ở Việt Nam.",
            },
          ],
        },
      ],
      part3: {
        chapter: "Chương 3",
        prompt:
          "Suy nghĩ của anh/chị về con đường cách mạng độc lập dân tộc gắn liền với chủ nghĩa xã hội mà Hồ Chí Minh đã lựa chọn cho dân tộc Việt Nam?",
        rubric: [
          {
            id: "r1",
            label:
              "Khẳng định đây là sự lựa chọn tất yếu, đúng đắn của lịch sử Việt Nam, phù hợp với xu thế thời đại và khát vọng nhân dân.",
            points: 0.75,
          },
          {
            id: "r2",
            label:
              "Phân tích mối quan hệ biện chứng (độc lập dân tộc là tiền đề, CNXH là điều kiện bảo đảm vững chắc cho độc lập và hạnh phúc) kèm dẫn chứng thực tiễn Đổi mới.",
            points: 1.0,
          },
          {
            id: "r3",
            label:
              "Liên hệ suy nghĩ, niềm tin và trách nhiệm của sinh viên trong giai đoạn hiện nay, súc tích ~250 từ.",
            points: 0.75,
          },
        ],
        sampleAnswer:
          "Con đường cách mạng “độc lập dân tộc gắn liền với chủ nghĩa xã hội” do Chủ tịch Hồ Chí Minh lựa chọn là một quyết định mang tầm vóc lịch sử, giải quyết triệt để cuộc khủng hoảng về đường lối cứu nước đầu thế kỷ XX. Dưới ánh sáng tư tưởng của Người, độc lập dân tộc là điều kiện tiên quyết để tiến lên chủ nghĩa xã hội; ngược lại, chỉ có chủ nghĩa xã hội mới bảo đảm giữ vững nền độc lập thật sự và mang lại cơm no, áo ấm, hạnh phúc bền vững cho mọi tầng lớp nhân dân.\n\nThực tiễn lịch sử Việt Nam từ Cách mạng Tháng Tám 1945, đại thắng mùa Xuân 1975 đến gần 40 năm Đổi mới đã khẳng định sức sống mãnh liệt của con đường ấy: đất nước giữ vững ổn định chính trị, bảo vệ vững chắc chủ quyền, kinh tế phát triển năng động, đời sống nhân dân cải thiện rõ rệt và vị thế quốc tế ngày càng nâng cao. Với tư cách sinh viên hôm nay, tôi càng trân trọng giá trị của hòa bình và độc lập, quyết tâm học tập làm chủ khoa học – công nghệ, sống có lý tưởng và trách nhiệm để góp phần xây dựng nước Việt Nam ngày càng giàu mạnh, văn minh.",
      },
    },
    // =========================================================================
    // 13. GIỮA KỲ THẬT — MÃ ĐỀ GK-06 (Đề thật SGU phổ biến nhất trên Studocu)
    // =========================================================================
    {
      id: "gk-06",
      origin: "real",
      originBadge: "Đề thật SGU",
      originNote:
        "Nguyên bản tờ đề Kiểm tra Giữa kỳ thật SGU — bản phổ biến trên Studocu & ảnh đề giấy (khoảng 2021–2023).",
      code: "TTHCM 06 (GK)",
      shortTitle: "Mã đề GK-06 (Đề Giữa kỳ thật SGU — Bản Studocu)",
      examHeader: "ĐỀ KIỂM TRA GIỮA KÌ",
      semester: "Kiểm tra Giữa kỳ SGU — Bản Studocu & ảnh đề giấy #1",
      type: "midterm",
      durationMinutes: 30,
      part1PointsEach: 0.75,
      part2PointPattern: [0.5, 0.75, 1.0],
      part3Points: 2.5,
      essayWordLimit: 250,
      description:
        "Nguyên bản tờ đề Giữa kỳ SGU xuất hiện phổ biến trên Studocu (Trước 1911, Năm 1991, Cương lĩnh đầu tiên, Xuất phát từ một nước lạc hậu) + Bài đọc Khái niệm TTHCM & Cần Vương 1858.",
      part1: [
        {
          id: "gk06-p1-1",
          chapter: "Chương 2",
          question:
            "Tư tưởng yêu nước và chí hướng cứu nước của Hồ Chí Minh được hình thành trong thời kì nào?",
          options: [
            "Từ 1920 đến 1930",
            "Từ 1930 đến 1941",
            "Trước năm 1911",
            "Từ 1941 đến 1969",
          ],
          correct: 2,
          explanation:
            "Thời kỳ trước năm 1911 là thời kỳ hình thành tư tưởng yêu nước và chí hướng tìm đường cứu nước mới của Hồ Chí Minh.",
        },
        {
          id: "gk06-p1-2",
          chapter: "Chương 1",
          question:
            "Khái niệm tư tưởng Hồ Chí Minh được Đảng Cộng sản Việt Nam chính thức sử dụng từ khi nào?",
          options: ["Năm 1945", "Năm 1986", "Năm 1991", "Năm 1969"],
          correct: 2,
          explanation:
            "Tại Đại hội VII (tháng 6/1991), Đảng Cộng sản Việt Nam lần đầu chính thức sử dụng khái niệm tư tưởng Hồ Chí Minh.",
        },
        {
          id: "gk06-p1-3",
          chapter: "Chương 2",
          question: "“Cương lĩnh chính trị đầu tiên của Đảng” ta do ai khởi thảo?",
          options: [
            "Phạm Văn Đồng",
            "Trần Phú",
            "Võ Nguyên Giáp",
            "Hồ Chí Minh",
          ],
          correct: 3,
          explanation:
            "Nguyễn Ái Quốc (Hồ Chí Minh) là người soạn thảo Chánh cương vắn tắt, Sách lược vắn tắt (Cương lĩnh chính trị đầu tiên tháng 2/1930).",
        },
        {
          id: "gk06-p1-4",
          chapter: "Chương 3",
          question:
            "Khó khăn lớn nhất của Việt Nam trong thời kì quá độ lên chủ nghĩa xã hội là:",
          options: [
            "Bị chiến tranh tàn phá",
            "Không trải qua chế độ tư bản chủ nghĩa",
            "Bị các nước tư bản bao vây cô lập",
            "Xuất phát từ một nước lạc hậu",
          ],
          correct: 3,
          explanation:
            "Đối chiếu trực tiếp đề thật SGU trên Studocu: khi hỏi \"Khó khăn lớn nhất\", đáp án là xuất phát từ một nước nông nghiệp lạc hậu.",
        },
      ],
      part2: [
        {
          id: "gk06-r1",
          chapter: "Chương 1 & 2",
          passage:
            "“Tư tưởng Hồ Chí Minh là một hệ thống quan điểm toàn diện và sâu sắc về những vấn đề cơ bản của cách mạng Việt Nam, kết quả của sự vận dụng và phát triển sáng tạo chủ nghĩa Mác – Lênin vào điều kiện cụ thể của nước ta, kế thừa và phát triển các giá trị truyền thống tốt đẹp của dân tộc, tiếp thu tinh hoa văn hóa nhân loại; là tài sản tinh thần vô cùng to lớn và quý giá của Đảng và dân tộc ta, mãi mãi soi đường cho sự nghiệp cách mạng của nhân dân ta giành thắng lợi”.",
          questions: [
            {
              id: "gk06-r1-q1",
              level: "Nhận biết",
              question:
                "Tiền đề lí luận có tính chất nền tảng của Tư tưởng Hồ Chí Minh là:",
              options: [
                "Các giá trị truyền thống của dân tộc",
                "Tinh hoa văn hóa của nhân loại",
                "Chủ nghĩa Mác – Lênin",
                "Truyền thống của quê hương và gia đình",
              ],
              correct: 2,
              explanation:
                "Chủ nghĩa Mác – Lênin là tiền đề lý luận có tính chất nền tảng (cơ sở thế giới quan, phương pháp luận quyết định bản chất cách mạng, khoa học).",
            },
            {
              id: "gk06-r1-q2",
              level: "Thông hiểu",
              question:
                "Tư tưởng Hồ Chí Minh chứa đựng những giá trị tư tưởng của giai cấp nào dưới đây?",
              options: [
                "Giai cấp công nhân, tư sản, phong kiến",
                "Giai cấp công nhân",
                "Giai cấp tư sản",
                "Giai cấp phong kiến và giai cấp vô sản",
              ],
              correct: 0,
              explanation:
                "Theo đáp án chữa bài trực tiếp của giảng viên SGU: trên lập trường giai cấp công nhân (Mác – Lênin), TTHCM tiếp thu có chọn lọc tinh hoa tư sản (Tôn Trung Sơn, Tuyên ngôn Độc lập) và truyền thống dân tộc thời phong kiến.",
            },
            {
              id: "gk06-r1-q3",
              level: "Vận dụng",
              question:
                "Con đường cách mạng do Hồ Chí Minh sáng tạo ra đó là:",
              options: [
                "Con đường cách mạng vô sản",
                "Con đường cách mạng giải phóng dân tộc",
                "Con đường cách mạng vô sản giải phóng dân tộc",
                "Con đường cách mạng vô sản giải phóng giai cấp",
              ],
              correct: 2,
              explanation:
                "Khi hỏi \"con đường cách mạng do Hồ Chí Minh sáng tạo ra\" (đặt giải phóng dân tộc lên hàng đầu theo lập trường vô sản), đáp án là \"Con đường cách mạng vô sản giải phóng dân tộc\".",
            },
          ],
        },
        {
          id: "gk06-r2",
          chapter: "Chương 2",
          passage:
            "Từ 1858 đến cuối thế kỉ XIX, các phong trào đấu tranh yêu nước chống Pháp xâm lược liên tục nổ ra. Ở miền Nam, có các cuộc khởi nghĩa của Trương Định, Nguyễn Trung Trực. Ở miền Trung, có các cuộc khởi nghĩa của Trần Tấn, Đặng Như Mai, của Phan Đình Phùng. Ở miền Bắc, có các cuộc khởi nghĩa của Nguyễn Thiện Thuật, Phạm Bành và Đinh Công Tráng, Nguyễn Quang Bích, Hoàng Hoa Thám, v.v… Các cuộc khởi nghĩa, trong đó có những cuộc dưới ngọn cờ “Cần Vương” tức giúp vua cứu nước, tuy đều rất anh dũng, nhưng cuối cùng đều thất bại. Điều đó chứng tỏ nhân dân ta rất yêu nước, song giai cấp phong kiến và hệ tư tưởng của nó đã suy tàn, bất lực trước nhiệm vụ bảo vệ độc lập dân tộc.",
          questions: [
            {
              id: "gk06-r2-q1",
              level: "Nhận biết",
              question:
                "Vị tướng nào ở Nam Kỳ đã chống lại lệnh bãi binh của Triều đình, cùng nhân dân chống quân xâm lược Pháp?",
              options: [
                "Nguyễn Trung Trực",
                "Nguyễn Thiện Thuật",
                "Hoàng Hoa Thám",
                "Trương Định",
              ],
              correct: 3,
              explanation:
                "Trương Định đã chống lại lệnh bãi binh của triều đình nhà Nguyễn để ở lại cùng nhân dân Nam Kỳ kháng chiến chống Pháp.",
            },
            {
              id: "gk06-r2-q2",
              level: "Thông hiểu",
              question:
                "Nhà Nguyễn đã có thái độ như thế nào trước cuộc xâm lược của Pháp?",
              options: [
                "Chia rẽ, không quyết tâm chống giặc đến cùng",
                "Lãnh đạo nhân dân chống Pháp",
                "Đầu hàng giặc",
                "Bán nước cầu vinh",
              ],
              correct: 0,
              explanation:
                "Triều đình nhà Nguyễn nội bộ chia rẽ, thiếu quyết tâm chống giặc đến cùng và từng bước thỏa hiệp.",
            },
            {
              id: "gk06-r2-q3",
              level: "Vận dụng",
              question:
                "Phong trào đấu tranh giải phóng dân tộc của nhân dân Việt Nam muốn thắng lợi thì cần phải có điều kiện gì?",
              options: [
                "Cần một con đường cách mạng mới",
                "Nhân dân phải có lòng yêu nước",
                "Phải đi theo con đường cách mạng vô sản",
                "Cần một lực lượng lãnh đạo mới",
              ],
              correct: 0,
              explanation:
                "Sự thất bại của phong trào yêu nước cuối thế kỷ XIX đặt ra yêu cầu bức thiết phải tìm ra một con đường cách mạng mới.",
            },
          ],
        },
      ],
      part3: {
        chapter: "Chương 6",
        prompt:
          "Anh/Chị hãy trình bày ngắn gọn những hạn chế của nguồn nhân lực của nước ta hiện nay.",
        rubric: [
          {
            id: "r1",
            label:
              "Nêu được 3–4 hạn chế nổi bật của nguồn nhân lực Việt Nam hiện nay (tỷ lệ đào tạo chuyên sâu thấp, yếu ngoại ngữ – kỹ năng mềm – tác phong công nghiệp, phân bố vùng miền chưa đều, chảy máu chất xám).",
            points: 1.0,
          },
          {
            id: "r2",
            label:
              "Phân tích ngắn gọn tác động của các hạn chế đó tới năng suất lao động và năng lực cạnh tranh quốc gia trong thời kỳ CNH–HĐH.",
            points: 0.75,
          },
          {
            id: "r3",
            label:
              "Đề xuất giải pháp và liên hệ trách nhiệm học tập của bản thân trong ~250 từ.",
            points: 0.75,
          },
        ],
        sampleAnswer:
          "Bên cạnh ưu thế về quy mô dân số trẻ, nguồn nhân lực Việt Nam hiện nay vẫn tồn tại nhiều hạn chế lớn ảnh hưởng trực tiếp đến năng suất lao động và năng lực cạnh tranh quốc gia. Thứ nhất, tỷ lệ lao động qua đào tạo có bằng cấp, chứng chỉ chuyên sâu còn thấp, thiếu hụt nghiêm trọng chuyên gia và nhân lực chất lượng cao trong các ngành công nghệ mũi nhọn. Thứ hai, nhiều sinh viên tốt nghiệp còn yếu kỹ năng thực hành, ngoại ngữ, tư duy phản biện, kỹ năng làm việc nhóm và đặc biệt là tính kỷ luật, tác phong công nghiệp chưa cao. Thứ ba, cơ cấu phân bố nhân lực mất cân đối giữa đô thị lớn với vùng nông thôn, miền núi, đồng thời tình trạng “chảy máu chất xám” vẫn diễn ra đáng lo ngại.\n\nVận dụng tư tưởng Hồ Chí Minh “Vì lợi ích trăm năm thì phải trồng người” và phương châm “học đi đôi với hành”, để khắc phục những hạn chế này cần đổi mới giáo dục gắn chặt với thực tiễn doanh nghiệp; còn bản thân mỗi sinh viên phải chủ động tự học suốt đời, trau dồi ngoại ngữ, tác phong chuyên nghiệp và đạo đức nghề nghiệp ngay từ trên ghế nhà trường.",
      },
    },

    // =========================================================================
    // 14. GIỮA KỲ THẬT — MÃ ĐỀ GK-07 (Đề thật SGU #2 — Ưu điểm nguồn nhân lực)
    // =========================================================================
    {
      id: "gk-07",
      origin: "real",
      originBadge: "Đề thật SGU",
      originNote:
        "Nguyên bản tờ đề Kiểm tra Giữa kỳ thật SGU — bản đề giấy #2 (khoảng 2021–2023, tự luận Ưu điểm nguồn nhân lực).",
      code: "TTHCM 07 (GK)",
      shortTitle: "Mã đề GK-07 (Đề Giữa kỳ thật SGU — Ưu điểm nhân lực)",
      examHeader: "ĐỀ KIỂM TRA GIỮA KÌ",
      semester: "Kiểm tra Giữa kỳ SGU — Bản đề giấy thật #2",
      type: "midterm",
      durationMinutes: 30,
      part1PointsEach: 0.75,
      part2PointPattern: [0.5, 0.75, 1.0],
      part3Points: 2.5,
      essayWordLimit: 250,
      description:
        "Nguyên bản tờ đề Giữa kỳ SGU #2 (1991, Bạo lực cách mạng, Đảng cầm quyền 1945–1969, Hạnh phúc cho nhân dân) + Bài đọc 1920, Nho giáo và Tự luận Ưu điểm nguồn nhân lực.",
      part1: [
        {
          id: "gk07-p1-1",
          chapter: "Chương 1",
          question:
            "Tư tưởng Hồ Chí Minh được Đảng Cộng sản Việt Nam chính thức xác định là nền tảng lí luận của Đảng vào năm nào?",
          options: ["Năm 1991", "Năm 1986", "Năm 1945", "Năm 1969"],
          correct: 0,
          explanation:
            "Tại Đại hội VII năm 1991, Đảng ta chính thức khẳng định lấy chủ nghĩa Mác – Lênin và tư tưởng Hồ Chí Minh làm nền tảng tư tưởng, kim chỉ nam cho hành động.",
        },
        {
          id: "gk07-p1-2",
          chapter: "Chương 3",
          question:
            "Theo Hồ Chí Minh, khi nào thì sẽ dùng bạo lực cách mạng để chống lại bạo lực phản cách mạng của kẻ thù?",
          options: [
            "Khi kẻ thù buộc chúng ta phải sử dụng bạo lực",
            "Khi kẻ thù tấn công xâm lược",
            "Khi kẻ thù sử dụng bạo lực",
            "Khi không thể đàm phán được",
          ],
          correct: 0,
          explanation:
            "Hồ Chí Minh yêu chuộng hòa bình, chỉ sử dụng bạo lực cách mạng khi kẻ thù buộc chúng ta phải sử dụng bạo lực.",
        },
        {
          id: "gk07-p1-3",
          chapter: "Chương 4",
          question:
            "Tư tưởng Hồ Chí Minh về đảng cầm quyền phát triển hoàn thiện trong thời gian nào?",
          options: [
            "Trước năm 1911",
            "Từ 1945 đến 1969",
            "Từ 1920 đến 1930",
            "Từ 1911 đến 1920",
          ],
          correct: 1,
          explanation:
            "Sau Cách mạng Tháng Tám 1945 đến 1969, khi Đảng trở thành Đảng cầm quyền, tư tưởng Hồ Chí Minh về xây dựng Đảng cầm quyền được phát triển hoàn thiện.",
        },
        {
          id: "gk07-p1-4",
          chapter: "Chương 3",
          question:
            "Theo Hồ Chí Minh, mục tiêu cuối cùng của việc giành độc lập dân tộc là:",
          options: [
            "Mang lại tự do cho nhân dân",
            "Mang lại quyền dân chủ",
            "Mang lại hạnh phúc cho nhân dân",
            "Mang lại quyền bình đẳng cho dân tộc",
          ],
          correct: 2,
          explanation:
            "Mục tiêu cao nhất, cuối cùng của giành độc lập dân tộc là mang lại cuộc sống ấm no, hạnh phúc cho nhân dân.",
        },
      ],
      part2: [
        {
          id: "gk07-r1",
          chapter: "Chương 2",
          passage:
            "Hồ Chí Minh đã tìm thấy và xác định rõ phương hướng đấu tranh giải phóng dân tộc Việt Nam theo con đường cách mạng vô sản qua nghiên cứu “Sơ thảo lần thứ nhất những luận cương về vấn đề dân tộc và vấn đề thuộc địa” của Lênin, và nhiều tài liệu liên quan đến Quốc tế Cộng sản vào tháng 7-1920. Cùng với việc tích cực tham gia các hoạt động thực tế trong Đảng Xã hội Pháp, Người hiểu biết sâu sắc hơn về chủ nghĩa Lênin, Quốc tế Cộng sản, về cách mạng vô sản, về phong trào giải phóng dân tộc trên thế giới. Với những nhận thức cách mạng mới, Hồ Chí Minh cùng những người phái tả trong Đảng Xã hội Pháp tại Đại hội Tua (từ ngày 25 đến ngày 30-12-1920), bỏ phiếu tán thành Quốc tế Cộng sản, tham gia sáng lập Đảng Cộng sản Pháp, trở thành người cộng sản Việt Nam đầu tiên. Đây là bước ngoặt quan trọng trong cuộc đời Hồ Chí Minh, bước ngoặt chủ nghĩa yêu nước kết hợp chặt chẽ với lập trường cách mạng vô sản.",
          questions: [
            {
              id: "gk07-r1-q1",
              level: "Nhận biết",
              question:
                "Hồ Chí Minh đã xác định “phương hướng đấu tranh giải phóng dân tộc Việt Nam theo con đường cách mạng vô sản” trong thời kỳ nào?",
              options: [
                "Trước năm 1911",
                "Từ năm 1930 đến năm 1941",
                "Từ năm 1911 đến năm 1920",
                "Từ năm 1921 đến năm 1930",
              ],
              correct: 2,
              explanation:
                "Sự kiện 7/1920 và 12/1920 thuộc thời kỳ 1911–1920.",
            },
            {
              id: "gk07-r1-q2",
              level: "Thông hiểu",
              question:
                "Trước tháng 12/1920, Nguyễn Ái Quốc là thành viên của tổ chức nào?",
              options: [
                "Quốc tế Cộng sản",
                "Đảng Xã hội Pháp",
                "Đảng Cộng sản Pháp",
                "Không tham gia tổ chức nào",
              ],
              correct: 1,
              explanation:
                "Trước Đại hội Tua (12/1920), Người là thành viên Đảng Xã hội Pháp.",
            },
            {
              id: "gk07-r1-q3",
              level: "Vận dụng",
              question:
                "Với việc biểu quyết tán thành Quốc tế Cộng sản cho thấy:",
              options: [
                "Nguyễn Ái Quốc đã tìm được con đường cứu nước cho dân tộc Việt Nam",
                "Nguyễn Ái Quốc quyết tâm lên án tội ác của chủ nghĩa thực dân",
                "Nguyễn Ái Quốc, từ một người yêu nước trở thành một người cộng sản",
                "Tư tưởng Hồ Chí Minh về con đường cách mạng vô sản đã hình thành",
              ],
              correct: 2,
              explanation:
                "Đánh dấu bước chuyển biến về chất từ người yêu nước trở thành người cộng sản Việt Nam đầu tiên.",
            },
          ],
        },
        {
          id: "gk07-r2",
          chapter: "Chương 2",
          passage:
            "Hồ Chí Minh đã chú ý kế thừa, phát triển tinh thần đấu tranh anh dũng, bất khuất vì độc lập, tự do của Tổ quốc, nhằm bảo vệ chủ quyền quốc gia và sự toàn vẹn lãnh thổ của chủ nghĩa yêu nước Việt Nam. Ngoài ra, Hồ Chí Minh còn chú ý kế thừa, phát triển nhiều ý tưởng của các trường phái khác nhau trong các nhà tư tưởng phương Đông cổ đại như Đức Phật, Khổng Tử, Mặc Tử, Hàn Phi Tử, Quản Tử, v.v… Và, Hồ Chí Minh cũng chú ý tìm hiểu những trào lưu tư tưởng tiến bộ thời cận hiện đại ở Ấn Độ, Trung Quốc như chủ nghĩa Găngđi, chủ nghĩa Tam dân của Tôn Trung Sơn. Hồ Chí Minh đã phát triển sáng tạo các quan điểm về dân tộc, dân quyền, dân sinh trong cách mạng dân chủ tư sản ở Trung Quốc thành tư tưởng đấu tranh cho Độc lập – Tự do – Hạnh phúc của dân tộc Việt Nam theo con đường cách mạng vô sản.",
          questions: [
            {
              id: "gk07-r2-q1",
              level: "Nhận biết",
              question:
                "Nguồn gốc lí luận nào quyết định những nét đặc sắc và sáng tạo của Tư tưởng Hồ Chí Minh về cách mạng Việt Nam?",
              options: [
                "Chủ nghĩa Mác – Lênin",
                "Tinh hoa văn hóa của Ấn Độ",
                "Tinh hoa văn hóa của Trung Quốc",
                "Các giá trị truyền thống tốt đẹp của dân tộc",
              ],
              correct: 3,
              explanation:
                "Các giá trị truyền thống tốt đẹp của dân tộc tạo nên nét đặc sắc và bản sắc riêng trong tư tưởng Hồ Chí Minh.",
            },
            {
              id: "gk07-r2-q2",
              level: "Thông hiểu",
              question:
                "Hồ Chí Minh chịu ảnh hưởng sớm và sâu sắc nhất bởi tư tưởng nào của phương Đông:",
              options: [
                "Tư tưởng Nho giáo",
                "Tư tưởng Phật giáo",
                "Chủ nghĩa Tam dân",
                "Chủ nghĩa Găngđi",
              ],
              correct: 0,
              explanation:
                "Hồ Chí Minh chịu ảnh hưởng sớm và sâu sắc nhất bởi Nho giáo.",
            },
            {
              id: "gk07-r2-q3",
              level: "Vận dụng",
              question:
                "Nhà tư tưởng nào được Hồ Chí Minh tán đồng và ủng hộ nhất?",
              options: ["Khổng Tử", "Găngđi", "Tôn Trung Sơn", "Phật Thích Ca"],
              correct: 2,
              explanation:
                "Hồ Chí Minh tán đồng và đánh giá cao Chủ nghĩa Tam dân của Tôn Trung Sơn.",
            },
          ],
        },
      ],
      part3: {
        chapter: "Chương 6",
        prompt:
          "Anh/Chị hãy trình bày ngắn gọn những ưu điểm của nguồn nhân lực Việt Nam hiện nay. Liên hệ thực tế nguồn nhân lực thuộc ngành học của mình.",
        rubric: [
          {
            id: "r1",
            label:
              "Trình bày rõ 3 ưu điểm nổi bật của nguồn nhân lực Việt Nam (cơ cấu dân số vàng dồi dào, cần cù ham học hỏi, tiếp cận nhanh với công nghệ số, được Đảng và Nhà nước quan tâm đào tạo).",
            points: 1.0,
          },
          {
            id: "r2",
            label:
              "Liên hệ cụ thể ưu điểm nguồn nhân lực trong ngành học của bản thân kèm ví dụ thực tiễn.",
            points: 0.75,
          },
          {
            id: "r3",
            label:
              "Định hướng phát huy ưu điểm của bản thân gắn với tinh thần tự học của Hồ Chí Minh trong ~250 từ.",
            points: 0.75,
          },
        ],
        sampleAnswer:
          "Trong bối cảnh đẩy mạnh công nghiệp hóa, hiện đại hóa và hội nhập quốc tế, nguồn nhân lực Việt Nam đang sở hữu nhiều ưu điểm quan trọng. Thứ nhất, nước ta có lực lượng lao động dồi dào, trẻ trung thuộc giai đoạn cơ cấu “dân số vàng”, tạo động lực mạnh mẽ cho tăng trưởng kinh tế. Thứ hai, người lao động Việt Nam vốn có truyền thống cần cù, thông minh, linh hoạt, ham học hỏi và khả năng tiếp thu công nghệ mới rất nhanh. Thứ ba, trình độ học vấn và chuyên môn nghiệp vụ ngày càng được nâng cao nhờ sự quan tâm đầu tư giáo dục, chuyển đổi số của Đảng, Nhà nước và các trường đại học.\n\nLiên hệ thực tế với ngành học của tôi hiện nay, đội ngũ sinh viên và nhân lực trẻ Việt Nam rất năng động, chịu khó cập nhật công cụ số mới, có nền tảng tư duy logic tốt và nhiều bạn đã tự tin tham gia các dự án quốc tế ngay từ khi còn ngồi trên ghế nhà trường. Thấm nhuần tư tưởng Hồ Chí Minh về chiến lược “trồng người”, bản thân tôi sẽ tiếp tục phát huy thế mạnh sức trẻ và tinh thần cầu tiến bằng cách chủ động tự học chuyên sâu, trau dồi ngoại ngữ và rèn luyện đạo đức nghề nghiệp để đóng góp tích cực vào sự phát triển của ngành và đất nước.",
      },
    },
  ],

  // ===========================================================================
  // KHO CÂU HỎI PHẦN 1 BỔ SUNG (dùng riêng cho bộ Trộn đề ngẫu nhiên SGU)
  // ===========================================================================
  extraPart1Pool: [
    {
      id: "ext-c1-1",
      chapter: "Chương 1",
      question:
        "Đối với sinh viên, một trong những ý nghĩa thiết thực nhất của việc học tập môn Tư tưởng Hồ Chí Minh là:",
      options: [
        "Góp phần nâng cao năng lực tư duy lý luận, trau dồi tình cảm cách mạng và bồi dưỡng lòng yêu nước",
        "Chỉ nhằm ghi nhớ các mốc niên đại lịch sử thế giới",
        "Thay thế hoàn toàn việc học các môn chuyên ngành kỹ thuật",
        "Chỉ phục vụ cho sinh viên khối ngành khoa học xã hội",
      ],
      correct: 0,
      explanation:
        "Ý nghĩa học tập môn TTHCM gồm: nâng cao năng lực tư duy lý luận; giáo dục đạo đức cách mạng, trau dồi tình cảm cách mạng, bồi dưỡng lòng yêu nước; và rèn luyện phương pháp, phong cách công tác.",
    },
    {
      id: "ext-c2-1",
      chapter: "Chương 2",
      question:
        "Nguyễn Ái Quốc đọc “Sơ thảo lần thứ nhất những luận cương về vấn đề dân tộc và vấn đề thuộc địa” của V.I. Lênin vào thời gian nào và ở đâu?",
      options: [
        "Tháng 7/1920 tại Pháp",
        "Tháng 12/1920 tại Liên Xô",
        "Tháng 6/1919 tại Mỹ",
        "Tháng 2/1930 tại Hương Cảng",
      ],
      correct: 0,
      explanation:
        "Tháng 7/1920 tại Paris (Pháp), Nguyễn Ái Quốc đọc Luận cương của Lênin đăng trên báo Nhân Đạo và tìm thấy con đường cứu nước đúng đắn.",
    },
    {
      id: "ext-c2-2",
      chapter: "Chương 2",
      question:
        "Theo Hồ Chí Minh, phong trào Đông Du (Phan Bội Châu) và phong trào Duy Tân (Phan Châu Trinh) đi theo khuynh hướng nào?",
      options: [
        "Khuynh hướng phong kiến",
        "Khuynh hướng dân chủ tư sản",
        "Khuynh hướng cách mạng vô sản",
        "Khuynh hướng nông dân tự phát",
      ],
      correct: 1,
      explanation:
        "Đầu thế kỷ XX, hai phong trào tiêu biểu của Phan Bội Châu (bạo động) và Phan Châu Trinh (cải cách) đều thuộc khuynh hướng dân chủ tư sản và đều thất bại.",
    },
    {
      id: "ext-c3-1",
      chapter: "Chương 3",
      question:
        "Bạo lực cách mạng theo tư tưởng Hồ Chí Minh được tạo nên bởi sự kết hợp của hai hình thức đấu tranh nào?",
      options: [
        "Đấu tranh ngoại giao và đấu tranh kinh tế",
        "Đấu tranh chính trị và đấu tranh vũ trang",
        "Đấu tranh nghị trường và bãi công tự phát",
        "Đấu tranh tư tưởng và đấu tranh văn hóa",
      ],
      correct: 1,
      explanation:
        "Bạo lực cách mạng là bạo lực của quần chúng nhân dân, kết hợp chặt chẽ hai lực lượng và hai hình thức: đấu tranh chính trị và đấu tranh vũ trang.",
    },
    {
      id: "ext-c3-2",
      chapter: "Chương 3",
      question:
        "Hồ Chí Minh xác định thời kỳ quá độ lên CNXH là “thời kỳ cải biến sâu sắc nhất nhưng phức tạp, lâu dài, khó khăn, gian khổ” thể hiện điều gì?",
      options: [
        "Tính chất của thời kỳ quá độ",
        "Nhiệm vụ kinh tế của thời kỳ quá độ",
        "Nguyên tắc xây dựng CNXH",
        "Mục tiêu văn hóa của CNXH",
      ],
      correct: 0,
      explanation:
        "Đây là nội dung nêu rõ TÍNH CHẤT của thời kỳ quá độ lên chủ nghĩa xã hội ở Việt Nam.",
    },
    {
      id: "ext-c4-1",
      chapter: "Chương 4",
      question:
        "Hồ Chí Minh ví Đảng Cộng sản Việt Nam “như người cầm lái” cho con thuyền cách mạng nhằm khẳng định điều gì?",
      options: [
        "Tính tất yếu và vai trò lãnh đạo của Đảng Cộng sản Việt Nam",
        "Cơ cấu tổ chức hành chính của Nhà nước",
        "Phương pháp kiểm tra tài chính của Đảng",
        "Mối quan hệ đối ngoại với các đảng anh em",
      ],
      correct: 0,
      explanation:
        "Hình ảnh \"người cầm lái\" trong tác phẩm Đường cách mệnh (1927) khẳng định tính tất yếu và vai trò lãnh đạo quyết định của Đảng đối với cách mạng Việt Nam.",
    },
    {
      id: "ext-c4-2",
      chapter: "Chương 4",
      question:
        "Trong công tác xây dựng Đảng, Hồ Chí Minh coi nguyên tắc nào là “thang thuốc tốt nhất” để làm cho phần tốt trong mỗi tổ chức và mỗi con người nảy nở như hoa mùa xuân?",
      options: [
        "Tập trung dân chủ",
        "Tự phê bình và phê bình",
        "Kỷ luật nghiêm minh, tự giác",
        "Đoàn kết quốc tế",
      ],
      correct: 1,
      explanation:
        "Hồ Chí Minh coi \"tự phê bình và phê bình\" là thang thuốc tốt nhất để sửa chữa khuyết điểm và là quy luật phát triển của Đảng.",
    },
    {
      id: "ext-c5-1",
      chapter: "Chương 5",
      question:
        "Theo Hồ Chí Minh, Mặt trận dân tộc thống nhất phải hoạt động theo nguyên tắc nào sau đây?",
      options: [
        "Nguyên tắc mệnh lệnh hành chính từ trên xuống",
        "Nguyên tắc hiệp thương dân chủ",
        "Nguyên tắc bỏ phiếu kín tuyệt đối không thảo luận",
        "Nguyên tắc luân phiên lãnh đạo giữa các tôn giáo",
      ],
      correct: 1,
      explanation:
        "Mặt trận dân tộc thống nhất hoạt động theo nguyên tắc hiệp thương dân chủ — bàn bạc công khai, bình đẳng để đi đến nhất trí.",
    },
    {
      id: "ext-c5-2",
      chapter: "Chương 5",
      question:
        "Mục tiêu chung của đoàn kết quốc tế trong tư tưởng Hồ Chí Minh là:",
      options: [
        "Hòa bình, độc lập dân tộc, dân chủ và tiến bộ xã hội",
        "Mở rộng lãnh thổ và ảnh hưởng quân sự",
        "Thành lập một chính phủ liên bang toàn cầu",
        "Tập trung riêng vào liên minh thương mại song phương",
      ],
      correct: 0,
      explanation:
        "Đoàn kết quốc tế nhằm kết hợp sức mạnh dân tộc với sức mạnh thời đại và góp phần thực hiện mục tiêu chung: hòa bình, độc lập dân tộc, dân chủ và tiến bộ xã hội.",
    },
    {
      id: "ext-c6-1",
      chapter: "Chương 6",
      question:
        "Quan điểm “Văn hóa là một mặt trận” của Hồ Chí Minh có ý nghĩa nào sau đây?",
      options: [
        "Đấu tranh trên lĩnh vực văn hóa – tư tưởng cũng gay go, quyết liệt như trên mặt trận quân sự; văn nghệ sĩ là chiến sĩ trên mặt trận ấy",
        "Văn hóa chỉ tồn tại trong thời kỳ có chiến tranh",
        "Chỉ quân đội mới có quyền sáng tác văn học nghệ thuật",
        "Văn hóa đứng tách biệt với đời sống nhân dân lao động",
      ],
      correct: 0,
      explanation:
        "Hồ Chí Minh khẳng định \"Văn hóa nghệ thuật cũng là một mặt trận. Anh chị em là chiến sĩ trên mặt trận ấy\" — nhấn mạnh tính chiến đấu, xây dựng cái đẹp và đấu tranh chống cái xấu, lạc hậu.",
    },
    // --- Bổ sung 11 câu trắc nghiệm gốc còn lại từ 6 Giáo án SGU (.ppt, 2022–2026) ---
    {
      id: "ext-ga-c2-1",
      chapter: "Chương 2",
      source: "Giáo án CHUONG 2.PPT (SGU)",
      question:
        "Hãy điền vào chỗ trống hoàn thiện câu nói của Hồ Chí Minh: “Dân ta có ……… Đó là một truyền thống quý báu của ta. Từ xưa đến nay, mỗi khi Tổ quốc bị xâm lăng, thì tinh thần ấy lại sôi nổi...”",
      options: [
        "Một lòng nồng nàn yêu nước",
        "Chủ nghĩa yêu nước",
        "Một lòng yêu nước",
        "Lòng yêu nước",
      ],
      correct: 0,
      explanation:
        "Trích nguyên văn câu hỏi từ Giáo án CHUONG 2.PPT và Báo cáo Chính trị tại Đại hội II (1951): “Dân ta có một lòng nồng nàn yêu nước. Đó là một truyền thống quý báu của ta.”",
    },
    {
      id: "ext-ga-c2-2",
      chapter: "Chương 2",
      source: "Giáo án CHUONG 2.PPT (SGU)",
      question:
        "Sau 30 năm bôn ba hoạt động ở nước ngoài, Hồ Chí Minh chính thức về nước lãnh đạo hoạt động cách mạng vào năm nào?",
      options: ["Năm 1940", "Năm 1941", "Năm 1942", "Năm 1943"],
      correct: 1,
      explanation:
        "Trích từ Giáo án CHUONG 2.PPT: ngày 28/1/1941, Hồ Chí Minh vượt qua cột mốc 108 biên giới Việt – Trung về Pác Bó (Cao Bằng) trực tiếp lãnh đạo cách mạng Việt Nam.",
    },
    {
      id: "ext-ga-c2-3",
      chapter: "Chương 2",
      source: "Giáo án CHUONG 2.PPT (SGU)",
      question:
        "Thử thách chủ yếu nhất mà Hồ Chí Minh phải vượt qua trong giai đoạn 1930 – 1941 là gì?",
      options: [
        "Bị đế quốc cầm tù",
        "Đời sống khổ cực của người cách mạng khi hoạt động bí mật",
        "Quan điểm “tả khuynh” của Quốc tế Cộng sản thời kỳ đó",
        "Bị bệnh hiểm nghèo",
      ],
      correct: 2,
      explanation:
        "Trích từ Giáo án CHUONG 2.PPT: giai đoạn 1930–1941 là thời kỳ vượt qua thử thách từ khuynh hướng giáo điều “tả khuynh” trong Quốc tế Cộng sản để giữ vững đường lối đúng đắn.",
    },
    {
      id: "ext-ga-c3-1",
      chapter: "Chương 3",
      source: "Giáo án CHƯƠNG 3.ppt (SGU · 01/2026)",
      question:
        "Theo quan điểm Hồ Chí Minh (Giáo án Chương 3), độc lập, tự do là:",
      options: [
        "Quyền thiêng liêng bất khả xâm phạm",
        "Quyền tự trị cục bộ về hành chính",
        "Thành quả chỉ dành cho các nước lớn",
        "Mục tiêu tạm thời trong thời chiến",
      ],
      correct: 0,
      explanation:
        "Trích từ Giáo án CHƯƠNG 3.ppt (01/2026): nội dung thứ nhất về độc lập dân tộc là “Độc lập, tự do là quyền thiêng liêng, bất khả xâm phạm của tất cả các dân tộc”.",
    },
    {
      id: "ext-ga-c3-2",
      chapter: "Chương 3",
      source: "Giáo án CHƯƠNG 3.ppt (SGU · 01/2026)",
      question:
        "Theo tư tưởng Hồ Chí Minh (Giáo án Chương 3), mục tiêu về kinh tế của chủ nghĩa xã hội ở Việt Nam là:",
      options: [
        "Có một nền kinh tế hiện đại, sức tăng trưởng cao tách rời chính trị",
        "Nền kinh tế phát triển cao gắn bó mật thiết với mục tiêu chính trị",
        "Phát triển mạnh mẽ khoa học – kỹ thuật đơn thuần",
        "Bảo đảm quyền làm chủ của nhân dân lao động",
      ],
      correct: 1,
      explanation:
        "Trích từ Giáo án CHƯƠNG 3.ppt (01/2026): mục tiêu về kinh tế của CNXH ở VN là xây dựng “nền kinh tế phát triển cao gắn bó mật thiết với mục tiêu chính trị”.",
    },
    {
      id: "ext-ga-c3-3",
      chapter: "Chương 3",
      source: "Giáo án CHƯƠNG 3.ppt (SGU · 01/2026)",
      question:
        "Theo tư tưởng Hồ Chí Minh (Giáo án Chương 3), nội dung xây dựng chủ nghĩa xã hội quan trọng nhất trong lĩnh vực chính trị là:",
      options: [
        "Giữ vững và phát huy vai trò lãnh đạo của Đảng",
        "Củng cố và mở rộng Mặt trận dân tộc thống nhất",
        "Đảm bảo quyền làm chủ của nhân dân tách rời sự lãnh đạo",
        "Đảm bảo vai trò quản lý hành chính đơn thuần của Nhà nước",
      ],
      correct: 0,
      explanation:
        "Trích từ Giáo án CHƯƠNG 3.ppt (01/2026): trong lĩnh vực chính trị, nội dung quan trọng nhất là giữ vững và phát huy vai trò lãnh đạo của Đảng Cộng sản Việt Nam.",
    },
    {
      id: "ext-ga-c3-4",
      chapter: "Chương 3",
      source: "Giáo án CHƯƠNG 3.ppt (SGU · 01/2026)",
      question:
        "Theo tư tưởng Hồ Chí Minh (Giáo án Chương 3), mâu thuẫn cơ bản trong thời kỳ quá độ lên chủ nghĩa xã hội ở Việt Nam là:",
      options: [
        "Mâu thuẫn giữa nhu cầu phát triển cao của đất nước theo xu hướng tiến bộ và thực trạng kinh tế – xã hội quá thấp kém của nước ta",
        "Mâu thuẫn giữa yêu cầu cao của thời đại khoa học – công nghệ và trình độ dân trí của nước ta còn thấp",
        "Mâu thuẫn giữa nhu cầu phát triển cao của đất nước và trình độ dân trí thấp kém",
        "Mâu thuẫn giữa yêu cầu của khoa học – công nghệ với tăng trưởng kinh tế và công bằng xã hội",
      ],
      correct: 0,
      explanation:
        "Trích nguyên văn câu hỏi từ Giáo án CHƯƠNG 3.ppt (01/2026): mâu thuẫn cơ bản của TKQĐ ở VN là giữa nhu cầu phát triển cao theo xu hướng tiến bộ và thực trạng kinh tế – xã hội quá thấp kém.",
    },
    {
      id: "ext-ga-c4-1",
      chapter: "Chương 4",
      source: "Giáo án CHUONG 4.1 (1).ppt (SGU · 11/2025)",
      question:
        "Đối với việc thực hiện nguyên tắc “Tập thể lãnh đạo, cá nhân phụ trách” trong công tác xây dựng Đảng, theo Hồ Chí Minh cần chú ý khắc phục:",
      options: [
        "Tư tưởng phục tùng chân lý",
        "Thái độ thảo luận dân chủ thẳng thắn",
        "Việc phân công nhiệm vụ rõ ràng cho từng người",
        "Tệ độc đoán, chuyên quyền, dựa dẫm tập thể",
      ],
      correct: 3,
      explanation:
        "Trích từ Giáo án CHUONG 4.1 (1).ppt (11/2025): thực hiện tốt nguyên tắc Tập thể lãnh đạo, cá nhân phụ trách nhằm khắc phục cả tệ độc đoán, chuyên quyền lẫn tệ dựa dẫm, ỷ lại tập thể.",
    },
    {
      id: "ext-ga-c4-2",
      chapter: "Chương 4",
      source: "Giáo án CHUONG 4.1 (1).ppt (SGU · 11/2025)",
      question:
        "Theo Hồ Chí Minh (Giáo án Chương 4), đoàn kết trong Đảng là điều kiện để xây dựng:",
      options: [
        "Liên minh công – nông – trí đơn lẻ",
        "Đoàn kết dân tộc",
        "Đoàn kết quốc tế",
        "Quân đội nhân dân",
      ],
      correct: 1,
      explanation:
        "Trích từ Giáo án CHUONG 4.1 (1).ppt (11/2025): sự đoàn kết, thống nhất trong Đảng là hạt nhân, điều kiện nền tảng để xây dựng khối đại đoàn kết toàn dân tộc.",
    },
    {
      id: "ext-ga-c4-3",
      chapter: "Chương 4",
      source: "Giáo án CHUONG 4.1 (1).ppt (SGU · 11/2025)",
      question:
        "Theo tư tưởng Hồ Chí Minh (Giáo án Chương 4), “Nhà nước của nhân dân” tức là:",
      options: [
        "Dân làm chủ",
        "Dân là chủ",
        "Dân có trách nhiệm xây dựng bảo vệ Nhà nước",
        "Dân tổ chức nên Nhà nước",
      ],
      correct: 1,
      explanation:
        "Trích từ Giáo án CHUONG 4.1 (1).ppt (11/2025): phân biệt hai khía cạnh kinh điển — “Nhà nước của nhân dân” khẳng định ĐỊA VỊ “Dân là chủ” (mọi quyền lực thuộc về nhân dân); còn “Nhà nước do nhân dân” nhấn mạnh hành động “Dân làm chủ”.",
    },
    {
      id: "ext-ga-c4-4",
      chapter: "Chương 4",
      source: "Giáo án CHUONG 4.1 (1).ppt (SGU · 11/2025)",
      question:
        "Theo tư tưởng Hồ Chí Minh (Giáo án Chương 4), “Nhà nước do dân” còn có nghĩa là:",
      options: [
        "Nhà nước phục vụ lợi ích của nhân dân",
        "Dân làm chủ",
        "Quyền lực trong Nhà nước thuộc về nhân dân",
        "Dân là chủ",
      ],
      correct: 1,
      explanation:
        "Trích từ Giáo án CHUONG 4.1 (1).ppt (11/2025): “Nhà nước do nhân dân” khẳng định quyền và nghĩa vụ hành động “Dân làm chủ” — nhân dân tổ chức, bầu cử, kiểm soát và xây dựng Nhà nước.",
    },
    // --- Bổ sung 4 câu mới từ Drive SGU (đề giữa kì.zip & ÔN TẬP TƯ TƯỞNG HCM.docx) ---
    {
      id: "ext-drv-c2-1",
      chapter: "Chương 2",
      source: "Đề thật GK SGU (TTHCM 02 · thứ 2 – tiết 6,7 · Drive SGU)",
      question:
        "Nhân tố nào là động lực thúc đẩy Hồ Chí Minh đem hết tài năng và sức lực của mình để phục vụ cho sự nghiệp đấu tranh giải phóng dân tộc?",
      options: [
        "Quyền lợi dân tộc",
        "Lòng yêu nước nồng nàn và sâu sắc",
        "Lợi ích cá nhân",
        "Quyền lợi của nhân dân lao động",
      ],
      correct: 1,
      explanation:
        "Trích nguyên văn Câu 3 đề thi thật Giữa kỳ SGU (mã TTHCM 02): lòng yêu nước nồng nàn và sâu sắc là động lực tinh thần mạnh mẽ nhất thúc đẩy Hồ Chí Minh cống hiến trọn đời cho sự nghiệp giải phóng dân tộc.",
    },
    {
      id: "ext-drv-c2-2",
      chapter: "Chương 2",
      source: "Đề cương ÔN TẬP TƯ TƯỞNG HCM.docx (Drive SGU)",
      question:
        "Ai là người soạn thảo “Luận cương chính trị” tháng 10/1930 của Đảng Cộng sản Đông Dương?",
      options: [
        "Nguyễn Ái Quốc",
        "Trần Phú",
        "Lê Hồng Phong",
        "Nguyễn Văn Cừ",
      ],
      correct: 1,
      explanation:
        "Phân biệt cặp mốc hay bẫy: Nguyễn Ái Quốc soạn thảo Cương lĩnh chính trị đầu tiên (2/1930), còn đồng chí Trần Phú (Tổng Bí thư đầu tiên) là người soạn thảo Luận cương chính trị tháng 10/1930.",
    },
    {
      id: "ext-drv-c3-1",
      chapter: "Chương 3",
      source: "Đề cương ÔN TẬP TƯ TƯỞNG HCM.docx (Drive SGU)",
      question:
        "Theo tư tưởng Hồ Chí Minh, lực lượng xây dựng chủ nghĩa xã hội là ai?",
      options: [
        "Riêng đội ngũ cán bộ quản lý nhà nước",
        "Toàn thể nhân dân dưới sự lãnh đạo của Đảng Cộng sản",
        "Chỉ riêng giai cấp công nhân trong các nhà máy",
        "Các chuyên gia kinh tế nước ngoài",
      ],
      correct: 1,
      explanation:
        "Giáo trình TTHCM (2021) Chương 3 mục II.1.c khẳng định: Chủ nghĩa xã hội là công trình tập thể của nhân dân do chính toàn thể nhân dân xây dựng dưới sự lãnh đạo của Đảng Cộng sản.",
    },
    {
      id: "ext-drv-c4-1",
      chapter: "Chương 4",
      source: "Đề cương ÔN TẬP TƯ TƯỞNG HCM.docx (Drive SGU)",
      question:
        "Theo tư tưởng Hồ Chí Minh, Nhà nước Việt Nam mới mang bản chất của giai cấp nào?",
      options: [
        "Giai cấp nông dân",
        "Giai cấp tư sản dân tộc",
        "Giai cấp công nhân",
        "Tầng lớp tiểu tư sản trí thức",
      ],
      correct: 2,
      explanation:
        "Nhà nước Việt Nam mới mang bản chất giai cấp công nhân (thể hiện qua sự lãnh đạo của Đảng, định hướng XHCN và nguyên tắc tập trung dân chủ), đồng thời thống nhất hài hòa với tính nhân dân và tính dân tộc.",
    },
  ],

  extraReadingPassages: [],

  // ===========================================================================
  // KHO ĐỀ TỰ LUẬN BỔ SUNG TỪ SLIDE THẢO LUẬN GIẢNG VIÊN SGU (CHƯƠNG 1–6)
  // ===========================================================================
  extraEssayPrompts: [
    {
      id: "slide-c2-kq-cq",
      chapter: "Chương 2",
      title: "Ch.2 · Cơ sở khách quan vs chủ quan quyết định TTHCM",
      prompt:
        "Theo anh/chị, cơ sở khách quan hay cơ sở chủ quan sẽ quyết định trực tiếp đến việc hình thành Tư tưởng Hồ Chí Minh? Tại sao?",
      rubric: [
        {
          id: "r1",
          label:
            "Khẳng định rõ quan điểm: Cả hai đều cần thiết, nhưng nhân tố CHỦ QUAN của Hồ Chí Minh giữ vai trò quyết định trực tiếp đến sự hình thành tư tưởng Hồ Chí Minh.",
          points: 0.75,
        },
        {
          id: "r2",
          label:
            "Giải thích thuyết phục bằng đối chiếu lịch sử (cùng một bối cảnh khách quan đầu thế kỷ XX và cùng nền truyền thống dân tộc, nhưng chỉ Hồ Chí Minh với tư duy độc lập, sáng tạo, ý chí phi thường và hoạt động thực tiễn bền bỉ mới tiếp thu đúng chủ nghĩa Mác – Lênin và sáng tạo ra con đường cách mạng Việt Nam).",
          points: 1.0,
        },
        {
          id: "r3",
          label:
            "Rút ra bài học liên hệ bản thân (không đổ lỗi hoàn cảnh, phát huy nỗ lực chủ quan trong học tập và rèn luyện), viết gọn trong ~250 từ.",
          points: 0.75,
        },
      ],
      sampleAnswer:
        "Trong quá trình hình thành tư tưởng Hồ Chí Minh, cả cơ sở khách quan (thực tiễn lịch sử và các tiền đề lý luận) lẫn nhân tố chủ quan đều có vai trò quan trọng; tuy nhiên, theo tôi, nhân tố chủ quan của Hồ Chí Minh mới là yếu tố giữ vai trò quyết định trực tiếp.\n\nCơ sở khách quan chỉ tạo ra tiền đề và khả năng cho sự ra đời của tư tưởng; còn việc biến khả năng đó thành hiện thực lại phụ thuộc vào năng lực tiếp thu, chọn lọc và sáng tạo của chính chủ thể. Thực tế lịch sử đầu thế kỷ XX cho thấy, nhiều sĩ phu yêu nước cùng sống trong một hoàn cảnh thuộc địa, cùng thừa hưởng truyền thống dân tộc và tiếp cận luồng tư tưởng mới, nhưng đều bế tắc về đường lối. Chỉ có Hồ Chí Minh, bằng lòng yêu nước nồng nàn, bản lĩnh tư duy độc lập, sáng tạo, khả năng ngoại ngữ và vốn sống thực tiễn phong phú qua gần 30 năm bôn ba, mới nhìn thấu bản chất chủ nghĩa đế quốc, bắt gặp và vận dụng sáng tạo chủ nghĩa Mác – Lênin vào hoàn cảnh Việt Nam. Bài học sâu sắc với bản thân tôi là: hoàn cảnh khách quan dù thuận lợi hay khó khăn cũng chỉ là điều kiện; sự chủ động tự học, rèn bản lĩnh và ý chí vươn lên của chính mình mới quyết định thành công.",
    },
    {
      id: "slide-c3-so-sanh-cnxh",
      chapter: "Chương 3",
      title: "Ch.3 · So sánh xây dựng CNXH thời HCM với hiện nay",
      prompt:
        "So sánh điểm giống và khác nhau về điều kiện, đặc điểm xây dựng chủ nghĩa xã hội và con đường quá độ đi lên CNXH lúc sinh thời của Hồ Chí Minh với giai đoạn hiện nay ở Việt Nam?",
      rubric: [
        {
          id: "r1",
          label:
            "Chỉ ra điểm giống nhau cốt lõi (kiên định mục tiêu độc lập dân tộc gắn liền với CNXH, lấy chủ nghĩa Mác – Lênin và TTHCM làm nền tảng, xây dựng xã hội dân giàu nước mạnh, do Đảng lãnh đạo, nhân dân làm chủ).",
          points: 0.75,
        },
        {
          id: "r2",
          label:
            "Phân tích rõ điểm khác nhau về bối cảnh và điều kiện (thời HCM: đất nước chia cắt, chiến tranh ác liệt, kinh tế bao cấp, hệ thống XHCN thế giới còn tồn tại; hiện nay: hòa bình thống nhất, kinh tế thị trường định hướng XHCN, hội nhập quốc tế sâu rộng, Cách mạng công nghiệp 4.0).",
          points: 1.0,
        },
        {
          id: "r3",
          label:
            "Rút ra ý nghĩa kế thừa – vận dụng sáng tạo và liên hệ trách nhiệm sinh viên hiện nay, trình bày gọn ~250 từ.",
          points: 0.75,
        },
      ],
      sampleAnswer:
        "So sánh công cuộc xây dựng chủ nghĩa xã hội và thời kỳ quá độ lúc sinh thời Chủ tịch Hồ Chí Minh với giai đoạn hiện nay ở Việt Nam, có thể thấy rõ cả sự kế thừa nhất quán lẫn những biến đổi sâu sắc về bối cảnh.\n\nVề điểm giống nhau, cả hai giai đoạn đều kiên định mục tiêu độc lập dân tộc gắn liền với chủ nghĩa xã hội, đặt dưới sự lãnh đạo của Đảng Cộng sản Việt Nam, lấy nhân dân làm trung tâm và hướng tới dân giàu, nước mạnh, công bằng, hạnh phúc. Tuy nhiên, điểm khác biệt về điều kiện lịch sử rất rõ rệt: lúc sinh thời Hồ Chí Minh, đất nước còn bị chia cắt, miền Bắc vừa xây dựng CNXH vừa chi viện tiền tuyến miền Nam trong chiến tranh ác liệt, cơ chế kinh tế kế hoạch hóa tập trung và có sự viện trợ từ hệ thống XHCN thế giới. Ngược lại, Việt Nam hiện nay xây dựng CNXH trong điều kiện hòa bình, thống nhất, phát triển kinh tế thị trường định hướng XHCN, hội nhập kinh tế quốc tế sâu rộng và đối mặt trực tiếp với chuyển đổi số, trí tuệ nhân tạo cũng như cạnh tranh toàn cầu gay gắt. Sự so sánh ấy giúp tôi hiểu rõ cần vận dụng sáng tạo tư tưởng Hồ Chí Minh phù hợp thực tiễn mới, chủ động học tập công nghệ và đổi mới tư duy để đóng góp vào sự phát triển đất nước.",
    },
    {
      id: "slide-c4-phong-chong-tieu-cuc",
      chapter: "Chương 4",
      title: "Ch.4 · Thực tế phòng chống tiêu cực trong Đảng (kèm ví dụ)",
      prompt:
        "Trình bày thực tế công tác phòng, chống các tiêu cực trong Đảng hiện nay (nêu ví dụ cụ thể từ báo chí chính thống) và rút ra bài học cho bản thân.",
      rubric: [
        {
          id: "r1",
          label:
            "Nêu đúng quan điểm Hồ Chí Minh về phòng, chống tiêu cực (kiên quyết quét sạch “giặc nội xâm” tham ô, lãng phí, quan liêu; không có vùng cấm, xử lý nghiêm minh để giữ Đảng trong sạch).",
          points: 0.75,
        },
        {
          id: "r2",
          label:
            "Trình bày thực tế công tác phòng, chống tiêu cực hiện nay kèm 2–3 ví dụ cụ thể từ báo chí chính thống (vụ Việt Á, vụ chuyến bay giải cứu, đại án Vạn Thịnh Phát / Tân Hoàng Minh, hay xử lý kỷ luật cả cán bộ cấp cao với phương châm “không có vùng cấm, không có ngoại lệ”).",
          points: 1.0,
        },
        {
          id: "r3",
          label:
            "Nêu đánh giá khách quan (củng cố niềm tin nhân dân) và bài học trung thực, liêm chính cho sinh viên trong ~250 từ.",
          points: 0.75,
        },
      ],
      sampleAnswer:
        "Thấm nhuần tư tưởng Hồ Chí Minh về kiên quyết chống “giặc nội xâm” (tham ô, lãng phí, quan liêu), công tác phòng, chống tham nhũng, tiêu cực của Đảng và Nhà nước ta những năm gần đây đã được triển khai quyết liệt, đồng bộ theo phương châm “không có vùng cấm, không có ngoại lệ”.\n\nThực tế được báo chí chính thống (Báo Nhân Dân, VTV, Tuổi Trẻ) đăng tải rộng rãi qua nhiều đại án lớn đã bị phanh phui và xét xử nghiêm minh: tiêu biểu như vụ án nâng khống giá kit xét nghiệm Việt Á, vụ án “chuyến bay giải cứu” trong đại dịch Covid-19, hay các đại án kinh tế – tài chính như Vạn Thịnh Phát, FLC, Tân Hoàng Minh liên quan đến nhiều cán bộ, kể cả cán bộ cấp cao. Việc xử lý nghiêm minh cả về kỷ luật Đảng lẫn pháp luật Nhà nước, thu hồi hàng chục nghìn tỷ đồng tài sản thất thoát cho thấy quyết tâm làm trong sạch bộ máy và củng cố niềm tin của nhân dân. Từ thực tiễn đó, bản thân tôi rút ra bài học sâu sắc về giữ gìn đức tính liêm chính, trung thực ngay từ những việc nhỏ trên ghế nhà trường như không gian lận thi cử, minh bạch trong hoạt động tập thể và kiên quyết nói không với hành vi tiêu cực.",
    },
    {
      id: "slide-c4-nha-nuoc-phap-quyen",
      chapter: "Chương 4",
      title: "Ch.4 · Xây dựng Nhà nước pháp quyền XHCN & Trách nhiệm SV",
      prompt:
        "Trong xây dựng Nhà nước pháp quyền XHCN của nhân dân, do nhân dân, vì nhân dân do Đảng lãnh đạo giai đoạn hiện nay theo tư tưởng Hồ Chí Minh cần chú ý những vấn đề gì? Vị trí, vai trò và trách nhiệm của anh/chị?",
      rubric: [
        {
          id: "r1",
          label:
            "Nêu đúng các nội dung cần chú ý khi xây dựng NNPQ XHCN hiện nay theo TTHCM (hoàn thiện hệ thống pháp luật nhân văn, thượng tôn pháp luật; kiểm soát quyền lực nhà nước; cải cách hành chính gắn với chuyển đổi số; xây dựng đội ngũ cán bộ công tâm, vì dân).",
          points: 1.0,
        },
        {
          id: "r2",
          label:
            "Xác định rõ vị trí, vai trò của sinh viên là công dân trẻ có tri thức, vừa là chủ thể thụ hưởng vừa là lực lượng tham gia giám sát, xây dựng Nhà nước.",
          points: 0.75,
        },
        {
          id: "r3",
          label:
            "Liên hệ trách nhiệm cụ thể của bản thân (sống và làm việc theo Hiến pháp, pháp luật; tuân thủ quy định an toàn giao thông và Luật An ninh mạng; chủ động tuyên truyền pháp luật), súc tích ~250 từ.",
          points: 0.75,
        },
      ],
      sampleAnswer:
        "Vận dụng tư tưởng Hồ Chí Minh trong xây dựng Nhà nước pháp quyền xã hội chủ nghĩa của nhân dân, do nhân dân, vì nhân dân giai đoạn hiện nay cần đặc biệt chú trọng bốn vấn đề cốt lõi: một là hoàn thiện hệ thống pháp luật đồng bộ, minh bạch và mang tính nhân nghĩa, bảo vệ quyền con người; hai là tăng cường cơ chế kiểm soát quyền lực nhà nước để ngăn ngừa lạm quyền, tham nhũng; ba là đẩy mạnh cải cách hành chính gắn với chuyển đổi số quốc gia nhằm phục vụ người dân thuận tiện, giảm phiền hà; và bốn là xây dựng đội ngũ cán bộ, công chức vừa có tài vừa có đức, thật sự là “công bộc” của dân.\n\nTrong Nhà nước pháp quyền XHCN, sinh viên giữ vị trí là thế hệ công dân trí thức trẻ — vừa là chủ thể hưởng quyền lợi, vừa là lực lượng nòng cốt tham gia giám sát xã hội và kiến tạo tương lai đất nước. Ý thức rõ vai trò đó, trách nhiệm của tôi là nghiêm chỉnh chấp hành Hiến pháp và pháp luật trong đời sống hằng ngày (từ tuân thủ luật giao thông, tôn trọng bản quyền đến ứng xử chuẩn mực theo Luật An ninh mạng), tích cực tìm hiểu kiến thức pháp lý, lên tiếng phản biện xây dựng trước những bất cập và góp phần lan tỏa tinh thần thượng tôn pháp luật trong cộng đồng.",
    },
    {
      id: "slide-c6-unesco-1987",
      chapter: "Chương 6",
      title: "Ch.6 · Lý do UNESCO vinh danh Hồ Chí Minh năm 1987",
      prompt:
        "Năm 1987, tại sao UNESCO vinh danh Hồ Chí Minh là “Anh hùng giải phóng dân tộc và Nhà văn hóa kiệt xuất của Việt Nam”? Liên hệ ý nghĩa đối với thế hệ trẻ hiện nay.",
      rubric: [
        {
          id: "r1",
          label:
            "Giải thích lý do vinh danh “Anh hùng giải phóng dân tộc” (cống hiến trọn đời cho sự nghiệp giải phóng dân tộc Việt Nam, góp phần cổ vũ phong trào giải phóng các dân tộc thuộc địa trên thế giới vì hòa bình, độc lập, tiến bộ).",
          points: 0.75,
        },
        {
          id: "r2",
          label:
            "Giải thích lý do vinh danh “Nhà văn hóa kiệt xuất” (kết tinh truyền thống văn hóa hàng nghìn năm của dân tộc Việt Nam và tinh hoa văn hóa nhân loại; để lại di sản tư tưởng, đạo đức, giáo dục, nghệ thuật thấm đượm giá trị nhân văn và khoan dung).",
          points: 1.0,
        },
        {
          id: "r3",
          label:
            "Liên hệ ý nghĩa với thế hệ trẻ hôm nay (niềm tự hào dân tộc, ý thức giữ gìn bản sắc văn hóa Việt Nam và tiếp thu có chọn lọc tinh hoa thế giới), gọn trong ~250 từ.",
          points: 0.75,
        },
      ],
      sampleAnswer:
        "Năm 1987, Đại hội đồng UNESCO thông qua Nghị quyết 24C/18.6.5 vinh danh Chủ tịch Hồ Chí Minh là “Anh hùng giải phóng dân tộc và Nhà văn hóa kiệt xuất của Việt Nam” bởi những đóng góp to lớn của Người mang tầm vóc cả dân tộc lẫn nhân loại.\n\nNgười là “Anh hùng giải phóng dân tộc” vì đã cống hiến trọn đời cho sự nghiệp giải phóng dân tộc Việt Nam, khai sinh nước Việt Nam Dân chủ Cộng hòa và góp phần quan trọng vào cuộc đấu tranh chung của các dân tộc bị áp bức trên thế giới vì hòa bình, độc lập dân tộc, dân chủ và tiến bộ xã hội. Người là “Nhà văn hóa kiệt xuất” vì tư tưởng, cuộc đời và sự nghiệp của Người là sự kết tinh rực rỡ truyền thống văn hóa hàng nghìn năm của dân tộc Việt Nam hòa quyện với tinh hoa văn hóa phương Đông và phương Tây; những đóng góp về giáo dục, văn hóa, nghệ thuật và đạo đức của Người thấm đượm tinh thần nhân văn, khoan dung và khát vọng tự do cho con người. Sự tôn vinh của cộng đồng quốc tế khơi dậy trong tôi niềm tự hào sâu sắc và nhắc nhở thế hệ trẻ hôm nay phải biết trân trọng, giữ gìn bản sắc văn hóa dân tộc trong khi chủ động học hỏi tinh hoa nhân loại để quảng bá giá trị Việt Nam ra thế giới.",
    },
    {
      id: "slide-c6-van-hoa-dong-luc",
      chapter: "Chương 6",
      title: "Ch.6 · Văn hóa là nền tảng tinh thần, mục tiêu và động lực",
      prompt:
        "Anh/Chị hiểu như thế nào về quan điểm “văn hóa là nền tảng tinh thần của xã hội, vừa là mục tiêu, vừa là động lực của sự phát triển”? Liên hệ thực tiễn đời sống văn hóa hiện nay.",
      rubric: [
        {
          id: "r1",
          label:
            "Giải thích ngắn gọn 3 vế theo tư tưởng Hồ Chí Minh: nền tảng tinh thần (giá trị đạo đức, bản sắc định hình nhân cách), mục tiêu (hướng tới chân – thiện – mỹ, nâng cao đời sống tinh thần) và động lực (khơi dậy lòng yêu nước, sáng tạo thúc đẩy phát triển kinh tế – xã hội).",
          points: 1.0,
        },
        {
          id: "r2",
          label:
            "Liên hệ thực tiễn hiện nay có mặt tích cực (công nghiệp văn hóa, du lịch di sản, âm nhạc/điện ảnh Việt lan tỏa bản sắc) và mặt cần chấn chỉnh (lệch chuẩn trên mạng xã hội, thương mại hóa thô tục).",
          points: 0.75,
        },
        {
          id: "r3",
          label:
            "Nêu trách nhiệm cụ thể của bản thân sinh viên trong xây dựng môi trường văn hóa lành mạnh, gọn gàng ~250 từ.",
          points: 0.75,
        },
      ],
      sampleAnswer:
        "Kế thừa tư tưởng Hồ Chí Minh “Văn hóa soi đường cho quốc dân đi”, quan điểm khẳng định văn hóa là nền tảng tinh thần của xã hội, vừa là mục tiêu, vừa là động lực phát triển mang ý nghĩa chiến lược sâu sắc. Văn hóa là nền tảng tinh thần bởi nó kết tinh hệ giá trị đạo đức, truyền thống yêu nước, nhân nghĩa nuôi dưỡng nhân cách con người Việt Nam. Văn hóa là mục tiêu vì mọi tăng trưởng kinh tế suy cho cùng đều hướng đến nâng cao đời sống tinh thần, đưa con người vươn tới chân – thiện – mỹ. Đồng thời, văn hóa là động lực trực tiếp khi khơi dậy khát vọng cống hiến, sáng tạo và tạo ra sức mạnh mềm thúc đẩy phát triển kinh tế – xã hội bền vững.\n\nNhìn vào thực tiễn hiện nay, nhiều sản phẩm âm nhạc, điện ảnh và du lịch di sản Việt Nam đang khai thác sáng tạo chất liệu truyền thống, tạo giá trị kinh tế lớn và quảng bá mạnh mẽ hình ảnh đất nước. Tuy nhiên, trên không gian mạng vẫn tồn tại tình trạng phát ngôn lệch chuẩn, nội dung phản cảm câu view làm xói mòn thuần phong mỹ tục. Là sinh viên, tôi ý thức giữ gìn văn hóa ứng xử văn minh cả ngoài đời lẫn trên mạng xã hội, ủng hộ các giá trị nghệ thuật chân chính và tích cực lan tỏa nét đẹp văn hóa dân tộc.",
    },
    {
      id: "drive-c3-cnh-hdh-thuan-loi-kho-khan",
      chapter: "Chương 3",
      source: "Đề cương ÔN TẬP TƯ TƯỞNG HCM.docx (Drive SGU)",
      title: "Ch.3 · Thuận lợi & khó khăn của CNH – HĐH ở Việt Nam hiện nay",
      prompt:
        "Anh/Chị hãy trình bày ngắn gọn những thuận lợi và khó khăn của Việt Nam trong quá trình công nghiệp hóa, hiện đại hóa hiện nay và nêu suy nghĩ, trách nhiệm của bản thân sinh viên (giới hạn trong 250 từ).",
      rubric: [
        {
          id: "r1",
          label:
            "Phân tích rõ những THUẬN LỢI của Việt Nam hiện nay (ổn định chính trị, vai trò lãnh đạo của Đảng, hội nhập quốc tế sâu rộng, tiếp cận thành tựu CMCN 4.0 & chuyển đổi số, lực lượng lao động trẻ dồi dào).",
          points: 0.75,
        },
        {
          id: "r2",
          label:
            "Phân tích rõ những KHÓ KHĂN, thách thức hiện nay (xuất phát điểm kinh tế–công nghệ còn thấp, thiếu nhân lực chất lượng cao, nguy cơ tụt hậu & cạnh tranh quốc tế gay gắt, biến đổi khí hậu và ô nhiễm môi trường).",
          points: 1.0,
        },
        {
          id: "r3",
          label:
            "Nêu chính kiến cá nhân bám tinh thần tự lực tự cường của Hồ Chí Minh và trách nhiệm cụ thể của sinh viên (học chuyên môn, làm chủ công nghệ số, ngoại ngữ, tác phong công nghiệp) trong ~250 từ.",
          points: 0.75,
        },
      ],
      sampleAnswer:
        "Vận dụng tư tưởng Hồ Chí Minh về xây dựng nền kinh tế phát triển cao với công – nông nghiệp hiện đại, công cuộc công nghiệp hóa, hiện đại hóa (CNH–HĐH) ở Việt Nam hiện nay đang đứng trước nhiều thuận lợi đan xen thách thức lớn. Về thuận lợi, nước ta giữ vững ổn định chính trị – xã hội dưới sự lãnh đạo của Đảng, hội nhập kinh tế quốc tế sâu rộng qua nhiều hiệp định thương mại tự do, có lực lượng lao động trẻ năng động và cơ hội đi tắt đón đầu thành tựu Cách mạng công nghiệp 4.0, chuyển đổi số, trí tuệ nhân tạo. Tuy nhiên, quá trình CNH–HĐH cũng đối mặt không ít khó khăn: xuất phát điểm cơ sở hạ tầng và năng lực công nghệ lõi còn hạn chế, tỷ lệ lao động qua đào tạo có trình độ chuyên môn cao và ngoại ngữ chưa đáp ứng yêu cầu, sức ép cạnh tranh toàn cầu gay gắt cùng thách thức biến đổi khí hậu và phát triển xanh. Thấm nhuần lời dạy của Hồ Chí Minh “Muốn xây dựng chủ nghĩa xã hội, trước hết cần có những con người xã hội chủ nghĩa”, tôi nhận thấy CNH–HĐH là con đường tất yếu để đất nước hùng cường. Là sinh viên, tôi tự xác định phải chủ động học đi đôi với hành, rèn luyện năng lực số, ngoại ngữ và tác phong công nghiệp chuyên nghiệp để trở thành nguồn nhân lực chất lượng cao đóng góp cho Tổ quốc.",
    },
  ],
};
