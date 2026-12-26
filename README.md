# Joono's 정리마당

이 번 코디세이 과정에서 배운것들을 정리하는 장소로 게시판 형식으로 보여주는 웹페이지를 만들었습니다.  
React 를 이용하여 데이터베이스에 배운내용을 등록·조회·상세조회·수정·삭제(Create, Read, Update, Delete) 할 수 있게 적용하였고 외부에 공개하기 위해 백앤드는 Supabase , vercel 을 사용, 프론트앤드는 vercel 를 이용하여 GitHub 에 올리면 자동으로 디플로이 되어 vercel 적용 됩니다.

- **배포 주소** : https://react-board-liart.vercel.app/boards
- **GitHub 저장소** : https://github.com/joono0609/react-board


### 폴더 구조 

```
react-board/
└── src/
    ├── api/
    │   studyyard.sql                # sql 모음
    └── boardApi.js                  # Supabase CRUD
    ├── lib/
    │   └── supabaseClient.js        # 기존 그대로
    ├── hooks/                       # 커스텀 훅
    │   ├── useBoardList.js          # 목록 조회 (데이터 + 로딩/에러)
    │   ├── useBoardDetail.js        # 상세 조회 (데이터 + 로딩/에러)
    │   └── useBoardForm.js          # 폼 입력 + 유효성 검사 + 제출 상태
    ├── components/
    │   ├── common/                  # 범용 재사용 컴포넌트
    │   │   ├── Button.jsx
    │   │   ├── Input.jsx
    │   │   ├── Card.jsx
    │   │   ├── Loading.jsx
    │   │   ├── EmptyState.jsx
    │   │   └── ErrorState.jsx
    │   ├── board/                   #   게시판 전용 재사용 컴포넌트
    │   │   ├── BoardItemList.jsx    #   (ItemList)
    │   │   ├── BoardItemForm.jsx    #   (ItemForm)
    │   │   ├── SearchBar.jsx
    │   │   └── Pagination.jsx
    │   └── layout/
    │       ├── Navbar.jsx
    │       └── Layout.jsx
    ├── pages/                       # 라우트별 화면
    │   ├── HomePage.jsx
    │   ├── BoardListPage.jsx
    │   ├── BoardDetailPage.jsx
    │   ├── BoardCreatePage.jsx
    │   ├── BoardEditPage.jsx
    │   ├── AboutPage.jsx
    │   └── NotFoundPage.jsx
    ├── App.jsx
    ├── App.css
    └── main.jsx
├── index.html                # src 레벨의 소스호출용도
└── README.md
```

## 1. 기술 스택

| 구분 | 사용 기술 |
|---|---|
| UI 라이브러리 | React 19 (JavaScript) |
| 빌드 도구 | Vite 8 |
| 라우팅 | React Router 8 |
| 백엔드(데이터 저장, 인증) | Supabase , `@supabase/supabase-js` |
| 스타일 | 순수 CSS |
| 코드 검사 | Eslint |
| 배포 | Vercel |

### 실행 순서 - 로컬 환경 기준(Window)

Local 에서 테스트 할려면 Node.js 가 설치되어야 하지만 설치가 제대로 안되면 안될 수 있으므로 정상적으로 설치 했다고 가정하고 기술하였습니다.

