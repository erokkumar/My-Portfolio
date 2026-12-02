import React from 'react';
import {useEffect, useState} from 'react';

import './ScrollToTop.css';

const ScrollToTop = () => {
    const [backToTopButton, setBackTopButton] = useState(false);

    useEffect(() => {
        const onScroll = () => setBackTopButton(window.scrollY > 100);
        window.addEventListener("scroll", onScroll);
        // Remove the listener when the component unmounts.
        return () => window.removeEventListener("scroll", onScroll);
    }, [])

    const scrollUp = () => {
        window.scrollTo({
            top: 0,
            behavior: "smooth"
        })
    }

    return <div className='App'>
            {backToTopButton && (
                <button className='cm-up' onClick={scrollUp}>
                    <span className="cm-icon">
                        <i className="fas fa-chevron-up"></i>
                    </span>
                </button>
            )}
    </div>
};

export default React.memo(ScrollToTop);
