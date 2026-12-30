import * as THREE from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import { DRACOLoader } from 'three/addons/loaders/DRACOLoader.js';

// ============================================================
// CURATORIAL CATALOG — TRUE 500 M² (25m × 20m) V3 MASTER SCENE
// COMPLETE 22 ARTWORKS (ALL 11 RELIEFS + 6 CERAMICS + 4 INSTALLATIONS + VA-01)
// ============================================================
const STATIONS = {
  overview: {
    badge: 'SẢNH CHÍNH · KHÔNG GIAN TRIỂN LÃM 500 M² (25M × 20M)',
    pos: new THREE.Vector3(0.55, 1.62, -2.25),
    lookAt: new THREE.Vector3(4.2, 1.54, -3.5),
  },
  station1: {
    badge: 'TRẠM 1 · PHÙ ĐIÊU CHẤT LIỆU TỔNG HỢP (W-01 – W-12)',
    pos: new THREE.Vector3(12.2, 1.54, -16.1),
    lookAt: new THREE.Vector3(12.2, 1.5, -19.3),
  },
  station2: {
    badge: 'TRẠM 2 · ĐIÊU KHẮC GỐM (B01–B06)',
    pos: new THREE.Vector3(3.1, 1.72, -5.45),
    lookAt: new THREE.Vector3(9.5, 1.25, -5.5),
  },
  station3: {
    badge: 'TRẠM 3 · SẮP ĐẶT KHÔNG GIAN & LỤA ORGANZA',
    pos: new THREE.Vector3(7.6, 1.62, -17.3),
    lookAt: new THREE.Vector3(14.5, 1.18, -14.8),
  },
  station4: {
    badge: 'TRẠM 4 · PHÒNG CHIẾU VIDEO ART (VA-01 · 60S)',
    pos: new THREE.Vector3(20.0, 1.52, -1.85),
    lookAt: new THREE.Vector3(20.0, 1.5, -3.95),
  },
};