```powershell
git clone https://github.com/joono0609/react-board.git
cd react-board
npm install
npm run dev
`http://localhost:5173/` 접속
```

### 외부망에서 확인할려면 백앤드 / 프론트엔드 제공하는 솔류션 필요 

 가. Supabase(데이터베이스 제공:Postgres)
     - https://supabase.com 에 로그인하고 GitHub 계정 또는 이메일 계정 사용하여 New project로 새 프로젝트(예: studyyard)를 생성하고 비밀번호를 안전하게 보관한다(무료도 가능 함으로 반드시 확인 필요)
     - 프로젝트의 SQL Editor 에서 DML , DCL , DDL script 를 이용하여 테이블  , 인덱스 , 함수, 임시데이터 생성 , 권한부여 한다
     - Project Settings > API Keys에서 Project URL 및 publishable key(공개용 키, sb_publishable_… 또는 기존 anon 키)를 확인한다. **secret key, service_role 키, 데이터베이스 비밀번호는 공개되지 않도록 한다.

```bash
# .env 파일
VITE_SUPABASE_URL=https://YOUR-PROJECT.supabase.co
VITE_SUPABASE_PUBLISHABLE_KEY=YOUR-PUBLISHABLE-KEY
```

| 변수 | 설명 |
|---|---|
| `VITE_SUPABASE_URL` | Supabase 프로젝트 주소 |
| `VITE_SUPABASE_PUBLISHABLE_KEY` | 브라우저에서 사용하는 공개용 키 |

- `.env`는 `.gitignore`에 포함되어 있어 GitHub에 올라가지 않습니다.

### 나. Vercel(웹서버 제공)
     - https://vercel.com 에 접속하여 GitHub 계정에 로그인 하고 Add New -> Project 를 누르고 react-board 저장소를 import 누른다.
     - Environment Variables 에 .env 에 있는 supabase 의 VITE_SUPABASE_URL  과 publisVITE_SUPABASE_PUBLISHABLE_KEY 를 추가한다.
     - 해당 화면에서 Deploy를 누릅니다. 1~2분 후 https://react-board-xxxx.vercel.app 같은 주소가 생성되고 이 주소를 다른 사람에게 공유하면 누구나 접속할 수 있습니다.

### 다. GitHub 에 소스 반영 
     - 가, 나 의 작업이 끝났으면 Git 를 이용하여 Github 에 올리면 Vercel 로 자동 배포가 된다

| 명령어 | 하는 일 |
|---|---|
| `npm run build` | 배포용 파일을 `dist` 폴더에 만듭니다 |
| `npm run preview` | 만든 배포용 파일을 내 컴퓨터에서 미리 봅니다 |
| `npm run lint` | 코드 검사를 합니다 |

```powershell
git add .
git commit -m "반영내용"
git push 
```

## 2. 데이터베이스 

**정의** : 데이터베이스(DB)는 특정 목적을 위해 구조화된 자료의 집합으로, 데이터를 효율적으로 검색하고 갱신할 수 있도록 통합 관리하는 시스템입니다. 위 그림에서 '데이터(DATA)들의 모임(BASE)'이라고 설명하듯, 여러 응용 시스템이 공유하는 공용 데이터들의 묶음을 의미하고 

**데이터베이스의 주요 특징**

- **실시간 접근성** : 사용자의 질의에 즉각적인 응답이 가능합니다.
- **계속적인 변화** : 삽입, 삭제, 갱신을 통해 최신 상태를 유지합니다.
- **동시 공유** : 다수의 사용자가 동시에 동일한 데이터를 이용할 수 있습니다.
- **내용에 의한 참조** : 물리적 주소가 아닌 데이터의 내용으로 정보를 찾습니다.

**DBMS 및 종류** : 데이터베이스를 생성하고 관리하는 소프트웨어를 DBMS라고 하며, 구조에 따라 다음과 같이 나뉩니다.
- **관계형(RDBMS)** : 행과 열의 테이블 형태로 관리하며 일관성이 강합니다. (예: MySQL, Oracle, ```Postgres```)
- **비관계형(NoSQL)** : 문서나 키-값 등 유연한 형태로 구성하여 대용량 데이터 처리에 적합합니다. (예: MongoDB, Redis)

## 2-1. 데이터 조작언어(DML:Data Manipulation Language)

데이터베이스에 저장된 데이터를 검색, 삽입, 수정, 삭제하는 데 사용하는 언어로 대표명령어로는  SELECT(데이터 검색) , INSERT(데이터 등록), UPDATE(데이터 수정), DELETE(데이터 삭제)등 이다.

```sql
-- 테스트 데이터 등록
insert into public.boards (title, writer, content)
select '테스트 게시글 ' || g, '관리자', '테스트 내용입니다. ' || g
from generate_series(1, 25) as g;
```

## 2-2. 데이터 정의언어(DDL:Data Manipulation Language)

데이터베이스의 구조(스키마, 테이블, 뷰, 인덱스 등)를 정의, 변경, 삭제할 때 사용하는 SQL 명령어로 주요 명령어는 CREATE(생성), ALTER(변경), DROP(삭제), TRUNCATE(초기화), RENAME(이름 변경)등이 있다.

```sql
-- boards 테이블 생성 
create table if not exists public.boards (
  id          bigint generated always as identity primary key,
  title       varchar(100) not null check (char_length(trim(title)) > 0),
  writer      varchar(50)  not null check (char_length(trim(writer)) > 0),
  content     text         not null check (char_length(trim(content)) > 0),
  views       integer      not null default 0,
  created_at  timestamptz  not null default now(),
  updated_at  timestamptz  not null default now()
);
-- idx_boards_created_at index 생성 
create index if not exists idx_boards_created_at on public.boards (created_at desc);

