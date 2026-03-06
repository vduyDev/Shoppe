import {createContext, Dispatch, ReactNode, SetStateAction, useState} from "react";
import {getAccessToken} from "../utils/auth.ts";

interface AppContextInterface {
    isAuthenticated: boolean,
    setIsAuthentication: Dispatch<SetStateAction<boolean>>,
}

const initialAppContext: AppContextInterface = {
    isAuthenticated: Boolean(getAccessToken()),
    setIsAuthentication: () => null
}
export const AppContext = createContext<AppContextInterface>(initialAppContext);
// giong nhu component
export const AppProvider = ({children}: { children: ReactNode }) => {
    const [isAuthenticated, setIsAuthentication] = useState<boolean>(initialAppContext.isAuthenticated);

    return (
        <AppContext.Provider value={
            {
                isAuthenticated, setIsAuthentication
            }
        }>
            {
                children
            }
        </AppContext.Provider>
    )
}