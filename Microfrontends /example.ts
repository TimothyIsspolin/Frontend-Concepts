import { MicroFrontend } from './abstraction';
import { getMicroFrontend, setMicroFrontend } from './utils';

declare const React: any;
declare const ReactDOM: any;
declare const Vue: any;

const reactMicrofrontendName = 'react-app';
const targetReactHTMLElement = document.body;
let reactRootElement: any = null;

const reactMicrofrontend: MicroFrontend = {
  mount(target) {
    reactRootElement = ReactDOM.createRoot(target);
    reactRootElement.render(React.createElement('div', null, 'React'));
  },
  unmount(target) {
    reactRootElement.unmount();
    reactRootElement = null;
    target.innerHTML = '';
  },
};

const vueMicrofrontendName = 'vue-app';
const targetVueHTMLElement = document.body;
let vueRootElement: any = null;

const vueMicrofrontend: MicroFrontend = {
  mount(target) {
    vueRootElement = Vue.createApp({
      data: () => ({}),
      template: `<div>Vue</div>`,
    });
    vueRootElement.mount(target);
  },
  unmount(target) {
    vueRootElement.unmount();
    vueRootElement = null;
    target.innerHTML = '';
  },
};

setMicroFrontend(reactMicrofrontendName, reactMicrofrontend);
setMicroFrontend(vueMicrofrontendName, vueMicrofrontend);

getMicroFrontend(reactMicrofrontendName).mount(targetReactHTMLElement);
getMicroFrontend(vueMicrofrontendName).mount(targetVueHTMLElement);

getMicroFrontend(reactMicrofrontendName).unmount(targetReactHTMLElement);
getMicroFrontend(vueMicrofrontendName).unmount(targetVueHTMLElement);