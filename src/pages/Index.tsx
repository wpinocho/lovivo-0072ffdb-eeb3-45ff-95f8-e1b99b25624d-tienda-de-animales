import React from 'react';
import { CartProvider } from '../contexts/CartContext';
import PetStore from '../components/PetStore';

const Index = () => {
  console.log('Index page rendered');
  
  return (
    <CartProvider>
      <PetStore />
    </CartProvider>
  );
};

export default Index;