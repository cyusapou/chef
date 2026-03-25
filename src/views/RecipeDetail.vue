<template>
  <div class="detail-page">
    <div v-if="recipe" class="detail-card">
      <img :src="recipe.image" :alt="recipe.name" class="detail-img" />
      <div class="detail-body">
        <h2 class="detail-name">{{ recipe.name }}</h2>
        <p class="detail-cuisine">{{ recipe.cuisine }}</p>
        <div class="detail-rating-row">
          <div class="tags">
            <span class="tag" v-for="tag in recipe.tags" :key="tag">{{ tag }}</span>
          </div>
          <span class="rating">⭐ {{ recipe.rating }}</span>
        </div>
        <p class="detail-time">🕐 {{ recipe.cookTimeMinutes }} min</p>
      </div>
    </div>
  </div>
</template>

<script>
import api from '../api/axios'

export default {
  name: 'RecipeDetail',
  data() {
    return {
      recipe: null
    }
  },
  mounted() {
    const id = this.$route.params.id
    api.get('/recipes/' + id).then((response) => {
      this.recipe = response.data
    })
  }
}
</script>

<style scoped>
.detail-page {
  padding: 30px;
}

.detail-card {
  background: white;
  border-radius: 12px;
  overflow: hidden;
  max-width: 600px;
  margin: 0 auto;
  box-shadow: 0 4px 16px rgba(0, 0, 0, 0.15);
}

.detail-img {
  width: 100%;
  height: 320px;
  object-fit: cover;
}

.detail-body {
  padding: 24px;
}

.detail-name {
  font-size: 24px;
  font-weight: bold;
  color: #1e293b;
  margin-bottom: 6px;
}

.detail-cuisine {
  font-size: 15px;
  color: #64748b;
  margin-bottom: 14px;
}

.detail-rating-row {
  display: flex;
  align-items: flex-start;
  gap: 10px;
  margin-bottom: 12px;
  flex-wrap: wrap;
}

.tags {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
}

.tag {
  background-color: #16a34a;
  color: white;
  font-size: 12px;
  padding: 3px 8px;
  border-radius: 4px;
}

.rating {
  font-size: 15px;
  color: #d97706;
  margin-left: auto;
  white-space: nowrap;
}

.detail-time {
  font-size: 14px;
  color: #475569;
}
</style>
