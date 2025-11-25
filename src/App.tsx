import { createBrowserRouter } from "react-router";
import { RouterProvider } from "react-router/dom";
import Login from "./pages/Login";
import { ThemeProvider } from "./components/theme-provider";
import Home from "./pages/Home";
import AppLayout from "./components/AppLayout";
import { redirect } from "react-router";
import type { LocalStorageEntry } from "./types";
import { getInterviews } from "./api/interviews";

const router = createBrowserRouter([
    {
        id: "root",
        Component: AppLayout,
        loader: () => {
            const localStorageEntry = localStorage.getItem('mock-app');
            if (!localStorageEntry) throw redirect('/auth');
            try {
                const userData = JSON.parse(localStorageEntry) as LocalStorageEntry;
                if (!userData.authorized) throw redirect('/auth');
                const interviewsPromise = getInterviews();
                return {userData, interviewsPromise};
            } catch(_) {
                throw redirect('/auth');
            }
            
            
        },
        children: [
            {
                path: '/',
                Component: Home
            },
        ]
    },
    {
        path: 'auth',
        Component: Login
    }
]);

function App() {

    return (
        <ThemeProvider defaultTheme='system'>
            <RouterProvider router={router}/>
        </ThemeProvider>
    );
}

export default App;
