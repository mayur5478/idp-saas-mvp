import React, { useState } from 'react';

function UploadInvoice() {
  const [file, setFile] = useState(null);

  const handleChange = (e) => setFile(e.target.files[0]);

  const handleSubmit = () => alert('File uploaded: ' + file.name);

  return (
    <div>
      <input type='file' onChange={handleChange} />
      <button onClick={handleSubmit}>Upload</button>
    </div>
  );
}

export default UploadInvoice;
