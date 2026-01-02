import { ThreadMessage } from '@/models/Artifact';
import React from 'react';
import { clsx } from 'clsx';

interface Props {
    message: ThreadMessage;
}

export const MessageBubble: React.FC<Props> = ({ message }) => {
    const isUser = message.role === 'user';

    return (
        <div className={clsx(
            "max-w-[80%] mb-4 p-4 rounded-2xl backdrop-blur-md border border-white/5",
            isUser
                ? "self-end bg-indigo-500/20 text-white rounded-br-none"
                : "self-start bg-zinc-900/40 text-gray-200 rounded-bl-none"
        )}>
            <div className="text-sm">{message.content}</div>
            <div className="text-xs text-white/20 mt-2 text-right">
                {new Date(message.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
            </div>
        </div>
    );
};
