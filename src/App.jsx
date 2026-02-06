/* eslint-disable react-hooks/purity */
import { useState, useEffect, useRef, useCallback } from "react";
import Box from "@mui/material/Box";
import Card from "@mui/material/Card";
import CardContent from "@mui/material/CardContent";
import Typography from "@mui/material/Typography";
import Button from "@mui/material/Button";
import Fade from "@mui/material/Fade";
import Grow from "@mui/material/Grow";
import img1 from "./assets/1-8cb3c7c7.jpg";
import img2 from "./assets/1-5db10e84.jpg";
import img3 from "./assets/2-8cb3c7c7.jpg";
import img4 from "./assets/2-5db10e84.jpg";
import img5 from "./assets/3-8cb3c7c7.jpg";
import img6 from "./assets/3-5db10e84.jpg";
import img7 from "./assets/4-8cb3c7c7.jpg";
import img8 from "./assets/4-5db10e84.jpg";

const carouselImages = [
  { src: img3, title: "Photo 3" },
  { src: img1, title: "Photo 1" },
  { src: img2, title: "Photo 2" },
  { src: img4, title: "Photo 4" },
  { src: img5, title: "Photo 5" },
  { src: img6, title: "Photo 6" },
  { src: img7, title: "Photo 7" },
  { src: img8, title: "Photo 8" },
];

function MuiCarousel() {
  const [idx, setIdx] = useState(0);
  const total = carouselImages.length;

  useEffect(() => {
    const interval = setInterval(() => {
      setIdx((i) => (i + 1) % total);
    }, 2500); // change speed here (ms)

    return () => clearInterval(interval);
  }, [total]);

  return (
    <Box
      sx={{
        my: 2,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        width: "100%",
        maxWidth: 1,
      }}
    >
      <Box
        sx={{
          width: "100%",
          maxWidth: 400,
          aspectRatio: "1 / 1",
          mb: 1,
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          position: "relative",
        }}
      >
        <Fade in key={idx} timeout={600}>
          <Box
            component="img"
            src={carouselImages[idx].src}
            alt={carouselImages[idx].title}
            sx={{
              width: "100%",
              height: "100%",
              maxWidth: 400,
              maxHeight: 400,
              objectFit: "cover",
              borderRadius: 2,
              boxShadow: "0 2px 16px rgba(233,30,99,0.13)",
              background: "#eee",
              display: "block",
              mx: "auto",
            }}
          />
        </Fade>
      </Box>

      <Box sx={{ display: "flex", gap: 1 }}>
        {carouselImages.map((_, i) => (
          <Box
            key={i}
            sx={{
              width: 10,
              height: 10,
              borderRadius: "50%",
              background: i === idx ? "#e91e63" : "#eee",
              transition: "background 0.3s",
            }}
          />
        ))}
      </Box>
    </Box>
  );
}

function FloatingHearts() {
  const hearts = Array.from({ length: 15 }, (_, i) => ({
    id: i,
    left: Math.random() * 100,
    delay: Math.random() * 8,
    duration: 6 + Math.random() * 6,
    size: 14 + Math.random() * 20,
    opacity: 0.15 + Math.random() * 0.25,
  }));

  return (
    <Box
      sx={{
        position: "fixed",
        inset: 0,
        overflow: "hidden",
        pointerEvents: "none",
        zIndex: 0,
      }}
    >
      {hearts.map((h) => (
        <Box
          key={h.id}
          sx={{
            position: "absolute",
            left: `${h.left}%`,
            bottom: "-40px",
            fontSize: `${h.size}px`,
            opacity: h.opacity,
            animation: `floatUp ${h.duration}s ease-in-out ${h.delay}s infinite`,
            "@keyframes floatUp": {
              "0%": {
                transform: "translateY(0) rotate(0deg)",
                opacity: h.opacity,
              },
              "50%": {
                opacity: h.opacity + 0.1,
              },
              "100%": {
                transform: `translateY(-110vh) rotate(${Math.random() > 0.5 ? "" : "-"}45deg)`,
                opacity: 0,
              },
            },
          }}
        >
          {"<3".length ? "\u2764" : ""}
        </Box>
      ))}
    </Box>
  );
}

