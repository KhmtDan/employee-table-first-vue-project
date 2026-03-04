<script setup>
import { createApp, ref, onMounted, computed } from "vue";
import SearchField from "./components/header/SearchField.vue";
import EmployeeTable from "./components/EmployeeTable.vue";
import HireButton from "./components/header/HireButton.vue";
import ShowFiredCheckbox from "./components/header/ShowFiredCheckbox.vue";
import FireButton from "./components/header/FireButton.vue";

const showFired = ref(true);
const employees = ref([]);
const selected = ref([]);
const search = ref("");

const loadEmployees = async () => {
  const response = await fetch("/employees.json");
  const data = await response.json();
  employees.value = data.map((item, index) => ({ ...item, id: index + 1 }));
};

onMounted(() => {
  loadEmployees();
});

const filteredEmployees = computed(() => {
  let result = employees.value;
  if (!showFired.value) {
    result = result.filter((e) => !e.fireDate);
  }
  if (search.value) {
    result = result.filter((e) => e.name.includes(search.value));
  }
  return result;
});

const fireButtonText = computed(() => {
  if (selected.value.length > 1) {
    return "Снять с должностей";
  } else {
    return "Снять с должности";
  }
});
</script>

<template>
  <v-app>
    <header class="header" style="display: flex">
      <div
        style="
          margin-left: 1.5rem;
          margin-top: 2rem;
          margin-bottom: 1.5rem;
          font-size: 1.5rem;
        "
      >
        Занимаемые должности
      </div>

      <div
        class="search-and-button"
        style="
          display: flex;
          flex-direction: column;
          margin-left: auto;
          margin-right: 1.5rem;
        "
      >
        <SearchField v-model="search" />
        <div
          class="d-flex align-center justify-end"
          style="display: flex; flex-direction: row; gap: 1rem"
        >
          <ShowFiredCheckbox v-model="showFired" />

          <HireButton style="margin-top: 12px" />
          <FireButton
            :disabled="selected.length === 0"
            style="margin-top: 12px"
            >{{ fireButtonText }}</FireButton
          >
        </div>
      </div>
    </header>

    <main>
      <EmployeeTable
        :employees="filteredEmployees"
        style="margin-top: 30px"
        v-model="selected"
      />
    </main>
  </v-app>
</template>

<style scoped></style>
