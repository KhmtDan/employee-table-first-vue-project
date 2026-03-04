<script setup>
import { ref, computed } from "vue";

const props = defineProps({
  modelValue: {
    type: String,
    default: "",
  },
});

const emit = defineEmits(["update:modelValue"]);

const proxySearch = computed({
  get() {
    return props.modelValue;
  },
  set(newValue) {
    emit("update:modelValue", newValue);
  },
});
</script>

<template>
  <v-text-field
    v-model="proxySearch"
    placeholder="Поиск по сотруднику"
    append-inner-icon="mdi-magnify"
    variant="underlined"
    hide-details
    item-value="name"
  >
  </v-text-field>
</template>

<style scoped></style>
