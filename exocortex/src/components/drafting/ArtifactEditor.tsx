"use client";

import React, { useState, useEffect } from 'react';
import { useUIStore } from '@/store';
import { Artifact } from '@/models/Artifact';
import { Save, X, Edit3, MoreHorizontal } from 'lucide-react';

export const ArtifactEditor = () => {
    const { activeArtifact, updateActiveArtifact } = useUIStore();
    const [isEditing, setIsEditing] = useState(false);
    const [content, setContent] = useState('');

    useEffect(() => {
        if (activeArtifact) {
            setContent(typeof activeArtifact.content === 'string' ? activeArtifact.content : JSON.stringify(activeArtifact.content));
            setIsEditing(false);
        }
    }, [activeArtifact]);

    if (!activeArtifact) {
        return (
            <div className="flex flex-col items-center justify-center h-full text-zinc-500">
                <div className="mb-4 p-4 rounded-full bg-white/5 border border-white/5">
                    <Edit3 size={32} />
                </div>
                <p>Select an object from the Ground to begin co-creation.</p>
            </div>
        );
    }

    const handleSave = async () => {
        await updateActiveArtifact(content);
        setIsEditing(false);
    };

    return (
        <div className="flex flex-col h-full bg-black/40 backdrop-blur-xl">
            {/* Header */}
            <div className="flex items-center justify-between p-6 border-b border-white/5">
                <div>
                    <div className="text-xs uppercase tracking-widest text-indigo-400 font-semibold mb-1">
                        {activeArtifact.type}
                    </div>
                    <h2 className="text-xl font-medium text-white">
                        {activeArtifact.id} {/* Placeholder for Title */}
                    </h2>
                </div>

                <div className="flex items-center gap-2">
                    {!isEditing ? (
                        <button
                            onClick={() => setIsEditing(true)}
                            className="p-2 hover:bg-white/10 rounded-lg transition-colors text-zinc-400 hover:text-white"
                        >
                            <Edit3 size={18} />
                        </button>
                    ) : (
                        <>
                            <button
                                onClick={() => setIsEditing(false)}
                                className="p-2 hover:bg-white/10 rounded-lg transition-colors text-zinc-400 hover:text-white"
                            >
                                <X size={18} />
                            </button>
                            <button
                                onClick={handleSave}
                                className="flex items-center gap-2 px-3 py-1.5 bg-indigo-600 hover:bg-indigo-500 text-white rounded-lg text-sm font-medium transition-colors"
                            >
                                <Save size={16} />
                                Save
                            </button>
                        </>
                    )}
                    <button className="p-2 hover:bg-white/10 rounded-lg transition-colors text-zinc-400 hover:text-white">
                        <MoreHorizontal size={18} />
                    </button>
                </div>
            </div>

            {/* Editor Surface */}
            <div className="flex-1 overflow-y-auto">
                {isEditing ? (
                    <textarea
                        value={content}
                        onChange={(e) => setContent(e.target.value)}
                        className="w-full h-full p-8 bg-transparent text-gray-200 font-mono text-sm resize-none focus:outline-none"
                        spellCheck={false}
                    />
                ) : (
                    <div className="p-8 prose prose-invert max-w-none">
                        {/* Simple pre-wrap for now, effectively markdown view without parsing */}
                        <div className="whitespace-pre-wrap text-gray-300 font-light leading-relaxed">
                            {content}
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
};