function ConfettiBurst() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    const colors = [
      "#e91e63",
      "#f44336",
      "#ff5722",
      "#ff9800",
      "#ffeb3b",
      "#e040fb",
      "#ff4081",
      "#f50057",
    ];
    const particles = [];

    for (let i = 0; i < 200; i++) {
      const angle = Math.random() * Math.PI * 2;
      const speed = 4 + Math.random() * 12;
      particles.push({
        x: canvas.width / 2,
        y: canvas.height / 2,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed - 4,
        color: colors[Math.floor(Math.random() * colors.length)],
        size: 4 + Math.random() * 8,
        rotation: Math.random() * 360,
        rotationSpeed: (Math.random() - 0.5) * 10,
        shape: Math.random() > 0.5 ? "rect" : "circle",
        life: 1,
      });
    }

    let animId;
    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      let alive = false;

      particles.forEach((p) => {
        if (p.life <= 0) return;
        alive = true;
        p.x += p.vx;
        p.y += p.vy;
        p.vy += 0.15;
        p.vx *= 0.99;
        p.life -= 0.008;
        p.rotation += p.rotationSpeed;

        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate((p.rotation * Math.PI) / 180);
        ctx.globalAlpha = Math.max(0, p.life);
        ctx.fillStyle = p.color;

        if (p.shape === "rect") {
          ctx.fillRect(-p.size / 2, -p.size / 4, p.size, p.size / 2);
        } else {
          ctx.beginPath();
          ctx.arc(0, 0, p.size / 2, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.restore();
      });

      if (alive) {
        animId = requestAnimationFrame(animate);
      }
    };

    animate();
    return () => cancelAnimationFrame(animId);
  }, []);

  return (
    <canvas
      ref={canvasRef}
      style={{
        position: "fixed",
        inset: 0,
        zIndex: 9999,
        pointerEvents: "none",
      }}
    />
  );
}

function HeartExplosion() {
  const hearts = Array.from({ length: 24 }, (_, i) => ({
    id: i,
    angle: (i / 24) * 360,
    distance: 60 + Math.random() * 140,
    size: 18 + Math.random() * 24,
    delay: Math.random() * 0.3,
  }));

  return (
    <Box
      sx={{
        position: "absolute",
        top: "50%",
        left: "50%",
        transform: "translate(-50%, -50%)",
        pointerEvents: "none",
        zIndex: 10,
      }}
    >
      {hearts.map((h) => (
        <Box
          key={h.id}
          sx={{
            position: "absolute",
            fontSize: `${h.size}px`,
            animation: `heartBurst 1.5s ease-out ${h.delay}s forwards`,
            opacity: 0,
            "@keyframes heartBurst": {
              "0%": {
                transform: "translate(0, 0) scale(0)",
                opacity: 1,
              },
              "60%": {
                opacity: 1,
              },
              "100%": {
                transform: `translate(${Math.cos((h.angle * Math.PI) / 180) * h.distance}px, ${Math.sin((h.angle * Math.PI) / 180) * h.distance}px) scale(1)`,
                opacity: 0,
              },
            },
          }}
        >
          {"\u2764\uFE0F"}
        </Box>
      ))}
    </Box>
  );
}

const noMessages = [
  "Are you sure? 🥺",
  "Pretty please? 💕",
  "Think again... 🌹",
  "Don't be shy! 😘",
  "I'll be sad... 😢",
  "Last chance! 💔",
  "PLEEEEASE 🥹",
  "I won't give up! 💪",
];

