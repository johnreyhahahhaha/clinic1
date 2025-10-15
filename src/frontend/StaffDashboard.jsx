// clinic/src/frontend/StaffDashboard.jsx
import React, { useState, useEffect } from "react";
import axios from "axios";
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
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  Button,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  TextField,
  InputAdornment,
} from "@mui/material";
import {
  Menu as MenuIcon,
  Dashboard as DashboardIcon,
  People as PeopleIcon,
  Settings as SettingsIcon,
  Logout as LogoutIcon,
  Add as AddIcon,
  Edit as EditIcon,
  Delete as DeleteIcon,
  Search as SearchIcon,
} from "@mui/icons-material";

function StaffDashboard({ onLogout }) {
  const [open, setOpen] = useState(false);
  const [selectedMenu, setSelectedMenu] = useState("dashboard");
  const [staffList, setStaffList] = useState([]);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [editDialogOpen, setEditDialogOpen] = useState(false);
  const [formData, setFormData] = useState({
    username: "",
    full_name: "",
    email: "",
    phone: "",
    address: "",
    position: "",
    password: "",
    date_of_birth: "",
    gender: "",
  });
  const [editingStaff, setEditingStaff] = useState(null);
  const [errors, setErrors] = useState({});
  const [searchTerm, setSearchTerm] = useState(""); // 🔎 Search state

  const toggleDrawer = () => setOpen(!open);

  // Fetch staff
  const fetchStaff = () => {
    axios
      .get("http://localhost/project/clinic/backend/get_staff.php")
      .then((res) => {
        if (res.data.success) {
          setStaffList(res.data.staff || []);
        } else {
          setStaffList([]);
        }
      })
      .catch(() => {
        setStaffList([]);
      });
  };

  useEffect(() => {
    if (selectedMenu === "staff") fetchStaff();
  }, [selectedMenu]);

  // Input change
  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    setErrors({ ...errors, [e.target.name]: "" });
  };

  // Validate required fields
  const validateForm = () => {
    let newErrors = {};
    const requiredFields = ["username", "full_name", "email", "phone", "address", "position", "gender"];
    requiredFields.forEach((field) => {
      if (!formData[field]) {
        newErrors[field] = "This field is required";
      }
    });
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  // Add staff
  const handleAddStaff = () => {
    if (!validateForm()) return;

    axios
      .post("http://localhost/project/clinic/backend/add_staff.php", formData, {
        headers: { "Content-Type": "application/json" },
      })
      .then((res) => {
        if (res.data.success) {
          fetchStaff();
          setDialogOpen(false);
          resetForm();
        } else {
          alert(res.data.message);
        }
      })
      .catch(() => alert("Server error, try again."));
  };

  // Open edit dialog
  const handleOpenEdit = (staff) => {
    setEditingStaff(staff);
    setFormData({ ...staff, password: "" });
    setEditDialogOpen(true);
  };

  // Update staff
  const handleUpdateStaff = () => {
    if (!validateForm()) return;

    axios
      .post("http://localhost/project/clinic/backend/update_staff.php", {
        ...formData,
        id: editingStaff.id,
      })
      .then((res) => {
        if (res.data.success) {
          fetchStaff();
          setEditDialogOpen(false);
          setEditingStaff(null);
          resetForm();
        } else {
          alert(res.data.message);
        }
      })
      .catch(() => alert("Server error, try again."));
  };

  // Delete staff
  const handleDeleteStaff = (id) => {
    if (!window.confirm("Are you sure you want to delete this staff?")) return;

    axios
      .post("http://localhost/project/clinic/backend/delete_staff.php", { id })
      .then((res) => {
        if (res.data.success) {
          fetchStaff();
        } else {
          alert(res.data.message);
        }
      })
      .catch(() => alert("Server error, try again."));
  };

  const resetForm = () => {
    setFormData({
      username: "",
      full_name: "",
      email: "",
      phone: "",
      address: "",
      position: "",
      password: "",
      date_of_birth: "",
      gender: "",
    });
    setErrors({});
  };

  // Dynamic columns
  const columns =
    staffList.length > 0
      ? Array.from(
          new Set(staffList.flatMap((staff) => Object.keys(staff)))
        ).filter((col) => col !== "password")
      : ["id", "username", "full_name", "email", "phone", "address", "position", "date_of_birth", "gender"];

  return (
    <Box sx={{ display: "flex" }}>
      <CssBaseline />
      <AppBar
        position="fixed"
        sx={{
          zIndex: (theme) => theme.zIndex.drawer + 1,
          background: "linear-gradient(45deg, #2196F3, #21CBF3)",
        }}
      >
        <Toolbar>
          <IconButton color="inherit" edge="start" onClick={toggleDrawer} sx={{ mr: 2 }}>
            <MenuIcon />
          </IconButton>
          <Typography variant="h6" noWrap>
            Staff Dashboard
          </Typography>
        </Toolbar>
      </AppBar>

      {/* Sidebar */}
      <Drawer
        variant="temporary"
        open={open}
        onClose={toggleDrawer}
        sx={{ "& .MuiDrawer-paper": { width: 240, boxSizing: "border-box" } }}
      >
        <Toolbar />
        <List>
          <ListItem button onClick={() => setSelectedMenu("dashboard")}>
            <ListItemIcon>
              <DashboardIcon />
            </ListItemIcon>
            <ListItemText primary="Dashboard" />
          </ListItem>
          <ListItem button onClick={() => setSelectedMenu("staff")}>
            <ListItemIcon>
              <PeopleIcon />
            </ListItemIcon>
            <ListItemText primary="Staff" />
          </ListItem>
          <ListItem button onClick={() => setSelectedMenu("settings")}>
            <ListItemIcon>
              <SettingsIcon />
            </ListItemIcon>
            <ListItemText primary="Settings" />
          </ListItem>
          <ListItem button onClick={onLogout}>
            <ListItemIcon>
              <LogoutIcon />
            </ListItemIcon>
            <ListItemText primary="Logout" />
          </ListItem>
        </List>
      </Drawer>

      {/* Main */}
      <Box
        component="main"
        sx={{ flexGrow: 1, p: 3, mt: 8, minHeight: "100vh", backgroundColor: "#f4f6f8" }}
      >
        {selectedMenu === "staff" && (
          <>
            {/* Header with Search + Add Staff */}
            <Box display="flex" justifyContent="space-between" alignItems="center" mb={2}>
              <Typography variant="h4" gutterBottom>
                Staff Management
              </Typography>
              <Box display="flex" alignItems="center" gap={2}>
                <TextField
                  variant="outlined"
                  placeholder="Search staff..."
                  size="small"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  InputProps={{
                    startAdornment: (
                      <InputAdornment position="start">
                        <SearchIcon />
                      </InputAdornment>
                    ),
                    sx: { borderRadius: "50px", backgroundColor: "white" },
                  }}
                  sx={{ width: 300 }}
                />
                <Button
                  variant="contained"
                  startIcon={<AddIcon />}
                  onClick={() => setDialogOpen(true)}
                  sx={{
                    background: "linear-gradient(45deg, #4caf50, #81c784)",
                    borderRadius: "8px",
                    textTransform: "none",
                    fontWeight: "bold",
                  }}
                >
                   ADD STAFF
                </Button>
              </Box>
            </Box>

            {/* Table */}
            <TableContainer component={Paper}>
              <Table>
                <TableHead>
                  <TableRow>
                    {columns.map((col) => (
                      <TableCell key={col}>
                        {col.replace("_", " ").replace(/\b\w/g, (l) => l.toUpperCase())}
                      </TableCell>
                    ))}
                    <TableCell>Actions</TableCell>
                  </TableRow>
                </TableHead>
                <TableBody>
                  {staffList
                    .filter((staff) =>
                      Object.values(staff).some((val) =>
                        val?.toString().toLowerCase().includes(searchTerm.toLowerCase())
                      )
                    )
                    .map((staff, idx) => (
                      <TableRow key={idx}>
                        {columns.map((col) => (
                          <TableCell key={col}>{staff[col] ?? "-"}</TableCell>
                        ))}
                        <TableCell>
                          <IconButton color="primary" onClick={() => handleOpenEdit(staff)}>
                            <EditIcon />
                          </IconButton>
                          <IconButton color="error" onClick={() => handleDeleteStaff(staff.id)}>
                            <DeleteIcon />
                          </IconButton>
                        </TableCell>
                      </TableRow>
                    ))}
                  {staffList.filter((staff) =>
                    Object.values(staff).some((val) =>
                      val?.toString().toLowerCase().includes(searchTerm.toLowerCase())
                    )
                  ).length === 0 && (
                    <TableRow>
                      <TableCell colSpan={columns.length + 1} align="center">
                        No staff found.
                      </TableCell>
                    </TableRow>
                  )}
                </TableBody>
              </Table>
            </TableContainer>

            {/* Add Dialog */}
            <Dialog open={dialogOpen} onClose={() => setDialogOpen(false)}>
              <DialogTitle>Add New Staff</DialogTitle>
              <DialogContent>
                {["username","full_name","email","phone","address","position","password"].map((field) => (
                  <TextField
                    key={field}
                    margin="dense"
                    name={field}
                    label={field.replace("_"," ").replace(/\b\w/g, l=>l.toUpperCase())}
                    type={field==="password"?"password":"text"}
                    fullWidth
                    required
                    value={formData[field]}
                    onChange={handleChange}
                    error={!!errors[field]}
                    helperText={errors[field] || ""}
                  />
                ))}
                <TextField
                  margin="dense"
                  name="date_of_birth"
                  label="Date of Birth"
                  type="date"
                  fullWidth
                  value={formData.date_of_birth}
                  onChange={handleChange}
                  InputLabelProps={{ shrink: true }}
                />
                <TextField
                  select
                  margin="dense"
                  name="gender"
                  label="Gender"
                  fullWidth
                  required
                  value={formData.gender}
                  onChange={handleChange}
                  error={!!errors.gender}
                  helperText={errors.gender || ""}
                  SelectProps={{ native: true }}
                >
                  <option value=""></option>
                  <option value="Male">Male</option>
                  <option value="Female">Female</option>
                  <option value="Other">Other</option>
                </TextField>
              </DialogContent>
              <DialogActions>
                <Button onClick={() => setDialogOpen(false)}>Cancel</Button>
                <Button onClick={handleAddStaff} variant="contained">Save</Button>
              </DialogActions>
            </Dialog>

            {/* Edit Dialog */}
            <Dialog open={editDialogOpen} onClose={() => setEditDialogOpen(false)}>
              <DialogTitle>Edit Staff</DialogTitle>
              <DialogContent>
                {["username","full_name","email","phone","address","position"].map((field) => (
                  <TextField
                    key={field}
                    margin="dense"
                    name={field}
                    label={field.replace("_"," ").replace(/\b\w/g, l=>l.toUpperCase())}
                    fullWidth
                    required
                    value={formData[field]}
                    onChange={handleChange}
                    error={!!errors[field]}
                    helperText={errors[field] || ""}
                  />
                ))}
                <TextField
                  margin="dense"
                  name="date_of_birth"
                  label="Date of Birth"
                  type="date"
                  fullWidth
                  value={formData.date_of_birth}
                  onChange={handleChange}
                  InputLabelProps={{ shrink: true }}
                />
                <TextField
                  select
                  margin="dense"
                  name="gender"
                  label="Gender"
                  fullWidth
                  required
                  value={formData.gender}
                  onChange={handleChange}
                  error={!!errors.gender}
                  helperText={errors.gender || ""}
                  SelectProps={{ native: true }}
                >
                  <option value=""></option>
                  <option value="Male">Male</option>
                  <option value="Female">Female</option>
                  <option value="Other">Other</option>
                </TextField>
              </DialogContent>
              <DialogActions>
                <Button onClick={() => setEditDialogOpen(false)}>Cancel</Button>
                <Button onClick={handleUpdateStaff} variant="contained">Update</Button>
              </DialogActions>
            </Dialog>
          </>
        )}
      </Box>
    </Box>
  );
}

export default StaffDashboard;
