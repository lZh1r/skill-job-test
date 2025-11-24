import { ModeToggle } from "./components/mode-toggle";
import { ThemeProvider } from "./components/theme-provider";
import { Button } from "./components/ui/button";

function App() {

    return (
        <div className="flex w-full h-screen items-center justify-center">
            <ThemeProvider defaultTheme="system" storageKey="vite-ui-theme">
                <ModeToggle/>
            </ThemeProvider>
        </div>
    );
}

export default App;
