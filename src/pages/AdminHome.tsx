import {useNavigate} from "react-router";

export const AdminHomePage = () => {
  const navigate = useNavigate();
  return (
      <div>
        <p>Admin home page</p>
        <button onClick={() => navigate("/admin/users")}>users</button>
      </div>
  );
}