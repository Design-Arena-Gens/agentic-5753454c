"use client";
import * as React from 'react';
import { AppBar, Toolbar, Typography, Container, Box, Paper, Tabs, Tab } from '@mui/material';
import Link from 'next/link';

export default function HomePage() {
  const [tab, setTab] = React.useState(0);
  return (
    <Box>
      <AppBar position="static" color="primary">
        <Toolbar>
          <Typography variant="h6" sx={{ flexGrow: 1 }}>Marwasco Admin</Typography>
          <Link href="/bookings">Bookings</Link>
          <Box sx={{ mx: 2 }} />
          <Link href="/payments">Payments</Link>
        </Toolbar>
      </AppBar>
      <Container sx={{ py: 4 }}>
        <Paper sx={{ p: 3 }}>
          <Typography variant="h5" gutterBottom>Dashboard</Typography>
          <Tabs value={tab} onChange={(_, v) => setTab(v)}>
            <Tab label="Overview" />
            <Tab label="System" />
          </Tabs>
          {tab === 0 && (
            <Box sx={{ mt: 2 }}>
              <Typography>Welcome to Marwasco Admin Panel.</Typography>
            </Box>
          )}
          {tab === 1 && (
            <Box sx={{ mt: 2 }}>
              <Typography>Environment configured for Vercel deployment.</Typography>
            </Box>
          )}
        </Paper>
      </Container>
    </Box>
  );
}
