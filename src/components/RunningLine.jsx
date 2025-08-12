import React from 'react';
import './RunningLine.css';

/**
 * RunningLine component
 * @param {Array} textArray - Array of strings to scroll
 * @param {number} speed - Speed in seconds for one full scroll
 */
export default function RunningLine({ textArray, speed }) {
  return (
    <div
      className="running-line-container"
      style={{ '--speed': `${speed}s` }}
    >
      <div className="running-line">
        {textArray.map((text, index) => (
          <span key={index} className="running-text">
            {text}
          </span>
        ))}
      </div>
    </div>
  );
}
