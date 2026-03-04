<script setup>
import { ref, computed } from "vue";

const props = defineProps({
  employees: {
    type: Array,
    required: true,
    default: () => [],
  },
  modelValue: { type: Array, default: () => [] },
});
const emit = defineEmits(["update:modelValue"]);

const selected = computed({
  get() {
    return props.modelValue;
  },
  set(newValue) {
    emit("update:modelValue", newValue);
  },
});
const byHoursCheckbox = ref(false);

const headers = [
  {
    title: "Сотрудник",
    sortable: true,
    key: "name",
  },
  { title: "Компания", key: "companyName", sortable: true },
  { title: "Должность", key: "positionName", sortable: true },
  { title: "Дата приёма", key: "hireDate", sortable: true },
  { title: "Дата увольнения", key: "fireDate", sortable: true },
  { title: "Ставка", key: "salary", sortable: true },
  { title: "База", key: "base", sortable: true },
  { title: "Аванс", key: "advance", sortable: true },
  { title: "Почасовая", key: "byHours", sortable: true },
];

const redRow = (data) => {
  if (data.item.fireDate != null) {
    return {
      class: "bg-red-lighten-4 text-grey-darken-3",
    };
  }
  return {};
};

const isSelectable = (item) => {
  return !item.fireDate;
};

const tempSalary = ref(0);
const tempFraction = ref(0);
const tempAdvance = ref(0);
const tempBase = ref(0);

const initSalaryMenu = (isOpen, item) => {
  if (isOpen) {
    tempSalary.value = item.salary;
    tempFraction.value = item.fraction;
  }
};

const saveSalary = (item) => {
  item.salary = Number(tempSalary.value);
  item.fraction = Number(tempFraction.value);
};

const initBaseMenu = (isOpen, item) => {
  if (isOpen) tempBase.value = item.base;
};
const saveBase = (item) => {
  item.base = Number(tempBase.value);
};

const initAdvanceMenu = (isOpen, item) => {
  if (isOpen) tempAdvance.value = item.advance;
};
const saveAdvance = (item) => {
  item.advance = Number(tempAdvance.value);
};
</script>

