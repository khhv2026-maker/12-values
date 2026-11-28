import { ValueCaseStory, ValueRealSituation, ValueResponsibility } from '../types';

export interface ValueExpandedContent {
  definition: string;
  meaning: string;
  studentImportance: string;
  manifestations: string[];
  story: ValueCaseStory;
  situations: ValueRealSituation[];
  responsibility: ValueResponsibility;
  practicalExample: {
    title: string;
    description: string;
    keyTakeaway: string;
  };
}

export const VALUES_EXPANDED_DATA: Record<string, ValueExpandedContent> = {
  'yeu-thuong': {
    definition: 'Yêu thương là năng lực lắng nghe, thấu cảm sâu sắc và hành động vì hạnh phúc, sự an lành của chính mình và mọi người xung quanh mà không đòi hỏi đền đáp.',
    meaning: 'Yêu thương là chiếc la bàn gắn kết con người, xoa dịu những vết thương tinh thần, thu hẹp khoảng cách và biến những sự khác biệt thành động lực sẻ chia chân thành.',
    studentImportance: 'Đối với học sinh, yêu thương giúp xây dựng tình bạn gắn kết, hóa giải bạo lực học đường, tạo sự an tâm khi đến lớp và nuôi dưỡng lòng trắc ẩn để trưởng thành nhân hậu.',
    manifestations: [
      'Biết lắng nghe khi bạn bè hoặc người thân gặp khó khăn mà không vội vàng phán xét.',
      'Sẵn lòng giúp đỡ bằng những hành động nhỏ bé mà chân thành mỗi ngày.',
      'Yêu thương chính mình: biết tự chăm sóc sức khỏe thể chất và tinh thần, không tự hạ thấp bản thân.',
      'Bảo vệ và đồng cảm với những người yếu thế hoặc đang chịu áp lực trong lớp học và đời sống.'
    ],
    story: {
      title: 'Hộp sữa và tờ giấy nhớ trên ngăn bàn',
      characters: 'Minh (học sinh lớp 11) và Quân (bạn cùng bàn)',
      context: 'Trong giai đoạn chuẩn bị thi giữa kỳ, gia đình Quân gặp biến cố kinh tế nặng nề, Quân thường xuyên bỏ bữa sáng, đôi mắt mệt mỏi và trầm lặng.',
      conflict: 'Quân có lòng tự trọng cao, không muốn nhận sự thương hại hay hỏi han ồn ào từ các bạn.',
      action: 'Minh nhận thấy điều đó nên không bàn tán tò mò. Mỗi sáng sớm, Minh đến lớp sớm hơn và lặng lẽ đặt vào ngăn bàn của Quân một hộp sữa cùng mẩu giấy nhỏ: "Học bài thật tốt nhé, có gì cùng nhau vượt qua!".',
      story: 'Minh thấy Quân gần đây thường bỏ bữa sáng và trông mệt mỏi vì gia đình có chuyện buồn. Thay vì hỏi dò tò mò hay làm lớn chuyện, Minh âm thầm để một hộp sữa và mảnh giấy nhắn "Cố lên bạn nhé" trên ngăn bàn của Quân mỗi sáng. Sau kỳ thi, Quân đã giữ tất cả những mẩu giấy ấy trong sổ tay như nguồn động lực lớn nhất giúp bạn không bỏ cuộc.',
      lesson: 'Yêu thương không nhất thiết phải ồn ào; sự tế nhị, tôn trọng và thầm lặng đôi khi lại mang sức mạnh chở che lớn nhất.'
    },
    situations: [
      {
        domain: 'Trường học',
        title: 'Người bạn vừa nhận điểm kém trong giờ kiểm tra',
        scenario: 'Bạn cùng bàn của bạn vừa nhận bài kiểm tra Toán với điểm số rất thấp và ngồi gục đầu xuống bàn khóc vì sợ bố mẹ thất vọng.',
        reflectionPrompt: 'Bạn sẽ chọn im lặng lảng tránh, hay ngồi lại lắng nghe và khích lệ bạn ấy như thế nào để bạn không cảm thấy bị tổn thương?'
      },
      {
        domain: 'Gia đình',
        title: 'Bữa cơm tối sau ngày làm việc mệt mỏi của cha mẹ',
        scenario: 'Bố mẹ đi làm về muộn với vẻ mặt phờ phạc và có phần cáu kỉnh vì áp lực công việc ngoài xã hội.',
        reflectionPrompt: 'Thay vì hờn dỗi vì bố mẹ không dành thời gian chơi với mình, bạn có thể thể hiện sự yêu thương bằng cử chỉ chăm sóc cụ thể nào?'
      },
      {
        domain: 'Bạn bè',
        title: 'Một người bạn bị nhóm khác cô lập và đùa cợt',
        scenario: 'Trong giờ ra chơi, một bạn học ít nói trong lớp bị một nhóm bạn trêu chọc về ngoại hình và không ai muốn ngồi cùng.',
        reflectionPrompt: 'Bạn có dũng cảm bước đến ngồi cùng bạn ấy, bắt chuyện và rủ bạn tham gia trò chơi chung không?'
      },
      {
        domain: 'Cộng đồng',
        title: 'Cụ già bán vé số gặp cơn mưa bất chợt',
        scenario: 'Trên đường đi học về, bạn thấy một bà cụ bán vé số đang lúng túng che tấm ni-lông ướt sũng trong cơn mưa rào ven đường.',
        reflectionPrompt: 'Tình yêu thương và lòng trắc ẩn thôi thúc bạn có hành động hỗ trợ gì an toàn và thiết thực nhất lúc ấy?'
      },
      {
        domain: 'Đời sống hằng ngày',
        title: 'Bao dung với chính những lỗi lầm của bản thân',
        scenario: 'Bạn vô tình làm hỏng một việc quan trọng và cảm thấy cực kỳ tức giận, thất vọng, tự trách móc bản thân gay gắt.',
        reflectionPrompt: 'Làm thế nào để bạn thực hành yêu thương chính mình: chấp nhận sai sót như một bài học và kiên nhẫn cho bản thân cơ hội sửa sai?'
      }
    ],
    responsibility: {
      awareness: [
        'Nhận thức rằng yêu thương bắt đầu từ sự tôn trọng ranh giới và phẩm giá của người khác, không phải là sự áp đặt hay thương hại.',
        'Hiểu rằng yêu thương người khác phải song hành với việc trân trọng và chăm sóc sức khỏe tinh thần của chính bản thân mình.',
        'Nhận diện cảm xúc vị tha: mở lòng với sự khác biệt thay vì để sự phán xét dẫn dắt.'
      ],
      selfResponsibility: [
        'Không tự làm tổn thương bản thân bằng những lời chỉ trích tiêu cực bên trong tâm trí.',
        'Biết nói "Không" một cách hòa nhã khi một yêu cầu vượt quá giới hạn hoặc làm tổn hại đến giá trị của mình.',
        'Chăm sóc giấc ngủ, sức khỏe và đời sống tinh thần của bản thân mỗi ngày.'
      ],
      othersResponsibility: [
        'Luôn giữ thái độ ân cần, chân thành khi giao tiếp với thầy cô, cha mẹ và bạn bè.',
        'Chủ động bênh vực người yếu thế, tuyệt đối không hùa theo các hành vi bắt nạt hoặc nói xấu.',
        'Tế nhị giúp đỡ người gặp khó khăn mà không làm tổn thương lòng tự trọng của họ.'
      ],
      dailyActions: [
        'Nói lời cảm ơn chân thành đến người đã phục vụ hoặc giúp đỡ mình (bác bảo vệ, cô lao công, cha mẹ).',
        'Gửi một tin nhắn hỏi thăm, động viên một người bạn đang ốm hoặc đang có chuyện buồn.',
        'Dành 10 phút cuối ngày để lắng nghe người thân chia sẻ mà không cầm điện thoại.'
      ]
    },
    practicalExample: {
      title: 'Chiến dịch "Bàn tay ấm" trong lớp học',
      description: 'Lớp 10A lập ra một chiếc hộp thư ẩn danh "Gửi lời yêu thương". Mỗi khi có bạn trong lớp gặp áp lực điểm số hoặc chuyện buồn gia đình, các thành viên khác sẽ viết những lời nhắn nhủ chân thành, khích lệ bỏ vào hộp để bạn mở ra sau giờ học.',
      keyTakeaway: 'Yêu thương lan tỏa mạnh mẽ nhất khi nó được thể hiện bằng sự quan tâm đều đặn, không vụ lợi và tạo nên một không gian học đường an toàn cho mọi người.'
    }
  },

  'trach-nhiem': {
    definition: 'Trách nhiệm là ý thức rõ ràng về bổn phận của bản thân, dám cam kết, hoàn thành công việc và dũng cảm đón nhận hậu quả từ những lựa chọn, lời nói và hành vi của chính mình.',
    meaning: 'Trách nhiệm tạo nên uy tín cá nhân, là nền tảng để xây dựng lòng tin cậy trong xã hội và giúp mỗi người làm chủ vận mệnh, không trở thành nạn nhân của hoàn cảnh.',
    studentImportance: 'Đối với học sinh, tinh thần trách nhiệm giúp rèn luyện tính tự giác trong học tập, hoàn thành tốt nhiệm vụ tập thể, được bạn bè tin cậy và chuẩn bị vững vàng cho cuộc sống trưởng thành.',
    manifestations: [
      'Đúng giờ trong các buổi hẹn, tiết học và giữ trọn lời hứa đã đưa ra.',
      'Dũng cảm nhận lỗi khi làm sai thay vì tìm cách thoái thác hay đổ lỗi cho hoàn cảnh.',
      'Chủ động hoàn thành phần việc được giao trong nhóm trước hạn chót.',
      'Có ý thức giữ gìn vệ sinh chung, bảo vệ tài sản công cộng và môi trường sống.'
    ],
    story: {
      title: 'Lỗi lầm trong buổi biểu diễn văn nghệ',
      characters: 'Tuấn (trưởng ban âm thanh lớp) và đội múa',
      context: 'Buổi lễ bế giảng toàn trường có sự tham dự của hơn 1000 học sinh và thầy cô giáo, lớp Tuấn biểu diễn tiết mục mở màn.',
      conflict: 'Do mải nói chuyện với bạn, Tuấn bấm nhầm đĩa nhạc khiến đội múa phải ngưng giữa chừng và bối rối trên sân khấu.',
      action: 'Tuấn có thể đổ lỗi cho máy tính bị đơ, nhưng bạn đã lập tức nhận lỗi với thầy cô, sau đó trực tiếp đến hậu trường cúi đầu xin lỗi toàn đội múa và hứa sẽ phụ trách chu đáo phần việc còn lại.',
      story: 'Tuấn là người phụ trách âm thanh cho buổi lễ bế giảng nhưng mải nói chuyện nên bật nhầm bài nhạc khiến tiết mục múa bị gián đoạn. Sau buổi diễn, Tuấn không đổ lỗi cho mạng chập chờn hay thiết bị cũ mà trực tiếp gặp đội múa để xin lỗi chân thành và tự nhận trách nhiệm trước thầy cô.',
      lesson: 'Dũng khí nhận lỗi không làm bạn yếu đi, mà chính là bằng chứng rõ nhất của sự trưởng thành và tinh thần trách nhiệm.'
    },
    situations: [
      {
        domain: 'Trường học',
        title: 'Trực nhật lớp vào buổi sáng mùa đông lạnh giá',
        scenario: 'Đến phiên bạn trực nhật lớp học, nhưng sáng nay trời mưa rét và bạn ngủ dậy hơi muộn, nếu đi trực nhật thì sẽ rất vội vã.',
        reflectionPrompt: 'Bạn sẽ chọn đi sớm để lớp học sạch sẽ đón thầy cô, hay mặc kệ để các bạn khác phải quét dọn thay mình?'
      },
      {
        domain: 'Gia đình',
        title: 'Đã nhận lời rửa bát nhưng mải chơi game với bạn',
        scenario: 'Bạn đã hứa với mẹ sẽ dọn dẹp bếp sau bữa cơm, nhưng bạn bè rủ vào một trận đấu game quan trọng và mẹ sắp đi làm về.',
        reflectionPrompt: 'Ý thức trách nhiệm sẽ nhắc nhở bạn ưu tiên hoàn thành lời hứa với gia đình trước hay để trò chơi chi phối?'
      },
      {
        domain: 'Bạn bè',
        title: 'Làm rách trang sách mượn của bạn thân',
        scenario: 'Bạn vô tình làm đổ nước làm hỏng cuốn sách truyện tranh giới hạn mà bạn thân rất yêu quý cho mượn.',
        reflectionPrompt: 'Bạn sẽ âm thầm trả lại coi như không biết, hay chủ động xin lỗi và tìm cách bù đắp xứng đáng?'
      },
      {
        domain: 'Cộng đồng',
        title: 'Rác thải sau buổi cắm trại của nhóm bạn',
        scenario: 'Sau buổi dã ngoại tại công viên, mọi người đã mệt và một số bạn đề xuất để lại túi rác cho công nhân quét dọn.',
        reflectionPrompt: 'Bạn sẽ thể hiện trách nhiệm công dân như thế nào để bảo vệ không gian chung của cộng đồng?'
      },
      {
        domain: 'Đời sống hằng ngày',
        title: 'Nhận kết quả bài kiểm tra không như mong muốn',
        scenario: 'Bạn bị điểm kém môn Lịch sử. Bạn có xu hướng nghĩ "do đề thi quá khó và thầy cô chấm khắt khe".',
        reflectionPrompt: 'Làm thế nào để chuyển đổi suy nghĩ đổ lỗi thành tinh thần tự chịu trách nhiệm về kế hoạch ôn tập của mình?'
      }
    ],
    responsibility: {
      awareness: [
        'Hiểu rằng mỗi hành động hôm nay đều tạo ra kết quả trong tương lai, và ta là người chịu trách nhiệm chính về tương lai đó.',
        'Nhận thức rõ hậu quả của thói quen trì hoãn đối với bản thân và những người đang trông cậy vào mình.',
        'Tôn trọng những cam kết đạo đức và xã hội mà mình đã đồng ý tham gia.'
      ],
      selfResponsibility: [
        'Tự giác lập kế hoạch học tập cá nhân, không đợi bố mẹ hay thầy cô phải đôn đốc.',
        'Chấp nhận hậu quả khi mình trễ hẹn hoặc làm sai và tích cực tìm giải pháp khắc phục.',
        'Giữ lời hứa với chính mình trong việc rèn luyện thói quen tốt.'
      ],
      othersResponsibility: [
        'Hoàn thành đầy đủ phần việc của mình khi tham gia bất kỳ dự án nhóm nào.',
        'Bảo quản cẩn thận đồ dùng và tài liệu mượn của người khác.',
        'Chủ động gánh vác việc chung khi thấy tập thể đang cần người hỗ trợ.'
      ],
      dailyActions: [
        'Dọn dẹp góc học tập và giường ngủ ngay ngắn trước khi ra khỏi phòng mỗi sáng.',
        'Ghi chép danh sách công việc cần làm trong ngày và hoàn thành đúng thời hạn.',
        'Đến sớm 5 phút trước mọi cuộc hẹn hoặc buổi học.'
      ]
    },
    practicalExample: {
      title: 'Bản cam kết học tập của nhóm bạn 11B',
      description: 'Nhóm học tập 4 bạn đã cùng nhau ký bản cam kết: ai nộp bài tập muộn quá 15 phút sẽ tự nguyện trực nhật thay cho cả nhóm vào ngày hôm sau. Không ai phạt ai, tất cả đều tự giác tuân thủ và kết quả học kỳ đó cả 4 bạn đều tiến bộ vượt bậc.',
      keyTakeaway: 'Trách nhiệm cá nhân khi được cam kết rõ ràng sẽ tạo nên sức mạnh kỷ luật tự thân bền vững nhất.'
    }
  },

  'ton-trong': {
    definition: 'Tôn trọng là thái độ công nhận phẩm giá, ranh giới cá nhân, quyền tự do và sự khác biệt về quan điểm, lối sống, bản sắc của người khác cũng như của chính bản thân mình.',
    meaning: 'Tôn trọng là viên gạch nền móng ngăn chặn bạo lực học đường, hóa giải mâu thuẫn xã hội và tạo ra một môi trường an toàn, bình đẳng để mỗi cá nhân tự tin phát huy tiềm năng.',
    studentImportance: 'Đối với học sinh, tôn trọng giúp xây dựng văn hóa giao tiếp thanh lịch, hòa đồng với bạn bè từ mọi hoàn cảnh, biết lắng nghe đa chiều và được mọi người quý mến, tôn trọng trở lại.',
    manifestations: [
      'Lắng nghe khi người khác đang nói, không ngắt lời, cướp lời hay giễu cợt.',
      'Tôn trọng không gian riêng tư, đồ đạc và những bí mật bạn bè tâm sự.',
      'Chấp nhận và trân trọng sự đa dạng về sở thích, ngoại hình, xuất thân của người khác.',
      'Tôn trọng bản thân: không hạ thấp phẩm giá của mình để làm vừa lòng người khác một cách mù quáng.'
    ],
    story: {
      title: 'Ý kiến trái chiều trong giờ tranh luận',
      characters: 'Mai và Hoàng (học sinh lớp 11)',
      context: 'Trong tiết học Giáo dục công dân về một chủ đề xã hội đương đại gây nhiều tranh cãi.',
      conflict: 'Mai đưa ra một góc nhìn hoàn toàn trái ngược với số đông cả lớp, nhiều bạn bắt đầu xì xào cười cợt chế giễu quan điểm của Mai.',
      action: 'Hoàng đứng lên xin phát biểu, lịch sự yêu cầu cả lớp giữ trật tự và nói: "Mình không đồng tình với kết luận của Mai, nhưng mình rất tôn trọng sự dũng cảm và lý lẽ riêng của bạn ấy."',
      story: 'Trong giờ Giáo dục công dân, Mai đưa ra một quan điểm hoàn toàn trái ngược với hầu hết các bạn trong lớp. Thay vì cười ồ lên chê bai, Hoàng đã xung phong nói: "Mình không đồng tình với lập luận của Mai, nhưng mình rất trân trọng sự dũng cảm của bạn khi nói lên góc nhìn mới." Nhờ sự tôn trọng của Hoàng, không khí lớp học chuyển từ chế giễu sang thảo luận học thuật sôi nổi.',
      lesson: 'Bất đồng quan điểm không đồng nghĩa với bất kính; tôn trọng chính là nền tảng để đối thoại văn minh.'
    },
    situations: [
      {
        domain: 'Trường học',
        title: 'Bạn cùng lớp có phong cách ăn mặc hoặc sở thích khác biệt',
        scenario: 'Một bạn mới chuyển trường đến có thói quen ăn nói rụt rè và sở thích nghe dòng nhạc cổ điển mà số đông lớp cho là "kỳ quặc".',
        reflectionPrompt: 'Bạn sẽ hùa theo nhóm bạn trêu chọc hay chủ động tìm hiểu và tôn trọng sự khác biệt độc đáo đó?'
      },
      {
        domain: 'Gia đình',
        title: 'Tôn trọng không gian và ý kiến của anh chị em trong nhà',
        scenario: 'Em của bạn muốn đọc sách yên tĩnh nhưng bạn lại muốn bật nhạc to trong phòng chung.',
        reflectionPrompt: 'Làm thế nào để bạn thể hiện sự tôn trọng không gian riêng của người thân trong gia đình?'
      },
      {
        domain: 'Bạn bè',
        title: 'Nhìn thấy tin nhắn riêng tư trên màn hình điện thoại của bạn',
        scenario: 'Bạn của bạn để quên điện thoại trên bàn và màn hình sáng lên hiện tin nhắn riêng tư nhạy cảm.',
        reflectionPrompt: 'Sự tôn trọng ranh giới nhắc nhở bạn úp máy xuống hay tò mò đọc trộm nội dung?'
      },
      {
        domain: 'Cộng đồng',
        title: 'Thái độ ứng xử với những cô chú lao động phổ thông',
        scenario: 'Bạn gặp bác bảo vệ hoặc cô lao công đang dọn dẹp hành lang trường học giữa giờ trưa nắng.',
        reflectionPrompt: 'Bạn có chủ động chào hỏi lễ phép và tránh xả rác bừa bãi để tôn trọng công sức lao động của họ không?'
      },
      {
        domain: 'Đời sống hằng ngày',
        title: 'Tôn trọng giới hạn của chính mình khi bị rủ rê',
        scenario: 'Nhóm bạn rủ bạn tham gia một trò chơi mạo hiểm hoặc vi phạm quy định mà trong lòng bạn cảm thấy bất an.',
        reflectionPrompt: 'Tôn trọng bản thân giúp bạn dũng cảm từ chối dứt khoát như thế nào mà không sợ bị chê là "kém cỏi"?'
      }
    ],
    responsibility: {
      awareness: [
        'Nhận thức rằng mỗi con người đều có giá trị và quyền được đối xử công bằng bất kể xuất thân, năng lực hay ngoại hình.',
        'Hiểu rằng bất đồng ý kiến là điều tự nhiên; phê bình ý kiến chứ không xúc phạm nhân phẩm người phát biểu.',
        'Ý thức sâu sắc về ranh giới cá nhân: không xâm phạm không gian, tài sản và cảm xúc của người khác.'
      ],
      selfResponsibility: [
        'Tự tôn trọng bản thân: ăn mặc chỉn chu, giữ lời nói chuẩn mực và bảo vệ lòng tự trọng lành mạnh.',
        'Không để người khác lăng mạ hay chèn ép mình một cách vô lý.',
        'Chấp nhận những thiếu sót của bản thân để kiên trì hoàn thiện.'
      ],
      othersResponsibility: [
        'Luôn gõ cửa trước khi bước vào phòng của người khác.',
        'Lắng nghe trọn vẹn người đối diện trước khi đưa ra nhận xét phản biện.',
        'Tuyệt đối không lấy khuyết điểm ngoại hình hay hoàn cảnh gia đình của bạn ra làm trò đùa.'
      ],
      dailyActions: [
        'Chào hỏi lễ phép thầy cô, cha mẹ và cảm ơn những người xung quanh mỗi khi nhận sự giúp đỡ.',
        'Hỏi ý kiến bạn trước khi mượn bút, sách hoặc đồ dùng cá nhân.',
        'Kiềm chế không ngắt lời khi người khác đang trình bày quan điểm.'
      ]
    },
    practicalExample: {
      title: 'Quy tắc "3 giây lắng nghe" trong giờ sinh hoạt lớp',
      description: 'Lớp 11C thống nhất quy tắc: khi một bạn phát biểu xong, cả lớp sẽ dành 3 giây im lặng suy ngẫm trước khi có người khác giơ tay phản biện. Nhờ vậy, không ai bị ngắt lời và mọi ý kiến đều được trân trọng lắng nghe.',
      keyTakeaway: 'Tôn trọng bắt đầu từ hành vi đơn giản nhất: nhường khoảng lặng để lắng nghe người khác trọn vẹn.'
    }
  },

  'doan-ket': {
    definition: 'Đoàn kết là sự gắn kết ý chí, tấm lòng và hành động của một tập thể để cùng hướng tới mục tiêu tốt đẹp chung, tương trợ lẫn nhau và không bỏ lại bất kỳ ai phía sau.',
    meaning: 'Một que diêm đơn độc dễ bị gió dập tắt, nhưng một bó đuốc bùng cháy sẽ thắp sáng cả đêm đen. Đoàn kết tạo ra sức mạnh cộng hưởng vượt xa năng lực của từng cá nhân đơn lẻ.',
    studentImportance: 'Đối với học sinh, tinh thần đoàn kết tạo nên tập thể lớp vững mạnh, giúp đỡ nhau cùng tiến bộ trong học tập, tạo nên những kỷ niệm học trò đẹp đẽ và vượt qua mọi thử thách tập thể.',
    manifestations: [
      'Biết đặt lợi ích và mục tiêu chung lên trên cái tôi cá nhân khi làm việc tập thể.',
      'Sẵn sàng kéo tay nâng đỡ bạn học yếu hơn hoặc bạn có hoàn cảnh khó khăn cùng tiến bộ.',
      'Tạo cơ hội để mọi thành viên đều có tiếng nói và được đóng góp trong các quyết định chung.',
      'Chủ động hòa giải và bảo vệ tập thể khỏi những hiểu lầm hay sự chia rẽ bè phái.'
    ],
    story: {
      title: 'Bức tranh tường của chi đội 11A',
      characters: 'Linh (lớp trưởng) và tập thể học sinh lớp 11A',
      context: 'Hội trại truyền thống của trường phát động cuộc thi vẽ tranh bích họa khổ lớn về chủ đề Khát vọng tuổi trẻ.',
      conflict: 'Trong lớp có bạn vẽ phong cách truyện tranh, có bạn thích vẽ phong cảnh, có bạn chữ đẹp nhưng vẽ yếu, các nhóm tranh cãi gay gắt suýt bỏ cuộc.',
      action: 'Linh đã họp lớp và đề xuất sơ đồ phối hợp: bạn giỏi phác thảo vẽ bố cục tổng thể, bạn giỏi phối màu phụ trách mảng lớn, bạn tỉ mỉ vẽ chi tiết và các bạn chữ đẹp viết thông điệp cổ động.',
      story: 'Lớp 11A được giao vẽ bức tranh cổ động cho hội trại nhưng các bạn mỗi người một phong cách vẽ. Linh đã đề xuất chia bức tường thành nhiều ô phối hợp: bạn giỏi phác thảo vẽ khung, bạn giỏi phối màu tô nền, bạn viết chữ đẹp viết khẩu hiệu. Kết quả bức tranh đoạt giải nhất hội trại nhờ sự gắn kết hài hòa.',
      lesson: 'Đoàn kết không phải là bắt mọi người phải giống hệt nhau, mà là hòa âm các nét độc đáo thành một bản hòa ca trọn vẹn.'
    },
    situations: [
      {
        domain: 'Trường học',
        title: 'Bạn cùng lớp bị đuối sức trong môn chạy bền thể dục',
        scenario: 'Trong giờ kiểm tra chạy bền, một bạn thể lực yếu bị tụt lại phía sau và thở dốc, sắp bỏ cuộc.',
        reflectionPrompt: 'Bạn và các bạn khác trong lớp sẽ đứng ngoài cười đùa hay cùng chạy theo cổ vũ và khích lệ bạn về đích?'
      },
      {
        domain: 'Gia đình',
        title: 'Cả nhà cùng nhau tổng vệ sinh đón Tết',
        scenario: 'Cuối năm bận rộn, cha mẹ đang tất bật dọn dẹp nhà cửa trong khi bạn có lịch hẹn đi chơi với bạn bè.',
        reflectionPrompt: 'Tinh thần đoàn kết gia đình thôi thúc bạn sắp xếp thời gian chung tay cùng cha mẹ như thế nào?'
      },
      {
        domain: 'Bạn bè',
        title: 'Một thành viên trong nhóm không theo kịp tiến độ học tập',
        scenario: 'Nhóm bạn đang ôn thi học sinh giỏi nhưng một bạn bị ốm nghỉ học nhiều buổi nên mất căn bản.',
        reflectionPrompt: 'Bạn sẽ đề xuất loại bạn ra khỏi nhóm hay cùng nhau phân công kèm cặp để bạn bắt kịp nhịp độ?'
      },
      {
        domain: 'Cộng đồng',
        title: 'Quyên góp sách vở ủng hộ học sinh vùng lũ lụt',
        scenario: 'Nhà trường phát động phong trào ủng hộ đồng bào miền Trung bị thiên tai tàn phá.',
        reflectionPrompt: 'Bạn và tập thể lớp có thể đoàn kết tổ chức những hoạt động thiết thực nào để lan tỏa sự tương thân tương ái?'
      },
      {
        domain: 'Đời sống hằng ngày',
        title: 'Hóa giải tin đồn gây chia rẽ trong nội bộ lớp',
        scenario: 'Xuất hiện một tin đồn thất thiệt khiến hai nhóm bạn thân trong lớp nghi kỵ và xa lánh nhau.',
        reflectionPrompt: 'Bạn sẽ đứng về một phe để công kích phe kia, hay chủ động làm cầu nối để các bên ngồi lại nói chuyện thẳng thắn?'
      }
    ],
    responsibility: {
      awareness: [
        'Nhận thức rằng thành công của tập thể là thành công chung của mọi thành viên, không ai là người thừa thãi.',
        'Hiểu rằng sự chia rẽ bè phái làm suy yếu sức mạnh chung và tạo ra môi trường sống độc hại.',
        'Nuôi dưỡng tinh thần tương thân tương ái: lá lành đùm lá rách trong mọi hoàn cảnh.'
      ],
      selfResponsibility: [
        'Sẵn sàng gác lại sự tự ái cá nhân để phối hợp nhịp nhàng vì mục tiêu chung của lớp.',
        'Tích cực tham gia các phong trào tập thể với thái độ xây dựng và nhiệt huyết.',
        'Không lan truyền tin đồn thất thiệt gây mất đoàn kết nội bộ.'
      ],
      othersResponsibility: [
        'Chủ động kéo những bạn rụt rè, ít nói vào các hoạt động tập thể.',
        'Động viên và bảo vệ bạn bè khi thấy bạn bị nhóm khác chèn ép.',
        'Chia sẻ tài liệu học tập và kinh nghiệm làm bài bổ ích cho các bạn cùng lớp.'
      ],
      dailyActions: [
        'Chủ động giúp đỡ bạn cùng bàn khi bạn gặp khúc mắc trong bài học khó.',
        'Tham gia nhiệt tình vào các buổi lao động, văn nghệ hoặc thể thao của tập thể lớp.',
        'Nói lời động viên cả nhóm mỗi khi hoàn thành xong một giai đoạn công việc.'
      ]
    },
    practicalExample: {
      title: 'Đôi bạn cùng tiến ở Trường THPT Nguyễn Trãi',
      description: 'Mô hình ghép đôi một bạn học khá môn Tự nhiên với một bạn khá môn Xã hội để hỗ trợ chéo nhau mỗi tuần. Kết thúc năm học, 100% các cặp đôi đều đạt danh hiệu học sinh Giỏi và lớp đạt danh hiệu Chi đoàn Xuất sắc.',
      keyTakeaway: 'Đoàn kết không chỉ là khẩu hiệu, mà là những hành động cụ thể nâng đỡ nhau từng bước một mỗi ngày.'
    }
  },

  'trung-thuc': {
    definition: 'Trung thực là sự ngay thẳng trong lời nói và hành vi, tôn trọng sự thật khách quan, không gian dối, không vụ lợi và sống nhất quán với các chuẩn mực đạo đức.',
    meaning: 'Trung thực là nền tảng của niềm tin; mất đi trung thực, mọi thành tích hay lời khen ngợi đều trở nên vô nghĩa. Người trung thực luôn có được sự thanh thản và tôn trọng bền vững.',
    studentImportance: 'Đối với học sinh, trung thực trong thi cử và học tập giúp đánh giá đúng thực lực bản thân, rèn luyện bản lĩnh kiên cường, xây dựng nhân cách trong sáng và không sợ hãi.',
    manifestations: [
      'Không gian lận trong thi cử, kiểm tra và không sao chép bài của người khác.',
      'Dám nói sự thật một cách khéo léo, không thêu dệt tin đồn hay bóp méo thông tin.',
      'Nhặt được của rơi tìm cách trả lại cho người đánh mất.',
      'Sống thật với cảm xúc và khả năng của bản thân, không giả tạo hay khoe khoang ảo tưởng.'
    ],
    story: {
      title: 'Điểm số hay sự thanh thản tâm hồn',
      characters: 'Khang (học sinh lớp 11) và thầy giáo dạy Lý',
      context: 'Kỳ thi học kỳ mang tính quyết định để xét học bổng học sinh xuất sắc của trường.',
      conflict: 'Trong lúc làm bài thi, Khang vô tình thấy tài liệu của bạn ngồi phía trước rơi sang lối đi, câu trả lời đang nằm ngay trước mắt và Khang đang bí một câu 2 điểm.',
      action: 'Một thoáng cám dỗ trôi qua, nhưng Khang quyết định quay mặt đi và làm bài bằng thực lực của mình. Sau khi có kết quả, dù điểm Lý chỉ đạt 8.0 thay vì 10, Khang cảm thấy lòng nhẹ nhõm và tự hào tuyệt đối.',
      story: 'Trong kỳ thi chọn học sinh giỏi, Khang vô tình nhìn thấy tài liệu bạn phía trước rơi ra. Một khoảnh khắc cám dỗ thoáng qua, nhưng Khang đã chọn tự làm bài bằng thực lực của mình. Dù điểm không phải tuyệt đối, Khang nhận về sự tự hào trọn vẹn từ ba mẹ và sự thanh thản trong tâm hồn.',
      lesson: 'Điểm số có thể phai mờ theo thời gian, nhưng phẩm chất trung thực sẽ đi cùng bạn suốt cả cuộc đời.'
    },
    situations: [
      {
        domain: 'Trường học',
        title: 'Thầy cô chấm bài kiểm tra thừa điểm cho bạn',
        scenario: 'Khi nhận lại bài kiểm tra Toán, bạn phát hiện thầy cộng nhầm thêm 1.5 điểm giúp bạn đạt điểm Giỏi.',
        reflectionPrompt: 'Bạn sẽ im lặng giữ điểm số đó hay chủ động mang bài lên nhờ thầy đính chính lại đúng thực lực?'
      },
      {
        domain: 'Gia đình',
        title: 'Lỡ làm vỡ món đồ kỷ niệm quý giá của mẹ',
        scenario: 'Trong lúc đùa nghịch trong phòng khách, bạn vô tình làm vỡ chiếc bình gốm mà mẹ rất nâng niu.',
        reflectionPrompt: 'Bạn sẽ đổ lỗi cho chú mèo chạy qua hay dũng cảm đến trước mặt mẹ xin lỗi và nhận trách nhiệm?'
      },
      {
        domain: 'Bạn bè',
        title: 'Bạn thân nhờ bạn điểm danh hộ trong buổi học thêm',
        scenario: 'Bạn thân ngủ quên và nhắn tin nhờ bạn ký tên điểm danh hộ để không bị giáo viên báo về cho gia đình.',
        reflectionPrompt: 'Làm thế nào để bạn từ chối khéo léo mà vẫn giúp bạn mình hiểu ra sự nguy hại của việc gian dối?'
      },
      {
        domain: 'Cộng đồng',
        title: 'Nhặt được chiếc ví có nhiều tiền mặt ở sân trường',
        scenario: 'Dưới gốc cây bàng ở sân trường giờ ra chơi, bạn nhặt được một chiếc ví dày cộm tiền cùng nhiều giấy tờ tùy thân.',
        reflectionPrompt: 'Hành động trung thực nào sẽ đưa chiếc ví về đúng chủ nhân nhanh chóng và minh bạch nhất?'
      },
      {
        domain: 'Đời sống hằng ngày',
        title: 'Cô bán hàng trả nhầm tiền thừa quá nhiều cho bạn',
        scenario: 'Mua đồ ăn sáng hết 20 nghìn, bạn đưa tờ 50 nghìn nhưng cô bán hàng trả nhầm lại tờ 500 nghìn vì tưởng bạn đưa tờ 500.',
        reflectionPrompt: 'Bạn sẽ bước đi thật nhanh hay quay lại gửi trả ngay số tiền thừa cho người bán hàng vất vả?'
      }
    ],
    responsibility: {
      awareness: [
        'Nhận thức rõ giá trị của sự thanh thản nội tâm: không phải sống trong lo sợ bị phát hiện lừa dối.',
        'Hiểu rằng một lời nói dối sẽ đòi hỏi mười lời nói dối khác để che đậy và cuối cùng sẽ phá hủy chữ tín.',
        'Phân biệt giữa sự thật chân thành xây dựng và việc nói năng thô lỗ, thiếu tế nhị.'
      ],
      selfResponsibility: [
        'Tuyệt đối trung thực với chính bản thân về điểm mạnh và điểm yếu để không ngừng tiến bộ.',
        'Nghiêm túc tự làm bài tập và bài kiểm tra, coi sai sót là cơ hội học hỏi quý giá.',
        'Dám dũng cảm thừa nhận thiếu sót khi chưa hoàn thành nhiệm vụ.'
      ],
      othersResponsibility: [
        'Nói lời chân thật khi góp ý cho bạn bè, không nịnh bợ hay tâng bốc sai sự thật.',
        'Minh bạch tài chính trong các quỹ lớp hoặc hoạt động thu chi tập thể.',
        'Bảo vệ những người dám dũng cảm đứng lên nói sự thật.'
      ],
      dailyActions: [
        'Tự giác gấp tài liệu khi làm bài kiểm tra 15 phút mà không cần thầy cô giám sát.',
        'Nói thật với cha mẹ về lý do đi học muộn thay vì viện cớ kẹt xe hay hỏng xe.',
        'Trả lại đồ dùng mượn của bạn đúng hiện trạng ban đầu.'
      ]
    },
    practicalExample: {
      title: 'Tủ sách "Tự giác trả tiền" tại hành lang trường học',
      description: 'Trường học đặt một quầy nước ngọt và bánh mì không người bán, bên cạnh chỉ có một chiếc hộp đựng tiền và bảng giá. Sau một năm triển khai, số tiền thu về luôn khớp 100% so với lượng hàng bán ra, minh chứng cho ý thức trung thực tuyệt vời của học sinh.',
      keyTakeaway: 'Trung thực được rèn luyện từ những hành vi nhỏ nhất khi chỉ có một mình ta đối diện với lương tâm.'
    }
  },

  'khiem-ton': {
    definition: 'Khiêm tốn là thái độ đánh giá đúng mực về bản thân, không tự cao tự đại, luôn tôn trọng người khác và luôn sẵn sàng học hỏi từ mọi người xung quanh.',
    meaning: 'Khiêm tốn là chiếc túi rỗng sẵn sàng đón nhận tri thức mới. Càng trưởng thành, bông lúa càng cúi đầu; người có thực tài luôn giữ thái độ hòa nhã, khiêm nhường.',
    studentImportance: 'Đối với học sinh, khiêm tốn giúp duy trì tinh thần cầu thị, không ngủ quên trên chiến thắng, giữ được tình bạn trong sáng và nhận được sự chỉ bảo tận tình từ thầy cô.',
    manifestations: [
      'Không khoe khoang về điểm số, thành tích hay hoàn cảnh gia đình của mình.',
      'Chăm chú lắng nghe và học hỏi những điểm tốt từ bạn bè, kể cả những người học chưa giỏi bằng mình.',
      'Chân thành cảm ơn khi được người khác góp ý về những thiếu sót của bản thân.',
      'Sẵn sàng chia sẻ kiến thức mà không có thái độ trịch thượng hay kẻ cả.'
    ],
    story: {
      title: 'Người chiến thắng thầm lặng',
      characters: 'Huy (quán quân cuộc thi học sinh giỏi) và các bạn cùng lớp',
      context: 'Huy xuất sắc giành giải Nhất môn Toán cấp thành phố và được tuyên dương trước toàn trường.',
      conflict: 'Nhiều bạn bè tò mò xem Huy có tỏ ra kiêu ngạo hay xa cách với các bạn trong lớp sau giải thưởng lớn không.',
      action: 'Khi được phỏng vấn, Huy gửi lời cảm ơn sâu sắc tới thầy cô, gia đình và đặc biệt cảm ơn những người bạn trong đội tuyển đã cùng thức khuya giải đề. Sau giờ chào cờ, Huy vẫn vui vẻ ngồi phụ đạo lại các bài toán cơ bản cho bạn cùng bàn.',
      story: 'Huy giành vòng nguyệt quế trong cuộc thi đố vui toàn trường. Khi được phỏng vấn, thay vì nói về sự xuất sắc cá nhân, Huy gửi lời cảm ơn tới các thầy cô giáo đã tận tình chỉ dạy, cảm ơn các bạn đối thủ đã cống hiến những phần thi xuất sắc và cảm ơn ba mẹ luôn đồng hành.',
      lesson: 'Khiêm tốn không làm mờ đi ánh hào quang của bạn, mà khiến ánh hào quang ấy trở nên ấm áp và truyền cảm hứng hơn.'
    },
    situations: [
      {
        domain: 'Trường học',
        title: 'Đạt điểm 10 duy nhất của lớp trong bài kiểm tra khó',
        scenario: 'Cả lớp bị điểm thấp trong một đề thi Văn hóc búa, riêng bạn đạt điểm 10 trọn vẹn và được cô giáo khen ngợi.',
        reflectionPrompt: 'Bạn sẽ giơ bài khoe khắp lớp hay giữ thái độ hòa nhã và chia sẻ kinh nghiệm ôn tập khi bạn bè hỏi thăm?'
      },
      {
        domain: 'Gia đình',
        title: 'Được cha mẹ khen ngợi trước mặt họ hàng',
        scenario: 'Trong bữa tiệc gia đình, người lớn khen bạn học giỏi hơn các anh chị em họ khác.',
        reflectionPrompt: 'Bạn sẽ ứng xử khiêm tốn như thế nào để không làm tổn thương lòng tự ái của các anh chị em họ?'
      },
      {
        domain: 'Bạn bè',
        title: 'Một người bạn chỉ ra một lỗi sai nhỏ trong bài thuyết trình của bạn',
        scenario: 'Bạn vừa thuyết trình rất thành công, nhưng một người bạn chỉ ra lỗi sai ngữ pháp trong slide cuối cùng.',
        reflectionPrompt: 'Bạn sẽ cảm thấy bực tức tự ái hay mỉm cười cảm ơn sự quan sát tỉ mỉ của bạn ấy?'
      },
      {
        domain: 'Cộng đồng',
        title: 'Tham gia hoạt động tình nguyện cùng những bạn trẻ có hoàn cảnh khó khăn',
        scenario: 'Đến trung tâm nuôi dạy trẻ em khuyết tật để hướng dẫn các em học vẽ.',
        reflectionPrompt: 'Thái độ khiêm tốn giúp bạn tránh cái nhìn "ban ơn" và thực sự đồng cảm, học hỏi sự kiên cường từ các em như thế nào?'
      },
      {
        domain: 'Đời sống hằng ngày',
        title: 'Lắng nghe lời khuyên từ một người nhỏ tuổi hơn',
        scenario: 'Một đứa em khóa dưới gợi ý cho bạn một công cụ công nghệ mới giúp làm việc nhóm hiệu quả hơn.',
        reflectionPrompt: 'Bạn có sẵn sàng đón nhận và học hỏi kinh nghiệm hữu ích từ người ít tuổi hơn mình không?'
      }
    ],
    responsibility: {
      awareness: [
        'Hiểu rằng biển học là vô tận; những điều ta biết chỉ là một giọt nước, những điều ta chưa biết là cả đại dương.',
        'Nhận thức rằng thành tích hôm nay là nhờ sự đóng góp, dạy dỗ của nhiều người xung quanh, không chỉ riêng bản thân.',
        'Phân biệt rõ giữa khiêm tốn lành mạnh và sự tự ti, nhút nhát thiếu tự tin.'
      ],
      selfResponsibility: [
        'Luôn giữ tâm thế của một người học trò trước những điều mới mẻ.',
        'Tự nhắc nhở bản thân không ngủ quên trên những thành công tạm thời.',
        'Nghiêm khắc nhìn nhận những thiếu sót của bản thân để tiếp tục rèn giũa.'
      ],
      othersResponsibility: [
        'Tôn trọng công sức và đóng góp của mọi người trong tập thể.',
        'Không dùng thành tích hoặc ưu thế cá nhân để chèn ép hay coi thường người khác.',
        'Chân thành chúc mừng và học hỏi khi thấy bạn bè đạt được thành tựu xuất sắc.'
      ],
      dailyActions: [
        'Lắng nghe ý kiến của bạn mà không vội vàng phản bác hay ngắt lời.',
        'Nói lời "Cảm ơn bạn đã nhắc nhở" khi được chỉ ra điểm chưa đúng.',
        'Hạn chế khoe khoang điểm số hoặc đồ dùng cá nhân trên mạng xã hội.'
      ]
    },
    practicalExample: {
      title: 'Hành động đẹp của thủ khoa kỳ thi tốt nghiệp',
      description: 'Sau khi trở thành thủ khoa toàn tỉnh, bạn Nam đã dành trọn vẹn số tiền thưởng học bổng để mua sách tặng lại cho thư viện trường cấp ba và thành lập câu lạc bộ hỗ trợ các em học sinh có hoàn cảnh khó khăn ôn thi đại học.',
      keyTakeaway: 'Đỉnh cao của sự khiêm tốn là dùng năng lực và thành tựu của mình để phục vụ và nâng đỡ những người xung quanh.'
    }
  },

  'hoa-binh': {
    definition: 'Hòa bình là trạng thái tĩnh lặng, an vui trong nội tâm và sự gắn kết thân thiện, không bạo lực trong các mối quan hệ xã hội; chủ động giải quyết xung đột bằng đối thoại nhân ái.',
    meaning: 'Hòa bình không chỉ đơn thuần là sự vắng bóng của xung đột hay bạo lực, mà là sự hiện diện sống động của công lý, yêu thương, lòng trắc ẩn và sự thấu hiểu lẫn nhau.',
    studentImportance: 'Đối với học sinh, hòa bình giúp tạo ra môi trường học đường an toàn, giải tỏa áp lực thi cử, xây dựng tâm lý cân bằng và biết cách làm chủ cơn giận trước những mâu thuẫn.',
    manifestations: [
      'Giữ được sự bình tĩnh khi xảy ra bất đồng, không dùng lời lẽ xúc phạm hay bạo lực thể xác.',
      'Chủ động làm người hòa giải khi thấy bạn bè đang hiểu lầm hoặc cãi vã.',
      'Nuôi dưỡng sự tĩnh lặng nội tâm thông qua việc hít thở sâu, tập trung vào khoảnh khắc hiện tại.',
      'Xây dựng văn hóa ứng xử lịch thiệp, thân thiện trên cả không gian đời thực lẫn mạng xã hội.'
    ],
    story: {
      title: 'Khoảng dừng ba mươi giây trên sân bóng',
      characters: 'Nam (đội trưởng bóng rổ) và cầu thủ đội bạn',
      context: 'Trận chung kết bóng rổ nghẹt thở giữa hai trường THPT trong khu vực, tỷ số đang bám đuổi sát sao.',
      conflict: 'Trong một pha tranh chấp bóng quyết liệt, cầu thủ đội bạn có pha phạm lỗi thô bạo khiến Nam ngã đau, khán giả hai bên bắt đầu la ó kích động.',
      action: 'Thay vì nổi nóng vung tay phản ứng, Nam đứng dậy, hít sâu một hơi, mỉm cười đưa tay đỡ đối thủ và vỗ vai: "Không sao, trận đấu rất hay, chúng ta chơi đẹp tiếp nhé!".',
      story: 'Trên sân bóng rổ, Nam bị đối phương phạm lỗi thô bạo và suýt lao vào xô xát. Thay vì vung nắm đấm, Nam nhắm mắt lại đếm thầm từ 1 đến 10, rồi tiến tới đỡ đối thủ dậy và nói: "Trận đấu căng thẳng thôi, chúng ta chơi đẹp tiếp nhé." Cả sân bóng vỗ tay tán thưởng tinh thần thể thao cao thượng.',
      lesson: 'Chiến thắng cơn giận của chính mình còn vinh quang hơn đánh bại bất kỳ đối thủ nào trên sân cỏ.'
    },
    situations: [
      {
        domain: 'Trường học',
        title: 'Chứng kiến hai bạn cùng lớp đang to tiếng sắp xô xát',
        scenario: 'Trong giờ ra chơi, hai nam sinh cãi nhau gay gắt về một câu nói đùa và đang kéo cổ áo nhau trước sự hò reo của đám đông.',
        reflectionPrompt: 'Bạn sẽ đứng quay clip đăng lên mạng hay chủ động bước vào can ngăn nhẹ nhàng hoặc báo ngay cho giám thị?'
      },
      {
        domain: 'Gia đình',
        title: 'Bất đồng ý kiến gay gắt với bố mẹ về việc chọn ngành học',
        scenario: 'Bố mẹ muốn bạn thi ngành Kinh tế trong khi bạn đam mê ngành Thiết kế đồ họa, không khí gia đình trở nên ngột ngạt.',
        reflectionPrompt: 'Làm thế nào để bạn mở ra một cuộc đối thoại hòa bình, lắng nghe nỗi lo của cha mẹ và trình bày kế hoạch của mình?'
      },
      {
        domain: 'Bạn bè',
        title: 'Bị bạn bè hiểu lầm và tung tin đồn thất thiệt',
        scenario: 'Một người bạn thân hiểu lầm bạn đã nói xấu họ và đăng bài bóng gió công kích bạn trên mạng xã hội.',
        reflectionPrompt: 'Bạn sẽ đăng bài đáp trả ăn miếng trả miếng hay hẹn gặp trực tiếp trong không gian yên tĩnh để giãi bày chân thành?'
      },
      {
        domain: 'Cộng đồng',
        title: 'Ứng xử khi bị va quẹt xe trên đường đi học',
        scenario: 'Một người đi xe máy vội vã vượt lên làm quẹt trúng xe đạp của bạn làm rơi cặp sách xuống đường.',
        reflectionPrompt: 'Thay vì to tiếng trách móc, thái độ hòa bình và hỏi thăm lịch sự sẽ giúp xoa dịu tình huống như thế nào?'
      },
      {
        domain: 'Đời sống hằng ngày',
        title: 'Làm dịu cơn bão cảm xúc tức giận bên trong bạn',
        scenario: 'Bạn cảm thấy một cơn tức giận bùng cháy trong lồng ngực vì cảm thấy bị đối xử bất công.',
        reflectionPrompt: 'Bạn làm cách nào để tạo ra một khoảng dừng tĩnh lặng giúp hạ nhiệt cảm xúc trước khi phát ngôn?'
      }
    ],
    responsibility: {
      awareness: [
        'Hiểu rằng bạo lực không bao giờ dập tắt được bạo lực; chỉ có sự bình tĩnh và tình yêu thương mới hóa giải được hận thù.',
        'Nhận thức sâu sắc rằng hòa bình bên ngoài bắt nguồn từ sự bình an và tĩnh lặng trong tâm hồn mỗi cá nhân.',
        'Ý thức rõ trách nhiệm xây dựng môi trường học đường không bạo lực học đường.'
      ],
      selfResponsibility: [
        'Rèn luyện kỹ năng quản lý cảm xúc tiêu cực: không phát ngôn khi đang trong cơn giận dữ.',
        'Dành thời gian chăm sóc sự an yên nội tâm thông qua đọc sách, nghe nhạc thiền hoặc thiền định.',
        'Học cách buông bỏ những muộn phiền nhỏ nhặt không đáng có.'
      ],
      othersResponsibility: [
        'Tuyệt đối không sử dụng bạo lực thể xác hoặc bạo lực ngôn từ đối với bất kỳ ai.',
        'Tích cực làm người trung gian hòa giải khi bạn bè xảy ra xích mích.',
        'Lan tỏa năng lượng tích cực và bình an đến những người xung quanh.'
      ],
      dailyActions: [
        'Hít thở sâu 3 nhịp trước khi phản hồi một tin nhắn hoặc bình luận tiêu cực.',
        'Chủ động mỉm cười và chào hỏi một người bạn đang có vẻ mặt căng thẳng.',
        'Dành 5 phút tĩnh lặng trước khi đi ngủ để buông bỏ mọi cảm xúc bực bội trong ngày.'
      ]
    },
    practicalExample: {
      title: 'Góc hòa giải "Chiếc bàn trà hòa bình"',
      description: 'Một trường THPT thiết lập một chiếc bàn trà nhỏ tại phòng tư vấn tâm lý học đường. Khi học sinh có mâu thuẫn, thay vì nhận hình phạt kỷ luật, các bạn sẽ được mời vào cùng ngồi uống trà, nói lên cảm xúc của mình và lắng nghe đối phương dưới sự định hướng của thầy cô.',
      keyTakeaway: 'Hòa bình đến từ sự sẵn sàng ngồi lại lắng nghe và thấu hiểu góc nhìn của người khác.'
    }
  },

  'hop-tac': {
    definition: 'Hợp tác là hành động các cá nhân phối hợp nhịp nhàng, chia sẻ kỹ năng, nguồn lực và trách nhiệm để cùng đạt được mục tiêu chung mà một người đơn lẻ không thể hoàn thành.',
    meaning: 'Muốn đi nhanh hãy đi một mình, muốn đi xa hãy đi cùng nhau. Hợp tác là chìa khóa mở ra sức mạnh tập thể, thúc đẩy đổi mới sáng tạo và tạo ra những thành tựu vĩ đại cho xã hội.',
    studentImportance: 'Đối với học sinh, kỹ năng hợp tác giúp làm việc nhóm hiệu quả, lắng nghe đa chiều, tận dụng thế mạnh của từng thành viên và chuẩn bị kỹ năng làm việc thiết yếu cho tương lai.',
    manifestations: [
      'Chủ động lắng nghe và tích hợp ý tưởng của người khác vào kế hoạch hành động chung.',
      'Sẵn sàng hỗ trợ phần việc của thành viên khác khi họ gặp trục trặc hoặc quá tải.',
      'Minh bạch thông tin, tiến độ công việc và tôn trọng thời hạn của nhóm.',
      'Biết nhượng bộ và tìm kiếm giải pháp "cả hai bên cùng có lợi" (win-win).'
    ],
    story: {
      title: 'Mô hình robot tái chế của đội STEM',
      characters: 'An (lập trình), Bình (cơ khí) và Châu (thuyết trình)',
      context: 'Cuộc thi Sáng tạo Khoa học kỹ thuật cấp trường với đề tài bảo vệ môi trường.',
      conflict: 'Mỗi bạn có một cá tính rất mạnh: An chỉ muốn tập trung vào thuật toán phức tạp, Bình thích thiết kế hầm hố, Châu lo lắng thời gian thuyết trình không đủ, nhóm suýt rã đám.',
      action: 'Nhóm ngồi lại phân tích mục tiêu chấm điểm: tính ứng dụng thực tế và sự đồng bộ. Các bạn phân chia rõ ràng trách nhiệm theo thế mạnh và lập bảng tiến độ chung mỗi tối.',
      story: 'Để tham gia cuộc thi khoa học kỹ thuật, nhóm của An có 4 thành viên với cá tính rất khác nhau. Nhờ biết phân công dựa trên điểm mạnh của từng người và luôn họp rút kinh nghiệm sau mỗi vòng thử nghiệm, mô hình xe năng lượng mặt trời của nhóm đã vận hành trơn tru và giành giải thưởng sáng tạo.',
      lesson: 'Hợp tác biến sự đa dạng của mỗi cá nhân thành sức mạnh vô địch của một khối thống nhất.'
    },
    situations: [
      {
        domain: 'Trường học',
        title: 'Phân chia bài tập thuyết trình môn Lịch sử',
        scenario: 'Nhóm 5 bạn được giao làm bài thuyết trình, nhưng một số bạn ỷ lại muốn đẩy hết việc làm slide cho bạn giỏi máy tính.',
        reflectionPrompt: 'Bạn sẽ chủ động đề xuất phân chia công việc theo thế mạnh như thế nào để mọi người đều đóng góp công sức công bằng?'
      },
      {
        domain: 'Gia đình',
        title: 'Cùng anh chị em chia sẻ việc nhà khi cha mẹ vắng nhà',
        scenario: 'Bố mẹ đi công tác xa, nhà cửa bề bộn và em nhỏ cần người nấu cơm và hướng dẫn học bài.',
        reflectionPrompt: 'Làm thế nào để bạn và các anh chị em hợp tác phân công công việc nhà nhịp nhàng, êm ấm?'
      },
      {
        domain: 'Bạn bè',
        title: 'Tổ chức chuyến dã ngoại cuối tuần cho nhóm bạn thân',
        scenario: 'Nhóm bạn muốn đi dã ngoại nhưng người muốn đi biển, người muốn leo núi, khâu chuẩn bị đồ ăn còn rối bời.',
        reflectionPrompt: 'Tinh thần hợp tác giúp bạn điều phối và lắng nghe để tìm ra kế hoạch dung hòa nhất ra sao?'
      },
      {
        domain: 'Cộng đồng',
        title: 'Hợp tác liên chi đoàn tổ chức Ngày hội Môi trường Xanh',
        scenario: 'Hai lớp được giao phối hợp tổ chức một gian hàng đổi rác thải nhựa lấy cây xanh trong hội chợ trường.',
        reflectionPrompt: 'Bạn sẽ phối hợp với các bạn lớp khác như thế nào để gian hàng hoạt động hiệu quả, thu hút đông đảo học sinh?'
      },
      {
        domain: 'Đời sống hằng ngày',
        title: 'Giải quyết xung đột ý kiến khi hai người cùng đúng',
        scenario: 'Trong một dự án thiết kế báo tường, hai bạn đưa ra hai phong cách trình bày hoàn toàn trái ngược nhau.',
        reflectionPrompt: 'Làm thế nào để hợp tác sáng tạo: kết hợp những điểm sáng của cả hai phong cách thay vì loại trừ nhau?'
      }
    ],
    responsibility: {
      awareness: [
        'Hiểu rằng sức mạnh tập thể luôn lớn hơn tổng số sức mạnh của các cá nhân cộng lại.',
        'Nhận thức rằng mỗi người đều có những điểm mạnh và điểm yếu riêng biệt; hợp tác là để bổ trợ cho nhau.',
        'Tôn trọng tinh thần kỷ luật và sự cam kết đối với mục tiêu chung của tập thể.'
      ],
      selfResponsibility: [
        'Hoàn thành phần việc của mình đúng thời hạn và đạt chất lượng tốt nhất có thể.',
        'Chủ động thông báo cho nhóm sớm nếu gặp khó khăn để mọi người cùng ứng cứu.',
        'Giao tiếp cởi mở, không giữ trong lòng những bực bội ngấm ngầm.'
      ],
      othersResponsibility: [
        'Lắng nghe ý tưởng của bạn bè với thái độ cởi mở và xây dựng.',
        'Động viên và hỗ trợ đồng đội khi họ gặp trở ngại trong công việc.',
        'Tôn vinh thành quả chung của nhóm thay vì tranh công trạng cá nhân.'
      ],
      dailyActions: [
        'Chủ động hỏi: "Mình có thể giúp gì cho phần việc của bạn không?" khi đã làm xong phần mình.',
        'Tham gia thảo luận nhóm với sự chuẩn bị tài liệu kỹ lưỡng từ trước.',
        'Gửi lời cảm ơn chân thành đến các cộng sự sau khi hoàn thành dự án.'
      ]
    },
    practicalExample: {
      title: 'Dự án "Bản đồ di sản quê hương" của học sinh lớp 12',
      description: 'Lớp 12A hợp tác làm một website du lịch giới thiệu các di tích lịch sử địa phương. Bạn giỏi Văn viết lời bình, bạn giỏi Ngoại ngữ dịch sang tiếng Anh, bạn mê nhiếp ảnh chụp tư liệu và bạn giỏi Tin học lập trình web. Sản phẩm được Sở Giáo dục trao giải Dự án Sáng tạo Xuất sắc.',
      keyTakeaway: 'Hợp tác là nghệ thuật ráp nối những mảnh ghép khác biệt thành một bức tranh kiệt tác hoàn hảo.'
    }
  },

  'khoan-dung': {
    definition: 'Khoan dung là tấm lòng rộng lượng, bao dung với những thiếu sót, tha thứ cho lỗi lầm của người khác khi họ ăn năn và cởi mở đón nhận sự khác biệt đa dạng của cuộc sống.',
    meaning: 'Khoan dung không phải là sự nhu nhược hay thỏa hiệp với cái xấu, mà là sự tự giải phóng tâm hồn khỏi gánh nặng của thù hận, mở ra cơ hội để người khác sửa sai và hướng thiện.',
    studentImportance: 'Đối với học sinh, lòng khoan dung giúp chữa lành những rạn nứt trong tình bạn, tạo bầu không khí học tập ấm áp, giúp bản thân nhẹ nhõm và xây dựng một tập thể nhân ái.',
    manifestations: [
      'Sẵn lòng tha thứ khi người khác chân thành nhận lỗi sau một sơ suất vô tình hay cố ý.',
      'Không nhai đi nhai lại hay nhắc lại lỗi lầm cũ của người khác để làm nhục họ.',
      'Cởi mở và tôn trọng những phong tục, lối sống và quan điểm khác biệt với mình.',
      'Biết bao dung với chính bản thân khi vấp ngã, coi đó là bài học để đứng lên thay vì dằn vặt tiêu cực.'
    ],
    story: {
      title: 'Bức tranh bị lem mực và vòng tay bạn bè',
      characters: 'Vy và Bình (học sinh câu lạc bộ Mỹ thuật)',
      context: 'Cuộc thi vẽ tranh cấp trường sắp đến giờ thu bài, Vy đang tỉ mỉ hoàn thiện những nét cọ cuối cùng.',
      conflict: 'Bình vội vã chạy qua va mạnh vào tay Vy khiến lọ mực đen đổ tràn lên một góc lớn của bức tranh mà Vy đã thức đêm cả tuần để vẽ.',
      action: 'Bình hoảng loạn bật khóc xin lỗi. Vy dù rất xót xa nhưng đã hít thở sâu, mỉm cười nói: "Không sao đâu Bình, mình có thể vẽ vệt mực này thành một mỏm đá hoàng hôn rất hùng vĩ mà!".',
      story: 'Bình vô tình va vào cánh tay của Vy khi Vy đang hoàn thiện bức tranh vẽ dự thi, tạo thành một vệt mực lem lớn. Vy dù rất tiếc nhưng khi thấy Bình rơm rớm nước mắt xin lỗi, Vy đã cười và nói: "Không sao đâu Bình, mình có thể biến vệt lem này thành một đám mây hoàng hôn rất độc đáo mà!". Bức tranh sau đó đoạt giải Khuyến khích và tình bạn của hai người trở nên keo sơn bền chặt.',
      lesson: 'Khoan dung có thể biến một sự cố đáng tiếc thành một kiệt tác của lòng nhân ái và sự thấu hiểu.'
    },
    situations: [
      {
        domain: 'Trường học',
        title: 'Người bạn từng nói xấu sau lưng bạn nay đến xin lỗi',
        scenario: 'Một bạn cùng lớp từng tung tin đồn vô căn cứ về bạn, nay nhận ra sai lầm và viết thư xin lỗi bạn chân thành.',
        reflectionPrompt: 'Bạn sẽ tiếp tục lạnh nhạt tẩy chay bạn ấy hay mở lòng tha thứ và cho bạn cơ hội xây dựng lại niềm tin?'
      },
      {
        domain: 'Gia đình',
        title: 'Bố mẹ lỡ lời trách mắng oan bạn vì hiểu lầm',
        scenario: 'Bố mẹ mắng bạn làm mất chìa khóa xe, nhưng sau đó phát hiện chính người lớn để quên trong túi áo.',
        reflectionPrompt: 'Lòng khoan dung giúp bạn thông cảm với áp lực mệt mỏi của cha mẹ như thế nào thay vì giận dỗi kéo dài?'
      },
      {
        domain: 'Bạn bè',
        title: 'Bạn thân lỡ làm hỏng món đồ chơi kỷ niệm của bạn',
        scenario: 'Bạn cho bạn thân mượn chiếc tai nghe yêu thích, bạn ấy sơ ý làm đứt dây và rất hối hận.',
        reflectionPrompt: 'Bạn sẽ coi trọng món đồ vật hơn hay trân trọng tình bạn và tha thứ cho sự sơ suất vô ý đó?'
      },
      {
        domain: 'Cộng đồng',
        title: 'Một người vô gia cư lỡ làm bẩn quần áo của bạn',
        scenario: 'Trên vỉa hè đông đúc, một người lượm ve chai vô tình quẹt bao tải làm bẩn chiếc áo trắng đồng phục của bạn.',
        reflectionPrompt: 'Khoan dung và lòng trắc ẩn nhắc nhở bạn ứng xử như thế nào với một người đang vất vả mưu sinh?'
      },
      {
        domain: 'Đời sống hằng ngày',
        title: 'Khoan dung với chính những thất bại của bản thân',
        scenario: 'Bạn thi trượt một kỳ thi mà mình đã đặt rất nhiều kỳ vọng, tâm trạng bạn suy sụp và tự trách mình thậm tệ.',
        reflectionPrompt: 'Làm thế nào để bạn thực hành khoan dung với chính mình: ôm lấy nỗi buồn và kiên nhẫn đứng dậy bước tiếp?'
      }
    ],
    responsibility: {
      awareness: [
        'Hiểu rằng con người ai cũng có thể phạm sai lầm; quan trọng là thái độ nhận lỗi và nỗ lực sửa chữa.',
        'Nhận thức rằng giữ hận thù giống như tự mình uống thuốc độc nhưng mong người khác phải chịu đau đớn.',
        'Phân biệt giữa lòng khoan dung nhân hậu và việc bao che mù quáng cho những hành vi tội lỗi có hệ thống.'
      ],
      selfResponsibility: [
        'Tha thứ cho bản thân về những sai lầm trong quá khứ để tâm trí được tự do và thanh thản.',
        'Chủ động buông bỏ những oán giận bằng việc nhìn nhận tình huống dưới lăng kính cảm thông.',
        'Không để sự tổn thương biến mình thành một người cay nghiệt.'
      ],
      othersResponsibility: [
        'Cho người khác cơ hội thứ hai để sửa sai và hòa nhập lại với tập thể.',
        'Không thành kiến hay định kiến đối với người từng mắc khuyết điểm.',
        'Tôn trọng những giá trị và lối sống khác biệt của người xung quanh.'
      ],
      dailyActions: [
        'Mỉm cười và nói: "Không sao đâu, mình hiểu mà!" khi ai đó vô tình sơ suất với mình.',
        'Xóa bỏ những tin nhắn cãi vã cũ để làm mới lại mối quan hệ.',
        'Tự nhủ một điều tích cực về bản thân mỗi khi gặp chuyện không như ý.'
      ]
    },
    practicalExample: {
      title: 'Bức thư hòa giải sau kỳ thi học kỳ',
      description: 'Hai người bạn thân từng cãi nhau nảy lửa và không nhìn mặt nhau suốt hai tháng vì bất đồng quan điểm trong kỳ thi nhóm. Vào ngày bế giảng, một bạn đã chủ động viết một bức thư ngắn: "Tớ nhớ những ngày chúng mình cùng học bài. Tớ tha thứ và mong cậu cũng vậy!". Hai bạn ôm nhau khóc và làm hòa.',
      keyTakeaway: 'Khoan dung là chìa khóa thần kỳ mở toang cánh cửa hàn gắn những mối quan hệ quý giá nhất.'
    }
  },

  'tu-do': {
    definition: 'Tự do là quyền được suy nghĩ độc lập, biểu đạt chính kiến và lựa chọn con đường sống của mình trong khuôn khổ đạo đức và tôn trọng quyền tự do của người khác.',
    meaning: 'Tự do đích thực không phải là sự tùy tiện buông thả hay muốn làm gì thì làm, mà là năng lực làm chủ ước muốn, hành vi và can đảm chịu trách nhiệm về số phận của chính mình.',
    studentImportance: 'Đối với học sinh, ý thức tự do giúp phát triển tư duy phản biện độc lập, dám theo đuổi đam mê chân chính, tự chủ trong thời gian biểu và không bị lôi kéo bởi các trào lưu tiêu cực.',
    manifestations: [
      'Dám suy nghĩ khác biệt và phát biểu ý kiến cá nhân với tinh thần xây dựng và tôn trọng.',
      'Tự chủ trong việc quản lý thời gian, cảm xúc, không để mạng xã hội điều khiển cuộc sống.',
      'Tôn trọng quyền tự do lựa chọn và lối sống riêng của bạn bè xung quanh.',
      'Có bản lĩnh nói "Không" trước những cám dỗ và tệ nạn xã hội.'
    ],
    story: {
      title: 'Tự do theo đuổi con đường hội họa',
      characters: 'Lan (học sinh lớp 12) và gia đình',
      context: 'Giai đoạn chọn trường đại học, hầu hết bạn bè và gia đình định hướng Lan thi vào ngành Ngân hàng kinh tế.',
      conflict: 'Lan có niềm đam mê cháy bỏng với Mỹ thuật công nghiệp, nhưng gia đình lo lắng ngành nghệ thuật sẽ bấp bênh và không ổn định.',
      action: 'Lan không cãi vã nổi loạn. Bạn đã chủ động tìm hiểu thị trường việc làm, lập kế hoạch chi tiết, tự học vẽ miệt mài mỗi tối và trình bày một bài thuyết trình chín chắn trước bố mẹ.',
      story: 'Hầu hết bạn bè chọn học khối Tự nhiên, nhưng Lan đam mê hội họa và lịch sử. Sau khi trình bày nguyện vọng chín chắn và chứng minh quyết tâm bằng việc tự học vẽ miệt mài mỗi tối, Lan đã thuyết phục được gia đình ủng hộ con đường nghệ thuật của mình.',
      lesson: 'Tự do chân chính chỉ có được khi bạn sẵn sàng chứng minh bằng năng lực, trách nhiệm và lòng kiên định với ước mơ.'
    },
    situations: [
      {
        domain: 'Trường học',
        title: 'Dám phát biểu một quan điểm độc lập trong giờ Ngữ văn',
        scenario: 'Cả lớp đồng ý với nhận định của sách giáo khoa mẫu, nhưng bạn phát hiện ra một góc nhìn nhân vật hoàn toàn mới mẻ và có căn cứ.',
        reflectionPrompt: 'Bạn có dũng cảm giơ tay trình bày góc nhìn tự do của mình một cách tôn trọng và mạch lạc không?'
      },
      {
        domain: 'Gia đình',
        title: 'Tự do quản lý thời gian sử dụng điện thoại và học tập',
        scenario: 'Bố mẹ trao cho bạn quyền tự giữ điện thoại thông minh trong phòng học mà không giám sát.',
        reflectionPrompt: 'Sự tự do này đòi hỏi kỷ luật tự giác của bạn như thế nào để không biến thành sự lạm dụng trò chơi vô bổ?'
      },
      {
        domain: 'Bạn bè',
        title: 'Bị bạn bè ép buộc tham gia một trào lưu nguy hiểm trên TikTok',
        scenario: 'Cả nhóm bạn rủ bạn quay clip mạo hiểm leo trèo ban công và đe dọa nếu không tham gia sẽ bị coi là "hèn nhát".',
        reflectionPrompt: 'Năng lực tự do nội tâm giúp bạn kiên quyết từ chối trào lưu xấu xí đó như thế nào?'
      },
      {
        domain: 'Cộng đồng',
        title: 'Tôn trọng quyền tự do biểu đạt của người khác trên mạng xã hội',
        scenario: 'Dưới một bài viết, một người bày tỏ sở thích âm nhạc khác hẳn số đông và đang bị cộng đồng mạng "ném đá".',
        reflectionPrompt: 'Ý thức về tự do nhắc nhở bạn bảo vệ quyền tự do sở thích của người khác ra sao?'
      },
      {
        domain: 'Đời sống hằng ngày',
        title: 'Giải phóng tâm trí khỏi sự lệ thuộc vào lời phán xét của người khác',
        scenario: 'Bạn rất thích mặc một chiếc áo ấm áp giản dị nhưng sợ người khác đánh giá mình không sành điệu.',
        reflectionPrompt: 'Làm thế nào để bạn cảm nhận sự tự do đích thực: sống đúng với con người thật của mình mà không sợ phán xét?'
      }
    ],
    responsibility: {
      awareness: [
        'Hiểu rằng tự do của bản thân kết thúc ở nơi tự do của người khác bắt đầu.',
        'Nhận thức rằng tự do không tách rời kỷ luật; người vô kỷ luật thực chất là nô lệ của những xung năng bản năng.',
        'Tôn trọng sự tự do đa dạng trong tư tưởng, tín ngưỡng và phong cách sống của nhân loại.'
      ],
      selfResponsibility: [
        'Tự chịu trách nhiệm 100% về những quyết định và hành vi mà mình đã tự do lựa chọn.',
        'Tự rèn luyện tính tự lập trong cuộc sống hàng ngày, không ỷ lại vào cha mẹ.',
        'Làm chủ thói quen sử dụng công nghệ và mạng xã hội.'
      ],
      othersResponsibility: [
        'Tuyệt đối không áp đặt quan điểm hay ý muốn chủ quan của mình lên người khác.',
        'Tôn trọng quyền từ chối của bạn bè khi họ không muốn tham gia một hoạt động nào đó.',
        'Không can thiệp thô bạo vào đời sống riêng tư của người xung quanh.'
      ],
      dailyActions: [
        'Tự giác hoàn thành bài tập trước khi mở điện thoại lướt mạng xã hội.',
        'Tự đưa ra quyết định về việc chọn sách đọc hoặc tham gia câu lạc bộ theo sở thích riêng.',
        'Nói lời từ chối lịch thiệp khi được rủ làm việc trái với nguyên tắc của bản thân.'
      ]
    },
    practicalExample: {
      title: 'Giờ học "Dự án Tự do" tại Trường THPT Đinh Tiên Hoàng',
      description: 'Nhà trường dành ra 2 tiết mỗi tuần để học sinh tự do chọn đề tài nghiên cứu mình yêu thích (từ làm bánh, viết truyện tranh đến nghiên cứu năng lượng mặt trời). Kết quả học sinh trở nên cực kỳ chủ động và phát hiện ra nhiều tài năng tiềm ẩn.',
      keyTakeaway: 'Khi được trao quyền tự do đi kèm với trách nhiệm, người trẻ sẽ phát huy tiềm năng sáng tạo không giới hạn.'
    }
  },

  'gian-di': {
    definition: 'Giản dị là phong cách sống tự nhiên, mộc mạc, không kiểu cách cầu kỳ, biết trân trọng những giá trị cốt lõi bên trong hơn là sự hào nhoáng, xa hoa bên ngoài.',
    meaning: 'Giản dị mang lại sự nhẹ nhõm, thanh thản cho tâm hồn; giúp con người không bị cuốn vào vòng xoáy tiêu dùng đua đòi và tìm thấy niềm vui bất tận trong những điều bình dị quanh mình.',
    studentImportance: 'Đối với học sinh, lối sống giản dị giúp tiết kiệm tiền của cho cha mẹ, tập trung vào việc trau dồi nhân cách và tri thức, chan hòa với bạn bè và tránh xa các thói quen đua đòi phô trương.',
    manifestations: [
      'Ăn mặc trang nhã, sạch sẽ, phù hợp lứa tuổi học sinh, không chạy theo hàng hiệu xa xỉ.',
      'Cách nói năng chân thành, dễ hiểu, không sáo rỗng hay dùng lời hoa mỹ giả tạo.',
      'Tìm thấy niềm vui trong những điều giản đơn: một bữa cơm gia đình, một cuốn sách hay, ngắm hoàng hôn.',
      'Sống chan hòa, gần gũi, không phân biệt đẳng cấp hay tỏ vẻ kiểu cách xa cách với bạn bè.'
    ],
    story: {
      title: 'Món quà sinh nhật tự tay làm',
      characters: 'Đăng (học sinh lớp 10) và mẹ',
      context: 'Ngày sinh nhật lần thứ 45 của mẹ Đăng, bạn bè khuyên Đăng nên xin tiền mua túi xách hàng hiệu đắt tiền.',
      conflict: 'Gia đình Đăng còn nhiều khoản phải lo toan, Đăng không muốn mẹ phải bận lòng vì những món quà tốn kém vượt quá khả năng.',
      action: 'Đăng đã dậy sớm dọn dẹp nhà cửa tinh tươm, tự tay vào bếp nấu món canh chua mẹ thích và nắn nót viết một bức thư cảm ơn công lao nuôi dưỡng của mẹ.',
      story: 'Vào ngày sinh nhật mẹ, thay vì mua món quà đắt tiền vượt quá khả năng, Đăng đã tự tay dọn dẹp nhà cửa gọn gàng, nấu một bữa cơm giản dị và viết một bức thư cảm ơn mẹ. Mẹ Đăng đã xúc động rơi nước mắt vì món quà đong đầy tình cảm chân thật ấy.',
      lesson: 'Những điều quý giá nhất trên đời thường là những điều bình dị, chân phương và đong đầy tình yêu thương chân thành nhất.'
    },
    situations: [
      {
        domain: 'Trường học',
        title: 'Bạn bè rủ nhau đòi phụ huynh mua điện thoại thông minh đời mới nhất',
        scenario: 'Nhiều bạn trong lớp khoe vừa được bố mẹ mua cho dòng điện thoại đắt đỏ mới ra mắt và rủ bạn cùng xin phụ huynh để "cho bằng bạn bằng bè".',
        reflectionPrompt: 'Lối sống giản dị giúp bạn nhận thức về giá trị sử dụng thực sự của đồ dùng công nghệ như thế nào?'
      },
      {
        domain: 'Gia đình',
        title: 'Bữa cơm đạm bạc sau những ngày tiệc tùng',
        scenario: 'Sau chuỗi ngày ăn cỗ nhiều dầu mỡ, mẹ nấu một bữa cơm với rau luộc, cà pháo và bát canh cua đồng mộc mạc.',
        reflectionPrompt: 'Làm thế nào để bạn tận hưởng và biết ơn những món ăn giản dị mà chan chứa tình thương gia đình?'
      },
      {
        domain: 'Bạn bè',
        title: 'Tổ chức sinh nhật ấm cúng thay vì tiệc tùng xa hoa',
        scenario: 'Sắp đến ngày sinh nhật bạn, bạn có thể xin tiền tổ chức tại nhà hàng đắt tiền hoặc mời vài bạn thân về nhà cùng làm bánh.',
        reflectionPrompt: 'Lựa chọn một buổi gặp mặt giản dị mang lại sự ấm áp và chiều sâu tình cảm như thế nào?'
      },
      {
        domain: 'Cộng đồng',
        title: 'Thói quen tiêu dùng tiết kiệm và bảo vệ môi trường',
        scenario: 'Bạn đi mua sắm và thấy vô vàn đồ dùng bắt mắt nhưng không thực sự cần thiết.',
        reflectionPrompt: 'Tinh thần sống giản dị giúp bạn thực hành lối sống xanh: mua ít đi, dùng bền hơn và giảm rác thải ra sao?'
      },
      {
        domain: 'Đời sống hằng ngày',
        title: 'Tìm lại sự tĩnh lặng giữa thế giới ngập tràn thông tin',
        scenario: 'Sau một ngày ngập ngụa trong các thông báo mạng xã hội ồn ào và tin tức giật gân.',
        reflectionPrompt: 'Bạn có thể dành ra 30 phút buổi tối để sống giản dị: tắt mạng, đi dạo dưới tán cây hoặc đọc một trang sách hay không?'
      }
    ],
    responsibility: {
      awareness: [
        'Hiểu rằng giá trị của một con người nằm ở phẩm chất đạo đức và trí tuệ, không nằm ở nhãn mác quần áo hay đồ dùng.',
        'Nhận thức rằng giản dị khác hoàn toàn với sự lôi thôi, cẩu thả hay xuề xòa thiếu tôn trọng.',
        'Ý thức được giá trị của sự tiết kiệm và lòng biết ơn đối với mồ hôi nước mắt của cha mẹ.'
      ],
      selfResponsibility: [
        'Tự giác giữ gìn đồ dùng học tập sạch sẽ, dùng hết tập vở trước khi mua mới.',
        'Rèn luyện cách nói năng ngắn gọn, chân thật và lịch thiệp.',
        'Không đua đòi theo các trào lưu tiêu dùng hào nhoáng vô bổ.'
      ],
      othersResponsibility: [
        'Đối xử bình đẳng, ấm áp với bạn bè bất kể hoàn cảnh kinh tế gia đình họ.',
        'Không chê bai hay đánh giá người khác qua vẻ bề ngoài hoặc trang phục.',
        'Khuyến khích lối sống tiết kiệm, mộc mạc trong tập thể lớp.'
      ],
      dailyActions: [
        'Mặc đồng phục đúng quy định, ủi phẳng phiu sạch sẽ mỗi ngày đến trường.',
        'Tắt đèn, quạt khi ra khỏi phòng học để tránh lãng phí điện năng.',
        'Dành thời gian trò chuyện chân thành với người thân thay vì cắm mặt vào điện thoại.'
      ]
    },
    practicalExample: {
      title: 'Phong trào "Sách cũ chuyền tay" của học sinh khối 11',
      description: 'Các bạn học sinh cuối năm thay vì vứt bỏ sách giáo khoa cũ đã cùng nhau bọc lại cẩn thận, viết những dòng lời chúc ý nghĩa ở trang đầu và trao tặng cho các em học sinh khóa sau. Phong trào vừa tiết kiệm hàng triệu đồng vừa lan tỏa lối sống giản dị, nhân ái.',
      keyTakeaway: 'Giản dị là biết trân trọng và kéo dài vòng đời của vạn vật bằng sự nâng niu chân thành.'
    }
  },

  'hanh-phuc': {
    definition: 'Hạnh phúc là trạng thái thỏa mãn sâu sắc về tinh thần, cảm nhận được ý nghĩa cuộc sống, sự bình an nội tâm và lòng biết ơn chân thành đối với những gì mình đang có.',
    meaning: 'Hạnh phúc không phải là đích đến xa xôi ở tương lai mà là cách chúng ta bước đi trên con đường hiện tại; hạnh phúc là một bông hoa nở rộ khi ta biết cho đi và sẻ chia.',
    studentImportance: 'Đối với học sinh, nuôi dưỡng cảm giác hạnh phúc giúp giải tỏa áp lực thi cử, tăng cường khả năng sáng tạo, gắn kết với bạn bè và nuôi dưỡng niềm lạc quan yêu đời bền bỉ.',
    manifestations: [
      'Biết ơn những điều tốt đẹp mỗi ngày thay vì luôn than vãn về những điều chưa đạt được.',
      'Tìm thấy niềm vui khi giúp đỡ người khác và làm những việc có ích cho cộng đồng.',
      'Cười nhiều hơn, lan tỏa năng lượng tích cực và sự ấm áp đến những người xung quanh.',
      'Sống trọn vẹn trong khoảnh khắc hiện tại, không dằn vặt quá khứ hay quá lo âu về tương lai.'
    ],
    story: {
      title: 'Hạnh phúc từ những nụ cười thơ ngây',
      characters: 'Hương (tình nguyện viên câu lạc bộ) và các em nhỏ mái ấm',
      context: 'Mỗi sáng Chủ nhật, câu lạc bộ tổ chức lớp đọc sách và dạy vẽ cho trẻ em mồ côi tại mái ấm tình thương.',
      conflict: 'Nhiều bạn bè của Hương chọn ngủ nướng hoặc đi cà phê giải trí cuối tuần và cho rằng đi tình nguyện vừa mệt vừa mất thời gian.',
      action: 'Hương vẫn kiên trì đạp xe hơn 8km mỗi tuần đến mái ấm. Khi nhìn thấy những ánh mắt trong veo háo hức đón chờ và nụ cười rạng rỡ của các em, Hương cảm nhận một nguồn năng lượng ấm áp lan tỏa.',
      story: 'Hương tham gia câu lạc bộ tình nguyện đọc sách cho các bạn nhỏ ở mái ấm tình thương vào mỗi sáng Chủ nhật. Dù phải dậy sớm và đạp xe xa, Hương luôn cảm thấy tràn đầy năng lượng và bình yên khi nhìn thấy những đôi mắt chăm chú, rạng rỡ của các em nhỏ.',
      lesson: 'Hạnh phúc đích thực không nằm ở chỗ ta tích lũy được bao nhiêu cho riêng mình, mà ở chỗ ta đã thắp sáng được bao nhiêu nụ cười cho người khác.'
    },
    situations: [
      {
        domain: 'Trường học',
        title: 'Tìm thấy niềm vui khi nỗ lực giải xong một bài toán khó',
        scenario: 'Bạn ngồi suy nghĩ một bài toán Hình học suốt cả buổi tối và cuối cùng cũng tìm ra cách chứng minh độc đáo.',
        reflectionPrompt: 'Cảm giác hạnh phúc từ sự vượt lên chính mình mang lại cho bạn sự tự tin sâu sắc như thế nào?'
      },
      {
        domain: 'Gia đình',
        title: 'Cùng mẹ chuẩn bị bữa ăn ấm áp cuối tuần',
        scenario: 'Cả nhà cùng nhau quây quần gói bánh và trò chuyện rôm rả bên mâm cơm gia đình ấm cúng.',
        reflectionPrompt: 'Làm thế nào để bạn ghi khắc những khoảnh khắc giản đơn này như nguồn năng lượng hạnh phúc vô giá?'
      },
      {
        domain: 'Bạn bè',
        title: 'Cùng bạn bè ngắm hoàng hôn sau buổi học căng thẳng',
        scenario: 'Sau buổi thi học kỳ mệt nhoài, bạn và nhóm bạn ngồi trên bậc thềm sân trường ngắm bầu trời hoàng hôn đỏ rực.',
        reflectionPrompt: 'Sự hiện diện trọn vẹn bên những người bạn chân thành đem lại cảm giác bình yên ra sao?'
      },
      {
        domain: 'Cộng đồng',
        title: 'Mang lại niềm vui cho một em nhỏ khó khăn',
        scenario: 'Bạn tặng lại bộ truyện tranh yêu thích của mình cho một em nhỏ bán hàng rong bên đường.',
        reflectionPrompt: 'Ánh mắt rạng rỡ của em nhỏ dạy cho bạn bài học gì về nguồn cội của niềm hạnh phúc sẻ chia?'
      },
      {
        domain: 'Đời sống hằng ngày',
        title: 'Tập thói quen viết 3 điều biết ơn mỗi tối',
        scenario: 'Trước khi đi ngủ, bạn dành 5 phút nhìn lại ngày hôm nay và nhận ra có biết bao điều tốt lành đã diễn ra.',
        reflectionPrompt: 'Thực hành lòng biết ơn giúp thay đổi góc nhìn của bạn về cuộc sống xung quanh như thế nào?'
      }
    ],
    responsibility: {
      awareness: [
        'Nhận thức rằng hạnh phúc là một năng lực có thể rèn luyện, không phụ thuộc hoàn toàn vào hoàn cảnh bên ngoài.',
        'Hiểu quy luật thích nghi khoái lạc: mua sắm vật chất chỉ mang lại hưng phấn nhất thời, chỉ có sự gắn kết tình cảm và cống hiến mới tạo hạnh phúc bền vững.',
        'Ý thức được giá trị của lòng biết ơn đối với sức khỏe thể chất và tinh thần.'
      ],
      selfResponsibility: [
        'Tự chịu trách nhiệm về tâm trạng và hạnh phúc của chính mình, không chờ đợi ai ban phát.',
        'Chủ động loại bỏ những suy nghĩ so sánh đố kỵ tiêu cực làm hao mòn năng lượng sống.',
        'Chăm sóc cơ thể bằng lối sống lành mạnh, ăn ngủ điều độ và vận động thể thao.'
      ],
      othersResponsibility: [
        'Lan tỏa niềm vui và sự khích lệ đến mọi người, không trút giận hay gieo rắc sự bi quan.',
        'Tạo ra những kỷ niệm đẹp và an toàn cho bạn bè và người thân.',
        'Sẵn lòng chung vui với thành công của người khác bằng cả tấm lòng.'
      ],
      dailyActions: [
        'Ghi ra 3 điều mình cảm thấy biết ơn trước khi đi ngủ mỗi tối.',
        'Dành một lời khen ngợi chân thành cho nỗ lực của một người bạn trong ngày.',
        'Mỉm cười với chính mình trong gương mỗi buổi sáng thức dậy.'
      ]
    },
    practicalExample: {
      title: 'Nhật ký "Chiếc lọ biết ơn" của học sinh lớp 12',
      description: 'Mỗi bạn học sinh có một chiếc lọ thủy tinh trên bàn học. Mỗi khi có một niềm vui nhỏ (được điểm tốt, được bạn chia sẻ mẩu bánh mì, ngắm một bông hoa đẹp), các bạn viết vào mảnh giấy nhỏ gấp lại bỏ vào lọ. Cuối năm mở ra đọc lại, ai cũng nhận ra mình đã có một năm ngập tràn hạnh phúc.',
      keyTakeaway: 'Hạnh phúc luôn hiện diện quanh ta, chỉ cần ta chậm lại để nhận biết và trân quý từng khoảnh khắc.'
    }
  }
};
