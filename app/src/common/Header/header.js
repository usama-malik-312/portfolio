"use client";

import React, { useState } from "react";
import AppBar from "@mui/material/AppBar";
import Box from "@mui/material/Box";
import Toolbar from "@mui/material/Toolbar";
import IconButton from "@mui/material/IconButton";
import Typography from "@mui/material/Typography";
import Button from "@mui/material/Button";
import MenuIcon from "@mui/icons-material/Menu";
import Drawer from "@mui/material/Drawer";
import List from "@mui/material/List";
import ListItem from "@mui/material/ListItem";
import ListItemText from "@mui/material/ListItemText";
import { Link as ScrollLink, animateScroll as scroll } from "react-scroll";
import { Container } from "@mui/material";
import DownloadRoundedIcon from "@mui/icons-material/DownloadRounded";

const ButtonAppBar = () => {
  const [drawerOpen, setDrawerOpen] = useState(false);

  const toggleDrawer = (open) => (event) => {
    if (
      event.type === "keydown" &&
      (event.key === "Tab" || event.key === "Shift")
    ) {
      return;
    }
    setDrawerOpen(open);
  };

  const menuItems = [
    { text: "Professional Narrative", to: "about" },
    { text: "Technical Arsenal", to: "skills" },
    { text: "Impact Portfolio", to: "projects" },
    { text: "Get In Touch", to: "contact" },
  ];

  const handleScrollToTop = () => {
    scroll.scrollToTop();
  };

  return (
    <Box sx={{ flexGrow: 1 }}>
      <AppBar
        position="fixed"
        sx={{
          backgroundColor: "rgba(11, 11, 11, 0.78)",
          backdropFilter: "blur(12px)",
          borderBottom: "1px solid rgba(255, 255, 255, 0.08)",
          color: "#fff",
          boxShadow: "0 10px 30px rgba(0, 0, 0, 0.3)",
          fontSize: "16px",
        }}
      >
        <Container maxWidth="lg">
          <Toolbar
            sx={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              height: "80px",
              // fontFamily: "Oswald, Arial",
            }}
          >
            <IconButton
              size="large"
              edge="start"
              color="inherit"
              aria-label="menu"
              sx={{ mr: 2, display: { xs: "block", md: "none" } }}
              onClick={toggleDrawer(true)}
            >
              <MenuIcon />
            </IconButton>
            <Box
              sx={{
                display: "flex",
                alignItems: "center",
                cursor: "pointer",
                fontWeight: 700,
              }}
              onClick={handleScrollToTop}
            >
              <img
                src="/logo.svg"
                alt="Logo"
                style={{ height: "40px", marginRight: "10px" }}
              />
              <Typography
                variant="h6"
                component="div"
                style={{
                  fontFamily: "var(--font-instrument), serif",
                  fontWeight: 700,
                }}
              >
                Usama Bin Tahir
              </Typography>
            </Box>
            <Box
              sx={{
                display: { xs: "none", md: "flex" },
                alignItems: "center",
                fontWeight: 700,
                gap: 0.5,
              }}
            >
              {menuItems.map((item) => (
                <Button color="inherit" key={item.text}>
                  <ScrollLink
                    to={item.to}
                    smooth={true}
                    duration={500}
                    offset={-70}
                  >
                    <p
                      style={{
                        fontFamily: "var(--font-inter), sans-serif",
                        letterSpacing: "0.04em",
                        textTransform: "uppercase",
                        fontSize: "0.72rem",
                        fontWeight: 600,
                      }}
                    >
                      {item.text}
                    </p>
                  </ScrollLink>
                </Button>
              ))}
              <Button
                component="a"
                href="/Usama_Bin_Tahir_Resume_2026.pdf"
                download="Usama_Bin_Tahir_Resume_2026.pdf"
                sx={{
                  ml: 1.5,
                  border: "1px solid rgba(93, 142, 255, 0.5)",
                  color: "var(--text-main)",
                  borderRadius: "999px",
                  px: 2,
                  py: 1,
                  fontSize: "0.72rem",
                  letterSpacing: "0.06em",
                  textTransform: "uppercase",
                  fontFamily: "var(--font-inter), sans-serif",
                  "&:hover": {
                    backgroundColor: "rgba(93, 142, 255, 0.18)",
                    borderColor: "var(--accent)",
                  },
                }}
                startIcon={
                  <DownloadRoundedIcon sx={{ fontSize: "1rem !important" }} />
                }
              >
                Download Resume
              </Button>
            </Box>
          </Toolbar>
        </Container>
      </AppBar>
      <Drawer anchor="left" open={drawerOpen} onClose={toggleDrawer(false)}>
        <Box
          role="presentation"
          onClick={toggleDrawer(false)}
          onKeyDown={toggleDrawer(false)}
          sx={{
            backgroundColor: "#0B0B0B",
            color: "#fff",
            boxShadow: "none",
            fontSize: "16px",
            width: 250,
            borderRight: "1px solid rgba(255,255,255,0.08)",
            fontWeight: 700,
          }}
        >
          <List>
            {menuItems.map((item) => (
              <ListItem button key={item.text}>
                <ScrollLink
                  to={item.to}
                  smooth={true}
                  duration={500}
                  offset={-70}
                  onClick={toggleDrawer(false)}
                >
                  <ListItemText primary={item.text} />
                </ScrollLink>
              </ListItem>
            ))}
            <ListItem
              component="a"
              href="/Usama_Bin_Tahir_Resume_2026.pdf"
              download
              sx={{ mt: 1.5 }}
            >
              <ListItemText primary="Download Resume" />
            </ListItem>
          </List>
        </Box>
      </Drawer>
    </Box>
  );
};

export default ButtonAppBar;
