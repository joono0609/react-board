# Joono's 정리마당

이 번 코디세이 과정에서 배운것들을 정리하는 장소로 게시판 형식으로 보여주고 있습니다.  
첫번째 버전은 localStorage 방식을 하고 두번째는 Supabase 를 이용하여 정리정보를 등록·조회·상세조회·수정·삭제(Create, Read, Update, Delete) 기능이 있습니다.

- **배포 주소**: 
- **GitHub 저장소**: https://github.com/joono0609/react-board


### 폴더 구조 

```
react-board/
├── .env                      #  
└── src/
    ├── lib/
    │   └── supabaseClient.js # 외부웹제공 호출
    ├── api/
    │   └── boardApi.js       # 외부관련 정보 
    │   ├── studyyard.sql     # 테이블 생성 및 임시데이터 생성 , 권한설정
    ├── pages/
    │   ├── BoardList.jsx     # 게시판 목록 검색 및 조회
    │   ├── BoardDetail.jsx   # 게시판 상세 조회
    │   └── BoardForm.jsx     # 게시판 등록/수정/삭제 
    ├── App.jsx               # 메인화면 역활
    ├── App.css               # .error-box, 비활성 버튼 스타일만 추가
    └── main.jsx              # 변경 없음
├── index.html                # src 레벨의 소스호출용도
└── README.md

```


### 실행 순서 (로컬 환경 기준)

```powershell
git clone https://github.com/joono0609/react-board.git
cd react-board
npm install
npm run dev
`http://localhost:5173/` 접속
```

### 그 밖의 명령어

| 명령어 | 하는 일 |
|---|---|
| `npm run build` | 배포용 파일을 `dist` 폴더에 만듭니다 |
| `npm run preview` | 만든 배포용 파일을 내 컴퓨터에서 미리 봅니다 |
| `npm run lint` | 코드 검사(Oxlint)를 합니다 |




## 2. 기술 스택

| 구분 | 사용 기술 |
|---|---|
| UI 라이브러리 | React 19 (JavaScript) |
| 빌드 도구 | Vite 8 |
| 라우팅 | React Router 8 |
| 백엔드(데이터 저장, 인증) | Supabase (PostgreSQL + Data API + Auth), `@supabase/supabase-js` 2 |
| 스타일 | 순수 CSS |
| 코드 검사 | Eslint |
| 배포 | Vercel |



## 3. 주요 기능

| 기능 | 설명 |
|---|---|
| 게시판 목록 | 등록된 정보를 sort 조건으로 나열 한다  |
| 검색 조건 | 검색조건에 맞는 정보의 목록들이 나열 한다 |
| 게시판 상세 | 주소의 번호(`/board/:id`)로 게시판 하나를 불러와 정보 상세하게 표시 한다 |
| 게시판 등록·수정 | 제목 , 작성자 , 내용을 등록 및 수정 한다  |
| 게시판 삭제 | 확인 창 → 삭제 중 표시 → 목록으로 이동 |
| 성공 알림 | 등록·수정·삭제 성공 시 화면 오른쪽 아래 알림 |
