import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useAppContext } from '../context/AppContext';
import { Card } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { ProgressBar } from '../components/ui/ProgressBar';
import { CheckCircle, XCircle, ArrowRight, RotateCcw } from 'lucide-react';

const Quiz = () => {
    const { courseId, moduleId } = useParams();
    const navigate = useNavigate();
    const { updateCourseProgress } = useAppContext();
    const [currentQuestion, setCurrentQuestion] = useState(0);
    const [selectedOption, setSelectedOption] = useState(null);
    const [showAnswer, setShowAnswer] = useState(false);
    const [isFinished, setIsFinished] = useState(false);
    const [score, setScore] = useState(0);

    // Mock Questions
    const questions = [
        {
            id: 1,
            question: "What is the primary goal of Supervised Learning?",
            options: [
                "To cluster data into groups",
                "To map input data to known targets",
                "To discover hidden patterns",
                "To reduce dimensionality"
            ],
            correct: 1,
            explanation: "Supervised learning involves training a model on labeled data, where the input is mapped to a known target output."
        },
        {
            id: 2,
            question: "Which algorithm is commonly used for classification?",
            options: [
                "K-Means",
                "Linear Regression",
                "Logistic Regression",
                "Apriori"
            ],
            correct: 2,
            explanation: "Logistic Regression is a statistical model used for classification tasks, predicting the probability of an event."
        },
        {
            id: 3,
            question: "What is overfitting?",
            options: [
                "When the model performs well on training data but poorly on test data",
                "When the model performs poorly on both training and test data",
                "When the model is too simple",
                "When the training data is insufficient"
            ],
            correct: 0,
            explanation: "Overfitting occurs when a model learns the training data too well, including noise, and fails to generalize to new data."
        }
    ];

    const handleOptionSelect = (index) => {
        if (showAnswer) return;
        setSelectedOption(index);
    };

    const handleCheck = () => {
        setShowAnswer(true);
        if (selectedOption === questions[currentQuestion].correct) {
            setScore(prev => prev + 1);
        }
    };

    const handleNext = (rating) => {
        // Logic for spaced repetition rating could go here (send to backend)
        console.log(`Question ${questions[currentQuestion].id} rated: ${rating}`);

        if (currentQuestion < questions.length - 1) {
            setCurrentQuestion(prev => prev + 1);
            setSelectedOption(null);
            setShowAnswer(false);
        } else {
            setIsFinished(true);
            // Calculate final score percentage
            const finalScore = Math.round(((score + (selectedOption === questions[currentQuestion].correct ? 1 : 0)) / questions.length) * 100); // Hacky fix for last Q
            // Actually score state is updated in handleCheck, but for last question handleCheck happens before handleNext?
            // Wait, handleNext is called AFTER feedback. So score is already updated.
            const finalScoreCorrect = Math.round((score / questions.length) * 100);
            updateCourseProgress(parseInt(courseId), finalScoreCorrect);
        }
    };

    if (isFinished) {
        const finalScore = Math.round((score / questions.length) * 100);
        return (
            <div className="container flex-center" style={{ minHeight: '80vh', flexDirection: 'column', gap: '2rem' }}>
                <Card className="flex-center" style={{ flexDirection: 'column', padding: '3rem', textAlign: 'center', gap: '1.5rem', maxWidth: '500px' }}>
                    <div style={{ width: '80px', height: '80px', borderRadius: '50%', background: 'var(--color-success)', color: 'white' }} className="flex-center">
                        <CheckCircle size={48} />
                    </div>
                    <div>
                        <h1 style={{ fontSize: '2rem', marginBottom: '0.5rem' }}>Quiz Completed!</h1>
                        <p style={{ color: 'var(--color-text-secondary)' }}>You scored {finalScore}%</p>
                    </div>
                    <div style={{ display: 'flex', gap: '1rem', width: '100%' }}>
                        <Button variant="secondary" className="btn-full" onClick={() => {
                            setIsFinished(false);
                            setCurrentQuestion(0);
                            setScore(0);
                            setShowAnswer(false);
                            setSelectedOption(null);
                        }}>
                            <RotateCcw size={18} /> Retry
                        </Button>
                        <Button className="btn-full" onClick={() => navigate(`/app/course/${courseId}`)}>
                            <ArrowRight size={18} /> Finish
                        </Button>
                    </div>
                </Card>
            </div>
        );
    }

    const question = questions[currentQuestion];
    const progress = ((currentQuestion) / questions.length) * 100;

    return (
        <div className="container" style={{ maxWidth: '800px', padding: '2rem' }}>
            <div style={{ marginBottom: '2rem' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem', fontSize: '0.875rem', fontWeight: 600, color: 'var(--color-text-secondary)' }}>
                    <span>Question {currentQuestion + 1} of {questions.length}</span>
                    <span>{Math.round(progress)}% Completed</span>
                </div>
                <ProgressBar value={progress} height="6px" />
            </div>

            <Card style={{ padding: '2rem', minHeight: '400px', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
                <div>
                    <h2 style={{ fontSize: '1.5rem', marginBottom: '2rem', lineHeight: 1.4 }}>{question.question}</h2>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                        {question.options.map((option, index) => {
                            let borderColor = 'var(--color-border)';
                            let bg = 'white';

                            if (showAnswer) {
                                if (index === question.correct) {
                                    borderColor = 'var(--color-success)';
                                    bg = 'rgba(16,185,129,0.1)';
                                } else if (index === selectedOption) {
                                    borderColor = 'var(--color-danger)';
                                    bg = 'rgba(239,68,68,0.1)';
                                }
                            } else if (selectedOption === index) {
                                borderColor = 'var(--color-primary)';
                                bg = 'rgba(37,99,235,0.05)';
                            }

                            return (
                                <div
                                    key={index}
                                    onClick={() => handleOptionSelect(index)}
                                    style={{
                                        padding: '1rem 1.25rem',
                                        borderRadius: 'var(--radius-md)',
                                        border: `2px solid ${borderColor}`,
                                        background: bg,
                                        cursor: showAnswer ? 'default' : 'pointer',
                                        userSelect: 'none',
                                        transition: 'all 0.2s',
                                        display: 'flex', alignItems: 'center', justifyContent: 'space-between'
                                    }}
                                >
                                    <span style={{ fontWeight: 500 }}>{option}</span>
                                    {showAnswer && index === question.correct && <CheckCircle size={20} color="var(--color-success)" />}
                                    {showAnswer && index === selectedOption && index !== question.correct && <XCircle size={20} color="var(--color-danger)" />}
                                </div>
                            );
                        })}
                    </div>
                </div>

                {showAnswer && (
                    <div className="animate-fade-in" style={{ marginTop: '2rem', paddingTop: '1.5rem', borderTop: '1px solid var(--color-border)' }}>
                        <div style={{ marginBottom: '1.5rem' }}>
                            <h4 style={{ fontSize: '1rem', marginBottom: '0.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                                {selectedOption === question.correct ? <span style={{ color: 'var(--color-success)' }}>Correct!</span> : <span style={{ color: 'var(--color-danger)' }}>Incorrect</span>}
                            </h4>
                            <p style={{ color: 'var(--color-text-secondary)' }}>{question.explanation}</p>
                        </div>

                        <div>
                            <p style={{ textAlign: 'center', fontSize: '0.875rem', color: 'var(--color-text-secondary)', marginBottom: '0.75rem' }}>
                                How easy was this for you?
                            </p>
                            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '0.75rem' }}>
                                <Button variant="secondary" style={{ borderColor: '#EF4444', color: '#EF4444' }} onClick={() => handleNext('Again')}>Again</Button>
                                <Button variant="secondary" style={{ borderColor: '#F59E0B', color: '#F59E0B' }} onClick={() => handleNext('Hard')}>Hard</Button>
                                <Button variant="secondary" style={{ borderColor: '#3B82F6', color: '#3B82F6' }} onClick={() => handleNext('Good')}>Good</Button>
                                <Button variant="secondary" style={{ borderColor: '#10B981', color: '#10B981' }} onClick={() => handleNext('Easy')}>Easy</Button>
                            </div>
                        </div>
                    </div>
                )}

                {!showAnswer && (
                    <Button
                        disabled={selectedOption === null}
                        onClick={handleCheck}
                        style={{ marginTop: '2rem', alignSelf: 'flex-end' }}
                    >
                        Check Answer
                    </Button>
                )}
            </Card>
        </div>
    );
};

export default Quiz;
