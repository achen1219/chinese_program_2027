// The program: Oct 12 2026 → exam Thu May 13 2027 (Session 2).
// [[ID]] in a task opens that practice item (L/R/S/E/P ids, QA = Q&A drill, HOMO = 選字 drill).
window.APZH = window.APZH || {};

APZH.examDate = '2027-05-13';

APZH.keyDates = [
  { id: 'k1', date: '2026-10-30', t: '確認考場：找到願意讓她以 exam-only 身分應考的學校', d: '自己的學校優先；沒有 AP 的話，聯絡附近高中的 AP Coordinator。問三件事：收不收校外考生、校內報名截止日、另收哪些費用。最好同時聯絡 2–3 所。' },
  { id: 'k2', date: '2026-10-30', t: '未滿 13 歲：申請 College Board 帳號的家長同意書', d: '13 歲以下不能自己開 College Board 帳號。請 Coordinator 提供同意書，家長簽名後寄回 College Board，對方會寄來帳號資料。' },
  { id: 'k3', date: '2026-11-13', t: 'College Board 訂考截止（學校內部截止通常更早）', d: '考試費 US$99。11/14 至 2027/3/12 補訂另加 US$40。今年 College Board 特別允許：學校若較晚才替 exam-only 考生訂世界語言考試，可以打給 AP Services 申請免收遲訂費。' },
  { id: 'k4', date: '2026-12-15', t: '十二月：確認她已用 join code 加入考場的 exam-only section', d: '加入後才會出現在考場的 AP Digital Portfolio 名單上。College Board 提醒：不在名單上的學生，一月底拿不到專題資料包。Coordinator 十二月應該會寄第一封信，沒收到就主動聯絡。' },
  { id: 'k10', date: '2026-12-18', t: '問 Coordinator：考試設備和耳機由學校提供還是自備？', d: '考試要用有鍵盤的 Windows／Mac 電腦、iPad 或學校管理的 Chromebook，加有線麥克風耳機（不能用無線）。注音輸入法必須事先裝在那台考試設備上。問清楚是哪一種設備，平常就在同一種設備上練打字。' },
  { id: 'k11', date: '2027-01-20', t: '一月：Bluebook 開放 AP Chinese 試考（test preview）', d: '用 College Board 帳號登入 Bluebook 就能做。先熟悉介面：把題目切換成繁體、選注音輸入、試一次錄音流程。' },
  { id: 'k5', date: '2027-01-31', t: '一月底：Course Project Packet 公布（AP Digital Portfolio）', d: '2026–27 主題：Unit 3 藝術與創意，以「音樂」為切入點，探討文化產物、習俗與觀點。資料包含題目說明和 6–8 份資料來源，一月底自動出現在 AP Digital Portfolio；Coordinator 會在二月第一週提醒。PPR 的填寫方式也在一月公布。' },
  { id: 'k12', date: '2027-02-05', t: '確認 AP Digital Portfolio 顯示「Registered for exam」', d: '在 Class Summary 頁的進度表左上角看到綠色勾勾，才表示她在考場的訂考名單上。顯示 Not Yet Registered 的話，馬上找 Coordinator。' },
  { id: 'k6', date: '2027-04-23', t: '自訂截止：PPR 完成並上傳', d: '比官方截止早一週。Coordinator 可能另訂更早的校內截止，以那個日期為準。' },
  { id: 'k7', date: '2027-04-30', t: '官方截止：PPR 按「Submit as final」（美東時間晚上 11:59）', d: 'Personalized Project Reference 是有字數限制的大綱，會印成一頁（附姓名和 AP ID），考試當天由考場發給她。只存草稿不算交出，狀態要顯示 Submitted。沒交 PPR 仍然可以考、不扣分，但報告時就沒有大綱可看。' },
  { id: 'k8', date: '2027-05-06', t: '考前設備：注音輸入法、有線麥克風耳機、Bluebook 考試設定', d: '確認考試設備已裝好注音輸入法。耳機只在聽力和錄音時戴，其他時間監考會請大家拿下。確認 College Board 帳號密碼，存好的密碼在考場不能用。' },
  { id: 'k9', date: '2027-05-13', t: 'AP Chinese 考試（週四，Session 2 下午場）', d: '美國本土考場下午 12 點開始，全程約 2 小時。向考場確認報到時間和地點。補考週是 5/17–5/21。' }
];

