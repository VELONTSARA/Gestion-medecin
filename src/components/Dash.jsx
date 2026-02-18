import React, { useState, useEffect } from "react";
import { Box, IconButton } from "@mui/material";
import { ArrowForward, ArrowBack } from "@mui/icons-material";

// Importation des images depuis le dossier assets
import image4 from "../assets/images/image4.jpg";
import image9 from "../assets/images/image9.jpg";
import image3 from "../assets/images/image3.png";

const Dash = () => {
  const images = [image4, image9, image3];
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  const nextImage = () => {
    setCurrentImageIndex((prevIndex) => (prevIndex + 1) % images.length);
  };

  const prevImage = () => {
    setCurrentImageIndex((prevIndex) => (prevIndex - 1 + images.length) % images.length);
  };

  useEffect(() => {
    const interval = setInterval(nextImage, 3000);
    return () => clearInterval(interval);
  }, []);

  return (
    <Box
      sx={{
        position: "relative",
        width: "102.5%",
        height: "640px",
        overflow: "hidden",
        margin: "20px auto 0 auto", // Centré + marge haut
        borderRadius: "8px",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        backgroundColor: "#f0f0f0",
      }}
    >
      <Box
        sx={{
          display: "flex",
          transition: "transform 1s ease-in-out",
          transform: `translateX(-${currentImageIndex * 100}%)`,
          width: `${images.length * 100}%`,
        }}
      >
        {images.map((image, index) => (
          <Box
            key={index}
            sx={{
              width: "100%",
              height: "640px",
              flexShrink: 0,
            }}
          >
            <img
              src={image}
              alt={`Slide ${index}`}
              style={{
                width: "100%",
                height: "120%",
                objectFit: "cover",
                borderRadius: "8px",
              }}
            />
          </Box>
        ))}
      </Box>

      {/* Boutons de navigation */}
      <IconButton
        onClick={prevImage}
        sx={{
          position: "absolute",
          left: 10,
          top: "50%",
          transform: "translateY(-50%)",
          backgroundColor: "rgba(0, 0, 0, 0.5)",
          color: "white",
          "&:hover": {
            backgroundColor: "rgba(0, 0, 0, 0.7)",
          },
        }}
      >
        <ArrowBack />
      </IconButton>

      <IconButton
        onClick={nextImage}
        sx={{
          position: "absolute",
          right: 10,
          top: "50%",
          transform: "translateY(-50%)",
          backgroundColor: "rgba(0, 0, 0, 0.5)",
          color: "white",
          "&:hover": {
            backgroundColor: "rgba(0, 0, 0, 0.7)",
          },
        }}
      >
        <ArrowForward />
      </IconButton>
    </Box>
  );
};

export default Dash;
