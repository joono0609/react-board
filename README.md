# Joono's 정리마당

이 번 코디세이 과정에서 배운것들을 정리하는 장소로 게시판 형식으로 보여주는 웹페이지를 만들었습니다.  
React 를 이용하여 데이터베이스에 배운내용을 등록·조회·상세조회·수정·삭제(Create, Read, Update, Delete) 할 수 있게 적용하였고 외부에 공개하기 위해 백앤드는 Supabase 는 프론트앤드는 vercel 를 이용하였습니다.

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
| 백엔드(데이터 저장, 인증) | Supabase , `@supabase/supabase-js` 2 |
| 스타일 | 순수 CSS |
| 코드 검사 | Eslint |
| 배포 | Vercel |

### 실행 순서 (로컬 환경 기준)

Local 에서 테스트 할려면 Node.js 가 설치되어야 하지만 설치가 제대로 안되면 안될 수 있으므로 정상적으로 설치 했다고 가정하고 기술하였습니다.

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
| `npm run lint` | 코드 검사를 합니다 |

### 환경변수 설정

프로젝트 맨 바깥에 `.env` 파일을 만들고 Supabase의 **Project URL**과 **Publishable key**를 입력하고 Vercel 에서도 아래의 환경변수에 값을 넣어야 합니다.

```
VITE_SUPABASE_URL=your-project-url
VITE_SUPABASE_PUBLISHABLE_KEY=your-publishable-key
```

| 변수 | 설명 |
|---|---|
| `VITE_SUPABASE_URL` | Supabase 프로젝트 주소 |
| `VITE_SUPABASE_PUBLISHABLE_KEY` | 브라우저에서 사용하는 공개용 키 |

- `.env`는 `.gitignore`에 포함되어 있어 GitHub에 올라가지 않습니다.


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

## 4. 화면(라우트) 구성

| 주소 | 화면 | 설명 |
|---|---|---|
| `/` | HomePage | 정리마당 홈 |
| `/boards` | BoardListPage | 목록, 상태 필터, 검색 |
| `/boards/new` | BoardCreatePage | 등록 폼 |
| `/boards/:id` | BoardDetailPage | 상세 조회, 삭제 |
| `/boards/:id/edit` | BoardEditPage | 수정 폼 |
| `/about` | AboutPage | 정리마당 소개 |
| `*` | NotFoundPage | 잘못된 페이지ㅉ |







## 4. 이번 과제 수행시 오류조치내역

| 구분 | 오류내용 | 조치내역 |
|---|---|---|
| Node.js 설치 후 확인 오류 | npm -v 실행시 오류 | 파워셀 에서 나오지 않고 cmd 에서 나와서 ```Set-ExecutionPolicy RemoteSigned -Scope CurrentUser``` 실행하여 조치  |
| Supabase 자료구축 후 테스트시 오류 | 데이터가 조회되지 않고 입력시 permission denied 오류발생 | 권한부여 SQL 실행하여 조치 |

