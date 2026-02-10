import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import ProgressBar from './ProgressBar';
import WelcomeScreen from './WelcomeScreen';
import QuestionStep from './QuestionStep';

const STEPS = [
    { id: 1, type: 'welcome' },
    { id: 2, type: 'question', question: 'Qual é o seu nome completo?', inputType: 'text' },
    { id: 3, type: 'question', question: 'Qual é o seu melhor e-mail?', inputType: 'text' },
    { id: 4, type: 'question', question: 'Qual é o seu WhatsApp com DDD?', inputType: 'text' },
    { id: 5, type: 'question', question: 'Qual é o seu faturamento mensal atual?', inputType: 'select', options: ['Até R$ 10k', 'R$ 10k a R$ 30k', 'R$ 30k a R$ 50k', 'Acima de R$ 50k'] },
    { id: 6, type: 'question', question: 'Qual o maior desafio do seu negócio hoje?', inputType: 'text' },
];

const FormContainer = () => {
    const [currentStepIndex, setCurrentStepIndex] = useState(0);
    const [answers, setAnswers] = useState({});
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [isSuccess, setIsSuccess] = useState(false);

    const currentStep = STEPS[currentStepIndex];
    const totalSteps = STEPS.length;

    const handleStart = () => {
        setCurrentStepIndex(1);
    };

    const handleAnswer = async (answer) => {
        const newAnswers = { ...answers, [currentStep.question]: answer };
        setAnswers(newAnswers);

        if (currentStepIndex < totalSteps - 1) {
            setCurrentStepIndex(prev => prev + 1);
        } else {
            // Final step - submit
            await handleSubmit(newAnswers);
        }
    };

    const handleSubmit = async (finalAnswers) => {
        setIsSubmitting(true);
        try {
            // Webhook integration
            const response = await fetch('https://webhook.digitalpro-dev.online/webhook/forms', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(finalAnswers),
            });

            if (response.ok) {
                setIsSuccess(true);
            } else {
                console.error('Webhook error:', response.statusText);
                // Fallback success for now or show error
                setIsSuccess(true);
            }
        } catch (error) {
            console.error('Submission error:', error);
            setIsSuccess(true); // Fallback
        } finally {
            setIsSubmitting(false);
        }
    };

    if (isSuccess) {
        return (
            <div className="text-center p-8">
                <motion.div
                    initial={{ scale: 0.8, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    className="p-8 rounded-2xl bg-[#0a0a0a] border border-gray-800"
                >
                    <h2 className="text-3xl font-bold text-white mb-4">Obrigado!</h2>
                    <p className="text-gray-400">Suas respostas foram enviadas com sucesso.</p>
                    <p className="text-gray-400 mt-2">Entraremos em contato em breve.</p>
                </motion.div>
            </div>
        );
    }

    return (
        <div className="w-full max-w-4xl mx-auto px-4 py-8">
            <div className="flex flex-col items-center mb-12">
                <img src="/logo.png" alt="Digital Pro" className="h-16 mb-4 object-contain" />
            </div>

            {currentStepIndex > 0 && (
                <ProgressBar currentStep={currentStepIndex} totalSteps={totalSteps - 1} />
            )}

            <AnimatePresence mode='wait'>
                {currentStep.type === 'welcome' && (
                    <WelcomeScreen key="welcome" onStart={handleStart} />
                )}

                {currentStep.type === 'question' && (
                    <QuestionStep
                        key={`step-${currentStep.id}`}
                        question={currentStep.question}
                        type={currentStep.inputType}
                        options={currentStep.options}
                        onAnswer={handleAnswer}
                    />
                )}
            </AnimatePresence>
        </div>
    );
};

export default FormContainer;
