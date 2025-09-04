import './App.css';
import HomePage from './pages/homepage';
import Header from './components/header';
import LoginPage from './pages/loginpage';
import SignUp from './pages/signuppage';
import Register from './Forms/memberregister';
import Gyms from "./Header/gyms";
import Admin from "./Dashboards/admindashboard";
import MembersList from './Members/allmembers';
import TrainerForm from './Forms/addtrainer';
import AllGyms from "./Header/gymss";
import AddStoreForm from "./Forms/addGymform";
import Members from './Members/members';
import { BrowserRouter, Route, Routes } from "react-router-dom";
import { AuthProvider } from "./components/authcontext"
import ProtectedRoute from './components/protectiveroute';
import Dashboard from './Dashboards/dashboard';
import Class from './Classes/classes';
import Strength from './Classes/strength';
import Weekly from './Classes/weeklyclasses';
import Inactive from "./Members/inactivemembers"
import Membersactive from './Members/activemembers';
import Attendance from './Members/attendance';
import Layout from './components/layout';
import Topbar from './components/topbar';
import Alltrainers from './trainers/alltrainers';
import Onduty from './trainers/onduty';
import Trainers from './trainers/trainers';
import Requests from './trainers/requests';
import Available from './Equipments/available';
import Damaged from './Equipments/damaged';
import Inuse from './Equipments/inuse';
import History from './Equipments/purchasehistory';
import Transactions from './payments/alltransactions';
import Payments from './payments/pending';
import Subscriptions from './payments/subscriptions';

function App() {
  return (
    <div className="App">
      <BrowserRouter>
        <AuthProvider>
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/loginpage" element={<LoginPage />} />
            <Route path="/signuppage" element={<SignUp />} />
            <Route path="/addtrainer" element={<TrainerForm />} />

            {/* ✅ Protected Routes */}
            <Route
              path="/admindashboard/:id"
              element={
                <ProtectedRoute allowedRoles={["admin", "trainer"]}>
                  <Admin />
                </ProtectedRoute>
              }
            />
             <Route
              path="/addtrainer/:id"
              element={
                <ProtectedRoute allowedRoles={["admin", "trainer"]}>
                  <TrainerForm />
                </ProtectedRoute>
              }
            />

            <Route
              path="/memberregister/:id"
              element={
                <ProtectedRoute allowedRoles={["admin"]}>
                  <Register />
                </ProtectedRoute>
              }
            />
            <Route
              path="/gymss/:user_id"
              element={
                <ProtectedRoute allowedRoles={["admin"]}>
                  <AllGyms />
                </ProtectedRoute>
              }
            />
            <Route
              path="/addGymform/:id"
              element={
                <ProtectedRoute allowedRoles={["admin"]}>
                  <AddStoreForm />
                </ProtectedRoute>
              }
            />

            {/* Classes */}
            <Route path="/" element={<Layout />}>
              <Route
                path="/dashboard/:id"
                element={
                  <ProtectedRoute allowedRoles={["admin", "trainer"]}>
                    <Dashboard />
                  </ProtectedRoute>
                }
              />

              <Route
                path="/classes/:id"
                element={
                  <ProtectedRoute allowedRoles={["admin"]}>
                    <Class />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/strength/:id"
                element={
                  <ProtectedRoute allowedRoles={["admin"]}>
                    <Strength />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/weeklyclasses/:id"
                element={
                  <ProtectedRoute allowedRoles={["admin"]}>
                    <Weekly />
                  </ProtectedRoute>
                }
              />




              {/* Members */}
              <Route
                path="/allmembers/:id"
                element={
                  <ProtectedRoute allowedRoles={["admin", "trainer"]}>
                    <MembersList />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/members/:id"
                element={
                  <ProtectedRoute allowedRoles={["admin", "trainer"]}>
                    <Members />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/inactivemembers/:id"
                element={
                  <ProtectedRoute allowedRoles={["admin", "trainer"]}>
                    <Inactive />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/activemembers/:id"
                element={
                  <ProtectedRoute allowedRoles={["admin", "trainer"]}>
                    <Membersactive />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/attendance/:id"
                element={
                  <ProtectedRoute allowedRoles={["admin", "trainer"]}>
                    <Attendance />
                  </ProtectedRoute>
                }
              />




              {/* Trainers */}
              <Route
                path="/alltrainers/:id"
                element={
                  <ProtectedRoute allowedRoles={["admin"]}>
                    <Alltrainers />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/onduty/:id"
                element={
                  <ProtectedRoute allowedRoles={["admin"]}>
                    <Onduty />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/trainers/:id"
                element={
                  <ProtectedRoute allowedRoles={["admin"]}>
                    <Trainers />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/requests/:id"
                element={
                  <ProtectedRoute allowedRoles={["admin"]}>
                    <Requests />
                  </ProtectedRoute>
                }
              />
              {/* Equipments */}
              <Route
                path="/available/:id"
                element={
                  <ProtectedRoute allowedRoles={["admin", "trainer"]}>
                    <Available />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/damaged/:id"
                element={
                  <ProtectedRoute allowedRoles={["admin", "trainer"]}>
                    <Damaged />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/inuse/:id"
                element={
                  <ProtectedRoute allowedRoles={["admin", "trainer"]}>
                    <Inuse />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/purchasehistory/:id"
                element={
                  <ProtectedRoute allowedRoles={["admin", "trainer"]}>
                    <History />
                  </ProtectedRoute>
                }
              />
              {/* Purchasing */}
              <Route
                path="/alltransactions/:id"
                element={
                  <ProtectedRoute allowedRoles={["admin"]}>
                    <Transactions />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/pending/:id"
                element={
                  <ProtectedRoute allowedRoles={["admin"]}>
                    <Payments />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/subscriptions/:id"
                element={
                  <ProtectedRoute allowedRoles={["admin"]}>
                    <Subscriptions />
                  </ProtectedRoute>
                }
              />

            </Route>



          </Routes>
        </AuthProvider>
      </BrowserRouter>
    </div>
  );
}

export default App;