APZH.examFormat = {
  order: '新制先考自由作答（口說→寫作），再考選擇題。',
  sections: [
    { s: 'I', name: '自由作答 Free Response', time: '40–45 分鐘', weight: '50%', parts: [
      { n: '1 專題報告 Project Presentation', w: '20%', d: '準備 3 分鐘，報告 3 分鐘；可看自己的 PPR' },
      { n: '2 專題問答 Project Q&A', w: '15%', d: '4 題錄音提問，每題播兩次，每題回答 40 秒；題目事先不知道' },
      { n: '3 看圖寫故事 Story Narration', w: '7.5%', d: '依四張圖寫完整故事' },
      { n: '4 回覆電子郵件 Email Response', w: '7.5%', d: '回答信中的兩個問題；第 3、4 題共 30 分鐘' }
    ]},
    { s: 'II', name: '選擇題 Multiple Choice', time: '65 分鐘', weight: '50%', parts: [
      { n: 'A 聽力 Listening', w: '25%', d: '25 題，25 分鐘；5 組：圖表聽力、報導、對話、指示說明、演講' },
      { n: 'B 閱讀 Reading', w: '25%', d: '30 題，40 分鐘；6 組：文章、文章＋圖表、書信、文學作品、宣傳資料' }
    ]}
  ],
  notes: [
    '選擇題的題目和選項是英文，聽力和閱讀內容是中文，螢幕上可以切換繁體或簡體。',
    '寫作要打字。輸入法可以選拼音（簡）、拼音（繁）或注音，選哪一種都不影響分數。輸入法必須事先裝在考試設備上，請和 Coordinator 確認。',
    '全程約 2 小時，全部在 Bluebook 上作答。耳機只在聽力和錄音時戴。',
    '專題報告＋問答佔總分 35%，題目一月底才公布，這是今年最大的改變。',
    'AP Classroom 的 Course Guide → Project 有官方範例專題（題目和資料包）和一份新版練習考試，加入 exam-only section 就能用。'
  ]
};

APZH.parentRules = {
  can: [
    '讓她清楚知道時程、題型和評分標準',
    '定期開「進度會談」：問問題、聽她說、幫她自己訂進度',
    '用提問幫她把研究聚焦（「你為什麼選這個？」「還有什麼原因？」）',
    '指出評分標準中哪一項還需要加強',
    '多跟她用中文討論題目和相關主題'
  ],
  cannot: [
    '替她選地區或社群、指定研究題目',
    '替她寫、改寫或逐句修改專題內容和 PPR',
    '替她找專題資料（一月資料包以外的來源要她自己找）',
    '猜確切的 Q&A 題目，或規定她該怎麼回答',
    '讓她用 AI 寫報告。AI 只能用來探索主題、找中文資料，報告內容必須是她自己的'
  ],
  source: 'AP Chinese Project Manual（CED 2026 附錄）「Teacher’s Role」。自學時家長就是老師，同一套規則適用。'
};

APZH.routine = [
  { day: '公車上', t: '每天', d: '今日通勤任務：聽力一組、閱讀一組、選字、一篇寫作、一篇真實語料。戴耳機；除了真實語料，沒有網路也能做。', min: 45 },
  { day: '在家', t: '每週兩次', d: '口說要出聲：問答練習一回合＋專題報告練習一次，錄音後自評。', min: 20 },
  { day: '在家', t: '每週一次', d: '用電腦鍵盤打一篇寫作。考試是在電腦或平板上打字，只用手機練不夠。', min: 20 },
  { day: '週末', t: '家長時間', d: '看她分享的本週紀錄、聽錄音、用評分標準給一篇寫作打分、訂下週目標。', min: 30 },
  { day: '一月底起', t: '專題', d: '資料包公布後，通勤時間分一半給專題：讀、聽資料和做筆記。', min: 0 }
];

// Real-world reading and listening for the commute list (needs a connection).
APZH.authSources = [
  { id: 'mdn', name: '國語日報', task: '讀一篇新聞', url: 'https://www.mdnkids.com/', min: 12, how: '選一篇你有興趣的文章，從頭讀到尾。不認識的詞先猜意思，讀完再查。' },
  { id: 'pts', name: '公視新聞網', task: '看一則新聞影片', url: 'https://news.pts.org.tw/', min: 12, how: '選一則有影片的新聞。第一次只聽，不看字幕；第二次再看畫面確認。記下主題、時間、地點和人物。' }
];

