import type { AppRecord, Locale, LocalizedAppCopy, Storefront, StorefrontListing } from "../lib/types";

export const publicContactEmail = "fxcpxs@163.com";

const countryCodes: Record<Storefront, string> = {
  CN: "cn",
  HK: "hk",
  TW: "tw",
  CA: "ca",
  US: "us",
  JP: "jp",
  KR: "kr"
};

function appStoreURL(storefront: Storefront, id: string): string {
  return `https://apps.apple.com/${countryCodes[storefront]}/app/id${id}`;
}

function liveListing(storefront: Storefront, id: string, currentName: string): StorefrontListing {
  return { storefront, state: "live", currentName, url: appStoreURL(storefront, id) };
}

function plannedListing(
  storefront: Storefront,
  id: string,
  nextReleaseName: string,
  currentName?: string
): StorefrontListing {
  return { storefront, state: "planned", currentName, nextReleaseName, url: appStoreURL(storefront, id) };
}

function plannedWithoutStorefront(storefront: Storefront, nextReleaseName: string): StorefrontListing {
  return { storefront, state: "planned", nextReleaseName };
}

function copy(values: Record<Locale, LocalizedAppCopy>): AppRecord["copy"] {
  return values;
}

function release(version: string, notes: Partial<Record<Locale, readonly string[]>>, build?: string): NonNullable<AppRecord["release"]> {
  return { version, build, notes };
}

const banzhuren: AppRecord = {
  slug: "banzhuren",
  supportedLocales: ["zh-Hans", "zh-Hant", "en", "ja", "ko"],
  contactEmail: publicContactEmail,
  icon: "/assets/apps/banzhuren/web/icon.webp",
  screenshots: ["/assets/apps/banzhuren/web/screen-01.webp"],
  copy: copy({
    "zh-Hans": {
      eyebrow: "班主任的工作台",
      summary: "把班级、课程、学生情况、待办和工作记录放在一起。基础班务功能可以免费使用。",
      features: [
        { title: "班级和学生资料一处管理", description: "按班级和学年保存花名册、学号、家长联系方式、宿舍、职务、生日和特长。" },
        { title: "课程可以按学校实际调整", description: "覆盖小学、初中和高中，也可以自己添加学校当地的课程。" },
        { title: "学生情况和班级事务都有记录", description: "记录表现分、操行、请假、宿舍和支持计划，也能记下班级事件和日常工作。" },
        { title: "想到就记，之后按清单处理", description: "为班级工作设置待办、重复规则和提醒；也可以直接用语音记下待办和工作记录。" },
        { title: "基础功能免费，进阶工具按需购买", description: "手机端的基础班务功能免费使用；数据导入导出、局域网电脑版和成绩分析可通过月度、年度或终身会员使用。" }
      ]
    },
    "zh-Hant": {
      eyebrow: "班主任的日常工作台",
      summary: "面向不同地區與學段的教師，集中管理班級檔案、課程、學生表現、待辦提醒與工作記錄；行動端基礎班務功能可免費使用。",
      features: [
        { title: "班級與學生資料放在一起", description: "建立多個班級和學年檔案，集中維護花名冊、學號、家長聯絡方式、宿舍、職務、生日與特長等資訊。" },
        { title: "配合地區、學段與自訂課程", description: "適用於不同地區的小學、初中和高中教師；當地課程不在預設清單時，可依實際教學需求自由新增。" },
        { title: "操行、請假與班級事件可追溯", description: "圍繞學生記錄表現分、操行、請假、宿舍與支援計畫，也能留下班級事件與工作日誌。" },
        { title: "待辦、語音與提醒一起推進", description: "為班級工作建立待辦、重複規則與提醒；也可以語音快速記錄待辦和工作留痕。" },
        { title: "免費基礎功能與可選會員工具", description: "行動端基礎班務管理可免費使用；資料匯入、匯出、區域網路電腦版與成績分析可透過月度、年度或終身會員解鎖。" }
      ]
    },
    en: {
      eyebrow: "A daily workspace for homeroom teachers",
      summary: "Manage classes, courses, student records, reminders, and work logs across regions and school levels. Core classroom tools on iPhone and iPad are free to use.",
      features: [
        { title: "Classes and student records together", description: "Keep multiple classes and school years organized with rosters, student numbers, guardian contacts, dorms, roles, birthdays, and strengths." },
        { title: "Courses for different regions and school levels", description: "Support primary, middle, and high school workflows. If a local course is not included by default, add any course required by your actual timetable." },
        { title: "Traceable conduct, leave, and class events", description: "Record conduct, points, leave, dorm matters, support plans, class events, and work logs so the history is easy to review." },
        { title: "Tasks, voice capture, and reminders", description: "Create classroom tasks with recurring rules and reminders, or capture tasks and work records quickly with voice." },
        { title: "Free core tools with optional member features", description: "Core mobile classroom management is free. Import, export, the local-network computer editor, and grade analytics are available with monthly, yearly, or lifetime membership." }
      ]
    },
    ja: {
      eyebrow: "担任教師の日常ワークスペース",
      summary: "地域や学段に合わせて、学級、時間割、生徒記録、リマインダー、業務記録を一元管理。iPhone と iPad の基本的な学級管理機能は無料です。",
      features: [
        { title: "学級と生徒情報をひとつに", description: "複数の学級と年度ごとに、名簿、学籍番号、保護者連絡先、寮、役割、誕生日、得意分野を管理します。" },
        { title: "地域・学段・独自科目に対応", description: "小学校、中学校、高等学校の運用に対応。必要な科目が初期一覧にない場合も、実際の時間割に合わせて自由に追加できます。" },
        { title: "行動、欠席、学級出来事を追跡", description: "生徒の行動、ポイント、欠席、寮、支援計画、学級出来事、業務日誌を記録します。" },
        { title: "タスク、音声入力、リマインダー", description: "繰り返しルール付きのタスクと通知を作成し、音声でタスクや業務記録をすばやく残せます。" },
        { title: "無料の基本機能と会員向けツール", description: "モバイルの基本的な学級管理は無料です。インポート、エクスポート、LAN 内の PC 編集、成績分析は月額、年額、または永続会員で利用できます。" }
      ]
    },
    ko: {
      eyebrow: "담임 교사를 위한 일상 업무 공간",
      summary: "지역과 학교 급별에 맞게 학급, 시간표, 학생 기록, 알림, 업무 로그를 한곳에서 관리합니다. iPhone과 iPad의 기본 학급 관리 기능은 무료입니다.",
      features: [
        { title: "학급과 학생 정보를 한곳에", description: "여러 학급과 학년의 명부, 학번, 보호자 연락처, 기숙사, 역할, 생일, 특기를 정리합니다." },
        { title: "지역·학교 급별·사용자 과목 지원", description: "초등학교, 중학교, 고등학교 업무에 맞출 수 있습니다. 현지 과목이 기본 목록에 없어도 실제 시간표에 맞게 자유롭게 추가할 수 있습니다." },
        { title: "행동, 결석, 학급 사건 기록", description: "학생 행동, 점수, 결석, 기숙사, 지원 계획, 학급 사건, 업무 일지를 남겨 흐름을 다시 확인합니다." },
        { title: "할 일, 음성 기록, 알림", description: "반복 규칙과 알림이 있는 할 일을 만들고, 음성으로 할 일과 업무 기록을 빠르게 남깁니다." },
        { title: "무료 기본 기능과 선택형 회원 도구", description: "모바일 기본 학급 관리는 무료입니다. 가져오기, 내보내기, 로컬 네트워크 PC 편집, 성적 분석은 월간, 연간 또는 평생 회원으로 이용할 수 있습니다." }
      ]
    }
  }),
  release: release("1.0.1", {
    "zh-Hans": ["新增花名册、成绩和课表的图片识别与导入；多页资料处理、取消和冲突确认也更清楚了。", "App、Widget、Watch App 与 Watch Extension 统一为 1.0.1 (12)；班主任小秘书已在 App Store 上架。"],
    "zh-Hant": ["新增花名冊、成績和課表的圖片辨識與匯入入口，完善多頁資料處理、取消與衝突確認流程。", "App、Widget、Watch App 與 Watch Extension 統一為 1.0.1 (12)；班主任小秘書已在 App Store 上架。"],
    en: ["Added image recognition and import entry points for rosters, grades, and timetables, with clearer multi-page processing, cancellation, and conflict confirmation.", "Aligned the App, Widget, Watch App, and Watch Extension at 1.0.1 (12); Banzhuren Secretary is now available on the App Store."],
    ja: ["名簿、成績、時間割の画像認識と読み込み入口を追加し、複数ページの処理、キャンセル、競合確認を整理しました。", "App、Widget、Watch App、Watch Extension を 1.0.1 (12) に統一しました。班主任小秘书は App Store で配信中です。"],
    ko: ["명부, 성적, 시간표의 이미지 인식 및 가져오기 진입점을 추가하고 여러 페이지 처리, 취소, 충돌 확인 흐름을 정리했습니다.", "App, Widget, Watch App, Watch Extension을 1.0.1 (12)로 통일했습니다. 반주임 비서는 이제 App Store에서 이용할 수 있습니다."]
  }, "12"),
  listings: {
    CN: liveListing("CN", "6797754054", "班主任小秘书"),
    HK: liveListing("HK", "6797754054", "班主任小秘书"),
    TW: liveListing("TW", "6797754054", "班主任小秘书"),
    US: liveListing("US", "6797754054", "班主任小秘书")
  }
};

