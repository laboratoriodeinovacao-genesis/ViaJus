
import React from 'react';

interface FinalMessageRendererProps {
  text: string;
}

const FinalMessageRenderer: React.FC<FinalMessageRendererProps> = ({ text }) => {
  const renderContent = (content: string) => {
    // Handle bold and italic text
    let processedContent = content
      .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>') // Bold
      .replace(/\*(.*?)\*/g, '<em>$1</em>'); // Italic

    // Handle markdown links: [text](url)
    processedContent = processedContent.replace(/\[(.*?)\]\((.*?)\)/g, '<a href="$2" target="_blank" rel="noopener noreferrer">$1</a>');

    // Handle raw URLs: http(s)://...
    processedContent = processedContent.replace(/\b(https?:\/\/[^\s)]+)/g, '<a href="$1" target="_blank" rel="noopener noreferrer">$1</a>');

    return <span dangerouslySetInnerHTML={{ __html: processedContent }} />;
  };

  const renderLine = (line: string, index: number) => {
    // Titles
    if (line.startsWith('# ')) {
      return <h5 key={index} style={{ marginTop: '1rem', marginBottom: '0.5rem', color: '#0056b3' }}>{renderContent(line.substring(2))}</h5>;
    }
    // Sub-titles (topics)
    if (line.startsWith('## ')) {
      return <h6 key={index} style={{ marginTop: '0.8rem', marginBottom: '0.4rem', color: '#007bff' }}>{renderContent(line.substring(3))}</h6>;
    }

    // List items
    if (line.startsWith('* ')) {
      return <li key={index} style={{ marginLeft: '1.5rem', marginBottom: '0.2rem' }}>{renderContent(line.substring(2))}</li>;
    }
    
    // Default text
    return <p key={index} style={{ marginBottom: '0.3rem' }}>{renderContent(line)}</p>;
  };

  const lines = text.split('\n');
  return <div>{lines.map(renderLine)}</div>;
};

export default FinalMessageRenderer;
