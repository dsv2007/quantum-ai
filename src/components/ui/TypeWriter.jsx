import React, { useState, useEffect } from 'react';

const TypeWriter = ({
  texts = [],
  speed = 80,
  deleteSpeed = 40,
  pauseTime = 2000,
  className = ''
}) => {
  const [displayText, setDisplayText] = useState('');
  const [textIndex, setTextIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    if (texts.length === 0) return;

    let timer;
    const currentFullText = texts[textIndex];

    if (isDeleting) {
      // Deleting character
      timer = setTimeout(() => {
        setDisplayText(prev => prev.slice(0, -1));
      }, deleteSpeed);
    } else {
      // Adding character
      timer = setTimeout(() => {
        setDisplayText(currentFullText.slice(0, displayText.length + 1));
      }, speed);
    }

    // Handle full string typed out
    if (!isDeleting && displayText === currentFullText) {
      timer = setTimeout(() => {
        setIsDeleting(true);
      }, pauseTime);
    }

    // Handle full string deleted
    if (isDeleting && displayText === '') {
      setIsDeleting(false);
      setTextIndex(prev => (prev + 1) % texts.length);
    }

    return () => clearTimeout(timer);
  }, [displayText, isDeleting, textIndex, texts, speed, deleteSpeed, pauseTime]);

  return (
    <span className={className}>
      {displayText}
      <span className="typing-cursor" style={{
        marginLeft: '2px',
        borderRight: '2px solid var(--accent-blue)',
        animation: 'typing-cursor 0.8s step-end infinite'
      }}>&nbsp;</span>
    </span>
  );
};

export default TypeWriter;
