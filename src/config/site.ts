// =============================================================================
// CẤU HÌNH TRUNG TÂM — CHỈ CẦN SỬA FILE NÀY KHI RA MẮT
// =============================================================================

export function withBase(path: string): string {
  const base = (import.meta.env.BASE_URL || '/').replace(/\/$/, '');
  const normalized = path.startsWith('/') ? path : `/${path}`;
  return `${base}${normalized}` || '/';
}

export interface PricingTier {
  id: string;
  code: string; // Mã dùng trong nội dung chuyển khoản VietQR
  badge?: string;
  name: string;
  subtitle: string;
  priceVnd: number;
  originalPriceVnd?: number;
  priceDisplay: string;
  originalPriceDisplay?: string;
  highlight?: boolean;
  ctaText: string;
  isFree?: boolean;
  features: string[];
  note?: string;
}

export interface HardwareHotspot {
  id: string;
  index: number;
  name: string;
  shortLabel: string;
  x: number; // Tọa độ ngang (%) trên ảnh public/images/hbot.png
  y: number; // Tọa độ dọc (%) trên ảnh public/images/hbot.png
  moduleTag: string;
  rosMapping: string;
  spec: string;
  desc: string;
}

export interface CourseModule {
  code: string;
  week: string;
  title: string;
  packages: string[];
  track: 'core' | 'pro';
  summary: string;
  deliverable: string;
}

export const SITE = {
  brand: 'HBOTICS Lab',
  tagline: 'Thực chiến Robot Tự hành AMR với ROS 2 — Từ Mô phỏng đến Robot Thật',
  description:
    'Khóa học thực chiến xây dựng trọn bộ hệ thống AMR chuẩn công nghiệp (ROS 2 Jazzy, Gazebo Harmonic, SLAM 2D, Nav2 1.3, Mission Python, Docker ARM64 Raspberry Pi + tặng sẵn Web HMI) dành cho sinh viên Cơ điện tử/Tự động hóa & kỹ sư trẻ.',
  url: 'https://hboticsvn.github.io/hbot_landing',
  email: 'huynv.cdt@gmail.com',
  discordInviteUrl: 'https://discord.gg/UUkYcTsu',
  freeMiniLabDriveUrl: 'https://drive.google.com/drive/folders/1A4NK8CIu9O95QEnqh5vKStoMb51x3VIW?usp=sharing',
  youtubeUrl: 'https://youtube.com/@hbotroboticslab',
  facebookGroupUrl: 'https://facebook.com/groups/hbotroboticslab',
  githubOrgUrl: 'https://github.com/HboticsVN',
  heroVideoEmbedUrl: '', // TODO: Dán link YouTube embed (https://www.youtube.com/embed/...) hoặc đường dẫn /videos/hero-demo.mp4

  cohort: {
    batchName: 'Founding Cohort K1',
    startDate: 'Dự kiến Cuối 02/2027 (Sau Tết Nguyên Đán)',
    liveSchedule: 'Tối Thứ 3 hàng tuần · 20:00 – 21:30 (6 tuần)',
    seatsTotal: 20,
    seatsRemaining: 12,
    groupDiscountNote: 'Nhóm 2–3 sinh viên đăng ký cùng lúc giảm thêm 15% (tối ưu làm ĐATN)',
  },

  // URL Google Apps Script Web App để lưu đơn đăng ký vào Google Sheets (0đ/tháng)
  // Xem hướng dẫn tạo & deploy tại: scripts/google_apps_script.gs
  orderWebhookUrl: 'https://script.google.com/macros/s/AKfycbxfuzd3Fc5W2ZSmpR189WHjfyte2Gx3fFh63jUif9-ezxNrhKwvcpom_iGxTsYtfFz7/exec',

  // Cấu hình nhận thanh toán tự động VietQR (SePay / Casso)
  // TODO: Thay bằng thông tin tài khoản nhận thanh toán thật của bạn trước khi deploy
  vietqr: {
    bankId: 'TCB', // Mã ngân hàng chuẩn VietQR (VD: MB, VCB, TCB, ACB, TPB...)
    bankDisplayName: 'Techcombank (Ngân hàng Thương mại cổ phần Kỹ Thương Việt Nam)',
    accountNo: '3146889999',
    accountName: 'NGUYEN VAN HUY',
    template: 'compact2',
    zaloSupport: '0972.973.146',
  },

  instructor: {
    name: 'ThS. Huy — Sáng lập HBOT Robotics Lab',
    avatarUrl: '/images/instructor.jpg',
    roles: [
      '8+ năm kinh nghiệm thực tế triển khai AMR trong môi trường công nghiệp',
      'Giảng viên Bộ môn Cơ điện tử — Đại học Thủy Lợi (TLU)',
      'Nghiên cứu sinh (PhD) chuyên ngành Robot tự hành — ĐH Bách Khoa Hà Nội (HUST)',
    ],
    quote:
      'Mình xây khóa học này từ chính những dự án AMR đã chạy thật ngoài nhà máy và nền tảng HBOT đang vận hành thực tế — không dừng ở turtlesim, không bỏ rơi bạn ở bước cài môi trường.',
  },
};