const perfectlist: AppRecord = {
  slug: "perfectlist",
  appStoreId: "6759079848",
  contactEmail: publicContactEmail,
  icon: "/assets/apps/perfectlist/web/icon.webp",
  screenshots: [
    "/assets/apps/perfectlist/web/screen-01.webp",
    "/assets/apps/perfectlist/web/screen-02.webp",
    "/assets/apps/perfectlist/web/screen-03.webp"
  ],
  copy: copy({
    "zh-Hans": {
      eyebrow: "把要做的事安排好",
      summary: "把任务、习惯、番茄钟、系统闹钟、生日提醒和日历安排放进一套清晰的日程；大小周、做几休几和调休等工作节奏也能按自己的规则安排。",
      features: [
        { title: "Todo 任务，今天做什么一目了然", description: "新建任务，分好分类和优先级，记下时间、备注和重复方式；列表、分类和优先级都能按你的习惯查看。" },
        { title: "番茄钟和习惯一起用", description: "给任务安排一段专注时间，完成后及时记录；每天、每周、每月或每年要坚持的事情，也可以单独设成习惯。" },
        { title: "闹钟跟着工作日来", description: "在支持并获授权的 iOS 26+ 设备上使用 AlarmKit；每天、每周、每月、每年、工作日、休息日和节假日都能设提醒，也能按单休、大小周和自定义周循环来算。" },
        { title: "大小周、做几休几、调休，都能排", description: "设置自己的工作/休息日历，闹钟会按做几休几、大小周、法定节假日和调休计算日期；还可以提醒一段工作日或休息日的第一天、最后一天。" },
        { title: "生日提醒和日历安排放在一起", description: "从联系人导入或手动添加生日，阳历、农历都可以，提醒时间也能自己定；有日期的任务可以同步到系统日历，iPhone、iPad、Mac、Apple Watch 和小组件都能查看。" }
      ]
    },
    "zh-Hant": {
      eyebrow: "Todo、習慣、番茄鐘與智慧提醒",
      summary: "把任務、習慣、番茄鐘、系統級鬧鐘、生日提醒和日曆安排放進一套清晰的日程，也能依自己的規則安排大小週、做幾休幾與調休。",
      features: [
        { title: "完整的 Todo 任務管理", description: "建立任務、設定優先順序與分類，補充日期、時間、備註和重複規則；用清單、分類與優先順序整理每天真正要做的事。" },
        { title: "番茄鐘與習慣，保持持續行動", description: "用番茄鐘把任務拆成專注時段，記錄完成進度；建立每日、每週、每月或每年的習慣，持續打卡並回看節奏。" },
        { title: "系統級鬧鐘，懂工作與休息節奏", description: "在支援 AlarmKit 的 iOS 26+ 且獲得授權時使用系統級鬧鐘；支援每天、每週、每月、每年、工作日、休息日與節假日，也能識別單休、大小週和自訂週循環。" },
        { title: "大小週、做幾休幾、單休與調休", description: "用工作／休息日曆計算真正需要提醒的日期，支援做幾休幾、大小週、法定節假日和調休；還可在每段工作日或休息日的第一天、最後一天提醒。" },
        { title: "陽曆、農曆生日與日曆同步", description: "從聯絡人匯入或手動建立生日提醒，支援陽曆和農曆、獨立開關與提醒時間；任務和日程還可同步系統日曆，並在 iPhone、iPad、Mac、Apple Watch 與小工具上查看。" }
      ]
    },
    en: {
      eyebrow: "Todo, habits, Pomodoro, and smart reminders",
      summary: "Plan tasks, habits, Pomodoro focus, system alarms, birthdays, and calendar events in one clear schedule, with support for alternating weeks and custom work-rest cycles.",
      features: [
        { title: "A complete Todo workspace", description: "Create tasks with priorities, categories, dates, times, notes, and repeat rules, then keep the day clear with lists and focused organization." },
        { title: "Habits and Pomodoro for steady progress", description: "Turn tasks into focused Pomodoro sessions, track completion, and build daily, weekly, monthly, or yearly habits you can keep checking in on." },
        { title: "System alarms that follow your work rhythm", description: "On supported, authorized iOS 26+ devices, use AlarmKit for daily, weekly, monthly, yearly, workday, off-day, and holiday alarms, including single-day weekends, alternating work weeks, and custom weekly cycles." },
        { title: "Alternate weeks, work-rest cycles, and adjustments", description: "Use a work/rest calendar to calculate the dates that really need an alert, including work-N-rest-N cycles, alternating weeks, legal holidays, adjusted workdays, and the first or last day of each work or rest run." },
        { title: "Solar and lunar birthdays, plus calendar sync", description: "Import birthdays from Contacts or add them manually, choose solar or lunar dates, set reminder times, sync dated plans with the system calendar, and view them on iPhone, iPad, Mac, Apple Watch, and widgets." }
      ]
    },
    ja: {
      eyebrow: "Todo、習慣、ポモドーロ、スマートリマインダー",
      summary: "タスク、習慣、ポモドーロ、システムアラーム、誕生日通知、カレンダーを一つにまとめ、隔週勤務やカスタム勤務・休日サイクルにも対応する Todo ツールです。",
      features: [
        { title: "完全な Todo ワークスペース", description: "優先度、カテゴリ、日付、時刻、メモ、繰り返しを設定したタスクを作り、リストと整理機能で一日の次の行動を明確にします。" },
        { title: "習慣とポモドーロで続ける", description: "タスクをポモドーロの集中時間に変え、完了を記録。毎日、毎週、毎月、毎年の習慣を作って継続できます。" },
        { title: "勤務リズムに合わせるシステムアラーム", description: "対応し、許可された iOS 26+ では AlarmKit を使用。毎日、毎週、毎月、毎年、勤務日、休日、祝日に加え、週休1日、隔週勤務、カスタム週サイクルにも対応します。" },
        { title: "隔週勤務、勤務休みサイクル、振替休日", description: "勤務・休みのカレンダーから本当に通知が必要な日を計算し、勤務N日・休みN日、隔週、祝日、振替勤務日、勤務または休みのまとまりの初日・最終日に対応します。" },
        { title: "新暦・旧暦の誕生日とカレンダー同期", description: "連絡先から誕生日を読み込むか手動で追加し、新暦または旧暦と通知時刻を設定。日付のある予定はシステムカレンダーと同期し、Apple デバイスとウィジェットで確認できます。" }
      ]
    },
    ko: {
      eyebrow: "Todo, 습관, 포모도로, 스마트 알림",
      summary: "할 일, 습관, 포모도로 집중, 시스템 알람, 생일 알림, 캘린더 계획을 한 일정으로 관리하고 격주 근무와 사용자 지정 근무·휴무 주기도 지원하는 Todo 도구입니다.",
      features: [
        { title: "완전한 Todo 작업 공간", description: "우선순위, 카테고리, 날짜, 시간, 메모, 반복 규칙이 있는 할 일을 만들고 목록과 정리 기능으로 오늘의 다음 행동을 분명하게 관리합니다." },
        { title: "습관과 포모도로로 꾸준하게", description: "할 일을 포모도로 집중 시간으로 바꾸고 완료를 기록합니다. 매일, 매주, 매월, 매년 습관을 만들어 계속 체크인할 수 있습니다." },
        { title: "근무 리듬을 이해하는 시스템 알람", description: "지원되고 권한이 허용된 iOS 26+ 기기에서 AlarmKit을 사용합니다. 매일, 매주, 매월, 매년, 근무일, 휴무일, 공휴일과 주 1회 휴무, 격주 근무, 사용자 지정 주간 반복을 지원합니다." },
        { title: "격주 근무, 근무·휴무 주기, 대체 휴무", description: "근무·휴무 달력으로 실제 알림이 필요한 날짜를 계산하고, 근무 N일·휴무 N일, 격주, 공휴일, 대체 근무일, 각 근무·휴무 구간의 첫날과 마지막 날을 지원합니다." },
        { title: "양력·음력 생일과 캘린더 동기화", description: "연락처에서 생일을 가져오거나 직접 추가하고 양력·음력과 알림 시간을 설정합니다. 날짜가 있는 계획은 시스템 캘린더와 동기화하며 Apple 기기와 위젯에서 확인할 수 있습니다." }
      ]
    }
  }),
  release: release("2.0.0", {
    "zh-Hans": ["修复部分 AlarmKit 闹钟会退回为通知提醒的问题。"],
    "zh-Hant": ["修正 AlarmKit 鬧鐘偶爾退回通知鬧鐘的問題。"],
    en: ["Fixed an issue that could make AlarmKit alarms fall back to notification alarms."],
    ja: ["AlarmKit のアラームが通知アラームに戻ることがある問題を修正しました。"],
    ko: ["AlarmKit 알람이 알림 알람으로 되돌아갈 수 있던 문제를 수정했습니다."]
  }),
  listings: {
    CN: liveListing("CN", "6759079848", "番茄钟Todo|生日管理器(支持农历)|工作日闹钟"),
    HK: liveListing("HK", "6759079848", "番茄鐘Todo-農曆生日與工作日鬧鐘-任務清單"),
    US: liveListing("US", "6759079848", "PerfectList·To-Do"),
    JP: liveListing("JP", "6759079848", "やることリストと誕生日アラーム"),
    KR: liveListing("KR", "6759079848", "PerfectList-Birthday Alarm")
  }
};

