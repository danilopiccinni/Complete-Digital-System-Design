import { useState } from 'react';
import { Header } from './components/Header';
import { EcommercePage } from './components/EcommercePage';
import { ProductDetailPage, ProductConfiguration } from './components/ProductDetailPage';
import { CartPage } from './components/CartPage';
import { CheckoutPage } from './components/CheckoutPage';
import { DashboardPage } from './components/DashboardPage';
import { InventoryPage } from './components/InventoryPage';
import { InventoryExtendedPage } from './components/InventoryExtendedPage';
import { OrdersPage } from './components/OrdersPage';
import { ProductionPage } from './components/ProductionPage';
import { PackingPage } from './components/PackingPage';
import { DoorConfiguratorPage } from './components/DoorConfiguratorPage';
import { Product } from './data/products';
import { Toaster } from './components/ui/sonner';
import { toast } from 'sonner';

export default function App() {
  const [currentPage, setCurrentPage] = useState<string>('home');
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [cartItems, setCartItems] = useState<Array<{ product: Product; quantity: number }>>([]);
  // Simula ruolo utente - in produzione verrebbe da autenticazione
  const [userRole] = useState<'admin' | 'warehouse' | 'production' | 'packing' | 'customer'>('admin');

  const handleAddToCart = (product: Product, config?: ProductConfiguration) => {
    const existingItem = cartItems.find(item => item.product.id === product.id);
    
    const quantity = config?.quantity || 1;
    
    if (existingItem) {
      setCartItems(cartItems.map(item =>
        item.product.id === product.id
          ? { ...item, quantity: item.quantity + quantity }
          : item
      ));
      toast.success(`Quantità aggiornata: ${product.name}`);
    } else {
      setCartItems([...cartItems, { product, quantity }]);
      toast.success(`Aggiunto al carrello: ${product.name}`);
    }
  };

  const handleUpdateQuantity = (productId: string, quantity: number) => {
    setCartItems(cartItems.map(item =>
      item.product.id === productId ? { ...item, quantity } : item
    ));
  };

  const handleRemoveItem = (productId: string) => {
    setCartItems(cartItems.filter(item => item.product.id !== productId));
    toast.info('Prodotto rimosso dal carrello');
  };

  const handleViewProduct = (product: Product) => {
    setSelectedProduct(product);
    setCurrentPage('product');
  };

  const handleBackToCatalog = () => {
    setCurrentPage('home');
    setSelectedProduct(null);
  };

  const handleCheckout = () => {
    setCurrentPage('checkout');
  };

  const handleCheckoutComplete = () => {
    setCartItems([]);
    setCurrentPage('home');
    toast.success('Ordine completato con successo!');
  };

  const handleNavigate = (page: string) => {
    setCurrentPage(page);
    setSelectedProduct(null);
  };

  const cartItemsCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <div className="min-h-screen bg-gray-50">
      <Header
        cartItemsCount={cartItemsCount}
        onNavigate={handleNavigate}
        currentPage={currentPage}
      />
      
      {currentPage === 'home' && (
        <EcommercePage
          onViewProduct={handleViewProduct}
          onAddToCart={handleAddToCart}
        />
      )}

      {currentPage === 'product' && selectedProduct && (
        <ProductDetailPage
          product={selectedProduct}
          onBack={handleBackToCatalog}
          onAddToCart={handleAddToCart}
        />
      )}

      {currentPage === 'cart' && (
        <CartPage
          items={cartItems}
          onUpdateQuantity={handleUpdateQuantity}
          onRemoveItem={handleRemoveItem}
          onCheckout={handleCheckout}
          onContinueShopping={handleBackToCatalog}
        />
      )}

      {currentPage === 'checkout' && (
        <CheckoutPage
          items={cartItems}
          onBack={() => setCurrentPage('cart')}
          onComplete={handleCheckoutComplete}
        />
      )}

      {currentPage === 'dashboard' && (
        <DashboardPage onNavigate={handleNavigate} />
      )}

      {currentPage === 'inventory' && (
        <InventoryExtendedPage />
      )}

      {currentPage === 'orders' && (
        <OrdersPage />
      )}

      {currentPage === 'production' && (
        <ProductionPage />
      )}

      {currentPage === 'packing' && (
        <PackingPage />
      )}

      {currentPage === 'configurator' && (
        <DoorConfiguratorPage />
      )}

      {currentPage === 'account' && (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <h1 className="text-3xl font-bold mb-8">Area Cliente</h1>
          <div className="bg-white rounded-lg border border-gray-200 p-8">
            <p className="text-gray-600">Area cliente in sviluppo...</p>
          </div>
        </div>
      )}

      <Toaster position="bottom-right" />
    </div>
  );
}