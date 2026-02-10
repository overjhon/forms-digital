import React from 'react';
import { motion } from 'framer-motion';

const QuestionStep = ({ question, onAnswer, type = 'text', options = [] }) => {
    const [inputValue, setInputValue] = React.useState('');

    const handleSubmit = (e) => {
        e.preventDefault();
        if (inputValue.trim()) {
            onAnswer(inputValue);
            setInputValue('');
        }
    };

    const handleOptionClick = (option) => {
        onAnswer(option);
    };

    return (
        <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.4 }}
            className="max-w-2xl mx-auto"
        >
            <h2 className="text-2xl md:text-3xl font-semibold mb-8 text-center bg-clip-text text-transparent bg-gradient-to-b from-white to-gray-400">
                {question}
            </h2>

            {type === 'text' && (
                <form onSubmit={handleSubmit} className="flex flex-col gap-4">
                    <input
                        type="text"
                        value={inputValue}
                        onChange={(e) => setInputValue(e.target.value)}
                        className="w-full bg-[#111] border border-gray-700 rounded-lg p-4 text-white text-lg focus:border-purple-500 focus:outline-none transition-colors"
                        placeholder="Sua resposta..."
                        autoFocus
                    />
                    <button
                        type="submit"
                        disabled={!inputValue.trim()}
                        className="mt-4 bg-white text-black font-bold py-3 px-8 rounded-full text-lg hover:bg-gray-200 transition-colors disabled:opacity-50 disabled:cursor-not-allowed self-center"
                    >
                        Continuar →
                    </button>
                </form>
            )}

            {type === 'select' && (
                <div className="grid grid-cols-1 gap-3">
                    {options.map((option, idx) => (
                        <motion.button
                            key={idx}
                            whileHover={{ scale: 1.02, backgroundColor: '#1a1a1a' }}
                            whileTap={{ scale: 0.98 }}
                            onClick={() => handleOptionClick(option)}
                            className="w-full text-left bg-[#111] border border-gray-700 p-4 rounded-lg text-gray-200 hover:border-purple-500 transition-all font-medium"
                        >
                            {option}
                        </motion.button>
                    ))}
                </div>
            )}
        </motion.div>
    );
};

export default QuestionStep;
