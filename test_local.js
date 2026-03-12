const http = require('http');
http.get('http://localhost:5173', (resp) => {
  let data = '';
  resp.on('data', (chunk) => { data += chunk; });
  resp.on('end', () => {
    console.log(data.includes('id="root"') && !data.includes('Vite Error') ? 'SUCCESS - Vite Page Rendered' : 'FAILED - Error in Vite response');
  });
}).on("error", (err) => { console.log("Error: " + err.message); });
