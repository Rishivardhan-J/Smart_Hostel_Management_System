import { Box, Container, Paper } from "@mui/material";

const FormContainer = ({ children, maxWidth = "sm" }) => {
  return (
    <Container
      maxWidth={maxWidth}
      sx={{
        py: 4,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        minHeight: { xs: "80vh", md: "100vh" },
      }}
    >
      <Paper
        elevation={8}
        sx={{
          p: { xs: 3, sm: 4 },
          width: "100%",
          maxWidth: 500,
          mx: "auto",
        }}
      >
        {children}
      </Paper>
    </Container>
  );
};

export default FormContainer;