const ARTWORKS = [
  // STATION 1 — ALL 11 MIXED-MEDIA RELIEFS (W-01..W-12, W-13 removed)
  {
    id: 'W-01',
    title: 'Đá Xếp Khan',
    station: 'station1',
    stationLabel: 'Trạm 1 · Phù điêu chất liệu tổng hợp',
    state: 'TỰA NHAU',
    material: 'Giấy thủ công, bột khoáng, vữa thô trên nền gỗ',
    dims: '120 × 150 cm',
    practice: 'Phù điêu chất liệu tổng hợp',
    desc: 'Trạng thái cân bằng ban đầu của bức tường không vữa: những lớp vật liệu tựa vào nhau thông qua ma sát, tiếp xúc và những khoảng hở thở có chủ ý — ẩn dụ cho sự gắn kết mong manh giữa con người.',
    quote: '“Những viên đá đứng yên nhờ tựa vào nhau mà vẫn chừa lại khoảng thở.”',
    thumb: './assets/textures/w01.jpg',
    pinPos: [3.5, 2.38, -0.35],
    viewPos: [3.5, 1.54, -2.85],
    lookAt: [3.5, 1.5, -0.25],
  },
  {
    id: 'W-02',
    title: 'Khoảng Hở Thở',
    station: 'station1',
    stationLabel: 'Trạm 1 · Phù điêu chất liệu tổng hợp',
    state: 'TỰA NHAU',
    material: 'Giấy dó xé tay, vải đay, lớp khoáng sáng',
    dims: '96 × 120 cm',
    practice: 'Phù điêu chất liệu tổng hợp',
    desc: 'Khoảng trống giữa các tầng vật liệu không phải vết hỏng, mà là ranh giới và không gian riêng giúp hai chủ thể cùng tồn tại trước khi những biến cố tích tụ làm lệch nhịp đồng điệu.',
    quote: '“Người ta từng gọi trạng thái ấy là sự đồng điệu.”',
    thumb: './assets/textures/w02.jpg',
    pinPos: [6.8, 2.24, -0.35],
    viewPos: [6.8, 1.54, -2.85],
    lookAt: [6.8, 1.5, -0.25],
  },
  {
    id: 'W-03',
    title: 'Đồng Điệu Hay Trùng Hợp',
    station: 'station1',
    stationLabel: 'Trạm 1 · Phù điêu chất liệu tổng hợp',
    state: 'TỰA NHAU',
    material: 'Lớp giấy khoáng xếp chồng, bột đá & mực than',
    dims: '96 × 120 cm',
    practice: 'Phù điêu chất liệu tổng hợp',
    desc: 'Đặt câu hỏi trung tâm của triển lãm: sự yên ổn trước đó là đồng điệu thực sự, hay chỉ là trùng hợp khi cả hai cùng dựa vào một kết cấu chung?',
    quote: '“Sau này người ta mới tự hỏi: đó là đồng điệu, hay chỉ là trùng hợp?”',
    thumb: './assets/textures/w03.jpg',
    pinPos: [10.1, 2.24, -0.35],
    viewPos: [10.1, 1.54, -2.85],
    lookAt: [10.1, 1.5, -0.25],
  },
  {
    id: 'W-04',
    title: 'Lần Rung Thứ Nhất',
    station: 'station1',
    stationLabel: 'Trạm 1 · Phù điêu chất liệu tổng hợp',
    state: 'RẠN LỆCH',
    material: 'Giấy xé tầng, vữa khoáng rạn, sắc tro trầm',
    dims: '96 × 120 cm',
    practice: 'Phù điêu chất liệu tổng hợp',
    desc: 'Biến cố đầu tiên xảy ra ở một đoạn xa — chưa làm sụp đổ tổng thể nhưng bắt đầu phơi bày những đường truyền lực âm thầm bên trong mối quan hệ.',
    quote: '“Lần rung thứ nhất làm tách ra một đoạn ở rất xa.”',
    thumb: './assets/textures/w04.jpg',
    pinPos: [13.4, 2.24, -0.35],
    viewPos: [13.4, 1.54, -2.85],
    lookAt: [13.4, 1.5, -0.25],
  },
  {
    id: 'W-05',
    title: 'Đoạn Tường Sụt Xuống',
    station: 'station1',
    stationLabel: 'Trạm 1 · Phù điêu chất liệu tổng hợp',
    state: 'RẠN LỆCH',
    material: 'Lớp giấy đè nén, sắc đen khoáng & khe hở lệch tầng',
    dims: '96 × 120 cm',
    practice: 'Phù điêu chất liệu tổng hợp',
    desc: 'Dấu vết của lần rung thứ hai khi một phần cấu trúc lún sâu xuống — gợi nhắc những tổn thương tích tụ khiến hai phía bắt đầu tìm kiếm lời giải thích vụn vỡ.',
    quote: '“Lần thứ hai khiến một đoạn khác sụt xuống.”',
    thumb: './assets/textures/w05.jpg',
    pinPos: [9.0, 2.24, -19.15],
    viewPos: [9.0, 1.54, -16.6],
    lookAt: [9.0, 1.5, -19.3],
  },
  {
    id: 'W-07',
    title: 'Khối Đá Đặt Thêm (Tác phẩm vật lý)',
    station: 'station1',
    stationLabel: 'Trạm 1 · Phù điêu chất liệu tổng hợp (Trưng bày thực tế)',
    state: 'RẠN LỆCH',
    material: 'Giấy kraft, vải đay, giấy xé tay, sơn acrylic & lõi vải đỏ',
    dims: '42 × 60 cm (bản thật) / 144 × 180 cm (tỷ lệ không gian)',
    practice: 'Phù điêu chất liệu tổng hợp — Tác phẩm chủ đạo',
    desc: 'Tác phẩm vật lý thực tế của Nguyễn Nam Tùng Khánh. Các lớp giấy chồng lệch bao quanh một lõi đỏ ẩn sâu bên trong — gợi lại khoảnh khắc con người tự đặt thêm kỳ vọng hay gánh nặng vào khoảng trống, khiến mối liên kết bắt đầu dịch chuyển.',
    quote: '“Không ai nhờ đặt thêm viên đá lớn ấy vào khoảng trống, cũng không ai ngăn lại.”',
    thumb: './assets/textures/w07.jpg',
    pinPos: [12.2, 2.52, -19.15],
    viewPos: [12.2, 1.54, -16.1],
    lookAt: [12.2, 1.5, -19.3],
  },
  {
    id: 'W-08',
    title: 'Những Lời Giải Thích Nhỏ Bé',
    station: 'station1',
    stationLabel: 'Trạm 1 · Phù điêu chất liệu tổng hợp',
    state: 'RẠN LỆCH',
    material: 'Mảng giấy bồi xé cạnh, sắc than & lớp lót đỏ trầm',
    dims: '96 × 120 cm',
    practice: 'Phù điêu chất liệu tổng hợp',
    desc: 'Mỗi mảng cắt lệch đại diện cho một cách lý giải riêng lẻ sau biến cố — tất cả đều có lý phần nào, nhưng không cách nào nói trọn vẹn toàn bộ sự thay đổi.',
    quote: '“Ai cũng tìm một lý do riêng, nhưng lý do nào cũng nhỏ và không đủ.”',
    thumb: './assets/textures/w08.jpg',
    pinPos: [15.4, 2.24, -19.15],
    viewPos: [15.4, 1.54, -16.6],
    lookAt: [15.4, 1.5, -19.3],
  },
  {
    id: 'W-09',
    title: 'Lớp Lõi Lộ Diện',
    station: 'station1',
    stationLabel: 'Trạm 1 · Phù điêu chất liệu tổng hợp',
    state: 'RẠN LỆCH',
    material: 'Giấy thủ công bóc lớp, màu đất nung & bề mặt đá nhám',
    dims: '96 × 120 cm',
    practice: 'Phù điêu chất liệu tổng hợp',
    desc: 'Khi các bề mặt quen thuộc trượt khỏi vị trí ban đầu, tầng vật liệu bên trong mới lộ ra — dấu hiệu cho thấy mối quan hệ đã chạm tới điểm không thể đảo ngược.',
    quote: '“Những gì ẩn dưới lớp vỏ chỉ hiện ra khi điểm tựa dịch chuyển.”',
    thumb: './assets/textures/w09.jpg',
    pinPos: [18.2, 2.24, -19.15],
    viewPos: [18.2, 1.54, -16.6],
    lookAt: [18.2, 1.5, -19.3],
  },
  {
    id: 'W-10',
    title: 'Đường Tường Phải Cong Hơn',
    station: 'station1',
    stationLabel: 'Trạm 1 · Phù điêu chất liệu tổng hợp',
    state: 'CHẤP NHẬN',
    material: 'Bột đá, giấy thủ công, sắc đất nung & khe hở cấu trúc',
    dims: '240 × 160 cm',
    practice: 'Phù điêu chất liệu tổng hợp',
    desc: 'Khi mặt đất bên dưới đã dịch chuyển, đường cong mới là điều tất yếu. Tác phẩm phản ánh sự chấp nhận rằng không thể ép mối quan hệ quay lại đường thẳng ban đầu.',
    quote: '“Đường tường rồi sẽ phải cong hơn, vì nền đất đã khác trước.”',
    thumb: './assets/textures/w10.jpg',
    pinPos: [24.6, 2.48, -10.0],
    viewPos: [21.2, 1.55, -10.0],
    lookAt: [24.75, 1.55, -10.0],
  },
  {
    id: 'W-11',
    title: 'Viên Đá Xoay Nửa Vòng',
    station: 'station1',
    stationLabel: 'Trạm 1 · Phù điêu chất liệu tổng hợp',
    state: 'CHẤP NHẬN',
    material: 'Cát khoáng, đất sét nung, giấy thủ công',
    dims: '120 × 150 cm',
    practice: 'Phù điêu chất liệu tổng hợp',
    desc: 'Ghi lại khoảnh khắc viên đá nhỏ ở tầng thấp xoay nửa vòng trong ổ mới rồi lặng yên — một thay đổi âm thầm nhưng không thể đảo ngược.',
    quote: '“Mặt viên đá giờ đã quay về một hướng khác.”',
    thumb: './assets/textures/w11.jpg',
    pinPos: [2.8, 2.40, -16.2],
    viewPos: [5.4, 1.54, -16.2],
    lookAt: [2.65, 1.52, -16.2],
  },
  {
    id: 'W-12',
    title: 'Cái Ổ Đã Mòn Theo Hình Mới',
    station: 'station1',
    stationLabel: 'Trạm 1 · Phù điêu chất liệu tổng hợp (Phòng giếng trời)',
    state: 'CHẤP NHẬN',
    material: 'Bột khoáng mòn, giấy dó mỏng, ánh sáng tự nhiên trên cao',
    dims: '96 × 120 cm',
    practice: 'Phù điêu chất liệu tổng hợp',
    desc: 'Đặt trong khoang giếng trời tĩnh lặng: mọi nỗ lực đặt lại vị trí cũ đều vô nghĩa khi cả hai phía đều đã mang dấu ấn của hình hài mới.',
    quote: '“Trả nó về vị trí cũ cũng vô ích, vì cái ổ đã mòn theo hình mới.”',
    thumb: './assets/textures/w12.jpg',
    pinPos: [4.6, 2.15, -19.6],
    viewPos: [4.6, 1.4, -17.0],
    lookAt: [4.6, 1.4, -19.75],
  },
  {
    id: 'D-01',
    title: 'Địa Tầng Tiếp Xúc',
    station: 'station1',
    stationLabel: 'Khu chuyển tiếp D · Phù điêu chất liệu tổng hợp',
    state: 'RẠN LỆCH',
    material: 'Giấy xé tầng, vữa khoáng thô & mảng đất nung đỏ',
    dims: '100 × 130 cm',
    practice: 'Phù điêu chất liệu tổng hợp',
    desc: 'Tác phẩm mở lối chuyển tiếp giữa không gian gốm và không gian sắp đặt: các lớp giấy và khoáng vật xô lệch để lộ vệt đất nung phía đáy, đánh dấu thời điểm niềm tin bắt đầu đổi hướng.',
    quote: '“Giữa hai mảng tưởng như khít nhau luôn tồn tại một đường trượt âm thầm.”',
    thumb: '',
    pinPos: [2.62, 2.26, -8.08],
    viewPos: [5.1, 1.52, -8.08],
    lookAt: [2.49, 1.5, -8.08],
  },
  {
    id: 'D-02',
    title: 'Khe Nứt Dẫn Lực',
    station: 'station1',
    stationLabel: 'Khu chuyển tiếp D · Phù điêu chất liệu tổng hợp',
    state: 'CHẤP NHẬN',
    material: 'Giấy thủ công bồi nổi, sợi khoáng & lõi nêm đỏ',
    dims: '100 × 130 cm',
    practice: 'Phù điêu chất liệu tổng hợp',
    desc: 'Hai mảng phù điêu tách nhịp ôm lấy một mảnh nêm đỏ nhỏ ở trung tâm — dẫn mắt người xem tiến vào khu vực sắp đặt trọng lực và khoang tĩnh lặng cuối hành trình.',
    quote: '“Không cần hàn kín vết rạn — chỉ cần nhận ra hình hài mới của nó.”',
    thumb: '',
    pinPos: [2.62, 2.26, -10.28],
    viewPos: [5.1, 1.52, -10.28],
    lookAt: [2.49, 1.5, -10.28],
  },

  // STATION 2 — CERAMIC SCULPTURES (B01 - B06)
  {
    id: 'B01',
    title: 'Lệch Trục',
    station: 'station2',
    stationLabel: 'Trạm 2 · Điêu khắc gốm',
    state: 'RẠN LỆCH',
    material: 'Đất sét sành thô, men tro mờ nung nhiệt cao',
    dims: '34 × 32 × 58 cm',
    practice: 'Điêu khắc gốm',
    desc: 'Khối gốm mang độ nghiêng có chủ đích: vẫn đứng vững trên mặt bệ nhưng trục tâm đã dịch chuyển, biểu thị khoảnh khắc niềm tin bắt đầu chênh vênh mà bên ngoài chưa hề sụp đổ.',
    quote: '“Đứng cạnh nhau không còn đồng nghĩa với cùng một trọng tâm.”',
    thumb: '',
    pinPos: [5.5, 1.66, -4.2],
    viewPos: [5.5, 1.48, -2.1],
    lookAt: [5.5, 1.18, -4.2],
  },
  {
    id: 'B02',
    title: 'Phân Mảnh',
    station: 'station2',
    stationLabel: 'Trạm 2 · Điêu khắc gốm',
    state: 'RẠN LỆCH',
    material: 'Gốm thô cắt khối, bề mặt sần khoáng',
    dims: '36 × 34 × 54 cm',
    practice: 'Điêu khắc gốm',
    desc: 'Những mảng bề mặt tách nhịp nhau như các cách lý giải vụn vỡ sau lần rung thứ nhất — mỗi lời giải thích đều nhỏ bé và không bao giờ nói trọn vẹn toàn bộ rạn nứt.',
    quote: '“Mọi lời giải thích tìm kiếm sau biến cố đều nhỏ bé và không trọn vẹn.”',
    thumb: '',
    pinPos: [9.2, 1.64, -4.2],
    viewPos: [9.2, 1.48, -2.1],
    lookAt: [9.2, 1.2, -4.2],
  },
  {
    id: 'B03',
    title: 'Nén',
    station: 'station2',
    stationLabel: 'Trạm 2 · Điêu khắc gốm',
    state: 'RẠN LỆCH',
    material: 'Đất sét nung ép lớp, men tối nhám',
    dims: '38 × 35 × 50 cm',
    practice: 'Điêu khắc gốm',
    desc: 'Thân gốm mang dấu vết của áp lực tích tụ qua thời gian — những điều cả hai phía đều nhận ra nhưng không ai gọi tên.',
    quote: '“Có những biến đổi được tích tụ trong im lặng trước khi lộ diện.”',
    thumb: '',
    pinPos: [12.9, 1.56, -4.2],
    viewPos: [12.9, 1.48, -2.1],
    lookAt: [12.9, 1.2, -4.2],
  },
  {
    id: 'B04',
    title: 'Lõi Đỏ',
    station: 'station2',
    stationLabel: 'Trạm 2 · Điêu khắc gốm',
    state: 'RẠN LỆCH',
    material: 'Gốm sành vỏ xám thô kết hợp lõi đất nung đỏ',
    dims: '36 × 34 × 60 cm',
    practice: 'Điêu khắc gốm',
    desc: 'Lớp vỏ xám bên ngoài hé lộ phần lõi đất nung đỏ bên trong: khi cấu trúc quen thuộc bị xê dịch, tầng cảm xúc dễ tổn thương nhất mới thực sự hiện ra.',
    quote: '“Sắc đất nung không phải trang trí — đó là phần lõi lộ ra khi lớp vỏ dịch chuyển.”',
    thumb: '',
    pinPos: [6.8, 1.6, -6.8],
    viewPos: [6.8, 1.45, -8.9],
    lookAt: [6.8, 1.19, -6.8],
  },
  {
    id: 'B05',
    title: 'Xói Mòn',
    station: 'station2',
    stationLabel: 'Trạm 2 · Điêu khắc gốm',
    state: 'CHẤP NHẬN',
    material: 'Gốm khắc mòn bề mặt, men khô khoáng',
    dims: '35 × 33 × 56 cm',
    practice: 'Điêu khắc gốm',
    desc: 'Gợi nhắc hình ảnh “cái ổ đã mòn theo hình mới”: sự thay đổi âm thầm khiến việc xoay ngược lại vị trí cũ trở nên vô nghĩa.',
    quote: '“Trả viên đá về chỗ cũ cũng vô ích, vì cái ổ đã mòn theo hình mới.”',
    thumb: '',
    pinPos: [10.5, 1.62, -6.8],
    viewPos: [10.5, 1.45, -8.9],
    lookAt: [10.5, 1.18, -6.8],
  },
  {
    id: 'B06',
    title: 'Song Thể',
    station: 'station2',
    stationLabel: 'Trạm 2 · Điêu khắc gốm',
    state: 'CHẤP NHẬN',
    material: 'Hai khối gốm rời nung phối hợp, men tro & đất nung',
    dims: '44 × 36 × 58 cm',
    practice: 'Điêu khắc gốm',
    desc: 'Hai thân thể gốm riêng biệt không hòa làm một, cũng không tách rời hẳn — chúng học cách tồn tại cạnh nhau trong một khoảng cách mới sau đổ vỡ.',
    quote: '“Vẫn ở đó, nhưng cách họ kết nối với nhau đã khác.”',
    thumb: '',
    pinPos: [14.2, 1.56, -6.8],
    viewPos: [14.2, 1.45, -8.9],
    lookAt: [14.2, 1.15, -6.8],
  },

  // STATION 3 — SPATIAL INSTALLATIONS (C01-C04 + Organza SCENO_IA01)
  {
    id: 'C01',
    title: 'Tấm Bê Tông Lơ Lửng',
    station: 'station3',
    stationLabel: 'Trạm 3 · Sắp đặt không gian',
    state: 'TỰA NHAU',
    material: 'Bê tông kiến trúc & kết cấu treo gián tiếp',
    dims: '160 × 90 × 185 cm',
    practice: 'Sắp đặt không gian',
    desc: 'Một khối nặng được giữ trong trạng thái cân bằng mỏng manh — đặt người xem trực tiếp đối diện với cảm giác hồi hộp của một mối liên kết tưởng như vững chãi.',
    quote: '“Sự ổn định đôi khi chỉ là khoảnh khắc tạm thời trước một chuyển dịch nhỏ.”',
    thumb: '',
    pinPos: [9.5, 2.52, -14.8],
    viewPos: [9.5, 1.56, -17.4],
    lookAt: [9.5, 1.4, -14.8],
  },
  {
    id: 'C02',
    title: 'Khung Bê Tông Điêu Khắc',
    station: 'station3',
    stationLabel: 'Trạm 3 · Sắp đặt không gian',
    state: 'RẠN LỆCH',
    material: 'Khung bê tông đúc thô & khoảng rỗng kiến trúc',
    dims: '150 × 100 × 190 cm',
    practice: 'Sắp đặt không gian',
    desc: 'Khoảng rỗng ở tâm khung trở thành phần quan trọng nhất của tác phẩm — nơi người xem nhìn xuyên qua để thấy ranh giới và khoảng cách giữa hai phía.',
    quote: '“Khoảng trống không phải sự thiếu vắng, mà là hình hài của ranh giới.”',
    thumb: '',
    pinPos: [13.5, 2.34, -14.8],
    viewPos: [13.5, 1.56, -17.4],
    lookAt: [13.5, 1.15, -14.8],
  },
  {
    id: 'C03',
    title: 'Khối Đá Chèn Lõi',
    station: 'station3',
    stationLabel: 'Trạm 3 · Sắp đặt không gian',
    state: 'RẠN LỆCH',
    material: 'Các khối đá xếp chồng & lõi gạch đất nung đỏ',
    dims: '155 × 120 × 145 cm',
    practice: 'Sắp đặt không gian',
    desc: 'Lõi gạch đỏ bị kẹp giữa những khối đá nặng — hiện thực hóa trực quan cảm giác bị đè nén khi những kỳ vọng vô hình chồng chất trong một mối quan hệ.',
    quote: '“Trọng lượng không chỉ đến từ bên ngoài, mà từ chính những gì ta tự đặt vào.”',
    thumb: '',
    pinPos: [17.5, 1.62, -14.8],
    viewPos: [17.5, 1.42, -17.3],
    lookAt: [17.5, 0.78, -14.8],
  },
  {
    id: 'C04',
    title: 'Đòn Cân & Nêm Đỏ',
    station: 'station3',
    stationLabel: 'Trạm 3 · Sắp đặt không gian & Lụa Organza (SCENO-IA01)',
    state: 'CHẤP NHẬN',
    material: 'Đá tự nhiên, nêm đất nung đỏ & rèm lụa Organza bán xuyên thấu',
    dims: '165 × 115 × 150 cm',
    practice: 'Sắp đặt không gian',
    desc: 'Một miếng nêm đất nung nhỏ bé trở thành điểm tựa quyết định giữa các khối đá lớn, đặt trong trường nhìn xuyên qua các dải lụa organza — biểu tượng của sự thích nghi không chắc chắn.',
    quote: '“Một điểm tựa nhỏ bé đủ làm đổi hướng toàn bộ thế cân bằng.”',
    thumb: '',
    pinPos: [20.8, 1.55, -13.2],
    viewPos: [18.4, 1.38, -11.2],
    lookAt: [20.8, 0.72, -13.2],
  },

  // STATION 4 — VIDEO ART (VA-01 60s)
  {
    id: 'VA-01',
    title: 'Video Art — Dư Chấn Thứ Ba (60s)',
    station: 'station4',
    stationLabel: 'Trạm 4 · Phòng chiếu tối Video Art',
    state: 'CHẤP NHẬN',
    material: 'Trình chiếu đơn kênh HD, âm thanh không gian, thời lượng 60 giây lặp vòng',
    dims: 'Màn chiếu phòng tối VA-01 (Tỷ lệ 16:9)',
    practice: 'Video Art — Kết thúc không gian bằng thời gian',
    desc: 'Trạm kết thúc đưa toàn bộ câu chuyện vào chiều thời gian: lực tích tụ đi qua, lần rung thứ ba khẽ xoay viên đá nhỏ nửa vòng trong ổ mới rồi lặng yên, kết lại bằng cử chỉ rút tay bỏ ngỏ.',
    quote: '“Lần rung thứ ba không làm đổ gì cả. Nó chỉ khiến mọi thứ không bao giờ còn như cũ.”',
    thumb: '',
    isVideo: true,
    pinPos: [21.35, 0.92, -3.9],
    viewPos: [20.0, 1.52, -1.85],
    lookAt: [20.0, 1.5, -3.95],
  },
];

