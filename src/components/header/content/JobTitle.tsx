import React from 'react';
import styled, { css } from 'styled-components'
import '../../../App.css';

function JobTitle() {

    const H3 = styled.h3<{ $mobile?: boolean; $hide_on_mobile?: boolean }>`
        font-family: "Source Code Pro", monospace;
        font-weight: 500;
        font-size: 2rem;
        color: rgba(255, 255, 255, 0.7);
        text-transform: uppercase;
        line-height: 2.5rem;
        letter-spacing: 0.2rem;
        max-width: 60%;
        margin-bottom: 1.8rem;

        @media (max-width: 1279px) {
            line-height: 2.5rem;
            max-width: 80%;
        }

        @media (max-width: 1024px) {
            max-width: 95%;
        }

        @media (max-width: 899px) {
            max-width: 97%;
            z-index: 99;
            padding-left: 0;
        }

        ${$props => $props.$hide_on_mobile &&
            css`
            @media (max-width: 899px) {
                display: none;
            }
        `}

        ${$props => $props.$mobile &&
            css`
            @media (min-width: 900px) {
                display: none;
            }

            @media (max-width: 899px)  {
                position: absolute;
                top: 10.5rem;
                left: 50%;
                transform: translate(-50%, -50%);
                width: 87%;
                text-align: center;
            }

            @media (max-width: 768px) {
                top: 14rem;
                font-size: 2.2rem;
            }

            @media (max-width: 460px) {
                font-size: 1.8rem;
                }
        `}
    `


    return <H3 $hide_on_mobile>Frontend Engineer</H3>
}

export default JobTitle;
