import { useEffect, useState } from 'react';
import { useCMS } from '../../contexts/CMSContext';

interface EditableTextProps {
    id: string;
    defaultText: string;
    className?: string;
    multiline?: boolean;
    as?: 'h1' | 'h2' | 'h3' | 'h4' | 'h5' | 'h6' | 'p' | 'span' | 'div';
}

export default function EditableText({
    id,
    defaultText,
    className = '',
    multiline = false,
    as: Component = 'span'
}: EditableTextProps) {
    const { content } = useCMS();
    const [text, setText] = useState(defaultText);

    // Sync with global content
    // Use the content from context if available, otherwise fall back to default
    const currentText = content[id] || defaultText;

    useEffect(() => {
        setText(currentText);
    }, [currentText]);

    return (
        <Component className={className}>
            {multiline ? (
                // Handle newlines for multiline text
                text.split('\n').map((line, i) => (
                    <span key={i}>
                        {line}
                        {i < text.split('\n').length - 1 && <br />}
                    </span>
                ))
            ) : (
                text
            )}
        </Component>
    );
}
