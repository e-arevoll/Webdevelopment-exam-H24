import { BrowserRouter, Routes, Route } from "react-router-dom";
import {HomePage, AdminPage, RegisterThoughtPage, UpdateThoughtPage, NotFoundPage, ThoughtsByPlatformPage} from "../pages";
import MainNavigation from "../components/shared/MainNavigation";

const AppRouting = () => {
    return (
        <>
            <BrowserRouter>
                <MainNavigation/>
                <Routes>
                    <Route path="/" element={<HomePage/>}></Route>
                    <Route path="admin" element={<AdminPage/>}></Route>
                    <Route path="admin/register" element={<RegisterThoughtPage/>}></Route>
                    <Route path="admin/update" element={<UpdateThoughtPage/>}></Route>
                    <Route path="platform" element={<ThoughtsByPlatformPage/>}></Route>
                    <Route path="*" element={<NotFoundPage/>}></Route>
                </Routes>
            </BrowserRouter>
        </>
    )
}

export default AppRouting;