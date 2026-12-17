import {Route, Routes} from "react-router";
import {Login} from "@/pages/Login.tsx";
import {MainLayout} from "@/app/layout/MainLayiut.tsx";
import {MainPage} from "@/pages/MainPage.tsx";
import {PageNotFound} from "@/pages/PageNotFound.tsx";
import {useTheme} from "@/context/useTheme.ts";
import {AdminLayout} from "@/app/layout/AdminLayout.tsx";
import {AdminHomePage} from "@/pages/AdminHome.tsx";
import {AdminUsers} from "@/pages/AdminUsers.tsx";
import {ProtectedRoute} from "@/context/ProtectedRouter.tsx";

export const AppRoutes = () => {
  const {theme} = useTheme();
  return (
      <div style={{minHeight: "100vh", backgroundColor: theme.colors.background}}>
        <Routes>
          <Route path="/login" element={<Login/>}/>
          <Route element={<MainLayout/>}>
            <Route index element={<MainPage/>}/>
          </Route>
          <Route element={<ProtectedRoute/>}>
            <Route path="/admin" element={<AdminLayout/>}>
              <Route index element={<AdminHomePage/>}/>
              <Route path="users" element={<AdminUsers/>}/>
            </Route>
          </Route>
          <Route path="*" element={<PageNotFound/>}/>
        </Routes>
      </div>
  );
}