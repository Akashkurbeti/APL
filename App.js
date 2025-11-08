import React, { useState, useEffect } from "react";
import {
  AppBar, Toolbar, Typography, Button, Box, IconButton, Container, Stack,
  Drawer, List, ListItemButton, ListItemText, Grid, Paper, Link, Card, CardContent,
  CardMedia, CardHeader, Avatar, Tooltip, Table, TableBody, TableCell, TableContainer,
  TableHead, TableRow, Accordion, AccordionSummary, AccordionDetails, Dialog, DialogActions,
  DialogContent, DialogContentText, DialogTitle, TextField, FormControl, InputLabel,
  Select, MenuItem, RadioGroup, FormControlLabel, Radio, Checkbox, Snackbar, Alert,
  Tabs, Tab, useMediaQuery
} from "@mui/material";
import MenuIcon from "@mui/icons-material/Menu";
import FacebookIcon from "@mui/icons-material/Facebook";
import TwitterIcon from "@mui/icons-material/Twitter";
import LinkedInIcon from "@mui/icons-material/LinkedIn";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";
import { useTheme } from "@mui/material/styles";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination, Navigation } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import { motion } from "framer-motion";

// ---- Data ----
const heroImages = [
  "https://coek.dypgroup.edu.in/wp-content/uploads/2017/06/t1538554792_OJmiiK8OlI-1.jpg",
  "https://img.youtube.com/vi/tyijrY4TV-U/0.jpg",
  "https://coek.dypgroup.edu.in/wp-content/uploads/2017/06/IMG-20210827-WA0012.jpg",
];

const departments = [
  { name: "Computer Science", desc: "Innovating technology and AI-driven research.", image: "https://coek.dypgroup.edu.in/wp-content/uploads/2017/06/Lab-1-Final-scaled.jpg" },
  { name: "Mechanical Engineering", desc: "Building machines that move the world.", image: "https://coek.dypgroup.edu.in/wp-content/uploads/2017/06/2-5.jpg" },
  { name: "Electronics & Comm.", desc: "Designing smart systems and communication networks.", image: "https://coek.dypgroup.edu.in/wp-content/uploads/2017/06/5-1-1-1.jpg" },
  { name: "Civil Engineering", desc: "Constructing tomorrow’s infrastructure.", image: "https://coek.dypgroup.edu.in/wp-content/uploads/2017/06/Civil-Lab-scaled.jpg" },
];

const placementData = [
  { company: 'TCS', students: 120, package: '4.5 LPA' },
  { company: 'Infosys', students: 95, package: '4.8 LPA' },
  { company: 'Wipro', students: 80, package: '4.2 LPA' },
  { company: 'Cognizant', students: 75, package: '5.0 LPA' },
];

const faqs = [
  { question: "Does DYPCET provide hostel facilities?", answer: "Yes, separate hostels for boys and girls with modern amenities." },
  { question: "What is the admission process?", answer: "Through Centralized Admission Process (CAP) based on MHT-CET / JEE scores." },
  { question: "Is there a placement cell?", answer: "Yes, an active placement cell that connects students with top companies." },
];

const testimonials = [
  { name: "Priya Deshmukh", role: "Software Engineer, TCS", msg: "The guidance from faculty and projects shaped my career path perfectly!" },
  { name: "Rohit Patil", role: "Mechanical Engineer, Bosch", msg: "Hands-on workshops and internships gave me real industry exposure." },
  { name: "Sneha More", role: "AI Research Intern, Infosys", msg: "DYPCET inspired me to explore AI and data science fields early on." },
];

