import styled from "styled-components";

export const Container = styled.article`
  margin: 1.5rem 0;
`;

export const Header = styled.header`
  display: flex;
  justify-content: space-between;
  align-items: baseline;
  gap: 1rem;

  @media ${({ theme }) => theme.media.tablet} {
    flex-direction: column;
    gap: 0.25rem;
  }
`;

export const Company = styled.h4`
  color: ${({ theme }) => theme.portfolio.resumeColors.accentColor};
  font-size: 1rem;
  position: relative;

  a {
    color: inherit;
    display: inline-flex;
    align-items: center;
    gap: 0.35rem;
  }

  svg {
    font-size: 0.8rem;
  }

  span {
    display: block;
    margin-top: 0.15rem;
    font-size: 0.875rem;
    font-weight: 600;
    color: ${({ theme }) => theme.portfolio.resumeColors.lightText};
  }
`;

export const TimeFrame = styled.time`
  font-weight: bold;
  white-space: nowrap;
  color: ${({ theme }) => theme.portfolio.resumeColors.lightText};
`;
