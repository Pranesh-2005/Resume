import React from 'react';
import * as Styled from './ProfessionalExperience.styles';
import PortfolioParagraph from '../Typography/PortfolioParagraph/PortfolioParagraph';
import TextList from '../TextList/TextList';
import { FiExternalLink } from 'react-icons/fi';
import type { IProfessionalExperience } from '../Resume/Resume.config';

/**
 *@function ProfessionalExperience
 *@param {IProfessionalExperience} props - specified props
 *@returns {JSX.Element} - Rendered experience / project entry
 */
const ProfessionalExperience = (props: IProfessionalExperience): JSX.Element => {
  return (
    <Styled.Container>
      <Styled.Header>
        <Styled.Company>
          {props.url ? (
            <a href={props.url} target="_blank" rel="noopener">
              {props.company} <FiExternalLink aria-hidden />
            </a>
          ) : (
            props.company
          )}
          {props.subtitle && <span>{props.subtitle}</span>}
        </Styled.Company>

        {props.timeFrame && <Styled.TimeFrame>{props.timeFrame}</Styled.TimeFrame>}
      </Styled.Header>

      {props.shortSummary && (
        <PortfolioParagraph
          margin={'1rem 0'}
          paragraphText={props.shortSummary}
          withDarkColor={true}
          variant={'medium'}
          withAnimatedPresence={false}
        />
      )}

      <TextList variant={'simple'} textBulletPoints={props.responsibilities} />
    </Styled.Container>
  );
};

export default ProfessionalExperience;