export const DELIVERABLES = [
  {
    tag: 'M0 – M1',
    title: 'Môi trường Docker 1-Click & URDF Sim-to-Real',
    desc: 'Chạy ROS 2 Jazzy + Gazebo Harmonic trong 15 phút trên cả Ubuntu lẫn Windows WSL2. Dùng chung 1 bộ URDF/Xacro & TF tree cho cả mô phỏng và robot thật.',
    metric: '15 phút setup',
  },
  {
    tag: 'M2 – M3',
    title: 'Bản đồ SLAM 2D sạch & Định vị AMCL ổn định',
    desc: 'Làm chủ Cartographer 2D, SLAM Toolbox, twist_mux ưu tiên an toàn và quy trình lưu/nạp bản đồ thực tế không bị chồng hình.',
    metric: 'SLAM 2D + AMCL',
  },
  {
    tag: 'M4',
    title: 'Điều hướng Nav2 1.3 qua hành lang hẹp',
    desc: 'Hiểu sâu Regulated Pure Pursuit, Collision Monitor và cách tune footprint/inflation_radius để robot tự hành 5 điểm liên tiếp không bị kẹt.',
    metric: 'Nav2 1.3 Tuning',
  },
  {
    tag: 'M5 – M7',
    title: 'Tự hành Đa điểm (Mission) & Deploy Raspberry Pi thật',
    desc: 'Lập trình robot tự động giao hàng/tuần tra đa điểm bằng Python Nav2 Simple Commander (tặng sẵn Web HMI điều khiển qua điện thoại), C++ Driver STM32 & cross-compile ARM64.',
    metric: 'Sim → Real 1-1',
  },
];

export const HARDWARE_HOTSPOTS: HardwareHotspot[] = [
  {
    id: 'lidar',
    index: 1,
    name: 'Cảm biến LiDAR 2D 360° (YDLidar X3)',
    shortLabel: 'LiDAR 2D',
    x: 49,
    y: 24,
    moduleTag: 'M3 · M4 · M6',
    rosMapping: 'Topic: /scan · Pkg: ydlidar_x3',
    spec: 'Quét 360° · Tầm đo 8m · Giao tiếp USB Serial',
    desc: 'Thu thập dữ liệu quét laser 2D theo thời gian thực để dựng bản đồ SLAM (Cartographer / SLAM Toolbox), định vị AMCL và tránh vật cản động với Nav2 Costmap.',
  },
  {
    id: 'chassis',
    index: 2,
    name: 'Khung thân in 3D tối ưu (Hbotics Chassis)',
    shortLabel: 'Khung in 3D',
    x: 26,
    y: 38,
    moduleTag: 'M1 · M7',
    rosMapping: 'URDF/Xacro · Pkg: hbot_description',
    spec: 'In 3D PETG/PLA · Kết cấu 2 tầng gọn nhẹ · Có file CAD/STL',
    desc: 'Thiết kế 2 tầng tách biệt phần điện và cảm biến, đồng bộ kích thước hình học 1-1 giữa bản vẽ CAD thật và file URDF/Xacro trong Gazebo Harmonic.',
  },
  {
    id: 'pi',
    index: 3,
    name: 'Máy tính nhúng Raspberry Pi (Bộ não ROS 2)',
    shortLabel: 'Raspberry Pi',
    x: 73,
    y: 47,
    moduleTag: 'M0 · M7',
    rosMapping: 'Docker ARM64 · systemd · hbot_bringup',
    spec: 'Ubuntu / Docker ARM64 · Chạy Nav2, SLAM & Web HMI',
    desc: 'Chạy toàn bộ stack ROS 2 Jazzy trên robot thật. Được biên dịch chéo (cross-compile) từ laptop bằng Docker và tự động khởi chạy qua dịch vụ systemd khi cấp nguồn.',
  },
  {
    id: 'motor',
    index: 4,
    name: 'Động cơ Encoder & Mạch điều khiển STM32',
    shortLabel: 'Động cơ & STM32',
    x: 27,
    y: 53,
    moduleTag: 'M2 · M6',
    rosMapping: 'Topic: /cmd_vel, /odom · Pkg: hbot_driver',
    spec: 'Motor giảm tốc Encoder (2464 ticks/vòng) · Driver C++ Serial',
    desc: 'Mạch STM32 Yahboom điều khiển vòng kín PID vận tốc cho 2 động cơ DC có encoder, giao tiếp Serial tốc độ cao với node C++ trên Raspberry Pi để xuất dữ liệu Odometry chuẩn xác.',
  },
  {
    id: 'wheel',
    index: 5,
    name: 'Cụm bánh xe dẫn động vi sai (Differential Drive)',
    shortLabel: 'Bánh xe vi sai',
    x: 65,
    y: 74,
    moduleTag: 'M1 · M2 · M6',
    rosMapping: 'Kinematics · /joint_states · TF odom → base_link',
    spec: 'Lốp cao su bám sàn tốt · Mô hình động học 2 bánh vi sai',
    desc: 'Cơ cấu dẫn động vi sai giúp robot xoay tại chỗ linh hoạt trong hành lang hẹp. Thông số đường kính bánh và khoảng cách trục được hiệu chỉnh chuẩn để giảm sai số trượt.',
  },
];

