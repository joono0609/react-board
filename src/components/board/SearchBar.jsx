import { useState } from 'react';
import Button from '../common/Button';

const DEFAULT_OPTIONS = [
  { value: 'title', label: '제목' },
  { value: 'content', label: '내용' },
  { value: 'writer', label: '작성자' },
];

/**
 * 검색창
 * @param {{ defaultKeyword?: string, defaultType?: string,
 *           options?: {value, label}[], onSearch: ({keyword, searchType}) => void }} props
 */
function SearchBar({ defaultKeyword = '', defaultType = 'title', options = DEFAULT_OPTIONS, onSearch }) {
  // 입력 중인 값은 지역 상태로 관리하고, 검색 버튼을 눌렀을 때만 부모에게 전달
  const [keyword, setKeyword] = useState(defaultKeyword);
  const [searchType, setSearchType] = useState(defaultType);

  const handleSubmit = (e) => {
    e.preventDefault();
    onSearch({ keyword: keyword.trim(), searchType });
  };

  return (
    <form className="search-bar" onSubmit={handleSubmit}>
      <select value={searchType} onChange={(e) => setSearchType(e.target.value)}>
        {options.map((o) => <option key={o.value} value={o.value}>{o.label}</option>)}
      </select>
      <input
        type="text"
        placeholder="검색어를 입력하세요"
        value={keyword}
        onChange={(e) => setKeyword(e.target.value)}
      />
      <Button type="submit">검색</Button>
    </form>
  );
}

export default SearchBar;