<script setup lang="ts">
import {onMounted, ref, watch} from "vue";
import type {BookDto} from "../dto/BookDto.ts";
import type {RequestDto} from "../dto/RequestDto.ts";
import {apiClient} from "../services/apiClient.ts";
import BookInfo from "./BookInfo.vue";
import {LANGUAGE_OPTIONS} from "../languages/languages.ts";

const books = ref<BookDto[]>([]);
const loading = ref<boolean>(false);
const expandedRows = ref<Set<number>>(new Set());
const scrollContainer = ref<HTMLElement | null>(null);
const debounceTimer = ref<ReturnType<typeof setTimeout> | null>(null);

const requestDto = ref<RequestDto>({
  seed: 0,
  startIndex: 0,
  returnCount: 20,
  region: "en_US",
  avgLikes: null,
  avgReviewCount: null,
});

watch(
    () => [requestDto.value.region, requestDto.value.seed, requestDto.value.avgLikes, requestDto.value.avgReviewCount],
    async () => {
      if (debounceTimer.value) {
        clearTimeout(debounceTimer.value);
      }
      debounceTimer.value = setTimeout(() => {
        requestDto.value.startIndex = 0;
        requestDto.value.returnCount = 20;
        books.value = [];
        loadBooks();
      }, 1000);
    }
);

onMounted(async () => {
  randomizeSeed();
  await loadBooks();
});

async function loadBooks() {
  if (loading.value)
    return;

  loading.value = true;

  const response = await apiClient.get<BookDto[]>('get', requestDto.value);

  books.value = [...books.value, ...response.data];
  requestDto.value.startIndex += requestDto.value.returnCount;
  requestDto.value.returnCount = 10;
  loading.value = false;
}

async function handleScroll() {
  const container = scrollContainer.value;
  if (container) {
    const scrollPosition = container.scrollTop + container.clientHeight;
    const scrollThreshold = container.scrollHeight - 50;

    if (scrollPosition >= scrollThreshold && !loading.value) {
      await loadBooks();
    }
  }
}

function toggleRow(id: number) {
  if (expandedRows.value.has(id)) {
    expandedRows.value.delete(id);
  } else {
    expandedRows.value.add(id);
  }
}

function randomizeSeed() {
  requestDto.value.seed = window.crypto.getRandomValues(new Uint32Array(1))[0];
}
</script>

<template>
  <div class="container-fluid">
    <nav class="navbar navbar-expand-lg navbar-light">
      <div class="w-100">
        <div class="d-flex flex-wrap align-items-center justify-content-between gap-4">

          <div class="col-md-2">
            <label class="form-label">Region</label>
            <select class="form-select" v-model="requestDto.region">
              <option
                  v-for="locale in LANGUAGE_OPTIONS"
                  :key="locale.value"
                  :value="locale.value">
                {{ locale.text }}
              </option>
            </select>
          </div>

          <div class="col-md-2">
            <label class="form-label">Seed</label>
            <div class="input-group">
              <button
                  class="btn btn-outline-secondary"
                  type="button"
                  @click="randomizeSeed">
                <i class="bi bi-shuffle"></i>
              </button>
              <input
                  type="number"
                  class="form-control"
                  v-model="requestDto.seed"
                  min="0">
            </div>
          </div>
          <div class="col-md-2">
            <label class="form-label">
              Avg Likes: {{ requestDto.avgLikes || 0 }}
            </label>
            <input
                type="range"
                class="form-range"
                min="0"
                max="10"
                step="0.1"
                v-model="requestDto.avgLikes">
          </div>
          <div class="col-md-2">
            <label class="form-label">Avg Review Count</label>
            <input
                type="number"
                class="form-control"
                v-model="requestDto.avgReviewCount"
                min="0"
                max="10"
                step="0.1">
          </div>
        </div>
      </div>
    </nav>

    <div style="max-height: 100dvh; overflow-y: auto"
         @scroll="handleScroll"
         ref="scrollContainer">
      <table class="table table-hover">

        <thead class="table-info sticky-top">
        <tr>
          <th class="py-3">#</th>
          <th class="py-3">ISBN</th>
          <th class="py-3">Title</th>
          <th class="py-3">Author(s)</th>
          <th class="py-3">Publisher</th>
        </tr>
        </thead>

        <tbody>
        <template v-for="book in books" :key="book.index">
          <tr @click="toggleRow(book.index)"
              :class="{'table-primary': expandedRows.has(book.index)}"
              style="cursor: pointer">
            <td class="py-3">{{ book.index }}</td>
            <td class="py-3">{{ book.isbn }}</td>
            <td class="py-3">{{ book.title }}</td>
            <td class="py-3">{{ book.author }}</td>
            <td class="py-3">{{ book.publisher }}, {{ book.releaseYear }}</td>
          </tr>
          <tr v-if="expandedRows.has(book.index)">
            <td colspan="5" class="p-0">
              <BookInfo :book="book"/>
            </td>
          </tr>
        </template>
        <tr v-if="loading">
          <td colspan="5" class="text-center">
            <div class="spinner-border text-primary" role="status"/>
          </td>
        </tr>
        </tbody>
      </table>
    </div>
  </div>
</template>

<style scoped>


</style>