
import React, { useState, useCallback } from 'react';
import { Stock, PortfolioStock } from './types';
import { usePortfolio } from './hooks/usePortfolio';
import Header from './components/Header';
import SummaryCards from './components/SummaryCards';
import PortfolioTable from './components/PortfolioTable';
import StockFormModal from './components/StockFormModal';
import { PlusCircleIcon } from './components/Icons';

const App: React.FC = () => {
  const { portfolio, summary, addStock, updateStock, deleteStock, isLoading } = usePortfolio();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingStock, setEditingStock] = useState<Stock | null>(null);

  const handleOpenModal = useCallback(() => {
    setEditingStock(null);
    setIsModalOpen(true);
  }, []);

  const handleEditStock = useCallback((stock: PortfolioStock) => {
    const baseStock: Stock = {
        id: stock.id,
        ticker: stock.ticker,
        buyPrice: stock.buyPrice,
        quantity: stock.quantity,
        datePurchased: stock.datePurchased,
        conviction: stock.conviction,
        investmentThesis: stock.investmentThesis,
    };
    setEditingStock(baseStock);
    setIsModalOpen(true);
  }, []);

  const handleCloseModal = useCallback(() => {
    setIsModalOpen(false);
    setEditingStock(null);
  }, []);

  const handleFormSubmit = useCallback(async (stockData: Omit<Stock, 'id'> | Stock) => {
    if ('id' in stockData) {
      await updateStock(stockData);
    } else {
      await addStock(stockData);
    }
    handleCloseModal();
  }, [addStock, updateStock, handleCloseModal]);

  return (
    <div className="min-h-screen bg-gray-900 text-gray-200 font-sans">
      <Header />
      <main className="container mx-auto p-4 md:p-6 lg:p-8">
        <SummaryCards summary={summary} isLoading={isLoading} />

        <div className="mt-8 bg-gray-800 shadow-lg rounded-xl overflow-hidden">
          <div className="p-6 flex justify-between items-center border-b border-gray-700">
            <h2 className="text-2xl font-bold text-white">My Portfolio</h2>
            <button
              onClick={handleOpenModal}
              className="flex items-center gap-2 px-4 py-2 bg-brand-blue hover:bg-blue-600 text-white font-semibold rounded-lg shadow-md transition-transform transform hover:scale-105"
            >
              <PlusCircleIcon className="w-5 h-5" />
              <span>Add Stock</span>
            </button>
          </div>
          <PortfolioTable
            stocks={portfolio}
            onEdit={handleEditStock}
            onDelete={deleteStock}
            isLoading={isLoading}
          />
        </div>
      </main>

      <StockFormModal
        isOpen={isModalOpen}
        onClose={handleCloseModal}
        onSubmit={handleFormSubmit}
        initialData={editingStock}
      />
    </div>
  );
};

export default App;
