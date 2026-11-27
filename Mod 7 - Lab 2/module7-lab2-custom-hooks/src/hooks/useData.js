
import { useEffect, useReducer } from 'react';

// Initial state for the custom hook
const initialState = {
    data: null,
    loading: false,
    error: ''
};

// Reducer function to manage API request states
function dataReducer(state, action) {
    switch (action.type) {

        case 'FETCH_START':
            return {
                data: null,
                loading: true,
                error: ''
            };

        case 'FETCH_SUCCESS':
            return {
                data: action.payload,
                loading: false,
                error: ''
            };

        case 'FETCH_ERROR':
            return {
                data: null,
                loading: false,
                error: action.payload
            };

        default:
            return state;
    }
}

// Custom hook for fetching external data
export function useData(url) {

    const [state, dispatch] = useReducer(
        dataReducer,
        initialState
    );

    useEffect(() => {

        if (!url) return;

        const controller = new AbortController();

        async function fetchData() {

            dispatch({ type: 'FETCH_START' });

            try {
                const response = await fetch(url, {
                    signal: controller.signal
                });

                if (!response.ok) {
                    throw new Error(
                        `API request failed: ${response.status}`
                    );
                }

                const json = await response.json();

                dispatch({
                    type: 'FETCH_SUCCESS',
                    payload: json
                });

            } catch (error) {

                if (error.name !== 'AbortError') {
                    dispatch({
                        type: 'FETCH_ERROR',
                        payload: error.message
                    });
                }
            }
        }

        fetchData();

        // Cleanup function
        return () => {
            controller.abort();
        };

    }, [url]);

    // Return data and request status
    return state;
}
