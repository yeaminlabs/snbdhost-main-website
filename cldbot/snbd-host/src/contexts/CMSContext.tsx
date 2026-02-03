import { createContext, useContext, useEffect, useState } from 'react';
import { databases } from '../lib/appwrite';
import { ID, Query } from 'appwrite';
import { useAuth } from './AuthContext';

// Configuration
export const DATABASE_ID = 'site_data';
export const COLLECTION_ID = 'content';

interface CMSContextType {
    isEditMode: boolean;
    toggleEditMode: () => void;
    content: Record<string, string>;
    updateContent: (key: string, value: string) => Promise<void>;
    deleteContent: (key: string) => Promise<void>;
    loading: boolean;
}

const CMSContext = createContext<CMSContextType | undefined>(undefined);

export function CMSProvider({ children }: { children: React.ReactNode }) {
    const { user } = useAuth();
    const [isEditMode, setIsEditMode] = useState(false);
    const [content, setContent] = useState<Record<string, string>>({});
    const [loading, setLoading] = useState(true);

    // Turn off edit mode if user logs out
    useEffect(() => {
        if (!user) {
            setIsEditMode(false);
        }
    }, [user]);

    // Fetch initial content
    useEffect(() => {
        fetchContent();
    }, []);

    const fetchContent = async () => {
        try {
            // Check if DB/Collection exists first - fail gracefully if not
            // In a real scenario, we'd query key/value pairs
            const response = await databases.listDocuments(
                DATABASE_ID,
                COLLECTION_ID,
                [Query.limit(1000)] // Fetch up to 1000 items
            );

            // Transform array to object map
            const contentMap: Record<string, string> = {};
            response.documents.forEach((doc: any) => {
                contentMap[doc.key] = doc.value;
            });
            setContent(contentMap);
        } catch (error) {
            console.warn("CMS: Could not fetch content. Ensure DB/Collection exists.", error);
        } finally {
            setLoading(false);
        }
    };

    const toggleEditMode = () => {
        if (user) {
            setIsEditMode(!isEditMode);
        }
    };

    const updateContent = async (key: string, value: string) => {
        // Optimistic update
        setContent(prev => ({ ...prev, [key]: value }));

        try {
            // Check if document exists with this key
            const list = await databases.listDocuments(
                DATABASE_ID,
                COLLECTION_ID,
                [Query.equal('key', key)]
            );

            if (list.total > 0) {
                // Update existing
                await databases.updateDocument(
                    DATABASE_ID,
                    COLLECTION_ID,
                    list.documents[0].$id,
                    { value }
                );
            } else {
                // Create new
                await databases.createDocument(
                    DATABASE_ID,
                    COLLECTION_ID,
                    ID.unique(),
                    { key, value }
                );
            }
        } catch (error) {
            console.error("CMS: Failed to save content", error);
            // Revert on error (optional, simple log for now)
        }
    };

    const deleteContent = async (key: string) => {
        // Optimistic update: Remove from local state (will fall back to default)
        const newContent = { ...content };
        delete newContent[key];
        setContent(newContent);

        try {
            const list = await databases.listDocuments(
                DATABASE_ID,
                COLLECTION_ID,
                [Query.equal('key', key)]
            );

            if (list.total > 0) {
                await databases.deleteDocument(
                    DATABASE_ID,
                    COLLECTION_ID,
                    list.documents[0].$id
                );
            }
        } catch (error) {
            console.error("CMS: Failed to delete content", error);
        }
    };

    return (
        <CMSContext.Provider value={{ isEditMode, toggleEditMode, content, updateContent, deleteContent, loading }}>
            {children}
        </CMSContext.Provider>
    );
}

export function useCMS() {
    const context = useContext(CMSContext);
    if (context === undefined) {
        throw new Error('useCMS must be used within a CMSProvider');
    }
    return context;
}
