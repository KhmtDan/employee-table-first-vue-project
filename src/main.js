import { createApp } from "vue";
import App from "./App.vue";

import "vuetify/styles";
import { createVuetify } from "vuetify";
import * as components from "vuetify/components";
import * as directives from "vuetify/directives";
import { ru } from "vuetify/locale";

import "@mdi/font/css/materialdesignicons.css";

const vuetify = createVuetify({
  components,
  directives,
  locale: {
    locale: "ru",
    messages: {
      ru: {
        ...ru,
        dataFooter: {
          itemsPerPageText: "Строк на странице:",
          pageText: "С {0} по {1} из {2}",
        },
      },
    },
  },
});

createApp(App).use(vuetify).mount("#app");
