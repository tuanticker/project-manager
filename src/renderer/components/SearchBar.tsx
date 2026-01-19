import React from 'react';
import { Star } from 'lucide-react';

interface SearchBarProps {
  onSearch: (query: string) => void;
  showFavorites: boolean;
  onToggleFavorites: () => void;
}

export const SearchBar: React.FC<SearchBarProps> = ({ onSearch, showFavorites, onToggleFavorites }) => {
  const [query, setQuery] = React.useState('');

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setQuery(value);
    onSearch(value);
  };

  return (
    <div style={{ display: 'flex', gap: '10px', alignItems: 'center' }}>
      <input
        type="text"
        className="search-bar"
        placeholder="Tìm kiếm dự án theo tên, mô tả, tags, hoặc ngôn ngữ..."
        value={query}
        onChange={handleChange}
        style={{ flex: 1 }}
      />
      <button
        onClick={onToggleFavorites}
        style={{
          padding: '8px 16px',
          background: showFavorites ? '#f39c12' : '#ecf0f1',
          color: showFavorites ? 'white' : '#7f8c8d',
          border: 'none',
          borderRadius: '6px',
          cursor: 'pointer',
          display: 'flex',
          alignItems: 'center',
          gap: '6px',
          fontWeight: '500'
        }}
        title={showFavorites ? 'Hiện tất cả' : 'Chỉ yêu thích'}
      >
        <Star size={16} fill={showFavorites ? 'white' : 'none'} />
        Yêu thích
      </button>
    </div>
  );
};
