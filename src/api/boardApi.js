import { supabase } from '../lib/supabaseClient';

const TABLE = 'boards';
const SEARCH_TYPES = ['title', 'content', 'writer']; // 허용된 검색 컬럼만 사용

// ilike 패턴에서 특수문자(%, _, \)가 와일드카드로 동작하지 않도록 처리
const escapeLike = (text) => text.replace(/[\\%_]/g, (c) => `\\${c}`);


// 전체 데이터 읽기
// const loadBoards = () => {
//   const data = localStorage.getItem(STORAGE_KEY);
//   return data ? JSON.parse(data) : [];
// };

// 전체 데이터 저장
// const saveBoards = (boards) => {
//   localStorage.setItem(STORAGE_KEY, JSON.stringify(boards));
// };

// 목록 조회 (검색 + 페이징)
//export const getBoardList = ({ keyword = '', searchType = 'title', page = 1, size = 10 }) => {
//  let boards = loadBoards().sort((a, b) => b.id - a.id); // 최신순

//  if (keyword.trim()) {
//    const lower = keyword.toLowerCase();
//    boards = boards.filter((b) => b[searchType]?.toLowerCase().includes(lower));
//  }

//  const totalCount = boards.length;
//  const totalPages = Math.max(1, Math.ceil(totalCount / size));
//  const start = (page - 1) * size;

//  return {
//   list: boards.slice(start, start + size),
//    totalCount,
//    totalPages,
//  };
//};


/**
 * 목록 조회 (검색 + 페이징)
 * @returns {Promise<{list, totalCount, totalPages}>}
 */
export async function getBoardList({ keyword = '', searchType = 'title', page = 1, size = 10 }) {
  const from = (page - 1) * size;
  const to = from + size - 1;

  let query = supabase
    .from(TABLE)
    .select('id, title, writer, views, created_at', { count: 'exact' }) // 목록에서는 content 제외
    .order('id', { ascending: false })
    .range(from, to);

  const trimmed = keyword.trim();
  if (trimmed && SEARCH_TYPES.includes(searchType)) {
    query = query.ilike(searchType, `%${escapeLike(trimmed)}%`); // 대소문자 무시 부분 검색
  }

  const { data, error, count } = await query;

  // 존재하지 않는 페이지를 요청하면 PostgREST가 416(PGRST103) 에러를 줌 → 빈 목록 처리
  if (error && error.code !== 'PGRST103') throw error;

  const totalCount = count ?? 0;
  return {
    list: data ?? [],
    totalCount,
    totalPages: Math.max(1, Math.ceil(totalCount / size)),
  };
}



// 상세 조회 (조회수 증가 여부 선택)
// export const getBoard = (id, increaseView = false) => {
//   const boards = loadBoards();
//   const board = boards.find((b) => b.id === Number(id));
//   if (!board) return null;

//   if (increaseView) {
//     board.views += 1;
//     saveBoards(boards);
//   }
//   return board;
// };

/** 상세 조회 (없으면 null) */
export async function getBoard(id) {
  const { data, error } = await supabase
    .from(TABLE)
    .select('*')
    .eq('id', Number(id))
    .maybeSingle();

  if (error) throw error;
  return data;
}

/** 조회수 증가 (DB 함수 호출) */
export async function increaseViews(id) {
  const { data, error } = await supabase.rpc('increment_views', { board_id: Number(id) });
  if (error) throw error;
  return data; // 증가된 조회수
}

// 등록
// export const createBoard = ({ title, writer, content }) => {
//   const boards = loadBoards();
//   const newId = boards.length ? Math.max(...boards.map((b) => b.id)) + 1 : 1;
//   const now = new Date().toISOString();

//   const newBoard = {
//     id: newId,
//     title,
//     writer,
//     content,
//     views: 0,
//     createdAt: now,
//     updatedAt: now,
//   };

//   saveBoards([...boards, newBoard]);
//   return newBoard;
// };


/** 등록 */
export async function createBoard({ title, writer, content }) {
  const { data, error } = await supabase
    .from(TABLE)
    .insert({ title: title.trim(), writer: writer.trim(), content })
    .select()
    .single();

  if (error) throw error;
  return data;
}



// 수정
// export const updateBoard = (id, { title, writer, content }) => {
//   const boards = loadBoards();
//   const index = boards.findIndex((b) => b.id === Number(id));
//   if (index === -1) return null;

//   boards[index] = {
//     ...boards[index],
//     title,
//     writer,
//     content,
//     updatedAt: new Date().toISOString(),
//   };
//   saveBoards(boards);
//   return boards[index];
// };

/** 수정 (작성자는 변경하지 않음) */
export async function updateBoard(id, { title, content }) {
  const { data, error } = await supabase
    .from(TABLE)
    .update({ title: title.trim(), content })
    .eq('id', Number(id))
    .select()
    .single();

  if (error) throw error;
  return data;
}


// 삭제
// export const deleteBoard = (id) => {
//   const boards = loadBoards().filter((b) => b.id !== Number(id));
//   saveBoards(boards);
// };

/** 삭제 */
export async function deleteBoard(id) {
  const { error } = await supabase.from(TABLE).delete().eq('id', Number(id));
  if (error) throw error;
}

// 날짜 포맷 유틸
// export const formatDate = (iso) => {
//   const d = new Date(iso);
//   const pad = (n) => String(n).padStart(2, '0');
//   return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())} ${pad(d.getHours())}:${pad(d.getMinutes())}`;
// };


/** 날짜 포맷 (timestamptz → 'YYYY-MM-DD HH:mm', 브라우저 로컬 시간 기준) */
export const formatDate = (iso) => {
  if (!iso) return '';
  const d = new Date(iso);
  const pad = (n) => String(n).padStart(2, '0');
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())} ${pad(d.getHours())}:${pad(d.getMinutes())}`;
};