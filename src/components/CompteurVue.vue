<script setup lang="ts">
import { ref } from "vue";

const props = defineProps ({
    depart: { type: Number, default: 0 },
    libelle: {type: String, default: "Compteur" }
});

const valeur = ref(props.depart);

function changer(x: "+" | "-" | "init") {
    if(x === "+") valeur.value++ ;
    if(x === "-") valeur.value-- ;
    if(x === "init") valeur.value = props.depart;
} 

</script>

<template>
    <div class="compteur-vue">
        <p>{{libelle}} : <span :class="{ max: (valeur > 10) || (valeur < -10) }">{{valeur}}</span></p>
        <div>
            <button @click="changer('+')">+</button>
            <button @click="changer('-')">-</button>
            <button @click="changer('init')">Init</button>
        </div>
    </div>
</template>

<style scoped>
    div.compteur-vue {
        display: inline-flex;
        flex-direction: column;
        align-items: center;
        border: 2px solid gray;
        border-radius: 15px;
        padding: 0 15px 15px 15px;
        background-color: #f0f0f0;
    }
    div.compteur-vue > div {
        display: inline-flex;
        flex-direction: row;
        align-items: center;
        justify-content: center;
        gap: 15px;
    }
    button {
        cursor: pointer;
    }
    .max {
        color: red;
    }
</style>