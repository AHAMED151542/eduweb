import { supabase } from "./supabase";

export const saveFile = async (id, file) => {
    try {
        // Safe fallback: Just use the generated ID and the original file extension
        // This avoids any bucket path encoding issues with Arabic characters completely.
        const extractExtension = file.name.split('.').pop();
        const filePath = `${id}.${extractExtension}`;

        // Upload the file to the 'files' bucket
        const { data, error } = await supabase.storage
            .from('files')
            .upload(filePath, file, {
                cacheControl: '3600',
                upsert: false // Don't overwrite if it exists
            });

        if (error) {
            console.error("Supabase Upload Error:", error);
            throw error;
        }

        // Get the public URL
        const { data: urlData } = supabase.storage
            .from('files')
            .getPublicUrl(filePath);

        return urlData.publicUrl;
    } catch (err) {
        console.error("Error saving file to Supabase:", err);
        throw err;
    }
};

export const getFile = async (id) => {
    // We don't fetch blobs locally anymore, returning null for compatibility
    return null;
};
