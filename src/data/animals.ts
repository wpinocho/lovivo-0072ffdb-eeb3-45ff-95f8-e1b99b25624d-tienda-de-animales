import { Animal } from '../types/animal';

export const animals: Animal[] = [
  {
    id: 1,
    name: "Max",
    species: "Perro",
    breed: "Golden Retriever",
    age: "2 años",
    price: 800,
    image: "https://images.unsplash.com/photo-1552053831-71594a27632d?w=400&h=300&fit=crop",
    description: "Perro muy cariñoso y juguetón, ideal para familias con niños.",
    category: "perros",
    available: true,
    gender: "macho",
    vaccinated: true
  },
  {
    id: 2,
    name: "Luna",
    species: "Gato",
    breed: "Persa",
    age: "1 año",
    price: 600,
    image: "https://images.unsplash.com/photo-1574158622682-e40e69881006?w=400&h=300&fit=crop",
    description: "Gata muy tranquila y elegante, perfecta para apartamentos.",
    category: "gatos",
    available: true,
    gender: "hembra",
    vaccinated: true
  },
  {
    id: 3,
    name: "Charlie",
    species: "Perro",
    breed: "Bulldog Francés",
    age: "6 meses",
    price: 1200,
    image: "https://images.unsplash.com/photo-1583337130417-3346a1be7dee?w=400&h=300&fit=crop",
    description: "Cachorro muy activo y sociable, le encanta jugar.",
    category: "perros",
    available: true,
    gender: "macho",
    vaccinated: true
  },
  {
    id: 4,
    name: "Mimi",
    species: "Gato",
    breed: "Siamés",
    age: "3 años",
    price: 500,
    image: "https://images.unsplash.com/photo-1596854407944-bf87f6fdd49e?w=400&h=300&fit=crop",
    description: "Gata muy inteligente y comunicativa, ideal para compañía.",
    category: "gatos",
    available: true,
    gender: "hembra",
    vaccinated: true
  },
  {
    id: 5,
    name: "Kiwi",
    species: "Ave",
    breed: "Canario",
    age: "8 meses",
    price: 150,
    image: "https://images.unsplash.com/photo-1452570053594-1b985d6ea890?w=400&h=300&fit=crop",
    description: "Canario muy cantarín y colorido, alegra cualquier hogar.",
    category: "aves",
    available: true,
    gender: "macho",
    vaccinated: false
  },
  {
    id: 6,
    name: "Nemo",
    species: "Pez",
    breed: "Pez Payaso",
    age: "6 meses",
    price: 80,
    image: "https://images.unsplash.com/photo-1544551763-46a013bb70d5?w=400&h=300&fit=crop",
    description: "Pez tropical muy colorido, perfecto para acuarios.",
    category: "peces",
    available: true,
    gender: "macho",
    vaccinated: false
  }
];