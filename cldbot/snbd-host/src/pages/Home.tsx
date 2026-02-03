import { useState } from 'react';
import Hero from '../components/Hero';
import Problem from '../components/Problem';
import Solution from '../components/Solution';
import PlanFinder from '../components/PlanFinder';
import Pricing from '../components/Pricing';
import Trust from '../components/Trust';
import AboutUs from '../components/AboutUs';
import Quiz from '../components/Quiz';
import Infrastructure from '../components/Infrastructure';
import { AnimatePresence } from 'framer-motion';

export default function Home() {
    const [isQuizOpen, setIsQuizOpen] = useState(false);

    return (
        <>
            <Hero />
            <Problem />
            <Solution />
            <Infrastructure />
            <PlanFinder onStartQuiz={() => setIsQuizOpen(true)} />
            <Pricing />
            <Trust />
            <AboutUs />

            <AnimatePresence>
                {isQuizOpen && <Quiz onClose={() => setIsQuizOpen(false)} />}
            </AnimatePresence>
        </>
    );
}