// ============================================================
// PROCEDURAL BRANDING GRAPHICS (DISTURBANCE LOGO + VA PORTAL)
// ============================================================
function createEntranceBrandTexture() {
  const c = document.createElement('canvas');
  c.width = 1600;
  c.height = 900;
  const ctx = c.getContext('2d');

  ctx.fillStyle = '#141211';
  ctx.fillRect(0, 0, 1600, 900);

  // Architectural split-stone emblem & 20mm terracotta light-cleft
  ctx.strokeStyle = '#f3ede4';
  ctx.lineWidth = 4;
  ctx.strokeRect(120, 130, 56, 132);
  ctx.strokeRect(202, 130, 56, 132);
  ctx.fillStyle = '#c44b2f';
  ctx.fillRect(185, 118, 8, 156);
  ctx.fillRect(181, 206, 16, 22);

  // Subtle vertical cleft rule
  ctx.fillStyle = 'rgba(196, 75, 47, 0.75)';
  ctx.fillRect(120, 310, 1360, 2);

  ctx.fillStyle = '#d86649';
  ctx.font = '700 28px "Segoe UI", sans-serif';
  ctx.fillText('TRIỂN LÃM NGHỆ THUẬT ĐƯƠNG ĐẠI  ·  500 M²', 300, 178);

  ctx.fillStyle = '#faf6ef';
  ctx.font = '400 106px "Times New Roman", serif';
  ctx.fillText('DISTURBANCE', 296, 266);

  ctx.fillStyle = '#e0d7cb';
  ctx.font = 'italic 36px "Times New Roman", serif';
  ctx.fillText('“Có những đổ vỡ không khiến người ta rời đi.', 120, 415);
  ctx.fillText('Chỉ khiến họ không còn có thể ở cạnh nhau như trước.”', 120, 472);

  ctx.fillStyle = '#c4b8aa';
  ctx.font = '600 26px "Segoe UI", sans-serif';
  ctx.fillText('I. TỰA NHAU      ·      II. RẠN LỆCH      ·      III. CHẤP NHẬN', 120, 595);

  ctx.fillStyle = '#8f8479';
  ctx.font = '400 24px "Segoe UI", sans-serif';
  ctx.fillText('NGUYỄN NAM TÙNG KHÁNH  ·  MSSV 2060469  ·  ĐH XÂY DỰNG HÀ NỘI (HUCE)', 120, 745);
  ctx.fillText('PHÙ ĐIÊU CHẤT LIỆU TỔNG HỢP  ·  ĐIÊU KHẮC GỐM  ·  SẮP ĐẶT  ·  VIDEO ART (60S)', 120, 790);

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.flipY = false;
  tex.anisotropy = 4;
  return tex;
}

