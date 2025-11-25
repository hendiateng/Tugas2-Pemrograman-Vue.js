// js/components/stock-table.js
Vue.component('ba-stock-table', {
  props: ['stok','upbjjList','kategoriList'],
  template: '#tpl-stock',
  data() {
    return {
      // salinan lokal dari prop stok (agar tidak merubah prop langsung)
      localStok: (this.stok || []).slice(),
      filters: { upbjj:'', kategori:'', stockCondition:'' },
      sortBy: '',
      searchQuery: '',
      visibleTip: null,
      form: this.emptyForm(),
      editIdx: -1,    // index di localStok
      modalVisible: false,
      deleteIdx: -1   // index di localStok
    };
  },
  created() {
    // sync jika parent mengubah prop stok setelah komponen dibuat
    this.syncFromProp();
  },
  watch: {
    // jika prop stok berubah dari luar, sinkronkan
    stok: {
      handler(newVal) {
        this.localStok = (newVal || []).slice();
      },
      deep: true
    },
    'filters.upbjj'(val) {
      if (!val) this.filters.kategori = '';
    },
    searchQuery() {
      this.visibleTip = null;
    }
  },
  computed: {
    kategoriListComputed() {
      // masih kembalikan kategoriList dari prop (placeholder untuk dependent logic)
      if (!this.filters.upbjj) return this.kategoriList || [];
      return this.kategoriList || [];
    },
    filteredAndSorted() {
      let arr = (this.localStok || []).slice();

      if (this.searchQuery) {
        const q = this.searchQuery.toLowerCase();
        arr = arr.filter(i => (i.kode + ' ' + i.judul).toLowerCase().includes(q));
      }
      if (this.filters.upbjj) arr = arr.filter(i => i.upbjj === this.filters.upbjj);
      if (this.filters.kategori) arr = arr.filter(i => i.kategori === this.filters.kategori);
      if (this.filters.stockCondition === 'belowSafety') arr = arr.filter(i => Number(i.qty) < Number(i.safety));
      else if (this.filters.stockCondition === 'zero') arr = arr.filter(i => Number(i.qty) === 0);

      if (this.sortBy === 'judul') arr.sort((a,b)=> a.judul.localeCompare(b.judul));
      else if (this.sortBy === 'qty') arr.sort((a,b)=> b.qty - a.qty);
      else if (this.sortBy === 'harga') arr.sort((a,b)=> b.harga - a.harga);

      return arr;
    }
  },
  methods: {
    syncFromProp() {
      this.localStok = (this.stok || []).slice();
    },
    emitUpdate() {
      // kirim salinan ke parent
      this.$emit('update-stok', this.localStok.slice());
    },
    formatRp(v) { if (v == null) return '-'; return 'Rp ' + Number(v).toLocaleString('id-ID'); },
    formatQty(v) { return `${v} buah`; },
    showTip(item) { this.visibleTip = item; },
    hideTip() { this.visibleTip = null; },
    emptyForm() { return { kode:'', judul:'', kategori:'', upbjj:'', lokasiRak:'', harga:0, qty:0, safety:0, catatanHTML:'' }; },
    resetFilters() { this.filters = { upbjj:'', kategori:'', stockCondition:'' }; this.sortBy=''; this.searchQuery=''; },
    startEdit(idx) {
      // idx adalah index di filteredAndSorted; cari kode dan temukan index di localStok
      const item = this.filteredAndSorted[idx];
      if (!item) return;
      const realIdx = this.localStok.findIndex(s => s.kode === item.kode);
      if (realIdx === -1) return;
      this.editIdx = realIdx;
      this.form = Object.assign({}, this.localStok[realIdx]);
      this.$nextTick(()=> this.$refs.createKode && this.$refs.createKode.focus());
    },
    saveForm() {
      if (!this.form.kode || !this.form.judul) {
        alert('Kode dan Judul wajib diisi.');
        return;
      }
      if (this.editIdx > -1) {
        // update existing
        Vue.set(this.localStok, this.editIdx, Object.assign({}, this.form));
        this.editIdx = -1;
      } else {
        // create new (cek duplikat kode)
        const exists = this.localStok.some(s => s.kode === this.form.kode);
        if (exists) { alert('Kode sudah ada. Gunakan edit untuk memperbarui.'); return; }
        this.localStok.push(Object.assign({}, this.form));
      }
      this.emitUpdate();
      this.resetForm();
    },
    resetForm() {
      this.form = this.emptyForm();
      this.editIdx = -1;
    },
    confirmDelete(idx) {
      const item = this.filteredAndSorted[idx];
      if (!item) return;
      const realIdx = this.localStok.findIndex(s => s.kode === item.kode);
      if (realIdx === -1) return;
      this.deleteIdx = realIdx;
      this.modalVisible = true;
    },
    doDelete() {
      if (this.deleteIdx > -1) {
        this.localStok.splice(this.deleteIdx, 1);
        this.emitUpdate();
      }
      this.closeModal();
    },
    closeModal() {
      this.modalVisible = false;
      this.deleteIdx = -1;
    },
    focusCreateKode() { this.$nextTick(()=> this.$refs.createKode && this.$refs.createKode.focus()); }
  }
});