// ---- Main Component ----
function App() {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("md"));

  const [drawerOpen, setDrawerOpen] = useState(false);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [snackbar, setSnackbar] = useState({ open: false, message: "", severity: "success" });
  const [tabValue, setTabValue] = useState(0);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 1500);
    return () => clearTimeout(timer);
  }, []);

  const handleApply = (e) => {
    e.preventDefault();
    setDialogOpen(false);
    setSnackbar({ open: true, message: "Application Submitted Successfully!", severity: "success" });
  };

  return (
    <Box sx={{ backgroundColor: "#f8fafc" }}>
      {/* NAVBAR */}
      <AppBar
        position="sticky"
        sx={{
          background: "linear-gradient(90deg, #002b5c 0%, #004080 100%)",
          backdropFilter: "blur(6px)",
        }}
      >
        <Toolbar>
          <Typography variant="h6" sx={{ flexGrow: 1, fontWeight: "bold" }}>
            D.Y. Patil College of Engineering & Technology
          </Typography>
          {isMobile ? (
            <IconButton color="inherit" onClick={() => setDrawerOpen(true)}>
              <MenuIcon />
            </IconButton>
          ) : (
            <Stack direction="row" spacing={3}>
              {["Home", "About", "Departments", "Placements", "Life @DYPCET", "Contact"].map((item) => (
                <Button key={item} color="inherit" sx={{
                  "&:hover": { borderBottom: "2px solid white", transition: "0.3s" }
                }}>{item}</Button>
              ))}
              <Button variant="contained" color="secondary" onClick={() => setDialogOpen(true)}>Apply Now</Button>
            </Stack>
          )}
        </Toolbar>
      </AppBar>

      {/* HERO */}
      <Swiper
        modules={[Autoplay, Pagination, Navigation]}
        autoplay={{ delay: 4000 }}
        pagination={{ clickable: true }}
        navigation
        loop
        style={{ width: "100vw", height: "650px" }}
      >
        {heroImages.map((src, i) => (
          <SwiperSlide key={i}>
            <Box sx={{ position: "relative" }}>
              <img src={src} alt="Campus" style={{ width: "100vw", height: "650px", objectFit: "cover" }} />
              <Box sx={{
                position: "absolute", inset: 0, background: "rgba(0,0,0,0.5)",
                display: "flex", flexDirection: "column", justifyContent: "center", alignItems: "center", color: "white"
              }}>
                <motion.div initial={{ opacity: 0, y: 50 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1 }}>
                  <Typography variant="h3" fontWeight="bold">Welcome to DYPCET</Typography>
                  <Typography variant="h6" sx={{ mt: 1, mb: 2 }}>Empowering Future Engineers Since 1984</Typography>
                  <Button variant="contained" color="secondary" onClick={() => setDialogOpen(true)}>Apply Now</Button>
                </motion.div>
              </Box>
            </Box>
          </SwiperSlide>
        ))}
      </Swiper>

      {/* WHY CHOOSE */}
      <Container maxWidth={false} sx={{ py: 10, px: { xs: 3, md: 10 }, backgroundColor: "#ffffff" }}>
        <Typography variant="h4" align="center" fontWeight="bold" gutterBottom>Why Choose DYPCET?</Typography>
        <Grid container spacing={4} justifyContent="center" sx={{ mt: 4 }}>
          {[
            { icon: "🏫", title: "Modern Campus", desc: "Wi-Fi campus, advanced labs, smart classrooms." },
            { icon: "🎓", title: "Academic Excellence", desc: "Expert faculty and research-driven learning." },
            { icon: "💼", title: "Strong Placements", desc: "Top recruiters like TCS, Infosys, and Wipro." },
          ].map((item, i) => (
            <Grid item xs={12} sm={6} md={4} key={i}>
              <motion.div whileHover={{ scale: 1.05 }}>
                <Paper elevation={4} sx={{ p: 4, textAlign: "center", borderRadius: 4 }}>
                  <Typography variant="h2">{item.icon}</Typography>
                  <Typography variant="h6" fontWeight="bold" sx={{ mt: 2 }}>{item.title}</Typography>
                  <Typography color="text.secondary" sx={{ mt: 1 }}>{item.desc}</Typography>
                </Paper>
              </motion.div>
            </Grid>
          ))}
        </Grid>
      </Container>

      {/* DEPARTMENTS */}
      <Container maxWidth={false} sx={{ py: 10, px: { xs: 3, md: 10 }, backgroundColor: "#f0f4f8" }}>
        <Typography variant="h4" align="center" fontWeight="bold" gutterBottom>Departments</Typography>
        <Grid container spacing={4} sx={{ mt: 4 }}>
          {departments.map((dept, i) => (
            <Grid item xs={12} sm={6} md={3} key={i}>
              <motion.div whileHover={{ y: -5 }}>
                <Card sx={{ borderRadius: 3, boxShadow: 4, overflow: "hidden" }}>
                  <CardMedia component="img" height="180" image={dept.image} />
                  <CardContent>
                    <Typography variant="h6" fontWeight="bold">{dept.name}</Typography>
                    <Typography color="text.secondary">{dept.desc}</Typography>
                  </CardContent>
                </Card>
              </motion.div>
            </Grid>
          ))}
        </Grid>
      </Container>

      {/* PLACEMENTS */}
      <Container maxWidth={false} sx={{ py: 10, px: { xs: 3, md: 10 } }}>
        <Typography variant="h4" align="center" fontWeight="bold" gutterBottom>Placement Highlights</Typography>
        <TableContainer component={Paper} sx={{ mt: 3, borderRadius: 3, boxShadow: 3 }}>
          <Table>
            <TableHead>
              <TableRow sx={{ backgroundColor: "#002b5c" }}>
                <TableCell sx={{ color: "white", fontWeight: "bold" }}>Company</TableCell>
                <TableCell align="right" sx={{ color: "white", fontWeight: "bold" }}>Students Placed</TableCell>
                <TableCell align="right" sx={{ color: "white", fontWeight: "bold" }}>Avg. Package</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {placementData.map((row) => (
                <TableRow key={row.company}>
                  <TableCell>{row.company}</TableCell>
                  <TableCell align="right">{row.students}</TableCell>
                  <TableCell align="right">{row.package}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </TableContainer>
      </Container>

      {/* TESTIMONIALS */}
      <Container maxWidth={false} sx={{ py: 10, px: { xs: 3, md: 10 }, backgroundColor: "#f9fafc" }}>
        <Typography variant="h4" align="center" fontWeight="bold" gutterBottom>What Our Alumni Say</Typography>
        <Grid container spacing={4} sx={{ mt: 4 }}>
          {testimonials.map((t, i) => (
            <Grid item xs={12} md={4} key={i}>
              <Paper elevation={3} sx={{ p: 4, borderRadius: 3 }}>
                <Typography color="text.secondary" sx={{ fontStyle: "italic" }}>{t.msg}</Typography>
                <Typography variant="h6" sx={{ mt: 2 }}>{t.name}</Typography>
                <Typography color="text.secondary">{t.role}</Typography>
              </Paper>
            </Grid>
          ))}
        </Grid>
      </Container>

      {/* FAQ */}
      <Container maxWidth={false} sx={{ py: 10, px: { xs: 3, md: 10 }}}>
        <Typography variant="h4" align="center" fontWeight="bold" gutterBottom>FAQs</Typography>
        {faqs.map((faq, i) => (
          <Accordion key={i} sx={{ mt: 2, boxShadow: 2 }}>
            <AccordionSummary expandIcon={<ExpandMoreIcon />}>
              <Typography>{faq.question}</Typography>
            </AccordionSummary>
            <AccordionDetails>
              <Typography color="text.secondary">{faq.answer}</Typography>
            </AccordionDetails>
          </Accordion>
        ))}
      </Container>

      {/* FOOTER */}
      <Box sx={{ backgroundColor: "#002b5c", color: "white", py: 6, textAlign: "center" }}>
        <Typography variant="h6">Follow Us</Typography>
        <Box>
          <IconButton color="inherit"><FacebookIcon /></IconButton>
          <IconButton color="inherit"><TwitterIcon /></IconButton>
          <IconButton color="inherit"><LinkedInIcon /></IconButton>
        </Box>
        <Typography variant="body2" sx={{ mt: 2 }}>© {new Date().getFullYear()} D.Y. Patil College of Engineering & Technology</Typography>
      </Box>

      {/* APPLY DIALOG */}
      <Dialog open={dialogOpen} onClose={() => setDialogOpen(false)}>
        <form onSubmit={handleApply}>
          <DialogTitle>Admission Application</DialogTitle>
          <DialogContent>
            <TextField margin="dense" label="Full Name" fullWidth required />
            <TextField margin="dense" label="Email" fullWidth required />
            <FormControl fullWidth margin="dense">
              <InputLabel>Course</InputLabel>
              <Select required>
                <MenuItem value="CS">Computer Science</MenuItem>
                <MenuItem value="ME">Mechanical</MenuItem>
                <MenuItem value="EC">Electronics</MenuItem>
              </Select>
            </FormControl>
            <FormControlLabel control={<Checkbox required />} label="I agree to terms" />
          </DialogContent>
          <DialogActions>
            <Button onClick={() => setDialogOpen(false)}>Cancel</Button>
            <Button type="submit" variant="contained">Submit</Button>
          </DialogActions>
        </form>
      </Dialog>

      {/* SNACKBAR */}
      <Snackbar open={snackbar.open} autoHideDuration={5000} onClose={() => setSnackbar({ ...snackbar, open: false })}>
        <Alert severity={snackbar.severity}>{snackbar.message}</Alert>
      </Snackbar>
    </Box>
  );
}

export default App;
