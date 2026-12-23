const QUIZ_DATA = [
  {
    id: "LOTO",
    name_vi: "Đề kiểm tra LOTO (20 câu)",
    name_ko: "LOTO 평가 시험 (20문항)",
    questions: [
      {
        q_vi: "1. Nội dung nào dưới đây giải thích không đúng về LOTO?",
        q_ko: "1. LOTO에 대한 설명중 옳지 않은 것은?",
        options_vi: [
          "a. LOTO là viết tắt của Lock Out / Tag Out và được sử dụng khi kiểm soát năng lượng nguy hiểm.",
          "b. Lock Out phải được thực hiện bởi tất cả công nhân, do đó người chịu trách nhiệm phải có Master key",
          "c. Đối với thiết bị khóa (Lock Device), chỉ được dùng các loại khóa và màu đã được phê duyệt.",
          "d. Tag Out là phương thức biểu thị ghi thông tin về công việc (Nhân viên/ địa điểm làm việc/ tên công việc/ thời gian làm việc v.v.)."
        ],
        options_ko: [
          "a. LOTO는 Lock Out / Tag Out의 약자로 위험에너지를 통제할 때 사용한다.",
          "b. Lock Out는 모든 작업자가 수행해야하므로 작업 책임자가 Master Key를 가지고 있어야 한다.",
          "c. Lock Device는 반드시 승인된 자물쇠와 컬러만 사용한다.",
          "d. Tag Out은 작업에 대한 정보(작업자/작업위치/작업명/작업시간 등)를 기입해놓은 표식이다."
        ],
        answer: 1
      },
      {
        q_vi: "2. Nội dung nào dưới đây giải thích không đúng về Ground Rules lắp LOTO của LGD?",
        q_ko: "2. LGD의 LOTO 체결 Ground Rule에 대한 설명으로 옳지 않은 것은?",
        options_vi: [
          "a. Phải tuân theo quy tắc khóa 1.1.1 = 1 người, 1 ổ khóa, 1 chìa khóa (Áp dụng cho cả LGD và Vendor)",
          "b. Chỉ người đã lắp ổ khóa và Tag có thể tháo bỏ chúng",
          "c. Chỉ được sử dụng màu và ổ khóa đã được phê duyệt",
          "d. Nếu thấy bất tiện khi làm việc thì có thể tạm thời để chìa khóa cá nhân bên ngoài khu vực làm việc."
        ],
        options_ko: [
          "a. 자물쇠 철칙 1.1.1 = 1인, 1자물쇠, 1열쇠(자사/협력사 동일)를 반드시 지킨다.",
          "b. 자물쇠와 태그는 체결한 작업자만 해제할 수 있다",
          "c. 반드시 승인된 자물쇠와 컬러만 사용한다.",
          "d. 작업이 불편할 경우 개인이 소지한 열쇠를 잠시 작업장 밖에 두고 작업할 수 있다."
        ],
        answer: 3
      },
      {
        q_vi: "3. Nội dung nào sau đây không đúng về lợi ích của việc lắp LOTO?",
        q_ko: "3. LOTO를 체결함으로써 얻을 수 있는 장점으로 옳지 않은 것은?",
        options_vi: [
          "a. Có thể ngăn sự cố do lỗi giao tiếp giữa các công nhân.",
          "b. Công nhân có thể nắm được quyền kiểm soát công việc.",
          "c. Do vị trí có thể lắp LOTO là Senior (Lv.2) xác định nên người thao tác (Lv.1) không cần kiểm tra bất kỳ yếu tố rủi ro nào",
          "d. Tôi có thể hiểu trực quan về những rủi ro liên quan đến công việc tôi đang làm"
        ],
        options_ko: [
          "a. 작업자간 혹시 모르는 소통오류로 인한 사고를 막을 수 있다.",
          "b. 작업자가 작업의 제어권을 가질 수 있다",
          "c. LOTO를 체결할 위치는 선임(Lv.2)이 정해주므로, 작업자(Lv.1)는 어떤 위험요인이 있는지 확인할 필요가 없다.",
          "d. 내가 수행하는 작업에 어떤 위험이 있는지 직관적으로 이해할 수 있다"
        ],
        answer: 2
      },
      {
        q_vi: "4. Nội dung nào sau đây đúng về lắp LOTO?",
        q_ko: "4. LOTO 체결에 대한 설명으로 옳은 것은?",
        options_vi: [
          "a. Khi cần kiểm soát nhiều năng lượng nguy hiểm, số lượng khóa cần thiết có thể giảm bằng cách thực hiện khóa nhóm (Group Lock).",
          "b. Nếu có 10 năng lượng nguy hiểm cần được kiểm soát, công nhân phải lắp 10 ổ khóa và 10 chìa khóa.",
          "c. Vì khóa kiểm soát năng lượng nguy hiểm phải bền nên chỉ nên sử dụng vật liệu kim loại.",
          "d. Để chuẩn bị cho trường hợp công nhân có thể vắng mặt, người chịu trách nhiệm công việc phải có Master Key."
        ],
        options_ko: [
          "a. 통제해야할 위험에너지가 여러가지인 경우 Group Lock을 실시함으로써 필요한 자물쇠수를 줄일 수 있다.",
          "b. 통제해야할 위험에너지가 10곳인 경우 작업자들은 반드시 10개의 자물쇠와 10개의 열쇠를 체결해야 한다.",
          "c. 위험에너지를 통제하는 자물쇠는 튼튼해야하기 때문에 금속재질로 된 것만 사용해야한다.",
          "d. 작업자가 부재중일 수 경우를 대비하여 작업책임자는 Master Key를 가지고 있어야 한다."
        ],
        answer: 0
      },
      {
        q_vi: "5. Tiêu chuẩn để phân loại khóa “Cá nhân/ dùng chung” và “Bảo quản/ quản lý” trong tiêu chuẩn LOTO của LGD là gì?",
        q_ko: "5. LGD의 LOTO 기준중 Lock(자물쇠) 관련 “개인/공용” 과 “보존/관리용”을 구분하는 기준은?",
        options_vi: ["a. Màu sắc", "b. Hình thái", "c. Kích thước", "d. Chất liệu"],
        options_ko: ["a. 색상", "b. 형태", "c. 크기", "d. 재질"],
        answer: 0
      },
      {
        q_vi: "6. Khi nào cần lắp LOTO?",
        q_ko: "6. LOTO는 언제 체결해야 하는가?",
        options_vi: ["a. Trước khi làm việc", "b. Trong khi làm việc", "c. Sau khi kết thúc công việc", "d. Bất cứ lúc nào."],
        options_ko: ["a. 작업전", "b. 작업중", "c. 작업종료후", "d. 아무 때나 상관 없음."],
        answer: 0
      },
      {
        q_vi: "7. Trong tiêu chuẩn LOTO của LGD, nhân viên nhà thầu có thể dùng màu khóa nào?",
        q_ko: "7. LGD의 LOTO 기준중 협력사 작업자가 사용할 수 있는 자물쇠 색상은?",
        options_vi: ["a. Màu xanh dương", "b. Màu đỏ", "c. Màu vàng", "d. Màu xanh lá"],
        options_ko: ["a. 파랑색", "b. 빨강색", "c. 노랑색", "d. 초록색"],
        answer: 1
      },
      {
        q_vi: "8. Vật dụng LOTO nào thích hợp nhất khi có nhiều năng lượng nguy hiểm cần kiểm soát và nhiều người thao tác?",
        q_ko: "8. 통제해야할 위험에너지원이 다수이고 작업자 또한 다수일 경우 가장 적합한 LOTO 용품은?",
        options_vi: ["a. Ổ khóa", "b. Tag", "c. Hasp", "d. Khóa nhóm (Group Lock)"],
        options_ko: ["a. 자물쇠", "b. Tag", "c. Hasp", "d. 그룹락 박스"],
        answer: 3
      },
      {
        q_vi: "9. Cần bao nhiêu khóa LOTO nếu có 3 vị trí kiểm soát năng lượng nguy hiểm và 5 người thao tác nếu không dùng khóa nhóm (Group Lock)?",
        q_ko: "9. 그룹락을 실시하지 않고 위험에너지 통제 위치 3곳, 작업자 5명일 경우 필요 LOTO 자물쇠 수는?",
        options_vi: ["a. 3 cái", "b. 5 cái", "c. 8 cái", "d. 15 cái"],
        options_ko: ["a. 3개", "b. 5개", "c. 8개", "d. 15개"],
        answer: 3
      },
      {
        q_vi: "10. Khi thực hiện khóa nhóm (Group Lock) bằng hộp khóa nhóm (Group Lock Box), nếu có 3 vị trí cần kiểm soát năng lượng và 5 người thao tác thì cần tối thiểu bao nhiêu khóa LOTO?",
        q_ko: "10. 그룹락 박스를 사용하여 그룹락을 실시할 경우 위험에너지 통제 위치가 3곳이고, 작업자가 5명일 경우 필요한 LOTO 자물쇠 최소 개수는?",
        options_vi: ["a. 3 cái", "b. 5 cái", "c. 8 cái", "d. 15 cái"],
        options_ko: ["a. 3개", "b. 5개", "c. 8개", "d. 15개"],
        answer: 2
      },
      {
        q_vi: "11. Giải thích về LOTO (Lock Out/Tag Out) nào sau đây là sai?",
        q_ko: "11. LOTO(Lock Out/Tag Out) 의 설명 중 틀린것은?",
        options_vi: [
          "a. Có thể ngăn tai nạn hoặc thương tích do tự ý vận hành thiết bị trong quá trình làm việc.",
          "b. Lock Out mang ý nghĩa là ngắt năng lượng nguy hiểm.",
          "c. Tag Out cho biết thông tin ngắt năng lượng nguy hiểm.",
          "d. Nếu có 5 vị trí nguồn năng lượng nguy hiểm cần phải ngắt, tất cả người thao tác mỗi người phải lắp 5 khóa."
        ],
        options_ko: [
          "a. 작업중 장비의 임의 가동으로 인한 재해 또는 상해를 막을 수 있다.",
          "b. Lock Out은 위험에너지를 차단한다라는 의미를 갖고 있다.",
          "c. Tag Out은 위험에너지 차단정보를 알 수 있다.",
          "d. 차단해야할 위험에너지원이 5곳 이면, 모든 작업자들은 반드시 5개의 자물쇠를 체결해야 한다."
        ],
        answer: 3
      },
      {
        q_vi: "12. Ai có thể ngắt năng lượng nguy hiểm bằng thiết bị khóa (Lock Device) trước khi làm việc?",
        q_ko: "12. 작업 시작전 Lock Device를 통해 위험에너지를 차단할 수 있는 사람은?",
        options_vi: [
          "a. Người thao tác Lv.1 của LGD",
          "b. Người thao tác Lv.1 của nhà thầu",
          "c. Senior của Unit thiết bị - Người thao tác Lv.2",
          "d. Unit An toàn - Người kiểm tra Lv.3"
        ],
        options_ko: [
          "a. 자사 Lv.1 작업자",
          "b. 협력사 Lv.1 작업자",
          "c. 장비반 선임 Lv.2 작업자",
          "d. 안전반 Lv.3 점검자"
        ],
        answer: 2
      },
      {
        q_vi: "13. Điều nào sau đây là đúng về vật dụng LOTO và lý do có thể được sử dụng cho công việc điện?",
        q_ko: "13. 전기 작업시 활용할 수 있는 LOTO 용품 및 사유로 맞는것은?",
        options_vi: [
          "a. Khóa sắt – Vì phải lắp LOTO thật chắc chắn.",
          "b. Hasp bằng Nylon – Vì có nguy cơ về điện khi làm công việc điện nên cần sử dụng các sản phẩm LOTO làm bằng vật liệu không dẫn điện.",
          "c. Group Lock Box (Hộp khóa nhóm) – Tất cả công việc điện đều phải dùng khóa nhóm.",
          "d. Có thể dùng bất cứ loại nào – Có thể lắp LOTO nào cũng được."
        ],
        options_ko: [
          "a. 철제 자물쇠 - LOTO는 튼튼하게 체결되어야 하기 때문임.",
          "b. 나일론 Hasp – 전기작업은 통전의 위험이 있기 때문에 전기가 안통하는 재질의 LOTO용품 사용 필요.",
          "c. 그룹락 박스 – 전기 작업은 무조건 그룹락 박스를 사용해야함.",
          "d. 아무 거나 상관 없음 – LOTO는 어떤것이든 체결만 하면 됨."
        ],
        answer: 1
      },
      {
        q_vi: "14. Lý do thích hợp nhất để phải thực hiện 1 người 1 khóa 1 chìa khóa là gì?",
        q_ko: "14. 1인1락1키(1인/1Lock/1Key)를 해야하는 이유로 가장 적합한 것은?",
        options_vi: [
          "a. Để tất cả người lao động kiểm soát được trạng thái ngắt năng lượng nguy hiểm (Vận hành thiết bị, điện, hóa chất)",
          "b. Để xác nhận số lượng kiểm soát năng lượng nguy hiểm",
          "c. Để cung cấp thông tin về số lượng công nhân đang làm việc",
          "d. Để công nhân khác tháo khóa khi người thao tác quên và đi về"
        ],
        options_ko: [
          "a. 모든 작업자가 작업중 위험에너지(설비가동, 전기, Chemical 등) 차단 상태의 통제권을 갖기 위해",
          "b. 위험에너지 통제 개수를 확인하기 위해",
          "c. 몇 명의 작업자가 작업중인가 정보 제공을 위해",
          "d. 작업자가 깜박하고 퇴근한 경우 다른 작업자가 Lock을 해제하기 위해서"
        ],
        answer: 0
      },
      {
        q_vi: "15. Giải thích nào sau đây không đúng về Ground Rule lắp LOTO của LGD?",
        q_ko: "15. LGD의 LOTO 체결 Ground Rule에 대한 설명으로 옳지 않은 것은?",
        options_vi: [
          "a. Chỉ được sử dụng khóa màu đỏ lắp LOTO khi kiểm soát năng lượng nguy hiểm để làm việc.",
          "b. Chỉ người lắp khóa và Tag có thể tháo chúng",
          "c. Khi kiểm soát năng lượng nguy hiểm, bất cứ ai cũng có thể lắp LOTO theo trình tự hướng dẫn thao tác.",
          "d. Phải tuân thủ 1 người 1 khóa 1 chìa khóa (1 người/ 1 Lock/ 1 Key)."
        ],
        options_ko: [
          "a. 작업을 위한 위험에너지 통제시 LOTO는 빨간색 자물쇠만을 사용해야 한다.",
          "b. 자물쇠와 태그는 체결한 작업자만 해제할 수 있다",
          "c. 위험에너지 통제는 작업지도서 절차에 따라 LOTO 체결하는 작업자 누구나 할 수 있다.",
          "d. 1인1락1키(1인/1Lock/1Key)를 준수해야한다."
        ],
        answer: 2
      },
      {
q_vi: "16. Phải cho gì vào trong hộp khóa nhóm (Group Lock Box) khi thực hiện khóa nhóm (Group Lock)?",
q_ko: "16. 그룹락을 실시할 경우 그룹락 박스 안에 넣어야 하는 것은?",
options_vi: [
"a. Chìa khóa do người thao tác (Lv.1) lắp khóa",
"b. Hasp",
"c. Ổ khóa (Lock Device/ thiết bị khóa)",
"d. Chìa khóa của ổ khóa kiểm soát năng lượng nguy hiểm của Senior Unit thiết bị (Lv.2)"
],
options_ko: [
"a. 작업자(Lv.1)가 체결한 열쇠 Key",
"b. Hasp",
"c. 자물쇠(Lock Device)",
"d. 장비반 선임(Lv.2)가 위험에너지를 통제한 자물쇠 Key"
],
answer: 3
},
{
q_vi: "17. Điều nào sau đây không phù hợp nhất với môi trường làm việc khi lắp LOTO?",
q_ko: "17. LOTO를 체결함으로써 얻을 수 있는 작업환경으로 가장 적합하지 않은 것은?",
options_vi: [
"a. Đảm bảo môi trường làm việc an toàn tại thiết bị có năng lượng nguy hiểm",
"b. Không cần trang bị đồ bảo hộ khi khóa LOTO.",
"c. Ngăn ngừa thương tích do tự ý vận hành thiết bị khi đang làm việc",
"d. Đảm bảo môi trường làm việc nâng cao hiệu quả công việc bằng cách đảm bảo an toàn"
],
options_ko: [
"a. 위험에너지가 있는 설비에서 안전한 작업환경 확보",
"b. LOTO를 체결할 경우 다른 모든 보호장구는 갖추지 않아도 괜찮다.",
"c. 작업중 장비의 임의 가동으로 인한 상해 예방",
"d. 안전을 보장받아 작업의 효율을 높일 수 있는 작업환경 확보"
],
answer: 1
},
{
q_vi: "18. Giải thích nào sau đây là đúng về Ground Rule lắp LOTO tại LGD?",
q_ko: "18. LGD의 LOTO 체결 Ground Rule에 대한 설명으로 맞는 것은?",
options_vi: [
"a. Có thể tùy ý cắt ổ khóa khi người thao tác làm mất chìa khóa",
"b. Nếu cần hoàn thành công việc gấp thì có thể mượn chìa khóa của người khác và tháo khóa",
"c. Chỉ được sử dụng ổ khóa màu đỏ khi lắp LOTO kiểm soát năng lượng nguy hiểm cho công việc.",
"d. Để sử dụng ổ khóa hiệu quả, không nên khóa nhóm (Group Lock) nếu có thể."
],
options_ko: [
"a. 작업자가 열쇠를 분실하였을 때에는 작업자가 임의로 자물쇠를 절단해도 된다.",
"b. 긴급히 완료해야하는 작업의 경우 타인의 열쇠를 빌려 Lock을 해체할 수 있다.",
"c. 작업을 위한 위험에너지 통제시 LOTO는 빨간색 자물쇠만을 사용해야 한다.",
"d. 효율적인 자물쇠 사용을 위해 가능한 그룹락은 하지 않는게 좋다."
],
answer: 2
},
{
q_vi: "19. Số ổ khóa cần thiết nếu khóa LOTO sử dụng Hasp là bao nhiêu? (Giả định 10 người thao tác và 5 vị trí kiểm soát)",
q_ko: "19. Hasp를 사용하여 LOTO를 체결할 경우 필요 자물쇠 수는? (단, 작업자 10명, 위험에너지 통제 위치를 5개로 가정함)",
options_vi: [
"a. 50 cái (Số người thao tác × Số vị trí kiểm soát năng lượng nguy hiểm)",
"b. 15 cái (Số người thao tác + Số vị trí kiểm soát năng lượng nguy hiểm)",
"c. 2 cái (Số người thao tác ÷ Số vị trí kiểm soát năng lượng nguy hiểm)",
"d. 5 cái (Số người thao tác – Số vị trí kiểm soát năng lượng nguy hiểm)"
],
options_ko: [
"a. 50개 (작업자수 × 위험에너지 통제 위치수)",
"b. 15개 (작업자수 + 위험에너지 통제 위치수)",
"c. 2개 (작업자수 ÷ 위험에너지 통제 위치수)",
"d. 5개 (작업자수 – 위험에너지 통제 위치수)"
],
answer: 0
},
{
q_vi: "20. Số ổ khóa cần thiết trong trường hợp lắp LOTO khi sử dụng hộp khóa nhóm (Group Lock Box)? (10 người thao tác và 5 vị trí kiểm soát)",
q_ko: "20. 그룹락 박스를 사용하여 LOTO를 체결할 경우 필요 자물쇠 수는? (단, 작업자 10명, 위험에너지 통제 위치를 5개로 가정함)",
options_vi: [
"a. 50 cái (Số người thao tác × Số vị trí kiểm soát năng lượng nguy hiểm)",
"b. 15 cái (Số người thao tác + Số vị trí kiểm soát năng lượng nguy hiểm)",
"c. 2 cái (Số người thao tác ÷ Số vị trí kiểm soát năng lượng nguy hiểm)",
"d. 5 cái (Số người thao tác – Số vị trí kiểm soát năng lượng nguy hiểm)"
],
options_ko: [
"a. 50개 (작업자수 × 위험에너지 통제 위치수)",
"b. 15개 (작업자수 + 위험에너지 통제 위치수)",
"c. 2개 (작업자수 ÷ 위험에너지 통제 위치수)",
"d. 5개 (작업자수 – 위험에너지 통제 위치수)"
],
answer: 1
}
]
},
{
id: "1번",
name_vi: "Mã đề 1 (1번 - 20 câu)",
name_ko: "1번 시험 (20문항)",
questions: [
{
q_vi: "Câu 1: Hành động nào được coi là tác động vào thiết bị an toàn khi vào máy ?",
q_ko: "1. 장비 내 진입 시 안전장치 관련 위반 행위는?",
options_vi: [
"A. Mở cửa vào máy không dùng biển cảnh báo che màn hình Touch",
"B. Sử dụng chương trình setup: mở cửa door interlock để giám sát thiết bị hoạt động",
"C. Vào trong máy không rút chìa khóa",
"D. Vào máy không đội mũ bảo hộ"
],
options_ko: [
"A. 장비 내부 진입 시 조작 패널에 조작금지 표지판을 부착하지 않는다.",
"B. Interlock Door Open하여 장비 가동 Monitoring하기 위한 프로그램을 설치한다.",
"C. 장비 내부 진입 시 Key를 소지하지 않는다.",
"D. 장비 내부 진입 시 안전모를 착용하지 않는다."
],
answer: 1
},
{
q_vi: "Câu 2: Công việc nào cần người giám sát ?",
q_ko: "2. 감시인을 배치해야 할 작업은?",
options_vi: ["A. Điện", "B. Không gian kín", "C. Trên cao", "D. Hóa chất"],
options_ko: ["A. 전기 작업", "B. 밀폐 작업", "C. 고소 작업", "D. 화학물질 작업"],
answer: 1
},
{
q_vi: "Câu 3: Nội dung thuộc 8 quy tắc sống còn khi làm việc trong không gian kín ?",
q_ko: "3. 8대 생명룰 관련 밀폐공간 작업 안전 수칙은?",
options_vi: [
"A. Sử dụng mặt nạ phòng độc khi làm việc",
"B. Loại bỏ các chất dễ cháy trong không gian kín",
"C. Lắp đặt hệ thống thông gió",
"D. Kiểm tra nồng độ oxi trước, trong khi làm việc"
],
options_ko: [
"A. 작업 시 방독마스크를 착용한다.",
"B. 밀폐 공간 내 가연물을 제거한다.",
"C. 환기설비를 설치한다.",
"D. 작업 전, 중 산소농도를 측정한다."
],
answer: 3
},
{
q_vi: "Câu 4: Hạng mục nào thuộc vi phạm 8 quy tắc sống còn ?",
q_ko: "4. 8대 생명룰 위반 행위인 것은?",
options_vi: [
"A. Không đi giày khi kéo xe",
"B. Không dùng bút thử điện hoặc thiết bị đo kiểm tra tình trạng có điện trước khi làm việc",
"C. Không đội mũ bảo hộ khi vào máy",
"D. Không đeo mặt nạ phòng độc khi làm với hóa chất"
],
options_ko: [
"A. 대차, Hand-lift 등 이동 시 안전화를 착용하지 않는다.",
"B. 검전기(계측기)를 사용하여 활선 유무를 확인하지 않는다.",
"C. 장비 내부 진입 시 안전모를 착용하지 않는다.",
"D. 화학물질 작업 시 방독마스크를 착용하지 않는다."
],
answer: 1
},
{
q_vi: "Câu 5: Nội dung nào sau đây thuộc 8 quy tắc sống còn?",
q_ko: "5. 8대 생명룰에 해당되는 것은?",
options_vi: [
"A. Lái xe nâng phải có đầy đủ chứng chỉ lái xe và được đào tạo an toàn trước khi làm việc",
"B. Không làm việc nếu không an toàn",
"C. Thực hiện biện pháp ngăn chặn rơi, đổ khi làm việc với vật nặng.",
"D. Kiểm tra dụng cụ và cho dán tag an toàn trước khi vào làm việc"
],
options_ko: [
"A. 지게차 작업 전 운전자가 필수 면허/자격 등 가지고 안전교육을 이수해야 한다.",
"B. 안전하지 않으면 작업하지 않는다.",
"C. 중량물 작업은 이탈, 전도의 방지 조치를 실시한다.",
"D. 작업 전 작업도구를 점검하여 안전인증 Tag 부착한 후 작업한다."
],
answer: 2
},
{
q_vi: "Câu 6: Biện pháp nào không ngăn chặn lật đổ khi kéo vật nặng ?",
q_ko: "6. 중량물 취급 시 이탈/전도 방지 대책이 아닌 것은?",
options_vi: [
"A. Xác định trọng tâm vật nặng và đặt trọng tâm nằm trong mặt phẳng xe",
"B. Giữ hàng hóa khi di chuyển lên dốc",
"C. Sử dụng 2 xe kích tay để di chuyển 1 vật",
"D. Thực hiện biện pháp chằng buộc đối với vật cồng kềnh"
],
options_ko: [
"A. 중량물 무게중심을 확인하여 대차 등 평면에 위치시킨다.",
"B. 경사로 이동 시 적재물을 고정 조치한다.",
"C. Hand-lift 2대를 사용하여 적재물 1개를 이동한다.",
"D. 큰 적재물을 이동할 경우 고정 조치를 실시한다."
],
answer: 2
},
{
q_vi: "Câu 7: Nội dung nào sau đây không thuộc 8 quy tắc sống còn?",
q_ko: "7. 8대 생명룰에 해당되지 않는 것은?",
options_vi: [
"A. Khi làm việc với điện cần xác nhận trạng thái không có điện",
"B. Khi làm việc với hóa chất cần sử dụng đồ bảo hộ chống hóa chất",
"C. Với các thiết bị an toàn cấm không được tùy tiện gỡ bỏ và thay đổi, khi cần gỡ bỏ/thay đổi phải nhận được sự phê duyệt.",
"D. Khi làm việc với vật nặng cần có biện pháp ngăn chặn lật đổ"
],
options_ko: [
"A. 전기 작업은 비활선 상태를 확인 후 작업한다.",
"B. 화학물질 작업 시 내화학보호구를 착용해야 한다.",
"C. 안전장치는 임의해제 및 변경을 금지하고, 필요할 경우 승인을 득한다.",
"D. 중량물 작업은 이탈, 전도의 방지 조치를 실시한다."
],
answer: 1
},
{
q_vi: "Câu 8: Biện pháp ngăn chặn rơi ngã đầy đủ là :",
q_ko: "8. 추락 방지 대책은?",
options_vi: [
"A. Khi di chuyển thì tháo móc dây đai an toàn ra",
"B. Đeo dây đai an toàn và dây được móc vào vật cố định",
"C. Đeo dây đai an toàn",
"D. Dây đai an toàn không có giảm sóc"
],
options_ko: [
"A. 이동 시 안전대 걸이를 해체한다.",
"B. 안전대를 착용하고 안전대 걸이를 체결한다.",
"C. 안전대를 착용한다.",
"D. 충격방지장치가 없는 안전대를 착용한다."
],
answer: 1
},
{
q_vi: "Câu 9: Hành động nào vi phạm 8 quy tắc sống còn ?",
q_ko: "9. 8대 생명룰 위반 행위는?",
options_vi: [
"A. Không đội mũ khi vào line setup",
"B. Không đào tạo trước khi làm việc",
"C. Không thắt dây an toàn khi làm việc trên cao",
"D. Không đi giày bảo hộ khi kéo xe"
],
options_ko: [
"A. Line Set-up 시 안전모를 착용하지 않는다.",
"B. 작업 전 안전교육을 실시하지 않는다.",
"C. 고소 작업 시 안전대를 착용하지 않는다.",
"D. 대차, Hand-lift 등 이동 시 안전화를 착용하지 않는다."
],
answer: 2
},
{
q_vi: "Câu 10: Khi làm việc với hóa chất yêu cầu không đúng với người lao động là :",
q_ko: "10. 화학물질 작업 시 작업자가 해야 하지 않을 것은?",
options_vi: [
"A. Xem MSDS nếu không biết thông tin khi làm việc",
"B. Sử dụng đồ bảo hộ phù hợp",
"C. Không cần đồ bảo hộ khi đã làm quen với công việc",
"D. Hiểu biết về thông tin hóa chất đang sử dụng"
],
options_ko: [
"A. 작업 시 화학물질 관련 정보를 인지하지 못 할 경우 MSDS를 본다.",
"B. 적합한 안전보호구를 착용한다.",
"C. 작업에 익숙해지면 안전보호구를 착용하지 않아도 된다.",
"D. 사용 중인 화학물질에 대해 인지한다."
],
answer: 2
},
{
q_vi: "Câu 11: Đâu không phải nội dung chính khi thực hiện 'My safety'?",
q_ko: "11. 'My safety' 활동의 주요 내용이 아닌 것은?",
options_vi: [
"A. Biện pháp an toàn khi làm việc",
"B. Kiểm tra sức khỏe người lao động",
"C. Nội dung công việc thực hiện",
"D. Rủi ro khi làm việc"
],
options_ko: [
"A. 작업의 보호 대책",
"B. 작업자 건강상태 확인",
"C. 작업 내용",
"D. 작업의 위험성"
],
answer: 1
},
{
q_vi: "Câu 12: Nội dung nào không vi phạm lỗi an toàn?",
q_ko: "12. 안전 위반 행위가 아닌 것은?",
options_vi: [
"A. Che chắn cửa tủ điện",
"B. Che chắn cửa Door interlock",
"C. Che chắn tủ cứu hỏa",
"D. Che chắn lối thoát hiểm trong line"
],
options_ko: [
"A. 배전기 방해 적재",
"B. 인터락 도어 방해 적재",
"C. 소화전 방해 적재",
"D. 생산 현장에 대피로 방해 적재"
],
answer: 1
},
{
q_vi: "Câu 13: Mũ bảo hộ của người giám sát lửa khi kiêm nhiệm công việc quản lý an toàn là màu gì?",
q_ko: "13. 화재감시인이 안전담당자 역할 겸임 시 안전모의 색깔은?",
options_vi: ["A. Màu cam", "B. Màu đỏ", "C. Màu vàng", "D. Màu xanh"],
options_ko: ["A. 주황색", "B. 빨간색", "C. 노란색", "D. 파란색"],
answer: 1
},
{
q_vi: "Câu 14: Người xi nhan đội mũ màu gì?",
q_ko: "14. 신호수의 안전모 색깔은?",
options_vi: ["A. Màu vàng", "B. Màu xanh", "C. Màu trắng", "D. Màu đỏ"],
options_ko: ["A. 노란색", "B. 파란색", "C. 흰색", "D. 빨간색"],
answer: 0
},
{
q_vi: "Câu 15: Dây đai an toàn cần được kiểm tra bao lâu 1 lần?",
q_ko: "15. 안전대 점검 주기는?",
options_vi: ["A. 3 tháng", "B. 1 năm", "C. 5 tháng", "D. 6 tháng"],
options_ko: ["A. 3개월/회", "B. 1년/회", "C. 5개월/회", "D. 6개월/회"],
answer: 0
},
{
q_vi: "Câu 16: Tiêu chuẩn đúng của rulo?",
q_ko: "16. 릴선의 안전 기준 관련 옳은 것은?",
options_vi: [
"A. Trường hợp sử dụng thiết bị cách ổ cắm 3m không cần tời hết dây trong cuộn rulo",
"B. Có nhiều nhất 3 ổ cắm",
"C. Có ELCB chống giật",
"D. Lỗ cắm có đường kính 4mm"
],
options_ko: [
"A. 콘센트와의 간격이 3m일 경우 릴선 전선을 다 풀지 않아도 된다.",
"B. 콘센트 최대 3개만 있다.",
"C. 감전방지 ELCB가 있는 것",
"D. 콘센트 구멍의 직경은 4mm다."
],
answer: 2
},
{
q_vi: "Câu 17: Thang chữ A được sử dụng trong trường hợp nào (loại không có lan can)?",
q_ko: "17. A형 사다리 (난간이 없는 것) 사용할 수 있는 경우는?",
options_vi: [
"A. Sử dụng khi làm việc trong phạm vi hẹp",
"B. Chỉ sử dụng để di chuyển",
"C. Sử dụng trong mọi trường hợp bất kỳ",
"D. Không được sử dụng"
],
options_ko: [
"A. 협소 공간에 작업 시 사용할 수 있다.",
"B. 이동 시에만 사용할 수 있다.",
"C. 아무때나 사용할 수 있다.",
"D. 사용할 수 없다."
],
answer: 1
},
{
q_vi: "Câu 18: Tiêu chuẩn làm việc với thang bàn?",
q_ko: "18. 작업발판의 안전 기준 관련 옳은 것은?",
options_vi: [
"A. Thang bàn cao dưới 1,2m không cần chân chống phụ",
"B. Thang bàn cao dưới 1,8m không cần chân chống phụ",
"C. Thang bàn cao dưới 1,8m không cần lan can",
"D. Thang bàn cao dưới 1,2m phải có lan can"
],
options_ko: [
"A. 작업발판의 높이는 1,2m 미만의 경우 아웃트리거가 필요없다.",
"B. 작업발판의 높이는 1,8m 미만의 경우 아웃트리거가 필요없다.",
"C. 작업발판의 높이는 1,8m 미만의 경우 안전난간이 필요없다.",
"D. 작업발판의 높이는 1,2m 미만의 경우 아웃트리거가 필요하다."
],
answer: 0
},
{
q_vi: "Câu 19: Độ rộng của bề mặt thang nhỏ nhất có thể là bao nhiêu?",
q_ko: "19. 사다리 발판의 최소 넓이는?",
options_vi: ["A. 40 cm", "B. 25 cm", "C. 30 cm", "D. 35 cm"],
options_ko: ["A. 40 cm", "B. 25 cm", "C. 30 cm", "D. 35 cm"],
answer: 2
},
{
q_vi: "Câu 20: Vật nặng là vật có trọng lượng từ bao nhiêu kg trở lên?",
q_ko: "20. 중량물의 최소 무게는?",
options_vi: ["A. 6 kg", "B. 5 kg", "C. 4 kg", "D. 7 kg"],
options_ko: ["A. 6 kg", "B. 5 kg", "C. 4 kg", "D. 7 kg"],
answer: 1
}
]
},
{
id: "2번",
name_vi: "Mã đề 2 (2번 - 20 câu)",
name_ko: "2번 시험 (20문항)",
questions: [
{
q_vi: "Câu 1: Quy định an toàn nào đúng khi làm công việc sinh nhiệt?",
q_ko: "1. 화기 작업 시 옳은 것은?",
options_vi: [
"A. Loại bỏ những vật dễ cháy xung quanh trên 2m",
"B. Bố trí 1 bình cứu hỏa gần vị trí làm việc",
"C. Loại bỏ những vật dễ cháy xung quanh và lắp bạt chắn lửa",
"D. Không bố trí người giám sát"
],
options_ko: [
"A. 주변 2m 이내 가연물을 제거한다.",
"B. 작업 장소 주변에 소화기를 비치한다.",
"C. 주변에 가연물을 제거하고 불받이포를 설치한다.",
"D. 감시인을 배치하지 않는다."
],
answer: 2
},
{
q_vi: "Câu 2: Hoạt động 'My safety' được thực hiện vào thời gian nào?",
q_ko: "2. 'My Safety' 활동을 실시하는 시점은?",
options_vi: [
"A. Khi lập kế hoạch làm việc",
"B. Khi kết thúc công việc",
"C. Trước khi làm việc",
"D. 1 tuần/lần"
],
options_ko: [
"A. 안전작업계획서 작성 시",
"B. 작업 완료 후",
"C. 작업 전",
"D. 주 1회"
],
answer: 2
},
{
q_vi: "Câu 3: Khi làm việc với hóa chất yêu cầu không đúng với người lao động là:",
q_ko: "3. 화학물질 작업 시 작업자가 해야 하지 않을 것은?",
options_vi: [
"A. Sử dụng đồ bảo hộ phù hợp",
"B. Không cần đồ bảo hộ khi đã làm quen với công việc",
"C. Hiểu biết về thông tin hóa chất đang sử dụng",
"D. Xem MSDS nếu không biết thông tin khi làm việc"
],
options_ko: [
"A. 적합한 안전보호구를 착용한다.",
"B. 작업에 익숙해지면 안전보호구를 착용하지 않아도 된다.",
"C. 사용 중인 화학물질에 대해 인지한다.",
"D. 작업 시 화학물질 관련 정보를 인지하지 못 할 경우 MSDS를 본다."
],
answer: 1
},
{
q_vi: "Câu 4: Nội dung thuộc 8 quy tắc sống còn khi làm việc với xe nâng?",
q_ko: "4. 8대 생명룰에 해당되는 지게차 작업 관련 내용은?",
options_vi: [
"A. Kiểm tra các thiết bị an toàn của xe nâng trước khi làm việc",
"B. Khi làm việc với xe nâng cần có người xi nhan khi di chuyển",
"C. Khi làm việc với xe nâng cần tuân thủ tốc độ giới hạn và thắt dây đai an toàn",
"D. Khi làm việc với xe nâng cần mang đầy đủ đồ bảo hộ"
],
options_ko: [
"A. 지게차 작업 전 안전장치를 점검하고 작업한다.",
"B. 지게차 이동 시 신호수를 배치해야 한다.",
"C. 지게차 작업은 사내 속도 등을 준수하고 안전벨트를 착용한다.",
"D. 지게차 작업 시 안전보호구를 착용해야 한다."
],
answer: 2
},
{
q_vi: "Câu 5: Nội dung thuộc 8 quy tắc sống còn khi làm việc trong không gian kín?",
q_ko: "5. 8대 생명룰 관련 밀폐공간 작업 안전 수칙은?",
options_vi: [
"A. Lắp đặt hệ thống thông gió",
"B. Kiểm tra nồng độ oxi trước, trong khi làm việc",
"C. Sử dụng mặt nạ phòng độc khi làm việc",
"D. Loại bỏ các chất dễ cháy trong không gian kín"
],
options_ko: [
"A. 환기설비를 설치한다.",
"B. 작업 전, 중 산소농도를 측정한다.",
"C. 작업 시 방독마스크를 착용한다.",
"D. 밀폐 공간 내 가연물을 제거한다."
],
answer: 1
},
{
q_vi: "Câu 6: Quy định nào không đúng khi làm việc với vật nặng?",
q_ko: "6. 중량물 작업 시 옳지 않은 것은?",
options_vi: [
"A. Dán biểu thị trọng tâm vật nặng",
"B. Lập bản kế hoạch làm việc với vật nặng",
"C. Không cần trang bị bảo hộ",
"D. Cần chằng buộc hàng hóa để tránh lật đổ"
],
options_ko: [
"A. 중량물 무게중심을 표시한다.",
"B. 중량물취급계획서를 작성한다.",
"C. 안전보호구를 착용하지 않아도 된다.",
"D. 중량물 이탈/전도 방지 대책을 실시한다."
],
answer: 2
},
{
q_vi: "Câu 7: Quy định nào đúng khi làm việc trong không gian kín?",
q_ko: "7. 밀폐공간 작업 시 옳은 것은?",
options_vi: [
"A. Không đo nồng độ khí CO",
"B. Đo nồng độ oxy sau khi làm việc",
"C. Đo nồng độ khí oxy trước và trong khi làm việc",
"D. Không đo nồng độ oxy khi làm việc"
],
options_ko: [
"A. CO 농도를 측정하지 않는다.",
"B. 작업 후 산소농도를 측정한다.",
"C. 작업 전, 중 산소농도를 측정한다.",
"D. 작업 중 산소농도를 측정하지 않는다."
],
answer: 2
},
{
q_vi: "Câu 8: Biện pháp nào không ngăn chặn lật đổ khi kéo vật nặng?",
q_ko: "8. 중량물 취급 시 이탈/전도 방지 대책이 아닌 것은?",
options_vi: [
"A. Giữ hàng hóa khi di chuyển lên dốc",
"B. Sử dụng 2 xe kích tay để di chuyển 1 vật",
"C. Thực hiện biện pháp chằng buộc đối với vật cồng kềnh",
"D. Xác định trọng tâm vật nặng và đặt trọng tâm nằm trong mặt phẳng xe"
],
options_ko: [
"A. 경사로 이동 시 적재물을 고정 조치한다.",
"B. Hand-lift 2대를 사용하여 적재물 1개를 이동한다.",
"C. 큰 적재물을 이동할 경우 고정 조치를 실시한다.",
"D. 중량물 무게중심을 확인하여 대차 등 평면에 위치시킨다."
],
answer: 1
},
{
q_vi: "Câu 9: Quy định nào không đúng khi làm việc trong không gian kín?",
q_ko: "9. 옳지 않은 밀폐공간 작업 안전 수칙은?",
options_vi: [
"A. Làm việc khi nồng độ oxy trong giới hạn cho phép (19.5% ~ dưới 23.5%)",
"B. Khi làm việc bố trí người giám sát và liên tục thực hiện thông gió",
"C. Trang bị đồ bảo hộ đề phòng bị ngạt",
"D. Người giám sát, quản lý an toàn thường trực bên trong không gian kín"
],
options_ko: [
"A. 산소농도 19.5% 이상 23.5% 미만 시에만 출입 가능하다.",
"B. 작업 시 밀폐감시인을 배치하며 충분히 환기될 수 있도록 한다.",
"C. 질식방지보호구를 착용하고 작업한다.",
"D. 밀폐감시인과 안전담당자가 밀폐 공간 내에 상주하여 관리한다."
],
answer: 3
},
{
q_vi: "Câu 10: Nội dung thuộc 8 quy tắc sống còn khi làm việc với điện?",
q_ko: "10. 8대 생명룰에 해당되는 전기 작업 관련 내용은?",
options_vi: [
"A. Khi làm việc với điện phải mang theo mũ bảo hộ",
"B. Khi làm việc với điện cần có 2 người 1 tổ",
"C. Khi làm việc với điện phải xác nhận trạng thái không có điện",
"D. Đào tạo an toàn trước khi làm việc với điện"
],
options_ko: [
"A. 전기 작업 시 안전모를 착용해야 한다.",
"B. 전기 작업 시 2인1조로 작업해야 한다.",
"C. 전기 작업은 비활선 상태를 확인 후 작업한다.",
"D. 전기 작업 시 안전교육을 받아야 한다."
],
answer: 2
},
{
q_vi: "Câu 11: Hạng mục nào sai khi phát sinh công việc nguy hiểm?",
q_ko: "11. 위험 작업 발생 시 옳지 않은 것은?",
options_vi: [
"A. Có thể sử dụng giấy phép chủng loại bình thường",
"B. Phải thực hiện thẩm định công việc nguy hiểm",
"C. Đăng ký giấy phép chủng loại công việc nguy hiểm",
"D. In bản thẩm định có tiếng Việt đặt tại khu vực làm việc"
],
options_ko: [
"A. 일반작업 종류로 안전작업허가를 신청할 수 있다.",
"B. 위험작업 심의를 실시해야 한다.",
"C. 위험작업 종류로 안전작업허가를 신청한다.",
"D. 작업장소에 작업심의 현지어본을 비치해야 한다."
],
answer: 0
},
{
q_vi: "Câu 12: Nội dung nào không vi phạm lỗi an toàn?",
q_ko: "12. 안전 위반 행위가 아닌 것은?",
options_vi: [
"A. Che chắn lối thoát hiểm trong line",
"B. Che chắn cửa tủ điện",
"C. Che chắn cửa Door interlock",
"D. Che chắn tủ cứu hỏa"
],
options_ko: [
"A. 생산 현장에 대피로 방해 적재",
"B. 배전기 방해 적재",
"C. 인터락 도어 방해 적재",
"D. 소화전 방해 적재"
],
answer: 2
},
{
q_vi: "Câu 13: Dây đai an toàn cần được kiểm tra bao lâu 1 lần?",
q_ko: "13. 안전대 점검 주기는?",
options_vi: ["A. 6 tháng", "B. 3 tháng", "C. 1 năm", "D. 5 tháng"],
options_ko: ["A. 6개월/회", "B. 3개월/회", "C. 1년/회", "D. 5개월/회"],
answer: 1
},
{
q_vi: "Câu 14: Tiêu chuẩn đúng của rulo?",
q_ko: "14. 릴선의 안전 기준 관련 옳은 것은?",
options_vi: [
"A. Trường hợp sử dụng thiết bị cách ổ cắm 3m không cần tời hết dây trong cuộn rulo",
"B. Có nhiều nhất 3 ổ cắm",
"C. Có ELCB chống giật",
"D. Lỗ cắm có đường kính 4mm"
],
options_ko: [
"A. 콘센트와의 간격이 3m일 경우 릴선 전선을 다 풀지 않아도 된다.",
"B. 콘센트 최대 3개만 있다.",
"C. 감전방지 ELCB가 있는 것",
"D. 콘센트 구멍의 직경은 4mm다."
],
answer: 2
},
{
q_vi: "Câu 15: Mũ bảo hộ của người giám lửa khi kiêm nhiệm công việc quản lý an toàn là màu gì?",
q_ko: "15. 화재감시인이 안전담당자 역할 겸임 시 안전모의 색깔은?",
options_vi: ["A. Màu xanh", "B. Màu cam", "C. Màu đỏ", "D. Màu vàng"],
options_ko: ["A. 파란색", "B. 주황색", "C. 빨간색", "D. 노란색"],
answer: 2
},
{
q_vi: "Câu 16: Đường kính tiêu chuẩn dây cứu sinh là bao nhiêu?",
q_ko: "16. 생명줄의 표준 직경은?",
options_vi: ["A. 1.6 cm", "B. 1.7 cm", "C. 1.5 cm", "D. 1.4 cm"],
options_ko: ["A. 1.6 cm", "B. 1.7 cm", "C. 1.5 cm", "D. 1.4 cm"],
answer: 0
},
{
q_vi: "Câu 17: Tiêu chuẩn nào sai khi áp dụng cho máy cắt:",
q_ko: "17. 절단기 관련 옳지 않은 것은?",
options_vi: [
"A. Sử dụng khẩu trang chống bụi và kính bảo hộ khi làm việc",
"B. Sử dụng trong xưởng sản xuất phải lắp bạt ngăn lửa",
"C. Cần có tiếp địa vỏ ngoài máy cắt",
"D. Kiểm tra đá cắt trước khi làm việc"
],
options_ko: [
"A. 작업 시 방진마스크 및 보호경을 착용하고 작업한다.",
"B. 생산 구역에 작업 시 불받이포를 설치하고 작업해야 한다.",
"C. 절단기 외부에 접지가 있어야 한다.",
"D. 작업 전 절단날을 점검해야 한다."
],
answer: 1
},
{
q_vi: "Câu 18: Tiêu chuẩn làm việc với thang bàn?",
q_ko: "18. 작업발판의 안전 기준 관련 옳은 것은?",
options_vi: [
"A. Thang bàn cao dưới 1,2m phải có lan can",
"B. Thang bàn cao dưới 1,2m không cần chân chống phụ",
"C. Thang bàn cao dưới 1,8m không cần chân chống phụ",
"D. Thang bàn cao dưới 1,8m không cần lan can"
],
options_ko: [
"A. 작업발판의 높이는 1,2m 미만의 경우 아웃트리거가 필요하다.",
"B. 작업발판의 높이는 1,2m 미만의 경우 아웃트리거가 필요없다.",
"C. 작업발판의 높이는 1,8m 미만의 경우 아웃트리거가 필요없다.",
"D. 작업발판의 높이는 1,8m 미만의 경우 안전난간이 필요없다."
],
answer: 1
},
{
q_vi: "Câu 19: Vật nặng là vật có trọng lượng từ bao nhiêu kg trở lên?",
q_ko: "19. 중량물의 최소 무게는?",
options_vi: ["A. 7 kg", "B. 6 kg", "C. 5 kg", "D. 4 kg"],
options_ko: ["A. 7 kg", "B. 6 kg", "C. 5 kg", "D. 4 kg"],
answer: 2
},
{
q_vi: "Câu 20: Trong bảng kế hoạch làm việc với vật nặng không có nội dung nào?",
q_ko: "20. 중량물취급계획서에 표시하지 않는 사항은?",
options_vi: ["A. Trọng tâm vật nặng", "B. Kích thước vật nặng", "C. Quãng đường di chuyển", "D. Giá trị vật nặng"],
options_ko: ["A. 중량물 무게중심", "B. 중량물 크기", "C. 이동동선", "D. 중량물 가치"],
answer: 3
}
]
},
{
id: "3번",
name_vi: "Mã đề 3 (3번 - 20 câu)",
name_ko: "3번 시험 (20문항)",
questions: [
{
q_vi: "Câu 1: Nội dung thuộc 8 quy tắc sống còn khi làm việc trong không gian kín?",
q_ko: "1. 8대 생명룰 관련 밀폐공간 작업 안전 수칙은?",
options_vi: [
"A. Loại bỏ các chất dễ cháy trong không gian kín",
"B. Lắp đặt hệ thống thông gió",
"C. Kiểm tra nồng độ oxi trước, trong khi làm việc",
"D. Sử dụng mặt nạ phòng độc khi làm việc"
],
options_ko: [
"A. 밀폐 공간 내 가연물을 제거한다.",
"B. 환기설비를 설치한다.",
"C. 작업 전, 중 산소농도를 측정한다.",
"D. 작업 시 방독마스크를 착용한다."
],
answer: 2
},
{
q_vi: "Câu 2: Hành động nào được coi là tác động vào thiết bị an toàn khi vào máy?",
q_ko: "2. 장비 내 진입 시 안전장치 관련 위반 행위는?",
options_vi: [
"A. Vào máy không đội mũ bảo hộ",
"B. Mở cửa vào máy không dùng biển cảnh báo che màn hình Touch",
"C. Sử dụng chương trình setup: mở cửa door interlock để giám sát thiết bị hoạt động",
"D. Vào trong máy không rút chìa khóa"
],
options_ko: [
"A. 장비 내부 진입 시 안전모를 착용하지 않는다.",
"B. 장비 내부 진입 시 조작 패널에 조작금지 표지판을 부착하지 않는다.",
"C. Interlock Door Open하여 장비 가동 Monitoring하기 위한 프로그램을 설치한다.",
"D. 장비 내부 진입 시 Key를 소지하지 않는다."
],
answer: 2
},
{
q_vi: "Câu 3: Khoảng cách an toàn tối thiểu với xe nâng là bao nhiêu?",
q_ko: "3. 지게차와의 최소 이격거리는?",
options_vi: ["A. 1.5m", "B. 2.5m", "C. 3m", "D. 2m"],
options_ko: ["A. 1.5m", "B. 2.5m", "C. 3m", "D. 2m"],
answer: 3
},
{
q_vi: "Câu 4: Biện pháp nào không phải là biện pháp chống rò rỉ hóa chất?",
q_ko: "4. 화학물질 Leak 방지 대책이 아닌 것은?",
options_vi: [
"A. Khóa van tank hóa chất sau khi sử dụng",
"B. Nắp chặt can hóa chất",
"C. Treo bảng MSDS tại vị trí làm việc",
"D. Sử dụng khay chống tràn"
],
options_ko: [
"A. 화학물질 취급 후 Tank Valve 잠근다.",
"B. 화학물질 통의 뚜껑을 단단히 닫는다.",
"C. 작업장에 MSDS를 부착한다.",
"D. 방유턱을 설치한다."
],
answer: 2
},
{
q_vi: "Câu 5: Nội dung thuộc 8 quy tắc sống còn khi làm việc với xe nâng?",
q_ko: "5. 8대 생명룰에 해당되는 지게차 작업 관련 내용은?",
options_vi: [
"A. Kiểm tra các thiết bị an toàn của xe nâng trước khi làm việc",
"B. Khi làm việc với xe nâng cần có người xi nhan khi di chuyển",
"C. Khi làm việc với xe nâng cần tuân thủ tốc độ giới hạn và thắt dây đai an toàn",
"D. Khi làm việc với xe nâng cần mang đầy đủ đồ bảo hộ"
],
options_ko: [
"A. 지게차 작업 전 안전장치를 점검하고 작업한다.",
"B. 지게차 이동 시 신호수를 배치해야 한다.",
"C. 지게차 작업은 사내 속도 등을 준수하고 안전벨트를 착용한다.",
"D. 지게차 작업 시 안전보호구를 착용해야 한다."
],
answer: 2
},
{
q_vi: "Câu 6: Làm việc từ chiều cao bao nhiêu trở lên được tính là làm việc trên cao phải đeo đai an toàn?",
q_ko: "6. 작업 시 안전대를 착용하여 작업해야 하는 높이는?",
options_vi: ["A. 4m", "B. 2m", "C. 1.8m", "D. 3m"],
options_ko: ["A. 4m", "B. 2m", "C. 1.8m", "D. 3m"],
answer: 1
},
{
q_vi: "Câu 7: Người có quyền khóa LOTO tổng là ai?",
q_ko: "7. Người có quyền khóa LOTO tổng là ai? (선임 LOTO 권한자)",
options_vi: [
"A. Nhân viên LGD level 2",
"B. Nhân viên LGD level 1 hoặc 2",
"C. Nhân viên vendor level 1 hoặc 2",
"D. Nhân viên vendor level 2"
],
options_ko: [
"A. LGD Level 2 작업자",
"B. LGD Level 1 또는 Level 2 작업자",
"C. Level 1 또는 Level 2 작업자 (협력사)",
"D. Level 2 작업자 (협력사)"
],
answer: 0
},
{
q_vi: "Câu 8: Quy định an toàn nào không đúng khi làm công việc với hóa chất?",
q_ko: "8. 옳지 않은 화학물질 작업 안전 수칙은?",
options_vi: [
"A. Cần có biện pháp ngăn chặn rò rỉ hóa chất",
"B. Treo bảng MSDS tại vị trí làm việc",
"C. Bảo quản hóa chất cẩn thận trong tủ hóa chất",
"D. Sử dụng khẩu trang y tế khi làm việc với chất độc hại"
],
options_ko: [
"A. 화학물질 작업은 누출방지 조치를 한다.",
"B. 작업장소에 MSDS를 부착한다.",
"C. 화학물질 보관함 내에 화학물질을 보관한다.",
"D. 독성물질 취급 시 의료용 마스크를 착용하고 작업한다."
],
answer: 3
},
{
q_vi: "Câu 9: Đồ bảo hộ cần khi làm việc với điện?",
q_ko: "9. 전기 작업 시 착용해야 하는 안전보호구는?",
options_vi: [
"A. Giày, mũ, găng tay cách điện",
"B. Giày bảo hộ",
"C. Mũ bảo hộ",
"D. Găng tay cách điện"
],
options_ko: [
"A. 절연장갑, 안전모, 안전화",
"B. 안전화",
"C. 안전모",
"D. 절연장갑"
],
answer: 0
},
{
q_vi: "Câu 10: Tốc độ tối đa của xe nâng khi di chuyển trong công ty?",
q_ko: "10. 지게차 사내 이동 시 제한 속도는?",
options_vi: ["A. 6 km/h", "B. 10 km/h", "C. 20 km/h", "D. 15 km/h"],
options_ko: ["A. 6 km/h", "B. 10 km/h", "C. 20 km/h", "D. 15 km/h"],
answer: 1
},
{
q_vi: "Câu 11: Nội dung nào không vi phạm lỗi an toàn?",
q_ko: "11. 안전 위반 행위가 아닌 것은?",
options_vi: [
"A. Che chắn cửa tủ điện",
"B. Che chắn cửa Door interlock",
"C. Che chắn tủ cứu hỏa",
"D. Che chắn lối thoát hiểm trong line"
],
options_ko: [
"A. 배전기 방해 적재",
"B. 인터락 도어 방해 적재",
"C. 소화전 방해 적재",
"D. 생산 현장에 대피로 방해 적재"
],
answer: 1
},
{
q_vi: "Câu 12: Nội dung nào sai khi di chuyển vật tư bằng xe đẩy?",
q_ko: "12. 대차 이동 관련 옳지 않은 것은?",
options_vi: [
"A. Luôn đi giày bảo hộ ngay cả khi xe không có hàng hóa",
"B. Không chất xếp vật tư cao quá 1.5m",
"C. Đặt xe ở giữa cửa để cửa tự động (auto door) không đóng lại",
"D. Khi kéo xe qua cửa phải có người hỗ trợ giữ cửa luôn mở"
],
options_ko: [
"A. 물품 미적재 시에도 안전화를 착용하여 이동한다.",
"B. 물품을 1.5m 이상 적재하지 않는다.",
"C. 자동문이 닫히지 않도록 중간에 대차를 세워 놓는다.",
"D. 대차, Hand-lift 등 자동문 통과 시 문을 잡아 주는 인원을 배치해야 한다."
],
answer: 2
},
{
q_vi: "Câu 13: Đường kính tiêu chuẩn dây cứu sinh là bao nhiêu?",
q_ko: "13. 생명줄의 표준 직경은?",
options_vi: ["A. 1.7 cm", "B. 1.5 cm", "C. 1.4 cm", "D. 1.6 cm"],
options_ko: ["A. 1.7 cm", "B. 1.5 cm", "C. 1.4 cm", "D. 1.6 cm"],
answer: 3
},
{
q_vi: "Câu 14: Lỗi không sử dụng bảo hộ lao động thuộc công việc bình thường bị phạt mấy điểm?",
q_ko: "14. 일반 작업 시 보호구 미 착용 위반 행위의 벌점은?",
options_vi: ["A. 3", "B. 2", "C. 1", "D. 4"],
options_ko: ["A. 3", "B. 2", "C. 1", "D. 4"],
answer: 1
},
{
q_vi: "Câu 15: Dây đai an toàn cần được kiểm tra bao lâu 1 lần?",
q_ko: "15. 안전대 점검 주기는?",
options_vi: ["A. 5 tháng", "B. 6 tháng", "C. 3 tháng", "D. 1 năm"],
options_ko: ["A. 5개월/회", "B. 6개월/회", "C. 3개월/회", "D. 1년/회"],
answer: 2
},
{
q_vi: "Câu 16: Loại nào thuộc bảo hộ lao động?",
q_ko: "16. 안전보호구에 해당된 것은?",
options_vi: [
"A. Bút thử điện",
"B. Găng tay chống hóa chất",
"C. Áo smock",
"D. Găng tay tĩnh điện"
],
options_ko: [
"A. 검전기 (계측기)",
"B. 내화학장갑",
"C. 방진복",
"D. 정전장갑"
],
answer: 1
},
{
q_vi: "Câu 17: Tiêu chuẩn nào sai khi áp dụng cho máy cắt:",
q_ko: "17. 절단기 관련 옳지 않은 것은?",
options_vi: [
"A. Sử dụng khẩu trang chống bụi và kính bảo hộ khi làm việc",
"B. Sử dụng trong xưởng sản xuất phải lắp bạt ngăn lửa",
"C. Cần có tiếp địa vỏ ngoài máy cắt",
"D. Kiểm tra đá cắt trước khi làm việc"
],
options_ko: [
"A. 작업 시 방진마스크 및 보호경을 착용하고 작업한다.",
"B. 생산 구역에 작업 시 불받이포를 설치하고 작업해야 한다.",
"C. 절단기 외부에 접지가 있어야 한다.",
"D. 작업 전 절단날을 점검해야 한다."
],
answer: 1
},
{
q_vi: "Câu 18: Công cụ nào không cần dán tag quản lý của bộ phận an toàn?",
q_ko: "18. 안전인증 Tag 부착 필요없는 작업도구는?",
options_vi: ["A. Máy hàn nhiệt", "B. Bút thử điện", "C. Đèn pha", "D. Máy cắt"],
options_ko: ["A. 용접기", "B. 검전기 (계측기)", "C. 전조등", "D. 절단기"],
answer: 1
},
{
q_vi: "Câu 19: Loại nào không thuộc thiết bị nặng?",
q_ko: "19. 중장비가 아닌 것?",
options_vi: ["A. Máy xúc", "B. Cẩu", "C. Xe nâng đứng", "D. Hand-lift (Xe kích tay)"],
options_ko: ["A. 굴착기", "B. 크레인", "C. 입식 지게차", "D. Hand-lift"],
answer: 3
},
{
q_vi: "Câu 20: Khi làm việc với vật nặng không cần giấy tờ gì?",
q_ko: "20. 중량물 작업 시 필요없는 서류는?",
options_vi: [
"A. Check list vật nặng",
"B. Bản kế hoạch làm việc với vật nặng",
"C. Bảng thông tin MSDS",
"D. Bảng biểu thị vật nặng"
],
options_ko: [
"A. 중량물 Checklist",
"B. 중량물취급계획서",
"C. MSDS",
"D. 중량물 정보표"
],
answer: 2
}
]
},
{
id: "5번",
name_vi: "Mã đề 5 (5번 - 20 câu)",
name_ko: "5번 시험 (20문항)",
questions: [
{
q_vi: "Câu 1: Biện pháp nào không ngăn chặn lật đổ khi kéo vật nặng?",
q_ko: "1. 중량물 취급 시 이탈/전도 방지 대책이 아닌 것은?",
options_vi: [
"A. Sử dụng 2 xe kích tay để di chuyển 1 vật",
"B. Thực hiện biện pháp chằng buộc đối với vật cồng kềnh",
"C. Xác định trọng tâm vật nặng và đặt trọng tâm nằm trong mặt phẳng xe",
"D. Giữ hàng hóa khi di chuyển lên dốc"
],
options_ko: [
"A. Hand-lift 2대를 사용하여 적재물 1개를 이동한다.",
"B. 큰 적재물을 이동할 경우 고정 조치를 실시한다.",
"C. 중량물 무게중심을 확인하여 대차 등 평면에 위치시킨다.",
"D. 경사로 이동 시 적재물을 고정 조치한다."
],
answer: 0
},
{
q_vi: "Câu 2: Nội dung nào sau đây thuộc 8 quy tắc sống còn?",
q_ko: "2. 8대 생명룰에 해당되는 것은?",
options_vi: [
"A. Không làm việc nếu không an toàn",
"B. Thực hiện biện pháp ngăn chặn rơi, đổ khi làm việc với vật nặng.",
"C. Kiểm tra dụng cụ và cho dán tag an toàn trước khi vào làm việc",
"D. Lái xe nâng phải có đầy đủ chứng chỉ lái xe và được đào tạo an toàn trước khi làm việc"
],
options_ko: [
"A. 안전하지 않으면 작업하지 않는다.",
"B. 중량물 작업은 이탈, 전도의 방지 조치를 실시한다.",
"C. 작업 전 작업도구를 점검하여 안전인증 Tag 부착한 후 작업한다.",
"D. 지게차 작업 전 운전자가 필수 면허/자격 등 가지고 안전교육을 이수해야 한다."
],
answer: 1
},
{
q_vi: "Câu 3: Nội dung nào sau đây không thuộc vi phạm 8 quy tắc sống còn?",
q_ko: "3. 8대 생명룰 위반 행위가 아닌 것은?",
options_vi: [
"A. Tháo bỏ Light curtain (Cảm biến an toàn)",
"B. Không đeo đai an toàn khi làm việc từ 2m trở lên",
"C. Vào máy không đeo găng tay",
"D. Xác nhận không có điện trước khi làm việc với điện"
],
options_ko: [
"A. Light curtain을 제거한다.",
"B. 2m 이상 높이 작업 시 안전대를 착용하지 않는다.",
"C. 장비 내부 진입 시 장갑을 착용하지 않는다.",
"D. 전기 작업은 비활선 상태를 확인 후 작업한다."
],
answer: 2
},
{
q_vi: "Câu 4: Làm việc từ chiều cao bao nhiêu trở lên được tính là làm việc trên cao phải đeo đai an toàn?",
q_ko: "4. 작업 시 안전대를 착용하여 작업해야 하는 높이는?",
options_vi: ["A. 1.8m", "B. 3m", "C. 4m", "D. 2m"],
options_ko: ["A. 1.8m", "B. 3m", "C. 4m", "D. 2m"],
answer: 3
},
{
q_vi: "Câu 5: Hạng mục nào thuộc vi phạm 8 quy tắc sống còn?",
q_ko: "5. 8대 생명룰 위반 행위인 것은?",
options_vi: [
"A. Không đeo mặt nạ phòng độc khi làm với hóa chất",
"B. Không đi giày khi kéo xe",
"C. Không dùng bút thử điện hoặc thiết bị đo kiểm tra tình trạng có điện trước khi làm việc",
"D. Không đội mũ bảo hộ khi vào máy"
],
options_ko: [
"A. 화학물질 작업 시 방독마스크를 착용하지 않는다.",
"B. 대차, Hand-lift 등 이동 시 안전화를 착용하지 않는다.",
"C. 검전기(계측기)를 사용하여 활선 유무를 확인하지 않는다.",
"D. 장비 내부 진입 시 안전모를 착용하지 않는다."
],
answer: 2
},
{
q_vi: "Câu 6: Quy định an toàn nào không đúng khi làm công việc với hóa chất?",
q_ko: "6. 옳지 않은 화학물질 작업 안전 수칙은?",
options_vi: [
"A. Treo bảng MSDS tại vị trí làm việc",
"B. Bảo quản hóa chất cẩn thận trong tủ hóa chất",
"C. Sử dụng khẩu trang y tế khi làm việc với chất độc hại",
"D. Cần có biện pháp ngăn chặn rò rỉ hóa chất"
],
options_ko: [
"A. 작업장소에 MSDS를 부착한다.",
"B. 화학물질 보관함 내에 화학물질을 보관한다.",
"C. 독성물질 취급 시 의료용 마스크를 착용하고 작업한다.",
"D. 화학물질 작업은 누출방지 조치를 한다."
],
answer: 2
},
{
q_vi: "Câu 7: Nội dung thuộc 8 quy tắc sống còn khi làm việc với xe nâng?",
q_ko: "7. 8대 생명룰에 해당되는 지게차 작업 관련 내용은?",
options_vi: [
"A. Khi làm việc với xe nâng cần tuân thủ tốc độ giới hạn và thắt dây đai an toàn",
"B. Khi làm việc với xe nâng cần mang đầy đủ đồ bảo hộ",
"C. Kiểm tra các thiết bị an toàn của xe nâng trước khi làm việc",
"D. Khi làm việc với xe nâng cần có người xi nhan khi di chuyển"
],
options_ko: [
"A. 지게차 작업은 사내 속도 등을 준수하고 안전벨트를 착용한다.",
"B. 지게차 작업 시 안전보호구를 착용해야 한다.",
"C. 지게차 작업 전 안전장치를 점검하고 작업한다.",
"D. 지게차 이동 시 신호수를 배치해야 한다."
],
answer: 0
},
{
q_vi: "Câu 8: Nội dung thuộc 8 quy tắc sống còn khi làm việc trong không gian kín?",
q_ko: "8. 8대 생명룰 관련 밀폐공간 작업 안전 수칙은?",
options_vi: [
"A. Sử dụng mặt nạ phòng độc khi làm việc",
"B. Loại bỏ các chất dễ cháy trong không gian kín",
"C. Lắp đặt hệ thống thông gió",
"D. Kiểm tra nồng độ oxi trước, trong khi làm việc"
],
options_ko: [
"A. 작업 시 방독마스크를 착용한다.",
"B. 밀폐 공간 내 가연물을 제거한다.",
"C. 환기설비를 설치한다.",
"D. 작업 전, 중 산소농도를 측정한다."
],
answer: 3
},
{
q_vi: "Câu 9: Quy định nào không đúng khi làm việc với xe nâng?",
q_ko: "9. 지게차 작업 시 옳지 않은 것은?",
options_vi: [
"A. Khi làm việc với xe nâng phải thắt dây an toàn",
"B. Khi làm việc với xe nâng cần tuân thủ tốc độ giới hạn (10 km/h)",
"C. Cần tuân thủ bán kính tiếp cận khi làm việc với xe nâng",
"D. Khi làm việc với xe nâng cần tuân thủ tốc độ giới hạn (20 km/h)"
],
options_ko: [
"A. 지게차 작업 시 안전벨트를 착용해야 한다.",
"B. 지게차 작업은 사내 속도 (10km/h)를 준수해야 한다.",
"C. 지게차 작업 시 접근 반경을 준수해야 한다.",
"D. 지게차 작업은 사내 속도 (20km/h)를 준수해야 한다."
],
answer: 3
},
{
q_vi: "Câu 10: Nội dung thuộc hạng mục dừng việc tức thì?",
q_ko: "10. 즉시 작업중지 항목에 해당되는 것은?",
options_vi: [
"A. Không có người giữ thang khi làm việc với thang",
"B. Bảo hộ khi làm việc bị tuột, rơi",
"C. Không kiểm tra tình trạng có điện trước khi làm việc với điện",
"D. Không bố trí người quản lý an toàn"
],
options_ko: [
"A. 사다리 작업 시 사다리를 잡아 주는 인원을 배치하지 않는다.",
"B. 작업 중 안전보호구가 이탈하거나 떨어진다.",
"C. 전기 작업 전 비활선 상태를 확인하지 않는다.",
"D. 안전담당자를 배치하지 않는다."
],
answer: 2
},
{
q_vi: "Câu 11: Nội dung nào không vi phạm lỗi an toàn?",
q_ko: "11. 안전 위반 행위가 아닌 것은?",
options_vi: [
"A. Che chắn cửa tủ điện",
"B. Che chắn cửa Door interlock",
"C. Che chắn tủ cứu hỏa",
"D. Che chắn lối thoát hiểm trong line"
],
options_ko: [
"A. 배전기 방해 적재",
"B. 인터락 도어 방해 적재",
"C. 소화전 방해 적재",
"D. 생산 현장에 대피로 방해 적재"
],
answer: 1
},
{
q_vi: "Câu 12: Tiêu chuẩn đúng cho dây đai an toàn:",
q_ko: "12. 안전대 수칙 관련 옳은 것은?",
options_vi: [
"A. Chỉ được sử dụng loại đai toàn thân (dạng xích đu)",
"B. Checksheet tem kiểm tra đai an toàn 6 tháng/lần",
"C. Được phép sử dụng loại dây đai bán thân (không phải loại xích đu)",
"D. Dây đai được cho phép sứt chỉ không quá 1.5mm"
],
options_ko: [
"A. 안전그네만 사용 가능하다.",
"B. 안전대를 6개월/회 점검 실시한다.",
"C. 안전그네가 아닌 일반 안전대를 사용 가능하다.",
"D. 1.5mm 미만 재봉실 훼손이 가능하다."
],
answer: 0
},
{
q_vi: "Câu 13: Mũ bảo hộ của người giám lửa khi kiêm nhiệm công việc quản lý an toàn là màu gì?",
q_ko: "13. 화재감시인이 안전담당자 역할 겸임 시 안전모의 색깔은?",
options_vi: ["A. Màu cam", "B. Màu đỏ", "C. Màu vàng", "D. Màu xanh"],
options_ko: ["A. 주황색", "B. 빨간색", "C. 노란색", "D. 파란색"],
answer: 1
},
{
q_vi: "Câu 14: Dây đai an toàn cần được kiểm tra bao lâu 1 lần?",
q_ko: "14. 안전대 점검 주기는?",
options_vi: ["A. 5 tháng", "B. 6 tháng", "C. 3 tháng", "D. 1 năm"],
options_ko: ["A. 5개월/회", "B. 6개월/회", "C. 3개월/회", "D. 1년/회"],
answer: 2
},
{
q_vi: "Câu 15: Lỗi không sử dụng bảo hộ lao động thuộc công việc bình thường bị phạt mấy điểm?",
q_ko: "15. 일반 작업 시 보호구 미 착용 위반 행위의 벌점은?",
options_vi: ["A. 2", "B. 1", "C. 4", "D. 3"],
options_ko: ["A. 2", "B. 1", "C. 4", "D. 3"],
answer: 0
},
{
q_vi: "Câu 16: Loại nào thuộc bảo hộ lao động?",
q_ko: "16. 안전보호구에 해당된 것은?",
options_vi: [
"A. Bút thử điện",
"B. Găng tay chống hóa chất",
"C. Áo smock",
"D. Găng tay tĩnh điện"
],
options_ko: [
"A. 검전기 (계측기)",
"B. 내화학장갑",
"C. 방진복",
"D. 정전장갑"
],
answer: 1
},
{
q_vi: "Câu 17: Thang chữ A được sử dụng trong trường hợp nào (loại không có lan can)?",
q_ko: "17. A형 사다리 (난간이 없는 것) 사용할 수 있는 경우는?",
options_vi: [
"A. Sử dụng khi làm việc trong phạm vi hẹp",
"B. Chỉ sử dụng để di chuyển",
"C. Sử dụng trong mọi trường hợp bất kỳ",
"D. Không được sử dụng"
],
options_ko: [
"A. 협소 공간에 작업 시 사용할 수 있다.",
"B. 이동 시에만 사용할 수 있다.",
"C. 아무때나 사용할 수 있다.",
"D. 사용할 수 없다."
],
answer: 1
},
{
q_vi: "Câu 18: Tiêu chuẩn nào sai khi áp dụng cho máy cắt:",
q_ko: "18. 절단기 관련 옳지 않은 것은?",
options_vi: [
"A. Sử dụng khẩu trang chống bụi và kính bảo hộ khi làm việc",
"B. Sử dụng trong xưởng sản xuất phải lắp bạt ngăn lửa",
"C. Cần có tiếp địa vỏ ngoài máy cắt",
"D. Kiểm tra đá cắt trước khi làm việc"
],
options_ko: [
"A. 작업 시 방진마스크 및 보호경을 착용하고 작업한다.",
"B. 생산 구역에 작업 시 불받이포를 설치하고 작업해야 한다.",
"C. 절단기 외부에 접지가 있어야 한다.",
"D. 작업 전 절단날을 점검해야 한다."
],
answer: 1
},
{
q_vi: "Câu 19: Độ rộng của bề mặt thang nhỏ nhất có thể là bao nhiêu?",
q_ko: "19. 사다리 발판의 최소 넓이는?",
options_vi: ["A. 30 cm", "B. 35 cm", "C. 40 cm", "D. 25 cm"],
options_ko: ["A. 30 cm", "B. 35 cm", "C. 40 cm", "D. 25 cm"],
answer: 0
},
{
q_vi: "Câu 20: Loại nào không thuộc thiết bị nặng?",
q_ko: "20. 중장비가 아닌 것?",
options_vi: ["A. Cẩu", "B. Xe nâng đứng", "C. Hand-lift (Xe kích tay)", "D. Máy xúc"],
options_ko: ["A. 크레인", "B. 입식 지게차", "C. Hand-lift", "D. 굴착기"],
answer: 2
}
]
}
];
