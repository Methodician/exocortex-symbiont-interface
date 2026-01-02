"use client";

import React from 'react';
import { useUIStore } from '@/store';
import { Artifact, ArtifactType } from '@/models/Artifact';
import { FileText, Hash, CheckSquare, Book, User, Box } from 'lucide-react';

const IconMap: Record<string, React.ReactNode> = {
    note: <FileText size={16} />,
    thread: <Hash size={16} />,
    task: <CheckSquare size={16} />,
    journal: <Book size={16} />,
    persona: <User size={16} />,
    applet: <Box size={16} />,
};

export const GroundPane = () => {
    const { setActiveArtifact, artifacts, refreshArtifacts, isLoading } = useUIStore();

    // Load initial data
    React.useEffect(() => {
        refreshArtifacts();
    }, [refreshArtifacts]);

    // If no artifacts and not loading, show empty state or fallback
    const displayArtifacts = artifacts.length > 0 ? artifacts : [];

    return (
        <div className="h-full flex flex-col p-4">
            <div className="mb-6 px-2">
                <h2 className="text-xs font-bold text-zinc-500 uppercase tracking-widest mb-1">Active Context</h2>
                <div className="text-xl font-light text-white">The Ground</div>
            </div>

            <div className="space-y-1">
                {isLoading && <div className="text-sm text-zinc-500 p-4">Syncing with the Ground...</div>}

                {displayArtifacts.map(artifact => (
                    <button
                        key={artifact.id}
                        onClick={() => setActiveArtifact(artifact)}
                        className="w-full text-left p-3 rounded-xl hover:bg-white/5 transition-colors group flex items-start gap-3 border border-transparent hover:border-white/5"
                    >
                        <div className="mt-0.5 text-indigo-400 group-hover:text-indigo-300">
                            {IconMap[artifact.type] || <FileText size={16} />}
                        </div>
                        <div className="flex-1 overflow-hidden">
                            <div className="text-sm font-medium text-gray-200 truncate">{artifact.id}</div>
                            <div className="text-xs text-zinc-500 truncate mt-0.5 opacity-60 group-hover:opacity-100 transition-opacity">
                                {typeof artifact.content === 'string' ? artifact.content : 'Complex Object'}
                            </div>
                        </div>
                    </button>
                ))}
            </div>
        </div>
    );
};
