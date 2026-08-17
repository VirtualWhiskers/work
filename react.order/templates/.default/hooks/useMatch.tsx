import React, { useEffect, useState } from 'react';

const useMatch = (query: string): boolean => {
    const [match, setMatch] = useState(false);
    useEffect(() => {
        const data = window.matchMedia(query);
        if (data.matches !== match) setMatch(data.matches);
        const listener = () => setMatch(data.matches);
        data.addEventListener('change', listener);
        return () => data.removeEventListener('change', listener);
    }, [query, match]);
    return match;
};

export default useMatch;
