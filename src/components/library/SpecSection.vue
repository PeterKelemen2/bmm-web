<script setup>
/*
  One section of the component library. A title, an optional note that records the rule
  behind the control, and a body of specimens.
*/
defineProps({
  id: { type: String, required: true },
  title: { type: String, required: true },
  note: { type: String, default: "" },
  /** The file in the WPF app this control comes from. */
  source: { type: String, default: "" },
});
</script>

<template>
  <section :id="id" class="scroll-mt-20">
    <header class="mb-3 border-b border-border-default pb-2">
      <div class="flex flex-wrap items-baseline gap-x-3 gap-y-1">
        <h2 class="text-xl font-semibold text-text-primary">{{ title }}</h2>
        <code v-if="source" class="font-mono text-hint text-text-disabled">{{ source }}</code>
      </div>
      <p v-if="note" class="mt-1.5 max-w-[70ch] text-body leading-relaxed text-text-secondary">
        {{ note }}
      </p>
    </header>
    <div class="flex flex-col gap-4">
      <slot />
    </div>
  </section>
</template>
