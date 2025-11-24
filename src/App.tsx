import { createBrowserRouter } from "react-router";
import { RouterProvider } from "react-router/dom";
import Login from "./pages/Login";
import { ThemeProvider } from "./components/theme-provider";
import Home from "./pages/Home";
import AppLayout from "./components/AppLayout";

const router = createBrowserRouter([
    {
        Component: AppLayout,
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
        <ThemeProvider defaultTheme="system">
            <RouterProvider router={router}/>
        </ThemeProvider>
    );
}

export default App;