export default function ValentineCard() {
  const [accepted, setAccepted] = useState(false);
  const [noCount, setNoCount] = useState(0);
  const [noPos, setNoPos] = useState({ x: 0, y: 0 });
  const [showConfetti, setShowConfetti] = useState(false);
  const [showHearts, setShowHearts] = useState(false);
  const yesScale = 1 + noCount * 0.15;

  const handleYes = useCallback(() => {
    setAccepted(true);
    setShowConfetti(true);
    setShowHearts(true);
    setTimeout(() => setShowConfetti(false), 4000);
  }, []);

  const handleNoHover = useCallback(() => {
    if (noCount < 2) return;
    const maxX = typeof window !== "undefined" ? window.innerWidth - 200 : 400;
    const maxY = typeof window !== "undefined" ? window.innerHeight - 100 : 400;
    setNoPos({
      x: Math.random() * maxX - maxX / 2,
      y: Math.random() * maxY - maxY / 2,
    });
  }, [noCount]);

  const handleNo = useCallback(() => {
    setNoCount((c) => c + 1);
    if (noCount >= 2) {
      const maxX =
        typeof window !== "undefined" ? window.innerWidth - 200 : 400;
      const maxY =
        typeof window !== "undefined" ? window.innerHeight - 100 : 400;
      setNoPos({
        x: Math.random() * maxX - maxX / 2,
        y: Math.random() * maxY - maxY / 2,
      });
    }
  }, [noCount]);

  return (
    <Box
      sx={{
        minHeight: "100vh",
        width: "100vw",
        maxWidth: "100vw",
        overflowX: "hidden",
        overflowY: "auto",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        background:
          "linear-gradient(135deg, #fff0f3 0%, #fce4ec 30%, #f8bbd0 70%, #f48fb1 100%)",
        position: "relative",
        p: 2,
      }}
    >
      <FloatingHearts />
      {showConfetti && <ConfettiBurst />}

      <Grow in timeout={600}>
        <Card
          elevation={12}
          sx={{
            maxWidth: 640,
            width: "100%",
            borderRadius: 6,
            position: "relative",
            zIndex: 1,
            background: "rgba(255,255,255,0.92)",
            backdropFilter: "blur(12px)",
            border: "2px solid rgba(233,30,99,0.12)",
            overflow: "visible",
            boxShadow: "0 4px 20px rgba(233,30,99,0.15)",
            mx: "auto",
          }}
        >
          <CardContent
            sx={{
              p: { xs: 4, sm: 5 },
              textAlign: "center",
              position: "relative",
            }}
          >
            {!accepted ? (
              <Fade in timeout={800}>
                <Box>
                  <Typography
                    variant="h3"
                    sx={{
                      fontWeight: 800,
                      background:
                        "linear-gradient(135deg, #e91e63, #c2185b, #ad1457)",
                      backgroundClip: "text",
                      WebkitBackgroundClip: "text",
                      color: "transparent",
                      mb: 1,
                      fontSize: { xs: "1.6rem", sm: "2.2rem" },
                      lineHeight: 1.3,
                    }}
                  >
                    Chelsea Ilunga, Will you be my Valentine for the 8th time?
                  </Typography>
                  <MuiCarousel />

                  {noCount > 0 && (
                    <Fade in>
                      <Typography
                        sx={{
                          color: "#e91e63",
                          fontWeight: 600,
                          fontSize: "1.05rem",
                          mt: 1,
                          mb: 1,
                          animation: "shake 0.4s ease-in-out",
                          "@keyframes shake": {
                            "0%, 100%": { transform: "translateX(0)" },
                            "25%": { transform: "translateX(-6px)" },
                            "75%": { transform: "translateX(6px)" },
                          },
                        }}
                      >
                        {
                          noMessages[
                            Math.min(noCount - 1, noMessages.length - 1)
                          ]
                        }
                      </Typography>
                    </Fade>
                  )}

                  <Box
                    sx={{
                      display: "flex",
                      gap: 2,
                      justifyContent: "center",
                      alignItems: "center",
                      mt: 3,
                      flexWrap: "wrap",
                      position: "relative",
                    }}
                  >
                    <Button
                      variant="contained"
                      onClick={handleYes}
                      sx={{
                        background:
                          "linear-gradient(135deg, #e91e63 0%, #c2185b 100%)",
                        color: "#fff",
                        fontWeight: 700,
                        fontSize: `${0.95 + noCount * 0.08}rem`,
                        px: 3 + noCount * 0.4,
                        py: 1.2 + noCount * 0.1,
                        borderRadius: 50,
                        textTransform: "none",
                        transform: `scale(${yesScale})`,
                        transition:
                          "all 0.3s cubic-bezier(0.34, 1.56, 0.64, 1)",
                        boxShadow: "0 4px 20px rgba(233,30,99,0.35)",
                        "&:hover": {
                          background:
                            "linear-gradient(135deg, #c2185b 0%, #ad1457 100%)",
                          transform: `scale(${yesScale * 1.08})`,
                          boxShadow: "0 6px 28px rgba(233,30,99,0.5)",
                        },
                      }}
                    >
                      Yes {"💖"}
                    </Button>

                    <Button
                      variant="outlined"
                      onClick={handleNo}
                      onMouseEnter={handleNoHover}
                      sx={{
                        borderColor: "#e0e0e0",
                        color: "#999",
                        fontWeight: 600,
                        fontSize: `${Math.max(0.65, 0.9 - noCount * 0.05)}rem`,
                        px: Math.max(1.5, 2.5 - noCount * 0.15),
                        py: Math.max(0.6, 1 - noCount * 0.05),
                        borderRadius: 50,
                        textTransform: "none",
                        transition: "all 0.3s ease",
                        position: noCount >= 3 ? "fixed" : "relative",
                        left:
                          noCount >= 3 ? `calc(50% + ${noPos.x}px)` : undefined,
                        top:
                          noCount >= 3 ? `calc(50% + ${noPos.y}px)` : undefined,
                        zIndex: noCount >= 3 ? 50 : undefined,
                        transform:
                          noCount >= 3
                            ? "translate(-50%, -50%)"
                            : `scale(${Math.max(0.6, 1 - noCount * 0.08)})`,
                        opacity: Math.max(0.4, 1 - noCount * 0.1),
                        "&:hover": {
                          borderColor: "#bbb",
                          color: "#777",
                          background: "rgba(0,0,0,0.03)",
                        },
                      }}
                    >
                      No {"😈"}
                    </Button>
                  </Box>

                  {noCount >= 5 && (
                    <Fade in>
                      <Typography
                        sx={{
                          mt: 2,
                          fontSize: "0.8rem",
                          color: "#bbb",
                          fontStyle: "italic",
                        }}
                      >
                        {"(psst... the No button is scared of you)"}
                      </Typography>
                    </Fade>
                  )}
                </Box>
              </Fade>
            ) : (
              <Fade in timeout={1000}>
                <Box>
                  {showHearts && <HeartExplosion />}

                  <Typography
                    sx={{
                      fontSize: "4.5rem",
                      lineHeight: 1,
                      mb: 2,
                      animation: "celebrateHeart 1s ease-in-out infinite",
                      "@keyframes celebrateHeart": {
                        "0%, 100%": { transform: "scale(1) rotate(0deg)" },
                        "25%": { transform: "scale(1.2) rotate(-10deg)" },
                        "75%": { transform: "scale(1.2) rotate(10deg)" },
                      },
                    }}
                  >
                    {"\uD83E\uDD70"}
                  </Typography>

                  <Typography
                    variant="h3"
                    sx={{
                      fontWeight: 800,
                      background:
                        "linear-gradient(135deg, #e91e63, #f44336, #ff5722)",
                      backgroundClip: "text",
                      WebkitBackgroundClip: "text",
                      color: "transparent",
                      mb: 1,
                      fontSize: { xs: "1.8rem", sm: "2.4rem" },
                    }}
                  >
                    Yaaay! {"🎉"}
                  </Typography>

                  <Typography
                    sx={{
                      color: "#c2185b",
                      fontWeight: 500,
                      fontSize: "1.15rem",
                      mb: 3,
                      lineHeight: 1.6,
                    }}
                  >
                    I knew you{"'"}d say yes!
                    <br />
                    You just made my heart skip a beat {"💓"}
                  </Typography>

                  <Box
                    sx={{
                      display: "flex",
                      justifyContent: "center",
                      gap: 1,
                      fontSize: "2rem",
                      animation: "bounceHearts 2s ease-in-out infinite",
                      "@keyframes bounceHearts": {
                        "0%, 100%": { transform: "translateY(0)" },
                        "50%": { transform: "translateY(-10px)" },
                      },
                    }}
                  >
                    {"💕 💘 💕"}
                  </Box>
                </Box>
              </Fade>
            )}
            <Typography
              sx={{
                mt: 4,
                fontSize: "1rem",
                color: "#bbb",
                fontStyle: "italic",
              }}
            >
              {"App built with ❤️ by Esdras (your Valentine)"}
            </Typography>
          </CardContent>
        </Card>
      </Grow>
    </Box>
  );
}
