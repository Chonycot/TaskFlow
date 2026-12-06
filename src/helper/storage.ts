
import type { TodoState } from '../feature/todoList';
import type { ThemeState } from '../feature/themeList';
import { themes } from '../styles/themes';

type AppState = {
    todoList: TodoState;
    themeList: ThemeState;
};

const isRecord = (
    value: unknown
): value is Record<string, unknown> => {
    return typeof value === 'object' && value !== null;
};

const isTodo = (value: unknown): boolean => {
    if (!isRecord(value)) return false;

    return (
        typeof value.id === 'string' &&
        value.id.length > 0 &&
        typeof value.text === 'string' &&
        value.text.trim().length > 0 &&
        typeof value.isDone === 'boolean'
    );
};

export const saveToLocalStorage = (state: AppState): void => {
    try {
        localStorage.setItem('appState', JSON.stringify(state));
    } catch (error) {
        console.warn('Не удалось сохранить состояние:', error);
    }
};

export const loadFromLocalStorage = (): AppState | undefined => {
    try {
        const savedState = localStorage.getItem('appState');

        if (!savedState) return undefined;

        const parsed: unknown = JSON.parse(savedState);

        if (
            !isRecord(parsed) ||
            !isRecord(parsed.todoList) ||
            !Array.isArray(parsed.todoList.todos) ||
            !isRecord(parsed.themeList) ||
            !isRecord(parsed.themeList.theme)
        ) {
            return undefined;
        }

        const themeName = parsed.themeList.theme.name;

        if (themeName !== 'light' && themeName !== 'dark') {
            return undefined;
        }

        return {
            todoList: {
                todos: parsed.todoList.todos.filter(isTodo),
            },
            themeList: {
                theme: themes[themeName],
            },
        };
    } catch (error) {
        console.warn('Не удалось загрузить состояние:', error);
        return undefined;
    }
};
