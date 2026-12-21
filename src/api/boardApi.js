const STORAGE_KEY = 'boards';

// 전체 데이터 읽기
const loadBoards = () => {
  const data = localStorage.getItem(STORAGE_KEY);
  return data ? JSON.parse(data) : [];
};

// 전체 데이터 저장
const saveBoards = (boards) => {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(boards));
};

// 목록 조회 (검색 + 페이징)
export const getBoardList = ({ keyword = '', searchType = 'title', page = 1, size = 10 }) => {
  let boards = loadBoards().sort((a, b) => b.id - a.id); // 최신순

  if (keyword.trim()) {
    const lower = keyword.toLowerCase();
    boards = boards.filter((b) => b[searchType]?.toLowerCase().includes(lower));
  }

  const totalCount = boards.length;
  const totalPages = Math.max(1, Math.ceil(totalCount / size));
  const start = (page - 1) * size;

  return {
    list: boards.slice(start, start + size),
    totalCount,
    totalPages,
  };
};

// 상세 조회 (조회수 증가 여부 선택)
export const getBoard = (id, increaseView = false) => {
  const boards = loadBoards();
  const board = boards.find((b) => b.id === Number(id));
  if (!board) return null;

  if (increaseView) {
    board.views += 1;
    saveBoards(boards);
  }
  return board;
};

// 등록
export const createBoard = ({ title, writer, content }) => {
  const boards = loadBoards();
  const newId = boards.length ? Math.max(...boards.map((b) => b.id)) + 1 : 1;
  const now = new Date().toISOString();

  const newBoard = {
    id: newId,
    title,
    writer,
    content,
    views: 0,
    createdAt: now,
    updatedAt: now,
  };

  saveBoards([...boards, newBoard]);
  return newBoard;
};

// 수정
export const updateBoard = (id, { title, writer, content }) => {
  const boards = loadBoards();
  const index = boards.findIndex((b) => b.id === Number(id));
  if (index === -1) return null;

  boards[index] = {
    ...boards[index],
    title,
    writer,
    content,
    updatedAt: new Date().toISOString(),
  };
  saveBoards(boards);
  return boards[index];
};

// 삭제
export const deleteBoard = (id) => {
  const boards = loadBoards().filter((b) => b.id !== Number(id));
  saveBoards(boards);
};

// 날짜 포맷 유틸
export const formatDate = (iso) => {
  const d = new Date(iso);
  const pad = (n) => String(n).padStart(2, '0');
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())} ${pad(d.getHours())}:${pad(d.getMinutes())}`;
};