APZH.phases = [
  { n: 0, name: '啟動', range: '10/12–10/25', d: '找考場、開帳號、診斷程度、建立每日習慣' },
  { n: 1, name: '打底', range: '10/26–1/24', d: '依單元輪流練五種選擇題型和兩種寫作；十二月起用官方範例專題熟悉流程' },
  { n: 2, name: '專題', range: '1/25–4/30', d: '一月底資料包公布後照 Project Manual 四階段走；選擇題與寫作每週持續' },
  { n: 3, name: '衝刺', range: '5/1–5/13', d: '全真模擬、補弱點、考前設備檢查' }
];

APZH.weeks = [
  { w: 1, start: '2026-10-12', phase: 0, title: '找考場＋診斷', tasks: [
    '聯絡 2–3 所學校的 AP Coordinator（見「重要日期」第一項）',
    '平板／電腦安裝注音輸入法；之後每天打字 10 分鐘',
    '診斷：聽力 [[L01]]、閱讀 [[R01]]',
    '診斷：看圖寫故事 [[S01]]、電子郵件 [[E01]]（各限時 15 分鐘）',
    '診斷：問答練習 [[QA]] 一回合，錄音給家長聽' ] },
  { w: 2, start: '2026-10-19', phase: 0, title: '檢討診斷，建立習慣', tasks: [
    '家長用評分標準給診斷的兩篇寫作打分，找出最弱的一項',
    '聽力 [[L02]]、閱讀 [[R02]]',
    '寫作 [[S02]]、[[E02]]',
    '選字練習 [[HOMO]]',
    '10/30 前確定考場' ] },
  { w: 3, start: '2026-10-26', phase: 1, unit: 1, title: '單元一 家庭與社區', tasks: [
    '聽力 [[L03]]（對話）、閱讀 [[R07]]（文學作品）',
    '電子郵件 [[E03]]（正式語氣：用「您」）',
    '問答練習 [[QA]]',
    '國語日報：讀兩篇和家庭、社區有關的文章' ] },
  { w: 4, start: '2026-11-02', phase: 1, unit: 1, title: '單元一 家庭與社區', tasks: [
    '聽力 [[L04]]、閱讀 [[R08]]（宣傳資料：注意「九折」這類說法）',
    '看圖寫故事 [[S03]]',
    '專題報告練習 [[P01]]',
    '跟 Coordinator 確認：考試已訂、11/13 前完成' ] },
  { w: 5, start: '2026-11-09', phase: 1, unit: 2, title: '單元二 語言與文化', tasks: [
    '聽力 [[L07]]（演講）、閱讀 [[R03]]（文章）',
    '電子郵件 [[E04]]',
    '選字練習 [[HOMO]]',
    '11/13 College Board 訂考截止' ] },
  { w: 6, start: '2026-11-16', phase: 1, unit: 2, title: '單元二 語言與文化', tasks: [
    '聽力 [[L08]]、閱讀 [[R09]]',
    '看圖寫故事 [[S04]]',
    '問答練習 [[QA]]、專題報告練習 [[P03]]',
    '加入 My AP 的 exam-only section' ] },
  { w: 7, start: '2026-11-23', phase: 1, unit: 5, title: '單元五 當代生活（感恩節週，輕量）', tasks: [
    '聽力 [[L05]]（報導）、閱讀 [[R05]]（文章＋圖表）',
    '電子郵件 [[E05]]' ] },
  { w: 8, start: '2026-11-30', phase: 1, unit: 5, title: '單元五 當代生活', tasks: [
    '聽力 [[L06]]、閱讀 [[R06]]',
    '看圖寫故事 [[S05]]',
    '專題報告練習 [[P02]]',
    '選字練習 [[HOMO]]' ] },
  { w: 9, start: '2026-12-07', phase: 1, unit: 3, title: '單元三 藝術與創意：音樂暖身', tasks: [
    '學會「文化產物／習俗／觀點」（工具箱的 3P）',
    '廣泛聽：每週聽不同華語地區的音樂（臺灣、香港、中國大陸、新馬、海外華人社群），記下在什麼場合聽到、誰在聽',
    '圖表聽力 [[L09]]',
    '電子郵件 [[E06]]、問答練習 [[QA]]',
    '確認已加入考場的 exam-only section，並問 Coordinator 考試設備的事（見「重要日期」）',
    '登入 AP Classroom，到 Course Guide → Project 看官方範例專題的題目和資料包（練習用，不是正式題目）' ] },
  { w: 10, start: '2026-12-14', phase: 1, unit: 3, title: '單元三 藝術與創意', tasks: [
    '第一次完整寫作測驗：[[S06]]＋[[E07]]，兩題共 30 分鐘',
    '閱讀 [[R04]]',
    '專題報告練習 [[P04]]（傳統藝術）',
    '範例專題練「第一階段」：讀一份範例資料，記下重點和其中的 3P' ] },
  { w: 11, start: '2026-12-21', phase: 1, title: '寒假（輕量）', tasks: [
    '每天 15 分鐘真實語料聽力',
    '看圖寫故事 [[S07]]',
    '注音打字每天 10 分鐘' ] },
  { w: 12, start: '2026-12-28', phase: 1, title: '寒假（輕量）', tasks: [
    '圖表聽力 [[L10]]、電子郵件 [[E08]]',
    '安裝 Bluebook；看 AP Students 網站的「2027 Exam Overview: AP World Language and Culture Exams」影片（約 14 分鐘）',
    '確認可以登入 AP Classroom 和 AP Digital Portfolio' ] },
  { w: 13, start: '2027-01-04', phase: 1, unit: 4, title: '單元四 科學與科技', tasks: [
    '圖表詞彙：百分比、增加、減少、趨勢、佔、比……多',
    '再做一次 [[L09]]、[[R05]]，這次限時',
    '電子郵件 [[E09]]',
    '用範例專題練一次報告：準備 3 分鐘、說 3 分鐘，錄音（練流程，不是正式報告）' ] },
  { w: 14, start: '2027-01-11', phase: 1, title: '範例專題＋Bluebook 試考', tasks: [
    'Bluebook 開放 AP Chinese 試考後做一次：切換繁體、選注音輸入、試錄音',
    '範例專題：問答練習 [[QA]] 兩回合',
    '聽力、閱讀各一組（可重做錯最多的題型）' ] },
  { w: 15, start: '2027-01-18', phase: 1, title: '寫作複習＋等資料包', tasks: [
    '看圖寫故事 [[S08]]',
    '限時寫作：[[S09]]＋[[E13]]，兩題共 30 分鐘',
    '一月底留意 AP Digital Portfolio 的專題資料包' ] },
  { w: 16, start: '2027-01-25', phase: 2, title: '專題 第一階段：探索與理解（1/2）', tasks: [
    '資料包一公布就打開：讀專題題目，逐一讀／聽 6–8 份資料，每份記下重點和其中的 3P',
    '讀 AP Digital Portfolio 裡的專題指引：PPR 的格式和字數限制',
    '聽力、閱讀各一組' ] },
  { w: 17, start: '2027-02-01', phase: 2, title: '專題 第一階段：探索與理解（2/2）', tasks: [
    '列出所有想得到的華語地區和社群，她自己挑出 2–3 個有興趣的',
    '寫「初步反思」（Initial Written Reflection）：回答四個反思問題，引用至少三份資料包來源',
    '確認 AP Digital Portfolio 顯示「Registered for exam」',
    '2/6 農曆新年：觀察自己家的過年習俗，練習用 3P 說明' ] },
  { w: 18, start: '2027-02-08', phase: 2, title: '專題 第二階段：調查與應用（1/2）', tasks: [
    '訂研究計畫（Research Action Plan，SMART 目標）',
    '確定要研究的地區或社群（她自己決定）',
    '電子郵件 [[E10]]' ] },
  { w: 19, start: '2027-02-15', phase: 2, title: '專題 第二階段：調查與應用（2/2）', tasks: [
    '針對至少三個因素找資料，建立資料來源清單',
    '聽力、閱讀各一組' ] },
  { w: 20, start: '2027-02-22', phase: 2, title: '專題 第三階段：創作與評估（1/2）', tasks: [
    '整理成「開場－三個因素－結論」',
    '寫 PPR 草稿：只寫關鍵詞，遵守字數限制，要放得進一頁',
    '電子郵件 [[E11]]' ] },
  { w: 21, start: '2027-03-01', phase: 2, title: '專題 第三階段：創作與評估（2/2）', tasks: [
    '完整練習專題報告兩次（準備 3 分鐘、說 3 分鐘），錄音',
    '家長用評分標準 A–E 回饋（只指出哪一項要加強，不改內容）',
    '限時重做 [[S01]]' ] },
  { w: 22, start: '2027-03-08', phase: 2, title: '專題 第四階段：反思與成長（1/2）', tasks: [
    '自己出至少 8 個可能的問題，涵蓋各種語言功能（喜好、意見、建議、比較、反思）',
    '問答練習 [[QA]] 兩回合',
    '單元六 全球議題：聽力、閱讀各一組' ] },
  { w: 23, start: '2027-03-15', phase: 2, title: '專題 第四階段：反思與成長（2/2）', tasks: [
    '問答練習 [[QA]]：每回至少一題用「文化比較」回答',
    '電子郵件 [[E12]]',
    '重讀初步反思：看法有什麼改變？' ] },
  { w: 24, start: '2027-03-22', phase: 2, title: '整合練習', tasks: [
    '自由作答全真模擬：專題報告＋問答＋故事＋郵件（約 45 分鐘）',
    '歷屆試題：2026 看圖寫故事＋電子郵件（工具箱的連結），限時 30 分鐘，對照高中低分範例自評' ] },
  { w: 25, start: '2027-03-29', phase: 2, title: '整合練習（春假，輕量）', tasks: [
    '聽力限時：連做 5 組（25 題，25 分鐘）',
    '閱讀限時：連做 6 組（30 題，40 分鐘）',
    '選字練習 [[HOMO]]' ] },
  { w: 26, start: '2027-04-05', phase: 2, title: 'PPR 輸入＋模擬考一', tasks: [
    '把 PPR 輸入 AP Digital Portfolio（4/30 前都可以修改）；問 Coordinator 有沒有更早的校內截止',
    '完整模擬考一（可用 AP Classroom 的新版練習考試）' ] },
  { w: 27, start: '2027-04-12', phase: 2, title: '補弱點', tasks: [
    '依模擬考一的結果，加練最弱的題型',
    '歷屆試題：2025 寫作兩題',
    '專題報告再練兩次，注意表達（不要像在背稿）' ] },
  { w: 28, start: '2027-04-19', phase: 2, title: 'PPR 交出＋模擬考二', tasks: [
    '4/23 前按「Submit as final」交出 PPR（自訂截止），交出後印一份確認看得清楚',
    '完整模擬考二' ] },
  { w: 29, start: '2027-04-26', phase: 3, title: '最後確認', tasks: [
    '4/30 美東晚上 11:59 前，確認 PPR 狀態是 Submitted',
    '每天一回問答練習 [[QA]]' ] },
  { w: 30, start: '2027-05-03', phase: 3, title: '考前減量', tasks: [
    '輕量複習：工具箱的連接詞和書信用語',
    '確認考試設備已裝好注音輸入法；有線麥克風耳機、帳號密碼、設備充電' ] },
  { w: 31, start: '2027-05-10', phase: 3, title: '考試週：5/13（四）下午', tasks: [
    '前一天早點睡，照平常作息',
    'PPR 不用自己帶，考場會發印好的那一份；其他筆記不能帶進考場' ] }
];

// What changed in College Board's material since the plan was written (shown on the plan page).
APZH.news = {
  date: '2026-12-07',
  title: 'College Board 最新資料（11–12 月）',
  items: [
    '專題資料包改說「一月底」公布，專題四階段因此往後挪兩週，從 1/25 那週開始。',
    '十二月要確認她已加入考場的 exam-only section，否則一月底拿不到資料包。',
    'AP Classroom 有官方範例專題，可以先用來練流程；正式題目一月底才公布。',
    '一月起 Bluebook 有 AP Chinese 試考。考試可以選注音輸入，但要事先裝在考試設備上。',
    'PPR 會印成一頁，要按「Submit as final」才算交出；沒交仍可考，但報告時沒有大綱可看。'
  ],
  source: '來源：College Board 給考場的〈Supporting AP World Language and Culture Exam Only Students〉（2026/11/24）、AP Central 考試行政頁、AP Students 的 AP Chinese 頁。課程說明（CED）、考試題型和評分標準都沒有改變。'
};
