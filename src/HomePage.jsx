import React from "react";
import { Link } from "react-router-dom";
import {
  Typography,
  Button,
  Box,
  Container,
  Grid,
  IconButton,
  Stack,
} from "@mui/material";
import WhatsAppIcon from "@mui/icons-material/WhatsApp";
import FacebookIcon from "@mui/icons-material/Facebook";
import profileImg from "./assets/omar-profile.png";

const socialLinks = [
  {
    name: "WhatsApp",
    href: "https://wa.me/201212263192",
    icon: <WhatsAppIcon />,
  },
  {
    name: "Facebook",
    href: "https://www.facebook.com/profile.php?id=100084918768918&locale=ar_AR",
    icon: <FacebookIcon />,
  },
];

export default function HomePage() {
  return (
    <Box
      sx={{
        position: "relative",
        minHeight: { xs: "auto", md: "calc(100dvh - 80px)" },
        display: "flex",
        alignItems: "center",
        overflow: "hidden",
        background: `
          radial-gradient(circle at 68% 45%, rgba(40, 21, 13, 0.92) 0%, rgba(24, 13, 9, 0.78) 42%, rgba(12, 8, 5, 0.98) 88%),
          linear-gradient(135deg, #0C0805 0%, #28150D 48%, #180D09 78%, #0C0805 100%)
        `,
        py: { xs: 3, md: 2 },
      }}
    >
      {/* لمسة تدرج نبيتي واسعة تدمج أجزاء الصفحة ببعض */}
      <Box
        sx={{
          position: "absolute",
          inset: 0,
          pointerEvents: "none",
          background:
            "linear-gradient(to bottom, rgba(12, 8, 5, 0.72) 0%, rgba(40, 21, 13, 0.18) 35%, rgba(24, 13, 9, 0.35) 75%, #0C0805 100%)",
          zIndex: 0,
        }}
      />

      <Container maxWidth="lg" sx={{ position: "relative", zIndex: 1 }}>
        <Grid container spacing={3} alignItems="center">
          <Grid item xs={12} md={6}>
            <Typography
              variant="subtitle2"
              sx={{
                color: "#CAA378",
                letterSpacing: "0.14em",
                textTransform: "uppercase",
                fontWeight: 600,
                mb: 0.75,
              }}
            >
              [ OMAR MOHAMED ]
            </Typography>

            <Typography
              variant="h2"
              sx={{
                fontWeight: 800,
                fontSize: { xs: "2.2rem", md: "3.2rem" },
                color: "#DFD1C2",
                mb: 1.5,
                lineHeight: 1.12,
              }}
            >
              Frontend Developer
            </Typography>

            <Typography
              variant="body1"
              sx={{
                color: "rgba(223, 209, 194, 0.8)",
                mb: 2.5,
                maxWidth: 460,
                lineHeight: 1.6,
              }}
            >
              Crafting responsive interfaces and modern React web applications.
            </Typography>

            <Stack direction="row" spacing={1.5} sx={{ mb: 2.5 }}>
              {socialLinks.map((social) => (
                <IconButton
                  key={social.name}
                  component="a"
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.name}
                  title={social.name}
                  sx={{
                    border: "1px solid rgba(202, 163, 120, 0.35)",
                    color: "#DFD1C2",
                    bgcolor: "rgba(12, 8, 5, 0.65)",
                    width: 38,
                    height: 38,
                    borderRadius: "6px",
                    transition: "0.3s",
                    "&:hover": {
                      borderColor: "#CAA378",
                      color: "#0C0805",
                      bgcolor: "#CAA378",
                    },
                  }}
                >
                  {social.icon}
                </IconButton>
              ))}
            </Stack>

            <Stack direction="row" spacing={2} sx={{ mb: 3.5 }}>
              <Button
                component={Link}
                to="/contact"
                variant="contained"
                sx={{
                  px: 3.5,
                  py: 1.1,
                  borderRadius: "4px",
                  bgcolor: "#CAA378",
                  color: "#0C0805",
                  fontWeight: 700,
                  fontSize: "0.95rem",
                  boxShadow: "none",
                  "&:hover": {
                    bgcolor: "#DFD1C2",
                    boxShadow: "none",
                  },
                }}
              >
                Hire Me
              </Button>

              <Button
                component={Link}
                to="/portfolio"
                variant="outlined"
                sx={{
                  px: 3.5,
                  py: 1.1,
                  borderRadius: "4px",
                  borderColor: "rgba(223, 209, 194, 0.35)",
                  color: "#DFD1C2",
                  fontWeight: 600,
                  fontSize: "0.95rem",
                  "&:hover": {
                    borderColor: "#CAA378",
                    bgcolor: "rgba(202, 163, 120, 0.1)",
                  },
                }}
              >
                Portfolio
              </Button>
            </Stack>

            <Box
              sx={{
                bgcolor: "rgba(12, 8, 5, 0.72)",
                border: "1px solid rgba(202, 163, 120, 0.25)",
                borderRadius: "8px",
                p: 2,
                display: "inline-flex",
                alignItems: "center",
                gap: { xs: 2, sm: 3.5 },
              }}
            >
              <Box>
                <Typography variant="h6" color="#DFD1C2" fontWeight={700}>
                  2+
                </Typography>
                <Typography variant="body2" color="#CAA378">
                  Experiences
                </Typography>
              </Box>

              <Box
                sx={{
                  width: "1px",
                  height: "36px",
                  bgcolor: "rgba(202, 163, 120, 0.25)",
                }}
              />

              <Box>
                <Typography variant="h6" color="#DFD1C2" fontWeight={700}>
                  15+
                </Typography>
                <Typography variant="body2" color="#CAA378">
                  Project done
                </Typography>
              </Box>

              <Box
                sx={{
                  width: "1px",
                  height: "36px",
                  bgcolor: "rgba(202, 163, 120, 0.25)",
                }}
              />

              <Box>
                <Typography variant="h6" color="#DFD1C2" fontWeight={700}>
                  10+
                </Typography>
                <Typography variant="body2" color="#CAA378">
                  Happy Clients
                </Typography>
              </Box>
            </Box>
          </Grid>

          <Grid
            item
            xs={12}
            md={6}
            sx={{ display: "flex", justifyContent: "center" }}
          >
            <Box
              sx={{
                position: "relative",
                width: { xs: 300, sm: 390, md: 430 },
                height: { xs: 330, sm: 410, md: 440 },
                display: "flex",
                alignItems: "flex-end",
                justifyContent: "center",
              }}
            >
              <Box
                component="img"
                src={profileImg}
                alt="Omar Mohamed"
                sx={{
                  width: "100%",
                  height: "100%",
                  objectFit: "cover",
                  objectPosition: "center top",
                  display: "block",
                  WebkitMaskImage:
                    "linear-gradient(to bottom, rgba(0,0,0,1) 64%, rgba(0,0,0,0) 100%), radial-gradient(ellipse 82% 88% at 50% 45%, rgba(0,0,0,1) 62%, rgba(0,0,0,0) 100%)",
                  WebkitMaskComposite: "source-in",
                  maskImage:
                    "linear-gradient(to bottom, rgba(0,0,0,1) 64%, rgba(0,0,0,0) 100%), radial-gradient(ellipse 82% 88% at 50% 45%, rgba(0,0,0,1) 62%, rgba(0,0,0,0) 100%)",
                  maskComposite: "intersect",
                }}
              />
            </Box>
          </Grid>
        </Grid>
      </Container>
    </Box>
  );
}
