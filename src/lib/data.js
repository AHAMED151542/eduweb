import { supabase } from "./supabase";

export const subjects = [
    { id: 'math', name: 'الرياضيات', icon: 'Calculator', color: 'from-blue-500 to-cyan-400', banner: 'https://images.unsplash.com/photo-1632516643720-e7f0d7e6a7a1?auto=format&fit=crop&q=80&w=1000' },
    { id: 'arabic', name: 'اللغة العربية', icon: 'BookOpen', color: 'from-emerald-500 to-teal-400', banner: 'https://images.unsplash.com/photo-1546452399-6e3e1509a2be?auto=format&fit=crop&q=80&w=1000' },
    { id: 'physics', name: 'الفيزياء', icon: 'Atom', color: 'from-purple-500 to-pink-500', banner: 'https://images.unsplash.com/photo-1636466497217-26a8cbeaf0aa?auto=format&fit=crop&q=80&w=1000' },
    { id: 'chemistry', name: 'الكيمياء', icon: 'FlaskConical', color: 'from-orange-500 to-amber-500', banner: 'https://images.unsplash.com/photo-1603126859560-6ddcdce05aa1?auto=format&fit=crop&q=80&w=1000' },
    { id: 'biology', name: 'الأحياء', icon: 'Microscope', color: 'from-green-500 to-emerald-600', banner: 'https://images.unsplash.com/photo-1530026405186-ed1f4956ce84?auto=format&fit=crop&q=80&w=1000' },
    { id: 'geology', name: 'الجيولوجيا', icon: 'Mountain', color: 'from-stone-500 to-yellow-600', banner: 'https://images.unsplash.com/photo-1682687220063-474237c7f1b0?auto=format&fit=crop&q=80&w=1000' },
    { id: 'english', name: 'اللغة الإنجليزية', icon: 'Languages', color: 'from-indigo-500 to-blue-600', banner: 'https://images.unsplash.com/photo-1546422904-90eab23c3d7e?auto=format&fit=crop&q=80&w=1000' },
];

export const getItems = async (subjectId, type) => {
    const { data, error } = await supabase
        .from('items')
        .select('*')
        .eq('subjectId', subjectId)
        .eq('type', type)
        .order('createdAt', { ascending: false });

    if (error) {
        console.error("Error fetching items:", error);
        return [];
    }
    return data || [];
};

export const saveItem = async (subjectId, type, item) => {
    const newItem = {
        title: item.title,
        description: item.description,
        url: item.url,
        fileName: item.fileName || '',
        tags: item.tags || [],
        date: item.date || new Date().toLocaleDateString('ar-SA'),
        subjectId,
        type,
        likes: 0,
        isFavorite: false,
        userLiked: false,
        createdAt: Date.now()
    };

    // Use upsert or insert depending on if you want Supabase to generate the ID
    // By default, Supabase creates a UUID if the column is setup for it. 
    // If not, we can generate a simple one or rely on Supabase returning the row.
    const { data, error } = await supabase
        .from('items')
        .insert([newItem])
        .select()
        .single();

    if (error) {
        console.error("Error saving item:", error);
        throw error;
    }

    return data;
};

export const updateItem = async (subjectId, type, updatedItem) => {
    const { data, error } = await supabase
        .from('items')
        .update({
            likes: updatedItem.likes,
            isFavorite: updatedItem.isFavorite,
            userLiked: updatedItem.userLiked
        })
        .eq('id', updatedItem.id)
        .select()
        .single();

    if (error) {
        console.error("Error updating item:", error);
        throw error;
    }
    return data || updatedItem;
};

export const getAllItems = async () => {
    const { data, error } = await supabase.from('items').select('*');
    if (error) {
        console.error("Error fetching all items:", error);
        return [];
    }
    return data || [];
};

export const getFavorites = async () => {
    const { data, error } = await supabase
        .from('items')
        .select('*')
        .eq('isFavorite', true);

    if (error) {
        console.error("Error fetching favorites:", error);
        return [];
    }
    return data || [];
};

export const getStats = async () => {
    const all = await getAllItems();
    return {
        totalBooks: all.filter(i => i.type === 'books').length,
        totalNotes: all.filter(i => i.type === 'notes').length,
        totalFavorites: all.filter(i => i.isFavorite).length,
        totalLikes: all.reduce((sum, item) => sum + (item.likes || 0), 0)
    };
};
