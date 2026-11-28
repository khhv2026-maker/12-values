// SAMPLE DATA – REPLACE WITH PROJECT CONTENT
// Bộ tình huống thực hành mẫu cho dự án nghiên cứu Khoa học Hành vi & Giá trị sống.
// Triết lý cốt lõi: Không có đáp án đúng duy nhất; mỗi lựa chọn phản ánh những góc nhìn và giá trị sống khác nhau.

import { Situation } from '../types';

export const SITUATIONS_DATA: Situation[] = [
  {
    id: 'sit-01',
    title: 'Bí mật bị vô tình tiết lộ',
    category: 'Tình bạn',
    difficulty: 'Cơ bản',
    context: 'Trong giờ ra chơi tại lớp học THPT',
    story: 'Một người bạn thân của bạn trong lúc cao hứng trò chuyện với nhóm bạn khác đã vô tình làm lộ một chuyện rất riêng tư mà bạn từng tin tưởng gửi gắm. Khi bạn bước vào lớp, cả nhóm đang bàn tán xôn xao. Người bạn thân kia trông rất bối rối, hối hận và có ý lảng tránh ánh mắt của bạn.',
    coreQuestion: 'Nếu là bạn trong khoảnh khắc đó, bạn sẽ làm gì?',
    suggestedOptions: [
      {
        id: 'opt-a',
        text: 'Chờ đến hết buổi học, rủ bạn thân ra một góc yên tĩnh để nói rõ cảm giác tổn thương của mình và nghe bạn giải thích.',
        perspectiveAngle: 'Tập trung vào giải quyết mâu thuẫn bằng đối thoại hòa bình, tôn trọng cảm xúc cả hai và bảo vệ tình bạn.'
      },
      {
        id: 'opt-b',
        text: 'Trước mắt bước vào lớp đính chính ngắn gọn, nhẹ nhàng với các bạn để dập tắt tin đồn sai lệch, rồi sau đó mới nói chuyện riêng với bạn thân.',
        perspectiveAngle: 'Ưu tiên trách nhiệm bảo vệ danh dự bản thân và ngăn ngừa hiểu lầm lan rộng ngay từ đầu.'
      },
      {
        id: 'opt-c',
        text: 'Tạm thời giữ khoảng cách vài ngày để bản thân bình tâm lại, tránh nói ra những lời cay đắng trong lúc đang tức giận.',
        perspectiveAngle: 'Chú trọng vào sự tự chủ cảm xúc, ngăn chặn xung đột bùng phát và cho đối phương thời gian nhận thức lỗi.'
      }
    ],
    allowCustomSolution: true,
    possibleValues: ['yeu-thuong', 'ton-trong', 'hoa-binh', 'khoan-dung', 'trach-nhiem']
  },
  {
    id: 'sit-02',
    title: 'Phát hiện bạn thân gian lận trong kỳ thi chung',
    category: 'Trường học',
    difficulty: 'Nâng cao',
    context: 'Kỳ thi học kỳ tính điểm xét học bổng',
    story: 'Trong giờ thi học kỳ môn Toán, bạn vô tình thấy người bạn thân ngồi bàn bên cạnh đang lén xem tài liệu dưới ngăn bàn. Bạn ấy đang rất cần điểm cao để giữ học bổng hỗ trợ gia đình khó khăn. Giám thị đang đi về phía cuối phòng thi và chưa phát hiện ra.',
    coreQuestion: 'Bạn sẽ xử lý tình huống khó xử này như thế nào?',
    suggestedOptions: [
      {
        id: 'opt-a',
        text: 'Khẽ ho hoặc gõ nhẹ lên bàn để ra dấu hiệu cảnh báo cho bạn cất tài liệu ngay trước khi giám thị đến gần, rồi sau giờ thi gặp bạn phân tích nguy cơ.',
        perspectiveAngle: 'Vừa muốn bảo vệ bạn khỏi kỷ luật tức thì (yêu thương, đồng cảm) vừa muốn cảnh tỉnh bạn về sự liêm chính sau đó.'
      },
      {
        id: 'opt-b',
        text: 'Tập trung hoàn thành bài thi của mình, kiên quyết sau giờ thi sẽ nói chuyện nghiêm túc và khuyên bạn nên tự giác báo cáo hoặc không bao giờ tái phạm.',
        perspectiveAngle: 'Tôn trọng quy chế phòng thi, giữ vững sự trung thực cho bản thân và chọn can thiệp đúng lúc.'
      },
      {
        id: 'opt-c',
        text: 'Nói chuyện thẳng thắn với bạn sau kỳ thi, đề nghị từ nay sẽ cùng bạn lập nhóm học tập để bạn tự tin thi bằng chính thực lực.',
        perspectiveAngle: 'Tìm kiếm giải pháp căn cơ, biến sự cố thành cơ hội hợp tác và cùng nhau tiến bộ.'
      }
    ],
    allowCustomSolution: true,
    possibleValues: ['trung-thuc', 'trach-nhiem', 'yeu-thuong', 'hop-tac', 'khoan-dung']
  },
  {
    id: 'sit-03',
    title: 'Lời phán xét ác ý trên mạng xã hội',
    category: 'Mạng xã hội',
    difficulty: 'Cơ bản',
    context: 'Nhóm mạng xã hội của trường học',
    story: 'Một bạn học sinh mới chuyển đến lớp bạn có ngoại hình và giọng nói hơi đặc biệt. Trên nhóm mạng xã hội kín của khối, một bài đăng ẩn danh xuất hiện với những lời lẽ giễu cợt, chế giễu bạn ấy và nhận được hàng chục lượt thích cùng bình luận hùa theo của các bạn học khác.',
    coreQuestion: 'Nếu là bạn khi nhìn thấy bài đăng đó, bạn sẽ phản ứng như thế nào?',
    suggestedOptions: [
      {
        id: 'opt-a',
        text: 'Để lại bình luận công khai lịch sự nhưng kiên quyết: "Mỗi người có nét riêng, chúng ta không nên lấy sự khác biệt của bạn mới ra làm trò đùa."',
        perspectiveAngle: 'Dũng cảm lên tiếng bảo vệ công lý, tôn trọng phẩm giá con người và định hướng văn hóa mạng lành mạnh.'
      },
      {
        id: 'opt-b',
        text: 'Báo cáo bài viết cho quản trị viên nhóm hoặc giáo viên chủ nhiệm để kịp thời gỡ bỏ nội dung độc hại.',
        perspectiveAngle: 'Sử dụng quy trình có tổ chức, hành động kín đáo và có trách nhiệm để bảo vệ nạn nhân.'
      },
      {
        id: 'opt-c',
        text: 'Chủ động nhắn tin riêng trò chuyện, rủ bạn mới cùng tham gia nhóm hoạt động của mình để bạn không cảm thấy cô đơn.',
        perspectiveAngle: 'Tập trung vào sự thấu cảm, xoa dịu tổn thương tâm lý của bạn mới bằng hành động kết nối thiết thực.'
      }
    ],
    allowCustomSolution: true,
    possibleValues: ['ton-trong', 'yeu-thuong', 'doan-ket', 'trach-nhiem', 'hoa-binh']
  },
  {
    id: 'sit-04',
    title: 'Gánh nặng của bài tập nhóm',
    category: 'Trường học',
    difficulty: 'Nâng cao',
    context: 'Dự án nghiên cứu liên môn sắp đến hạn nộp',
    story: 'Nhóm bạn gồm 4 người nhưng có 2 bạn thường xuyên lấy lý do bận việc riêng để không tham gia làm bài, phó mặc toàn bộ cho bạn và một bạn nữa. Hạn nộp chỉ còn 2 ngày nữa. Bạn kia tức giận và muốn gạch tên 2 bạn kia khỏi danh sách nộp bài để họ nhận điểm 0.',
    coreQuestion: 'Bạn sẽ lựa chọn cách ứng xử nào trong tình thế này?',
    suggestedOptions: [
      {
        id: 'opt-a',
        text: 'Đồng ý với bạn cùng làm, báo cáo trung thực với giáo viên về mức độ đóng góp của từng thành viên kèm biên bản làm việc nhóm rõ ràng.',
        perspectiveAngle: 'Đề cao sự công bằng, tính trách nhiệm và trung thực trong đánh giá thành quả lao động.'
      },
      {
        id: 'opt-b',
        text: 'Gọi họp khẩn cấp cả 4 người, phân chia cụ thể những phần việc gấp còn lại (như in ấn, làm slide, thuyết trình) để 2 bạn kia có cơ hội chuộc lỗi.',
        perspectiveAngle: 'Coi trọng tinh thần hợp tác, cứu vãn kết quả chung và tạo cơ hội sửa sai cho đồng đội.'
      },
      {
        id: 'opt-c',
        text: 'Tập trung hoàn thiện sản phẩm thật tốt để nộp đúng hạn, sau đó ngồi lại nói chuyện thẳng thắn với 2 bạn về bài học trách nhiệm.',
        perspectiveAngle: 'Ưu tiên kết quả tập thể lên trên tranh chấp tức thời, xử lý vấn đề nhân cách sau khi cơn khủng hoảng qua đi.'
      }
    ],
    allowCustomSolution: true,
    possibleValues: ['trach-nhiem', 'hop-tac', 'trung-thuc', 'khoan-dung', 'doan-ket']
  },
  {
    id: 'sit-05',
    title: 'Kỳ vọng của cha mẹ và ước mơ cá nhân',
    category: 'Gia đình',
    difficulty: 'Chuyên sâu',
    context: 'Giai đoạn chọn ngành nghề tương lai trước kỳ thi đại học',
    story: 'Cha mẹ mong muốn bạn thi vào ngành Y hoặc Kinh tế để có công việc ổn định và tiếp nối truyền thống gia đình. Tuy nhiên, bạn lại có niềm đam mê sâu sắc với Thiết kế đồ họa và Công nghệ truyền thông. Trong bữa cơm, cha mẹ nhắc lại kỳ vọng với sự tự hào, khiến bạn cảm thấy vô cùng áp lực và có lỗi nếu từ chối.',
    coreQuestion: 'Bạn sẽ giải quyết sự giằng xé này như thế nào?',
    suggestedOptions: [
      {
        id: 'opt-a',
        text: 'Chuẩn bị một bản kế hoạch học tập nghề nghiệp rõ ràng, các cơ hội việc làm thực tế và mời cha mẹ một buổi trò chuyện chân thành, lắng nghe và chia sẻ.',
        perspectiveAngle: 'Kết hợp giữa trách nhiệm với tương lai cá nhân và sự tôn trọng, thấu hiểu tấm lòng cha mẹ bằng sự chuẩn bị chu đáo.'
      },
      {
        id: 'opt-b',
        text: 'Tạm thời đồng ý với định hướng của gia đình để cha mẹ an tâm, sau đó tranh thủ thời gian rảnh để tự học và phát triển song song đam mê.',
        perspectiveAngle: 'Chọn con đường hòa hoãn, giảm thiểu xung đột gia đình tức thời và chứng minh năng lực qua thời gian.'
      },
      {
        id: 'opt-c',
        text: 'Nhờ một người lớn có uy tín trong dòng họ hoặc thầy cô hiểu rõ năng lực của mình làm cầu nối chia sẻ giúp với cha mẹ.',
        perspectiveAngle: 'Tìm kiếm góc nhìn khách quan từ người có kinh nghiệm để tạo niềm tin cho gia đình.'
      }
    ],
    allowCustomSolution: true,
    possibleValues: ['tu-do', 'ton-trong', 'trach-nhiem', 'yeu-thuong', 'hoa-binh']
  },
  {
    id: 'sit-06',
    title: 'Nhặt được tài sản lớn trong sân trường',
    category: 'Trường học',
    difficulty: 'Cơ bản',
    context: 'Sau giờ chào cờ đầu tuần',
    story: 'Bạn nhặt được một chiếc ví rơi dưới gốc cây bàng, bên trong có số tiền mặt khá lớn cùng một số giấy tờ tùy thân quan trọng và thẻ ngân hàng. Xung quanh lúc đó không có ai. Người bạn đi cùng bạn thì thầm: "Số tiền này đủ để chúng ta mua chiếc tai nghe xịn đấy, còn giấy tờ thì để lại đây thôi".',
    coreQuestion: 'Lựa chọn hành động của bạn sẽ là gì?',
    suggestedOptions: [
      {
        id: 'opt-a',
        text: 'Lập tức mang toàn bộ ví đến phòng Đoàn Đội hoặc ban giám hiệu nhờ phát loa thông báo trả lại người đánh mất.',
        perspectiveAngle: 'Hành động ngay thẳng, trung thực tuyệt đối và tôn trọng tài sản của người khác.'
      },
      {
        id: 'opt-b',
        text: 'Tìm xem trong ví có số điện thoại hay thông tin lớp học của chủ nhân để trực tiếp liên hệ trao trả tận tay.',
        perspectiveAngle: 'Chủ động, nhanh chóng và tinh tế nhằm giảm bớt sự lo âu của người đánh mất đồ.'
      },
      {
        id: 'opt-c',
        text: 'Kiên quyết từ chối lời rủ rê của bạn đi cùng, đồng thời giải thích cho bạn ấy hiểu hậu quả và cảm giác lo lắng của người làm mất.',
        perspectiveAngle: 'Không chỉ giữ mình trung thực mà còn có trách nhiệm nhắc nhở, hướng bạn bè đến điều thiện.'
      }
    ],
    allowCustomSolution: true,
    possibleValues: ['trung-thuc', 'trach-nhiem', 'ton-trong', 'yeu-thuong']
  },
  {
    id: 'sit-07',
    title: 'Hiểu lầm giữa hai người bạn thân',
    category: 'Tình bạn',
    difficulty: 'Nâng cao',
    context: 'Hai người bạn thân nhất trong nhóm bạn chơi chung',
    story: 'Linh và Trang là hai người bạn thân của bạn, bỗng nhiên không nói chuyện với nhau. Linh nghĩ Trang đã nói xấu mình sau lưng với lớp khác, trong khi Trang lại nghĩ Linh cố tình xa lánh mình vì Trang không có điều kiện đi chơi chung đợt này. Cả hai đều tìm đến bạn để than thở và yêu cầu bạn "phải chọn phe".',
    coreQuestion: 'Đứng ở vị trí cầu nối, bạn sẽ làm gì?',
    suggestedOptions: [
      {
        id: 'opt-a',
        text: 'Từ chối đứng về bất kỳ phe nào, giải thích cho từng người hiểu đây chỉ là sự hiểu lầm và khuyến khích cả hai cùng ngồi lại đối thoại trực tiếp.',
        perspectiveAngle: 'Giữ vai trò hòa giải trung lập, thúc đẩy sự hòa bình và sự thấu cảm giữa bạn bè.'
      },
      {
        id: 'opt-b',
        text: 'Lắng nghe trọn vẹn nỗi niềm của từng bạn mà không phán xét, giúp mỗi người tự nhìn lại góc nhìn của đối phương trước khi quyết định.',
        perspectiveAngle: 'Tập trung vào sự lắng nghe thấu cảm, tôn trọng cảm xúc riêng tư của từng cá nhân.'
      },
      {
        id: 'opt-c',
        text: 'Tổ chức một buổi gặp mặt tự nhiên như cùng nhau làm bài tập chung để tạo cơ hội phá vỡ tảng băng im lặng.',
        perspectiveAngle: 'Dùng hành động kết nối tế nhị để gắn kết lại tình đoàn kết trong nhóm.'
      }
    ],
    allowCustomSolution: true,
    possibleValues: ['hoa-binh', 'doan-ket', 'yeu-thuong', 'ton-trong', 'khiem-ton']
  },
  {
    id: 'sit-08',
    title: 'Áp lực tiêu dùng và lối sống giản dị',
    category: 'Cộng đồng',
    difficulty: 'Cơ bản',
    context: 'Buổi họp mặt kỷ niệm cuối cấp',
    story: 'Cả nhóm bạn trong lớp lên kế hoạch tổ chức một chuyến dã ngoại tại khu nghỉ dưỡng cao cấp với chi phí khá tốn kém so với khả năng chi trả của một vài bạn trong lớp, bao gồm cả bạn. Nếu không tham gia, bạn sợ mình sẽ trở nên lạc lõng và bị xem là "kém nhiệt tình".',
    coreQuestion: 'Bạn sẽ giải quyết tình huống này như thế nào?',
    suggestedOptions: [
      {
        id: 'opt-a',
        text: 'Thẳng thắn đề xuất trong buổi họp lớp về việc chọn một địa điểm cắm trại công viên giản dị hơn để tất cả mọi người đều có thể tham gia đông đủ.',
        perspectiveAngle: 'Đề cao giá trị đoàn kết, lối sống giản dị và sự quan tâm đến những bạn có hoàn cảnh khó khăn.'
      },
      {
        id: 'opt-b',
        text: 'Chân thành giải thích hoàn cảnh cá nhân với ban cán sự lớp mà không ngại ngùng, và đề xuất giúp sức chuẩn bị khâu hậu cần trước chuyến đi.',
        perspectiveAngle: 'Tôn trọng sự thật, tự tin với hoàn cảnh bản thân và thể hiện sự nhiệt tình qua những cách thức phù hợp.'
      },
      {
        id: 'opt-c',
        text: 'Đề xuất thành lập quỹ tương trợ của lớp để hỗ trợ một phần kinh phí cho những bạn gặp khó khăn nếu vẫn muốn đi địa điểm đó.',
        perspectiveAngle: 'Tìm giải pháp sẻ chia yêu thương và tương trợ để không ai bị bỏ lại phía sau.'
      }
    ],
    allowCustomSolution: true,
    possibleValues: ['gian-di', 'doan-ket', 'yeu-thuong', 'trung-thuc', 'ton-trong']
  },
  {
    id: 'sit-09',
    title: 'Đối diện với lời phê bình khắt khe',
    category: 'Trường học',
    difficulty: 'Nâng cao',
    context: 'Buổi bảo vệ đề tài khoa học trước hội đồng',
    story: 'Bạn vừa hoàn thành phần thuyết trình đề tài tâm huyết sau nhiều tháng nỗ lực. Một giám khảo đưa ra những câu hỏi chất vấn gay gắt và nhận xét có phần khá nặng nề về phương pháp khảo sát của bạn trước sự chứng kiến của toàn thể khán phòng. Bạn cảm thấy mặt mình nóng bừng và rất tủi thân.',
    coreQuestion: 'Phản xạ ứng xử của bạn lúc này sẽ là gì?',
    suggestedOptions: [
      {
        id: 'opt-a',
        text: 'Hít thở sâu, giữ thái độ lễ phép, cảm ơn thầy cô đã chỉ ra thiếu sót và xin phép giải thích ngắn gọn về lý do chọn phương pháp đó.',
        perspectiveAngle: 'Thể hiện sự khiêm tốn, bình tĩnh kiểm soát cảm xúc và tinh thần cầu thị học hỏi khoa học.'
      },
      {
        id: 'opt-b',
        text: 'Lắng nghe ghi chép cẩn thận các điểm góp ý, xin phép sau buổi hội thảo sẽ gặp riêng thầy cô để được hướng dẫn thêm cách hoàn thiện.',
        perspectiveAngle: 'Tôn trọng chuyên môn của giám khảo và chủ động biến thử thách thành cơ hội nâng cao năng lực.'
      },
      {
        id: 'opt-c',
        text: 'Tự nhắc nhở bản thân rằng lời phê bình nhằm vào phương pháp nghiên cứu chứ không phải phủ nhận giá trị con người mình.',
        perspectiveAngle: 'Bảo vệ sự tự tin và bình an nội tâm, phân biệt rõ ranh giới giữa công việc và bản ngã.'
      }
    ],
    allowCustomSolution: true,
    possibleValues: ['khiem-ton', 'hoa-binh', 'ton-trong', 'trach-nhiem', 'hanh-phuc']
  },
  {
    id: 'sit-10',
    title: 'Sự cám dỗ của lượt xem và sự nổi tiếng ảo',
    category: 'Mạng xã hội',
    difficulty: 'Chuyên sâu',
    context: 'Sáng tạo nội dung trên mạng xã hội TikTok / Facebook',
    story: 'Kênh mạng xã hội của nhóm bạn đang có cơ hội được tài trợ nếu đạt được 100.000 lượt xem trong tuần này. Một bạn đề xuất làm một video "troll" (chơi khăm) giả vờ ngất xỉu nơi công cộng hoặc trêu ghẹo người qua đường để gây sốc và thu hút tương tác lan truyền cực nhanh.',
    coreQuestion: 'Quan điểm và cách xử lý của bạn trước đề xuất này là gì?',
    suggestedOptions: [
      {
        id: 'opt-a',
        text: 'Kiên quyết phản đối việc tạo nội dung giật gân làm phiền người khác, đề xuất tập trung vào những ý tưởng sáng tạo tích cực, truyền cảm hứng có giá trị thật.',
        perspectiveAngle: 'Giữ vững trách nhiệm xã hội, tôn trọng không gian công cộng và đạo đức nghề nghiệp.'
      },
      {
        id: 'opt-b',
        text: 'Phân tích cho cả nhóm thấy rủi ro về mặt pháp lý và danh dự lâu dài nếu trò đùa gây hậu quả xấu cho sức khỏe người đi đường.',
        perspectiveAngle: 'Sử dụng lý lẽ sắc bén, phân tích hệ quả khách quan để thuyết phục tập thể.'
      },
      {
        id: 'opt-c',
        text: 'Đề xuất một kịch bản tình huống nhân văn hoặc thí nghiệm xã hội tích cực vẫn có tính tò mò nhưng mang lại thông điệp ấm áp cho người xem.',
        perspectiveAngle: 'Chuyển hóa năng lượng sáng tạo, dung hòa giữa mục tiêu tương tác và giá trị nhân văn.'
      }
    ],
    allowCustomSolution: true,
    possibleValues: ['trach-nhiem', 'ton-trong', 'trung-thuc', 'hop-tac', 'gian-di']
  },
  {
    id: 'sit-11',
    title: 'Người bạn luôn bị bỏ quên trong nhóm',
    category: 'Tình bạn',
    difficulty: 'Cơ bản',
    context: 'Hoạt động ngoại khóa và những cuộc gặp gỡ nhóm',
    story: 'Trong nhóm bạn thân gồm 5 người, có một bạn tính tình rụt rè, ít nói và thường xuyên bị mọi người vô tình quên gọi đi ăn, không tag tên vào bài đăng chung hoặc không lắng nghe khi bạn ấy cố gắng lên tiếng. Bạn nhận thấy bạn ấy ngày càng khép kín, ánh mắt buồn bã và có xu hướng tự tách biệt khỏi nhóm.',
    coreQuestion: 'Nếu là bạn, bạn sẽ ứng xử thế nào để nhóm thực sự là nơi ấm áp cho mọi thành viên?',
    suggestedOptions: [
      {
        id: 'opt-a',
        text: 'Chủ động trở thành người đồng hành: ngồi cạnh bạn, hỏi ý kiến bạn trước mỗi quyết định chung và chủ động tạo không gian để bạn lên tiếng.',
        perspectiveAngle: 'Thể hiện tình yêu thương, sự tinh tế và thấu cảm sâu sắc đối với người yếu thế trong tập thể.'
      },
      {
        id: 'opt-b',
        text: 'Thẳng thắn trao đổi riêng với các thành viên còn lại trong nhóm về sự vô tâm này, nhắc nhở mọi người cùng chú ý quan tâm bạn nhiều hơn.',
        perspectiveAngle: 'Đề cao tinh thần trách nhiệm tập thể, sự đoàn kết chân chính và xây dựng văn hóa tôn trọng lẫn nhau.'
      },
      {
        id: 'opt-c',
        text: 'Rủ bạn tham gia những buổi trò chuyện riêng chỉ có hai người để giúp bạn xây dựng lại sự tự tin trước khi hòa nhập sâu với cả nhóm.',
        perspectiveAngle: 'Tiếp cận từng bước kiên nhẫn, tôn trọng ranh giới tâm lý an toàn của bạn.'
      }
    ],
    allowCustomSolution: true,
    possibleValues: ['yeu-thuong', 'ton-trong', 'doan-ket', 'khoan-dung', 'trach-nhiem']
  },
  {
    id: 'sit-12',
    title: 'Được giao việc nhưng mọi người đều đùn đẩy trách nhiệm',
    category: 'Trường học',
    difficulty: 'Nâng cao',
    context: 'Phân công nhiệm vụ chuẩn bị sự kiện kỷ niệm của trường',
    story: 'Lớp bạn được giao nhiệm vụ dựng gian hàng và chuẩn bị tiết mục văn nghệ lớn. Tuy nhiên, khi ban cán sự phân công, hầu hết các thành viên đều viện lý do bận học thêm, ốm hoặc có việc gia đình để từ chối các phần việc vất vả, đùn đẩy trách nhiệm cho một vài người nhiệt tình.',
    coreQuestion: 'Trước sự chần chừ và đùn đẩy của tập thể, bạn sẽ lựa chọn hành động ra sao?',
    suggestedOptions: [
      {
        id: 'opt-a',
        text: 'Đứng ra đề xuất chia nhỏ nhiệm vụ thành các phần việc vừa sức, gắn rõ thời hạn và khuyến khích mọi người tự chọn phần việc phù hợp với sở trường.',
        perspectiveAngle: 'Phát huy năng lực hợp tác, tổ chức khoa học và tạo điều kiện công bằng cho từng cá nhân đóng góp.'
      },
      {
        id: 'opt-b',
        text: 'Chủ động xung phong nhận phần việc khó nhất để làm gương truyền cảm hứng, sau đó kêu gọi sự hỗ trợ từ những người bạn thân thiết.',
        perspectiveAngle: 'Thể hiện tinh thần trách nhiệm tiên phong, lòng nhiệt huyết và sự dấn thân vì mục tiêu chung.'
      },
      {
        id: 'opt-c',
        text: 'Đề nghị họp lớp ngắn để cùng lắng nghe khó khăn thực sự của các bạn, thống nhất lại quy ước tập thể và chế tài công bằng.',
        perspectiveAngle: 'Tôn trọng tiếng nói chung, giữ vững tính kỷ luật và sự trung thực trong môi trường học đường.'
      }
    ],
    allowCustomSolution: true,
    possibleValues: ['trach-nhiem', 'hop-tac', 'doan-ket', 'ton-trong', 'trung-thuc']
  },
  {
    id: 'sit-13',
    title: 'Bạn thân không muốn chia sẻ chuyện riêng với mình',
    category: 'Tình bạn',
    difficulty: 'Cơ bản',
    context: 'Khoảng lặng trong mối quan hệ bạn thân lâu năm',
    story: 'Bạn thân của bạn dạo này có nhiều biểu hiện buồn bã, mệt mỏi và thường xuyên mất tập trung. Khi bạn gặng hỏi xem có chuyện gì xảy ra, bạn ấy ngập ngừng rồi nói: "Mình không sao, mình chưa muốn nói bây giờ". Bạn cảm thấy hơi hụt hẫng, lo lắng và tự hỏi liệu mình có làm gì sai khiến bạn mất lòng tin.',
    coreQuestion: 'Bạn sẽ thể hiện sự quan tâm của mình như thế nào trong tình huống này?',
    suggestedOptions: [
      {
        id: 'opt-a',
        text: 'Tôn trọng không gian riêng của bạn, nhắn cho bạn một tin nhắn ấm áp khẳng định mình luôn ở đây khi bạn sẵn sàng mở lòng.',
        perspectiveAngle: 'Tôn trọng tự do cá nhân, thấu hiểu ranh giới cảm xúc và kiên nhẫn yêu thương không áp đặt.'
      },
      {
        id: 'opt-b',
        text: 'Âm thầm quan tâm bằng những hành động cụ thể mỗi ngày như rủ bạn đi dạo, mua đồ ăn nhẹ hoặc hỗ trợ bạn việc học mà không hỏi thêm chuyện riêng.',
        perspectiveAngle: 'Thể hiện tình yêu thương giản dị, tế nhị và nâng đỡ tinh thần bằng hành động thiết thực.'
      },
      {
        id: 'opt-c',
        text: 'Thành thật chia sẻ cảm giác lo lắng của mình để bạn hiểu rằng bạn không đơn độc đối diện với khó khăn.',
        perspectiveAngle: 'Giao tiếp chân thành, trung thực với cảm xúc bản thân để duy trì sự gắn kết bền chặt.'
      }
    ],
    allowCustomSolution: true,
    possibleValues: ['ton-trong', 'yeu-thuong', 'tu-do', 'khoan-dung', 'hoa-binh']
  },
  {
    id: 'sit-14',
    title: 'Một bài đăng của mình bị hiểu sai trên mạng xã hội',
    category: 'Mạng xã hội',
    difficulty: 'Nâng cao',
    context: 'Không gian mạng xã hội cá nhân và các tương tác công cộng',
    story: 'Bạn chia sẻ một dòng trạng thái ngắn chiêm nghiệm về một câu chuyện thường ngày. Một số người bạn và người lạ đã hiểu sai ý nghĩa câu chữ, cho rằng bạn đang bóng gió chỉ trích một tập thể trong trường, dẫn đến nhiều bình luận công kích và tranh cãi gay gắt dưới bài viết.',
    coreQuestion: 'Bạn sẽ xử lý khủng hoảng truyền thông cá nhân này thế nào?',
    suggestedOptions: [
      {
        id: 'opt-a',
        text: 'Giữ bình tĩnh, viết một phản hồi đính chính lịch sự, giải thích rõ bối cảnh và ý nghĩa thực sự của bài viết rồi khép lại cuộc tranh cãi.',
        perspectiveAngle: 'Hành xử hòa bình, khiêm tốn và có trách nhiệm với lời nói của mình trên không gian mạng.'
      },
      {
        id: 'opt-b',
        text: 'Chủ động nhắn tin riêng cho những người đang hiểu lầm sâu sắc nhất để đối thoại trực tiếp, đồng thời ẩn bài viết để tránh kích động thêm.',
        perspectiveAngle: 'Ưu tiên bảo vệ hòa khí, giải quyết triệt để nguồn cơn hiểu lầm qua kênh đối thoại riêng tư.'
      },
      {
        id: 'opt-c',
        text: 'Tạm thời khóa bình luận, dành thời gian tự soi chiếu lại cách dùng từ của bản thân để rút kinh nghiệm cho những lần chia sẻ sau.',
        perspectiveAngle: 'Đề cao sự tự chủ, khiêm tốn học hỏi từ trải nghiệm và giữ gìn bình an nội tâm.'
      }
    ],
    allowCustomSolution: true,
    possibleValues: ['hoa-binh', 'khiem-ton', 'trach-nhiem', 'ton-trong', 'trung-thuc']
  },
  {
    id: 'sit-15',
    title: 'Chọn nói thật hay im lặng để bảo vệ một người bạn',
    category: 'Tình bạn',
    difficulty: 'Chuyên sâu',
    context: 'Sự cố vỡ bình hoa thí nghiệm đắt tiền trong phòng lab',
    story: 'Người bạn thân của bạn bất cẩn làm vỡ một thiết bị thí nghiệm quan trọng trong giờ thực hành vì mải đùa nghịch. Khi thầy phụ trách hỏi ai đã làm, bạn ấy nhìn bạn cầu cứu và im lặng. Nếu không ai nhận, cả lớp sẽ bị trừ điểm hạnh kiểm và phải cùng đền bù.',
    coreQuestion: 'Đứng giữa tình bạn và sự trung thực với tập thể, bạn sẽ làm gì?',
    suggestedOptions: [
      {
        id: 'opt-a',
        text: 'Khẽ động viên bạn thân hãy dũng cảm đứng lên nhận lỗi, và hứa sẽ cùng bạn ở lại gặp thầy xin lỗi cũng như chia sẻ tiền đền bù.',
        perspectiveAngle: 'Kết hợp hài hòa giữa sự trung thực liêm chính và tình bạn trung thành, cùng nhau gánh vác trách nhiệm.'
      },
      {
        id: 'opt-b',
        text: 'Xin phép thầy cho lớp 10 phút thảo luận nội bộ để khuyên nhủ bạn tự giác thú nhận trước khi mọi chuyện trở nên nghiêm trọng hơn.',
        perspectiveAngle: 'Tạo cơ hội tự soi chiếu và chuộc lỗi cho bạn, tránh làm bẽ mặt bạn trước toàn thể thầy trò.'
      },
      {
        id: 'opt-c',
        text: 'Sau giờ học, cùng bạn đến gặp riêng thầy để bạn nhận lỗi trong không gian riêng tư và nhận hình thức xử lý công bằng.',
        perspectiveAngle: 'Tôn trọng sự tôn nghiêm của quy định trường học nhưng bảo vệ danh dự tâm lý của bạn mình.'
      }
    ],
    allowCustomSolution: true,
    possibleValues: ['trung-thuc', 'trach-nhiem', 'yeu-thuong', 'doan-ket', 'khoan-dung']
  },
  {
    id: 'sit-16',
    title: 'Bị so sánh thành tích với anh chị em trong gia đình',
    category: 'Gia đình',
    difficulty: 'Nâng cao',
    context: 'Bữa cơm sum họp gia đình cuối tuần',
    story: 'Trong bữa cơm gia đình, bố mẹ liên tục khen ngợi thành tích học tập và giải thưởng của anh/chị bạn, rồi quay sang bạn nói: "Con phải nhìn anh/chị mà học tập, sao cùng một nhà mà con chểnh mảng thế?". Bạn cảm thấy tổn thương, tủi thân và tự ti về nỗ lực riêng của mình.',
    coreQuestion: 'Bạn sẽ đối diện với sự so sánh này bằng tâm thế và hành động nào?',
    suggestedOptions: [
      {
        id: 'opt-a',
        text: 'Lắng nghe bình tĩnh trong bữa ăn, sau đó chọn một thời điểm thích hợp tâm sự riêng với bố mẹ về cảm xúc của mình và những thế mạnh riêng bạn đang nỗ lực.',
        perspectiveAngle: 'Đối thoại hòa bình, tôn trọng cha mẹ nhưng giữ vững ranh giới giá trị và lòng tự trọng của bản thân.'
      },
      {
        id: 'opt-b',
        text: 'Chân thành chúc mừng thành công của anh/chị, đồng thời tự nhắc nhở bản thân rằng mỗi người có một lộ trình phát triển và giá trị độc bản.',
        perspectiveAngle: 'Khoan dung, khiêm tốn học hỏi và phát triển năng lực tự định vị hạnh phúc nội tâm.'
      },
      {
        id: 'opt-c',
        text: 'Lập một kế hoạch mục tiêu cá nhân cụ thể và chủ động trao đổi với bố mẹ về những mục tiêu đó để gia đình thấu hiểu hướng đi của bạn.',
        perspectiveAngle: 'Thể hiện trách nhiệm với bản thân, chứng minh sự trưởng thành bằng hành động và kế hoạch rõ ràng.'
      }
    ],
    allowCustomSolution: true,
    possibleValues: ['ton-trong', 'yeu-thuong', 'hoa-binh', 'tu-do', 'khiem-ton']
  },
  {
    id: 'sit-17',
    title: 'Một người bạn mới chuyển trường gặp khó khăn trong việc hòa nhập',
    category: 'Trường học',
    difficulty: 'Cơ bản',
    context: 'Môi trường lớp học đầu năm học mới',
    story: 'Một bạn học sinh mới chuyển từ vùng quê xa xôi đến lớp bạn. Bạn ấy ăn mặc giản dị, nói giọng địa phương và luôn ngồi một mình trong các giờ giải lao. Một số nhóm bạn trong lớp tỏ thái độ xa cách, thậm chí thì thầm chỉ trỏ khiến bạn mới càng trở nên rụt rè.',
    coreQuestion: 'Hành động của bạn sẽ góp phần tạo nên môi trường lớp học như thế nào?',
    suggestedOptions: [
      {
        id: 'opt-a',
        text: 'Chủ động đến ngồi cùng bàn trong giờ ăn trưa, giới thiệu bạn với nhóm bạn của mình và giúp bạn làm quen với các nội quy của trường.',
        perspectiveAngle: 'Hành động yêu thương nhiệt thành, tinh thần mến khách và chủ động mở rộng vòng tay đoàn kết.'
      },
      {
        id: 'opt-b',
        text: 'Đề xuất ban cán sự mời bạn mới tham gia một phần công việc trong dự án nhóm sắp tới để bạn phát huy thế mạnh của mình.',
        perspectiveAngle: 'Thúc đẩy sự hợp tác công bằng, tôn trọng giá trị riêng biệt của mỗi cá nhân trong tập thể.'
      },
      {
        id: 'opt-c',
        text: 'Lên tiếng nhắc nhở nhẹ nhàng khi thấy các bạn khác thì thầm trêu chọc, giúp mọi người hiểu sự khó khăn của việc hòa nhập môi trường mới.',
        perspectiveAngle: 'Dũng cảm bảo vệ công lý học đường, xây dựng lối sống văn minh và tôn trọng sự khác biệt.'
      }
    ],
    allowCustomSolution: true,
    possibleValues: ['yeu-thuong', 'doan-ket', 'ton-trong', 'hop-tac', 'gian-di']
  },
  {
    id: 'sit-18',
    title: 'Nhóm bạn rủ làm điều mình biết là không đúng',
    category: 'Tình bạn',
    difficulty: 'Nâng cao',
    context: 'Cuộc gặp gỡ sau giờ học tại quán cà phê',
    story: 'Nhóm bạn thân rủ bạn cúp tiết học thêm buổi chiều để đi chơi game và chụp ảnh "sống ảo". Khi bạn ngập ngừng, mọi người bắt đầu trêu chọc: "Cậu nhát gan thế, cả nhóm đi mà cậu không đi là phá đám đấy!". Bạn rất sợ bị coi là kẻ lập dị và bị loại ra khỏi nhóm.',
    coreQuestion: 'Làm thế nào để giữ vững lập trường đạo đức mà không đánh mất tình bạn?',
    suggestedOptions: [
      {
        id: 'opt-a',
        text: 'Kiên quyết từ chối với thái độ hòa nhã, giải thích rõ nguyên tắc cá nhân và hẹn gặp lại cả nhóm vào cuối tuần khi rảnh rỗi.',
        perspectiveAngle: 'Giữ vững tự do ý chí, lòng tự trọng và sự trung thực với bản thân trước áp lực số đông.'
      },
      {
        id: 'opt-b',
        text: 'Chân thành khuyên can cả nhóm về hậu quả nếu bị giáo viên hoặc gia đình phát hiện, đề xuất dời buổi đi chơi sang một khung giờ hợp lý.',
        perspectiveAngle: 'Thể hiện tinh thần trách nhiệm với bạn bè, quan tâm đến an toàn và tương lai của cả nhóm.'
      },
      {
        id: 'opt-c',
        text: 'Thẳng thắn chia sẻ rằng tình bạn thực sự nên tôn trọng sự lựa chọn của nhau chứ không phải ép buộc nhau làm điều sai.',
        perspectiveAngle: 'Đề cao giá trị tôn trọng lẫn nhau và xây dựng mối quan hệ bạn bè lành mạnh, bình đẳng.'
      }
    ],
    allowCustomSolution: true,
    possibleValues: ['tu-do', 'trach-nhiem', 'ton-trong', 'trung-thuc', 'hoa-binh']
  },
  {
    id: 'sit-19',
    title: 'Vô tình nghe được một bí mật không thuộc về mình',
    category: 'Tình bạn',
    difficulty: 'Cơ bản',
    context: 'Khu vực hành lang vắng phía sau thư viện',
    story: 'Khi đang tìm sách ở góc khuất thư viện, bạn vô tình nghe thấy hai người bạn cùng lớp đang tâm sự về một biến cố gia đình rất nhạy cảm và một kế hoạch cá nhân thầm kín. Họ hoàn toàn không biết bạn đang đứng ở đó. Vài ngày sau, một người bạn khác gặng hỏi bạn vì nghi ngờ hai bạn kia có điều giấu giếm.',
    coreQuestion: 'Bạn sẽ ứng xử với thông tin bí mật này như thế nào?',
    suggestedOptions: [
      {
        id: 'opt-a',
        text: 'Giữ kín tuyệt đối, từ chối chia sẻ bất kỳ điều gì và xem như mình chưa từng nghe thấy câu chuyện riêng tư đó.',
        perspectiveAngle: 'Tôn trọng quyền riêng tư, giữ trọn sự liêm chính và đạo đức trong việc bảo vệ bí mật người khác.'
      },
      {
        id: 'opt-b',
        text: 'Tìm cơ hội kín đáo nói riêng với một trong hai bạn rằng bạn vô tình nghe thấy, xin lỗi và cam kết sẽ không bao giờ tiết lộ cho ai.',
        perspectiveAngle: 'Hành xử trung thực, minh bạch và giải tỏa gánh nặng tâm lý cho những người trong cuộc.'
      },
      {
        id: 'opt-c',
        text: 'Khuyên người bạn đang tò mò hãy tôn trọng khoảng trời riêng của người khác và không nên can thiệp vào chuyện cá nhân.',
        perspectiveAngle: 'Lan tỏa văn hóa tôn trọng ranh giới cá nhân và ngăn chặn tin đồn thất thiệt trong môi trường học đường.'
      }
    ],
    allowCustomSolution: true,
    possibleValues: ['ton-trong', 'trung-thuc', 'trach-nhiem', 'hoa-binh', 'khoan-dung']
  },
  {
    id: 'sit-20',
    title: 'Không đồng ý với ý kiến của số đông trong lớp',
    category: 'Trường học',
    difficulty: 'Nâng cao',
    context: 'Buổi sinh hoạt lớp biểu quyết kế hoạch kỷ yếu',
    story: 'Lớp bạn đang biểu quyết chọn concept chụp ảnh kỷ yếu cuối năm. Đại đa số biểu quyết một concept rất tốn kém và mang tính phô trương hình thức. Bạn và một vài bạn nhận thấy ý tưởng này gây lãng phí lớn và vượt quá khả năng tài chính của một số gia đình trong lớp, nhưng mọi người đều ngại lên tiếng vì sợ đi ngược số đông.',
    coreQuestion: 'Bạn có dũng cảm lên tiếng đại diện cho tiếng nói thiểu số không, và bằng cách nào?',
    suggestedOptions: [
      {
        id: 'opt-a',
        text: 'Giơ tay xin phát biểu một cách điềm đạm, nêu rõ những băn khoăn về chi phí và đề xuất một phương án kỷ yếu giản dị, ấm cúng và ý nghĩa hơn.',
        perspectiveAngle: 'Dũng cảm thể hiện chính kiến, đề cao lối sống giản dị và sự quan tâm đến những bạn có hoàn cảnh khó khăn.'
      },
      {
        id: 'opt-b',
        text: 'Đề xuất làm một bảng khảo sát ẩn danh lấy ý kiến chi tiết của từng bạn về ngân sách trước khi chốt quyết định cuối cùng.',
        perspectiveAngle: 'Tôn trọng tiếng nói dân chủ, bảo vệ quyền lợi chính đáng của mọi cá nhân một cách khách quan.'
      },
      {
        id: 'opt-c',
        text: 'Gặp riêng giáo viên chủ nhiệm và ban cán sự lớp để chia sẻ góc nhìn thực tế và nhờ thầy cô định hướng lại tập thể.',
        perspectiveAngle: 'Ứng xử khéo léo, tìm kiếm sự hỗ trợ từ người có trách nhiệm để giữ gìn hòa khí chung.'
      }
    ],
    allowCustomSolution: true,
    possibleValues: ['gian-di', 'tu-do', 'ton-trong', 'doan-ket', 'trach-nhiem']
  },
  {
    id: 'sit-21',
    title: 'Một người bạn liên tục mượn đồ nhưng không trả',
    category: 'Tình bạn',
    difficulty: 'Cơ bản',
    context: 'Sinh hoạt học tập hàng ngày trong lớp',
    story: 'Một bạn trong lớp thường xuyên mượn sách tham khảo, bút viết và tiền tiêu vặt của bạn nhưng rất hay quên trả hoặc trả lại trong tình trạng hư hỏng. Lần này, bạn ấy lại ngỏ ý mượn chiếc máy tính cầm tay đắt tiền của bạn để chuẩn bị cho kỳ thi ngày mai.',
    coreQuestion: 'Bạn sẽ thiết lập ranh giới thế nào vừa lịch sự vừa dứt khoát?',
    suggestedOptions: [
      {
        id: 'opt-a',
        text: 'Thẳng thắn trao đổi riêng với bạn về những lần mượn trước, nói rõ lý do bạn cần dùng máy tính cho việc học của mình và từ chối khéo léo.',
        perspectiveAngle: 'Xác lập ranh giới tôn trọng tài sản cá nhân, trung thực và dứt khoát trong giao tiếp.'
      },
      {
        id: 'opt-b',
        text: 'Đồng ý cho mượn nhưng kèm theo quy ước rõ ràng về thời gian hoàn trả và yêu cầu bạn giữ gìn cẩn thận.',
        perspectiveAngle: 'Khoan dung, tạo cơ hội cho bạn sửa thói quen nhưng gắn liền với trách nhiệm và cam kết.'
      },
      {
        id: 'opt-c',
        text: 'Gợi ý bạn tìm mượn ở phòng thư viện của trường hoặc cùng bạn hỏi mượn từ các nguồn hỗ trợ khác của lớp.',
        perspectiveAngle: 'Tìm kiếm giải pháp linh hoạt, hỗ trợ bạn mà không làm phương hại đến nhu cầu của bản thân.'
      }
    ],
    allowCustomSolution: true,
    possibleValues: ['ton-trong', 'trach-nhiem', 'trung-thuc', 'khoan-dung', 'tu-do']
  },
  {
    id: 'sit-22',
    title: 'Bị loại khỏi một nhóm chat của bạn bè',
    category: 'Mạng xã hội',
    difficulty: 'Nâng cao',
    context: 'Tương tác trực tuyến trong nhóm bạn chơi chung',
    story: 'Một buổi sáng thức dậy, bạn phát hiện mình đã bị kick ra khỏi nhóm chat thân thiết nhất của lớp mà không có bất kỳ lời giải thích nào. Bạn thấy các bạn khác vẫn bàn luận sôi nổi trên mạng xã hội và dường như đang lảng tránh bạn khi gặp ở hành lang.',
    coreQuestion: 'Đối diện với cảm giác bị cô lập trực tuyến, bạn sẽ phản ứng ra sao?',
    suggestedOptions: [
      {
        id: 'opt-a',
        text: 'Tìm gặp người bạn thân nhất trong nhóm để nhẹ nhàng hỏi rõ lý do, lắng nghe xem có sự hiểu lầm nào xảy ra giữa đôi bên hay không.',
        perspectiveAngle: 'Chủ động tìm kiếm sự thật, đối thoại bình tĩnh và tôn trọng mối quan hệ.'
      },
      {
        id: 'opt-b',
        text: 'Giữ tâm thế bình thản, không phản ứng giận dữ hay đăng đàn than vãn; dành thời gian tập trung vào việc học và các sở thích cá nhân.',
        perspectiveAngle: 'Bảo vệ sự bình an nội tâm, nuôi dưỡng lòng tự trọng và tôn trọng sự tự do lựa chọn của người khác.'
      },
      {
        id: 'opt-c',
        text: 'Chủ động mở rộng vòng tròn kết nối, làm quen với những người bạn mới có cùng sở thích và năng lượng tích cực.',
        perspectiveAngle: 'Tự tin hướng về tương lai, xây dựng những mối quan hệ chân thành và lành mạnh.'
      }
    ],
    allowCustomSolution: true,
    possibleValues: ['hoa-binh', 'khoan-dung', 'tu-do', 'ton-trong', 'hanh-phuc']
  },
  {
    id: 'sit-23',
    title: 'Cha mẹ không đồng ý với lựa chọn nghề nghiệp của mình',
    category: 'Gia đình',
    difficulty: 'Chuyên sâu',
    context: 'Giai đoạn đăng ký nguyện vọng xét tuyển đại học',
    story: 'Bạn rất đam mê ngành Tâm lý học và Công tác xã hội, mong muốn cống hiến cho cộng đồng. Tuy nhiên, cha mẹ kiên quyết phản đối vì cho rằng ngành này khó xin việc, thu nhập bấp bênh và ép bạn phải nộp hồ sơ vào ngành Ngân hàng theo ý bố mẹ. Không khí gia đình trở nên ngột ngạt và căng thẳng.',
    coreQuestion: 'Làm thế nào để bảo vệ ước mơ mà vẫn giữ trọn lòng hiếu thảo và sự tôn trọng với cha mẹ?',
    suggestedOptions: [
      {
        id: 'opt-a',
        text: 'Dành thời gian nghiên cứu kỹ lưỡng cơ hội việc làm, lộ trình học tập và viết một lá thư tâm huyết gửi cha mẹ để bày tỏ khát vọng và sự nghiêm túc của mình.',
        perspectiveAngle: 'Thể hiện trách nhiệm sâu sắc với cuộc đời mình, tôn trọng cha mẹ qua sự chuẩn bị chu đáo và chân thành.'
      },
      {
        id: 'opt-b',
        text: 'Đề xuất một phương án dung hòa: theo học ngành mình yêu thích kèm theo các chứng chỉ bổ trợ về kinh tế để cha mẹ an tâm hơn.',
        perspectiveAngle: 'Linh hoạt, tìm kiếm giải pháp hợp tác cùng có lợi và giảm thiểu xung đột gia đình.'
      },
      {
        id: 'opt-c',
        text: 'Nhờ các chuyên gia hướng nghiệp hoặc thầy cô có uy tín trò chuyện cùng gia đình để cha mẹ có cái nhìn toàn diện hơn về xu hướng xã hội.',
        perspectiveAngle: 'Tôn trọng chuyên môn khách quan, kiên nhẫn đối thoại để xây dựng sự thấu hiểu thế hệ.'
      }
    ],
    allowCustomSolution: true,
    possibleValues: ['tu-do', 'trach-nhiem', 'yeu-thuong', 'ton-trong', 'hoa-binh']
  },
  {
    id: 'sit-24',
    title: 'Thấy bạn bị chế giễu nhưng không biết nên can thiệp thế nào',
    category: 'Trường học',
    difficulty: 'Nâng cao',
    context: 'Giờ ra chơi ở sân bóng rổ của trường',
    story: 'Một bạn học sinh bị một nhóm bạn lớp trên chặn lại chê bai về kỹ năng chơi bóng và vóc dáng với những lời lẽ thô lỗ, khiến bạn ấy cúi gằm mặt muốn khóc. Xung quanh có nhiều người đứng xem nhưng không ai dám can thiệp vì sợ bị nhóm kia để ý trả thù.',
    coreQuestion: 'Trước sự bất công nơi công cộng, bạn sẽ can thiệp một cách thông minh và an toàn ra sao?',
    suggestedOptions: [
      {
        id: 'opt-a',
        text: 'Nhanh chóng bước lại gần vỗ vai bạn bị bắt nạt, nói to: "Thầy thể dục đang gọi cậu vào phòng giám thị có việc gấp kìa!" để giải thoát bạn khỏi tình thế.',
        perspectiveAngle: 'Ứng biến thông minh, dũng cảm bảo vệ người yếu thế mà không đẩy xung đột lên cao.'
      },
      {
        id: 'opt-b',
        text: 'Lập tức đi báo ngay cho giám thị hoặc thầy cô phụ trách gần nhất để can thiệp kịp thời theo đúng quy định.',
        perspectiveAngle: 'Hành động có trách nhiệm, sử dụng hệ thống bảo vệ chính thống để đảm bảo an toàn tuyệt đối.'
      },
      {
        id: 'opt-c',
        text: 'Cùng một vài người bạn đứng xem bước tới hỗ trợ bạn ấy, thể hiện sự đoàn kết tập thể để nhóm bắt nạt tự giải tán.',
        perspectiveAngle: 'Phát huy sức mạnh của sự đoàn kết và tinh thần tương trợ công dân học đường.'
      }
    ],
    allowCustomSolution: true,
    possibleValues: ['yeu-thuong', 'trach-nhiem', 'doan-ket', 'hoa-binh', 'ton-trong']
  },
  {
    id: 'sit-25',
    title: 'Một lời nói đùa vô tình khiến người khác tổn thương',
    category: 'Tình bạn',
    difficulty: 'Cơ bản',
    context: 'Cuộc trò chuyện vui vẻ trong giờ giải lao',
    story: 'Trong lúc đùa vui với cả nhóm, bạn đã lỡ lời đem một khuyết điểm ngoại hình của một người bạn ra để pha trò gây cười. Cả nhóm cười ồ lên, nhưng bạn nhận thấy người bạn kia bỗng sững lại, ánh mắt đỏ hoe rồi lặng lẽ quay đi chỗ khác.',
    coreQuestion: 'Khi nhận ra lời nói đùa của mình đã vượt quá giới hạn, bạn sẽ làm gì?',
    suggestedOptions: [
      {
        id: 'opt-a',
        text: 'Ngay lập tức dừng cuộc đùa, xin lỗi bạn một cách chân thành trước mặt cả nhóm và thừa nhận sự kém tế nhị của mình.',
        perspectiveAngle: 'Khiêm tốn, dũng cảm nhận sai và thể hiện sự tôn trọng tuyệt đối với phẩm giá người khác.'
      },
      {
        id: 'opt-b',
        text: 'Sau giờ học, gặp riêng bạn để xin lỗi sâu sắc, lắng nghe cảm xúc của bạn và hứa sẽ không bao giờ lặp lại điều đó.',
        perspectiveAngle: 'Chân thành xoa dịu tổn thương, tôn trọng cảm xúc riêng tư và bảo vệ tình bạn.'
      },
      {
        id: 'opt-c',
        text: 'Viết một lá thư xin lỗi chân thành kèm theo một món quà nhỏ thể hiện sự ân hận và trân trọng mối quan hệ.',
        perspectiveAngle: 'Bày tỏ lòng khoan dung với lỗi lầm của chính mình qua hành động chuộc lỗi chu đáo.'
      }
    ],
    allowCustomSolution: true,
    possibleValues: ['khiem-ton', 'ton-trong', 'yeu-thuong', 'trung-thuc', 'khoan-dung']
  },
  {
    id: 'sit-26',
    title: 'Cảm thấy mình phải luôn tỏ ra vui vẻ trước mọi người',
    category: 'Cộng đồng',
    difficulty: 'Nâng cao',
    context: 'Áp lực xã hội về hình ảnh cá nhân hoàn hảo',
    story: 'Bạn luôn được mọi người coi là "người truyền năng lượng tích cực", vui vẻ và không bao giờ biết buồn. Tuy nhiên, gần đây bạn đang trải qua những biến cố lớn trong cuộc sống, tâm trạng kiệt sức và chỉ muốn được khóc. Bạn cảm thấy sợ hãi rằng nếu mình buồn bã, mọi người sẽ thất vọng và xa lánh bạn.',
    coreQuestion: 'Làm thế nào để bạn học cách yêu thương và thành thật với những tổn thương bên trong mình?',
    suggestedOptions: [
      {
        id: 'opt-a',
        text: 'Cho phép bản thân được yếu đuối, chia sẻ trung thực với một người bạn thân hoặc người thân đáng tin cậy về những gì mình đang trải qua.',
        perspectiveAngle: 'Thành thật với cảm xúc cá nhân, dũng cảm tháo bỏ mặt nạ hoàn hảo để đón nhận sự chữa lành.'
      },
      {
        id: 'opt-b',
        text: 'Dành cho mình những khoảng lặng một mình trong thiên nhiên để nghỉ ngơi, nạp lại năng lượng mà không gượng ép bản thân phải làm hài lòng người khác.',
        perspectiveAngle: 'Thực hành lối sống giản dị, tự do nội tâm và yêu thương chăm sóc chính mình.'
      },
      {
        id: 'opt-c',
        text: 'Tìm đến chuyên gia tâm lý học đường hoặc người cố vấn để được lắng nghe và học các kỹ năng điều hòa cảm xúc.',
        perspectiveAngle: 'Có trách nhiệm với sức khỏe tinh thần của bản thân, tiếp cận khoa học và văn minh.'
      }
    ],
    allowCustomSolution: true,
    possibleValues: ['trung-thuc', 'yeu-thuong', 'tu-do', 'gian-di', 'hanh-phuc']
  },
  {
    id: 'sit-27',
    title: 'Một người nổi tiếng trên mạng trở thành hình mẫu của mình',
    category: 'Mạng xã hội',
    difficulty: 'Cơ bản',
    context: 'Văn hóa thần tượng và ảnh hưởng từ người sáng tạo nội dung số',
    story: 'Một influencer nổi tiếng mà bạn hâm mộ lâu nay bỗng bị phát hiện có những hành vi gian lận từ thiện và phát ngôn sai lệch chuẩn mực đạo đức. Bạn bè bắt đầu quay sang chế giễu sở thích của bạn, trong khi bản thân bạn cảm thấy hụt hẫng, mất niềm tin và bối rối.',
    coreQuestion: 'Làm thế nào để xây dựng lăng kính phản biện trước các hình mẫu trên mạng xã hội?',
    suggestedOptions: [
      {
        id: 'opt-a',
        text: 'Nhìn nhận sự việc một cách khách quan: trân trọng những giá trị tích cực từng học được nhưng kiên quyết không dung túng cho sai phạm.',
        perspectiveAngle: 'Tư duy phản biện độc lập, trung thực với sự thật và tôn trọng các chuẩn mực đạo đức xã hội.'
      },
      {
        id: 'opt-b',
        text: 'Bình tĩnh trước những lời trêu chọc của bạn bè, giải thích rằng ai cũng có thể sai lầm và quan trọng là bài học rút ra cho bản thân.',
        perspectiveAngle: 'Khoan dung, giữ tâm thái hòa bình và không bị cuốn vào những tranh cãi vô bổ.'
      },
      {
        id: 'opt-c',
        text: 'Chuyển sự tập trung từ việc sùng bái một cá nhân sang việc rèn luyện những giá trị sống đích thực ngay trong đời sống hàng ngày của mình.',
        perspectiveAngle: 'Xây dựng sự tự do tư tưởng, lối sống giản dị và tự kiến tạo hạnh phúc từ bên trong.'
      }
    ],
    allowCustomSolution: true,
    possibleValues: ['trung-thuc', 'tu-do', 'khoan-dung', 'hoa-binh', 'khiem-ton']
  },
  {
    id: 'sit-28',
    title: 'Phải lựa chọn giữa giúp bạn và hoàn thành công việc của mình',
    category: 'Trường học',
    difficulty: 'Nâng cao',
    context: 'Buổi chiều trước hạn nộp bài tập lớn cá nhân',
    story: 'Chỉ còn 3 tiếng nữa là đến hạn nộp bài tiểu luận quan trọng quyết định điểm số của bạn. Đúng lúc này, một người bạn cùng lớp gọi điện khóc nức nở vì bị hỏng máy tính và mất hết tài liệu ôn thi, tha thiết nhờ bạn chạy sang nhà hỗ trợ cài đặt lại ngay lập tức.',
    coreQuestion: 'Bạn sẽ cân bằng giữa lòng tốt giúp bạn và trách nhiệm với bản thân ra sao?',
    suggestedOptions: [
      {
        id: 'opt-a',
        text: 'Bình tĩnh hướng dẫn bạn qua điện thoại các bước khắc phục tạm thời hoặc gửi cho bạn bản ghi chú tóm tắt của mình, hứa sẽ sang giúp ngay sau khi nộp bài.',
        perspectiveAngle: 'Cân bằng thông minh giữa tinh thần trách nhiệm với bản thân và sự quan tâm, hỗ trợ đồng đội.'
      },
      {
        id: 'opt-b',
        text: 'Thành thật chia sẻ tình trạng gấp gáp của mình và kết nối bạn với một người bạn khác trong lớp có chuyên môn kỹ thuật để hỗ trợ bạn kịp thời.',
        perspectiveAngle: 'Hợp tác linh hoạt, giải quyết vấn đề hiệu quả mà không làm tổn hại đến kết quả cá nhân.'
      },
      {
        id: 'opt-c',
        text: 'Tập trung hoàn thành bài của mình trong 1 tiếng với tốc độ cao nhất để dành 2 tiếng còn lại sang tận nơi giúp bạn vượt qua khó khăn.',
        perspectiveAngle: 'Nỗ lực hết mình vì tình bạn, dấn thân sẻ chia với tinh thần tương thân tương ái.'
      }
    ],
    allowCustomSolution: true,
    possibleValues: ['trach-nhiem', 'yeu-thuong', 'hop-tac', 'trung-thuc', 'ton-trong']
  },
  {
    id: 'sit-29',
    title: 'Nhận được lời xin lỗi nhưng vẫn chưa thể tha thứ',
    category: 'Tình bạn',
    difficulty: 'Chuyên sâu',
    context: 'Sau một sự cố phản bội lòng tin nghiêm trọng',
    story: 'Một người bạn từng làm tổn thương bạn sâu sắc đã đến gặp bạn, chân thành nói lời xin lỗi và mong muốn hai người có thể trở lại thân thiết như xưa. Mặc dù bạn trân trọng sự dũng cảm của bạn ấy, vết thương lòng trong bạn vẫn còn quá lớn và bạn chưa sẵn sàng để tha thứ ngay.',
    coreQuestion: 'Làm thế nào để tôn trọng cảm xúc chữa lành của chính mình mà không trở nên cay nghiệt?',
    suggestedOptions: [
      {
        id: 'opt-a',
        text: 'Ghi nhận lời xin lỗi chân thành của bạn, nhưng thẳng thắn nói rằng bạn cần thêm thời gian để vết thương lành lại trước khi có thể nối lại mối quan hệ.',
        perspectiveAngle: 'Tôn trọng cảm xúc thật của bản thân, giao tiếp trung thực và kiên nhẫn trong quá trình chữa lành.'
      },
      {
        id: 'opt-b',
        text: 'Bằng lòng tha thứ trong tâm trí để giải thoát bản thân khỏi sự thù hận, nhưng giữ một khoảng cách chừng mực an toàn cho đôi bên.',
        perspectiveAngle: 'Thực hành lòng khoan dung nội tâm, mang lại sự bình an cho tâm hồn và tự do cảm xúc.'
      },
      {
        id: 'opt-c',
        text: 'Đồng ý duy trì mối quan hệ bạn bè xã giao bình thường trong lớp, để thời gian tự nhiên chứng minh sự chuyển biến của cả hai.',
        perspectiveAngle: 'Ứng xử hòa bình, văn minh và tạo không gian cho sự trưởng thành của cả hai người.'
      }
    ],
    allowCustomSolution: true,
    possibleValues: ['khoan-dung', 'hoa-binh', 'trung-thuc', 'ton-trong', 'yeu-thuong']
  },
  {
    id: 'sit-30',
    title: 'Dám nói “không” trước một lời đề nghị khiến mình không thoải mái',
    category: 'Cộng đồng',
    difficulty: 'Nâng cao',
    context: 'Hoạt động giao lưu cộng đồng thanh niên',
    story: 'Trong một buổi liên hoan giao lưu, các anh chị khóa trên liên tục ép bạn tham gia một trò chơi thách đố mạo hiểm và có phần khiếm nhã trước đông đảo mọi người. Mọi người reo hò cổ vũ và bảo: "Không chơi là không tôn trọng đàn anh đấy nhé!". Bạn cảm thấy rất bất an và không thoải mái.',
    coreQuestion: 'Bạn sẽ thể hiện sự dũng cảm và ranh giới cá nhân như thế nào trong tình thế này?',
    suggestedOptions: [
      {
        id: 'opt-a',
        text: 'Mỉm cười lịch sự nhưng nhìn thẳng vào mắt người đề nghị, nói dứt khoát: "Em xin phép từ chối vì trò này không phù hợp với em, em xin cổ vũ mọi người ở trò khác nhé!".',
        perspectiveAngle: 'Tự tin, tự chủ ý chí, tôn trọng nhân phẩm bản thân và giao tiếp văn minh, dứt khoát.'
      },
      {
        id: 'opt-b',
        text: 'Chủ động đề xuất một thử thách hoặc trò chơi khác lành mạnh, vui vẻ hơn để mọi người cùng tham gia mà không ai bị khó xử.',
        perspectiveAngle: 'Linh hoạt, chuyển hóa tình huống bằng năng lượng tích cực và bảo vệ hòa khí tập thể.'
      },
      {
        id: 'opt-c',
        text: 'Rời khỏi khu vực trò chơi đó và tìm đến những nhóm bạn đang trò chuyện lành mạnh khác để tiếp tục buổi giao lưu.',
        perspectiveAngle: 'Tự do lựa chọn môi trường an toàn, tôn trọng giới hạn bản thân và không thỏa hiệp với cái sai.'
      }
    ],
    allowCustomSolution: true,
    possibleValues: ['tu-do', 'ton-trong', 'hoa-binh', 'trach-nhiem', 'khiem-ton']
  },

  // =========================================================================
  // CHỦ ĐỀ 6: CÔNG NGHỆ, AI VÀ ĐẠO ĐỨC SỐ (#31 - #35)
  // Khám phá cách sử dụng công nghệ có trách nhiệm, ranh giới đạo đức số và năng lực kiểm chứng thông tin.
  // =========================================================================
  {
    id: 'sit-31',
    title: 'Dùng AI viết hộ bài văn hay tự mình viết dù điểm có thể không cao?',
    category: 'Công nghệ, AI và đạo đức số',
    difficulty: 'Cơ bản',
    context: 'Hạn chót nộp bài văn nghị luận xã hội về ước mơ tuổi trẻ',
    story: 'Chỉ còn vài tiếng nữa là đến hạn nộp bài văn nghị luận xã hội trên hệ thống học tập trực tuyến. Bạn đang loay hoay vì chưa tìm được ý tưởng diễn đạt trôi chảy. Khi thử gõ đề bài vào một công cụ AI tạo sinh, hệ thống nhanh chóng trả về một bài văn cực kỳ hoàn chỉnh, giàu hình ảnh và dùng nhiều từ ngữ văn học sâu sắc. Điểm số chắc chắn sẽ rất cao nếu bạn nộp bài này. Bạn đứng trước sự đắn đo giữa việc nộp bài do AI viết (hoặc sửa đổi đôi chút) và việc tự viết bằng chính cảm xúc chân thật mộc mạc của mình dù bài viết có thể còn vụng về.',
    coreQuestion: 'Đâu là ranh giới giữa việc dùng AI làm công cụ hỗ trợ và việc đánh mất tiếng nói chân thật của chính mình?',
    suggestedOptions: [
      {
        id: 'opt-a',
        text: 'Đọc bài văn của AI để tham khảo cách triển khai dàn ý và góc nhìn gợi mở, sau đó đóng màn hình lại và tự tay viết bài bằng câu từ, trải nghiệm của riêng mình.',
        perspectiveAngle: 'Chủ động học hỏi từ công nghệ, giữ vững tính trung thực và chịu trách nhiệm với sự tiến bộ của bản thân.'
      },
      {
        id: 'opt-b',
        text: 'Tự viết hoàn toàn bài văn của mình trước, sau đó nhờ AI đóng vai trò như một người bạn đọc phản biện để tìm ra những câu diễn đạt lủng củng và tự chỉnh sửa.',
        perspectiveAngle: 'Tôn trọng bản quyền tác giả nội tâm, hợp tác với công nghệ một cách thông minh và có chừng mực.'
      },
      {
        id: 'opt-c',
        text: 'Chọn cách nộp bài do AI viết sau khi đã biên tập lại một vài đoạn cho giống giọng văn của mình, tự nhủ đây là cách thích ứng với thời đại công nghệ số.',
        perspectiveAngle: 'Thực dụng trong việc tối ưu hóa điểm số và thời gian, nhưng tiềm ẩn nguy cơ ỷ lại vào trí tuệ nhân tạo.'
      },
      {
        id: 'opt-d',
        text: 'Mạnh dạn xin cô giáo gia hạn nộp bài thêm một ngày để có thời gian tự hoàn thành bài viết một cách chỉn chu nhất mà không cần phụ thuộc vào AI.',
        perspectiveAngle: 'Trung thực với tiến độ học tập cá nhân, kiên định bảo vệ giá trị tự do sáng tạo tự thân.'
      }
    ],
    allowCustomSolution: true,
    possibleValues: ['trung-thuc', 'trach-nhiem', 'khiem-ton', 'tu-do', 'gian-di']
  },
  {
    id: 'sit-32',
    title: 'Khi bạn bè dùng ảnh chế AI của người khác để mua vui trong nhóm chat',
    category: 'Công nghệ, AI và đạo đức số',
    difficulty: 'Nâng cao',
    context: 'Trong nhóm trò chuyện trực tuyến của khối lớp vào buổi tối',
    story: 'Một bạn trong nhóm dùng ứng dụng AI hoán đổi khuôn mặt một bạn nữ nhút nhát trong lớp vào một đoạn video hài hước đang lan truyền trên mạng xã hội rồi gửi vào nhóm chat chung. Cả nhóm thi nhau thả biểu cảm cười cợt và khen người tạo video "quá sáng tạo". Bạn nữ trong ảnh im lặng không phản hồi, nhưng bạn biết bạn ấy rất nhạy cảm và từng tự ti vì ngoại hình của mình.',
    coreQuestion: 'Bạn sẽ làm gì để bảo vệ sự an toàn và phẩm giá của bạn bè trong không gian mạng?',
    suggestedOptions: [
      {
        id: 'opt-a',
        text: 'Nhắn tin riêng cho bạn tạo video, chân thành phân tích rằng việc ghép mặt người khác bằng AI khi chưa có sự đồng ý có thể làm bạn ấy tổn thương và đề nghị bạn thu hồi video.',
        perspectiveAngle: 'Tôn trọng quyền riêng tư cá nhân, giao tiếp thấu cảm và hành xử có trách nhiệm với cộng đồng số.'
      },
      {
        id: 'opt-b',
        text: 'Bình luận trực tiếp vào nhóm chat một cách hòa nhã nhưng dứt khoát: "Trò đùa này có thể làm bạn khó xử đấy, tụi mình tôn trọng bạn một chút nhé!", giúp cả nhóm dừng lại suy ngẫm.',
        perspectiveAngle: 'Dũng cảm lên tiếng trước đám đông, thiết lập chuẩn mực văn hóa ứng xử trực tuyến nhân văn.'
      },
      {
        id: 'opt-c',
        text: 'Chủ động nhắn tin riêng cho bạn nữ bị trêu chọc để lắng nghe, động viên và chia sẻ để bạn không cảm thấy cô độc trước sự vô tâm của tập thể.',
        perspectiveAngle: 'Yêu thương, đồng cảm sâu sắc và mang lại sự xoa dịu tâm lý ấm áp cho người bị tổn thương.'
      },
      {
        id: 'opt-d',
        text: 'Báo cáo sự việc với cô giáo chủ nhiệm hoặc quản trị viên nếu người tạo video không có thái độ hối lỗi và tiếp tục phát tán video sang các hội nhóm khác.',
        perspectiveAngle: 'Sử dụng quy trình kỷ cương học đường để ngăn chặn hành vi bạo lực mạng leo thang.'
      }
    ],
    allowCustomSolution: true,
    possibleValues: ['ton-trong', 'yeu-thuong', 'trach-nhiem', 'hoa-binh', 'khoan-dung']
  },
  {
    id: 'sit-33',
    title: 'Phát hiện thông tin do AI cung cấp bị sai lệch (Ảo giác AI)',
    category: 'Công nghệ, AI và đạo đức số',
    difficulty: 'Nâng cao',
    context: 'Buổi chuẩn bị bài thuyết trình nhóm môn Lịch sử - Địa lý',
    story: 'Nhóm bạn đang chuẩn bị bài thuyết trình về một chiến dịch lịch sử quan trọng. Bạn nhóm trưởng đã dùng AI để tóm tắt số liệu và trích dẫn một câu nói nổi tiếng của danh tướng thời xưa, rồi đưa thẳng vào slide bài giảng. Khi kiểm tra chéo với sách giáo khoa và tư liệu tại thư viện, bạn phát hiện câu nói đó hoàn toàn không có thật (AI bị "ảo giác" tự bịa ra) và mốc thời gian bị lệch 2 năm. Nhóm trưởng gạt đi: "AI tìm kiếm trên hàng triệu dữ liệu, chắc chắn chuẩn hơn sách cũ, cứ để thế thuyết trình cho ấn tượng!".',
    coreQuestion: 'Làm thế nào để bảo vệ tính chính xác của tri thức mà vẫn duy trì được tinh thần hợp tác trong nhóm?',
    suggestedOptions: [
      {
        id: 'opt-a',
        text: 'Chụp lại trang tư liệu chính thống tại thư viện và nhẹ nhàng gửi cho nhóm trưởng, giải thích về hiện tượng "ảo giác AI" để cùng nhau chỉnh sửa slide cho chuẩn xác.',
        perspectiveAngle: 'Tôn trọng sự thật khoa học, kiên nhẫn đối thoại và hỗ trợ đồng đội cập nhật nhận thức công nghệ.'
      },
      {
        id: 'opt-b',
        text: 'Chủ động tìm kiếm một câu nói có thật được ghi nhận chính thức mang ý nghĩa tương đương và đề xuất thay thế vào slide để bài thuyết trình vừa đúng vừa truyền cảm hứng.',
        perspectiveAngle: 'Tinh thần hợp tác xây dựng, giải quyết vấn đề linh hoạt và giữ hòa khí tập thể.'
      },
      {
        id: 'opt-c',
        text: 'Đề xuất nhóm thêm một slide ngắn phân tích bài học về việc kiểm chứng thông tin từ AI như một điểm nhấn sáng tạo và thực tế trong bài thuyết trình.',
        perspectiveAngle: 'Biến sự cố thành cơ hội học tập giá trị, lan tỏa tư duy phản biện số đến cả lớp.'
      },
      {
        id: 'opt-d',
        text: 'Nhờ thầy cô giáo bộ môn xem qua bản nháp slide trong giờ ra chơi để nhận lời góp ý chuyên môn khách quan nhất.',
        perspectiveAngle: 'Tôn trọng tri thức chuyên môn và chọn giải pháp an toàn, minh bạch cho thành tích chung.'
      }
    ],
    allowCustomSolution: true,
    possibleValues: ['trung-thuc', 'trach-nhiem', 'hop-tac', 'khiem-ton', 'ton-trong']
  },
  {
    id: 'sit-34',
    title: 'Nhặt được tài khoản mạng xã hội của người khác vẫn đang đăng nhập',
    category: 'Công nghệ, AI và đạo đức số',
    difficulty: 'Cơ bản',
    context: 'Tại phòng thực hành Tin học của trường sau giờ học',
    story: 'Bước vào phòng máy tính để làm bài thực hành, bạn ngồi vào bàn và nhận thấy bạn học ở ca trước đã quên chưa đăng xuất tài khoản cá nhân. Hộp thư và tin nhắn riêng tư cùng các tệp hình ảnh cá nhân vẫn đang mở sẵn trên màn hình. Một bạn ngồi cạnh liếc thấy liền huých tay: "Mau bấm vào xem bạn ấy nhắn gì với người yêu đi, hoặc đổi avatar trêu bạn ấy một phen!".',
    coreQuestion: 'Bạn ứng xử thế nào trước sự tò mò cá nhân và quyền riêng tư của người khác?',
    suggestedOptions: [
      {
        id: 'opt-a',
        text: 'Ngay lập tức bấm nút Đăng xuất (Log out) toàn bộ tài khoản mà không liếc nhìn bất kỳ dòng tin nhắn riêng tư nào của bạn ấy.',
        perspectiveAngle: 'Tôn trọng tuyệt đối ranh giới riêng tư, giữ vững sự trung thực và tự trọng ngay cả khi không có ai giám sát.'
      },
      {
        id: 'opt-b',
        text: 'Đăng xuất tài khoản giúp bạn, sau đó nhắn một tin nhắn văn minh báo cho bạn ấy biết để lần sau bạn chú ý bảo mật hơn khi dùng máy công cộng.',
        perspectiveAngle: 'Hành động trách nhiệm, quan tâm đến an toàn số của bạn bè bằng sự chu đáo chân thành.'
      },
      {
        id: 'opt-c',
        text: 'Từ chối lời rủ rê của bạn bên cạnh và thẳng thắn nhắc: "Ai cũng có những điều riêng tư, tụi mình không nên xâm phạm để làm trò cười".',
        perspectiveAngle: 'Kiên định với nguyên tắc đạo đức, định hướng văn hóa ứng xử tích cực cho bạn cùng bàn.'
      },
      {
        id: 'opt-d',
        text: 'Báo với giáo viên quản lý phòng máy để thầy cô có lời nhắc nhở chung đến toàn trường về quy tắc an toàn thông tin khi rời phòng máy.',
        perspectiveAngle: 'Ý thức trách nhiệm cộng đồng, góp phần xây dựng môi trường học đường số an toàn.'
      }
    ],
    allowCustomSolution: true,
    possibleValues: ['ton-trong', 'trung-thuc', 'trach-nhiem', 'tu-do', 'gian-di']
  },
  {
    id: 'sit-35',
    title: 'Hội chứng sợ bỏ lỡ (FOMO) và áp lực phải luôn "Online" trả lời tin nhắn',
    category: 'Công nghệ, AI và đạo đức số',
    difficulty: 'Chuyên sâu',
    context: 'Góc học tập tại nhà vào buổi tối trước kỳ thi',
    story: 'Bạn đang cần sự tĩnh tâm cao độ để ôn bài cho kỳ thi ngày mai. Tuy nhiên, điện thoại liên tục rung thông báo từ các nhóm chat lớp, nhóm bạn chơi game và mạng xã hội. Bạn cảm thấy bồn chồn lo lắng: nếu mình tắt thông báo hoặc không trả lời ngay lập tức, bạn bè có thể nghĩ mình "xa lánh", kiêu căng hoặc mình sẽ bỏ lỡ những câu chuyện bàn tán sôi nổi nhất. Nỗi sợ bị tụt lại phía sau khiến bạn không thể tập trung học bài.',
    coreQuestion: 'Làm thế nào để bạn làm chủ công nghệ thay vì để các thuật toán và thông báo điều khiển tâm trí mình?',
    suggestedOptions: [
      {
        id: 'opt-a',
        text: 'Bật chế độ "Không làm phiền", để điện thoại ở phòng khách và cam kết dành trọn vẹn 2 tiếng cho việc học và chăm sóc giấc ngủ của bản thân.',
        perspectiveAngle: 'Tự do làm chủ tâm trí, thực hành lối sống giản dị và tôn trọng nhịp sống tự nhiên của cơ thể.'
      },
      {
        id: 'opt-b',
        text: 'Gửi một dòng trạng thái ngắn trong nhóm: "Tớ tập trung ôn thi tối nay, hẹn sáng mai gặp mọi người ở lớp nhé!", rồi an tâm tắt kết nối mạng.',
        perspectiveAngle: 'Giao tiếp minh bạch, có trách nhiệm với các mối quan hệ mà vẫn giữ vững ranh giới cá nhân.'
      },
      {
        id: 'opt-c',
        text: 'Cứ để điện thoại bên cạnh và thỉnh thoảng liếc nhìn tin nhắn để không bỏ lỡ tin gấp, chấp nhận việc học có thể bị phân tán đôi chút.',
        perspectiveAngle: 'Tìm kiếm sự cân bằng giữa học tập và kết nối bạn bè, dù vẫn chịu sức ép vô hình từ công nghệ.'
      },
      {
        id: 'opt-d',
        text: 'Tự dành ra 10 phút suy ngẫm về giá trị của sự hiện diện trong đời thực: kết nối sâu sắc ngoài đời đáng giá hơn nhiều so với việc thường trực 24/7 trên mạng ảo.',
        perspectiveAngle: 'Nuôi dưỡng nhận thức sâu sắc, tìm kiếm sự bình an nội tâm và giải phóng bản thân khỏi áp lực đám đông.'
      }
    ],
    allowCustomSolution: true,
    possibleValues: ['tu-do', 'gian-di', 'hanh-phuc', 'trach-nhiem', 'hoa-binh']
  },

  // =========================================================================
  // CHỦ ĐỀ 7: BẢN THÂN VÀ PHÁT TRIỂN CÁ NHÂN (#36 - #40)
  // Khám phá cách mỗi người nhìn nhận bản thân, đối diện với thất bại, quản lý kỳ vọng và đưa ra lựa chọn phù hợp với những giá trị mình tin tưởng.
  // =========================================================================
  {
    id: 'sit-36',
    title: 'Khi thất bại dù đã cố gắng hết sức',
    category: 'Bản thân và phát triển cá nhân',
    difficulty: 'Nâng cao',
    context: 'Sau khi nhận kết quả kỳ thi học sinh giỏi cấp tỉnh',
    story: 'Bạn đã dành suốt 6 tháng miệt mài ôn luyện, thức khuya dậy sớm và từ bỏ nhiều buổi đi chơi cùng bạn bè với hy vọng đạt giải cao trong kỳ thi học sinh giỏi. Tuy nhiên, khi danh sách giải thưởng được công bố, tên bạn không có trong danh sách đạt giải. Bạn cảm thấy hụt hẫng, suy sụp và bắt đầu nghi ngờ năng lực cũng như giá trị của chính mình.',
    coreQuestion: 'Đứng trước cảm giác thất bại này, bạn sẽ đối diện với bản thân như thế nào?',
    suggestedOptions: [
      {
        id: 'opt-a',
        text: 'Cho phép bản thân buồn trong một ngày để giải tỏa cảm xúc, sau đó xem lại bài thi để tìm ra những điểm mình còn thiếu sót nhằm tiếp tục rèn luyện.',
        perspectiveAngle: 'Khiêm tốn nhìn nhận giới hạn chuyên môn, dũng cảm đối diện với thực tế và duy trì tinh thần trách nhiệm với hành trình học tập dài hạn.'
      },
      {
        id: 'opt-b',
        text: 'Tự nhắc nhở bản thân rằng giá trị và niềm hạnh phúc của mình không chỉ được định đoạt bởi một tấm huy chương hay một kỳ thi, mà nằm ở sự trưởng thành qua 6 tháng nỗ lực.',
        perspectiveAngle: 'Nuôi dưỡng cảm giác hạnh phúc nội tại, biết trân trọng quá trình cố gắng và không để kết quả tạm thời làm suy giảm lòng tự trọng.'
      },
      {
        id: 'opt-c',
        text: 'Chủ động tâm sự chân thành với thầy cô hướng dẫn và gia đình về cảm xúc buồn bã của mình để nhận được lời khuyên và sự đồng hành khách quan.',
        perspectiveAngle: 'Thấu hiểu bản thân, không dồn nén nỗi đau một mình và tìm kiếm nguồn hỗ trợ tinh thần lành mạnh.'
      },
      {
        id: 'opt-d',
        text: 'Tạm gác lại chuyện học tập trong vài ngày để nghỉ ngơi, tham gia một hoạt động thể thao hoặc sở thích cá nhân nhằm tái tạo năng lượng tinh thần.',
        perspectiveAngle: 'Yêu thương và chăm sóc sức khỏe tinh thần của bản thân, tạo khoảng dừng cần thiết trước khi bắt đầu chặng đường mới.'
      }
    ],
    allowCustomSolution: true,
    possibleValues: ['hanh-phuc', 'trach-nhiem', 'khiem-ton', 'yeu-thuong', 'tu-do']
  },
  {
    id: 'sit-37',
    title: 'Khi phải lựa chọn giữa điều mình muốn và điều người khác kỳ vọng',
    category: 'Bản thân và phát triển cá nhân',
    difficulty: 'Chuyên sâu',
    context: 'Giai đoạn đăng ký tổ hợp môn học và định hướng tương lai',
    story: 'Bố mẹ và thầy cô rất kỳ vọng bạn sẽ chọn tổ hợp Khoa học Tự nhiên để theo đuổi ngành Y Dược - một nghề nghiệp ổn định, có vị thế xã hội cao theo quan niệm gia đình. Thế nhưng, đam mê thực sự và sở trường nổi trội của bạn lại là ngành Thiết kế Sáng tạo và Khoa học Xã hội. Ngày nộp phiếu đăng ký nguyện vọng cuối cùng đang đến rất gần.',
    coreQuestion: 'Làm thế nào để bạn cân bằng giữa khát vọng cá nhân và lòng hiếu thảo, sự tôn trọng kỳ vọng của gia đình?',
    suggestedOptions: [
      {
        id: 'opt-a',
        text: 'Chuẩn bị một kế hoạch học tập và nghề nghiệp rõ ràng, cụ thể về ngành mình đam mê, sau đó xin bố mẹ một buổi trò chuyện nghiêm túc để thuyết phục bằng sự chín chắn của mình.',
        perspectiveAngle: 'Chủ động thể hiện trách nhiệm với tương lai cá nhân, tôn trọng ý kiến gia đình bằng đối thoại có chuẩn bị và thực thi quyền tự do lựa chọn.'
      },
      {
        id: 'opt-b',
        text: 'Tạm thời thuận theo định hướng của bố mẹ để giữ hòa khí gia đình, đồng thời tự dành thời gian ngoài giờ để tự học và tích lũy kỹ năng thiết kế sáng tạo.',
        perspectiveAngle: 'Ưu tiên sự hòa hợp, hiếu kính và kiên trì nuôi dưỡng ước mơ bằng nỗ lực tự thân trong thầm lặng.'
      },
      {
        id: 'opt-c',
        text: 'Nhờ một người lớn đáng tin cậy (như chuyên viên tư vấn hướng nghiệp hoặc giáo viên chủ nhiệm) cùng ngồi lại với bố mẹ để phân tích khách quan năng khiếu thực sự của bạn.',
        perspectiveAngle: 'Tìm kiếm giải pháp cầu nối chuyên môn, giảm bớt căng thẳng thế hệ và tôn trọng sự thật về năng lực bản thân.'
      },
      {
        id: 'opt-d',
        text: 'Thẳng thắn chia sẻ cảm giác áp lực và lo lắng của bản thân với bố mẹ, nói rõ rằng bạn sợ sẽ không thể hạnh phúc nếu phải học một ngành mình không yêu thích.',
        perspectiveAngle: 'Trung thực với cảm xúc của chính mình, dũng cảm bộc lộ sự tổn thương để xây dựng sự thấu hiểu từ phía người thân.'
      }
    ],
    allowCustomSolution: true,
    possibleValues: ['tu-do', 'ton-trong', 'trach-nhiem', 'trung-thuc', 'hanh-phuc']
  },
  {
    id: 'sit-38',
    title: 'Khi mắc lỗi và có cơ hội đổ lỗi cho hoàn cảnh',
    category: 'Bản thân và phát triển cá nhân',
    difficulty: 'Nâng cao',
    context: 'Buổi nộp báo cáo dự án học tập nhóm của lớp',
    story: 'Bạn là người chịu trách nhiệm lưu trữ và in ấn bản báo cáo cuối kỳ của nhóm. Tối hôm qua, do mải xem một bộ phim yêu thích, bạn đã quên kiểm tra lại file khiến bản in bị thiếu toàn bộ phần phụ lục quan trọng và sáng nay nhóm bị thầy giáo trừ điểm nặng. Khi thầy hỏi nguyên nhân, một thành viên trong nhóm đỡ lời: "Chắc do máy in trường bị lỗi kỹ thuật đấy thầy". Thầy giáo gật đầu định bỏ qua lỗi này.',
    coreQuestion: 'Trong khoảnh khắc đó, bạn sẽ lựa chọn hành xử như thế nào?',
    suggestedOptions: [
      {
        id: 'opt-a',
        text: 'Dũng cảm đứng lên xin lỗi thầy giáo và các bạn trong nhóm, thẳng thắn nhận đó là do sự bất cẩn cá nhân của mình chứ không phải do máy in, và xin phép nộp bổ sung ngay trong ngày.',
        perspectiveAngle: 'Đề cao giá trị trung thực tuyệt đối, dũng cảm nhận lãnh trách nhiệm cá nhân và không để sự dối trá che đậy lỗi lầm.'
      },
      {
        id: 'opt-b',
        text: 'Im lặng chấp nhận lời giải thích của bạn để nhóm không bị trừ thêm điểm trước lớp, nhưng ngay sau giờ học sẽ gặp riêng thầy giáo để nói sự thật và xin nhận hình thức trừ điểm cá nhân.',
        perspectiveAngle: 'Bảo vệ danh dự tập thể trước đám đông nhưng vẫn giữ vững sự liêm chính và trách nhiệm cá nhân với người hướng dẫn.'
      },
      {
        id: 'opt-c',
        text: 'Nhận lỗi chân thành với các thành viên trong nhóm sau giờ học, tự nguyện nhận trực nhật thay cho các bạn một tuần và chủ động hoàn thành phần in bổ sung chu đáo.',
        perspectiveAngle: 'Khiêm tốn sửa sai với đồng đội, bù đắp thiệt hại bằng hành động cụ thể và rút ra bài học sâu sắc về tính kỷ luật.'
      },
      {
        id: 'opt-d',
        text: 'Gặp bạn đã nói đỡ cho mình để cảm ơn lòng tốt của bạn, nhưng giải thích rằng bạn muốn sống ngay thẳng để tâm hồn được thanh thản.',
        perspectiveAngle: 'Tôn trọng lòng tốt của người khác nhưng kiên định với chuẩn mực đạo đức và sự tự trọng của bản thân.'
      }
    ],
    allowCustomSolution: true,
    possibleValues: ['trung-thuc', 'trach-nhiem', 'khiem-ton', 'ton-trong', 'tu-do']
  },
  {
    id: 'sit-39',
    title: 'Khi cảm thấy mình phải chạy theo người khác để không bị tụt lại',
    category: 'Bản thân và phát triển cá nhân',
    difficulty: 'Cơ bản',
    context: 'Quan sát mạng xã hội và đời sống học đường hàng ngày',
    story: 'Lướt mạng xã hội, bạn thấy bạn bè cùng trang lứa liên tục khoe bảng điểm IELTS cao, chứng nhận hoạt động ngoại khóa dày đặc, giải thưởng sáng tạo và những món đồ công nghệ đắt tiền. Nhìn lại mình với nhịp sống bình thường, bạn cảm thấy lo âu, tự ti và có thôi thúc phải đăng ký thật nhiều lớp học thêm và mua sắm theo trào lưu chỉ để chứng minh mình không thua kém.',
    coreQuestion: 'Bạn làm cách nào để giải phóng bản thân khỏi áp lực so sánh độc hại này?',
    suggestedOptions: [
      {
        id: 'opt-a',
        text: 'Tạm thời giảm bớt thời gian dùng mạng xã hội, dành không gian tĩnh lặng để lập danh sách những thế mạnh và mục tiêu thực sự phù hợp với năng lực và sở thích của riêng mình.',
        perspectiveAngle: 'Thực hành lối sống tự do nội tâm, tập trung phát triển cá nhân theo nhịp độ tự nhiên thay vì bị cuốn vào cuộc đua vô tận.'
      },
      {
        id: 'opt-b',
        text: 'Nhìn nhận những thành tích của bạn bè như một nguồn cảm hứng tích cực, chân thành chúc mừng bạn và tự hỏi: "Mình có thể học hỏi phương pháp nỗ lực nào từ bạn ấy?".',
        perspectiveAngle: 'Khiêm tốn học hỏi, chuyển hóa sự đố kỵ thành động lực hoàn thiện bản thân một cách lành mạnh.'
      },
      {
        id: 'opt-c',
        text: 'Tập thói quen biết ơn và trân trọng những niềm vui giản dị mỗi ngày: một cuốn sách hay, sức khỏe tốt và những bữa cơm đầm ấm bên gia đình.',
        perspectiveAngle: 'Nuôi dưỡng giá trị giản dị và hạnh phúc bền vững, hiểu rằng giá trị con người không đo bằng ánh hào nhoáng bên ngoài.'
      },
      {
        id: 'opt-d',
        text: 'Tâm sự với một người bạn thân hoặc thầy cô để lắng nghe một góc nhìn khách quan về giá trị riêng biệt mà bản thân bạn đang sở hữu.',
        perspectiveAngle: 'Tìm kiếm sự kết nối chân thật, nhận diện rõ nét bản sắc cá nhân và giải tỏa nỗi sợ bị tụt lại phía sau.'
      }
    ],
    allowCustomSolution: true,
    possibleValues: ['hanh-phuc', 'gian-di', 'tu-do', 'khiem-ton', 'yeu-thuong']
  },
  {
    id: 'sit-40',
    title: 'Dám nói “không” trước một lời đề nghị khiến mình khó xử',
    category: 'Bản thân và phát triển cá nhân',
    difficulty: 'Nâng cao',
    context: 'Tình huống sinh hoạt nhóm bạn thân sau giờ học',
    story: 'Một người bạn thân trong nhóm nài nỉ bạn cho mượn tài khoản học tập cá nhân có thông tin riêng tư và bài làm đã chuẩn bị kỹ lưỡng của bạn để bạn ấy chép nộp đối phó cho giáo viên. Bạn ấy dọa: "Tụi mình chơi thân bao lâu nay mà chuyện nhỏ này cậu cũng tiếc sao?". Bạn biết việc cho chép bài vừa vi phạm quy chế vừa khiến bạn ấy ỷ lại, nhưng bạn sợ từ chối sẽ làm rạn nứt tình bạn.',
    coreQuestion: 'Bạn sẽ thiết lập ranh giới cá nhân như thế nào để vừa bảo vệ nguyên tắc vừa tôn trọng bạn bè?',
    suggestedOptions: [
      {
        id: 'opt-a',
        text: 'Nhìn thẳng vào mắt bạn, nhẹ nhàng nhưng dứt khoát từ chối việc cho chép bài, đồng thời đề nghị dành 1 tiếng buổi tối để hướng dẫn bạn tự làm bài theo cách của bạn ấy.',
        perspectiveAngle: 'Tôn trọng giới hạn cá nhân, trung thực với quy tắc đạo đức và thể hiện tình yêu thương bằng sự hỗ trợ có trách nhiệm.'
      },
      {
        id: 'opt-b',
        text: 'Thành thật chia sẻ nỗi lo lắng của mình: "Nếu tớ cho cậu chép, cả hai đứa mình đều có thể bị kỷ luật và tớ không muốn tình bạn của chúng mình bị tổn hại vì việc này".',
        perspectiveAngle: 'Giao tiếp chân thành dựa trên sự thấu cảm, giúp đối phương hiểu rõ hậu quả thay vì áp đặt phán xét.'
      },
      {
        id: 'opt-c',
        text: 'Kiên quyết giữ vững câu trả lời "Không" và chấp nhận việc bạn có thể giận hờn tạm thời, tin rằng tình bạn chân chính sẽ vượt qua được ranh giới đúng đắn này.',
        perspectiveAngle: 'Bản lĩnh tự do nội tâm, dám chịu trách nhiệm với quyết định của mình và không để sự thao túng cảm xúc dẫn dắt.'
      },
      {
        id: 'opt-d',
        text: 'Gợi ý bạn liên hệ giáo viên xin gia hạn thêm thời gian nộp bài vì lý do cá nhân, sẵn sàng đi cùng bạn để động viên bạn tự giác nhận thiếu sót.',
        perspectiveAngle: 'Hỗ trợ bạn giải quyết tận gốc vấn đề theo hướng chính trực, khích lệ bạn chịu trách nhiệm với việc học tập.'
      }
    ],
    allowCustomSolution: true,
    possibleValues: ['tu-do', 'ton-trong', 'trach-nhiem', 'trung-thuc', 'yeu-thuong']
  },

  // =========================================================================
  // CHỦ ĐỀ 7: MÔI TRƯỜNG VÀ THIÊN NHIÊN 🌱 (#41 - #45)
  // Khám phá trách nhiệm của mỗi cá nhân đối với môi trường, cách cân bằng lợi ích riêng với lợi ích chung và thái độ trước những vấn đề môi trường trong cuộc sống.
  // =========================================================================
  {
    id: 'sit-41',
    title: 'Khi mọi người đều xả rác và mình cũng muốn làm theo',
    category: 'Môi trường và thiên nhiên',
    difficulty: 'Cơ bản',
    context: 'Sau buổi xem bắn pháo hoa lễ hội tại quảng trường lớn',
    story: 'Lễ hội kết thúc, hàng nghìn người bắt đầu rời khỏi quảng trường để lại một bãi chiến trường rác thải ngập ngụa vỏ hộp, ly nhựa và túi ni-lông. Nhóm bạn đi cùng bạn tiện tay vứt luôn ly trà sữa xuống mặt đường và giục: "Vứt đại đi cậu, ai cũng xả kìa, có công nhân vệ sinh dọn hết thôi, cầm theo chi cho bẩn tay!". Bạn đang cầm trên tay chiếc ly rỗng và thùng rác gần nhất đang cách đó khoảng 100 mét đông đúc.',
    coreQuestion: 'Bạn sẽ lựa chọn hành vi nào khi áp lực tiện lợi và tâm lý đám đông đang bủa vây?',
    suggestedOptions: [
      {
        id: 'opt-a',
        text: 'Kiên quyết giữ ly rác trên tay, đi bộ đến thùng rác cách 100 mét để bỏ vào đúng nơi quy định dù phải tốn thêm vài phút.',
        perspectiveAngle: 'Làm chủ hành vi bản thân, không thỏa hiệp với cái xấu của đám đông và kiên định với tinh thần trách nhiệm công dân.'
      },
      {
        id: 'opt-b',
        text: 'Vừa mang rác của mình đi bỏ vừa nhẹ nhàng rủ các bạn trong nhóm: "Tụi mình gom lại bỏ chung một lần cho sạch, để cô chú lao công đỡ vất vả đêm nay nhé!".',
        perspectiveAngle: 'Lan tỏa tinh thần trách nhiệm và lòng thấu cảm, dùng hành động đẹp để cảm hóa bạn bè thay vì phán xét gay gắt.'
      },
      {
        id: 'opt-c',
        text: 'Bỏ rác vào balo hoặc túi xách cá nhân để mang về nhà phân loại và xử lý nếu thùng rác công cộng đã quá tải.',
        perspectiveAngle: 'Chủ động, tự giác tuyệt đối trong việc bảo vệ môi trường công cộng và thực hành lối sống văn minh.'
      },
      {
        id: 'opt-d',
        text: 'Nán lại cùng một vài nhóm tình nguyện viên đang gom rác tại khu vực quảng trường để hỗ trợ dọn dẹp thêm 15 phút.',
        perspectiveAngle: 'Tinh thần tương thân tương ái, hành động vì lợi ích cộng đồng và sự tôn trọng sâu sắc với không gian chung.'
      }
    ],
    allowCustomSolution: true,
    possibleValues: ['trach-nhiem', 'tu-do', 'trung-thuc', 'hop-tac', 'yeu-thuong']
  },
  {
    id: 'sit-42',
    title: 'Lựa chọn sự tiện lợi cá nhân hay bảo vệ môi trường?',
    category: 'Môi trường và thiên nhiên',
    difficulty: 'Nâng cao',
    context: 'Thói quen ăn sáng và mua sắm đồ uống hàng ngày của học sinh',
    story: 'Mỗi buổi sáng vội đi học, việc mua đồ ăn nhanh đựng trong hộp xốp và ly nhựa dùng một lần kèm ống hút ni-lông chỉ mất 1 phút tiện lợi. Nếu mang hộp cơm cá nhân và bình nước giữ nhiệt từ nhà, bạn phải mất công chuẩn bị từ tối, dậy sớm rửa dọn và mang vác cồng kềnh trong cặp sách. Bạn bè xung quanh bạn hầu hết đều chọn sự tiện lợi của đồ nhựa dùng một lần.',
    coreQuestion: 'Làm thế nào để bạn cân bằng giữa sự tiện lợi của cuộc sống hiện đại và lối sống có trách nhiệm với thiên nhiên?',
    suggestedOptions: [
      {
        id: 'opt-a',
        text: 'Kiên trì mang bình nước cá nhân và hộp đựng từ nhà, coi việc chuẩn bị mỗi sáng là thói quen rèn luyện kỷ luật sống giản dị và tự chăm sóc sức khỏe.',
        perspectiveAngle: 'Thực hành lối sống giản dị, kiên định giảm thiểu rác thải nhựa và chịu trách nhiệm với dấu chân carbon của chính mình.'
      },
      {
        id: 'opt-b',
        text: 'Khi mua đồ ăn sáng bên ngoài, chủ động mang theo túi vải cá nhân và từ chối lấy ống hút nhựa, túi ni-lông nhỏ kèm theo nếu không thực sự cần thiết.',
        perspectiveAngle: 'Thực tế, linh hoạt cắt giảm rác thải trong khả năng mà không tạo áp lực quá tải lên sinh hoạt hàng ngày.'
      },
      {
        id: 'opt-c',
        text: 'Góp ý nhẹ nhàng với các quán ăn gần trường về việc sử dụng hộp bã mía hoặc giảm bớt bao bì ni-lông thừa cho học sinh.',
        perspectiveAngle: 'Mở rộng tầm ảnh hưởng, hợp tác với cộng đồng kinh doanh địa phương vì mục tiêu phát triển bền vững.'
      },
      {
        id: 'opt-d',
        text: 'Rủ nhóm bạn thân cùng lập thử thách "Tuần lễ nói không với đồ nhựa một lần" để tạo động lực thi đua vui vẻ trong lớp.',
        perspectiveAngle: 'Tận dụng sức mạnh hợp tác và năng lượng tập thể để biến thói quen xanh thành niềm vui chung.'
      }
    ],
    allowCustomSolution: true,
    possibleValues: ['trach-nhiem', 'gian-di', 'hop-tac', 'tu-do', 'hanh-phuc']
  },
  {
    id: 'sit-43',
    title: 'Khi nỗ lực bảo vệ môi trường của mình bị người khác xem nhẹ',
    category: 'Môi trường và thiên nhiên',
    difficulty: 'Cơ bản',
    context: 'Hoạt động phân loại rác tại hành lang lớp học',
    story: 'Bạn rất tỉ mỉ phân loại rác thải tái chế (vỏ chai nhựa, giấy vụn) và rác hữu cơ vào đúng các thùng quy định tại trường, đồng thời thường xuyên nhặt rác vương vãi trên bồn hoa sân trường. Một nhóm bạn cùng lớp nhìn thấy liền cười cợt, mỉa mai: "Làm màu thế cậu ơi, có nhặt sạch được cả trường đâu mà làm ra vẻ siêu nhân!". Lời nói đó làm bạn cảm thấy chạnh lòng và tổn thương.',
    coreQuestion: 'Bạn sẽ giữ vững động lực hành động tích cực này ra sao trước những lời gièm pha?',
    suggestedOptions: [
      {
        id: 'opt-a',
        text: 'Mỉm cười bình thản tiếp tục công việc của mình, thầm nhủ mình làm vì trách nhiệm với môi trường và lương tâm chứ không phải để mong cầu lời khen của người khác.',
        perspectiveAngle: 'Khiêm tốn, bình an nội tâm, giữ vững sự tự do tư tưởng và kiên định với giá trị sống chân chính.'
      },
      {
        id: 'opt-b',
        text: 'Đáp lại một cách hòa nhã, vui vẻ: "Mỗi người làm một chút cho trường mình sạch hơn thôi bạn, có gì đâu nè!", không để sự tiêu cực kéo mình xuống.',
        perspectiveAngle: 'Ứng xử hòa bình, thấu cảm, không đôi co gay gắt mà lan tỏa năng lượng tích cực.'
      },
      {
        id: 'opt-c',
        text: 'Chia sẻ ngắn gọn trong giờ sinh hoạt lớp về ý nghĩa của việc phân loại rác tại nguồn và kêu gọi lớp cùng thành lập quỹ gom giấy vụn gây quỹ từ thiện.',
        perspectiveAngle: 'Biến lời hoài nghi thành hành động tập thể có ý nghĩa, thúc đẩy tinh thần hợp tác và trách nhiệm chung.'
      },
      {
        id: 'opt-d',
        text: 'Tìm kiếm sự đồng điệu bằng cách tham gia vào câu lạc bộ Môi trường Xanh của trường để cùng những người bạn chung chí hướng lan tỏa việc tốt.',
        perspectiveAngle: 'Xây dựng môi trường đồng hành lành mạnh, bảo vệ ngọn lửa nhiệt huyết và niềm hạnh phúc cống hiến.'
      }
    ],
    allowCustomSolution: true,
    possibleValues: ['trach-nhiem', 'khiem-ton', 'hanh-phuc', 'hoa-binh', 'khoan-dung']
  },
  {
    id: 'sit-44',
    title: 'Có nên lên tiếng khi thấy người khác phá hoại không gian công cộng?',
    category: 'Môi trường và thiên nhiên',
    difficulty: 'Nâng cao',
    context: 'Tại công viên vườn hoa công cộng của thành phố',
    story: 'Đang ngồi đọc sách ở công viên, bạn chứng kiến một nhóm thanh niên đang trèo lên bẻ các cành hoa anh đào đang nở rộ để chụp ảnh sống ảo, thậm chí còn khắc tên bậy lên thân cây cổ thụ và vứt tàn thuốc lá xuống thảm cỏ xanh. Xung quanh có nhiều người nhìn thấy nhưng ai nấy đều e ngại và lờ đi vì sợ bị nhóm thanh niên kia gây sự.',
    coreQuestion: 'Bạn sẽ làm gì để bảo vệ không gian chung mà vẫn đảm bảo an toàn cho bản thân?',
    suggestedOptions: [
      {
        id: 'opt-a',
        text: 'Bình tĩnh tiến đến gần với thái độ lịch sự, nhẹ nhàng nhắc khéo: "Các anh ơi, hoa ở đây trồng để mọi người cùng ngắm, mình bẻ cành cây thì hoa chóng tàn tiếc lắm ạ".',
        perspectiveAngle: 'Dũng cảm lên tiếng bảo vệ tài sản chung với thái độ tôn trọng, đối thoại hòa nhã và chừng mực.'
      },
      {
        id: 'opt-b',
        text: 'Nhanh chóng di chuyển đến trạm bảo vệ công viên hoặc gọi cho ban quản lý để các chú bảo vệ có thẩm quyền ra can thiệp và xử lý kịp thời.',
        perspectiveAngle: 'Hành động thông minh, có trách nhiệm bảo vệ an toàn cho bản thân và sử dụng đúng quy trình kỷ cương xã hội.'
      },
      {
        id: 'opt-c',
        text: 'Lấy điện thoại chụp lại hình ảnh hành vi vi phạm từ xa và gửi cho hòm thư phản ánh đô thị của thành phố để xử phạt theo quy định.',
        perspectiveAngle: 'Sử dụng công cụ văn minh, kiên quyết bài trừ hành vi phá hoại môi trường công cộng một cách an toàn.'
      },
      {
        id: 'opt-d',
        text: 'Chờ nhóm thanh niên rời đi, cùng vài người xung quanh đến nhặt tàn thuốc và thu dọn những cành hoa gãy để trả lại sự sạch đẹp cho công viên.',
        perspectiveAngle: 'Hành động hòa bình, âm thầm bù đắp tổn thương cho thiên nhiên và khơi gợi ý thức tự giác từ những người xung quanh.'
      }
    ],
    allowCustomSolution: true,
    possibleValues: ['trach-nhiem', 'ton-trong', 'hoa-binh', 'tu-do', 'trung-thuc']
  },
  {
    id: 'sit-45',
    title: 'Khi lợi ích kinh tế mâu thuẫn với việc bảo vệ thiên nhiên',
    category: 'Môi trường và thiên nhiên',
    difficulty: 'Chuyên sâu',
    context: 'Dự án hội chợ ẩm thực gây quỹ từ thiện của trường học',
    story: 'Lớp bạn đang chuẩn bị mở một gian hàng trà sữa và đồ ăn vặt trong Hội chợ Xuân để gây quỹ giúp đỡ các em nhỏ vùng cao. Nếu sử dụng toàn bộ ly nhựa, muỗng nhựa và túi ni-lông giá rẻ, gian hàng của lớp sẽ tiết kiệm được 2 triệu đồng chi phí để đóng góp thêm cho quỹ từ thiện. Ngược lại, nếu dùng ly giấy phân hủy sinh học và túi cói thân thiện với môi trường, chi phí sẽ đội lên và số tiền từ thiện quyên góp được sẽ giảm đi đáng kể.',
    coreQuestion: 'Làm thế nào để đưa ra một quyết định hài hòa giữa mục tiêu từ thiện và trách nhiệm bảo vệ môi trường?',
    suggestedOptions: [
      {
        id: 'opt-a',
        text: 'Đề xuất phương án sáng tạo: khuyến khích người mua tự mang ly cá nhân đến sẽ được giảm giá 10%, vừa bảo vệ môi trường vừa tạo hiệu ứng lan tỏa lối sống xanh.',
        perspectiveAngle: 'Hợp tác sáng tạo, dung hòa lợi ích kinh tế và trách nhiệm sinh thái bằng chính sách khuyến khích văn minh.'
      },
      {
        id: 'opt-b',
        text: 'Kiên quyết chọn vật liệu thân thiện với môi trường, chấp nhận số tiền quỹ có thể giảm đi một chút nhưng giữ đúng thông điệp phát triển nhân văn trọn vẹn.',
        perspectiveAngle: 'Trách nhiệm nhất quán, hiểu rằng việc giúp đỡ con người không thể đánh đổi bằng việc làm tổn hại mẹ thiên nhiên.'
      },
      {
        id: 'opt-c',
        text: 'Họp toàn lớp để cùng nhau nhận thêm công việc làm đồ thủ công tái chế bán kèm nhằm bù đắp vào phần chi phí chênh lệch của bao bì xanh.',
        perspectiveAngle: 'Tinh thần đoàn kết tập thể, sẵn sàng dấn thân bỏ thêm công sức để bảo vệ cả hai mục tiêu tốt đẹp.'
      },
      {
        id: 'opt-d',
        text: 'Tìm kiếm nhà tài trợ là các cơ sở bao bì sinh học địa phương hỗ trợ giá ưu đãi cho dự án từ thiện của học sinh.',
        perspectiveAngle: 'Chủ động kết nối nguồn lực xã hội, thể hiện tư duy hợp tác cộng đồng hiệu quả và bền vững.'
      }
    ],
    allowCustomSolution: true,
    possibleValues: ['trach-nhiem', 'hop-tac', 'doan-ket', 'gian-di', 'tu-do']
  },

  // =========================================================================
  // CHỦ ĐỀ : TIÊU DÙNG, TIỀN BẠC VÀ GIÁ TRỊ VẬT CHẤT (#46 - #50)
  // Khám phá cách mỗi người đưa ra lựa chọn liên quan đến tiền bạc, nhu cầu vật chất, sự công bằng và trách nhiệm với người khác.
  // =========================================================================
  {
    id: 'sit-46',
    title: 'Khi cảm thấy mình phải mua món đồ đang được nhiều bạn yêu thích',
    category: 'Tiêu dùng, tiền bạc và giá trị vật chất',
    difficulty: 'Cơ bản',
    context: 'Giờ ra chơi và những cuộc bàn tán về món đồ phụ kiện/công nghệ thịnh hành trong lớp',
    story: 'Gần đây trong lớp bạn rộ lên trào lưu mua một chiếc vòng đeo tay phát sáng thông minh thế hệ mới. Hầu hết các bạn trong nhóm chơi thân đều đã sở hữu và giờ ra chơi nào cũng tụ tập khoe các tính năng mới. Bạn cũng rất thích món đồ này và muốn mua để cùng hòa nhập với nhóm, nhưng bạn biết rõ món đồ này không thực sự cần thiết cho việc học và giá của nó sẽ làm cạn kiệt toàn bộ số tiền tiết kiệm ăn sáng mà bố mẹ cho bạn trong suốt 3 tháng qua.',
    coreQuestion: 'Làm thế nào để phân biệt giữa nhu cầu thực tế và mong muốn được bạn bè công nhận?',
    suggestedOptions: [
      {
        id: 'opt-a',
        text: 'Quyết định không mua, thầm nhắc nhở bản thân rằng giá trị của một người bạn không nằm ở món đồ họ đeo trên tay mà ở sự chân thành khi gắn bó.',
        perspectiveAngle: 'Thực hành lối sống giản dị, tự do nội tâm và không để áp lực trào lưu dẫn dắt chi tiêu.'
      },
      {
        id: 'opt-b',
        text: 'Vẫn vui vẻ tham gia trò chuyện cùng các bạn và chân thành khen món đồ của bạn bè, thoải mái chia sẻ rằng mình đang ưu tiên tiết kiệm tiền cho mục tiêu khác.',
        perspectiveAngle: 'Tự tin, khiêm tốn và cởi mở, không mặc cảm tự ti khi không chạy theo vật chất.'
      },
      {
        id: 'opt-c',
        text: 'Đặt ra một thử thách chờ đợi 30 ngày: nếu sau 1 tháng mình vẫn thấy thực sự hữu ích thì mới lên kế hoạch làm thêm việc nhà hoặc tích lũy để mua.',
        perspectiveAngle: 'Kiểm soát cảm xúc bốc đồng, rèn luyện tính kiên nhẫn và trách nhiệm tài chính cá nhân.'
      },
      {
        id: 'opt-d',
        text: 'Xin bố mẹ mua cho bằng được vì sợ nếu không có thì mình sẽ bị "lạc lõng" và bị nhóm bạn thân dần dần cô lập.',
        perspectiveAngle: 'Ưu tiên cảm giác thuộc về tập thể, nhưng có thể tạo gánh nặng tài chính không đáng có cho gia đình.'
      }
    ],
    allowCustomSolution: true,
    possibleValues: ['gian-di', 'tu-do', 'hanh-phuc', 'khiem-ton', 'trung-thuc']
  },
  {
    id: 'sit-47',
    title: 'Khi được trả lại nhiều tiền hơn số tiền mình đáng nhận',
    category: 'Tiêu dùng, tiền bạc và giá trị vật chất',
    difficulty: 'Cơ bản',
    context: 'Tại quầy căng-tin đông đúc của trường trong giờ giải lao',
    story: 'Trong giờ ra chơi 15 phút, quầy căng-tin trường học chật kín học sinh chen nhau mua nước và bánh mì. Bác bán hàng vừa làm bánh vừa tính tiền nên rất tất bật và mệt mỏi. Khi bạn đưa tờ 20.000 đồng để mua chai sữa đậu nành 10.000 đồng, bác bán hàng do vội vàng đã thối lại cho bạn một tờ 50.000 đồng và một tờ 10.000 đồng (nhầm tờ 20.000 thành 50.000). Xung quanh bạn bè đang hối hả mua hàng và không ai hay biết sự nhầm lẫn này.',
    coreQuestion: 'Bạn sẽ lựa chọn hành động như thế nào giữa lợi ích cá nhân trước mắt và sự trung thực?',
    suggestedOptions: [
      {
        id: 'opt-a',
        text: 'Lập tức đứng nán lại quầy, đợi bác bán hàng ngơi tay một chút rồi lễ phép đưa lại tờ 50.000 đồng và giải thích: "Bác ơi, bác thối nhầm thừa tiền cho cháu rồi ạ!".',
        perspectiveAngle: 'Hành động trung thực tự giác, thấu cảm với sự vất vả của người lao động và bảo vệ phẩm giá bản thân.'
      },
      {
        id: 'opt-b',
        text: 'Cầm số tiền đó rời đi và tự nhủ đây là sự may mắn ngẫu nhiên, số tiền thừa này sẽ giúp mình có thêm bữa ăn vặt thoải mái cùng bạn bè.',
        perspectiveAngle: 'Bị cám dỗ bởi lợi ích vật chất tức thời, bỏ qua nguyên tắc đạo đức khi không có người giám sát.'
      },
      {
        id: 'opt-c',
        text: 'Dùng số tiền thừa đó để mua thêm đồ ăn chia cho các bạn có hoàn cảnh khó khăn hơn trong lớp để tự an ủi lương tâm rằng mình đã làm việc tốt.',
        perspectiveAngle: 'Tìm cách hợp lý hóa hành vi sai lầm bằng một mục đích có vẻ tốt đẹp, né tránh sự trung thực căn bản.'
      },
      {
        id: 'opt-d',
        text: 'Sau giờ học khi vắng khách, quay lại quầy căng-tin gửi trả lại tiền cho bác bán hàng và xin lỗi vì lúc nãy đông người quá chưa kịp gửi ngay.',
        perspectiveAngle: 'Trách nhiệm sửa chữa sai sót, khiêm tốn nhận thức và giải tỏa gánh nặng lương tâm.'
      }
    ],
    allowCustomSolution: true,
    possibleValues: ['trung-thuc', 'trach-nhiem', 'khiem-ton', 'yeu-thuong', 'ton-trong']
  },
  {
    id: 'sit-48',
    title: 'Khi một người bạn muốn mượn đồ nhưng lần trước vẫn chưa trả',
    category: 'Tiêu dùng, tiền bạc và giá trị vật chất',
    difficulty: 'Nâng cao',
    context: 'Đầu giờ thực hành Mỹ thuật và Công nghệ',
    story: 'Chuẩn bị vào tiết học thực hành vẽ tranh màu nước, một người bạn ngồi bàn trên quay xuống nài nỉ mượn hộp màu vẽ cao cấp mà bạn vừa được tặng dịp sinh nhật. Bạn nhớ rõ hai tuần trước, bạn ấy từng mượn bộ compa đắt tiền của bạn và đến nay vẫn chưa trả dù bạn đã nhắc khéo hai lần, thậm chí hộp compa lần trước bị gãy mất một đầu kim. Bạn muốn giúp bạn có đồ dùng học tập nhưng cũng rất lo hộp màu của mình sẽ bị làm hỏng hoặc thất lạc.',
    coreQuestion: 'Làm thế nào để thiết lập ranh giới bảo vệ tài sản cá nhân mà không làm tổn thương tình bạn?',
    suggestedOptions: [
      {
        id: 'opt-a',
        text: 'Thẳng thắn nhưng hòa nhã trao đổi: "Tớ sẵn sàng để cậu dùng chung hộp màu với tớ tại bàn trong giờ này, nhưng hết giờ tớ xin phép cất lại nhé. Nhân tiện bộ compa hôm trước cậu mang trả tớ chưa nè?".',
        perspectiveAngle: 'Vừa tôn trọng ranh giới tài sản cá nhân vừa giữ tinh thần hợp tác hỗ trợ bạn bè có chừng mực.'
      },
      {
        id: 'opt-b',
        text: 'Bằng lòng cho bạn mượn mang về bàn, thầm chấp nhận rủi ro có thể bị hỏng chỉ vì sợ nếu từ chối thì bạn bè sẽ cho rằng mình ích kỷ, ki bo.',
        perspectiveAngle: 'Cả nể, sợ xung đột, chưa dám chịu trách nhiệm bảo vệ tài sản được gia đình tin tưởng giao phó.'
      },
      {
        id: 'opt-c',
        text: 'Dứt khoát từ chối và nói rõ lý do bạn ấy hay quên trả đồ và làm hỏng đồ khiến bạn không còn đủ tin tưởng để cho mượn nữa.',
        perspectiveAngle: 'Trung thực, rõ ràng nhưng cách truyền đạt có thể hơi gay gắt, dễ gây căng thẳng cảm xúc.'
      },
      {
        id: 'opt-d',
        text: 'Hỏi bạn xem bạn đang thiếu những màu nào và chia sẻ bớt một vài tuýp màu đơn lẻ cho bạn dùng tạm trong tiết học.',
        perspectiveAngle: 'Linh hoạt, thể hiện lòng tốt bằng giải pháp an toàn cho cả hai bên.'
      }
    ],
    allowCustomSolution: true,
    possibleValues: ['ton-trong', 'trach-nhiem', 'khoan-dung', 'trung-thuc', 'hop-tac']
  },
  {
    id: 'sit-49',
    title: 'Khi cả nhóm phải đóng góp cùng một số tiền dù hoàn cảnh khác nhau',
    category: 'Tiêu dùng, tiền bạc và giá trị vật chất',
    difficulty: 'Nâng cao',
    context: 'Buổi họp nhóm bàn về kế hoạch tổ chức liên hoan cuối kỳ',
    story: 'Nhóm 6 bạn họp nhau để chuẩn bị liên hoan chia tay cuối năm. Mấy bạn có điều kiện kinh tế khá giả đề xuất mỗi người đóng 150.000 đồng để đặt tiệc pizza và trà sữa thương hiệu lớn cho "sang chảnh". Tuy nhiên, trong nhóm có một bạn gia đình rất khó khăn, bố mẹ làm lao động tự do và 150.000 đồng là số tiền ăn cả tuần của bạn ấy. Bạn ấy ngồi im lặng cúi gầm mặt, vẻ mặt đầy bối rối và tự ti nhưng không dám cất tiếng phản đối.',
    coreQuestion: 'Làm thế nào để xây dựng sự công bằng thực chất và thấu cảm trong tập thể?',
    suggestedOptions: [
      {
        id: 'opt-a',
        text: 'Lên tiếng đề xuất phương án thay thế: cả nhóm cùng mua nguyên liệu về nhà một bạn tự làm đồ ăn vặt và pha trà trái cây, vừa ấm cúng, vừa tiết kiệm chi phí chỉ còn 30.000 đồng/người.',
        perspectiveAngle: 'Tôn trọng hoàn cảnh mọi thành viên, hợp tác sáng tạo và nuôi dưỡng tình bạn giản dị, bình đẳng.'
      },
      {
        id: 'opt-b',
        text: 'Chủ động bàn riêng với nhóm bạn khá giả để các bạn tự nguyện đóng góp phần lớn hơn dưới hình thức quỹ chung kín đáo, không để bạn khó khăn phải ngại ngùng.',
        perspectiveAngle: 'Yêu thương, tế nhị, thấu cảm và bảo vệ lòng tự trọng của bạn bè một cách kín đáo.'
      },
      {
        id: 'opt-c',
        text: 'Đồng ý với mức 150.000 đồng vì cho rằng đây là hoạt động tập thể tự nguyện, ai không tham gia được thì có thể ở nhà.',
        perspectiveAngle: 'Cứng nhắc theo nguyên tắc số đông, thiếu sự cảm thông với những mảnh đời xung quanh.'
      },
      {
        id: 'opt-d',
        text: 'Tổ chức biểu quyết kín về mức chi phí phù hợp với tất cả mọi người, lấy mức chi phí thấp nhất mà tất cả đều thoải mái đóng góp làm chuẩn.',
        perspectiveAngle: 'Dân chủ, tôn trọng tiếng nói bình đẳng của mọi thành viên trong tập thể.'
      }
    ],
    allowCustomSolution: true,
    possibleValues: ['ton-trong', 'hop-tac', 'khoan-dung', 'yeu-thuong', 'gian-di']
  },
  {
    id: 'sit-50',
    title: 'Khi giúp đỡ người khác nhưng việc giúp đỡ được công khai và khen thưởng',
    category: 'Tiêu dùng, tiền bạc và giá trị vật chất',
    difficulty: 'Chuyên sâu',
    context: 'Phong trào quyên góp ủng hộ học sinh có hoàn cảnh khó khăn của trường',
    story: 'Đoàn trường phát động phong trào "Nuôi heo đất giúp bạn vượt khó". Bạn đã dành dụm được một khoản tiền tiết kiệm cá nhân có ý nghĩa và dự định ủng hộ. Tuy nhiên, nhà trường thông báo danh sách và số tiền quyên góp của từng bạn sẽ được đọc to trước cờ và dán lên bảng tin thi đua của trường để tuyên dương. Bạn cảm thấy băn khoăn: liệu việc công khai rầm rộ như vậy có vô tình làm người nhận hỗ trợ cảm thấy mặc cảm, và động lực của người cho đi có bị biến thành sự khoe khoang hay không?',
    coreQuestion: 'Ý nghĩa thực sự của lòng nhân ái nằm ở đâu khi đối diện với sự tôn vinh bên ngoài?',
    suggestedOptions: [
      {
        id: 'opt-a',
        text: 'Vẫn tham gia ủng hộ vào quỹ chung nhưng xin phép ghi ẩn danh hoặc đại diện tập thể lớp, thầm nhủ niềm vui giúp đỡ người khác đến từ bên trong chứ không phải từ tràng pháo tay.',
        perspectiveAngle: 'Khiêm tốn, thuần khiết trong động cơ thiện nguyện và tôn trọng sự tự do tâm hồn của cả người cho lẫn người nhận.'
      },
      {
        id: 'opt-b',
        text: 'Tham gia ủng hộ công khai với tâm thế cởi mở, xem việc tuyên dương như một cách lan tỏa năng lượng tích cực để khích lệ nhiều bạn học khác cùng chung tay làm việc tốt.',
        perspectiveAngle: 'Hiểu được giá trị của việc lan tỏa điều tốt đẹp trong cộng đồng mà không đánh mất sự chân thành cá nhân.'
      },
      {
        id: 'opt-c',
        text: 'Chọn cách dùng số tiền đó để trực tiếp giúp đỡ một người bạn đang cần bằng những việc làm thiết thực, kín đáo hàng ngày như tặng sách cũ, chia sẻ đồ dùng học tập.',
        perspectiveAngle: 'Yêu thương gắn liền với sự tinh tế, bảo vệ phẩm giá của người nhận một cách trọn vẹn.'
      },
      {
        id: 'opt-d',
        text: 'Góp ý chân thành với thầy cô trong hòm thư đoàn trường về việc nên công khai tổng số tiền quyên góp của tập thể thay vì xướng tên số tiền cụ thể của từng cá nhân.',
        perspectiveAngle: 'Trách nhiệm công dân học đường, hướng đến một văn hóa thiện nguyện nhân văn và bình đẳng.'
      }
    ],
    allowCustomSolution: true,
    possibleValues: ['yeu-thuong', 'khiem-ton', 'tu-do', 'trach-nhiem', 'ton-trong']
  }
];
