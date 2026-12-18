const catBreeds = [
  [241, "Abyssinian"], [251, "British Shorthair"], [264, "Domestic Long Hair"],
  [266, "Domestic Short Hair"], [276, "Maine Coon"], [285, "Persian"],
  [288, "Ragdoll"], [292, "Siamese"], [299, "Tabby"], [306, "Tuxedo"]
];
const dogBreeds = [
  [20, "Beagle"], [60, "Chihuahua"], [100, "French Bulldog"], [103, "German Shepherd"],
  [109, "Golden Retriever"], [141, "Labrador Retriever"], [205, "Shih Tzu"],
  [206, "Siberian Husky"], [240, "Yorkshire Terrier"], [307, "Mixed Breed"]
];

const pets = [
  { name: "Milo", type: "Dog", breed: "Golden Retriever", age: "2 years", sex: "Male", score: 96, image: "https://images.unsplash.com/photo-1552053831-71594a27632d?auto=format&fit=crop&w=900&q=85" },
  { name: "Luna", type: "Cat", breed: "Domestic Shorthair", age: "1 year", sex: "Female", score: 93, image: "https://images.unsplash.com/photo-1573865526739-10659fec78a5?auto=format&fit=crop&w=900&q=85" },
  { name: "Winston", type: "Dog", breed: "French Bulldog", age: "3 years", sex: "Male", score: 91, image: "https://images.unsplash.com/photo-1583337130417-3346a1be7dee?auto=format&fit=crop&w=900&q=85" },
  { name: "Coco", type: "Cat", breed: "Tabby", age: "8 months", sex: "Female", score: 89, image: "https://images.unsplash.com/photo-1495360010541-f48722b34f7d?auto=format&fit=crop&w=900&q=85" },
  { name: "Pepper", type: "Dog", breed: "Mixed Breed", age: "4 years", sex: "Female", score: 87, image: "https://images.unsplash.com/photo-1507146426996-ef05306b995a?auto=format&fit=crop&w=900&q=85" },
  { name: "Oliver", type: "Cat", breed: "British Shorthair", age: "2 years", sex: "Male", score: 85, image: "https://images.unsplash.com/photo-1595433707802-6b2626ef1c91?auto=format&fit=crop&w=900&q=85" }
];

const typeSelect = document.querySelector("#type");
const breedSelect = document.querySelector("#breed");
const petGrid = document.querySelector("#petGrid");

function populateBreeds() {
  const breeds = typeSelect.value === "2" ? catBreeds : dogBreeds;
  breedSelect.innerHTML = breeds.map(([id, name]) => `<option value="${id}">${name}</option>`).join("");
}

function renderPets(items) {
  petGrid.innerHTML = items.map(pet => `
    <article class="pet-card">
      <div class="pet-photo">
        <img src="${pet.image}" alt="${pet.name}, ${pet.breed}" loading="lazy"
          onerror="this.style.display='none'; this.parentElement.classList.add('fallback')" />
        <div class="match-score" title="Predicted adoption match">${pet.score}%</div>
      </div>
      <div class="pet-info">
        <div class="pet-title"><h3>${pet.name}</h3><span>${pet.age}</span></div>
        <div class="pet-meta"><span>${pet.type}</span><span>${pet.sex}</span><span>${pet.breed}</span></div>
      </div>
    </article>
  `).join("");
}

function calculateMatches() {
  const selectedType = typeSelect.value;
  const vaccinated = document.querySelector("#vaccinated").checked;
  const sterilized = document.querySelector("#sterilized").checked;
  const age = Number(document.querySelector("#age").value);

  return pets
    .filter(pet => (selectedType === "2" ? pet.type === "Cat" : pet.type === "Dog"))
    .map(pet => {
      let score = pet.score - 5;
      if (vaccinated) score += 3;
      if (sterilized) score += 2;
      if (age <= 12) score += pet.type === "Cat" ? 2 : 1;
      return { ...pet, score: Math.min(99, score) };
    })
    .sort((a, b) => b.score - a.score);
}

populateBreeds();
renderPets(pets);
typeSelect.addEventListener("change", populateBreeds);

document.querySelector("#matcher").addEventListener("submit", event => {
  event.preventDefault();
  const matches = calculateMatches();
  renderPets(matches.length ? matches : pets);
  document.querySelector("#matches").scrollIntoView({ behavior: "smooth" });
});

document.querySelector("#shuffle").addEventListener("click", () => {
  const shuffled = [...pets].sort(() => Math.random() - 0.5);
  renderPets(shuffled);
});
