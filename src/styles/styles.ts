import { createGlobalStyle } from "styled-components";

export const Styles = createGlobalStyle`
    body,
    html,
    a {
        font-family: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
    }

    body {
        margin: 0;
        padding: 0;
        border: 0;
        outline: 0;
        background: #ffffff;
        color: #334155;
        overflow-x: hidden;
        -webkit-font-smoothing: antialiased;
        -moz-osx-font-smoothing: grayscale;
    }

    a:hover {
        color: #2910DC;
    }

    input,
    textarea {
        border-radius: 6px;
        border: 1px solid #e2e8f0;
        background: #f8fafc;
        color: #0f172a;
        transition: all 0.25s ease-in-out;
        outline: none;
        width: 100%;
        padding: 1rem 1.25rem;
        font-family: 'Inter', -apple-system, BlinkMacSystemFont, sans-serif;

        :focus-within,
        :focus {
            background: #ffffff;
            border-color: #2910DC;
            box-shadow: 0 0 0 3px rgba(41, 16, 220, 0.12);
        }
    }

    h1,
    h2,
    h3,
    h4,
    h5,
    h6 {
        font-family: 'Inter', -apple-system, BlinkMacSystemFont, sans-serif;
        font-weight: 800;
        color: #0f172a;
        letter-spacing: -0.025em;
        font-size: 52px;
        line-height: 1.15;

        @media only screen and (max-width: 890px) {
          font-size: 42px;
        }

        @media only screen and (max-width: 414px) {
          font-size: 30px;
        }
    }

    p {
        color: #334155;
        font-size: 19px;
        line-height: 1.55;
    }

    h1 {
        font-weight: 800;
    }

    a {
        text-decoration: none;
        outline: none;
        color: #2910DC;

        :hover {
            color: #FF751F;
        }
    }

    *:focus {
        outline: none;
    }

    .about-block-image svg {
        text-align: center;
    }

    .ant-drawer-body {
        display: flex;
        flex-direction: column;
        text-align: left;
        padding-top: 1.5rem;
    }

    .ant-drawer-content-wrapper {
        width: 300px !important;
    }
`;
