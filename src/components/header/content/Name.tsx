import React, { useState } from 'react';
import styled, { css } from 'styled-components';
import '../../../App.css';

const Name = () => {

    const H1 = styled.h1`
        font-family: "Source Code Pro", monospace;
        font-weight: 900;
        font-size: 5rem;
        color: rgb(255, 255, 255);
        text-transform: capitalize;
        flex-wrap: wrap;
        max-width: 50%;
        line-height: 5rem;
        letter-spacing: 0.2rem;

        @media (max-width: 1279px) {
            max-width: 70%;
        }

        @media (max-width: 1024px) {
            max-width: 95%;
        }

        @media (max-width: 899px) {
            max-width: 80%;
            z-index: 99;
            padding-left: 0;
        }

        @media (max-width: 768px) {
            font-size: 4rem;
            line-height: 4rem;
        }

        @media (max-width: 600px) {
            font-size: 3.2rem;
        }

        @media (max-width: 460px) {
            text-align: center;
            font-size: 2.8rem;
        }
    `

    return <H1>gedeon nzemba</H1>;
};

export default Name;