const meowtalkDiary: AppRecord = {
  slug: "meowtalk-diary",
  appStoreId: "6761005924",
  contactEmail: publicContactEmail,
  icon: "/assets/apps/meowtalk-diary/web/icon.webp",
  screenshots: [
    "/assets/apps/meowtalk-diary/web/screen-01.webp",
    "/assets/apps/meowtalk-diary/web/screen-02.webp",
    "/assets/apps/meowtalk-diary/web/screen-03.webp"
  ],
  copy: copy({
    "zh-Hans": {
      eyebrow: "给宠物写的日记",
      summary: "记录宠物的日常、照片和照护情况，也留下一些以后想再看的声音和回忆。",
      features: [
        { title: "每天发生的事，记下来就好", description: "按宠物保存文字、心情和生活片段，之后想找某一天也方便。" },
        { title: "照片和文字放在一起", description: "把成长、玩耍和相伴的照片放进相册，也保留拍摄当天的记录。" },
        { title: "照护记录不再零散", description: "记下体重、就诊和用药情况，回看照护过程更方便；应用不提供医疗诊断。" },
        { title: "用品、账目和食谱也能记", description: "为日常事项设置提醒，顺手保存用品、账本和食谱，不必在几个应用之间来回找。" },
        { title: "猫叫参考和纪念页", description: "离线浏览猫叫示例和养猫资料，也可以为想念的宠物留下一页纪念。" }
      ]
    },
    "zh-Hant": {
      eyebrow: "寵物日記與貓語參考",
      summary: "為寵物留下一本慢慢長大的生活檔案：日記、照片、照護記錄與小提醒都回到同一個溫暖的家。",
      features: [
        { title: "把日常寫成一本日記", description: "依寵物保存文字、心情和重要片段，讓平凡的一天也能在以後輕鬆找到。" },
        { title: "照片有自己的位置", description: "用相簿收納成長、玩耍與相伴的畫面，把回憶和當天的記錄放在一起。" },
        { title: "照護記錄更連貫", description: "集中記錄體重、就診與用藥等資訊，協助回看照護過程；它不是醫療診斷工具。" },
        { title: "把瑣事提前記住", description: "為日常事項設定提醒，並記錄用品、帳本和食譜，讓照護安排不再散落在不同地方。" },
        { title: "留給貓咪的聲音與紀念", description: "瀏覽離線貓叫示例和養貓參考內容，也能為想念的夥伴保存專屬紀念頁。" }
      ]
    },
    en: {
      eyebrow: "A diary for life with pets",
      summary: "Give a pet's life a place to grow: notes, photos, care records, and gentle reminders belong together in one warm diary.",
      features: [
        { title: "A diary for the everyday", description: "Save notes, feelings, and meaningful moments for each pet, so an ordinary day is still easy to find later." },
        { title: "A home for photos", description: "Keep growth, play, and companionship in albums, alongside the notes that give each image its context." },
        { title: "Care in context", description: "Bring together weight, visits, medication, and other care notes to help you review the journey. It is not a medical diagnostic tool." },
        { title: "Remember the small things", description: "Set reminders and keep supplies, household notes, and recipes close, so care plans do not disappear across separate apps." },
        { title: "Cat sounds and keepsakes", description: "Explore offline cat-sound examples and everyday cat-care references, and make a dedicated memorial space for a pet you miss." }
      ]
    },
    ja: {
      eyebrow: "ペットの日記と猫語のヒント",
      summary: "日記、写真、お世話の記録、小さなリマインダーを一つの温かな場所に。ペットとの暮らしがゆっくり育つ記録になります。",
      features: [
        { title: "毎日を日記に残す", description: "ペットごとに文章、気持ち、大切な瞬間を保存。何気ない一日も後からすぐに見つけられます。" },
        { title: "写真にも居場所を", description: "成長、遊び、一緒に過ごした場面をアルバムにまとめ、その日の記録と並べて残せます。" },
        { title: "お世話の流れを振り返る", description: "体重、通院、投薬などのメモをまとめて確認できます。医療診断を行うアプリではありません。" },
        { title: "小さな用事を忘れない", description: "日々の予定にリマインダーを設定し、用品、家計メモ、レシピも一緒に記録できます。" },
        { title: "猫の声と大切な記憶", description: "オフラインの猫の鳴き声例と日常ケアの情報を見られ、会いたいペットのための記念ページも残せます。" }
      ]
    },
    ko: {
      eyebrow: "반려동물 일기와 고양이 소리 참고",
      summary: "일기, 사진, 돌봄 기록, 작은 알림을 한곳에 모아 반려동물과 함께한 시간이 천천히 쌓이는 따뜻한 기록으로 남깁니다.",
      features: [
        { title: "평범한 하루를 일기로", description: "반려동물별로 글, 감정, 중요한 순간을 남겨 평범했던 하루도 나중에 쉽게 찾을 수 있습니다." },
        { title: "사진을 위한 자리", description: "성장, 놀이, 함께한 장면을 앨범에 모으고 그날의 기록과 나란히 보관합니다." },
        { title: "이어지는 돌봄 기록", description: "체중, 진료, 투약 등 돌봄 메모를 모아 과정을 돌아봅니다. 의료 진단 도구는 아닙니다." },
        { title: "작은 일을 미리 기억", description: "일상 알림을 설정하고 용품, 가계 기록, 레시피를 함께 정리해 돌봄 계획이 흩어지지 않게 합니다." },
        { title: "고양이 소리와 추억", description: "오프라인 고양이 소리 예시와 일상 돌봄 정보를 살펴보고 그리운 반려동물을 위한 추억 페이지를 남깁니다." }
      ]
    }
  }),
  release: release("1.0.2", {
    "zh-Hans": ["记账编辑后的保存更稳定了，记事排序、分享和大图头像也做了调整。", "相册现在可以一次导入多张图片，也支持 Live Photo。"],
    "zh-Hant": ["優化記帳編輯後的儲存體驗，調整記事排序，新增分享，並優化大圖頭像處理。", "相簿支援一次匯入多張圖片，也支援匯入 Live Photo。"],
    en: ["Made saving edits in the ledger smoother, improved note ordering, added sharing, and refined large pet-avatar handling.", "Albums now support importing multiple images at once, including Live Photos."],
    ja: ["家計記録の編集保存を改善し、メモの並び順を整理、共有を追加、大きなペット画像の処理を改善しました。", "アルバムで複数画像と Live Photo を一度に読み込めるようになりました。"],
    ko: ["가계 기록 편집 저장을 개선하고 메모 정렬을 조정했으며 공유와 큰 반려동물 아바타 처리를 추가로 다듬었습니다.", "앨범에서 여러 장의 이미지와 Live Photo를 한 번에 가져올 수 있습니다."]
  }),
  listings: {
    CN: liveListing("CN", "6761005924", "喵语日记｜与猫对话，记录宠物的点滴"),
    HK: liveListing("HK", "6761005924", "喵語日記｜與貓對話，記錄寵物的點滴"),
    US: liveListing("US", "6761005924", "MeowTalk Diary | Cat Talk Log"),
    JP: liveListing("JP", "6761005924", "にゃん語日記｜猫と話して日々を記録"),
    KR: liveListing("KR", "6761005924", "냥어일기｜고양이와 대화, 반려일상 기록")
  }
};

