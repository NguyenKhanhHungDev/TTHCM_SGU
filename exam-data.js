/**
 * Ngân hàng đề thi chuẩn cấu trúc Đại học Sài Gòn (SGU)
 * Học phần: Tư tưởng Hồ Chí Minh (TTHCM)
 * Đối chiếu từ: Cau_truc_de_thi_cuoi_ky_TTHCM.md, HK1 2022-2023 (Mã đề 102),
 * TTHCM-ĐỀ KT THAM KHẢO, ảnh đề giấy thực tế SGU và Giáo trình TTHCM (Bộ GD&ĐT).
 */

window.TTHCM_EXAM_BANK = {
  exams: [
    // =========================================================================
    // ĐỀ 1: CUỐI KỲ CHUẨN SGU — MÃ ĐỀ 102 (Đề thi thật HK1 2022-2023)
    // =========================================================================
    {
      id: "ck-102",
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
        "Đề thi cuối kỳ thực tế chuẩn SGU gồm 6 câu TNKQ (6 chương), 3 bài đọc hiểu (9 câu) và 1 câu viết đoạn văn giới hạn 250 từ.",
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
            "Từ ngày 6/1 đến 7/2/1930, Nguyễn Ái Quốc đã chủ trì Hội nghị hợp nhất các tổ chức cộng sản tại Cửu Long (Hương Cảng, Trung Quốc), thành lập Đảng Cộng sản Việt Nam và thông qua Chánh cương vắn tắt, Sách lược vắn tắt.",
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
            "Nhà nước Việt Nam mang bản chất giai cấp công nhân, thống nhất chặt chẽ với tính nhân dân và tính dân tộc; mục tiêu cao nhất là phục vụ và bảo vệ lợi ích của nhân dân lao động và toàn dân tộc Việt Nam.",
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
            "Đối tượng nghiên cứu của môn học là toàn bộ hệ thống các quan điểm toàn diện và sâu sắc về những vấn đề cơ bản của cách mạng Việt Nam (tư tưởng Hồ Chí Minh) và quá trình vận động, hiện thực hóa hệ thống quan điểm đó trong thực tiễn.",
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
            "Hồ Chí Minh khẳng định phải dùng bạo lực cách mạng của quần chúng (kết hợp chặt chẽ giữa đấu tranh chính trị và đấu tranh vũ trang) để chống lại bạo lực phản cách mạng của kẻ thù xâm lược.",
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
            "\"Trung với nước, hiếu với dân\" là phẩm chất đạo đức bao trùm, quan trọng nhất và chi phối các phẩm chất khác. (Cần phân biệt với \"Cần, kiệm, liêm, chính, chí công vô tư\" là nội dung cốt lõi, gắn với hoạt động hằng ngày).",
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
            "Hình thức tổ chức khối đại đoàn kết toàn dân tộc qua các thời kỳ mang nhiều tên gọi khác nhau (như Việt Minh 1941, Liên Việt 1951...), và hiện nay là Mặt trận Tổ quốc Việt Nam.",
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
                "Theo Hồ Chí Minh, cán bộ, đảng viên là \"gốc của mọi công việc\", \"muôn việc thành công hoặc thất bại, đều do cán bộ tốt hoặc kém\". Năng lực và phẩm chất của đội ngũ đảng viên quyết định trực tiếp sự trong sạch, vững mạnh của Đảng.",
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
                "Kiểm tra thường xuyên là biện pháp thực tiễn trực tiếp giúp Đảng kịp thời phát hiện khuyết điểm, tiêu cực và giúp đỡ cán bộ sửa chữa trước khi sai phạm trở nên nghiêm trọng.",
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
                "Hồ Chí Minh yêu cầu \"phải hiểu và đánh giá đúng cán bộ\", từ đó \"sắp xếp, sử dụng cán bộ cho đúng\" — đúng người, đúng việc, phát huy sở trường và khắc phục sở đoản, không chạy theo bằng cấp hình thức.",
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
                "Đoạn trích nêu cụ thể: \"và cả nhân dân yêu chuộng hòa bình Mỹ trong kháng chiến chống Mỹ\" — phản ánh nghệ thuật phân hóa kẻ thù, tách biệt chính quyền xâm lược với nhân dân tiến bộ ngay trong lòng nước Mỹ.",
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
                "Đoạn văn nhấn mạnh kết quả cao nhất của hoạt động ngoại giao là hình thành \"Mặt trận nhân dân thế giới đoàn kết với Việt Nam chống đế quốc xâm lược\" — tầng mặt trận quốc tế bao trùm nhất.",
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
                "Mục tiêu tối thượng được đoạn văn khẳng định rõ: \"tư tưởng đoàn kết vì thắng lợi của cách mạng Việt Nam\" — kết hợp sức mạnh dân tộc với sức mạnh thời đại để giành thắng lợi cuối cùng.",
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
                "Giai cấp công nhân Việt Nam chịu 3 tầng áp bức, bóc lột nặng nề (đế quốc, phong kiến và tư sản bản xứ), sớm có mối liên hệ tự nhiên với nông dân nên có tinh thần cách mạng triệt để và gan góc nhất trong đấu tranh chống thực dân.",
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
                "Sáng tạo lớn của Hồ Chí Minh là vận dụng học thuyết cách mạng vô sản vào một nước thuộc địa nửa phong kiến, đặt nhiệm vụ giải phóng dân tộc lên hàng đầu: con đường cách mạng vô sản giải phóng dân tộc.",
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
                "Bên cạnh điều kiện khách quan từ phong trào công nhân và phong trào yêu nước đầu thế kỷ XX, nhân tố trực tiếp quyết định giúp chủ nghĩa Mác – Lênin truyền bá sâu rộng vào Việt Nam chính là quá trình dày công truyền bá, chuẩn bị về tư tưởng, chính trị và tổ chức của Hồ Chí Minh.",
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
              "Nêu được 1 ví dụ thực tế cụ thể từ báo chí chính thống về suy thoái đạo đức của cán bộ, đảng viên (như vụ kit xét nghiệm Việt Á, vụ “chuyến bay giải cứu”, hay các vụ tham nhũng đất đai/đầu tư công đã được Báo Nhân Dân, VTV, Tuổi Trẻ... đưa tin).",
            points: 0.75,
          },
          {
            id: "r2",
            label:
              "Chỉ ra và phân tích đúng nguồn gốc quan trọng nhất theo tư tưởng Hồ Chí Minh: Chủ nghĩa cá nhân (“giặc nội xâm”), lòng tham danh lợi và sự buông lỏng tu dưỡng, rèn luyện đạo đức cách mạng thường xuyên.",
            points: 1.0,
          },
          {
            id: "r3",
            label:
              "Có chính kiến rõ ràng, nêu giải pháp ngắn gọn (tăng cường kiểm tra, giám sát, tự phê bình và phê bình, nêu gương) và trình bày mạch lạc, cô đọng đúng giới hạn khoảng 250 từ.",
            points: 0.75,
          },
        ],
        sampleAnswer:
          "Một ví dụ điển hình về tình trạng suy thoái đạo đức, lối sống của một bộ phận cán bộ, đảng viên được báo chí chính thống (Báo Nhân Dân, VTV, Tuổi Trẻ) phản ánh rộng rãi là vụ án nâng khống giá kit xét nghiệm tại Công ty Việt Á trong giai đoạn phòng, chống dịch Covid-19. Một số cán bộ lãnh đạo cấp cao ở Bộ Y tế, Bộ Khoa học và Công nghệ cùng nhiều địa phương đã lợi dụng chức vụ, quyền hạn, cấu kết với doanh nghiệp để nhận hối lộ hàng chục tỷ đồng ngay giữa lúc nhân dân cả nước đang oằn mình chống dịch, gây bức xúc sâu sắc trong xã hội và làm suy giảm niềm tin của nhân dân.\n\nTheo tôi, nguồn gốc quan trọng nhất dẫn đến tình trạng suy thoái này xuất phát từ nguyên nhân chủ quan bên trong mỗi cá nhân: sự trỗi dậy của chủ nghĩa cá nhân và việc buông lỏng tu dưỡng đạo đức cách mạng. Sinh thời, Chủ tịch Hồ Chí Minh đã cảnh báo chủ nghĩa cá nhân là “giặc nội xâm”, là “bệnh mẹ” đẻ ra tham ô, lãng phí, quan liêu. Khi cán bộ đánh mất lý tưởng phục vụ nhân dân, đặt lợi ích riêng lên trên lợi ích tập thể, không giữ vững “cần, kiệm, liêm, chính, chí công vô tư” và né tránh tự phê bình, thì dù cơ chế có chặt chẽ đến đâu vẫn dễ bị cám dỗ vật chất đánh gục. Vì vậy, bên cạnh hoàn thiện cơ chế kiểm soát quyền lực, mỗi cán bộ và thế hệ sinh viên hôm nay cần rèn luyện đạo đức suốt đời để giữ vững liêm chính.",
      },
    },

    // =========================================================================
    // ĐỀ 2: CUỐI KỲ CHUẨN SGU — MÃ ĐỀ 202 (Tổng hợp từ Đề 2 + đầy đủ 3 bài đọc)
    // =========================================================================
    {
      id: "ck-202",
      code: "TTHCM 202",
      shortTitle: "Mã đề 202 (Tổng hợp Đề 2 cuối kỳ SGU)",
      examHeader: "ĐỀ THI KẾT THÚC HỌC PHẦN",
      semester: "Học kỳ II — Đề số 02 (Chuẩn 3 bài đọc)",
      type: "final",
      durationMinutes: 60,
      part1PointsEach: 0.5,
      part2PointPattern: [0.5, 0.5, 0.5],
      part3Points: 2.5,
      essayWordLimit: 250,
      description:
        "Bám sát nguyên bản Đề 2 – Mã đề 202 SGU, bổ sung đầy đủ Bài đọc 3 về đạo đức cách mạng theo chuẩn cấu trúc 15 câu TN + 1 tự luận.",
      part1: [
        {
          id: "ck202-p1-1",
          chapter: "Chương 1",
          question:
            "Khái niệm tư tưởng Hồ Chí Minh được Đảng ta chính thức sử dụng vào năm nào?",
          options: ["1945", "1986", "1969", "1991"],
          correct: 3,
          explanation:
            "Tại Đại hội đại biểu toàn quốc lần thứ VII (tháng 6/1991), Đảng Cộng sản Việt Nam lần đầu tiên chính thức sử dụng khái niệm tư tưởng Hồ Chí Minh và khẳng định cùng với chủ nghĩa Mác – Lênin làm nền tảng tư tưởng, kim chỉ nam cho hành động của Đảng.",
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
            "Ba cơ sở lý luận hình thành tư tưởng Hồ Chí Minh gồm: (1) Giá trị truyền thống tốt đẹp của dân tộc Việt Nam, (2) Tinh hoa văn hóa nhân loại (cả phương Đông và phương Tây), và (3) Chủ nghĩa Mác – Lênin.",
        },
        {
          id: "ck202-p1-3",
          chapter: "Chương 3",
          question:
            "Theo Hồ Chí Minh, mối quan hệ giữa Cách mạng thuộc địa và Cách mạng vô sản chính quốc là:",
          options: ["Lệ thuộc", "Bình đẳng", "Chính phụ", "Chủ yếu – Thứ yếu"],
          correct: 1,
          explanation:
            "Hồ Chí Minh khẳng định cách mạng giải phóng dân tộc ở thuộc địa và cách mạng vô sản ở chính quốc có mối quan hệ khăng khít, bình đẳng, không lệ thuộc lẫn nhau (như “hai cánh của một con chim”), thậm chí cách mạng thuộc địa có thể chủ động giành thắng lợi trước.",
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
            "Trong quan hệ quốc tế, lợi ích quốc gia – dân tộc là nhân tố cốt lõi quyết định xu hướng đối đầu hay hợp tác; Hồ Chí Minh chủ trương đoàn kết quốc tế trên cơ sở thống nhất mục tiêu và lợi ích dân tộc chân chính.",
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
            "Chủ thể/lực lượng của khối đại đoàn kết dân tộc là toàn thể nhân dân, toàn dân tộc không phân biệt giai cấp, tôn giáo, dân tộc, vùng miền. (Liên minh công – nông – trí thức giữ vai trò là nền tảng).",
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
            "Theo Hồ Chí Minh, nền văn hóa mới của Việt Nam mang ba tính chất cơ bản: Tính dân tộc, tính khoa học và tính đại chúng.",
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
                "Các giá trị truyền thống tốt đẹp của dân tộc Việt Nam (đứng đầu là chủ nghĩa yêu nước) là tiền đề lý luận trực tiếp tạo nên nét đặc sắc, đậm đà bản sắc Việt Nam của tư tưởng Hồ Chí Minh.",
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
              correct: 1,
              explanation:
                "Hồ Chí Minh vận dụng sáng tạo chủ nghĩa Mác – Lênin để xây dựng con đường Cách mạng vô sản giải phóng dân tộc, phù hợp với đặc điểm một nước thuộc địa nửa phong kiến.",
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
                "Mặc dù đứng vững trên lập trường giai cấp công nhân, Hồ Chí Minh đã tiếp thu có chọn lọc và cải biến những giá trị tích cực trong di sản tư tưởng thời phong kiến (Nho giáo, truyền thống dân tộc) và giai cấp tư sản (tuyên ngôn độc lập, dân quyền, tam dân).",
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
                "Theo tư tưởng Hồ Chí Minh, mục tiêu chủ nghĩa xã hội được khái quát gọn là gì?",
              options: [
                "Làm nhân dân lao động thoát bần cùng",
                "Làm cho mọi người có việc làm",
                "Làm dân giàu nước mạnh",
                "Làm sao cho dân ấm no",
              ],
              correct: 2,
              explanation:
                "Mục tiêu tổng quát của chủ nghĩa xã hội theo Hồ Chí Minh là \"làm dân giàu, nước mạnh\", trong đó thoát bần cùng, có việc làm, được ấm no là những biểu hiện cụ thể.",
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
                "Mang lại dân chủ và tự do nhân dân",
              ],
              correct: 1,
              explanation:
                "Hồ Chí Minh từng khẳng định: \"Nếu nước độc lập mà dân không hưởng hạnh phúc tự do, thì độc lập cũng chẳng có nghĩa lý gì\". Mục tiêu cuối cùng của CNXH là mang lại cuộc sống ấm no, hạnh phúc cho nhân dân.",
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
                "Trong tư tưởng Hồ Chí Minh, chế độ chính trị dân chủ (nhân dân làm chủ dưới sự lãnh đạo của Đảng) là nhân tố bảo đảm định hướng và huy động mọi động lực cho công cuộc xây dựng CNXH.",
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
                "Đoạn trích nêu rõ: Hồ Chí Minh coi đạo đức là gốc, là nền tảng tinh thần của người cách mạng (như nguồn của sông, gốc của cây).",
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
                "Trong giáo trình TTHCM, \"Nói đi đôi với làm, phải nêu gương về đạo đức\" là nguyên tắc quan trọng bậc nhất trong xây dựng nền đạo đức mới — vì một tấm gương sống còn có giá trị hơn một trăm bài diễn văn tuyên truyền.",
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
                "Hồ Chí Minh khẳng định \"có tài mà không có đức là người vô dụng, có đức mà không có tài thì làm việc gì cũng khó\"; do đó phải kết hợp chặt chẽ giữa đức và tài, trong đó đức là gốc.",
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
              "Nêu ngắn gọn ưu điểm (lực lượng trẻ, cần cù, ham học hỏi, tiếp thu nhanh công nghệ) và hạn chế nổi bật của nguồn nhân lực Việt Nam hiện nay (tỷ lệ lao động qua đào tạo có bằng cấp/chứng chỉ còn thấp, kỹ năng mềm – ngoại ngữ – tác phong công nghiệp chưa cao, năng suất lao động còn khoảng cách với khu vực).",
            points: 0.75,
          },
          {
            id: "r2",
            label:
              "Liên hệ thực tiễn sát với ngành nghề đang theo học (chỉ rõ điểm mạnh/điểm yếu cụ thể của nhân lực trong ngành và yêu cầu thực tế của thị trường lao động/chuyển đổi số).",
            points: 1.0,
          },
          {
            id: "r3",
            label:
              "Đề xuất giải pháp khả thi gắn với tư tưởng Hồ Chí Minh về giáo dục và tự rèn luyện (“học đi đôi với hành”, rèn đức luyện tài), viết súc tích trong giới hạn ~250 từ.",
            points: 0.75,
          },
        ],
        sampleAnswer:
          "Trong bối cảnh công nghiệp hóa, hiện đại hóa và hội nhập quốc tế, nguồn nhân lực Việt Nam có nhiều ưu điểm đáng kể như quy mô dân số trẻ, tinh thần cần cù, linh hoạt, khả năng tiếp cận công nghệ số nhanh. Tuy nhiên, nguồn nhân lực nước ta vẫn còn những hạn chế lớn: tỷ lệ lao động qua đào tạo chuyên sâu còn thấp, thiếu lao động chất lượng cao; năng suất lao động còn khiêm tốn so với nhiều nước ASEAN; đặc biệt là sự hạn chế về ngoại ngữ, kỹ năng làm việc nhóm và tính kỷ luật, tác phong công nghiệp.\n\nLiên hệ thực tiễn ngành Công nghệ thông tin (hoặc ngành đang học) hiện nay, sinh viên Việt Nam có nền tảng tư duy logic tốt và chăm chỉ, nhưng nhiều bạn còn yếu về tiếng Anh chuyên ngành, kỹ năng giao tiếp dự án, tư duy hệ thống và kinh nghiệm thực chiến trước tốc độ thay đổi nhanh của trí tuệ nhân tạo. Thấm nhuần tư tưởng Hồ Chí Minh “Vì lợi ích trăm năm thì phải trồng người” và phương châm “học đi đôi với hành”, để khắc phục những hạn chế này, nhà trường cần gắn đào tạo với doanh nghiệp; còn bản thân mỗi sinh viên phải chủ động tự học suốt đời, rèn luyện ngoại ngữ, tác phong chuyên nghiệp và đạo đức nghề nghiệp để nâng cao năng lực cạnh tranh.",
      },
    },

    // =========================================================================
    // ĐỀ 3: CUỐI KỲ CHUẨN SGU — MÃ ĐỀ 101 (Chuẩn cấu trúc 6 chương + Đề tự luận 101)
    // =========================================================================
    {
      id: "ck-101",
      code: "TTHCM 101",
      shortTitle: "Mã đề 101 (Chuẩn cuối kỳ 6 chương)",
      examHeader: "ĐỀ THI KẾT THÚC HỌC PHẦN",
      semester: "Học kỳ II — Đề số 01 (Mã đề 101)",
      type: "final",
      durationMinutes: 60,
      part1PointsEach: 0.5,
      part2PointPattern: [0.5, 0.5, 0.5],
      part3Points: 2.5,
      essayWordLimit: 250,
      description:
        "Phủ trọn 6 chương trọng tâm với đoạn đọc hiểu thực tế về bước ngoặt 1920, Độc lập dân tộc, Nhà nước pháp quyền nhân nghĩa và câu Tự luận gốc Mã đề 101.",
      part1: [
        {
          id: "ck101-p1-1",
          chapter: "Chương 1",
          question:
            "Theo Đại hội Đại biểu toàn quốc lần thứ XI (2011), tư tưởng Hồ Chí Minh là:",
          options: [
            "Kết quả của sự vận dụng sáng tạo chủ nghĩa Mác – Lênin vào điều kiện thực tế của nước ta.",
            "Kết quả của sự phát triển sáng tạo chủ nghĩa Mác – Lênin vào điều kiện thực tế của nước ta.",
            "Sự áp dụng chủ nghĩa Mác – Lênin vào điều kiện cụ thể của nước ta.",
            "Kết quả của sự vận dụng và phát triển sáng tạo chủ nghĩa Mác – Lênin vào điều kiện cụ thể của nước ta.",
          ],
          correct: 3,
          explanation:
            "Định nghĩa hoàn chỉnh tại Đại hội XI (2011) khẳng định chính xác cụm từ: \"kết quả của sự vận dụng và phát triển sáng tạo chủ nghĩa Mác – Lênin vào điều kiện cụ thể của nước ta\".",
        },
        {
          id: "ck101-p1-2",
          chapter: "Chương 2",
          question:
            "Quá trình hình thành và phát triển tư tưởng Hồ Chí Minh trải qua mấy thời kỳ?",
          options: ["Hai thời kỳ", "Ba thời kỳ", "Bốn thời kỳ", "Năm thời kỳ"],
          correct: 3,
          explanation:
            "Tư tưởng Hồ Chí Minh hình thành và phát triển qua 5 thời kỳ: (1) Trước 1911; (2) 1911–1920; (3) 1920–1930; (4) 1930–1941; (5) 1941–1969.",
        },
        {
          id: "ck101-p1-3",
          chapter: "Chương 3",
          question:
            "Theo Hồ Chí Minh, đặc điểm to lớn nhất của thời kỳ quá độ lên chủ nghĩa xã hội ở Việt Nam là:",
          options: [
            "Bị chiến tranh tàn phá nặng nề trong nhiều thập kỷ",
            "Không trải qua chế độ tư bản chủ nghĩa",
            "Bị các nước đế quốc bao vây, cô lập về kinh tế",
            "Từ một nước nông nghiệp lạc hậu tiến thẳng lên chủ nghĩa xã hội, không kinh qua giai đoạn phát triển tư bản chủ nghĩa",
          ],
          correct: 3,
          explanation:
            "Hồ Chí Minh chỉ rõ đặc điểm to lớn nhất của nước ta khi bước vào thời kỳ quá độ là từ một nước nông nghiệp lạc hậu tiến thẳng lên chủ nghĩa xã hội, không phải kinh qua giai đoạn phát triển tư bản chủ nghĩa.",
        },
        {
          id: "ck101-p1-4",
          chapter: "Chương 4",
          question:
            "Nguyên tắc tổ chức cơ bản nhất trong hoạt động xây dựng Đảng Cộng sản Việt Nam theo tư tưởng Hồ Chí Minh là:",
          options: [
            "Tự phê bình và phê bình",
            "Tập trung dân chủ",
            "Kỷ luật nghiêm minh, tự giác",
            "Đoàn kết thống nhất trong Đảng",
          ],
          correct: 1,
          explanation:
            "Tập trung dân chủ là nguyên tắc tổ chức cơ bản nhất của Đảng (tập trung trên nền tảng dân chủ, dân chủ dưới sự chỉ đạo của tập trung). Còn Tự phê bình và phê bình là nguyên tắc sinh hoạt thường xuyên và quy luật phát triển của Đảng.",
        },
        {
          id: "ck101-p1-5",
          chapter: "Chương 5",
          question:
            "Trong nguyên tắc đoàn kết quốc tế “Đoàn kết trên cơ sở độc lập, tự chủ”, Hồ Chí Minh nhấn mạnh phương châm nào?",
          options: [
            "Tranh thủ tối đa viện trợ bên ngoài là nhân tố quyết định",
            "Tự lực cánh sinh, dựa vào sức mình là chính",
            "Đặt lợi ích quốc tế cao hơn độc lập chủ quyền dân tộc",
            "Chỉ hợp tác với các nước có cùng chế độ chính trị",
          ],
          correct: 1,
          explanation:
            "Hồ Chí Minh luôn khẳng định nội lực là nhân tố quyết định: \"Tự lực cánh sinh, dựa vào sức mình là chính\", \"Muốn người ta giúp cho, thì trước mình phải tự giúp lấy mình đã\".",
        },
        {
          id: "ck101-p1-6",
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
            "Nghị quyết 24C/18.6.5 của khóa họp Đại hội đồng UNESCO lần thứ 24 (năm 1987) tôn vinh Chủ tịch Hồ Chí Minh là \"Anh hùng giải phóng dân tộc và Nhà văn hóa kiệt xuất của Việt Nam\".",
        },
      ],
      part2: [
        {
          id: "ck101-r1",
          chapter: "Chương 2",
          passage:
            "Hồ Chí Minh đã tìm thấy và xác định rõ phương hướng đấu tranh giải phóng dân tộc Việt Nam theo con đường cách mạng vô sản qua nghiên cứu “Sơ thảo lần thứ nhất những luận cương về vấn đề dân tộc và vấn đề thuộc địa” của Lênin, và nhiều tài liệu liên quan đến Quốc tế Cộng sản vào tháng 7-1920. Cùng với việc tích cực tham gia các hoạt động thực tế trong Đảng Xã hội Pháp, Người hiểu biết sâu sắc hơn về chủ nghĩa Lênin, Quốc tế Cộng sản, về cách mạng vô sản, về phong trào giải phóng dân tộc trên thế giới. Với những nhận thức cách mạng mới, Hồ Chí Minh cùng những người phái tả trong Đảng Xã hội Pháp tại Đại hội Tua (từ ngày 25 đến ngày 30-12-1920), bỏ phiếu tán thành Quốc tế Cộng sản, tham gia sáng lập Đảng Cộng sản Pháp, trở thành người cộng sản Việt Nam đầu tiên. Đây là bước ngoặt quan trọng trong cuộc đời Hồ Chí Minh, bước ngoặt chủ nghĩa yêu nước kết hợp chặt chẽ với lập trường cách mạng vô sản.",
          questions: [
            {
              id: "ck101-r1-q1",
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
                "Sự kiện đọc Luận cương Lênin (7/1920) và tham dự Đại hội Tua (12/1920) thuộc thời kỳ thứ hai: từ giữa năm 1911 đến cuối năm 1920 — thời kỳ hình thành tư tưởng cứu nước, giải phóng dân tộc theo con đường cách mạng vô sản.",
            },
            {
              id: "ck101-r1-q2",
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
                "Đoạn trích ghi rõ Người tích cực tham gia các hoạt động thực tế trong Đảng Xã hội Pháp (gia nhập đầu năm 1919) trước khi cùng phái tả tách ra sáng lập Đảng Cộng sản Pháp tháng 12/1920.",
            },
            {
              id: "ck101-r1-q3",
              level: "Vận dụng",
              question:
                "Với việc biểu quyết tán thành Quốc tế Cộng sản tại Đại hội Tua (12/1920) cho thấy:",
              options: [
                "Nguyễn Ái Quốc từ một người yêu nước trở thành một người cộng sản",
                "Nguyễn Ái Quốc quyết tâm lên án tội ác của chủ nghĩa thực dân",
                "Nguyễn Ái Quốc mới bắt đầu tìm hiểu chủ nghĩa yêu nước",
                "Tư tưởng Hồ Chí Minh về xây dựng CNXH đã hoàn thiện đầy đủ",
              ],
              correct: 0,
              explanation:
                "Sự kiện bỏ phiếu tán thành Quốc tế Cộng sản và sáng lập Đảng Cộng sản Pháp đánh dấu bước ngoặt chất: Nguyễn Ái Quốc từ một người yêu nước chân chính trở thành người cộng sản Việt Nam đầu tiên.",
            },
          ],
        },
        {
          id: "ck101-r2",
          chapter: "Chương 3",
          passage:
            "Trong tư tưởng Hồ Chí Minh, độc lập, tự do là quyền thiêng liêng, bất khả xâm phạm của tất cả các dân tộc. Trong Tuyên ngôn Độc lập năm 1945, Người khẳng định chân lý: “Tất cả các dân tộc trên thế giới đều sinh ra bình đẳng, dân tộc nào cũng có quyền sống, quyền sung sướng và quyền tự do”. Đặc biệt, theo Hồ Chí Minh, độc lập dân tộc phải gắn liền với tự do, cơm no, áo ấm và hạnh phúc của nhân dân; đồng thời phải là nền độc lập thật sự, hoàn toàn và triệt để trên mọi lĩnh vực, gắn liền với thống nhất và toàn vẹn lãnh thổ. Khi đế quốc Mỹ leo thang chiến tranh năm 1966, Người đã nêu lên chân lý bất hủ của thời đại: “Không có gì quý hơn độc lập, tự do”.",
          questions: [
            {
              id: "ck101-r2-q1",
              level: "Nhận biết",
              question:
                "Câu nói nổi tiếng “Không có gì quý hơn độc lập, tự do” được Hồ Chí Minh nêu ra trong bối cảnh năm nào?",
              options: ["Năm 1945", "Năm 1954", "Năm 1966", "Năm 1969"],
              correct: 2,
              explanation:
                "Trong Lời kêu gọi chống Mỹ, cứu nước ngày 17/7/1966, Chủ tịch Hồ Chí Minh khẳng định chân lý: \"Không có gì quý hơn độc lập, tự do\".",
            },
            {
              id: "ck101-r2-q2",
              level: "Thông hiểu",
              question:
                "Theo tư tưởng Hồ Chí Minh, một nền độc lập dân tộc thật sự phải thỏa mãn nội dung nào dưới đây?",
              options: [
                "Chỉ cần có quốc kỳ và chính phủ riêng về danh nghĩa",
                "Độc lập thật sự, hoàn toàn, triệt để và gắn liền với tự do, hạnh phúc của nhân dân",
                "Chỉ tập trung vào độc lập ngoại giao, phụ thuộc kinh tế nước ngoài",
                "Tách rời độc lập dân tộc với vấn đề thống nhất lãnh thổ",
              ],
              correct: 1,
              explanation:
                "Độc lập dân tộc trong tư tưởng Hồ Chí Minh gồm 4 nội dung cốt lõi: quyền thiêng liêng bất khả xâm phạm; gắn với tự do, ấm no, hạnh phúc của nhân dân; độc lập thật sự, hoàn toàn, triệt để; và gắn liền với thống nhất, toàn vẹn lãnh thổ.",
            },
            {
              id: "ck101-r2-q3",
              level: "Vận dụng",
              question:
                "Giá trị lý luận nổi bật khi Hồ Chí Minh trích dẫn Tuyên ngôn Độc lập Mỹ (1776) và Tuyên ngôn Nhân quyền Pháp (1791) trong Tuyên ngôn Độc lập năm 1945 là:",
              options: [
                "Sao chép nguyên mẫu nhà nước tư sản phương Tây cho Việt Nam",
                "Nâng quyền con người thành quyền bình đẳng, tự do của tất cả các dân tộc trên thế giới",
                "Phủ nhận toàn bộ các giá trị tiến bộ của văn hóa phương Tây",
                "Khẳng định Việt Nam sẽ đi theo con đường cách mạng dân chủ tư sản",
              ],
              correct: 1,
              explanation:
                "Từ quyền bình đẳng, tự do của mỗi cá nhân trong các bản tuyên ngôn tư sản, Hồ Chí Minh đã suy rộng và nâng tầm lên thành quyền thiêng liêng, bất khả xâm phạm của tất cả các dân tộc bị áp bức trên thế giới.",
            },
          ],
        },
        {
          id: "ck101-r3",
          chapter: "Chương 4",
          passage:
            "Xây dựng Nhà nước trong sạch, vững mạnh theo tư tưởng Hồ Chí Minh đòi hỏi phải kiểm soát chặt chẽ quyền lực nhà nước và kiên quyết phòng, chống tiêu cực trong bộ máy nhà nước. Hồ Chí Minh đặc biệt lên án ba căn bệnh nguy hiểm mà Người gọi là “giặc nội xâm”, “giặc ở trong lòng” — đó là tham ô, lãng phí và quan liêu. Người chỉ rõ: quan liêu là mảnh đất màu mỡ dung dưỡng cho tham ô và lãng phí phát sinh; tham ô là hành động ăn cắp của công làm của tư, còn lãng phí tuy không lấy của công đút túi nhưng nhiều khi còn gây thiệt hại lớn hơn cả tham ô. Bên cạnh xử lý nghiêm minh theo pháp luật, Hồ Chí Minh nhấn mạnh phải xây dựng Nhà nước pháp quyền nhân nghĩa, tôn trọng và bảo đảm quyền con người, lấy đức trị kết hợp với pháp trị.",
          questions: [
            {
              id: "ck101-r3-q1",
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
                "Hồ Chí Minh chỉ đích danh tham ô, lãng phí và quan liêu là ba thứ \"giặc nội xâm\", nguy hiểm không kém giặc ngoại xâm vì chúng phá hoại từ bên trong.",
            },
            {
              id: "ck101-r3-q2",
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
                "Do bệnh quan liêu — xa rời thực tế, xa rời quần chúng, thiếu kiểm tra giám sát — mà kẻ xấu có kẽ hở để tham ô và gây lãng phí tài sản công.",
            },
            {
              id: "ck101-r3-q3",
              level: "Vận dụng",
              question:
                "Đặc trưng nổi bật của “Nhà nước pháp quyền nhân nghĩa” theo tư tưởng Hồ Chí Minh là:",
              options: [
                "Chỉ dùng đạo đức để giáo dục, không cần chế tài pháp luật",
                "Pháp luật nghiêm minh nhưng mang tính nhân văn, khuyến thiện, vì con người",
                "Áp dụng hình phạt hà khắc tuyệt đối với mọi sai phạm",
                "Tách rời quyền lập pháp và hoàn toàn phủ nhận vai trò lãnh đạo của Đảng",
              ],
              correct: 1,
              explanation:
                "Nhà nước pháp quyền nhân nghĩa của Hồ Chí Minh đề cao thượng tôn pháp luật nhưng pháp luật phải có tính nhân văn, khuyến thiện, bảo vệ quyền con người và kết hợp hài hòa giữa pháp trị và đức trị.",
            },
          ],
        },
      ],
      part3: {
        chapter: "Chương 1",
        prompt:
          "Điều anh/chị tâm đắc nhất sau khi học xong học phần Tư tưởng Hồ Chí Minh là gì? Trình bày ngắn gọn ý nghĩa của nội dung đó đối với quá trình rèn luyện và phát triển bản thân hiện nay.",
        rubric: [
          {
            id: "r1",
            label:
              "Xác định rõ 1 nội dung tâm đắc nhất gắn đúng với kiến thức môn học (ví dụ: tư tưởng tự học suốt đời, nguyên tắc “nói đi đôi với làm”, chuẩn mực “cần, kiệm, liêm, chính”, hay tinh thần đại đoàn kết / độc lập tự chủ).",
            points: 0.75,
          },
          {
            id: "r2",
            label:
              "Phân tích được giá trị lý luận cốt lõi và nêu được dẫn chứng/tình huống thực tế cụ thể chứng minh tính thời sự của tư tưởng đó trong đời sống sinh viên hoặc xã hội hiện nay.",
            points: 1.0,
          },
          {
            id: "r3",
            label:
              "Liên hệ chân thực, cụ thể trách nhiệm và hành động rèn luyện của bản thân (học tập, ứng xử, nghề nghiệp), diễn đạt gọn gàng đúng giới hạn ~250 từ.",
            points: 0.75,
          },
        ],
        sampleAnswer:
          "Sau khi học xong học phần Tư tưởng Hồ Chí Minh, điều tôi tâm đắc nhất là quan điểm về nguyên tắc “nói đi đôi với làm” và tinh thần “tu dưỡng đạo đức, tự học suốt đời” của Người. Hồ Chí Minh từng khẳng định đạo đức cách mạng không tự nhiên mà có, mà phải do rèn luyện bền bỉ hằng ngày, “ngọc càng mài càng sáng, vàng càng luyện càng trong”; đồng thời lời nói phải gắn liền với việc làm thực tế thì mới tạo được niềm tin.\n\nTrong bối cảnh xã hội hiện đại đầy biến động, khi mạng xã hội dễ khiến người trẻ chạy theo hào nhoáng bề nổi hoặc rơi vào tâm lý trì hoãn, tư tưởng này mang ý nghĩa định hướng vô cùng thiết thực. Thực tế cho thấy nhiều sinh viên đặt ra mục tiêu học ngoại ngữ, nghiên cứu khoa học hay cải thiện kỹ năng chuyên môn nhưng lại dễ bỏ dở vì thiếu kỷ luật tự thân. Vận dụng bài học tâm đắc này vào bản thân, tôi rèn luyện thói quen biến mọi kế hoạch học tập thành hành động cụ thể mỗi ngày: trung thực trong thi cử, hoàn thành đúng hạn công việc nhóm, chủ động trau dồi chuyên môn gắn với thực tiễn nghề nghiệp và sống trách nhiệm với gia đình, cộng đồng. Đó chính là nền tảng bền vững để tôi trưởng thành cả về tài lẫn đức.",
      },
    },

    // =========================================================================
    // ĐỀ 4: CUỐI KỲ CHUYÊN SÂU — MÃ ĐỀ 304 (Phân biệt bẫy khái niệm hay nhầm)
    // =========================================================================
    {
      id: "ck-304",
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
        "Tập trung các cặp khái niệm dễ nhầm nhất trong đề cuối kỳ SGU (nền tảng vs chủ thể, bao trùm vs cốt lõi, giáo dục con người, văn hóa động lực).",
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
            "Độc lập dân tộc gắn liền với chủ nghĩa xã hội là tư tưởng cốt lõi, sợi chỉ đỏ xuyên suốt toàn bộ hệ thống tư tưởng Hồ Chí Minh.",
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
            "Chủ nghĩa Mác – Lênin là cơ sở thế giới quan và phương pháp luận, giữ vai trò quyết định bản chất cách mạng và khoa học của tư tưởng Hồ Chí Minh.",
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
            "Hồ Chí Minh coi tất cả các nguồn lực đều quan trọng nhưng nội lực dân tộc — đặc biệt là con người, nhân dân lao động — giữ vai trò quyết định nhất.",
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
            "Hồ Chí Minh căn dặn phê bình phải trung thực, kiên quyết, đúng người đúng việc, \"phê bình việc làm chứ không phê bình người\" và \"phải có tình đồng chí thương yêu lẫn nhau\".",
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
            "Cần phân biệt rõ bẫy thi: Chủ thể/lực lượng của đại đoàn kết là TOÀN DÂN, còn NỀN TẢNG của khối đại đoàn kết toàn dân tộc là liên minh công – nông – trí thức.",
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
            "Hồ Chí Minh khẳng định giáo dục là biện pháp quan trọng bậc nhất để xây dựng con người (\"Hiền dữ phải đâu là tính sẵn, phần nhiều do giáo dục mà nên\").",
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
                "Các giá trị truyền thống tốt đẹp của dân tộc Việt Nam (nhất là chủ nghĩa yêu nước) là nguồn gốc tạo nên nét đặc sắc và bản sắc riêng trong sự vận dụng sáng tạo của Hồ Chí Minh.",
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
                "Xuất thân trong một gia đình nhà Nho yêu nước (thân phụ Nguyễn Sinh Sắc đỗ Phó bảng), Hồ Chí Minh chịu ảnh hưởng sớm và sâu sắc nhất bởi Nho giáo — kế thừa triết lý hành động, tu thân, nhập thế, đề cao lễ giáo và hiếu học.",
            },
            {
              id: "ck304-r1-q3",
              level: "Vận dụng",
              question:
                "Nhà tư tưởng phương Đông nào dưới đây có học thuyết được Hồ Chí Minh đánh giá là “thích hợp với điều kiện nước ta” và tán đồng, ủng hộ mạnh mẽ?",
              options: ["Tôn Trung Sơn", "Găngđi", "Khổng Tử", "Phật Thích Ca"],
              correct: 0,
              explanation:
                "Hồ Chí Minh rất tâm đắc với Chủ nghĩa Tam dân (Dân tộc độc lập, Dân quyền tự do, Dân sinh hạnh phúc) của Tôn Trung Sơn, đánh giá học thuyết này có nhiều điểm thích hợp với điều kiện nước ta và phát triển sáng tạo thành tiêu ngữ Độc lập – Tự do – Hạnh phúc.",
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
                "Hồ Chí Minh nêu luận điểm nổi tiếng: \"Văn hóa không thể đứng ngoài mà phải ở trong kinh tế và chính trị\", tác động qua lại mật thiết với mọi mặt đời sống xã hội.",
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
                "Tại Hội nghị Văn hóa toàn quốc lần thứ nhất (11/1946), Hồ Chí Minh khẳng định \"Văn hóa soi đường cho quốc dân đi\", nhấn mạnh vai trò dẫn dắt tinh thần, bồi dưỡng lý tưởng và khơi dậy động lực phát triển của dân tộc.",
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
                "Cần phân biệt thật kỹ hai khái niệm hay ra đề: \"Trung với nước, hiếu với dân\" là phẩm chất BAO TRÙM, quan trọng nhất; còn \"Cần, kiệm, liêm, chính, chí công vô tư\" là nội dung CỐT LÕI của đạo đức cách mạng, gắn chặt với công việc hằng ngày.",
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
                "Ở phương Tây, Đảng Cộng sản ra đời từ chủ nghĩa Mác – Lênin + phong trào công nhân; ở Việt Nam (nước thuộc địa), Hồ Chí Minh sáng tạo chỉ ra quy luật 3 yếu tố: Chủ nghĩa Mác – Lênin + phong trào công nhân + phong trào yêu nước.",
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
                "\"Người đầy tớ\" ở đây không mang nghĩa tôi tớ, lệ thuộc mà thể hiện phẩm chất tận tụy phục vụ, lo trước thiên hạ, vui sau thiên hạ, toàn tâm toàn ý vì hạnh phúc của nhân dân.",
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
                "Đoàn kết thống nhất trong Đảng là điều kiện tiên quyết bảo đảm sức mạnh lãnh đạo và làm hạt nhân nòng cốt để tập hợp, củng cố khối đại đoàn kết toàn dân tộc.",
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
              "Khẳng định rõ chính kiến (hoàn toàn đúng đắn) và nêu ngắn gọn cơ sở lý luận theo tư tưởng Hồ Chí Minh (độc lập dân tộc là tiền đề, CNXH là điều kiện bảo đảm vững chắc cho độc lập dân tộc và hạnh phúc nhân dân).",
            points: 0.75,
          },
          {
            id: "r2",
            label:
              "Đưa ra dẫn chứng thực tế thuyết phục từ thành tựu Đổi mới của Việt Nam hiện nay (ổn định chính trị, tăng trưởng kinh tế, giảm nghèo bền vững, nâng cao vị thế đối ngoại, bảo vệ vững chắc chủ quyền quốc gia).",
            points: 1.0,
          },
          {
            id: "r3",
            label:
              "Liên hệ cụ thể trách nhiệm của sinh viên (học tập làm chủ khoa học công nghệ, giữ vững bản lĩnh chính trị, phản bác thông tin sai lệch, bảo vệ chủ quyền) trong giới hạn ~250 từ.",
            points: 0.75,
          },
        ],
        sampleAnswer:
          "Theo tôi, con đường “Độc lập dân tộc gắn liền với chủ nghĩa xã hội” mà Chủ tịch Hồ Chí Minh và Đảng ta lựa chọn vẫn hoàn toàn đúng đắn và có giá trị thời đại sâu sắc đối với Việt Nam hiện nay. Về lý luận, Hồ Chí Minh chỉ rõ độc lập dân tộc là cơ sở, tiền đề để tiến lên chủ nghĩa xã hội; ngược lại, chủ nghĩa xã hội với mục tiêu “dân giàu, nước mạnh, dân chủ, công bằng, văn minh” chính là điều kiện bảo đảm vững chắc nhất cho nền độc lập thật sự và hạnh phúc lâu dài của nhân dân.\n\nThực tiễn gần 40 năm Đổi mới đã chứng minh tính đúng đắn ấy: từ một nước nghèo nàn, bị bao vây cấm vận, Việt Nam đã giữ vững ổn định chính trị và chủ quyền lãnh thổ, trở thành nền kinh tế năng động hàng đầu ASEAN, tỷ lệ hộ nghèo giảm mạnh, đời sống vật chất và tinh thần của nhân dân không ngừng nâng cao, đồng thời thiết lập quan hệ đối tác chiến lược toàn diện với nhiều cường quốc. Là sinh viên trong thời đại hội nhập và chuyển đổi số, tôi nhận thức rõ trách nhiệm của mình là không ngừng học tập, làm chủ tri thức và công nghệ để đóng góp vào phát triển kinh tế đất nước; đồng thời giữ vững bản lĩnh chính trị, tỉnh táo trước các thông tin xấu độc trên không gian mạng và tích cực bảo vệ chủ quyền biển đảo, lợi ích quốc gia.",
      },
    },

    // =========================================================================
    // ĐỀ 5: ĐỀ KIỂM TRA GIỮA KÌ THẬT SGU (Từ ảnh giấy thi thật `img3` & `img6`)
    // =========================================================================
    {
      id: "gk-02",
      code: "TTHCM 02 (GK)",
      shortTitle: "Mã đề GK-02 (Đề Giữa kỳ thật SGU — 30 phút)",
      examHeader: "ĐỀ KIỂM TRA GIỮA KÌ",
      semester: "Kiểm tra Giữa kỳ — Phạm vi Chương 1 đến Chương 3",
      type: "midterm",
      durationMinutes: 30,
      part1PointsEach: 0.75,
      part2PointPattern: [0.5, 0.75, 1.0],
      part3Points: 2.5,
      essayWordLimit: 250,
      description:
        "Nguyên bản tờ đề Kiểm tra Giữa kì SGU (30 phút): Phần 1 gồm 4 câu (0,75đ/câu), Phần 2 gồm 2 bài đọc × 3 câu (0,5đ – 0,75đ – 1,0đ), Phần 3 tự luận 2,5đ.",
      part1: [
        {
          id: "gk02-p1-1",
          chapter: "Chương 1",
          question:
            "Theo Đại hội Đại biểu toàn quốc lần thứ XI, Tư tưởng Hồ Chí Minh là:",
          options: [
            "Kết quả của sự vận dụng sáng tạo chủ nghĩa Mác – Lênin vào điều kiện thực tế của nước ta.",
            "Kết quả của sự phát triển sáng tạo chủ nghĩa Mác – Lênin vào điều kiện thực tế của nước ta.",
            "Sự áp dụng chủ nghĩa Mác – Lênin vào điều kiện cụ thể của nước ta.",
            "Kết quả của sự vận dụng và phát triển sáng tạo chủ nghĩa Mác – Lênin vào điều kiện cụ thể của nước ta.",
          ],
          correct: 3,
          explanation:
            "Văn kiện Đại hội XI (2011) định nghĩa chính xác: Tư tưởng Hồ Chí Minh là \"kết quả của sự vận dụng và phát triển sáng tạo chủ nghĩa Mác – Lênin vào điều kiện cụ thể của nước ta\".",
        },
        {
          id: "gk02-p1-2",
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
            "Phong trào Cần Vương (1885–1896) với khẩu hiệu \"giúp vua cứu nước\" mang hệ tư tưởng phong kiến và cuối cùng thất bại do giai cấp phong kiến đã suy tàn.",
        },
        {
          id: "gk02-p1-3",
          chapter: "Chương 2",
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
            "Chính lòng yêu nước nồng nàn, sâu sắc và thương dân vô hạn là động lực mạnh mẽ nhất thôi thúc Nguyễn Tất Thành ra đi tìm đường cứu nước và cống hiến trọn đời cho độc lập dân tộc.",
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
            "Hồ Chí Minh vốn yêu chuộng hòa bình, luôn tranh thủ mọi khả năng hòa bình; chỉ \"khi kẻ thù buộc chúng ta phải sử dụng bạo lực\" thì nhân dân mới dùng bạo lực cách mạng để chống lại bạo lực phản cách mạng.",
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
                "Thời kỳ từ giữa năm 1911 đến cuối năm 1920 là giai đoạn Hồ Chí Minh tìm thấy con đường cứu nước, giải phóng dân tộc theo con đường cách mạng vô sản.",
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
                "Đoạn văn nêu rõ trước Đại hội Tua (12/1920), Người là thành viên tích cực trong Đảng Xã hội Pháp.",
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
                "Biểu quyết tán thành Quốc tế Cộng sản và sáng lập Đảng Cộng sản Pháp tại Đại hội Tua (12/1920) đánh dấu sự chuyển biến từ người yêu nước trở thành người cộng sản Việt Nam đầu tiên.",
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
                "Nguồn gốc lí luận nào quyết định những nét đặc sắc và sáng tạo của Tư tưởng Hồ Chí Minh về cách mạng Việt Nam?",
              options: [
                "Chủ nghĩa Mác – Lênin",
                "Tinh hoa văn hóa của Ấn Độ",
                "Tinh hoa văn hóa của Trung Quốc",
                "Các giá trị truyền thống tốt đẹp của dân tộc",
              ],
              correct: 3,
              explanation:
                "Các giá trị truyền thống tốt đẹp của dân tộc (tiêu biểu là chủ nghĩa yêu nước) quyết định nét đặc sắc và bản sắc sáng tạo Việt Nam của tư tưởng Hồ Chí Minh.",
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
                "Hồ Chí Minh sinh trưởng trong gia đình nhà Nho yêu nước nên tiếp xúc và chịu ảnh hưởng sớm, sâu sắc nhất bởi những giá trị tích cực của tư tưởng Nho giáo.",
            },
            {
              id: "gk02-r2-q3",
              level: "Vận dụng",
              question:
                "Nhà tư tưởng nào được Hồ Chí Minh tán đồng và ủng hộ nhất?",
              options: ["Tôn Trung Sơn", "Găngđi", "Khổng Tử", "Phật Thích Ca"],
              correct: 0,
              explanation:
                "Hồ Chí Minh tán đồng và đánh giá cao chủ nghĩa Tam dân (Dân tộc, Dân quyền, Dân sinh) của Tôn Trung Sơn vì thấy nhiều điểm thích hợp với điều kiện thực tiễn nước ta.",
            },
          ],
        },
      ],
      part3: {
        chapter: "Chương 6",
        prompt:
          "Anh/Chị hãy trình bày ngắn gọn hạn chế lớn nhất của nguồn nhân lực của nước ta hiện nay. Liên hệ thực tiễn bản thân.",
        rubric: [
          {
            id: "r1",
            label:
              "Xác định rõ 1–2 hạn chế lớn nhất của nguồn nhân lực Việt Nam hiện nay (chất lượng đào tạo chuyên sâu còn thấp, thiếu kỹ năng mềm/ngoại ngữ hoặc tác phong công nghiệp, kỷ luật lao động chưa cao) kèm phân tích ngắn gọn.",
            points: 1.0,
          },
          {
            id: "r2",
            label:
              "Chỉ ra nguyên nhân và hậu quả thực tế đối với năng suất lao động, năng lực cạnh tranh quốc gia trong thời kỳ CNH – HĐH.",
            points: 0.75,
          },
          {
            id: "r3",
            label:
              "Liên hệ thực tiễn bản thân chân thực, có kế hoạch rèn luyện cụ thể (học chuyên môn, ngoại ngữ, kỷ luật, đạo đức nghề nghiệp), gọn gàng trong khoảng 250 từ.",
            points: 0.75,
          },
        ],
        sampleAnswer:
          "Theo tôi, hạn chế lớn nhất của nguồn nhân lực Việt Nam hiện nay là sự thiếu hụt lao động chất lượng cao gắn với yếu kém về kỹ năng thực hành, ngoại ngữ và tác phong công nghiệp. Dù lực lượng lao động nước ta dồi dào và trẻ, nhưng tỷ lệ lao động qua đào tạo có trình độ chuyên môn sâu còn thấp; nhiều sinh viên mới ra trường nắm lý thuyết nhưng lúng túng khi giải quyết công việc thực tế, thiếu kỷ luật thời gian và hạn chế khả năng làm việc trong môi trường quốc tế. Điều này trực tiếp làm giảm năng suất lao động và khiến nguồn nhân lực nước ta gặp thách thức lớn trước làn sóng tự động hóa và hội nhập toàn cầu.\n\nNhìn vào thực tiễn bản thân, tôi nhận thấy mình đôi khi còn thụ động trong việc tự học ngoài giáo trình và kỹ năng giao tiếp tiếng Anh chuyên ngành chưa thật sự lưu loát. Vận dụng tư tưởng Hồ Chí Minh về giáo dục “học đi đôi với hành” và tinh thần tự học suốt đời, tôi đang chủ động khắc phục bằng cách lập kế hoạch rèn luyện tiếng Anh mỗi ngày, tích cực tham gia làm dự án thực tế để nâng cao kỹ năng nhóm, đồng thời rèn tính đúng giờ, trung thực và trách nhiệm trong từng nhiệm vụ nhỏ nhất.",
      },
    },
  ],

  // Bài đọc bổ sung cho chế độ "Trộn đề ngẫu nhiên (Chuẩn Cuối kỳ SGU)"
  extraReadingPassages: [
    {
      id: "extra-r-1858",
      chapter: "Chương 2",
      passage:
        "Từ năm 1858 đến cuối thế kỉ XIX, các phong trào đấu tranh yêu nước chống Pháp xâm lược liên tục nổ ra. Ở miền Nam, có các cuộc khởi nghĩa của Trương Định, Nguyễn Trung Trực. Ở miền Trung, có các cuộc khởi nghĩa của Trần Tấn, Đặng Thái Mai, của Phan Đình Phùng. Ở miền Bắc, có các cuộc khởi nghĩa của Nguyễn Thiện Thuật, Phạm Bành và Đinh Công Tráng, Nguyễn Quang Bích, Hoàng Hoa Thám, v.v… Các cuộc khởi nghĩa, trong đó có những cuộc dưới ngọn cờ “Cần Vương” tức giúp vua cứu nước, tuy đều rất anh dũng, nhưng cuối cùng đều thất bại. Điều đó chứng tỏ nhân dân ta rất yêu nước, song giai cấp phong kiến và hệ tư tưởng của nó đã suy tàn, bất lực trước nhiệm vụ bảo vệ độc lập dân tộc.",
      questions: [
        {
          id: "extra-r-1858-q1",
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
            "Trương Định được nhân dân suy tôn là \"Bình Tây Đại Nguyên Soái\", đã chống lại lệnh bãi binh của triều đình nhà Nguyễn sau Hiệp ước Nhâm Tuất (1862) để ở lại cùng nhân dân Nam Kỳ kháng chiến chống Pháp.",
        },
        {
          id: "extra-r-1858-q2",
          level: "Thông hiểu",
          question:
            "Nhà Nguyễn đã có thái độ như thế nào trước cuộc xâm lược của thực dân Pháp?",
          options: [
            "Chia rẽ, không quyết tâm chống giặc đến cùng",
            "Lãnh đạo nhân dân chống Pháp triệt để đến cùng",
            "Liên kết chặt chẽ với các nước phương Tây để đánh Pháp",
            "Tích cực cải cách duy tân theo hướng tư bản chủ nghĩa",
          ],
          correct: 0,
          explanation:
            "Triều đình nhà Nguyễn nội bộ chia rẽ giữa phái chủ chiến và chủ hòa, ngày càng nhu nhược, thỏa hiệp, từng bước ký các hiệp ước đầu hàng và không quyết tâm cùng nhân dân chống giặc đến cùng.",
        },
        {
          id: "extra-r-1858-q3",
          level: "Vận dụng",
          question:
            "Sự thất bại của các phong trào yêu nước cuối thế kỷ XIX – đầu thế kỷ XX đặt ra yêu cầu bức thiết nào để cách mạng giải phóng dân tộc Việt Nam thắng lợi?",
          options: [
            "Cần tìm một con đường cách mạng mới phù hợp với xu thế thời đại",
            "Chỉ cần nhân dân có lòng yêu nước tự phát là đủ",
            "Quay lại khôi phục chế độ quân chủ phong kiến",
            "Chờ đợi sự giúp đỡ của các nước đế quốc bên ngoài",
          ],
          correct: 0,
          explanation:
            "Khủng hoảng về đường lối cứu nước cho thấy các khuynh hướng phong kiến và dân chủ tư sản đều bế tắc; cách mạng Việt Nam tất yếu cần một con đường cách mạng mới (con đường cách mạng vô sản mà Hồ Chí Minh đã tìm ra).",
        },
      ],
    },
  ],
};
