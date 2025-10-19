<template>
  <div class="pagination">
    <button
      class="pagination-btn prev-btn"
      :disabled="currentPage === 1"
      @click="goToPage(currentPage - 1)"
    >
      &lt;
    </button>

    <div class="page-numbers">
      <button
        v-for="page in visiblePages"
        :key="page"
        class="pagination-btn page-btn"
        :class="{ active: page === currentPage }"
        @click="goToPage(page)"
      >
        {{ page }}
      </button>

      <span v-if="showEllipsis" class="ellipsis">...</span>

      <button
        v-if="totalPages > 1"
        class="pagination-btn page-btn"
        :class="{ active: totalPages === currentPage }"
        @click="goToPage(totalPages)"
      >
        {{ totalPages }}
      </button>
    </div>

    <button
      class="pagination-btn next-btn"
      :disabled="currentPage === totalPages"
      @click="goToPage(currentPage + 1)"
    >
      &gt;
    </button>
  </div>
</template>

<script>
export default {
  name: "Pagination",
  props: {
    currentPage: {
      type: Number,
      required: true,
    },
    totalPages: {
      type: Number,
      required: true,
    },
  },
  emits: ["page-change"],
  computed: {
    visiblePages() {
      const pages = [];
      const start = Math.max(1, this.currentPage - 2);
      const end = Math.min(this.totalPages, this.currentPage + 2);

      for (let i = start; i <= end; i++) {
        pages.push(i);
      }

      return pages;
    },
    showEllipsis() {
      return this.totalPages > 5 && this.currentPage < this.totalPages - 2;
    },
  },
  methods: {
    goToPage(page) {
      if (page >= 1 && page <= this.totalPages && page !== this.currentPage) {
        this.$emit("page-change", page);
      }
    },
  },
};
</script>

<style scoped>
.pagination {
  display: flex;
  justify-content: center;
  align-items: center;
  gap: 0.5rem;
  margin: 2rem 0;
}

.pagination-btn {
  padding: 0.5rem 0.75rem;
  border: 1px solid var(--border-color);
  background: white;
  color: var(--text-dark);
  cursor: pointer;
  border-radius: 4px;
  transition: all 0.3s ease;
  min-width: 40px;
  height: 40px;
  display: flex;
  align-items: center;
  justify-content: center;
}

.pagination-btn:hover:not(:disabled) {
  background-color: var(--background-gray);
  border-color: var(--primary-color);
}

.pagination-btn.active {
  background-color: var(--primary-color);
  color: white;
  border-color: var(--primary-color);
}

.pagination-btn:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}

.page-numbers {
  display: flex;
  gap: 0.5rem;
  align-items: center;
}

.ellipsis {
  padding: 0.5rem;
  color: var(--text-light);
}

@media (max-width: 768px) {
  .pagination {
    gap: 0.25rem;
  }

  .pagination-btn {
    padding: 0.4rem 0.6rem;
    min-width: 35px;
    height: 35px;
    font-size: 0.9rem;
  }
}
</style>
