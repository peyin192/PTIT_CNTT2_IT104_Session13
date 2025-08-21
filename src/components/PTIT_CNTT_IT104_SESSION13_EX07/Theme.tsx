import React, { Component } from 'react';

interface State {
  theme: 'light' | 'dark';
  language: 'english' | 'Tiếng Việt';
}

class Theme extends Component<{}, State> {
  constructor(props: {}) {
    super(props);
    this.state = {
      theme: 'light',      
      language: 'english',  
    };
  }

  render() {
    let { theme, language } = this.state;
    let containerStyle: React.CSSProperties = {
      backgroundColor: theme === 'dark' ? '#000' : '#fff',
      color: theme === 'dark' ? '#fff' : '#000',
      padding: '20px',
      margin: '20px',
      border: '1px solid #ccc',
    };
    let isVietnamese = language === 'Tiếng Việt';

    return (
      <div style={containerStyle}>
        <h2>{isVietnamese ? 'Nền' : 'Theme'}:{theme === 'dark' ? (isVietnamese ? 'Tối' : 'Dark') : (isVietnamese ? 'Sáng' : 'Light')}</h2>
        <h2>{isVietnamese ? 'Ngôn ngữ' : 'Language'}: {isVietnamese ? 'Tiếng Việt' : 'English'}</h2>
      </div>
    );
  }
}

export default Theme;
