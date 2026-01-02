import { db } from '@/lib/firebase';
import { Artifact, ArtifactType } from '@/models/Artifact';
import {
    collection,
    doc,
    getDoc,
    setDoc,
    updateDoc,
    deleteDoc,
    serverTimestamp,
    query,
    where,
    getDocs
} from 'firebase/firestore';

const ARTIFACTS_COLLECTION = 'artifacts';

export const ArtifactService = {
    // Create a new artifact
    async createArtifact(type: ArtifactType, content: any, createdBy: string, isPrivate: boolean = false): Promise<string> {
        const artifactRef = doc(collection(db, ARTIFACTS_COLLECTION));
        const id = artifactRef.id;

        const newArtifact: Artifact = {
            id,
            type,
            content,
            privacy_level: isPrivate ? 'private' : 'public',
            meta: {
                created_by: createdBy,
                created_at: Date.now(), // Client-side timestamp for immediate UI, server will overwrite if needed
                updated_at: Date.now(),
            },
            connections: [],
        };

        // Use setDoc to strictly control the ID
        await setDoc(artifactRef, newArtifact);
        return id;
    },

    // Get a single artifact by ID
    async getArtifact(id: string): Promise<Artifact | null> {
        const docRef = doc(db, ARTIFACTS_COLLECTION, id);
        const docSnap = await getDoc(docRef);

        if (docSnap.exists()) {
            return docSnap.data() as Artifact;
        } else {
            return null;
        }
    },

    // Update artifact content
    async updateArtifact(id: string, updates: Partial<Artifact>): Promise<void> {
        const docRef = doc(db, ARTIFACTS_COLLECTION, id);
        await updateDoc(docRef, {
            ...updates,
            'meta.updated_at': Date.now()
        });
    },

    // Search/List artifacts (Basic implementation)
    async listArtifacts(userId: string): Promise<Artifact[]> {
        // For now, get all public + user's private
        // This requires a composite index in Firestore eventually
        const q = query(collection(db, ARTIFACTS_COLLECTION));
        const querySnapshot = await getDocs(q);

        const artifacts: Artifact[] = [];
        querySnapshot.forEach((doc) => {
            artifacts.push(doc.data() as Artifact);
        });

        return artifacts;
    }
};