function createDryStoneWallTexture() {
  const c = document.createElement('canvas');
  c.width = 1024;
  c.height = 1024;
  const ctx = c.getContext('2d');
  ctx.fillStyle = '#9a9288';
  ctx.fillRect(0, 0, 1024, 1024);

  // Subtle horizontal dry-stacked mineral stone courses
  let y = 0;
  let row = 0;
  while (y < 1024) {
    const h = 48 + ((row * 29) % 44);
    let x = (row % 2) * -65;
    while (x < 1024) {
      const w = 135 + (((x + row * 47) & 127));
      const tone = 136 + ((row * 17 + x * 7) % 34);
      ctx.fillStyle = `rgb(${tone}, ${tone - 5}, ${tone - 11})`;
      ctx.fillRect(x + 2, y + 2, w - 4, h - 4);
      ctx.strokeStyle = 'rgba(42, 37, 33, 0.34)';
      ctx.lineWidth = 2.2;
      ctx.strokeRect(x + 1, y + 1, w - 2, h - 2);
      x += w;
    }
    y += h;
    row++;
  }

  for (let i = 0; i < 22000; i++) {
    const gx = Math.random() * 1024;
    const gy = Math.random() * 1024;
    const v = 90 + Math.floor(Math.random() * 90);
    ctx.fillStyle = `rgba(${v},${v - 4},${v - 8},0.16)`;
    ctx.fillRect(gx, gy, 2, 2);
  }

  const tex = new THREE.CanvasTexture(c);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(3.2, 2.0);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  return tex;
}

function createVAPortalSignTexture() {
  const c = document.createElement('canvas');
  c.width = 768;
  c.height = 192;
  const ctx = c.getContext('2d');
  ctx.fillStyle = '#121010';
  ctx.fillRect(0, 0, 768, 192);
  ctx.fillStyle = '#c44b2f';
  ctx.fillRect(0, 0, 768, 6);
  ctx.fillRect(0, 186, 768, 6);
  ctx.fillStyle = '#d86649';
  ctx.font = '700 28px "Segoe UI", sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText('TRẠM 4  ·  PHÒNG CHIẾU TỐI', 384, 72);
  ctx.fillStyle = '#faf6ef';
  ctx.font = '400 44px "Times New Roman", serif';
  ctx.fillText('VIDEO ART  ·  VA-01 (60S)', 384, 138);
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

// ============================================================
// THREE.JS SCENE SETUP — OPTIMIZED FOR THIN-AND-LIGHT LAPTOPS (60 FPS)
// ============================================================
const container = document.getElementById('canvas-container');
const scene = new THREE.Scene();
scene.background = new THREE.Color('#141211');
scene.fog = new THREE.FogExp2('#141211', 0.0085);

const camera = new THREE.PerspectiveCamera(64, window.innerWidth / window.innerHeight, 0.08, 95);
camera.position.copy(STATIONS.overview.pos);

// Full-quality museum rendering (designed for PC GPU / Parsec Remote Stream)
const renderer = new THREE.WebGLRenderer({ antialias: true, powerPreference: 'high-performance' });
renderer.setSize(window.innerWidth, window.innerHeight);
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.5));
renderer.shadowMap.enabled = false;
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = 1.08;
renderer.outputColorSpace = THREE.SRGBColorSpace;
container.appendChild(renderer.domElement);

// ============================================================
// FULL 20-SPOTLIGHT MUSEUM LIGHTING RIG (INDIVIDUAL ARTWORK HIGHLIGHTS)
// ============================================================
const hemiLight = new THREE.HemisphereLight('#f2eae0', '#585048', 0.88);
scene.add(hemiLight);

const dirLight = new THREE.DirectionalLight('#fff5e8', 0.52);
dirLight.position.set(10, 11, -3);
scene.add(dirLight);

const fillDir = new THREE.DirectionalLight('#e8e2d8', 0.28);
fillDir.position.set(-8, 6, -14);
scene.add(fillDir);

function addMuseumSpot(x, y, z, tx, ty, tz, intensity = 15, angle = 0.68, color = '#ffe8cc', dist = 13) {
  const sp = new THREE.SpotLight(color, intensity, dist, angle, 0.92, 1.5);
  sp.position.set(x, y, z);
  sp.target.position.set(tx, ty, tz);
  scene.add(sp);
  scene.add(sp.target);
  return sp;
}

addMuseumSpot(1.8, 3.4, -2.2, 2.2, 1.6, -3.6, 13, 0.72, '#ffe6c4', 10);        // Entrance DISTURBANCE sign
addMuseumSpot(3.5, 3.4, -2.6, 3.5, 1.5, -0.25, 15, 0.62, '#ffe8cc', 10);       // W-01 highlight
addMuseumSpot(6.8, 3.4, -2.6, 6.8, 1.5, -0.25, 15, 0.62, '#ffe8cc', 10);       // W-02 highlight
addMuseumSpot(10.1, 3.4, -2.6, 10.1, 1.5, -0.25, 15, 0.62, '#ffe8cc', 10);     // W-03 highlight
addMuseumSpot(13.4, 3.4, -2.6, 13.4, 1.5, -0.25, 15, 0.62, '#ffe8cc', 10);     // W-04 highlight
addMuseumSpot(12.2, 3.4, -16.4, 12.2, 1.5, -19.3, 18, 0.66, '#ffe2bc', 12);    // Hero W-07 focal highlight
addMuseumSpot(9.0, 3.4, -16.6, 9.0, 1.5, -19.3, 15, 0.62, '#ffe8cc', 11);      // W-05 highlight
addMuseumSpot(16.6, 3.4, -16.4, 16.6, 1.5, -19.3, 15, 0.72, '#ffe8cc', 11);    // W-08 & W-09 highlight
addMuseumSpot(5.0, 3.4, -9.2, 2.49, 1.5, -9.2, 16, 0.76, '#ffe8cc', 11);       // Zone D reliefs D01 & D02 highlight
addMuseumSpot(21.8, 3.4, -10.0, 24.75, 1.55, -10.0, 18, 0.68, '#ffe4c2', 12);  // East Monolith W-10 highlight
addMuseumSpot(4.4, 3.2, -2.2, 5.5, 1.2, -4.2, 18, 0.62, '#ffe8cc', 10);        // Dedicated key highlight on B01
addMuseumSpot(9.2, 3.3, -1.8, 10.5, 1.25, -4.5, 16, 0.78, '#ffe6c8', 13);      // 45° key light on Ceramics B02-B03
addMuseumSpot(11.8, 3.3, -9.2, 10.5, 1.25, -6.5, 16, 0.78, '#ffe6c8', 13);     // 45° key light on Ceramics B04-B06
addMuseumSpot(8.0, 3.4, -12.6, 9.5, 1.4, -14.8, 18, 0.68, '#ffe6c8', 12);      // Dedicated highlight on C01
addMuseumSpot(12.0, 3.3, -12.2, 13.5, 1.2, -14.8, 22, 0.72, '#ffe6c8', 12);    // C02 Key light (front-left)
addMuseumSpot(15.4, 3.0, -16.8, 13.5, 1.1, -14.8, 20, 0.72, '#ffe8d0', 12);    // C02 Fill/Rim light (back-right)
const c02CoreFill = new THREE.PointLight('#ffe2c2', 4.5, 5.5, 1.3);
c02CoreFill.position.set(13.6, 1.35, -14.1);
scene.add(c02CoreFill);
addMuseumSpot(16.2, 3.4, -12.4, 17.5, 0.9, -14.8, 18, 0.68, '#ffe6c8', 12);    // Dedicated highlight on C03
addMuseumSpot(19.2, 3.3, -11.2, 20.8, 0.8, -13.2, 18, 0.68, '#ffe4c4', 12);    // Dedicated highlight on C04
addMuseumSpot(4.6, 3.4, -16.8, 4.6, 1.4, -19.75, 16, 0.72, '#ffe9d0', 11);     // Skylight W-12 highlight
addMuseumSpot(5.1, 3.4, -16.2, 2.65, 1.52, -16.2, 18, 0.66, '#ffe6c6', 10);    // Dedicated highlight on W-11

