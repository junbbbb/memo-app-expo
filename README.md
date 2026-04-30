# 메모장 (Expo + React Native)

폰에서 **즉시 실행** 가능한 메모장 앱.

## 기능
- 메모 목록 (최근 수정순)
- 작성 / 수정 / 삭제 (길게 누르거나 🗑 아이콘)
- AsyncStorage 로컬 저장 (앱 껐다 켜도 유지)
- iOS / Android / Web 한 코드로 다 돌아감

## 폰에서 바로 실행하기 (가장 쉬운 길)
1. 폰에 **Expo Go** 앱 설치 (Play Store / App Store)
2. PC 터미널에서:
   ```bash
   cd MemoAppExpo
   npm install
   npx expo start
   ```
3. 터미널에 뜨는 **QR코드를** 폰 카메라로 찍기 (안드로이드는 Expo Go 앱 안에서 스캔)
4. 폰에 메모장 앱이 바로 실행됨 ✅

> PC와 폰이 같은 Wi-Fi에 있어야 해요.
> 회사망 등에서 막히면 `npx expo start --tunnel` 사용.

## 웹에서 돌리기
```bash
npx expo start --web
```
브라우저에서 미리보기 가능.

## 진짜 앱(.apk / .ipa)로 빌드하기
```bash
npm install -g eas-cli
eas build -p android --profile preview
```
EAS 클라우드에서 .apk 빌드해서 다운로드 링크 줌. (Expo 계정 필요, 무료 플랜 있음)

## 구조
```
MemoAppExpo/
├── App.js                       # 진입점 + 네비게이션
├── app.json                     # Expo 설정
├── package.json
└── src/
    ├── screens/
    │   ├── MemoListScreen.js    # 목록 화면
    │   └── MemoEditScreen.js    # 작성/편집
    └── storage/
        └── memoStorage.js       # AsyncStorage 래퍼
```
