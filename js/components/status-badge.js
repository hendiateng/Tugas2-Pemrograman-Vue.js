// js/components/status-badge.js
Vue.component('status-badge', {
  props: ['qty','safety'],
  computed: {
    status() {
      const q = Number(this.qty), s = Number(this.safety || 0);
      if (q === 0) return 'empty';
      if (q < s) return 'warn';
      return 'safe';
    }
  },
  // pakai template external: '#tpl-status'
  template: '#tpl-status'
});