export const MODULES: CourseModule[] = [
  {
    code: 'M0',
    week: 'Tuần 1',
    title: 'Môi trường Docker ROS 2 Jazzy & Kiến trúc AMR công nghiệp',
    packages: ['docker/edu', 'hbot_edu.sh'],
    track: 'core',
    summary:
      'Cài đặt & khởi chạy toàn bộ workspace bằng 1 lệnh trên Ubuntu/WSL2. Hiểu kiến trúc phân lớp của một AMR chuẩn công nghiệp.',
    deliverable: 'Chạy sạch container hbot-edu:jazzy và kiểm tra topic/node ROS 2.',
  },
  {
    code: 'M1',
    week: 'Tuần 1',
    title: 'Mô hình hóa CAD → URDF/Xacro & Gazebo Harmonic',
    packages: ['hbot_description', 'hbot_simulation'],
    track: 'core',
    summary:
      'Chuyển bản vẽ CAD sang URDF/Xacro tham số hóa, gắn cảm biến LiDAR/IMU mô phỏng và cấu hình cầu nối ros_gz_bridge.',
    deliverable: 'Spawn HBOT trong hbot_house.world với cây TF và dữ liệu /scan chuẩn.',
  },
  {
    code: 'M2',
    week: 'Tuần 2',
    title: 'Động học vi sai, Teleop & An toàn vận hành (twist_mux)',
    packages: ['hbot_bringup'],
    track: 'core',
    summary:
      'Động học differential drive, làm mượt vận tốc bằng velocity_smoother và phân tầng ưu tiên lệnh giữa Teleop và Nav2.',
    deliverable: 'Chứng minh Teleop ghi đè khẩn cấp lệnh tự hành khi có tình huống nguy hiểm.',
  },
  {
    code: 'M3',
    week: 'Tuần 3',
    title: 'Xây bản đồ SLAM 2D (Cartographer / SLAM Toolbox) & AMCL',
    packages: ['hbot_bringup'],
    track: 'core',
    summary:
      'Lập bản đồ 2D với LiDAR, lưu map (.pgm/.yaml), chuyển chế độ định vị AMCL và chẩn đoán các lỗi lệch bản đồ kinh điển.',
    deliverable: 'Xây trọn vẹn bản đồ phòng mẫu và định vị lại robot chính xác bằng AMCL.',
  },
  {
    code: 'M4',
    week: 'Tuần 4',
    title: 'Nav2 1.3 thực chiến & Tinh chỉnh hành lang hẹp',
    packages: ['hbot_bringup'],
    track: 'core',
    summary:
      'Giải phẫu Planner, Regulated Pure Pursuit Controller, Costmap, Collision Monitor và kỹ thuật tune nav2_params.yaml thực tế.',
    deliverable: 'Robot tự hành qua 5 waypoint và cửa hẹp liên tiếp không va chạm.',
  },
  {
    code: 'M5',
    week: 'Tuần 5',
    title: 'Lập trình Nhiệm vụ Tự hành Đa điểm (Python Nav2 Simple Commander)',
    packages: ['nav2_simple_commander', 'hbot_web (Bonus)'],
    track: 'core',
    summary:
      'Viết node Python điều khiển robot tự hành theo kịch bản thực tế (giao hàng/tuần tra A → B → C → về trạm, theo dõi trạng thái & phục hồi lỗi). Tặng sẵn Web HMI chạy 1 lệnh để demo ngay trên điện thoại.',
    deliverable: 'Robot tự động hoàn thành chuỗi nhiệm vụ 3–5 điểm liên tiếp và kết hợp giám sát qua Web HMI.',
  },
  {
    code: 'M6',
    week: 'Tuần 6',
    title: 'Hardware Interface C++ (STM32 Yahboom), Calib PID & YDLidar X3',
    packages: ['hbot_driver', 'ydlidar_x3'],
    track: 'pro',
    summary:
      'Giao tiếp Serial C++ với mạch điều khiển động cơ, hiệu chỉnh chiều motor/encoder (2464 ticks/vòng), cấu hình udev rules và LiDAR thật.',
    deliverable: 'Đọc odometry chuẩn xác trên phần cứng và nắm BOM linh kiện tự ráp.',
  },
  {
    code: 'M7',
    week: 'Tuần 6',
    title: 'Cross-compile ARM64 bằng Docker & Deploy Production lên Raspberry Pi',
    packages: ['docker/pi', 'sync_to_pi.sh', 'hbot_web.service'],
    track: 'pro',
    summary:
      'Biên dịch mã nguồn ARM64 trên laptop chỉ trong vài phút, đồng bộ xuống Pi và thiết lập dịch vụ systemd tự chạy khi cấp nguồn.',
    deliverable: 'Demo Day: Nạp cấu hình/tính năng của học viên chạy trực tiếp trên HBOT thật.',
  },
];