const myBookmarks: AppRecord = {
  slug: "my-bookmarks",
  appStoreId: "6758990165",
  contactEmail: publicContactEmail,
  icon: "/assets/apps/my-bookmarks/web/icon-198d7aaa3001.webp",
  screenshots: [
    "/assets/apps/my-bookmarks/web/screen-01.webp",
    "/assets/apps/my-bookmarks/web/screen-02.webp",
    "/assets/apps/my-bookmarks/web/screen-03.webp"
  ],
  copy: copy({
    "zh-Hans": {
      eyebrow: "把书签整理好",
      summary: "把工作、学习和日常链接放进一个清晰的书签库：分类、搜索、分享、Face ID 私人分组，以及 iPhone Duo 的左侧列表与右侧网页浏览都在同一套体验里。",
      features: [
        { title: "分类和顺序自己定", description: "给常用网站建好分类，想怎么排就怎么排；分类和链接都能拖动调整。" },
        { title: "收藏之后，打开要用", description: "点一下就能打开链接，资料、工具和灵感不用再埋在一长串收藏里。" },
        { title: "私密分类加一层保护", description: "需要单独保护的分类可以启用 Face ID 或 Touch ID，通过设备验证后才能打开。" },
        { title: "单个链接或整组分享", description: "可以分享一条书签，也可以把一个分类分享出去；二维码和系统分享都能用。" },
        { title: "批量整理，随时导入导出", description: "一次选中多条链接进行移动，也可以导入或导出书签数据，备份和换设备都方便。" }
      ]
    },
    "zh-Hant": {
      eyebrow: "極簡書籤管理",
      summary: "把工作、學習和生活裡的連結整理成清晰的私人書籤庫，支援分類、搜尋、分享、Face ID 私人分組，以及 iPhone Duo 左側列表與右側網頁瀏覽。",
      features: [
        { title: "連結照你的方式歸位", description: "建立自己的分類，給常用網站明確位置；需要時可拖曳調整分類和連結順序。" },
        { title: "從收藏到再次使用", description: "點一下就能開啟連結，讓資料、工具和靈感從靜態收藏變成隨手可用的入口。" },
        { title: "私密分類分開保護", description: "為需要額外保護的分類啟用 Face ID 或 Touch ID，通過裝置生物辨識後再存取。" },
        { title: "一條或一組都能分享", description: "分享單一書籤，也可分享整理好的分類；QR Code 和系統分享讓連結傳遞更直接。" },
        { title: "帶著書籤遷移與整理", description: "支援批次選取和移動連結，並可匯出或匯入書籤資料，方便備份與重新整理。" }
      ]
    },
    en: {
      eyebrow: "A minimal bookmark library",
      summary: "Keep work, learning, and everyday links in a clear bookmark library with categories, search, sharing, Face ID private groups, and side-by-side browsing on iPhone Duo.",
      features: [
        { title: "Put links where they belong", description: "Create your own categories for the sites you return to, then drag categories and links into an order that makes sense to you." },
        { title: "From saved to useful again", description: "Open a link in a tap and turn saved references, tools, and ideas into a practical starting point for what you are doing." },
        { title: "A private space when needed", description: "Protect sensitive categories with Face ID or Touch ID, using your device's biometric authentication before they open." },
        { title: "Share one link or a collection", description: "Send an individual bookmark or a curated category with QR codes and the familiar system share sheet." },
        { title: "Move, back up, and reorganize", description: "Select and move links in batches, then export or import bookmark data when you want to back up or start fresh." }
      ]
    },
    ja: {
      eyebrow: "ミニマルなブックマーク管理",
      summary: "仕事、学び、日常のリンクを整理し、カテゴリ、検索、共有、Face ID のプライベートグループ、iPhone Duo の左右分割ブラウジングを一つにまとめます。",
      features: [
        { title: "リンクを使いやすい場所へ", description: "よく使うサイトのために自分だけのカテゴリを作り、カテゴリとリンクをドラッグで好みの順番に並べられます。" },
        { title: "保存しただけで終わらせない", description: "タップでリンクを開き、資料、ツール、アイデアを今していることのための入口に変えられます。" },
        { title: "必要な場所だけを保護", description: "大切なカテゴリは Face ID または Touch ID で保護。端末の生体認証後に開けます。" },
        { title: "一つのリンクも一つの束も共有", description: "単体のブックマークも整理したカテゴリも、QR コードや共有シートで届けられます。" },
        { title: "移動、バックアップ、整理", description: "複数のリンクを選んで移動し、ブックマークデータの書き出しと読み込みでバックアップや再整理ができます。" }
      ]
    },
    ko: {
      eyebrow: "미니멀 북마크 관리",
      summary: "업무, 학습, 일상의 링크를 카테고리, 검색, 공유, Face ID 비공개 그룹과 iPhone Duo 좌우 분할 브라우징을 갖춘 명확한 북마크 라이브러리로 정리하세요.",
      features: [
        { title: "링크를 제자리에", description: "자주 찾는 사이트를 위한 카테고리를 만들고 카테고리와 링크를 드래그해 나에게 맞는 순서로 정리합니다." },
        { title: "저장에서 다시 쓰기로", description: "한 번의 탭으로 링크를 열어 자료, 도구, 아이디어를 지금 하고 있는 일의 실용적인 출발점으로 바꿉니다." },
        { title: "필요한 공간만 비공개로", description: "민감한 카테고리는 Face ID 또는 Touch ID로 보호하고 기기의 생체 인증을 거친 뒤 열 수 있습니다." },
        { title: "링크 하나도, 모음도 공유", description: "개별 북마크나 정리한 카테고리를 QR 코드와 기본 공유 시트로 전달합니다." },
        { title: "이동, 백업, 다시 정리", description: "여러 링크를 선택해 이동하고 북마크 데이터를 내보내거나 가져와 백업과 재정리를 할 수 있습니다." }
      ]
    }
  }),
  release: release("1.0.4", {
    "zh-Hans": ["适配 iPhone Duo 展开态，左侧书签列表与右侧网页浏览并排显示。", "优化界面和功能，修复了一些问题。"],
    "zh-Hant": ["適配 iPhone Duo 展開模式，左側書籤列表與右側網頁瀏覽並排顯示。", "優化介面與功能，修正部分問題。"],
    en: ["Added iPhone Duo expanded mode with bookmarks on the left and web browsing on the right.", "Polished the UI and features and fixed several issues."],
    ja: ["iPhone Duo の展開モードに対応し、左側にブックマーク、右側に Web ページを表示します。", "UI と機能を改善し、いくつかの問題を修正しました。"],
    ko: ["iPhone Duo 확장 모드에서 왼쪽에 북마크, 오른쪽에 웹 페이지를 표시합니다.", "UI와 기능을 개선하고 여러 문제를 수정했습니다."]
  }),
  listings: {
    CN: liveListing("CN", "6758990165", "我的书签 - 极简书签管理器 & 二维码分享"),
    HK: liveListing("HK", "6758990165", "我的书签 - 极简书签管理器 & 二维码分享"),
    US: liveListing("US", "6758990165", "我的书签 - 极简书签管理器 & 二维码分享"),
    JP: liveListing("JP", "6758990165", "我的书签 - 极简书签管理器 & 二维码分享"),
    KR: liveListing("KR", "6758990165", "我的书签 - 极简书签管理器 & 二维码分享")
  }
};