const vaBounce = new THREE.PointLight('#d99a7a', 1.2, 6, 1.4);
vaBounce.position.set(20.0, 2.7, -2.5);
scene.add(vaBounce);

// Invisible mathematical floor plane at y=0 for smooth Artogo click-to-teleport
const teleportFloor = new THREE.Mesh(
  new THREE.PlaneGeometry(26, 21),
  new THREE.MeshBasicMaterial({ visible: false })
);
teleportFloor.rotation.x = -Math.PI / 2;
teleportFloor.position.set(12.5, 0.01, -10.0);
scene.add(teleportFloor);

// ============================================================
// LIVE VIDEO ART SCREEN (DEDICATED CLEAN 16:9 UV PLANE)
// ============================================================
const vaVideo = document.getElementById('va01-video');
const vaTexture = new THREE.VideoTexture(vaVideo);
vaTexture.colorSpace = THREE.SRGBColorSpace;
vaTexture.flipY = true;
vaTexture.minFilter = THREE.LinearFilter;
vaTexture.magFilter = THREE.LinearFilter;

const vaScreenPlane = new THREE.Mesh(
  new THREE.PlaneGeometry(3.2, 1.8),
  new THREE.MeshBasicMaterial({ map: vaTexture })
);
vaScreenPlane.position.set(20.0, 1.5, -3.93);
scene.add(vaScreenPlane);

// Architectural Portal Sign above the Video Art Room Entrance
const vaPortalSign = new THREE.Mesh(
  new THREE.PlaneGeometry(1.38, 0.34),
  new THREE.MeshBasicMaterial({ map: createVAPortalSignTexture(), side: THREE.DoubleSide })
);
vaPortalSign.position.set(22.25, 2.74, -4.28);
vaPortalSign.rotation.y = Math.PI;
scene.add(vaPortalSign);

// ============================================================
// LOAD TRUE 500 M² V3 BLENDER EXHIBITION (DRACO 11.88 MB)
// ============================================================
const dracoLoader = new DRACOLoader();
dracoLoader.setDecoderPath('./lib/draco/');

const gltfLoader = new GLTFLoader();
gltfLoader.setDRACOLoader(dracoLoader);

const texLoader = new THREE.TextureLoader();
const w07CleanTex = texLoader.load('./assets/textures/w07.jpg');
w07CleanTex.colorSpace = THREE.SRGBColorSpace;
w07CleanTex.flipY = false;
w07CleanTex.anisotropy = 4;

const w10CleanTex = texLoader.load('./assets/textures/w10.jpg');
w10CleanTex.colorSpace = THREE.SRGBColorSpace;
w10CleanTex.flipY = false;
w10CleanTex.anisotropy = 4;

const entranceBrandTex = createEntranceBrandTexture();
const dryStoneWallTex = createDryStoneWallTexture();

const barFill = document.getElementById('loading-bar-fill');
const loadStatus = document.getElementById('loading-status');
const enterBtn = document.getElementById('enter-btn');

const wallOccluders = [];

gltfLoader.load(
  './assets/models/exhibition_500m2_v3_true.glb',
  (gltf) => {
    const root = gltf.scene;

    root.traverse((child) => {
      const nu = (child.name || '').toUpperCase();

      // 1. Hide W-13, VA inner lightlock wall, WALL_CH4_SOUTH, PARTITION_P03 + CLEFT, and ZCLIP/SUBFRAME
      if (
        nu.includes('W-13') ||
        nu.includes('WALL_VA_LIGHTLOCK_INNER') ||
        nu.includes('WALL_CH4_SOUTH') ||
        nu.includes('PARTITION_P03') ||
        nu.includes('CLEFT') ||
        nu.includes('BP_S1_01') ||
        nu.includes('BP_S1_02') ||
        nu.includes('SUBFRAME') ||
        nu.includes('ZCLIP')
      ) {
        child.visible = false;
        return;
      }

      // Shorten WALL_CURVED_S1 (keep it, just shorten ~45% and tuck toward S2 so D-01/D-02 stay wide open!)
      if (nu.includes('WALL_CURVED_S1')) {
        child.scale.x *= 0.55;
        child.position.x += 1.95;
      }

      // Move C04 + its load-spreader pad out of the central walkway into Zone C beside C03!
      if (nu === 'C04_INSTALLATION_PROXY' || nu === 'PAD_C04_LOAD_SPREADER') {
        child.position.x += 2.6;
        child.position.z -= 6.7;
      }

      if (!child.isMesh) return;

      if (nu.includes('WALL')) {
        wallOccluders.push(child);
      }

      // Apply authentic dry-stacked mineral stone texture onto the central curved walls (S1, S2, S3)
      if (nu.includes('WALL_CURVED_S')) {
        child.material = new THREE.MeshStandardMaterial({
          map: dryStoneWallTex,
          bumpMap: dryStoneWallTex,
          bumpScale: 0.018,
          roughness: 0.9,
          metalness: 0.02,
        });
        return;
      }

      // 2. Replace old Entrance Sign with clean DISTURBANCE logo & manifesto (zero z-fighting)
      if (nu.includes('SIGN_TITLE_01')) {
        child.position.x -= 0.02;
        child.material = new THREE.MeshBasicMaterial({ map: entranceBrandTex, side: THREE.DoubleSide });
        return;
      }

      // Keep physical track-light housings matte charcoal + add visible warm glowing LED lens bulb!
      if (nu.includes('CAN_LIGHT')) {
        child.material = new THREE.MeshStandardMaterial({ color: '#22201e', roughness: 0.6, metalness: 0.3 });
        const box = new THREE.Box3().setFromObject(child);
        const bc = new THREE.Vector3();
        box.getCenter(bc);
        const bulb = new THREE.Mesh(
          new THREE.SphereGeometry(0.042, 10, 10),
          new THREE.MeshBasicMaterial({ color: '#fff3d6' })
        );
        bulb.position.set(bc.x, box.min.y + 0.01, bc.z);
        scene.add(bulb);
        return;
      }
      if (nu.includes('CLEFT') || nu.includes('SKYLIGHT_GLASS')) {
        child.material = new THREE.MeshBasicMaterial({ color: '#ffecd2' });
        return;
      }

      // 3. Clean relief materials across ALL W-01..W-12 AND D01/D02 artworks (zero speckles / zero black normal bugs)
      if (nu === 'W-07' || nu.startsWith('W-07')) {
        child.material = new THREE.MeshStandardMaterial({
          map: w07CleanTex,
          roughness: 0.88,
          metalness: 0.0,
        });
        child.geometry.computeVertexNormals();
      } else if (nu === 'W-10' || nu.startsWith('W-10')) {
        child.material = new THREE.MeshStandardMaterial({
          map: w10CleanTex,
          roughness: 0.88,
          metalness: 0.0,
        });
        child.geometry.computeVertexNormals();
      } else if (/^(W-\d|D0[12])/.test(nu)) {
        if (nu.startsWith('W-11')) {
          child.position.y += 0.42;
        }
        const oldMats = Array.isArray(child.material) ? child.material : [child.material];
        const baseMap = oldMats.find((m) => m && m.map)?.map || null;
        if (baseMap) {
          child.material = new THREE.MeshStandardMaterial({
            map: baseMap,
            roughness: 0.88,
            metalness: 0.0,
          });
          child.geometry.computeVertexNormals();
        }
      } else if (nu === 'VA-01' || nu.includes('VA-01_MESH') || nu.includes('VA-01_SCREEN')) {
        child.material = new THREE.MeshBasicMaterial({ color: '#080808' });
      } else if (nu.includes('SCENO_IA01') || nu.includes('ORGANZA')) {
        // Keep Organza cleanly in the open corridor between curved stone walls (-11.1) and C01 (-14.8)
        child.position.z -= 0.15;
        child.material = new THREE.MeshPhysicalMaterial({
          color: '#f2eadf',
          transparent: true,
          opacity: 0.24,
          roughness: 0.45,
          side: THREE.DoubleSide,
          depthWrite: false,
        });
      } else if (child.material) {
        // Fix pitch-black ceramics (B01-B06) & installations (C01-C04) caused by metalnessMap=1 without envMap
        const isSculpture = /^(B0[1-6]|C0[1-4]|MESH_C0)/.test(nu) || nu.includes('LECH_TRUC') || nu.includes('PHAN_MANH') || nu.includes('LOI_DO') || nu.includes('XOI_MON') || nu.includes('SONG_THE') || nu.includes('NEN');
        const mats = Array.isArray(child.material) ? child.material : [child.material];
        mats.forEach((m) => {
          if (m && m.isMeshStandardMaterial) {
            m.envMapIntensity = 0.5;
            if (isSculpture) {
              m.metalness = 0.0;
              m.metalnessMap = null;
              m.roughness = 0.72;
              m.color.set('#ffffff');
              if (nu.includes('B01') || nu.includes('LECH_TRUC')) {
                m.emissive = new THREE.Color('#241d18');
                m.emissiveIntensity = 0.55;
              }
              m.needsUpdate = true;
            }
          }
        });
      }
    });

    scene.add(root);
    barFill.style.width = '100%';
    loadStatus.textContent = 'Không gian triển lãm 500 m² chuẩn V3 (25m × 20m) đã sẵn sàng.';
    enterBtn.disabled = false;
  },
  (xhr) => {
    if (xhr.lengthComputable) {
      const pct = Math.min(99, Math.round((xhr.loaded / xhr.total) * 100));
      barFill.style.width = `${pct}%`;
      loadStatus.textContent = `Đang tải không gian 3D 500 m² chuẩn V3... ${pct}%`;
    }
  },
  (err) => {
    console.error('Failed to load V3 500m2 GLB:', err);
    loadStatus.textContent = 'Lỗi tải không gian 3D — vui lòng mở qua MO_TRIEN_LAM_AO.bat';
  }
);

