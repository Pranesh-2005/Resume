import React from 'react';
import * as Styled from './Resume.styles';
import TextList from '../TextList/TextList';

import {
  achievements,
  aiSkills,
  certifications,
  experience,
  keyTechSkills,
  otherSkills,
  projects,
} from './Resume.config';
import {
  FiDownload,
  FiGithub,
  FiGlobe,
  FiMail,
  FiPhoneOutgoing,
} from 'react-icons/fi';
import { SiLinkedin } from 'react-icons/si';
import PortfolioParagraph from '../Typography/PortfolioParagraph/PortfolioParagraph';
import ProfessionalExperience from '../ProfessionalExperience/ProfessionalExperience';

/**
 *Renders resume component
 *@function Resume
 *@returns {JSX.Element} - Rendered CardContent component
 */
const Resume = (): JSX.Element => {
  return (
    <Styled.Container>
      <Styled.ResumeWrapper>
        <Styled.LeftColumn>
          <Styled.ContactInfo>
            <Styled.ContactLink
              href={'https://pranesh.site'}
              target="_blank"
              rel="noopener"
            >
              <FiGlobe />
              pranesh.site
            </Styled.ContactLink>

            <Styled.ContactLink href="mailto:praneshmadhan646@gmail.com">
              <FiMail />
              praneshmadhan646@gmail.com
            </Styled.ContactLink>
            <p>Coimbatore, Tamil Nadu, India</p>
          </Styled.ContactInfo>

          <TextList
            variant={'withHeader'}
            textBulletPoints={keyTechSkills}
            headerText={'Languages & Backend'}
          />

          <TextList
            variant={'withHeader'}
            textBulletPoints={aiSkills}
            headerText={'Generative AI, Agents & ML'}
          />

          <TextList
            variant={'withHeader'}
            textBulletPoints={otherSkills}
            headerText={'Cloud & MLOps'}
          />
        </Styled.LeftColumn>

        <Styled.RightColumn>
          {/*HEADER WITH NAME*/}
          <Styled.SummaryHeader>
            <Styled.Name>
              <span>Pranesh S</span>, B.Tech
            </Styled.Name>
            <Styled.Title>AI/ML Engineer · Agentic AI</Styled.Title>

            {/*SOCIAL MEDIA LINKS*/}
            <Styled.SocialLinksWrapper>
              <Styled.SocialMediaLink
                href={'https://www.linkedin.com/in/pranesh5264/'}
                target={'_blank'}
                rel="noopener"
              >
                <SiLinkedin className={'social-media-icon'} />
                LinkedIn
              </Styled.SocialMediaLink>
              <Styled.SocialMediaLink
                href={'https://github.com/Pranesh-2005'}
                target={'_blank'}
                rel="noopener"
              >
                <FiGithub className={'social-media-icon'} />
                GitHub
              </Styled.SocialMediaLink>
              <Styled.SocialMediaLink
                href={'https://huggingface.co/PraneshJs'}
                target={'_blank'}
                rel="noopener"
              >
                <img
                  src="/assets/portfolio/skills/huggingface.svg"
                  alt=""
                  className={'social-media-icon'}
                  width={20}
                  height={20}
                />
                Hugging Face
              </Styled.SocialMediaLink>
              <Styled.SocialMediaLink href="tel:+916374064016">
                <FiPhoneOutgoing className={'social-media-icon'} />
                +91 63740 64016
              </Styled.SocialMediaLink>

              <Styled.SocialMediaLink
                href={'/assets/resume.pdf'}
                download="Pranesh_S_Resume.pdf"
              >
                <FiDownload className={'social-media-icon'} />
                Download CV
              </Styled.SocialMediaLink>
            </Styled.SocialLinksWrapper>

            <Styled.HR />
            {/*SUMMARY*/}
            <Styled.Summary>
              <Styled.ResumeHeader>Summary</Styled.ResumeHeader>
              <PortfolioParagraph
                margin={'0'}
                paragraphText={`AI/ML Engineer building production LLM systems in Python: agentic pipelines on MCP and AWS Bedrock AgentCore, RAG platforms, and multi-agent workflows. B.Tech in AI & ML, immediate joiner. Open-source maintainer with 100+ public repos, 270+ GitHub stars, 3 PyPI packages and 35+ deployed AI demos.`}
                withDarkColor={true}
                variant={'medium'}
                withAnimatedPresence={false}
              />
            </Styled.Summary>
          </Styled.SummaryHeader>

          {/*EXPERIENCE*/}
          <Styled.ResumeHeader>Experience</Styled.ResumeHeader>
          {experience.map((item) => (
            <ProfessionalExperience key={item.company} {...item} />
          ))}

          {/*PROJECTS*/}
          <Styled.ResumeHeader>Projects</Styled.ResumeHeader>
          {projects.map((item) => (
            <ProfessionalExperience key={item.company} {...item} />
          ))}

          {/*ACHIEVEMENTS*/}
          <Styled.ResumeHeader>Achievements &amp; Open Source</Styled.ResumeHeader>
          <TextList variant={'simple'} textBulletPoints={achievements} />

          {/* EDUCATION */}
          <Styled.ResumeHeader>Education</Styled.ResumeHeader>
          <Styled.EducationDetails>
            <h4>
              Bannari Amman Institute of Technology
              <span>2022 – Apr 2026</span>
            </h4>
            <Styled.University>
              B.Tech in Artificial Intelligence and Machine Learning · CGPA
              7.97/10
            </Styled.University>
          </Styled.EducationDetails>

          {/* CERTIFICATIONS */}
          <Styled.ResumeHeader>Certifications</Styled.ResumeHeader>
          <TextList variant={'simple'} textBulletPoints={certifications} />

          <Styled.Projects>
            <p>
              More projects and live demos at{' '}
              <a href={'https://pranesh.site'} target="_blank" rel="noopener">
                pranesh.site
              </a>
              .
            </p>
          </Styled.Projects>
        </Styled.RightColumn>
      </Styled.ResumeWrapper>
    </Styled.Container>
  );
};

export default Resume;
