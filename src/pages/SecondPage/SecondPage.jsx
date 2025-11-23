import { Box } from '@mui/material'
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import CardMedia from '@mui/material/CardMedia';
import Button from '@mui/material/Button';
import Typography from '@mui/material/Typography';
import TextField from '@mui/material/TextField';
import CancelIcon from '@mui/icons-material/Cancel';
import secondImage from '../../assets/second_image.png';
import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom';
import lankaNic from 'lanka-nic';


export default function SecondPage() {

  const navigate = useNavigate();
  const [nic, setNic] = useState("");
  const [birthDay, setBirthDay] = useState("");
  const [nicGender, setNicGender] = useState("");

  function displayData() {
    if (!lankaNic._validateNIC(nic)) {
      alert('Wrong NIC');
    } else if (nic == "") {
      alert('Enter NIC');
    }
    else {
      const data = lankaNic.getInfoFromNIC(nic)
      setBirthDay(data.dateOfBirth.toDateString());
      setNicGender(data.gender);
    }
  }


  return (
    <div>
      <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center', marginTop: 8 }}>
        <Card sx={{ width: '400px', borderRadius: 5, position: 'relative' }}>

          {/* click to cancel */}
          <CancelIcon sx={{ position: 'absolute', right: 10, top: 10, color: 'white', opacity: 0.9 }}
            onClick={() => { navigate('/firstPage') }} />

          {/*card image */}
          <CardMedia
            sx={{ height: 200, borderBottomLeftRadius: 20, borderBottomRightRadius: 20, marginBottom: 1 }}
            image={secondImage} />


          <Box sx={{ m: 2 }}>

            {/* text input */}
            <Box
              component="form"
              sx={{ '& > :not(style)': { width: '100%' } }}
              noValidate
              autoComplete="off"
            >
              <TextField id="outlined-basic" label="Enter NIC No" variant="outlined" color="success" onChange={(e) => { setNic(e.target.value) }}
                sx={{
                  mb: 2,
                  '& .MuiOutlinedInput-root': {
                    '& fieldset': {
                      borderColor: 'green',
                    },
                    '&:hover fieldset': {
                      borderColor: 'green',
                    },
                    '&.Mui-focused fieldset': {
                      borderColor: 'green',
                    },
                    '& .MuiInputBase-input': {
                      fontSize: '14px',
                      color: 'green',
                    },
                  },
                  '& .MuiInputLabel-root': {
                    color: 'green',
                    fontSize: '14px',
                  },
                }}
              />
            </Box>

            {/*submit button */}
            <Button variant="contained" onClick={() => displayData()}
              sx={{ width: '100%', mb: 2, p: 1, backgroundColor: 'green' }}>
              Submit
            </Button>

            {/* output display */}
            <CardContent sx={{ backgroundColor: '#ebfaef', mb: 1, p: 2, height: '40px', borderRadius: 2 }} >
              <Typography variant="caption" sx={{ color: 'text.secondary', fontWeight: 'normal' }}>
                NIC No
              </Typography>
              <Typography gutterBottom variant="h6" component="div" sx={{ color: 'green' }}>
                {nic}
              </Typography>
            </CardContent>

            <CardContent sx={{ backgroundColor: '#ebfaef', mb: 1, p: 2, height: '40px', borderRadius: 2 }} >
              <Typography variant="caption" sx={{ color: 'text.secondary', fontWeight: 'normal' }}>
                Birthday
              </Typography>
              <Typography gutterBottom variant="h6" component="div" sx={{ color: 'green' }}>
                {birthDay}
              </Typography>
            </CardContent>

            <CardContent sx={{ backgroundColor: '#ebfaef', mb: 1, p: 2, height: '40px', borderRadius: 2 }} >
              <Typography variant="caption" sx={{ color: 'text.secondary', fontWeight: 'normal' }}>
                Gender
              </Typography>
              <Typography gutterBottom variant="h6" component="div" sx={{ color: 'green' }}>
                {nicGender}
              </Typography>
            </CardContent>

          </Box>
        </Card>
      </Box>
    </div>
  )
}