const jiajiaIdPhoto: AppRecord = {
  slug: "jiajia-id-photo",
  appStoreId: "6758612379",
  supportedLocales: ["zh-Hans", "zh-Hant", "en", "ja", "ko"],
  contactEmail: publicContactEmail,
  icon: "/assets/apps/jiajia-id-photo/web/icon.webp",
  screenshots: ["/assets/apps/jiajia-id-photo/web/screen-01.webp"],
  copy: copy({
    "zh-Hans": {
      eyebrow: "人像照片编辑",
      summary: "一款通用人像照片编辑器，从相机或照片开始，在手机上完成裁剪、背景调整、自然美化和导出。",
      features: [
        { title: "拍一张，或者选一张", description: "可以直接拍摄人像，也可以从照片里选一张，再调整构图和画面比例。" },
        { title: "照片留在设备上处理", description: "人像处理、主体分离和背景调整都在设备上完成，照片不会上传到开发者服务器。" },
        { title: "常用尺寸和自由裁剪", description: "提供 4:5、方形、3:4、4:3 等常用比例，也可以按需要自由裁剪。" },
        { title: "稍微修一修，保留真实感", description: "用轻度磨皮和亮度调整整理画面，尽量保留自然肤色和人物细节。" },
        { title: "导出后直接保存或分享", description: "选择 PNG 或 JPEG，保存到照片，或者把处理好的人像直接分享出去。" }
      ]
    },
    "zh-Hant": {
      eyebrow: "智慧人像照片編輯",
      summary: "從相機或照片開始，在裝置上完成自然的人像處理、背景調整、常用比例裁切和清晰匯出。",
      features: [
        { title: "拍攝或從照片開始", description: "使用相機拍攝新人像，或從照片中選擇既有圖片，再調整構圖和畫面比例。" },
        { title: "裝置本機智慧處理", description: "在人像處理、主體分離和背景調整過程中使用裝置端演算法，照片不需要上傳到開發者伺服器。" },
        { title: "常用比例與自由裁切", description: "選擇 4:5、方形、3:4、4:3 等常用畫布，或自由裁切以適應頭像和分享情境。" },
        { title: "自然美化與亮度調整", description: "用輕量磨皮和亮度控制整理畫面，保留自然膚色和人物細節。" },
        { title: "清晰匯出與分享", description: "選擇 PNG 或 JPEG，儲存至照片或直接分享處理後的單張人像。" }
      ]
    },
    en: {
      eyebrow: "Smart portrait photo editor",
      summary: "JiaJia Photo is a general portrait photo editor: start with the camera or Photos, then use background tools, common ratios, natural retouching, and clear export on device.",
      features: [
        { title: "Start with the camera or Photos", description: "Capture a new portrait or choose an existing image, then adjust the framing and canvas ratio." },
        { title: "Smart processing on device", description: "Use on-device algorithms for portrait processing, subject separation, and background adjustments without uploading photos to a developer server." },
        { title: "Common ratios and free crop", description: "Choose 4:5, square, 3:4, or 4:3 canvases, or crop freely for avatars and sharing." },
        { title: "Natural retouching and brightness", description: "Use light skin smoothing and brightness controls while keeping the portrait natural." },
        { title: "Clear export and sharing", description: "Choose PNG or JPEG, save to Photos, or share the finished single portrait." }
      ]
    },
    ja: {
      eyebrow: "スマートポートレート編集",
      summary: "カメラまたは写真から始め、デバイス上で背景、構図、自然な補正、書き出しを整えます。",
      features: [
        { title: "カメラまたは写真から開始", description: "新しいポートレートを撮影するか既存の画像を選び、構図とキャンバス比率を整えます。" },
        { title: "デバイス上でスマート処理", description: "ポートレート処理、被写体の分離、背景調整をデバイス上で行い、写真を開発者のサーバーへ送信しません。" },
        { title: "一般的な比率と自由な切り抜き", description: "4:5、正方形、3:4、4:3 のキャンバス、または自由な切り抜きを選べます。" },
        { title: "自然な補正と明るさ調整", description: "軽い肌補正と明るさを調整し、ポートレートの自然な印象を保ちます。" },
        { title: "きれいに書き出して共有", description: "PNG または JPEG を選び、写真に保存するか完成したポートレートを共有できます。" }
      ]
    },
    ko: {
      eyebrow: "스마트 인물 사진 편집",
      summary: "카메라나 사진 보관함에서 시작해 기기에서 배경, 구도, 자연스러운 보정과 선명한 내보내기를 정리합니다.",
      features: [
        { title: "카메라나 사진에서 시작", description: "새 인물 사진을 촬영하거나 기존 이미지를 고른 뒤 구도와 캔버스 비율을 조정합니다." },
        { title: "기기에서 스마트 처리", description: "인물 처리, 피사체 분리, 배경 조정을 기기에서 수행하며 사진을 개발자 서버에 업로드하지 않습니다." },
        { title: "일반 비율과 자유 자르기", description: "4:5, 정사각형, 3:4, 4:3 캔버스를 선택하거나 아바타와 공유용으로 자유롭게 자릅니다." },
        { title: "자연스러운 보정과 밝기", description: "가벼운 피부 보정과 밝기 조절로 인물의 자연스러운 느낌을 유지합니다." },
        { title: "선명하게 내보내고 공유", description: "PNG 또는 JPEG를 선택해 사진에 저장하거나 완성된 인물 사진을 바로 공유합니다." }
      ]
    }
  }),
  release: release("1.1.1", {
    "zh-Hans": ["改为专注通用人像照片编辑，支持常用比例和自由裁剪。", "改进设备端处理、自然美化和 PNG/JPEG 单张导出，并移除旧版的官方文件与排版流程。"],
    "zh-Hant": ["聚焦通用人像照片編輯流程，支援常用比例與自由裁切。", "加強裝置端處理、自然美化與 PNG/JPEG 單張匯出，並移除舊版官方文件與排版流程。"],
    en: ["Focused the app on general portrait editing with common ratios and free crop.", "Improved on-device processing, natural retouching, and single-image PNG/JPEG export while removing the former official-document and print-layout flows."],
    ja: ["一般的なポートレート編集に集中し、一般的な比率と自由な切り抜きに対応しました。", "デバイス上の処理、自然な補正、PNG/JPEG の単一画像書き出しを改善し、旧来の公的書類と印刷レイアウト機能を削除しました。"],
    ko: ["일반 인물 사진 편집에 집중하고 자주 쓰는 비율과 자유 자르기를 지원합니다.", "기기 처리, 자연스러운 보정, 단일 PNG/JPEG 내보내기를 개선하고 기존 공식 문서 및 인쇄 레이아웃 흐름을 제거했습니다."]
  }, "8"),
  listings: {
    CN: liveListing("CN", "6758612379", "佳佳证件照"),
    HK: plannedListing("HK", "6758612379", "佳佳照片"),
    TW: plannedListing("TW", "6758612379", "佳佳照片"),
    CA: plannedListing("CA", "6758612379", "JiaJia Photo"),
    US: plannedListing("US", "6758612379", "JiaJia Photo")
  }
};