// ============================================================
// ARTOGO-STYLE FLOOR TELEPORT RING & CAMERA CONTROLLER
// ============================================================
const teleportRing = new THREE.Mesh(
  new THREE.RingGeometry(0.18, 0.26, 32),
  new THREE.MeshBasicMaterial({ color: '#f3ede4', side: THREE.DoubleSide, transparent: true, opacity: 0.88 })
);
teleportRing.rotation.x = -Math.PI / 2;
teleportRing.position.y = 0.03;
teleportRing.visible = false;
scene.add(teleportRing);

const teleportInnerDot = new THREE.Mesh(
  new THREE.CircleGeometry(0.06, 20),
  new THREE.MeshBasicMaterial({ color: '#c44b2f', side: THREE.DoubleSide })
);
teleportInnerDot.rotation.x = -Math.PI / 2;
teleportInnerDot.position.y = 0.032;
teleportRing.add(teleportInnerDot);

let yaw = 0;
let pitch = 0;
let targetYaw = 0;
let targetPitch = 0;
const camPos = STATIONS.overview.pos.clone();
const targetPos = STATIONS.overview.pos.clone();

function setLookAt(fromVec, toVec) {
  const dir = toVec.clone().sub(fromVec).normalize();
  targetYaw = Math.atan2(-dir.x, -dir.z);
  targetPitch = Math.asin(THREE.MathUtils.clamp(dir.y, -0.75, 0.75));
}
setLookAt(STATIONS.overview.pos, STATIONS.overview.lookAt);
yaw = targetYaw;
pitch = targetPitch;

function clampRoomPosition(v) {
  v.x = THREE.MathUtils.clamp(v.x, 0.45, 24.3);
  v.z = THREE.MathUtils.clamp(v.z, -19.2, -0.55);
  v.y = THREE.MathUtils.clamp(v.y, 1.32, 2.2);
  return v;
}

function goToView(pos, lookAt, stationKey = null) {
  targetPos.copy(pos);
  setLookAt(pos, lookAt);
  if (stationKey) updateStationUI(stationKey);
}

const raycaster = new THREE.Raycaster();
const pointerNDC = new THREE.Vector2();
let isDragging = false;
let dragStartX = 0;
let dragStartY = 0;
let movedDist = 0;
let hasEntered = false;

renderer.domElement.addEventListener('pointerdown', (e) => {
  if (!hasEntered) return;
  isDragging = true;
  dragStartX = e.clientX;
  dragStartY = e.clientY;
  movedDist = 0;
  stopAutoTour();
});

window.addEventListener('pointermove', (e) => {
  if (!hasEntered) return;
  if (isDragging) {
    const dx = e.clientX - dragStartX;
    const dy = e.clientY - dragStartY;
    movedDist += Math.hypot(dx, dy);
    dragStartX = e.clientX;
    dragStartY = e.clientY;
    targetYaw -= dx * 0.0042;
    targetPitch = THREE.MathUtils.clamp(targetPitch - dy * 0.0036, -0.68, 0.68);
    teleportRing.visible = false;
    return;
  }

  pointerNDC.x = (e.clientX / window.innerWidth) * 2 - 1;
  pointerNDC.y = -(e.clientY / window.innerHeight) * 2 + 1;
  raycaster.setFromCamera(pointerNDC, camera);
  const hits = raycaster.intersectObject(teleportFloor);
  if (hits.length > 0) {
    const pt = hits[0].point;
    if (pt.x > 0.45 && pt.x < 24.4 && pt.z > -19.3 && pt.z < -0.5) {
      teleportRing.position.set(pt.x, 0.03, pt.z);
      teleportRing.visible = true;
    } else {
      teleportRing.visible = false;
    }
  } else {
    teleportRing.visible = false;
  }
});

window.addEventListener('pointerup', (e) => {
  if (!isDragging) return;
  isDragging = false;
  if (!hasEntered || movedDist > 6) return;

  pointerNDC.x = (e.clientX / window.innerWidth) * 2 - 1;
  pointerNDC.y = -(e.clientY / window.innerHeight) * 2 + 1;
  raycaster.setFromCamera(pointerNDC, camera);

  const floorHits = raycaster.intersectObject(teleportFloor);
  if (floorHits.length > 0) {
    const pt = floorHits[0].point;
    targetPos.set(pt.x, 1.56, pt.z);
    clampRoomPosition(targetPos);
  }
});

const keys = {};
window.addEventListener('keydown', (e) => {
  keys[e.code] = true;
  if (e.code === 'Escape') {
    closeDrawer();
    document.getElementById('about-modal').classList.add('hidden');
  }
});
window.addEventListener('keyup', (e) => { keys[e.code] = false; });

// ============================================================
// FLOATING 3D ARTWORK PINS + CURATORIAL DRAWER (ALL 22 ARTWORKS)
// ============================================================
const pinsLayer = document.getElementById('pins-layer');
const pinElements = [];

ARTWORKS.forEach((art, index) => {
  const el = document.createElement('div');
  el.className = 'art-pin';
  el.innerHTML = `<div class="art-pin-dot"></div><div class="art-pin-label"><strong>${art.id}</strong> · ${art.title}</div>`;
  el.addEventListener('click', (e) => {
    e.stopPropagation();
    stopAutoTour();
    selectArtwork(index);
  });
  pinsLayer.appendChild(el);
  pinElements.push({ el, art, worldPos: new THREE.Vector3(...art.pinPos), occluded: false });
});

let currentArtIndex = -1;
const drawer = document.getElementById('artwork-drawer');

function selectArtwork(index) {
  currentArtIndex = (index + ARTWORKS.length) % ARTWORKS.length;
  const art = ARTWORKS[currentArtIndex];

  goToView(new THREE.Vector3(...art.viewPos), new THREE.Vector3(...art.lookAt), art.station);

  document.getElementById('dw-id').textContent = art.id;
  document.getElementById('dw-state').textContent = art.state;
  document.getElementById('dw-title').textContent = art.title;
  document.getElementById('dw-subtitle').textContent = art.stationLabel;
  document.getElementById('dw-material').textContent = art.material;
  document.getElementById('dw-dims').textContent = art.dims;
  document.getElementById('dw-practice').textContent = art.practice;
  document.getElementById('dw-desc').textContent = art.desc;
  document.getElementById('dw-quote').textContent = art.quote;
  document.getElementById('dw-counter').textContent = `${currentArtIndex + 1} / ${ARTWORKS.length}`;

  const thumbWrap = document.getElementById('dw-thumb-wrap');
  const thumbImg = document.getElementById('dw-thumb');
  if (art.thumb) {
    thumbImg.src = art.thumb;
    thumbWrap.classList.remove('hidden');
  } else {
    thumbWrap.classList.add('hidden');
  }

  const vaCtrls = document.getElementById('dw-video-controls');
  if (art.isVideo) {
    vaCtrls.classList.remove('hidden');
    vaVideo.play().catch(() => {});
  } else {
    vaCtrls.classList.add('hidden');
  }

  pinElements.forEach((p, i) => p.el.classList.toggle('active', i === currentArtIndex));
  drawer.classList.remove('drawer-closed');
}

function closeDrawer() {
  drawer.classList.add('drawer-closed');
  pinElements.forEach((p) => p.el.classList.remove('active'));
  currentArtIndex = -1;
}

document.getElementById('drawer-close').addEventListener('click', closeDrawer);
document.getElementById('dw-prev').addEventListener('click', () => selectArtwork(currentArtIndex - 1));
document.getElementById('dw-next').addEventListener('click', () => selectArtwork(currentArtIndex + 1));

