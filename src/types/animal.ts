export interface Animal {
  id: number;
  name: string;
  species: string;
  breed: string;
  age: string;
  price: number;
  image: string;
  description: string;
  category: 'perros' | 'gatos' | 'aves' | 'peces' | 'reptiles';
  available: boolean;
  gender: 'macho' | 'hembra';
  vaccinated: boolean;
}

export interface CartItem extends Animal {
  quantity: number;
}