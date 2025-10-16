import React from 'react'
import { Box, Typography, Card, CardContent } from '@mui/material'

const PaymentSuccess = () => {
  return (
    <Box>
      <Typography variant="h4" gutterBottom>
        Payment Successful
      </Typography>
      <Card>
        <CardContent>
          <Typography variant="body1">
            Payment success page will be implemented here.
          </Typography>
        </CardContent>
      </Card>
    </Box>
  )
}

export default PaymentSuccess
