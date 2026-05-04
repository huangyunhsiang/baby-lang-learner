import { render, screen, fireEvent } from '@testing-library/react';
import Flashcard from '../components/Flashcard';

// Mock speechSynthesis
window.SpeechSynthesisUtterance = jest.fn(() => {
  return {
    text: '',
    lang: '',
    pitch: 0,
    rate: 0,
    volume: 0,
  };
});
window.speechSynthesis = {
  speak: jest.fn(),
  cancel: jest.fn(),
  getVoices: jest.fn(),
  pausing: false,
  pending: false,
  speaking: false,
} as any;

describe('Flashcard', () => {
  const label = '貓';
  const imageSrc = 'data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIxMjgiIGhlaWdodD0iMTI4Ij48Y2lyY2xlIGN4PSI2NCIgY3k9IjQ0IiByPSIyMCIgZmlsbD0iI2ZmZiIgc3Ryb2tlPSIjMDAwIiBzdHJva2Utd2lkdGg9IjIiLz48Y2lyY2xlIGN4PSI1MCIgY3k9IjM4IiByPSI2IiBmaWxsPSIjMDAwIi8+PGNpcmNsZSBjeD0iNzgiIGN5PSIzOCIgcj0iNiIgZmlsbD0iI2MwMCIvPjxwYXRoIGQ9Ik01NDUwIHE0IC04IDEyIDAiIHN0cm9rZT0iI2MwMCIgc3Ryb2tlLXdpZHRoPSIyIiBmaWxsPSJub25lIi8+PC9zdmc+';
  const audioText = '貓咪';
  const lang = 'zh-TW';

  test('renders flashcard with label and image', () => {
    render(<Flashcard label={label} imageSrc={imageSrc} audioText={audioText} lang={lang} />);
    const imgElement = screen.getByRole('img', { name: label });
    expect(imgElement).toBeInTheDocument();
    expect(imgElement).toHaveAttribute('src', imageSrc);
    const headingElement = screen.getByRole('heading', { level: 2 });
    expect(headingElement).toHaveTextContent(label);
  });

  test('calls speechSynthesis.speak when clicked', () => {
    render(<Flashcard label={label} imageSrc={imageSrc} audioText={audioText} lang={lang} />);
    const card = screen.getByRole('img', { name: label });
    fireEvent.click(card);
    expect(window.speechSynthesis.speak).toHaveBeenCalled();
    const utterance = window.speechSynthesis.speak.mock.calls[0][0];
    expect(utterance.text).toBe(audioText);
    expect(utterance.lang).toBe(lang);
    expect(utterance.pitch).toBe(1.5);
    expect(utterance.rate).toBe(0.8);
    expect(utterance.volume).toBe(1.0);
  });
});