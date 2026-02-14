import React, { useState } from 'react';
import axios from '../api/axios';
import { Box, Button, Input, Typography, Alert, CircularProgress, Card, CardContent } from '@mui/material';
import CloudUploadIcon from '@mui/icons-material/CloudUpload';

export default function ImageUpload({ campaignId, onUploaded }) {
  const [file, setFile] = useState(null);
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  async function handleUpload(e) {
    e.preventDefault();
    setError('');
    setSuccess('');
    if (!file) {
      setError('Select an image file');
      return;
    }
    try {
      setUploading(true);
      const filename = file.name;
      const contentType = file.type;
      const signResp = await axios.post('/api/uploads/sign', { filename, contentType, campaignId, type: 'gallery' });
      const { signedUrl, fileUrl } = signResp.data;
      await fetch(signedUrl, { method: 'PUT', headers: { 'Content-Type': contentType }, body: file });
      const register = await axios.post('/api/uploads', { campaignId, url: fileUrl, type: 'gallery' });
      setUploading(false);
      setFile(null);
      setSuccess('Image uploaded successfully');
      if (onUploaded) onUploaded(register.data.data);
    } catch (err) {
      console.error(err);
      setUploading(false);
      setError(err.response?.data?.error || 'Upload failed. Please try again.');
    }
  }

  return (
    <Card>
      <CardContent>
        <Typography variant="h6" gutterBottom>
          Upload Image
        </Typography>
        {error && <Alert severity="error" sx={{ mb: 2 }}>{error}</Alert>}
        {success && <Alert severity="success" sx={{ mb: 2 }}>{success}</Alert>}
        <form onSubmit={handleUpload}>
          <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
            <Input
              type="file"
              inputProps={{ accept: 'image/*' }}
              onChange={e => {
                setFile(e.target.files?.[0] || null);
                setError('');
                setSuccess('');
              }}
              disabled={uploading}
            />
            <Button
              type="submit"
              variant="contained"
              startIcon={<CloudUploadIcon />}
              disabled={uploading || !file}
              fullWidth
            >
              {uploading ? (
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                  <CircularProgress size={20} /> Uploading...
                </Box>
              ) : (
                'Upload Image'
              )}
            </Button>
          </Box>
        </form>
      </CardContent>
    </Card>
  );
}