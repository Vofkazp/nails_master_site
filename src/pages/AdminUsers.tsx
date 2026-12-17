import {useService} from "@/shared/services/UserService.ts";
import {useEffect} from "react";

export const AdminUsers = () => {
  const {userList} = useService();

  const loadData = () => {
    userList().then((data) => {
      console.log(data);
    })
  }

  useEffect(() => {
    loadData();
  }, []);


  return (
      <div>
        <p>Admin users</p>
      </div>
  );
}