const partyGames: AppRecord = {
  slug: "party-games",
  appStoreId: "6759240304",
  contactEmail: publicContactEmail,
  icon: "/assets/apps/party-games/web/icon.webp",
  screenshots: [
    "/assets/apps/party-games/web/screen-01.webp",
    "/assets/apps/party-games/web/screen-02.webp",
    "/assets/apps/party-games/web/screen-03.webp"
  ],
  pricing: {
    "zh-Hans": { value: "¥6", note: "一次性购买" },
    "zh-Hant": { value: "¥6", note: "一次性購買" },
    en: { value: "$1.00", note: "One-time purchase" },
    ja: { value: "$1.00", note: "一度きりの購入" },
    ko: { value: "$1.00", note: "일회성 구매" }
  },
  copy: copy({
    "zh-Hans": {
      eyebrow: "聚会时来一局",
      summary: "几个人面对面玩的小合集。连上蓝牙或同一 Wi-Fi，选个玩法就能开始。",
      features: [
        { title: "不用上网，碰面就能玩", description: "设备通过蓝牙或同一 Wi-Fi 本地连接，邀请朋友加入一局，不需要互联网。" },
        { title: "六种玩法，气氛不同就换着玩", description: "反应对决、点球大战、幸运转盘、翻牌、摸高挑战和手指炸弹，想玩哪种随时换。" },
        { title: "反应快的人先来", description: "反应对决等信号出现，先摇动手机的人获胜，几秒钟就能把气氛带起来。" },
        { title: "每个人都能轮到", description: "点球有射手和守门员，转盘会随机选人，翻牌和倒计时也各有悬念，轮次自然往下进行。" },
        { title: "玩完就能分享结果", description: "一局结束后可以生成结果图片并分享；游戏数据只在参与游戏的设备之间传输。" }
      ]
    },
    "zh-Hant": {
      eyebrow: "多人派對小遊戲",
      summary: "為面對面聚會準備的本機多人遊戲合集：短規則、快開局，讓陌生人與老朋友都能迅速加入。",
      features: [
        { title: "在同一空間快速集合", description: "讓裝置透過藍牙或同一 Wi-Fi 進行本機連線，不依賴網際網路就能邀請朋友進入一局。" },
        { title: "六種玩法輪流上場", description: "反應對決、點球大戰、幸運轉盤、翻撲克牌、摸高挑戰和手指炸彈，依當下氣氛選一款開始。" },
        { title: "用反應點燃氣氛", description: "在反應對決中等待訊號、搖動手機搶先出手，把幾秒鐘的緊張感變成一陣笑聲。" },
        { title: "給每個人上場理由", description: "點球的射手與守門員、轉盤的隨機選擇、翻牌與倒數的懸念，讓輪次自然往下走。" },
        { title: "結果留得下，也傳得開", description: "對局結束後可產生並分享結果畫面；遊戲資料只在參與裝置之間進行本機傳輸。" }
      ]
    },
    en: {
      eyebrow: "Local multiplayer party games",
      summary: "A local multiplayer collection made for people in the same room: short rules, quick starts, and an easy way for new and old friends to join in.",
      features: [
        { title: "Gather in the same room", description: "Connect devices through Bluetooth or the same Wi-Fi network and invite friends to a round without depending on the internet." },
        { title: "Six games for the moment", description: "Choose from reaction duels, penalty shootouts, a lucky wheel, card flips, high jump, and finger bomb as the mood changes." },
        { title: "Build the tension with reaction", description: "Wait for the cue in a reaction duel, shake first, and turn a few charged seconds into a roomful of laughter." },
        { title: "Give everyone a turn", description: "Shooters and keepers in penalties, a random wheel pick, cards, and countdown suspense keep each round moving naturally." },
        { title: "Keep the result, share the moment", description: "Generate and share a result image after a round. Game data is transferred locally only between participating devices." }
      ]
    },
    ja: {
      eyebrow: "ローカル対戦パーティーゲーム",
      summary: "同じ場所に集まった人のためのローカル対戦ゲーム集。短いルールとすばやい開始で、初対面でもいつもの友達でもすぐに参加できます。",
      features: [
        { title: "同じ空間ですぐ集合", description: "Bluetooth または同じ Wi-Fi で端末をローカル接続し、インターネットに頼らず友達をラウンドへ招待できます。" },
        { title: "その場に合わせて6つのゲーム", description: "反応対決、PK、ルーレット、カードめくり、ハイジャンプ、指爆弾から、雰囲気に合うものを選べます。" },
        { title: "反応で場を盛り上げる", description: "反応対決では合図を待って先に端末を振ります。数秒の緊張感が、みんなの笑いにつながります。" },
        { title: "全員に出番が回る", description: "PK のキッカーとキーパー、ルーレットのランダム選択、カードとカウントダウンの意外性で、ラウンドが自然に進みます。" },
        { title: "結果を残して共有", description: "ラウンド後に結果画像を作成して共有できます。ゲームデータは参加端末間でのみローカル送信されます。" }
      ]
    },
    ko: {
      eyebrow: "로컬 멀티플레이 파티 게임",
      summary: "같은 공간에 모인 사람들을 위한 로컬 멀티플레이 게임 모음입니다. 짧은 규칙과 빠른 시작으로 처음 만난 사람도 익숙한 친구도 쉽게 함께합니다.",
      features: [
        { title: "같은 공간에서 빠르게 모이기", description: "Bluetooth 또는 같은 Wi-Fi로 기기를 로컬 연결해 인터넷에 의존하지 않고 친구를 한 판에 초대합니다." },
        { title: "그 순간에 맞는 여섯 가지 게임", description: "반응 대결, 페널티 슛아웃, 럭키 휠, 카드 뒤집기, 높이뛰기, 손가락 폭탄 중 분위기에 맞는 게임을 고릅니다." },
        { title: "반응으로 분위기 올리기", description: "반응 대결에서 신호를 기다렸다가 먼저 휴대폰을 흔들어 몇 초의 긴장감을 모두의 웃음으로 바꿉니다." },
        { title: "모두에게 돌아가는 차례", description: "페널티의 슈터와 골키퍼, 룰렛의 무작위 선택, 카드와 카운트다운의 긴장감이 라운드를 자연스럽게 이어 줍니다." },
        { title: "결과를 남기고 순간을 공유", description: "라운드 뒤 결과 이미지를 만들고 공유할 수 있습니다. 게임 데이터는 참가 기기 사이에서만 로컬로 전송됩니다." }
      ]
    }
  }),
  release: release("1.0.3", {
    "zh-Hans": ["调整六种本地多人玩法，修复已知问题。", "继续改进点球、反应、转盘、翻牌、摸高和手指炸弹的现场联机流程。"],
    "zh-Hant": ["優化六種本機多人玩法的遊戲體驗，調整部分玩法流程並修正已知問題。", "持續強化點球、反應、轉盤、翻牌、摸高和手指炸彈的現場連線流程。"],
    en: ["Improved the experience across six local multiplayer games, adjusted selected game flows, and fixed known issues.", "Continued refining the in-room multiplayer flow for penalties, reaction, wheel, cards, high jump, and finger bomb."],
    ja: ["6種類のローカル対戦ゲームの体験を改善し、一部のゲームフローを調整して既知の問題を修正しました。", "PK、反応、ルーレット、カード、ハイジャンプ、指爆弾の対面マルチプレイを引き続き改善しました。"],
    ko: ["여섯 가지 로컬 멀티플레이 게임의 경험을 개선하고 일부 게임 흐름을 조정했으며 알려진 문제를 수정했습니다.", "페널티, 반응, 휠, 카드, 높이뛰기, 손가락 폭탄의 현장 멀티플레이 흐름을 계속 다듬었습니다."]
  }, "6"),
  listings: {
    CN: liveListing("CN", "6759240304", "派对游戏 — 多人聚会小游戏合集-PartyGames"),
    HK: liveListing("HK", "6759240304", "派对游戏 — 多人聚会小游戏合集-PartyGames"),
    US: liveListing("US", "6759240304", "派对游戏 — 多人聚会小游戏合集-PartyGames"),
    JP: liveListing("JP", "6759240304", "派对游戏 — 多人聚会小游戏合集-PartyGames"),
    KR: liveListing("KR", "6759240304", "派对游戏 — 多人聚会小游戏合集-PartyGames")
  }
};

