'use client';
import { useEffect, useState, CSSProperties } from 'react';

interface Props {
  words: string[];
  className?: string;
  style?: CSSProperties;
}

export default function TypewriterText({ words, className = '', style }: Props) {
  const [displayed,  setDisplayed]  = useState('');
  const [wordIndex,  setWordIndex]  = useState(0);
  const [charIndex,  setCharIndex]  = useState(0);
  const [deleting,   setDeleting]   = useState(false);

  useEffect(() => {
    const current = words[wordIndex];
    let timeout: ReturnType<typeof setTimeout>;

    if (!deleting && charIndex <= current.length) {
      timeout = setTimeout(() => {
        setDisplayed(current.slice(0, charIndex));
        setCharIndex((c) => c + 1);
      }, 80);
    } else if (!deleting && charIndex > current.length) {
      timeout = setTimeout(() => setDeleting(true), 2200);
    } else if (deleting && charIndex >= 0) {
      timeout = setTimeout(() => {
        setDisplayed(current.slice(0, charIndex));
        setCharIndex((c) => c - 1);
      }, 38);
    } else {
      // Wrap in setTimeout to avoid a synchronous state update inside useEffect,
      // which triggers the react-hooks/set-state-in-effect lint rule.
      timeout = setTimeout(() => {
        setDeleting(false);
        setWordIndex((w) => (w + 1) % words.length);
      }, 0);
    }

    return () => clearTimeout(timeout);
  }, [charIndex, deleting, wordIndex, words]);

  return (
    <span className={className} style={style}>
      {displayed}
      <span
        className="animate-pulse"
        style={{ color: 'var(--emerald)', opacity: 0.9, marginLeft: '1px' }}
      >|</span>
    </span>
  );
}
