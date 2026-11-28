import { Achievement, PuzzlePiece } from '../types';

export const INITIAL_ACHIEVEMENTS: Achievement[] = [
  {
    id: 'first-step',
    title: '🌱 Bước đầu',
    description: 'Bắt đầu hành trình và hoàn thành bài học giá trị sống đầu tiên.',
    icon: 'Sparkles',
    unlocked: false,
    current: 0,
    target: 1
  },
  {
    id: 'keen-observer',
    title: '🔎 Người quan sát',
    description: 'Thực hành phản tư và hoàn thành 3 tình huống thực tế.',
    icon: 'Eye',
    unlocked: false,
    current: 0,
    target: 3
  },
  {
    id: 'deep-reflector',
    title: '💭 Người phản tư',
    description: 'Đi sâu vào lý do và hoàn thành 5 tình huống phản tư đa góc nhìn.',
    icon: 'Brain',
    unlocked: false,
    current: 0,
    target: 5
  },
  {
    id: 'puzzle-collector',
    title: '🧩 Người sưu tầm',
    description: 'Mở khóa được ít nhất 6 mảnh ghép trên bức tranh hành trình.',
    icon: 'Puzzle',
    unlocked: false,
    current: 0,
    target: 6
  },
  {
    id: 'debater',
    title: '⚔️ Người tranh luận',
    description: 'Tham gia vào một phiên tranh biện đồng đội và nhận đánh giá từ AI Trọng tài.',
    icon: 'Swords',
    unlocked: false,
    current: 0,
    target: 1
  },
  {
    id: 'empathetic-connector',
    title: '🤝 Người kết nối',
    description: 'Ghé thăm Góc Lắng Nghe và chia sẻ tâm sự với Mây hoặc nhóm phát triển.',
    icon: 'HeartHandshake',
    unlocked: false,
    current: 0,
    target: 1
  },
  {
    id: 'master-journey',
    title: '🌟 Bức tranh trọn vẹn',
    description: 'Thu thập đủ 12/12 mảnh ghép để hoàn thiện bức tranh giá trị sống kỳ vĩ.',
    icon: 'Award',
    unlocked: false,
    current: 0,
    target: 12
  }
];

export const PUZZLE_PIECES_DATA: PuzzlePiece[] = [
  {
    id: 1,
    title: 'Mảnh ghép Yêu thương',
    associatedValue: 'Yêu thương',
    unlocked: false,
    quote: 'Yêu thương là chiếc chìa khóa vạn năng mở lối vào trái tim con người.',
    illustrationSeed: 'flower'
  },
  {
    id: 2,
    title: 'Mảnh ghép Trách nhiệm',
    associatedValue: 'Trách nhiệm',
    unlocked: false,
    quote: 'Trách nhiệm biến ước mơ thành hiện thực và biến lời nói thành niềm tin.',
    illustrationSeed: 'mountain'
  },
  {
    id: 3,
    title: 'Mảnh ghép Tôn trọng',
    associatedValue: 'Tôn trọng',
    unlocked: false,
    quote: 'Tôn trọng người khác là tấm gương phản chiếu nhân cách của chính bạn.',
    illustrationSeed: 'bridge'
  },
  {
    id: 4,
    title: 'Mảnh ghép Đoàn kết',
    associatedValue: 'Đoàn kết',
    unlocked: false,
    quote: 'Muốn đi nhanh hãy đi một mình, muốn đi xa hãy cùng nhau.',
    illustrationSeed: 'trees'
  },
  {
    id: 5,
    title: 'Mảnh ghép Trung thực',
    associatedValue: 'Trung thực',
    unlocked: false,
    quote: 'Sự thật có thể làm ta đau lòng trong chốc lát, nhưng dối trá làm tổn thương cả đời.',
    illustrationSeed: 'sunbeam'
  },
  {
    id: 6,
    title: 'Mảnh ghép Khiêm tốn',
    associatedValue: 'Khiêm tốn',
    unlocked: false,
    quote: 'Bông lúa chín là bông lúa cúi đầu trước ánh bình minh.',
    illustrationSeed: 'stream'
  },
  {
    id: 7,
    title: 'Mảnh ghép Hòa bình',
    associatedValue: 'Hòa bình',
    unlocked: false,
    quote: 'Hòa bình thế giới bắt đầu từ sự an yên trong trái tim bạn.',
    illustrationSeed: 'dove'
  },
  {
    id: 8,
    title: 'Mảnh ghép Hợp tác',
    associatedValue: 'Hợp tác',
    unlocked: false,
    quote: 'Khi những bàn tay cùng nắm chặt, không ngọn núi nào là không thể vượt qua.',
    illustrationSeed: 'stars'
  },
  {
    id: 9,
    title: 'Mảnh ghép Khoan dung',
    associatedValue: 'Khoan dung',
    unlocked: false,
    quote: 'Tha thứ cho người khác là giải phóng gánh nặng trong lòng mình.',
    illustrationSeed: 'rainbow'
  },
  {
    id: 10,
    title: 'Mảnh ghép Tự do',
    associatedValue: 'Tự do',
    unlocked: false,
    quote: 'Tự do đích thực là khi bạn làm chủ chính mình và sống đúng với lương tri.',
    illustrationSeed: 'cloud'
  },
  {
    id: 11,
    title: 'Mảnh ghép Giản dị',
    associatedValue: 'Giản dị',
    unlocked: false,
    quote: 'Đơn sơ mà thanh khiết, mộc mạc mà chứa chan ân tình.',
    illustrationSeed: 'pebble'
  },
  {
    id: 12,
    title: 'Mảnh ghép Hạnh phúc',
    associatedValue: 'Hạnh phúc',
    unlocked: false,
    quote: 'Hạnh phúc nở hoa từ sự biết ơn và lòng vị tha mỗi ngày.',
    illustrationSeed: 'sunrise'
  }
];
