// js/app.js
new Vue({
  el: '#app',
  data() {
    return {
      tab: 'dashboard',

      // loading sederhana (tidak mempengaruhi logika)
      isLoading: true,
      loadError: '',

      data: {
        upbjjList: [],
        kategoriList: [],
        pengirimanList: [],
        paket: [],
        stok: [],
        tracking: []
      }
    };
  },

  created() {
    if (window.API && typeof API.fetchData === 'function') {
      API.fetchData()
        .then(json => {
          console.log('Inisialisasi data Vue dari JSON:', json);

          this.data.upbjjList      = json.upbjjList || [];
          this.data.kategoriList   = json.kategoriList || [];
          this.data.pengirimanList = json.pengirimanList || [];
          this.data.paket          = json.paket || [];
          this.data.stok           = json.stok || [];
          this.data.tracking       = json.tracking || [];

          this.isLoading = false;   // selesai loading
        })
        .catch(err => {
          console.error('Gagal inisialisasi data Vue:', err);
          this.loadError = 'Gagal memuat data file JSON.';
          this.isLoading = false;
        });
    } else {
      alert('API.fetchData tidak ditemukan. Pastikan js/services/api.js di-include sebelum app.js');
      this.isLoading = false;
    }
  },

  methods: {
    changeTab(tabName) {
      this.tab = tabName;
    },

    handleUpdateStok(newStok) {
      this.data.stok = newStok;
    },

    handleUpdateTracking(newTracking) {
      this.data.tracking = newTracking;
    }
  }
});
