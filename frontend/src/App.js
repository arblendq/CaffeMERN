
import { Routes, Route } from "react-router-dom";
import { UserContextProvider } from "./Auth/UserContext";
import NavigationBar from "./NavigationBar";
import Footer from "./Footer";
import Home from "./Home";
import About from "./About";
import Contact from "./Contact";
import Menu from "./Menu";
import ReadAllItem from "./CRUD/ReadAllItem";
import ReadOne from "./CRUD/ReadOne";
import CreateItem from "./CRUD/CreateItem";
import UpdateItem from "./CRUD/UpdateItem";
import ProtectedRoute from "./Auth/ProtectedRoute";
import Login from "./Auth/Login";
import Register from "./Auth/Register";
import User from "./User";

function App() {
  return (
    <UserContextProvider>
     
      <NavigationBar />

      <Routes>
        {/* publike */}
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/menu" element={<ReadAllItem />} />

        {/* crud */}
        <Route path="/read" element={<Menu />} />
        <Route path="/readOne/:id" element={<ReadOne />} />

        {/* crud create adm */}
        <Route
          path="/createItem"
          element={
            <ProtectedRoute>
              <CreateItem />
            </ProtectedRoute>
          }
        />

        {/* update adm*/}
        <Route path="/updateItem/:id" element={<UpdateItem />} />

        {/* auth */}
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />

        {/* user */}
        <Route path="/user" element={<User />} />
      </Routes>

      {/* ooter */}
      <Footer />
    </UserContextProvider>
  );
}

export default App;
