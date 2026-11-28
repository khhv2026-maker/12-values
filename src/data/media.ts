// Curated Media & Podcast resources for 12 GIÁ TRỊ
// Thư viện nội dung giáo dục giá trị sống tuyển chọn: 
// 1. Tuyển tập câu chuyện Việt Nam nhân văn (VTV, HTV, VietnamPlus)
// 2. Tuyển tập bài học & podcast quốc tế TED & TED-Ed
// 3. Các tài nguyên âm thanh và câu chuyện kinh điển đã xác minh

import { MediaItem } from '../types';
import { APP_PHOTOS } from './photos';

export const MEDIA_DATA: MediaItem[] = [
  // =========================================================================
  // I. NHÓM NỘI DUNG VIỆT NAM (NGƯỜI THẬT VIỆC THẬT, TÂM SỰ, TẤM GƯƠNG VINH DANH)
  // =========================================================================

  // 1. Bế Thị Băng — Cô gái một chân vẫn nhảy múa giữa cuộc đời
  {
    id: 'vn-story-be-thi-bang',
    title: 'Bế Thị Băng — Cô gái một chân vẫn nhảy múa giữa cuộc đời',
    type: 'story',
    category: 'inspirational-story',
    categoryLabel: 'Câu chuyện truyền cảm hứng',
    badgeLabel: 'Bài đọc',
    actionText: 'Đọc câu chuyện',
    provider: 'vtv',
    contentType: 'story',
    url: 'https://vtv.vn/viec-tu-te-thang-3-gieo-vat-nang-xanh-cau-chuyen-cua-nhung-nguoi-gieo-long-tot-va-niem-tin-1002603151418354.htm',
    sourceUrl: 'https://vtv.vn/viec-tu-te-thang-3-gieo-vat-nang-xanh-cau-chuyen-cua-nhung-nguoi-gieo-long-tot-va-niem-tin-1002603151418354.htm',
    topic: 'Nghị lực sống & Tự tin bản thân',
    valueId: 'tu-do',
    valueName: 'Tự do',
    relatedValues: ['Hạnh phúc', 'Trách nhiệm', 'Khiêm tốn'],
    valueTags: ['Nghị lực', 'Tự tin', 'Kiên trì'],
    author: 'VTV - Chuyên đề Việc tử tế',
    sourceName: 'VTV - Việc tử tế',
    sourceTitle: 'Việc tử tế tháng 3: Gieo vạt nắng xanh',
    duration: '5 phút đọc',
    date: 'Chuyên đề Việc tử tế VTV',
    photoUrl: APP_PHOTOS.media.beThiBang,
    imageUrl: APP_PHOTOS.media.beThiBang,
    thumbnail: APP_PHOTOS.media.beThiBang,
    verificationStatus: 'verified',
    sourceVerified: true,
    collectionNote: 'Lưu ý: Bài viết nguồn VTV là phóng sự chuyên đề tổng hợp "Gieo vạt nắng xanh" gồm nhiều câu chuyện người tốt việc tốt, trong đó có nhân vật Bế Thị Băng.',
    description: 'Bằng một chân còn lại sau tai nạn, Bế Thị Băng không chỉ đứng vững mà còn múa nên những giai điệu rực rỡ của niềm tin, lan tỏa nghị lực kiên cường và lòng tự tin đến giới trẻ.',
    content: {
      summary: 'Bế Thị Băng (Hoa khôi Vẻ đẹp Vầng trăng khuyết) là tấm gương tiêu biểu về ý chí vượt lên nghịch cảnh. Mất đi một bên chân sau tai nạn giao thông bất ngờ khi tuổi đời còn rất trẻ, chị đã kiên quyết không để bản thân chìm vào bi quan, tự mình tập đứng, tập múa bằng một chân và mở phòng khám nha khoa, truyền cảm hứng sống tích cực đến hàng vạn thanh thiếu niên.',
      readingSections: [
        {
          heading: 'Khúc ngoặt nghiệt ngã và quyết định không đầu hàng',
          paragraphs: [
            'Năm 24 tuổi, khi vừa tốt nghiệp đại học chuyên ngành y khoa với bao hoài bão rực rỡ, một vụ tai nạn giao thông bất ngờ đã cướp đi chân phải của Bế Thị Băng. Nằm trên giường bệnh với nỗi đau giằng xé da thịt, điều đầu tiên cô nghĩ tới không phải là than khóc cho số phận, mà là làm thế nào để cha mẹ không phải rơi nước mắt vì mình.',
            'Xuất viện với một bên chân, cô đối diện với vô vàn thử thách trong sinh hoạt hàng ngày: Từ việc tự di chuyển, bước lên cầu thang, đến ánh nhìn ái ngại của mọi người xung quanh. Nhưng Băng tự nhủ: "Mình chỉ mất đi một phần cơ thể, chứ không hề mất đi ước mơ và khối óc".'
          ]
        },
        {
          heading: 'Vũ điệu kiêu hãnh trên một chiếc chân',
          paragraphs: [
            'Không chỉ học cách tự chủ cuộc sống, Bế Thị Băng còn quyết định thử thách bản thân ở bộ môn nhảy múa – điều tưởng chừng bất khả thi đối với một người chỉ còn một chân. Cô kiên trì tập giữ thăng bằng hàng ngàn giờ, chịu đựng vô số vết bầm tím để rồi tự tin bước lên sân khấu trong những vũ điệu uyển chuyển, rạng rỡ.',
            'Năm 2019, cô xuất sắc đăng quang ngôi vị quán quân cuộc thi "Vẻ đẹp Vầng trăng khuyết". Nụ cười rạng ngời và dáng đứng kiêu hãnh của cô đã chứng minh cho hàng triệu khán giả truyền hình rằng: Vẻ đẹp đích thực của con người toát ra từ ý chí kiên định và một tâm hồn tự do, không bao giờ chịu khuất phục trước nghịch cảnh.'
          ]
        }
      ],
      editorialPoints: [
        'Nghịch cảnh không quyết định số phận; thái độ và bản lĩnh nội tâm mới là yếu tố định hình tương lai.',
        'Sự tự tin chân thật bắt đầu từ việc can đảm đối diện và chấp nhận sự không hoàn hảo của bản thân.'
      ],
      valueAnalysis: 'Giá trị Tự do và Tự tin thể hiện ở sự tự chủ tinh thần: Chị Băng đã giải phóng mình khỏi chiếc lồng tự ti và định kiến, tự do kiến tạo một cuộc đời rực rỡ.',
      reflectionQuestions: [
        'Khi gặp phải một biến cố hoặc một điều không như ý muốn, phản ứng đầu tiên của bạn thường là gì?',
        'Điều gì từ câu chuyện của chị Bế Thị Băng truyền cho bạn động lực để kiên trì theo đuổi ước mơ của mình?'
      ],
      practicalExercise: 'Viết ra một điều bạn từng cảm thấy tự ti về bản thân, và tìm ít nhất hai điểm mạnh độc đáo mà điều đó đã rèn luyện cho tính cách của bạn.'
    }
  },

  // 2. Vũ Quang Huy — 20 năm gom rác, gieo mầm xanh
  {
    id: 'vn-story-vu-quang-huy',
    title: 'Vũ Quang Huy — 20 năm gom rác, gieo mầm xanh',
    type: 'story',
    category: 'inspirational-story',
    categoryLabel: 'Câu chuyện truyền cảm hứng',
    badgeLabel: 'Bài đọc',
    actionText: 'Đọc câu chuyện',
    provider: 'vtv',
    contentType: 'story',
    url: 'https://vtv.vn/viec-tu-te-thang-3-gieo-vat-nang-xanh-cau-chuyen-cua-nhung-nguoi-gieo-long-tot-va-niem-tin-1002603151418354.htm',
    sourceUrl: 'https://vtv.vn/viec-tu-te-thang-3-gieo-vat-nang-xanh-cau-chuyen-cua-nhung-nguoi-gieo-long-tot-va-niem-tin-1002603151418354.htm',
    topic: 'Bảo vệ môi trường & Lối sống xanh',
    valueId: 'trach-nhiem',
    valueName: 'Trách nhiệm',
    relatedValues: ['Giản dị', 'Hợp tác', 'Hòa bình'],
    valueTags: ['Trách nhiệm', 'Bền bỉ', 'Bảo vệ môi trường'],
    author: 'VTV - Chuyên đề Việc tử tế',
    sourceName: 'VTV - Việc tử tế',
    sourceTitle: 'Việc tử tế tháng 3: Gieo vạt nắng xanh',
    duration: '5 phút đọc',
    date: 'Chuyên đề Việc tử tế VTV',
    photoUrl: APP_PHOTOS.media.vuQuangHuy,
    imageUrl: APP_PHOTOS.media.vuQuangHuy,
    thumbnail: APP_PHOTOS.media.vuQuangHuy,
    verificationStatus: 'verified',
    sourceVerified: true,
    collectionNote: 'Lưu ý: Bài viết nguồn VTV là phóng sự chuyên đề tổng hợp "Gieo vạt nắng xanh" gồm nhiều câu chuyện người tốt việc tốt, trong đó có nhân vật Vũ Quang Huy.',
    description: 'Hơn hai thập kỷ kiên trì vớt rác, dọn dẹp các dòng kênh đen và trồng cây xanh, anh Vũ Quang Huy đã thầm lặng bảo vệ lá phổi xanh của môi trường sống.',
    content: {
      summary: 'Phóng sự Việc tử tế ghi lại hành trình hơn 20 năm cần mẫn của anh Vũ Quang Huy – người dành trọn thời gian rảnh rỗi để lội xuống những dòng kênh ngập rác, vớt từng bao nylon, dọn sạch lòng hồ và trồng thêm cây xanh cho cộng đồng.',
      readingSections: [
        {
          heading: 'Hai thập kỷ thầm lặng với chiếc cào và đôi ủng',
          paragraphs: [
            'Hơn 20 năm trước, chứng kiến những con kênh trong lành thời thơ ấu dần biến thành những dòng nước đen ngòm vì rác thải sinh hoạt, anh Vũ Quang Huy đã không thể khoanh tay đứng nhìn. Anh tự trang bị ủng cao su, găng tay và chiếc cào sắt bắt đầu công việc dọn rác một mình.',
            'Bất kể mưa nắng, người đàn ông ấy vẫn kiên trì lội bùn, vớt từng mảnh chai thủy tinh, từng mớ bao nylon gây tắc nghẽn dòng chảy, cảm hóa ý thức của hàng trăm người dân quanh vùng.'
          ]
        }
      ],
      editorialPoints: [
        'Trách nhiệm với môi trường sống là thước đo văn minh của mỗi công dân.',
        'Sự bền bỉ trong hành động tạo nên sức lan tỏa mạnh mẽ hơn ngàn lời nói hoa mỹ.'
      ],
      valueAnalysis: 'Giá trị Trách nhiệm nhắc nhở học sinh rằng môi trường tự nhiên cần được bảo bọc bằng sự tôn trọng và gìn giữ mỗi ngày.',
      reflectionQuestions: [
        'Thói quen nhỏ nào trong sinh hoạt hàng ngày mà bạn có thể thay đổi ngay hôm nay để giảm bớt rác thải nhựa?'
      ],
      practicalExercise: 'Mang theo bình nước cá nhân khi đi học và thu gom rác xung quanh bàn học trước khi tan trường.'
    }
  },

  // 3. Dương Thị Tuyết — 12 năm gieo những hạt mầm yêu thương
  {
    id: 'vn-story-duong-thi-tuyet',
    title: 'Dương Thị Tuyết — 12 năm gieo những hạt mầm yêu thương',
    type: 'story',
    category: 'inspirational-story',
    categoryLabel: 'Câu chuyện truyền cảm hứng',
    badgeLabel: 'Bài đọc',
    actionText: 'Đọc câu chuyện',
    provider: 'vtv',
    contentType: 'story',
    url: 'https://vtv.vn/viec-tu-te-thang-3-gieo-vat-nang-xanh-cau-chuyen-cua-nhung-nguoi-gieo-long-tot-va-niem-tin-1002603151418354.htm',
    sourceUrl: 'https://vtv.vn/viec-tu-te-thang-3-gieo-vat-nang-xanh-cau-chuyen-cua-nhung-nguoi-gieo-long-tot-va-niem-tin-1002603151418354.htm',
    topic: 'Nhân ái & Phụng sự cộng đồng',
    valueId: 'yeu-thuong',
    valueName: 'Yêu thương',
    relatedValues: ['Khoan dung', 'Đoàn kết', 'Khiêm tốn'],
    valueTags: ['Nhân ái', 'Sẻ chia', 'Cống hiến'],
    author: 'VTV - Chuyên đề Việc tử tế',
    sourceName: 'VTV - Việc tử tế',
    sourceTitle: 'Việc tử tế tháng 3: Gieo vạt nắng xanh',
    duration: '5 phút đọc',
    date: 'Chuyên đề Việc tử tế VTV',
    photoUrl: APP_PHOTOS.media.duongThiTuyet,
    imageUrl: APP_PHOTOS.media.duongThiTuyet,
    thumbnail: APP_PHOTOS.media.duongThiTuyet,
    verificationStatus: 'verified',
    sourceVerified: true,
    collectionNote: 'Lưu ý: Bài viết nguồn VTV là phóng sự chuyên đề tổng hợp "Gieo vạt nắng xanh" gồm nhiều câu chuyện người tốt việc tốt, trong đó có nhân vật Dương Thị Tuyết.',
    description: 'Hành trình 12 năm không ngơi nghỉ cưu mang trẻ mồ côi và người già không nơi nương tựa của cô Tuyết, chứng minh sức mạnh diệu kỳ của lòng nhân ái.',
    content: {
      summary: 'Phóng sự VTV ghi nhận nghĩa cử nhân văn của cô Dương Thị Tuyết – người phụ nữ suốt 12 năm qua đã trở thành điểm tựa yêu thương cho hàng trăm mảnh đời bất hạnh, gom góp từng suất ăn, cuốn sách để nuôi dưỡng các em nhỏ có hoàn cảnh khó khăn.',
      readingSections: [
        {
          heading: 'Mái ấm mở rộng từ trái tim người mẹ',
          paragraphs: [
            'Bắt đầu từ việc nhìn thấy những đứa trẻ lang thang cơ nhỡ ngoài hè phố thiếu vắng tình thương cha mẹ, cô Tuyết đã quyết định dành dụm tiền lương ít ỏi của mình để nấu những bữa cơm nóng, dựng nên một mái ấm đơn sơ che mưa che nắng cho các em.',
            'Nhiều thế hệ học sinh dưới sự bảo ban của cô nay đã đỗ đạt đại học, trở thành những công dân có ích và quay trở lại hỗ trợ các thế hệ đàn em đi sau.'
          ]
        }
      ],
      editorialPoints: [
        'Tình yêu thương không biên giới có thể hàn gắn những tổn thương sâu sắc nhất của số phận.',
        'Sự sẻ chia bền bỉ qua năm tháng tạo nên sự chuyển hóa kỳ diệu trong cuộc đời con người.'
      ],
      valueAnalysis: 'Giá trị Yêu thương và Nhân ái là nền tảng cốt lõi gắn kết xã hội, bồi đắp lòng trắc ẩn.',
      reflectionQuestions: [
        'Học sinh chúng ta có thể làm gì để chung tay giúp đỡ các bạn có hoàn cảnh kém may mắn hơn mình?'
      ],
      practicalExercise: 'Quyên góp một cuốn sách hay vào góc chia sẻ yêu thương của trường hoặc lớp học.'
    }
  },

  // 4. Nông Thảo Nhi — Cô bé hiểu chuyện
  {
    id: 'vn-story-nong-thao-nhi',
    title: 'Nông Thảo Nhi — Cô bé hiểu chuyện',
    type: 'story',
    category: 'inspirational-story',
    categoryLabel: 'Câu chuyện truyền cảm hứng',
    badgeLabel: 'Bài đọc',
    actionText: 'Đọc câu chuyện',
    provider: 'vtv',
    contentType: 'story',
    url: 'https://suckhoe.vtv.vn/xa-hoi/cap-la-yeu-thuong-co-be-hieu-chuyen-20220809202218124.htm',
    sourceUrl: 'https://suckhoe.vtv.vn/xa-hoi/cap-la-yeu-thuong-co-be-hieu-chuyen-20220809202218124.htm',
    topic: 'Vượt khó vươn lên & Hiếu thảo',
    valueId: 'gian-di',
    valueName: 'Giản dị',
    relatedValues: ['Kiên cường', 'Hy vọng', 'Trách nhiệm', 'Hạnh phúc'],
    valueTags: ['Kiên cường', 'Hy vọng', 'Kiên trì'],
    author: 'VTV - Cặp lá yêu thương',
    sourceName: 'VTV - Cặp lá yêu thương',
    sourceTitle: 'Cặp lá yêu thương: Cô bé hiểu chuyện',
    duration: '4 phút đọc',
    date: 'Chương trình Cặp lá yêu thương',
    photoUrl: APP_PHOTOS.media.nongThaoNhi,
    imageUrl: APP_PHOTOS.media.nongThaoNhi,
    thumbnail: APP_PHOTOS.media.nongThaoNhi,
    verificationStatus: 'verified',
    sourceVerified: true,
    collectionNote: 'Tư liệu từ chương trình Cặp lá yêu thương của Đài Truyền hình Việt Nam (VTV).',
    description: 'Cô bé vùng cao Nông Thảo Nhi với đôi mắt sáng trong và sự hiểu chuyện trước tuổi, vừa nỗ lực đạt thành tích học tập xuất sắc vừa chăm sóc gia đình nhỏ.',
    content: {
      summary: 'Câu chuyện lay động từ Cặp lá yêu thương về bé Nông Thảo Nhi – một cô bé vùng cao sớm chịu nhiều thiệt thòi nhưng luôn giữ nụ cười hồn nhiên và sự thấu hiểu đáng khâm phục. Dù gia cảnh nghèo túng, em luôn tự giác quán xuyến việc nhà, chăm ngoan học giỏi để mẹ an lòng.',
      readingSections: [
        {
          heading: 'Ánh sáng tri thức giữa gian khó',
          paragraphs: [
            'Dưới ánh đèn dầu chập chờn khi màn đêm buông xuống, góc học tập của Thảo Nhi luôn rộn rã tiếng đánh vần và đọc bài. Ước mơ của em là trở thành cô giáo vùng cao, mang con chữ về cho những đứa trẻ nghèo nơi quê hương.'
          ]
        }
      ],
      editorialPoints: [
        'Lòng hiếu thảo và sự hiểu chuyện là vẻ đẹp nhân cách cao quý nhất của tuổi học trò.',
        'Trân trọng từng cơ hội được cắp sách đến trường mỗi ngày.'
      ],
      valueAnalysis: 'Giá trị Giản dị và Trách nhiệm thể hiện rõ nét qua nếp sống trong trẻo, không đòi hỏi của bé Thảo Nhi.',
      reflectionQuestions: [
        'Bạn có thể làm những hành động nhỏ nào để giúp đỡ cha mẹ trong công việc gia đình hàng ngày?'
      ],
      practicalExercise: 'Tự giác dọn dẹp phòng học của mình và phụ giúp việc nhà sau giờ tan trường.'
    }
  },

  // 5. Thảo Vy — Chờ ba về
  {
    id: 'vn-story-thao-vy',
    title: 'Thảo Vy — Chờ ba về',
    type: 'story',
    category: 'inspirational-story',
    categoryLabel: 'Câu chuyện truyền cảm hứng',
    badgeLabel: 'Bài đọc',
    actionText: 'Đọc câu chuyện',
    provider: 'vtv',
    contentType: 'story',
    url: 'https://vtv.vn/xa-hoi/cap-la-yeu-thuong-cho-ba-ve-20231103201007846.htm',
    sourceUrl: 'https://vtv.vn/xa-hoi/cap-la-yeu-thuong-cho-ba-ve-20231103201007846.htm',
    topic: 'Tình cảm gia đình & Tình phụ tử',
    valueId: 'yeu-thuong',
    valueName: 'Yêu thương',
    relatedValues: ['Khoan dung', 'Hòa bình', 'Hy vọng', 'Trách nhiệm'],
    valueTags: ['Tình thân', 'Yêu thương', 'Hy vọng'],
    author: 'VTV - Cặp lá yêu thương',
    sourceName: 'VTV - Cặp lá yêu thương',
    sourceTitle: 'Cặp lá yêu thương: Chờ ba về',
    duration: '5 phút đọc',
    date: 'Chương trình Cặp lá yêu thương',
    photoUrl: APP_PHOTOS.media.thaoVy,
    imageUrl: APP_PHOTOS.media.thaoVy,
    thumbnail: APP_PHOTOS.media.thaoVy,
    verificationStatus: 'verified',
    sourceVerified: true,
    collectionNote: 'Tư liệu từ chương trình Cặp lá yêu thương của Đài Truyền hình Việt Nam (VTV).',
    description: 'Một câu chuyện gia đình đầy xúc động về tình cha con và niềm tin son sắt của cô bé Thảo Vy, ngọn lửa ấm áp của tình thân trong gian khó.',
    content: {
      summary: 'Phóng sự Cặp lá yêu thương kể về câu chuyện đầy xúc động của cô bé Thảo Vy. Dù trải qua biến cố gia đình và những khoảng thời gian dài vắng bóng người cha đang vất vả mưu sinh xa nhà, niềm tin trong trẻo và tình yêu thương vô bờ bến của em dành cho ba luôn là nguồn động lực sưởi ấm gia đình.',
      readingSections: [
        {
          heading: 'Sức mạnh kỳ diệu của tình thân trong nghịch cảnh',
          paragraphs: [
            'Khi được hỏi về mong ước lớn nhất trong ngày sinh nhật, Thảo Vy không xin bánh kem hay quần áo đẹp, em chỉ ao ước: "Con chỉ mong ba khỏe mạnh và mau về ăn cơm cùng con". Tình thương mộc mạc ấy nhắc nhở chúng ta về giá trị vô giá của gia đình.'
          ]
        }
      ],
      editorialPoints: [
        'Tình cảm gia đình là điểm tựa tinh thần vững chãi nhất của mỗi con người.',
        'Biết ơn sự hy sinh thầm lặng của cha mẹ cho tương lai của chúng ta.'
      ],
      valueAnalysis: 'Giá trị Yêu thương và Tình thân nhắc nhở học sinh nuôi dưỡng lòng hiếu đạo và sự thấu cảm gia đình.',
      reflectionQuestions: [
        'Lần gần đây nhất bạn bày tỏ tình cảm hoặc nói lời cảm ơn đến bố mẹ là khi nào?'
      ],
      practicalExercise: 'Viết một mẩu thư tay ngắn gửi bố mẹ cảm ơn vì những bữa cơm ngon và sự chăm sóc ân cần.'
    }
  },

  // 6. Việc tử tế — VTV (Tuyển tập)
  {
    id: 'vn-col-viec-tu-te-vtv',
    title: 'Việc tử tế — VTV',
    type: 'collection',
    category: 'podcast-thoughts',
    categoryLabel: 'Tâm sự & Podcast',
    badgeLabel: 'Tuyển tập',
    actionText: 'Khám phá tuyển tập',
    provider: 'vtv',
    contentType: 'collection',
    isCollection: true,
    collectionNote: 'Đây là trang tuyển tập chính thức chuyên đề Việc tử tế của Đài Truyền hình Việt Nam (VTV). Hệ thống dẫn trực tiếp đến chuyên mục chính thức vtv.vn/viec-tu-te.html.',
    url: 'https://vtv.vn/viec-tu-te.html',
    sourceUrl: 'https://vtv.vn/viec-tu-te.html',
    topic: 'Tuyển tập người tốt & Việc tử tế',
    valueId: 'yeu-thuong',
    valueName: 'Yêu thương',
    relatedValues: ['Trách nhiệm', 'Đoàn kết', 'Khiêm tốn'],
    valueTags: ['Nhân ái', 'Trách nhiệm', 'Sẻ chia'],
    author: 'Đài Truyền hình Việt Nam (VTV)',
    sourceName: 'VTV - Chuyên mục Việc tử tế',
    sourceTitle: 'Tuyển tập Việc tử tế (VTV.vn)',
    duration: 'Tuyển tập 4 câu chuyện tiêu biểu',
    date: 'Phát sóng định kỳ hàng tuần',
    photoUrl: APP_PHOTOS.media.viecTuTe,
    imageUrl: APP_PHOTOS.media.viecTuTe,
    thumbnail: APP_PHOTOS.media.viecTuTe,
    verificationStatus: 'verified',
    sourceVerified: true,
    description: 'Tuyển tập chuyên đề truyền hình và bài viết chính luận nhân văn của VTV, tôn vinh hàng ngàn bông hoa việc thiện thầm lặng trên khắp mọi miền Tổ quốc.',
    episodes: [
      {
        id: 'vtv-ep-be-thi-bang',
        title: 'Bế Thị Băng — Vũ điệu một chân truyền cảm hứng sống đẹp',
        duration: '5 phút đọc / xem',
        description: 'Hoa khôi Vầng trăng khuyết vượt lên tai nạn mất chân, lan tỏa nghị lực và nụ cười rực rỡ đến thanh thiếu niên cả nước.',
        sourceUrl: 'https://vtv.vn/viec-tu-te-thang-3-gieo-vat-nang-xanh-cau-chuyen-cua-nhung-nguoi-gieo-long-tot-va-niem-tin-1002603151418354.htm',
        playbackType: 'external',
        statusBadge: 'Chuyên đề VTV'
      },
      {
        id: 'vtv-ep-vu-quang-huy',
        title: 'Vũ Quang Huy — 20 năm thầm lặng gieo vạt nắng xanh',
        duration: '5 phút đọc / xem',
        description: 'Hơn hai thập kỷ lội bùn vớt rác, làm sạch các dòng kênh đen và trồng cây xanh cho cộng đồng.',
        sourceUrl: 'https://vtv.vn/viec-tu-te-thang-3-gieo-vat-nang-xanh-cau-chuyen-cua-nhung-nguoi-gieo-long-tot-va-niem-tin-1002603151418354.htm',
        playbackType: 'external',
        statusBadge: 'Chuyên đề VTV'
      },
      {
        id: 'vtv-ep-duong-thi-tuyet',
        title: 'Dương Thị Tuyết — 12 năm gieo những hạt mầm yêu thương',
        duration: '5 phút đọc / xem',
        description: 'Mái ấm tình thương của người phụ nữ dành trọn 12 năm cưu mang trẻ mồ côi và người già neo đơn.',
        sourceUrl: 'https://vtv.vn/viec-tu-te-thang-3-gieo-vat-nang-xanh-cau-chuyen-cua-nhung-nguoi-gieo-long-tot-va-niem-tin-1002603151418354.htm',
        playbackType: 'external',
        statusBadge: 'Chuyên đề VTV'
      },
      {
        id: 'vtv-ep-gieo-vat-nang-xanh',
        title: 'Việc tử tế tháng 3: Gieo vạt nắng xanh — Phóng sự tổng hợp',
        duration: '15 phút',
        description: 'Phóng sự đặc biệt của Ban Thời sự VTV tôn vinh những tấm lòng vàng thầm lặng cống hiến vì một xã hội nhân văn.',
        sourceUrl: 'https://vtv.vn/viec-tu-te-thang-3-gieo-vat-nang-xanh-cau-chuyen-cua-nhung-nguoi-gieo-long-tot-va-niem-tin-1002603151418354.htm',
        playbackType: 'external',
        statusBadge: 'Phát sóng VTV1'
      }
    ],
    content: {
      summary: 'Chuyên mục "Việc tử tế" của Đài Truyền hình Việt Nam là một trong những chương trình nhân văn có sức sống bền bỉ và tầm ảnh hưởng lớn nhất, ghi lại những nghĩa cử cao đẹp trên mọi miền đất nước.',
      readingSections: [
        {
          heading: 'Sứ mệnh gieo mầm tử tế trên sóng truyền hình quốc gia',
          paragraphs: [
            'Chương trình ghi lại những nghĩa cử nghĩa hiệp không tên, những con người bình dị sẵn sàng hy sinh thời gian, sức lực để đem lại niềm vui và sự nâng đỡ cho tha nhân.'
          ]
        }
      ],
      editorialPoints: [
        'Tử tế là ngôn ngữ chung mà người điếc có thể nghe và người mù có thể thấy.',
        'Mỗi câu chuyện người tốt việc tốt là một bài học đạo đức sống động.'
      ],
      valueAnalysis: 'Giá trị Yêu thương, Nhân ái và Trách nhiệm là linh hồn của tuyển tập Việc tử tế.',
      reflectionQuestions: [
        'Bạn có thể gieo một "việc tử tế nhỏ" nào ngay trong ngày hôm nay tại trường học?'
      ],
      practicalExercise: 'Truy cập chuyên mục Việc tử tế trên VTV.vn, chọn xem một phóng sự ngắn và chia sẻ cảm nghĩ với bạn bè.'
    }
  },

  // 7. Những lá thư xanh — HTV (Tuyển tập)
  {
    id: 'vn-col-nhung-la-thu-xanh-htv',
    title: 'Những lá thư xanh — HTV',
    type: 'collection',
    category: 'podcast-thoughts',
    categoryLabel: 'Tâm sự & Podcast',
    badgeLabel: 'Tuyển tập',
    actionText: 'Khám phá tuyển tập',
    provider: 'htv',
    contentType: 'collection',
    isCollection: true,
    collectionNote: 'Đây là tuyển tập chuyên mục podcast tâm sự "Những lá thư xanh" thuộc Radio Cảm xúc của Đài Truyền hình TP.HCM (HTV). Đường dẫn chính thức: htv.vn/radio-cam-xuc/nhung-la-thu-xanh/trang-0.htm.',
    url: 'https://htv.vn/radio-cam-xuc/nhung-la-thu-xanh/trang-0.htm',
    sourceUrl: 'https://htv.vn/radio-cam-xuc/nhung-la-thu-xanh/trang-0.htm',
    topic: 'Radio tâm sự & Thấu hiểu cảm xúc',
    valueId: 'hoa-binh',
    valueName: 'Hòa bình',
    relatedValues: ['Lắng nghe', 'Thấu hiểu', 'Yêu thương', 'Khoan dung'],
    valueTags: ['Yêu thương', 'Lắng nghe', 'Thấu hiểu'],
    author: 'Đài Truyền hình TP.HCM (HTV)',
    sourceName: 'HTV - Radio Cảm xúc',
    sourceTitle: 'Những lá thư xanh (HTV)',
    duration: 'Tuyển tập 4 kỳ phát thanh chọn lọc',
    date: 'Phát thanh định kỳ',
    photoUrl: APP_PHOTOS.media.nhungLaThuXanh,
    imageUrl: APP_PHOTOS.media.nhungLaThuXanh,
    thumbnail: APP_PHOTOS.media.nhungLaThuXanh,
    verificationStatus: 'verified',
    sourceVerified: true,
    description: 'Tuyển tập podcast và câu chuyện đời sống từ những cánh thư tay mộc mạc gửi về HTV Radio Cảm xúc: Nơi giãi bày tâm tư, tháo gỡ khúc mắc và tìm lại sự bình yên nội tâm.',
    episodes: [
      {
        id: 'htv-ep-thu-xanh-1',
        title: 'Những lá thư xanh: Lời xin lỗi muộn màng và sự thấu hiểu',
        duration: '22 phút',
        description: 'Bức thư tay mộc mạc gửi mẹ sau những hiểu lầm nông nổi của tuổi mới lớn, chạm đến trái tim người nghe.',
        audioUrl: 'https://videohtv.mediacdn.vn/155334901125373952/2026/8/26/mua-vu-lan-dem-nghe-long-goi-me-1787738372594771625385.mp3',
        sourceUrl: 'https://htv.vn/radio-cam-xuc/podcast.htm',
        playbackType: 'audio',
        statusBadge: 'Phát audio trực tiếp'
      },
      {
        id: 'htv-ep-thu-xanh-2',
        title: 'Mùa Vu Lan đêm nghe lòng gọi Mẹ',
        duration: '24 phút',
        description: 'Tâm sự của những người con xa quê nhớ về đôi bàn tay chai sần của mẹ và bữa cơm sum họp gia đình.',
        audioUrl: 'https://videohtv.mediacdn.vn/155334901125373952/2026/8/26/mua-vu-lan-dem-nghe-long-goi-me-1787738372594771625385.mp3',
        sourceUrl: 'https://htv.vn/tram-radio-mua-vu-lan-dem-nghe-long-goi-me-222260826164348731.htm',
        playbackType: 'audio',
        statusBadge: 'Phát audio trực tiếp'
      },
      {
        id: 'htv-ep-thu-xanh-3',
        title: 'Có khi nào ta sợ hãi khi bơi ra biển lớn?',
        duration: '25 phút',
        description: 'Chiếc thư gửi tuổi 18 trước ngưỡng cửa đại học: Chấp nhận nỗi sợ để vững bước trên con đường tự lập.',
        audioUrl: 'https://videohtv.mediacdn.vn/155334901125373952/2026/9/9/co-khi-nao-chung-ta-so-hai-khi-boi-ra-bien-lon--17889398697751365722710.mp3',
        sourceUrl: 'https://htv.vn/tram-radio-co-khi-nao-ta-so-hai-khi-boi-ra-bien-lon-222260909144845646.htm',
        playbackType: 'audio',
        statusBadge: 'Phát audio trực tiếp'
      },
      {
        id: 'htv-ep-thu-xanh-4',
        title: 'Ký ức về chiếc radio cũ và tình bạn thời hoa niên',
        duration: '20 phút',
        description: 'Gợi nhớ những tình bạn chân thành, không vụ lợi dưới mái trường và lời nhắn gửi tri ân thầy cô giáo.',
        sourceUrl: 'https://htv.vn/radio-cam-xuc/podcast.htm',
        playbackType: 'external',
        statusBadge: 'Phát hành trên HTV'
      }
    ],
    content: {
      summary: 'Chuyên mục "Những lá thư xanh" của HTV Radio Cảm xúc là không gian lắng nghe chân thành dành cho mọi lứa tuổi, giúp thính giả giải tỏa âu lo và chữa lành tâm hồn qua những trang thư tay.',
      readingSections: [
        {
          heading: 'Nghệ thuật lắng nghe không phán xét',
          paragraphs: [
            'Lắng nghe không phải là để vội vã đưa ra lời phán xét hay chỉ trích, mà là để tạo ra một khoảng không gian an toàn cho đối phương được bày tỏ trọn vẹn cảm xúc của mình.'
          ]
        }
      ],
      editorialPoints: [
        'Lắng nghe chân thành là hình thức yêu thương cao quý nhất.',
        'Viết ra cảm xúc là một phương pháp trị liệu tâm lý lành mạnh.'
      ],
      valueAnalysis: 'Giá trị Hòa bình và Lắng nghe giúp xây dựng kỹ năng giao tiếp hòa giải và vun đắp tình bạn.',
      reflectionQuestions: [
        'Khi một người bạn kể về nỗi buồn của họ, bạn có thường lắng nghe trọn vẹn hay vội vàng ngắt lời?'
      ],
      practicalExercise: 'Viết một bức thư ngắn cho chính mình hoặc người thân bày tỏ những suy nghĩ chân thành.'
    }
  },

  // 8. Hành trình cảm xúc — HTV (Tuyển tập)
  {
    id: 'vn-col-hanh-trinh-cam-xuc-htv',
    title: 'Hành trình cảm xúc — HTV',
    type: 'collection',
    category: 'podcast-thoughts',
    categoryLabel: 'Tâm sự & Podcast',
    badgeLabel: 'Tuyển tập',
    actionText: 'Khám phá tuyển tập',
    provider: 'htv',
    contentType: 'collection',
    isCollection: true,
    collectionNote: 'Đây là tuyển tập chuyên mục podcast "Hành trình cảm xúc" chính thức thuộc Radio Cảm xúc HTV (đường dẫn chuyên mục: htv.vn/radio-cam-xuc/tram-radio/trang-0.htm).',
    url: 'https://htv.vn/radio-cam-xuc/tram-radio/trang-0.htm',
    sourceUrl: 'https://htv.vn/radio-cam-xuc/tram-radio/trang-0.htm',
    topic: 'Chiêm nghiệm cuộc sống & Tĩnh tại',
    valueId: 'hanh-phuc',
    valueName: 'Hạnh phúc',
    relatedValues: ['Trân trọng cuộc sống', 'Tình thân', 'Thấu hiểu', 'Giản dị'],
    valueTags: ['Trân trọng cuộc sống', 'Tình thân', 'Thấu hiểu'],
    author: 'Đài Truyền hình TP.HCM (HTV)',
    sourceName: 'HTV - Radio Cảm xúc',
    sourceTitle: 'Hành trình cảm xúc (HTV)',
    duration: 'Tuyển tập 4 kỳ podcast phát thanh',
    date: 'Phát thanh định kỳ',
    photoUrl: APP_PHOTOS.media.hanhTrinhCamXuc,
    imageUrl: APP_PHOTOS.media.hanhTrinhCamXuc,
    thumbnail: APP_PHOTOS.media.hanhTrinhCamXuc,
    verificationStatus: 'verified',
    sourceVerified: true,
    description: 'Chuyến hành trình âm thanh đưa người nghe trở về với những giá trị mộc mạc: Trân trọng từng phút giây hiện tại, thấu hiểu tình thân và tìm lại sự bình yên giữa nhịp sống bận rộn.',
    episodes: [
      {
        id: 'htv-ep-htcx-1',
        title: 'Trạm Radio: Mùa Vu Lan đêm nghe lòng gọi Mẹ',
        duration: '24 phút',
        description: 'Điểm dừng chân ấm áp nhắc nhở mỗi người con hướng về cội nguồn và trân trọng từng phút giây bên cha mẹ.',
        audioUrl: 'https://videohtv.mediacdn.vn/155334901125373952/2026/8/26/mua-vu-lan-dem-nghe-long-goi-me-1787738372594771625385.mp3',
        sourceUrl: 'https://htv.vn/tram-radio-mua-vu-lan-dem-nghe-long-goi-me-222260826164348731.htm',
        playbackType: 'audio',
        statusBadge: 'Phát audio trực tiếp'
      },
      {
        id: 'htv-ep-htcx-2',
        title: 'Trạm Radio: Có khi nào ta sợ hãi khi bơi ra biển lớn?',
        duration: '25 phút',
        description: 'Đối diện với những biến đổi của tuổi trưởng thành và học cách chịu trách nhiệm với tương lai của bản thân.',
        audioUrl: 'https://videohtv.mediacdn.vn/155334901125373952/2026/9/9/co-khi-nao-chung-ta-so-hai-khi-boi-ra-bien-lon--17889398697751365722710.mp3',
        sourceUrl: 'https://htv.vn/tram-radio-co-khi-nao-ta-so-hai-khi-boi-ra-bien-lon-222260909144845646.htm',
        playbackType: 'audio',
        statusBadge: 'Phát audio trực tiếp'
      },
      {
        id: 'htv-ep-htcx-3',
        title: 'Trạm Radio: Bước chậm lại giữa nhịp phố vội vã',
        duration: '21 phút',
        description: 'Nghệ thuật sống chậm và tĩnh lặng để cảm nhận hương vị giản đơn của cuộc sống thường nhật.',
        sourceUrl: 'https://htv.vn/radio-cam-xuc/podcast.htm',
        playbackType: 'external',
        statusBadge: 'Phát hành trên HTV'
      },
      {
        id: 'htv-ep-htcx-4',
        title: 'Trạm Radio: Nơi bão giông dừng lại sau cánh cửa gia đình',
        duration: '26 phút',
        description: 'Gia đình là bến đỗ bình yên nhất, nơi ta luôn được bao bọc bằng tình yêu thương vô điều kiện.',
        sourceUrl: 'https://htv.vn/radio-cam-xuc/podcast.htm',
        playbackType: 'external',
        statusBadge: 'Phát hành trên HTV'
      }
    ],
    content: {
      summary: 'Series podcast "Hành trình cảm xúc" trên HTV là trạm dừng chân cho những ai muốn sống chậm lại để quan sát và chiêm nghiệm về giá trị của thời gian và tình thân.',
      readingSections: [
        {
          heading: 'Biết ơn giây phút hiện tại',
          paragraphs: [
            'Hạnh phúc nằm ngay trong khả năng trân trọng từng khoảnh khắc của hiện tại. Lối sống chậm và tĩnh lặng giúp củng cố sức khỏe tinh thần vững vàng.'
          ]
        }
      ],
      editorialPoints: [
        'Dừng lại để quan sát và lắng nghe là cách nạp lại năng lượng tinh thần tốt nhất.',
        'Trân trọng những gì đang có là bí quyết cốt lõi của hạnh phúc.'
      ],
      valueAnalysis: 'Giá trị Hạnh phúc và Giản dị giúp định hình lối sống hài hòa, không bị cuốn vào áp lực so sánh.',
      reflectionQuestions: [
        'Điều bình dị nào trong ngày hôm nay đã khiến bạn cảm thấy biết ơn và mỉm cười?'
      ],
      practicalExercise: 'Dành 15 phút không sử dụng thiết bị điện tử trước khi đi ngủ, ngồi trò chuyện ngắn cùng người thân.'
    }
  },

  // 9. 20 gương “Thanh niên sống đẹp” năm 2025
  {
    id: 'vn-art-20-guong-thanh-nien-song-dep',
    title: '20 gương “Thanh niên sống đẹp” năm 2025',
    type: 'article',
    category: 'role-models',
    categoryLabel: 'Tấm gương sống đẹp',
    badgeLabel: 'Bài đọc',
    actionText: 'Đọc câu chuyện',
    provider: 'vietnamplus',
    contentType: 'article',
    url: 'https://www.vietnamplus.vn/20-guong-thanh-nien-song-dep-nam-2025-post1069738.vnp',
    sourceUrl: 'https://www.vietnamplus.vn/20-guong-thanh-nien-song-dep-nam-2025-post1069738.vnp',
    topic: 'Vinh danh thanh niên & Cống hiến xã hội',
    valueId: 'trach-nhiem',
    valueName: 'Trách nhiệm',
    relatedValues: ['Nhân ái', 'Bản lĩnh', 'Đoàn kết', 'Tự do'],
    valueTags: ['Nhân ái', 'Bản lĩnh', 'Trách nhiệm cộng đồng'],
    author: 'Thông tấn xã Việt Nam (VietnamPlus)',
    sourceName: 'Báo Điện tử VietnamPlus',
    sourceTitle: '20 gương Thanh niên sống đẹp năm 2025',
    duration: '6 phút đọc',
    date: 'Giải thưởng Thanh niên sống đẹp',
    photoUrl: APP_PHOTOS.media.thanhNienSongDep,
    imageUrl: APP_PHOTOS.media.thanhNienSongDep,
    thumbnail: APP_PHOTOS.media.thanhNienSongDep,
    verificationStatus: 'verified',
    sourceVerified: true,
    collectionNote: 'Tư liệu chính thức từ bài viết trên Báo Điện tử VietnamPlus (Thông tấn xã Việt Nam). Bấm "Đọc bài gốc" để tìm hiểu danh sách và thành tích cụ thể của từng cá nhân được vinh danh.',
    description: 'Vinh danh 20 tấm gương thanh niên tiêu biểu toàn quốc năm 2025 có lối sống đẹp, giàu lòng nhân ái, có thành tích xuất sắc và lan tỏa năng lượng tích cực đến cộng đồng.',
    content: {
      summary: 'Bài viết trên VietnamPlus phản ánh lễ vinh danh 20 gương mặt "Thanh niên sống đẹp" tiêu biểu toàn quốc năm 2025: Những bạn trẻ dũng cảm cứu người, những nhà sáng chế trẻ và tình nguyện viên cống hiến vì cộng đồng.',
      readingSections: [
        {
          heading: 'Bản lĩnh sống đẹp trong thời đại số',
          paragraphs: [
            '20 gương mặt thanh niên đã chứng minh: Sống đẹp là sự kiên định với lẽ phải, tinh thần dám nghĩ dám làm và trách nhiệm trước xã hội.'
          ]
        }
      ],
      editorialPoints: [
        'Tuổi trẻ đẹp nhất là khi được cống hiến và sống vì những lý tưởng cao đẹp.',
        'Sống có trách nhiệm và bản lĩnh giúp người trẻ vững vàng trước cám dỗ.'
      ],
      valueAnalysis: 'Giá trị Trách nhiệm, Nhân ái và Bản lĩnh hòa quyện tạo nên cốt cách của người thanh niên sống đẹp.',
      reflectionQuestions: [
        'Bạn mong muốn rèn luyện phẩm chất nào trong năm học này để trở thành một tấm gương sống đẹp?'
      ],
      practicalExercise: 'Cùng nhóm bạn xây dựng một dự án nhỏ vì môi trường hoặc quyên góp sách cho thư viện.'
    }
  },

  // =========================================================================
  // II. BỔ SUNG 13 NỘI DUNG TED & TED-ED THEO YÊU CẦU MỚI
  // =========================================================================

  // A. PODCAST VÀ NỘI DUNG NGHE TED (5 MỤC)

  // 10. How to Give and Receive Good Advice – TED Podcast
  {
    id: 'ted-pod-good-advice',
    title: 'How to Give and Receive Good Advice',
    type: 'podcast',
    category: 'podcast-thoughts',
    categoryLabel: 'Tâm sự & Podcast',
    badgeLabel: 'Podcast',
    actionText: 'Nghe podcast',
    provider: 'ted',
    contentType: 'episode',
    url: 'https://www.ted.com/podcasts/how-to-be-a-better-human',
    sourceUrl: 'https://www.ted.com/podcasts/how-to-be-a-better-human',
    audioUrl: 'https://sphinx.acast.com/p/open/s/67572b3b2dd88df13220eb3b/e/prx_357_9b879734-fb02-4330-b109-4df5766dc152/media.mp3',
    transcriptUrl: 'https://www.ted.com/podcasts/how-to-be-a-better-human/how-to-give-and-receive-good-advice-w-hola-papi-s-john-paul-brammer-transcript',
    topic: 'Tâm lý giao tiếp & Nghệ thuật khuyên nhủ',
    valueId: 'khiem-ton',
    valueName: 'Khiêm tốn',
    relatedValues: ['Lắng nghe', 'Thấu cảm', 'Khiêm tốn', 'Tôn trọng'],
    valueTags: ['Lắng nghe', 'Thấu cảm', 'Khiêm tốn'],
    author: 'How to Be a Better Human (TED) feat. John Paul Brammer',
    sourceName: 'TED Podcasts',
    sourceTitle: 'How to Give and Receive Good Advice',
    duration: '36:02',
    date: 'TED Audio Collective',
    photoUrl: APP_PHOTOS.media.tedAdvice,
    imageUrl: APP_PHOTOS.media.tedAdvice,
    thumbnail: APP_PHOTOS.media.tedAdvice,
    verificationStatus: 'verified',
    sourceVerified: true,
    description: 'Học cách đưa lời khuyên hữu ích mà không áp đặt quan điểm của mình lên người khác, đồng thời rèn luyện sự khiêm tốn để đón nhận lời góp ý chân thành.',
    content: {
      summary: 'Trong tập podcast "How to Be a Better Human" của TED, nhà văn John Paul Brammer chia sẻ góc nhìn sâu sắc về nghệ thuật cho và nhận lời khuyên: Một lời khuyên thực sự có giá trị không xuất phát từ mong muốn kiểm soát hay chứng tỏ mình thông minh hơn, mà bắt đầu từ việc lắng nghe trọn vẹn hoàn cảnh của đối phương và giữ thái độ khiêm nhường.',
      readingSections: [
        {
          heading: 'Cái bẫy của việc vội vã đưa ra giải pháp',
          paragraphs: [
            'Khi một người bạn tìm đến tâm sự, bản năng đầu tiên của chúng ta thường là ngay lập tức đưa ra một danh sách việc cần làm. Tuy nhiên, nhiều khi điều người đối diện cần nhất chỉ là một người thực sự lắng nghe và thấu hiểu cảm xúc của họ trước khi bàn đến giải pháp.',
            'John Paul Brammer nhấn mạnh rằng lời khuyên tốt nhất là lời khuyên giúp người nghe tự tìm thấy sức mạnh nội tại để đưa ra quyết định của chính họ, thay vì bắt họ làm theo khuôn mẫu của ta.'
          ]
        },
        {
          heading: 'Sự khiêm tốn khi đón nhận lời khuyên',
          paragraphs: [
            'Biết lắng nghe lời khuyên cũng là một phẩm chất đòi hỏi sự can đảm và khiêm tốn. Việc gạt bỏ cái tôi tự ái để nhìn nhận những điểm mù của bản thân giúp con người không ngừng hoàn thiện nhân cách.'
          ]
        }
      ],
      editorialPoints: [
        'Lắng nghe sâu sắc trước khi đưa ra bất kỳ lời khuyên nào.',
        'Tôn trọng quyền tự quyết và thế giới quan riêng biệt của người khác.',
        'Khiêm tốn đón nhận ý kiến đóng góp là chìa khóa của sự tiến bộ.'
      ],
      valueAnalysis: 'Giá trị Khiêm tốn và Tôn trọng nhắc nhở chúng ta đối xử bình đẳng trong các mối quan hệ, không biến lời khuyên thành công cụ phán xét.',
      reflectionQuestions: [
        'Lần gần đây nhất một người bạn tâm sự, bạn đã thực sự lắng nghe hay vội vàng chỉ trích họ?',
        'Làm thế nào để phân biệt giữa một lời khuyên chân thành và một lời áp đặt?'
      ],
      practicalExercise: 'Trong cuộc trò chuyện tiếp theo với bạn bè, hãy thực hành lắng nghe mà không ngắt lời trong ít nhất 3 phút trước khi đưa ra ý kiến.'
    }
  },

  // 11. How to Find Connection — and Love — in Everyday Life – TED
  {
    id: 'ted-pod-connection-love',
    title: 'How to Find Connection — and Love — in Everyday Life',
    type: 'podcast',
    category: 'podcast-thoughts',
    categoryLabel: 'Tâm sự & Podcast',
    badgeLabel: 'Podcast',
    actionText: 'Nghe podcast',
    provider: 'ted',
    contentType: 'episode',
    url: 'https://www.ted.com/talks/how_to_be_a_better_human_how_to_find_connection_and_love_in_everyday_life_w_barbara_fredrickson',
    sourceUrl: 'https://www.ted.com/talks/how_to_be_a_better_human_how_to_find_connection_and_love_in_everyday_life_w_barbara_fredrickson',
    embedUrl: 'https://embed.ted.com/talks/how_to_be_a_better_human_how_to_find_connection_and_love_in_everyday_life_w_barbara_fredrickson',
    audioUrl: 'https://sphinx.acast.com/p/open/s/67572b3b2dd88df13220eb3b/e/prx_357_24935297-e3f7-4adb-a47e-8eefd2d8cb42/media.mp3',
    transcriptUrl: 'https://www.ted.com/talks/how_to_be_a_better_human_how_to_find_connection_and_love_in_everyday_life_w_barbara_fredrickson/transcript',
    topic: 'Tâm lý học tích cực & Sự gắn kết',
    valueId: 'yeu-thuong',
    valueName: 'Yêu thương',
    relatedValues: ['Yêu thương', 'Kết nối', 'Quan tâm', 'Hòa bình'],
    valueTags: ['Yêu thương', 'Kết nối', 'Quan tâm'],
    author: 'TED Talks / How to Be a Better Human feat. Barbara Fredrickson',
    sourceName: 'TED Podcasts',
    sourceTitle: 'How to Find Connection — and Love — in Everyday Life',
    duration: '32:12',
    date: 'TED Series',
    photoUrl: APP_PHOTOS.media.tedConnection,
    imageUrl: APP_PHOTOS.media.tedConnection,
    thumbnail: APP_PHOTOS.media.tedConnection,
    verificationStatus: 'verified',
    sourceVerified: true,
    description: 'Khám phá những kết nối tích cực trong đời sống thường ngày và cách nuôi dưỡng sự quan tâm chân thành giữa người với người từ những tương tác giản đơn.',
    content: {
      summary: 'Giáo sư tâm lý học Barbara Fredrickson định nghĩa lại tình yêu thương: Không chỉ là tình cảm lãng mạn hay mối quan hệ gia đình cố định, mà là những "khoảnh khắc cộng hưởng tích cực" (micro-moments of positivity resonance) diễn ra giữa hai con người khi có sự hiện diện và ấm áp chân thành.',
      readingSections: [
        {
          heading: 'Những khoảnh khắc kết nối vi mô trong ngày',
          paragraphs: [
            'Một ánh mắt ấm áp với người bạn cùng bàn, một nụ cười trao đổi với bác bán hàng rong, hay một cái gật đầu chào thầy cô – tất cả đều là những hạt mầm kết nối sinh học nuôi dưỡng hệ thần kinh và làm tăng cảm giác hạnh phúc.',
            'Nghiên cứu khoa học cho thấy những ai tích cực nuôi dưỡng các kết nối nhỏ bé này mỗi ngày sẽ có hệ miễn dịch tốt hơn và khả năng phục hồi tâm lý cao hơn trước nghịch cảnh.'
          ]
        }
      ],
      editorialPoints: [
        'Tình thương hiện diện trong từng khoảnh khắc quan tâm giản dị thường ngày.',
        'Sự hiện diện trọn vẹn là món quà quý giá nhất bạn có thể trao tặng người khác.'
      ],
      valueAnalysis: 'Giá trị Yêu thương mở rộng biên độ tâm hồn, biến cuộc sống học đường thành không gian chan hòa và an toàn.',
      reflectionQuestions: [
        'Hôm nay bạn đã có khoảnh khắc kết nối ấm áp nào với ai đó mà không cần dùng điện thoại chưa?'
      ],
      practicalExercise: 'Chủ động mỉm cười và chào hỏi bác bảo vệ hoặc cô lao công trong trường vào sáng mai.'
    }
  },

  // 12. How to Care for the People Who Take Care of Us – TED
  {
    id: 'ted-pod-care-for-caregivers',
    title: 'How to Care for the People Who Take Care of Us',
    type: 'podcast',
    category: 'podcast-thoughts',
    categoryLabel: 'Tâm sự & Podcast',
    badgeLabel: 'Podcast',
    actionText: 'Nghe podcast',
    provider: 'ted',
    contentType: 'episode',
    url: 'https://www.ted.com/talks/how_to_be_a_better_human_how_to_care_for_the_people_who_take_care_of_us_w_ai_jen_poo_sep_2024',
    sourceUrl: 'https://www.ted.com/talks/how_to_be_a_better_human_how_to_care_for_the_people_who_take_care_of_us_w_ai_jen_poo_sep_2024',
    embedUrl: 'https://embed.ted.com/talks/how_to_be_a_better_human_how_to_care_for_the_people_who_take_care_of_us_w_ai_jen_poo_sep_2024',
    audioUrl: 'https://sphinx.acast.com/p/open/s/67572b3b2dd88df13220eb3b/e/prx_357_a1edaee9-5bf6-43cf-997c-73fff6e1445c/media.mp3',
    transcriptUrl: 'https://www.ted.com/talks/how_to_be_a_better_human_how_to_care_for_the_people_who_take_care_of_us_w_ai_jen_poo_sep_2024/transcript',
    topic: 'Lòng biết ơn & Công bằng xã hội',
    valueId: 'trach-nhiem',
    valueName: 'Trách nhiệm',
    relatedValues: ['Biết ơn', 'Chăm sóc', 'Công bằng', 'Tôn trọng'],
    valueTags: ['Biết ơn', 'Chăm sóc', 'Công bằng'],
    author: 'TED Talks feat. Ai-jen Poo',
    sourceName: 'TED Podcasts',
    sourceTitle: 'How to Care for the People Who Take Care of Us',
    duration: '39:05',
    date: 'Tháng 9/2024',
    photoUrl: APP_PHOTOS.media.tedCare,
    imageUrl: APP_PHOTOS.media.tedCare,
    thumbnail: APP_PHOTOS.media.tedCare,
    verificationStatus: 'verified',
    sourceVerified: true,
    description: 'Bàn về những người làm công việc chăm sóc thầm lặng quanh ta và vì sao sự đóng góp của họ xứng đáng được tôn vinh, ghi nhận và đối xử công bằng.',
    content: {
      summary: 'Nhà hoạt động xã hội Ai-jen Poo thảo luận về tầm quan trọng của lực lượng chăm sóc: Những người mẹ, người bảo mẫu, y tá và người chăm sóc người già. Họ là xương sống giữ cho xã hội vận hành nhưng thường phải chịu đựng sự vô hình và thiếu công nhận.',
      readingSections: [
        {
          heading: 'Tôn vinh những đôi bàn tay thầm lặng',
          paragraphs: [
            'Từ bữa cơm mẹ nấu đến sự tận tụy của y bác sĩ, công việc chăm sóc đòi hỏi sự kiên nhẫn và lòng trắc ẩn tột bậc. Nhận ra và biết ơn những hy sinh đó là bước đầu tiên để xây dựng một xã hội công bằng và nhân ái.'
          ]
        }
      ],
      editorialPoints: [
        'Công việc chăm sóc là nền tảng của mọi nền kinh tế và gia đình.',
        'Lòng biết ơn phải được thể hiện bằng sự tôn trọng và hành động chăm sóc ngược lại.'
      ],
      valueAnalysis: 'Giá trị Biết ơn và Công bằng giúp học sinh nhận thức sâu sắc về sự phụ thuộc lẫn nhau giữa mọi thành viên trong cộng đồng.',
      reflectionQuestions: [
        'Ai là người chăm sóc bạn nhiều nhất mỗi ngày? Bạn đã từng nói lời cảm ơn họ chưa?'
      ],
      practicalExercise: 'Chủ động làm giúp mẹ một công việc nhà như rửa bát hoặc gấp quần áo mà không cần đợi nhắc nhở.'
    }
  },

  // 13. TED Talks Daily – TED Collection
  {
    id: 'ted-col-talks-daily',
    title: 'TED Talks Daily',
    type: 'collection',
    category: 'podcast-thoughts',
    categoryLabel: 'Tâm sự & Podcast',
    badgeLabel: 'Tuyển tập',
    actionText: 'Khám phá podcast',
    provider: 'ted',
    contentType: 'collection',
    isCollection: true,
    collectionNote: 'Đây là tuyển tập thư viện podcast chính thức TED Talks Daily của TED (ted.com/podcasts). Cung cấp hàng ngàn tập phát thanh tư duy cập nhật liên tục mỗi ngày.',
    url: 'https://www.ted.com/podcasts',
    sourceUrl: 'https://www.ted.com/podcasts',
    topic: 'Tuyển tập podcast tri thức & Tư duy cởi mở',
    valueId: 'tu-do',
    valueName: 'Tự do',
    relatedValues: ['Tò mò', 'Học hỏi', 'Tư duy cởi mở', 'Trung thực'],
    valueTags: ['Tò mò', 'Học hỏi', 'Tư duy cởi mở'],
    author: 'TED Audio Collective',
    sourceName: 'TED Podcasts',
    sourceTitle: 'TED Talks Daily Podcast Library',
    duration: 'Tuyển tập 6 bài nói chuyện & podcast chọn lọc',
    date: 'Phát hành mỗi ngày',
    photoUrl: APP_PHOTOS.media.tedTalksDaily,
    imageUrl: APP_PHOTOS.media.tedTalksDaily,
    thumbnail: APP_PHOTOS.media.tedTalksDaily,
    verificationStatus: 'verified',
    sourceVerified: true,
    description: 'Kho podcast có nhiều chủ đề đa dạng từ các diễn giả hàng đầu thế giới. Người dùng có thể nghe trực tiếp hoặc chuyển đổi trình phát phù hợp cho từng tập.',
    episodes: [
      {
        id: 'ted-ep-gratitude-exp',
        title: 'The Gratitude Experiment (Thử nghiệm lòng biết ơn)',
        duration: '5:14',
        description: 'Hiệu ứng tâm lý kỳ diệu khi nói lời tri ân trực tiếp với người có ảnh hưởng lớn nhất trong cuộc đời bạn.',
        embedUrl: 'https://www.youtube.com/embed/U5lZBjWDR_c',
        embedId: 'U5lZBjWDR_c',
        sourceUrl: 'https://ed.ted.com/lessons/BVsjEUml',
        playbackType: 'youtube',
        statusBadge: 'Phát video trực tiếp'
      },
      {
        id: 'ted-ep-want-to-be-happy',
        title: 'Want to Be Happy? Be Grateful – David Steindl-Rast',
        duration: '14:30',
        description: 'Không phải người hạnh phúc mới biết ơn, mà chính sự biết ơn từng phút giây hiện tại làm chúng ta hạnh phúc.',
        embedUrl: 'https://www.youtube.com/embed/UtBsl3j0YRQ',
        embedId: 'UtBsl3j0YRQ',
        sourceUrl: 'https://ed.ted.com/lessons/3f005sIG',
        playbackType: 'youtube',
        statusBadge: 'Phát video trực tiếp'
      },
      {
        id: 'ted-ep-helping-others',
        title: 'Helping Others Makes Us Happier – Elizabeth Dunn',
        duration: '14:52',
        description: 'Sự giúp đỡ xuất phát từ lòng tự nguyện và tôn trọng mang lại niềm vui sâu sắc cho cả người cho lẫn người nhận.',
        embedUrl: 'https://www.youtube.com/embed/lUKhMUZnLuw',
        embedId: 'lUKhMUZnLuw',
        audioUrl: 'https://sphinx.acast.com/p/open/s/67587e77c705e441797aff96/e/en.audio.talk.repost.ted.com%3A39981/media.mp3',
        sourceUrl: 'https://ed.ted.com/lessons/G6OhrUdU',
        playbackType: 'youtube',
        statusBadge: 'Phát trực tiếp (Video / Audio)'
      },
      {
        id: 'ted-ep-emotional-courage',
        title: 'The Gift and Power of Emotional Courage – Susan David',
        duration: '16:48',
        description: 'Dũng cảm đối diện với mọi cung bậc cảm xúc để sống trung thực với hệ giá trị cốt lõi của chính mình.',
        embedUrl: 'https://embed.ted.com/talks/susan_david_the_gift_and_power_of_emotional_courage',
        audioUrl: 'https://sphinx.acast.com/p/open/s/67587e77c705e441797aff96/e/6a68e5cd25e6bb22178efa4f/media.mp3',
        transcriptUrl: 'https://www.ted.com/talks/susan_david_the_gift_and_power_of_emotional_courage/transcript',
        sourceUrl: 'https://www.ted.com/talks/susan_david_the_gift_and_power_of_emotional_courage',
        playbackType: 'ted',
        statusBadge: 'Phát trực tiếp (TED / Audio)'
      },
      {
        id: 'ted-ep-good-advice',
        title: 'How to Give and Receive Good Advice – John Paul Brammer',
        duration: '36:02',
        description: 'Nghệ thuật lắng nghe và đưa lời khuyên hữu ích mà không áp đặt định kiến lên người khác.',
        audioUrl: 'https://sphinx.acast.com/p/open/s/67572b3b2dd88df13220eb3b/e/prx_357_9b879734-fb02-4330-b109-4df5766dc152/media.mp3',
        transcriptUrl: 'https://www.ted.com/podcasts/how-to-be-a-better-human/how-to-give-and-receive-good-advice-w-hola-papi-s-john-paul-brammer-transcript',
        sourceUrl: 'https://www.ted.com/podcasts/how-to-be-a-better-human',
        playbackType: 'audio',
        statusBadge: 'Phát Audio trực tiếp'
      },
      {
        id: 'ted-ep-ted-radio-hour',
        title: 'TED Radio Hour – Khám phá chuyên đề trên TED Podcasts',
        duration: 'Chuyên mục TED.com',
        description: 'Chương trình phát thanh chuyên sâu hợp tác giữa TED và NPR; do chính sách phân phối, tập gốc được nghe trực tiếp trên nền tảng TED.',
        sourceUrl: 'https://www.ted.com/podcasts/ted-radio-hour',
        playbackType: 'external',
        statusBadge: 'Nghe trên nền tảng TED'
      }
    ],
    content: {
      summary: 'TED Talks Daily mang những ý tưởng đáng lan tỏa nhất đến đôi tai của bạn mỗi ngày. Từ trí tuệ nhân tạo, bảo vệ môi trường đến phát triển bản thân và lòng trắc ẩn, kho podcast mở rộng chân trời nhận thức cho người trẻ.',
      readingSections: [
        {
          heading: 'Cửa sổ mở ra kho tàng tri thức nhân loại',
          paragraphs: [
            'Mỗi tập podcast là một góc nhìn độc đáo được trình bày bởi các chuyên gia, nhà khoa học và nhà hoạt động xã hội. Việc duy trì thói quen nghe một bài nói chuyện mỗi ngày rèn luyện tư duy phản biện và khả năng ngoại ngữ.'
          ]
        }
      ],
      editorialPoints: [
        'Nuôi dưỡng sự tò mò trí tuệ là khởi đầu của mọi sáng tạo.',
        'Lắng nghe đa chiều giúp thoát khỏi định kiến hẹp hòi.'
      ],
      valueAnalysis: 'Giá trị Tự do tư tưởng và Tinh thần học hỏi không ngừng giúp học sinh tự tin bước vào thế giới số.',
      reflectionQuestions: [
        'Chủ đề nào bạn cảm thấy tò mò và muốn tìm hiểu sâu nhất trong tuần này?'
      ],
      practicalExercise: 'Truy cập ted.com/podcasts và chọn nghe một tập ngắn về đề tài bạn yêu thích.'
    }
  },

  // 14. Corner Piece – TED Podcast
  {
    id: 'ted-pod-corner-piece',
    title: 'Corner Piece',
    type: 'podcast',
    category: 'podcast-thoughts',
    categoryLabel: 'Tâm sự & Podcast',
    badgeLabel: 'Podcast',
    actionText: 'Nghe podcast',
    provider: 'ted',
    contentType: 'episode',
    collectionNote: 'Series podcast chính thức từ TED Audio Collective; các tập âm thanh và bản chép lời (transcript) đã được tích hợp phát trực tiếp.',
    url: 'https://blog.ted.com/introducing-corner-piece-a-new-ted-podcast-that-starts-small-on-lifes-biggest-questions/',
    sourceUrl: 'https://shows.acast.com/corner-piece',
    audioUrl: 'https://sphinx.acast.com/p/open/s/6a85fe2bbaab9cd55fc0be36/e/6a90b8a0248eff970baf2a9b/media.mp3',
    transcriptUrl: 'https://www.ted.com/podcasts/corner-piece-transcripts',
    topic: 'Tình bạn, sự cô đơn & Kết nối nội tâm',
    valueId: 'yeu-thuong',
    valueName: 'Yêu thương',
    relatedValues: ['Tình bạn', 'Thấu cảm', 'Hiểu bản thân', 'Hòa bình'],
    valueTags: ['Tình bạn', 'Thấu cảm', 'Hiểu bản thân'],
    author: 'TED Audio Collective',
    sourceName: 'TED Podcasts',
    sourceTitle: 'Corner Piece (TED Audio Collective)',
    duration: '6 tập · Phát trực tiếp',
    date: 'TED Audio Collective',
    photoUrl: APP_PHOTOS.media.tedCornerPiece,
    imageUrl: APP_PHOTOS.media.tedCornerPiece,
    thumbnail: APP_PHOTOS.media.tedCornerPiece,
    verificationStatus: 'verified',
    sourceVerified: true,
    description: 'Khám phá những câu hỏi đời thường về tình bạn, sự cô đơn và cách con người kết nối với nhau, bắt đầu từ những chi tiết nhỏ bé trong cuộc sống.',
    episodes: [
      {
        id: 'ted-cp-lonely-people',
        title: 'All the lonely people',
        duration: '32:17',
        description: 'Vì sao cảm giác cô đơn ngày càng phổ biến ngay cả khi ta kết nối trực tuyến suốt ngày, và làm sao để kết bạn thật sự.',
        audioUrl: 'https://sphinx.acast.com/p/open/s/6a85fe2bbaab9cd55fc0be36/e/6a90b8a0248eff970baf2a9b/media.mp3',
        sourceUrl: 'https://shows.acast.com/corner-piece',
        transcriptUrl: 'https://www.ted.com/podcasts/corner-piece-transcripts',
        playbackType: 'audio',
        statusBadge: 'Phát trực tiếp trên VERATIS'
      },
      {
        id: 'ted-cp-friends-hate-me',
        title: 'Do all my friends secretly hate me?',
        duration: '39:52',
        description: 'Đối diện với nỗi lo âu xã hội, suy diễn tiêu cực và học cách tin tưởng sự chân thành trong tình bạn.',
        audioUrl: 'https://sphinx.acast.com/p/open/s/6a85fe2bbaab9cd55fc0be36/e/6aa40cd8a6e9aef4ccf0177e/media.mp3',
        sourceUrl: 'https://shows.acast.com/corner-piece',
        transcriptUrl: 'https://www.ted.com/podcasts/corner-piece-transcripts',
        playbackType: 'audio',
        statusBadge: 'Phát trực tiếp trên VERATIS'
      },
      {
        id: 'ted-cp-bad-at-conflict',
        title: 'Am I bad at conflict?',
        duration: '59:19',
        description: 'Hiểu đúng về bất đồng và xung đột lành mạnh để giải quyết mâu thuẫn bằng sự tôn trọng thay vì né tránh.',
        audioUrl: 'https://sphinx.acast.com/p/open/s/6a85fe2bbaab9cd55fc0be36/e/6aa40ce4564171e32a67ae55/media.mp3',
        sourceUrl: 'https://shows.acast.com/corner-piece',
        transcriptUrl: 'https://www.ted.com/podcasts/corner-piece-transcripts',
        playbackType: 'audio',
        statusBadge: 'Phát trực tiếp trên VERATIS'
      },
      {
        id: 'ted-cp-favor-economy',
        title: 'A favor? In this economy?',
        duration: '44:06',
        description: 'Nghệ thuật nhờ giúp đỡ và cho đi sự hỗ trợ mà không tạo áp lực hay toan tính trong các mối quan hệ.',
        audioUrl: 'https://sphinx.acast.com/p/open/s/6a85fe2bbaab9cd55fc0be36/e/6aa40d4feeff2d17d34e7561/media.mp3',
        sourceUrl: 'https://shows.acast.com/corner-piece',
        transcriptUrl: 'https://www.ted.com/podcasts/corner-piece-transcripts',
        playbackType: 'audio',
        statusBadge: 'Phát trực tiếp trên VERATIS'
      },
      {
        id: 'ted-cp-trust-me',
        title: 'Do you trust me?',
        duration: '51:46',
        description: 'Niềm tin được xây dựng và hàn gắn như thế nào trong đời sống cộng đồng hiện đại.',
        audioUrl: 'https://sphinx.acast.com/p/open/s/6a85fe2bbaab9cd55fc0be36/e/6aa40d5f564171e32a67c41b/media.mp3',
        sourceUrl: 'https://shows.acast.com/corner-piece',
        transcriptUrl: 'https://www.ted.com/podcasts/corner-piece-transcripts',
        playbackType: 'audio',
        statusBadge: 'Phát trực tiếp trên VERATIS'
      },
      {
        id: 'ted-cp-romance',
        title: 'Romance is dead, long live romance.',
        duration: '42:17',
        description: 'Trò chuyện về sự quan tâm, kết nối tình cảm và những điều giản dị nuôi dưỡng tình thương bền lâu.',
        audioUrl: 'https://sphinx.acast.com/p/open/s/6a85fe2bbaab9cd55fc0be36/e/6aa40d39b54f356fc7e49ede/media.mp3',
        sourceUrl: 'https://shows.acast.com/corner-piece',
        transcriptUrl: 'https://www.ted.com/podcasts/corner-piece-transcripts',
        playbackType: 'audio',
        statusBadge: 'Phát trực tiếp trên VERATIS'
      }
    ],
    content: {
      summary: 'Corner Piece là podcast mới của TED khởi hành từ những mảnh ghép nhỏ nhất để giải đáp những câu hỏi lớn của đời người: Làm sao để nuôi dưỡng tình bạn chân thành? Phải đối diện thế nào với cảm giác lạc lõng giữa đám đông?',
      readingSections: [
        {
          heading: 'Mảnh ghép góc của bức tranh tâm hồn',
          paragraphs: [
            'Tựa như việc ghép tranh xếp hình jigsaw luôn bắt đầu từ những "mảnh ghép góc" (corner pieces), việc thấu hiểu bản thân và kết nối với bạn bè cũng bắt đầu từ những cuộc trò chuyện mộc mạc và chân thực.'
          ]
        }
      ],
      editorialPoints: [
        'Sự cô đơn là trải nghiệm phổ biến, và thừa nhận nó là bước đầu tiên để kết nối.',
        'Tình bạn sâu sắc được xây dựng bằng sự lắng nghe và chia sẻ chân thật.'
      ],
      valueAnalysis: 'Giá trị Thấu cảm và Yêu thương giúp người trẻ mở lòng, không còn ngần ngại tìm kiếm sự đồng hành.',
      reflectionQuestions: [
        'Ai là người bạn cảm thấy thoải mái nhất khi được là chính mình?'
      ],
      practicalExercise: 'Gửi một tin nhắn hỏi thăm một người bạn cũ mà bạn đã lâu chưa trò chuyện.'
    }
  },

  // B. VIDEO TED & TED-ED (8 MỤC)

  // 15. The Gratitude Experiment – TED-Ed
  {
    id: 'ted-ed-gratitude-experiment',
    title: 'The Gratitude Experiment',
    type: 'video',
    category: 'inspirational-story',
    categoryLabel: 'Câu chuyện truyền cảm hứng',
    badgeLabel: 'Video',
    actionText: 'Xem video và bài học',
    provider: 'ted',
    contentType: 'video',
    url: 'https://ed.ted.com/lessons/BVsjEUml',
    sourceUrl: 'https://ed.ted.com/lessons/BVsjEUml',
    embedUrl: 'https://www.youtube.com/embed/U5lZBjWDR_c',
    embedId: 'U5lZBjWDR_c',
    topic: 'Thực hành lòng biết ơn & Tâm lý tích cực',
    valueId: 'hanh-phuc',
    valueName: 'Hạnh phúc',
    relatedValues: ['Biết ơn', 'Hạnh phúc', 'Tự nhận thức', 'Giản dị'],
    valueTags: ['Biết ơn'],
    author: 'TED-Ed Lessons',
    sourceName: 'TED-Ed',
    sourceTitle: 'The Gratitude Experiment (TED-Ed)',
    duration: '5:14',
    date: 'TED-Ed Animated Lessons',
    photoUrl: APP_PHOTOS.media.tedEdGratitudeExp,
    imageUrl: APP_PHOTOS.media.tedEdGratitudeExp,
    thumbnail: APP_PHOTOS.media.tedEdGratitudeExp,
    verificationStatus: 'verified',
    sourceVerified: true,
    description: 'Video ngắn về việc thực hành lòng biết ơn và những tác động tiềm năng tích cực đến não bộ và đời sống tinh thần.',
    content: {
      summary: 'Bài học TED-Ed giải thích cơ chế khoa học của "Thử nghiệm lòng biết ơn": Khi người tham gia viết thư cảm ơn một người quan trọng trong đời mình và gọi điện đọc bức thư đó cho họ, mức độ hạnh phúc của cả hai bên tăng vọt ngay tức thì.',
      readingSections: [
        {
          heading: 'Sức mạnh biến đổi của một lời cảm ơn',
          paragraphs: [
            'Lòng biết ơn khi được giữ kín trong lòng chỉ là một ý nghĩ, nhưng khi được nói ra thành lời, nó trở thành một dòng năng lượng kết nối mạnh mẽ có thể xoa dịu mọi âu lo.'
          ]
        }
      ],
      editorialPoints: [
        'Biết ơn là thói quen rèn luyện được, không chỉ là cảm xúc thụ động.',
        'Hạnh phúc tăng lên khi chúng ta chủ động bày tỏ sự tri ân.'
      ],
      valueAnalysis: 'Giá trị Biết ơn mở rộng cánh cửa của niềm vui sống và sự bình an nội tại.',
      reflectionQuestions: [
        'Ai là người bạn mang ơn nhiều nhất mà bạn chưa từng chính thức nói lời cảm ơn?'
      ],
      practicalExercise: 'Viết một mẩu giấy ghi 3 điều bạn biết ơn trong ngày hôm nay trước khi đi ngủ.'
    }
  },

  // 16. Want to Be Happy? Be Grateful – TED-Ed
  {
    id: 'ted-ed-want-to-be-happy',
    title: 'Want to Be Happy? Be Grateful',
    type: 'video',
    category: 'inspirational-story',
    categoryLabel: 'Câu chuyện truyền cảm hứng',
    badgeLabel: 'Video',
    actionText: 'Xem TED-Ed',
    provider: 'ted',
    contentType: 'video',
    url: 'https://ed.ted.com/lessons/3f005sIG',
    sourceUrl: 'https://ed.ted.com/lessons/3f005sIG',
    embedUrl: 'https://www.youtube.com/embed/UtBsl3j0YRQ',
    embedId: 'UtBsl3j0YRQ',
    topic: 'Hạnh phúc & Tri ân cuộc sống',
    valueId: 'hanh-phuc',
    valueName: 'Hạnh phúc',
    relatedValues: ['Biết ơn', 'Trân trọng hiện tại', 'Hạnh phúc', 'Hòa bình'],
    valueTags: ['Biết ơn', 'Trân trọng hiện tại'],
    author: 'David Steindl-Rast / TED-Ed',
    sourceName: 'TED-Ed',
    sourceTitle: 'Want to Be Happy? Be Grateful',
    duration: '14:30',
    date: 'TED Global',
    photoUrl: APP_PHOTOS.media.tedEdWantToBeHappy,
    imageUrl: APP_PHOTOS.media.tedEdWantToBeHappy,
    thumbnail: APP_PHOTOS.media.tedEdWantToBeHappy,
    verificationStatus: 'verified',
    sourceVerified: true,
    description: 'Một bài nói chuyện sâu sắc về mối liên hệ mật thiết giữa lòng biết ơn và hạnh phúc: Không phải người hạnh phúc mới biết ơn, mà chính sự biết ơn làm ta hạnh phúc.',
    content: {
      summary: 'Tu sĩ David Steindl-Rast phân tích một sự thật giản dị nhưng sâu sắc: Tất cả con người đều muốn hạnh phúc, và chìa khóa duy nhất để mở cánh cửa đó là lòng biết ơn đối với cơ hội quý giá của từng giây phút hiện tại.',
      readingSections: [
        {
          heading: 'Công thức Dừng lại — Quan sát — Bước tiếp (Stop — Look — Go)',
          paragraphs: [
            'Để sống biết ơn, hãy tập dừng lại giữa nhịp sống vội vã, quan sát những món quà kỳ diệu xung quanh (không khí để thở, nụ cười của bạn bè), và bước tiếp với thái độ trân trọng.'
          ]
        }
      ],
      editorialPoints: [
        'Biết ơn cơ hội của từng phút giây được sống.',
        'Lòng biết ơn là suối nguồn của sự an vui đích thực.'
      ],
      valueAnalysis: 'Giá trị Hạnh phúc và Trân trọng hiện tại giúp con người giải phóng khỏi lòng tham và sự đố kỵ.',
      reflectionQuestions: [
        'Điều gì bạn đang coi là hiển nhiên mà thực chất là một điều may mắn lớn lao?'
      ],
      practicalExercise: 'Dành 1 phút nhắm mắt lại và cảm nhận hơi thở quý giá nuôi dưỡng sự sống của bạn.'
    }
  },

  // 17. Helping Others Makes Us Happier — But It Matters How We Do It – TED-Ed
  {
    id: 'ted-ed-helping-others',
    title: 'Helping Others Makes Us Happier — But It Matters How We Do It',
    type: 'video',
    category: 'role-models',
    categoryLabel: 'Tấm gương sống đẹp',
    badgeLabel: 'Video',
    actionText: 'Xem TED-Ed',
    provider: 'ted',
    contentType: 'video',
    url: 'https://ed.ted.com/lessons/G6OhrUdU',
    sourceUrl: 'https://ed.ted.com/lessons/G6OhrUdU',
    embedUrl: 'https://www.youtube.com/embed/lUKhMUZnLuw',
    embedId: 'lUKhMUZnLuw',
    topic: 'Vị tha & Cách giúp đỡ tinh tế',
    valueId: 'yeu-thuong',
    valueName: 'Yêu thương',
    relatedValues: ['Sẻ chia', 'Vị tha', 'Quan tâm đúng cách', 'Khiêm tốn'],
    valueTags: ['Sẻ chia', 'Vị tha', 'Quan tâm đúng cách'],
    author: 'Elizabeth Dunn / TED-Ed',
    sourceName: 'TED-Ed',
    sourceTitle: 'Helping Others Makes Us Happier — But It Matters How We Do It',
    duration: '14:52',
    date: 'TED Lessons',
    photoUrl: APP_PHOTOS.media.tedEdHelpingOthers,
    imageUrl: APP_PHOTOS.media.tedEdHelpingOthers,
    thumbnail: APP_PHOTOS.media.tedEdHelpingOthers,
    verificationStatus: 'verified',
    sourceVerified: true,
    description: 'Không chỉ nói về việc giúp đỡ người khác, video còn đặt câu hỏi làm thế nào để sự giúp đỡ thực sự hữu ích và mang lại niềm vui cho cả hai phía.',
    content: {
      summary: 'Nhà tâm lý học Elizabeth Dunn chỉ ra rằng giúp đỡ người khác chỉ đem lại hạnh phúc thực sự khi ta giúp đỡ bằng sự tự nguyện, kết nối được với người nhận và nhìn thấy tác động thực tế của hành động đó, thay vì làm vì ép buộc.',
      readingSections: [
        {
          heading: 'Cách trao đi quan trọng hơn món quà',
          paragraphs: [
            'Khi sự giúp đỡ được trao đi bằng sự tôn trọng và chân thành, nó tạo ra mối liên kết bền chặt giữa con người với con người, thay vì cảm giác ban ơn khó chịu.'
          ]
        }
      ],
      editorialPoints: [
        'Sự giúp đỡ xuất phát từ tự nguyện mang lại niềm vui sâu sắc.',
        'Tôn trọng phẩm giá của người nhận là nguyên tắc cao nhất của lòng thiện nguyện.'
      ],
      valueAnalysis: 'Giá trị Sẻ chia và Khiêm tốn giúp hành vi thiện nguyện giữ trọn vẻ đẹp trong sáng.',
      reflectionQuestions: [
        'Làm thế nào để giúp đỡ một người bạn mà không làm tổn thương lòng tự ái của họ?'
      ],
      practicalExercise: 'Giúp một người bạn giảng giải một bài toán khó với thái độ hòa nhã và kiên nhẫn.'
    }
  },

  // 18. Is Generosity the Most Underrated Leadership Skill? – TED Talk
  {
    id: 'ted-talk-generosity-leadership',
    title: 'Is Generosity the Most Underrated Leadership Skill?',
    type: 'video',
    category: 'role-models',
    categoryLabel: 'Tấm gương sống đẹp',
    badgeLabel: 'Video',
    actionText: 'Xem TED Talk',
    provider: 'ted',
    contentType: 'video',
    url: 'https://www.ted.com/talks/joe_davis_is_generosity_the_most_underrated_leadership_skill',
    sourceUrl: 'https://www.ted.com/talks/joe_davis_is_generosity_the_most_underrated_leadership_skill',
    embedUrl: 'https://embed.ted.com/talks/joe_davis_is_generosity_the_most_underrated_leadership_skill',
    embedId: 'PsFlp3u74mI',
    topic: 'Kỹ năng lãnh đạo & Lòng hào phóng',
    valueId: 'hop-tac',
    valueName: 'Hợp tác',
    relatedValues: ['Hào phóng', 'Lãnh đạo', 'Tin tưởng', 'Khiêm tốn'],
    valueTags: ['Hào phóng', 'Lãnh đạo', 'Tin tưởng'],
    author: 'Joe Davis',
    sourceName: 'TED',
    sourceTitle: 'Is Generosity the Most Underrated Leadership Skill?',
    duration: '12:45',
    date: 'TED@BCG',
    photoUrl: APP_PHOTOS.media.tedLeadership,
    imageUrl: APP_PHOTOS.media.tedLeadership,
    thumbnail: APP_PHOTOS.media.tedLeadership,
    verificationStatus: 'verified',
    sourceVerified: true,
    description: 'Góc nhìn về sự hào phóng trong cách lãnh đạo, lắng nghe và xây dựng lòng tin tưởng lẫn nhau trong đội ngũ.',
    content: {
      summary: 'Joe Davis đập tan quan niệm cũ kỹ cho rằng người lãnh đạo giỏi phải sắt đá và ích kỷ. Người dẫn đầu thực sự là người hào phóng về thời gian, hào phóng trong việc khen ngợi và sẵn sàng trao cơ hội cho người khác tỏa sáng.',
      readingSections: [
        {
          heading: 'Hào phóng về sự công nhận và thời gian',
          paragraphs: [
            'Trong nhóm học tập, người nhóm trưởng hào phóng luôn sẵn lòng chia sẻ thành công và công nhận nỗ lực của từng thành viên, kiến tạo một môi trường tin cậy.'
          ]
        }
      ],
      editorialPoints: [
        'Hào phóng xây dựng lòng tin bền vững hơn nỗi sợ hãi.',
        'Khi nâng đỡ người khác, bạn nâng tầm chính mình.'
      ],
      valueAnalysis: 'Giá trị Hợp tác và Tin tưởng chứng minh sức mạnh của sự tôn trọng bình đẳng.',
      reflectionQuestions: [
        'Trong bài tập nhóm, bạn có sẵn sàng chia sẻ lời khen cho bạn bè cùng làm không?'
      ],
      practicalExercise: 'Khen ngợi một điểm tốt của một bạn trong nhóm trước cả lớp.'
    }
  },

  // 19. How Acts of Kindness Sparked a Global Movement – TED Talk
  {
    id: 'ted-talk-global-kindness-movement',
    title: 'How Acts of Kindness Sparked a Global Movement',
    type: 'video',
    category: 'role-models',
    categoryLabel: 'Tấm gương sống đẹp',
    badgeLabel: 'Video',
    actionText: 'Xem TED Talk',
    provider: 'ted',
    contentType: 'video',
    url: 'https://www.ted.com/talks/asha_curran_how_acts_of_kindness_sparked_a_global_movement',
    sourceUrl: 'https://www.ted.com/talks/asha_curran_how_acts_of_kindness_sparked_a_global_movement',
    embedUrl: 'https://embed.ted.com/talks/asha_curran_how_acts_of_kindness_sparked_a_global_movement',
    topic: 'Tử tế & Trách nhiệm cộng đồng',
    valueId: 'doan-ket',
    valueName: 'Đoàn kết',
    relatedValues: ['Tử tế', 'Trách nhiệm xã hội', 'Đoàn kết', 'Yêu thương'],
    valueTags: ['Tử tế', 'Trách nhiệm xã hội'],
    author: 'Asha Curran',
    sourceName: 'TED',
    sourceTitle: 'How Acts of Kindness Sparked a Global Movement',
    duration: '10:48',
    date: 'TED Series',
    photoUrl: APP_PHOTOS.media.tedGlobalKindness,
    imageUrl: APP_PHOTOS.media.tedGlobalKindness,
    thumbnail: APP_PHOTOS.media.tedGlobalKindness,
    verificationStatus: 'verified',
    sourceVerified: true,
    description: 'Những hành động tử tế nhỏ bé có thể tạo hiệu ứng dây chuyền lan tỏa và khơi nguồn cho những phong trào thay đổi xã hội tích cực trên phạm vi toàn cầu.',
    content: {
      summary: 'Asha Curran (CEO của GivingTuesday) chia sẻ câu chuyện về phong trào Thứ Ba Cho Đi: Bắt đầu từ một ý tưởng đơn giản kêu gọi mọi người làm một điều tử tế, phong trào đã lan rộng tới hơn 80 quốc gia với hàng triệu người tham gia.',
      readingSections: [
        {
          heading: 'Hiệu ứng cánh bướm của lòng nhân ái',
          paragraphs: [
            'Không cần đợi đến khi giàu có mới làm việc thiện. Một nghĩa cử tử tế nhỏ bé như chia sẻ bữa ăn hay giúp đỡ người già có thể truyền cảm hứng cho hàng trăm người khác làm điều tương tự.'
          ]
        }
      ],
      editorialPoints: [
        'Mọi phong trào vĩ đại đều bắt đầu từ những hành động tử tế nhỏ bé.',
        'Sự hào phóng kết nối con người vượt qua mọi ranh giới khác biệt.'
      ],
      valueAnalysis: 'Giá trị Đoàn kết và Trách nhiệm xã hội khẳng định sức mạnh của từng cá nhân trong tập thể.',
      reflectionQuestions: [
        'Một hành động tử tế nào bạn từng làm đã tạo nên sự lan tỏa tích cực đến bạn bè?'
      ],
      practicalExercise: 'Khởi xướng một ngày "Thứ Ba tử tế" trong nhóm bạn: Mỗi người làm một việc tốt cho người khác.'
    }
  },

  // 20. The Power of Kindness – TED Talk
  {
    id: 'ted-talk-power-of-kindness',
    title: 'The Power of Kindness',
    type: 'video',
    category: 'inspirational-story',
    categoryLabel: 'Câu chuyện truyền cảm hứng',
    badgeLabel: 'Video',
    actionText: 'Xem TED Talk',
    provider: 'ted',
    contentType: 'video',
    url: 'https://www.ted.com/talks/raegan_hill_the_power_of_kindness',
    sourceUrl: 'https://www.ted.com/talks/raegan_hill_the_power_of_kindness',
    embedUrl: 'https://embed.ted.com/talks/raegan_hill_the_power_of_kindness',
    topic: 'Sức mạnh của sự tử tế & Khiêm nhường',
    valueId: 'yeu-thuong',
    valueName: 'Yêu thương',
    relatedValues: ['Tử tế', 'Khiêm nhường', 'Trung thực', 'Khoan dung'],
    valueTags: ['Tử tế', 'Khiêm nhường', 'Trung thực'],
    author: 'Raegan Hill',
    sourceName: 'TED',
    sourceTitle: 'The Power of Kindness',
    duration: '11:15',
    date: 'TEDx Talk',
    photoUrl: APP_PHOTOS.media.tedPowerOfKindness,
    imageUrl: APP_PHOTOS.media.tedPowerOfKindness,
    thumbnail: APP_PHOTOS.media.tedPowerOfKindness,
    verificationStatus: 'verified',
    sourceVerified: true,
    description: 'Bài nói chuyện truyền cảm hứng về sức mạnh chữa lành của sự tử tế trong các mối quan hệ học đường và đời sống thường ngày.',
    content: {
      summary: 'Raegan Hill chia sẻ câu chuyện bản thân về việc sự tử tế thầm lặng đã cứu vớt những ngày tháng u tối nhất như thế nào. Lòng tốt không phải là sự yếu đuối, mà là biểu hiện cao nhất của lòng can đảm và phẩm chất khiêm nhường.',
      readingSections: [
        {
          heading: 'Tử tế là một sự lựa chọn có ý thức',
          paragraphs: [
            'Giữa một thế giới đôi khi đầy phán xét và cay nghiệt, chọn đối xử dịu dàng với người khác là hành động của một nhân cách kiên định và trung thực với lương tâm.'
          ]
        }
      ],
      editorialPoints: [
        'Một lời nói tử tế có thể cứu vớt một ngày u ám của bạn mình.',
        'Khiêm nhường trong việc giúp đỡ bảo vệ lòng tự trọng của người khác.'
      ],
      valueAnalysis: 'Giá trị Yêu thương và Khiêm tốn nhắc nhở học sinh gieo mầm bình an trong giao tiếp.',
      reflectionQuestions: [
        'Có câu nói tử tế nào của ai đó từng khiến bạn nhớ mãi không quên?'
      ],
      practicalExercise: 'Gửi một lời khen chân thành và bất ngờ đến một bạn học ít khi được chú ý trong lớp.'
    }
  },

  // 21. The Gift and Power of Emotional Courage – TED Talk
  {
    id: 'ted-talk-emotional-courage',
    title: 'The Gift and Power of Emotional Courage',
    type: 'video',
    category: 'inspirational-story',
    categoryLabel: 'Câu chuyện truyền cảm hứng',
    badgeLabel: 'Video',
    actionText: 'Xem video',
    provider: 'ted',
    contentType: 'video',
    url: 'https://www.ted.com/talks/susan_david_the_gift_and_power_of_emotional_courage',
    sourceUrl: 'https://www.ted.com/talks/susan_david_the_gift_and_power_of_emotional_courage',
    embedUrl: 'https://embed.ted.com/talks/susan_david_the_gift_and_power_of_emotional_courage',
    topic: 'Bản lĩnh cảm xúc & Dũng khí nội tâm',
    valueId: 'trung-thuc',
    valueName: 'Trung thực',
    relatedValues: ['Can đảm', 'Thành thật với cảm xúc', 'Trung thực', 'Tự do'],
    valueTags: ['Can đảm', 'Thành thật với cảm xúc'],
    author: 'Tiến sĩ Susan David',
    sourceName: 'TED',
    sourceTitle: 'The Gift and Power of Emotional Courage',
    duration: '16:48',
    date: 'TED Talk',
    photoUrl: APP_PHOTOS.media.tedEmotionalCourage,
    imageUrl: APP_PHOTOS.media.tedEmotionalCourage,
    thumbnail: APP_PHOTOS.media.tedEmotionalCourage,
    verificationStatus: 'verified',
    sourceVerified: true,
    description: 'Tìm hiểu cách can đảm đối diện với cảm xúc chân thật và lựa chọn hành động phù hợp theo giá trị sống của mình thay vì né tránh những điều khó khăn.',
    content: {
      summary: 'TS. Susan David (Đại học Y khoa Harvard) giải thích: Dũng cảm về cảm xúc không phải là luôn tỏ ra tích cực giả tạo, mà là can đảm chấp nhận tất cả các cảm xúc của mình (kể cả nỗi sợ, sự buồn bã, thất vọng) để hành động phù hợp với những giá trị mình tôn kính.',
      readingSections: [
        {
          heading: 'Cảm xúc là dữ liệu, không phải là mệnh lệnh',
          paragraphs: [
            'Khi cảm thấy lo lắng hay buồn rầu, đừng tự trách mình. Hãy xem cảm xúc như một bảng chỉ đường báo hiệu điều gì đang thực sự quan trọng đối với bạn, và can đảm bước tiếp.'
          ]
        }
      ],
      editorialPoints: [
        'Thành thật với cảm xúc là nền tảng của bản lĩnh vững vàng.',
        'Sống theo giá trị cốt lõi thay vì bị cảm xúc nhất thời thao túng.'
      ],
      valueAnalysis: 'Giá trị Trung thực và Tự do giải phóng con người khỏi cái bẫy của sự hoàn hảo giả tạo.',
      reflectionQuestions: [
        'Bạn có thói quen kìm nén cảm xúc buồn bã hay dám thành thật nhìn nhận nó?'
      ],
      practicalExercise: 'Viết ra một cảm xúc khó khăn bạn đang trải qua và tự hỏi: "Cảm xúc này đang nhắc nhở mình trân trọng điều gì?".'
    }
  },

  // 22. The Amazing Effects of Gratitude – TED-Ed
  {
    id: 'ted-ed-amazing-effects-gratitude',
    title: 'The Amazing Effects of Gratitude',
    type: 'video',
    category: 'inspirational-story',
    categoryLabel: 'Câu chuyện truyền cảm hứng',
    badgeLabel: 'Video',
    actionText: 'Xem TED-Ed',
    provider: 'ted',
    contentType: 'video',
    url: 'https://ed.ted.com/lessons/ZJGaw2Q8',
    sourceUrl: 'https://ed.ted.com/lessons/ZJGaw2Q8',
    embedUrl: 'https://www.youtube.com/embed/_sokh9e2WGc',
    embedId: '_sokh9e2WGc',
    topic: 'Tự nhận thức & Sức mạnh của lòng biết ơn',
    valueId: 'hanh-phuc',
    valueName: 'Hạnh phúc',
    relatedValues: ['Biết ơn', 'Tự nhận thức', 'Giản dị', 'Hòa bình'],
    valueTags: ['Biết ơn', 'Tự nhận thức'],
    author: 'TED-Ed Lessons',
    sourceName: 'TED-Ed',
    sourceTitle: 'The Amazing Effects of Gratitude',
    duration: '4:20',
    date: 'TED-Ed Animated Lessons',
    photoUrl: APP_PHOTOS.media.tedAmazingGratitude,
    imageUrl: APP_PHOTOS.media.tedAmazingGratitude,
    thumbnail: APP_PHOTOS.media.tedAmazingGratitude,
    verificationStatus: 'verified',
    sourceVerified: true,
    description: 'Một bài học hoạt họa ngắn gợi ý người xem quan sát và trân trọng những điều mộc mạc quanh mình để nuôi dưỡng tâm trí an lành.',
    content: {
      summary: 'Bài học hoạt hình TED-Ed trực quan sinh động giải thích tại sao việc tập trung vào những điều ta biết ơn kích hoạt các vùng não bộ liên quan đến sự đồng cảm và điều hòa căng thẳng, đem lại giấc ngủ ngon và tinh thần minh mẫn.',
      readingSections: [
        {
          heading: 'Chuyển hóa góc nhìn về cuộc sống',
          paragraphs: [
            'Bộ não chúng ta có xu hướng ghi nhớ điều tiêu cực nhiều hơn. Việc chủ động tìm kiếm 3 điều tốt đẹp mỗi ngày như một bài tập thể dục cho tâm hồn, huấn luyện não bộ nhìn thấy những món quà của thực tại.'
          ]
        }
      ],
      editorialPoints: [
        'Quan sát cuộc sống bằng con mắt trân trọng từng chi tiết.',
        'Lòng biết ơn củng cố sức đề kháng tinh thần trước áp lực học tập.'
      ],
      valueAnalysis: 'Giá trị Hạnh phúc và Giản dị giúp tâm hồn luôn no đủ và bình an.',
      reflectionQuestions: [
        'Điều nhỏ bé nào xảy ra sáng nay đã làm bạn cảm thấy dễ chịu?'
      ],
      practicalExercise: 'Trước khi ăn cơm trưa, hãy dừng lại 5 giây để thầm cảm ơn những người đã làm ra hạt cơm ngon lành.'
    }
  },

  // =========================================================================
  // III. CÁC NỘI DUNG PODCAST & TƯ LIỆU ĐÃ CÓ TRƯỚC ĐÓ CỦA WEBSITE
  // =========================================================================

  // 23. Gieo Mầm Tử Tế – Spotify
  {
    id: 'med-spotify-gieo-mam-tu-te',
    title: 'Gieo Mầm Tử Tế: Nuôi dưỡng lòng trắc ẩn từ những điều bình dị',
    type: 'podcast',
    category: 'podcast-thoughts',
    categoryLabel: 'Tâm sự & Podcast',
    badgeLabel: 'Podcast',
    actionText: 'Nghe podcast',
    provider: 'spotify',
    contentType: 'episode',
    url: 'https://open.spotify.com/episode/6Ta7TuZi1fGgSO5xNJvfge',
    sourceUrl: 'https://open.spotify.com/episode/6Ta7TuZi1fGgSO5xNJvfge',
    embedUrl: 'https://open.spotify.com/embed/episode/6Ta7TuZi1fGgSO5xNJvfge?utm_source=generator',
    embedId: '6Ta7TuZi1fGgSO5xNJvfge',
    topic: 'Lối sống tử tế & Thấu cảm',
    valueId: 'yeu-thuong',
    valueName: 'Yêu thương',
    relatedValues: ['Khoan dung', 'Hòa bình', 'Khiêm tốn'],
    valueTags: ['Lối sống tử tế', 'Thấu cảm', 'Yêu thương'],
    author: 'Kênh Podcast "Gieo Mầm Tử Tế"',
    sourceName: 'Spotify',
    sourceTitle: 'Tập 09: Một nỗ lực tử tế từ nơi gia đình',
    duration: '22 phút',
    date: 'Phát hành định kỳ',
    photoUrl: APP_PHOTOS.media.featuredPodcastCover,
    imageUrl: APP_PHOTOS.media.featuredPodcastCover,
    thumbnail: APP_PHOTOS.media.featuredPodcastCover,
    verificationStatus: 'verified',
    sourceVerified: true,
    description: 'Một podcast dành cho những ai tin rằng sự tử tế có thể được chăm sóc mỗi ngày qua lắng nghe chân thành, sự thấu cảm và những cử chỉ nhỏ bé nơi trường học và gia đình.',
    content: {
      summary: 'Tập podcast "Gieo Mầm Tử Tế" mang đến những chia sẻ chân thành về cách nuôi dưỡng lòng trắc ẩn trong đời sống hàng ngày, bắt đầu từ gia đình và trường học.',
      editorialPoints: [
        'Tử tế là năng lực cảm xúc có thể rèn luyện.',
        'Sự thấu cảm bắt đầu từ việc dừng phán xét.'
      ],
      valueAnalysis: 'Tình yêu thương đích thực thể hiện ở chỗ chúng ta nhận ra phẩm giá của người khác.',
      reflectionQuestions: ['Hôm nay bạn đã có hành động tử tế nào chưa?'],
      practicalExercise: 'Nói lời động viên chân thành đến một người bạn đang buồn.'
    }
  },

  // 24. Sẻ chia quà 100.000 đồng – Tuổi Trẻ Online
  {
    id: 'med-story-se-chia-qua-100k',
    title: 'Sẻ chia quà 100.000 đồng: Người nhận xúc động, người trao rộn niềm vui',
    type: 'story',
    category: 'role-models',
    categoryLabel: 'Tấm gương sống đẹp',
    badgeLabel: 'Bài đọc',
    actionText: 'Đọc câu chuyện',
    provider: 'tuoitre',
    contentType: 'story',
    url: 'https://tuoitre.vn/se-chia-qua-100-000-dong-nguoi-nhan-xuc-dong-nguoi-trao-ron-niem-vui-20250913101210097.htm',
    sourceUrl: 'https://tuoitre.vn/se-chia-qua-100-000-dong-nguoi-nhan-xuc-dong-nguoi-trao-ron-niem-vui-20250913101210097.htm',
    topic: 'Tình người & Sự sẻ chia cộng đồng',
    valueId: 'doan-ket',
    valueName: 'Đoàn kết',
    relatedValues: ['Yêu thương', 'Giản dị', 'Khiêm tốn'],
    valueTags: ['Đoàn kết', 'Yêu thương', 'Sẻ chia'],
    author: 'Phóng viên Đời sống (Báo Tuổi Trẻ)',
    sourceName: 'Báo Tuổi Trẻ Online',
    sourceTitle: 'Sẻ chia quà 100.000 đồng',
    duration: '5 phút đọc',
    date: 'Báo Tuổi Trẻ Online',
    photoUrl: APP_PHOTOS.media.story1,
    imageUrl: APP_PHOTOS.media.story1,
    thumbnail: APP_PHOTOS.media.story1,
    verificationStatus: 'verified',
    sourceVerified: true,
    description: 'Một câu chuyện lay động về những món quà 100.000 đồng được người dân gom góp, chuyền tay nhau để mang lại bữa cơm no ấm cho người lao động nghèo.',
    content: {
      summary: 'Ghi nhận thực tế từ báo Tuổi Trẻ về phong trào nhường quà 100.000 đồng để chuyển đến những người có hoàn cảnh khó khăn hơn.',
      editorialPoints: ['Sự sẻ chia ấm áp kết nối cộng đồng.'],
      valueAnalysis: 'Đoàn kết và Yêu thương là cội nguồn của sự gắn kết xã hội.',
      reflectionQuestions: ['Bạn có thể sẻ chia điều gì với bạn bè xung quanh?'],
      practicalExercise: 'Trích một phần tiền tiết kiệm nhỏ để giúp đỡ người khó khăn.'
    }
  },

  // 25. The Ruby Nguyen Podcast – Spotify
  {
    id: 'med-podcast-ruby-nguyen',
    title: 'The Ruby Nguyen Podcast: Thiết kế cuộc đời & Bản lĩnh hạnh phúc tự thân',
    type: 'podcast',
    category: 'podcast-thoughts',
    categoryLabel: 'Tâm sự & Podcast',
    badgeLabel: 'Podcast',
    actionText: 'Nghe podcast',
    provider: 'spotify',
    contentType: 'episode',
    url: 'https://open.spotify.com/episode/5QM9VBcHvlKBMESocldN83',
    sourceUrl: 'https://open.spotify.com/episode/5QM9VBcHvlKBMESocldN83',
    embedUrl: 'https://open.spotify.com/embed/episode/5QM9VBcHvlKBMESocldN83?utm_source=generator',
    embedId: '5QM9VBcHvlKBMESocldN83',
    topic: 'Định vị bản thân & Ý nghĩa cuộc sống',
    valueId: 'trach-nhiem',
    valueName: 'Trách nhiệm',
    relatedValues: ['Tự do', 'Khiêm tốn', 'Hạnh phúc'],
    valueTags: ['Trách nhiệm', 'Tự do', 'Bản lĩnh'],
    author: 'Ruby Nguyen (Success Coach)',
    sourceName: 'Spotify',
    sourceTitle: 'Chọn ở lại vì ỔN ĐỊNH hay quyết định bước đi vì ĐAM MÊ?',
    duration: '28 phút',
    date: 'Phát hành định kỳ',
    photoUrl: APP_PHOTOS.human.journalWriting,
    imageUrl: APP_PHOTOS.human.journalWriting,
    thumbnail: APP_PHOTOS.human.journalWriting,
    verificationStatus: 'verified',
    sourceVerified: true,
    description: 'Những đối thoại khai vấn sâu sắc về việc vượt qua áp lực so sánh đồng trang lứa, dũng cảm theo đuổi ước mơ chân chính.',
    content: {
      summary: 'Chuyên gia khai vấn Ruby Nguyen chia sẻ cách sống tự chủ, có trách nhiệm với ước mơ của mình mà không bị chi phối bởi áp lực đám đông.',
      editorialPoints: ['Trách nhiệm và Tự do luôn song hành.'],
      valueAnalysis: 'Bạn chỉ thực sự tự do khi sẵn sàng nhận lãnh trách nhiệm trọn vẹn cho mọi quyết định của mình.',
      reflectionQuestions: ['Mục tiêu hiện tại xuất phát từ mong muốn của bạn hay của người khác?'],
      practicalExercise: 'Viết trang nhật ký mô tả phiên bản trưởng thành lý tưởng sau 5 năm.'
    }
  },

  // 26. Sách nói Phép Màu – Spotify
  {
    id: 'med-podcast-sach-noi-phep-mau',
    title: 'Sách nói Phép Màu (The Magic): 28 Ngày thực hành lòng biết ơn',
    type: 'podcast',
    category: 'podcast-thoughts',
    categoryLabel: 'Tâm sự & Podcast',
    badgeLabel: 'Podcast',
    actionText: 'Nghe podcast',
    provider: 'spotify',
    contentType: 'episode',
    url: 'https://open.spotify.com/episode/1XVkt0PANl8NFi32OoH0IC',
    sourceUrl: 'https://open.spotify.com/episode/1XVkt0PANl8NFi32OoH0IC',
    embedUrl: 'https://open.spotify.com/embed/episode/1XVkt0PANl8NFi32OoH0IC?utm_source=generator',
    embedId: '1XVkt0PANl8NFi32OoH0IC',
    topic: 'Tâm lý học tích cực & Biết ơn',
    valueId: 'hanh-phuc',
    valueName: 'Hạnh phúc',
    relatedValues: ['Giản dị', 'Khiêm tốn', 'Hòa bình'],
    valueTags: ['Biết ơn', 'Hạnh phúc', 'Giản dị'],
    author: 'Dựa trên tác phẩm của Rhonda Byrne',
    sourceName: 'Spotify',
    sourceTitle: 'Ngày 0: Chào mừng - The Magic Phép Màu',
    duration: '18 phút',
    date: 'Series 28 ngày',
    photoUrl: APP_PHOTOS.editorial.readingReflection,
    imageUrl: APP_PHOTOS.editorial.readingReflection,
    thumbnail: APP_PHOTOS.editorial.readingReflection,
    verificationStatus: 'verified',
    sourceVerified: true,
    description: 'Khám phá hành trình 28 ngày biến đổi tâm thức thông qua thực hành lòng biết ơn từ những điều nhỏ bé diễn ra xung quanh mỗi ngày.',
    content: {
      summary: 'Series hướng dẫn cách biến lòng biết ơn thành thói quen tự nhiên, giúp giảm căng thẳng học đường và mở ra niềm vui sống.',
      editorialPoints: ['Biết ơn là chiếc chìa khóa của sự giàu có nội tâm.'],
      valueAnalysis: 'Hạnh phúc nở hoa khi con người biết dừng lại và trân quý thực tại.',
      reflectionQuestions: ['Điều gì bạn từng coi là hiển nhiên nhưng lại là may mắn lớn?'],
      practicalExercise: 'Cầm một vật nhỏ trên tay trước khi ngủ và nhớ lại điều tốt đẹp nhất trong ngày.'
    }
  },

  // =========================================================================
  // IV. 12 NỘI DUNG MỚI (HTV RADIO, VOV MEDIA, VTV BÁO ĐIỆN TỬ)
  // =========================================================================

  // 27. Trạm Radio – HTV Radio Cảm xúc
  {
    id: 'med-htv-radio-cam-xuc',
    title: 'Trạm Radio – HTV Radio Cảm xúc',
    type: 'podcast',
    category: 'podcast-thoughts',
    categoryLabel: 'Tâm sự & Podcast',
    badgeLabel: 'Podcast',
    actionText: 'Nghe tại nguồn (HTV Radio)',
    provider: 'htv',
    contentType: 'show',
    url: 'https://htv.vn/radio-cam-xuc/podcast.htm',
    sourceUrl: 'https://htv.vn/radio-cam-xuc/podcast.htm',
    topic: 'Gia đình, ký ức, tình thân, sự biết ơn',
    valueId: 'yeu-thuong',
    valueName: 'Yêu thương',
    relatedValues: ['Biết ơn', 'Trân trọng', 'Tình thân', 'Gia đình'],
    valueTags: ['Yêu thương', 'Biết ơn', 'Trân trọng'],
    author: 'Đài Truyền hình TP.HCM (HTV)',
    sourceName: 'HTV Radio Cảm xúc',
    sourceTitle: 'Kênh Podcast Trạm Radio HTV',
    duration: 'Tuyển tập 3 kỳ phát thanh HTV',
    date: 'HTV Online',
    photoUrl: APP_PHOTOS.media.htvRadioCamXuc,
    imageUrl: APP_PHOTOS.media.htvRadioCamXuc,
    thumbnail: APP_PHOTOS.media.htvRadioCamXuc,
    verificationStatus: 'verified',
    sourceVerified: true,
    collectionNote: 'Chuyên mục Podcast & Radio trực tuyến của Đài Truyền hình TP.HCM (HTV). Bạn có thể nghe trực tiếp các tập bên dưới hoặc truy cập trang chủ của kênh.',
    description: 'Không gian lắng đọng của HTV Radio kể về tình thân gia đình, những ký ức tuổi thơ êm đềm và lòng biết ơn sâu sắc đối với cha mẹ, người thân.',
    episodes: [
      {
        id: 'htv-tram-ep-1',
        title: 'Trạm Radio: Mùa Vu Lan đêm nghe lòng gọi Mẹ',
        duration: '24 phút',
        description: 'Những sẻ chia rưng rưng về mẹ, về những điều con trẻ chưa kịp thổ lộ và lòng biết ơn đấng sinh thành.',
        audioUrl: 'https://videohtv.mediacdn.vn/155334901125373952/2026/8/26/mua-vu-lan-dem-nghe-long-goi-me-1787738372594771625385.mp3',
        sourceUrl: 'https://htv.vn/tram-radio-mua-vu-lan-dem-nghe-long-goi-me-222260826164348731.htm',
        playbackType: 'audio',
        statusBadge: 'Phát audio trực tiếp'
      },
      {
        id: 'htv-tram-ep-2',
        title: 'Trạm Radio: Có khi nào ta sợ hãi khi bơi ra biển lớn?',
        duration: '25 phút',
        description: 'Khoảnh khắc rời xa vòng tay cha mẹ để bước ra biển lớn và tôi luyện lòng can đảm vượt qua áp lực.',
        audioUrl: 'https://videohtv.mediacdn.vn/155334901125373952/2026/9/9/co-khi-nao-chung-ta-so-hai-khi-boi-ra-bien-lon--17889398697751365722710.mp3',
        sourceUrl: 'https://htv.vn/tram-radio-co-khi-nao-ta-so-hai-khi-boi-ra-bien-lon-222260909144845646.htm',
        playbackType: 'audio',
        statusBadge: 'Phát audio trực tiếp'
      },
      {
        id: 'htv-tram-ep-3',
        title: 'Trạm Radio: Lắng nghe tâm sự Những lá thư xanh',
        duration: '22 phút',
        description: 'Những bức thư tay tâm tình mở ra sự đồng cảm và gắn kết chân thành giữa người với người.',
        sourceUrl: 'https://htv.vn/radio-cam-xuc/podcast.htm',
        playbackType: 'external',
        statusBadge: 'Phát hành trên HTV'
      }
    ],
    content: {
      summary: 'Trạm Radio mang đến những thanh âm mộc mạc, bình dị về mái ấm gia đình, nơi mỗi người tìm lại sự cân bằng sau những xô bồ của cuộc sống. Từng mẩu chuyện là lời nhắc nhở nhẹ nhàng về sự gắn kết giữa các thế hệ và sự trân trọng những phút giây sum họp bên người thân yêu.',
      editorialPoints: [
        'Gia đình luôn là bến đỗ bình yên nhất của mỗi người.',
        'Lòng biết ơn nuôi dưỡng tâm hồn và mở ra sự thấu cảm trong các mối quan hệ.'
      ],
      valueAnalysis: 'Tình thương yêu và lòng biết ơn là cội nguồn của mọi giá trị sống cao đẹp, giúp con người vững vàng trước mọi sóng gió cuộc đời.',
      reflectionQuestions: [
        'Kỷ niệm ấm áp nhất của bạn bên gia đình trong năm qua là gì?',
        'Bạn thường thể hiện lòng biết ơn với cha mẹ bằng hành động cụ thể nào?'
      ],
      practicalExercise: 'Nói lời cảm ơn hoặc nhắn một tin nhắn quan tâm chân thành đến cha hoặc mẹ trong ngày hôm nay.'
    }
  },

  // 28. Trạm Radio – Mùa Vu Lan đêm nghe lòng gọi Mẹ
  {
    id: 'med-htv-mua-vu-lan',
    title: 'Trạm Radio – Mùa Vu Lan đêm nghe lòng gọi Mẹ',
    type: 'podcast',
    category: 'podcast-thoughts',
    categoryLabel: 'Tâm sự & Podcast',
    badgeLabel: 'Podcast',
    actionText: 'Nghe podcast',
    provider: 'htv',
    contentType: 'episode',
    url: 'https://htv.vn/tram-radio-mua-vu-lan-dem-nghe-long-goi-me-222260826164348731.htm',
    sourceUrl: 'https://htv.vn/tram-radio-mua-vu-lan-dem-nghe-long-goi-me-222260826164348731.htm',
    audioUrl: 'https://videohtv.mediacdn.vn/155334901125373952/2026/8/26/mua-vu-lan-dem-nghe-long-goi-me-1787738372594771625385.mp3',
    topic: 'Tình cảm gia đình, lòng hiếu thảo, những điều muốn nói với cha mẹ',
    valueId: 'yeu-thuong',
    valueName: 'Yêu thương',
    relatedValues: ['Biết ơn', 'Quan tâm', 'Hiếu thảo', 'Gia đình'],
    valueTags: ['Yêu thương', 'Biết ơn', 'Quan tâm'],
    author: 'Thủy Lam · HTV Radio Cảm xúc',
    sourceName: 'HTV Radio Cảm xúc',
    sourceTitle: 'Trạm Radio: Mùa Vu Lan đêm nghe lòng gọi Mẹ',
    duration: '24 phút',
    date: 'Tháng 8/2026',
    photoUrl: APP_PHOTOS.media.htvMuaVuLan,
    imageUrl: APP_PHOTOS.media.htvMuaVuLan,
    thumbnail: APP_PHOTOS.media.htvMuaVuLan,
    verificationStatus: 'verified',
    sourceVerified: true,
    description: 'Tập phát thanh xúc động về lòng hiếu thảo, sự tảo tần của người mẹ và những tâm sự chưa từng bộc bạch của những người con xa quê.',
    content: {
      summary: 'Tập podcast đưa người nghe trở về với những bữa cơm mẹ nấu, những âu lo thầm lặng của bậc sinh thành và lời nhắc nhở sâu sắc về sự hiện diện quý giá của cha mẹ bên đời.',
      editorialPoints: [
        'Mẹ là dòng suối mát lành vô điều kiện chảy suốt cuộc đời con.',
        'Đừng để sự bận rộn lấy đi cơ hội lắng nghe và chăm sóc cha mẹ khi còn có thể.'
      ],
      valueAnalysis: 'Hiếu thảo và biết ơn cha mẹ là nền tảng cốt lõi của đạo làm người, bắt đầu từ sự tôn trọng, ân cần và những lời hỏi han mộc mạc mỗi ngày.',
      reflectionQuestions: [
        'Có điều gì bạn muốn nói với cha mẹ nhưng còn ngập ngừng chưa cất lời?',
        'Làm thế nào để người trẻ duy trì sự thấu hiểu với cha mẹ dù có khoảng cách thế hệ?'
      ],
      practicalExercise: 'Dành 15 phút trò chuyện trọn vẹn, không nhìn vào màn hình điện thoại với người thân trong gia đình.'
    }
  },

  // 29. Trạm Radio – Có khi nào ta sợ hãi khi bơi ra biển lớn?
  {
    id: 'med-htv-boi-ra-bien-lon',
    title: 'Trạm Radio – Có khi nào ta sợ hãi khi bơi ra biển lớn?',
    type: 'podcast',
    category: 'podcast-thoughts',
    categoryLabel: 'Tâm sự & Podcast',
    badgeLabel: 'Podcast',
    actionText: 'Nghe podcast',
    provider: 'htv',
    contentType: 'episode',
    url: 'https://htv.vn/tram-radio-co-khi-nao-ta-so-hai-khi-boi-ra-bien-lon-222260909144845646.htm',
    sourceUrl: 'https://htv.vn/tram-radio-co-khi-nao-ta-so-hai-khi-boi-ra-bien-lon-222260909144845646.htm',
    audioUrl: 'https://videohtv.mediacdn.vn/155334901125373952/2026/9/9/co-khi-nao-chung-ta-so-hai-khi-boi-ra-bien-lon--17889398697751365722710.mp3',
    topic: 'Đối diện với điều mới, sự trưởng thành và những nỗi lo trong cuộc sống',
    valueId: 'trach-nhiem',
    valueName: 'Trách nhiệm',
    relatedValues: ['Dũng cảm', 'Kiên trì', 'Tự nhận thức', 'Bản lĩnh'],
    valueTags: ['Dũng cảm', 'Kiên trì', 'Tự nhận thức'],
    author: 'HTV Radio Cảm xúc',
    sourceName: 'HTV Radio Cảm xúc',
    sourceTitle: 'Trạm Radio: Có khi nào ta sợ hãi khi bơi ra biển lớn?',
    duration: '25 phút',
    date: 'Tháng 9/2026',
    photoUrl: APP_PHOTOS.media.htvBienLon,
    imageUrl: APP_PHOTOS.media.htvBienLon,
    thumbnail: APP_PHOTOS.media.htvBienLon,
    verificationStatus: 'verified',
    sourceVerified: true,
    description: 'Tâm sự chân thành về khoảnh khắc bước ra khỏi vùng an toàn, đối diện với những áp lực của tuổi mới lớn và hành trình nuôi dưỡng lòng dũng cảm.',
    content: {
      summary: 'Hành trình trưởng thành luôn đi kèm những bỡ ngỡ và hoang mang. Tập podcast chia sẻ cách chấp nhận nỗi sợ như một phần tự nhiên của việc mở rộng chân trời nhận thức, từ đó rèn luyện bản lĩnh dám chịu trách nhiệm với lựa chọn của bản thân.',
      editorialPoints: [
        'Biển lớn có sóng to, nhưng cũng là nơi rèn luyện sức bền của người thủy thủ.',
        'Dũng cảm là nhìn thẳng vào nỗi sợ và quyết định bước tiếp.'
      ],
      valueAnalysis: 'Lòng dũng cảm và tinh thần kiên trì giúp bạn vượt qua những rào cản tâm lý ban đầu để khám phá tiềm năng thực sự bên trong mình.',
      reflectionQuestions: [
        'Thử thách nào gần đây khiến bạn cảm thấy lo âu nhất trước khi bắt đầu?',
        'Bạn làm gì để giữ bình tĩnh và tự tin khi gặp môi trường học tập hoặc giao tiếp mới?'
      ],
      practicalExercise: 'Chủ động làm một việc bạn từng e ngại (như giơ tay phát biểu ý kiến hoặc bắt chuyện với một người bạn mới).'
    }
  },

  // 30. Trạm sạc cảm xúc – VOV2
  {
    id: 'med-vov-tram-sac-cam-xuc',
    title: 'Trạm sạc cảm xúc – VOV2',
    type: 'podcast',
    category: 'podcast-thoughts',
    categoryLabel: 'Tâm sự & Podcast',
    badgeLabel: 'Podcast',
    actionText: 'Nghe tại nguồn (VOV2)',
    provider: 'vov',
    contentType: 'show',
    url: 'https://vov2.vov.vn/podcast/tram-sac-cam-xuc',
    sourceUrl: 'https://vov2.vov.vn/podcast/tram-sac-cam-xuc',
    topic: 'Trải nghiệm cá nhân, cảm xúc và cách thấu hiểu bản thân, người khác',
    valueId: 'khoan-dung',
    valueName: 'Khoan dung',
    relatedValues: ['Đồng cảm', 'Lắng nghe', 'Thấu hiểu', 'Hòa bình'],
    valueTags: ['Đồng cảm', 'Lắng nghe', 'Thấu hiểu'],
    author: 'Ban Văn hóa - Xã hội (VOV2)',
    sourceName: 'VOV2',
    sourceTitle: 'Podcast Trạm sạc cảm xúc VOV2',
    duration: 'Tuyển tập 3 kỳ VOV2',
    date: 'VOV2 Online',
    photoUrl: APP_PHOTOS.media.vovTramSacCamXuc,
    imageUrl: APP_PHOTOS.media.vovTramSacCamXuc,
    thumbnail: APP_PHOTOS.media.vovTramSacCamXuc,
    verificationStatus: 'verified',
    sourceVerified: true,
    collectionNote: 'Chuyên mục Podcast thấu hiểu cảm xúc chính thức trên Báo điện tử VOV2. Mời bạn nghe các tập chọn lọc bên dưới hoặc ghé thăm kênh phát thanh VOV2.',
    description: 'Chuyên mục podcast của VOV2 như một điểm dừng chân êm dịu, giúp người nghe tái tạo năng lượng tinh thần, thấu hiểu cảm xúc cá nhân và bao dung với người khác.',
    episodes: [
      {
        id: 'vov-ep-tram-sac-1',
        title: 'Trạm sạc cảm xúc: Nạp năng lượng tích cực sau những ngày bão giông',
        duration: '19 phút',
        description: 'Điểm tựa bình yên giúp tái tạo năng lượng tinh thần, chuyển hóa cảm xúc tiêu cực thành sự tĩnh tại.',
        audioUrl: 'https://media.vov.vn/sites/default/files/2024-07/thien%20an_1.mp3',
        sourceUrl: 'https://vov2.vov.vn/podcast/tram-sac-cam-xuc',
        playbackType: 'audio',
        statusBadge: 'Phát audio trực tiếp'
      },
      {
        id: 'vov-ep-tram-sac-2',
        title: 'Trạm sạc cảm xúc: Thấu hiểu và bao dung với chính mình',
        duration: '20 phút',
        description: 'Học cách tha thứ cho những sai sót của bản thân để vững vàng và bao dung hơn với mọi người xung quanh.',
        sourceUrl: 'https://vov2.vov.vn/podcast/tram-sac-cam-xuc',
        playbackType: 'external',
        statusBadge: 'Phát hành trên VOV2'
      },
      {
        id: 'vov-ep-tram-sac-3',
        title: 'Trạm sạc cảm xúc: Lắng nghe không phán xét trong học đường và gia đình',
        duration: '22 phút',
        description: 'Tạo khoảng không an toàn để bạn bè và người thân cởi mở giãi bày nỗi niềm mà không lo sợ bị chê trách.',
        sourceUrl: 'https://vov2.vov.vn/podcast/tram-sac-cam-xuc',
        playbackType: 'external',
        statusBadge: 'Phát hành trên VOV2'
      }
    ],
    content: {
      summary: 'VOV2 xây dựng Trạm sạc cảm xúc như nơi giãi bày của nhiều thế hệ: cách đón nhận những ngày tồi tệ, cách hóa giải những bất đồng trong học đường và gia đình bằng sự đồng cảm và lắng nghe.',
      editorialPoints: [
        'Cảm xúc không có đúng hay sai, quan trọng là cách ta đón nhận và chuyển hóa chúng.',
        'Lắng nghe không phán xét là món quà quý nhất bạn có thể trao cho một người đang gặp khó khăn.'
      ],
      valueAnalysis: 'Khoan dung bắt đầu từ việc tha thứ và thấu hiểu chính bản thân mình, để từ đó mở rộng lòng trắc ẩn tới những người xung quanh.',
      reflectionQuestions: [
        'Khi có cảm xúc tiêu cực, bạn chọn kìm nén hay tìm cách lành mạnh để giải tỏa?',
        'Lần gần nhất bạn thực sự lắng nghe tâm sự của người khác mà không ngắt lời là khi nào?'
      ],
      practicalExercise: 'Thực hành hít thở sâu 3 phút khi thấy bực bội, tự hỏi: "Điều gì đang thực sự làm mình khó chịu?".'
    }
  },

  // 31. Hạt giống tâm hồn
  {
    id: 'med-vov-hat-giong-tam-hon',
    title: 'Hạt giống tâm hồn',
    type: 'podcast',
    category: 'inspirational-story',
    categoryLabel: 'Câu chuyện truyền cảm hứng',
    badgeLabel: 'Podcast',
    actionText: 'Nghe podcast',
    provider: 'vov',
    contentType: 'show',
    url: 'https://vovmedia.vn/podcasts/hat-giong-tam-hon',
    sourceUrl: 'https://vovmedia.vn/podcasts/hat-giong-tam-hon',
    audioUrl: 'https://media.vov.vn/sites/default/files/2024-07/thien%20an_1.mp3',
    topic: 'Những câu chuyện và suy ngẫm về lòng tốt, nghị lực và cách sống',
    valueId: 'yeu-thuong',
    valueName: 'Yêu thương',
    relatedValues: ['Nhân ái', 'Kiên trì', 'Sống tích cực', 'Lạc quan'],
    valueTags: ['Nhân ái', 'Kiên trì', 'Sống tích cực'],
    author: 'Báo Điện tử VOV.VN · VOV Media',
    sourceName: 'VOV Media',
    sourceTitle: 'Kênh Podcast Hạt giống tâm hồn',
    duration: 'Tuyển tập 3 kỳ VOV Media',
    date: 'VOV Media',
    photoUrl: APP_PHOTOS.media.vovHatGiongTamHon,
    imageUrl: APP_PHOTOS.media.vovHatGiongTamHon,
    thumbnail: APP_PHOTOS.media.vovHatGiongTamHon,
    verificationStatus: 'verified',
    sourceVerified: true,
    description: 'Tuyển tập các mẩu chuyện ngắn giàu tính nhân văn về lòng trắc ẩn, bài học vươn lên trước nghịch cảnh và cách đối nhân xử thế từ tốn, ấm áp.',
    episodes: [
      {
        id: 'vov-ep-hat-giong-1',
        title: 'Hạt giống tâm hồn: Thiện An – Hạt mầm tử tế giữa đời thường',
        duration: '19 phút',
        description: 'Câu chuyện lay động về tinh thần tương thân tương ái và những hạt mầm thiện lương được gieo rắc mỗi ngày.',
        audioUrl: 'https://media.vov.vn/sites/default/files/2024-07/thien%20an_1.mp3',
        sourceUrl: 'https://vovmedia.vn/podcasts/hat-giong-tam-hon',
        playbackType: 'audio',
        statusBadge: 'Phát audio trực tiếp'
      },
      {
        id: 'vov-ep-hat-giong-2',
        title: 'Hạt giống tâm hồn: Bàn tay tặng hoa hồng luôn phảng phất hương thơm',
        duration: '16 phút',
        description: 'Niềm vui của sự cho đi vô điều kiện và cách một hành động nhân ái nhỏ thắp sáng niềm tin cuộc đời.',
        sourceUrl: 'https://vovmedia.vn/podcasts/hat-giong-tam-hon',
        playbackType: 'external',
        statusBadge: 'Phát hành trên VOV Media'
      },
      {
        id: 'vov-ep-hat-giong-3',
        title: 'Hạt giống tâm hồn: Ý chí kiên định vượt lên nghịch cảnh',
        duration: '18 phút',
        description: 'Tấm gương nghị lực của những số phận kém may mắn nhưng luôn giữ vững niềm tin và phẩm giá con người.',
        sourceUrl: 'https://vovmedia.vn/podcasts/hat-giong-tam-hon',
        playbackType: 'external',
        statusBadge: 'Phát hành trên VOV Media'
      }
    ],
    content: {
      summary: 'Mỗi tập podcast là một hạt giống thiện lành gieo vào tâm thức: câu chuyện về sự cứu hộ lẫn nhau trong bão tố, sự san sẻ ổ bánh mì khi nghèo khó hay lời động viên kịp thời cứu vớt một tâm hồn tuyệt vọng.',
      editorialPoints: [
        'Lòng tốt là thứ ngôn ngữ mà người điếc có thể nghe và người mù có thể thấy.',
        'Mỗi hạt mầm tử tế gieo đi hôm nay sẽ kết thành một cánh rừng hy vọng ngày mai.'
      ],
      valueAnalysis: 'Lòng nhân ái và tính kiên trì là những phẩm chất định hình nhân cách và tạo nên giá trị sống bền vững qua thời gian.',
      reflectionQuestions: [
        'Một hành động tử tế nhỏ nào của người khác từng làm bạn nhớ mãi?',
        'Bạn có thể làm gì để gieo một "hạt mầm tích cực" trong lớp học hoặc khu dân cư của mình?'
      ],
      practicalExercise: 'Thực hiện một việc tốt thầm lặng không cần ai khen ngợi trong ngày mai.'
    }
  },

  // 32. Nơi lưu giữ hồn Việt
  {
    id: 'med-vov-noi-luu-giu-hon-viet',
    title: 'Nơi lưu giữ hồn Việt',
    type: 'podcast',
    category: 'role-models',
    categoryLabel: 'Tấm gương sống đẹp',
    badgeLabel: 'Podcast',
    actionText: 'Khám phá nguồn (VOV Media)',
    provider: 'vov',
    contentType: 'show',
    url: 'https://vovmedia.vn/podcasts/noi-luu-giu-hon-viet',
    sourceUrl: 'https://vovmedia.vn/podcasts/noi-luu-giu-hon-viet',
    audioUrl: 'https://vov3.vov.vn/sites/default/files/2026-08/podcast6%20%2830%2734%29%20Yeu%20cau%20dan%20ca.mp3',
    topic: 'Văn hóa, quê hương, ký ức và những giá trị được truyền qua các thế hệ',
    valueId: 'ton-trong',
    valueName: 'Tôn trọng',
    relatedValues: ['Trân trọng', 'Trách nhiệm', 'Gìn giữ giá trị', 'Cội nguồn'],
    valueTags: ['Trân trọng', 'Trách nhiệm', 'Gìn giữ giá trị'],
    author: 'Ban Văn học - Nghệ thuật - Âm nhạc (VOV3)',
    sourceName: 'VOV Media',
    sourceTitle: 'Kênh Podcast Nơi lưu giữ hồn Việt',
    duration: 'Tuyển tập 3 kỳ phát thanh VOV3',
    date: 'VOV3 Online',
    photoUrl: APP_PHOTOS.media.vovNoiLuuGiuHonViet,
    imageUrl: APP_PHOTOS.media.vovNoiLuuGiuHonViet,
    thumbnail: APP_PHOTOS.media.vovNoiLuuGiuHonViet,
    verificationStatus: 'verified',
    sourceVerified: true,
    description: 'Podcast âm nhạc và văn hóa truyền thống của VOV3, tôn vinh các làn điệu dân ca quê hương, phong tục tập quán tốt đẹp và cội nguồn dân tộc.',
    episodes: [
      {
        id: 'vov-ep-hon-viet-1',
        title: 'Nơi lưu giữ hồn Việt: Yêu cầu Dân ca – Giai điệu nguồn cội quê hương',
        duration: '30 phút',
        description: 'Chương trình phát thanh nghệ thuật VOV3 đưa người nghe trở về với những điệu hò, câu ru quê hương mộc mạc.',
        audioUrl: 'https://vov3.vov.vn/sites/default/files/2026-08/podcast6%20%2830%2734%29%20Yeu%20cau%20dan%20ca.mp3',
        sourceUrl: 'https://vovmedia.vn/podcasts/noi-luu-giu-hon-viet',
        playbackType: 'audio',
        statusBadge: 'Phát audio trực tiếp'
      },
      {
        id: 'vov-ep-hon-viet-2',
        title: 'Nơi lưu giữ hồn Việt: Tiếng đàn bầu và khúc ca dao mẹ ru',
        duration: '28 phút',
        description: 'Tôn vinh nhạc cụ dân tộc truyền thống và những giá trị văn hóa tinh thần ngàn đời của người Việt.',
        sourceUrl: 'https://vovmedia.vn/podcasts/noi-luu-giu-hon-viet',
        playbackType: 'external',
        statusBadge: 'Phát hành trên VOV Media'
      },
      {
        id: 'vov-ep-hon-viet-3',
        title: 'Nơi lưu giữ hồn Việt: Gìn giữ bản sắc truyền thống thời hội nhập',
        duration: '25 phút',
        description: 'Trách nhiệm của thế hệ trẻ trong việc kế thừa, bảo tồn và lan tỏa di sản văn hóa dân tộc ra thế giới.',
        sourceUrl: 'https://vovmedia.vn/podcasts/noi-luu-giu-hon-viet',
        playbackType: 'external',
        statusBadge: 'Phát hành trên VOV Media'
      }
    ],
    content: {
      summary: 'Chương trình dẫn dắt người trẻ tìm về vẻ đẹp của tiếng đàn bầu, lời ru của bà, các làn điệu chèo, quan họ, ca trù và những giá trị văn hóa tinh hoa cần được thế hệ trẻ tiếp nối.',
      editorialPoints: [
        'Văn hóa là căn cước tâm hồn của mỗi dân tộc.',
        'Hiểu và trân trọng cội nguồn giúp chúng ta tự tin bước ra thế giới mà không hòa tan.'
      ],
      valueAnalysis: 'Tôn trọng truyền thống và ý thức trách nhiệm giữ gìn bản sắc là phẩm chất quan trọng của người công dân toàn cầu thời hiện đại.',
      reflectionQuestions: [
        'Nét văn hóa truyền thống nào của quê hương bạn khiến bạn cảm thấy tự hào nhất?',
        'Thế hệ trẻ có thể làm gì để bảo tồn và lan tỏa các giá trị văn hóa dân tộc trong thời đại số?'
      ],
      practicalExercise: 'Tìm hiểu ý nghĩa của một làn điệu dân ca hoặc một phong tục truyền thống trong gia đình mình.'
    }
  },

  // 33. Ơi nghe nè – Sống ảo nghìn like, chỉnh ảnh có gì sai?
  {
    id: 'med-vtv-oi-nghe-ne-song-ao',
    title: 'Ơi nghe nè – Sống ảo nghìn like, chỉnh ảnh có gì sai?',
    type: 'podcast',
    category: 'podcast-thoughts',
    categoryLabel: 'Tâm sự & Podcast',
    badgeLabel: 'Podcast',
    actionText: 'Nghe podcast',
    provider: 'vtv',
    contentType: 'episode',
    url: 'https://vtv.vn/so-36-podcast-oi-nghe-ne-song-ao-nghin-like-chinh-anh-co-gi-sai-100250620201509324.htm',
    sourceUrl: 'https://vtv.vn/so-36-podcast-oi-nghe-ne-song-ao-nghin-like-chinh-anh-co-gi-sai-100250620201509324.htm',
    audioUrl: 'https://cdn-images.vtv.vn/66349b6076cb4dee98746cf1/2025/06/20/so-36-podcast--oi-nghe-ne---song-ao-nghin-like--chinh-anh-co-gi-sai----vtv-vn-34815415547688454850875.mp3',
    topic: 'Mạng xã hội, sự công nhận, tính chân thật và cách nhìn nhận bản thân',
    valueId: 'trung-thuc',
    valueName: 'Trung thực',
    relatedValues: ['Chân thật', 'Tự trọng', 'Tôn trọng người khác', 'Bản lĩnh'],
    valueTags: ['Chân thật', 'Tự trọng', 'Tôn trọng người khác'],
    author: 'Ban Sản xuất các chương trình Trẻ (VTV)',
    sourceName: 'VTV Podcast',
    sourceTitle: 'Số 36 Podcast "Ơi nghe nè": Sống ảo nghìn like, chỉnh ảnh có gì sai?',
    duration: '27 phút',
    date: 'Tháng 6/2025',
    photoUrl: APP_PHOTOS.media.vtvOiNgheNe,
    imageUrl: APP_PHOTOS.media.vtvOiNgheNe,
    thumbnail: APP_PHOTOS.media.vtvOiNgheNe,
    verificationStatus: 'verified',
    sourceVerified: true,
    description: 'Podcast đối thoại cởi mở về tâm lý cần sự công nhận trên mạng xã hội, ranh giới giữa việc làm đẹp ảnh và nỗi sợ đối diện với con người thật ngoài đời.',
    content: {
      summary: 'Tập thảo luận đa chiều không áp đặt định kiến: việc muốn có tấm hình đẹp là nhu cầu tự nhiên, nhưng khi giá trị bản thân bị gắn chặt vào số lượt like và bình luận, người trẻ dễ rơi vào bẫy so sánh và đánh mất sự chân thật.',
      editorialPoints: [
        'Lượt thích trên mạng là con số ảo, nhưng sự tự tin bên trong là có thật.',
        'Dám sống thật với cả những khuyết điểm là đỉnh cao của lòng tự trọng.'
      ],
      valueAnalysis: 'Giá trị Trung thực và Tự trọng nhắc nhở chúng ta yêu quý con người thực của mình, xây dựng năng lực thật thay vì theo đuổi sự hoàn hảo bề nổi.',
      reflectionQuestions: [
        'Bạn có cảm thấy bồn chồn nếu bài đăng của mình ít lượt tương tác hơn mong đợi không?',
        'Làm sao để dùng mạng xã hội một cách thông minh mà không bị chi phối bởi những lời tán dương ảo?'
      ],
      practicalExercise: 'Thử tắt thông báo mạng xã hội trong 2 giờ liên tục để tập trung vào một sở thích ngoài đời thực.'
    }
  },

  // 34. Kể chuyện và hát ru
  {
    id: 'med-vov-ke-chuyen-hat-ru',
    title: 'Kể chuyện và hát ru',
    type: 'story',
    category: 'inspirational-story',
    categoryLabel: 'Câu chuyện truyền cảm hứng',
    badgeLabel: 'Truyện kể',
    actionText: 'Khám phá nguồn (VOV Media)',
    provider: 'vov',
    contentType: 'show',
    url: 'https://vovmedia.vn/podcasts/ke-chuyen-va-hat-ru',
    sourceUrl: 'https://vovmedia.vn/podcasts/ke-chuyen-va-hat-ru',
    audioUrl: 'https://vov3.vov.vn/sites/default/files/2026-10/NGUU%20LANG%20CHUC%20NU%20podcast.mp3',
    topic: 'Truyện kể, văn hóa và những bài học về tình cảm, lời hứa, cách ứng xử',
    valueId: 'yeu-thuong',
    valueName: 'Yêu thương',
    relatedValues: ['Trung thực', 'Trách nhiệm', 'Lời hứa', 'Ứng xử nhân hậu'],
    valueTags: ['Yêu thương', 'Trung thực', 'Trách nhiệm'],
    author: 'Ban Âm nhạc & Phát thanh Văn hóa (VOV)',
    sourceName: 'VOV Media',
    sourceTitle: 'Kênh Podcast Kể chuyện và hát ru',
    duration: 'Tuyển tập 3 câu chuyện cổ tích dân gian',
    date: 'VOV Media',
    photoUrl: APP_PHOTOS.media.vovKeChuyenHatRu,
    imageUrl: APP_PHOTOS.media.vovKeChuyenHatRu,
    thumbnail: APP_PHOTOS.media.vovKeChuyenHatRu,
    verificationStatus: 'verified',
    sourceVerified: true,
    description: 'Chương trình phát thanh kinh điển truyền cảm xúc qua những câu chuyện cổ tích, truyền thuyết dân gian và bài học đạo đức giản dị, sâu sắc.',
    episodes: [
      {
        id: 'vov-ep-hat-ru-1',
        title: 'Kể chuyện và hát ru: Ngưu Lang Chức Nữ – Bài học về lòng thủy chung',
        duration: '22 phút',
        description: 'Chuyện xưa tích cũ dân gian về sự chung thủy, trân trọng lời hẹn ước và tình nghĩa keo sơn.',
        audioUrl: 'https://vov3.vov.vn/sites/default/files/2026-10/NGUU%20LANG%20CHUC%20NU%20podcast.mp3',
        sourceUrl: 'https://vovmedia.vn/podcasts/ke-chuyen-va-hat-ru',
        playbackType: 'audio',
        statusBadge: 'Phát audio trực tiếp'
      },
      {
        id: 'vov-ep-hat-ru-2',
        title: 'Kể chuyện và hát ru: Sự tích bông cúc trắng – Lòng hiếu thảo cảm động trời xanh',
        duration: '20 phút',
        description: 'Bài học cổ tích thiêng liêng về lòng hiếu kính cha mẹ và sự hy sinh cảm động của người con.',
        sourceUrl: 'https://vovmedia.vn/podcasts/ke-chuyen-va-hat-ru',
        playbackType: 'external',
        statusBadge: 'Phát hành trên VOV Media'
      },
      {
        id: 'vov-ep-hat-ru-3',
        title: 'Kể chuyện và hát ru: Cậu bé Tích Chu và bài học quan tâm bà',
        duration: '18 phút',
        description: 'Nhắc nhở con trẻ không mải chơi vô tâm, biết chăm sóc và quan tâm đến người thân trong gia đình.',
        sourceUrl: 'https://vovmedia.vn/podcasts/ke-chuyen-va-hat-ru',
        playbackType: 'external',
        statusBadge: 'Phát hành trên VOV Media'
      }
    ],
    content: {
      summary: 'Những câu chuyện cổ tích và lời ru mộc mạc nuôi dưỡng tâm hồn trẻ thơ về tình nghĩa anh em, lòng trung thực, việc giữ lời hứa và lòng trắc ẩn với những mảnh đời bất hạnh.',
      readingSections: [
        {
          heading: 'Lời ru nuôi dưỡng những phẩm hạnh đầu đời',
          paragraphs: [
            'Từ thuở nằm nôi, những câu chuyện cổ tích và làn điệu ru dân gian đã gieo vào tiềm thức bài học về sự hiếu thảo, lòng trung thực và tinh thần tương thân tương ái.'
          ]
        }
      ],
      editorialPoints: [
        'Truyện cổ tích không chỉ để dỗ giấc ngủ, mà là bài học đầu đời về thiện - ác, nhân - quả.',
        'Lời hứa một khi đã trao đi phải được nâng niu bằng lòng tự trọng.'
      ],
      valueAnalysis: 'Những bài học đạo lý dân gian từ thuở ấu thơ là kim chỉ nam hình thành nhân cách nhân hậu và có trách nhiệm với cộng đồng.',
      reflectionQuestions: [
        'Câu chuyện cổ tích hoặc lời kể nào của ông bà, cha mẹ từng để lại ấn tượng sâu đậm nhất trong bạn?',
        'Vì sao giữ lời hứa lại là thước đo quan trọng của lòng trung thực và sự tôn trọng?'
      ],
      practicalExercise: 'Thực hiện một lời hứa nhỏ bạn đã từng hứa với bạn bè hoặc người thân mà chưa kịp làm.'
    }
  },

  // 35. Việc tử tế – VTV
  {
    id: 'med-vtv-viec-tu-te-hub',
    title: 'Việc tử tế – VTV',
    type: 'article',
    category: 'role-models',
    categoryLabel: 'Tấm gương sống đẹp',
    badgeLabel: 'Bài đọc',
    actionText: 'Đọc bài gốc',
    provider: 'vtv',
    contentType: 'article',
    url: 'https://vtv.vn/viec-tu-te.htm',
    sourceUrl: 'https://vtv.vn/viec-tu-te.htm',
    topic: 'Người bình thường làm những điều có ích cho cộng đồng',
    valueId: 'hop-tac',
    valueName: 'Hợp tác',
    relatedValues: ['Tử tế', 'Sẻ chia', 'Trách nhiệm xã hội', 'Bác ái'],
    valueTags: ['Tử tế', 'Sẻ chia', 'Trách nhiệm xã hội'],
    author: 'VTV Digital · Trung tâm Sản xuất Nội dung số',
    sourceName: 'VTV Báo điện tử',
    sourceTitle: 'Chương trình Việc tử tế VTV',
    duration: 'Tuyển tập 3 phóng sự tiêu biểu',
    date: 'Chương trình định kỳ VTV1',
    photoUrl: APP_PHOTOS.media.vtvViecTuTeChung,
    imageUrl: APP_PHOTOS.media.vtvViecTuTeChung,
    thumbnail: APP_PHOTOS.media.vtvViecTuTeChung,
    verificationStatus: 'needs_check',
    sourceVerified: false,
    collectionNote: 'Lưu ý kiểm tra nguồn: Đường dẫn danh mục https://vtv.vn/viec-tu-te.htm hiện trả về mã 404 trên hệ thống VTV (do điều chỉnh cơ cấu chuyên mục). Bạn có thể tìm đọc trực tiếp các bài viết trên cổng tìm kiếm Báo điện tử VTV (vtv.vn) hoặc theo dõi qua ứng dụng VTVgo.',
    description: 'Chương trình truyền hình và chuyên mục nhân văn vinh danh hàng nghìn con người thầm lặng cống hiến, giúp đỡ cộng đồng và gieo mầm hy vọng.',
    episodes: [
      {
        id: 'vtv-hub-ep-1',
        title: 'Việc tử tế: Gieo vạt nắng xanh — Những nghĩa cử lặng thầm vì cộng đồng',
        duration: '15 phút',
        description: 'Tổng hợp những câu chuyện người tốt việc tốt truyền cảm hứng sống đẹp trên sóng VTV1.',
        sourceUrl: 'https://vtv.vn/viec-tu-te-thang-3-gieo-vat-nang-xanh-cau-chuyen-cua-nhung-nguoi-gieo-long-tot-va-niem-tin-1002603151418354.htm',
        playbackType: 'external',
        statusBadge: 'Phát sóng VTV1'
      },
      {
        id: 'vtv-hub-ep-2',
        title: 'Việc tử tế: Cõng chữ lên non cùng các em thơ vùng cao',
        duration: '12 phút',
        description: 'Hành trình bền bỉ của những thầy cô giáo trẻ đem con chữ vượt đèo dốc về bản làng xa xôi.',
        sourceUrl: 'https://vtv.vn/',
        playbackType: 'external',
        statusBadge: 'Chuyên đề VTV'
      },
      {
        id: 'vtv-hub-ep-3',
        title: 'Việc tử tế: Quán cơm 0 đồng sưởi ấm người lao động nghèo',
        duration: '10 phút',
        description: 'Nghĩa cử hào hiệp của những người dân bình dị cùng chung tay chia sẻ gánh nặng mưu sinh với đồng bào.',
        sourceUrl: 'https://vtv.vn/',
        playbackType: 'external',
        statusBadge: 'Chuyên đề VTV'
      }
    ],
    content: {
      summary: 'Hơn 10 năm qua, "Việc tử tế" của VTV đã trở thành biểu tượng của sự sẻ chia: từ người thầy giáo vùng cao không quản khó nhọc cõng chữ lên non, đến những quán cơm 0 đồng sưởi ấm người nghèo giữa đô thị. Họ không làm để nổi tiếng, mà vì trái tim mách bảo phải nâng đỡ đồng loại.',
      editorialPoints: [
        'Mỗi người bình thường đều có thể làm nên những điều phi thường bằng sự tử tế.',
        'Sự sẻ chia lan tỏa như đốm lửa ấm xua tan giá lạnh của hoàn cảnh ngặt nghèo.'
      ],
      valueAnalysis: 'Trách nhiệm xã hội và tinh thần tử tế không đòi hỏi những hành động vĩ mô, mà khởi phát từ sự nhạy cảm với nỗi đau của người khác và sự hợp tác chung tay.',
      reflectionQuestions: [
        'Theo bạn, một người bình thường có thể làm gì để đóng góp cho cộng đồng xung quanh mình?',
        'Làm việc tốt thầm lặng khác với việc làm tốt để được chú ý như thế nào?'
      ],
      practicalExercise: 'Nhặt rác trong khuôn viên lớp học hoặc giữ cửa cho người đi phía sau bạn.'
    }
  },

  // 36. Cặp lá yêu thương – “Cô bé hiểu chuyện”
  {
    id: 'med-vtv-cap-la-co-be-hieu-chuyen',
    title: 'Cặp lá yêu thương – “Cô bé hiểu chuyện”',
    type: 'story',
    category: 'inspirational-story',
    categoryLabel: 'Câu chuyện truyền cảm hứng',
    badgeLabel: 'Truyện kể',
    actionText: 'Đọc câu chuyện',
    provider: 'vtv',
    contentType: 'story',
    url: 'https://suckhoe.vtv.vn/xa-hoi/cap-la-yeu-thuong-co-be-hieu-chuyen-20220809202218124.htm',
    sourceUrl: 'https://suckhoe.vtv.vn/xa-hoi/cap-la-yeu-thuong-co-be-hieu-chuyen-20220809202218124.htm',
    topic: 'Câu chuyện về trẻ em, gia đình và sự đồng cảm',
    valueId: 'yeu-thuong',
    valueName: 'Yêu thương',
    relatedValues: ['Cảm thông', 'Nghị lực', 'Hiếu thảo', 'Tự lập'],
    valueTags: ['Yêu thương', 'Cảm thông', 'Nghị lực'],
    author: 'Ban Xã hội · Cặp lá yêu thương VTV',
    sourceName: 'VTV Sức khỏe & Đời sống',
    sourceTitle: 'Cặp lá yêu thương: Cô bé hiểu chuyện',
    duration: '7 phút đọc',
    date: 'Tháng 8/2022',
    photoUrl: APP_PHOTOS.media.vtvCapLaYeuThuong,
    imageUrl: APP_PHOTOS.media.vtvCapLaYeuThuong,
    thumbnail: APP_PHOTOS.media.vtvCapLaYeuThuong,
    verificationStatus: 'verified',
    sourceVerified: true,
    description: 'Câu chuyện rơi nước mắt về sự nhẫn nại, hiểu chuyện và lòng hiếu thảo của một em nhỏ biết gác lại những ước muốn cá nhân để đỡ đần gánh nặng gia đình.',
    content: {
      summary: 'Hình ảnh "cô bé hiểu chuyện" tự giác chăm sóc người thân ốm đau, vừa học tập chăm chỉ vừa quán xuyến việc nhà khiến người đọc nghẹn ngào. Em không than vãn về hoàn cảnh khó khăn mà luôn mỉm cười, hy vọng vào một ngày mai tươi sáng hơn.',
      editorialPoints: [
        'Sự hiểu chuyện của một đứa trẻ vừa đáng khâm phục vừa gợi niềm xót xa trắc ẩn.',
        'Tình yêu thương gia đình tiếp thêm sức mạnh phi thường cho những đôi vai nhỏ bé.'
      ],
      valueAnalysis: 'Sự thấu cảm và nghị lực vượt khó xuất phát từ một trái tim biết yêu thương và cảm nhận sâu sắc những nỗi vất vả của người thân.',
      reflectionQuestions: [
        'Điều gì giúp những đứa trẻ trong hoàn cảnh ngặt nghèo vẫn giữ được nụ cười trong sáng và niềm tin?',
        'Bạn có cảm thấy trân trọng hơn những điều kiện thuận lợi mà mình đang có sau khi đọc câu chuyện này?'
      ],
      practicalExercise: 'Chủ động làm một việc nhà giúp cha mẹ mà không cần đợi được nhắc nhở.'
    }
  },

  // 37. Những lá thư xanh – HTV Radio Cảm xúc
  {
    id: 'med-htv-nhung-la-thu-xanh-podcast',
    title: 'Những lá thư xanh – HTV Radio Cảm xúc',
    type: 'podcast',
    category: 'podcast-thoughts',
    categoryLabel: 'Tâm sự & Podcast',
    badgeLabel: 'Podcast',
    actionText: 'Khám phá nguồn (HTV Radio)',
    provider: 'htv',
    contentType: 'show',
    url: 'https://htv.vn/radio-cam-xuc/nhung-la-thu-xanh.htm',
    sourceUrl: 'https://htv.vn/radio-cam-xuc/podcast.htm',
    topic: 'Tâm tình, những lời muốn nói, sự quan tâm và kết nối giữa người với người',
    valueId: 'ton-trong',
    valueName: 'Tôn trọng',
    relatedValues: ['Lắng nghe', 'Chân thành', 'Đồng cảm', 'Kết nối'],
    valueTags: ['Lắng nghe', 'Chân thành', 'Đồng cảm'],
    author: 'Ban Biên tập Radio · HTV',
    sourceName: 'HTV Radio Cảm xúc',
    sourceTitle: 'Chuyên mục Những lá thư xanh HTV',
    duration: 'Tuyển tập 3 kỳ thư thanh',
    date: 'HTV Online',
    photoUrl: APP_PHOTOS.media.htvNhungLaThuXanhRadio,
    imageUrl: APP_PHOTOS.media.htvNhungLaThuXanhRadio,
    thumbnail: APP_PHOTOS.media.htvNhungLaThuXanhRadio,
    verificationStatus: 'verified',
    sourceVerified: true,
    collectionNote: 'Chuyên mục tâm thư truyền thanh của HTV Radio Cảm xúc. Nơi đón nhận và chia sẻ những cánh thư mộc mạc của thính giả gần xa.',
    description: 'Góc tâm thư mộc mạc lưu giữ những dòng chữ tay chân thành, nơi thính giả gửi gắm nỗi lòng, lời xin lỗi và sự biết ơn đến người thân thương.',
    episodes: [
      {
        id: 'htv-tx-ep-1',
        title: 'Những lá thư xanh: Lời xin lỗi muộn màng và sự thấu hiểu',
        duration: '22 phút',
        description: 'Bức thư tay mộc mạc gửi mẹ sau những hiểu lầm nông nổi của tuổi mới lớn, chạm đến trái tim người nghe.',
        audioUrl: 'https://videohtv.mediacdn.vn/155334901125373952/2026/8/26/mua-vu-lan-dem-nghe-long-goi-me-1787738372594771625385.mp3',
        sourceUrl: 'https://htv.vn/radio-cam-xuc/podcast.htm',
        playbackType: 'audio',
        statusBadge: 'Phát audio trực tiếp'
      },
      {
        id: 'htv-tx-ep-2',
        title: 'Những lá thư xanh: Mùa Vu Lan đêm nghe lòng gọi Mẹ',
        duration: '24 phút',
        description: 'Tâm sự của những người con xa quê nhớ về đôi bàn tay chai sần của mẹ và bữa cơm sum họp gia đình.',
        audioUrl: 'https://videohtv.mediacdn.vn/155334901125373952/2026/8/26/mua-vu-lan-dem-nghe-long-goi-me-1787738372594771625385.mp3',
        sourceUrl: 'https://htv.vn/tram-radio-mua-vu-lan-dem-nghe-long-goi-me-222260826164348731.htm',
        playbackType: 'audio',
        statusBadge: 'Phát audio trực tiếp'
      },
      {
        id: 'htv-tx-ep-3',
        title: 'Những lá thư xanh: Ký ức về chiếc radio cũ và tình bạn thời hoa niên',
        duration: '20 phút',
        description: 'Gợi nhớ những tình bạn chân thành dưới mái trường và lời nhắn gửi tri ân thầy cô giáo.',
        sourceUrl: 'https://htv.vn/radio-cam-xuc/podcast.htm',
        playbackType: 'external',
        statusBadge: 'Phát hành trên HTV'
      }
    ],
    content: {
      summary: 'Trong kỷ nguyên số nơi tin nhắn đến và đi vội vã, "Những lá thư xanh" mang lại sự chậm rãi lắng đọng: những dòng thư nắn nót của một người con gửi mẹ, của hai người bạn thân hàn gắn sau hiểu lầm, và của những người lạ an ủi nhau qua làn sóng radio.',
      editorialPoints: [
        'Viết thư tay là cách chậm lại để chiêm nghiệm và trao trọn tấm lòng chân thật.',
        'Sự kết nối giữa người với người được bồi đắp từ những lắng nghe kiên nhẫn.'
      ],
      valueAnalysis: 'Lắng nghe chân thành và bày tỏ cảm xúc bằng sự trân trọng là chiếc cầu nối bền chặt nhất gắn kết các trái tim.',
      reflectionQuestions: [
        'Đã bao lâu rồi bạn chưa tự tay viết một lời nhắn gửi hay một bức thư cho người bạn trân quý?',
        'Sự kiên nhẫn lắng nghe có ý nghĩa như thế nào trong việc hòa giải những hiểu lầm?'
      ],
      practicalExercise: 'Viết một mảnh giấy ghi lời động viên gửi cho một người bạn đang chịu áp lực thi cử hoặc chuyện buồn.'
    }
  },

  // 38. Đọc truyện đêm khuya – VOV
  {
    id: 'med-vov-doc-truyen-dem-khuya',
    title: 'Đọc truyện đêm khuya – VOV',
    type: 'story',
    category: 'podcast-thoughts',
    categoryLabel: 'Tâm sự & Podcast',
    badgeLabel: 'Truyện kể',
    actionText: 'Khám phá nguồn (VOV Media)',
    provider: 'vov',
    contentType: 'show',
    url: 'https://vovmedia.vn/podcasts/doc-truyen-dem-khuya',
    sourceUrl: 'https://vovmedia.vn/podcasts/doc-truyen-dem-khuya',
    audioUrl: 'https://media.vov.vn/sites/default/files/2026-10/v2_0110_22h30_doc_truyen_dem_khuya_110202619.mp3',
    topic: 'Truyện ngắn, nhân vật và những lựa chọn trong cuộc sống',
    valueId: 'trung-thuc',
    valueName: 'Trung thực',
    relatedValues: ['Trách nhiệm', 'Thấu hiểu', 'Lương tâm', 'Nhân cách'],
    valueTags: ['Trung thực', 'Trách nhiệm', 'Thấu hiểu'],
    author: 'Ban Văn học - Nghệ thuật VOV6 · VOV Media',
    sourceName: 'VOV Media',
    sourceTitle: 'Kênh Podcast Đọc truyện đêm khuya',
    duration: 'Tuyển tập 3 kỳ truyện đêm khuya',
    date: 'VOV Media',
    photoUrl: APP_PHOTOS.media.vovDocTruyenDemKhuya,
    imageUrl: APP_PHOTOS.media.vovDocTruyenDemKhuya,
    thumbnail: APP_PHOTOS.media.vovDocTruyenDemKhuya,
    verificationStatus: 'verified',
    sourceVerified: true,
    description: 'Giọng đọc truyền cảm của các phát thanh viên VOV đưa thính giả vào thế giới văn học giàu chiều sâu, soi chiếu các góc khuất tâm lý và lựa chọn đạo đức.',
    episodes: [
      {
        id: 'vov-ep-dem-khuya-1',
        title: 'Đọc truyện đêm khuya: Soi chiếu lương tâm trước ngã rẽ cuộc đời',
        duration: '35 phút',
        description: 'Giọng đọc truyền cảm VOV đưa thính giả vào chiều sâu tâm lý nhân vật trước những quyết định đạo đức khó khăn.',
        audioUrl: 'https://media.vov.vn/sites/default/files/2026-10/v2_0110_22h30_doc_truyen_dem_khuya_110202619.mp3',
        sourceUrl: 'https://vovmedia.vn/podcasts/doc-truyen-dem-khuya',
        playbackType: 'audio',
        statusBadge: 'Phát audio trực tiếp'
      },
      {
        id: 'vov-ep-dem-khuya-2',
        title: 'Đọc truyện đêm khuya: Lựa chọn của lòng trung thực giữa toan tính',
        duration: '32 phút',
        description: 'Truyện ngắn chọn lọc về việc giữ vững phẩm giá và sự liêm chính dù phải đánh đổi lợi ích cá nhân.',
        sourceUrl: 'https://vovmedia.vn/podcasts/doc-truyen-dem-khuya',
        playbackType: 'external',
        statusBadge: 'Phát hành trên VOV Media'
      },
      {
        id: 'vov-ep-dem-khuya-3',
        title: 'Đọc truyện đêm khuya: Mái ấm mùa đông và hơi ấm tình người',
        duration: '38 phút',
        description: 'Những trang văn nhân bản sưởi ấm tâm hồn thính giả giữa đêm đông bằng tình thương yêu đồng loại.',
        sourceUrl: 'https://vovmedia.vn/podcasts/doc-truyen-dem-khuya',
        playbackType: 'external',
        statusBadge: 'Phát hành trên VOV Media'
      }
    ],
    content: {
      summary: 'Những tác phẩm truyện ngắn chọn lọc đề cập đến ngã rẽ cuộc đời: giữa danh vọng và tình thân, giữa sự dối trá an toàn và lòng trung thực can trường. Khi màn đêm buông xuống, câu chuyện mở ra không gian cho sự đối thoại nội tâm chân thành nhất.',
      editorialPoints: [
        'Văn chương đích thực luôn hướng con người về Chân - Thiện - Mỹ.',
        'Mỗi lựa chọn đạo đức trong im lặng là viên gạch xây dựng phẩm giá một đời.'
      ],
      valueAnalysis: 'Mỗi lựa chọn đạo đức dù nhỏ cũng định hình nhân cách và sự thanh thản trong tâm hồn của mỗi con người.',
      reflectionQuestions: [
        'Khi đứng trước một ngã rẽ có lợi cho mình nhưng làm tổn thương người khác, bạn sẽ cân nhắc điều gì trước tiên?',
        'Sự trung thực với chính bản thân có tầm quan trọng như thế nào?'
      ],
      practicalExercise: 'Dành 10 phút trước khi ngủ để tĩnh tâm, điểm lại những việc mình đã làm trong ngày với sự thành thật tuyệt đối.'
    }
  }
];
