// js/components/do-tracking.js
// Komponen Tracking Delivery Order

Vue.component('ba-do-tracking', {
  props: ['tracking', 'paketList'],
  template: '#tpl-do',

  data: function () {
    return {
      q: '', // kata kunci pencarian
      internalTracking: [], // salinan lokal dari props tracking
      newDO: { nim: '', nama: '', paket: '' },

      // FLAG: sembunyikan hasil sebelum tombol Cari ditekan
      hasSearched: false
    };
  },

  watch: {
    // sinkronisasi data tracking dari root app
    tracking: {
      immediate: true,
      handler: function (val) {
        this.internalTracking = Array.isArray(val) ? val.slice() : [];
      }
    }
  },

  computed: {
    // filter hasil pencarian
    filteredList: function () {
      if (!this.q || !this.q.toString().trim()) {
        return this.internalTracking; // tampilkan semua setelah search
      }
      var term = this.q.toString().trim().toLowerCase();

      return this.internalTracking.filter(function (item) {
        var key = Object.keys(item)[0];
        var rec = item[key] || {};
        return (
          key.toLowerCase().includes(term) ||
          (rec.nim && rec.nim.toString().toLowerCase().includes(term))
        );
      });
    }
  },

  methods: {
    itemKey: function (item) {
      return Object.keys(item)[0];
    },

    formatTanggal: function (t) {
      if (!t) return '-';
      return t;
    },

    formatRp: function (angka) {
      if (typeof angka !== 'number') return angka || '-';
      return 'Rp ' + angka.toLocaleString('id-ID');
    },

    // ketika tombol Cari diklik
    doSearch: function () {
      this.hasSearched = true;
    },

    // reset pencarian dan sembunyikan daftar
    clearSearch: function () {
      this.q = '';
      this.hasSearched = false;
    },

    addDO: function () {
      var nim = (this.newDO.nim || '').trim();
      var nama = (this.newDO.nama || '').trim();
      var paket = (this.newDO.paket || '').trim();

      if (!nim || !nama || !paket) {
        alert('Lengkapi NIM, Nama, dan Paket dulu.');
        return;
      }

      var newKey =
        'DO' +
        new Date().getFullYear() +
        '-' +
        String(this.internalTracking.length + 1).padStart(4, '0');

      var obj = {};
      obj[newKey] = {
        nim: nim,
        nama: nama,
        paket: paket,
        status: 'Pesanan diterima',
        ekspedisi: '-',
        tanggalKirim: '',
        total: 0,
        perjalanan: []
      };

      // update internal
      var updated = this.internalTracking.slice();
      updated.push(obj);
      this.internalTracking = updated;

      // emit event ke parent
      this.$emit('update-tracking', updated);

      alert('DO baru ditambahkan: ' + newKey);
      this.newDO = { nim: '', nama: '', paket: '' };
    }
  }
});
