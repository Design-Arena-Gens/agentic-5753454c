"use client";
import * as React from 'react';
import { AppBar, Toolbar, Typography, Container, Box, Paper, Table, TableHead, TableRow, TableCell, TableBody } from '@mui/material';

interface Payment {
  id: string;
  bookingId: string;
  amount: number;
  phone: string;
  status: 'pending' | 'success' | 'failed';
  createdAt?: string;
}

export default function PaymentsPage() {
  const [items, setItems] = React.useState<Payment[]>([]);

  const fetchData = async () => {
    const res = await fetch('/api/payments');
    const json = await res.json();
    setItems(json.payments ?? []);
  };

  React.useEffect(() => { fetchData(); }, []);

  return (
    <Box>
      <AppBar position="static" color="primary">
        <Toolbar>
          <Typography variant="h6" sx={{ flexGrow: 1 }}>Payments</Typography>
        </Toolbar>
      </AppBar>
      <Container sx={{ py: 4 }}>
        <Paper>
          <Table>
            <TableHead>
              <TableRow>
                <TableCell>Booking</TableCell>
                <TableCell>Phone</TableCell>
                <TableCell>Amount</TableCell>
                <TableCell>Status</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {items.map((p) => (
                <TableRow key={p.id}>
                  <TableCell>{p.bookingId}</TableCell>
                  <TableCell>{p.phone}</TableCell>
                  <TableCell>{p.amount}</TableCell>
                  <TableCell>{p.status}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </Paper>
      </Container>
    </Box>
  );
}
