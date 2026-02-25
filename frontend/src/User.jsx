// // import React, { useContext,  } from 'react'
// // import { UserContext } from './Auth/UserContext'
// // import {Container} from "react-bootstrap"
// // const User = () => {
// //       // const { userInfo, setUserInfo } = useContext(UserContext)
// //       const { userInfo } = useContext(UserContext);

// //   return (
// //     <Container>
// //       <h1>Username:{userInfo?.username}</h1>
// //       <p>Email: {userInfo?.email}</p>
// //     </Container>
// //   )
// // }
// // export default User

// import React, { useState, useContext, useEffect } from "react";
// import { UserContext } from "./Auth/UserContext" ;
// import axios from "axios";
// import { Container, Table, Button, Badge } from "react-bootstrap";

// const User = () => {
//   const { userInfo } = useContext(UserContext);
//   const [items, setItems] = useState([]);

//   useEffect(() => {
//     const userId = userInfo?.id;
//     if (!userId) {
//       setItems([]);
//       return;
//     }

//     const fetchUserItems = async () => {
//       try {
//         const res = await axios.get("http://localhost:5000/readAllItem/", {
//           withCredentials: true,
//         });
//         const userItems = res.data.filter((item) => item.userItem === userId);
//         setItems(userItems);
//       } catch (err) {
//         console.log("Items not read:", err);
//       }
//     };

//     fetchUserItems();
//   }, [userInfo?.id]);

//   const handleDelete = async (id) => {
//     const ok = window.confirm("Delete this item?");
//     if (!ok) return;

//     try {
//       await axios.delete(`http://localhost:5000/deleteOneItem/${id}`, {
//         withCredentials: true,
//       });
//       setItems((prev) => prev.filter((item) => item._id !== id));
//     } catch (err) {
//       console.log("Not deleted:", err);
//     }
//   };

//   return (
//     <Container className="profile-wrap">
//       <div className="profile-header">
//         <div>
//           <div className="profile-title">
//             {userInfo?.username || "User"}
//             <Badge className="profile-badge ms-2">Member</Badge>
//           </div>
//           <div className="profile-subtitle">{userInfo?.email}</div>
//         </div>

//         <div className="profile-meta">
//           <div className="profile-meta-item">
//             <div className="profile-meta-num">{items.length}</div>
//             <div className="profile-meta-label">Your Items</div>
//           </div>
//         </div>
//       </div>

//       <div className="profile-card">
//         <h3 className="profile-section-title">Your Menu Items</h3>

//         {items.length === 0 ? (
//           <p className="profile-empty">No items created yet.</p>
//         ) : (
//           <div className="profile-table-wrap">
//             <Table responsive hover className="profile-table">
//               <thead>
//                 <tr>
//                   <th>Item</th>
//                   <th>Description</th>
//                   <th>Photo</th>
//                   <th className="text-center">Update</th>
//                   <th className="text-center">Delete</th>
//                 </tr>
//               </thead>

//               <tbody>
//                 {items.map((item) => (
//                   <tr key={item._id}>
//                     <td className="fw-semibold">{item.itemName}</td>
//                     <td className="text-muted">{item.description}</td>
//                     <td>
//                       <img
//                         src={`http://localhost:5000/images/${item.photo}`}
//                         alt={item.itemName}
//                         className="profile-img"
//                       />
//                     </td>
//                     <td className="text-center">
//                       <Button
//                         variant="warning"
//                         href={`/updateItem/${item._id}`}
//                         size="sm"
//                       >
//                         Update
//                       </Button>
//                     </td>
//                     <td className="text-center">
//                       <Button
//                         variant="danger"
//                         onClick={() => handleDelete(item._id)}
//                         size="sm"
//                       >
//                         Delete
//                       </Button>
//                     </td>
//                   </tr>
//                 ))}
//               </tbody>
//             </Table>
//           </div>
//         )}
//       </div>
//     </Container>
//   );
// };

// export default User;

import React, { useEffect, useMemo, useState, useContext } from "react";
import axios from "axios";
import { Container, Table, Button, Badge } from "react-bootstrap";
import { UserContext } from "./Auth/UserContext";

