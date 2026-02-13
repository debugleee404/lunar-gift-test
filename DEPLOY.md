# GitHub + Supabase로 배포 URL 만들기

최종 접속 주소: **https://debugleee404.github.io/lunar-gift-test/**

## 순서

1. **Git 설치**  
   https://git-scm.com/download/win

2. **터미널에서 푸시**
   ```bash
   cd C:\hompage_making
   git init
   git add .
   git commit -m "Initial commit"
   git branch -M main
   git remote add origin https://github.com/debugleee404/lunar-gift-test.git
   git push -u origin main
   ```

3. **GitHub에서 Pages 설정**  
   레포 **Settings → Pages → Source** → **GitHub Actions** 선택

4. **끝**  
   푸시할 때마다 자동 배포되고, 위 URL로 접속하면 된다.

Supabase 쓰려면 README의 "Supabase 환경 변수" 참고.
