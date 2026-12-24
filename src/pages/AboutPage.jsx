import Card from '../components/common/Card';

const STACK = [
  { name: 'React', desc: '화면 구성 (컴포넌트, 훅)' },
  { name: 'React Router', desc: '페이지 라우팅' },
  { name: 'Supabase', desc: 'PostgreSQL 데이터베이스와 API' },
  { name: 'Vite', desc: '개발 서버와 빌드 도구' },
];

function AboutPage() {
  return (
    <div>
      <h2>소개</h2>
      <Card title="프로젝트 개요">
        <p>코디세이에서 배운 것 을 정리하는 게시판 입니다</p>
      </Card>
      <Card title="사용 기술">
        <ul className="stack-list">
          {STACK.map((s) => <li key={s.name}><strong>{s.name}</strong> – {s.desc}</li>)}
        </ul>
      </Card>
    </div>
  );
}

export default AboutPage;