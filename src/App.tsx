import {BrowserRouter, Route, Routes} from "react-router";
import Main from "./pages/Main/Main.tsx";
import {NotFoundPage} from "./pages/NotFoundPage/NotFoundPage.tsx";
import {SingleNote} from "./pages/SingleNote/SingleNote.tsx";


function App() {
    return (
        <BrowserRouter basename="/notes-typescript">
            <Routes>
                <Route path="/" element={<Main/>} />
                <Route path="/notes/:noteId" element={<SingleNote/>} />
                <Route path="/404" element={<NotFoundPage/>} />
                <Route path="*" element={<NotFoundPage />} />
            </Routes>
        </BrowserRouter>
    )
}

export default App