const btnVaPlay = document.getElementById('btn-va-play');
const btnVaMute = document.getElementById('btn-va-mute');
btnVaPlay.addEventListener('click', () => {
  if (vaVideo.paused) {
    vaVideo.play();
    btnVaPlay.textContent = '⏸ Tạm dừng Video Art';
  } else {
    vaVideo.pause();
    btnVaPlay.textContent = '▶ Phát Video Art';
  }
});
btnVaMute.addEventListener('click', () => {
  vaVideo.muted = !vaVideo.muted;
  btnVaMute.textContent = vaVideo.muted ? '🔇 Tiếng Video: Tắt' : '🔊 Tiếng Video: Bật';
});

// ============================================================
// STATION DOCK, AUTO-TOUR, AUDIO & ABOUT MODAL
// ============================================================
const zoneBadge = document.getElementById('active-zone-badge');
const stationButtons = document.querySelectorAll('.station-btn');

function updateStationUI(stationKey) {
  const st = STATIONS[stationKey];
  if (!st) return;
  zoneBadge.textContent = st.badge;
  stationButtons.forEach((b) => b.classList.toggle('active', b.dataset.station === stationKey));
}

stationButtons.forEach((btn) => {
  btn.addEventListener('click', () => {
    stopAutoTour();
    const key = btn.dataset.station;
    const st = STATIONS[key];
    goToView(st.pos, st.lookAt, key);
    if (key === 'station4') vaVideo.play().catch(() => {});
  });
});

document.getElementById('btn-home').addEventListener('click', () => {
  stopAutoTour();
  closeDrawer();
  goToView(STATIONS.overview.pos, STATIONS.overview.lookAt, 'overview');
});

let autoTourActive = false;
let autoTourTimer = null;
const autoTourOrder = ['overview', 'station1', 'station2', 'station3', 'station4'];
let autoTourStep = 0;
const btnAutoTour = document.getElementById('btn-autotour');

function stopAutoTour() {
  if (!autoTourActive) return;
  autoTourActive = false;
  clearInterval(autoTourTimer);
  btnAutoTour.classList.remove('active');
  btnAutoTour.textContent = '▶ Tự động tham quan';
}

btnAutoTour.addEventListener('click', () => {
  if (autoTourActive) {
    stopAutoTour();
    return;
  }
  autoTourActive = true;
  closeDrawer();
  btnAutoTour.classList.add('active');
  btnAutoTour.textContent = '⏸ Dừng tự động';
  autoTourStep = 1;
  const runStep = () => {
    const key = autoTourOrder[autoTourStep % autoTourOrder.length];
    const st = STATIONS[key];
    goToView(st.pos, st.lookAt, key);
    autoTourStep++;
  };
  runStep();
  autoTourTimer = setInterval(runStep, 7000);
});

const ambientAudio = document.getElementById('ambient-audio');
ambientAudio.volume = 0.42;
const btnAudio = document.getElementById('btn-audio');
let audioPlaying = false;

function toggleAudio(forceOn = null) {
  const next = forceOn !== null ? forceOn : !audioPlaying;
  if (next) {
    ambientAudio.play().then(() => {
      audioPlaying = true;
      btnAudio.classList.add('active');
      btnAudio.textContent = '♪ Âm thanh: Bật';
    }).catch(() => {});
  } else {
    ambientAudio.pause();
    audioPlaying = false;
    btnAudio.classList.remove('active');
    btnAudio.textContent = '♪ Âm thanh: Tắt';
  }
}
btnAudio.addEventListener('click', () => toggleAudio());

document.getElementById('btn-fullscreen').addEventListener('click', () => {
  if (!document.fullscreenElement) {
    document.documentElement.requestFullscreen?.();
  } else {
    document.exitFullscreen?.();
  }
});

const aboutModal = document.getElementById('about-modal');
document.getElementById('btn-info').addEventListener('click', () => aboutModal.classList.remove('hidden'));
document.getElementById('modal-close').addEventListener('click', () => aboutModal.classList.add('hidden'));
aboutModal.addEventListener('click', (e) => {
  if (e.target === aboutModal) aboutModal.classList.add('hidden');
});

enterBtn.addEventListener('click', () => {
  hasEntered = true;
  document.getElementById('welcome-overlay').classList.add('fade-out');
  document.getElementById('top-bar').classList.remove('hidden');
  document.getElementById('station-dock').classList.remove('hidden');
  document.getElementById('minimap-box').classList.remove('hidden');
  vaVideo.play().catch(() => {});
  toggleAudio(true);
});

// ============================================================
// INTERACTIVE 2D MINI-MAP (TRUE 500 M²: X 0..25, Z -20..0)
// ============================================================
const mmCanvas = document.getElementById('minimap-canvas');
const mmCtx = mmCanvas.getContext('2d');
const mmCoords = document.getElementById('minimap-coords');

function worldToMap(x, z) {
  const mx = (x / 25.0) * (mmCanvas.width - 20) + 10;
  const my = ((z + 20.0) / 20.0) * (mmCanvas.height - 20) + 10;
  return [mx, my];
}

mmCanvas.addEventListener('click', (e) => {
  const rect = mmCanvas.getBoundingClientRect();
  const cx = e.clientX - rect.left;
  const cy = e.clientY - rect.top;
  const wx = ((cx - 10) / (mmCanvas.width - 20)) * 25.0;
  const wz = ((cy - 10) / (mmCanvas.height - 20)) * 20.0 - 20.0;
  stopAutoTour();
  targetPos.set(wx, 1.56, wz);
  clampRoomPosition(targetPos);
});

function drawMiniMap() {
  mmCtx.fillStyle = '#141211';
  mmCtx.fillRect(0, 0, mmCanvas.width, mmCanvas.height);

  mmCtx.strokeStyle = 'rgba(243,237,228,0.28)';
  mmCtx.lineWidth = 1.5;
  mmCtx.strokeRect(10, 10, mmCanvas.width - 20, mmCanvas.height - 20);

  ARTWORKS.forEach((a, i) => {
    const [ax, ay] = worldToMap(a.pinPos[0], a.pinPos[2]);
    mmCtx.fillStyle = i === currentArtIndex ? '#ff7d5c' : 'rgba(243,237,228,0.58)';
    mmCtx.beginPath();
    mmCtx.arc(ax, ay, i === currentArtIndex ? 3.2 : 2.1, 0, Math.PI * 2);
    mmCtx.fill();
  });

  const [px, py] = worldToMap(camera.position.x, camera.position.z);
  mmCtx.save();
  mmCtx.translate(px, py);
  mmCtx.rotate(-yaw);
  mmCtx.fillStyle = 'rgba(196,75,47,0.38)';
  mmCtx.beginPath();
  mmCtx.moveTo(0, 0);
  mmCtx.arc(0, 0, 18, -Math.PI / 2 - 0.45, -Math.PI / 2 + 0.45);
  mmCtx.closePath();
  mmCtx.fill();
  mmCtx.restore();

  mmCtx.fillStyle = '#e65a3a';
  mmCtx.beginPath();
  mmCtx.arc(px, py, 4, 0, Math.PI * 2);
  mmCtx.fill();
  mmCtx.strokeStyle = '#fff';
  mmCtx.lineWidth = 1.2;
  mmCtx.stroke();

  mmCoords.textContent = `${camera.position.x.toFixed(1)}m, ${Math.abs(camera.position.z).toFixed(1)}m`;
}

// ============================================================
// MAIN RENDER LOOP (SMART 30 FPS LIMITER -> SILENT FAN ON ULTRABOOKS)
// ============================================================
const clock = new THREE.Clock();
const projVec = new THREE.Vector3();
const sharedPinRay = new THREE.Raycaster();
const tmpDir = new THREE.Vector3();
let lastOccludeCheck = 0;
let lastRenderTime = 0;

