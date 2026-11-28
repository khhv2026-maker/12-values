export type DebateScenarioCategory =
  | 'Trường học'
  | 'Tình bạn'
  | 'Gia đình'
  | 'Mạng xã hội'
  | 'Cộng đồng'
  | 'Đạo đức & Lựa chọn cá nhân';

export interface DebateScenario {
  id: string;
  category: DebateScenarioCategory;
  title: string;
  situation: string;
  team1Stance: string;
  team2Stance: string;
  values: string[];
}

export const DEBATE_SCENARIO_BANK: DebateScenario[] = [
  // === 1. TRƯỜNG HỌC ===
  {
    id: 'deb-01',
    category: 'Trường học',
    title: 'Can ngăn trực tiếp hay quay bằng chứng khi thấy bạo lực học đường?',
    situation:
      'Tan học, Minh và Lan đi ngang qua cổng sau trường thì thấy một nhóm học sinh lớp khác đang vây ép, xô đẩy một bạn lớp dưới. Minh muốn lao vào can ngăn ngay lập tức để bạn nhỏ không bị đánh thêm. Lan lại cho rằng hai người không đủ sức đối đầu với nhóm đông, nên đứng ở khoảng cách an toàn quay video làm bằng chứng và gọi bảo vệ.',
    team1Stance: 'Can thiệp trực tiếp và lên tiếng ngay để bảo vệ nạn nhân kịp thời',
    team2Stance: 'Đảm bảo an toàn, thu thập bằng chứng và báo người có trách nhiệm xử lý',
    values: ['Trách nhiệm', 'Yêu thương', 'Hòa bình']
  },
  {
    id: 'deb-02',
    category: 'Trường học',
    title: 'Công khai bảng xếp hạng điểm số toàn lớp',
    situation:
      'Để thúc đẩy phong trào học tập trước kỳ thi chuyển cấp, ban cán sự lớp đề xuất dán bảng xếp hạng điểm kiểm tra của tất cả thành viên lên bảng tin cuối lớp hằng tháng. Nhóm ủng hộ tin rằng sự minh bạch sẽ tạo động lực phấn đấu, trong khi nhóm phản đối lo ngại bảng xếp hạng sẽ làm tổn thương lòng tự trọng và gây áp lực tâm lý nặng nề cho các bạn học chậm hơn.',
    team1Stance: 'Công khai xếp hạng minh bạch để tạo động lực và tinh thần tự chịu trách nhiệm',
    team2Stance: 'Bảo mật điểm số cá nhân để tôn trọng phẩm giá và giảm áp lực học đường',
    values: ['Trung thực', 'Trách nhiệm', 'Tôn trọng', 'Yêu thương']
  },
  {
    id: 'deb-03',
    category: 'Trường học',
    title: 'Gạch tên hay giữ tên thành viên yếu kém trong bài tập nhóm?',
    situation:
      'Nhóm bốn học sinh thực hiện dự án thuyết trình môn Lịch sử chiếm 30% điểm học kỳ. Huy là thành viên học lực yếu, hay rụt rè nên phần nội dung Huy gửi sát hạn chót mắc nhiều lỗi sai, buộc ba bạn còn lại phải thức khuya làm lại toàn bộ. Hai bạn muốn báo giáo viên giảm điểm riêng của Huy cho công bằng, còn trưởng nhóm muốn giữ nguyên tên để không làm Huy mất tự tin.',
    team1Stance: 'Đánh giá công bằng theo đóng góp thực tế để rèn tính trách nhiệm',
    team2Stance: 'Giữ đoàn kết, bao dung và hỗ trợ bạn yếu vượt qua giai đoạn khó khăn',
    values: ['Trung thực', 'Trách nhiệm', 'Hợp tác', 'Khoan dung', 'Đoàn kết']
  },
  {
    id: 'deb-04',
    category: 'Trường học',
    title: 'Lên tiếng khi thấy giáo viên vô tình thiên vị',
    situation:
      'Trong cuộc thi hùng biện cấp trường, bạn phát hiện giám khảo chấm điểm cao bất thường cho bài thi có nhiều đoạn trùng ý văn mẫu của một bạn là học sinh cưng trong đội tuyển. Nếu góp ý thẳng tại buổi tổng kết, không khí lớp có thể căng thẳng và bạn có nguy cơ bị hiểu lầm là ganh tị. Nếu im lặng, công sức tự sáng tạo của các bạn khác sẽ bị thiệt thòi.',
    team1Stance: 'Dũng cảm phản ánh minh bạch để bảo vệ sự công bằng và liêm chính',
    team2Stance: 'Giữ hòa khí tập thể và trao đổi kín đáo sau để tránh gây xung đột công khai',
    values: ['Trung thực', 'Tôn trọng', 'Hòa bình', 'Trách nhiệm']
  },

  // === 2. TÌNH BẠN ===
  {
    id: 'deb-05',
    category: 'Tình bạn',
    title: 'Giữ lời hứa bí mật khi bạn thân định nghỉ học đi làm thêm',
    situation:
      'Tuấn tâm sự riêng với bạn rằng cậu ấy đã lén viết đơn xin bảo lưu kết quả học tập để đi làm giao hàng phụ giúp gia đình, và bắt bạn thề tuyệt đối không nói cho thầy cô hay bố mẹ Tuấn biết. Bạn nhận ra quyết định này có thể khiến Tuấn lỡ dở kỳ thi quan trọng sắp tới, nhưng nếu nói ra thì bạn sẽ đánh mất niềm tin của Tuấn.',
    team1Stance: 'Giữ trọn lời hứa và tôn trọng quyền tự quyết hoàn cảnh của bạn',
    team2Stance: 'Báo với người lớn đáng tin cậy vì trách nhiệm bảo vệ tương lai của bạn',
    values: ['Tôn trọng', 'Trung thực', 'Yêu thương', 'Trách nhiệm']
  },
  {
    id: 'deb-06',
    category: 'Tình bạn',
    title: 'Khi nhóm bạn thân cô lập một thành viên mới',
    situation:
      'Nhóm bạn chơi thân từ đầu cấp của bạn bỗng nhiên lập nhóm chat riêng và cố tình không mời An — bạn mới chuyển trường vừa vào nhóm tháng trước — vì cho rằng An ít nói và "không hợp gu". Bạn thấy An buồn bã ngồi một mình giờ ra chơi. Nếu bạn tách nhóm để chơi với An, nhóm cũ sẽ trách bạn phản bội; nếu ở lại, bạn thấy mình đang tiếp tay cho sự bỏ rơi.',
    team1Stance: 'Công khai đứng về phía bạn mới bị cô lập dù có thể rạn nứt với nhóm cũ',
    team2Stance: 'Ở lại trong nhóm để thuyết phục và hòa giải dần từ bên trong',
    values: ['Yêu thương', 'Đoàn kết', 'Hòa bình', 'Tôn trọng']
  },
  {
    id: 'deb-07',
    category: 'Tình bạn',
    title: 'Bạn thân mượn ý tưởng thiết kế của bạn để dự thi',
    situation:
      'Trước hạn nộp cuộc thi thiết kế áp phích của trường, bạn phát hiện bài dự thi của người bạn thân nhất sử dụng gần như nguyên vẹn bố cục và khẩu hiệu mà bạn từng chia sẻ nháp cho bạn ấy xem. Ngày mai là lễ trao giải và sản phẩm của bạn ấy đang nằm trong danh sách giải Nhất. Bạn phân vân giữa việc báo ban tổ chức hay chỉ góp ý riêng để giữ tình bạn.',
    team1Stance: 'Báo ban tổ chức để bảo vệ sự trung thực và công bằng học thuật',
    team2Stance: 'Đối thoại riêng, cho bạn cơ hội tự giác đính chính và giữ gìn tình bạn',
    values: ['Trung thực', 'Khoan dung', 'Tôn trọng', 'Trách nhiệm']
  },

  // === 3. GIA ĐÌNH ===
  {
    id: 'deb-08',
    category: 'Gia đình',
    title: 'Cha mẹ kiểm tra tin nhắn riêng tư của con vì lo lắng',
    situation:
      'Gần đây Hà thường thức khuya, kết quả học tập giảm sút và hay cáu gắt. Lo sợ con bị lôi kéo vào nhóm xấu trên mạng, mẹ Hà đã mở điện thoại của con khi con đi tắm để đọc tin nhắn. Khi Hà phát hiện ra, hai mẹ con xảy ra tranh cãi gay gắt về ranh giới giữa sự quan tâm bảo vệ và quyền riêng tư cá nhân.',
    team1Stance: 'Cha mẹ có quyền kiểm tra khi có dấu hiệu nguy cơ để bảo vệ con an toàn',
    team2Stance: 'Tôn trọng tuyệt đối quyền riêng tư, thay thế kiểm soát bằng đối thoại tin cậy',
    values: ['Tôn trọng', 'Tự do', 'Yêu thương', 'Trách nhiệm']
  },
  {
    id: 'deb-09',
    category: 'Gia đình',
    title: 'Chọn nghề theo kỳ vọng gia đình hay đam mê cá nhân',
    situation:
      'Gia đình Nam có truyền thống làm ngành Y và bố mẹ đã chuẩn bị sẵn định hướng, điều kiện học tập cho Nam. Tuy nhiên, Nam có năng khiếu nổi bật về Kỹ thuật âm thanh và muốn thi vào trường nghệ thuật – công nghệ. Bố mẹ lo ngành này bấp bênh, còn Nam sợ nếu nghe theo bố mẹ sẽ sống một cuộc đời không hạnh phúc.',
    team1Stance: 'Ưu tiên tự do theo đuổi đam mê và quyền tự quyết tương lai cá nhân',
    team2Stance: 'Cân nhắc kinh nghiệm thực tế và trách nhiệm đồng hành cùng kỳ vọng gia đình',
    values: ['Tự do', 'Hạnh phúc', 'Trách nhiệm', 'Tôn trọng']
  },
  {
    id: 'deb-10',
    category: 'Gia đình',
    title: 'Nghỉ buổi giỗ họ quan trọng để tham gia vòng chung kết học sinh giỏi',
    situation:
      'Ngày giỗ lớn của dòng họ ở quê trùng đúng vào sáng diễn ra vòng chung kết cuộc thi khoa học kỹ thuật cấp thành phố mà Thảo cùng đồng đội đã chuẩn bị suốt nửa năm. Ông bà rất mong các cháu có mặt đầy đủ để giữ nề nếp gia phong, trong khi đội thi sẽ mất người thuyết trình chính nếu Thảo vắng mặt.',
    team1Stance: 'Ưu tiên trách nhiệm với đội thi và cơ hội phát triển học tập cá nhân',
    team2Stance: 'Đặt gắn kết gia đình, lòng biết ơn nguồn cội lên hàng đầu và tìm cách bù đắp',
    values: ['Trách nhiệm', 'Yêu thương', 'Hợp tác', 'Tôn trọng']
  },

  // === 4. MẠNG XÃ HỘI ===
  {
    id: 'deb-11',
    category: 'Mạng xã hội',
    title: 'Chia sẻ bài cảnh báo chưa kiểm chứng để bảo vệ cộng đồng',
    situation:
      'Trên mạng xã hội lan truyền nhanh bài viết tố một tiệm trà sữa gần cổng trường sử dụng nguyên liệu hết hạn khiến học sinh đau bụng, kèm ảnh chụp mờ nhưng chưa có kết luận của cơ quan y tế. Nhiều bạn trong lớp bấm chia sẻ ngay để "cảnh báo mọi người", nhưng một số bạn khác lo ngại tin giả sẽ hủy hoại danh dự và sinh kế của chủ quán vô tội.',
    team1Stance: 'Chia sẻ sớm để cảnh báo rủi ro sức khỏe cho cộng đồng học sinh',
    team2Stance: 'Chỉ chia sẻ khi đã kiểm chứng sự thật để tránh lan truyền tin giả và vu khống',
    values: ['Trung thực', 'Trách nhiệm', 'Tôn trọng', 'Yêu thương']
  },
  {
    id: 'deb-12',
    category: 'Mạng xã hội',
    title: 'Quay clip bắt trend giật gân để kéo lượt xem cho câu lạc bộ',
    situation:
      'Kênh truyền thông của câu lạc bộ trường ít người theo dõi nên một nhóm thành viên đề xuất làm loạt video dàn dựng các tình huống tranh cãi kịch tính, giật tít gây tò mò để nhanh chóng tăng lượt thích và chia sẻ. Nhóm còn lại cho rằng nội dung giáo dục cần giữ sự giản dị, chân thực dù tốc độ tăng trưởng chậm.',
    team1Stance: 'Linh hoạt bắt kịp xu hướng truyền thông để đưa thông điệp tiếp cận số đông',
    team2Stance: 'Giữ vững tính chân thực, giản dị và không đánh đổi giá trị lấy lượt thích',
    values: ['Giản dị', 'Trung thực', 'Tự do', 'Trách nhiệm']
  },
  {
    id: 'deb-13',
    category: 'Mạng xã hội',
    title: 'Đăng khoảnh khắc hài hước nhạy cảm của bạn lên Story "chỉ cho vui"',
    situation:
      'Trong chuyến dã ngoại lớp, Khoa chụp được bức ảnh Khang ngủ gật với biểu cảm rất buồn cười rồi đăng lên Story chế độ bạn bè kèm chú thích trêu đùa. Khang cảm thấy xấu hổ và yêu cầu xóa ngay, nhưng một số bạn cho rằng đó chỉ là kỷ niệm vui tuổi học trò và Khang đang phản ứng quá nhạy cảm.',
    team1Stance: 'Xóa ngay và đặt nguyên tắc xin phép trước khi đăng ảnh của người khác',
    team2Stance: 'Nhìn nhận sự việc nhẹ nhàng như kỷ niệm vui trong phạm vi bạn bè thân thiết',
    values: ['Tôn trọng', 'Tự do', 'Khoan dung', 'Hòa bình']
  },

  // === 5. CỘNG ĐỒNG ===
  {
    id: 'deb-14',
    category: 'Cộng đồng',
    title: 'Dùng quỹ lớp ủng hộ vùng lũ hay hỗ trợ bạn khó khăn trong lớp?',
    situation:
      'Cuối học kỳ, lớp bạn còn dư một khoản quỹ từ hoạt động thu gom giấy vụn. Một nửa lớp muốn gửi toàn bộ số tiền này ủng hộ học sinh vùng chịu thiên tai đang thiếu sách vở. Nửa còn lại đề xuất ưu tiên dành khoản quỹ đó mua bảo hiểm và học phẩm cho hai bạn ngay trong lớp có hoàn cảnh gia đình vừa gặp biến cố.',
    team1Stance: 'Mở rộng yêu thương tới cộng đồng vùng thiên tai đang cần cứu trợ khẩn cấp',
    team2Stance: 'Ưu tiên chăm lo thiết thực cho thành viên ngay trong tập thể lớp mình trước',
    values: ['Yêu thương', 'Đoàn kết', 'Trách nhiệm', 'Hợp tác']
  },
  {
    id: 'deb-15',
    category: 'Cộng đồng',
    title: 'Cấm ngay đồ nhựa dùng một lần tại căn tin trường học',
    situation:
      'Câu lạc bộ Môi trường đề xuất nhà trường cấm hoàn toàn cốc nhựa, hộp xốp và ống hút dùng một lần tại căn tin ngay từ tuần tới. Tuy nhiên, chi phí dùng hộp giấy hoặc bắt buộc mang bình cá nhân khiến giá suất ăn tăng nhẹ và gây bất tiện cho những học sinh ở trọ xa hoặc quên mang hộp.',
    team1Stance: 'Áp dụng lệnh cấm quyết liệt ngay để hình thành thói quen sống xanh bền vững',
    team2Stance: 'Thực hiện lộ trình chuyển đổi từng bước để đảm bảo công bằng và khả năng thích nghi',
    values: ['Trách nhiệm', 'Giản dị', 'Hợp tác', 'Tôn trọng']
  },
  {
    id: 'deb-16',
    category: 'Cộng đồng',
    title: 'Trang phục tự do thể hiện cá tính trong ngày hội văn hóa trường',
    situation:
      'Trong ngày hội chào mừng năm học mới, một nhóm học sinh đề xuất được mặc trang phục tự thiết kế mang phong cách độc đáo để thể hiện bản sắc cá nhân thay vì mặc đồng phục lớp. Ban nề nếp lo ngại sự khác biệt quá mạnh sẽ làm mất tính trang nghiêm, đồng bộ và dễ tạo ra sự so sánh giàu nghèo giữa học sinh.',
    team1Stance: 'Khuyến khích tự do sáng tạo và tôn trọng sự đa dạng cá tính của học sinh',
    team2Stance: 'Duy trì đồng phục chung để đề cao sự giản dị, bình đẳng và tinh thần đoàn kết',
    values: ['Tự do', 'Tôn trọng', 'Giản dị', 'Đoàn kết']
  },

  // === 6. ĐẠO ĐỨC VÀ LỰA CHỌN CÁ NHÂN ===
  {
    id: 'deb-17',
    category: 'Đạo đức & Lựa chọn cá nhân',
    title: 'Tha thứ ngay hay yêu cầu chịu trách nhiệm kỷ luật sau lời xin lỗi?',
    situation:
      'Sau nhiều tháng thường xuyên đặt biệt danh chế giễu và cô lập Vy, bạn cùng lớp là Quân chủ động nhắn tin xin lỗi riêng và mong Vy bỏ qua để không bị ghi vào học bạ cuối năm. Vy phân vân: tha thứ và khép lại chuyện cũ để giữ bình yên, hay vẫn yêu cầu nhà trường ghi nhận hình thức kiểm điểm chính thức để ngăn tái diễn với người khác.',
    team1Stance: 'Tha thứ và trao cơ hội sửa sai khi người mắc lỗi đã chân thành hối cải',
    team2Stance: 'Khoan dung không đồng nghĩa miễn trừ trách nhiệm; cần chế tài rõ ràng để răn đe',
    values: ['Khoan dung', 'Trách nhiệm', 'Hòa bình', 'Trung thực']
  },
  {
    id: 'deb-18',
    category: 'Đạo đức & Lựa chọn cá nhân',
    title: 'Nói thật làm mất lòng tập thể hay giữ im lặng trong cuộc họp tổng kết?',
    situation:
      'Chi đoàn lớp bạn được đề cử danh hiệu xuất sắc nhờ bản báo cáo thành tích có phần số liệu phong trào được "làm đẹp" hơn thực tế. Trong buổi họp bình xét có mặt cả thầy hiệu phó, chỉ có bạn phát hiện số liệu chưa đúng. Nếu nói ra sự thật, cả lớp sẽ mất danh hiệu thi đua đã chờ đợi cả năm.',
    team1Stance: 'Nói lên sự thật để giữ chuẩn mực trung thực dù phải chịu áp lực từ tập thể',
    team2Stance: 'Đề xuất chỉnh sửa nội bộ trước khi nộp thay vì làm cả tập thể mất mặt công khai',
    values: ['Trung thực', 'Trách nhiệm', 'Khiêm tốn', 'Đoàn kết']
  },
  {
    id: 'deb-19',
    category: 'Đạo đức & Lựa chọn cá nhân',
    title: 'Dùng tiền thưởng cá nhân cho ước muốn riêng hay đóng góp chung?',
    situation:
      'Sau khi đoạt giải Nhất cuộc thi viết cấp tỉnh bằng nỗ lực cá nhân, Bảo nhận được một khoản tiền thưởng ý nghĩa. Bảo dự định dùng tiền này mua chiếc đàn guitar đã mơ ước bấy lâu để nuôi dưỡng hạnh phúc tinh thần, nhưng người bạn thân lại khuyên Bảo nên trích phần lớn tặng tủ sách lớp để thể hiện tinh thần cống hiến.',
    team1Stance: 'Tự do sử dụng thành quả lao động chính đáng cho mục tiêu phát triển bản thân',
    team2Stance: 'Sẻ chia một phần thành quả với cộng đồng để nhân rộng niềm vui và ý nghĩa sống',
    values: ['Tự do', 'Hạnh phúc', 'Giản dị', 'Yêu thương']
  }
];
