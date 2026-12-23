import type { JSX } from 'react';
import { useCovidContext } from '../../context/CovidContext.ts';
import { Answer, FaqItem, FaqsContainer, Question } from './styledComponent.ts';

const FaqsList = (): JSX.Element => {
    const { aboutData } = useCovidContext();

    return (
        <FaqsContainer>
            {aboutData?.faq.map(faq => (
                <FaqItem key={faq.qno}>
                    <Question>{faq.question}</Question>
                    <Answer>{faq.answer}</Answer>
                </FaqItem>
            ))}
        </FaqsContainer>
    );
};

export default FaqsList