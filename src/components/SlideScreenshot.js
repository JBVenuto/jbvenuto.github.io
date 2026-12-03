import React from 'react';

const SlideScreenshot = (props) => (
    <div className="screenshot-container">
        <img className="slide-screenshot shadow" src={props.src} alt={props.alt}></img>
    </div>
);

export default SlideScreenshot;