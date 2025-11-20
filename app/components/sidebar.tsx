"use client";

import { useState } from "react";
import {
  Drawer,
  List,
  ListItemButton,
  ListItemText,
  Collapse,
  Toolbar,
  ListItemIcon,
} from "@mui/material";
import { ExpandLess, ExpandMore, Key, Person } from "@mui/icons-material";

const drawerWidth = 260;

const Sidebar = () => {
  const [openAuth, setOpenAuth] = useState(false);

  const handleAuthClick = () => {
    setOpenAuth(!openAuth);
  };

  return (
    <Drawer
      variant="permanent"
      sx={{
        width: drawerWidth,
        flexShrink: 0,
        [`& .MuiDrawer-paper`]: {
          width: drawerWidth,
          boxSizing: "border-box",
        },
      }}
    >
      <Toolbar />

      <List component="nav">
        {/* Auth Menu */}
        <ListItemButton onClick={handleAuthClick}>
          <ListItemIcon>
            <Key />
          </ListItemIcon>
          <ListItemText primary="Auth" />
          {openAuth ? <ExpandLess /> : <ExpandMore />}
        </ListItemButton>

        <Collapse in={openAuth} timeout="auto" unmountOnExit>
          <List component="div" disablePadding>
            <ListItemButton sx={{ pl: 4 }} href="/docs/auth/login">
              <ListItemIcon>
                <Person />
              </ListItemIcon>
              <ListItemText primary="Login" />
            </ListItemButton>

            <ListItemButton sx={{ pl: 4 }} href="/docs/auth/register">
              <ListItemIcon>
                <Person />
              </ListItemIcon>
              <ListItemText primary="Register" />
            </ListItemButton>

            <ListItemButton sx={{ pl: 4 }} href="/docs/auth/jwt">
              <ListItemIcon>
                <Person />
              </ListItemIcon>
              <ListItemText primary="JWT" />
            </ListItemButton>
          </List>
        </Collapse>
      </List>
    </Drawer>
  );
};

export default Sidebar;
