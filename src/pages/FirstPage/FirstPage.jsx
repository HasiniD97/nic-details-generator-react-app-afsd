import Typography from '@mui/material/Typography';
import { styled } from '@mui/material/styles';
import Box from '@mui/material/Box';
import ButtonBase from '@mui/material/ButtonBase';
import React from 'react';
import firstImage from '../../assets/first_image.png';
import { useNavigate } from 'react-router-dom';

const images = [
  {
    url: firstImage,
    title: 'Click',
    width: '25%',
  }
];

const ImageButton = styled(ButtonBase)(({ theme }) => ({
  position: 'relative',
  height: 250,
  [theme.breakpoints.down('sm')]: {
    width: '100% !important',
    height: 100,
  },
  '&:hover, &.Mui-focusVisible': {
    zIndex: 1,
    '& .MuiImageBackdrop-root': {
      opacity: 0.6,
    },
    '& .MuiImageMarked-root': {
      opacity: 1,
    },
    '& .MuiImageText-root': {
      opacity: 1,
    },
  },
}));

const ImageSrc = styled('span')({
  position: 'absolute',
  left: 0,
  right: 0,
  top: 0,
  bottom: 0,
  backgroundSize: 'cover',
  backgroundPosition: 'center 40%',
});

const Image = styled('span')(({ theme }) => ({
  position: 'absolute',
  left: 0,
  right: 0,
  top: 0,
  bottom: 0,
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  color: theme.palette.common.white,
  opacity: 0,
  transition: theme.transitions.create('opacity'),
}));

const ImageBackdrop = styled('span')(({ theme }) => ({
  position: 'absolute',
  left: 0,
  right: 0,
  top: 0,
  bottom: 0,
  backgroundColor: 'green',
  opacity: 0,
  transition: theme.transitions.create('opacity'),
  borderRadius: 10,
}));

const ImageMarked = styled('span')(({ theme }) => ({
  height: 3,
  width: 18,
  backgroundColor: theme.palette.common.white,
  position: 'absolute',
  bottom: -2,
  left: 'calc(50% - 9px)',
  opacity: 0,
  transition: theme.transitions.create('opacity'),
}));

export default function FirstPage() {
const navigate = useNavigate();


  return (
    <div>
      <Box  >
        {/* Heading */}
        <Box sx={{ display: 'flex', width: '100%', flexDirection: 'column', 
          textAlign: 'center', marginTop: 12, marginBottom: 5, color: 'green' }}>
          <Typography variant="h4" gutterBottom fontWeight={'bold'}>
            Check NIC Details
          </Typography>
        </Box>

        {/* Click image */}
        <Box sx={{ textAlign: 'center' }}>
          {images.map((image) => (
            <ImageButton
              focusRipple
              key={image.title}
              style={{
                width: image.width,
              }}
              onClick={()=>{navigate('/secondPage')}}
            >
              <ImageSrc style={{ backgroundImage: `url(${image.url})` }} />
              <ImageBackdrop className="MuiImageBackdrop-root" />
              <Image className="MuiImageText-root"> 
                <Typography
                  component="span"
                  variant="subtitle1"
                  color="inherit"
                  sx={(theme) => ({
                    position: 'relative',
                    p: 4,
                    pt: 2,
                    pb: `calc(${theme.spacing(1)} + 6px)`,
                  })}
                >
                  {image.title}
                  <ImageMarked className="MuiImageMarked-root" />
                </Typography>
              </Image>
            </ImageButton>
          ))}
        </Box>
      </Box>
    </div>
  )
}