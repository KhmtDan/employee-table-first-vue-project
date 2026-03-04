<script setup>
import { ref, computed } from "vue";
import employeeTable from "../EmployeeTable.vue";

const props = defineProps({
  modelValue: { type: Boolean, required: true },
});
const emit = defineEmits(["update:modelValue"]);
const proxyValue = computed({
  get() {
    return props.modelValue;
  },
  set(newValue) {
    emit("update:modelValue", newValue);
  },
});
</script>

<template>
  <v-checkbox
    v-model="proxyValue"
    density="compact"
    color="success"
    hide-details
    class="mr-4 gray-checkbox"
  >
    <template v-slot:label>
      <span style="color: #9e9e9e; font-size: 0.9rem">
        Показывать уволенных
      </span></template
    ></v-checkbox
  >
</template>

<style scoped>
:deep(.gray-checkbox .v-label) {
  color: #5bb97f !important;
  opacity: 1 !important;
}
</style>
