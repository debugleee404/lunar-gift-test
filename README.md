# 설날 용돈 받을 확률 검사

연령대와 행동 패턴으로 용돈 확률·예상 금액을 계산하는 React 앱입니다.

## 기술 스택

- React 18, Vite 5
- React Router
- Supabase (선택, 백엔드/DB 연동용)

## 로컬 실행

```bash
npm install
npm run dev
```

브라우저: http://localhost:5173/

## Supabase 연동 (선택)

1. [Supabase](https://app.supabase.com)에서 프로젝트 생성
2. 프로젝트 설정에서 **Project URL**, **anon public** 키 복사
3. 프로젝트 루트에 `.env` 파일 생성 후 아래 내용 추가:

```env
VITE_SUPABASE_URL=https://xxxxx.supabase.co
VITE_SUPABASE_ANON_KEY=여기에_anon_키
```

4. 앱에서 사용: `import { supabase } from './lib/supabaseClient'`  
   (키가 없으면 `supabase`는 `null`이라 호출 전에 체크 필요)

## 배포 (GitHub + Supabase만 사용)

- **레포**: https://github.com/debugleee404/lunar-gift-test  
- **접속 URL**: **https://debugleee404.github.io/lunar-gift-test/**

### URL 만드는 순서

1. **Git 설치**  
   https://git-scm.com/download/win 설치 후 터미널을 다시 연다.

2. **코드를 GitHub에 푸시**
   ```bash
   cd C:\hompage_making
   git init
   git add .
   git commit -m "Initial commit"
   git branch -M main
   git remote add origin https://github.com/debugleee404/lunar-gift-test.git
   git push -u origin main
   ```

3. **GitHub Pages 켜기**  
   레포 **Settings → Pages → Build and deployment → Source** 에서 **GitHub Actions** 선택.

4. **한 번 푸시하면**  
   `.github/workflows/deploy.yml` 이 실행되면서 자동으로 빌드·배포되고,  
   **https://debugleee404.github.io/lunar-gift-test/** 로 접속 가능해진다.

### Supabase 환경 변수 (선택)

GitHub Pages에서 Supabase를 쓰려면:

1. 레포 **Settings → Secrets and variables → Actions** 에서  
   `VITE_SUPABASE_URL`, `VITE_SUPABASE_ANON_KEY` 추가.
2. `.github/workflows/deploy.yml` 의 Build 단계에서 주석 해제:
   ```yaml
   env:
     VITE_SUPABASE_URL: ${{ secrets.VITE_SUPABASE_URL }}
     VITE_SUPABASE_ANON_KEY: ${{ secrets.VITE_SUPABASE_ANON_KEY }}
   ```
   저장 후 다시 푸시하면 빌드 시 주입된다.

## 빌드

```bash
npm run build
```

산출물: `dist/`
