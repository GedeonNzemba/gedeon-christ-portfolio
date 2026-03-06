import React, { useState } from 'react';
import styled, { css } from 'styled-components';
import '../../../App.css';

const Content = () => {

    const Container = styled.div`
        display: flex;
        width: 100%;
        height: 100vh;
        margin: 0;
        flex-direction: row;
        justify-content: center;
        position: absolute;
        top: 0;
        left: 0;

        @media (max-width: 899px) {
            justify-content: space-evenly;
            align-items: center;
            flex-direction: column-reverse;
        }

         @media (max-width: 768px) {
            row-gap: 6rem;
        }

        @media (max-width: 599px) {
            row-gap: 0;
        }
    `

    const Section = styled.section<{ $desktop?: boolean; $image?: boolean; $content?: boolean }>`
        display: flex;
        flex-direction: column;
        justify-content: center;
        position: relative;
        width: 100%;
        height: auto;

        // border: 1px solid red;

        @media (max-width: 899px) {
            width: 89%;
        }

        ${$props => $props.$desktop &&
            css`
                @media (max-width: 1279px) {
                    display: none;
                }
                border: 5px solid red;
            `
        }

         ${$props => $props.$image &&
            css`
                @media (max-width: 1279px) {
                    width: min-content;
                }

                @media (max-width: 899px) {
            display: block;
            z-index: 99;
            transform: translateY(15%);
        }
            `
        }

        ${$props => $props.$content &&
            css`
                padding-left: 12rem;
                @media (max-width: 1279px) {
                    align-items: center;
                    width: 87%;
                    padding-left: 6rem;
                }
            `
        }

    `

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
                top: 15.5rem;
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
            max-width: 98%;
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
            max-width: 70%;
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

    const GraphicSmall = styled.img`
        object-fit: contain;
        width: 35rem;
        height: 30rem;
        z-index: 99;

        @media (max-width: 1024px) {
            width: 30rem;
            height: 25rem;
        }

         @media (max-width: 768px) {
            width: 42rem;
            height: auto;
        }

        @media (max-width: 600px) {
            width: 30rem;
        }

        @media (max-width: 599px) {
            width: 80vw;
        }

    `

    const Link = styled.a`
        font-family: "Source Code Pro", monospace;
        font-weight: 400;
        font-size: 1.2rem;
        display: flex;
        width: 3rem;
        height: 3rem;
        justify-content: center;
        margin-bottom: 0.5rem;
        padding-right: 1rem;
    `

    const Graphic = styled.img<{ $dash?: boolean; $ball?: boolean; $person?: boolean; $leftCircle?: boolean; $rightCircle?: boolean; $smallBall?: boolean; $cvButton?: boolean; $xBig?: boolean; $xSmall?: boolean; $icon?: boolean; }>`
        object-fit: contain;
        position: absolute;

        ${$props => $props.$dash &&
            css`
            width: 10rem;
            height: 15rem;
            top: 20rem;
            left: -4rem;

            @media (max-width: 899px) {
                top: -10rem;
                bottom: 0%;
                width: 5rem;
                height: 10rem;
            }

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

    const IconContainer = styled.aside`
        display: flex;
        flex-direction: column;
        justify-content: center;
        position: absolute;
        top: 30%;
        right: 0;
    `
    const IconWrapper = styled.div`
        display: flex;
        width: 3rem;
        height: 3rem;
        justify-content: center;
        margin-bottom: 0.5rem;
        padding-right: 1rem;
    `

    // At 400px [ Gedeon Nzemba - Logo ], [ Contact Us - Icon ]

    return (
        <>
            <H3 $mobile>Frontend Engineer</H3>

            <Container>
                <Section $content>
                    <H3 $hide_on_mobile>Frontend Engineer</H3>
                    <H1>gedeon nzemba</H1>

                    <Wrapper>
                        <P>I build responsive and user-focused web applications using React, TypeScript, and modern frontend technologies.</P>
                    </Wrapper>

                    <Graphic $dash src={require('../../../assets/dash_left.png')} />
                </Section>

                <Section $desktop>
                    {/* PORTRAIT IMAGE */}
                    <Graphic $ball src={require('../../../assets/g.png')} />

                    {/* ROUND BALL */}
                    <Graphic $smallBall src={require('../../../assets/ball_left.png')} />

                    {/* CV BUTTON */}
                    <Graphic $cvButton src={require('../../../assets/cv_button.png')} />

                    {/* X ICONS */}
                    <Graphic $xBig src={require('../../../assets/x_big.png')} />
                    <Graphic $xSmall src={require('../../../assets/x_small.png')} />

                    {/* SOCIAL MEDIA ICONS */}
                    <IconContainer>
                        <Link href="https://www.instagram.com/gedeon_christ/" target="_blank" rel="noopener noreferrer">
                            <Graphic $icon src={require('../../../assets/icon3.png')} />
                        </Link>
                        <Link href="https://www.linkedin.com/in/nzemba/" target="_blank" rel="noopener noreferrer">
                            <Graphic $icon src={require('../../../assets/icon7.png')} />
                        </Link>
                        <Link href="https://x.com/gcnzemba" target="_blank" rel="noopener noreferrer">
                            <Graphic $icon src={require('../../../assets/icon4.png')} />
                        </Link>
                    </IconContainer>

                    <Wrapper $rightSection>
                        <P>Experienced in developing production platforms and collaborating with global teams across fintech and product environments.</P>
                    </Wrapper>
                </Section>

                {window.innerWidth > 899 && window.innerWidth <= 1279 && (
                    <Section>
                        <GraphicSmall src={require('../../../assets/gedeon_tb.png')} />

                        <Graphic $xBig src={require('../../../assets/x_big.png')} />
                        <Graphic $xSmall src={require('../../../assets/x_small.png')} />
                    </Section>
                )}

                {window.innerWidth <= 899 && (
                    <Section $image>
                        <GraphicSmall src={require('../../../assets/gedeon_tb.png')} />
                    </Section>
                )}
            </Container>
        </>

    );
};

export default Content;
