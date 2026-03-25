<template>
  <div class="home">
    <div class="grid">
      <div
        class="card"
        v-for="recipe in filteredRecipes"
        :key="recipe.id"
        @click="goToRecipe(recipe.id)"
      >
        <img :src="recipe.image" :alt="recipe.name" class="card-img" />
        <div class="card-body">
          <h3 class="recipe-name">{{ recipe.name }}</h3>
          <p class="cuisine">{{ recipe.cuisine }}</p>
          <div class="rating-row">
            <div class="tags">
              <span class="tag" v-for="tag in recipe.tags" :key="tag">{{ tag }}</span>
            </div>
            <span class="rating">⭐ {{ recipe.rating }}</span>
          </div>
          <p class="cook-time">🕐 {{ recipe.cookTimeMinutes }} min</p>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import api from '../api/axios'

export default {
  name: 'HomeView',
  props: ['search'],
  data() {
    return {
      recipes: []
    }
  },
  computed: {
    filteredRecipes() {
      return this.recipes.filter(recipe =>
        recipe.name.toLowerCase().includes(this.search.toLowerCase())
      )
    }
  },
  mounted() {
    api.get('/recipes').then((response) => {
      this.recipes = response.data
    })
  },
  methods: {
    goToRecipe(id) {
      this.$router.push('/recipe/' + id)
    }
  }
}
</script>

<style scoped>
.home {
  padding: 30px;
}

.grid {
  display: grid;
  grid-template-columns: repeat(5, 1fr);
  gap: 20px;
}

.card {
  background: white;
  border-radius: 10px;
  overflow: hidden;
  cursor: pointer;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
}



.card-img {
  width: 100%;
  height: 150px;
  object-fit: cover;
}

.card-body {
  padding: 12px;
}

.recipe-name {
  font-size: 14px;
  font-weight: bold;
  margin-bottom: 4px;
  color: #1e293b;
}

.cuisine {
  font-size: 12px;
  color: #64748b;
  margin-bottom: 8px;
}

.rating-row {
  display: flex;
  align-items: flex-start;
  gap: 8px;
  margin-bottom: 6px;
  flex-wrap: wrap;
}

.tags {
  display: flex;
  flex-wrap: wrap;
  gap: 4px;
}

.tag {
  background-color: #16a34a;
  color: white;
  font-size: 10px;
  padding: 2px 6px;
  border-radius: 4px;
}

.rating {
  font-size: 12px;
  color: #d97706;
  white-space: nowrap;
  margin-left: auto;
}

.cook-time {
  font-size: 12px;
  color: #475569;
}
</style>