-- set_updated_at 변경일시 입력 function 생성 
create or replace function public.set_updated_at()
returns trigger
language plpgsql
as $$
begin
  if (new.title, new.writer, new.content) is distinct from (old.title, old.writer, old.content) then
    new.updated_at = now();
  end if;
  return new;
end;
$$;

-- 조회수 증가 increment_views function 생성
create or replace function public.increment_views(board_id bigint)
returns integer
language sql
security definer
set search_path = public
as $$
  update public.boards
     set views = views + 1
   where id = board_id
  returning views;
$$;

```

## 2-3. 데이터 제어언어(DCL:Data Control Language)

데이터베이스에 접근하거나 객체에 권한을 부여/회수 하여 보안(Security), 무결성(Integrity), 데이터 제어를 담당하는 언어입니다. 주로 데이터베이스 관리(DBA)가 사용하고 권한제어, 트랜잭션 제어가 있습니다.

```sql
-- public 스키마 사용 권한
grant usage on schema public to anon, authenticated;

-- 2) boards 테이블 CRUD 권한
grant select, insert, update, delete on table public.boards to anon, authenticated;

-- 3) 자동 증가 번호(identity) 시퀀스 사용 권한 (안전하게 함께 부여)
grant usage, select on all sequences in schema public to anon, authenticated;

-- 4) 조회수 증가 함수 실행 권한
grant execute on function public.increment_views(bigint) to anon, authenticated;

```

Supabase 대시보드의 **SQL Editor**에서 아래 SQL을 실행합니다.

## 3. 주요 기능

| 기능 | 설명 |
|---|---|
| 게시판 목록 | 등록된 정보를 sort 조건으로 나열 한다  |
| 검색 조건 | 검색조건에 맞는 정보의 목록들이 나열 한다 |
| 게시판 상세 | 주소의 번호(`/boards/:id`)로 게시판 하나를 불러와 정보 상세하게 표시 한다 |
| 게시판 등록·수정 | 제목 , 작성자 , 내용을 등록 및 수정 한다  |
| 게시판 삭제 | 확인 창 → 삭제 중 표시 → 목록으로 이동 |
| 성공 알림 | 등록·수정·삭제 성공 시 화면 오른쪽 아래 알림 |

### 전체 구조 다이어 그램 

```mermaid
graph TD
    App[App.jsx<br/>BrowserRouter] --> Layout
    Layout --> Navbar
    Layout --> Outlet((Outlet))

    Outlet --> Home[HomePage<br/>/]
    Outlet --> List[BoardListPage<br/>/boards]
    Outlet --> Create[BoardCreatePage<br/>/boards/new]
    Outlet --> Detail[BoardDetailPage<br/>/boards/:id]
    Outlet --> Edit[BoardEditPage<br/>/boards/:id/edit]
    Outlet --> About[AboutPage<br/>/about]
    Outlet --> NF[NotFoundPage<br/>*]

    subgraph Hooks[커스텀 훅]
        HL[useBoardList]
        HD[useBoardDetail]
        HF[useBoardForm]
    end

    Home -.-> HL
    List -.-> HL
    Detail -.-> HD
    Edit -.-> HD

    subgraph Board[게시판 컴포넌트]
        BIL[BoardItemList]
        BIF[BoardItemForm]
        SB[SearchBar]
        PG[Pagination]
    end

    Home --> BIL
    List --> SB
    List --> BIL
    List --> PG
    Create --> BIF
    Edit --> BIF
    BIF -.-> HF

    subgraph Common[공통 컴포넌트]
        BTN[Button]
        INP[Input]
        CARD[Card]
        LD[Loading]
        ES[EmptyState]
        ER[ErrorState]
    end

    BIF --> INP
    BIF --> BTN
    BIL --> ES
    SB --> BTN
    ER --> BTN

    HL -.-> API[(boardApi.js)]
    HD -.-> API
    Create -.-> API
    Edit -.-> API
    Detail -.-> API
    API -.-> SUPA[(Supabase<br/>PostgreSQL)]
