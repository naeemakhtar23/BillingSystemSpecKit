import React, { useEffect, useState } from 'react'
import { Box, Typography, Card, CardContent, CircularProgress, Button, Table, TableBody, TableCell, TableHead, TableRow } from '@mui/material'
import { useParams } from 'react-router-dom'
import { api } from '../../services/api'

const InvoiceView = () => {
  const { invoiceId } = useParams()
  const [loading, setLoading] = useState(true)
  const [invoice, setInvoice] = useState(null)
  const [error, setError] = useState('')

  useEffect(() => {
    const load = async () => {
      setLoading(true)
      try {
        const res = await api.get(`/invoices/${invoiceId}`)
        setInvoice(res.data)
      } catch (e) {
        console.error('Failed to load invoice', e)
        setError(e?.response?.data?.detail || e.message || 'Failed to load invoice')
      } finally {
        setLoading(false)
      }
    }
    load()
  }, [invoiceId])

  const handlePrint = () => {
    window.print()
  }

  if (loading) return <CircularProgress />
  if (error) return <Typography color="error">{error}</Typography>
  if (!invoice) return <Typography>No invoice found</Typography>

  return (
    <Box sx={{ maxWidth: 900, margin: '0 auto', p: 2 }}>
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <Typography variant="h4">Invoice {invoice.invoice_number}</Typography>
        <Button variant="contained" onClick={handlePrint}>Print / Download</Button>
      </Box>

      <Card sx={{ mt: 2 }}>
        <CardContent>
          <Typography variant="subtitle1">Patient: {invoice.patient_id}</Typography>
          <Typography variant="subtitle2">Status: {invoice.status}</Typography>
          <Typography variant="body2">Issued: {invoice.issued_at ? new Date(invoice.issued_at).toLocaleString() : '-'}</Typography>
          <Typography variant="body2">Due: {invoice.due_date || '-'}</Typography>

          <Table sx={{ mt: 2 }}>
            <TableHead>
              <TableRow>
                <TableCell>Description</TableCell>
                <TableCell>Qty</TableCell>
                <TableCell>Unit</TableCell>
                <TableCell>Tax</TableCell>
                <TableCell>Line Total</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {invoice.items && invoice.items.map((it) => (
                <TableRow key={it.id}>
                  <TableCell>{it.description}</TableCell>
                  <TableCell>{it.quantity}</TableCell>
                  <TableCell>{(it.unit_price_cents / 100).toFixed(2)} {invoice.currency}</TableCell>
                  <TableCell>{(it.tax_cents / 100).toFixed(2)} {invoice.currency}</TableCell>
                  <TableCell>{((it.quantity * it.unit_price_cents + it.tax_cents) / 100).toFixed(2)} {invoice.currency}</TableCell>
                </TableRow>
              ))}
              <TableRow>
                <TableCell colSpan={4} align="right"><strong>Total</strong></TableCell>
                <TableCell><strong>{(invoice.total_amount_cents / 100).toFixed(2)} {invoice.currency}</strong></TableCell>
              </TableRow>
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </Box>
  )
}

export default InvoiceView
