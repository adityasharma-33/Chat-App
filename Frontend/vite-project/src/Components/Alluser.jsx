
// import { useCallback, useEffect, useState } from "react";
// import axiosClient from "../Utils/Axios";
// import UserList from "./UserList";
// import Navigate from "./Navigate";
// function Alluser() {
//   const [allUsers, setAllUsers] = useState([]);
//   const [page, setPage] = useState(1);
//   const [loading, setLoading] = useState(false);
//   const [hasMore, setHasMore] = useState(true);
//   const [onlineUsers,setOnlineusers] = useState([]);

//   const fetchUser =  useCallback(async () => {
//     // Prevent multiple calls
//     if (loading || !hasMore) return;

//     try {
//       setLoading(true);

//       const response = await axiosClient.get(
//         `/activity/allUser?page=${page}&limit=20`
//       );
// console.log(onlineUsers);
// console
//       // Append users (FLAT array)
//       const userWithStatus = response.data.users.map((user)=>({
//         ...user,
//         online : onlineUsers.includes(user._id),
//       }))
//       console.log('hi');
//       console.log(userWithStatus);
//       console.log('aditya');
//      setAllUsers((prev)=> [
//       ...prev,
//       ...userWithStatus
//      ]);

//       // Backend should send hasMore
//       setHasMore(response.data.hasMore);

//       setPage((prev) => prev + 1);
//     } catch (error) {
//       console.error("Error fetching users:", error);
//     } finally {
//       setLoading(false);
//     }
//   },[page,loading,hasMore,onlineUsers]);

//   const getOnelineuser = async()=>{
//     const response = await axiosClient.get(`/users/check/online-offline-status`);
//     console.log(response.data.online);
//     setOnlineusers(response);
//   }
//   // First API call
//  useEffect(() => {
//   const init = async () => {
//     await getOnelineuser();
//     fetchUser();
//   };
//   init();
// }, []);

//   // Infinite scroll
//   useEffect(() => {
//     const handleScroll = () => {
//       const bottomReached =
//         window.innerHeight + window.scrollY >=
//         document.body.offsetHeight - 100;

//       if (bottomReached) {
//         fetchUser();
//       }
//     };

//     window.addEventListener("scroll", handleScroll);

//     return () =>
//       window.removeEventListener("scroll", handleScroll);
//   }, [loading, hasMore]);

//   return (
//     <div className="min-h-full min-w-full">
//       <div className="">
//         <UserList allUsers={allUsers} />
//         {loading && (
//           <p className="text-center text-sm p-2">
//             Loading...
//           </p>
//         )}
//       </div>



//     </div>
//   );
// }

// export default Alluser;
import { useCallback, useEffect, useState } from "react";
import axiosClient from "../Utils/Axios";
import UserList from "./UserList";

function Alluser() {
  const [allUsers, setAllUsers] = useState([]);
  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(false);
  const [hasMore, setHasMore] = useState(true);
  const [onlineUsers, setOnlineUsers] = useState([]);

  // 🔹 API: get online users
  const getOnlineUser = async () => {
    try {
      const response = await axiosClient.get(
        "/users/check/online-offline-status"
      );

      // IMPORTANT: sirf array set karo
      console.log(response.data.online);
      setOnlineUsers(response.data.online);
    } catch (error) {
      console.error("Error fetching online users:", error);
    }
  };

  // 🔹 API: get users with pagination
  const fetchUser = useCallback(async () => {
    if (loading || !hasMore) return;

    try {
      setLoading(true);

      const response = await axiosClient.get(
        `/activity/allUser?page=${page}&limit=20`
      );

      const usersWithStatus = response.data.users.map((user) => ({
        ...user,
        online: onlineUsers.includes(user._id),
      }));

      setAllUsers((prev) => [...prev, ...usersWithStatus]);
      setHasMore(response.data.hasMore);
      setPage((prev) => prev + 1);
    } catch (error) {
      console.error("Error fetching users:", error);
    } finally {
      setLoading(false);
    }
  }, [page, loading, hasMore, onlineUsers]);

  // 🔹 First load → get online users
  useEffect(() => {
    getOnlineUser();
  }, []);

  // 🔹 When onlineUsers update → fetch users
  useEffect(() => {
    if (onlineUsers.length > 0) {
      fetchUser();
    }
  }, [onlineUsers]);

  // 🔹 Infinite scroll
  useEffect(() => {
    const handleScroll = () => {
      const bottomReached =
        window.innerHeight + window.scrollY >=
        document.body.offsetHeight - 100;

      if (bottomReached) {
        fetchUser();
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, [fetchUser]);

  return (
    <div className="min-h-full min-w-full">
      <UserList allUsers={allUsers} />

      {loading && (
        <p className="text-center text-sm p-2">
          Loading...
        </p>
      )}
    </div>
  );
}

export default Alluser;
