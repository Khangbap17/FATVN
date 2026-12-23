const MANUAL_DATA = [
  {
    id: 101,
    code: "FAT-VISION-01",
    pdf: "FAT_bEGL_Vision_Manual.pdf",
    title_vi: "FAT bEGL Vision Manual - Phần 1: Tổng quan & Cấu trúc chương trình (JFATComm, Grabber, PatternMaker, Aurora)",
    title_ko: "FAT bEGL Vision 매뉴얼 - 1부: 개요 및 프로그램 구조 (JFATComm, Grabber, PatternMaker, Aurora)",
    content_vi: "1. CẤU TRÚC 4 CHƯƠNG TRÌNH CON (Chạy đồng thời):\n- JFATComm.exe (D:\\Alignment\\JFatcomm\\JFatcomm.exe): Giao tiếp giữa Vision <-> PLC.\n- Grabber.exe (D:\\Alignment\\Grabber\\IPC_Grabber.exe): Thu nhận hình ảnh từ Camera.\n- PatternMaker.exe (D:\\Alignment\\ModelMaker\\PatternMaker.exe): Tạo hoặc chỉnh sửa Mark dùng cho Align.\n- Aurora.exe (D:\\Alignment\\Aurora.exe): Chương trình Align chính (chạy thủ công qua Alignment.exe trên Desktop).\n\n2. BẢNG ĐIỀU KHIỂN CHÍNH (MAIN TILE):\n- Model: Hiển thị số và tên model (nhấp nháy đỏ nếu lệch số model với PLC).\n- Load / Save / Setup: Quản lý model, lưu trạng thái, cài đặt Delay (Target/Align/Calibration Delay), Retry Count.\n- Login mặc định: ID: admin / PW: qhdks.\n\n3. THANH CHỨC NĂNG DƯỚI (UNDER BAR):\n- Main, Alarm, Align Offset History, AlignerLogView, LockScreen, Desktop, EXIT (tự động backup model khi thoát).",
    content_ko: "1. 4개 서브 프로그램 구조 (동시 실행 필수):\n- JFATComm.exe (D:\\Alignment\\JFatcomm\\JFatcomm.exe): Vision <-> PLC 통신 담당.\n- Grabber.exe (D:\\Alignment\\Grabber\\IPC_Grabber.exe): 카메라 영상 취득.\n- PatternMaker.exe (D:\\Alignment\\ModelMaker\\PatternMaker.exe): Align용 마크 생성 및 수정.\n- Aurora.exe (D:\\Alignment\\Aurora.exe): 메인 Align 프로그램 (수동 실행 시 바탕화면 Alignment.exe 실행).\n\n2. 메인 제어판 (MAIN TILE):\n- Model: 현재 모델 번호 및 이름 표시 (PLC와 불일치 시 빨간색 점멸 경고).\n- Load / Save / Setup: 모델 관리, 저장, Delay 설정(Target/Align/Calibration), Retry Count 설정.\n- 기본 로그인: ID: admin / PW: qhdks.\n\n3. 하단 기능 바 (UNDER BAR):\n- Main, Alarm, Align Offset History, AlignerLogView, LockScreen, Desktop, EXIT (종료 시 자동 백업)."
  },
  {
    id: 102,
    code: "FAT-VISION-02",
    pdf: "FAT_bEGL_Vision_Manual.pdf",
    title_vi: "FAT bEGL Vision Manual - Phần 2: Aligner, Edge Mode / Mark Mode & Pattern Dialog",
    title_ko: "FAT bEGL Vision 매뉴얼 - 2부: Aligner, Edge/Mark 모드 및 Pattern Dialog",
    content_vi: "1. CHẾ ĐỘ ALIGN:\n- Edge Mode: Tìm Mark trước, sau đó tìm 1 điểm Edge X và 1 điểm Edge Y theo Offset để tính giao điểm (dấu cộng xanh lá = vị trí hiện tại; dấu cộng tím = Target chuẩn).\n- Mark Mode: Dùng trực tiếp tọa độ tâm Mark từ 4 View để tính Align.\n\n2. KHU VỰC CẤU HÌNH:\n- TOL: Dung sai cho phép (X, Y, T).\n- DEV: Sai lệch thực tế khi nhấn Align Start.\n- Offset: Nhập bù thủ công khi DEV vượt TOL.\n- Twist: Giá trị DEV của Target khi Object Align.\n\n3. PATTERN DIALOG & PATTERN MAKER:\n- Accept <= Score: Tỷ lệ khớp tối thiểu (Accept) và tỷ lệ chọn cuối cùng (Score).\n- Contrast: Độ tương phản sáng/tối; Scale (ví dụ 99/101 = ±1%); Angle (ví dụ -1/1 = ±1°).\n- Edge Control: HalfPixel (làm mượt biên), Offset (X+/Y-), Polarity (DarkToLight / LightToDark), SearchDirection (0°, 90°, 180°, 270°).\n- Pattern Maker: Dùng Shape Tools (Rect, Ellipse, Cross, Pipe, Ring, Tetra, Round) với thuộc tính Black/White và Show/Hide. Giữ Alt + kéo ô vuông nhỏ để liên kết (link) các Layer.",
    content_ko: "1. ALIGN 모드:\n- Edge Mode: 먼저 Mark를 찾은 후 설정된 Offset에 따라 Edge X, Y를 찾아 교차점 계산 (초록색 십자 = 현재 위치, 보라색 십자 = 기준 Target).\n- Mark Mode: 4개 View의 Mark 중심 좌표를 직접 사용하여 Align 계산.\n\n2. 설정 영역:\n- TOL: 현재 모델의 허용 공차 (X, Y, T).\n- DEV: Align Start 시 현재 편차 표시.\n- Offset: DEV가 TOL 초과 시 수동 보정값 입력.\n- Twist: Object Align 시 Target의 DEV 값 표시.\n\n3. PATTERN DIALOG & PATTERN MAKER:\n- Accept <= Score: 최소 매칭률(Accept) 및 최종 확정 매칭률(Score).\n- Contrast: 명암 대비; Scale (예: 99/101 = ±1%); Angle (예: -1/1 = ±1°).\n- Edge Control: HalfPixel(에지 스무딩), Offset(X+/Y-), Polarity, SearchDirection(0°, 90°, 180°, 270°).\n- Pattern Maker: Shape Tools(Rect, Ellipse, Cross, Pipe, Ring, Tetra, Round)와 Black/White, Show/Hide 속성 사용. Alt 키를 누른 채 작은 네모를 드래그하여 Layer 결합."
  },
  {
    id: 103,
    code: "FAT-VISION-03",
    pdf: "FAT_bEGL_Vision_Manual.pdf",
    title_vi: "FAT bEGL Vision Manual - Phần 3: Config, Verify Mode, Maintenance & Lý thuyết Align",
    title_ko: "FAT bEGL Vision 매뉴얼 - 3부: Config, Verify 모드, 유지보수 및 Align 이론",
    content_vi: "1. CONFIG & CALIBRATION:\n- Cal (um/Pixel): Trục X phải là dương (+), trục Y phải là âm (-).\n- Mark Distance (mm): Nhập khoảng cách thực tế giữa các Mark rồi nhấn 'Apply the distance value between'.\n- Length Limit(Align) & Part Length Limit: Chặn Align nếu kích thước đo sai lệch vượt ngưỡng (báo lỗi Length Limit NG).\n- Change Direction: Giữ phím Alt + nhấp chuột để đổi chiều Offset Direction.\n\n2. VERIFY MODE (Xử lý khi Align NG):\n- Tự động giảm 1/2 giá trị Accept, Score, Contrast tạm thời một lần (Verify Find) hoặc tích chọn nút 'M' để kéo thủ công Mark Center rồi nhấn Retry.\n\n3. MAINTENANCE (Kiểm tra kết nối):\n- Vision <-> PLC: Kiểm tra đèn nhấp nháy trên JFATComm.exe (nhấn Close -> Open nếu chậm/đứng), kiểm tra cáp LAN và MELSEC.\n- PC <-> Camera: Kiểm tra Log 'Open Grabber' trên IPC_Grabber.exe. Đặt IP tĩnh theo quy tắc 3 số đầu trùng nhau: Camera 1 (PC: 169.254.1.2 / Cam: 169.254.1.3), Camera 2 (169.254.2.x), Camera 3 (169.254.3.x), Subnet Mask: 255.255.255.0.\n\n4. LÝ THUYẾT ALIGN:\n- Dx, Dy: Sai lệch X, Y từ tâm; Dt: Sai lệch góc.\n- Ex, Ey: Lượng cần hiệu chỉnh X, Y (gồm cả góc xoay); E = sqrt(Ex^2 + Ey^2).\n- S1, S2: Sai số kích thước (Size error) từ Camera 1 và 2.",
    content_ko: "1. CONFIG & CALIBRATION:\n- Cal (um/Pixel): X축은 양수(+), Y축은 음수(-)여야 합니다.\n- Mark Distance (mm): 제품상 Mark 간 실제 거리를 입력 후 'Apply the distance value between' 클릭.\n- Length Limit(Align) & Part Length Limit: 측정 길이가 허용 범위 초과 시 Length Limit NG 발생.\n- Change Direction: Alt 키를 누른 상태에서 클릭하여 Offset Direction 변경.\n\n2. VERIFY MODE (Align NG 수동 처리):\n- 일회성 절반 값(Accept, Score, Contrast 50% 감소)으로 재검색(Verify Find)하거나, 'M' 버튼 체크 후 마우스로 Mark Center를 이동하여 Retry 실행.\n\n3. MAINTENANCE (통신 및 카메라 점검):\n- Vision <-> PLC: JFATComm.exe의 점멸 속도 확인 (느릴 경우 Close -> Open 재연결), LAN 케이블 및 MELSEC 설정 확인.\n- PC <-> Camera: IPC_Grabber.exe의 'Open Grabber' 로그 확인. IP 앞 3자리 일치 필수: Camera 1 (PC: 169.254.1.2 / Cam: 169.254.1.3), Camera 2 (169.254.2.x), Camera 3 (169.254.3.x), Subnet Mask: 255.255.255.0.\n\n4. ALIGN 이론:\n- Dx, Dy: 중심 기준 X, Y 편차; Dt: 각도 편차.\n- Ex, Ey: 회전각을 포함한 X, Y 보정량; E = sqrt(Ex^2 + Ey^2).\n- S1, S2: Camera 1, 2에서 측정된 크기 오차(Size error)."
  },
  {
    id: 104,
    code: "JFATCOMM-SOP",
    pdf: "JFatComm_Manual.pdf",
    title_vi: "Hướng dẫn sử dụng phần mềm truyền thông JFatComm (Ver 2024.10.10)",
    title_ko: "통신 프로그램 JFatComm 사용 설명서 (Ver 2024.10.10)",
    content_vi: "1. NETWORK METHOD & SETTING:\n- Socket: Truyền dữ liệu giữa 2 PC (IP/Port mặc định 127.0.0.1 : 3000, chọn Server hoặc Client).\n- PLC Melsec: Truyền dữ liệu giữa PC và PLC (cài đặt Station Number khớp Communication Setup Utility).\n- Internal: Giao tiếp nội bộ giữa các chương trình trên cùng 1 PC.\n- Mnetg: Truyền qua cáp quang (cài đặt CH và Network).\n\n2. SEQUENCE EDITOR:\n- Command: Input (vùng đọc từ PLC, tạo file CommRead??) / Output (vùng ghi từ PC, tạo file CommWrite??) lưu tại thư mục Share File Location (VD: D:\\Alignment\\JFatcomm).\n- Start Address & Size: Địa chỉ bắt đầu (ZR hoặc D) và kích thước vùng nhớ tính theo Word (VD: Start ZR3000, Size 200 -> ZR3000 ~ ZR3199).\n\n3. SEQUENCE GROUP & DATA TYPE:\n- Add Seq / Del Seq: Thêm/xóa tín hiệu vào bảng INPUT/OUTPUT.\n- Add Group / Copy Group: Chia nhóm theo từng Aligner (VD: Size 200 chia cho 4 Aligner thì mỗi Aligner chiếm Size 50).\n- Kiểu dữ liệu (Type): Bit (1 bit: 0/1), Byte (8 bit: -128~127), Word (16 bit: -32,768~32,767), DWord (32 bit = 2 Word: -2,147,483,648~2,147,483,647).",
    content_ko: "1. NETWORK METHOD & SETTING:\n- Socket: 두 PC 간 데이터 통신 (기본 IP/Port 127.0.0.1 : 3000, Server 또는 Client 선택).\n- PLC Melsec: PC와 PLC 간 통신 (Communication Setup Utility와 동일한 Station Number 설정).\n- Internal: 동일 PC 내 프로그램 간 내부 통신.\n- Mnetg: 광케이블 통신 (CH 및 Network 번호 설정).\n\n2. SEQUENCE EDITOR:\n- Command: Input (PLC 읽기 영역 -> CommRead?? 파일 생성) / Output (PC 쓰기 영역 -> CommWrite?? 파일 생성), Share File Location 경로에 저장.\n- Start Address & Size: 시작 주소(ZR 또는 D) 및 Word 단위 크기 설정 (예: ZR3000, Size 200 -> ZR3000 ~ ZR3199).\n\n3. SEQUENCE GROUP & DATA TYPE:\n- Add Seq / Del Seq: INPUT/OUTPUT 리스트에 항목 추가 및 삭제.\n- Add Group / Copy Group: Aligner별 그룹 분할 (예: 총 Size 200, Aligner 4대인 경우 각 Aligner당 Size 50 할당).\n- 데이터 타입 (Type): Bit (1Bit: 0, 1), Byte (8Bit: -128~127), Word (16Bit: -32,768~32,767), DWord (32Bit = 2Word: -2,147,483,648~2,147,483,647)."
  },
  {
    id: 105,
    code: "VISIONPRO-01",
    pdf: "Cognex_VisionPro_Manual.pdf",
    title_vi: "Tài liệu lập trình Cognex VisionPro - Phần 1: Cài đặt & Cấu trúc QuickBuild",
    title_ko: "Cognex VisionPro 프로그래밍 매뉴얼 - 1부: 설치 및 QuickBuild 구조",
    content_vi: "1. TỔNG QUAN & CÀI ĐẶT VISIONPRO (Ver 9.0):\n- Cognex tập trung vào 3 nhóm: Machine Vision, Machine Vision Sensors, Industrial Barcode Readers.\n- Cài đặt: Chạy setup.exe -> Chọn Install -> Bỏ qua lỗi VC++2005 nếu có (nhấn Yes) -> I accept -> Điền User/Org -> Mục Optional Features và Measurement Computing Driver chọn 'This feature will be installed on local hard drive' -> Hoàn tất cài đặt Cognex x64 Drivers 5.9.\n\n2. CẤU TRÚC ĐỐI TƯỢNG QUICKBUILD:\n- Application (.vpp): Lưu trữ một hoặc nhiều Job và cài đặt hệ thống (phím Run trên Application chạy tất cả các Job).\n- Job (.vpp): Chứa Image Source (Camera hoặc thư mục ảnh mẫu C:\\Program Files\\Cognex\\VisionPro\\Images) và các Vision Tools.\n- Tool: Các công cụ xử lý ảnh độc lập (gồm Train Params, Train Region & Origin, Run Params, Search Region, Graphics, Results).",
content_ko: "1. 개요 및 VISIONPRO 설치 (Ver 9.0):\n- Cognex 3대 핵심 분야: Machine Vision, Machine Vision Sensors, Industrial Barcode Readers.\n- 설치 순서: setup.exe 실행 -> Install -> VC++2005 경고 시 Yes -> 라이선스 동의 -> 사용자 정보 입력 -> Optional Features 및 Measurement Computing Driver에서 'This feature will be installed on local hard drive' 선택 -> Cognex x64 Drivers 5.9 설치 완료.\n\n2. QUICKBUILD 객체 구조:\n- Application (.vpp): 하나 이상의 Job과 시스템 설정 저장 (Application의 Run 버튼은 모든 Job 동시 실행).\n- Job (.vpp): Image Source(카메라 또는 샘플 이미지 폴더 C:\Program Files\Cognex\VisionPro\Images)와 Vision Tools 포함.\n- Tool: 개별 영상 처리 도구 (Train Params, Train Region & Origin, Run Params, Search Region, Graphics, Results 탭 구성)."
},
{
id: 106,
code: "VISIONPRO-02",
pdf: "Cognex_VisionPro_Manual.pdf",
title_vi: "Tài liệu lập trình Cognex VisionPro - Phần 2: Nhóm Tool cơ bản (Calibration, PMAlign, Blob, PatInspect)",
title_ko: "Cognex VisionPro 프로그래밍 매뉴얼 - 2부: 기본 툴 그룹 (Calibration, PMAlign, Blob, PatInspect)",
content_vi: "1. CALIBRATION & FIXTURING:\n- CogCalibCheckerboardTool: Hiệu chuẩn biến dạng ống kính bằng bảng ô vuông đen/trắng xen kẽ (tỷ lệ ô 0.90~1.10, tối thiểu 9 ô đầy đủ, mỗi ô >= 15x15 pixel) để đổi Pixel sang mm/inch.\n- CogCalibNPointToNPointTool: Hiệu chuẩn bằng các cặp điểm tương ứng giữa ảnh và tọa độ thực (chiếm 50-70% FOV).\n- CogFixtureTool: Tạo hệ tọa độ cố định bám theo vật thể khi vật thể dịch chuyển/xoay.\n\n2. NHÓM TOOL TÌM KIẾM & KIỂM TRA:\n- CogPMAlignTool: Nhận dạng, định vị vật thể bất kể dịch chuyển/xoay (Train mẫu -> chỉnh góc Angle trong Run Params -> mở rộng Search Region).\n- CogCNLSearchTool & CogSearchMaxTool: Tìm kiếm đặc điểm theo mẫu Train, hỗ trợ thay đổi độ sáng tuyến tính/phi tuyến tính.\n- CogFindLineTool: Tìm đường cạnh bằng thước cặp (Caliper).\n- CogBlobTool: Phân tích nhóm pixel theo ngưỡng xám, trả về Area, Center of Mass (CM), Perimeter, Principal Axes (PA).\n- CogPatInspectTool: Phát hiện khiếm khuyết (thừa/thiếu/lộn xộn) bằng cách so sánh ảnh thực tế với ảnh mẫu đã Train.",
content_ko: "1. CALIBRATION & FIXTURING:\n- CogCalibCheckerboardTool: 흑백 체크무늬 보드(종횡비 0.90~1.10, 최소 9개 이상 완전한 사각형, 각 15x15 픽셀 이상)를 이용해 렌즈 왜곡 보정 및 Pixel을 mm/inch로 변환.\n- CogCalibNPointToNPointTool: 영상 좌표와 실제 좌표의 대응점 쌍을 이용한 캘리브레이션 (FOV의 50~70% 영역 권장).\n- CogFixtureTool: 대상체의 이동 및 회전에 따라 기준 좌표계를 고정/추종.\n\n2. 검색 및 검사 툴:\n- CogPMAlignTool: 이동/회전하는 물체의 위치 및 각도 인식 (Train 후 Run Params에서 Angle 범위 및 Search Region 설정).\n- CogCNLSearchTool & CogSearchMaxTool: 학습된 패턴 특징 검색 (선형/비선형 조명 변화 지원).\n- CogFindLineTool: 캘리퍼(Caliper) 영역 내 에지 직선 검출.\n- CogBlobTool: 그레이스케일 임계값 기반 객체 검출 (Area, 무게중심 CM, 둘레 Perimeter, 주축 PA 반환).\n- CogPatInspectTool: 학습된 기준 이미지와 실시간 이미지를 비교하여 결함(누락/과잉/오염) 검출."
},
{
id: 107,
code: "VISIONPRO-03",
pdf: "Cognex_VisionPro_Manual.pdf",
title_vi: "Tài liệu lập trình Cognex VisionPro - Phần 3: Truyền thông TCP/IP & Lập trình C# Script",
title_ko: "Cognex VisionPro 프로그래밍 매뉴얼 - 3부: TCP/IP 통신 및 C# 스크립트 실습",
content_vi: "1. TRUYỀN THÔNG TCP/IP TRONG QUICKBUILD:\n- Vào Configure Communications Explorer -> TCP/IP -> Add Server (hoặc Client).\n- Cấu hình: Encoder: ASCII, Output Terminator: Carriage Return and New Line, Output Delimiter: Comma, IP: 0.0.0.0 (hoặc 127.0.0.1 khi test nội bộ), Port: 5001.\n- Tab Formatting: Chọn Owner là Job -> Add Field cần gửi (VD: LineResult.GetString()). Bật Configure -> Online: I/O enabled và dùng phần mềm Hercules (TCP Client) để test nhận chuỗi dữ liệu.\n\n2. LẬP TRÌNH C# ADVANCED SCRIPT:\n- Chuyển đổi Radian sang Độ: Dùng Cognex.VisionPro.CogMisc.RadToDeg(rad).\n- Lưu ảnh NG tự động: Add thư viện Cognex.VisionPro.ImageFile.dll -> Kiểm tra điều kiện pmStatus.Result != CogToolResultConstants.Accept -> Dùng CogImageFileBMP ghi file .bmp kèm timestamp theo ngày vào ổ D.\n- Tính khoảng cách 2 điểm: Lấy tọa độ tâm từ 2 CogPMAlignTool -> Tính khoảng cách Pixel -> Nhân hệ số Calibration ra mm -> So sánh Min/Max để xuất OK/NG.",
content_ko: "1. QUICKBUILD TCP/IP 통신:\n- Configure Communications Explorer -> TCP/IP -> Add Server (또는 Client) 선택.\n- 통신 설정: Encoder: ASCII, Output Terminator: Carriage Return and New Line, Output Delimiter: Comma, IP: 0.0.0.0 (로컬 테스트 시 127.0.0.1), Port: 5001.\n- Formatting 탭: Owner Job 선택 -> 전송할 Field 추가 (예: LineResult.GetString()). Online: I/O enabled 전환 후 Hercules(TCP Client)로 데이터 수신 테스트.\n\n2. C# ADVANCED SCRIPT 실습:\n- 라디안(Radian) -> 도(Degree) 변환: Cognex.VisionPro.CogMisc.RadToDeg(rad) 함수 사용.\n- NG 이미지 자동 저장: Cognex.VisionPro.ImageFile.dll 참조 추가 -> pmStatus.Result != CogToolResultConstants.Accept 조건 시 CogImageFileBMP로 날짜별 폴더에 타임스탬프 .bmp 파일 저장.\n- 두 점 사이 거리 계산: 2개의 CogPMAlignTool 중심 좌표 추출 -> 픽셀 거리 계산 -> Calibration 계수를 곱해 mm로 변환 후 Min/Max 기준과 비교하여 OK/NG 판정."
}
];

