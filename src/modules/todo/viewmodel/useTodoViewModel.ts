import { useState } from "react";
import {
    useCreateTodoMutation,
    useDeleteTodoMutation,
    useGetTodosQuery,
    useUpdateTodoMutation,
} from "../service/todoService";
import type { Todo } from "../model/Todo";

export const useTodoViewModel = () => {
    // --- 1. Query ---
    const {
        data: todos = [],
        isLoading,
        isFetching,
        isError,
        refetch,
    } = useGetTodosQuery();
    
    // --- 2. Mutations ---
    const [createTodoMutation, { isLoading: isCreating }] = useCreateTodoMutation();
    const [updateTodoMutation, { isLoading: isUpdating }] = useUpdateTodoMutation();
    const [deleteTodoMutation, { isLoading: isDeleting }] = useDeleteTodoMutation();

    // --- 3. States ---
    const [text, setText] = useState("");
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [editingTodoId, setEditingTodoId] = useState<number | null>(null);
    const [deletingTodoId, setDeletingTodoId] = useState<number | null>(null);

    // --- 4. Functions ---
    const openCreateModel = () => {
        setEditingTodoId(null); // Corregido: punto y coma en lugar de coma
        setText("");
        setIsModalOpen(true);
    };

const openEditModal = (todo: Todo) => { 
    setEditingTodoId(todo.id);
    setText(todo.text);
    setIsModalOpen(true);
};

    const closeModal = () => {
        setIsModalOpen(false);
        setEditingTodoId(null);
        setText("");
    };

    const saveTodo = async () => {
        if (!text.trim()) return;
        try {
            if (editingTodoId === null) {
                await createTodoMutation({ text: text.trim() }).unwrap();
            } else {
                await updateTodoMutation({
                    id: editingTodoId,
                    payload: { text: text.trim() },
                }).unwrap();
            }
            closeModal();
        } catch (error) {
            console.error(error);
        }
    };

    const deleteTodo = async (id: number) => {
        try {
            setDeletingTodoId(id);
            await deleteTodoMutation(id).unwrap();
        } finally {
            setDeletingTodoId(null);
        }
    };

    const isSaving = isCreating || isUpdating;
    const isEditMode = editingTodoId !== null; // Corregido: comparar la variable, no la función set

    // --- 5. Return (Debe ser un OBJETO con { }) ---
    return {
        todos,
        isLoading,
        isFetching,
        isError,
        refetch,
        isModalOpen,
        text,
        setText,
        openCreateModel,
        openEditModal,
        closeModal,
        saveTodo,
        isSaving,
        isEditMode,
        deleteTodo,
        isDeleting,
        deletingTodoId
    };
};