const appstoryline: AppRecord = {
  slug: "appstoryline",
  appStoreId: "6799942231",
  supportedLocales: ["zh-Hans", "zh-Hant", "en", "ja", "ko"],
  contactEmail: publicContactEmail,
  icon: "/assets/apps/appstoryline/web/icon.webp",
  screenshots: [
    "/assets/apps/appstoryline/web/screen-01.webp",
    "/assets/apps/appstoryline/web/screen-02.webp",
    "/assets/apps/appstoryline/web/screen-03.webp",
    "/assets/apps/appstoryline/web/screen-04.webp"
  ],
  pricing: {
    "zh-Hans": { value: "¥12", note: "一次性购买" },
    "zh-Hant": { value: "¥12", note: "一次性購買" },
    en: { value: "$3.99", note: "One-time purchase" },
    ja: { value: "$3.99", note: "一度きりの購入" },
    ko: { value: "$3.99", note: "일회성 구매" }
  },
  copy: copy({
    "zh-Hans": {
      eyebrow: "做 App Store 上架图",
      summary: "在设备上把截图排成上架图：套用模板，改好文字和背景，保存项目，最后导出 PNG 或 ZIP。",
      features: [
        { title: "模板把画布搭好", description: "从内置的 iPhone 和 iPad 模板开始，先把尺寸和设备框架定下来。" },
        { title: "截图从文件或照片导入", description: "从文件或照片中选取截图，替换模板里的画面；应用只读取你主动选择的内容。" },
        { title: "文字、背景和位置随时调整", description: "标题、字号、颜色、字效、背景和画布位置都能改，直到版面看着合适。" },
        { title: "项目保存在本机", description: "保存可以继续编辑的本地项目，不需要账号、云同步或订阅，之后随时打开修改。" },
        { title: "一张一张导出，或打包带走", description: "可以导出当前 PNG，也可以把五张截图打包成 ZIP，提交 App Store 前在设备上再检查一遍。" }
      ]
    },
    "zh-Hant": {
      eyebrow: "App Store 截圖排版",
      summary: "在裝置上把截圖整理成更清楚的上架圖片：選擇範本、編輯文字和背景，保存專案並輸出 PNG 或 ZIP。",
      features: [
        { title: "範本先準備好尺寸", description: "從內建的 iPhone 和 iPad 範本開始，先確定畫布與裝置框架，再專注於截圖內容。" },
        { title: "匯入自己的截圖", description: "從檔案或照片中選擇截圖，替換範本畫面；App 只讀取你主動選擇的內容。" },
        { title: "文字、背景和版式都能改", description: "直接調整標題、字號、顏色、文字效果、背景和畫布上的位置，讓每一張圖更接近你的產品。" },
        { title: "專案留在本機", description: "保存可繼續編輯的本機專案，不需要帳戶、雲端同步或訂閱，換一個版本也能重新匯入。" },
        { title: "一次輸出一張或一組", description: "輸出目前 PNG，或把五張截圖整理成 ZIP；提交 App Store 前可以在裝置上再次檢查。" }
      ]
    },
    en: {
      eyebrow: "App Store screenshot layouts",
      summary: "Turn your screenshots into clear, ready-to-review product images on your device: choose a template, edit the message and background, save the project, and export PNG or ZIP.",
      features: [
        { title: "Templates start with the right canvas", description: "Begin with built-in iPhone and iPad templates, set the canvas and device frame first, and keep your attention on the product story." },
        { title: "Bring your own screenshots", description: "Choose screenshots from Files or Photos to replace the template artwork. The app reads only what you actively select." },
        { title: "Edit type, background, and layout", description: "Adjust headlines, size, color, text effects, background, and on-canvas position so each image fits your product." },
        { title: "Projects stay local", description: "Save an editable local project without an account, cloud sync, or subscription, then reopen it whenever you need another pass." },
        { title: "Export one or the full set", description: "Export the current PNG or package all five screenshots as a ZIP, then review the files on your device before submission." }
      ]
    },
    ja: {
      eyebrow: "App Store スクリーンショットのレイアウト",
      summary: "デバイス上でスクリーンショットを見やすい製品画像に整えます。テンプレートを選び、文字と背景を編集し、プロジェクトを保存して PNG や ZIP に書き出せます。",
      features: [
        { title: "テンプレートでキャンバスを準備", description: "内蔵の iPhone と iPad テンプレートから始め、キャンバスとデバイスフレームを決めて製品の内容に集中できます。" },
        { title: "自分のスクリーンショットを読み込む", description: "ファイルまたは写真からスクリーンショットを選んでテンプレートの画像を置き換えます。選択した内容だけを読み込みます。" },
        { title: "文字、背景、レイアウトを編集", description: "見出し、サイズ、色、文字効果、背景、キャンバス上の位置を調整し、製品に合う一枚に仕上げます。" },
        { title: "プロジェクトはローカルに保存", description: "アカウント、クラウド同期、サブスクリプションなしで編集可能なプロジェクトを保存し、必要なときに開き直せます。" },
        { title: "一枚でも一式でも書き出し", description: "現在の PNG、または5枚のスクリーンショットをまとめた ZIP を書き出し、提出前にデバイス上で確認できます。" }
      ]
    },
    ko: {
      eyebrow: "App Store 스크린샷 레이아웃",
      summary: "기기에서 스크린샷을 알아보기 쉬운 제품 이미지로 정리하세요. 템플릿을 선택하고 메시지와 배경을 편집한 뒤 프로젝트를 저장하고 PNG 또는 ZIP으로 내보냅니다.",
      features: [
        { title: "템플릿으로 캔버스부터 준비", description: "내장 iPhone 및 iPad 템플릿으로 시작해 캔버스와 기기 프레임을 먼저 정하고 제품 내용에 집중합니다." },
        { title: "내 스크린샷 가져오기", description: "파일이나 사진에서 스크린샷을 선택해 템플릿 이미지를 바꿉니다. 직접 선택한 콘텐츠만 읽습니다." },
        { title: "텍스트, 배경, 레이아웃 편집", description: "제목, 크기, 색상, 텍스트 효과, 배경, 캔버스 위치를 조정해 제품에 맞는 이미지를 만듭니다." },
        { title: "프로젝트는 로컬에 보관", description: "계정, 클라우드 동기화, 구독 없이 편집 가능한 로컬 프로젝트를 저장하고 필요할 때 다시 엽니다." },
        { title: "한 장 또는 전체 세트 내보내기", description: "현재 PNG를 내보내거나 다섯 장의 스크린샷을 ZIP으로 묶어 제출 전에 기기에서 다시 확인합니다." }
      ]
    }
  }),
  release: release("1.0.1", {
    "zh-Hans": ["应用更名为上架图工具。", "文字框的新增、删除、拖动和大屏编辑更顺手了；同一个文字框里也能分别设置字号和颜色。", "预览改为需要时再打开，手机模型控制按钮更清楚，也修复了文字框拖动时的抖动。"],
    "zh-Hant": ["App 更名為上架圖工具。", "優化文字框新增、刪除、拖曳和大螢幕編輯；同一文字框支援分別設定字號與顏色。", "預覽改為按需開啟，優化手機模型控制按鈕，並修正文字框拖曳抖動。"],
    en: ["Renamed to App Screenshot Tools.", "Improved text box creation, deletion, dragging, and full-screen editing. Use different font sizes and colors within the same text box.", "Open previews when needed, enjoy clearer device controls, and move text more smoothly."],
    ja: ["App Screenshot Tools に名称を変更しました。", "テキストボックスの追加、削除、ドラッグ、全画面編集を改善し、同じテキストボックス内で文字サイズと色を個別に設定できるようにしました。", "プレビューを必要なときだけ開く方式にし、デバイスモデルの操作ボタンを整理して、テキスト移動時の揺れを修正しました。"],
    ko: ["App Screenshot Tools로 이름을 변경했습니다.", "텍스트 상자 추가, 삭제, 드래그, 전체 화면 편집을 개선했으며 같은 텍스트 상자 안에서 글자 크기와 색상을 각각 설정할 수 있습니다.", "미리보기를 필요할 때 열도록 바꾸고 기기 모델 제어 버튼을 정리했으며 텍스트 이동 떨림을 수정했습니다."]
  }, "8"),
  listings: {
    CN: liveListing("CN", "6799942231", "上架图工具"),
    HK: plannedWithoutStorefront("HK", "上架圖工具"),
    TW: plannedWithoutStorefront("TW", "上架圖工具"),
    CA: plannedWithoutStorefront("CA", "App Screenshot Tools"),
    US: liveListing("US", "6799942231", "App Screenshot Tools"),
    JP: plannedWithoutStorefront("JP", "App Screenshot Tools"),
    KR: plannedWithoutStorefront("KR", "App Screenshot Tools")
  }
};

