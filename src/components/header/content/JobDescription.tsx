import React, { useState } from 'react';
import styled, { css } from 'styled-components';
import '../../../App.css';

const JobDescription = () => {

    const Wrapper = styled.div<{ $rightSection?: boolean }>`
        border-left: 0.4rem  solid rgba(255, 255, 255, 0.7);
        padding-left: 1rem;
        max-width: 25rem;
        margin: 5rem 0 0 0;

        ${$props => $props.$rightSection && css`
            position: absolute;
            bottom: 3.5rem;
            right: 12rem;
            max-width: 30rem;
        `}

        @media (max-width: 1279px) {
            max-width: 27rem;
        }

        @media (max-width: 1024px) {
            margin: 5rem 0 0 0rem;
        }

        @media (max-width: 899px) {
            max-width: 54%;
            z-index: 99;
            margin: 5rem 0 0 0;
        }

        @media (max-width: 768px) {
            max-width: 75%
        }
    `
    const P = styled.p`
        font-family: "Source Code Pro", monospace;
        font-weight: 400;
        font-size: 1.2rem;
        color: rgb(255, 255, 255);
        line-height: 1.5rem;

        @media (max-width: 1279px) {
            line-height: 1.7rem;
        }

        @media (max-width: 768px) {
            font-size: 1.4rem;
        }
    `

    return (
        <Wrapper>
            <P>I build responsive and user-focused web applications using React, TypeScript, and modern frontend technologies.</P>
        </Wrapper>
    )
};

export default JobDescription;
