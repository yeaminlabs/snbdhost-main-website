import { useEffect, useState, useRef } from 'react';
import { motion } from 'framer-motion';

interface DecryptedTextProps {
    text: string;
    speed?: number;
    maxIterations?: number;
    sequential?: boolean;
    revealDirection?: 'start' | 'end' | 'center';
    useOriginalCharsOnly?: boolean;
    characters?: string;
    className?: string;
    parentClassName?: string;
    animateOn?: 'view' | 'hover';
}

export default function DecryptedText({
    text,
    speed = 50,
    maxIterations = 10,
    sequential = false,
    revealDirection = 'start',
    useOriginalCharsOnly = false,
    characters = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ1234567890!@#$%^&*()_+',
    className = '',
    parentClassName = '',
    animateOn = 'hover',
}: DecryptedTextProps) {
    const [displayText, setDisplayText] = useState(text);
    const [isHovering, setIsHovering] = useState(false);
    const [isScrambling, setIsScrambling] = useState(false);
    const intervalRef = useRef<number | null>(null);

    const revealIndices = useRef(new Set<number>());

    useEffect(() => {
        let interval: number;
        let currentIteration = 0;

        if (isHovering || isScrambling) {
            interval = window.setInterval(() => {
                setDisplayText((prevText) =>
                    text
                        .split('')
                        .map((char, index) => {
                            if (char === ' ') return char;
                            if (revealIndices.current.has(index) || currentIteration >= maxIterations) {
                                return char;
                            }
                            return characters[Math.floor(Math.random() * characters.length)];
                        })
                        .join('')
                );
                currentIteration++;
                if (currentIteration >= maxIterations) {
                    clearInterval(interval);
                    setIsScrambling(false);
                    setDisplayText(text);
                }
            }, speed);
        } else {
            setDisplayText(text);
        }

        return () => clearInterval(interval);
    }, [isHovering, isScrambling, text, speed, maxIterations, characters]);

    return (
        <span
            className={parentClassName}
            onMouseEnter={() => {
                if (animateOn === 'hover') {
                    setIsHovering(true);
                    setIsScrambling(true);
                }
            }}
            onMouseLeave={() => {
                if (animateOn === 'hover') setIsHovering(false);
            }}
        >
            <span className={className}>{displayText}</span>
        </span>
    );
}
