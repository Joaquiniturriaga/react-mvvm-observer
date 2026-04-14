import { createContext, useContext, useState } from "react";
// 1. Primero se define el "Plano" nos referimos a el modelo de datos.

interface Todo {
    id: number;
    text: String;
}


// 2. Defincion de lo que el "Almacen" (STORE) va a exponer.

interface TodoContextType {
    todos : Todo[];
    addTodo : (todo: Todo) => void;
    removeTodo: (id: number) => void;
}


// 3. Creacion del contexto "Atena"

const TodoContext = createContext<TodoContextType | undefined>(undefined);


interface TodoProviderProps {
    children : React.ReactNode;
}


export const TodoProviders = ({children}: TodoProviderProps) =>{
    const [todos, setTodos] = useState<Todo[]>([]);


    const addTodo = (todo : Todo) =>{
        setTodos((prev)=> [...prev , todo]);
    };


    const removeTodo = (id : number) =>{
        setTodos((prev) => prev.filter((t)=>t.id != id));
    };

return (
        <TodoContext.Provider value={{ todos, addTodo, removeTodo }}>
            {children}
        </TodoContext.Provider> 
    ); // Corregido: </Nombre.Provider> para cerrar correctamente
};

// 5. El Hook para usar el almacén
export const useTodos = () => {
    const context = useContext(TodoContext);
    if (!context) {
        throw new Error("useTodos must be used within a TodoProvider");
    }
    return context;
};