// js/services/api.js
// Service untuk membaca dataBahanAjar.json

// PENTING: pakai window.API supaya bisa diakses dari app.js
window.API = {
  fetchData() {
    const url = 'data/dataBahanAjar.json'; // relatif dari index.html

    return fetch(url, { cache: 'no-store' })
      .then(res => {
        if (!res.ok) {
          throw new Error('HTTP ' + res.status + ' saat fetch ' + url);
        }
        return res.json();
      })
      .then(json => {
        console.log('JSON berhasil dibaca dari', url, json);
        return json;
      })
      .catch(err => {
        console.error('Error fetch dataBahanAjar.json:', err);
        alert(
          'Gagal memuat dataBahanAjar.json.\n' +
          'Cek: (1) folder /data/ sejajar index.html, (2) nama file tepat.\n\n' +
          'Detail: ' + err.message
        );
        throw err;
      });
  }
};