const User = () => {
  const { userInfo } = useContext(UserContext);
  const [items, setItems] = useState([]);
  const isAdmin = userInfo?.role === "admin";


  const initials = useMemo(() => {
    const name = userInfo?.username || "User";
    const parts = name.trim().split(" ").filter(Boolean);
    const first = parts[0]?.[0] || "U";
    const second = parts[1]?.[0] || (parts[0]?.[1] ?? "");
    return (first + second).toUpperCase();
  }, [userInfo?.username]);

  useEffect(() => {
    const userId = userInfo?.id;
    if (!userId) {
      setItems([]);
      return;
    }

    const fetchUserItems = async () => {
      try {
        const res = await axios.get("http://localhost:5000/readAllItem/", {
          withCredentials: true,
        });
        const userItems =
  isAdmin ? res.data : res.data.filter((item) => String(item.userItem) === String(userId));
  setItems(userItems);

      } catch (err) {
        console.log("Items not read:", err);
      }
    };

    fetchUserItems();
  }, [userInfo?.id]);

  const handleDelete = async (id) => {
    const ok = window.confirm("Delete this item?");
    if (!ok) return;

    try {
      await axios.delete(`http://localhost:5000/deleteOneItem/${id}`, {
        withCredentials: true,
      });
      setItems((prev) => prev.filter((item) => item._id !== id));
    } catch (err) {
      console.log("Not deleted:", err);
    }
  };

  return (
    <Container className="upro-wrap">
      {/* HERO HEADER */}
      <div className="upro-hero">
        <div className="upro-hero-inner">
          <div className="upro-left">
            <div className="upro-avatar" aria-hidden="true">
              {initials}
            </div>

            <div className="upro-id">
              <div className="upro-name">
                {userInfo?.username || "User"}
                <Badge className="upro-badge ms-2">Premium Member</Badge>
              </div>
              <div className="upro-email">{userInfo?.email || "-"}</div>
              <div className="upro-sub">
                Welcome back — manage your items with style.
              </div>
            </div>
          </div>

          <div className="upro-right">
            <div className="upro-metric">
              <div className="upro-metric-num">{items.length}</div>
              <div className="upro-metric-label">Items Created</div>
            </div>

            <div className="upro-metric">
              <div className="upro-metric-num">
                {userInfo?.role === "admin" ? "Admin" : "User"}
              </div>
              <div className="upro-metric-label">Access Level</div>
            </div>
          </div>
        </div>
      </div>

      {/* TABLE CARD */}
      <div className="upro-card">
        <div className="upro-card-head">
          <h3 className="upro-title">Your Items</h3>
          <div className="upro-hint">
            Tip: Update or delete items any time.
          </div>
        </div>

       {items.length === 0 ? (
  <div className="upro-empty">
    <div className="upro-empty-title">No items yet</div>
    <div className="upro-empty-sub">
      Create your first menu item and it will appear here.
    </div>

    {isAdmin && (
      <Button href="/createItem" variant="dark">
        Create Item
      </Button>
    )}

  </div>
) : (

          <div className="upro-table-wrap">
            <Table responsive hover className="upro-table">
              <thead>
                <tr>
                  <th style={{ width: "22%" }}>Item</th>
                  <th>Description</th>
                  <th style={{ width: "120px" }}>Photo</th>
                  <th className="text-center" style={{ width: "110px" }}>
                    Update
                  </th>
                  <th className="text-center" style={{ width: "110px" }}>
                    Delete
                  </th>
                </tr>
              </thead>

              <tbody>
                {items.map((item) => (
                  <tr key={item._id}>
                    <td className="upro-td-strong">{item.itemName}</td>
                    <td className="upro-td-muted">{item.description}</td>
                    <td>
                      <img
                        className="upro-img"
                        src={`http://localhost:5000/images/${item.photo}`}
                        alt={item.itemName}
                      />
                    </td>
                    <td className="text-center">
                      <Button
                        variant="warning"
                        size="sm"
                        href={`/updateItem/${item._id}`}
                      >
                        Update
                      </Button>
                    </td>
                    <td className="text-center">
                      <Button
                        variant="danger"
                        size="sm"
                        onClick={() => handleDelete(item._id)}
                      >
                        Delete
                      </Button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </Table>
          </div>
        )}
      </div>
    </Container>
  );
};

export default User;

