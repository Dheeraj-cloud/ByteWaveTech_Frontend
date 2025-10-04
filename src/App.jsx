import React, { useEffect, useMemo, useRef, useState } from "react";
import {
  ThemeProvider,
  createTheme,
  CssBaseline,
  AppBar,
  Toolbar,
  Container,
  Box,
  Typography,
  Button,
  IconButton,
  Grid,
  Paper,
  Stack,
  Snackbar,
  Alert,
  TextField,
  Tooltip,
  Drawer,
  Fade,
} from "@mui/material";
import {
  Brightness4 as DarkModeIcon,
  Brightness7 as LightModeIcon,
  Android as AndroidIcon,
  Apple as AppleIcon,
  Language as WebIcon,
  Psychology as AIIcon,
  Hub as BlockchainIcon,
  Menu as MenuIcon,
} from "@mui/icons-material";
import { motion } from "framer-motion";
import LogoLight from "./assets/bytewave_logo_final.svg";
import LogoDark from "./assets/bytewave_logo_dark_gradient_clean.svg";
import "./index.css";

/* =========================================================
   Interactive Parallax Gradient Background
   ========================================================= */
function GradientParallax() {
  const canvasRef = useRef(null);
  const mouse = useRef({ x: 0, y: 0 });
  const animRef = useRef();

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const colors = [
      [124, 58, 237],
      [20, 184, 166],
      [99, 102, 241],
    ];

    const points = Array.from({ length: 3 }).map((_, i) => ({
      baseX: width / 2 + i * 150 - 150,
      baseY: height / 2,
      angle: Math.random() * Math.PI * 2,
      radius: 200 + Math.random() * 100,
      speed: 0.0015 + Math.random() * 0.0007,
    }));

    const resize = () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };
    window.addEventListener("resize", resize);

    const onMouseMove = (e) => {
      mouse.current.x = e.clientX / width - 0.5;
      mouse.current.y = e.clientY / height - 0.5;
    };
    window.addEventListener("mousemove", onMouseMove);

    const onScroll = () => {
      mouse.current.y = window.scrollY / document.body.scrollHeight - 0.3;
    };
    window.addEventListener("scroll", onScroll);

    const draw = () => {
      ctx.clearRect(0, 0, width, height);
      const grad = ctx.createLinearGradient(0, 0, width, height);
      grad.addColorStop(0, "rgba(124,58,237,0.15)");
      grad.addColorStop(1, "rgba(20,184,166,0.15)");
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, width, height);

      points.forEach((p, i) => {
        p.angle += p.speed;
        const mx = mouse.current.x * 120;
        const my = mouse.current.y * 80;
        const x = width / 2 + Math.sin(p.angle + i) * p.radius + mx;
        const y =
          height / 2 + Math.cos(p.angle + i * 2) * (p.radius * 0.6) + my;
        const gradient = ctx.createRadialGradient(x, y, 0, x, y, 400);
        gradient.addColorStop(
          0,
          `rgba(${colors[i][0]},${colors[i][1]},${colors[i][2]},0.35)`
        );
        gradient.addColorStop(1, "transparent");
        ctx.fillStyle = gradient;
        ctx.beginPath();
        ctx.arc(x, y, 400, 0, Math.PI * 2);
        ctx.fill();
      });
      animRef.current = requestAnimationFrame(draw);
    };
    draw();

    return () => {
      cancelAnimationFrame(animRef.current);
      window.removeEventListener("resize", resize);
      window.removeEventListener("mousemove", onMouseMove);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      style={{
        position: "absolute",
        top: 0,
        left: 0,
        width: "100%",
        height: "100%",
        zIndex: 0,
        opacity: 0.9,
      }}
    />
  );
}

/* =========================================================
   WhatsApp Floating Button
   ========================================================= */
