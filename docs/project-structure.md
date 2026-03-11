# 미리다마 (Miridama) 프로젝트 구조

> 모바일 음식 주문/예약 앱 — React + TypeScript + Vite + Supabase

---

## 기술 스택

| 카테고리        | 기술                      |
| --------------- | ------------------------- |
| **프레임워크**  | React 19 + TypeScript 5.9 |
| **빌드 도구**   | Vite 7                    |
| **스타일링**    | Tailwind CSS 4            |
| **라우팅**      | React Router 7            |
| **백엔드**      | Supabase (Auth, Database) |
| **아이콘**      | Lucide React              |
| **UI 유틸리티** | CVA, clsx, tailwind-merge |
| **디자인**      | Pencil (.pen 파일)        |

---

## 프로젝트 트리

```
miridama/
├── public/
│   └── vite.svg                          # Vite 기본 아이콘
├── src/
│   ├── main.tsx                          # 앱 진입점
│   ├── app/
│   │   ├── App.tsx                       # 라우터 설정 및 앱 루트 컴포넌트
│   │   └── globals.css                   # 전역 CSS 스타일
│   ├── components/
│   │   ├── layout/
│   │   │   ├── BottomTabBar.tsx          # 하단 탭 네비게이션 바
│   │   │   └── MobileLayout.tsx          # 모바일 레이아웃 래퍼
│   │   ├── shared/
│   │   │   ├── BottomActionBar.tsx       # 하단 액션 바 (CTA 버튼 등)
│   │   │   ├── MenuItemCard.tsx          # 메뉴 아이템 카드
│   │   │   ├── OrderCard.tsx             # 주문 카드
│   │   │   ├── PriceSummaryCard.tsx      # 가격 요약 카드
│   │   │   ├── QuantityControl.tsx       # 수량 조절 컨트롤
│   │   │   ├── StatusBadge.tsx           # 상태 뱃지
│   │   │   ├── StoreCard.tsx             # 매장 카드
│   │   │   └── TopBar.tsx                # 상단 바 (뒤로가기 등)
│   │   └── ui/                           # (예정) 기본 UI 컴포넌트
│   ├── contexts/
│   │   └── AuthContext.tsx               # 인증 상태 관리 (Supabase Auth)
│   ├── lib/
│   │   ├── supabase.ts                   # Supabase 클라이언트 초기화
│   │   └── utils.ts                      # 유틸리티 함수 (cn 등)
│   └── pages/
│       ├── SplashPage.tsx                # 스플래시 화면
│       ├── LoginPage.tsx                 # 로그인 페이지
│       ├── PhoneSignupPage.tsx           # 휴대폰 회원가입 페이지
│       ├── AuthCallbackPage.tsx          # OAuth 콜백 처리 페이지
│       ├── HomePage.tsx                  # 홈 (매장 목록)
│       ├── StoreDetailPage.tsx           # 매장 상세 (메뉴 리스트)
│       ├── TimeSlotPage.tsx              # 시간대 선택 페이지
│       ├── CartPage.tsx                  # 장바구니 페이지
│       ├── PaymentPage.tsx               # 결제 페이지
│       ├── OrderStatusPage.tsx           # 주문 상태 확인 페이지
│       ├── OrderHistoryPage.tsx          # 주문 내역 페이지
│       └── MyPage.tsx                    # 마이페이지
├── supabase/
│   └── functions/
│       └── naver-auth/
│           └── index.ts                  # 네이버 OAuth Edge Function
├── index.html                            # HTML 진입점
├── package.json                          # 의존성 및 스크립트
├── vite.config.ts                        # Vite 설정
├── tsconfig.json                         # TypeScript 기본 설정
├── tsconfig.app.json                     # 앱 TypeScript 설정
├── tsconfig.node.json                    # Node TypeScript 설정
├── eslint.config.js                      # ESLint 설정
├── .env                                  # 환경 변수 (Supabase 키 등)
├── .gitignore                            # Git 제외 파일 목록
├── miridama.pen                          # Pencil 디자인 파일
└── README.md                             # 프로젝트 README
```

---

## 페이지 라우팅 구조

| 경로                  | 페이지           | 접근 권한   |
| --------------------- | ---------------- | ----------- |
| `/`                   | SplashPage       | 공개        |
| `/login`              | LoginPage        | 비로그인만  |
| `/signup/phone`       | PhoneSignupPage  | 비로그인만  |
| `/auth/callback`      | AuthCallbackPage | 공개        |
| `/home`               | HomePage         | 로그인 필요 |
| `/store/:id`          | StoreDetailPage  | 로그인 필요 |
| `/store/:id/timeslot` | TimeSlotPage     | 로그인 필요 |
| `/cart`               | CartPage         | 로그인 필요 |
| `/payment`            | PaymentPage      | 로그인 필요 |
| `/order/:id/status`   | OrderStatusPage  | 로그인 필요 |
| `/orders`             | OrderHistoryPage | 로그인 필요 |
| `/mypage`             | MyPage           | 로그인 필요 |

---

## 주요 사용자 플로우

```
스플래시 → 로그인/회원가입 → 홈(매장 목록)
                                  ↓
                            매장 상세(메뉴)
                                  ↓
                            시간대 선택
                                  ↓
                             장바구니
                                  ↓
                               결제
                                  ↓
                            주문 상태 확인
                                  ↓
                             주문 내역
```

---

## 컴포넌트 분류

### 📐 Layout (레이아웃)

- **MobileLayout** — 모바일 화면 래퍼 (max-width 제한)
- **BottomTabBar** — 하단 탭 네비게이션 (홈, 주문내역, 마이페이지)

### 🧩 Shared (공용 컴포넌트)

- **TopBar** — 상단 네비게이션 바 (뒤로가기, 타이틀)
- **BottomActionBar** — 하단 CTA 액션 바
- **StoreCard** — 매장 목록 카드
- **MenuItemCard** — 메뉴 아이템 카드
- **OrderCard** — 주문 요약 카드
- **PriceSummaryCard** — 가격 합계 카드
- **QuantityControl** — 수량 +/- 컨트롤
- **StatusBadge** — 주문/상태 뱃지

---

## 스크립트

```bash
npm run dev       # 개발 서버 실행
npm run build     # TypeScript 체크 + 프로덕션 빌드
npm run lint      # ESLint 검사
npm run preview   # 빌드 결과 미리보기
```
