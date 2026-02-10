import React from 'react';
import { motion } from 'framer-motion';

const WelcomeScreen = ({ onStart }) => {
    // Get current date for display (e.g., "09/02")
    const today = new Date();
    const dateStr = today.toLocaleDateString('pt-BR', { day: '2-digit', month: '2-digit' });

    return (
        <div className="text-center">
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
                className="card p-8 md:p-12 rounded-2xl bg-[#0a0a0a] border border-gray-800 shadow-2xl max-w-2xl mx-auto"
            >
                <h1 className="text-3xl md:text-4xl font-bold mb-6 bg-clip-text text-transparent bg-gradient-to-b from-white to-gray-400">
                    Call gratuita e revelação de meu modelo de negócio para 2026
                </h1>

                <p className="text-gray-400 mb-2 text-sm uppercase tracking-wider">
                    Data: {dateStr} às 20:00
                </p>

                <p className="text-gray-300 mb-8 text-lg font-light">
                    Responda com sinceridade para garantir sua vaga.
                </p>

                <h3 className="text-xl font-semibold mb-8 text-white">
                    Vamos lá?
                </h3>

                <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={onStart}
                    className="bg-white text-black font-bold py-3 px-8 rounded-full text-lg hover:bg-gray-200 transition-colors flex items-center justify-center mx-auto gap-2"
                >
                    Começar Agora
                    <span className="text-xl">→</span>
                </motion.button>
            </motion.div>
        </div>
    );
};

export default WelcomeScreen;
