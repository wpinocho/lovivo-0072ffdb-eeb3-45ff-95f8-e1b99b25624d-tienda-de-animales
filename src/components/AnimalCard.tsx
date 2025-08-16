import React from 'react';
import { HeartIcon, ShoppingCartIcon, CheckBadgeIcon } from '@heroicons/react/24/outline';
import { HeartIcon as HeartSolidIcon } from '@heroicons/react/24/solid';
import { Animal } from '../types/animal';
import { useCart } from '../contexts/CartContext';
import { toast } from 'sonner';

interface AnimalCardProps {
  animal: Animal;
}

const AnimalCard: React.FC<AnimalCardProps> = ({ animal }) => {
  const { addToCart } = useCart();
  const [isFavorite, setIsFavorite] = React.useState(false);

  const handleAddToCart = () => {
    console.log('Adding animal to cart:', animal.name);
    addToCart(animal);
    toast.success(`${animal.name} agregado al carrito!`);
  };

  const toggleFavorite = () => {
    setIsFavorite(!isFavorite);
    toast.success(isFavorite ? 'Removido de favoritos' : 'Agregado a favoritos');
  };

  return (
    <div className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow duration-300">
      <div className="relative">
        <img
          src={animal.image}
          alt={animal.name}
          className="w-full h-48 object-cover"
        />
        <button
          onClick={toggleFavorite}
          className="absolute top-2 right-2 p-2 bg-white rounded-full shadow-md hover:bg-gray-50 transition-colors"
        >
          {isFavorite ? (
            <HeartSolidIcon className="h-5 w-5 text-red-500" />
          ) : (
            <HeartIcon className="h-5 w-5 text-gray-400" />
          )}
        </button>
        {!animal.available && (
          <div className="absolute inset-0 bg-black bg-opacity-50 flex items-center justify-center">
            <span className="text-white font-bold text-lg">No Disponible</span>
          </div>
        )}
      </div>

      <div className="p-4">
        <div className="flex justify-between items-start mb-2">
          <h3 className="text-lg font-semibold text-gray-900">{animal.name}</h3>
          <span className="text-2xl font-bold text-blue-600">${animal.price}</span>
        </div>

        <div className="space-y-1 mb-3">
          <p className="text-sm text-gray-600">
            <span className="font-medium">Especie:</span> {animal.species}
          </p>
          <p className="text-sm text-gray-600">
            <span className="font-medium">Raza:</span> {animal.breed}
          </p>
          <p className="text-sm text-gray-600">
            <span className="font-medium">Edad:</span> {animal.age}
          </p>
          <p className="text-sm text-gray-600">
            <span className="font-medium">Género:</span> {animal.gender}
          </p>
        </div>

        <p className="text-sm text-gray-700 mb-3 line-clamp-2">{animal.description}</p>

        <div className="flex items-center justify-between mb-4">
          {animal.vaccinated && (
            <div className="flex items-center text-green-600">
              <CheckBadgeIcon className="h-4 w-4 mr-1" />
              <span className="text-xs">Vacunado</span>
            </div>
          )}
          <span className={`px-2 py-1 rounded-full text-xs font-medium ${
            animal.available 
              ? 'bg-green-100 text-green-800' 
              : 'bg-red-100 text-red-800'
          }`}>
            {animal.available ? 'Disponible' : 'No disponible'}
          </span>
        </div>

        <button
          onClick={handleAddToCart}
          disabled={!animal.available}
          className={`w-full flex items-center justify-center px-4 py-2 rounded-md font-medium transition-colors ${
            animal.available
              ? 'bg-blue-600 text-white hover:bg-blue-700'
              : 'bg-gray-300 text-gray-500 cursor-not-allowed'
          }`}
        >
          <ShoppingCartIcon className="h-4 w-4 mr-2" />
          {animal.available ? 'Agregar al Carrito' : 'No Disponible'}
        </button>
      </div>
    </div>
  );
};

export default AnimalCard;