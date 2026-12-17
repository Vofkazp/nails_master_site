import {Outlet} from "react-router";
import {useTheme} from "@/context/useTheme.ts";
import {useAuth} from "@/shared/services/AuthService.ts";

export const AdminLayout = () => {
  const {toggleTheme} = useTheme();
  const {logout} = useAuth();
  return (
      <div>
        <button onClick={toggleTheme} color="success">Переключить тему</button>
        <button onClick={logout} color="success">Выйти</button>
        <Outlet/>
      </div>
  );
}