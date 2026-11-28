// SAMPLE DATA – REPLACE WITH PROJECT CONTENT
// Bộ 12 giá trị sống mẫu được cấu trúc linh hoạt để dễ dàng cập nhật theo tài liệu chính thức của dự án Khoa học Hành vi.

import { LivingValue } from '../types';
import { VALUES_EXPANDED_DATA } from './valuesExpanded';

const BASE_VALUES_DATA: LivingValue[] = [
  {
    id: 'yeu-thuong',
    name: 'Yêu thương',
    englishName: 'Love & Empathy',
    iconName: 'Heart',
    color: 'rose',
    gradient: 'from-rose-500 to-pink-500',
    shortDescription: 'Sự quan tâm chân thành, thấu cảm và mong muốn điều an lành cho người khác mà không mong cầu đền đáp.',
    definition: 'Yêu thương là năng lực lắng nghe, thấu cảm và hành động vì hạnh phúc, sự an lành của chính mình và mọi người xung quanh.',
    meaning: 'Yêu thương là nền tảng xoa dịu tổn thương, thu hẹp khoảng cách giữa người với người và biến sự khác biệt thành động lực sẻ chia.',
    manifestations: [
      'Biết lắng nghe khi bạn bè hoặc người thân gặp khó khăn mà không vội vàng phán xét.',
      'Sẵn lòng giúp đỡ bằng những hành động nhỏ bé mà chân thành mỗi ngày.',
      'Yêu thương chính mình: biết tự chăm sóc sức khỏe thể chất và tinh thần.',
      'Bảo vệ và đồng cảm với những người yếu thế hoặc đang chịu áp lực.'
    ],
    studentExamples: [
      'Ngồi lại chia sẻ và động viên một bạn cùng lớp vừa nhận điểm không tốt.',
      'Chủ động dọn dẹp giúp bạn khi thấy bạn đang vội ôn bài kiểm tra.',
      'Không tham gia vào trò đùa trêu chọc làm tổn thương danh dự người khác.'
    ],
    caseIllustration: {
      title: 'Hộp sữa để quên trên bàn học',
      story: 'Minh thấy Quân gần đây thường bỏ bữa sáng và trông mệt mỏi vì gia đình có chuyện buồn. Thay vì hỏi dò tò mò, Minh âm thầm để một hộp sữa và mảnh giấy nhắn "Cố lên bạn nhé" trên ngăn bàn của Quân mỗi sáng.',
      lesson: 'Yêu thương không nhất thiết phải ồn ào; sự tế nhị và thầm lặng đôi khi lại mang sức mạnh chở che lớn nhất.'
    },
    reflectionQuestions: [
      'Hôm nay, bạn đã dành sự quan tâm chân thành cho ai, dù chỉ qua một cử chỉ nhỏ?',
      'Khi ai đó làm bạn thất vọng, tình yêu thương giúp bạn nhìn nhận tình huống đó như thế nào?'
    ],
    quiz: {
      question: 'Khi một người bạn thân nói điều làm bạn buồn lòng vì bạn ấy đang chịu áp lực lớn từ gia đình, phản ứng nào thể hiện sự cân bằng giữa yêu thương bản thân và yêu thương bạn bè?',
      options: [
        {
          id: 'opt1',
          text: 'Lắng nghe bình tĩnh, thấu hiểu áp lực của bạn nhưng sau đó chân thành chia sẻ cảm xúc của mình để bạn hiểu.',
          isHighlighted: true,
          explanation: 'Đây là biểu hiện của yêu thương có sự thấu cảm lẫn tôn trọng ranh giới cảm xúc của chính mình.'
        },
        {
          id: 'opt2',
          text: 'Im lặng hoàn toàn chịu đựng vì sợ bạn buồn hơn.',
          explanation: 'Chịu đựng một chiều có thể dẫn đến dồn nén cảm xúc và làm rạn nứt mối quan hệ lâu dài.'
        },
        {
          id: 'opt3',
          text: 'Tạm dừng cuộc trò chuyện một chút để cả hai bình tâm, sau đó chủ động kết nối lại khi cơn giận đã qua.',
          isHighlighted: true,
          explanation: 'Biết tạo khoảng lùi bình an là một cách bảo vệ sự yêu thương và hòa khí giữa hai người.'
        }
      ],
      multiSelect: true,
      note: 'Một tình huống có thể có nhiều cách tiếp cận nhân văn tùy vào hoàn cảnh và cảm xúc của bạn.'
    }
  },
  {
    id: 'trach-nhiem',
    name: 'Trách nhiệm',
    englishName: 'Responsibility',
    iconName: 'ShieldCheck',
    color: 'blue',
    gradient: 'from-blue-600 to-indigo-600',
    shortDescription: 'Dám cam kết, hoàn thành bổn phận và chủ động đối diện với hậu quả từ lựa chọn của chính mình.',
    definition: 'Trách nhiệm là ý thức rõ ràng về nghĩa vụ của bản thân đối với công việc, gia đình, bạn bè và cộng đồng, không đổ lỗi cho hoàn cảnh.',
    meaning: 'Trách nhiệm tạo nên chữ tín, giúp người trẻ trở thành chỗ dựa tin cậy và tự làm chủ số phận của mình.',
    manifestations: [
      'Đúng giờ và giữ trọn lời hứa đã đưa ra.',
      'Dũng cảm nhận lỗi khi làm sai thay vì tìm cách thoái thác hay đổ trách nhiệm cho người khác.',
      'Chủ động hoàn thành phần việc nhóm của mình trước hạn chót.',
      'Có trách nhiệm với môi trường sống và không gian công cộng.'
    ],
    studentExamples: [
      'Dù tối qua ngủ muộn vì ôn thi, bạn vẫn dậy sớm để đến lớp làm nhiệm vụ trực nhật đúng giờ.',
      'Lỡ làm rách trang sách mượn của bạn, lập tức xin lỗi và tìm mua cuốn mới đền cho bạn.',
      'Kiểm tra kỹ lưỡng phần thuyết trình của mình để cả nhóm không bị trừ điểm.'
    ],
    caseIllustration: {
      title: 'Lỗi lầm trong buổi biểu diễn văn nghệ',
      story: 'Tuấn là người phụ trách âm thanh cho buổi lễ bế giảng nhưng mải nói chuyện nên bật nhầm bài nhạc khiến tiết mục múa bị gián đoạn. Sau buổi diễn, Tuấn không đổ lỗi cho mạng chập chờn mà trực tiếp gặp đội múa để xin lỗi chân thành và tự nhận trách nhiệm trước thầy cô.',
      lesson: 'Dũng khí nhận lỗi không làm bạn yếu đi, mà chính là bằng chứng rõ nhất của sự trưởng thành và tinh thần trách nhiệm.'
    },
    reflectionQuestions: [
      'Có lời hứa nào bạn đã hứa với chính mình hoặc người khác mà bạn đang trì hoãn thực hiện?',
      'Khi xảy ra một sự cố ngoài ý muốn, phản xạ đầu tiên của bạn là tìm nguyên nhân từ bản thân hay tìm lý do bên ngoài?'
    ],
    quiz: {
      question: 'Trong một bài tập nhóm, một thành viên bị ốm đột xuất và chưa thể nộp phần bài được giao. Cách ứng xử nào phản ánh tinh thần trách nhiệm tập thể?',
      options: [
        {
          id: 'opt1',
          text: 'Hỏi thăm sức khỏe của bạn và các thành viên còn lại cùng nhau san sẻ phần bài đó để kịp nộp nhóm.',
          isHighlighted: true,
          explanation: 'Trách nhiệm nhóm gắn liền với sự thấu hiểu và tinh thần tương trợ lẫn nhau.'
        },
        {
          id: 'opt2',
          text: 'Chủ động liên hệ giáo viên để xin gia hạn thêm thời gian nộp bài cho cả nhóm.',
          isHighlighted: true,
          explanation: 'Minh bạch và có kế hoạch xử lý khủng hoảng là biểu hiện trách nhiệm thực tế.'
        },
        {
          id: 'opt3',
          text: 'Gạch tên bạn ra khỏi danh sách nhóm ngay lập tức để không ảnh hưởng điểm số.',
          explanation: 'Cách làm này thiếu sự thấu cảm và tinh thần đồng đội.'
        }
      ],
      multiSelect: true,
      note: 'Tinh thần trách nhiệm luôn đi cùng sự linh hoạt và quan tâm đến đồng đội.'
    }
  },
  {
    id: 'ton-trong',
    name: 'Tôn trọng',
    englishName: 'Respect',
    iconName: 'UserCheck',
    color: 'emerald',
    gradient: 'from-emerald-500 to-teal-600',
    shortDescription: 'Công nhận phẩm giá, sự khác biệt và ranh giới cá nhân của người khác cũng như của chính mình.',
    definition: 'Tôn trọng là thái độ đối xử bình đẳng, lịch sự và trân trọng sự đa dạng về quan điểm, lối sống và bản sắc của mỗi cá nhân.',
    meaning: 'Tôn trọng là cầu nối ngăn chặn bạo lực học đường, hóa giải mâu thuẫn và tạo ra một môi trường an toàn để mọi người tự tin là chính mình.',
    manifestations: [
      'Lắng nghe khi người khác đang nói, không ngắt lời hay giễu cợt.',
      'Tôn trọng không gian riêng tư và những bí mật bạn bè tâm sự.',
      'Chấp nhận sự khác biệt về sở thích, ngoại hình, xuất thân của người khác.',
      'Tôn trọng bản thân: không hạ thấp giá trị của mình để làm vừa lòng người khác mù quáng.'
    ],
    studentExamples: [
      'Khi bạn cùng bàn có phong cách ăn mặc khác số đông, không hùa theo đám đông chê bai.',
      'Luôn gõ cửa trước khi bước vào phòng riêng của người khác.',
      'Chào hỏi lễ phép với cả bác bảo vệ, cô lao công trong trường.'
    ],
    caseIllustration: {
      title: 'Ý kiến trái chiều trong giờ tranh luận',
      story: 'Trong giờ Giáo dục công dân, Mai đưa ra một quan điểm hoàn toàn trái ngược với hầu hết các bạn trong lớp. Thay vì cười ồ lên chê bai, Hoàng đã xung phong nói: "Mình không đồng tình với lập luận của Mai, nhưng mình rất trân trọng sự dũng cảm của bạn khi nói lên góc nhìn mới."',
      lesson: 'Bất đồng quan điểm không đồng nghĩa với bất kính; tôn trọng chính là nền tảng để đối thoại văn minh.'
    },
    reflectionQuestions: [
      'Bạn có đang đối xử với người khác theo cách mà bạn mong muốn được đối xử?',
      'Khi gặp một người có lối sống hoặc quan điểm rất khác bạn, bạn thường tò mò muốn hiểu hay vội vàng phán xét?'
    ],
    quiz: {
      question: 'Khi bạn phát hiện bạn cùng phòng có một cuốn nhật ký vô tình để mở trên bàn, hành động nào thể hiện sự tôn trọng?',
      options: [
        {
          id: 'opt1',
          text: 'Gấp nhẹ lại mà không đọc trộm, và cất giúp bạn vào nơi an toàn nếu sợ gió bay mất.',
          isHighlighted: true,
          explanation: 'Bảo vệ quyền riêng tư của người khác là biểu hiện cao nhất của sự tôn trọng.'
        },
        {
          id: 'opt2',
          text: 'Đọc nhanh vài dòng để xem bạn có nhắc đến mình không.',
          explanation: 'Xâm phạm quyền riêng tư làm phá vỡ sự tin tưởng giữa bạn bè.'
        },
        {
          id: 'opt3',
          text: 'Nhắc khéo bạn khi bạn về phòng: "Nhật ký của cậu để trên bàn đấy, cất đi kẻo người khác thấy nhé".',
          isHighlighted: true,
          explanation: 'Nhắc nhở tế nhị vừa bảo vệ bạn bè vừa giữ gìn sự gắn kết chân thành.'
        }
      ],
      multiSelect: true,
      note: 'Tôn trọng quyền riêng tư là nguyên tắc cơ bản trong mọi mối quan hệ lành mạnh.'
    }
  },
  {
    id: 'doan-ket',
    name: 'Đoàn kết',
    englishName: 'Unity & Solidarity',
    iconName: 'Users',
    color: 'amber',
    gradient: 'from-amber-500 to-orange-500',
    shortDescription: 'Sự gắn kết, chung sức đồng lòng hướng tới mục tiêu tốt đẹp chung và không bỏ lại ai phía sau.',
    definition: 'Đoàn kết là sự kết nối sức mạnh, trái tim và trí tuệ của một tập thể để cùng vượt qua thách thức và sẻ chia thành quả.',
    meaning: 'Một ngọn nến le lói dễ tắt trước gió, nhưng ngàn ngọn nến tụ lại sẽ tạo thành ngọn lửa ấm áp soi sáng khắp gian phòng.',
    manifestations: [
      'Biết đặt lợi ích chung lên trên cái tôi cá nhân khi làm việc nhóm.',
      'Sẵn sàng kéo tay nâng đỡ bạn yếu thế hơn cùng tiến bộ.',
      'Tạo cơ hội để mọi thành viên đều có tiếng nói trong các quyết định chung.',
      'Bảo vệ tập thể khỏi những hiểu lầm hay chia rẽ không đáng có.'
    ],
    studentExamples: [
      'Tập thể lớp cùng nhau lập nhóm phụ đạo sau giờ học để giúp các bạn yếu môn Toán qua bài kiểm tra.',
      'Cùng nhau cổ vũ hết mình cho đội bóng lớp bạn dù họ đang bị dẫn điểm.',
      'Góp quỹ ủng hộ đồng bào chịu ảnh hưởng của bão lũ.'
    ],
    caseIllustration: {
      title: 'Bức tranh tường của chi đội',
      story: 'Lớp 11A được giao vẽ bức tranh cổ động cho hội trại nhưng các bạn mỗi người một phong cách vẽ. Linh đã đề xuất chia bức tường thành nhiều ô phối hợp: bạn giỏi phác thảo vẽ khung, bạn giỏi phối màu tô nền, bạn viết chữ đẹp viết khẩu hiệu. Kết quả bức tranh đoạt giải nhất hội trại.',
      lesson: 'Đoàn kết không phải là bắt mọi người phải giống hệt nhau, mà là hòa âm các nét độc đáo thành một bản hòa ca trọn vẹn.'
    },
    reflectionQuestions: [
      'Trong tập thể của bạn, có ai đang cảm thấy bị cô lập hoặc bị bỏ quên không?',
      'Bạn có thể làm gì để tập thể lớp hoặc nhóm của bạn trở nên gắn bó hơn?'
    ],
    quiz: {
      question: 'Khi lớp bạn chuẩn bị cho hội thao trường và một số bạn không có năng khiếu thể thao, cách làm nào thể hiện tinh thần đoàn kết thực sự?',
      options: [
        {
          id: 'opt1',
          text: 'Phân công các bạn vào đội hậu cần, chụp ảnh lưu niệm, y tế hoặc ban cổ động viên nhiệt thành.',
          isHighlighted: true,
          explanation: 'Mỗi người đều có vị trí và đóng góp giá trị cho chiến thắng chung của tập thể.'
        },
        {
          id: 'opt2',
          text: 'Để các bạn ở nhà tự do vì không thi đấu cũng không cần có mặt.',
          explanation: 'Điều này dễ tạo cảm giác bị tách biệt và giảm sự gắn kết của lớp.'
        },
        {
          id: 'opt3',
          text: 'Cả lớp cùng nhau cổ vũ, động viên lẫn nhau bất kể kết quả thắng thua.',
          isHighlighted: true,
          explanation: 'Tinh thần gắn kết là mục tiêu quan trọng hơn bất kỳ tấm huy chương nào.'
        }
      ],
      multiSelect: true,
      note: 'Đoàn kết là khi mọi người đều cảm nhận mình thuộc về tập thể.'
    }
  },
  {
    id: 'trung-thuc',
    name: 'Trung thực',
    englishName: 'Honesty & Integrity',
    iconName: 'Sparkles',
    color: 'cyan',
    gradient: 'from-cyan-500 to-blue-600',
    shortDescription: 'Thẳng thắn, tôn trọng sự thật, không gian dối và sống nhất quán với các chuẩn mực đạo đức.',
    definition: 'Trung thực là sự ngay thẳng trong lời nói và hành vi, dũng cảm đối diện với sự thật ngay cả khi sự thật đó mang lại bất lợi cho mình.',
    meaning: 'Trung thực là nền tảng của sự tin cậy; mất đi trung thực, mọi lời khen hay thành tích đều trở nên rỗng tuếch.',
    manifestations: [
      'Không gian lận trong thi cử và học tập.',
      'Nói sự thật một cách khéo léo, không bóp méo hay thêu dệt tin đồn.',
      'Nhặt được của rơi tìm cách trả lại cho người đánh mất.',
      'Sống thật với cảm xúc và khả năng của bản thân.'
    ],
    studentExamples: [
      'Tự giác báo lại với thầy cô khi bài kiểm tra được chấm thừa điểm.',
      'Không copy bài văn mẫu trên mạng để nộp lấy điểm cao.',
      'Dũng cảm nhận mình là người làm vỡ chậu hoa của phòng học bộ môn.'
    ],
    caseIllustration: {
      title: 'Điểm số hay sự thanh thản',
      story: 'Trong kỳ thi chọn học sinh giỏi, Khang vô tình nhìn thấy tài liệu bạn phía trước rơi ra. Một khoảnh khắc cám dỗ thoáng qua, nhưng Khang đã chọn tự làm bài bằng thực lực của mình. Dù điểm không phải tuyệt đối, Khang nhận về sự tự hào trọn vẹn từ ba mẹ và sự thanh thản trong tâm hồn.',
      lesson: 'Điểm số có thể phai mờ theo thời gian, nhưng nhân cách trung thực sẽ định hình cả cuộc đời bạn.'
    },
    reflectionQuestions: [
      'Đã bao giờ bạn phải đứng trước lựa chọn giữa một sự thật khó khăn và một lời nói dối êm đẹp?',
      'Trung thực với người khác bắt đầu từ việc trung thực với chính bản thân mình như thế nào?'
    ],
    quiz: {
      question: 'Khi bạn vô tình nghe được một tin đồn thất thiệt về một bạn học, cách xử sự nào thể hiện sự trung thực và tôn trọng sự thật?',
      options: [
        {
          id: 'opt1',
          text: 'Không lan truyền tin đồn đó và nếu có dịp, khuyên những người khác không nên phán xét khi chưa rõ sự thật.',
          isHighlighted: true,
          explanation: 'Bảo vệ sự thật và ngăn chặn sự thêu dệt là biểu hiện của người có liêm chính.'
        },
        {
          id: 'opt2',
          text: 'Chia sẻ ngay lên mạng xã hội để mọi người cùng bàn tán giải trí.',
          explanation: 'Lan truyền thông tin chưa được kiểm chứng gây tổn thương nghiêm trọng cho người khác.'
        },
        {
          id: 'opt3',
          text: 'Hỏi thăm bạn ấy một cách tế nhị nếu bạn ấy đang cần người hỗ trợ để đính chính.',
          isHighlighted: true,
          explanation: 'Hành động hỗ trợ tích cực dựa trên sự thật và lòng trắc ẩn.'
        }
      ],
      multiSelect: true,
      note: 'Trung thực luôn gắn liền với lòng dũng cảm bảo vệ điều đúng đắn.'
    }
  },
  {
    id: 'khiem-ton',
    name: 'Khiêm tốn',
    englishName: 'Humility',
    iconName: 'Compass',
    color: 'violet',
    gradient: 'from-violet-500 to-purple-600',
    shortDescription: 'Ý thức đúng mức về bản thân, không tự cao tự đại, luôn mở lòng học hỏi từ mọi người xung quanh.',
    definition: 'Khiêm tốn là sự tự biết mình, không khoa trương thành tích, trân trọng đóng góp của người khác và coi sự học hỏi là hành trình bất tận.',
    meaning: 'Bông lúa chín là bông lúa cúi đầu; người càng hiểu biết sâu sắc càng nhận ra thế giới rộng lớn và bản thân luôn cần hoàn thiện.',
    manifestations: [
      'Biết lắng nghe góp ý chân thành mà không tự ái hay bao biện.',
      'Sẵn sàng học hỏi từ bất kỳ ai, kể cả những người nhỏ tuổi hơn.',
      'Chia sẻ thành công chung với tập thể thay vì chỉ vơ về mình.',
      'Không đem điểm số hay điều kiện gia đình ra để khoe khoang hay coi thường người khác.'
    ],
    studentExamples: [
      'Dù đạt giải cao môn Tin học, bạn vẫn kiên nhẫn hướng dẫn chi tiết cho các bạn mới học lập trình.',
      'Cảm ơn người bạn đã chỉ ra một lỗi ngữ pháp nhỏ trong bài thuyết trình của mình.',
      'Thừa nhận khi mình chưa biết một kiến thức mới và chủ động tra cứu.'
    ],
    caseIllustration: {
      title: 'Người chiến thắng thầm lặng',
      story: 'Huy giành vòng nguyệt quế trong cuộc thi đố vui toàn trường. Khi được phỏng vấn, thay vì nói về sự xuất sắc cá nhân, Huy gửi lời cảm ơn tới các thầy cô giáo đã tận tình chỉ dạy, cảm ơn các bạn đối thủ đã cống hiến những phần thi xuất sắc và cảm ơn ba mẹ luôn đồng hành.',
      lesson: 'Khiêm tốn không làm mờ đi ánh hào quang của bạn, mà khiến ánh hào quang ấy trở nên ấm áp và truyền cảm hứng hơn.'
    },
    reflectionQuestions: [
      'Khi nhận được một lời khen, bạn thường phản ứng như thế nào?',
      'Có điều gì gần đây mà bạn học được từ một người mà trước đó bạn nghĩ là không có gì nổi bật?'
    ],
    quiz: {
      question: 'Khi bạn là người có điểm số cao nhất lớp trong kỳ thi, hành động nào thể hiện sự khiêm tốn chuẩn mực?',
      options: [
        {
          id: 'opt1',
          text: 'Vui vẻ đón nhận kết quả, đồng thời sẵn sàng hỗ trợ các bạn khác ôn tập nếu các bạn cần.',
          isHighlighted: true,
          explanation: 'Khiêm tốn không phải là giả vờ tự ti, mà là dùng năng lực để lan tỏa giá trị tốt đẹp.'
        },
        {
          id: 'opt2',
          text: 'Chụp điểm khoe khắp mạng xã hội kèm lời châm chọc những người điểm thấp hơn.',
          explanation: 'Thái độ tự mãn dễ gây mất thiện cảm và cản trở sự tiến bộ bản thân.'
        },
        {
          id: 'opt3',
          text: 'Nhận thức rằng kết quả này là nhờ có sự nỗ lực của bản thân kết hợp sự dạy dỗ của thầy cô và may mắn.',
          isHighlighted: true,
          explanation: 'Biết ơn và nhận ra những yếu tố hỗ trợ bên ngoài thể hiện chiều sâu của đức tính khiêm tốn.'
        }
      ],
      multiSelect: true,
      note: 'Khiêm tốn là cầu nối để tiếp tục đón nhận những tri thức mới.'
    }
  },
  {
    id: 'hoa-binh',
    name: 'Hòa bình',
    englishName: 'Peace & Non-violence',
    iconName: 'Sun',
    color: 'sky',
    gradient: 'from-sky-400 to-indigo-500',
    shortDescription: 'Tâm hồn an yên, chủ động giải quyết xung đột bằng đối thoại hòa nhã và tinh thần không bạo lực.',
    definition: 'Hòa bình là trạng thái tĩnh lặng, hòa hợp trong nội tâm và sự gắn kết không bạo lực, cùng chung sống hòa thuận trong cộng đồng.',
    meaning: 'Hòa bình không chỉ là sự vắng bóng của chiến tranh hay xung đột, mà là sự hiện diện của công lý, yêu thương và sự thấu hiểu.',
    manifestations: [
      'Giữ bình tĩnh khi xảy ra tranh cãi, không sử dụng lời lẽ xúc phạm hay bạo lực thể xác.',
      'Chủ động làm người hòa giải khi thấy hai người bạn đang hiểu lầm nhau.',
      'Nuôi dưỡng sự tĩnh lặng trong tâm hồn thông qua việc hít thở sâu hoặc dành thời gian với thiên nhiên.',
      'Tạo dựng môi trường học đường thân thiện, lành mạnh.'
    ],
    studentExamples: [
      'Hít một hơi thật sâu để kiềm chế cơn giận khi bị người khác vô tình xô ngã.',
      'Rủ hai người bạn đang cãi nhau cùng ngồi xuống uống trà sữa để nói chuyện giải tỏa.',
      'Không dùng bạo lực ngôn từ trên các diễn đàn mạng xã hội.'
    ],
    caseIllustration: {
      title: 'Khoảng dừng ba mươi giây',
      story: 'Trên sân bóng rổ, Nam bị đối phương phạm lỗi thô bạo và suýt lao vào xô xát. Thay vì vung nắm đấm, Nam nhắm mắt lại đếm thầm từ 1 đến 10, rồi tiến tới đỡ đối thủ dậy và nói: "Trận đấu căng thẳng thôi, chúng ta chơi đẹp tiếp nhé." Cả sân bóng vỗ tay tán thưởng tinh thần thể thao cao thượng.',
      lesson: 'Chiến thắng cơn giận của chính mình còn hiển hách hơn đánh bại cả một đạo quân.'
    },
    reflectionQuestions: [
      'Khi cơn tức giận bùng lên, bạn thường làm gì để lấy lại sự bình tĩnh?',
      'Làm thế nào để xây dựng sự hòa bình ngay trong chính ngôi nhà hoặc lớp học của bạn?'
    ],
    quiz: {
      question: 'Khi chứng kiến hai bạn cùng lớp đang to tiếng và có nguy cơ xảy ra ẩu đả, hành động nào thúc đẩy hòa bình hiệu quả?',
      options: [
        {
          id: 'opt1',
          text: 'Lập tức can ngăn hòa nhã, kéo mỗi bạn về một phía và nếu cần thiết thì nhờ thầy cô hỗ trợ can thiệp kịp thời.',
          isHighlighted: true,
          explanation: 'Hành động hạ nhiệt kịp thời bảo vệ an toàn cho cả hai bên.'
        },
        {
          id: 'opt2',
          text: 'Đứng xung quanh reo hò, quay video để đăng lên mạng.',
          explanation: 'Hành vi kích động bạo lực gây nguy hiểm và vi phạm đạo đức học đường.'
        },
        {
          id: 'opt3',
          text: 'Lắng nghe từng người một cách công tâm sau khi cả hai đã hạ hỏa để tìm ra gốc rễ hiểu lầm.',
          isHighlighted: true,
          explanation: 'Đối thoại hòa bình giúp mâu thuẫn được giải quyết tận gốc rễ.'
        }
      ],
      multiSelect: true,
      note: 'Xây dựng hòa bình đòi hỏi sự kiên nhẫn và lòng dũng cảm can ngăn xung đột.'
    }
  },
  {
    id: 'hop-tac',
    name: 'Hợp tác',
    englishName: 'Cooperation',
    iconName: 'Network',
    color: 'teal',
    gradient: 'from-teal-500 to-cyan-600',
    shortDescription: 'Cùng chung tay hành động, chia sẻ nguồn lực và kỹ năng để tạo ra sức mạnh cộng hưởng.',
    definition: 'Hợp tác là hành động các cá nhân phối hợp nhịp nhàng, tin cậy lẫn nhau để đạt được kết quả mà một người đơn lẻ không thể làm được.',
    meaning: 'Muốn đi nhanh hãy đi một mình, muốn đi xa hãy đi cùng nhau. Hợp tác là chìa khóa mở ra cánh cửa sáng tạo và thành công thời đại mới.',
    manifestations: [
      'Chủ động lắng nghe và tích hợp ý tưởng của người khác vào dự án chung.',
      'Sẵn sàng hỗ trợ phần việc của người khác khi họ gặp trục trặc.',
      'Minh bạch thông tin và tiến độ công việc với cả nhóm.',
      'Biết nhường nhịn và tìm ra giải pháp "hai bên cùng có lợi" (win-win).'
    ],
    studentExamples: [
      'Nhóm dự án STEM phân chia công việc theo thế mạnh: một bạn viết code, một bạn lắp ráp mạch, một bạn làm slide thuyết trình.',
      'Cùng nhau làm việc nhà với anh chị em để ba mẹ đỡ vất vả sau ngày dài làm việc.',
      'Tổ chức thảo luận nhóm ôn thi học kỳ hiệu quả.'
    ],
    caseIllustration: {
      title: 'Mô hình robot từ phế liệu',
      story: 'Để tham gia cuộc thi khoa học kỹ thuật, nhóm của An có 4 thành viên với cá tính rất khác nhau. Nhờ biết phân công dựa trên điểm mạnh của từng người và luôn họp rút kinh nghiệm sau mỗi vòng thử nghiệm, mô hình xe năng lượng mặt trời của nhóm đã vận hành trơn tru và giành giải thưởng sáng tạo.',
      lesson: 'Hợp tác biến sự đa dạng của mỗi cá nhân thành sức mạnh vô địch của một khối thống nhất.'
    },
    reflectionQuestions: [
      'Trong các lần làm việc nhóm, bạn thường là người thúc đẩy sự hợp tác hay vô tình tạo ra rào cản?',
      'Làm thế nào để lắng nghe người có quan điểm hoàn toàn khác mình trong một dự án chung?'
    ],
    quiz: {
      question: 'Khi làm việc nhóm và có hai thành viên đưa ra hai ý tưởng đối lập nhau, cách hợp tác xây dựng nhất là gì?',
      options: [
        {
          id: 'opt1',
          text: 'Tổ chức thảo luận để phân tích ưu - nhược điểm của từng ý tưởng, hoặc tìm cách kết hợp những điểm sáng của cả hai.',
          isHighlighted: true,
          explanation: 'Hợp tác sáng tạo là tìm kiếm giải pháp tối ưu từ sự đa dạng ý kiến.'
        },
        {
          id: 'opt2',
          text: 'Bỏ phiếu áp đảo để ép người thiểu số phải theo mà không giải thích gì thêm.',
          explanation: 'Cách làm này dễ tạo ra sự bất mãn và giảm động lực cống hiến của thành viên.'
        },
        {
          id: 'opt3',
          text: 'Thử nghiệm nhỏ cả hai phương án nếu điều kiện cho phép để có dữ liệu thực tế trước khi quyết định.',
          isHighlighted: true,
          explanation: 'Dựa trên thực nghiệm khách quan giúp đồng thuận nhóm vững chắc hơn.'
        }
      ],
      multiSelect: true,
      note: 'Hợp tác là nghệ thuật tìm kiếm tiếng nói chung để cùng phát triển.'
    }
  },
  {
    id: 'khoan-dung',
    name: 'Khoan dung',
    englishName: 'Tolerance & Forgiveness',
    iconName: 'Smile',
    color: 'indigo',
    gradient: 'from-indigo-500 to-blue-600',
    shortDescription: 'Rộng lòng tha thứ cho lỗi lầm, bao dung với khuyết điểm và tôn trọng sự đa dạng của cuộc sống.',
    definition: 'Khoan dung là tấm lòng cởi mở, không chấp nhặt những điều nhỏ nhặt, sẵn sàng tha thứ cho người khác cơ hội sửa sai và làm lại.',
    meaning: 'Khoan dung không phải là nhu nhược, mà là giải phóng chính mình khỏi gánh nặng của hận thù và mở đường cho sự hòa giải chân thành.',
    manifestations: [
      'Tha thứ khi người khác chân thành xin lỗi sau một sơ suất vô ý.',
      'Không nhắc lại lỗi lầm quá khứ của người khác để làm tổn thương họ.',
      'Cởi mở với những nền văn hóa, tín ngưỡng và lối sống khác biệt.',
      'Bao dung với chính bản thân khi mình vấp ngã, coi đó là bài học để vươn lên.'
    ],
    studentExamples: [
      'Không giận bạn khi bạn vô tình làm đổ nước làm ướt tập vở vừa viết xong.',
      'Tạo cơ hội để người bạn từng vi phạm kỷ luật tham gia vào hoạt động ngoại khóa của lớp.',
      'Tự tha thứ cho mình sau một lần thất bại trong kỳ thi và lên kế hoạch rèn luyện lại.'
    ],
    caseIllustration: {
      title: 'Bức tranh vẽ hỏng và vòng tay bè bạn',
      story: 'Bình vô tình va vào cánh tay của Vy khi Vy đang hoàn thiện bức tranh vẽ dự thi, tạo thành một vệt mực lem lớn. Vy dù rất tiếc nhưng khi thấy Bình rơm rớm nước mắt xin lỗi, Vy đã cười và nói: "Không sao đâu Bình, mình có thể biến vệt lem này thành một đám mây hoàng hôn rất độc đáo mà!".',
      lesson: 'Khoan dung có thể biến một sự cố đáng tiếc thành một kiệt tác của lòng nhân ái.'
    },
    reflectionQuestions: [
      'Có ai đó đã làm bạn tổn thương mà bạn vẫn chưa thể tha thứ được không?',
      'Khi bạn làm sai, bạn mong muốn nhận được sự khoan dung như thế nào từ người khác?'
    ],
    quiz: {
      question: 'Khi một người bạn đã từng nói xấu bạn nhận ra lỗi lầm và đến xin lỗi bạn chân thành, thái độ nào thể hiện lòng khoan dung có trí tuệ?',
      options: [
        {
          id: 'opt1',
          text: 'Lắng nghe lời xin lỗi, chấp nhận tha thứ và cùng bạn đặt ra ranh giới mới để xây dựng lại niềm tin từng bước.',
          isHighlighted: true,
          explanation: 'Khoan dung đi kèm với sự tỉnh táo giúp chữa lành mà vẫn bảo vệ được ranh giới cá nhân.'
        },
        {
          id: 'opt2',
          text: 'Tuyệt đối không bao giờ tha thứ và tìm cách trả đũa lại tương tự.',
          explanation: 'Nuôi dưỡng hận thù chỉ làm hao mòn năng lượng và niềm vui của chính mình.'
        },
        {
          id: 'opt3',
          text: 'Ghi nhận sự dũng cảm của bạn khi nhận lỗi, buông bỏ cảm xúc tiêu cực để tâm hồn nhẹ nhõm.',
          isHighlighted: true,
          explanation: 'Tha thứ trước hết là món quà bình an dành cho chính bản thân mình.'
        }
      ],
      multiSelect: true,
      note: 'Khoan dung là sức mạnh của một tâm hồn bao la và trưởng thành.'
    }
  },
  {
    id: 'tu-do',
    name: 'Tự do',
    englishName: 'Freedom & Autonomy',
    iconName: 'Feather',
    color: 'purple',
    gradient: 'from-purple-500 to-pink-600',
    shortDescription: 'Khả năng tự đưa ra quyết định độc lập đi kèm với trách nhiệm không xâm phạm quyền tự do của người khác.',
    definition: 'Tự do là quyền được suy nghĩ, biểu đạt và lựa chọn con đường sống của mình trong khuôn khổ đạo đức và tôn trọng cộng đồng.',
    meaning: 'Tự do đích thực không phải là thích làm gì thì làm một cách vô kỷ luật, mà là năng lực làm chủ ước muốn và chịu trách nhiệm về số phận mình.',
    manifestations: [
      'Dám theo đuổi đam mê và ước mơ lành mạnh của bản thân.',
      'Tự chủ trong việc quản lý thời gian, cảm xúc và các mối quan hệ.',
      'Tôn trọng quyền tự do lựa chọn và suy nghĩ của bạn bè xung quanh.',
      'Không bị lôi kéo mù quáng bởi những trào lưu tiêu cực trên mạng.'
    ],
    studentExamples: [
      'Tự giác sắp xếp thời gian biểu học tập và giải trí mà không cần ba mẹ phải nhắc nhở.',
      'Dũng cảm lựa chọn ngành học phù hợp với đam mê của mình sau khi đã tham khảo ý kiến người lớn.',
      'Tôn trọng quyền từ chối của người khác khi họ không muốn tham gia một hoạt động nào đó.'
    ],
    caseIllustration: {
      title: 'Tự do chọn lối đi riêng',
      story: 'Hầu hết bạn bè chọn học khối Tự nhiên, nhưng Lan đam mê hội họa và lịch sử. Sau khi trình bày nguyện vọng chín chắn và chứng minh quyết tâm bằng việc tự học vẽ miệt mài mỗi tối, Lan đã thuyết phục được gia đình ủng hộ con đường nghệ thuật của mình.',
      lesson: 'Tự do chỉ thực sự có giá trị khi nó được xây dựng trên sự kiên định, trách nhiệm và lòng say mê chân chính.'
    },
    reflectionQuestions: [
      'Bạn cảm thấy mình tự do nhất khi làm điều gì?',
      'Quyền tự do của bạn có bao giờ vô tình làm ảnh hưởng đến sự bình yên của những người xung quanh không?'
    ],
    quiz: {
      question: 'Khái niệm nào phản ánh đúng nhất về bản chất của sự tự do trong môi trường học đường?',
      options: [
        {
          id: 'opt1',
          text: 'Tự do sáng tạo, phát biểu ý kiến cá nhân nhưng luôn tôn trọng nội quy chung và cảm xúc của thầy cô, bạn bè.',
          isHighlighted: true,
          explanation: 'Tự do chân chính luôn gắn liền với kỷ luật tự giác và sự tôn trọng người khác.'
        },
        {
          id: 'opt2',
          text: 'Muốn vào lớp lúc nào thì vào, thích nói năng tự do không cần kiêng nể ai.',
          explanation: 'Đó là sự tùy tiện, vô tổ chức chứ không phải tự do đích thực.'
        },
        {
          id: 'opt3',
          text: 'Tự do từ chối những lời mời mọc làm điều sai trái từ bạn bè xấu mà không sợ bị tẩy chay.',
          isHighlighted: true,
          explanation: 'Năng lực nói "Không" với cái xấu là đỉnh cao của sự tự do nội tâm.'
        }
      ],
      multiSelect: true,
      note: 'Tự do nội tâm là khi bạn làm chủ được hành vi và giá trị của chính mình.'
    }
  },
  {
    id: 'gian-di',
    name: 'Giản dị',
    englishName: 'Simplicity',
    iconName: 'Leaf',
    color: 'lime',
    gradient: 'from-emerald-400 to-green-600',
    shortDescription: 'Lối sống mộc mạc, không cầu kỳ xa hoa, tìm thấy niềm vui trong những điều bình dị, chân phương.',
    definition: 'Giản dị là sự tự nhiên, chân thật trong lối sống, cách ăn mặc và giao tiếp; biết trân trọng những giá trị cốt lõi hơn là vẻ hào nhoáng bên ngoài.',
    meaning: 'Giản dị mang lại sự nhẹ nhõm cho tâm trí, giúp con người không bị cuốn vào vòng xoáy tiêu dùng đua đòi và giữ được tâm hồn thanh thản.',
    manifestations: [
      'Ăn mặc trang nhã, phù hợp hoàn cảnh, không chạy theo hàng hiệu xa xỉ.',
      'Nói năng giản dị, dễ hiểu, chân thành, không dùng lời sáo rỗng.',
      'Tìm thấy niềm vui trong những điều giản đơn: một cuốn sách hay, một buổi chiều hoàng hôn.',
      'Sống chan hòa, không kiểu cách hay xa cách với mọi người.'
    ],
    studentExamples: [
      'Sử dụng tập vở và đồ dùng học tập sạch sẽ, tiết kiệm cho đến hết thay vì đòi mua đồ mới liên tục.',
      'Dành trọn vẹn một buổi tối quây quần ăn cơm cùng gia đình thay vì cắm mặt vào điện thoại.',
      'Chia sẻ niềm vui chân thành khi một người bạn đạt thành tích tốt.'
    ],
    caseIllustration: {
      title: 'Món quà sinh nhật tự làm',
      story: 'Vào ngày sinh nhật mẹ, thay vì mua món quà đắt tiền vượt quá khả năng, Đăng đã tự tay dọn dẹp nhà cửa gọn gàng, nấu một bữa cơm giản dị và viết một bức thư cảm ơn mẹ. Mẹ Đăng đã xúc động rơi nước mắt vì món quà đong đầy tình cảm chân thật ấy.',
      lesson: 'Những điều quý giá nhất trên đời thường là những điều bình dị và chân thành nhất.'
    },
    reflectionQuestions: [
      'Có điều gì đơn sơ, mộc mạc trong cuộc sống hàng ngày mang lại cho bạn cảm giác bình yên?',
      'Làm thế nào để phân biệt giữa lối sống giản dị và sự xuề xòa, thiếu chăm chút?'
    ],
    quiz: {
      question: 'Hành động nào sau đây phản ánh lối sống giản dị tích cực của một học sinh thời đại số?',
      options: [
        {
          id: 'opt1',
          text: 'Sử dụng điện thoại vừa đủ nhu cầu học tập và kết nối, không chạy theo việc phải đổi đời máy mới nhất để khoe mẽ.',
          isHighlighted: true,
          explanation: 'Làm chủ công nghệ và biết trân trọng giá trị sử dụng thực chất là biểu hiện giản dị văn minh.'
        },
        {
          id: 'opt2',
          text: 'Không thèm tắm rửa, mặc quần áo lôi thôi đi học và cho rằng đó là giản dị.',
          explanation: 'Đó là sự cẩu thả, thiếu tôn trọng bản thân và cộng đồng, không phải giản dị.'
        },
        {
          id: 'opt3',
          text: 'Biết trân trọng những bữa cơm gia đình đầm ấm hơn là những bữa tiệc xa hoa đắt đỏ.',
          isHighlighted: true,
          explanation: 'Gắn kết với những giá trị tình cảm cốt lõi chính là tinh thần giản dị đích thực.'
        }
      ],
      multiSelect: true,
      note: 'Giản dị là làm cho cuộc sống trở nên nhẹ nhàng, sâu sắc và bớt áp lực.'
    }
  },
  {
    id: 'hanh-phuc',
    name: 'Hạnh phúc',
    englishName: 'Happiness & Well-being',
    iconName: 'Sparkle',
    color: 'yellow',
    gradient: 'from-amber-400 to-yellow-500',
    shortDescription: 'Cảm giác mãn nguyện, an yên và biết ơn bắt nguồn từ sự hòa hợp nội tâm và những việc làm ý nghĩa.',
    definition: 'Hạnh phúc là trạng thái thỏa mãn sâu sắc về mặt tinh thần, cảm nhận được ý nghĩa cuộc sống và sự bình an trong tâm hồn.',
    meaning: 'Hạnh phúc không phải là đích đến cuối cùng mà là cách chúng ta bước đi trên con đường đời; hạnh phúc sẽ nhân đôi khi được sẻ chia.',
    manifestations: [
      'Biết ơn những gì mình đang có thay vì luôn than vãn về những điều chưa đạt được.',
      'Tìm thấy niềm vui khi giúp đỡ người khác và làm những việc có ích cho cộng đồng.',
      'Cười nhiều hơn và lan tỏa năng lượng tích cực đến mọi người xung quanh.',
      'Sống trọn vẹn trong khoảnh khắc hiện tại.'
    ],
    studentExamples: [
      'Cảm thấy ấm lòng khi thấy một em nhỏ cười rạng rỡ vì nhận được món đồ chơi mình tặng.',
      'Mỗi tối trước khi đi ngủ, nhớ lại ba điều tốt lành đã diễn ra trong ngày.',
      'Tận hưởng cảm giác hoàn thành một bài tập khó sau bao nỗ lực tự suy nghĩ.'
    ],
    caseIllustration: {
      title: 'Hạnh phúc từ những nụ cười',
      story: 'Hương tham gia câu lạc bộ tình nguyện đọc sách cho các bạn nhỏ ở mái ấm tình thương vào mỗi sáng Chủ nhật. Dù phải dậy sớm và đạp xe xa, Hương luôn cảm thấy tràn đầy năng lượng và bình yên khi nhìn thấy những đôi mắt chăm chú, rạng rỡ của các em nhỏ.',
      lesson: 'Hạnh phúc đích thực không nằm ở chỗ ta nhận được bao nhiêu, mà ở chỗ ta đã cho đi bao nhiêu yêu thương.'
    },
    reflectionQuestions: [
      'Điều gì làm bạn mỉm cười tự nhiên nhất trong ngày hôm nay?',
      'Khi gặp khó khăn, làm thế nào để bạn tìm lại cảm giác hy vọng và bình an trong lòng?'
    ],
    quiz: {
      question: 'Theo góc nhìn khoa học hành vi và giá trị sống, hạnh phúc bền vững nhất được nuôi dưỡng từ nguồn nào?',
      options: [
        {
          id: 'opt1',
          text: 'Từ những mối quan hệ lành mạnh, lòng biết ơn và việc sống có mục đích, có ý nghĩa cho đời.',
          isHighlighted: true,
          explanation: 'Nghiên cứu tâm lý học chỉ ra các mối quan hệ sâu sắc và lòng vị tha tạo nên sự hạnh phúc lâu bền nhất.'
        },
        {
          id: 'opt2',
          text: 'Chỉ từ việc sở hữu thật nhiều tiền tài và liên tục mua sắm đồ đắt tiền.',
          explanation: 'Khoái cảm từ mua sắm thường suy giảm rất nhanh sau khi đạt được (thích nghi khoái lạc).'
        },
        {
          id: 'opt3',
          text: 'Từ khả năng chấp nhận những thăng trầm của cuộc sống với một tâm thế bình thản và hy vọng.',
          isHighlighted: true,
          explanation: 'Nội lực tinh thần vững vàng giúp con người luôn tìm thấy bình an dù hoàn cảnh đổi thay.'
        }
      ],
      multiSelect: true,
      note: 'Hạnh phúc là một kỹ năng có thể rèn luyện thông qua thói quen suy ngẫm và sẻ chia mỗi ngày.'
    }
  }
];

export const VALUES_DATA: LivingValue[] = BASE_VALUES_DATA.map((val) => {
  const expanded = VALUES_EXPANDED_DATA[val.id];
  if (!expanded) return val;
  return {
    ...val,
    definition: expanded.definition || val.definition,
    meaning: expanded.meaning || val.meaning,
    studentImportance: expanded.studentImportance,
    manifestations: expanded.manifestations?.length ? expanded.manifestations : val.manifestations,
    detailedStory: expanded.story,
    situations: expanded.situations,
    responsibility: expanded.responsibility,
    practicalExample: expanded.practicalExample
  };
});
