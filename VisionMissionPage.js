import React from 'react';
import { Container, Typography, Button } from '@mui/material';

export default function VisionMissionPage({ onBack }) {
  return (
    <Container sx={{ mt: 6 }}>
      <Typography variant="h3" gutterBottom fontWeight="bold">Vision & Mission</Typography>
      <Typography variant="h6" paragraph>
        <strong>Vision:</strong> To be a leading institution in engineering education, research, and innovation.
      </Typography>
      <Typography variant="h6" paragraph>
        <strong>Mission:</strong> To develop competent professionals equipped with modern skills and strong ethical values.
      </Typography>
      <Button variant="contained" onClick={onBack}>Back to Home</Button>
    </Container>
  );
}
