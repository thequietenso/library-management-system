import { createContext, useContext, useReducer, useEffect } from 'react';

const ReadingListContext = createContext(null);

const STORAGE_KEY = 'plp_reading_list';

// ----- Reducer -----
function readingListReducer(state, action) {
  switch (action.type) {
    case 'ADD_BOOK': {
      // Prevent duplicates
      if (state.some((b) => b.id === action.payload.id)) {
        return state;
      }
      return [...state, action.payload];
    }
    case 'REMOVE_BOOK':
      return state.filter((b) => b.id !== action.payload);
    case 'CLEAR_LIST':
      return [];
    case 'SET_LIST':
      return action.payload;
    default:
      return state;
  }
}

// Load initial state from localStorage
function getInitialState() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    return saved ? JSON.parse(saved) : [];
  } catch {
    return [];
  }
}

export function ReadingListProvider({ children }) {
  const [books, dispatch] = useReducer(readingListReducer, [], getInitialState);

  // Persist to localStorage whenever the list changes
  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(books));
  }, [books]);

  const addBook = (book) => dispatch({ type: 'ADD_BOOK', payload: book });
  const removeBook = (id) => dispatch({ type: 'REMOVE_BOOK', payload: id });
  const clearList = () => dispatch({ type: 'CLEAR_LIST' });
  const isInList = (id) => books.some((b) => b.id === id);

  const value = {
    books,
    addBook,
    removeBook,
    clearList,
    isInList,
    count: books.length,
  };

  return (
    <ReadingListContext.Provider value={value}>
      {children}
    </ReadingListContext.Provider>
  );
}

export function useReadingList() {
  const ctx = useContext(ReadingListContext);
  if (!ctx) {
    throw new Error('useReadingList() must be used inside <ReadingListProvider>');
  }
  return ctx;
}
