"use client";
import * as React from 'react';
import { AppBar, Toolbar, Typography, Container, Box, Paper, TextField, Button, Table, TableHead, TableRow, TableCell, TableBody, Chip } from '@mui/material';

interface Booking {
  id: string;
  userId: string;
  name?: string;
  phone?: string;
  date: string; // YYYY-MM-DD
  timeSlot: string; // e.g., 08:00
  status: 'pending' | 'paid' | 'cancelled' | 'fulfilled';
  createdAt?: string;
}

export default function BookingsPage() {
  const [items, setItems] = React.useState<Booking[]>([]);
  const [loading, setLoading] = React.useState(false);
  const [date, setDate] = React.useState('');

  const fetchData = async () => {
    setLoading(true);
    try {
      const url = date ? `/api/bookings?date=${encodeURIComponent(date)}` : '/api/bookings';
      const res = await fetch(url);
      const json = await res.json();
      setItems(json.bookings ?? []);
    } finally {
      setLoading(false);
    }
  };

  React.useEffect(() => { fetchData(); }, []);

  const markPaid = async (id: string) => {
    await fetch(`/api/bookings/${id}`, { method: 'PATCH', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ status: 'paid' })});
    fetchData();
  };

  return (
    <Box>
      <AppBar position="static" color="primary">
        <Toolbar>
          <Typography variant="h6" sx={{ flexGrow: 1 }}>Bookings</Typography>
        </Toolbar>
      </AppBar>
      <Container sx={{ py: 4 }}>
        <Paper sx={{ p: 2, mb: 2 }}>
          <Box sx={{ display: 'flex', gap: 2 }}>
            <TextField type="date" label="Filter by date" InputLabelProps={{ shrink: true }} value={date} onChange={(e) => setDate(e.target.value)} />
            <Button variant="contained" onClick={fetchData} disabled={loading}>Refresh</Button>
          </Box>
        </Paper>
        <Paper>
          <Table>
            <TableHead>
              <TableRow>
                <TableCell>Date</TableCell>
                <TableCell>Time</TableCell>
                <TableCell>User</TableCell>
                <TableCell>Phone</TableCell>
                <TableCell>Status</TableCell>
                <TableCell>Actions</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {items.map((b) => (
                <TableRow key={b.id}>
                  <TableCell>{b.date}</TableCell>
                  <TableCell>{b.timeSlot}</TableCell>
                  <TableCell>{b.name ?? b.userId}</TableCell>
                  <TableCell>{b.phone ?? '-'}</TableCell>
                  <TableCell>
                    <Chip label={b.status} color={b.status === 'paid' ? 'success' : b.status === 'cancelled' ? 'default' : 'warning'} />
                  </TableCell>
                  <TableCell>
                    <Button size="small" onClick={() => markPaid(b.id)}>Mark Paid</Button>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </Paper>
      </Container>
    </Box>
  );
}
