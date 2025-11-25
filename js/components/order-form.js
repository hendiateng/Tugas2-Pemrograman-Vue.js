// js/components/order-form.js
Vue.component('ba-order-form', {
  props: ['paketList','upbjjList','pengirimanList'],
  template: '#tpl-order',
  data() {
    return {
      form: { nim:'', nama:'', upbjj:'', paket:'', ekspedisi:'', tanggalKirim: '' },
      selectedPaket: null
    };
  },
  watch: {
    paketList(newVal) {
      // no-op but kept for future sync
    }
  },
  methods: {
    onSelectPaket() {
      this.selectedPaket = (this.paketList || []).find(p => p.kode === this.form.paket) || null;
      if (this.selectedPaket) {
        this.form.tanggalKirim = new Date().toISOString().slice(0,10);
      }
    },
    formatRp(v) { if (v==null) return '-'; return 'Rp ' + Number(v).toLocaleString('id-ID'); },
    submitOrder() {
      if (!this.form.nim || !this.form.nama || !this.form.paket) { alert('Isi field wajib'); return; }
      alert('Pesanan terkirim untuk NIM ' + this.form.nim + '\nPaket: ' + this.form.paket + '\nTotal: ' + (this.selectedPaket? this.formatRp(this.selectedPaket.harga):'-'));
      this.form = { nim:'', nama:'', upbjj:'', paket:'', ekspedisi:'', tanggalKirim: '' };
      this.selectedPaket = null;
    }
  }
});