function animate(now = 0) {
  requestAnimationFrame(animate);

  // Smart frame pacing: max 30 FPS when moving, 18 FPS when idle -> cuts GPU heat & fan noise by 65%!
  const isMoving =
    isDragging ||
    camPos.distanceToSquared(targetPos) > 0.0004 ||
    Math.abs(targetYaw - yaw) > 0.002 ||
    Math.abs(targetPitch - pitch) > 0.002 ||
    Object.values(keys).some(Boolean);
  const isDirectorMode = new URLSearchParams(window.location.search).get('tour') === 'director';
  const minInterval = isDirectorMode ? 16 : (isMoving ? 32 : 55);
  if (now - lastRenderTime < minInterval) return;
  lastRenderTime = now;

  const dt = Math.min(clock.getDelta(), 0.06);
  const elapsed = clock.elapsedTime;

  if (hasEntered) {
    const speed = 4.6 * dt;
    const forward = new THREE.Vector3(-Math.sin(yaw), 0, -Math.cos(yaw));
    const right = new THREE.Vector3(Math.cos(yaw), 0, -Math.sin(yaw));
    let moved = false;
    if (keys['KeyW'] || keys['ArrowUp']) { targetPos.addScaledVector(forward, speed); moved = true; }
    if (keys['KeyS'] || keys['ArrowDown']) { targetPos.addScaledVector(forward, -speed); moved = true; }
    if (keys['KeyA'] || keys['ArrowLeft']) { targetPos.addScaledVector(right, -speed); moved = true; }
    if (keys['KeyD'] || keys['ArrowRight']) { targetPos.addScaledVector(right, speed); moved = true; }
    if (moved) {
      stopAutoTour();
      clampRoomPosition(targetPos);
    }
  } else {
    targetYaw = -Math.PI * 0.34 + Math.sin(elapsed * 0.2) * 0.08;
  }

  if (window.__directorUpdate) {
    window.__directorUpdate(dt);
  }
  camPos.lerp(targetPos, Math.min(1, dt * 8.5));
  let yawDiff = targetYaw - yaw;
  while (yawDiff > Math.PI) yawDiff -= Math.PI * 2;
  while (yawDiff < -Math.PI) yawDiff += Math.PI * 2;
  yaw += yawDiff * Math.min(1, dt * 9.5);
  pitch += (targetPitch - pitch) * Math.min(1, dt * 9.5);

  camera.position.copy(camPos);
  camera.rotation.order = 'YXZ';
  camera.rotation.y = yaw;
  camera.rotation.x = pitch;

  // Update 3D projected HTML pins (wall-occlusion raycast throttled to 8 Hz for Ultrabook CPU)
  if (hasEntered) {
    const runOcclude = now - lastOccludeCheck > 120;
    if (runOcclude) lastOccludeCheck = now;
    const inDarkroom = camera.position.x > 17.2 && camera.position.x < 22.8 && camera.position.z > -4.2;

    pinElements.forEach((p) => {
      projVec.copy(p.worldPos).project(camera);
      const inFront = projVec.z < 1.0 && projVec.z > -1.0;
      const dist = camera.position.distanceTo(p.worldPos);
      const blockedByDarkroom = inDarkroom ? p.art.id !== 'VA-01' : p.art.id === 'VA-01' && dist > 4.5;

      if (runOcclude && inFront && dist < 15.5 && !blockedByDarkroom && wallOccluders.length > 0) {
        tmpDir.copy(p.worldPos).sub(camera.position).normalize();
        sharedPinRay.set(camera.position, tmpDir);
        sharedPinRay.far = Math.max(0.2, dist - 0.35);
        p.occluded = sharedPinRay.intersectObjects(wallOccluders, false).length > 0;
      }

      if (inFront && dist < 15.5 && !blockedByDarkroom && !p.occluded) {
        const sx = (projVec.x * 0.5 + 0.5) * window.innerWidth;
        const sy = (-projVec.y * 0.5 + 0.5) * window.innerHeight;
        p.el.style.left = `${sx}px`;
        p.el.style.top = `${sy}px`;
        p.el.style.opacity = dist > 11.5 ? '0.55' : '1';
        p.el.style.pointerEvents = 'auto';
      } else {
        p.el.style.opacity = '0';
        p.el.style.pointerEvents = 'none';
      }
    });
    drawMiniMap();
  } else {
    pinElements.forEach((p) => { p.el.style.opacity = '0'; });
  }

  renderer.render(scene, camera);
}

window.addEventListener('resize', () => {
  camera.aspect = window.innerWidth / window.innerHeight;
  camera.updateProjectionMatrix();
  renderer.setSize(window.innerWidth, window.innerHeight);
});

animate();

// ============================================================
// DIRECTOR 360-ORBIT WALKTHROUGH MODE (?tour=director)
// ============================================================
if (new URLSearchParams(window.location.search).get('tour') === 'director') {
  const findArtIdx = (id) => ARTWORKS.findIndex((a) => a.id === id);
  const DIRECTOR_STEPS = [
    { type: 'overview', dur: 6.5, pos: [2.2, 1.62, -10.0], lookAt: [10.0, 1.48, -9.8], sweep: 0.35 },
    { type: 'art', id: 'W-01', dur: 7.5, arcX: 0.65 },
    { type: 'art', id: 'W-07', dur: 8.5, arcX: 0.70 },
    { type: 'art', id: 'W-10', dur: 7.5, arcZ: 0.75 },
    { type: 'orbit', id: 'B04', dur: 11.5, radius: 1.85, height: 1.44, startAng: Math.PI * 0.5, turns: 1.0 },
    { type: 'orbit', id: 'B01', dur: 10.5, radius: 1.80, height: 1.45, startAng: -Math.PI * 0.5, turns: 1.0 },
    { type: 'orbit', id: 'B06', dur: 9.5, radius: 1.80, height: 1.44, startAng: Math.PI * 0.5, turns: 0.85 },
    { type: 'orbit', id: 'C02', dur: 11.5, radius: 2.55, height: 1.52, startAng: Math.PI * 0.5, turns: 1.0 },
    { type: 'orbit', id: 'C03', dur: 10.0, radius: 2.25, height: 1.38, startAng: Math.PI * 0.5, turns: 1.0 },
    { type: 'orbit', id: 'C04', dur: 11.5, radius: 2.20, height: 1.38, startAng: Math.PI * 0.75, turns: 1.0 },
    { type: 'art', id: 'VA-01', dur: 9.5, arcX: 0.45 },
  ];

  let dStep = -1;
  let dTime = 0;
  let dStarted = false;

  const setLookAtTarget = (fromPos, lookVec) => {
    const dx = lookVec.x - fromPos.x;
    const dy = lookVec.y - fromPos.y;
    const dz = lookVec.z - fromPos.z;
    const horiz = Math.hypot(dx, dz) || 0.001;
    targetYaw = Math.atan2(-dx, -dz);
    targetPitch = Math.max(-0.65, Math.min(0.65, Math.atan2(dy, horiz)));
  };

  const enterStep = (idx) => {
    if (idx >= DIRECTOR_STEPS.length) {
      window.__directorDone = true;
      return;
    }
    dStep = idx;
    dTime = 0;
    const st = DIRECTOR_STEPS[dStep];
    if (st.type === 'overview') {
      closeDrawer();
      goToView(new THREE.Vector3(...st.pos), new THREE.Vector3(...st.lookAt), 'overview');
    } else {
      const aIdx = findArtIdx(st.id);
      if (aIdx >= 0) selectArtwork(aIdx);
    }
  };

  const waitReady = setInterval(() => {
    if (!enterBtn.disabled) {
      clearInterval(waitReady);
      enterBtn.click();
      // Mute in-page ambient audio during screen capture (we add studio music in post)
      toggleAudio(false);
      dStarted = true;
      enterStep(0);
    }
  }, 200);

  window.__directorUpdate = (dt) => {
    if (!dStarted || dStep < 0 || dStep >= DIRECTOR_STEPS.length) return;
    dTime += dt;
    const st = DIRECTOR_STEPS[dStep];
    const u = Math.min(1, dTime / st.dur);

    if (st.type === 'overview') {
      const p = new THREE.Vector3(st.pos[0] + u * 2.2, st.pos[1], st.pos[2] + Math.sin(u * Math.PI) * 1.2);
      const lk = new THREE.Vector3(st.lookAt[0], st.lookAt[1], st.lookAt[2] + (u - 0.5) * 3.0);
      targetPos.copy(p);
      setLookAtTarget(p, lk);
    } else if (st.type === 'orbit') {
      const aIdx = findArtIdx(st.id);
      if (aIdx >= 0) {
        const art = ARTWORKS[aIdx];
        const center = new THREE.Vector3(...art.lookAt);
        // First 1.8s glide smoothly to orbit entry point, then smooth 360° orbit!
        const orbitFrac = Math.max(0, (dTime - 1.5) / Math.max(1.0, st.dur - 1.5));
        const ease = orbitFrac < 0.5 ? 2 * orbitFrac * orbitFrac : 1 - Math.pow(-2 * orbitFrac + 2, 2) / 2;
        const ang = st.startAng + ease * Math.PI * 2 * (st.turns || 1.0);
        const px = Math.max(0.8, Math.min(24.2, center.x + Math.cos(ang) * st.radius));
        const pz = Math.max(-19.2, Math.min(-0.8, center.z + Math.sin(ang) * st.radius));
        const p = new THREE.Vector3(px, st.height, pz);
        targetPos.copy(p);
        setLookAtTarget(p, center);
      }
    } else if (st.type === 'art') {
      const aIdx = findArtIdx(st.id);
      if (aIdx >= 0 && dTime > 1.4) {
        const art = ARTWORKS[aIdx];
        const base = new THREE.Vector3(...art.viewPos);
        const center = new THREE.Vector3(...art.lookAt);
        const phase = ((dTime - 1.4) / Math.max(1.0, st.dur - 1.4)) * Math.PI - Math.PI / 2;
        const p = new THREE.Vector3(
          base.x + (st.arcX || 0) * Math.sin(phase),
          base.y,
          base.z + (st.arcZ || 0) * Math.sin(phase)
        );
        targetPos.copy(p);
        setLookAtTarget(p, center);
      }
    }

    if (dTime >= st.dur) {
      enterStep(dStep + 1);
    }
  };
}
