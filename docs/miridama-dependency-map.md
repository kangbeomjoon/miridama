# 미리다마 (Miridama)

## Entry Point

### main.tsx

#### createRoot() → App
#### → react, react-dom
#### → @/app/App
#### → @/app/globals.css

## App (App.tsx)

### App()

#### BrowserRouter → AuthProvider → AppRoutes

### LoadingScreen()

#### lucide-react: Loader2

### ProtectedRoute()

#### useAuth() → AuthContext
#### useNavigate() → react-router
#### → Navigate (redirect to /login)

### PublicRoute()

#### useAuth() → AuthContext
#### useNavigate() → react-router
#### → Navigate (redirect to /home)

### AppRoutes()

#### / → SplashPage
#### /login → LoginPage
#### /signup/phone → PhoneSignupPage
#### /auth/callback → AuthCallbackPage
#### /home → HomePage
#### /store/:id → StoreDetailPage
#### /store/:id/timeslot → TimeSlotPage
#### /cart → CartPage
#### /payment → PaymentPage
#### /order-status → OrderStatusPage
#### /orders → OrderHistoryPage
#### /mypage → MyPage

## Context & Auth

### AuthContext.tsx

#### AuthProvider()

##### useState: user, session, loading
##### useEffect → onAuthStateChange
##### signOut()
##### → supabase.ts

#### useAuth()

##### useContext(AuthContext)

### → supabase.ts (createClient)

## Libraries

### supabase.ts

#### createClient()
#### → @supabase/supabase-js
#### env: VITE_SUPABASE_URL
#### env: VITE_SUPABASE_ANON_KEY

### utils.ts

#### cn()
#### → clsx
#### → tailwind-merge

## Pages

### SplashPage.tsx

#### SplashPage()

##### useEffect → 자동 리다이렉트 (2초)
##### useNavigate() → react-router
##### useAuth() → AuthContext
##### lucide-react: Utensils

### LoginPage.tsx

#### LoginPage()

##### handleKakaoLogin() → supabase OAuth
##### handleNaverLogin() → Naver OAuth redirect
##### useNavigate() → react-router
##### → supabase.ts
##### lucide-react: Utensils, MessageCircle, ArrowRight
##### env: VITE_NAVER_CLIENT_ID

### PhoneSignupPage.tsx

#### PhoneSignupPage()

##### useState: step, phone, otp, loading, error
##### useNavigate() → react-router
##### formatPhoneForSupabase()
##### formatPhoneDisplay()
##### handleSendOtp() → supabase.auth.signInWithOtp
##### handleVerifyOtp() → supabase.auth.verifyOtp
##### → supabase.ts
##### → TopBar
##### lucide-react: Loader2

### AuthCallbackPage.tsx

#### AuthCallbackPage()

##### useState: status, error
##### useEffect → handleCallback
##### useNavigate() → react-router
##### useSearchParams() → react-router
##### handleCallback()
##### handleNaverCallback() → fetch /auth/callback
##### → supabase.ts
##### lucide-react: Loader2

### HomePage.tsx

#### HomePage()

##### useNavigate() → react-router
##### categories[] (아이콘 데이터)
##### stores[] (매장 목록 데이터)
##### → MobileLayout
##### → StoreCard
##### lucide-react: MapPin, ChevronDown, Bell, Search, Coffee, Beef, Salad, IceCream, Cake, CupSoda, Sandwich, Pizza

### StoreDetailPage.tsx

#### StoreDetailPage()

##### useNavigate() → react-router
##### useParams() → react-router
##### storeData{} (매장 상세 데이터)
##### → MenuItemCard
##### lucide-react: ArrowLeft, Heart, Share2, MapPin, Clock, Star

### TimeSlotPage.tsx

#### TimeSlotPage()

##### useState: selectedArrival, selectedSlot
##### useNavigate() → react-router
##### arrivalChips[] (도착 시간 데이터)
##### timeSlots[] (시간대 데이터)
##### → TopBar
##### → BottomActionBar
##### lucide-react: Clock

### CartPage.tsx

#### CartPage()

##### useState: items
##### useNavigate() → react-router
##### updateQty()
##### formatPrice()
##### → TopBar
##### → QuantityControl
##### → PriceSummaryCard
##### → BottomActionBar
##### lucide-react: Clock3

