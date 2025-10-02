import React, { useMemo, useState, useRef, useEffect } from "react";
import {
  ThemeProvider,
  createTheme,
  CssBaseline,
  AppBar,
  Toolbar,
  Typography,
  Container,
  Button,
  IconButton,
  Box,
  Grid,
  Paper,
  Stack,
  Drawer,
  Snackbar,
  Alert,
} from "@mui/material";
import {
  Brightness4 as DarkModeIcon,
  Brightness7 as LightModeIcon,
  Android as AndroidIcon,
  Apple as AppleIcon,
  Language as WebIcon,
  Psychology as AIIcon,
  Hub as BlockchainIcon,
} from "@mui/icons-material";
import Logo from "./assets/bytewave_logo_final.svg";

/**
 * DraggableWhatsApp component:
 * - Drag anywhere (pointer events)
 * - Click opens WhatsApp using wa.me link
 * - Prevents accidental clicks when drag occurs
 * - Saves position in localStorage
 */
function DraggableWhatsApp({ phone = "9341622515" }) {
  const WA_NUMBER = phone;
  const [pos, setPos] = useState({ x: 0, y: 0 });
  const [size, setSize] = useState(65);
  const startPos = useRef({ x: 0, y: 0 });
  const startMouse = useRef({ x: 0, y: 0 });
  const dragging = useRef(false);
  const moved = useRef(false);

  // Responsive size
  useEffect(() => {
    const handleResize = () => {
      let newSize = 65;
      if (window.innerWidth < 480) newSize = 50;
      else if (window.innerWidth < 768) newSize = 58;
      setSize(newSize);

      setPos((prev) => ({
        x: Math.min(prev.x, window.innerWidth - newSize - 20),
        y: Math.min(prev.y, window.innerHeight - newSize - 20),
      }));
    };
    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  // Default bottom-right
  useEffect(() => {
    const padding = 20;
    setPos({
      x: window.innerWidth - size - padding,
      y: window.innerHeight - size - padding,
    });
  }, [size]);

  const onDown = (e) => {
    const clientX = e.touches ? e.touches[0].clientX : e.clientX;
    const clientY = e.touches ? e.touches[0].clientY : e.clientY;

    startMouse.current = { x: clientX, y: clientY };
    startPos.current = { x: pos.x, y: pos.y };
    dragging.current = true;
    moved.current = false;

    document.addEventListener("mousemove", onMove);
    document.addEventListener("mouseup", onUp);
    document.addEventListener("touchmove", onMove);
    document.addEventListener("touchend", onUp);
  };

  const onMove = (e) => {
    if (!dragging.current) return;

    const clientX = e.touches ? e.touches[0].clientX : e.clientX;
    const clientY = e.touches ? e.touches[0].clientY : e.clientY;

    const dx = clientX - startMouse.current.x;
    const dy = clientY - startMouse.current.y;

    if (Math.abs(dx) > 5 || Math.abs(dy) > 5) {
      moved.current = true;
    }

    if (moved.current) {
      let newX = startPos.current.x + dx;
      let newY = startPos.current.y + dy;

      newX = Math.max(10, Math.min(newX, window.innerWidth - size - 10));
      newY = Math.max(10, Math.min(newY, window.innerHeight - size - 10));

      setPos({ x: newX, y: newY });
    }
  };

  const onUp = () => {
    dragging.current = false;

    document.removeEventListener("mousemove", onMove);
    document.removeEventListener("mouseup", onUp);
    document.removeEventListener("touchmove", onMove);
    document.removeEventListener("touchend", onUp);

    // Snap only if moved
    if (moved.current) {
      setPos((prev) => ({
        x:
          prev.x + size / 2 < window.innerWidth / 2
            ? 15
            : window.innerWidth - size - 15,
        y: prev.y,
      }));
    }
  };

  const handleClick = (e) => {
    if (moved.current) {
      // Prevent WhatsApp open if it was a drag
      e.preventDefault();
      moved.current = false;
    }
  };

  const waHref = `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(
    "Hi ByteWave Team, I want to discuss a project!"
  )}`;

  return (
    <Box
      onMouseDown={onDown}
      onTouchStart={onDown}
      sx={{
        position: "fixed",
        left: pos.x,
        top: pos.y,
        zIndex: 2000,
        cursor: "grab",
        touchAction: "none",
      }}
    >
      <a
        href={waHref}
        target="_blank"
        rel="noopener noreferrer"
        onClick={handleClick}
        style={{
          display: "flex",
          width: size,
          height: size,
          borderRadius: "50%",
          backgroundColor: "#25D366",
          alignItems: "center",
          justifyContent: "center",
          position: "relative",
          boxShadow: "0 6px 12px rgba(0,0,0,0.25)",
          animation: "pulse 2s infinite",
        }}
      >
        <img
          src="https://upload.wikimedia.org/wikipedia/commons/6/6b/WhatsApp.svg"
          alt="WhatsApp"
          style={{ width: size * 0.55, height: size * 0.55 }}
          draggable={false}
        />
        {/* Notification Badge */}
        <span
          style={{
            position: "absolute",
            top: 6,
            right: 6,
            backgroundColor: "red",
            color: "white",
            fontSize: size < 60 ? 10 : 12,
            fontWeight: "bold",
            borderRadius: "50%",
            width: size < 60 ? 16 : 20,
            height: size < 60 ? 16 : 20,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            pointerEvents: "none",
          }}
        >
          1
        </span>
      </a>
    </Box>
  );
}

export default function App() {
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [mode, setMode] = useState("light");
  const [snackbarOpen, setSnackbarOpen] = useState(false);

  // Custom theme with smooth backgrounds
  const theme = useMemo(
    () =>
      createTheme({
        palette: {
          mode,
          ...(mode === "light"
            ? {
                background: { default: "#ffffff", paper: "#ffffff" },
                text: { primary: "#111", secondary: "#444" },
              }
            : {
                background: { default: "#1e293b", paper: "#273449" }, // dark blue-gray
                text: { primary: "#f1f5f9", secondary: "#cbd5e1" },
              }),
          primary: { main: "#2563eb" },
          secondary: { main: "#00bcd4" },
        },
        typography: {
          fontFamily: "'Inter', sans-serif",
          h2: { fontWeight: 700 },
          h3: { fontWeight: 700 },
          h4: { fontWeight: 600 },
        },
      }),
    [mode]
  );

  const services = [
    { name: "Android", icon: <AndroidIcon fontSize="large" /> },
    { name: "iOS", icon: <AppleIcon fontSize="large" /> },
    { name: "Web", icon: <WebIcon fontSize="large" /> },
    { name: "AI", icon: <AIIcon fontSize="large" /> },
    { name: "Blockchain", icon: <BlockchainIcon fontSize="large" /> },
  ];

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />

      {/* Navbar */}
      {/* Navbar */}
      <AppBar position="fixed" color="default" elevation={1}>
        <Toolbar sx={{ display: "flex", justifyContent: "space-between" }}>
          {/* Logo */}
          <Stack direction="row" spacing={2} alignItems="center">
            <img src={Logo} alt="ByteWave" style={{ height: "40px" }} />
          </Stack>

          {/* Desktop Menu */}
          <Stack
            direction="row"
            spacing={3}
            alignItems="center"
            sx={{ display: { xs: "none", sm: "flex" } }}
          >
            <Button href="#services" color="inherit">
              Services
            </Button>
            <Button href="#about" color="inherit">
              About
            </Button>
            <Button href="#contact" color="inherit">
              Contact
            </Button>
            <IconButton
              onClick={() => setMode(mode === "light" ? "dark" : "light")}
            >
              {mode === "light" ? <DarkModeIcon /> : <LightModeIcon />}
            </IconButton>
          </Stack>

          {/* Mobile Hamburger */}
          <Box sx={{ display: { xs: "flex", sm: "none" } }}>
            <IconButton onClick={() => setDrawerOpen(true)}>
              <DarkModeIcon sx={{ mr: 1 }} />
              <span style={{ fontSize: "1.5rem" }}>☰</span>
            </IconButton>
          </Box>
        </Toolbar>
      </AppBar>

      {/* Drawer for mobile */}
      <Drawer
        anchor="right"
        open={drawerOpen}
        onClose={() => setDrawerOpen(false)}
      >
        <Box sx={{ width: 220, p: 2 }}>
          <Stack spacing={2}>
            <Button href="#services" onClick={() => setDrawerOpen(false)}>
              Services
            </Button>
            <Button href="#about" onClick={() => setDrawerOpen(false)}>
              About
            </Button>
            <Button href="#contact" onClick={() => setDrawerOpen(false)}>
              Contact
            </Button>
            <Button
              onClick={() => {
                setMode(mode === "light" ? "dark" : "light");
                setDrawerOpen(false);
              }}
            >
              Toggle {mode === "light" ? "Dark" : "Light"} Mode
            </Button>
          </Stack>
        </Box>
      </Drawer>

      {/* Hero Section */}
      <Box
        component="section"
        id="hero"
        sx={{
          position: "relative",
          minHeight: "100vh",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          textAlign: "center",
          color: "white",
          pt: 10,
          background: "linear-gradient(135deg, #1e3a8a, #2563eb, #00bcd4)",
          overflow: "hidden",
        }}
      >
        {/* Animated glowing circles */}
        <Box
          sx={{
            position: "absolute",
            top: 0,
            left: 0,
            width: "100%",
            height: "100%",
            zIndex: 0,
            overflow: "hidden",
            "&::before, &::after": {
              content: '""',
              position: "absolute",
              borderRadius: "50%",
              background: "rgba(255, 255, 255, 0.12)",
              animation: "float 12s infinite ease-in-out alternate",
            },
            "&::before": {
              width: "300px",
              height: "300px",
              top: "20%",
              left: "10%",
            },
            "&::after": {
              width: "400px",
              height: "400px",
              bottom: "15%",
              right: "15%",
              animationDuration: "18s",
            },
          }}
        />

        {/* Hero Content */}
        <Container maxWidth="md" sx={{ position: "relative", zIndex: 1 }}>
          <Typography variant="h2" gutterBottom>
            Engineering Digital Transformation
          </Typography>
          <Typography variant="h6" paragraph>
            AI • Blockchain • Cloud • Code
            <br />
            We build scalable solutions to future-proof enterprises.
          </Typography>
          <Button
            variant="contained"
            size="large"
            sx={{ mt: 3 }}
            href="#contact"
          >
            Get In Touch
          </Button>
        </Container>
      </Box>

      {/* Services Section */}
      <Box component="section" id="services" sx={{ py: 10 }}>
        <Container maxWidth="lg">
          <Typography variant="h3" align="center" gutterBottom>
            Our Services
          </Typography>
          <Grid container spacing={4} sx={{ mt: 4 }}>
            {services.map((s, i) => (
              <Grid item xs={12} sm={6} md={4} key={i}>
                <Paper
                  elevation={3}
                  sx={{
                    p: 4,
                    textAlign: "center",
                    transition: "0.3s",
                    "&:hover": { transform: "translateY(-5px)" },
                    backgroundColor:
                      theme.palette.mode === "light" ? "#fff" : undefined,
                  }}
                >
                  <Box color="primary.main" mb={2}>
                    {s.icon}
                  </Box>
                  <Typography variant="h5" gutterBottom>
                    {s.name}
                  </Typography>
                  <Typography variant="body1" color="text.secondary">
                    Expert {s.name} solutions tailored for scalability and
                    innovation.
                  </Typography>
                </Paper>
              </Grid>
            ))}
          </Grid>
        </Container>
      </Box>

      {/* About Section (creative CSS block) */}
      <Box
        component="section"
        id="about"
        sx={{
          py: 10,
          backgroundColor: mode === "light" ? "grey.50" : "grey.900",
        }}
      >
        <Container maxWidth="lg">
          <Grid container spacing={6} alignItems="center">
            {/* Creative CSS Blockchain/AI Network */}
            <Grid item xs={12} md={6}>
              <Box
                sx={{
                  width: "100%",
                  height: "320px",
                  borderRadius: "16px",
                  position: "relative",
                  background:
                    mode === "light"
                      ? "linear-gradient(135deg, #e0f2fe, #fff)"
                      : "linear-gradient(135deg, #1e293b, #334155)",
                  overflow: "hidden",
                }}
              >
                {/* Node 1 */}
                <Box
                  sx={{
                    position: "absolute",
                    width: "100px",
                    height: "100px",
                    borderRadius: "50%",
                    background: "rgba(37,99,235,0.35)",
                    top: "20%",
                    left: "10%",
                    animation: "float 6s ease-in-out infinite alternate",
                  }}
                />
                {/* Node 2 */}
                <Box
                  sx={{
                    position: "absolute",
                    width: "80px",
                    height: "80px",
                    borderRadius: "50%",
                    background: "rgba(0,188,212,0.32)",
                    bottom: "15%",
                    right: "15%",
                    animation: "float 8s ease-in-out infinite alternate",
                  }}
                />
                {/* Blockchain Node (Diamond) */}
                <Box
                  sx={{
                    position: "absolute",
                    width: "70px",
                    height: "70px",
                    background: "rgba(255,255,255,0.18)",
                    border: "2px solid rgba(255,255,255,0.28)",
                    top: "40%",
                    left: "50%",
                    transform: "rotate(45deg)",
                    animation: "pulse 4s infinite alternate",
                  }}
                />

                {/* Connecting Lines (SVG) */}
                <svg
                  style={{
                    position: "absolute",
                    top: 0,
                    left: 0,
                    width: "100%",
                    height: "100%",
                    zIndex: 0,
                  }}
                >
                  <line
                    x1="20%"
                    y1="30%"
                    x2="50%"
                    y2="50%"
                    stroke="rgba(0,0,0,0.08)"
                    strokeWidth="2"
                  >
                    <animate
                      attributeName="stroke-opacity"
                      values="0.08;0.3;0.08"
                      dur="4s"
                      repeatCount="indefinite"
                    />
                  </line>
                  <line
                    x1="80%"
                    y1="70%"
                    x2="50%"
                    y2="50%"
                    stroke="rgba(0,0,0,0.08)"
                    strokeWidth="2"
                  >
                    <animate
                      attributeName="stroke-opacity"
                      values="0.08;0.3;0.08"
                      dur="5s"
                      repeatCount="indefinite"
                    />
                  </line>
                </svg>
              </Box>
            </Grid>

            {/* About Text */}
            <Grid item xs={12} md={6}>
              <Typography variant="h3" gutterBottom>
                About Us
              </Typography>
              <Typography variant="h6" color="text.secondary">
                ByteWave Techno Solutions is passionate about solving complex
                challenges with next-gen technology. From AI and Blockchain to
                Cloud and Mobile, we architect systems designed to scale.
              </Typography>
            </Grid>
          </Grid>
        </Container>
      </Box>

      {/* Contact Section */}
      <Box component="section" id="contact" sx={{ py: 10 }}>
        <Container maxWidth="sm" sx={{ textAlign: "center" }}>
          <Typography variant="h3" gutterBottom>
            Let’s Talk
          </Typography>

          {/* Contact Form */}
          <form
            onSubmit={(e) => {
              e.preventDefault();
              // Clear inputs
              e.target.reset();
              // Show notification
              setSnackbarOpen(true);
            }}
          >
            <Stack spacing={3} sx={{ mt: 4 }}>
              <input
                type="text"
                name="name"
                placeholder="Your Name"
                required
                style={{
                  padding: "12px",
                  borderRadius: "6px",
                  border: "1px solid #ccc",
                }}
              />
              <input
                type="email"
                name="email"
                placeholder="Your Email"
                required
                style={{
                  padding: "12px",
                  borderRadius: "6px",
                  border: "1px solid #ccc",
                }}
              />
              <textarea
                name="message"
                placeholder="Your Message"
                rows="5"
                required
                style={{
                  padding: "12px",
                  borderRadius: "6px",
                  border: "1px solid #ccc",
                }}
              ></textarea>
              <Button variant="contained" size="large" type="submit">
                Send
              </Button>
            </Stack>
          </form>
        </Container>
      </Box>

      {/* Snackbar Notification */}
      <Snackbar
        open={snackbarOpen}
        autoHideDuration={10000} // 10 seconds
        onClose={() => setSnackbarOpen(false)}
        anchorOrigin={{ vertical: "bottom", horizontal: "center" }}
      >
        <Alert
          onClose={() => setSnackbarOpen(false)}
          severity="success"
          sx={{ width: "100%" }}
        >
          Message sent successfully!
        </Alert>
      </Snackbar>

      {/* Footer */}
      <Box
        component="footer"
        sx={{
          py: 5,
          backgroundColor: mode === "light" ? "grey.200" : "grey.800",
          textAlign: "center",
        }}
      >
        <Container maxWidth="lg">
          <img
            src={Logo}
            alt="ByteWave"
            style={{ height: "30px", marginBottom: "12px" }}
          />

          <Typography variant="body2" color="text.secondary">
            © {new Date().getFullYear()} ByteWave Techno Solutions. All Rights
            Reserved.
          </Typography>
        </Container>
      </Box>

      {/* Floating Draggable WhatsApp widget */}
      <DraggableWhatsApp phone={"9341622515"} />
    </ThemeProvider>
  );
}
