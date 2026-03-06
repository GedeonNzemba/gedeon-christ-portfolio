import React, { useState } from 'react';
import styled, { css } from 'styled-components';
import '../../../App.css';

type GraphicProps = {
    imagePath: string;
    imageType?: 'dash' | 'ball' | 'person' | 'leftCircle' | 'rightCircle' | 'smallBall' | 'cvButton' | 'xBig' | 'xSmall' | 'icon';
};

const Graphic = ({ imagePath, imageType }: GraphicProps) => {

    const Graphic = styled.img<{ $dash?: boolean; $ball?: boolean; $person?: boolean; $leftCircle?: boolean; $rightCircle?: boolean; $smallBall?: boolean; $cvButton?: boolean; $xBig?: boolean; $xSmall?: boolean; $icon?: boolean; }>`
        object-fit: contain;
        position: absolute;

        ${$props => $props.$dash &&
            css`
            width: 10rem;
            height: 15rem;
            top: 20rem;
            left: -4rem;

            @media (max-width: 599px) {
                width: 8rem;
                height: 13rem;
            }
        `}

        ${$props => $props.$ball &&
            css`
            width: 35rem;
            height: 30rem;
            bottom: 15rem;
            right: 15rem;
            z-index: 9;

            @media (max-width: 1279px) {
                width: 30rem;
                height: 25rem;
                right: 5rem
            }
        `}

        ${$props => $props.$person &&
            css`
            width: 35rem;
            height: 30rem;
            bottom: 17.9rem;
            right: 15rem;
            z-index: 99;

            @media (max-width: 1279px) {
                width: 30rem;
                height: 25rem;
                right: 5rem;
                bottom: 17.2rem
            }
        `}

        ${$props => $props.$leftCircle &&
            css`
            bottom: 17.9rem;
            right: 38.5%;
            z-index: 999;
            height: 25rem;
        `}

        ${$props => $props.$rightCircle &&
            css`
            bottom: 20rem;
            right: 11%;
            z-index: 999;
            height: 25rem;
        `}

        ${$props => $props.$smallBall &&
            css`
            bottom: 55rem;
            right: 30%;
            width: 5.5rem;
            height: 5.5rem;
            z-index: 999;
        `}

        ${$props => $props.$cvButton &&
            css`
            bottom: 40rem;
            left: -15%;
            z-index: 999;
        `}

        ${$props => $props.$xBig &&
            css`
            bottom: 68rem;
            left: 0%;
            z-index: 999;
        `}

        ${$props => $props.$xSmall &&
            css`
            bottom: 43.5rem;
            right: 20%;
            z-index: 999;

            @media (max-width: 1279px) {
                bottom: 5rem
            }
        `}

        ${$props => $props.$icon &&
            css`
            width: 2.5rem;
            height: 2.5rem;
        `}
    `

    return <Graphic $dash={imageType === 'dash'} $ball={imageType === 'ball'} $person={imageType === 'person'} $leftCircle={imageType === 'leftCircle'} $rightCircle={imageType === 'rightCircle'} $smallBall={imageType === 'smallBall'} $cvButton={imageType === 'cvButton'} $xBig={imageType === 'xBig'} $xSmall={imageType === 'xSmall'} $icon={imageType === 'icon'} src={require(`../../../assets/${imagePath}`)} />;
};

export default Graphic;