### PaymentPage.tsx

#### PaymentPage()

##### useState: selected (결제 수단)
##### useNavigate() → react-router
##### paymentMethods[] (결제 수단 데이터)
##### → TopBar
##### → PriceSummaryCard
##### → BottomActionBar
##### lucide-react: CreditCard, Smartphone, Landmark, QrCode, ChevronRight, Check

### OrderStatusPage.tsx

#### OrderStatusPage()

##### steps[] (주문 진행 단계)
##### detailRows[] (주문 상세)
##### → TopBar
##### → PriceSummaryCard
##### lucide-react: ChefHat, Check, Flame, PackageCheck, Phone

### OrderHistoryPage.tsx

#### OrderHistoryPage()

##### useNavigate() → react-router
##### orders[] (주문 이력 데이터)
##### → MobileLayout
##### → OrderCard

### MyPage.tsx

#### MyPage()

##### useNavigate() → react-router
##### useAuth() → AuthContext
##### getDisplayName()
##### getDisplayContact()
##### handleLogout() → signOut
##### menuItems1[], menuItems2[] (메뉴 데이터)
##### → MobileLayout
##### lucide-react: ChevronRight, Bell, CreditCard, Heart, MessageSquare, Settings, HelpCircle, Info, LogOut

## Shared Components

### TopBar.tsx

#### TopBar()

##### props: title?, onBack?
##### useNavigate() → react-router
##### lucide-react: ArrowLeft
##### 사용처: PhoneSignupPage, TimeSlotPage, CartPage, PaymentPage, OrderStatusPage

### BottomActionBar.tsx

#### BottomActionBar()

##### props: label, onClick, icon?, subtitle?
##### 사용처: TimeSlotPage, CartPage, PaymentPage

### MenuItemCard.tsx

#### MenuItemCard()

##### props: name, description, price, imageUrl, showDivider?
##### 사용처: StoreDetailPage

### OrderCard.tsx

#### OrderCard()

##### props: storeName, date, items, price, status, onReorder
##### → StatusBadge
##### 사용처: OrderHistoryPage

### PriceSummaryCard.tsx

#### PriceSummaryCard()

##### props: title?, rows[], totalLabel, totalValue
##### 사용처: CartPage, PaymentPage, OrderStatusPage

### QuantityControl.tsx

#### QuantityControl()

##### props: value, onIncrease, onDecrease
##### lucide-react: Minus, Plus
##### 사용처: CartPage

### StatusBadge.tsx

#### StatusBadge()

##### props: text, bgColor, textColor, variant?
##### 사용처: StoreCard, OrderCard

### StoreCard.tsx

#### StoreCard()

##### props: id, name, category, distance, rating, reviews, badge, imageUrl?, onClick
##### → StatusBadge
##### lucide-react: Star
##### 사용처: HomePage

## Layout Components

### MobileLayout.tsx

#### MobileLayout()

##### props: children (ReactNode)
##### → BottomTabBar
##### 사용처: HomePage, OrderHistoryPage, MyPage

### BottomTabBar.tsx

#### BottomTabBar()

##### useNavigate() → react-router
##### useLocation() → react-router
##### 탭: /home, /explore, /orders, /mypage
##### lucide-react: Home, Search, Receipt, User

## Edge Functions

### supabase/functions/naver-auth/index.ts

#### Deno.serve() handler

##### POST /naver-auth
##### Token Exchange → nid.naver.com/oauth2.0/token
##### Profile Fetch → openapi.naver.com/v1/nid/me
##### User Create/Update → supabase.auth.admin
##### Magic Link OTP → generateLink
##### → @supabase/supabase-js (createClient)
##### env: NAVER_CLIENT_ID
##### env: NAVER_CLIENT_SECRET
##### env: SUPABASE_URL
##### env: SUPABASE_SERVICE_ROLE_KEY

## External Dependencies

### react ^19.2.0
### react-dom ^19.2.0
### react-router ^7.13.0
### @supabase/supabase-js ^2.97.0
### lucide-react ^0.575.0
### tailwindcss ^4.2.0
### @tailwindcss/vite ^4.2.0
### class-variance-authority ^0.7.1
### clsx ^2.1.1
### tailwind-merge ^3.5.0
### @radix-ui/react-slot ^1.2.4
