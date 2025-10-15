// clinic/src/frontend/NurseDashboard.jsx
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
  People as PeopleIcon,
  LocalHospital as LocalHospitalIcon,
  EventNote as EventNoteIcon,
  Inventory as InventoryIcon,
  Logout as LogoutIcon,
} from "@mui/icons-material";

function NurseDashboard({ onLogout }) {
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
          background: "linear-gradient(45deg, #009688, #1de9b6)",
        }}
      >
        <Toolbar>
          <IconButton color="inherit" edge="start" onClick={toggleDrawer} sx={{ mr: 2 }}>
            <MenuIcon />
          </IconButton>
          <Typography variant="h6" noWrap>
            Nurse Dashboard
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
            backgroundColor: "#e0f2f1",
          },
        }}
      >
        <Toolbar />
        <List>
          <ListItem button onClick={() => setSelectedMenu("dashboard")}>
            <ListItemIcon><DashboardIcon /></ListItemIcon>
            <ListItemText primary="Dashboard Overview" />
          </ListItem>
          <ListItem button onClick={() => setSelectedMenu("patients")}>
            <ListItemIcon><PeopleIcon /></ListItemIcon>
            <ListItemText primary="Patients" />
          </ListItem>
          <ListItem button onClick={() => setSelectedMenu("records")}>
            <ListItemIcon><LocalHospitalIcon /></ListItemIcon>
            <ListItemText primary="Patient Records" />
          </ListItem>
          <ListItem button onClick={() => setSelectedMenu("schedule")}>
            <ListItemIcon><EventNoteIcon /></ListItemIcon>
            <ListItemText primary="Duty Schedule" />
          </ListItem>
          <ListItem button onClick={() => setSelectedMenu("inventory")}>
            <ListItemIcon><InventoryIcon /></ListItemIcon>
            <ListItemText primary="Inventory" />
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
            <Typography variant="h4" gutterBottom>Welcome, Nurse 👩‍⚕️</Typography>
            <Paper sx={{ p: 3 }}>📊 Overview of patient records and schedule.</Paper>
          </>
        )}
        {selectedMenu === "patients" && (
          <>
            <Typography variant="h4" gutterBottom>Patients</Typography>
            <Paper sx={{ p: 3 }}>👥 Manage assigned patient details here.</Paper>
          </>
        )}
        {selectedMenu === "records" && (
          <>
            <Typography variant="h4" gutterBottom>Patient Records</Typography>
            <Paper sx={{ p: 3 }}>📋 Update patient vitals and treatment notes.</Paper>
          </>
        )}
        {selectedMenu === "schedule" && (
          <>
            <Typography variant="h4" gutterBottom>Duty Schedule</Typography>
            <Paper sx={{ p: 3 }}>🗓️ View or modify your work shifts.</Paper>
          </>
        )}
        {selectedMenu === "inventory" && (
          <>
            <Typography variant="h4" gutterBottom>Inventory</Typography>
            <Paper sx={{ p: 3 }}>📦 Track medicine and medical supply stocks.</Paper>
          </>
        )}
      </Box>
    </Box>
  );
}

export default NurseDashboard;