export const PRICING_TIERS: PricingTier[] = [
  {
    id: 'free',
    code: 'FREE',
    name: 'Mini-lab Miễn phí',
    subtitle: 'Trải nghiệm thử môi trường HBOT trong 15 phút',
    priceVnd: 0,
    priceDisplay: '0đ',
    isFree: true,
    ctaText: 'Vào Discord nhận miễn phí',
    features: [
      'Video hướng dẫn 15 phút chạy Docker ROS 2 Jazzy (Google Drive)',
      'Thử nghiệm mô phỏng HBOT + SLAM trên máy cá nhân',
      'Tham gia Cộng đồng HBOT Robotics Lab trên Discord',
      'Checklist cấu hình laptop & lộ trình tự học AMR',
    ],
  },
  {
    id: 'core',
    code: 'CORE',
    name: 'Online Core (Sim)',
    subtitle: 'Tự học qua video · Không cần phần cứng thật',
    priceVnd: 590000,
    originalPriceVnd: 890000,
    priceDisplay: '590.000đ',
    originalPriceDisplay: '890.000đ',
    ctaText: 'Đăng ký gói Core',
    features: [
      'Trọn bộ video bài giảng ngắn M0 – M5 trên Google Drive (Full HD)',
      'Truy cập Private GitHub Repo hbot-edu (kèm Bonus Web HMI chạy sẵn)',
      'Docker image chuẩn chạy 1 lệnh (Ubuntu & Windows WSL2)',
      'Hỏi đáp & chữa lỗi công khai trên Cộng đồng Discord HBOT Lab',
      'Cập nhật miễn phí theo phiên bản ROS 2 Jazzy',
    ],
  },
  {
    id: 'pro',
    code: 'PRO',
    name: 'Online Pro (Sim-to-Real)',
    subtitle: 'Full kiến thức phần mềm + phần cứng thật',
    priceVnd: 1290000,
    originalPriceVnd: 1690000,
    priceDisplay: '1.290.000đ',
    originalPriceDisplay: '1.690.000đ',
    ctaText: 'Đăng ký gói Pro',
    features: [
      'Toàn bộ quyền lợi gói Online Core (M0 – M5)',
      'Mở khóa M6 – M7: C++ Driver STM32, YDLidar X3, Docker Pi',
      'Danh sách BOM linh kiện chuẩn & hướng dẫn calib thực tế',
      'Toàn bộ bản ghi (Record) các buổi chữa lỗi Cohort K1 trên Google Drive',
      'Tài liệu thiết kế khung & tham số Sim-to-Real 1-1',
    ],
  },
  {
    id: 'cohort',
    code: 'K1',
    badge: 'Khuyên dùng cho ĐATN · Giới hạn 20 suất',
    name: 'Founding Cohort K1',
    subtitle: 'Học trực tiếp 6 tuần · Live tối Thứ 5 hàng tuần',
    priceVnd: 1890000,
    originalPriceVnd: 2490000,
    priceDisplay: '1.890.000đ',
    originalPriceDisplay: '2.490.000đ',
    highlight: true,
    ctaText: 'Giữ suất Cohort K1',
    note: 'Nhóm 2–3 sinh viên giảm thêm 15% (chỉ còn ~1.600.000đ/bạn).',
    features: [
      'Bao gồm trọn bộ gói Online Pro (M0 – M7 + Repo + BOM)',
      '6 buổi Live tối Thứ 5 (20:00 – 21:30): Demo robot thật + Chữa lỗi + Q&A',
      'Chấm bài tập lab hàng tuần & góp ý kiến trúc cho ĐATN',
      'Demo Day Tuần 6: Nạp code/config chạy thử trực tiếp trên HBOT thật',
      'Chứng nhận hoàn thành dự án từ HBOT Robotics Lab',
    ],
  },
];