const fuzhixingDashcam: AppRecord = {
  slug: "fuzhixing-dashcam",
  supportedLocales: ["zh-Hans"],
  contactEmail: publicContactEmail,
  icon: "/assets/apps/fuzhixing-dashcam/web/icon.webp",
  screenshots: ["/assets/apps/fuzhixing-dashcam/web/screen-01.webp"],
  copy: {
    "zh-Hans": {
      eyebrow: "让旧手机当行车记录仪",
      summary: "把闲置手机放回车里，完成录像、循环分段、事件保护和回放。要不要连车机，由你决定。",
      features: [
        { title: "不接车机也能录", description: "不连接车机，也能完成相机预览、分段录像、录像库和回放。" },
        { title: "三分钟一段，循环保存", description: "录像按约三分钟分段保存，应用会自动管理空间，单个文件出问题时不会连带整段记录。" },
        { title: "遇到情况，先把片段保护起来", description: "检测到持续抖动、急刹或疑似碰撞时可以保护当前片段，也可以手动保护；它不能代替你观察道路和设备。" },
        { title: "录音、定位和暗屏按需使用", description: "前台近黑暗屏可以减少光线干扰。录音和位置摘要都是可选功能，关闭相关权限不影响基础录像。" },
        { title: "录像留在手机，需要时再导出", description: "录像默认保存在手机里，只有你主动导出、保存到相册或连接已配对车机时才会传输，不上传云端；480p 为基础画质，720p 和 1080p 可通过一次性购买解锁。" }
      ]
    }
  },
  release: release("1.0.1", {
    "zh-Hans": ["已在 App Store 正式上架，支持本机录像、循环分段、事件保护和回放导出。", "录像可按需保存、导出或传到已配对车机；不连接车机也能独立使用。"]
  }, "4"),
  listings: {
    CN: liveListing("CN", "6811306608", "福之行车记录仪")
  }
};

const mobiElliptical: AppRecord = {
  slug: "mobi-elliptical",
  supportedLocales: ["zh-Hans"],
  contactEmail: publicContactEmail,
  icon: "/assets/apps/mobi-elliptical/web/icon.webp",
  screenshots: [
    "/assets/apps/mobi-elliptical/web/screen-01.webp",
    "/assets/apps/mobi-elliptical/web/screen-02.webp",
    "/assets/apps/mobi-elliptical/web/screen-03.webp"
  ],
  copy: {
    "zh-Hans": {
      eyebrow: "连接椭圆机，记录每次训练",
      summary: "在 iPhone 上通过蓝牙连接兼容的椭圆机，查看踏频、有效训练时间和设备阻力。训练结束后可回看本机记录。",
      features: [
        { title: "连接兼容设备", description: "进入设置中的设备管理，扫描和连接兼容的蓝牙椭圆机。" },
        { title: "实时训练数据", description: "训练时查看踏频、有效训练时间和设备回报的阻力。设备心率仅在硬件提供时显示。" },
        { title: "调阻与训练方案", description: "在设备支持时可手动调阻，也可以编辑和使用阶段训练方案。" },
        { title: "保存训练记录", description: "训练记录默认保存在本机。停踩后可自动暂停，重新踩踏后恢复。" },
        { title: "Apple 健康", description: "经系统授权可保存训练。Apple Watch 可连接兼容设备，并读取本次运动的心率和活动能量。" }
      ]
    }
  },
  pricing: {
    "zh-Hans": { value: "¥12", note: "一次性买断，无订阅" }
  },
  release: release("1.0", {
    "zh-Hans": ["支持兼容椭圆机的蓝牙连接、训练记录和阻力调节。", "提供 Apple 健康权限说明和数据来源。"]
  }, "10"),
  listings: {
    CN: plannedWithoutStorefront("CN", "椭圆机训练")
  }
};

const shixian: AppRecord = {
  slug: "shixian",
  appStoreId: "6837670888",
  supportedLocales: ["zh-Hans", "en"],
  contactEmail: publicContactEmail,
  icon: "/assets/apps/shixian/web/icon.webp",
  screenshots: ["/assets/apps/shixian/web/tuner.webp"],
  copy: {
    "zh-Hans": {
      eyebrow: "从调音到跟弹",
      summary: "吉他助手把调音、读谱、练习和回放放在 iPhone 和 iPad 上。也可用配对的 Apple Watch 进行腕部打点和拨弦。",
      features: [
        { title: "吉他调音", description: "使用麦克风识别琴弦音高，查看频率和音分偏差。" },
        { title: "曲谱与试听", description: "阅读六线谱和简谱，调节速度并从指定小节开始试听。" },
        { title: "模拟吉他", description: "在触屏上拨弦、扫弦，练习和弦或旋律。" },
        { title: "节拍练习", description: "按节拍完成拨弦，查看每轮练习的命中与连击。" },
        { title: "练习回放", description: "保存回放并查看个人练习成绩。" }
      ]
    },
    en: {
      eyebrow: "Tune, read, and play along",
      summary: "Guitar Assistant brings guitar tuning, sheet music, practice, and replays to iPhone and iPad. Use a paired Apple Watch for wrist taps or strums.",
      features: [
        { title: "Guitar tuner", description: "Use the microphone to identify a string's pitch and see its frequency and deviation in cents." },
        { title: "Notation and playback", description: "Read guitar tabs and numbered notation, adjust the tempo, and listen from a selected measure." },
        { title: "Touch guitar", description: "Pick or strum the strings on screen to practice chords and melodies." },
        { title: "Rhythm practice", description: "Pick to the beat and see your timing and streaks after each round." },
        { title: "Practice replays", description: "Save a replay and revisit your practice results." }
      ]
    }
  },
  release: release("1.0", {
    "zh-Hans": ["支持调音、曲谱试听、模拟吉他、节拍和和弦练习。", "支持保存练习回放，配对的 Apple Watch 可用于打点和拨弦。"],
    en: ["Tune your guitar, listen to scores, and practice rhythm and chords on the touch guitar.", "Save replays and use a paired Apple Watch for taps or strums."]
  }),
  listings: { CN: plannedWithoutStorefront("CN", "吉他助手") }
};

export const apps = [shixian, mobiElliptical, perfectlist, meowtalkDiary, myBookmarks, jiajiaIdPhoto, partyGames, banzhuren, appstoryline, fuzhixingDashcam] as const satisfies readonly AppRecord[];

export const appsBySlug = Object.fromEntries(apps.map((app) => [app.slug, app])) as Record<string, AppRecord>;