<template>
  <v-data-table
    :items-per-page-props="{
      variant: 'underline',
      density: 'compact',
    }"
    v-model="selected"
    :headers="headers"
    :items="props.employees"
    item-value="id"
    show-select
    :row-props="redRow"
    :item-selectable="isSelectable"
    class="elevation-1"
    must-sort
  >
    <template
      v-slot:headers.v-data-table-select="{
        allSelected,
        selectAll,
        someSelected,
      }"
    >
      <div class="cursor-pointer">
        <v-checkbox-btn
          :model-value="allSelected"
          :indeterminate="someSelected && !allSelected"
          @update:model-value="selectAll(!allSelected)"
        ></v-checkbox-btn>
      </div>
    </template>

    <template v-slot:item.salary="{ item }">
      <div class="cursor-pointer editable-cell d-inline-block">
        {{ item.salary }}₽
      </div>
      <span class="cursor-pointer editable-cell"
        >{{ " " }}({{ item.fraction }}%)</span
      >
      <v-menu
        activator="parent"
        :close-on-content-click="false"
        location="bottom"
        @update:model-value="(isOpen) => initSalaryMenu(isOpen, item)"
        ><template v-slot:default="{ isActive }">
          <v-card min-width="300" class="pa-4">
            <v-row>
              <v-col cols="6">
                <v-text-field
                  v-model="tempSalary"
                  label="Ставка, ₽"
                  variant="underlined"
                  hide-details
                ></v-text-field>
              </v-col>
              <v-col cols="6">
                <v-text-field
                  v-model="tempFraction"
                  label="Ставка, %"
                  variant="underlined"
                  hide-details
                ></v-text-field>
              </v-col>
            </v-row>
            <v-card-actions>
              <v-btn
                color="success"
                variant="text"
                @click="isActive.value = false"
                >Отменить</v-btn
              >
              <v-btn
                color="success"
                variant="text"
                @click="
                  saveSalary(item);
                  isActive.value = false;
                "
                >Сохранить</v-btn
              >
            </v-card-actions>
          </v-card>
        </template></v-menu
      >
    </template>

    <template v-slot:item.base="{ item }">
      <div class="cursor-pointer editable-cell d-inline-block">
        {{ item.base }} ₽

        <v-menu
          activator="parent"
          :close-on-content-click="false"
          location="bottom"
          @update:model-value="(isOpen) => initBaseMenu(isOpen, item)"
        >
          <template v-slot:default="{ isActive }">
            <v-card min-width="200" class="pa-4">
              <v-text-field
                v-model="tempBase"
                label="База, ₽"
                variant="underlined"
                hide-details
              ></v-text-field>
              <v-card-actions>
                <v-btn
                  color="success"
                  variant="text"
                  @click="isActive.value = false"
                  >Отменить</v-btn
                >
                <v-btn
                  color="success"
                  variant="text"
                  @click="
                    saveBase(item);
                    isActive.value = false;
                  "
                  >Сохранить</v-btn
                >
              </v-card-actions>
            </v-card>
          </template>
        </v-menu>
      </div>
    </template>

    <template v-slot:item.advance="{ item }">
      <div class="cursor-pointer editable-cell d-inline-block">
        {{ item.advance }} ₽

        <v-menu
          activator="parent"
          :close-on-content-click="false"
          location="bottom"
          @update:model-value="(isOpen) => initAdvanceMenu(isOpen, item)"
        >
          <template v-slot:default="{ isActive }">
            <v-card min-width="200" class="pa-4">
              <v-text-field
                v-model="tempAdvance"
                label="Аванс, ₽"
                variant="underlined"
                hide-details
              ></v-text-field>
              <v-card-actions>
                <v-btn
                  color="success"
                  variant="text"
                  @click="isActive.value = false"
                  >Отменить</v-btn
                >
                <v-btn
                  color="success"
                  variant="text"
                  @click="
                    saveAdvance(item);
                    isActive.value = false;
                  "
                  >Сохранить</v-btn
                >
              </v-card-actions>
            </v-card>
          </template>
        </v-menu>
      </div>
    </template>

    <template v-slot:item.byHours
      ><v-checkbox :byHoursCheckbox="byHoursCheckbox"></v-checkbox
    ></template>
  </v-data-table>
</template>

<style scoped>
:deep(.v-data-table-header__content) {
  color: #7f7f7f !important;
  font-weight: 500;
  transition: color 0.2s ease-in-out;
  cursor: pointer;
}

:deep(.v-data-table-header__content):hover {
  color: #000000 !important;
}
:deep(.v-data-table-header__content:hover .v-icon) {
  color: #000000 !important;
  opacity: 1;
}

:deep(tbody tr:not(.bg-red-lighten-4):hover) {
  background-color: #eeeeee !important;
}

:deep(tbody tr.bg-red-lighten-4:hover) {
  background-color: #f7bcc2 !important;
}

:deep(.bg-red-lighten-4 td:first-child .v-selection-control) {
  opacity: 0 !important;
  pointer-events: none;
}

:deep(.v-data-table-footer__pagination .v-btn:has(.mdi-page-first)) {
  display: none !important;
}

:deep(.v-data-table-footer__pagination .v-btn:has(.mdi-page-last)) {
  display: none !important;
}

:deep(.v-data-table-footer__items-per-page .v-field__outline) {
  display: none !important;
}

:deep(.v-data-table-footer__items-per-page .v-select .v-field) {
  border-bottom: 1px solid #9e9e9e !important;
  border-radius: 0 !important;
  padding: 0 !important;
  background: transparent !important;
}
:deep(.v-data-table-footer__items-per-page) {
  color: #78909c;
  font-size: 0.9rem;
}
:deep(.v-data-table-footer__info) {
  color: #78909c;
  font-size: 0.9rem;
}
</style>
