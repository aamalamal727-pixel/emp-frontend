import { Box, Typography } from '@mui/material'
import React from 'react'

function Footer() {
  return (
    <div>
       <Box
      sx={{
        backgroundColor: "#1976d2",
        color: "white",
        textAlign: "center",
        py: {
          xs: 1.5,
          sm: 2,
          md: 2.5,
        },
        px: 2,
        position: "fixed",
        bottom: 0,
        left: 0,
        width: "100%",
        zIndex: 1000,
      }}

   >
      <Typography variant="body2" sx={{
    fontSize: {
      xs: "12px",
      sm: "14px",
      md: "15px"
    }
  }}>
        © {new Date().getFullYear()} My Website. All rights reserved.
      </Typography>
    </Box>
    </div>
  )
}

export default Footer

