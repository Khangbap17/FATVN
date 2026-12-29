const MANUAL_DATA = [
  {
    id: 101,
    code: "FAT-VISION-01",
    file: "TalkFile_FAT_bEGL_VisionManual_251204_VN.pdf.pdf#page=4",
    title_vi: "FAT bEGL Vision Manual - Phần 1: Tổng quan & Chương trình chính (Trang 4 - 10)",
    title_ko: "FAT bEGL Vision 매뉴얼 - 1부: 개요 및 메인 프로그램 (4~10페이지)",
    content_vi: "NỘI DUNG PHẦN 1 (Trang 4 - 10):\n- 1.1 Cấu trúc 4 chương trình con chạy đồng thời: JFATComm.exe, Grabber.exe, PatternMaker.exe, Aurora.exe.\n- 1.2 Chương trình Vision chính (Main Vision Program): Màn hình Target & Object/Stage.\n- Bảng điều khiển chính (Main Tile): Model, Load, Save, Setup, Reset, Login (admin / qhdks), Menu.\n- Thanh chức năng dưới (Under Bar) & Cửa sổ Setup / Load / Restore Model.",
    content_ko: "1부 주요 내용 (4~10페이지):\n- 1.1 4개 서브 프로그램 동시 실행 구조: JFATComm.exe, Grabber.exe, PatternMaker.exe, Aurora.exe.\n- 1.2 메인 비전 프로그램 (Main Vision Program): Target 및 Object/Stage 화면 구성.\n- 메인 제어판 (Main Tile): Model, Load, Save, Setup, Reset, Login (admin / qhdks), Menu.\n- 하단 기능 바 (Under Bar) 및 Setup / Load / Restore Model 창 사용법."
  },
  {
    id: 102,
    code: "FAT-VISION-02",
    file: "TalkFile_FAT_bEGL_VisionManual_251204_VN.pdf.pdf#page=11",
    title_vi: "FAT bEGL Vision Manual - Phần 2: Aligner, Pattern Dialog & Pattern Maker (Trang 11 - 45)",
    title_ko: "FAT bEGL Vision 매뉴얼 - 2부: Aligner, Pattern Dialog 및 Pattern Maker (11~45페이지)",
    content_vi: "NỘI DUNG PHẦN 2 (Trang 11 - 45):\n- Mục 2 (Trang 11-22): Cấu trúc Aligner, Màn hình View, Tọa độ Pixel & Score, View Control, Mark Search Area, Edge Mode & Mark Mode, Khu vực cấu hình (TOL, DEV, Offset, Twist).\n- Mục 3 (Trang 23-28): Pattern Dialog, Mark (Object) Control (Accept, Score, Contrast, Scale, Angle) & Edge Control (HalfPixel, Offset, Polarity, SearchDirection).\n- Mục 4 (Trang 29-45): Pattern Maker (Shape Tools, Show/Hide, liên kết Layer bằng Alt, tạo Image Pattern).",
    content_ko: "2부 주요 내용 (11~45페이지):\n- 2장 (11~22p): Aligner 구조, View 화면, 픽셀 좌표 및 Score, View Control, Mark 탐색 영역, Edge/Mark 모드, 설정 영역(TOL, DEV, Offset, Twist).\n- 3장 (23~28p): Pattern Dialog, Mark Control(Accept, Score, Contrast, Scale, Angle) 및 Edge Control(HalfPixel, Offset, Polarity, SearchDirection).\n- 4장 (29~45p): Pattern Maker (Shape Tools, Show/Hide, Alt 키 Layer 결합, Image Pattern 생성)."
  },
  {
    id: 103,
    code: "FAT-VISION-03",
    file: "TalkFile_FAT_bEGL_VisionManual_251204_VN.pdf.pdf#page=46",
    title_vi: "FAT bEGL Vision Manual - Phần 3: Config, Verify Mode, Maintenance & Lý thuyết Align (Trang 46 - 67)",
    title_ko: "FAT bEGL Vision 매뉴얼 - 3부: Config, Verify 모드, 유지보수 및 Align 이론 (46~67페이지)",
    content_vi: "NỘI DUNG PHẦN 3 (Trang 46 - 67):\n- Mục 5 (Trang 46-52): Config Dialog (Align Config, Cal um/Pixel, Mark Distance, Length Limit, Align Offset, Table Config).\n- Mục 6 (Trang 53-55): Verify Mode (Xử lý khi Align NG, giảm 1/2 giá trị tạm thời, chỉnh tay Mark Center).\n- Mục 9 (Trang 56-61): Maintenance (Kiểm tra kết nối Vision <-> PLC qua JFATComm, kiểm tra kết nối & đặt IP tĩnh PC <-> Camera).\n- Mục 10 (Trang 62-67): Lý thuyết Align (Dx, Dy, Dt, Ex, Ey, E, S1, S2 & Align Flow Chart).",
    content_ko: "3부 주요 내용 (46~67페이지):\n- 5장 (46~52p): Config Dialog (Align Config, Cal um/Pixel, Mark Distance, Length Limit, Align Offset, Table Config).\n- 6장 (53~55p): Verify Mode (Align NG 수동 처리, 일회성 절반 값 검색, Mark Center 수동 이동).\n- 9장 (56~61p): Maintenance (JFATComm을 통한 PLC 통신 점검, PC <-> Camera 연결 및 고정 IP 설정).\n- 10장 (62~67p): Align 이론 (Dx, Dy, Dt, Ex, Ey, E, S1, S2 판정 기준 및 Align Flow Chart)."
  },
  {
    id: 104,
    code: "JFATCOMM-SOP",
    file: "JFatComm_Manual.pdf#page=1",
    title_vi: "Hướng dẫn sử dụng phần mềm truyền thông JFatComm (Ver 2024.10.10)",
    title_ko: "통신 프로그램 JFatComm 사용 설명서 (Ver 2024.10.10)",
    content_vi: "1. Network Method & Setting: Socket (127.0.0.1 : 3000), PLC Melsec (Station Number), Internal, Mnetg (CH, Network).\n2. Sequence Editor: Input (CommRead??) / Output (CommWrite??), Start Address (ZR / D), Size theo Word, lưu tại Share File Location (D:\\Alignment\\JFatcomm).\n3. Sequence Group & Data Type: Add/Del Seq, Add/Copy Group chia theo từng Aligner, định dạng Bit, Byte, Word, DWord.",
    content_ko: "1. Network Method & Setting: Socket (127.0.0.1 : 3000), PLC Melsec (Station Number), Internal, Mnetg (CH, Network).\n2. Sequence Editor: Input (CommRead??) / Output (CommWrite??), 시작 주소(ZR / D), Word 단위 Size, Share File Location 경로 저장.\n3. Sequence Group & Data Type: 항목 추가/삭제, Aligner별 그룹 분할/복사, Bit/Byte/Word/DWord 데이터 형식."
  },
  {
    id: 105,
    code: "VISIONPRO-01",
    file: "AutoTech_Huong dan lap trinh VisionPro.pdf#page=5",
    title_vi: "Lập trình Cognex VisionPro - Phần 1: Tổng quan, Cài đặt & QuickBuild (Trang 5 - 28)",
    title_ko: "Cognex VisionPro 프로그래밍 - 1부: 개요, 설치 및 QuickBuild 구조 (5~28페이지)",
    content_vi: "NỘI DUNG PHẦN 1 (Trang 5 - 28):\n- Chương 1 (Trang 5-17): Giới thiệu Cognex, ứng dụng thực tế và hướng dẫn cài đặt từng bước VisionPro V9.0 & Cognex x64 Drivers 5.9.\n- Chương 2 (Trang 18-28): Giao diện QuickBuild, cấu trúc Application (.vpp) -> Job -> Tool -> Image, phím tắt ứng dụng và nguồn ảnh thực hành.",
    content_ko: "1부 주요 내용 (5~28페이지):\n- 1장 (5~17p): Cognex 소개, 산업 현장 적용 사례 및 VisionPro V9.0 / x64 Drivers 5.9 단계별 설치 가이드.\n- 2장 (18~28p): QuickBuild 인터페이스, Application (.vpp) -> Job -> Tool -> Image 객체 구조, 단축키 및 샘플 이미지 경로."
  },
  {
    id: 106,
    code: "VISIONPRO-02",
    file: "AutoTech_Huong dan lap trinh VisionPro.pdf#page=29",
    title_vi: "Lập trình Cognex VisionPro - Phần 2: Nhóm Tool cơ bản (Trang 29 - 42)",
    title_ko: "Cognex VisionPro 프로그래밍 - 2부: 기본 툴 그룹 사용법 (29~42페이지)",
    content_vi: "NỘI DUNG PHẦN 2 (Trang 29 - 42):\n- Calibration & Fixturing: CogCalibCheckerboardTool, CogCalibNPointToNPointTool, CogFixtureTool.\n- Tìm kiếm & Kiểm tra: CogPMAlignTool, CogCNLSearchTool, CogSearchMaxTool, CogFindLineTool, CogBlobTool, CogPatInspectTool và bảng tổng hợp 8 Tool bổ trợ.",
    content_ko: "2부 주요 내용 (29~42페이지):\n- Calibration & Fixturing: CogCalibCheckerboardTool, CogCalibNPointToNPointTool, CogFixtureTool.\n- 검색 및 검사 툴: CogPMAlignTool, CogCNLSearchTool, CogSearchMaxTool, CogFindLineTool, CogBlobTool, CogPatInspectTool 및 기타 8종 툴 요약."
  },
  {
    id: 107,
    code: "VISIONPRO-03",
    file: "AutoTech_Huong dan lap trinh VisionPro.pdf#page=43",
    title_vi: "Lập trình Cognex VisionPro - Phần 3: Truyền thông TCP/IP & C# Script (Trang 43 - 67)",
    title_ko: "Cognex VisionPro 프로그래밍 - 3부: TCP/IP 통신 및 C# 스크립트 (43~67페이지)",
    content_vi: "NỘI DUNG PHẦN 3 (Trang 43 - 67):\n- Chương 4 (Trang 43-53): Tạo Server/Client TCP/IP (Port 5001), cấu hình Job Output và test nhận dữ liệu bằng phần mềm Hercules.\n- Chương 5 & 6 (Trang 54-67): Lập trình C# Advanced Script chuyển đổi Radian sang Độ, tự động lưu ảnh NG theo ngày (.bmp), hiển thị nhãn OK/NG và tính khoảng cách mm giữa 2 điểm.",
    content_ko: "3부 주요 내용 (43~67페이지):\n- 4장 (43~53p): TCP/IP Server/Client 생성(Port 5001), Job Output 포맷 설정 및 Hercules 프로그램을 이용한 데이터 수신 테스트.\n- 5~6장 (54~67p): C# Advanced Script 실습 (Radian -> Degree 변환, 날짜별 NG 이미지 자동 저장, OK/NG 그래픽 라벨 출력, 두 점 간 거리 mm 계산)."
  },
  {
    id: 108,
    code: "Phone_Communication",
    file: "Phone_communication.pdf#page=1",
    title_vi: "Bảng thông số JFatComm & IP PLC - Nhóm BA PRE, CG PRE & Line #1 ~ #4",
    title_ko: "JFatComm 및 PLC IP 설정표 - BA PRE, CG PRE 및 #1 ~ #4 호기",
    content_vi: "THÔNG SỐ CẤU HÌNH CHI TIẾT (Host PLC IP: 100.100.100.2 | Network No: 2 | PLC Station: 1):\n1. BA PRE (PC IP: 100.100.100.221 | Station No: 3): Input ZR3100 (100), Output ZR4100 (100), ChamberLoadingAverage Input ZR4400 (100).\n2. CG PRE (PC IP: 100.100.100.220 | Station No: 2): Input ZR3000 (100), Output ZR4000 (100), PRE OFFSET Input ZR4300 (100).\n3. #1-1 (PC IP: 100.100.100.222 | Station No: 2): Input ZR3000 (100), Output ZR4000 (100), APD Output ZR3500 (100), LoadCell Input ZR4400 (30).\n4. #1-2 (PC IP: 100.100.100.223 | Station No: 3): Input ZR3100 (100), Output ZR4100 (100), APD Output ZR3600 (100), LoadCell Input ZR4450 (30).\n5. #2-1 (PC IP: 100.100.100.224 | Station No: 4): Input ZR3200 (100), Output ZR4200 (100), APD Output ZR3700 (100), LoadCell Input ZR4500 (30).\n6. #2-2 (PC IP: 100.100.100.225 | Station No: 5): Input ZR3300 (100), Output ZR4300 (100), APD Output ZR3800 (100), LoadCell Input ZR4550 (30).\n7. #3-1 (PC IP: 100.100.100.226 | Station No: 2): Input ZR3000 (100), Output ZR4000 (100), APD Output ZR3500 (100), LoadCell Input ZR4400 (30).\n8. #3-2 (PC IP: 100.100.100.227 | Station No: 3): Input ZR3100 (100), Output ZR4100 (100), APD Output ZR3600 (100), LoadCell Input ZR4450 (30).\n9. #4-1 (PC IP: 100.100.100.228 | Station No: 4): Input ZR3200 (100), Output ZR4200 (100), APD Output ZR3700 (100), LoadCell Input ZR4500 (30).\n10. #4-2 (PC IP: 100.100.100.229 | Station No: 5): Input ZR3300 (100), Output ZR4300 (100), APD Output ZR3800 (100), LoadCell Input ZR4550 (30).",

content_ko: "상세 통신 설정 정보 (Host PLC IP: 100.100.100.2 | Network No: 2 | PLC Station: 1):\n1. BA PRE (PC IP: 100.100.100.221 | Station No: 3): Input ZR3100 (100), Output ZR4100 (100), ChamberLoadingAverage Input ZR4400 (100).\n2. CG PRE (PC IP: 100.100.100.220 | Station No: 2): Input ZR3000 (100), Output ZR4000 (100), PRE OFFSET Input ZR4300 (100).\n3. #1-1 (PC IP: 100.100.100.222 | Station No: 2): Input ZR3000 (100), Output ZR4000 (100), APD Output ZR3500 (100), LoadCell Input ZR4400 (30).\n4. #1-2 (PC IP: 100.100.100.223 | Station No: 3): Input ZR3100 (100), Output ZR4100 (100), APD Output ZR3600 (100), LoadCell Input ZR4450 (30).\n5. #2-1 (PC IP: 100.100.100.224 | Station No: 4): Input ZR3200 (100), Output ZR4200 (100), APD Output ZR3700 (100), LoadCell Input ZR4500 (30).\n6. #2-2 (PC IP: 100.100.100.225 | Station No: 5): Input ZR3300 (100), Output ZR4300 (100), APD Output ZR3800 (100), LoadCell Input ZR4550 (30).\n7. #3-1 (PC IP: 100.100.100.226 | Station No: 2): Input ZR3000 (100), Output ZR4000 (100), APD Output ZR3500 (100), LoadCell Input ZR4400 (30).\n8. #3-2 (PC IP: 100.100.100.227 | Station No: 3): Input ZR3100 (100), Output ZR4100 (100), APD Output ZR3600 (100), LoadCell Input ZR4450 (30).\n9. #4-1 (PC IP: 100.100.100.228 | Station No: 4): Input ZR3200 (100), Output ZR4200 (100), APD Output ZR3700 (100), LoadCell Input ZR4500 (30).\n10. #4-2 (PC IP: 100.100.100.229 | Station No: 5): Input ZR3300 (100), Output ZR4300 (100), APD Output ZR3800 (100), LoadCell Input ZR4550 (30)."
},
{
id: 109,
code: "Watch_Communication",
file: "Watch_communication.pdf#page=1",
title_vi: "Bảng thông số IP & Sequence Editor - 15 Trạm (LTO Pre, T1, GF, SUS, LTG, CG, Chamber 1~4, CTQ, ULD)",
title_ko: "IP 및 Sequence Editor 설정표 - 15개 스테이션 (LTO Pre, T1, GF, SUS, LTG, CG, Chamber 1~4, CTQ, ULD)",
content_vi: "THÔNG SỐ 15 TRẠM (Host PLC IP: 100.100.100.2 | Network No: 1 | PLC Station: 2 | Subnet: 255.255.255.0):\n1. LTO Pre: IP 100.100.100.21 | Station 21 | In: ZR3000 (200), Out: ZR4000 (200).\n2. T1-1: IP 100.100.100.21 | Station 21 | In: ZR3000 (200), Out: ZR4000 (200).\n3. T1-2: IP 100.100.100.22 | Station 22 | In: ZR3200 (200), Out: ZR4200 (200).\n4. GF: IP 100.100.100.21 | Station 21 | In: ZR3000 (100), Out: ZR4000 (100).\n5. SUS: IP 100.100.100.22 | Station 22 | In: ZR3100 (200), Out: ZR4100 (200).\n6. LTG Pre: IP 100.100.100.21 | Station 21 | In: ZR3000 (200), Out: ZR4000 (200).\n7. CG Pre: IP 100.100.100.21 | Station 21 | In: ZR3000 (100), Out: ZR4000 (100).\n8. Chamber Pre: IP 100.100.100.21 & 100.100.101.15 | Station 21 | In: ZR3000 (200), Out: ZR4000 (200).\n9. Chamber 1: IP 100.100.100.21 & 100.100.101.11 | Station 21 | In: ZR3000 (200), Out: ZR4000 (200).\n10. Chamber 2: IP 100.100.100.22 & 100.100.101.12 | Station 22 | In: ZR3200 (200), Out: ZR4200 (200).\n11. Chamber 3: IP 100.100.100.23 & 100.100.101.13 | Station 23 | In: ZR3000 (200), Out: ZR4000 (200), APD: ZR3500 (200).\n12. Chamber 4: IP 100.100.100.24 & 100.100.101.14 | Station 24 | In: ZR3200 (200), Out: ZR4200 (200), APD: ZR3700 (200).\n13. CTQ: IP 100.100.100.21 & 100.100.101.19 | Station 21 | In: ZR3300 (100), Out: ZR4300 (100).\n14. CTQ Pre: IP 100.100.100.22 | Station 22 | In: ZR3000 (100), Out: ZR4000 (100).\n15. ULD: IP 100.100.100.23 | Station 23 | In: ZR3100 (200), Out: ZR4100 (200).",
content_ko: "15개 스테이션 설정 정보 (Host PLC IP: 100.100.100.2 | Network No: 1 | PLC Station: 2 | Subnet: 255.255.255.0):\n1. LTO Pre: IP 100.100.100.21 | Station 21 | In: ZR3000 (200), Out: ZR4000 (200).\n2. T1-1: IP 100.100.100.21 | Station 21 | In: ZR3000 (200), Out: ZR4000 (200).\n3. T1-2: IP 100.100.100.22 | Station 22 | In: ZR3200 (200), Out: ZR4200 (200).\n4. GF: IP 100.100.100.21 | Station 21 | In: ZR3000 (100), Out: ZR4000 (100).\n5. SUS: IP 100.100.100.22 | Station 22 | In: ZR3100 (200), Out: ZR4100 (200).\n6. LTG Pre: IP 100.100.100.21 | Station 21 | In: ZR3000 (200), Out: ZR4000 (200).\n7. CG Pre: IP 100.100.100.21 | Station 21 | In: ZR3000 (100), Out: ZR4000 (100).\n8. Chamber Pre: IP 100.100.100.21 & 100.100.101.15 | Station 21 | In: ZR3000 (200), Out: ZR4000 (200).\n9. Chamber 1: IP 100.100.100.21 & 100.100.101.11 | Station 21 | In: ZR3000 (200), Out: ZR4000 (200).\n10. Chamber 2: IP 100.100.100.22 & 100.100.101.12 | Station 22 | In: ZR3200 (200), Out: ZR4200 (200).\n11. Chamber 3: IP 100.100.100.23 & 100.100.101.13 | Station 23 | In: ZR3000 (200), Out: ZR4000 (200), APD: ZR3500 (200).\n12. Chamber 4: IP 100.100.100.24 & 100.100.101.14 | Station 24 | In: ZR3200 (200), Out: ZR4200 (200), APD: ZR3700 (200).\n13. CTQ: IP 100.100.100.21 & 100.100.101.19 | Station 21 | In: ZR3300 (100), Out: ZR4300 (100).\n14. CTQ Pre: IP 100.100.100.22 | Station 22 | In: ZR3000 (100), Out: ZR4000 (100).\n15. ULD: IP 100.100.100.23 | Station 23 | In: ZR3100 (200), Out: ZR4100 (200)."
}
];