```

## 4. 화면(라우트) 구성

| 주소 | 화면 | 설명 |
|---|---|---|
| `/` | HomePage | 정리마당 홈으로 최근 계시글 5개 표시 |
| `/boards` | BoardListPage | 목록, 상태 필터, 검색 |
| `/boards/new` | BoardCreatePage | 신규등록 폼 |
| `/boards/:id` | BoardDetailPage | 상세 조회, 삭제 |
| `/boards/:id/edit` | BoardEditPage | 수정 폼 |
| `/about` | AboutPage | 정리마당 소개 |
| `*` | NotFoundPage | 잘못된 페이지 |

```mermaid
graph LR
    NAV[Navbar] -->|홈| H["/"]
    NAV -->|게시판| L["/boards"]
    NAV -->|글쓰기| C["/boards/new"]
    NAV -->|소개| A["/about"]

    H -->|전체 보기| L
    H -->|제목 클릭| D["/boards/:id"]
    L -->|제목 클릭| D
    L -->|글쓰기 버튼| C
    C -->|등록 완료| D
    D -->|수정 버튼| E["/boards/:id/edit"]
    E -->|수정 완료| D
    D -->|삭제 완료| L
    X[잘못된 주소] --> NF["NotFound *"]
    NF -->|홈으로| H
    NF -->|게시판으로| L
```

### 정리마당 배포페이지 결과 화면

- 배포URL : `https://react-board-liart.vercel.app/boards`

1. Read : 정리마당(처음페이지-최근조회5개) 

![정리마당 최근조회](src/screenshots/정리마당처음화면.jpg)

2. Create : 정리마당(등록화면)

![정리마당 등록화면](src/screenshots/정리마당등록화면.jpg)

3. Update : 정리마당(수정화면)

![정리마당 수정화면](src/screenshots/정리마당수정화면.jpg)

4. Read : 정리마당(조회화면)

![정리마당 조회화면](src/screenshots/정리마당조회화면.jpg)

5. Read : 정리마당(상세화면)

![정리마당 상세화면](src/screenshots/정리마당상세화면.jpg)

6. Delete : 정리마당(삭제팝업)

![정리마당 상세화면](src/screenshots/정리마당삭제화면.jpg)

7. ID이상시 화면표시

![정리마당 ID이상시 화면표시](src/screenshots/정리마당ID이상표시.jpg)


## 5. 컴포넌트 와 훅

### 컴포넌트를 나눈 기준

1. **재사용**: 반복되는 컴포넌트는 재사용(Button.jsx, Input.jsx, Card.jsx, Loading,jsx, EmptyState,jsx, ErroState.jsx)
2. **한 가지 역할**: 화면 표시만 담당(BoardItemForm.jsx, BoardItemList.jsx, Pagination.jsx, SearchBar.jsx)
3. **모양과 데이터의 분리**: UI 컴포넌트는 props로 받은 값을 그리기만 하고, 데이터 조회는 페이지와 훅이 맡습니다.

### 커스텀 훅 (`src/hooks`)

| 훅 | 역할 |
|---|---|
| `useBoardList()` | 목록 조회 및 예외 처리 |
| `useBoardDetail()` | 상세 1건 조회 (id가 바뀌면 다시 조회), 없는 번호·잘못된 id 처리 |
| `useBoardForm()` | 입력값 체크 , 오류 처리 |

### 가. 목록조회 흐름 

