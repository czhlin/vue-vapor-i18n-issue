<script setup  vapor lang="ts">
import { ref } from 'vue'
import { useI18n } from 'vue-i18n'
const { t } = useI18n()
const msg = ref('Hello World!')
</script>

<template>
  <h1>{{ msg }}</h1>
  <h2>{{ t('message.hello') }}</h2>
  <input v-model="msg" />
</template>
