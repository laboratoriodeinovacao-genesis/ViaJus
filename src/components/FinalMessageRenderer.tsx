
import React from 'react';
import Link from 'next/link';

interface FinalMessageRendererProps {
  text: string;
}

const FinalMessageRenderer: React.FC<FinalMessageRendererProps> = ({ text }) => {

  const renderContent = (content: string) => {
    // This function now only handles simple formatting like bold/italic.
    // Links are handled as buttons in renderLine.
    let processedContent = content
      .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>') // Bold
      .replace(/\*(.*?)\*/g, '<em>$1</em>'); // Italic

    // Handle raw URLs - keep this for any URLs not in markdown links
    processedContent = processedContent.replace(/\b(https?:\/\/[^\s(]+)/g, '<a href="$1" target="_blank" rel="noopener noreferrer">$1</a>');

    return <span dangerouslySetInnerHTML={{ __html: processedContent }} />;
  };

  const renderLine = (line: string, index: number) => {
    // New unified button/link handler. Looks for [Button Text](url) on its own line.
    const markdownLinkRegex = /^\s*\[(.*?)\]\((.*?)\)\s*$/;
    const linkMatch = line.match(markdownLinkRegex);

    if (linkMatch) {
      const buttonText = linkMatch[1].replace(/\*\*/g, ''); // Clean bold markers
      const url = linkMatch[2];

      const isInternal = url.startsWith('/');
      const isDownload = buttonText.toLowerCase().includes('baixar') || buttonText.toLowerCase().includes('formulário');

      const buttonStyle = isDownload 
        ? 'bg-green-600 hover:bg-green-700' // Green for downloads/forms
        : 'bg-blue-600 hover:bg-blue-700';   // Blue for actions

      return (
        <div key={index} className="mt-3">
          {isInternal ? (
            <Link
              href={url}
              className={`block mx-auto px-4 py-2 font-bold text-white rounded ${buttonStyle}`}
            >
              {buttonText}
            </Link>
          ) : (
            <a
              href={url}
              target="_blank"
              rel="noopener noreferrer"
              className={`block mx-auto px-4 py-2 font-bold text-white rounded ${buttonStyle}`}
            >
              {buttonText}
            </a>
          )}
        </div>
      );
    }
    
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

    // Keep <br /> for spacing if used in YAML
    if (line.trim() === '<br />') {
      return <br key={index} />;
    }
    
    // Default text - render only if it's not an empty line
    if (line.trim() !== '') {
       return <p key={index} style={{ marginBottom: '0.3rem' }}>{renderContent(line)}</p>;
    }

    return null; // Do not render empty lines
  };

  const lines = text.split('\n');
  return (
    <div>
      {lines.map(renderLine).filter(Boolean)}
    </div>
  );
};

export default FinalMessageRenderer;


