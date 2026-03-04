<script setup>
import { ref } from "vue";

const fireButton = ref(false);
</script>

<template>
  <v-btn v-model="fireButton" density="default" color="#f7bcc2" :ripple="false"
    ><slot>Снять с должности</slot></v-btn
  >
</template>

<style scoped></style>