function WhatsAppButton({ phone = "9341622515" }) {
  const waHref = `https://wa.me/${phone}?text=${encodeURIComponent(
    "Hi ByteWave — I want to discuss a project"
  )}`;
  return (
    <Tooltip title="Chat with us on WhatsApp" arrow>
      <a
        href={waHref}
        target="_blank"
        rel="noopener noreferrer"
        style={{
          position: "fixed",
          right: 22,
          bottom: 22,
          width: 64,
          height: 64,
          borderRadius: "50%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "linear-gradient(180deg,#25D366 0%,#128C7E 100%)",
          boxShadow: "0 12px 30px rgba(0,0,0,0.4)",
          zIndex: 9999,
          animation: "pulse-whatsapp 2.4s infinite",
        }}
      >
        <img
          src="https://upload.wikimedia.org/wikipedia/commons/6/6b/WhatsApp.svg"
          alt="WhatsApp"
          style={{ width: 34, filter: "brightness(0) invert(1)" }}
        />
      </a>
    </Tooltip>
  );
}

/* =========================================================
   Main App Component
   ========================================================= */
export default function App() {
  const [mode, setMode] = useState("dark");
  const [snackOpen, setSnackOpen] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);

  const theme = useMemo(
    () =>
      createTheme({
        palette: {
          mode,
          primary: { main: "#7c3aed" },
          secondary: { main: "#14b8a6" },
          ...(mode === "dark"
            ? {
                background: { default: "#0b0b12", paper: "#121625" },
                text: { primary: "#fff", secondary: "#b7c4d3" },
              }
            : {
                background: { default: "#fff", paper: "#f9fafc" },
                text: { primary: "#111", secondary: "#444" },
              }),
        },
        typography: {
          fontFamily: "'Inter', sans-serif",
          h2: { fontWeight: 800 },
          button: { textTransform: "none", fontWeight: 700 },
        },
      }),
    [mode]
  );

  const handleContact = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    await new Promise((r) => setTimeout(r, 800));
    setSubmitting(false);
    setSnackOpen(true);
    e.target.reset();
  };

  const scrollToSection = (id) => {
    const section = document.getElementById(id);
    if (section) {
      const yOffset = -80;
      const y = section.getBoundingClientRect().top + window.scrollY + yOffset;
      window.scrollTo({ top: y, behavior: "smooth" });
    }
  };

  const services = [
    {
      name: "AI & MLOps",
      desc: "Production-grade pipelines and automation.",
      icon: <AIIcon />,
    },
    {
      name: "Blockchain & Security",
      desc: "Smart contracts and decentralized systems.",
      icon: <BlockchainIcon />,
    },
    {
      name: "Cloud & DevOps",
      desc: "Cloud-native architecture, CI/CD, and scaling.",
      icon: <AppleIcon />,
    },
    {
      name: "Mobile Apps",
      desc: "Cross-platform, lightning-fast mobile apps.",
      icon: <AndroidIcon />,
    },
    {
      name: "Web & APIs",
      desc: "Modern full-stack web systems built to scale.",
      icon: <WebIcon />,
    },
  ];

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <Box sx={{ position: "relative", minHeight: "100vh" }}>
        <GradientParallax />
        <Box sx={{ position: "relative", zIndex: 2 }}>
          {/* NAVBAR */}
          <AppBar
            position="fixed"
            elevation={0}
            color="transparent"
            sx={{
              backdropFilter: "blur(10px)",
              borderBottom: "1px solid rgba(255,255,255,0.05)",
            }}
          >
            <Toolbar sx={{ justifyContent: "space-between" }}>
              <Stack direction="row" alignItems="center" spacing={2}>
                <Fade in={true} timeout={500}>
                  <img
                    src={mode === "dark" ? LogoDark : LogoLight}
                    alt="ByteWave"
                    style={{
                      height: 40,
                      transition: "filter 0.4s ease, opacity 0.4s ease",
                      filter:
                        mode === "dark"
                          ? "drop-shadow(0 0 6px rgba(124,58,237,0.6))"
                          : "none",
                    }}
                  />
                </Fade>
                <Typography
                  variant="subtitle2"
                  sx={{
                    color: "text.secondary",
                    fontWeight: 600,
                    letterSpacing: "0.5px",
                  }}
                >
                  ByteWave Techno Solutions
                </Typography>
              </Stack>

              {/* Desktop Menu */}
              <Stack
                direction="row"
                alignItems="center"
                spacing={2}
                sx={{ display: { xs: "none", sm: "flex" } }}
              >
                <Button
                  onClick={() => scrollToSection("services")}
                  color="inherit"
                >
                  Services
                </Button>
                <Button
                  onClick={() => scrollToSection("contact")}
                  color="inherit"
                >
                  Contact
                </Button>
                <IconButton
                  onClick={() => setMode(mode === "dark" ? "light" : "dark")}
                  size="small"
                >
                  {mode === "dark" ? <LightModeIcon /> : <DarkModeIcon />}
                </IconButton>
              </Stack>

              {/* Mobile Hamburger Menu */}
              <Box sx={{ display: { xs: "flex", sm: "none" } }}>
                <IconButton
                  edge="end"
                  color="inherit"
                  onClick={() => setDrawerOpen(true)}
                  size="large"
                >
                  <MenuIcon />
                </IconButton>
              </Box>
            </Toolbar>
          </AppBar>

          {/* Mobile Drawer */}
          <Drawer
            anchor="right"
            open={drawerOpen}
            onClose={() => setDrawerOpen(false)}
            PaperProps={{
              sx: {
                width: 230,
                background:
                  mode === "dark"
                    ? "rgba(18, 22, 37, 0.95)"
                    : "rgba(255,255,255,0.95)",
                backdropFilter: "blur(10px)",
              },
            }}
          >
            <Box sx={{ p: 3 }}>
              <Stack spacing={2}>
                <Button
                  onClick={() => {
                    scrollToSection("services");
                    setDrawerOpen(false);
                  }}
                >
                  Services
                </Button>
                <Button
                  onClick={() => {
                    scrollToSection("contact");
                    setDrawerOpen(false);
                  }}
                >
                  Contact
                </Button>
                <Button
                  onClick={() => {
                    setMode(mode === "dark" ? "light" : "dark");
                    setDrawerOpen(false);
                  }}
                >
                  Toggle {mode === "dark" ? "Light" : "Dark"} Mode
                </Button>
              </Stack>
            </Box>
          </Drawer>

          {/* HERO SECTION */}
          <motion.div
            id="hero"
            initial={{ opacity: 0, y: 80 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 1 }}
            viewport={{ once: true }}
            style={{
              minHeight: "100vh",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              textAlign: "center",
              color: "white",
              paddingTop: "90px",
              paddingLeft: "1rem",
              paddingRight: "1rem",
            }}
          >
            <Container maxWidth="lg">
              <Typography
                variant="h2"
                sx={{
                  mb: 2,
                  fontSize: {
                    xs: "2rem",
                    sm: "2.8rem",
                    md: "3.5rem",
                    lg: "4rem",
                  },
                  background: "linear-gradient(90deg,#9F7AEA,#5DE1E6)",
                  backgroundClip: "text",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                }}
              >
                Engineering Intelligence for Tomorrow
              </Typography>
              <Typography
                variant="h6"
                sx={{
                  mb: 4,
                  fontSize: { xs: "0.95rem", sm: "1.05rem", md: "1.15rem" },
                  lineHeight: 1.6,
                  px: { xs: 1, md: 6 },
                  color: "#d9e3f0",
                }}
              >
                Empowering startups & enterprises through AI, Blockchain, and
                scalable cloud systems.
              </Typography>
              <Stack
                direction={{ xs: "column", sm: "row" }}
                justifyContent="center"
                spacing={2}
                sx={{ mt: 3 }}
              >
                <Button
                  variant="contained"
                  size="large"
                  sx={{ width: { xs: "100%", sm: "auto" }, py: 1.3 }}
                  onClick={() => scrollToSection("contact")}
                >
                  Get in Touch
                </Button>
                <Button
                  variant="outlined"
                  size="large"
                  sx={{ width: { xs: "100%", sm: "auto" }, py: 1.3 }}
                  onClick={() => scrollToSection("services")}
                >
                  Explore Services
                </Button>
              </Stack>
            </Container>
          </motion.div>

          {/* SERVICES SECTION */}
          <Box
            id="services"
            sx={{ py: { xs: 6, md: 10 }, px: { xs: 2, md: 0 } }}
          >
            <Container maxWidth="lg">
              <Typography
                variant="h3"
                align="center"
                sx={{
                  fontSize: { xs: "1.8rem", sm: "2.2rem", md: "2.8rem" },
                  mb: 4,
                }}
              >
                Our Expertise
              </Typography>
              <Grid
                container
                spacing={{ xs: 3, sm: 4, md: 5 }}
                justifyContent="center"
              >
                {services.map((s, i) => (
                  <Grid item xs={12} sm={6} md={4} key={i}>
                    <Paper
                      elevation={6}
                      sx={{
                        p: { xs: 2.5, md: 3 },
                        textAlign: "center",
                        background: "rgba(255,255,255,0.05)",
                        backdropFilter: "blur(10px)",
                        borderRadius: 3,
                        border: "1px solid rgba(124,58,237,0.2)",
                        height: "100%",
                      }}
                    >
                      <Box
                        color="primary.main"
                        fontSize={{ xs: 36, md: 42 }}
                        mb={1}
                      >
                        {s.icon}
                      </Box>
                      <Typography
                        variant="h6"
                        sx={{
                          fontSize: { xs: "1.1rem", md: "1.25rem" },
                          mb: 1,
                        }}
                      >
                        {s.name}
                      </Typography>
                      <Typography
                        variant="body2"
                        sx={{
                          fontSize: { xs: "0.95rem", md: "1rem" },
                        }}
                        color="text.secondary"
                      >
                        {s.desc}
                      </Typography>
                    </Paper>
                  </Grid>
                ))}
              </Grid>
            </Container>
          </Box>

          {/* CONTACT SECTION */}
          <Box
            id="contact"
            sx={{ py: { xs: 6, md: 10 }, px: { xs: 2, md: 0 } }}
          >
            <Container maxWidth="sm" sx={{ textAlign: "center" }}>
              <Typography
                variant="h4"
                sx={{ fontSize: { xs: "1.6rem", md: "2.2rem" }, mb: 2 }}
              >
                Let's Build Together
              </Typography>
              <Typography
                variant="body2"
                sx={{ color: "text.secondary", mb: { xs: 3, md: 4 } }}
              >
                Tell us about your idea — we’ll help make it real.
              </Typography>
              <Box component="form" onSubmit={handleContact}>
                <Stack spacing={2}>
                  <TextField name="name" label="Your Name" required fullWidth />
                  <TextField
                    name="email"
                    label="Email"
                    type="email"
                    required
                    fullWidth
                  />
                  <TextField
                    name="message"
                    label="Message"
                    rows={4}
                    multiline
                    required
                    fullWidth
                  />
                  <Button
                    type="submit"
                    variant="contained"
                    size="large"
                    sx={{ py: 1.3 }}
                    disabled={submitting}
                  >
                    {submitting ? "Sending…" : "Send Message"}
                  </Button>
                </Stack>
              </Box>
            </Container>
          </Box>

          {/* FOOTER */}
          <Box
            component="footer"
            sx={{
              py: 6,
              textAlign: "center",
              borderTop: "1px solid rgba(255,255,255,0.08)",
            }}
          >
            <Container maxWidth="lg">
              <img
                src={mode === "dark" ? LogoDark : LogoLight}
                alt="ByteWave"
                style={{
                  height: 28,
                  marginBottom: 8,
                  transition: "opacity 0.5s ease-in-out",
                }}
              />
              <Typography variant="body2" color="text.secondary">
                © {new Date().getFullYear()} ByteWave Techno Solutions
              </Typography>
            </Container>
          </Box>
        </Box>

        {/* Snackbar */}
        <Snackbar
          open={snackOpen}
          autoHideDuration={6000}
          onClose={() => setSnackOpen(false)}
          anchorOrigin={{ vertical: "bottom", horizontal: "center" }}
        >
          <Alert severity="success" onClose={() => setSnackOpen(false)}>
            Thanks — we received your message.
          </Alert>
        </Snackbar>

        {/* Floating WhatsApp */}
        <WhatsAppButton phone="9341622515" />
      </Box>
    </ThemeProvider>
  );
}
