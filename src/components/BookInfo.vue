<script setup lang="ts">
import type {BookDto} from "../dto/BookDto.ts";

defineProps<{ book: BookDto }>();
</script>

<template>
  <div class="container-fluid my-1">
    <div class="row">
      <div class="col-md-4">
        <div class="card h-100">
          <div class="card-body text-center d-flex flex-column">
            <div class="mb-4">
              <img :src="`https://picsum.photos/seed/${book.bookSeed}/150/300`"
                   :alt="`Cover of ${book.title}`"
                   class="h-100">
            </div>
            <div class="mt-auto">
              <span class="badge bg-primary rounded-pill">
                {{ book.likes }} Likes
              </span>
            </div>
          </div>
        </div>
      </div>
      <div class="col-md-8">
        <div class="card h-100">
          <div class="card-body">
            <h1 class="card-title display-8 mb-2">{{ book.title }}</h1>
            <p class="card-subtitle fs-6 text-muted mb-2">by {{ book.author }}</p>
            <div class="d-flex flex-wrap gap-2 mb-2">
              <span class="badge bg-info fs-6">
                <i class="bi bi-building me-1"></i> {{ book.publisher }}
              </span>
              <span class="badge bg-secondary fs-6">
                <i class="bi bi-calendar-date"></i> {{ book.releaseYear }}
              </span>
              <span class="badge bg-dark fs-6 py-2">
                <i class="bi bi-upc-scan me-1"></i> {{ book.isbn }}
              </span>
            </div>
            <div class="d-flex align-items-center mb-3 mt-4">
              <h3 class="me-2">Reviews</h3>
              <span class="badge bg-primary rounded-pill">
                {{ book.reviews.length }}
              </span>
            </div>
            <div v-if="book.reviews.length" :style="{height: '25dvh', overflow: 'auto'}">
              <div v-for="review in book.reviews"
                   :key="review.author"
                   class="mb-2 border-top-0 border-start-0 border-end-0 border-bottom">
                <div>
                  <div class="d-flex align-items-center">
                    <i class="bi bi-person-circle me-1 fs-4 text-primary"></i>
                    <strong class="fs-4">{{ review.author }}</strong>
                  </div>
                  <p class="card-text fs-6 mb-0">{{ review.text }}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>

</style>