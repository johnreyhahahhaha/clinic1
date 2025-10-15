// clinic/src/frontend/DoctorDashboard.jsx
import React, { useState } from "react";
import {
  Box,
  AppBar,
  Toolbar,
  IconButton,
  Typography,
  Drawer,
  List,
  ListItem,
  ListItemIcon,
  ListItemText,
  CssBaseline,
  Paper,
} from "@mui/material";
import {
  Menu as MenuIcon,
  Dashboard as DashboardIcon,
  Event as EventIcon,
  Assignment as AssignmentIcon,
  People as PeopleIcon,
  Medication as MedicationIcon,
  Logout as LogoutIcon,
} from "@mui/icons-material";

function DoctorDashboard({ onLogout }) {
  const [open, setOpen] = useState(false);
  const [selectedMenu, setSelectedMenu] = useState("dashboard");

  const toggleDrawer = () => setOpen(!open);

  return (
    <Box sx={{ display: "flex" }}>
      <CssBaseline />

      {/* Top AppBar */}
      <AppBar
        position="fixed"
        sx={{
          zIndex: (theme) => theme.zIndex.drawer + 1,
          background: "linear-gradient(45deg, #1976d2, #42a5f5)",
        }}
      >
        <Toolbar>
          <IconButton color="inherit" edge="start" onClick={toggleDrawer} sx={{ mr: 2 }}>
            <MenuIcon />
          </IconButton>
          <Typography variant="h6" noWrap>
            Doctor Dashboard
          </Typography>
        </Toolbar>
      </AppBar>

      {/* Sidebar Drawer */}
      <Drawer
        variant="temporary"
        open={open}
        onClose={toggleDrawer}
        sx={{
          "& .MuiDrawer-paper": {
            width: 240,
            boxSizing: "border-box",
            backgroundColor: "#e3f2fd",
          },
        }}
      >
        <Toolbar />
        <List>
          <ListItem button onClick={() => setSelectedMenu("dashboard")}>
            <ListItemIcon><DashboardIcon /></ListItemIcon>
            <ListItemText primary="Dashboard Overview" />
          </ListItem>
          <ListItem button onClick={() => setSelectedMenu("appointments")}>
            <ListItemIcon><EventIcon /></ListItemIcon>
            <ListItemText primary="Appointments" />
          </ListItem>
          <ListItem button onClick={() => setSelectedMenu("patients")}>
            <ListItemIcon><PeopleIcon /></ListItemIcon>
            <ListItemText primary="Patients" />
          </ListItem>
          <ListItem button onClick={() => setSelectedMenu("reports")}>
            <ListItemIcon><AssignmentIcon /></ListItemIcon>
            <ListItemText primary="Medical Reports" />
          </ListItem>
          <ListItem button onClick={() => setSelectedMenu("prescriptions")}>
            <ListItemIcon><MedicationIcon /></ListItemIcon>
            <ListItemText primary="Prescriptions" />
          </ListItem>
          <ListItem button onClick={onLogout}>
            <ListItemIcon><LogoutIcon /></ListItemIcon>
            <ListItemText primary="Logout" />
          </ListItem>
        </List>
      </Drawer>

      {/* Main Content */}
      <Box
        component="main"
        sx={{ flexGrow: 1, p: 3, mt: 8, minHeight: "100vh", backgroundColor: "#f4f6f8" }}
      >
        {selectedMenu === "dashboard" && (
          <>
            <Typography variant="h4" gutterBottom>Welcome, Doctor 👨‍⚕️</Typography>
            <Paper sx={{ p: 3 }}>📊 Quick overview of your appointments and reports.</Paper>
          </>
        )}
        {selectedMenu === "appointments" && (
          <>
            <Typography variant="h4" gutterBottom>Appointments</Typography>
            <Paper sx={{ p: 3 }}>📅 Manage patient appointments here.</Paper>
          </>
        )}
        {selectedMenu === "patients" && (
          <>
            <Typography variant="h4" gutterBottom>Patients</Typography>
            <Paper sx={{ p: 3 }}>🧍 View and manage assigned patients.</Paper>
          </>
        )}
        {selectedMenu === "reports" && (
          <>
            <Typography variant="h4" gutterBottom>Medical Reports</Typography>
            <Paper sx={{ p: 3 }}>🧾 Upload or review patient medical reports.</Paper>
          </>
        )}
        {selectedMenu === "prescriptions" && (
          <>
            <Typography variant="h4" gutterBottom>Prescriptions</Typography>
            <Paper sx={{ p: 3 }}>💊 Create and manage patient prescriptions.</Paper>
          </>
        )}
      </Box>
    </Box>
  );
}

export default DoctorDashboard;