---

### Bước 2: Cập nhật `app.js` (Hiển thị nút mở file PDF gốc có đầy đủ hình ảnh)
Bạn mở file **`app.js`** trên GitHub > bấm **Edit (cây bút)** > nhấn `Ctrl + A` xóa hết nội dung cũ và dán đoạn code này vào, sau đó bấm **Commit changes**:

```javascript
const DEFAULT_MANUALS = [
  {
    id: 1,
    code: "SAFETY-LOTO",
    title_vi: "Quy trình khóa an toàn LOTO (Lockout / Tagout)",
    title_ko: "LOTO 안전 잠금 절차 (Lockout / Tagout)",
    content_vi: "1. Tuân thủ nguyên tắc 1.1.1 (1 người - 1 ổ khóa - 1 chìa khóa).\n2. Nhà thầu sử dụng ổ khóa màu đỏ.\n3. Kiểm tra thử nút khởi động để xác nhận đã ngắt hoàn toàn năng lượng trước khi thao tác.",
    content_ko: "1. 1인 1자물쇠 1열쇠(1.1.1) 철칙을 준수합니다.\n2. 협력사 작업자는 빨간색 자물쇠를 사용합니다.\n3. 작업 전 기동 버튼을 테스트하여 에너지 차단을 확인합니다."
  }
];

let lang = 'vi';
let isAdmin = sessionStorage.getItem('fat_admin') === 'true';
let manuals = JSON.parse(localStorage.getItem('fat_manuals_v3')) || (typeof MANUAL_DATA !== 'undefined' ? MANUAL_DATA : DEFAULT_MANUALS);
let currentQuizId = (typeof QUIZ_DATA !== 'undefined' && QUIZ_DATA.length > 0) ? QUIZ_DATA[0].id : '';

const I18N = {
  vi: {
    subtitle: "Hệ thống Tài liệu & Kiểm tra",
    tabManuals: "Tài liệu (Manual)",
    tabTests: "Kiểm tra (LOTO / 1번~)",
    loginBtn: "Đăng nhập Admin",
    loggedInBtn: "Admin: Khang",
    searchPlaceholder: "Tìm kiếm tiêu đề, mã tài liệu, nội dung...",
    readMore: "Xem tóm tắt",
    openPdf: "Mở PDF (Hình ảnh)",
    edit: "Sửa",
    del: "Xóa",
    close: "Đóng",
    submitQuiz: "Nộp bài & Chấm điểm",
    resetQuiz: "Làm lại",
    scoreText: "Kết quả của bạn:",
    confirmDel: "Bạn có chắc muốn xóa tài liệu này?",
    loginErr: "Sai tài khoản hoặc mật khẩu!"
  },
  ko: {
    subtitle: "매뉴얼 및 평가 시스템",
    tabManuals: "매뉴얼 (Manual)",
    tabTests: "시험 평가 (LOTO / 1번~)",
    loginBtn: "관리자 로그인",
    loggedInBtn: "관리자: Khang",
    searchPlaceholder: "제목, 문서 코드, 내용 검색...",
    readMore: "요약 보기",
    openPdf: "원본 PDF (이미지)",
    edit: "수정",
    del: "삭제",
    close: "닫기",
    submitQuiz: "제출 및 채점",
    resetQuiz: "다시 풀기",
    scoreText: "평가 결과:",
    confirmDel: "이 매뉴얼을 삭제하시겠습니까?",
    loginErr: "아이디 또는 비밀번호가 일치하지 않습니다!"
  }
};

function el(tag, className, text) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text !== undefined) node.textContent = text;
  return node;
}

function toggleLang() {
  lang = lang === 'vi' ? 'ko' : 'vi';
  applyLanguage();
}

function applyLanguage() {
  const t = I18N[lang];
  document.getElementById('ui-subtitle').textContent = t.subtitle;
  document.getElementById('tab-manuals').textContent = t.tabManuals;
  document.getElementById('tab-tests').textContent = t.tabTests;
  document.getElementById('btn-login-status').textContent = isAdmin ? t.loggedInBtn : t.loginBtn;
  document.getElementById('search-input').placeholder = t.searchPlaceholder;
  document.getElementById('ui-btn-close').textContent = t.close;
  document.getElementById('admin-bar').style.display = isAdmin ? 'flex' : 'none';
  renderManuals();
  renderQuizTabs();
  renderQuiz();
}

function switchTab(tab) {
  document.querySelectorAll('.section').forEach(s => s.classList.remove('active'));
  document.querySelectorAll('.btn-nav').forEach(b => b.classList.remove('active'));
  document.getElementById('sec-' + tab).classList.add('active');
  document.getElementById('tab-' + tab).classList.add('active');
}

function renderManuals() {
  const keyword = document.getElementById('search-input').value.toLowerCase().trim();
  const list = document.getElementById('manual-list');
  const t = I18N[lang];
  list.innerHTML = '';

  const filtered = manuals.filter(m =>
    m.code.toLowerCase().includes(keyword) ||
    m.title_vi.toLowerCase().includes(keyword) ||
    m.title_ko.toLowerCase().includes(keyword) ||
    m.content_vi.toLowerCase().includes(keyword) ||
    m.content_ko.toLowerCase().includes(keyword)
  );

  filtered.forEach(m => {
    const title = lang === 'vi' ? m.title_vi : (m.title_ko || m.title_vi);
    const content = lang === 'vi' ? m.content_vi : (m.content_ko || m.content_vi);

    const card = el('div', 'card');
    const top = el('div');
    top.appendChild(el('span', 'tag', m.code));
    top.appendChild(el('h3', '', title));
    top.appendChild(el('p', '', content.length > 130 ? content.substring(0, 130) + '...' : content));

    const footer = el('div', 'card-footer');
    footer.style.flexWrap = 'wrap';

    if (m.pdf) {
      const btnPdf = el('button', 'btn-success', t.openPdf);
      btnPdf.onclick = () => window.open(encodeURI(m.pdf), '_blank');
      footer.appendChild(btnPdf);
    }

    const btnRead = el('button', 'btn-primary', t.readMore);
    btnRead.onclick = () => viewManual(m.id);
    footer.appendChild(btnRead);

    if (isAdmin) {
      const btnEdit = el('button', 'btn-outline', t.edit);
      btnEdit.onclick = () => openEditorModal(m.id);
      const btnDel = el('button', 'btn-danger', t.del);
      btnDel.onclick = () => deleteManual(m.id);
      footer.appendChild(btnEdit);
      footer.appendChild(btnDel);
    }

    card.appendChild(top);
    card.appendChild(footer);
    list.appendChild(card);
  });
}

function viewManual(id) {
  const m = manuals.find(item => item.id === id);
  if (!m) return;
  document.getElementById('view-code').textContent = m.code;
  document.getElementById('view-title').textContent = lang === 'vi' ? m.title_vi : (m.title_ko || m.title_vi);
  document.getElementById('view-content').textContent = lang === 'vi' ? m.content_vi : (m.content_ko || m.content_vi);
  document.getElementById('view-modal').classList.add('open');
}

function openLoginModal() {
  if (isAdmin) return;
  document.getElementById('login-error').style.display = 'none';
  document.getElementById('login-modal').classList.add('open');
}

function handleLogin() {
  const u = document.getElementById('login-user').value.trim();
  const p = document.getElementById('login-pass').value.trim();
  if (u === 'Khang' && p === '1234') {
    isAdmin = true;
    sessionStorage.setItem('fat_admin', 'true');
    closeModal('login-modal');
    applyLanguage();
  } else {
    const err = document.getElementById('login-error');
    err.textContent = I18N[lang].loginErr;
    err.style.display = 'block';
  }
}

function logoutAdmin() {
  isAdmin = false;
  sessionStorage.removeItem('fat_admin');
  applyLanguage();
}

function openEditorModal(id) {
  document.getElementById('edit-id').value = id || '';
  if (id) {
    const m = manuals.find(x => x.id === id);
    document.getElementById('edit-code').value = m.code;
    document.getElementById('edit-title-vi').value = m.title_vi;
    document.getElementById('edit-title-ko').value = m.title_ko;
    document.getElementById('edit-content-vi').value = m.content_vi;
    document.getElementById('edit-content-ko').value = m.content_ko;
  } else {
    document.getElementById('edit-code').value = '';
    document.getElementById('edit-title-vi').value = '';
    document.getElementById('edit-title-ko').value = '';
    document.getElementById('edit-content-vi').value = '';
    document.getElementById('edit-content-ko').value = '';
  }
  document.getElementById('editor-modal').classList.add('open');
}

function saveManual() {
  const idVal = document.getElementById('edit-id').value;
  const oldItem = idVal ? manuals.find(x => x.id === Number(idVal)) : null;
  const item = {
    id: idVal ? Number(idVal) : Date.now(),
    code: document.getElementById('edit-code').value.trim() || 'MANUAL',
    pdf: oldItem ? oldItem.pdf : '',
    title_vi: document.getElementById('edit-title-vi').value.trim(),
    title_ko: document.getElementById('edit-title-ko').value.trim(),
    content_vi: document.getElementById('edit-content-vi').value.trim(),
    content_ko: document.getElementById('edit-content-ko').value.trim()
  };
  if (idVal) {
    const idx = manuals.findIndex(x => x.id === Number(idVal));
    manuals[idx] = item;
  } else {
    manuals.unshift(item);
  }
  localStorage.setItem('fat_manuals_v3', JSON.stringify(manuals));
  closeModal('editor-modal');
  renderManuals();
}

function deleteManual(id) {
  if (!confirm(I18N[lang].confirmDel)) return;
  manuals = manuals.filter(x => x.id !== id);
  localStorage.setItem('fat_manuals_v3', JSON.stringify(manuals));
  renderManuals();
}

function exportData() {
  const blob = new Blob([JSON.stringify(manuals, null, 2)], { type: 'application/json' });
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob);
  a.download = 'fat_manuals_backup.json';
  a.click();
}

function closeModal(id) {
  document.getElementById(id).classList.remove('open');
}

function renderQuizTabs() {
  const container = document.getElementById('quiz-tabs');
  container.innerHTML = '';
  if (typeof QUIZ_DATA === 'undefined') return;

  QUIZ_DATA.forEach(q => {
    const label = lang === 'vi' ? q.name_vi : q.name_ko;
    const cls = q.id === currentQuizId ? 'btn-primary' : 'btn-outline';
    const btn = el('button', cls, label);
    btn.addEventListener('click', function() { selectQuiz(q.id); });
    container.appendChild(btn);
  });
}

function selectQuiz(id) {
  currentQuizId = id;
  renderQuizTabs();
  renderQuiz();
}

function renderQuiz() {
  const box = document.getElementById('quiz-container');
  box.innerHTML = '';
  if (typeof QUIZ_DATA === 'undefined') {
    box.textContent = 'Chưa tải được file quiz_data.js';
    return;
  }
  const quiz = QUIZ_DATA.find(q => q.id === currentQuizId);
  if (!quiz) return;
  const t = I18N[lang];

  const scoreDiv = el('div');
  scoreDiv.id = 'score-result';
  box.appendChild(scoreDiv);

  const heading = el('h2', '', lang === 'vi' ? quiz.name_vi : quiz.name_ko);
  heading.style.marginTop = '0';
  box.appendChild(heading);

  quiz.questions.forEach((item, qIdx) => {
    const qBlock = el('div', 'q-item');
    qBlock.appendChild(el('div', 'q-title', lang === 'vi' ? item.q_vi : item.q_ko));

    const opts = lang === 'vi' ? item.options_vi : item.options_ko;
opts.forEach((opt, oIdx) => {
const lbl = el('label', 'opt-label');
lbl.id = 'opt-' + qIdx + '-' + oIdx;
const radio = document.createElement('input');
radio.type = 'radio';
radio.name = 'q_' + qIdx;
radio.value = oIdx;
lbl.appendChild(radio);
lbl.appendChild(document.createTextNode(' ' + opt));
qBlock.appendChild(lbl);
});
box.appendChild(qBlock);
});
const btnRow = el('div');
btnRow.style.marginTop = '20px';
btnRow.style.display = 'flex';
btnRow.style.gap = '10px';
const btnSub = el('button', 'btn-success', t.submitQuiz);
btnSub.addEventListener('click', gradeQuiz);
const btnRes = el('button', 'btn-outline', t.resetQuiz);
btnRes.addEventListener('click', renderQuiz);
btnRow.appendChild(btnSub);
btnRow.appendChild(btnRes);
box.appendChild(btnRow);
}
function gradeQuiz() {
const quiz = QUIZ_DATA.find(q => q.id === currentQuizId);
const t = I18N[lang];
let correctCount = 0;
quiz.questions.forEach((item, qIdx) => {
const selected = document.querySelector('input[name="q_' + qIdx + '"]:checked');
const chosen = selected ? Number(selected.value) : -1;
item.options_vi.forEach((_, oIdx) => {
const lbl = document.getElementById('opt-' + qIdx + '-' + oIdx);
lbl.classList.remove('opt-correct', 'opt-wrong');
if (oIdx === item.answer) lbl.classList.add('opt-correct');
else if (oIdx === chosen && chosen !== item.answer) lbl.classList.add('opt-wrong');
});
if (chosen === item.answer) correctCount++;
});
const total = quiz.questions.length;
const score = Math.round((correctCount / total) * 100);
const res = document.getElementById('score-result');
res.innerHTML = '';
res.appendChild(el('div', 'score-banner', t.scoreText + ' ' + correctCount + '/' + total + ' (' + score + '/100)'));
window.scrollTo({ top: 0, behavior: 'smooth' });
}
applyLanguage();