export const FAQS = [
  {
    q: 'Mình chưa có robot thật (chỉ có laptop) có học được không?',
    a: 'Hoàn toàn được. 100% bài tập từ Module 0 đến Module 5 (URDF, Gazebo Harmonic, SLAM 2D, Nav2 1.3, lập trình Mission Python + tặng sẵn Web HMI) chạy hoàn toàn trên mô phỏng. Với Cohort K1, bạn còn được xem Live Demo trên HBOT thật mỗi tối Thứ 5 và nạp thử cấu hình lên robot thật ở buổi Demo Day Tuần 6.',
  },
  {
    q: 'Yêu cầu cấu hình laptop như thế nào? Dùng Windows có học được không?',
    a: 'Khuyến nghị RAM 16GB (tối thiểu 8GB nếu bật chế độ Headless), trống 15GB ổ cứng. Khóa học đóng gói sẵn Docker chạy được trên cả Ubuntu 22.04/24.04 lẫn Windows 11 (WSL2). Bạn có thể tải Mini-lab miễn phí để test ngay trên máy mình trước khi đóng học phí.',
  },
  {
    q: 'Mình là sinh viên không có thẻ Visa/Mastercard thì đăng ký và vào học kiểu gì?',
    a: 'Bạn không cần thẻ quốc tế. Bạn chỉ cần thanh toán chuyển khoản ngân hàng nội địa qua mã VietQR ngay trên website này (0đ phí giao dịch). Sau khi xác nhận, bạn sẽ được cấp quyền xem thư mục video bài giảng trên Google Drive (bằng Gmail), quyền truy cập Private GitHub Repo và phân quyền kênh học viên trên Discord.',
  },
  {
    q: 'Lịch Live tối Thứ 5 (20:00 – 21:30) nếu bận đột xuất thì sao?',
    a: 'Tất cả buổi Live đều được ghi hình Full HD và tải lên thư mục Google Drive của lớp trong vòng 24 giờ. Mô hình học là Flipped Classroom (video lý thuyết + lab ngắn đã mở sẵn từ Thứ Hai) nên bạn luôn chủ động theo kịp tiến độ.',
  },
  {
    q: 'Học xong có làm được Đồ án tốt nghiệp về AMR không?',
    a: 'Đây chính là mục tiêu thiết kế của HBOT-Edu. Bạn sẽ sở hữu trọn bộ khung phần mềm sạch chuẩn ROS 2 Jazzy + Web HMI + BOM linh kiện thực tế để mở rộng thêm tính năng riêng cho ĐATN (như docking, giao hàng đa điểm, nhận diện camera/AprilTag...).',
  },
  {
    q: 'Chính sách hỗ trợ và hoàn tiền thế nào?',
    a: 'Hoàn tiền 100% trong 7 ngày đầu tiên nếu bạn thấy nội dung không phù hợp với mục tiêu hoặc máy không chạy được môi trường thực hành dù đã được hỗ trợ kỹ thuật.',
  },
];
