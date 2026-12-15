---
title: Plan a trip
description: Choose a route for your next weekend outdoors.
---

# Plan a trip

<ul>
  <li v-for="guide in guides" :key="guide.path">
    <router-link :to="guide.path">{{ guide.title }}</router-link>
  </li>
</ul>

<script>
export default {
  computed: {
    guides() {
      return this.$site.pages
        .filter(page => page.path.startsWith('/guide/') && page.path !== '/guide/')
        .sort((a, b) => a.path.localeCompare(b.path))
    },
  },
}
</script>
