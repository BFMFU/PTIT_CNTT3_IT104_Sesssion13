import React, { Component } from 'react';

interface State {
  theme: 'light' | 'dark';
  language: 'english' | 'vietnamese';
}

export default class App extends Component<object, State> {
  constructor(props: object) {
    super(props);
    this.state = {
      theme: 'light',
      language: 'vietnamese'
    };
  }

  toggleTheme = () => {
    this.setState((prevState) => ({
      theme: prevState.theme === 'light' ? 'dark' : 'light'
    }));
  };

  toggleLanguage = () => {
    this.setState((prevState) => ({
      language: prevState.language === 'english' ? 'vietnamese' : 'english'
    }));
  };

  render() {
    const { theme, language } = this.state;
    const isLight = theme === 'light';

    const styles = {
      backgroundColor: isLight ? '#fff' : '#000',
      color: isLight ? '#000' : '#fff',
      padding: '20px',
      margin: '20px',
      border: '1px solid #ccc'
    };

    return (
      <div>
        <h2>Chế độ giao diện</h2>
        <div style={styles}>
          <p>
            <strong>Nền:</strong> {isLight ? 'Sáng' : 'Tối'}
          </p>
          <p>
            <strong>Ngôn ngữ:</strong> {language === 'vietnamese' ? 'Tiếng Việt' : 'English'}
          </p>
        </div>
        <button onClick={this.toggleTheme}>Đổi theme</button>
        <button onClick={this.toggleLanguage} style={{ marginLeft: '10px' }}>
          Đổi ngôn ngữ
        </button>
      </div>
    );
  }
}