```mermaid
sequenceDiagram
    actor U as 사용자
    participant SB as SearchBar
    participant P as BoardListPage
    participant H as useBoardList
    participant A as boardApi
    participant DB as Supabase

    U->>SB: 검색어 입력 후 [검색]
    SB->>P: onSearch({keyword, searchType})
    P->>P: setSearchParams → URL 변경
    P->>H: 새 keyword/page 전달
    H->>H: loading = true
    H->>A: getBoardList()
    A->>DB: select ... ilike ... range
    DB-->>A: 결과 + count
    A-->>H: { list, totalCount, totalPages }
    H->>H: data 저장, loading = false
    H-->>P: 상태 반환
    P-->>U: BoardItemList + Pagination 표시
```
### 나. 등록/수정 흐름 

```mermaid
sequenceDiagram
    actor U as 사용자
    participant F as BoardItemForm
    participant H as useBoardForm
    participant P as Create/Edit Page
    participant A as boardApi

    U->>F: 입력 (Input onChange)
    F->>H: handleChange → form 상태 갱신
    U->>F: [등록] 클릭
    F->>H: handleSubmit
    H->>H: validateBoard(form)
    alt 검증 실패
        H-->>F: errors 표시
    else 검증 성공
        H->>H: submitting = true
        H->>P: onSubmit(form)
        P->>A: createBoard / updateBoard
        alt 성공
            P-->>U: alert 후 상세 페이지로 navigate
        else 실패 (throw)
            H->>H: submitError 저장
            H-->>F: error-box 표시
        end
        H->>H: submitting = false
    end
```

### 정리마당 게시판 등록

- 정리마당 게시판 등록 흐름 : BoardCreatePage ＞  BoardItemForm ＞ useBoardForm ＞ onSubmit, validateBoard(입력값 체크) ＞ boardApi(createBoard)

게시판 등록화면에서 제목, 작성자, 내용을 입력가능하며 해당 화면에서 등록버튼 클릭시 validateBoard 을 호출하여 제목, 작성자, 내용에 대해 입력값 체크하고 문제가 없으면 BoardCreatePage 에 있는 createBoard 에서 supabase 에 있는 postgres 데이터베이스에 연결하여 데이터를 등록합니다.

### Props 흐름(부모->자식 , 이벤트는 자식 -> 부모 )

![Props 흐름](src/screenshots/propsflow.jpg)

React는 데이터는 위에서 아래로(props), 이벤트는 아래에서 위로(콜백 함수) 전달합니다. 자식은 상태를 직접 바꾸지 않고 부모가 넘겨준 함수를 호출합니다.

## Supabase 사용 이유

Supabase는 PostgreSQL 기반 오픈소스 관계형 백엔드이고, Firebase는 Google 생태계 중심의 관리형 NoSQL(Firestore 등) BaaS입니다. 복잡한 관계형 쿼리·오픈소스 자유도가 중요하면 Supabase 임으로 이번 서브젝트 목적에 부합하여 선택하였습니다.

| 항목 | Supabase | Firebase |
|---|---|---|
| 데이터베이스 | PostgreSQL (관계형, JOIN·SQL 강점) |Firestore / Realtime DB (NoSQL, 스키마 유연)|
| 오픈소스 / 종속성 | 오픈소스, 자체 호스팅/이전 가능 |Google Cloud 종속(벤더 락인) 높음|
| 인증·보안 | GoTrue(JWT), DB 레벨 RLS로 세밀한 제어 |Firebase Auth, 규칙 기반 접근 제어|
| 실시간·오프라인 | Postgres 변경 구독 기반 실시간 |검증된 실시간 동기화 + 내장 오프라인 지원 강점|
| 함수 런타임 | Edge Functions (Deno) |Cloud Functions (Node.js, Python, Go 등)|
| 호스팅·부가기능 | 호스팅 별도 연동 권장, AI는 pg_vector 등|Hosting, Analytics, Crashlytics 등 올인원 강점|

## 7. 이번 과제 수행시 오류조치내역

| 구분 | 오류내용 | 조치내역 |
|---|---|---|
| Node.js 설치 후 확인 오류 | npm -v 실행시 오류 | 파워셀 에서 나오지 않고 cmd 에서 나와서 ```Set-ExecutionPolicy RemoteSigned -Scope CurrentUser``` 실행하여 조치  |
| Supabase 자료구축 후 테스트시 오류 | 데이터가 조회되지 않고 입력시 permission denied 오류발생 | 권한부여 SQL 실행하여 조치 |
