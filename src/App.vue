<script setup></script>

<!--
  A phone scrolls the document, and everything wider scrolls the inner column.

  The inner column is the desktop answer because its scrollbar takes about 15 pixels off
  the content width, and the boot fallback in index.html is laid out against that same
  width — a document that scrolled instead would lay out 15 pixels wider and then narrow
  on mount.

  A phone has no scrollbar to account for, and it does have a reason to prefer the
  document: a browser scrolls the document on the compositor and hides its own toolbar
  while it does, and it can do neither for a scroll container. Behind that container sits
  a fixed, blurred background it has to hold still by hand on every frame of the scroll,
  which is exactly the work a weak GPU cannot spare.

  The breakpoint is the one AmbientBackground uses: past it there is a pointer and a
  desktop GPU, under it there is a phone.
-->
<template>
  <div class="flex min-h-screen flex-col min-[900px]:h-screen min-[900px]:min-h-0">
    <main class="flex-1 min-[900px]:overflow-y-auto">
      <router-view />
    </main>
  </div>
</template>

<style scoped></style>
