import { Base } from '@studiometa/js-toolkit';
import Drift from 'drift-zoom';

/**
 * DriftZoom class
 */
export default class DriftZoom extends Base {
  /**
   * Component Configuration
   */
  static config = {
    name: 'DriftZoom',
  };

  /**
   * on Mounted
   */
  mounted() {
    new Drift(this.$el, {
      paneContainer: document.querySelector('.zoom-panel'),
    });
  }
}
