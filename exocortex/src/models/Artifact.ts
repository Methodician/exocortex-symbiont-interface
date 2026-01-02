export type ArtifactType =
    | 'note'
    | 'thread'
    | 'task'
    | 'journal'
    | 'fact'
    | 'persona'
    | 'applet'
    | 'agent';

export type PrivacyLevel = 'public' | 'private' | 'admin';

export interface Artifact {
    id: string;
    type: ArtifactType;
    content: any; // Polymorphic content
    privacy_level: PrivacyLevel;
    meta: {
        created_by: string;
        created_at: number; // Timestamp
        updated_at: number; // Timestamp
    };
    connections: string[]; // IDs of other artifacts
    // For 'agent' or 'applet' types, internal state is stored in a sub-collection 'memory'
}

export interface ThreadMessage {
    id: string;
    role: 'user' | 'assistant' | 'system';
    content: string;
    timestamp: number;
}
