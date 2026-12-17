import {Outlet, useNavigate} from "react-router";
import {useTheme} from "@/context/useTheme.ts";

export const MainLayout = () => {
  const {toggleTheme} = useTheme();
  const navigate = useNavigate();
  return (
      <div>
        <button onClick={toggleTheme} color="success">Переключить тему</button>
        <button onClick={() => navigate("/login")} color="success">Войти</button>
        <Outlet/>
      </div>
  );
}